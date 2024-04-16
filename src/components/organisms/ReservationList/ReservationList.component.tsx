import { Typography, styled, Box } from "@mui/material";
import { FC } from "react";
import { ReservationDateInfo } from "../../molecules";
import {
  ReservationListProps,
  ReservationListTypographyProps,
} from "./ReservationList.type";

const ReservationListWrapper = styled(Box)(({ theme }) => ({
  [theme.breakpoints.up("laptop")]: {
    maxWidth: "1000px",
  },
  [theme.breakpoints.down("laptop")]: {
    maxWidth: "600px",
  },
  [theme.breakpoints.down("tablet")]: {
    maxWidth: "400px",
  },
  width: "100%",
}));

const StyledTypography = styled(Typography)<ReservationListTypographyProps>(
  ({ theme, type }) => ({
    [theme.breakpoints.down("tablet")]: {
      fontSize: type === "title" ? "16px" : "12px",
    },
    fontSize: type === "title" ? "24px" : "16px",
  })
);

export const ReservationList: FC<ReservationListProps> = ({
  monthlyReservation,
}) => (
  <ReservationListWrapper>
    <StyledTypography type="title">
      예약 내역
      {monthlyReservation && monthlyReservation.length > 0
        ? ` (${monthlyReservation.length})`
        : ""}
    </StyledTypography>

    {monthlyReservation && monthlyReservation.length > 0 ? (
      <StyledTypography type="description">
        *예약 내역은 당월만 볼 수 있어요.
      </StyledTypography>
    ) : (
      <div>당월 예약 내역이 존재하지 않습니다.</div>
    )}
    {monthlyReservation &&
      monthlyReservation.map((reservation) => (
        <ReservationDateInfo
          {...reservation}
          key={
            reservation.thingId +
            reservation.reservationDate +
            reservation.reservationStartTime
          }
        />
      ))}
  </ReservationListWrapper>
);
