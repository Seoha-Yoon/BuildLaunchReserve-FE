import { ButtonProps } from "@mui/material/Button";

export interface StyledButtonProps extends ButtonProps {
  btnsize?: 30 | 40 | 54 | number;
  disabled?: boolean;
}

/**
 * 버튼 색상에 커스텀 색상 추가
 */
declare module "@mui/material/Button" {
  interface ButtonPropsColorOverrides {
    primaryPink: true;
    secondaryBlue: true;
  }
}
