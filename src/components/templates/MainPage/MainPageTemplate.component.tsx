import { FC } from "react";
import { Grid, Typography, styled } from "@mui/material";
import {} from "react-router-dom";
import { MainPageTemplateProps } from "./MainPageTemplate.type";

import { ImageCardList } from "../../organisms";

const MainPageWrapper = styled(Grid)({
  justifyContent: "center",
  alignItems: "center",
  minHeight: "calc(100vh + 70px)",
  width: "100%",
});

const MainPageIntro = styled(Typography)(({ theme }) => ({
  [theme.breakpoints.up("laptop")]: {
    fontSize: "30px",
    marginTop: "-50px",
    marginBottom: "50px",
  },
  fontSize: "20px",
  marginBottom: "50px",
  marginTop: "-200px",
}));

export const MainPageTemplate: FC<MainPageTemplateProps> = ({ menuList }) => (
  <MainPageWrapper container direction="column">
    <MainPageIntro>예약을 원하는 서비스를 선택하세요.</MainPageIntro>
    <ImageCardList menuList={menuList} />
  </MainPageWrapper>
);
