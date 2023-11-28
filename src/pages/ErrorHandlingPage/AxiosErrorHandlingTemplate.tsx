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
      message = ["서버와 통신 중 에러가 발생했습니다.", "메인으로 돌아갑니다."];
  }

  return <ErrorHandlingTemplate message={message} onClick={onClick} />;
};
