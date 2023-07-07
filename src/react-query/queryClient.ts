import { QueryClient } from "@tanstack/react-query";
import { AxiosError, isAxiosError } from "axios";
import { useModalStore } from "../zustand";
import { FE_URL, LOGIN_PAGE } from "./constants";
import {
  LoginError,
  LoginErrorCode,
  isLoginError,
} from "../services/LoginError";
import { CLIENT_DEVICE_ID_KEY } from "../common/commonContants";

function showErrorModal(errorMessage: string): void {
  useModalStore.setState({
    headerTitle: "에러가 발생했습니다.",
    mainContent: [errorMessage || "알 수 없는 오류가 발생했습니다."],
  });
  if (window.location.hash === "#confirm") {
    window.location.replace("#error");
  }
  window.location.assign("#error");
}

function queryErrorHandler(error: unknown) {
  // 공통 로그인 처리 에러핸들러
  if (isAxiosError(error)) {
    if (error.code === "ERR_NETWORK") {
      // TODO toast 띄워주기
      showErrorModal("network error");
      // alert("network error");
    }
  }
  if (isLoginError(error)) {
    if (
      (error as LoginError).errorCode === LoginErrorCode.NO_CLIENT_DEVICE_ID
    ) {
      showErrorModal("로그인이 필요한 기능입니다.");
      // alert("로그인이 필요한 기능입니다.");
    } else if (
      (error as LoginError).errorCode === LoginErrorCode.REISSUE_ERROR
    ) {
      showErrorModal(
        `로그인 도중 에러가 발생했습니다. 다시 로그인 해주세요.${
          (error as LoginError).message
        }`
      );
      // alert(
      //   `로그인 도중 에러가 발생했습니다. 다시 로그인 해주세요.${
      //     (error as LoginError).message
      //   }`
      // );
    }
    localStorage.removeItem(CLIENT_DEVICE_ID_KEY);
    window.location.href = FE_URL + LOGIN_PAGE;
  } else {
    showErrorModal(
      error instanceof Error ? error.message : "알 수 없는 오류가 발생했습니다."
    );
  }
}

function shouldRetry(failureCount: number, error: unknown): boolean {
  if (isAxiosError(error)) {
    // network error 와 internal server error 시에만 retry 함
    // 아래 에러들이 해당 상황들을 catch
    // 필요하면 다른 에러들도 가져올것
    if (
      error.code === AxiosError.ERR_NETWORK ||
      error.code === AxiosError.ECONNABORTED ||
      error.code === AxiosError.ERR_CANCELED
    ) {
      return failureCount < 3;
    }
  }
  return false;
}

export function generateQueryClient(): QueryClient {
  return new QueryClient({
    // MutationCache와 QueryCache를 사용하지 않아도 retry가 모두 끝난 후에 global error handler가 실행되는 것을 확인 했습니다.
    defaultOptions: {
      queries: {
        onError: queryErrorHandler, // R시 에러처리 (useQuery)
        staleTime: 0,
        cacheTime: 900000,
        retry: shouldRetry,
      },
      mutations: {
        onError: queryErrorHandler, // CUD시 에러처리 (useMutation)
      },
    },
  });
}

export const queryClient = generateQueryClient();
