import { PropsWithChildren, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { AuthRequiredAppProps } from "./AuthRequiredApp.type";
import { useLoginCheck } from "./hooks";
import { useAuthStore } from "../../zustand";

export const AuthRequiredApp = ({
  children,
  loginPageComponent,
  oidcLoginHandlerPath,
  oidcLoginHandlerComponent,
}: PropsWithChildren<AuthRequiredAppProps>): JSX.Element => {
  const location = useLocation();
  const { isLoggedIn, setIsLoggedIn } = useAuthStore();
  const { isError, isSuccess, response } = useLoginCheck(
    location.pathname !== oidcLoginHandlerPath
  );

  console.log("history", window.history.state);

  useEffect(() => {
    if (isSuccess) {
      setIsLoggedIn(true);
    }
  }, [response, isSuccess]);

  if (location.pathname === oidcLoginHandlerPath) {
    return oidcLoginHandlerComponent;
  }

  // useLoginCheck hook이 완전히 끝나야지
  // 로그인 페이지 혹은, 로그인 된 후에 이용할 수 있는 페이지를 그릴지 말지를 결정한다.
  // 이렇게 하지 않으면 로그인이 된 상태에서 새로고침 시, 로그인 화면이 잠시 보이는 현상이 생김
  if (!isError && !isSuccess) {
    return <div />;
  }

  if (!isLoggedIn) {
    // window.history.pushState(
    //   null,
    //   "Login",
    //   `${process.env.REACT_APP_FE_URL}/login`
    // );
    return loginPageComponent;
  }

  return <div>{children}</div>;
};
