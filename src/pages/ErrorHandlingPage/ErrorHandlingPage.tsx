import { Typography, styled, Grid, Box } from "@mui/material";
import { FC, useEffect, useState } from "react";
import { AxiosError, isAxiosError } from "axios";
import { ErrorHandlingPageType, ErrorType } from "./ErrorHandlingPage.type";
import { ChipButton } from "../../components";
import { useLogout } from "../MainPage/hooks/useLogout.hook";
import { useAuthStore } from "../../zustand";
import { LoginPage } from "./LoginPage";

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

// TODO 로그인 에러시에는 로그인 페이지로!
// TODO 로그인 한 후 메인 화면에서 사용현황 보여주는거에서 reissue 에러 안나는지
// TODO axios에러는 내가 보기에 메인페이지로 가도록 해줘야하고, 뭐 로직 에러등은 이전 페이지 다시 띄워주는게 좋을듯 --> 상황 만들어서 테스트 해보자
// TODO 아직도 정보기입 페이지 등 자동 토큰 갱신때 에러가 있는듯하다.
export const ErrorHandlingPage: FC<ErrorHandlingPageType> = ({
  type,
  error,
}) => {
  const [message, setMessge] = useState<string[]>();
  const [shouldLogout, setShouldLogout] = useState<boolean>(false);
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);

  const { refetch: logout } = useLogout();

  useEffect(() => {
    if (type === ErrorType.NOT_FOUND) {
      setMessge(["404", "존재하지 않는 페이지입니다."]);
      return;
    }

    if (isAxiosError(error)) {
      const request = error.request as XMLHttpRequest;

      // 슬랙 로그인 리다이렉트 된 후 사용자가 "허용" 클릭하여 로그인 하던 중 에러
      if (request.responseURL?.includes("/auth/login")) {
        setMessge([
          "로그인 과정에서 오류가 발생했습니다",
          "다시 시도해주세요.",
        ]);
        setShouldLogout(true);

        return;
      }

      // 로그인 된 상황에서 자동 세션 연장 에러 시
      if (request.responseURL?.includes("/auth/reissue")) {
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

    // 네트워크 에러가 아닌 경우
    setMessge([
      "알 수 없는 에러가 발생했습니다.",
      "잠시 후 다시 시도해주세요.",
    ]);
  }, []);

  // 로그인 관련 에러 발생 시
  if (isAxiosError(error)) {
    const request = error.request as XMLHttpRequest;

    // 자동로그인 시도 에러
    if (request.responseURL?.includes("/auth/reissue")) {
      if (!isLoggedIn) {
        return <LoginPage />;
      }
    }

    // 로그아웃 상황에서 에러
    if (request.responseURL?.includes("/auth/logout")) {
      return <LoginPage />;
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
