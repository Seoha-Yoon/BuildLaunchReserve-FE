import { QueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { useModalStore } from "../zustand";
import { CommonResponse } from "../services";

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

function mutationErrorHandler(error: unknown) {
  // 공통 로그인 처리 에러핸들러
  if (isAxiosError(error)) {
    if (error.code === "ERR_NETWORK") {
      showErrorModal("서버가 응답하지 않습니다.");
      return;
    }
    if (error.code === "ERR_BAD_REQUEST") {
      if (error.config?.url?.includes("/enroll/team")) {
        showErrorModal(
          "팀 정보를 등록하던 중에 오류가 발생했습니다. 다시 시도해주세요"
        );
      }
    }
  } else {
    showErrorModal(
      error instanceof Error ? error.message : "알 수 없는 오류가 발생했습니다."
    );
  }
}

function shouldRetry<TError>(failureCount: number, error: TError): boolean {
  if (isAxiosError(error)) {
    if (!error.config?.url?.includes("reissue")) {
      if (
        (error.response?.data as CommonResponse<null>).statusCode === "F104"
      ) {
        console.log(error);
        console.log(failureCount); // 딱 3번만 시도
        return failureCount < 3;
      }
      return false;
    }

    return false;
  }

  return false;
}

export function generateQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        // query의 경우 에러 처리를 error boundary로 위임
        staleTime: 0,
        cacheTime: 0,
        retry: shouldRetry,
        retryDelay: (attemptIndex) => Math.min(300 * 2 ** attemptIndex, 30000), // 임의로 설정
        useErrorBoundary: true,
      },
      mutations: {
        onError: mutationErrorHandler, // CUD시 에러처리 (useMutation)
        retry: shouldRetry,
        retryDelay: (attemptIndex) => Math.min(300 * 2 ** attemptIndex, 30000), // 임의로 설정
      },
    },
  });
}

export const queryClient = generateQueryClient();
