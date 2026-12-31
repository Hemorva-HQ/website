import type { ReactNode } from 'react';
import { ThemeSwitch } from 'fumadocs-ui/layouts/shared/slots/theme-switch';

export type NavbarLink = {
  href: string;
  label: ReactNode;
  external?: boolean;
};

export type NavbarProps = {
  /** Current path, e.g. Astro.url.pathname. Used only to mark the active link. */
  pathname?: string;
  links?: NavbarLink[];
  /** Extra controls rendered at the right edge (search, theme). */
  children?: ReactNode;
};

const defaultLinks: NavbarLink[] = [
  { href: '/docs', label: 'Docs' },
  { href: 'https://github.com/Hemorva-HQ/hemorva', label: 'GitHub', external: true },
];

function isActive(pathname: string | undefined, href: string) {
  if (!pathname || href.startsWith('http')) return false;
  const clean = pathname.replace(/\/$/, '') || '/';
  const target = href.replace(/\/$/, '') || '/';
  if (target === '/') return clean === '/';
  return clean === target || clean.startsWith(target + '/');
}

function ThemeToggle() {
  return <ThemeSwitch mode="light-dark" className="nb-theme-switch" />;
}

export function Navbar({ pathname, links = defaultLinks, children }: NavbarProps) {
  return (
    <header className="nb-navbar">
      <a href="/" className="nb-navbar-brand" aria-label="Hemorva home">
        <img src="/logo.svg" alt="" width="26" height="30" />
        <span>HEMORVA</span>
      </a>
      <nav className="nb-navbar-links" aria-label="Primary">
        {links.map((link) => {
          const active = isActive(pathname, link.href);
          return (
            <a
              key={link.href}
              href={link.href}
              className={active ? 'nb-navbar-link nb-navbar-link-active' : 'nb-navbar-link'}
              aria-current={active ? 'page' : undefined}
              {...(link.external ? { target: '_blank', rel: 'noreferrer' } : {})}
            >
              {link.label}
              {link.external ? <span aria-hidden="true"> ↗</span> : null}
            </a>
          );
        })}
      </nav>
      <div className="nb-navbar-actions">
        <ThemeToggle />
        {children}
      </div>
    </header>
  );
}