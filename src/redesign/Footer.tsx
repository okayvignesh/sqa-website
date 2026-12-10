'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Linkedin } from 'lucide-react';
import { COMPANY } from './live/company';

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

export default function FooterV2() {
  const hasBlog = useHasBlogPosts();
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-white border-t border-ink-900/[0.06] overflow-hidden">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 pt-14 pb-12">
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

      {/* The company behind the product */}
      <CompanyBar year={year} />
    </footer>
  );
}

/** The dark strip that closes every page: the Simplify3x logo and the rights line. */
export function CompanyBar({ year = new Date().getFullYear() }: { year?: number }) {
  return (
    <div className="bg-ink-900 text-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <a
          href={COMPANY.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3.5"
          aria-label={`${COMPANY.name}, the company behind SimplifyQA`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={COMPANY.logoOnDark} alt={COMPANY.name} width={267} height={45} className="h-[22px] w-auto" />
          <span className="text-[12.5px] text-white/70 border-l border-white/20 pl-3.5">
            SimplifyQA is a product of {COMPANY.name}
          </span>
        </a>
        <p className="text-[12.5px] text-white/60">
          © {year} {COMPANY.legalName}. All rights reserved.
        </p>
      </div>
    </div>
  );
}
