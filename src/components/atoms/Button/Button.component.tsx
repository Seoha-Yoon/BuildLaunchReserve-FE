import { styled } from "@mui/material";
import React, { FC } from "react";
import MuiButton from "@mui/material/Button";
import { StyledButtonProps } from "./Button.type";

export const StyledButton = styled(MuiButton)<StyledButtonProps>(
  ({ btnSize, theme }) => {
    const br = 100; // borderRadius
    const bh: number = btnSize || 18; // height
    let bw = 100;
    let fw = 400; // fontWeight
    let fs = 16; // fontSize
    let lh = 16; // lineHeight
    const ls = 0; // letterSpacing

    switch (btnSize) {
      case 30: {
        bw = 90;
        fw = 400;
        fs = 14;
        lh = 20;
        break;
      }
      case 40: {
        bw = 120;
        fw = 400;
        fs = 16;
        lh = 18;
        break;
      }
      case 54: {
        bw = 150;
        fw = 400;
        fs = 16;
        lh = 20;
        break;
      }
      default: {
        bw = 90;
        fw = 400;
        fs = 14;
        lh = 20;
        break;
      }
    }

    return {
      width: `${bw}px`,
      height: `${bh}px`,
      border: "none",
      borderRadius: `${br}px`,
      fontWeight: fw,
      fontSize: `${fs}px`,
      lineHeight: `${lh}px`,
      letterSpacing: `${ls}px`,
      flex: "0 0 auto",
      boxShadow: "none",
      padding: "0",
    };
  }
);

export const Button: FC<StyledButtonProps> = ({
  btnSize,
  children,
  ...rest
}) => (
  <StyledButton disableRipple btnSize={btnSize} {...rest}>
    {children}
  </StyledButton>
);

export default Button;
