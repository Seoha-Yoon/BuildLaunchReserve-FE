// import { useParams } from "react-router-dom";
import { Typography, styled } from "@mui/material";
import { ProfilCard } from "../../molecules/ProfilCard";
import { ReservationCarousel } from "../../organisms/ReservationCarousel";

const StyledTypography = styled(Typography)(({ theme }) => ({
  [theme.breakpoints.down("tablet")]: {
    fontSize: "16px",
  },
  fontSize: "24px",
}));

// TODO 
// 1. containr를 사용해서 각각 요소들을 배치시키면 되겠다!
// 2. 굳이 내가 ProfilCard를 수정한것 처럼 할 필요는 없겠네
export const MyPage = () => (
  // const { id } = useParams();
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
    }}
  >
    <ProfilCard />
    <div>
      <StyledTypography>예정된 예약</StyledTypography>
      <ReservationCarousel />
    </div>
  </div>
);
