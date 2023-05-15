import { FC } from "react";
import { SelectProps } from "./Select.type";
import { Select as MuiSelect, styled } from "@mui/material";
import arrowImage from "../../../assets/img/ico_down_arrow.svg";

export const StyledSelect = styled(MuiSelect)<SelectProps>(({ theme }) => {
  return {
    [theme.breakpoints.up("md")]: {
      width: "240px",
      height: "56px",
      fontSize: "24px",
    },
    width: "150px",
    height: "36px",
    fontSize: "17px",
    border: "#888888",
    color: "#888888",
    "&.MuiOutlinedInput-root": {
      ".Mui-focused .MuiOutlinedInput-notchedOutline": {
        border: "1px solid #888888",
      },
      ".MuiOutlinedInput-notchedOutline": { border: "1px solid #888888" },
    },
    "&.MuiInputBase-root": {
      "& svg": {
        fill: "none",
        width: theme.spacing(2.75),
        height: theme.spacing(2.75),
        [theme.breakpoints.up("md")]: {
          top: "20px",
        },
        top: "11px",
        background: "url(../../../assets/img/ico_down_arrow.svg)",
      },
    },
  };
});

export const Select: FC<SelectProps> = ({ children, ...rest }) => (
  <StyledSelect
    {...rest}
    size="small"
    MenuProps={{
      sx: {
        "&& .Mui-selected": {
          backgroundColor: "#DDDDDD",
          "&: hover": {
            backgroundColor: "#DDDDDD",
          },
        },
      },
    }}
  >
    {children}
  </StyledSelect>
);

export default Select;
