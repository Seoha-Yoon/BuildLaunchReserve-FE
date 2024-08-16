import { ChipProps } from "@mui/material";

export type RoundChipProps = Omit<ChipProps, "size"> & {
  size: "s" | "m" | "l";
};
