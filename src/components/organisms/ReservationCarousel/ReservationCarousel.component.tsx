import { Box, styled } from "@mui/material";
import { ReservationCard } from "../../molecules/ReservationCard";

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

const CarouselWrapper = styled(Box)(({ theme }) => ({
  display: "flex",
  [theme.breakpoints.up("laptop")]: {
    padding: "1rem 0",
  },
  overflowX: "auto",
  position: "relative",
  width: "100%",
}));

const CarouselContentWrapper = styled(Box)(({ theme }) => ({
  [theme.breakpoints.down("tablet")]: {
    marginRight: "10px",
  },
  [theme.breakpoints.up("tablet")]: {
    marginRight: "20px",
  },
}));

export const ReservationCarousel = () => (
  <CarouselWrapper>
    {reservations.map((reservation) => (
      <CarouselContentWrapper
        key={reservation.date + reservation.time + reservation.type}
      >
        <ReservationCard reservationType={reservation.type} />
      </CarouselContentWrapper>
    ))}
  </CarouselWrapper>
);
