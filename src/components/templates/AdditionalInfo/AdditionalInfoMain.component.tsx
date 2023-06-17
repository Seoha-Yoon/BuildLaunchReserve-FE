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

const StyledTableCellKey = styled(TableCell)(({ theme }) => ({
  [theme.breakpoints.up("laptop")]: {
    fontSize: "25px",
    width: "90px",
  },
  fontSize: "17px",
  border: 0,
  width: "60px",
}));

const StyledTableCellValue = styled(TableCell)(({ theme }) => ({
  [theme.breakpoints.up("laptop")]: {
    fontSize: "25px",
    width: "200px",
  },
  fontSize: "17px",
  border: 0,
  width: "160px",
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
        <StyledTableCellKey align="right" variant="head">
          센터 :
        </StyledTableCellKey>
        <StyledTableCellValue align="left">빌드센터</StyledTableCellValue>
      </TableRow>
      <TableRow>
        <StyledTableCellKey align="right" variant="head">
          닉네임 :
        </StyledTableCellKey>
        <StyledTableCellValue align="left">CS_Lea(이지아)</StyledTableCellValue>
      </TableRow>
      <TableRow>
        <StyledTableCellKey align="right" variant="head">
          팀명 :
        </StyledTableCellKey>
        <StyledTableCellValue align="left">
          <StyledSelect/>
        </StyledTableCellValue>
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
