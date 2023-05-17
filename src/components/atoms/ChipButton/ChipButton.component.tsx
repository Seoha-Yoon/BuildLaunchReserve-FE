import { Chip, styled } from "@mui/material";
import { FC } from "react";
import { ChipButtonProps } from "./ChipButton.type";

const StyledChipButton = styled(Chip)(() => ({}));

export const ChipButton: FC<ChipButtonProps> = ({ ...rest }) => (
  <StyledChipButton {...rest} />
);

export default ChipButton;
