/**
 * TanStack Query provider with offline persistence:
 * - Queries: 1 min stale time, 30 min garbage collection, 2 retries
 * - Mutations: 1 retry, offlineFirst network mode, Sentry breadcrumbs
 * - Cache persisted to MMKV for offline reads (tasks + categories only)
 * - No refetch on window focus (real-time sync handles freshness)
 */
import { QueryClient } from '@tanstack/react-query';
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';
import Constants from 'expo-constants';
import { sentry as Sentry } from '@/src/utils/sentry';
import { mmkvPersister } from '@/src/utils/queryPersister';
import type { ReactNode } from 'react';

const APP_VERSION = Constants.expoConfig?.version ?? '1.0.0';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60,
      gcTime: 1000 * 60 * 30,
      retry: 2,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: 1,
      networkMode: 'offlineFirst',
      onError: (error) => {
        Sentry?.addBreadcrumb({
          category: 'mutation',
          message: error.message,
          level: 'error',
        });
      },
    },
  },
});

export function QueryProvider({ children }: { children: ReactNode }) {
  return (
    <PersistQueryClientProvider
      client={queryClient}
      persistOptions={{
        persister: mmkvPersister,
        maxAge: 1000 * 60 * 60 * 24 * 7, // 7 days
        buster: APP_VERSION,
        dehydrateOptions: {
          shouldDehydrateQuery: (query) => {
            const key = query.queryKey[0];
            return key === 'tasks' || key === 'categories';
          },
        },
      }}
    >
      {children}
    </PersistQueryClientProvider>
  );
}
