import { useQuery } from "@tanstack/react-query";
import Api from "../../../services/ApiService";
import { queryKeys } from "../../../react-query/queryKeys";

const getLoginStatus = async () => {
  const response = await Api.get<null>(
    // 로그인 상태를 체크하기 위해 인증이 필요한 임의의 api 호출
    // axios interceptor에서 ?logiCheck=true 쿼리스트링으로 구분
    "/auth/session"
  );
  return response;
};
export const useLoginCheck = (enabled: boolean) => {
  const {
    data: response,
    isSuccess,
    isError,
    error,
  } = useQuery({
    // queryKey: [queryKeys.myPage],
    queryKey: [queryKeys.loginCheck], // 쿼리키를 같이 쓰면 어떡해!
    queryFn: () => getLoginStatus(),
    useErrorBoundary: false,
    enabled,
  });

  return { response, isError, error, isSuccess };
};
