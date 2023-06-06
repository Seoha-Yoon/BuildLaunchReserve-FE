import { FC } from "react";
import { Box, Divider, List, ListItem, styled } from "@mui/material";
import { WebReservationContentType } from "./WebReservationContent.type";
import { WebTimeTable } from "../../molecules";
import { Button } from "../../atoms";

const ReservationContentWrapper = styled(List)({
  height: "500px",
  width: "550px",
});

const ButtonWrapper = styled(Box)({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  width: "550px",
  marginTop: "30px",
});

export const WebReservationContent: FC<WebReservationContentType> = () => (
  <ReservationContentWrapper>
    <ListItem>
      <WebTimeTable />
    </ListItem>
    <Divider textAlign="left" sx={{ marginTop: "20px" }}>
      예약 현황
    </Divider>
    <ListItem>
      <ButtonWrapper>
        <Button variant="contained" btnsize={60} color="secondaryBlue">
          예약하기
        </Button>
      </ButtonWrapper>
    </ListItem>
  </ReservationContentWrapper>
);
