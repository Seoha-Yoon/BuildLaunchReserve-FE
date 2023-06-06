import { Route, Routes } from "react-router-dom";
import { ThemeProvider } from "@mui/material";
import customTheme from "./theme";
import {
  MyPage,
  ReservationCompleteMain,
  SlackLoginPage,
  AlwaysHeaderRequiredTemplate,
  ConditionalHeaderRequiredTemplate,
} from "./components";
import { ComponentSampleMain } from "./pages";

const App = () => (
  <div className="App">
    <ThemeProvider theme={customTheme}>
      <Routes>
        <Route element={<ConditionalHeaderRequiredTemplate />}>
          <Route path="/" element={<SlackLoginPage />} />
        </Route>
        <Route element={<AlwaysHeaderRequiredTemplate />}>
          <Route path="/sample" element={<ComponentSampleMain />} />
          <Route path="/mypage" element={<MyPage />} />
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
