import { useQuery } from "@tanstack/react-query";
import Api from "../../../services/ApiService";
import { queryKeys } from "../../../react-query/queryKeys";
import { MINUTE } from "../../../react-query/constants";
import { useAuthStore } from "../../../zustand";

interface UserInfoResponse {
  nickName: string;
  email: string;
  profileImgUrl: string;
  center: string;
  team: string;
}

const getUserInfo = async (atk: string | null): Promise<UserInfoResponse> => {
  const response = await Api.get<UserInfoResponse>(
    "/member/info",
    {},
    {
      Authorization: `Bearer ${atk || ""}`,
    }
  );

  return response.data;
};

// 이 훅은 웹화면에 GNB에서 사용되기도 하고, 다른 컴포넌트들에서도 사용됨.
// GNB에서 사용할 경우 enabled = isLoggedIn 상태로 설정해서 로그인 시에만 쿼리가 실행되도록 하면 된다.
// 그외에 다른 컴포넌트에서User우는 무조건 enabled를 true로 하여 컴포넌트 마운트 시 바로 쿼리가
// 실행되게 하여 atk가 없을 때 발생하는 에러를 자동으로 핸들링하게 함.
export const useUserInfo = (enabled: boolean) => {
  const atk = useAuthStore((state) => state.atk);
  const {
    data: response,
    isSuccess,
    isError,
  } = useQuery<UserInfoResponse>({
    queryKey: [queryKeys.userInfo],
    queryFn: () => getUserInfo(atk),
    staleTime: 1 * MINUTE,
    cacheTime: 5 * MINUTE,
    enabled,
  });

  return { response, isSuccess, isError };
};
