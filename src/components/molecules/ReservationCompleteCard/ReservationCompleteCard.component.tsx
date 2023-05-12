import { FC } from "react";
import { ReservationCompleteCardType } from "./ReservationCompleteCard.type";
import { styled, Table, TableCell, TableRow } from "@mui/material";

const StyledTable = styled(Table)(({ theme }) => ({
  width: "300px",
  borderRadius: "8px",
  backgroundColor: theme.palette.gray.light,
}));

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  fontSize: "14px",
  border: 0,
  borderRadius: "8px",
}));

export const ReservationCompleteCard: FC<ReservationCompleteCardType> = () => {
  return (
    <StyledTable>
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
    </StyledTable>
  );
};
