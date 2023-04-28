import { ThemeProvider } from "@emotion/react";
import { Button, StyledButton } from "./components";
import theme from "./theme";

function App() {
  return (
    <div className="App">
      <ThemeProvider theme={theme}>
        <Button variant="contained" color="primary" btnSize={30}>
          버튼1
        </Button>
        <Button variant="contained" color="secondary" btnSize={40}>
          버튼2
        </Button>
        <Button variant="contained" color="reserve" btnSize={54}>
          버튼3
        </Button>
      </ThemeProvider>
    </div>
  );
}

export default App;
