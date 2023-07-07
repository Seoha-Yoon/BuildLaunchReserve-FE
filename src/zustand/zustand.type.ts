import {
  ReservationInfo,
  ReserveFormType,
  Thing,
  TimeTableDetail,
} from "../model/ReservationType";

// 예약 페이지 내 헹동들 (예약 페이지 벗어날 때 reset)
export interface ReserveSelectState {
  selectedDate: Date | null;
  selectedTime: TimeTableDetail;
  isReserved: boolean;
  selectedInfo: ReservationInfo | undefined;
}

export interface ReserveSelectAction {
  setSelectedDate: (date: Date | null) => void;
  setSelectedTime: (time: TimeTableDetail) => void;
  setIsReserved: (status: boolean) => void;
  setSelectedInfo: (info: ReservationInfo | undefined) => void;
  reset: () => void;
}

// 메인페이지 -> 예약페이지 thing 선택
export interface ThingSelectState {
  selectedThing: Thing | undefined;
  thingImgUrl: string;
}

export interface ThingSelectAction {
  setSelectedThing: (thing: Thing | undefined) => void;
  setThingImgUrl: (url: string) => void;
  reset: () => void;
}

// 예약페이지 -> 예약 완료 페이지
export interface ReserveCompleteState {
  reserveCompleteInfo: ReserveFormType | null;
}

export interface ReserveCompleteAction {
  setReserveCompleteInfo: (info: ReserveFormType | null) => void;
}

export interface ModalState {
  headerTitle: string;
  mainContent: string[];
  modalType: string;
}

export interface ModalAction {
  setHeaderTitle: (title: string) => void;
  setMainContent: (contents: string[]) => void;
  setModalType: (type: string) => void;
  reset: () => void;
}

export interface AuthState {
  isLoggedIn: boolean;
  atk: string | null;
  isFirst: boolean;
}

export interface AuthAction {
  setIsLoggedIn: (isLoggedIn: boolean) => void;
  setAtk: (atk: string) => void;
  setIsFirst: (isFirst: boolean) => void;
}

export interface ReserveCancelState {
  reservedThingId: number | null;
  reservedInfo: ReserveFormType | null;
}

export interface ReserveCancelAction {
  setReservedThingId: (thingId: number) => void;
  setReservedInfo: (info: ReserveFormType | null) => void;
}
