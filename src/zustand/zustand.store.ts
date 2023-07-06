import { create } from "zustand";
import {
  ReserveSelectAction,
  ReserveSelectState,
  MenuAction,
  MenuState,
  AuthState,
  AuthAction,
} from "./zustand.type";
import { ReservationInfo } from "../model/ReservationType";
import { MenuType } from "../pages/MainPage/hooks/MenuType";

export const useAuthStore = create<AuthState & AuthAction>((set) => ({
  isLoggedIn: false,
  atk: null,
  setIsLoggedIn: (isLoggedIn: boolean) => set({ isLoggedIn }),
  setAtk: (atk: string) => set({ atk }),
}));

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

export const useMenuStore = create<MenuState & MenuAction>((set) => ({
  selectedMenu: null,
  setSelectedMenu(menu: MenuType) {
    set(() => ({ selectedMenu: menu }));
  },
}));
