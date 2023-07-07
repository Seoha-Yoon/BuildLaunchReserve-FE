import { FC } from "react";
import { MainPageProps } from "./MainPage.type";
import { MainPageTemplate } from "../../components";
import { useMenu } from "./hooks/useMenu";

export const MainPage: FC<MainPageProps> = () => {
  const menuList = useMenu(true);
  return <MainPageTemplate menuList={menuList} />;
};
