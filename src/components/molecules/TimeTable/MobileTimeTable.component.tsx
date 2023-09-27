import { FC, useEffect } from "react";
import { styled, Grid } from "@mui/material";

import { TimeTableType } from "./TimeTable.type";
import { ChipButton } from "../../atoms";
import { useReservationStore } from "../../../zustand";
import { TimeTableDetail } from "../../../model/ReservationType";

const TimeTableWrapper = styled(Grid)(() => ({
  width: "100%",
  alignItems: "center",
  justifyContent: "center",
  marginTop: "20px",
}));

const TimeTable = styled(Grid)(() => ({
  width: "90%",
  flexDirection: "row",
  display: "flex",
  overflowX: "scroll",
  marginLeft: "10px",
  marginRight: "10px",
}));

const scrollTimetableToGivenTime = (
  allAvailableTimes: TimeTableDetail[],
  time: string
) => {
  const idx = allAvailableTimes.findIndex(
    (timeSlot) => timeSlot.startTime <= time && time <= timeSlot.endTime
  );
  if (idx >= 0) {
    const timetable = document.getElementById("timetable");
    const itemWidth = (timetable?.childNodes.item(0) as HTMLDivElement)
      .offsetWidth;
    timetable?.scrollTo({
      top: 0,
      left: itemWidth * idx,
      behavior: "smooth",
    });
  }
};

export const MobileTimeTable: FC<TimeTableType> = ({
  timeTable,
  checkReserveState,
  isBtnDisabled,
}) => {
  const { selectedTime, setSelectedTime } = useReservationStore();

  const handleChipBtnClick = (time: TimeTableDetail) => {
    setSelectedTime(time);
    checkReserveState(time);
  };

  useEffect(() => {
    const currTime = new Date()
      .toLocaleTimeString("en-US", { hour12: false })
      .slice(0, 5);

    scrollTimetableToGivenTime(
      timeTable.morning.concat(timeTable.afternoon),
      currTime
    );
  }, []);

  return (
    <TimeTableWrapper container direction="row">
      <TimeTable id="timetable" columnGap={1}>
        {timeTable.morning.map((time: TimeTableDetail) => (
          <ChipButton
            className={selectedTime.startTime === time.startTime ? "check" : ""}
            onClick={() => handleChipBtnClick(time)}
            label={`${time.startTime} - ${time.endTime}`}
            key={time.startTime}
            disabled={isBtnDisabled(time)}
          />
        ))}
        {timeTable.afternoon.map((time: TimeTableDetail) => (
          <ChipButton
            className={selectedTime.startTime === time.startTime ? "check" : ""}
            onClick={() => handleChipBtnClick(time)}
            label={`${time.startTime} - ${time.endTime}`}
            key={time.startTime}
            disabled={isBtnDisabled(time)}
          />
        ))}
      </TimeTable>
    </TimeTableWrapper>
  );
};
