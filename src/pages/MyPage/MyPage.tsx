import { useUserInfo } from "../AdditionalInfoMainPage/hooks";
import { MyPageTemplate } from "../../components";
import { useMyPageReservationInfo } from "./hooks";

export const MyPage = () => {
  const { response: userInfoResponse, isSuccess: userInfoIsSuccess } =
    useUserInfo(true);
  const {
    response: myPageReservationInfoResponse,
    isSuccess: myPageReservationInfoIsSuccess,
  } = useMyPageReservationInfo();

  if (
    userInfoIsSuccess &&
    myPageReservationInfoIsSuccess &&
    userInfoResponse?.data.nickName &&
    userInfoResponse?.data.team
  ) {
    return (
      <MyPageTemplate
        nickName={userInfoResponse.data.nickName}
        teamName={userInfoResponse.data.team}
        profileImgUrl={userInfoResponse.data.profileImgUrl}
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
