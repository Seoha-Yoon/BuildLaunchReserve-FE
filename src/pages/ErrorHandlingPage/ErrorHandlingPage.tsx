import { FC } from "react";
import { AxiosError, isAxiosError } from "axios";
import { useNavigate } from "react-router-dom";
import { ErrorHandlingPageType } from "./ErrorHandlingPage.type";
import {
  AxiosErrorHandlingComponent,
  ErrorHandlingComponent,
} from "./ErrorHandlingComponents";
import { SessionErrorHandlingComponent } from "./ErrorHandlingComponents/SessionErrorHandlingComponent";
import { CLIENT_DEVICE_ID_KEY } from "../../common/commonContants";
import { ErrorCause } from "./ErrorCause.type";

export const ErrorHandlingPage: FC<ErrorHandlingPageType> = ({
  error,
  resetErrorBoundary,
}) => {
  const navigate = useNavigate();

  // 로그아웃의 경우 네트워크 에러 무시 그냥 무조건 로그아웃
  if ((error as AxiosError).config?.url?.includes("logout")) {
    localStorage.removeItem(CLIENT_DEVICE_ID_KEY);
    window.location.href = "/";
  }

  // 네트워크 & 서버 관련 에러
  if (
    (error as AxiosError).code === AxiosError.ECONNABORTED ||
    (error as AxiosError).code === AxiosError.ERR_NETWORK ||
    (error as AxiosError).code === AxiosError.ETIMEDOUT
  ) {
    const message = [
      "서버가 응답하지 않습니다.",
      "잠시 후 다시 방문해 주세요.",
    ];
    return <ErrorHandlingComponent message={message} />;
  }

  // silent 로그인 관련
  if (
    (error as AxiosError).config?.url?.includes("/auth/reissue") ||
    (error as Error).cause === ErrorCause.ATK_NOT_EXIST
  ) {
    return (
      <SessionErrorHandlingComponent error={error as AxiosError | Error} />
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

  // 그외에 에러들
  return (
    <ErrorHandlingComponent
      message={["에러가 발생했습니다.", "잠시 후 다시 시도해주세요."]}
      chipButton={{
        label: "메인으로",
        onClick: () => {
          resetErrorBoundary();
          navigate("/");
        },
      }}
    />
  );
};
