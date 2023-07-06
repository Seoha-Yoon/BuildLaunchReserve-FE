import { Reservation } from "../../../pages";

export interface MyPageTemplateProps {
  nickName: string | undefined;
  teamName: string | undefined;
  profileImgUrl: string | undefined;
  scheduledReservation: Reservation[] | undefined;
  monthlyReservation: Reservation[] | undefined;
}
