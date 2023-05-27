import { TypographyProps } from "@mui/material";

export interface ReservationCardProps {
  reservationType: string;
}

export interface ReservationCardTypographyProps extends TypographyProps {
  type: string;
}
