import { Navbar } from '@/components/navbar';

/**
 * Docs topbar: the shared page navbar. The theme toggle lives in
 * Navbar itself, so landing and docs get the same control without
 * duplicating it. Rendered outside the Fumadocs grid.
 */
export function DocsTopbar({ pathname }: { pathname?: string }) {
  return (
    <Navbar
      pathname={pathname}
      links={[
        { href: '/docs', label: 'Docs' },
        { href: 'https://github.com/Hemorva-HQ/hemorva', label: 'GitHub', external: true },
      ]}
    />
  );
}
