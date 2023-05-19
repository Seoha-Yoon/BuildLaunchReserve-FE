import { styled, Table, TableCell, TableRow } from "@mui/material";
import { FC } from "react";
import { ReservationCompleteCardType } from "./ReservationCompleteCard.type";

const StyledTable = styled(Table)(({ theme }) => ({
  [theme.breakpoints.up("laptop")]: {
    width: "600px",
    height: "200px",
  },
  width: "300px",
  borderRadius: "8px",
  backgroundColor: theme.palette.grey[100],
}));

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [theme.breakpoints.up("laptop")]: {
    fontSize: "25px",
  },
  fontSize: "14px",
  border: 0,
  borderRadius: "8px",
}));

export const ReservationCompleteCard: FC<ReservationCompleteCardType> = () => (
  <StyledTable>
    <tbody>
      <TableRow>
        <StyledTableCell align="center" variant="head">
          예약 일자
        </StyledTableCell>
        <StyledTableCell align="center">2023.04.02</StyledTableCell>
      </TableRow>
      <TableRow>
        <StyledTableCell align="center" variant="head">
          시간
        </StyledTableCell>
        <StyledTableCell align="center">9:00 - 9:30</StyledTableCell>
      </TableRow>
    </tbody>
  </StyledTable>
);
