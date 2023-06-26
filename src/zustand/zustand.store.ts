import { create } from "zustand";
import { ReserveSelectAction, ReserveSelectState } from "./zustand.type";
import { ReservationInfo } from "../model/ReservationType";

export const useReservationStore = create<
  ReserveSelectState & ReserveSelectAction
>((set) => ({
  selectedDate: new Date(),
  selectedTime: "",
  isReserved: false,
  selectedInfo: undefined,
  setSelectedDate(date) {
    set(() => ({ selectedDate: date }));
  },
  setSelectedTime(time: string) {
    set(() => ({ selectedTime: time }));
  },
  setIsReserved(status) {
    set(() => ({ isReserved: status }));
  },
  setSelectedInfo(info: ReservationInfo | undefined) {
    set(() => ({ selectedInfo: info }));
  },
}));
