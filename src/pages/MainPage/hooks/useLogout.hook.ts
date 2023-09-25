import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import Api from "../../../services/ApiService";
import { queryKeys } from "../../../react-query/queryKeys";
import { UseLogoutRequestBody } from "./useLogout.type";
import { CLIENT_DEVICE_ID_KEY } from "../../../common/commonContants";
import { useAuthStore } from "../../../zustand";

const logout = async () => {
  const clientDeviceId = localStorage.getItem(CLIENT_DEVICE_ID_KEY);
  if (!clientDeviceId) {
    throw new Error("no refresh token or clientDeviceId found in localStorage");
  }

  const response = await Api.post<null, UseLogoutRequestBody>("/auth/logout", {
    clientDeviceId,
  });

  return response;
};

export const useLogout = () => {
  const setIsLoggedIn = useAuthStore((state) => state.setIsLoggedIn);
  const setAtk = useAuthStore((state) => state.setAtk);

  const { isError, isSuccess, refetch } = useQuery({
    queryKey: [queryKeys.logout],
    queryFn: () => logout(),
    enabled: false,
    useErrorBoundary: false,
  });

  useEffect(() => {
    if (isSuccess || isError) {
      localStorage.removeItem(CLIENT_DEVICE_ID_KEY);
      setIsLoggedIn(false);
      setAtk(null);
      window.location.href = "/login";
    }
  }, [isSuccess, isError]);

  return { isSuccess, isError, refetch };
};
