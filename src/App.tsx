import { Route, Routes } from "react-router-dom";
import { ThemeProvider } from "@mui/material";
import { ErrorBoundary } from "react-error-boundary";
import customTheme from "./theme";
import {
  ReservationCompleteMain,
  HashModal,
  AlwaysHeaderRequiredTemplate,
} from "./components";
import {
  MainPage,
  MyPage,
  SlackLoginHandlerPage,
  AdditionalInfoMainPage,
  ReservationPage,
  ErrorHandlingPage,
  AuthRequiredApp,
  ErrorType,
  FallbackComponent,
} from "./pages";

const LoggedInApp = () => (
  <Routes>
    <Route element={<HashModal />}>
      <Route element={<AlwaysHeaderRequiredTemplate />}>
        <Route path="/" element={<MainPage />} />
        <Route path="/signup" element={<AdditionalInfoMainPage />} />
        <Route path="/mypage" element={<MyPage />} />
        <Route path="/reservation" element={<ReservationPage />} />
        <Route
          path="/reservation/complete"
          element={<ReservationCompleteMain />}
        />
      </Route>
      <Route
        path="/*"
        element={<ErrorHandlingPage type={ErrorType.NOT_FOUND} error={null} />}
      />
    </Route>
  </Routes>
);

const App = () => (
  <div className="App">
    <ThemeProvider theme={customTheme}>
      <ErrorBoundary FallbackComponent={FallbackComponent}>
        <AuthRequiredApp
          loggedInApp={<LoggedInApp />}
          oidcLoginHandlerPath="/auth/slack"
          oidcLoginHandlerComponent={<SlackLoginHandlerPage />}
        />
      </ErrorBoundary>
    </ThemeProvider>
  </div>
);
export default App;
