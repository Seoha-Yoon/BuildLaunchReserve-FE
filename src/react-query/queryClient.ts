import { QueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { useModalStore } from "../zustand";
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
      showErrorModal("서버가 응답하지 않습니다.");
    }
  } else if (isLoginError(error)) {
    // 로그인 관련 에러 처리는 AuthRequiredApp 컴포넌트로 이동
    if ((error as LoginError).errorCode !== LoginErrorCode.LOGIN_CHECK) {
      localStorage.removeItem(CLIENT_DEVICE_ID_KEY);
    }
  } else {
    showErrorModal(
      error instanceof Error ? error.message : "알 수 없는 오류가 발생했습니다."
    );
  }
}

export function generateQueryClient(): QueryClient {
  return new QueryClient({
    // MutationCache와 QueryCache를 사용하지 않아도 retry가 모두 끝난 후에 global error handler가 실행되는 것을 확인 했습니다.
    defaultOptions: {
      queries: {
        onError: queryErrorHandler, // R시 에러처리 (useQuery)
        staleTime: 0,
        cacheTime: 900000,
        retry: 0,
        useErrorBoundary: true,
      },
      mutations: {
        onError: queryErrorHandler, // CUD시 에러처리 (useMutation)
      },
    },
  });
}

export const queryClient = generateQueryClient();
