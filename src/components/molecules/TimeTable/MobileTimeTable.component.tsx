import { FC } from "react";

import { styled, Grid } from "@mui/material";

import { TimeTableType } from "./TimeTable.type";
import { ChipButton, IconButton } from "../../atoms";
import rightArrow from "../../../assets/img/ico_right_arrow.svg";
import leftArrow from "../../../assets/img/ico_left_arrow.svg";
import { useReservationStore } from "../../../zustand";

const TimeTableWrapper = styled(Grid)(() => ({
  width: "100%",
  alignItems: "center",
  justifyContent: "center",
  marginTop: "20px",
}));

const TimeTable = styled(Grid)(() => ({
  width: "78%",
  flexDirection: "row",
  display: "flex",
  overflowX: "scroll",
  marginLeft: "10px",
  marginRight: "10px",
}));

export const MobileTimeTable: FC<TimeTableType> = ({ timeTable }) => {
  const { selectedTime, setSelectedTime, setIsReserved } =
    useReservationStore();

  const handleChipBtnClick = (time: string) => {
    setSelectedTime(time);
    setIsReserved(false);
  };

  return (
    <TimeTableWrapper container direction="row">
      <IconButton icoUrl={leftArrow} icoAlt="leftArrow" />
      <TimeTable columnGap={1}>
        {timeTable.morning.map((time) => (
          <ChipButton
            className={selectedTime === time.startTime ? "check" : ""}
            onClick={() => handleChipBtnClick(time.startTime)}
            label={`${time.startTime} - ${time.endTime}`}
            key={time.startTime}
          />
        ))}
        {timeTable.afternoon.map((time) => (
          <ChipButton
            className={selectedTime === time.startTime ? "check" : ""}
            onClick={() => handleChipBtnClick(time.startTime)}
            label={`${time.startTime} - ${time.endTime}`}
            key={time.startTime}
          />
        ))}
      </TimeTable>
      <IconButton icoUrl={rightArrow} icoAlt="rightArrow" />
    </TimeTableWrapper>
  );
};
