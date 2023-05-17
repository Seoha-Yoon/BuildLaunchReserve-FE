import { Avatar, MenuItem } from "@mui/material";
import { FC } from "react";
import { ChipButton, IconButton, Select } from "../components";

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

    <IconButton icoUrl="../assets/img/ico_menu" icoAlt="menu" />
    <ChipButton label="samplechip" />
    <Avatar src="/assets/img/img_profile_01.svg" />
  </div>
);
