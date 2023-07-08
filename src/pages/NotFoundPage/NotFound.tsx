import { Typography, styled, Grid } from "@mui/material";
import { FC } from "react";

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

export const NotFound: FC = () => (
  <NotFoundWrapper container direction="column">
    <NotFoundMessage>404</NotFoundMessage>
    <NotFoundMessage>존재하지 않는 페이지 입니다.</NotFoundMessage>
  </NotFoundWrapper>
);
