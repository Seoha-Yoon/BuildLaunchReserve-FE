import { Typography, styled, Grid, Box } from "@mui/material";
import { FC, useEffect, useState } from "react";
import { AxiosError, isAxiosError } from "axios";
import { ErrorHandlingPageType, ErrorType } from "./ErrorHandlingPage.type";
import { ChipButton } from "../../components";
import { useLogout } from "../MainPage/hooks/useLogout.hook";
import { useAuthStore } from "../../zustand";
import { NotLoggedInApp } from "./LoginPage";
import { CLIENT_DEVICE_ID_KEY } from "../../common/commonContants";

const NotFoundWrapper = styled(Grid)({
  justifyContent: "center",
  height: "100vh",
  width: "100%",
  alignItems: "center",
});

const NotFoundMessage = styled(Typography)({
  textAlign: "center",
  fontSize: "20px",
});

// auth 관련 에러 처리
// /redirect-slack --> 리액트 앱이 아니라 브라우저에서 보내는 요청
// /login --> 에러페이지로 안내 & should log out
// /enroll/team --> mutation error handler에서 처리
// /logout  --> mutation error handler에서 처리 가능. but 아무 처리도 안하고 그냥 메인 페이지로
// /reissue --> Fallback 페이지 (로그인 페이지 리턴)

// TODO 로그인 한 후 메인 화면에서 사용현황 보여주는거에서 reissue 에러 안나는지
// TODO 아직도 정보기입 페이지 등 자동 토큰 갱신때 에러가 있는듯하다.
export const ErrorHandlingPage: FC<ErrorHandlingPageType> = ({
  type,
  error,
}) => {
  const [message, setMessge] = useState<string[]>();
  const [shouldLogout, setShouldLogout] = useState<boolean>(false);
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
  const setIsLoggedIn = useAuthStore((state) => state.setIsLoggedIn);
  const setAtk = useAuthStore((state) => state.setAtk);

  const { mutate: logout } = useLogout();

  useEffect(() => {
    if (type === ErrorType.NOT_FOUND) {
      setMessge(["404", "존재하지 않는 페이지입니다."]);
      return;
    }

    if (isAxiosError(error)) {
      // 슬랙 로그인 리다이렉트 된 후 사용자가 "허용" 클릭하여 로그인 하던 중 에러
      if (error.config?.url?.includes("/auth/login")) {
        setMessge([
          "로그인 과정에서 오류가 발생했습니다",
          "다시 시도해주세요.",
        ]);
        setShouldLogout(true);

        return;
      }

      // 로그인 된 상황에서 자동 세션 연장 에러 시
      if (error.config?.url?.includes("/auth/reissue")) {
        if (isLoggedIn) {
          // TODO 이거 제대로 동작하는지 테스트
          setMessge(["세션 오류가 발생했습니다.", "로그아웃 합니다."]);
          setShouldLogout(true);
          return;
        }
      }

      // 나머지 경우들 처리
      if ((error as AxiosError).code === "ERR_BAD_REQUEST") {
        setMessge(["올바르지 않은 동작입니다."]);
      } else {
        // 서버가 죽은 경우
        setMessge(["서버가 응답하지 않습니다.", "잠시 후 다시 시도해주세요."]);
      }
      return;
    }

    // 네트워크 에러가 아닌 경우 & 기타 커버되지 못한 에러들
    setMessge([
      "알 수 없는 에러가 발생했습니다.",
      "잠시 후 다시 시도해주세요.",
    ]);
  }, []);

  // 로그인 관련 에러 발생 시
  if (isAxiosError(error)) {
    // 자동로그인 시도 에러
    if (error.config?.url?.includes("/auth/reissue")) {
      if (!isLoggedIn) {
        localStorage.removeItem(CLIENT_DEVICE_ID_KEY);
        setIsLoggedIn(false);
        setAtk(null);
        return <NotLoggedInApp />;
      }
    }
  }

  return (
    <NotFoundWrapper container direction="column">
      <Box>
        {message &&
          message.map((text) => (
            <NotFoundMessage key={text}>{text}</NotFoundMessage>
          ))}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginTop: "20px",
          }}
        >
          <ChipButton
            label="메인으로"
            onClick={() => {
              if (isLoggedIn && shouldLogout) {
                logout();
                return;
              }
              window.location.href = "/";
            }}
          />
        </div>
      </Box>
    </NotFoundWrapper>
  );
};
