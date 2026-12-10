'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Linkedin, Youtube, Twitter, ArrowUpRight, Sparkles } from 'lucide-react';
import { BookDemoButton } from './CalendlyModal';

const col = (title: string, items: { label: string; to: string; external?: boolean }[]) => ({ title, items });

// Site-wide link graph. Every public route is reachable from the footer, which
// gives crawlers a complete, contextual path to the deep platform/solution
// pages that are not in the top navigation.
const columns = [
  col('Platform', [
    { label: 'Platform overview',     to: '/platform' },
    { label: 'Test Management',       to: '/platform/test-management' },
    { label: 'Test Automation',       to: '/platform/test-automation' },
    { label: 'AI Test Assistant',     to: '/platform/ai-test-assistant' },
    { label: 'Defect Management',     to: '/platform/defect-management' },
    { label: 'Release Orchestration', to: '/platform/release-orchestration' },
    { label: 'Insights & Reports',    to: '/platform/insights-reports' },
  ]),
  col('Products', [
    { label: 'Scroll',         to: '/scroll' },
    { label: 'SimplifyQA MCP', to: '/mcp' },
    { label: 'Demos',          to: '/demos' },
    { label: 'Integrations',   to: '/integrations' },
    { label: 'Pricing',        to: '/pricing' },
  ]),
  col('Solutions', [
    { label: 'Enterprise QA',       to: '/solutions/enterprise-qa' },
    { label: 'Automation Teams',    to: '/solutions/automation-teams' },
    { label: 'Engineering Leaders', to: '/solutions/engineering-leaders' },
    { label: 'Agile & Scrum',       to: '/solutions/agile-scrum' },
    { label: 'Industries',          to: '/solutions/industries' },
  ]),
  col('Resources', [
    { label: 'Blog',         to: '/blog' },
    { label: 'Resource Hub', to: '/resources' },
    { label: 'Case Studies', to: '/customer-success' },
    { label: 'Docs',         to: 'https://docs.simplifyqa.ai', external: true },
  ]),
  col('Company', [
    { label: 'About',     to: '/about' },
    { label: 'Customers', to: '/customer-success' },
    { label: 'Careers',   to: '/careers' },
    { label: 'Contact',   to: '/contact' },
    { label: 'Security',  to: '/security' },
    { label: 'Status',    to: '/status' },
    { label: 'Privacy',   to: '/privacy' },
    { label: 'Terms',     to: '/terms' },
  ]),
];

const socials = [
  { label: 'SimplifyQA on LinkedIn', href: 'https://www.linkedin.com/company/simplifyqa', Icon: Linkedin },
  { label: 'SimplifyQA on YouTube',  href: 'https://www.youtube.com/@simplifyqa',        Icon: Youtube },
  { label: 'SimplifyQA on X',        href: 'https://twitter.com/simplifyqa',             Icon: Twitter },
];

// These pages end with their own closing call, so the footer's call is left out on them.
const OWN_CLOSING_CALL = ['/', '/platform', '/mcp', '/demos', '/pricing'];

export default function FooterV2() {
  const pathname = usePathname() ?? '/';
  const showCall = !OWN_CLOSING_CALL.includes(pathname);
  return (
    <footer className="relative bg-white border-t border-ink-900/[0.06] overflow-hidden">
      {/* Soft brand glow */}
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[400px] bg-brand-soft" />

      <div className={`relative mx-auto max-w-7xl px-5 sm:px-8 pb-10 ${showCall ? 'pt-20' : 'pt-2'}`}>
        {/* Top CTA */}
        {showCall && (
        <div className="rounded-3xl p-8 sm:p-12 glass-card overflow-hidden relative">
          <div aria-hidden className="absolute -inset-1 bg-mesh opacity-90 -z-10" />
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-2xl">
              <span className="eyebrow"><Sparkles className="w-3.5 h-3.5" /> Start your free pilot</span>
              <h3 className="mt-4 font-display text-3xl sm:text-4xl text-ink-900 tracking-tight">
                Bring the entire QA lifecycle <span className="gradient-text">under one intelligent platform.</span>
              </h3>
              <p className="mt-3 text-ink-500 text-[15px]">
                Enterprise-ready in days, not months. Talk to our solutions team and see SimplifyQA on your real workflows.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <BookDemoButton className="btn-primary">Book a demo <ArrowUpRight className="w-4 h-4" /></BookDemoButton>
              <Link href="/pricing" className="btn-ghost">View pricing</Link>
            </div>
          </div>
        </div>
        )}

        {/* Link grid */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-10">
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
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid place-items-center w-9 h-9 rounded-full border border-ink-900/10 text-ink-500 hover:text-brand-700 hover:border-brand-200 transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {columns.map((c) => (
            <div key={c.title}>
              <div className="text-[12px] font-semibold uppercase tracking-[0.12em] text-ink-400">
                {c.title}
              </div>
              <ul className="mt-4 space-y-2.5">
                {c.items.map((i) => (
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
          ))}
        </div>

        {/* Base bar */}
        <div className="mt-14 pt-6 border-t border-ink-900/[0.06]">
          <p className="text-[12.5px] text-ink-400">
            © {new Date().getFullYear()} SimplifyQA. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
