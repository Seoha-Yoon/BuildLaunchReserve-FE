import { Reservation, UserInfoResponse } from "../../../pages";

export interface MyPageTemplateProps {
  scheduledReservation?: Reservation[];
  monthlyReservation?: Reservation[];
}
