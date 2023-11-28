import { FC } from "react";
import { AxiosError, isAxiosError } from "axios";
import { useNavigate } from "react-router-dom";
import { ErrorHandlingPageType, ErrorType } from "./ErrorHandlingPage.type";
import { useAuthStore } from "../../zustand";
import { NotLoggedInApp } from "./LoginPage";
import { ErrorHandlingTemplate } from "./ErrorHandlingTemplate";
import { AxiosErrorHandlingTemplate } from "./AxiosErrorHandlingTemplate";

// auth 관련 에러 처리
// /redirect-slack --> 리액트 앱이 아니라 브라우저에서 보내는 요청 --> FE앱에서 처리 불가
// /login --> 에러페이지로 안내 & should log out
// /enroll/team --> mutation error handler에서 처리
// /logout  --> mutation error handler에서 처리 가능. but 아무 처리도 안하고 그냥 메인 페이지로
// /reissue --> Fallback 페이지 (로그인 페이지 리턴)

export const ErrorHandlingPage: FC<ErrorHandlingPageType> = ({
  type,
  error,
}) => {
  let message = [
    "알 수 없는 에러가 발생했습니다.",
    "잠시 후 다시 시도해주세요.",
  ];
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
  const navigate = useNavigate();
  const onClick = () => {
    navigate("/");
  };

  // 앱 최초 접근 시 세션 자동 로그인 실패
  if ((error as AxiosError).config?.url?.includes("/auth/reissue")) {
    if (!isLoggedIn) {
      return <NotLoggedInApp />;
    }
  }

  // 그 외 API 호출간 발생한 에러 처리
  if (isAxiosError(error)) {
    return <AxiosErrorHandlingTemplate error={error} />;
  }

  // 존재하지 않는 페이지
  if (type === ErrorType.NOT_FOUND) {
    message = ["404", "존재하지 않는 페이지입니다."];
  }

  // TODO 기타 처리하지 못한 내부로직 에러들은 칩버튼 눌렀으시 error recorvery가 되야함

  return <ErrorHandlingTemplate message={message} onClick={onClick} />;
};
