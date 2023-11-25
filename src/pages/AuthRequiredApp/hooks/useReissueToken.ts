import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import Api from "../../../services/ApiService";
import { queryKeys } from "../../../react-query/queryKeys";
import { useAuthStore } from "../../../zustand";
import {
  ReissueAtkRequestType,
  ReissueAtkResponseType,
} from "../../../services";
import { CLIENT_DEVICE_ID_KEY } from "../../../common/commonContants";

export const reissueToken = async () => {
  const clientDeviceId = localStorage.getItem(CLIENT_DEVICE_ID_KEY);
  const response = await Api.post<
    ReissueAtkResponseType,
    ReissueAtkRequestType
  >("/auth/reissue", { clientDeviceId });
  return response;
};

export const useReissueToken = (enabled: boolean) => {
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
  });

  useEffect(() => {
    if (isSuccess && response.data.accessToken) {
      setIsLoggedIn(true);
      setAtk(response.data.accessToken);
    }
  }, [isSuccess, response?.data]);

  return { response, isError, error, isSuccess };
};
