import { FC } from "react";
import { AxiosError, isAxiosError } from "axios";
import { useNavigate } from "react-router-dom";
import { ErrorHandlingPageType, ErrorType } from "./ErrorHandlingPage.type";
import { useAuthStore } from "../../zustand";
import { NotLoggedInApp } from "./LoginPage";
import {
  AxiosErrorHandlingComponent,
  ErrorHandlingComponent,
} from "./ErrorHandlingComponents";

export const ErrorHandlingPage: FC<ErrorHandlingPageType> = ({
  type,
  error,
}) => {
  let message = ["에러가 발생했습니다.", "잠시 후 다시 시도해주세요."];
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
  const navigate = useNavigate();

  // 앱 최초 접근 시 세션 자동 로그인 실패
  if ((error as AxiosError).config?.url?.includes("/auth/reissue")) {
    if (!isLoggedIn) {
      return <NotLoggedInApp />;
    }
  }

  // 그 외 API 호출간 발생한 에러 처리
  if (isAxiosError(error)) {
    return <AxiosErrorHandlingComponent error={error} />;
  }

  // 존재하지 않는 페이지
  if (type === ErrorType.NOT_FOUND) {
    message = ["404", "존재하지 않는 페이지입니다."];
  }

  // TODO 기타 처리하지 못한 내부로직 에러들은 칩버튼 눌렀으시 error recorvery가 되야함
  return (
    <ErrorHandlingComponent message={message} onClick={() => navigate("/")} />
  );
};
