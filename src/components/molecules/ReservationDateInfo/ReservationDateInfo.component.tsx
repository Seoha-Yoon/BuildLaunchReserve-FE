import { FC } from "react";
import { styled, Box } from "@mui/material";
import { ReservationDateInfoProps } from "./ReservationDateInfo.type";

const DateInfoWrapper = styled(Box)(({ theme }) => ({
  filter: "drop-shadow(0px 4px 4px rgba(0, 0, 0, 0.25))",
  background: "#FFFFFF",
  borderRadius: "8px",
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
  textAlign: "center",
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
  width: "100%",
  boxSizing: "border-box",
  cursor: "pointer",
}));

export const ReservationDateInfo: FC<ReservationDateInfoProps> = ({
  date,
  time,
}) => <DateInfoWrapper>{`${date} ${time}`}</DateInfoWrapper>;
