'use client';
import { Navbar } from '@/components/navbar';
import { ThemeProvider } from 'next-themes';

/**
 * Landing navbar in ONE island: ThemeProvider and Navbar (which
 * renders ThemeSwitch) share a React root, so next-themes context
 * actually reaches the toggle. Separate Astro islands would each
 * create their own React root and break the context.
 * Settings match Fumadocs' RootProvider theme defaults, so the
 * choice made here applies on docs pages too.
 */
export function HomeNavbar({ pathname }: { pathname?: string }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <Navbar pathname={pathname} />
    </ThemeProvider>
  );
}
