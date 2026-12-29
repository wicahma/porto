import { QueryClient } from "@tanstack/react-query";
import { useState } from "react";

export function useQueryClientInstance(): QueryClient {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000, // 1 minute
            refetchOnWindowFocus: false,
          },
        },
      }),
  );
  return queryClient;
}
