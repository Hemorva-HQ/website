import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
          <img src="/logo.svg" alt="" width="22" height="25" style={{ display: 'block' }} />
          <span>Hemorva</span>
        </span>
      ),
    },
  };
}
