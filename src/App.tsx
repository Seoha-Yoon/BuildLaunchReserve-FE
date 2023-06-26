import { Route, Routes } from "react-router-dom";
import { ThemeProvider } from "@mui/material";
import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import customTheme from "./theme";
import {
  MyPage,
  ReservationCompleteMain,
  SlackLoginPage,
  AlwaysHeaderRequiredTemplate,
  ConditionalHeaderRequiredTemplate,
} from "./components";
import { ComponentSampleMain } from "./pages";

import { AdditionalInfoMain } from "./components/templates/AdditionalInfo";
import { queryClient } from "./react-query/queryClient";
import { MainPage } from "./pages/MainPage/MainPage";
import { ReservationPage } from "./pages/ReservationPage/ReservationPage";


const App = () => (
  <div className="App">
    <ThemeProvider theme={customTheme}>
      <QueryClientProvider client={queryClient}>
        <Routes>
          <Route element={<ConditionalHeaderRequiredTemplate />}>
            <Route path="/login" element={<SlackLoginPage />} />
          </Route>
          <Route element={<AlwaysHeaderRequiredTemplate />}>
            <Route path="/" element={<MainPage />} />
            <Route path="/add-info" element={<AdditionalInfoMain />} />
            <Route path="/sample" element={<ComponentSampleMain />} />
            <Route path="/mypage" element={<MyPage />} />
            <Route path="/reservation" element={<ReservationPage />} />
            <Route
              path="/reservation/complete"
              element={<ReservationCompleteMain />}
            />
          </Route>
        </Routes>
        <ReactQueryDevtools />
      </QueryClientProvider>
    </ThemeProvider>
  </div>
);

export default App;
