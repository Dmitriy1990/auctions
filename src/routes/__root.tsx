import { Outlet, createRootRoute } from '@tanstack/react-router';
import { Toaster } from 'sonner';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState } from 'react';

import { StoreProvider } from '@/app/providers/StoreProvider';

export const Route = createRootRoute({
  component: RootLayout,
});

function RootLayout() {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 30_000,
            refetchOnWindowFocus: false,
            retry: 1,
          },
        },
      }),
  );

  return (
    <QueryClientProvider client={queryClient}>
      <StoreProvider>
        <div className="min-h-screen bg-background text-foreground antialiased">
          <Outlet />
          <Toaster
            position="bottom-right"
            closeButton
            richColors
            duration={4000}
          />
        </div>
      </StoreProvider>
    </QueryClientProvider>
  );
}
