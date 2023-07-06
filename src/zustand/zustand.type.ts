import { MenuType } from "../pages/MainPage/hooks/MenuType";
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
export interface MenuState {
  selectedMenu: MenuType | null;
}

export interface MenuAction {
  setSelectedMenu: (menu: MenuType) => void;
}

export interface AuthState {
  isLoggedIn: boolean;
  atk: string | null;
}

export interface AuthAction {
  setIsLoggedIn: (isLoggedIn: boolean) => void;
  setAtk: (atk: string) => void;
}
