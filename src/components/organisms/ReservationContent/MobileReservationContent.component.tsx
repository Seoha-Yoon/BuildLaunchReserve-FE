import { FC, useEffect } from "react";

import {
  styled,
  List,
  ListItem,
  Divider,
  Box,
  Typography,
} from "@mui/material";

import { ReservationContentProps } from "./ReservationContent.type";
import { MobileTimeTable } from "../../molecules";
import { Button } from "../../atoms";
import { useReservationStore } from "../../../zustand";
import { ReservationInfo } from "../../../model/ReservationType";
import { ReservationProfile } from "../../molecules/ReservationProfile";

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

export const MobileReservationContent: FC<ReservationContentProps> = ({
  timeTable,
  reservations,
}) => {
  const {
    selectedTime,
    isReserved,
    setIsReserved,
    setSelectedInfo,
    selectedInfo,
  } = useReservationStore();

  const checkIsReserved = (): void => {
    reservations?.reservedDtoList.forEach((reserve: ReservationInfo) => {
      if (reserve.startTime.slice(0, 5) === selectedTime) {
        setIsReserved(true);
        setSelectedInfo(reserve);
      }
    });
  };

  useEffect(() => {
    checkIsReserved();
  }, [selectedTime]);

  return (
    <ReservationContentWrapper>
      <ListItem>
        {timeTable && <MobileTimeTable timeTable={timeTable} />}
      </ListItem>
      <Divider textAlign="left" sx={{ marginTop: "20px" }}>
        예약 현황
      </Divider>
      <ListItem>
        <ButtonWrapper>
          {!selectedTime && <Typography>예약 시간을 선택해주세요.</Typography>}
          {isReserved && selectedInfo && (
            <ReservationProfile
              name={selectedInfo.nickname}
              imgUrl={selectedInfo.profileImageUrl}
              size="s"
            />
          )}
          {selectedTime && !isReserved && (
            <Button variant="contained" btnsize={54} color="secondaryBlue">
              예약하기
            </Button>
          )}
        </ButtonWrapper>
      </ListItem>
    </ReservationContentWrapper>
  );
};
