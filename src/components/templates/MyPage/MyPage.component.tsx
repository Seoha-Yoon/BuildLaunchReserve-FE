import Grid2 from "@mui/material/Unstable_Grid2/Grid2";
import { Theme, Typography, styled, useMediaQuery } from "@mui/material";
import { ProfilCard } from "../../molecules/ProfilCard";
import { ReservationCarousel } from "../../organisms/ReservationCarousel";

const StyledTypography = styled(Typography)(({ theme }) => ({
  [theme.breakpoints.down("tablet")]: {
    fontSize: "16px",
  },
  fontSize: "24px",
}));

// row spacing이 제대로 동작하기 위해선 nested grid의 경우 grid가 item과 container를 동시에 할 수 없다.
export const MyPage = () => {
  const isLaptop = useMediaQuery((theme: Theme) =>
    theme.breakpoints.up("laptop")
  );
  return (
    <Grid2 container rowSpacing={4}>
      <Grid2 mobile={12} laptop={6}>
        <Grid2 container direction="row" justifyContent="center">
          <div>
            {isLaptop && <StyledTypography>내 프로필</StyledTypography>}
            <ProfilCard />
          </div>
        </Grid2>
      </Grid2>
      <Grid2 mobile={12} laptop={6}>
        <Grid2
          container
          direction="column"
          justifyContent="center"
          alignItems="center"
        >
          <div>
            <StyledTypography>예정된 예약</StyledTypography>
            <ReservationCarousel />
          </div>
        </Grid2>
      </Grid2>
    </Grid2>
  );
};

// Grid2 에서는 Grid가 item일 때 item을 props로 명시해줄 필요가 없음
