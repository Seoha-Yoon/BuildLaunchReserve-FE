import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import Api from "../../../services/ApiService";
import { queryKeys } from "../../../react-query/queryKeys";
import { UseLogoutRequestBody } from "./useLogout.type";
import { CLIENT_DEVICE_ID_KEY } from "../../../common/commonContants";
import { useAuthStore } from "../../../zustand";
import { LOGIN_PAGE } from "../../../react-query/constants";

const logout = async (atk: string | null) => {
  const clientDeviceId = localStorage.getItem(CLIENT_DEVICE_ID_KEY);
  if (!clientDeviceId) {
    throw new Error("no refresh token or clientDeviceId found in localStorage");
  }

  const response = await Api.post<null, UseLogoutRequestBody>(
    "/auth/logout",
    {
      clientDeviceId,
    },
    atk
  );

  return response;
};

export const useLogout = () => {
  const { atk } = useAuthStore();
  const { isError, isSuccess, refetch } = useQuery({
    queryKey: [queryKeys.logout, atk],
    queryFn: () => logout(atk),
    enabled: false,
    staleTime: 0,
    cacheTime: 0,
  });

  useEffect(() => {
    // TODO BE의 status code에 따른 다양한 에러 상황 처리?
    if (isError) {
      // TODO 로그아웃 과정에서 문제가 생겼다는 토스트 띄워주고 메인페이지로 redirect
      // client device id가 없는 것이 원인일 것임
      // 메인페이지로 rediect 하는 것은 이미 queryClient 핸들러에서 공통으로 처리
      // 그럼 여기서 처리할 필요 없겠네..
    }

    if (isSuccess) {
      localStorage.removeItem(CLIENT_DEVICE_ID_KEY);
      console.log(process.env.REACT_APP_FE_URL);
      window.location.href =
        (process.env.REACT_APP_FE_URL as string) + LOGIN_PAGE; // useNavigate가 동작하지 않는 현상을 보임.
    }
  }, [isSuccess, isError]);

  return { isSuccess, isError, refetch };
};
