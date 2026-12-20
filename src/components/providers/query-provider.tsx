"use client";

import { useState, type ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// TanStack Query keeps fetched data in a cache that lives in this QueryClient.
// It is created once per browser tab (useState keeps the same one between renders).
// Only the dashboards that fetch data in the browser wrap their pages in it.
export const QueryProvider = ({ children }: { children: ReactNode }) => {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: { staleTime: 30 * 1000, retry: false }, // fresh for 30 s; failures show our own retry button
        },
      }),
  );

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
};
