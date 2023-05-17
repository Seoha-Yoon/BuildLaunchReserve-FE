import { FC } from "react";
import { Select as MuiSelect, styled } from "@mui/material";
import { SelectProps } from "./Select.type";
import { ReactComponent as ArrowDownIcon } from "../../../assets/img/ico_down_arrow.svg";

export const StyledSelect = styled(MuiSelect)<SelectProps>(({ theme }) => ({
  [theme.breakpoints.up("laptop")]: {
    width: "240px",
    height: "56px",
    fontSize: "20px",
  },
  width: "150px",
  height: "36px",
  fontSize: "17px",
  border: theme.palette.grey[300],
  color: theme.palette.grey[300],
  "&.MuiOutlinedInput-root": {
    ".Mui-focused .MuiOutlinedInput-notchedOutline": {
      border: `1px solid ${theme.palette.grey[300]}`,
    },
    ".MuiOutlinedInput-notchedOutline": {
      border: `1px solid ${theme.palette.grey[300]}`,
    },
  },
}));

export const Select: FC<SelectProps> = ({ children, ...rest }) => (
  <StyledSelect
    {...rest}
    size="small"
    IconComponent={ArrowDownIcon}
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
