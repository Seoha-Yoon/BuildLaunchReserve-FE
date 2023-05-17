import { Button, styled } from "@mui/material";
import { FC } from "react";
import { IconButtonProps } from "./IconButton.type";
import { Image } from "../../atoms";

const StyledIconButton = styled(Button)(() => ({
  minWidth: 0,
  padding: 0,
}));

export const IconButton: FC<IconButtonProps> = ({
  onClick,
  icoUrl,
  icoAlt,
}) => (
  <StyledIconButton onClick={onClick}>
    <Image src={icoUrl} alt={icoAlt} />
  </StyledIconButton>
);

export default IconButton;
