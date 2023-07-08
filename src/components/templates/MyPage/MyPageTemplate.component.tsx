import Grid2 from "@mui/material/Unstable_Grid2/Grid2";
import { Box, Theme, Typography, styled, useMediaQuery } from "@mui/material";
import { FC } from "react";
import { ReservationCarousel, ReservationList } from "../../organisms";
import { ProfileCard } from "../../molecules";
import { MyPageTemplateProps } from "./MyPageTemplate.type";

const StyledTypography = styled(Typography)(({ theme }) => ({
  [theme.breakpoints.down("tablet")]: {
    fontSize: "16px",
  },
  fontSize: "24px",
}));

const CardArea = styled(Box)(() => ({}));

const ProfileCardWrapper = styled(Box)(({ theme }) => ({
  [theme.breakpoints.up("laptop")]: {
    padding: "1rem 0",
  },
}));

// Notes
// 각 컴포넌트의 크기는 테블릿을 기준으로 커지고
// 레이아웃은 랩탑을 기준으로 바뀌게 구성
export const MyPageTemplate: FC<MyPageTemplateProps> = ({
  nickName,
  teamName,
  profileImgUrl,
  scheduledReservation,
  monthlyReservation,
}) => {
  const isMobile = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down("tablet")
  );
  const isTablet = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down("laptop")
  );
  const isLaptop = useMediaQuery((theme: Theme) =>
    theme.breakpoints.up("laptop")
  );
  return (
    // row spacing이 제대로 동작하기 위해선 nested grid의 경우
    // grid가 item과 container를 동시에 할 수 없다.
    <Grid2
      container
      rowSpacing={4}
      margin="20px 20px"
      paddingTop={isMobile || isTablet ? "50px" : "120px"}
    >
      <Grid2 mobile={12} laptop={6}>
        <Grid2
          container
          direction="column"
          alignItems={isLaptop ? "flex-end" : "center"}
        >
          <CardArea
            width="100%"
            maxWidth={isMobile ? "300px" : isTablet ? "600px" : "400px"}
          >
            {isLaptop && <StyledTypography>내 프로필</StyledTypography>}
            <ProfileCardWrapper>
              <ProfileCard
                nickName={nickName}
                teamName={teamName}
                profileImgUrl={profileImgUrl}
              />
            </ProfileCardWrapper>
          </CardArea>
        </Grid2>
      </Grid2>
      <Grid2 mobile={12} laptop={6}>
        <Grid2
          container
          direction="column"
          alignItems={isLaptop ? "flex-start" : "center"}
        >
          <CardArea
            width="100%"
            maxWidth={isMobile ? "400px" : isTablet ? "600px" : "370px"}
            marginLeft={isLaptop ? "30px" : "0px"}
          >
            <StyledTypography>예정된 예약</StyledTypography>
            <Grid2>
              <ReservationCarousel
                scheduledReservation={scheduledReservation}
              />
            </Grid2>
          </CardArea>
        </Grid2>
      </Grid2>
      <Grid2 mobile={12} laptop={12}>
        <Grid2
          container
          direction="column"
          justifyContent="center"
          alignItems="center"
        >
          <ReservationList monthlyReservation={monthlyReservation} />
        </Grid2>
      </Grid2>
    </Grid2>
  );
};

// Grid2 에서는 Grid가 item일 때 item을 props로 명시해줄 필요가 없음
