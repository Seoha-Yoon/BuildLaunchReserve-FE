import { styled, Avatar as MuiAvatar } from "@mui/material";
import { FC } from "react";
import { AvatarProps } from "./Avatar.type";

const MuiAvatarView = styled(MuiAvatar)(() => ({
  border: 0,
}));

export const Avatar: FC<AvatarProps> = ({ children, ...rest }) => (
  <MuiAvatarView {...rest}>{children}</MuiAvatarView>
);

export default Avatar;
