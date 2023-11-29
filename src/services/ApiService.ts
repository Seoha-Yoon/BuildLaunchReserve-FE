/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import axios, {
  AxiosRequestConfig,
  AxiosResponse,
  InternalAxiosRequestConfig,
  isAxiosError,
} from "axios";
import { CommonResponse } from "./services.types";
import { useAuthStore } from "../zustand";
import { refreshToken } from "./RefreshPromise";
import { ResponseStatus } from "./ResponseStatus.type";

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
    // 모든 요청에 atk를 담아서 보내는 로직
    const { atk } = useAuthStore.getState();
    if (atk) {
      console.log("in request interceptor:", atk);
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
      throw new Error(
        (response as AxiosResponse<CommonResponse<any>>).data.message ||
          "일시적인 오류가 발생했습니다."
      );
    }
    return response;
  },
  async (error: any) => {
    if (!isAxiosError(error)) {
      throw error;
    }

    // TODO console.log 제거
    // reissue
    // reissue는 재시도 하지 않음
    if (!error.config?.url?.includes("reissue")) {
      const serverStatus = (error.response?.data as CommonResponse<null>)
        .statusCode;
      if (
        serverStatus === ResponseStatus.ATK_NOT_EXIST ||
        serverStatus === ResponseStatus.INVALID_TOKEN ||
        serverStatus === ResponseStatus.JWT_TOKEN_EXPIRED
      ) {
        // TODO 여기서 세션이 만료되었다는 에러 throw에줘서 error boundary에서 "올바르지 않은 동작입니다" 가아니라 다른 메세지 보여주기 -> 에러 데이터 보고 그걸로 판단하자 error 던지지 말고
        // TODO 예전 구현 보면서 미비한거 채우기?
        const refreshPromise = await refreshToken();
        useAuthStore.setState({ isLoggedIn: true });
        useAuthStore.setState({ atk: refreshPromise.data.accessToken });
        console.log("new ATK", refreshPromise.data.accessToken);

        const resendConfig = { ...error.config };
        (resendConfig as AxiosRequestConfig).headers = {
          ...resendConfig.headers,
          Authorization: `Bearer ${refreshPromise.data.accessToken}`,
        };

        console.log("resending request", error.config?.url);
        const resendRequest = await axios(resendConfig as AxiosRequestConfig);
        // TODO reissue일 때는 200인데 success or not이 false인 경우는 없어서 이전 코드 처럼 처리할 필요 없을걸?
        return resendRequest;
      }
    }

    throw error; // async 함수라서 rejected Promise를 만들어주기 위함
  }
);
