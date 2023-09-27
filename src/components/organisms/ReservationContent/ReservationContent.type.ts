import {
  ReservationStatus,
  TimeTable,
  TimeTableDetail,
} from "../../../model/ReservationType";

export interface ReservationContentProps {
  timeTable?: TimeTable;
  reservations?: ReservationStatus | undefined;
  checkIsReserved: (time: TimeTableDetail) => void;
  handleReservationBtnClick: () => void;
  isBtnDisabled: (time: TimeTableDetail) => boolean;
}
