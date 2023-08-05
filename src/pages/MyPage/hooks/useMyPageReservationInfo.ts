import { useQuery } from "@tanstack/react-query";
import Api from "../../../services/ApiService";
import { UseMyPageResponseType } from "../../../model/MyPage.type";
import { queryKeys } from "../../../react-query/queryKeys";
import { useAuthStore } from "../../../zustand";

const retrieveMyPage = async () => {
  const response = await Api.get<UseMyPageResponseType>("/member/mypage");
  return response;
};

export const useMyPageReservationInfo = () => {
  const { isLoggedIn, atk } = useAuthStore();
  const {
    data: response,
    isSuccess,
    isError,
    error,
  } = useQuery({
    queryKey: [queryKeys.myPage],
    queryFn: () => retrieveMyPage(),
    enabled: isLoggedIn && atk !== null && atk.length > 0,
  });

  return { response, isError, error, isSuccess };
};
