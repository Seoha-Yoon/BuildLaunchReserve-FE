import { useMyPageInfo } from "..";
import { MyPageTemplate } from "../../components";
import { useMyPageReservationInfo } from "./hooks";

export const MyPage = () => {
  const { response: myPageInfoResponse, isSuccess: myPageInfoIsSuccess } =
    useMyPageInfo(true);
  const {
    response: myPageReservationInfoResponse,
    isSuccess: myPageReservationInfoIsSuccess,
  } = useMyPageReservationInfo();

  if (
    myPageInfoIsSuccess &&
    myPageReservationInfoIsSuccess &&
    myPageInfoResponse?.data.nickName &&
    myPageInfoResponse?.data.team
  ) {
    return (
      <MyPageTemplate
        nickName={myPageInfoResponse.data.nickName}
        teamName={myPageInfoResponse.data.team}
        profileImgUrl={myPageInfoResponse.data.profileImgUrl}
        scheduledReservation={
          myPageReservationInfoResponse?.data.scheduledReservation
        }
        monthlyReservation={
          myPageReservationInfoResponse?.data.monthlyReservation
        }
      />
    );
  }
  return <div />;
};
