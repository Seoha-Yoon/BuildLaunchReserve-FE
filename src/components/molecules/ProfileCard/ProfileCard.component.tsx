import { FC } from "react";
import { Grid, Theme, Typography, styled, useMediaQuery } from "@mui/material";
import { Avatar } from "../../atoms/Avatar";
import { ProfilCardProps } from "./ProfileCard.type";

const FONT_S = "14px";
const FONT_M = "16px";
const FONT_L = "20px";

const StyledAvatar = styled(Avatar)(({ theme }) => ({
  [theme.breakpoints.down("tablet")]: {
    margin: theme.spacing(2, 2, 2, 2),
  },
  [theme.breakpoints.up("tablet")]: {
    margin: theme.spacing(3, 3, 3, 3),
  },
}));

const ProfileInfoWrapper = styled(Grid)(({ theme }) => ({
  [theme.breakpoints.down("tablet")]: {
    margin: theme.spacing(1, 2, 1, 1),
  },
  [theme.breakpoints.up("tablet")]: {
    margin: theme.spacing(2, 3, 2, 2),
  },
}));

const TeamName = styled(Typography)(({ theme }) => ({
  [theme.breakpoints.down("tablet")]: {
    marginTop: theme.spacing(0.5),
    marginBottom: theme.spacing(0.5),
    fontSize: FONT_S,
  },
  [theme.breakpoints.up("tablet")]: {
    marginTop: theme.spacing(1),
    marginBottom: theme.spacing(1),
    fontSize: FONT_M,
  },
}));

const Nickname = styled(Typography)(({ theme }) => ({
  [theme.breakpoints.down("tablet")]: {
    marginTop: theme.spacing(0.5),
    marginBottom: theme.spacing(0.5),
    fontSize: FONT_M,
  },
  [theme.breakpoints.up("tablet")]: {
    marginTop: theme.spacing(1),
    marginBottom: theme.spacing(1),
    fontSize: FONT_L,
  },
}));

export const ProfileCard: FC<ProfilCardProps> = () => {
  const isMobile = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down("tablet")
  );

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
      }}
    >
      <div>
        <StyledAvatar
          src="/assets/img/img_profile_01.svg"
          size={isMobile ? "m" : "l"}
        />
      </div>
      <ProfileInfoWrapper>
        <Nickname noWrap>CS_Lea(이지아)</Nickname>
        <TeamName noWrap>빌드센터 클라우드서비스개발팀</TeamName>
      </ProfileInfoWrapper>
    </div>
  );
};
