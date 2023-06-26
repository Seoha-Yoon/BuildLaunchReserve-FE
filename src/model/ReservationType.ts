export interface ReservationInfo {
  nickname: string;
  profileImageUrl: string;
  startTime: string;
  endTime: string;
}

export interface ReservationRule {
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

export interface TimeTableDetail {
  startTime: string;
  endTime: string;
}

export interface TimeTable {
  morning: TimeTableDetail[];
  afternoon: TimeTableDetail[];
}
