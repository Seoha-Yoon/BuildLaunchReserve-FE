import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import Api from "../../../services/ApiService";
import { queryKeys } from "../../../react-query/queryKeys";
import { useAuthStore } from "../../../zustand";

const getLoginStatus = async () => {
  const response = await Api.get<null>("/auth/session");
  return response;
};
export const useLoginCheck = (enabled: boolean) => {
  const { setIsLoggedIn } = useAuthStore();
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

  useEffect(() => {
    if (isSuccess) {
      setIsLoggedIn(true);
    }
  }, [isSuccess]);

  return { response, isError, error, isSuccess };
};
