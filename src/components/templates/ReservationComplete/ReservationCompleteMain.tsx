import { FC } from "react";
import { ReservationCompleteMainProps } from "./ReservationCompleteMain.type";
import {
  Box,
  TableCell,
  TableRow,
  Table,
  styled,
  Typography,
  Grid,
  Button,
} from "@mui/material";
import { Image } from "../../atoms";

const ReservationCompleteWrapper = styled(Grid)({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  minHeight: "100vh",
});

const StyledTable = styled(Table)(({ theme }) => ({
  width: "300px",
}));

const StyledCell = styled(TableCell)(() => ({
  alignContent: "center",
}));

const ConfirmMessage = styled(Typography)(({ theme }) => ({
  margin: theme.spacing(4, "auto"),
}));

const ConfirmMessageBox = styled(Box)(({ theme }) => ({
  margin: theme.spacing(7, "auto"),
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  flexDirection: "column",
}));

const ConfirmInfoMessage = styled(Typography)(({ theme }) => ({}));

const ButtonWrapper = styled(Grid)(({ theme }) => ({
  flexDirection: "row",
}));

export const ReservationCompleteMain: FC<ReservationCompleteMainProps> = () => {
  return (
    <ReservationCompleteWrapper container direction="column" spacing={2}>
      <Image src="/assets/img/img_check.svg" alt="check img"></Image>
      <ConfirmMessage>CS_Lea(이지아)님, 예약이 완료되었어요!</ConfirmMessage>
      <StyledTable>
        <TableRow>
          <TableCell align="center" variant="head">
            예약 일자
          </TableCell>
          <TableCell align="center">2023.04.02</TableCell>
        </TableRow>
        <TableRow>
          <TableCell align="center" variant="head">
            시간
          </TableCell>
          <TableCell align="center">9:00 - 9:30</TableCell>
        </TableRow>
      </StyledTable>
      <ConfirmMessageBox>
        <ConfirmInfoMessage>
          CS_Lea(이지아)님, 편안한 하루 되세요!
        </ConfirmInfoMessage>
        <ConfirmInfoMessage>
          쾌적한 사용을 위해 입장 시간을 꼭 지켜주세요!
        </ConfirmInfoMessage>
      </ConfirmMessageBox>
      <ButtonWrapper spacing={1}>
        <Button variant="contained" color="secondary">
          메인으로
        </Button>
        <Button variant="contained" color="primary">
          예약하기
        </Button>
      </ButtonWrapper>
    </ReservationCompleteWrapper>
  );
};
