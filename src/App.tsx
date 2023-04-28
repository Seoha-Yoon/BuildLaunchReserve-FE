import { ThemeProvider } from "@emotion/react";
import { Button, Image, StyledButton } from "./components";
import theme from "./theme";
import { ReservationCompleteMain } from "./components/templates";

function App() {
  return (
    <div className="App">
      <ThemeProvider theme={theme}>
        <ReservationCompleteMain />
      </ThemeProvider>
    </div>
  );
}

export default App;
