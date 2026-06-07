import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState } from 'react';

function QueryProvider({ children }) {
  const [queryClient] = useState(() => new QueryClient({
    defaultOptions: {
      queries: {
        retry: 1,
        staleTime: 0, // admin always wants fresh data
        refetchOnWindowFocus: true,
      },
      mutations: { retry: 0 },
    },
  }));

  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}

export default QueryProvider;
