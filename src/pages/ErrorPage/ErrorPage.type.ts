import { AxiosError } from "axios";

export interface ErrorPageType {
  type: "error" | "notFound";
  error: Error | AxiosError | null;
  resetErrorBoundary?: () => void;
}
