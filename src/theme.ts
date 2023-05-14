import {
  createTheme,
  PaletteColor,
  PaletteColorOptions,
  Color,
} from "@mui/material";

/**
 * 커스텀 색상 인터페이스 - 특정 이름의 색상 추가 시 사용
 */
interface GrayColor {
  deep: string;
  medium: string;
  light: string;
}

type Partialize<T> = {
  [P in keyof T]?: T[P] extends Function
    ? T[P]
    : T[P] extends PaletteColor
    ? PaletteColorOptions
    : Partial<T[P]>;
};

type CustomPalette = Record<"reserve", PaletteColor>;
type CustomSimple = Record<"gray", Color & GrayColor>;

declare module "@mui/material/styles" {
  interface Palette extends CustomPalette, CustomSimple {}
  interface PaletteOptions
    extends Partialize<CustomPalette>,
      Partialize<CustomSimple> {}
}

/**
 * 색상과 폰트 등 기본적인 테마 정의
 */
const theme = createTheme({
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
    gray: {
      deep: "#4E4E4E",
      medium: "#DDDDDD",
      light: "#EBEBEB",
    },
  },
});

export default theme;
