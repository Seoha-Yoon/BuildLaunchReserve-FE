import { FC, useEffect, useState } from "react";
import {
  Box,
  Grid,
  Theme,
  Typography,
  styled,
  useMediaQuery,
} from "@mui/material";
import { Avatar } from "../../atoms/Avatar";
import { ProfilCardProps } from "./ProfilCard.type";

const FONT_S = "14px";
const FONT_M = "16px";
const FONT_L = "20px";

const ProfileCardWrapper = styled(Grid)({
  alignContent: "center",
  width: "100%",
  flexWrap: "nowrap",
});

const AvaterWrapper = styled(Box)({
  width: "20%",
  display: "flex",
  justifyContent: "flex-end",
});

const ProfileInfoWrapper = styled(Grid)(({ theme }) => ({
  [theme.breakpoints.down("tablet")]: {
    margin: theme.spacing(1, 1, 1, 2),
  },
  [theme.breakpoints.up("tablet")]: {
    margin: theme.spacing(2, 2, 2, 3),
  },
}));

const TeamName = styled(Typography)(({ theme }) => ({
  [theme.breakpoints.down("tablet")]: {
    marginBottom: theme.spacing(0.5),
    marginTop: theme.spacing(0.5),
    fontSize: FONT_S,
  },
  [theme.breakpoints.up("tablet")]: {
    marginBottom: theme.spacing(1),
    marginTop: theme.spacing(1),
    fontSize: FONT_M,
  },
}));

const Nickname = styled(Typography)(({ theme }) => ({
  [theme.breakpoints.down("tablet")]: {
    marginBottom: theme.spacing(0.5),
    marginTop: theme.spacing(0.5),
    fontSize: FONT_M,
  },
  [theme.breakpoints.up("tablet")]: {
    marginBottom: theme.spacing(1),
    marginTop: theme.spacing(1),
    fontSize: FONT_L,
  },
}));

export const ProfilCard: FC<ProfilCardProps> = () => {
  const [fontSize, setFontSize] = useState<string>(FONT_L);

  const isMobile = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down("tablet")
  );
  useEffect(() => {
    if (isMobile) {
      setFontSize(FONT_S);
    } else {
      setFontSize(FONT_L);
    }
  }, [isMobile]);

  return (
    <ProfileCardWrapper container direction="row">
      <AvaterWrapper>
        <Avatar
          src="/assets/img/img_profile_01.svg"
          size={isMobile ? "m" : "l"}
        />
      </AvaterWrapper>
      <ProfileInfoWrapper container direction="column">
        <Nickname noWrap lineHeight={fontSize}>
          CS_Lea(이지아)
        </Nickname>
        <TeamName noWrap lineHeight={fontSize}>
          빌드센터 클라우드서비스개발팀
        </TeamName>
      </ProfileInfoWrapper>
    </ProfileCardWrapper>
  );
};
