import { FC } from "react";
import { Grid, Theme, styled, useMediaQuery } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { ImageCard } from "../../molecules";
import { ImageCardListProps } from "./ImageCardList.type";
import { MenuType } from "../../../pages/MainPage/hooks/MenuType";
import { useMenuStore } from "../../../zustand";

const MainPageWrapper = styled(Grid)({
  justifyContent: "center",
  alignItems: "center",
  width: "100%",
});

export const ImageCardList: FC<ImageCardListProps> = ({ menuList }) => {
  const navigate = useNavigate();
  const mobileScreen = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down("laptop")
  );

  const { setSelectedMenu } = useMenuStore();

  const handleImageBtnClick = (menu: MenuType) => {
    navigate(`/reservation?thing=${menu.thingId}`);
    setSelectedMenu(menu);
  };

  return (
    <MainPageWrapper container direction="row" columnGap={mobileScreen ? 2 : 4}>
      {menuList.map((menu: MenuType) => (
        <ImageCard
          src={menu.imageUrl}
          title={menu.name}
          key={menu.thingId}
          onClick={() => handleImageBtnClick(menu)}
        />
      ))}
    </MainPageWrapper>
  );
};
