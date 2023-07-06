import { FC } from "react";
import { styled, Box } from "@mui/material";
import { ReservationDateInfoProps } from "./ReservationDateInfo.type";

const DateInfoWrapper = styled(Box)(({ theme }) => ({
  [theme.breakpoints.down("tablet")]: {
    fontSize: "14px",
    padding: "24px 24px",
    marginTop: "10px",
    marginBottom: "10px",
  },
  [theme.breakpoints.up("tablet")]: {
    fontSize: "20px",
    padding: "30px 30px",
    marginTop: "15px",
    marginBottom: "15px",
  },
  boxShadow: "0px 4px 4px rgba(0, 0, 0, 0.25)",
  background: "#FFFFFF",
  borderRadius: "8px",
  textAlign: "center",
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
  width: "100%",
  boxSizing: "border-box",
  cursor: "pointer",
}));

export const ReservationDateInfo: FC<ReservationDateInfoProps> = ({
  reservationDate,
  reservationStartTime,
  reservationEndTime,
}) => (
  <DateInfoWrapper>
    {reservationDate.split("-")[0]}년 {reservationDate.split("-")[1]}월{" "}
    {reservationDate.split("-")[2]}일{" "}
    {reservationStartTime.slice(0, reservationStartTime.length - 3)} -{" "}
    {reservationEndTime.slice(0, reservationEndTime.length - 3)}
  </DateInfoWrapper>
);
