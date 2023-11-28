import { AxiosError } from "axios";
import { ErrorHandlingTemplate } from "./ErrorHandlingTemplate";
import { useLogout } from "../MainPage/hooks/useLogout.hook";
import { CommonResponse } from "../../services";
import { ReserverStatusCode } from "./ReserveStatusCode.type";

// TODO 이거 atomic design patern에 맞게 분리
export interface AxiosErrorHandlingTemplateProps {
  error: AxiosError;
}

export const AxiosErrorHandlingTemplate = ({
  error,
}: AxiosErrorHandlingTemplateProps) => {
  let message;
  let shouldLogout = false;
  const { mutate: logout } = useLogout();

  const onClick = () => {
    if (shouldLogout) {
      logout();
      return;
    }
    window.location.href = "/";
  };

  // 서버가 죽은 경우
  if (error.code === "ERR_CONNECTION_REFUSED") {
    message = ["서버가 응답하지 않습니다.", "잠시 후 다시 시도해주세요."];
    return <ErrorHandlingTemplate message={message} onClick={onClick} />;
  }

  // API 호출간 발생한 에러 처리
  // 서버가 내려준 StatusCode로 에러 1차 분류
  // 그다음 api url로 2차 세부 분류
  switch ((error.response?.data as CommonResponse<null>).statusCode) {
    case ReserverStatusCode.JWT_TOKEN_EXPIRED:
      message = ["세션이 만료되었습니다.", "로그아웃 합니다."];
      shouldLogout = true;
      break;
    case ReserverStatusCode.ATK_NOT_EXIST:
    case ReserverStatusCode.INVALID_TOKEN_ERROR:
      message = ["세션 오류가 발생했습니다.", "로그아웃 합니다."];
      shouldLogout = true;
      break;
    default:
      message = ["올바르지 않은 동작입니다."];
  }

  return <ErrorHandlingTemplate message={message} onClick={onClick} />;
};
