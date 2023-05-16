import { FC } from "react";
import {
  Box,
  styled,
  Typography,
  Grid,
  useMediaQuery,
  Theme,
} from "@mui/material";
import { ReservationCompleteMainProps } from "./ReservationCompleteMain.type";
import { Image, Button } from "../../atoms";
import { ReservationCompleteCard } from "../../molecules";

const ReservationCompleteWrapper = styled(Grid)({
  justifyContent: "center",
  alignItems: "center",
  minHeight: "100vh",
  width: "100%",
});

const ConfirmMessage = styled(Typography)(({ theme }) => ({
  [theme.breakpoints.up("laptop")]: {
    margin: theme.spacing(6, "auto"),
    fontSize: "25px",
  },
  margin: theme.spacing(4, "auto"),
  fontSize: "16px",
}));

const ConfirmMessageBox = styled(Box)(({ theme }) => ({
  [theme.breakpoints.up("laptop")]: {
    margin: theme.spacing(10, "auto"),
  },
  margin: theme.spacing(7, "auto"),
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  flexDirection: "column",
}));

const ConfirmInfoMessage = styled(Typography)(({ theme }) => ({
  [theme.breakpoints.up("laptop")]: {
    fontSize: "20px",
    lineHeight: "40px",
  },
  fontSize: "15px",
  color: theme.palette.gray[400],
}));

const ButtonWrapper = styled(Grid)(() => ({
  justifyContent: "center",
  alignItems: "center",
}));

export const ReservationCompleteMain: FC<ReservationCompleteMainProps> = () => {
  const mobileScreen = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down("laptop")
  );
  return (
    <ReservationCompleteWrapper container direction="column" rowSpacing={2}>
      <Image
        src="/assets/img/img_check.svg"
        alt="check img"
        width={mobileScreen ? "auto" : "123"}
      />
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
        <Button
          variant="contained"
          color="secondary"
          btnsize={mobileScreen ? 30 : 60}
        >
          메인으로
        </Button>
        <Button
          variant="contained"
          color="primary"
          btnsize={mobileScreen ? 30 : 60}
          sx={{ ml: `${mobileScreen ? 5 : 15}PX` }}
        >
          마이페이지
        </Button>
      </ButtonWrapper>
    </ReservationCompleteWrapper>
  );
};
