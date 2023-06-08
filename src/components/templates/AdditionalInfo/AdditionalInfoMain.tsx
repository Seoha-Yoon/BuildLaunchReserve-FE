import { FC } from "react";
import {
  TableCell, 
  TableRow,
  Box,
  styled,
  Typography,
  Grid,
  useMediaQuery,
  Theme,
} from "@mui/material";
import { AdditionalInfoMainProps } from "./AdditionalInfoMain.type";
import { Image, Button, StyledSelect } from "../../atoms";

const AdditionalInfoWrapper = styled(Grid)({
  justifyContent: "center",
  alignItems: "center",
  minHeight: "calc(100vh + 70px)",
  width: "100%",
});

const Topic = styled(Typography)(({ theme }) => ({
  [theme.breakpoints.up("laptop")]: {
    margin: theme.spacing(5, "auto"),
    fontSize: "35px",
    fontWeight: 700,
  },
  margin: theme.spacing(4, "auto"),
  fontSize: "24px",
  fontWeight: 700
}));

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [theme.breakpoints.up("laptop")]: {
    fontSize: "25px",
  },
  fontSize: "17px",
  border: 0,
}));

const ButtonWrapper = styled(Box)(({theme}) => ({
  [theme.breakpoints.up("laptop")]: {
    marginTop: "96px"
  },
  justifyContent: "center",
  alignItems: "center",
  marginTop: "53px"
}));

export const AdditionalInfoMain: FC<AdditionalInfoMainProps> = () => {
  const mobileScreen = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down("laptop")
  );
  return (
    <AdditionalInfoWrapper container direction="column" rowSpacing={2}>
      <Image
        src="/assets/img/img_slack.svg"
        alt="slack img"
        width={mobileScreen ? "auto" : "100"}
      /> 
      <Topic>추가 정보 기입</Topic>
    
      <TableRow>
        <StyledTableCell align="center" variant="head">
          센터:
        </StyledTableCell>
        <StyledTableCell align="center">빌드센터</StyledTableCell>
      </TableRow>
      <TableRow>
        <StyledTableCell align="center" variant="head">
          닉네임:
        </StyledTableCell>
        <StyledTableCell align="center">CS_Lea(이지아)</StyledTableCell>
      </TableRow>
      <TableRow>
        <StyledTableCell align="center" variant="head">
          팀명:
        </StyledTableCell>
        <StyledTableCell align="center">
          <StyledSelect/>
        </StyledTableCell>
      </TableRow>
      <ButtonWrapper>
        <Button
          variant="contained"
          color="secondaryBlue"
          btnsize={mobileScreen ? 40 : 60}
        >
          가입 완료
        </Button>
      </ButtonWrapper>
    </AdditionalInfoWrapper>
  );
};
