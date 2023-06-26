import { ReservationStatus, TimeTable } from "../../../model/ReservationType";

export interface ReservationContentProps {
  timeTable?: TimeTable;
  reservations?: ReservationStatus | undefined;
}
