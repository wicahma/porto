"use client";

import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { useQueryClientInstance } from "@/hooks/ui/use-query-client";

export function QueryProvider({ children }: { children: React.ReactNode }) {
  const queryClient = useQueryClientInstance();

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}
