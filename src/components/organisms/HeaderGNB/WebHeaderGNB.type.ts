import { MenuType } from "../../../model/MenuType";

export interface WebHeaderGNBType {
  titleWrapperClickHanlder: () => void;
  logoutHandler: () => void;
  isLoggedIn: boolean;
  myPageOnClickHandler: () => void;
  menuList: MenuType[];
  menuItemClickHandler: (menu: MenuType) => void;
  reserveButtonClickHandler: () => void;
  vacancyAlarmOnClickHandler: () => void;
}
