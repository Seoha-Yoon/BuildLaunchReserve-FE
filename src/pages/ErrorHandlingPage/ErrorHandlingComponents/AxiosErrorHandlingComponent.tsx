import { AxiosError } from "axios";
import { useNavigate } from "react-router-dom";
import { ErrorHandlingComponent } from "./ErrorHandlingComponent";
import { CommonResponse } from "../../../services";
import { ReserverStatusCode } from "../ReserveStatusCode.type";
import { useAuthStore } from "../../../zustand";

export interface AxiosErrorHandlingComponentProps {
  error: AxiosError;
  resetErrorBoundary: () => void;
}

export const AxiosErrorHandlingComponent = ({
  error,
  resetErrorBoundary,
}: AxiosErrorHandlingComponentProps) => {
  let message;
  const setIsLoggedIn = useAuthStore((state) => state.setIsLoggedIn);
  const setAtk = useAuthStore((state) => state.setAtk);
  const navigate = useNavigate();

  let onClick = () => {
    resetErrorBoundary();
    setIsLoggedIn(false);
    setAtk(null);
    navigate("/");
  };

  // 서버가 죽은 경우
  if (error.code === "ERR_CONNECTION_REFUSED" || error.code === "ERR_NETWORK") {
    message = ["서버가 응답하지 않습니다.", "잠시 후 다시 시도해주세요."];
    return <ErrorHandlingComponent message={message} onClick={onClick} />;
  }

  // API 호출간 발생한 에러 처리
  switch ((error.response?.data as CommonResponse<null>).statusCode) {
    case ReserverStatusCode.JWT_TOKEN_EXPIRED:
      message = ["세션이 만료되었습니다.", "로그인 화면으로 돌아갑니다."];
      break;
    case ReserverStatusCode.ATK_NOT_EXIST:
    case ReserverStatusCode.INVALID_TOKEN_ERROR:
      message = ["세션 오류가 발생했습니다.", "로그인 화면으로 돌아갑니다."];
      break;
    default:
      message = ["서버와 통신 중 에러가 발생했습니다.", "메인으로 돌아갑니다."];
      onClick = () => {
        resetErrorBoundary();
        navigate("/");
      };
  }

  return <ErrorHandlingComponent message={message} onClick={onClick} />;
};
