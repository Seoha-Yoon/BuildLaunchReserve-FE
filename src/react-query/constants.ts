
// server api
export const REDIRECT_SLACK_PATH = "/auth/redirect-slack";

// FE routes
export const LOGIN_PAGE = "/login";

export const BUILD_CENTER = "build";
export const LAUNCH_CETNER = "launch";

export const SECOND = 1000;
export const MINUTE = 60 * 1000;

// server status
export enum SERVER_STATUS {
  INVALID_TOKEN_ERROR = "F103",
  JWT_TOKEN_EXPIRED = "F104",
  TOKEN_NOT_EXIST = "F105",
  SLACK_AUTH_ERROR = "F102",
  SLACK_CONNECTION_ERROR = "S005"
}
