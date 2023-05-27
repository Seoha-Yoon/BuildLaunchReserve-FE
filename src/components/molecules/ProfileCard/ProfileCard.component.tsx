import { FC } from "react";
import { Grid, Theme, Box, styled, useMediaQuery } from "@mui/material";
import { Avatar } from "../../atoms/Avatar";
import { ProfilCardProps, ProfilCardTextBoxProps } from "./ProfileCard.type";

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

const ProfilCardTextBox = styled(Box)<ProfilCardTextBoxProps>(
  ({ theme, type }) => ({
    [theme.breakpoints.down("tablet")]: {
      marginTop: theme.spacing(0.5),
      marginBottom: theme.spacing(0.5),
      fontSize: type === "nickname" ? FONT_M : FONT_S,
    },
    [theme.breakpoints.up("tablet")]: {
      marginTop: theme.spacing(1),
      marginBottom: theme.spacing(1),
      fontSize: type === "nickname" ? FONT_L : FONT_M,
    },
    wordBreak: "keep-all",
  })
);

export const ProfileCard: FC<ProfilCardProps> = () => {
  const isMobile = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down("tablet")
  );

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-start",
      }}
    >
      <div>
        <StyledAvatar
          src="/assets/img/img_profile_01.svg"
          size={isMobile ? "m" : "l"}
        />
      </div>
      <ProfileInfoWrapper>
        <ProfilCardTextBox type="nickname">AB_CDE (김아무개)</ProfilCardTextBox>
        <ProfilCardTextBox type="teamname">
          환상적인본부의 엄청난개발팀 환상적인본부의 엄청난개발팀 환상적인본부의
          엄청난개발팀
        </ProfilCardTextBox>
      </ProfileInfoWrapper>
    </div>
  );
};
