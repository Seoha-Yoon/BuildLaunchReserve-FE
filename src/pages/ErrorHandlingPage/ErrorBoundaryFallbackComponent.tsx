import { AxiosError } from "axios";
import { ErrorHandlingPage } from "./ErrorHandlingPage";

export const FallbackComponent = ({
  error,
  resetErrorBoundary,
}: {
  error: Error | AxiosError | null;
  resetErrorBoundary: () => void;
}) => (
  <ErrorHandlingPage
    type={undefined}
    error={error}
    resetErrorBoundary={resetErrorBoundary}
  />
);
