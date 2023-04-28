import { createTheme, colors } from "@mui/material";

/*
 * 기본 테마 정의 인터페이스
 */
declare module "@mui/material/styles" {
  interface Theme {
    status: {
      danger: string;
    };
  }
  interface ThemeOptions {
    status: {
      danger: React.CSSProperties["color"];
    };
  }
}

/**
 * 커스텀 색상 인터페이스 - 특정 이름의 색상 추가 시 사용
 */
declare module "@mui/material/styles/createPalette" {
  interface Palette {
    reserve: Palette["primary"];
  }
  interface PaletteOptions {
    reserve: PaletteOptions["primary"];
  }
}

/**
 * 색상과 폰트 등 기본적인 테마 정의
 */
const theme = createTheme({
  status: {
    danger: "#e53e3e",
  },
  typography: {
    fontFamily: "NanumSquareNeo",
  },
  palette: {
    primary: {
      main: "#FD2769",
    },
    secondary: {
      main: "#277DFD",
    },
    reserve: {
      main: "#27FD96",
    },
  },
});

export default theme;
