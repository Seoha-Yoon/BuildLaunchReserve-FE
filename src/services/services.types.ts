export interface CommonResponse<T> {
  successOrNot: boolean;
  data: T;
  statusCode: string;
  message: string;
}

export interface ReissueAtkResponseType {
  accessToken: string;
}

export interface ReissueAtkRequestType {
  clientDeviceId: string | null;
}
