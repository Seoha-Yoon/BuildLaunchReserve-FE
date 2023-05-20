import { FC, useEffect, useState } from "react";
import { Grid, Theme, Typography, styled, useMediaQuery } from "@mui/material";
import { Avatar } from "../Avatar";
import { ProfilCardProps } from "./ProfilCard.type";

const FONT_S = "16px";
const FONT_L = "20px";

const ProfildCardWrapper = styled(Grid)({
  justifyContent: "center",
  alignItems: "center",
  width: "auto",
  flexWrap: "nowrap",
});

const StyledAvatar = styled(Avatar)(({ theme }) => ({
  [theme.breakpoints.down("tablet")]: {
    margin: theme.spacing(2, 3, 2, 2),
  },
  [theme.breakpoints.up("tablet")]: {
    margin: theme.spacing(3, 4, 4, 4),
  },
}));

const ProfildInfoWrapper = styled(Grid)(({ theme }) => ({
  [theme.breakpoints.down("tablet")]: {
    margin: theme.spacing(1, 1, 1, 1),
  },
  [theme.breakpoints.up("tablet")]: {
    margin: theme.spacing(2, 2, 2, 2),
  },
  width: "auto",
}));

const TeamName = styled(Typography)({
  width: "100%",
});

const Nickname = styled(Typography)(({ theme }) => ({
  width: "100%",
  [theme.breakpoints.down("tablet")]: {
    marginBottom: theme.spacing(1),
  },
  [theme.breakpoints.up("tablet")]: {
    marginBottom: theme.spacing(2),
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
    <ProfildCardWrapper container direction="row">
      <StyledAvatar
        src="/assets/img/img_profile_01.svg"
        size={isMobile ? "m" : "l"}
      />
      <ProfildInfoWrapper container direction="column">
        <Nickname noWrap fontSize={fontSize} lineHeight={fontSize}>
          CS_Lea(이지아)
        </Nickname>
        <TeamName noWrap fontSize={fontSize} lineHeight={fontSize}>
          빌드센터 클라우드서비스개발팀
        </TeamName>
      </ProfildInfoWrapper>
    </ProfildCardWrapper>
  );
};
