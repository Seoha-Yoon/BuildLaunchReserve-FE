export const SERVER_URL = "https://localhost:8080"; // TODO 나중에 진짜 url로 바꾸기 env로 빼는 것 고려?
export const FE_URL = "https://localhost:3000"; // TODO 나중에 진짜 url로 바꾸기, env로 빼는것 고려?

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
}
