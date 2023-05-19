import { Chip, styled } from "@mui/material";
import { FC } from "react";
import { ChipButtonProps } from "./ChipButton.type";

const StyledChipButton = styled(Chip)<ChipButtonProps>(({ theme }) => ({
  "&.MuiChip-root": {
    "&.check": {
      backgroundColor: theme.palette.selectGreen.main,
    },
  },
  [theme.breakpoints.up("laptop")]: {
    width: "120px",
    height: "40px",
    fontSize: "16px",
  },
  width: "95px",
  height: "30px",
  fontSize: "14px",
  borderRadius: "10px",
}));

export const ChipButton: FC<ChipButtonProps> = ({ ...rest }) => (
  <StyledChipButton {...rest} />
);

export default ChipButton;
