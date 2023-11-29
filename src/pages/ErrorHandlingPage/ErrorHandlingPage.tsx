import { FC } from "react";
import { AxiosError, isAxiosError } from "axios";
import { useNavigate } from "react-router-dom";
import { ErrorHandlingPageType } from "./ErrorHandlingPage.type";
import { useAuthStore } from "../../zustand";
import { NotLoggedInApp } from "./LoginPage";
import {
  AxiosErrorHandlingComponent,
  ErrorHandlingComponent,
} from "./ErrorHandlingComponents";

export const ErrorHandlingPage: FC<ErrorHandlingPageType> = ({
  error,
  resetErrorBoundary,
}) => {
  const message = ["에러가 발생했습니다.", "잠시 후 다시 시도해주세요."];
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
    return (
      <AxiosErrorHandlingComponent
        error={error}
        resetErrorBoundary={resetErrorBoundary}
      />
    );
  }

  return (
    <ErrorHandlingComponent
      message={message}
      onClick={() => {
        resetErrorBoundary();
        navigate("/");
      }}
    />
  );
};
