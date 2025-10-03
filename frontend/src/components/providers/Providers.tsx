'use client';

import { ReactNode, useEffect, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from 'next-themes';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Toaster } from '@/components/ui/toaster';
import { Toaster as Sonner } from '@/components/ui/sonner';
import { useAppStore } from '@/stores/useAppStore';
import { getSession } from '@/lib/auth';

interface ProvidersProps {
  children: ReactNode;
}

export default function Providers({ children }: ProvidersProps) {
  // Create QueryClient on the client only to avoid serialization issues
  const [queryClient] = useState(() => new QueryClient());
  const { setUser, setAuthenticated } = useAppStore();

  // Hydrate auth/session state and set a same-origin cookie for middleware routing
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const user = await getSession();
        if (cancelled) return;
        if (user) {
          setUser(user);
          setAuthenticated(true);
          document.cookie = `auth=1; Path=/; Max-Age=${7 * 24 * 60 * 60}`; // 7 days
        } else {
          setUser(null);
          setAuthenticated(false);
          document.cookie = 'auth=; Path=/; Max-Age=0';
        }
      } catch {
        if (cancelled) return;
        setUser(null);
        setAuthenticated(false);
        document.cookie = 'auth=; Path=/; Max-Age=0';
      }
    })();
    return () => { cancelled = true; };
  }, [setUser, setAuthenticated]);

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          {children}
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
