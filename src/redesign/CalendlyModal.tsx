'use client';

/**
 * "Book a demo" buttons.
 *
 * The dialog itself is src/redesign/enquiry/BookDemoModal.tsx, mounted once by MarketingChrome.
 * This file keeps the two helpers the rest of the site already imports from here:
 * `useBookDemo()` for an onClick, and `<BookDemoButton>` for a ready-made button.
 */

import { useCallback } from 'react';
import { openBookDemo } from './enquiry/bookDemo';

export function useBookDemo() {
  return useCallback(() => openBookDemo(), []);
}

export function BookDemoButton({
  className,
  style,
  children = 'Book a demo',
  ariaLabel,
}: {
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ariaLabel?: string;
}) {
  const open = useBookDemo();
  return (
    <button type="button" onClick={open} className={className} style={style} aria-label={ariaLabel}>
      {children}
    </button>
  );
}
