import { styled } from "@mui/material";
import { StyledButtonProps } from "./Button.type";
import React, { FC } from "react";
import MuiButton from "@mui/material/Button";

export const StyledButton = styled(MuiButton)<StyledButtonProps>(
  ({ btnSize, theme }) => {
    const br: number = 100; // borderRadius
    let bh: number = btnSize ? btnSize : 18; // height
    let bw: number = 100;
    let pd: string = "0"; // padding
    let fw: number = 400; // fontWeight
    let fs: number = 16; // fontSize
    let lh: number = 16; // lineHeight
    let ls: number = 0; // letterSpacing

    switch (btnSize) {
      case 30: {
        bw = 90;
        pd = "8px 20px";
        fw = 700;
        fs = 14;
        lh = 20;
        break;
      }
      case 40: {
        bw = 120;
        pd = "14px 24px";
        fw = 700;
        fs = 16;
        lh = 18;
        break;
      }
      case 54: {
        bw = 150;
        pd = "8px 20px";
        fw = 700;
        fs = 16;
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

      "&.primary": {
        backgroundColor: theme.palette.primary,
      },
      "&.secondary": {
        backgroundColor: "var(--green)",
        color: "var(--black)",
      },
      "&.basic": {
        backgroundColor: "var(--blue)",
        color: "var(--white)",
      },
    };
  }
);

export const Button: FC<StyledButtonProps> = ({
  btnSize,
  children,
  ...rest
}) => {
  return (
    <StyledButton btnSize={btnSize} {...rest}>
      {children}
    </StyledButton>
  );
};

export default Button;
