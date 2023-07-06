import { TypographyProps } from "@mui/material";
import { Reservation } from "../../../pages";

export interface ReservationListProps {
  monthlyReservation: Reservation[] | undefined;
}
export interface ReservationListTypographyProps extends TypographyProps {
  type: string;
}
