import { useQuery } from "@tanstack/react-query";
import Api from "../../../services/ApiService";
import { UseMyPageResponseType } from "../../../model/MyPage.type";
import { queryKeys } from "../../../react-query/queryKeys";

const retrieveMyPage = async () => {
  const response = await Api.get<UseMyPageResponseType>("/member/mypage");
  return response;
};
export const useMyPageReservationInfo = () => {
  const {
    data: response,
    isSuccess,
    isError,
    error,
  } = useQuery({
    queryKey: [queryKeys.myPage],
    queryFn: () => retrieveMyPage(),
  });

  return { response, isError, error, isSuccess };
};
