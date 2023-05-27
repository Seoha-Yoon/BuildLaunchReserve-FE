import { ForwardRefExoticComponent, RefAttributes, forwardRef } from "react";
import { Grid, styled, Typography } from "@mui/material";
import { ReservationCardProps } from "./ReservationCard.type";
import { ChipButton, Image } from "../../atoms";

const FONT_S = "10px";
const FONT_M = "14px";
const FONT_L = "18px";

// TODO
// 이미지 부분은 flex basis와 flex shrink와 flex grow를 통해 고정하고, 다른 부분이 움직이게 해도되고
// ProfilCard에서도 마찬가지

// flex grow를 1, flex basis를 0으로 하면, 일단 가진 너비는 없고, 남는 부분의 1만큼 가지겠다는 읨!
const ReservationCardWrapper = styled(Grid)(({ theme }) => ({
  alignItems: "center",
  width: "fit-content",
  flexWrap: "nowrap",
  backgroundColor: theme.palette.grey[100],
  borderRadius: "8px",
}));

// TODO chipbutton의 break point는 tablet으로로 설정하는게 좋아보임
const StyledChipButton = styled(ChipButton)(({ theme }) => ({
  [theme.breakpoints.down("tablet")]: {
    margin: theme.spacing(2, 2),
  },
  [theme.breakpoints.up("tablet")]: {
    margin: theme.spacing(3, 3),
  },
  borderRadius: "100px",
  cursor: "pointer",
}));

// TODO 이거 ImageWrapper말고 그냥 Image로 바꿔보자
const ImageWrapper = styled(Grid)(({ theme }) => ({
  [theme.breakpoints.down("tablet")]: {
    margin: theme.spacing(3, 2, 3, 2),
    height: "30px",
    width: "30px",
  },
  [theme.breakpoints.up("tablet")]: {
    margin: theme.spacing(4, 3, 4, 3),
    height: "40px",
    width: "40px",
  },
}));

const ReservationDateWrapper = styled(Grid)({
  width: "auto",
});

const Date = styled(Typography)(({ theme }) => ({
  [theme.breakpoints.down("tablet")]: {
    fontSize: FONT_M,
  },
  [theme.breakpoints.up("tablet")]: {
    marginBottom: theme.spacing(0.5),
    fontSize: FONT_L,
  },
}));

const Time = styled(Typography)(({ theme }) => ({
  [theme.breakpoints.down("tablet")]: {
    fontSize: FONT_S,
  },
  [theme.breakpoints.up("tablet")]: {
    fontSize: FONT_M,
  },
}));

export const ReservationCard: ForwardRefExoticComponent<
  Omit<ReservationCardProps, "ref"> & RefAttributes<HTMLDivElement>
> = forwardRef((props, ref) => (
  <ReservationCardWrapper ref={ref} container direction="row">
    <ImageWrapper>
      <Image src="/assets/img/img_comfy.svg" />
    </ImageWrapper>
    <ReservationDateWrapper container direction="column">
      <Date noWrap>2023년 5월 20일</Date>
      <Time noWrap>10:00 AM - 10:30 AM</Time>
    </ReservationDateWrapper>
    <StyledChipButton label="취소하기" className="cancel" />
  </ReservationCardWrapper>
));
