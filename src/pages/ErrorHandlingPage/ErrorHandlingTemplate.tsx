import { Box, Grid, Typography, styled } from "@mui/material";
import { ChipButton } from "../../components";

const NotFoundWrapper = styled(Grid)({
  justifyContent: "center",
  height: "100vh",
  width: "100%",
  alignItems: "center",
});

const NotFoundMessage = styled(Typography)({
  textAlign: "center",
  fontSize: "20px",
});

export interface ErrorHandlingTemplateProps {
  message: string[] | undefined;
  onClick: () => void;
}

export const ErrorHandlingTemplate = ({
  message,
  onClick,
}: ErrorHandlingTemplateProps) => (
  <NotFoundWrapper container direction="column">
    <Box>
      {message &&
        message.map((text) => (
          <NotFoundMessage key={text}>{text}</NotFoundMessage>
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
  </NotFoundWrapper>
);
