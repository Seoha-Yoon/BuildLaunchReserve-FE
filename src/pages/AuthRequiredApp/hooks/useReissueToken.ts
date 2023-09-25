import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import jwtDecode from "jwt-decode";
import Api from "../../../services/ApiService";
import { queryKeys } from "../../../react-query/queryKeys";
import { useAuthStore } from "../../../zustand";
import {
  ReissueAtkRequestType,
  ReissueAtkResponseType,
} from "../../../services";
import { CLIENT_DEVICE_ID_KEY } from "../../../common/commonContants";
import { BuildLaunchJWT } from "../../../model/BuildLaunchJWT.type";
import { REISSUE_ERROR, SECOND } from "../../../react-query";

const reissueToken = async () => {
  const clientDeviceId = localStorage.getItem(CLIENT_DEVICE_ID_KEY);
  const response = await Api.post<
    ReissueAtkResponseType,
    ReissueAtkRequestType
  >("/auth/reissue", { clientDeviceId });
  return response;
};

export const useReissueToken = (enabled: boolean) => {
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
  const setIsLoggedIn = useAuthStore((state) => state.setIsLoggedIn);
  const setAtk = useAuthStore((state) => state.setAtk);
  const {
    data: response,
    isSuccess,
    isError,
    error,
  } = useQuery({
    queryKey: [queryKeys.loginCheck],
    queryFn: () => reissueToken(),
    enabled,
    refetchOnReconnect: false,
    refetchOnWindowFocus: false,
    refetchInterval: (data) => {
      if (data === undefined) {
        return false;
      }
      const jwt = jwtDecode<BuildLaunchJWT>(data.data.accessToken);
      const atkLifeSpan = jwt.exp - jwt.iat;
      return Math.floor(atkLifeSpan * 0.9) * SECOND;
    },
    refetchIntervalInBackground: true,
    useErrorBoundary: false, // 로그인 되지 않은 상태에서는 error boundary 사용하지 않고, 로그인 되있을 때만 에러 바운더리 사용
  });

  useEffect(() => {
    if (isSuccess && response.data.accessToken) {
      setIsLoggedIn(true);
      setAtk(response.data.accessToken);
    }
  }, [isSuccess, response?.data]);

  // TODO error boundary에서 reissue 실패시 새로고침 방식으로 로딩하면 이거 필요없음
  useEffect(() => {
    if (isLoggedIn && isError) {
      throw new Error(REISSUE_ERROR);
    }
  }, [isLoggedIn, isError]);

  return { response, isError, error, isSuccess };
};
