import { MenuType } from "../../../model/MenuType";

export interface MainPageTemplateProps {
  menuList: MenuType[];
  currentUseStatusText: string;
  isFree: boolean;
}
