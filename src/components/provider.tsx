import { navigate } from 'astro:transitions/client';
import type { ReactNode } from 'react';
import { RootProvider } from 'fumadocs-ui/provider/astro';
import { ThemeProvider } from 'next-themes';
import SearchDialog from '@/components/search';

export interface ProviderProps {
  /** `Astro.url.pathname` */
  pathname: string;
  /** `Astro.params` */
  params: Record<string, string | undefined>;
  children?: ReactNode;
}

export function Provider({ pathname, params, children }: ProviderProps) {
  return (
    <RootProvider pathname={pathname} params={params} navigate={navigate} search={{ SearchDialog }}>
      {children}
    </RootProvider>
  );
}

/** Theme context for pages outside <Docs> (landing page).
 *  Navbar must render INSIDE this provider in the same React island.
 *  Astro islands each get their own React root, so a provider in one
 *  island never reaches a consumer in another island. Docs gets the
 *  same context from RootProvider, with the same attribute/storage,
 *  so the theme choice carries across pages. */
export function HomeProvider({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      {children}
    </ThemeProvider>
  );
}
