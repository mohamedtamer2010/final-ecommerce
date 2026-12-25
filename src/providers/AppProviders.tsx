"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SessionProvider } from "./SessionProvider";
import { BasketProvider } from "./BasketProvider";
import { FavoritesProvider } from "./FavoritesProvider";

const queryClient = new QueryClient({
  defaultOptions: { queries: { refetchOnWindowFocus: false, retry: 1, staleTime: 60000 } },
});

const stack = [SessionProvider, BasketProvider, FavoritesProvider];

export default function AppProviders({ children }: { children: React.ReactNode }) {
  const tree = stack.reduceRight((inner, Provider) => <Provider>{inner}</Provider>, children);
  return <QueryClientProvider client={queryClient}>{tree}</QueryClientProvider>;
}
