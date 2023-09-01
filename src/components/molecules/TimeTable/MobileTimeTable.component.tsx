import { FC } from "react";
import dayjs from "dayjs";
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

export const MobileTimeTable: FC<TimeTableType> = ({
  timeTable,
  checkReserveState,
}) => {
  const { selectedDate, selectedTime, setSelectedTime } = useReservationStore();

  const handleChipBtnClick = (time: TimeTableDetail) => {
    setSelectedTime(time);
    checkReserveState(time);
  };
  const curDate = new Date();
  const currentTime = dayjs(dayjs(), "HH:mm");
  const disableButton = (): boolean => {
    if (selectedDate) {
      const newDate = new Date(selectedDate);
      if (newDate.getDate() === curDate.getDate()) {
        return true;
      }
    }
    return false;
  };

  return (
    <TimeTableWrapper container direction="row">
      <TimeTable columnGap={1}>
        {timeTable.morning.map((time) => (
          <ChipButton
            className={selectedTime.startTime === time.startTime ? "check" : ""}
            onClick={() => handleChipBtnClick(time)}
            label={`${time.startTime} - ${time.endTime}`}
            key={time.startTime}
            disabled={
              disableButton() && currentTime > dayjs(time.startTime, "HH:mm")
            }
          />
        ))}
        {timeTable.afternoon.map((time) => (
          <ChipButton
            className={selectedTime.startTime === time.startTime ? "check" : ""}
            onClick={() => handleChipBtnClick(time)}
            label={`${time.startTime} - ${time.endTime}`}
            key={time.startTime}
            disabled={
              disableButton() && currentTime > dayjs(time.startTime, "HH:mm")
            }
          />
        ))}
      </TimeTable>
    </TimeTableWrapper>
  );
};
