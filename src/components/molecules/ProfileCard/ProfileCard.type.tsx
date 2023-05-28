import { BoxProps, GridProps } from "@mui/material";
import { AvatarProps } from "../../atoms";

interface SidebarProfileCardProps {
  inSidebar?: boolean;
}

export interface ProfilCardProps extends SidebarProfileCardProps {}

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
