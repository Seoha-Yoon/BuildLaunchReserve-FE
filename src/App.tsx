import { Route, Routes } from "react-router-dom";
import { ThemeProvider } from "@mui/material";
import customTheme from "./theme";
import { ReservationCompleteMain } from "./components";
import { ComponentSampleMain } from "./pages";
import { MyPage } from "./components/templates/MyPage/MyPage";

const App = () => (
  <div className="App">
    <ThemeProvider theme={customTheme}>
      <Routes>
        <Route path="/" element={<ComponentSampleMain />} />
        <Route path="/reservation" element={<MyPage />} />
        <Route
          path="/reservation-complete"
          element={<ReservationCompleteMain />}
        />
      </Routes>
    </ThemeProvider>
  </div>
);

export default App;
