import { FC, useEffect, useState } from "react";
import { Grid, Typography, styled } from "@mui/material";
import { useNavigate } from "react-router-dom";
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
    marginTop: "-150px",
    marginBottom: "100px",
  },
  fontSize: "20px",
  marginBottom: "50px",
  marginTop: "-200px",
}));

export const MainPageTemplate: FC<MainPageTemplateProps> = ({ menuList }) => {
  // 로그인 상태를 판단하는 임시 상태값
  const [isLoggedIn] = useState<Boolean>(true);
  const navigate = useNavigate();
  useEffect(() => {
    if (!isLoggedIn) {
      navigate("/login");
    }
  }, []);

  return (
    <MainPageWrapper container direction="column">
      {isLoggedIn && (
        <>
          <MainPageIntro>예약을 원하는 서비스를 선택하세요.</MainPageIntro>
          <ImageCardList menuList={menuList} />
        </>
      )}
    </MainPageWrapper>
  );
};
