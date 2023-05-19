import { MenuItem } from "@mui/material";
import { FC } from "react";
import { ChipButton, IconButton, Select, Avatar } from "../components";
import menuIcon from "../assets/img/ico_menu.svg";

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

    <IconButton icoUrl={menuIcon} icoAlt="menu" />
    <ChipButton label="samplechip" />
    <ChipButton label="samplechip" className="check" />
    <ChipButton label="samplechip" disabled />
    <Avatar src="/assets/img/img_profile_01.svg" size="s" />
    <Avatar src="/assets/img/img_profile_01.svg" size="m" />
    <Avatar src="/assets/img/img_profile_01.svg" size="l" />
  </div>
);
