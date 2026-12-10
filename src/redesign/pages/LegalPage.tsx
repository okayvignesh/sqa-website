'use client';

import type { ReactNode } from 'react';
import { FileText, ScrollText } from 'lucide-react';
import Link from 'next/link';
import {
  Container, Eyebrow, GradientOrb, Reveal,
} from '../../design';

type LegalSection = { heading: string; body: ReactNode };

type LegalConfig = {
  kind: 'privacy' | 'terms';
  eyebrow: string;
  title: string;
  subtitle: string;
  icon: ReactNode;
  sections: LegalSection[];
};

const COMPANY = 'Simplify3x Software Private Limited';

// Both pages are plain-language summaries. They state only what holds for every customer and
// leave contract terms (fees, liability, data return) to the signed agreement, where they belong.
const configs: Record<LegalConfig['kind'], LegalConfig> = {
  privacy: {
    kind: 'privacy',
    eyebrow: 'Privacy',
    title: 'Privacy notice',
    subtitle:
      `How ${COMPANY}, the company behind SimplifyQA, collects, uses and protects information you share with us, and the choices you have.`,
    icon: <FileText className="w-3.5 h-3.5" />,
    sections: [
      { heading: 'Who we are',              body: `SimplifyQA is a product of ${COMPANY}. "We" on this page means that company.` },
      { heading: 'What this website collects', body: 'When you send the enquiry or contact form: your name, email address, company, phone number if you give one, your message and the time zone of your browser, which sends your enquiry to the right regional team. We use them only to answer your enquiry. The site also uses analytics to count visits and see which pages are read.' },
      { heading: 'What the product collects', body: 'Account and contact details you provide, product usage data and support communications. We do not sell personal data.' },
      { heading: 'How we use it',           body: 'To operate and improve the service, send service-related communications, provide support, and comply with legal obligations.' },
      { heading: 'Where data is hosted',    body: 'SimplifyQA SaaS is hosted in the global region or the India region, as chosen when your account is set up. With an on-premise installation, data stays in your own environment.' },
      { heading: 'Subprocessors',           body: 'We engage a limited set of subprocessors (cloud, email, analytics). A current list is available on request.' },
      { heading: 'Your rights',             body: 'Depending on your jurisdiction you may have rights to access, rectify, port, or delete your personal data. Contact us at support@simplify3x.com for any such request.' },
      { heading: 'Contact',                 body: <>For privacy questions, email <a className="text-brand-700 font-medium" href="mailto:support@simplify3x.com">support@simplify3x.com</a>.</> },
      { heading: 'Note',                    body: 'This page describes the policy in plain summary. A full, legally binding privacy policy is available on request and will replace this summary once published.' },
    ],
  },
  terms: {
    kind: 'terms',
    eyebrow: 'Terms',
    title: 'Terms of service',
    subtitle:
      `A plain-language summary of the agreement between ${COMPANY} and customers of SimplifyQA. The full legal terms apply when you sign an agreement with us.`,
    icon: <ScrollText className="w-3.5 h-3.5" />,
    sections: [
      { heading: 'Service description',     body: 'SimplifyQA is project management, test management and test automation software, provided as SaaS or installed on-premise, as specified in your order form.' },
      { heading: 'Acceptable use',          body: 'You agree not to abuse the service: no reverse engineering, no resale without permission, no use to develop a competing product, no uploading of unlawful content.' },
      { heading: 'Fees and term',           body: 'Licence fees, billing and renewal terms are set in each customer order form.' },
      { heading: 'Customer data',           body: 'You own all data you upload. We process it only to provide the service and as instructed in the agreement.' },
      { heading: 'Liability and termination', body: 'Liability, termination and the return of your data are governed by your signed agreement.' },
      { heading: 'Governing law',           body: 'Governed by the law specified in your agreement.' },
      { heading: 'Note',                    body: 'This page is a summary for orientation only. The binding agreement is the one you sign with us, which supersedes this summary.' },
    ],
  },
};

export default function LegalPage({ kind }: { kind: LegalConfig['kind'] }) {
  const cfg = configs[kind];

  return (
    <>
      <section className="relative pt-20 sm:pt-24 pb-12 overflow-hidden">
        <div aria-hidden className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-grid" />
          <div className="absolute inset-0 bg-mesh opacity-90" />
          <GradientOrb className="-top-32 -left-20" color="brand" size={620} opacity={0.35} />
        </div>
        <Container size="sm">
          <Reveal>
            <Eyebrow icon={cfg.icon}>{cfg.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="mt-6 font-display text-display-md text-ink-900 text-balance">{cfg.title}</h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 text-[17px] leading-relaxed text-ink-500 max-w-2xl">{cfg.subtitle}</p>
          </Reveal>
        </Container>
      </section>

      <article className="relative py-12">
          <Container size="sm">
            <div className="space-y-12">
              {cfg.sections.map((s) => (
                <section key={s.heading}>
                  <h2 className="font-display text-2xl text-ink-900">{s.heading}</h2>
                  <div className="mt-3 text-[15.5px] leading-[1.75] text-ink-700">{s.body}</div>
                </section>
              ))}
            </div>

            <div className="mt-16 pt-6 border-t border-ink-900/[0.06] flex items-center justify-between text-[13px] text-ink-400">
              <span>Questions? <Link href="/contact" className="text-brand-700 font-medium">Contact us</Link>.</span>
              <span>SimplifyQA · a product of {COMPANY}</span>
            </div>
          </Container>
        </article>
    </>
  );
}
