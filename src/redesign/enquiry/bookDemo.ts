/* Opening the "Book a demo" dialog from anywhere on the site.
   The dialog (BookDemoModal, mounted once by MarketingChrome) listens for this event.
   The older BookDemoButton / useBookDemo in ../CalendlyModal fire the same event, so they keep working. */

export const BOOK_DEMO_EVENT = 'sq:book-demo';

export type BookDemoDetail = {
  /** Preselects "Who is it for?": a company (enterprise licence) or one person (individual licence). */
  buyer?: 'company' | 'individual';
  /** Pre-fills "What would you like to see?", for example the package built on the pricing page. */
  interest?: string;
  /** Where on the site the visitor asked, kept with the enquiry: "pricing", "mcp", … */
  source?: string;
};

export function openBookDemo(detail: BookDemoDetail = {}) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent<BookDemoDetail>(BOOK_DEMO_EVENT, { detail }));
}
