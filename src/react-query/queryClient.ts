import { QueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { useModalStore } from "../zustand";
import { CLIENT_DEVICE_ID_KEY } from "../common/commonContants";
import { isLoginError } from "../services";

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

// TODO : 다른 브랜치에서 수정하겠음
// 현재 이 앱 내에서 useReissueToken 제외 모든 쿼리들은 useErrorBoundary가 true로 설정되있다.
// 즉, 에러가 나면 바로 에러페이지가 띄워진다는 말
// 근데 그 상태에서 해쉬모달까지 뜨면 이상해짐
// 즉, 해쉬모달은 useReissueToken 쿼리에 대해서만 띄워져야 한다는 말
function queryErrorHandler(error: unknown) {
  // console.log("in react query error handler");
  // 공통 로그인 처리 에러핸들러
  if (isAxiosError(error)) {
    if (error.code === "ERR_NETWORK") {
      // 이거 오직 reissue Token 시에만 사용해야한다.
      showErrorModal("서버가 응답하지 않습니다."); 
    }
  } else if (isLoginError(error)) {
    localStorage.removeItem(CLIENT_DEVICE_ID_KEY);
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
        cacheTime: 0,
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
