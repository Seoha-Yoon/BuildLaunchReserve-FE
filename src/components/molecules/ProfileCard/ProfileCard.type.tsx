import { BoxProps, GridProps } from "@mui/material";
import { AvatarProps } from "../../atoms";

interface SidebarProfileCardProps {
  inSidebar?: boolean;
}

export interface ProfilCardProps extends SidebarProfileCardProps {
  nickName: string | undefined;
  teamName: string | undefined;
  profileImgUrl: string | undefined;
}
export interface ProfilCardTextBoxProps
  extends BoxProps,
    SidebarProfileCardProps {
  type: string;
}

export interface StyledAvatarProps
  extends AvatarProps,
    SidebarProfileCardProps {}

export interface ProfileInfoWrapperProps
  extends GridProps,
    SidebarProfileCardProps {}
