import { FC, useState, useEffect } from "react";
import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import {
  styled,
  Grid,
  Box,
  useMediaQuery,
  Theme,
  Typography,
} from "@mui/material";
import { LocalizationProvider, StaticDatePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { ReservationMainProps } from "./ReservationMain.type";
import {
  MobileReservationContent,
  WebReservationContent,
} from "../../organisms";
import { TimeTable, TimeTableDetail } from "../../../model/ReservationType";
import { useReservationStatus } from "../../../pages/ReservationPage/hooks/useReservationStatus";
import { useReservationStore } from "../../../zustand";

const ReservationWrapper = styled(Grid)(({ theme }) => ({
  justifyContent: "center",
  alignItems: "center",
  minHeight: "calc(100vh - 290px)",
  width: "100%",

  [theme.breakpoints.up("laptop")]: {
    minHeight: "calc(100vh + 100px)",
  },
}));

const DatePickerWrapper = styled(Box)(({ theme }) => ({
  [theme.breakpoints.up("laptop")]: {
    marginRight: "50px",
    display: "flex",
    flexDirection: "column",
    height: "516px",
  },
}));

const CustomDatePicker = styled(StaticDatePicker<any>)(({ theme }) => ({
  [theme.breakpoints.up("laptop")]: {
    marginTop: "50px",
  },

  "& .MuiTypography-caption": {
    width: 50,
    margin: 0,
  },
  "& .MuiTypography-root": {
    [theme.breakpoints.up("laptop")]: {
      fontSize: 18,
      margin: 2,
    },
    fontSize: 16,
    margin: 1,
  },
  "& .MuiPickersSlideTransition-root": {
    minHeight: 45 * 7,
  },
  "& .MuiDateCalendar-root": {
    minHeight: 45 * 8,
  },
  "& .MuiPickersDay-root": {
    [theme.breakpoints.up("laptop")]: {
      fontSize: 18,
      margin: 2,
    },
    width: 50,
    height: 45,
    fontSize: 16,
    margin: 1,
  },
  "& .MuiPickersCalendarHeader-root": {
    paddingLeft: 12,
  },
  "& .MuiPickersCalendarHeader-label": {
    [theme.breakpoints.up("laptop")]: {
      fontSize: 20,
    },
    fontSize: 18,
  },
}));

export const ReservationMain: FC<ReservationMainProps> = ({
  reservationRule,
}) => {
  // zustand
  const {
    selectedDate,
    setSelectedDate,
    setIsReserved,
    setSelectedInfo,
    setSelectedTime,
  } = useReservationStore();
  // react-query
  const { reservations, updateDate } = useReservationStatus();
  // for DatePicker
  const formats = {
    monthAndYear: "YYYY.MM",
  };

  const maxDate = dayjs().add(reservationRule.availReserveDayBefore, "day");

  const [timeTable, setTimeTable] = useState<TimeTable>();
  const handleDateChange = (newDate: Date | null) => {
    setSelectedDate(newDate);
    updateDate(dayjs(newDate));
    setIsReserved(false);
    setSelectedInfo(undefined);
    setSelectedTime("");
  };

  const mobileScreen = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down("laptop")
  );

  const createTimeTable = () => {
    const morning: TimeTableDetail[] = [];
    const afternoon: TimeTableDetail[] = [];

    dayjs.extend(customParseFormat);
    let startTime = dayjs(reservationRule.availStartTime, "HH:mm:ss");
    const lastTime = dayjs(reservationRule.availEndTime, "HH:mm:ss");

    // set morning time table
    while (startTime < dayjs("12:00:00", "HH:mm:ss")) {
      const endTime = startTime.add(reservationRule.intervalMin, "minute");
      morning.push({
        startTime: startTime.format("HH:mm").toString(),
        endTime: endTime.format("HH:mm").toString(),
      });

      startTime = endTime;
    }

    while (startTime <= lastTime) {
      const endTime = startTime.add(reservationRule.intervalMin, "minute");
      afternoon.push({
        startTime: startTime.format("HH:mm").toString(),
        endTime: endTime.format("HH:mm").toString(),
      });

      startTime = endTime;
    }

    setTimeTable({ morning, afternoon });
  };

  useEffect(() => {
    createTimeTable();
  }, []);

  return (
    <ReservationWrapper container direction={mobileScreen ? "column" : "row"}>
      <LocalizationProvider dateAdapter={AdapterDayjs} dateFormats={formats}>
        <DatePickerWrapper>
          {!mobileScreen && (
            <Typography fontSize={25}>{"예약 서비스 > 안마의자"} </Typography>
          )}
          <CustomDatePicker
            slots={{
              toolbar: undefined,
            }}
            slotProps={{
              actionBar: { sx: { display: "none" } },
              day: {
                sx: {
                  "&.Mui-selected": {
                    backgroundColor: "selectGreen.main",
                    ":focus": {
                      backgroundColor: "selectGreen.main",
                    },
                    ":hover": {
                      backgroundColor: "selectGreen.main",
                    },
                  },
                },
                disableRipple: true,
                disableTouchRipple: true,
              },
            }}
            onChange={handleDateChange}
            value={dayjs(selectedDate)}
            disablePast
            defaultValue={dayjs(new Date())}
            maxDate={maxDate}
          />
        </DatePickerWrapper>
      </LocalizationProvider>
      {mobileScreen ? (
        <MobileReservationContent
          timeTable={timeTable}
          reservations={reservations}
        />
      ) : (
        <WebReservationContent
          timeTable={timeTable}
          reservations={reservations}
        />
      )}
    </ReservationWrapper>
  );
};
