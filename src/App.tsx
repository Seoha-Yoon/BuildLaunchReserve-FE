import { Route, Routes } from "react-router-dom";
import { ThemeProvider } from "@mui/material";
import customTheme from "./theme";
import {
  MyPage,
  ReservationCompleteMain,
  SlackLoginPage,
  AlwaysHeaderRequiredTemplate,
  ConditionalHeaderRequiredTemplate,
  ReservationMain,
  MainPage,
} from "./components";
import { ComponentSampleMain } from "./pages";
import { AdditionalInfoMain } from "./components/templates/AdditionalInfo";

const App = () => (
  <div className="App">
    <ThemeProvider theme={customTheme}>
      <Routes>
        <Route element={<ConditionalHeaderRequiredTemplate />}>
          <Route path="/login" element={<SlackLoginPage />} />
        </Route>
        <Route element={<AlwaysHeaderRequiredTemplate />}>
          <Route path="/" element={<MainPage />} />
          <Route path="/auth/additional-info" element={<AdditionalInfoMain />} />
          <Route path="/sample" element={<ComponentSampleMain />} />
          <Route path="/mypage" element={<MyPage />} />
          <Route path="/reservation" element={<ReservationMain />} />
          <Route
            path="/reservation-complete"
            element={<ReservationCompleteMain />}
          />
        </Route>
      </Routes>
    </ThemeProvider>
  </div>
);

export default App;
