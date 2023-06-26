import { ReservationStatus, TimeTable } from "../../../model/ReservationType";

export interface TimeTableType {
  timeTable: TimeTable;
  reservations?: ReservationStatus;
}
