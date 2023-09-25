import { Navigate, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "@mui/material";
import { ErrorBoundary } from "react-error-boundary";
import customTheme from "./theme";
import {
  ReservationCompleteMain,
  HashModal,
  ConditionalHeaderRequiredTemplate,
  AlwaysHeaderRequiredTemplate,
} from "./components";
import {
  MainPage,
  MyPage,
  SlackLoginHandlerPage,
  SlackLoginPage,
  AdditionalInfoMainPage,
  ReservationPage,
  ErrorPage,
  AuthRequiredApp,
} from "./pages";
import { AxiosError } from "axios";

const NotLoggedInApp = () => (
  <Routes>
    <Route element={<HashModal />}>
      <Route element={<ConditionalHeaderRequiredTemplate />}>
        <Route path="/" element={<SlackLoginPage />} />
        <Route path="/*" element={<Navigate to="/" />} />
      </Route>
    </Route>
  </Routes>
);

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
      <Route path="/*" element={<ErrorPage type="notFound" error={null} />} />
    </Route>
  </Routes>
);

const FallbackComponent = ({
  error,
  resetErrorBoundary,
}: {
  error: Error | AxiosError | null;
  resetErrorBoundary: () => void;
}) => (
  <ErrorPage
    type="error"
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    error={error}
    resetErrorBoundary={resetErrorBoundary}
  />
);

const App = () => (
  <div className="App">
    <ThemeProvider theme={customTheme}>
      <ErrorBoundary FallbackComponent={FallbackComponent}>
        <AuthRequiredApp
          notLoggedInApp={<NotLoggedInApp />}
          loggedInApp={<LoggedInApp />}
          oidcLoginHandlerPath="/auth/slack"
          oidcLoginHandlerComponent={<SlackLoginHandlerPage />}
        />
      </ErrorBoundary>
    </ThemeProvider>
  </div>
);
export default App;
