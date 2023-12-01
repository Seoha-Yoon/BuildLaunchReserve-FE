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

  // API 호출간 발생한 에러 처리
  // TODO 이 코드가 SessionErrorHandlingComponent랑 중복이다.
  // TODO 이거 axios interceptor에서 처리되니까 여기서는 처리할 필요가 없어야한다!! 확인하자
  switch ((error.response?.data as CommonResponse<null>).statusCode) {
    case ReserverStatusCode.JWT_TOKEN_EXPIRED:
      message = ["세션이 만료되었습니다.", "로그인 화면으로 돌아갑니다."];
      break;
    case ReserverStatusCode.ATK_NOT_EXIST:
    case ReserverStatusCode.INVALID_TOKEN_ERROR:
    case ReserverStatusCode.COOKIE_REQUIRED:
      message = ["세션 오류가 발생했습니다.", "로그인 화면으로 돌아갑니다."];
      break;
    default:
      message = ["서버와 통신 중 에러가 발생했습니다.", "메인으로 돌아갑니다."];
      onClick = () => {
        resetErrorBoundary();
        navigate("/");
      };
  }

  return (
    <ErrorHandlingComponent
      message={message}
      chipButton={{ label: "메인으로", onClick }}
    />
  );
};
