'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import { ReactNode, useState } from 'react';
import { isFeelingOrGuidePage } from '@/lib/pagePaths';

const Toaster = dynamic(() =>
  import('@/components/ui/sonner').then((module) => module.Toaster)
);

/**
 * Nothing on the feeling pages or guides pops a toast (they come from the
 * forms, the carrier pages and the admin), so the toast code loads only
 * once someone opens another page. From then on it stays for the visit, so
 * a toast survives moving between pages, as before.
 */
function ToasterWhenNeeded() {
  const isNeeded = !isFeelingOrGuidePage(usePathname());
  const [wasNeeded, setWasNeeded] = useState(isNeeded);
  if (isNeeded && !wasNeeded) setWasNeeded(true);
  return wasNeeded ? <Toaster /> : null;
}

export default function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000,
            retry: (failureCount, error) => {
              if (
                error &&
                typeof error === 'object' &&
                'status' in error &&
                error.status === 401
              ) {
                return false;
              }

              return failureCount < 1;
            },
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <ToasterWhenNeeded />
    </QueryClientProvider>
  );
}
