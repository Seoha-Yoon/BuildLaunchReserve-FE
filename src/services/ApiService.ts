/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import axios, { AxiosResponse, InternalAxiosRequestConfig } from "axios";
import { CommonResponse } from "./services.types";
import { useAuthStore } from "../zustand";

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
  }
  // reponse가 error인 경우에 대한 interceptor
);
