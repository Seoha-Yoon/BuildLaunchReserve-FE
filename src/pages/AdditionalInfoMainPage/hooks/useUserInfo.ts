import { useQuery } from "@tanstack/react-query";
import Api from "../../../services/ApiService";
import { queryKeys } from "../../../react-query/queryKeys";
import { useIsAuthenticated } from "../../AuthRequiredApp/hooks/useIsAuthenticated";

interface UserInfoResponse {
  nickName: string;
  email: string;
  profileImgUrl: string;
  center: string;
  team: string;
  first: boolean;
}

const getUserInfo = async (): Promise<UserInfoResponse> => {
  const response = await Api.get<UserInfoResponse>("/member/info", {});

  return response.data;
};

export const useUserInfo = () => {
  const isAuthenticated = useIsAuthenticated();
  const {
    data: response,
    isSuccess,
    isError,
  } = useQuery<UserInfoResponse>({
    queryKey: [queryKeys.userInfo],
    queryFn: () => getUserInfo(),
    enabled: isAuthenticated,
  });

  return { response, isSuccess, isError };
};
