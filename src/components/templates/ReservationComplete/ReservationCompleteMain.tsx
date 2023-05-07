import { FC } from "react";
import { ReservationCompleteMainProps } from "./ReservationCompleteMain.type";
import { Box, styled, Typography, Grid } from "@mui/material";
import { Image, Button } from "../../atoms";
import { ReservationCompleteCard } from "../../molecules";

const ReservationCompleteWrapper = styled(Grid)({
  justifyContent: "center",
  alignItems: "center",
  minHeight: "100vh",
  width: "100%",
});

const ConfirmMessage = styled(Typography)(({ theme }) => ({
  margin: theme.spacing(4, "auto"),
  fontSize: "16px",
}));

const ConfirmMessageBox = styled(Box)(({ theme }) => ({
  margin: theme.spacing(7, "auto"),
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  flexDirection: "column",
}));

const ConfirmInfoMessage = styled(Typography)(({ theme }) => ({
  fontSize: "15px",
  color: theme.palette.gray.deep,
}));

const ButtonWrapper = styled(Grid)(({ theme }) => ({
  justifyContent: "center",
  alignItems: "center",
}));

export const ReservationCompleteMain: FC<ReservationCompleteMainProps> = () => {
  return (
    <ReservationCompleteWrapper container direction="column" rowSpacing={2}>
      <Image src="/assets/img/img_check.svg" alt="check img"></Image>
      <ConfirmMessage>CS_Lea(이지아)님, 예약이 완료되었어요!</ConfirmMessage>
      <ReservationCompleteCard />
      <ConfirmMessageBox>
        <ConfirmInfoMessage>
          CS_Lea(이지아)님, 편안한 하루 되세요!
        </ConfirmInfoMessage>
        <ConfirmInfoMessage>
          쾌적한 사용을 위해 입장 시간을 꼭 지켜주세요!
        </ConfirmInfoMessage>
      </ConfirmMessageBox>
      <ButtonWrapper container direction="row">
        <Button variant="contained" color="secondary" btnSize={30}>
          메인으로
        </Button>
        <Button
          variant="contained"
          color="primary"
          btnSize={30}
          sx={{ ml: "5px" }}
        >
          마이페이지
        </Button>
      </ButtonWrapper>
    </ReservationCompleteWrapper>
  );
};
