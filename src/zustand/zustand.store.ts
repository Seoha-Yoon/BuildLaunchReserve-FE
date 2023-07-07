import { create } from "zustand";
import { devtools } from "zustand/middleware";
import {
  ModalAction,
  ModalState,
  ReserveCompleteAction,
  ReserveCompleteState,
  ReserveSelectAction,
  ReserveSelectState,
  ThingSelectAction,
  ThingSelectState,
  AuthState,
  AuthAction,
  ReserveCancelState,
  ReserveCancelAction,
} from "./zustand.type";
import {
  ReservationInfo,
  ReserveFormType,
  Thing,
  TimeTableDetail,
} from "../model/ReservationType";

const initReservationState = {
  selectedDate: new Date(),
  selectedTime: { startTime: "", endTime: "" },
  isReserved: false,
  selectedInfo: undefined,
};

export const useAuthStore = create<AuthState & AuthAction>((set) => ({
  isFirst: true,
  isLoggedIn: false,
  atk: null,
  setIsLoggedIn: (isLoggedIn: boolean) => set({ isLoggedIn }),
  setAtk: (atk: string) => set({ atk }),
  setIsFirst: (isFirst: boolean) => set({ isFirst }),
}));

export const useReservationStore = create<
  ReserveSelectState & ReserveSelectAction
>()(
  devtools((set) => ({
    ...initReservationState,
    setSelectedDate(date) {
      set(() => ({ selectedDate: date }));
    },
    setSelectedTime(time: TimeTableDetail) {
      set(() => ({ selectedTime: time }));
    },
    setIsReserved(status) {
      set(() => ({ isReserved: status }));
    },
    setSelectedInfo(info: ReservationInfo | undefined) {
      set(() => ({ selectedInfo: info }));
    },
    reset: () => {
      set(initReservationState);
    },
  }))
);

const initThingState = {
  selectedThing: undefined,
  thingImgUrl: "",
};
export const useThingStore = create<ThingSelectState & ThingSelectAction>()(
  devtools((set) => ({
    ...initThingState,
    setSelectedThing(thing: Thing | undefined) {
      set(() => ({ selectedThing: thing }));
    },
    setThingImgUrl(url: string) {
      set(() => ({ thingImgUrl: url }));
    },
    reset: () => {
      set(initThingState);
    },
  }))
);

export const useReserveCompleteStore = create<
  ReserveCompleteState & ReserveCompleteAction
>()(
  devtools((set) => ({
    reserveCompleteInfo: null,
    setReserveCompleteInfo(info: ReserveFormType | null) {
      set(() => ({ reserveCompleteInfo: info }));
    },
  }))
);

const initModalState = {
  headerTitle: "",
  mainContent: [""],
  modalType: "",
};

export const useModalStore = create<ModalState & ModalAction>()(
  devtools((set) => ({
    ...initModalState,
    setHeaderTitle(title: string) {
      set(() => ({ headerTitle: title }));
    },
    setMainContent(contents: string[]) {
      set(() => ({ mainContent: contents }));
    },
    setModalType(type: string) {
      set(() => ({ modalType: type }));
    },
    reset: () => {
      set(initModalState);
    },
  }))
);

export const useReserveCancelStore = create<
  ReserveCancelState & ReserveCancelAction
>()(
  devtools((set) => ({
    reservedThingId: null,
    reservedInfo: null,
    setReservedThingId(thingId: number) {
      set(() => ({ reservedThingId: thingId }));
    },
    setReservedInfo(info: ReserveFormType | null) {
      set(() => ({ reservedInfo: info }));
    },
  }))
);
