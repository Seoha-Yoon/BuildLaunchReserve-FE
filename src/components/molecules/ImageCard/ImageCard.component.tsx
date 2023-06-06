import { FC } from "react";
import { Box, Theme, Typography, styled, useMediaQuery } from "@mui/material";

import { ImageCardProps } from "./ImageCard.type";
import { Image } from "../../atoms";

const ImageCardWrapper = styled(Box)(({ theme }) => ({
  [theme.breakpoints.up("laptop")]: {
    width: "188px",
    height: "240px",
  },
  width: "94px",
  height: "131px",
  alignItems: "center",
  justifyContent: "center",
  display: "flex",
  flexDirection: "column",
  borderRadius: "10px",
  backgroundColor: theme.palette.grey[100],
  position: "relative",
}));

const ImageCardTitle = styled(Typography)(({ theme }) => ({
  [theme.breakpoints.up("laptop")]: {
    fontSize: "25px",
    bottom: "20px",
  },
  fontSize: "17px",
  position: "absolute",
  bottom: "10px",
}));
const ImageWrapper = styled(Box)(({ theme }) => ({
  [theme.breakpoints.up("laptop")]: {
    marginBottom: "25px",
  },
  marginBottom: "15px",
}));

export const ImageCard: FC<ImageCardProps> = ({ title, src, onClick }) => {
  const mobileScreen = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down("laptop")
  );

  return (
    <ImageCardWrapper onClick={onClick}>
      <ImageWrapper>
        <Image src={src} width={!mobileScreen ? "100px" : "auto"} />
      </ImageWrapper>
      <ImageCardTitle>{title}</ImageCardTitle>
    </ImageCardWrapper>
  );
};
