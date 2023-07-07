/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import axios, { AxiosError, AxiosRequestConfig, AxiosResponse } from "axios";
import { SERVER_STATUS } from "../react-query/constants";
import { LoginErrorCode, LoginError } from "./LoginError";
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
  clientDeviceId: string;
}

const axiosInstance = axios.create({
  baseURL: process.env.REACT_APP_API_HOST,
  withCredentials: true,
  headers: {
    Authorization:
      "Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzUxMiJ9.eyJpc3MiOiJCdWlsZExhdW5jaFJlc2VydmUiLCJpYXQiOjE2ODg0NDMzMzAsImV4cCI6MTY4ODQ1NDEzMCwic3ViIjoiQVRLIiwiaWQiOjIsImFkbWluIjpmYWxzZX0.xfWztrvdYM-_Jqc1ieSMRWeBefNcJ3tJi2rCULUiXtFUTjQuty0fjvFhczyA5dP3736aXunNK2AERLWkF-RrWg",
  }, // 임시 헤더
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

// axios interceptor
axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => {
    if (
      response.status === 200 &&
      (response as AxiosResponse<CommonResponse<any>>).data.successOrNot ===
        false
    ) {
      throw new Error(response.data.message || "일시적인 오류가 발생했습니다.");
    }
    return response;
  },
  // TODO 디버거에 breakpoint 설정해서 원하는 상황에만 에러가 핸들리되는지 확인
  async (error: AxiosError) => {
    // reissue 도중에 에러가 나도 두번째 if문으로 처리 되므로 여기서 reissue도중 에러가 난 상황은 걸러야함
    // 안그러면 무한루프...
    if (error.config?.url === "/auth/reissue") {
      throw new LoginError(
        "error while reissuing rtk",
        LoginErrorCode.REISSUE_ERROR
      );
    }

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
      if (clientDeviceId === null) {
        // alert("no client device id");
        throw new LoginError(
          "reissueRTK error: no clientDeviceId found in localStorage",
          LoginErrorCode.NO_CLIENT_DEVICE_ID
        );
      }
      try {
        const reissueResponse = await Api.post<
          ReissueAtkResponseType,
          ReissueAtkRequestType
        >("/auth/reissue", { clientDeviceId });
        // zustand를 훅없이 사용
        useAuthStore.setState({
          atk: reissueResponse.data.accessToken,
          isLoggedIn: true,
        });

        // atk를 새로 발급 받았으므로 다시 똑같은 요청을 보낸다.
        const resendConfig = { ...error.config };
        (resendConfig as AxiosRequestConfig).headers = {
          ...resendConfig.headers,
          Authorization: `Bearer ${reissueResponse.data.accessToken}`,
        };

        const recallResponse = await axios(resendConfig as AxiosRequestConfig);
        return recallResponse;
      } catch (err) {
        // TODO 여기서 error가 /auth/reissue로 요청을 보내다가 난 오류 랴면,
        // 분기 처리해서 LoginErrorCode 상세하게 나눌수 있을듯
        // 굳이?
        console.log(err);
        throw new LoginError(
          "error while reissuing rtk",
          LoginErrorCode.REISSUE_ERROR
        );
      }
    }

    throw error;
  }
);
