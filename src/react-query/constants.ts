// server api
export const REDIRECT_SLACK_PATH = "/auth/redirect-slack";

export const BUILD_CENTER = "build";
export const LAUNCH_CETNER = "launch";

export const SECOND = 1000;
export const MINUTE = 60 * 1000;

// server status
export enum SERVER_STATUS {
  INVALID_TOKEN_ERROR = "F103",
  JWT_TOKEN_EXPIRED = "F104",
  ATK_NOT_EXIST = "F105",
  RTK_NOT_EXIST = "F108",
  SLACK_AUTH_ERROR = "F102",
  SLACK_CONNECTION_ERROR = "S005",
  COOKIE_REQUIRED = "S006",
}

/// //////////
// 부가 설명 //
/// //////////

/// /////////////////////////
// ATK_NOT_EXIST = "F105", //
/// /////////////////////////
// ATK는 FE앱의 전역상태로 관리됨. 따라서 FE앱을 거치지 않고 브라우저 주소창을 통해 직접 BE API 호출 시 받을 수 있는 응답.
// 우리 앱의 경우, 앱이 실행되고 로그인 버튼을 클릭해서든 자동로그인 기능으로든 한번이라도 로그인이 된 상태라면, atk가 전역변수로 설정되므로 atk를 안담아서 보낼일은 없음.
// 물론 전역변수로 설정된 ATK가 낡아버리면 만료됬다는 오류는 오겠지
// 그럼 정말로 이 에러를 맞딱드릴일이 없나?.. 아직까지는 없는듯..

/// /////////////////////////
// RTK_NOT_EXIST = "F108", //
/// /////////////////////////
// 쿠키가 없다면 BE interceptor에서 COOKIE_REQUIRED 응답을 내려주고 끝나고,
// 쿠키가 있다면 BE interceptor에서 request의 attribute에 rtk를 설정하므로, 사실상 받을일 없는 응답

/// ////////////////////////////
// COOKIE_REQUIRED = "S006", //
/// ////////////////////////////
// 쿠키없는 상태에서 메인화면 띄우면 나는 에러
// 혹은 로그인 된 상태에서 의도적으로 브라우저의 캐시를 지우거나...
// 두 경우 모두 FE에서 정상적으로 처리됨.
