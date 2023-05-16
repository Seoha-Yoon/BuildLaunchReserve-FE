import {
  createTheme,
  PaletteColor,
  PaletteColorOptions,
  Color,
} from "@mui/material";

/**
 * 커스텀 색상 인터페이스 - 특정 이름의 색상 추가 시 사용
 */
type Partialize<T> = {
  [P in keyof T]?: T[P] extends Function
    ? T[P]
    : T[P] extends PaletteColor
    ? PaletteColorOptions
    : Partial<T[P]>;
};

type CustomPalette = Record<"reserve", PaletteColor>;
type CustomSimple = Record<"gray", Color>;

declare module "@mui/material/styles" {
  interface Palette extends CustomPalette, CustomSimple {}
  interface PaletteOptions
    extends Partialize<CustomPalette>,
      Partialize<CustomSimple> {}
}

/**
 * custom breakpoints
 */
declare module "@mui/material/styles" {
  interface BreakpointOverrides {
    xs: false; // removes the `xs` breakpoint
    sm: false;
    md: false;
    lg: false;
    xl: false;
    mobile: true; // adds the `mobile` breakpoint
    tablet: true;
    laptop: true;
    desktop: true;
  }
}

/**
 * 색상과 폰트 등 기본적인 테마 정의
 */
const theme = createTheme({
  typography: {
    fontFamily: "NanumSquareNeo",
  },
  breakpoints: {
    values: {
      mobile: 0,
      tablet: 640,
      laptop: 1024,
      desktop: 1200,
    },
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
    gray: {
      400: "#4E4E4E",
      300: "#888888",
      200: "#DDDDDD",
      100: "#EBEBEB",
    },
  },
});

export default theme;
