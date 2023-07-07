import { useQuery } from "@tanstack/react-query";
import Api from "../../../services/ApiService";
import { UseMyPageResponseType } from "../../../model/MyPage.type";
import { queryKeys } from "../../../react-query/queryKeys";
import { useAuthStore } from "../../../zustand";

const retrieveMyPage = async (atk: string | null) => {
  const response = await Api.get<UseMyPageResponseType>(
    "/member/mypage",
    {},
    {},
    atk
  );
  return response;
};
export const useMyPageReservationInfo = () => {
  const atk = useAuthStore((state) => state.atk);
  const {
    data: response,
    isSuccess,
    isError,
    error,
  } = useQuery({
    queryKey: [queryKeys.myPage, atk],
    queryFn: () => retrieveMyPage(atk),
    staleTime: 300000,
    cacheTime: 900000,
  });

  return { response, isError, error, isSuccess };
};
