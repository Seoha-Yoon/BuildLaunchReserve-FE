export const CLIENT_DEVICE_ID_KEY = "blreserve_cid";

export enum EBoolean {
  TRUE = "true",
  FASLE = "false",
}

export enum EReservationStatus {
  INPROGRESS = "INPROGRESS",
  SCHEDULED = "SCHEDULED",
  COMPLETED = "COMPLETED",
}

export enum EAvailDay {
  ALL = "전일",
  WEEKDAYS = "평일",
  WEEKEND = "주말",
}

export const CenterId = {
  buildCenterId: 1,
  launchCenterId: 2,
};
