export enum AuthErrorCode {
  REISSUE_ERROR = "REISSUE_ERROR",
  SLACK_LOGIN_ERROR = "SLACK_LOGIN_ERROR",
}

export class AuthError extends Error {
  errorCode: AuthErrorCode;

  constructor(message: string, errorCode: AuthErrorCode) {
    super(message);
    this.name = "LoginError";
    this.errorCode = errorCode;
  }
}

export const isAuthError = (error: any) => error instanceof AuthError;
