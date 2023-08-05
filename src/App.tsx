import { Route, Routes } from "react-router-dom";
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

const NotLoggedInApp = () => (
  <Routes>
    <Route element={<HashModal />}>
      <Route element={<ConditionalHeaderRequiredTemplate />}>
        <Route path="/*" element={<SlackLoginPage />} />
      </Route>
    </Route>
  </Routes>
);

const LoggedInApp = () => (
  <ErrorBoundary fallback={<ErrorPage type="error" />}>
    <Routes>
      <Route element={<HashModal />}>
        <Route element={<AlwaysHeaderRequiredTemplate />}>
          <Route path="/" element={<MainPage />} />
          {/* <Route path="/auth/slack" element={<SlackLoginHandlerPage />} /> */}
          <Route path="/signup" element={<AdditionalInfoMainPage />} />
          <Route path="/mypage" element={<MyPage />} />
          <Route path="/reservation" element={<ReservationPage />} />
          <Route
            path="/reservation/complete"
            element={<ReservationCompleteMain />}
          />
        </Route>
        <Route path="/*" element={<ErrorPage type="notFound" />} />
      </Route>
    </Routes>
  </ErrorBoundary>
);

const App = () => (
  <div className="App">
    <ThemeProvider theme={customTheme}>
      <AuthRequiredApp
        notLoggedInApp={<NotLoggedInApp />}
        loggedInApp={<LoggedInApp />}
        oidcLoginHandlerPath="/auth/slack"
        oidcLoginHandlerComponent={<SlackLoginHandlerPage />}
      />
    </ThemeProvider>
  </div>
);
export default App;
