import { useQuery } from "@tanstack/react-query";
import Api from "../../../services/ApiService";
import { queryKeys } from "../../../react-query/queryKeys";
import { MINUTE } from "../../../react-query/constants";
import { useAuthStore } from "../../../zustand";

interface MyPageInfoResponse {
  nickName: string;
  email: string;
  profileImgUrl: string;
  center: string;
  team: string;
}

const getMyPageInfo = async (atk: string | null) => {
  const response = await Api.get<MyPageInfoResponse>(
    "/member/info",
    {},
    {
      Authorization: `Bearer ${atk || ""}`,
    }
  );

  return response;
};

export const useMyPageInfo = () => {
  const atk = useAuthStore((state) => state.atk);
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
  const {
    data: response,
    isSuccess,
    isError,
  } = useQuery({
    queryKey: [queryKeys.myPageInfo],
    queryFn: () => getMyPageInfo(atk),
    staleTime: 1 * MINUTE,
    cacheTime: 5 * MINUTE,
    enabled: isLoggedIn,
  });

  return { response, isSuccess, isError };
};
