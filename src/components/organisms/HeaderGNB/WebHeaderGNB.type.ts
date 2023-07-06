import { MenuType } from "../../../pages/MainPage/hooks/MenuType";

export interface WebHeaderGNBType {
  logoutHandler: () => void;
  isLoggedIn: boolean;
  myPageOnClickHandler: () => void;
  menuList: MenuType[];
  menuItemClickHandler: (menu: MenuType) => void;
}
