import { FC } from "react";
import { MainPageProps } from "./MainPage.type";
import { MainPageTemplate } from "../../components";
import { useMenu } from "./hooks/useMenu";
import { useCanReserveThing } from "./hooks/useCanReserveThing";

export const MainPage: FC<MainPageProps> = () => {
  const menuList = useMenu();
  const canReserve = useCanReserveThing();
  return (
    <MainPageTemplate
      menuList={menuList}
      currentUseStatusText={
        canReserve
          ? "현재 안마의자를 사용할 수 있어요!"
          : "현재 안마의자가 사용중이에요!"
      }
      canReserve={canReserve}
    />
  );
};
