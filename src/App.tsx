import { ThemeProvider } from "@emotion/react";
import theme from "./theme";
import { ReservationCompleteMain } from "./components";
import { Route, Routes } from "react-router-dom";

function App() {
  return (
    <div className="App">
      <ThemeProvider theme={theme}>
        <Routes>
          <Route
            path={"/reservation-complete"}
            element={<ReservationCompleteMain />}
          />
        </Routes>
      </ThemeProvider>
    </div>
  );
}

export default App;
