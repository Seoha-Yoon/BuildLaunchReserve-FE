import { FC, useState } from "react";
import dayjs from "dayjs";
import { styled, Box, Tabs, Tab, Grid } from "@mui/material";

import { TimeTableType } from "./TimeTable.type";
import { ChipButton } from "../../atoms";
import { useReservationStore } from "../../../zustand";
import { TimeTableDetail } from "../../../model/ReservationType";

const ReservationContentWrapper = styled(Box)(() => ({
  height: "270px",
  width: "100%",
}));

const TabWrapper = styled(Box)({
  display: "flex",
  flexFlow: "column",
  width: "100%",
});
const StyledTabs = styled(Tabs)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  width: "100%",
  minHeight: 0,
  ".MuiTabs-flexContainer": {
    borderBottom: `1px solid ${theme.palette.grey[100]}`,
  },
  ".MuiTabs-indicator": {
    height: "3px",
    marginBottom: "-1px",
    backgroundColor: "black",
  },
}));

const StyledTab = styled(Tab)({
  minWidth: 0,
  minHeight: "30px",
  width: "80px",
  padding: "0 10px 18px",
  fontWeight: 700,
  fontSize: "16px",
  lineHeight: "20px",
  textAlign: "center",
  "& + .MuiTab-root": {
    marginLeft: "10px",
  },
  "&.Mui-selected": {
    fontWeight: 700,
    color: "black",
  },
});

interface TabPanelProps {
  children: React.ReactNode;
  index: number;
  value: number;
}

const TabPanel: FC<TabPanelProps> = (props: TabPanelProps) => {
  const { children, value, index, ...other } = props;
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`content-tabpanel-${index}`}
      aria-labelledby={`content-tab-${index}`}
      {...other}
    >
      {value === index && <Box>{children}</Box>}
    </div>
  );
};

const StyledTablPanel = styled(TabPanel)({
  width: "100%",
  flex: "1 1 auto",
  paddingTop: "20px",
});

function a11yProps(index: number) {
  return {
    id: `content-tab-${index}`,
    "aria-controls": `content-tabpanel-${index}`,
  };
}

const TimeTableWrapper = styled(Grid)({});

export const WebTimeTable: FC<TimeTableType> = ({
  timeTable,
  checkReserveState,
}) => {
  const currentDate = new Date();
  const [value, setValue] = useState(currentDate.getHours() >= 12 ? 1 : 0);
  const { selectedTime, selectedDate, setSelectedTime, setIsReserved } =
    useReservationStore();

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
    setIsReserved(false);
    setSelectedTime({ startTime: "", endTime: "" });
  };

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
    <ReservationContentWrapper>
      <TabWrapper>
        <StyledTabs
          value={value}
          onChange={handleChange}
          ara-aria-label="activities tabs"
        >
          <StyledTab label="오전" {...a11yProps(0)} />
          <StyledTab label="오후" {...a11yProps(1)} />
        </StyledTabs>
        <StyledTablPanel value={value} index={0}>
          <TimeTableWrapper container columnGap={1} rowGap={1}>
            {timeTable.morning.map((time) => (
              <ChipButton
                className={
                  selectedTime.startTime === time.startTime ? "check" : ""
                }
                onClick={() => handleChipBtnClick(time)}
                label={`${time.startTime} - ${time.endTime}`}
                key={time.startTime}
                disabled={
                  disableButton() &&
                  currentTime > dayjs(time.startTime, "HH:mm")
                }
              />
            ))}
          </TimeTableWrapper>
        </StyledTablPanel>
        <StyledTablPanel value={value} index={1}>
          <TimeTableWrapper container columnGap={1} rowGap={1}>
            {timeTable.afternoon.map((time) => (
              <ChipButton
                className={
                  selectedTime.startTime === time.startTime ? "check" : ""
                }
                onClick={() => handleChipBtnClick(time)}
                label={`${time.startTime} - ${time.endTime}`}
                key={time.startTime}
                disabled={
                  disableButton() &&
                  currentTime > dayjs(time.startTime, "HH:mm")
                }
              />
            ))}
          </TimeTableWrapper>
        </StyledTablPanel>
      </TabWrapper>
    </ReservationContentWrapper>
  );
};
