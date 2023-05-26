import { Box, Theme, styled, useMediaQuery } from "@mui/material";
import { useEffect, useRef, useState } from "react";
import { ReservationCard } from "../../molecules/ReservationCard";
import { CarouselWrapperProps } from "./ReservationCarousel.type";

const reservations = [
  {
    type: "comfy",
    date: "2023년 5월22일",
    time: "10:00 AM - 10:30 AM",
  },
  {
    type: "comfy",
    date: "2023년 5월24일",
    time: "10:00 AM - 10:30 AM",
  },
  {
    type: "comfy",
    date: "2023년 5월26일",
    time: "10:00 AM - 10:30 AM",
  },
  {
    type: "comfy",
    date: "2023년 5월29일",
    time: "10:00 AM - 10:30 AM",
  },
];

const CarouselWrapper = styled(Box)<CarouselWrapperProps>(({ width }) => ({
  display: "flex",
  padding: "1rem 0",
  overflowX: "auto",
  position: "relative",
  width,
}));

const CarouselContentWrapper = styled(Box)(({ theme }) => ({
  [theme.breakpoints.down("tablet")]: {
    marginRight: "10px",
  },
  [theme.breakpoints.up("tablet")]: {
    marginRight: "20px",
  },
}));

export const ReservationCarousel = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState<string>("0");

  const isMobile = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down("tablet")
  );

  useEffect(() => {
    const cardWidth = ref.current?.clientWidth as number;
    const wrapperWidth = isMobile ? cardWidth + 40 : cardWidth + 80;
    setWidth(`${wrapperWidth.toString()}px`);
  }, [isMobile]);

  return (
    <CarouselWrapper width={width}>
      {reservations.map((reservation) => (
        <CarouselContentWrapper
          key={reservation.date + reservation.time + reservation.type}
        >
          <ReservationCard ref={ref} />
        </CarouselContentWrapper>
      ))}
    </CarouselWrapper>
  );
};
