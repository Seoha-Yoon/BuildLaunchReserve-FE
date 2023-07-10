import { FC } from "react";
import { Grid, Theme, Box, styled, useMediaQuery } from "@mui/material";
import { Avatar } from "../../atoms/Avatar";
import {
  ProfilCardProps,
  ProfilCardTextBoxProps,
  ProfileInfoWrapperProps,
  StyledAvatarProps,
} from "./ProfileCard.type";

const FONT_S = "14px";
const FONT_M = "16px";
const FONT_L = "20px";

const StyledAvatar = styled(Avatar, {
  shouldForwardProp: (prop) => prop !== "inSidebar",
})<StyledAvatarProps>(({ theme, inSidebar }) => ({
  [theme.breakpoints.down("tablet")]: {
    margin: theme.spacing(2, 2, 2, 2),
  },
  [theme.breakpoints.up("tablet")]: {
    margin: inSidebar ? theme.spacing(2, 2, 2, 2) : theme.spacing(3, 3, 3, 3),
  },
}));

const ProfileInfoWrapper = styled(Grid, {
  shouldForwardProp: (prop) => prop !== "inSidebar",
})<ProfileInfoWrapperProps>(({ theme, inSidebar }) => ({
  [theme.breakpoints.down("tablet")]: {
    margin: theme.spacing(1, 2, 1, 1),
  },
  [theme.breakpoints.up("tablet")]: {
    margin: inSidebar ? theme.spacing(1, 2, 1, 1) : theme.spacing(2, 3, 2, 2),
  },
}));

const ProfilCardTextBox = styled(Box, {
  shouldForwardProp: (prop) => prop !== "inSidebar",
})<ProfilCardTextBoxProps>(({ theme, type, inSidebar }) => ({
  [theme.breakpoints.down("tablet")]: {
    marginTop: theme.spacing(0.5),
    marginBottom: theme.spacing(0.5),
    fontSize: inSidebar
      ? type === "nickname"
        ? FONT_M
        : FONT_S
      : type === "nickname"
      ? FONT_M
      : FONT_S,
  },
  [theme.breakpoints.up("tablet")]: {
    marginTop: inSidebar ? theme.spacing(0.5) : theme.spacing(1),
    marginBottom: inSidebar ? theme.spacing(0.5) : theme.spacing(1),
    fontSize: inSidebar
      ? type === "nickname"
        ? FONT_M
        : FONT_S
      : type === "nickname"
      ? FONT_L
      : FONT_M,
  },
  wordBreak: "keep-all",
}));

export const ProfileCard: FC<ProfilCardProps> = ({
  inSidebar,
  nickName,
  teamName,
  profileImgUrl,
}) => {
  // const isMobile = useMediaQuery((theme: Theme) =>
  //   theme.breakpoints.down("tablet")
  // );
  const isMobile = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down("tablet")
  );

  if (nickName && teamName) {
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start",
          width: `${inSidebar ? "273px" : ""}`,
        }}
      >
        <div>
          <StyledAvatar
            src={profileImgUrl || "/assets/img/img_profile_01.svg"}
            size={inSidebar ? "m" : isMobile ? "m" : "l"}
            inSidebar={inSidebar}
          />
        </div>
        <ProfileInfoWrapper inSidebar={inSidebar}>
          <ProfilCardTextBox type="nickname" inSidebar={inSidebar}>
            {nickName}
          </ProfilCardTextBox>
          <ProfilCardTextBox type="teamname" inSidebar={inSidebar}>
            {teamName}
          </ProfilCardTextBox>
        </ProfileInfoWrapper>
      </div>
    );
  }

  return <div />;
};
