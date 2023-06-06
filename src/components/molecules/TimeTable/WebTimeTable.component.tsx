import { FC, useState } from "react";

import { styled, Box, Tabs, Tab, Grid } from "@mui/material";

import { WebTimeTableType } from "./WebTimeTable.type";
import { ChipButton } from "../../atoms";

const ReservationContentWrapper = styled(Box)(() => ({
  height: "300px",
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

const am = [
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
];

const pm = [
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

export const WebTimeTable: FC<WebTimeTableType> = () => {
  const [value, setValue] = useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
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
            {am.map((v) => (
              <ChipButton label={v} key={v} />
            ))}
          </TimeTableWrapper>
        </StyledTablPanel>
        <StyledTablPanel value={value} index={1}>
          <TimeTableWrapper container columnGap={1} rowGap={1}>
            {pm.map((v) => (
              <ChipButton label={v} key={v} />
            ))}
          </TimeTableWrapper>
        </StyledTablPanel>
      </TabWrapper>
    </ReservationContentWrapper>
  );
};
