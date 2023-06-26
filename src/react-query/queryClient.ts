import { MutationCache, QueryCache, QueryClient } from "@tanstack/react-query";

function queryErrorHandler(error: unknown): void {
  console.log(error);
}

export function generateQueryClient(): QueryClient {
  return new QueryClient({
    queryCache: new QueryCache({
      onError: queryErrorHandler, // R시 에러처리 (useQuery)
    }),
    mutationCache: new MutationCache({
      onError: queryErrorHandler, // R시 에러처리 (useQuery)
    }),
  });
}

export const queryClient = generateQueryClient();
