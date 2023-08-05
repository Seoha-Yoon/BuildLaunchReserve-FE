import { useQuery } from "@tanstack/react-query";
import Api from "../../../services/ApiService";
import { queryKeys } from "../../../react-query/queryKeys";

const getLoginStatus = async () => {
  const response = await Api.get<null>("/auth/session");
  return response;
};
export const useLoginCheck = (enabled: boolean) => {
  const {
    data: response,
    isSuccess,
    isError,
    error,
  } = useQuery({
    queryKey: [queryKeys.loginCheck],
    queryFn: () => getLoginStatus(),
    useErrorBoundary: false,
    enabled,
    refetchOnReconnect: false,
    refetchOnWindowFocus: false,
  });

  return { response, isError, error, isSuccess };
};
