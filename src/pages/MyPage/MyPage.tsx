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
    userInfoResponse?.nickName &&
    userInfoResponse?.team &&
    myPageReservationInfoResponse?.data
  ) {
    return (
      <MyPageTemplate
        nickName={userInfoResponse.nickName}
        teamName={userInfoResponse.team}
        profileImgUrl={userInfoResponse.profileImgUrl}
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
