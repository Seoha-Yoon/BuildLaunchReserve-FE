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
  const { isLoggedIn, isFirst } = useAuthStore();
  const { refetch } = useLogout();
  const { response: myPageInfoResponse } = useMyPageInfo(isLoggedIn);
  const useMenuResponse = useMenu(isLoggedIn);
  const { setHeaderTitle, setMainContent, setModalType } = useModalStore();

  const handleMenuItemButtonClick = (menu: MenuType) => {
    if (isFirst) {
      setHeaderTitle("추가정보를 기입해주세요.");
      setMainContent(["소속 팀 정보 기입 후 이용이 가능한 메뉴입니다."]);
      setModalType("cancel");

      window.location.assign("#error");
    } else {
      navigate(`/reservation?thingId=${menu.thingId}`);
    }
  };

  const handleWebReserveMenuButtonClick = () => {
    if (!isLoggedIn) {
      setHeaderTitle("로그인이 필요한 기능입니다.");
      setMainContent(["로그인 해주시길 바랍니다."]);
      setModalType("cancel");

      window.location.assign("#error");
    }
  };

  const handleMobileReserveMenuButtonClick = () => {
    if (isFirst) {
      setHeaderTitle("추가정보를 기입해주세요.");
      setMainContent(["소속 팀 정보 기입 후 이용이 가능한 메뉴입니다."]);
      setModalType("cancel");

      window.location.assign("#error");
    } else {
      navigate("/");
    }
  };

  const titleWrapperClickHanlder = () => {
    if (isLoggedIn) {
      navigate("/");
    } else {
      setHeaderTitle("로그인이 필요한 기능입니다.");
      setMainContent(["로그인 해주시길 바랍니다."]);
      setModalType("cancel");

      window.location.assign("#error");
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
      if (isFirst) {
        setHeaderTitle("추가정보를 기입해주세요.");
        setMainContent(["소속 팀 정보 기입 후 이용이 가능한 메뉴입니다."]);
        setModalType("cancel");

        window.location.assign("#error");
      } else {
        navigate("/mypage");
      }
    } else {
      setHeaderTitle("로그인이 필요한 기능입니다.");
      setMainContent(["로그인 해주시길 바랍니다."]);
      setModalType("cancel");

      window.location.assign("#error");
    }
  };

  return (
    <Box>
      {mobileScreen ? (
        <MobileHeaderGNB
          title={renderPathname()}
          reserveButtonClickHandler={handleMobileReserveMenuButtonClick}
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
          reserveButtonClickHandler={handleWebReserveMenuButtonClick}
        />
      )}
    </Box>
  );
};
