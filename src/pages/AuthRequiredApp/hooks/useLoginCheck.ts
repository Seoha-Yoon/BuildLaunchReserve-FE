import { useQuery } from "@tanstack/react-query";
// import { useEffect } from "react";
import Api from "../../../services/ApiService";
import { UseMyPageResponseType } from "../../../model/MyPage.type";
import { queryKeys } from "../../../react-query/queryKeys";
import { useAuthStore } from "../../../zustand";

const getLoginStatus = async (atk: string | null) => {
  const response = await Api.get<UseMyPageResponseType>(
    // 로그인 상태를 체크하기 위해 인증이 필요한 임의의 api 호출
    // axios interceptor에서 ?logiCheck=true 쿼리스트링으로 구분
    "/organization/teams?loginCheck=true",
    {
      center: "buildcenter",
    },
    {},
    atk
  );
  return response;
};
export const useLoginCheck = () => {
  const atk = useAuthStore((state) => state.atk);

  const {
    data: response,
    isSuccess,
    isError,
    error,
  } = useQuery({
    queryKey: [queryKeys.myPage, atk],
    queryFn: () => getLoginStatus(atk),
    useErrorBoundary: false,
  });

  return { response, isError, error, isSuccess };
};
