'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Linkedin } from 'lucide-react';
import { COMPANY } from './live/company';
import { TECH } from './live/stage/scenes';
import './footer.css';

type Item = { label: string; to: string; external?: boolean };
const col = (title: string, items: Item[]) => ({ title, items });

// Every public page is reachable from here. Add a page to the site, add its link here.
const columns = [
  col('Product', [
    { label: 'Platform', to: '/platform' },
    { label: 'SimplifyQA MCP', to: '/mcp' },
    { label: 'Demos', to: '/demos' },
    { label: 'Integrations', to: '/integrations' },
    { label: 'Pricing', to: '/pricing' },
    { label: 'Scroll', to: '/scroll' },
  ]),
  col('Resources', [
    { label: 'Newsletters', to: '/newsletters' },
    { label: 'Docs', to: COMPANY.docsUrl, external: true },
  ]),
  col('Company', [
    { label: 'About', to: '/about' },
    { label: 'Customers', to: '/customer-success' },
    { label: 'Careers', to: COMPANY.careersUrl, external: true },
    { label: 'Contact', to: '/contact' },
  ]),
  col('Trust', [
    { label: 'Security', to: '/security' },
    { label: 'Privacy', to: '/privacy' },
    { label: 'Terms', to: '/terms' },
  ]),
];

/** The Blog link shows once the blog has at least one published article. */
function useHasBlogPosts() {
  const [has, setHas] = useState(false);
  useEffect(() => {
    const key = 'sq:has-blog';
    const cached = window.sessionStorage.getItem(key);
    if (cached) {
      setHas(cached === '1');
      return;
    }
    let live = true;
    fetch('/api/blog?count=1')
      .then((r) => r.json())
      .then((d) => {
        const yes = Number(d?.count) > 0;
        window.sessionStorage.setItem(key, yes ? '1' : '0');
        if (live) setHas(yes);
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, []);
  return has;
}

/* Where each technology stands on the horizon, in degrees from its middle. The run reaches a
   tile (angle + 27) / 10 seconds after it starts, 0.4 seconds into each turn; see footer.css. */
const STANDS = [-21, -15, -9, -3, 3, 9, 15, 21];

/** The ground of the footer: a horizon with the eight technologies on it and the wordmark behind. */
function Horizon() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    // the animation plays only while the footer is on the screen
    const io = new IntersectionObserver((entries) => el.classList.toggle('live', entries[0].isIntersecting), {
      threshold: 0.05,
    });
    io.observe(el);

    // near the pointer the wordmark takes the brand colour
    const glow = el.querySelector<HTMLElement>('.ft-glow');
    const footer = el.closest('footer');
    if (!glow || !footer || !window.matchMedia('(hover: hover)').matches) return () => io.disconnect();
    let frame = 0;
    let at = { x: 0, y: 0 };
    const paint = () => {
      frame = 0;
      glow.style.setProperty('--mx', `${at.x.toFixed(0)}px`);
      glow.style.setProperty('--my', `${at.y.toFixed(0)}px`);
    };
    const move = (e: PointerEvent) => {
      const r = glow.getBoundingClientRect();
      at = { x: e.clientX - r.left, y: e.clientY - r.top };
      el.classList.add('lit');
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const leave = () => el.classList.remove('lit');
    footer.addEventListener('pointermove', move, { passive: true });
    footer.addEventListener('pointerleave', leave);
    return () => {
      io.disconnect();
      footer.removeEventListener('pointermove', move);
      footer.removeEventListener('pointerleave', leave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={root} className="ft-horizon" aria-hidden>
      <div className="ft-dome" />
      <div className="ft-arc">
        {/* Each tile carries the technology's own picture from /public/stage/tech. There is no SAP logo
            file on the site, so SAP is a drawn tile; put sap.svg in that folder and treat it like the rest
            to replace it. The technology is named in data-k, never in a class: the scene styles own the
            class names .web, .sap and .api, and a tile that carried them would take their layout. */}
        {Object.keys(TECH).map((key, n) => (
          <span
            key={key}
            className="ft-t"
            style={{ '--a': `${STANDS[n]}deg`, '--d': `${(0.4 + (STANDS[n] + 27) / 10).toFixed(1)}s` } as CSSProperties}
          >
            <span className="ft-u">
              <i data-k={key}>
                {key === 'sap' ? (
                  <b>SAP</b>
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={`/stage/tech/${key}.svg`} alt="" loading="lazy" decoding="async" draggable={false} />
                )}
              </i>
              <em />
            </span>
          </span>
        ))}
        <span className="ft-run" />
      </div>
      <div className="ft-word" />
      <div className="ft-glow" />
    </div>
  );
}

export default function FooterV2() {
  const hasBlog = useHasBlogPosts();
  const year = new Date().getFullYear();

  return (
    <footer className="site-foot">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 pt-14 pb-10">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-[1.4fr_repeat(4,1fr)] gap-10">
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <Link href="/" className="inline-flex items-center" aria-label="SimplifyQA home">
              <Image
                src="/SimplifyQA logo Grey.png"
                alt="SimplifyQA"
                width={140}
                height={20}
                className="h-5 w-auto"
                draggable={false}
                priority={false}
              />
            </Link>
            <p className="mt-3 text-[13.5px] text-ink-500 leading-relaxed max-w-[260px]">
              Plan, build, test and ship in one workspace.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <a
                href={COMPANY.productLinkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SimplifyQA on LinkedIn"
                className="grid place-items-center w-9 h-9 rounded-full border border-ink-900/10 text-ink-500 hover:text-brand-700 hover:border-brand-200 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {columns.map((c) => {
            const items = c.title === 'Resources' && hasBlog ? [c.items[0], { label: 'Blog', to: '/blog' }, ...c.items.slice(1)] : c.items;
            return (
              <div key={c.title}>
                <div className="text-[12px] font-semibold uppercase tracking-[0.12em] text-ink-400">{c.title}</div>
                <ul className="mt-4 space-y-2.5">
                  {items.map((i) => (
                    <li key={i.label}>
                      {i.external ? (
                        <a href={i.to} target="_blank" rel="noopener noreferrer" className="text-[14px] text-ink-700 hover:text-brand-700">
                          {i.label}
                        </a>
                      ) : (
                        <Link href={i.to} className="text-[14px] text-ink-700 hover:text-brand-700">
                          {i.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>

      <Horizon />

      {/* The company behind the product */}
      <CompanyBar year={year} />
    </footer>
  );
}

/** The dark strip that closes every page: the Simplify3x logo and the rights line, nothing else. */
export function CompanyBar({ year = new Date().getFullYear() }: { year?: number }) {
  return (
    <div className="bg-ink-900 text-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <a
          href={COMPANY.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center"
          aria-label={COMPANY.name}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={COMPANY.logoOnDark} alt={COMPANY.name} width={267} height={45} className="h-[22px] w-auto" />
        </a>
        <p className="text-[12.5px] text-white/60">
          © {year} {COMPANY.legalName}. All rights reserved.
        </p>
      </div>
    </div>
  );
}
