import { FC } from "react";

import { styled, List, ListItem, Divider, Box } from "@mui/material";

import { MobileReservationContentType } from "./MobileReservationContent.type";
import { MobileTimeTable } from "../../molecules";
import { Button } from "../../atoms";

const ReservationContentWrapper = styled(List)(({ theme }) => ({
  position: "absolute",
  bottom: "0px",
  height: "300px",
  width: "100%",
  borderRadius: "50px",
  boxShadow: `0px -4px 4px ${theme.palette.grey[200]}`,
}));

const ButtonWrapper = styled(Box)({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  width: "100%",
  marginTop: "50px",
});

export const MobileReservationContent: FC<
  MobileReservationContentType
> = () => (
  <ReservationContentWrapper>
    <ListItem>
      <MobileTimeTable />
    </ListItem>
    <Divider textAlign="left" sx={{ marginTop: "20px" }}>
      예약 현황
    </Divider>
    <ListItem>
      <ButtonWrapper>
        <Button variant="contained" btnsize={54} color="secondaryBlue">
          예약하기
        </Button>
      </ButtonWrapper>
    </ListItem>
  </ReservationContentWrapper>
);
