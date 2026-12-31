import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import type { ComponentProps } from 'react';

/** Empty brand slot: the page navbar carries the logo, so the sidebar
 *  keeps only its collapse trigger in that row. */
function NoBrand(_props: ComponentProps<'a'>) {
  return null;
}

export function baseOptions(): BaseLayoutProps {
  return {
    githubUrl: 'https://github.com/Hemorva-HQ/hemorva',
    themeSwitch: { enabled: false },
    slots: {
      navTitle: NoBrand,
    },
  };
}
