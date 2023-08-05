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

export enum LoginErrorCode {
  NO_CLIENT_DEVICE_ID = "NO_CLIENT_DEVICE_ID",
  REISSUE_ERROR = "REISSUE_ERROR",
  LOGIN_CHECK = "LOGIN_CHECK",
  SLACK_LOGIN_ERROR = "SLACK_LOGIN_ERROR",
  INVALID_ACCESS_TOKEN = "INVALID_ACCESS_TOKEN",
  API_SERVER_ERROR = "API_SERVER_ERROR",
}

export class LoginError extends Error {
  errorCode: LoginErrorCode;

  constructor(message: string, errorCode: LoginErrorCode) {
    super(message);
    this.name = "LoginError";
    this.errorCode = errorCode;
  }
}

export const isLoginError = (error: any) => error instanceof LoginError;
