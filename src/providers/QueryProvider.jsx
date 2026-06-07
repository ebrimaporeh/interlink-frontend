import { QueryClient, useQueryClient } from '@tanstack/react-query';
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';
import { createSyncStoragePersister } from '@tanstack/query-sync-storage-persister';
import { useState, useEffect } from 'react';

const persister = createSyncStoragePersister({
  storage: window.localStorage,
  key: 'INTERLINK_QUERY_CACHE',
  throttleTime: 1000,
});

// Watches for INTERLINK_CACHE_BUST changes written by the admin panel
// (same-origin storage events fire in all other tabs on the same domain).
// When detected: wipes the persisted cache and invalidates all in-memory
// queries so the public site refetches fresh data without a manual reload.
function CacheBustWatcher() {
  const queryClient = useQueryClient();

  useEffect(() => {
    const handler = (event) => {
      if (event.key !== 'INTERLINK_CACHE_BUST') return;
      localStorage.removeItem('INTERLINK_QUERY_CACHE');
      queryClient.invalidateQueries();
    };
    window.addEventListener('storage', handler);
    return () => window.removeEventListener('storage', handler);
  }, [queryClient]);

  return null;
}

function QueryProvider({ children }) {
  const [queryClient] = useState(() => new QueryClient({
    defaultOptions: {
      queries: {
        retry: 1,
        retryDelay: 1000,
        refetchOnWindowFocus: false,
        refetchOnMount: true,
        refetchOnReconnect: false,
        gcTime: 7 * 24 * 60 * 60 * 1000,
      },
      mutations: {
        retry: 0,
      },
    },
  }));

  const buster = localStorage.getItem('INTERLINK_CACHE_BUST') || 'v1';

  return (
    <PersistQueryClientProvider
      client={queryClient}
      persistOptions={{
        persister,
        maxAge: 7 * 24 * 60 * 60 * 1000,
        buster,
      }}
    >
      <CacheBustWatcher />
      {children}
    </PersistQueryClientProvider>
  );
}

export default QueryProvider;
