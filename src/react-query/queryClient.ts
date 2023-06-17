import { QueryClient } from "@tanstack/react-query";

function queryErrorHandler(error: unknown): void {
  console.log(error);
}

export function generateQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        onError: queryErrorHandler, // R시 에러처리 (useQuery)
        staleTime: 600000,
        cacheTime: 900000,
      },
      mutations: {
        onError: queryErrorHandler, // CUD시 에러처리 (useMutation)
      },
    },
  });
}

export const queryClient = generateQueryClient();
