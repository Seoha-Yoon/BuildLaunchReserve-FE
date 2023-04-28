import { ButtonProps } from "@mui/material/Button";

export interface StyledButtonProps extends ButtonProps {
  btnSize?: 30 | 40 | 54 | number;
  disabled?: boolean;
}
