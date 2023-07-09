import { useQuery } from "@tanstack/react-query";
import Api from "../../../services/ApiService";
import { queryKeys } from "../../../react-query/queryKeys";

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

export const useUserInfo = (enabled: boolean) => {
  const {
    data: response,
    isSuccess,
    isError,
  } = useQuery<UserInfoResponse>({
    queryKey: [queryKeys.userInfo],
    queryFn: () => getUserInfo(),
    enabled,
    // useErrorBoundary: false,
  });

  return { response, isSuccess, isError };
};
