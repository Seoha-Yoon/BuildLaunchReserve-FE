// export enum BLReserveErrorCode {
//   NO_CLIENT_DEVICE_ID = "NO_CLIENT_DEVICE_ID",
//   REISSUE_ERROR = "REISSUE_ERROR",
//   SLACK_LOGIN_ERROR = "SLACK_LOGIN_ERROR",
//   INVALID_ACCESS_TOKEN = "INVALID_ACCESS_TOKEN",
//   API_SERVER_ERROR = "API_SERVER_ERROR",
// }

export class BLReserveError extends Error {
  // errorCode: BLReserveErrorCode;

  constructor(message: string) {
    super(message);
    this.name = "BLReserveError";
    // this.errorCode = errorCode || ;
  }
}

export const isBLRserveError = (error: any) => error instanceof BLReserveError;
