import { FC } from "react";
import { AxiosError, isAxiosError } from "axios";
import { useNavigate } from "react-router-dom";
import { ErrorHandlingPageType } from "./ErrorHandlingPage.type";
import {
  AxiosErrorHandlingComponent,
  ErrorHandlingComponent,
} from "./ErrorHandlingComponents";
import { ReissueErrorHandlingComponent } from "./ErrorHandlingComponents/ReissueErrorHandlingComponent";

export const ErrorHandlingPage: FC<ErrorHandlingPageType> = ({
  error,
  resetErrorBoundary,
}) => {
  const navigate = useNavigate();

  // 네트워크 & 서버 관련 에러
  if (
    (error as AxiosError).code === AxiosError.ECONNABORTED ||
    (error as AxiosError).code === AxiosError.ERR_NETWORK ||
    (error as AxiosError).code === AxiosError.ETIMEDOUT
  ) {
    const message = ["서버가 응답하지 않습니다.", "잠시 후 다시 시도해주세요."];
    return (
      <ErrorHandlingComponent
        message={message}
        onClick={() => {
          window.location.href = "/";
        }}
      />
    );
  }

  // 앱 최초 접근 시 세션 자동 로그인 실패
  if ((error as AxiosError).config?.url?.includes("/auth/reissue")) {
    return (
      <ReissueErrorHandlingComponent
        error={error as AxiosError}
        resetErrorBoundary={resetErrorBoundary}
      />
    );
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
      message={["에러가 발생했습니다.", "잠시 후 다시 시도해주세요."]}
      onClick={() => {
        resetErrorBoundary();
        navigate("/");
      }}
    />
  );
};
