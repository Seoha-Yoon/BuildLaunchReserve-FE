export interface ReservationInfo {
  nickname?: string;
  profileImageUrl?: string;
  startTime: string;
  endTime: string;
}

export interface Thing {
  thingId: number;
  availStartTime: string;
  availEndTime: string;
  availDay: string;
  availReserveDayBefore: number;
  intervalMin: number;
}

export interface ReservationStatus {
  thingId: number;
  date: string;
  reservedDtoList: ReservationInfo[];
}

export interface ThingReserveStatus {
  isFree: boolean;
  isReserveAvailTime: boolean;
}

export interface TimeTableDetail {
  startTime: string;
  endTime: string;
  disable?: boolean;
}

export interface TimeTable {
  morning: TimeTableDetail[];
  afternoon: TimeTableDetail[];
}

export interface ReserveFormType {
  nickName?: string;
  reserveDate: string;
  startTime: string;
  endTime: string;
}
