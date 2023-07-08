import { useQuery } from "@tanstack/react-query";
// import { useEffect } from "react";
import Api from "../../../services/ApiService";
import { UseMyPageResponseType } from "../../../model/MyPage.type";
import { queryKeys } from "../../../react-query/queryKeys";
import { useAuthStore } from "../../../zustand";

const getLoginStatus = async (atk: string | null) => {
  const response = await Api.get<UseMyPageResponseType>(
    // 로그인 상태를 체크하기 위해 인증이 필요한 임의의 api 호출
    "/member/mypage?loginCheck=true",
    {},
    {},
    atk
  );
  return response;
};
export const useLoginCheck = () => {
  const atk = useAuthStore((state) => state.atk);
  // const setIsLoggedIn = useAuthStore((state) => state.setIsLoggedIn);
  // useEffect(() => {
  //   if (atk) {
  //     setIsLoggedIn(true);
  //   }
  // }, [atk]);

  const {
    data: response,
    isSuccess,
    isError,
    error,
  } = useQuery({
    queryKey: [queryKeys.myPage, atk],
    queryFn: () => getLoginStatus(atk),
    staleTime: 0,
    cacheTime: 0,
    useErrorBoundary: false,
  });

  return { response, isError, error, isSuccess };
};
