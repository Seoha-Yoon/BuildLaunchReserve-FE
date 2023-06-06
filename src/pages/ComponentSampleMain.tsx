/* eslint-disable import/no-extraneous-dependencies */
import { Box, MenuItem, Typography } from "@mui/material";
import { FC, useState } from "react";
import { LocalizationProvider, StaticDatePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";

import {
  ChipButton,
  IconButton,
  Select,
  Avatar,
  Modal,
  Button,
} from "../components";
import menuIcon from "../assets/img/ico_menu.svg";

export const ComponentSampleMain: FC = () => {
  // for DatePicker
  const formats = {
    monthAndYear: "YYYY.MM",
  };
  const [date, setDate] = useState<Date | null>(null);
  const handleDateChange = (newDate: Date | null) => {
    setDate(newDate);
  };

  const [open, setOpen] = useState(false);
  const handleModalOpen = () => {
    setOpen(true);
  };
  const handleModalClose = () => {
    setOpen(false);
  };
  return (
    <div>
      <Select>
        <MenuItem value="sample1" key="sample1">
          Sample1
        </MenuItem>
        <MenuItem value="sample2" key="sample2">
          Sample2
        </MenuItem>
      </Select>
      <IconButton icoUrl={menuIcon} icoAlt="menu" />
      <ChipButton label="samplechip" />
      <ChipButton label="samplechip" className="check" />
      <ChipButton label="samplechip" disabled />
      <Avatar src="/assets/img/img_profile_01.svg" size="s" />
      <Avatar src="/assets/img/img_profile_01.svg" size="m" />
      <Avatar src="/assets/img/img_profile_01.svg" size="l" />
      <LocalizationProvider dateAdapter={AdapterDayjs} dateFormats={formats}>
        <StaticDatePicker
          disablePast
          slots={{ toolbar: undefined }}
          slotProps={{
            actionBar: { sx: { display: "none" } },
          }}
          onChange={handleDateChange}
          value={date}
        />
      </LocalizationProvider>
      <Button variant="contained" color="primaryPink" onClick={handleModalOpen}>
        모달 열기
      </Button>
      {open && (
        <Modal
          open
          header={{ children: <Typography>예약하시겠습니까?</Typography> }}
          main={{
            children: (
              <Box>
                <Typography>일자 : 2023년 6월 17일 금요일</Typography>
                <Typography>시간 : 8:00 - 8:30</Typography>
              </Box>
            ),
          }}
          footer={{
            children: (
              <Box>
                <Button
                  variant="outlined"
                  sx={{
                    color: "black",
                    border: "0.5px solid grey",
                    mr: "10px",
                  }}
                  btnsize={40}
                  onClick={handleModalClose}
                >
                  취소
                </Button>
                <Button variant="contained" color="primaryPink" btnsize={40}>
                  확인
                </Button>
              </Box>
            ),
          }}
        />
      )}
    </div>
  );
};
