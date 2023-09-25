import { Typography, styled, Grid, Box } from "@mui/material";
import { FC, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AxiosError, isAxiosError } from "axios";
import { ErrorPageType, ErrorType } from "./ErrorPage.type";
import { ChipButton } from "../../components";
import { useLogout } from "../MainPage/hooks/useLogout.hook";
import { AuthError, AuthErrorCode, isAuthError } from "./AuthError";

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

export const ErrorPage: FC<ErrorPageType> = ({ type, error }) => {
  const navigate = useNavigate();
  const [message, setMessge] = useState<string[]>();
  const [shouldLogout, setShouldLogout] = useState<boolean>(false);
  const { refetch: logout } = useLogout();

  useEffect(() => {
    if (type === ErrorType.NOT_FOUND) {
      setMessge(["404", "존재하지 않는 페이지입니다."]);
      return;
    }

    if (isAuthError(error)) {
      if ((error as AuthError).errorCode === AuthErrorCode.REISSUE_ERROR) {
        setMessge(["세션 오류가 발생했습니다.", "로그아웃 합니다."]);
        setShouldLogout(true);
      } else if (
        (error as AuthError).errorCode === AuthErrorCode.SLACK_LOGIN_ERROR
      ) {
        setMessge([
          "로그인 과정에서 오류가 발생했습니다",
          "다시 시도해주세요.",
        ]);
        setShouldLogout(true);
      }
      return;
    }

    if (isAxiosError(error)) {
      if ((error as AxiosError).code === "ERR_BAD_REQUEST") {
        setMessge(["올바르지 않은 동작입니다."]);
      } else {
        setMessge(["서버가 응답하지 않습니다.", "잠시 후 다시 시도해주세요."]);
      }
      return;
    }

    setMessge([
      "알 수 없는 에러가 발생했습니다.",
      "잠시 후 다시 시도해주세요.",
    ]);
  }, []);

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
              if (shouldLogout) {
                logout();
                return;
              }
              navigate("/");
            }}
          />
        </div>
      </Box>
    </NotFoundWrapper>
  );
};
