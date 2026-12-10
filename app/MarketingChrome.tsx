'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Navbar from '../src/redesign/Navbar';
import Footer, { CompanyBar } from '../src/redesign/Footer';
import BookDemoModal from '../src/redesign/enquiry/BookDemoModal';

export default function MarketingChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? '/';
  const isAdmin  = pathname === '/admin' || pathname.startsWith('/admin/');
  const isAgent  = pathname === '/agent' || pathname.startsWith('/agent/');
  const isScroll = pathname === '/scroll' || pathname.startsWith('/scroll/');

  // Pages that need a theme override without matching a stable pathname (the
  // 404 catch-all is the current case) can set `document.body.dataset.pageTheme`.
  const [override, setOverride] = useState<'dark' | 'scroll' | null>(null);
  useEffect(() => {
    const read = () => {
      const t = document.body.dataset.pageTheme;
      setOverride(t === 'dark' || t === 'scroll' ? t : null);
    };
    read();
    const obs = new MutationObserver(read);
    obs.observe(document.body, { attributes: true, attributeFilter: ['data-page-theme'] });
    return () => obs.disconnect();
  }, []);

  if (isAdmin) return <>{children}</>;

  const theme: 'dark' | 'scroll' | 'light' = override ?? (isAgent ? 'dark' : isScroll ? 'scroll' : 'light');
  const dataTheme = isAgent ? 'agent' : isScroll ? 'scroll' : override === 'dark' ? 'agent' : undefined;

  return (
    <div
      className="flex flex-col min-h-screen"
      data-theme={dataTheme}
      style={isAgent ? { background: '#0A0A0F' } : undefined}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:top-3 focus:left-3 focus:inline-flex focus:items-center focus:px-4 focus:py-2 focus:rounded-full focus:bg-white focus:text-ink-900 focus:text-sm focus:font-semibold focus:shadow-lg"
      >
        Skip to content
      </a>
      <Navbar theme={theme} />
      <main id="main-content" className="flex-grow pt-20">{children}</main>
      {isAgent ? (
        <MiniFooter variant="dark" />
      ) : isScroll ? (
        <MiniFooter variant="scroll" />
      ) : (
        <Footer />
      )}

      {/* Global "Book a demo" dialog (opened via the `sq:book-demo` event): enquiry form, then the calendar */}
      <BookDemoModal />
    </div>
  );
}

function MiniFooter(_props: { variant?: 'light' | 'dark' | 'scroll' }) {
  // Product pages with their own look still close with the company strip and the rights line.
  return (
    <footer className="w-full">
      <CompanyBar />
    </footer>
  );
}
