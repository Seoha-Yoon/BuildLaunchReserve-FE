import { Typography, styled, Box } from "@mui/material";
import { ReservationDateInfo } from "../../molecules";
import { ReservationListTypographyProps } from "./ReservationList.type";

const reservations = [
  {
    type: "comfy",
    date: "2023년 5월22일",
    time: "10:00 AM - 10:30 AM",
  },
  {
    type: "event",
    date: "2023년 5월24일",
    time: "10:00 AM - 10:30 AM",
  },
  {
    type: "game",
    date: "2023년 5월26일",
    time: "10:00 AM - 10:30 AM",
  },
  {
    type: "comfy",
    date: "2023년 5월29일",
    time: "10:00 AM - 10:30 AM",
  },
];

const ReservationListWrapper = styled(Box)(({ theme }) => ({
  [theme.breakpoints.up("laptop")]: {
    maxWidth: "800px",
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

export const ReservationList = () => (
  <ReservationListWrapper>
    <StyledTypography type="title">{`예약 내역 (${reservations.length})`}</StyledTypography>
    <StyledTypography type="description">
      *예약 내역은 당월만 볼 수 있어요.
    </StyledTypography>
    {reservations &&
      reservations.map((reservation) => (
        <ReservationDateInfo
          {...reservation}
          key={reservation.type + reservation.date + reservation.time}
        />
      ))}
  </ReservationListWrapper>
);
