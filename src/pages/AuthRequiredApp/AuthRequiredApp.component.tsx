import { PropsWithChildren, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { AuthRequiredAppProps } from "./AuthRequiredApp.type";
import { useLoginCheck } from "./hooks";
import { LoginError, LoginErrorCode } from "../../services/LoginError";
import { useAuthStore, useModalStore } from "../../zustand";

export const AuthRequiredApp = ({
  children,
  loginPageComponent,
  oidcLoginHandlerPath,
  oidcLoginHandlerComponent,
}: PropsWithChildren<AuthRequiredAppProps>): JSX.Element => {
  const location = useLocation();
  const { isLoggedIn, setIsLoggedIn } = useAuthStore();
  const { error, isError, isSuccess } = useLoginCheck();
  const { setHeaderTitle, setModalType } = useModalStore();

  useEffect(() => {
    if (!error) return;
    if ((error as LoginError).errorCode === LoginErrorCode.LOGIN_CHECK) {
      setIsLoggedIn(true);
    } else if (
      (error as LoginError).errorCode === LoginErrorCode.SLACK_LOGIN_ERROR
    ) {
      setHeaderTitle("로그인 과정 중에 오류가 발생했습니다.");
      setModalType("cancel");
      window.location.assign("#error");
      setIsLoggedIn(false);
    } else {
      setIsLoggedIn(false);
    }
  }, [error]);

  if (location.pathname === oidcLoginHandlerPath) {
    return oidcLoginHandlerComponent;
  }

  if (!isError && !isSuccess) {
    return <div />;
  }

  if (!isLoggedIn /* && (isError || isSuccess) */) {
    // !isLoggedIn과 더불어 (isError || isSuccess) 까지
    // 조건으로 설정함으로써, useLoginCheck hook이 완전히 끝나야지
    // 로그인 페이지 혹은, 로그인 된 후에 이용할 수 있는 페이지를 그릴지 말지를 결정한다.
    // 이렇게 하지 않으면 로그인이 된 상태에서 새로고침 시, 로그인 화면이 잠시 보이는 현상이 생김
    //
    // ㄴㄴ 이렇게 햇더니 로그인 안된 상태에서 /mypage등으로 가면 isError, isSuccess 전부다 false라서
    // 이 if문 안타고 다음 줄로 넘어가서 그냥 children return 해버림
    //
    // 위의 if 문으로 해결
    return loginPageComponent;
  }

  return <div>{children}</div>;
};
