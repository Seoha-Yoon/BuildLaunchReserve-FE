import { Box, Grid, Typography, styled } from "@mui/material";
import { ChipButton } from "../../../components";

const ErrorTemplateWrapper = styled(Grid)({
  justifyContent: "center",
  height: "100vh",
  width: "100%",
  alignItems: "center",
});

const ErrorTemplateMessage = styled(Typography)({
  textAlign: "center",
  fontSize: "20px",
});

export interface ErrorHandlingComponentProps {
  message: string[] | undefined;
  onClick: () => void;
}

export const ErrorHandlingComponent = ({
  message,
  onClick,
}: ErrorHandlingComponentProps) => (
  <ErrorTemplateWrapper container direction="column">
    <Box>
      {message &&
        message.map((text) => (
          <ErrorTemplateMessage key={text}>{text}</ErrorTemplateMessage>
        ))}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginTop: "20px",
        }}
      >
        <ChipButton label="메인으로" onClick={onClick} />
      </div>
    </Box>
  </ErrorTemplateWrapper>
);
