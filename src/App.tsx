import { Route, Routes } from "react-router-dom";
import { MenuItem, ThemeProvider } from "@mui/material";
import theme from "./theme";
import { ReservationCompleteMain } from "./components";

import { Select } from "./components/atoms/Select";

const App = () => (
  <div className="App">
    <ThemeProvider theme={theme}>
      <Routes>
        <Route
          path="/reservation-complete"
          element={<ReservationCompleteMain />}
        />
      </Routes>
      <Select>
        <MenuItem value="sample1" key="sample1">
          sample1
        </MenuItem>
        <MenuItem value="sample2" key="sample2">
          sample2
        </MenuItem>
      </Select>
    </ThemeProvider>
  </div>
);
export default App;
