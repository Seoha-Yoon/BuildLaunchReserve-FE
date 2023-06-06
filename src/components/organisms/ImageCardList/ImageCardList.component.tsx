import { FC } from "react";
import { Grid, Theme, styled, useMediaQuery } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { ImageCard } from "../../molecules";
import { ImageCardListProps } from "./ImageCardList.type";

const MainPageWrapper = styled(Grid)({
  justifyContent: "center",
  alignItems: "center",
  width: "100%",
});

export const ImageCardList: FC<ImageCardListProps> = () => {
  const navigate = useNavigate();
  const mobileScreen = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down("laptop")
  );

  return (
    <MainPageWrapper container direction="row" columnGap={mobileScreen ? 2 : 4}>
      <ImageCard
        src="/assets/img/img_event.svg"
        title="이벤트존"
        onClick={() => console.log("이벤트존")}
      />
      <ImageCard
        src="/assets/img/img_comfy.svg"
        title="안마의자"
        onClick={() => navigate("/reservation")}
      />
      <ImageCard
        src="/assets/img/img_game.svg"
        title="보드게임"
        onClick={() => console.log("보드게임")}
      />
    </MainPageWrapper>
  );
};
