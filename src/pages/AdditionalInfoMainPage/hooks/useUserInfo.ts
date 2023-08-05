import { useQuery } from "@tanstack/react-query";
import Api from "../../../services/ApiService";
import { queryKeys } from "../../../react-query/queryKeys";
import { useAuthStore } from "../../../zustand";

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
  const { isLoggedIn, atk } = useAuthStore();
  const {
    data: response,
    isSuccess,
    isError,
  } = useQuery<UserInfoResponse>({
    queryKey: [queryKeys.userInfo],
    queryFn: () => getUserInfo(),
    enabled: isLoggedIn && atk !== null && atk.length > 0,
  });

  return { response, isSuccess, isError };
};
