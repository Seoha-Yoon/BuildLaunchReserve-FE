import { Typography, styled, Grid, Box } from "@mui/material";
import { FC } from "react";
import { ErrorPageType } from "./ErrorPage.type";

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

export const ErrorPage: FC<ErrorPageType> = ({ type }) => (
  <NotFoundWrapper container direction="column">
    {type === "notFound" ? (
      <Box>
        <NotFoundMessage>404</NotFoundMessage>
        <NotFoundMessage>존재하지 않는 페이지 입니다.</NotFoundMessage>
      </Box>
    ) : (
      <Box>
        <NotFoundMessage>알 수 없는 에러가 발생했습니다.</NotFoundMessage>
        <NotFoundMessage>잠시 후 다시 시도해주세요!</NotFoundMessage>
      </Box>
    )}
  </NotFoundWrapper>
);
