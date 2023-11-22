import { useMutation } from "@tanstack/react-query";
import Api from "../../../services/ApiService";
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

  const { isError, isSuccess, mutate } = useMutation(() => logout(), {
    onSettled: () => {
      localStorage.removeItem(CLIENT_DEVICE_ID_KEY);
      setIsLoggedIn(false);
      setAtk(null);
      window.location.href = "/login";
    },
  });

  return { isSuccess, isError, mutate };
};
