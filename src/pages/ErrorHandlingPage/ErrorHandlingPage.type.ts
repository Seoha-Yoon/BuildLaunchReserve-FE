import { AxiosError } from "axios";

export interface ErrorHandlingPageType {
  error: Error | AxiosError | null;
  resetErrorBoundary: () => void;
}
