export interface ErrorPageType {
  type: "error" | "notFound";
  error: any;
  resetErrorBoundary?: () => void;
}
