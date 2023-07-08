import { FC } from "react";
import { MainPageProps } from "./MainPage.type";
import { MainPageTemplate } from "../../components";
import { useMenu } from "./hooks/useMenu";
import { useAuthStore } from "../../zustand";

export const MainPage: FC<MainPageProps> = () => {
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
  const menuList = useMenu(isLoggedIn);
  return <MainPageTemplate menuList={menuList} />;
};
