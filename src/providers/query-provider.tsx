"use client";

import { QueryClientProvider } from "@tanstack/react-query";
import { getQueryClient } from "@/lib/query/client";

/**
 * TanStack Query provider.
 *
 * `getQueryClient` returns a stable client in the browser and a fresh client
 * per request on the server, so cache is never shared between users.
 */
export function QueryProvider({ children }: { children: React.ReactNode }) {
  const queryClient = getQueryClient();

  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}
