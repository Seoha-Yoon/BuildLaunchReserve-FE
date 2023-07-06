import { TypographyProps } from "@mui/material";
import { Reservation } from "../../../pages";

export interface ReservationCardProps extends Reservation {}

export interface ReservationCardTypographyProps extends TypographyProps {
  type: string;
}
