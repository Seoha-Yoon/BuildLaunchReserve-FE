import { ThemeProvider } from "@emotion/react";
import { StyledButton } from "./components";
import theme from "./theme";

function App() {
  return (
    <div className="App">
      <ThemeProvider theme={theme}>
        <StyledButton variant="contained" className="primary" btnSize={30}>
          버튼1
        </StyledButton>
      </ThemeProvider>
    </div>
  );
}

export default App;
