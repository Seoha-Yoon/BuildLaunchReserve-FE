import { Route, Routes } from "react-router-dom";
import { ThemeProvider } from "@mui/material";
import customTheme from "./theme";
import { ReservationCompleteMain } from "./components";
import { ComponentSampleMain } from "./pages";
import { MyPage } from "./components/templates/MyPage";

// Notes
// 각 컴포넌트의 크기는 테블릿을 기준으로 커지고
// 레이아웃은 랩탑을 기준으로 바뀌게 구성
const App = () => (
  <div className="App">
    <ThemeProvider theme={customTheme}>
      <Routes>
        <Route path="/" element={<ComponentSampleMain />} />
        <Route path="/user/:id" element={<MyPage />} />
        <Route
          path="/reservation-complete"
          element={<ReservationCompleteMain />}
        />
      </Routes>
    </ThemeProvider>
  </div>
);

export default App;
