import { Typography, styled, Grid, Box } from "@mui/material";
import { FC } from "react";
import { useNavigate } from "react-router-dom";
import { ErrorPageType } from "./ErrorPage.type";
import { ChipButton } from "../../components";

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

export const ErrorPage: FC<ErrorPageType> = ({ type }) => {
  const navigate = useNavigate();
  return (
    <NotFoundWrapper container direction="column">
      {type === "notFound" ? (
        <Box>
          <NotFoundMessage>404</NotFoundMessage>
          <NotFoundMessage>존재하지 않는 페이지 입니다.</NotFoundMessage>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              marginTop: "20px",
            }}
          >
            <ChipButton label="메인으로" onClick={() => navigate("/")} />
          </div>
        </Box>
      ) : (
        <Box>
          <NotFoundMessage>알 수 없는 에러가 발생했습니다.</NotFoundMessage>
          <NotFoundMessage>잠시 후 다시 시도해주세요!</NotFoundMessage>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              marginTop: "20px",
            }}
          >
            <ChipButton
              label="메인페이지로"
              // eslint-disable-next-line no-return-assign
              onClick={() =>
                (window.location.href = process.env.REACT_API_FE_URL as string)
              }
            />
          </div>
        </Box>
      )}
    </NotFoundWrapper>
  );
};
