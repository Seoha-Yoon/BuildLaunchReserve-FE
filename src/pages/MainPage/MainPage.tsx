import { FC, useEffect } from "react";
import { MainPageProps } from "./MainPage.type";
import { MainPageTemplate } from "../../components";
import { useMenu } from "./hooks/useMenu";
import { useAuthStore } from "../../zustand";
import { FE_URL, LOGIN_PAGE } from "../../react-query";

export const MainPage: FC<MainPageProps> = () => {
  const menuList = useMenu();
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);

  useEffect(() => {
    if (!isLoggedIn) {
      window.location.href = FE_URL + LOGIN_PAGE;
    }
  }, [isLoggedIn]);

  if (isLoggedIn) {
    return <MainPageTemplate menuList={menuList} />;
  }
  return <div />;
};
