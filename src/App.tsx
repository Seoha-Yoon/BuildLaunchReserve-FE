import { Route, Routes } from "react-router-dom";
import { ThemeProvider } from "@mui/material";
import customTheme from "./theme";
import {
  MyPage,
  ReservationCompleteMain,
  HeaderGNB,
  ReservationMain,
  MainPage,
} from "./components";
import { ComponentSampleMain } from "./pages";

const App = () => (
  <div className="App">
    <ThemeProvider theme={customTheme}>
      <HeaderGNB />
      <Routes>
        <Route path="/sample" element={<ComponentSampleMain />} />
        <Route path="/" element={<MainPage />} />
        <Route path="/mypage" element={<MyPage />} />
        <Route
          path="/reservation-complete"
          element={<ReservationCompleteMain />}
        />
        <Route path="/reservation" element={<ReservationMain />} />
      </Routes>
    </ThemeProvider>
  </div>
);

export default App;
