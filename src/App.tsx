import { Route, Routes } from "react-router-dom";
import { ThemeProvider } from "@mui/material";
import { ErrorBoundary } from "react-error-boundary";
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
  ErrorPage,
  AuthRequiredApp,
} from "./pages";

const App = () => (
  <div className="App">
    <ThemeProvider theme={customTheme}>
      <AuthRequiredApp
        loginPageComponent={
          <Routes>
            <Route element={<ConditionalHeaderRequiredTemplate />}>
              <Route path="/*" element={<SlackLoginPage />} />
            </Route>
          </Routes>
        }
        oidcLoginHandlerPath="/auth/slack"
        oidcLoginHandlerComponent={<SlackLoginHandlerPage />}
      >
        <ErrorBoundary fallback={<ErrorPage type="error" />}>
          <Routes>
            <Route element={<HashModal />}>
              {/* <Route element={<ConditionalHeaderRequiredTemplate />}>
                <Route path="/login" element={<SlackLoginPage />} />
              </Route> */}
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
      </AuthRequiredApp>
    </ThemeProvider>
  </div>
);
export default App;
