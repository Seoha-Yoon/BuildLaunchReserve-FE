import { Route, Routes } from "react-router-dom";
import { ThemeProvider } from "@mui/material";
import customTheme from "./theme";
import {
  ReservationCompleteMain,
  AlwaysHeaderRequiredTemplate,
  ConditionalHeaderRequiredTemplate,
  HashModal,
} from "./components";
import {
  MainPage,
  MyPage,
  SlackLoginHandlerPage,
  SlackLoginPage,
  AdditionalInfoMainPage,
  ReservationPage,
  NotFound,
} from "./pages";

const App = () => (
  <div className="App">
    <ThemeProvider theme={customTheme}>
      <Routes>
        <Route element={<HashModal />}>
          <Route element={<ConditionalHeaderRequiredTemplate />}>
            <Route path="/login" element={<SlackLoginPage />} />
          </Route>
          <Route element={<AlwaysHeaderRequiredTemplate />}>
            <Route path="/" element={<MainPage />} />
            <Route path="/auth/slack" element={<SlackLoginHandlerPage />} />
            <Route path="/signup" element={<AdditionalInfoMainPage />} />
            <Route path="/mypage" element={<MyPage />} />
            <Route path="/reservation" element={<ReservationPage />} />
            <Route
              path="/reservation/complete"
              element={<ReservationCompleteMain />}
            />
          </Route>
          <Route path="/*" element={<NotFound />} />
        </Route>
      </Routes>
    </ThemeProvider>
  </div>
);
export default App;
