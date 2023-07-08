import { MenuType } from "../../../model/MenuType";

export interface MobileHeaderGNBType {
  title: string;
  isLoggedIn: boolean;
  logoutHandler: () => void;
  myPageOnClickHandler: () => void;
  nickName: string | undefined;
  teamName: string | undefined;
  profileImgUrl: string | undefined;
  menuList: MenuType[];
  menuItemClickHandler: (menu: MenuType) => void;
  reserveButtonClickHandler: () => void;
}
