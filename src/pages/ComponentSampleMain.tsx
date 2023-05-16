import { MenuItem } from "@mui/material";
import { FC } from "react";
import { Select } from "../components";

export const ComponentSampleMain: FC = () => (
  <div>
    <Select>
      <MenuItem value="sample1" key="sample1">
        Sample1
      </MenuItem>
      <MenuItem value="sample2" key="sample2">
        Sample2
      </MenuItem>
    </Select>
  </div>
);
