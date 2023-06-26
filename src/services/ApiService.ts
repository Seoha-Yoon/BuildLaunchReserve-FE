import axios from "axios";

interface CommonResponse<T> {
  successOrNot: boolean;
  data: T;
  statusCode: string;
  message: string;
}

const axiosInstance = axios.create({
  baseURL: process.env.REACT_APP_API_HOST,
  withCredentials: true,
});

class Api {
  public static get = async <T>(url: string): Promise<CommonResponse<T>> => {
    const response = await axiosInstance.get<CommonResponse<T>>(url);
    if (!response.data.successOrNot) {
      throw new Error(response.data.message || "일시적인 오류가 발생했습니다.");
    }
    return response.data;
  };

  public static post = async <T>(
    url: string,
    data: any
  ): Promise<CommonResponse<T>> => {
    const response = await axiosInstance.post<CommonResponse<T>>(url, data);
    if (!response.data.successOrNot) {
      throw new Error(response.data.message || "일시적인 오류가 발생했습니다.");
    }
    return response.data;
  };

  public static put = async <T>(
    url: string,
    data: any
  ): Promise<CommonResponse<T>> => {
    const response = await axiosInstance.put<CommonResponse<T>>(url, data);
    if (!response.data.successOrNot) {
      throw new Error(response.data.message || "일시적인 오류가 발생했습니다.");
    }
    return response.data;
  };

  public static delete = async <T>(url: string): Promise<CommonResponse<T>> => {
    const response = await axiosInstance.delete<CommonResponse<T>>(url);
    if (!response.data.successOrNot) {
      throw new Error(response.data.message || "일시적인 오류가 발생했습니다.");
    }
    return response.data;
  };
}

export default Api;
