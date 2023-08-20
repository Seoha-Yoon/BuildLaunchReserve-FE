/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import axios, {
  AxiosError,
  AxiosRequestConfig,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from "axios";
import { SERVER_STATUS } from "../react-query/constants";
import {
  CommonResponse,
  ReissueAtkRequestType,
  ReissueAtkResponseType,
} from "./services.types";
import { CLIENT_DEVICE_ID_KEY } from "../common/commonContants";
import { useAuthStore } from "../zustand";
import { BLReserveError, isBLRserveError } from "./BLReserveError";
import { LoginError, LoginErrorCode } from "./LoginError";

const axiosInstance = axios.create({
  baseURL: process.env.REACT_APP_API_HOST,
  withCredentials: true,
});

class Api {
  public static get = async <TResponse>(
    url: string,
    params?: object,
    headers?: object
  ): Promise<CommonResponse<TResponse>> => {
    const response = await axiosInstance.get<CommonResponse<TResponse>>(url, {
      params,
      headers,
    });

    // return handleResponse(response);
    return response.data;
  };

  public static post = async <T, TReqBody>(
    url: string,
    data: TReqBody
  ): Promise<CommonResponse<T>> => {
    const response = await axiosInstance.post<CommonResponse<T>>(url, data, {});
    return response.data;
  };

  public static put = async <T>(
    url: string,
    data: any
  ): Promise<CommonResponse<T>> => {
    const response = await axiosInstance.put<CommonResponse<T>>(url, data, {});
    return response.data;
  };

  public static delete = async <T>(
    url: string,
    data: any
  ): Promise<CommonResponse<T>> => {
    const response = await axiosInstance.delete<CommonResponse<T>>(url, {
      data,
    });
    // return handleResponse(response);
    return response.data;
  };
}

export default Api;

// axios request interceptor
axiosInstance.interceptors.request.use(
  (request: InternalAxiosRequestConfig) => {
    // console.log(
    //   request.url,
    //   useAuthStore.getState().atk ? "ATK exists" : "no ATK"
    // );

    // 모든 요청에 atk를 담아서 보내는 로직
    const { atk } = useAuthStore.getState();
    if (atk) {
      request.headers.Authorization = `Bearer ${atk}`;
    }
    return request;
  }
);

// axios response interceptor
axiosInstance.interceptors.response.use(
  // response가 정상적인 경우에 대한 interceptor
  (response: AxiosResponse) => {
    if (
      response.status === 200 &&
      (response as AxiosResponse<CommonResponse<any>>).data.successOrNot ===
        false
    ) {
      // TODO ReserveError 정의하기
      throw new Error(
        (response as AxiosResponse<CommonResponse<any>>).data.message ||
          "일시적인 오류가 발생했습니다."
      );
    }
    return response;
  },
  // reponse가 error인 경우에 대한 interceptor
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
      // reissue중 에러가 발생 했으므로 전역상태로 저장되있을 수 있는 atk 삭제
      useAuthStore.setState({ atk: null, isLoggedIn: false });
      throw new LoginError(
        "error while reissuing rtk",
        LoginErrorCode.REISSUE_ERROR
      );
    }

    // SLACK 로그인 과정 중에 발생한 에러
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

    // silent login이 필요한 경우
    if (
      (error.response?.data as CommonResponse<any>).statusCode ===
        SERVER_STATUS.INVALID_TOKEN_ERROR ||
      (error.response?.data as CommonResponse<any>).statusCode ===
        SERVER_STATUS.JWT_TOKEN_EXPIRED ||
      (error.response?.data as CommonResponse<any>).statusCode ===
        SERVER_STATUS.ATK_NOT_EXIST
    ) {
      // RTK 를 이용한 로그인 시도
      const clientDeviceId = localStorage.getItem(CLIENT_DEVICE_ID_KEY);
      try {
        const reissueResponse = await Api.post<
          ReissueAtkResponseType,
          ReissueAtkRequestType
        >("/auth/reissue", { clientDeviceId });

        useAuthStore.setState({
          atk: reissueResponse.data.accessToken,
          isLoggedIn: true,
        });

        // ATK를 새로 발급 받았으므로 다시 똑같은 요청을 보낸다.
        const resendConfig = { ...error.config };
        (resendConfig as AxiosRequestConfig).headers = {
          ...resendConfig.headers,
          Authorization: `Bearer ${reissueResponse.data.accessToken}`,
        };

        const recallResponse = await axios(resendConfig as AxiosRequestConfig);
        
        // 서버에서는 정상적이지 않은 상황이지만 (예를 들어 예약실패) 응답코드를 200으로 내려주는 경우가 있음
        // 이를 원래는 axios response interceptor에서 처리하였으나,
        // 여기서 바로 윗줄의 axios 호출은 interceptor를 타지 않아서, 이런 상황에 에러를 던지 도록 구현함.
        if (
          (recallResponse.data as CommonResponse<any>).successOrNot === false
        ) {
          throw new BLReserveError(
            (recallResponse.data as CommonResponse<any>).message ||
              "일시적인 오류가 발생했습니다."
          );
        }
        return recallResponse;
      } catch (err) {
        if (isBLRserveError(err)) {
          throw err;
        } else {
          useAuthStore.setState({ atk: null, isLoggedIn: false });
          throw new LoginError(
            "error while reissuing rtk",
            LoginErrorCode.REISSUE_ERROR
          );
        }
      }
    }

    throw error;
  }
);
