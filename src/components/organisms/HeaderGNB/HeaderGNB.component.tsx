import { FC } from "react";
import { useLocation } from "react-router-dom";
import { Box, useMediaQuery, Theme } from "@mui/material";
import { MobileHeaderGNB } from "./MobileHeaderGNB.component";
import { WebHeaderGNB } from "./WebHeaderGNB.component";
import { HeaderGNBType } from "./HeaderGNB.type";

export const HeaderGNB: FC<HeaderGNBType> = () => {
  const mobileScreen = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down("laptop")
  );

  const location = useLocation();

  // url에 따른 제목 render
  const renderPathname = (): string => {
    if (location.pathname === "/") return "Build X Launch Reserve";
    if (
      location.pathname === "/reservation-complete" ||
      location.pathname === "/reservation"
    )
      return "예약페이지 ";
    return "Build X Launch Reserve";
  };

  return (
    <Box>
      {mobileScreen ? (
        <MobileHeaderGNB title={renderPathname()} />
      ) : (
        <WebHeaderGNB />
      )}
    </Box>
  );
};
