import { AxiosError } from "axios";

export enum ErrorType {
  NOT_FOUND,
}

export interface ErrorHandlingPageType {
  type: ErrorType | undefined;
  error: Error | AxiosError | null;
  resetErrorBoundary?: () => void;
}
