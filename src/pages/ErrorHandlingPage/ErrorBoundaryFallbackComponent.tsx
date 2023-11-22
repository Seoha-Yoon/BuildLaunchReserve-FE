import { AxiosError } from "axios";
import { ErrorHandlingPage } from "./ErrorHandlingPage";

// TODO atomic design pattern에 맞게 설게되었나?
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
