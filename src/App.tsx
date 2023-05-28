import { Route, Routes } from "react-router-dom";
import { ThemeProvider } from "@mui/material";
import customTheme from "./theme";
import { HeaderGNB, ReservationCompleteMain } from "./components";
import { ComponentSampleMain } from "./pages";

const App = () => (
  <div className="App">
    <ThemeProvider theme={customTheme}>
      <HeaderGNB />
      <Routes>
        <Route path="/" element={<ComponentSampleMain />} />
        <Route
          path="/reservation-complete"
          element={<ReservationCompleteMain />}
        />
      </Routes>
    </ThemeProvider>
  </div>
);

export default App;
