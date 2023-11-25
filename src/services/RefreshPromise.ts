import { reissueToken } from "../pages";
import { CommonResponse, ReissueAtkResponseType } from "./services.types";

let refreshPromise: Promise<CommonResponse<ReissueAtkResponseType>> | null;

export const refreshToken = () => {
  if (!refreshPromise) {
    // start a refresh request only if one isn't in flight
    // refreshPromise = axios(...).then((res) => {
    //   // ... reset token
    //   refreshPromise = null;
    // });
    refreshPromise = reissueToken().then((res) => {
      refreshPromise = null;
      return res;
    });
  }
  return refreshPromise;
};
