import { FC, useState } from "react";
import { styled, Typography, Box } from "@mui/material";
import { WebHeaderGNBType } from "./WebHeaderGNB.type";

const HeaderWrapper = styled(Box)(({ theme }) => ({
  width: "100%",
  display: "flex",
  borderBottom: `1px solid ${theme.palette.grey[100]}`,
  position: "absolute",
  backgroundColor: "#ffffff",
}));

const TitleWrapper = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  cursor: "pointer",
  paddingLeft: "60px",
  justifyContent: "center",
  height: "80px",
}));

const MenuWrapper = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "row",
  paddingLeft: theme.spacing(15),
}));

const Menu = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  flexDirection: "column",
}));

const MenuTitle = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  height: "80px",
  marginLeft: theme.spacing(3),
  marginRight: theme.spacing(3),
  cursor: "pointer",
}));

const SubMenu = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  flexDirection: "column",
}));

const SubMenuTitle = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  height: "30px",
  marginBottom: theme.spacing(1),
  cursor: "pointer",
}));

export const WebHeaderGNB: FC<WebHeaderGNBType> = () => {
  const [hover, setHover] = useState<boolean>(false);

  return (
    <HeaderWrapper>
      <TitleWrapper onClick={() => ({})}>
        <Typography fontSize={20} fontWeight={600}>
          Build X Launch Reserve
        </Typography>
        <Typography fontSize={14}>
          LG CNS 빌드/론치센터 통합예약시스템
        </Typography>
      </TitleWrapper>
      <MenuWrapper>
        <Menu>
          <MenuTitle
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
          >
            <Typography fontSize={18}>예약서비스</Typography>
          </MenuTitle>
          {hover && (
            <SubMenu
              onMouseEnter={() => setHover(true)}
              onMouseLeave={() => setHover(false)}
            >
              <SubMenuTitle>이벤트존</SubMenuTitle>
              <SubMenuTitle>안마의자</SubMenuTitle>
              <SubMenuTitle>보드게임</SubMenuTitle>
            </SubMenu>
          )}
        </Menu>
        <MenuTitle>
          <Typography fontSize={18}>마이페이지</Typography>
        </MenuTitle>
      </MenuWrapper>
    </HeaderWrapper>
  );
};
