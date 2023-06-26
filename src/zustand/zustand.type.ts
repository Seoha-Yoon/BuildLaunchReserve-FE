import { ReservationInfo } from "../model/ReservationType";

export interface ReserveSelectState {
  selectedDate: Date | null;
  selectedTime: string;
  isReserved: boolean;
  selectedInfo: ReservationInfo | undefined;
}

export interface ReserveSelectAction {
  setSelectedDate: (date: Date | null) => void;
  setSelectedTime: (time: string) => void;
  setIsReserved: (status: boolean) => void;
  setSelectedInfo: (info: ReservationInfo | undefined) => void;
}
