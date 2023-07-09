/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import axios, {
  AxiosError,
  AxiosRequestConfig,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from "axios";
import { SERVER_STATUS } from "../react-query/constants";
import { LoginErrorCode, LoginError, isLoginError } from "./LoginError";
import { CLIENT_DEVICE_ID_KEY } from "../common/commonContants";
import { useAuthStore } from "../zustand";

interface CommonResponse<T> {
  successOrNot: boolean;
  data: T;
  statusCode: string;
  message: string;
}

interface ReissueAtkResponseType {
  accessToken: string;
}

interface ReissueAtkRequestType {
  clientDeviceId: string | null;
}

const axiosInstance = axios.create({
  baseURL: process.env.REACT_APP_API_HOST,
  withCredentials: true,
});

class Api {
  public static get = async <TResponse>(
    url: string,
    params?: object,
    headers?: object,
    atk?: string | null
  ): Promise<CommonResponse<TResponse>> => {
    const response = await axiosInstance.get<CommonResponse<TResponse>>(url, {
      params,
      headers: {
        ...headers,
        Authorization: `Bearer ${atk}`,
      },
    });

    // return handleResponse(response);
    return response.data;
  };

  public static post = async <T, TReqBody>(
    url: string,
    data: TReqBody,
    atk?: string | null
  ): Promise<CommonResponse<T>> => {
    const response = await axiosInstance.post<CommonResponse<T>>(url, data, {
      headers: { Authorization: `Bearer ${atk}` },
    });
    // return handleResponse(response);
    return response.data;
  };

  public static put = async <T>(
    url: string,
    data: any,
    atk?: string | null
  ): Promise<CommonResponse<T>> => {
    const response = await axiosInstance.put<CommonResponse<T>>(url, data, {
      headers: {
        Authorization: `Bearer ${atk || ""}`,
      },
    });
    // return handleResponse(response);
    return response.data;
  };

  public static delete = async <T>(
    url: string,
    data: any,
    atk?: string | null
  ): Promise<CommonResponse<T>> => {
    const response = await axiosInstance.delete<CommonResponse<T>>(url, {
      data,
      headers: { Authorization: `Bearer ${atk}` },
    });
    // return handleResponse(response);
    return response.data;
  };
}

export default Api;

axiosInstance.interceptors.request.use(
  (request: InternalAxiosRequestConfig) => {
    console.log(request.url);
    console.log(useAuthStore.getState().atk);
    const { atk } = useAuthStore.getState();
    request.headers.Authorization = `Bearer ${atk}`;
    return request;
  }
);
// axios interceptor
axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => {
    // 로그인 시 발생하는 에러들에 대해서는 여기서 처리되면 안됨
    if (
      response.status === 200 &&
      (response as AxiosResponse<CommonResponse<any>>).data.successOrNot ===
        false
    ) {
      throw new Error(
        (response as AxiosResponse<CommonResponse<any>>).data.message ||
          "일시적인 오류가 발생했습니다."
      );
    }
    return response;
  },
  async (error: AxiosError) => {
    // network에러라면 silent 로그인 처리를 하지 않는다.
    if (error.code === "ERR_NETWORK") {
      throw error;
    }

    // 응답에 아무 데이터도 없는 경우
    if (!(error.response?.data as CommonResponse<any>)) {
      throw error;
    }

    // reissue 도중에 에러가 발생했는데 여기서 걸러주지 않으면 다음 if문에서 처리함
    // 그렇게 되면 또 reissue 요청을 보내므로 무한루프에 빠짐
    if (error.config?.url === "/auth/reissue") {
      throw new LoginError(
        "error while reissuing rtk",
        LoginErrorCode.REISSUE_ERROR
      );
    }

    // SLACK 로그인 과정 중에 발생한 에러
    // 이 경우 모달을 띄우고 아예 로그인 페이지로 가도록 해야함.
    if (
      (error.response?.data as CommonResponse<any>).statusCode ===
        SERVER_STATUS.SLACK_AUTH_ERROR ||
      (error.response?.data as CommonResponse<any>).statusCode ===
        SERVER_STATUS.SLACK_CONNECTION_ERROR
    ) {
      throw new LoginError(
        "error while slack login",
        LoginErrorCode.SLACK_LOGIN_ERROR
      );
    }

    // atk가 존재하면 일단 요청을 다시 보내본다.
    // 특정 페이지 로딩시 해당 페이지에서 보내는 API 요청이 여러개일 경우
    // 하나의 요청에서 axios interceptor의 reissue로직을 타고 ATK를 재발급 받아
    // 리액트 전역 상태에 atk를 세팅해도, 다른 요청들에는 반영이 안돼 똑같이
    // reissue 로직을 진행하는 문제가 생김
    // 따라서 일단 atk가 존재하는지 확인하고 존재한다면 이를 사용해서 요청을 보내본다.
    //
    // 특히 새로고침시, RTK가 살아있다면 useLoginCheck에 의해 정상적으로
    // atk가 발급될것이고, 이제 이 if 문을 실행하게 되어 정상적으로 로그인 처리가 된다.
    const { atk } = useAuthStore.getState();
    if (atk) {
      try {
        const resendConfig = { ...error.config };
        (resendConfig as AxiosRequestConfig).headers = {
          ...resendConfig.headers,
          Authorization: `Bearer ${atk}`,
        };

        const recallResponse = await axios(resendConfig as AxiosRequestConfig);
        return recallResponse;
      } catch (error) {
        // 만료된 atk이므로 전역상태에서 삭제한다.
        useAuthStore.setState({ atk: undefined });
        throw new LoginError(
          "invalid access token",
          LoginErrorCode.INVALID_ACCESS_TOKEN
        );
      }
    }

    // silent login이 필요한 경우
    if (
      (error.response?.data as CommonResponse<any>).statusCode ===
        SERVER_STATUS.INVALID_TOKEN_ERROR ||
      (error.response?.data as CommonResponse<any>).statusCode ===
        SERVER_STATUS.JWT_TOKEN_EXPIRED ||
      (error.response?.data as CommonResponse<any>).statusCode ===
        SERVER_STATUS.TOKEN_NOT_EXIST
    ) {
      // RTK 를 이용한 로그인 시도
      const clientDeviceId = localStorage.getItem(CLIENT_DEVICE_ID_KEY);
      try {
        const reissueResponse = await Api.post<
          ReissueAtkResponseType,
          ReissueAtkRequestType
        >("/auth/reissue", { clientDeviceId });
        // zustand를 훅없이 사용
        useAuthStore.setState({
          atk: reissueResponse.data.accessToken,
        });

        // login check인 경우에는 silent login 처럼 요청을 다시 보낼 필요가 없으므로
        // 그냥 에러를 던지지 않고 끝낸다.
        if (error.config?.url?.includes("/auth/session")) {
          return reissueResponse;
        }

        // login check이 아닌 경우에는 atk를 새로 발급 받았으므로 다시 똑같은 요청을 보낸다.
        const resendConfig = { ...error.config };
        (resendConfig as AxiosRequestConfig).headers = {
          ...resendConfig.headers,
          Authorization: `Bearer ${reissueResponse.data.accessToken}`,
        };

        const recallResponse = await axios(resendConfig as AxiosRequestConfig);
        return recallResponse;
      } catch (err) {
        if (
          isLoginError(err) &&
          (err as LoginError).errorCode === LoginErrorCode.LOGIN_CHECK
        ) {
          throw err;
        }
        throw new LoginError(
          "error while reissuing rtk",
          LoginErrorCode.REISSUE_ERROR
        );
      }
    }

    throw error;
  }
);
