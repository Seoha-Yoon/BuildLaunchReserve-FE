import { createTheme, colors } from "@mui/material";

/*
 * 기본 테마 정의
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

const theme = createTheme({
  status: {
    danger: "#e53e3e",
  },
  palette: {
    primary: {
      main: "#FD2769",
    },
  },
  spacing: (factor: any) => `${factor}dp`,
});
export default theme;
