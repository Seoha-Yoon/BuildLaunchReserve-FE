import {
  ReservationStatus,
  TimeTable,
  TimeTableDetail,
} from "../../../model/ReservationType";

export interface TimeTableType {
  timeTable: TimeTable;
  reservations?: ReservationStatus;
  checkReserveState: (time: TimeTableDetail) => void;
  isBtnDisabled: (time: TimeTableDetail) => boolean;
}
