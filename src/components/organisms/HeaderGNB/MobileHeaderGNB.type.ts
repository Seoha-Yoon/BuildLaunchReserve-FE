import { MenuType } from "../../../model/MenuType";
import { UserInfoResponse } from "../../../pages";

export interface MobileHeaderGNBType {
  title: string;
  isLoggedIn: boolean;
  logoutHandler: () => void;
  myPageOnClickHandler: () => void;
  userInfo?: UserInfoResponse;
  menuList: MenuType[];
  menuItemClickHandler: (menu: MenuType) => void;
  reserveButtonClickHandler: () => void;
  vacancyAlarmOnClickHandler: () => void;
}
