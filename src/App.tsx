import { ThemeProvider } from "@emotion/react";
import { Route, Routes } from "react-router-dom";
import theme from "./theme";
import { ReservationCompleteMain } from "./components";

const App = () => (
  <div className="App">
    <ThemeProvider theme={theme}>
      <Routes>
        <Route
          path="/reservation-complete"
          element={<ReservationCompleteMain />}
        />
        <Route path="/" element={<ReservationCompleteMain />} />
      </Routes>
    </ThemeProvider>
  </div>
);

export default App;
