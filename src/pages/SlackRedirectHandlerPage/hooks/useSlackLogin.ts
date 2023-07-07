import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { queryKeys } from "../../../react-query/queryKeys";
import Api from "../../../services/ApiService";
import { RetrieveTokenResponseType } from "../SlackLoginHandlerPage.type";
import { useAuthStore } from "../../../zustand";
import { CLIENT_DEVICE_ID_KEY } from "../../../common/commonContants";

const retrieveTokens = async (authCode: string | null) => {
  const response = await Api.get<RetrieveTokenResponseType>("/auth/login", {
    code: authCode,
  });

  return response;
};

export const useSlackLogin = (authCode: string | null) => {
  const navigate = useNavigate();
  const { setIsLoggedIn, setAtk, setIsFirst } = useAuthStore();
  const {
    data: response,
    isSuccess,
    isError,
  } = useQuery([queryKeys.login], () => retrieveTokens(authCode));

  useEffect(() => {
    // TODO 이미 global error handler에서 처리해서 로그인 페이지로 갈 것임
    // 이거 필요 없을듯
    if (isError) {
      alert("로그인 중 에러가 발생했습니다. 다시 로그인 하여 주시길 바랍니다.");
      navigate("/login");
    }

    if (isSuccess && response?.data.accessToken) {
      if (response?.data.accessToken) {
        setAtk(response?.data.accessToken);
        localStorage.setItem(
          CLIENT_DEVICE_ID_KEY,
          response?.data.clientDeviceId
        );
        setIsLoggedIn(true);
        if (response?.data.isFirst) {
          navigate("/signup");
        } else {
          setIsFirst(false);
          navigate("/");
        }
      } else {
        alert(
          "로그인 중 에러가 발생했습니다. 다시 로그인 하여 주시길 바랍니다."
        );
        navigate("/login");
      }
    }
  }, [response?.data.accessToken, isSuccess, isError]);

  return { response, isSuccess, isError };
};
