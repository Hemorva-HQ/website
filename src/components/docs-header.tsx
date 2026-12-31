'use client';
import type { ComponentProps } from 'react';
import { useDocsLayout } from 'fumadocs-ui/layouts/docs';

/**
 * Mobile docs header (#nd-subnav). Stock Fumadocs renders only
 * navTitle + an empty flex-1 + search/sidebar icon buttons, which
 * leaves a dead strip on phones. This header fills that strip with
 * an "On this page" label (the TOC popover below already lists the
 * sections) and keeps the stock icon buttons.
 */
function PanelLeftIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M9 3v18" />
    </svg>
  );
}

export function DocsMobileHeader(_props: ComponentProps<'header'>) {
  const { slots } = useDocsLayout() as unknown as {
    slots: {
      searchTrigger?: { sm?: React.ComponentType<Record<string, unknown>> };
      sidebar?: { trigger?: React.ComponentType<Record<string, unknown>> };
    };
  };
  const SearchSm = slots.searchTrigger?.sm;
  const SidebarTrigger = slots.sidebar?.trigger as
    | React.ComponentType<ComponentProps<'button'>>
    | undefined;
  return (
    <header id="nd-subnav" className="docs-mobile-header">
      <span className="docs-mobile-label">On this page</span>
      <div className="flex-1" />
      {SearchSm ? <SearchSm hideIfDisabled className="p-2" /> : null}
      {SidebarTrigger ? (
        <SidebarTrigger className="p-2" aria-label="Open Sidebar">
          <PanelLeftIcon />
        </SidebarTrigger>
      ) : null}
    </header>
  );
}