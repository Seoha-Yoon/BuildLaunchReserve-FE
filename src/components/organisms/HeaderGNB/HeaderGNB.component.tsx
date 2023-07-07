import { FC, useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Box, useMediaQuery, Theme } from "@mui/material";
import { MobileHeaderGNB } from "./MobileHeaderGNB.component";
import { WebHeaderGNB } from "./WebHeaderGNB.component";
import { HeaderGNBType } from "./HeaderGNB.type";
import { useLogout } from "../../../pages/MainPage/hooks/useLogout.hook";
import { useAuthStore, useModalStore } from "../../../zustand";
import { useMyPageInfo } from "../../../pages";
import { useMenu } from "../../../pages/MainPage/hooks/useMenu";
import { MenuType } from "../../../model/MenuType";

export const HeaderGNB: FC<HeaderGNBType> = () => {
  const mobileScreen = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down("laptop")
  );

  const location = useLocation();
  const navigate = useNavigate();
  const { isLoggedIn } = useAuthStore();
  const { refetch } = useLogout();
  const { response: myPageInfoResponse } = useMyPageInfo(isLoggedIn);
  const useMenuResponse = useMenu(isLoggedIn);
  const { setHeaderTitle, setMainContent, setModalType } = useModalStore();

  const handleMenuItemButtonClick = (menu: MenuType) => {
    navigate(`/reservation?thingId=${menu.thingId}`);
  };

  const handleReserveMenuButtonClick = () => {
    if (!isLoggedIn) {
      setHeaderTitle("로그인이 필요한 기능입니다.");
      setMainContent(["로그인 페이지로 이동합니다."]);
      setModalType("cancel");

      window.location.assign("#confirm");
    }
  };

  const titleWrapperClickHanlder = () => {
    if (isLoggedIn) {
      navigate("/");
    } else {
      setHeaderTitle("로그인이 필요한 기능입니다.");
      setMainContent(["로그인 페이지로 이동합니다."]);
      setModalType("cancel");

      window.location.assign("#confirm");
    }
  };

  // url에 따른 제목 render
  const renderPathname = useCallback((): string => {
    if (location.pathname === "/") return "Build X Launch Reserve";
    if (
      location.pathname === "/reservation-complete" ||
      location.pathname === "/reservation"
    )
      return "예약페이지 ";
    return "Build X Launch Reserve";
  }, [location.pathname]);

  const myPageOnClickHandler = () => {
    if (isLoggedIn) {
      navigate("/mypage");
    } else {
      setHeaderTitle("로그인이 필요한 기능입니다.");
      setMainContent(["로그인 페이지로 이동합니다."]);
      setModalType("cancel");

      window.location.assign("#confirm");
    }
  };

  return (
    <Box>
      {mobileScreen ? (
        <MobileHeaderGNB
          title={renderPathname()}
          logoutHandler={() => refetch()}
          isLoggedIn={isLoggedIn}
          myPageOnClickHandler={myPageOnClickHandler}
          nickName={myPageInfoResponse?.data.nickName}
          teamName={myPageInfoResponse?.data.team}
          profileImgUrl={myPageInfoResponse?.data.profileImgUrl}
          menuList={useMenuResponse}
          menuItemClickHandler={handleMenuItemButtonClick}
        />
      ) : (
        <WebHeaderGNB
          titleWrapperClickHanlder={titleWrapperClickHanlder}
          logoutHandler={() => refetch()}
          isLoggedIn={isLoggedIn}
          myPageOnClickHandler={myPageOnClickHandler}
          menuList={useMenuResponse}
          menuItemClickHandler={handleMenuItemButtonClick}
          reserveButtonClickHandler={handleReserveMenuButtonClick}
        />
      )}
    </Box>
  );
};
