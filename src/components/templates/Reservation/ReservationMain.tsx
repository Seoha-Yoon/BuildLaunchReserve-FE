/* eslint-disable import/no-extraneous-dependencies */
import { FC, useState } from "react";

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

const CustomDatePicker = styled(StaticDatePicker<Date>)(({ theme }) => ({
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

export const ReservationMain: FC<ReservationMainProps> = () => {
  // for DatePicker
  const formats = {
    monthAndYear: "YYYY.MM",
  };

  const [date, setDate] = useState<Date | null>(null);
  const handleDateChange = (newDate: Date | null) => {
    setDate(newDate);
  };

  const mobileScreen = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down("laptop")
  );

  return (
    <ReservationWrapper container direction={mobileScreen ? "column" : "row"}>
      <LocalizationProvider dateAdapter={AdapterDayjs} dateFormats={formats}>
        <DatePickerWrapper>
          {!mobileScreen && (
            <Typography fontSize={25}>{"예약 서비스 > 안마의자"} </Typography>
          )}
          <CustomDatePicker
            disablePast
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
            value={date}
          />
        </DatePickerWrapper>
      </LocalizationProvider>
      {mobileScreen ? <MobileReservationContent /> : <WebReservationContent />}
    </ReservationWrapper>
  );
};
