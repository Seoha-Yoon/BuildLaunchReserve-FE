import { FC } from "react";

import { styled, Grid } from "@mui/material";

import { MobileTimeTableType } from "./MobileTimeTable.type";
import { ChipButton, IconButton } from "../../atoms";
import rightArrow from "../../../assets/img/ico_right_arrow.svg";
import leftArrow from "../../../assets/img/ico_left_arrow.svg";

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

const times = [
  "6:00 - 6:30",
  "6:30 - 7:00",
  "7:00 - 7:30",
  "7:30 - 8:00",
  "8:00 - 8:30",
  "8:30 - 9:00",
  "9:00 - 9:30",
  "9:30 - 10:00",
  "10:00 - 10:30",
  "10:30 - 11:00",
  "11:00 - 11:30",
  "11:30 - 12:00",
  "12:00 - 12:30",
  "12:30 - 13:00",
  "13:00 - 13:30",
  "13:30 - 14:00",
  "14:00 - 14:30",
  "14:30 - 15:00",
  "15:00 - 15:30",
  "15:30 - 16:00",
  "16:00 - 16:30",
  "16:30 - 17:00",
  "17:00 - 17:30",
  "17:30 - 18:00",
  "18:00 - 18:30",
  "18:30 - 19:00",
];

export const MobileTimeTable: FC<MobileTimeTableType> = () => (
  <TimeTableWrapper container direction="row">
    <IconButton icoUrl={leftArrow} icoAlt="leftArrow" />
    <TimeTable columnGap={1}>
      {times.map((value) => (
        <ChipButton label={value} key={value} />
      ))}
    </TimeTable>
    <IconButton icoUrl={rightArrow} icoAlt="rightArrow" />
  </TimeTableWrapper>
);
