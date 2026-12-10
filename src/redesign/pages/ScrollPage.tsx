'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowUpRight, Bot, Braces, Brain, Check, ChevronDown, ChevronRight, Cpu, Database, FileText,
  GitBranch, HelpCircle, LayoutDashboard, Layers, LineChart, Link2, Lock, MessageSquare,
  Network, Search, ShieldCheck, Sparkles, Users, Workflow, X, Zap,
} from 'lucide-react';
import { Container, Reveal, RevealGroup, cn, fadeUp } from '../../design';
import ScrollHeroDemo from '../components/ScrollHeroDemo';
// Knowledge base section is commented out for now.
// import KnowledgeBrainGraph from '../components/KnowledgeBrainGraph';
import { BookDemoButton } from '../CalendlyModal';

// Section eyebrow in the Scroll blue palette (the shared design/Eyebrow
// uses the site brand maroon).
function VEyebrow({ icon, children }: { icon?: React.ReactNode; children: React.ReactNode }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full pl-1 pr-3 py-1 text-[11.5px] font-semibold uppercase tracking-[0.14em] border"
      style={{ background: '#EFF6FF', color: '#1D4ED8', borderColor: '#BFDBFE' }}
    >
      {icon && (
        <span
          className="grid place-items-center w-5 h-5 rounded-full"
          style={{ background: '#DBEAFE', color: '#2563EB', border: '1px solid #BFDBFE' }}
        >
          {icon}
        </span>
      )}
      <span>{children}</span>
    </span>
  );
}

// Purple gradient span for accented words inside Scroll page headings.
// All four CSS properties set inline because `bg-clip-text` alone has
// failed to render on some parent structures (see ProductsSuite fix).
function Grad({ children }: { children: React.ReactNode }) {
  return (
    <span
      style={{
        backgroundImage: 'linear-gradient(120deg, #1E3A8A 0%, #2563EB 55%, #60A5FA 100%)',
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        color: 'transparent',
      }}
    >
      {children}
    </span>
  );
}

const SCROLL_URL = 'https://scroll.simplifyqa.ai/login';

// Scroll blue palette (Tailwind blue-500 through blue-800), used inline
// so we don't have to introduce a whole theme layer for one page.
const V = {
  soft:   '#EFF6FF',
  50:     '#EFF6FF',
  100:    '#DBEAFE',
  200:    '#BFDBFE',
  400:    '#60A5FA',
  500:    '#3B82F6',
  600:    '#2563EB',
  700:    '#1D4ED8',
  800:    '#1E40AF',
  900:    '#1E3A8A',
};
const AMBER = '#F59E0B';

const stats = [
  { v: 'Docs',   k: 'Written together, live' },
  { v: 'Canvas', k: 'Diagrams beside the text' },
  { v: 'AI',     k: 'Drafting and answers from your pages' },
  { v: 'QA',     k: 'Test cases and reports as blocks' },
];

const pillars = [
  {
    tag: '01 · AI-Native',
    title: 'Not AI-bolted-on.',
    body:
      'Every other doc tool added AI as a sidebar. Scroll was designed around an MCP-powered AI server from day one, the same backbone that powers writing also powers semantic search, diagram generation, and Q&A grounded in your real content.',
    icon: <Brain className="w-5 h-5" />,
  },
  {
    tag: '02 · QA-Aware',
    title: 'From the schema up.',
    body:
      'The only doc platform with native test case, execution report, traceability matrix, defect analysis, and dashboard blocks. Not iframes, not screenshots, real React components with live SimplifyQA data.',
    icon: <ShieldCheck className="w-5 h-5" />,
  },
  {
    tag: '03 · Ecosystem-Native',
    title: 'Built for SimplifyQA.',
    body:
      'Single sign-on, shared users, shared projects, shared roles. A SimplifyQA admin does not onboard Scroll separately, their team is already there. Switching between testing and documentation is one click.',
    icon: <Link2 className="w-5 h-5" />,
  },
];

// Headline capabilities every docs team needs day one. Rendered before the
// QA-native blocks so the page leads as a general documentation workspace,
// with the test-case blocks kept as the SimplifyQA bonus.
const coreFeatures = [
  {
    icon: <Users className="w-4 h-4" />,
    title: 'Real-time collaboration',
    body: 'Multiplayer editing with live cursors and presence. CRDT-backed, so concurrent edits merge without conflicts or lost work.',
  },
  {
    icon: <GitBranch className="w-4 h-4" />,
    title: 'Version history',
    body: 'Every page and block is versioned. Browse the timeline, diff any two versions, and restore a document to any point in time.',
  },
  {
    icon: <Sparkles className="w-4 h-4" />,
    title: 'AI writing',
    body: 'Draft, rewrite, summarize, and adjust tone inline. Grounded in your real content through the same MCP server that powers Scroll.',
  },
  {
    icon: <Network className="w-4 h-4" />,
    title: 'Diagrams',
    body: 'Describe a system in plain English and get a Mermaid flowchart, sequence diagram, ER diagram, or mindmap, right inside the page.',
  },
];

const blocks = [
  {
    icon: <FileText className="w-5 h-5" />,
    title: 'Test Case Block',
    body: 'Preconditions, steps, expected results, data variables, version, and live pass/fail status, rendered as a first-class React component.',
  },
  {
    icon: <LineChart className="w-5 h-5" />,
    title: 'Execution Report Widget',
    body: 'Five-stage drill-down from execution to items to runs to steps to failed-step detail. Live. Never a screenshot.',
  },
  {
    icon: <GitBranch className="w-5 h-5" />,
    title: 'Traceability Matrix',
    body: 'Auto-generated from linked requirements, test cases, and defects. Coverage analysis. Orphan detection. Zero spreadsheets.',
  },
  {
    icon: <Bot className="w-5 h-5" />,
    title: 'Defect Analysis',
    body: 'Structured RCA: category, root cause, contributing factors, corrective actions, with live status pulled from SimplifyQA.',
  },
  {
    icon: <Database className="w-5 h-5" />,
    title: 'Environment Block',
    body: 'Live environment status, configuration, dependencies, and version info embedded right next to the runbooks that reference them.',
  },
  {
    icon: <LayoutDashboard className="w-5 h-5" />,
    title: 'Dashboard Widgets',
    body: 'Live SimplifyQA metric widgets: execution status, pass rate trend, defect count and traceability coverage.',
  },
];

const aiCapabilities = [
  { icon: <MessageSquare className="w-4 h-4" />, title: 'AI Writing Assistant',   body: 'Generate, improve, rewrite, summarize (short / bullets / TLDR / executive), translate with formatting preserved.' },
  { icon: <Sparkles className="w-4 h-4" />,      title: 'Tone & Style Control',   body: 'Rewrite in formal, casual, friendly, professional, technical, or neutral tone, and adjust length independently.' },
  { icon: <Search className="w-4 h-4" />,        title: 'Semantic Search',        body: 'pgvector-powered embeddings that find documents by meaning, not just keywords.' },
  { icon: <Bot className="w-4 h-4" />,           title: 'Conversational Q&A',     body: 'Ask questions of a single page, an entire space, or a connected repository, with citations to the source content.' },
  { icon: <Workflow className="w-4 h-4" />,      title: 'AI Diagram Generation',  body: 'Describe a system in plain English, get a Mermaid flowchart, sequence diagram, ER diagram, or mindmap.' },
  // Deck / presentation generation is deferred for now.
  // { icon: <Presentation className="w-4 h-4" />,  title: 'AI Presentation',        body: 'Turn any page or space into a slide deck with 15+ web-native layouts. Export to PDF or PPTX.' },
  { icon: <Braces className="w-4 h-4" />,        title: 'AI From Repository',     body: 'Connect a GitHub / GitLab / Bitbucket repo and generate architecture docs, API references, and onboarding guides from the code.' },
  { icon: <Cpu className="w-4 h-4" />,           title: 'Multi-LLM Support',      body: 'OpenAI, Anthropic, Google Gemini, Azure OpenAI. Per-org cost caps. Per-user rate limits. Full audit trail.' },
];

// Comparison rows for the vs-alternatives table. `cells` is 4 values,
// one per competitor (Confluence, Notion, GitBook, Coda). Scroll column
// is always ✓ and separately rendered.
type Support = 'no' | 'partial' | 'yes';
type CompareRow = { feature: string; cells: [Support, Support, Support, Support]; scroll: string };

const compareRows: CompareRow[] = [
  { feature: 'Live test-case blocks',        cells: ['no', 'no', 'no', 'no'],           scroll: 'First-class, versioned, live pass/fail' },
  { feature: 'Live execution reports',       cells: ['no', 'no', 'no', 'no'],           scroll: 'Five-stage drill-down, always current' },
  { feature: 'Auto-generated traceability',  cells: ['no', 'no', 'no', 'no'],           scroll: 'Requirements ↔ tests ↔ defects, from real data' },
  { feature: 'Real-time collaboration',      cells: ['partial', 'yes', 'partial', 'yes'], scroll: 'Live co-editing with live cursors' },
  { feature: 'Version history & restore',    cells: ['yes', 'partial', 'yes', 'partial'], scroll: 'Every page + block versioned, restore any point' },
  { feature: 'MCP-native AI (grounded)',     cells: ['no', 'partial', 'partial', 'no'], scroll: 'Multi-LLM, with a full audit log' },
  // Deck / presentation generation is deferred for now.
  // { feature: 'AI diagram + presentation',    cells: ['no', 'partial', 'no', 'no'],      scroll: 'Mermaid diagrams + web-native decks' },
  { feature: 'AI diagram generation',        cells: ['no', 'partial', 'no', 'no'],      scroll: 'Mermaid flowcharts, sequence, ER, and mindmaps' },
  { feature: 'Shared identity with SimplifyQA', cells: ['no', 'no', 'no', 'no'],        scroll: 'Same SSO, users, orgs, projects, roles' },
];

const competitors = [
  { name: 'Confluence', logo: 'https://cdn.simpleicons.org/confluence/172B4D' },
  { name: 'Notion',     logo: 'https://cdn.simpleicons.org/notion/000000' },
  { name: 'GitBook',    logo: 'https://cdn.simpleicons.org/gitbook/BBDDE5' },
  { name: 'Coda',       logo: 'https://cdn.simpleicons.org/coda/F46A54' },
];

export default function ScrollPage() {
  return (
    <div className="relative">
      {/* Top-of-page ambient wash */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[720px] -z-10"
        style={{
          background:
            `radial-gradient(60% 60% at 50% 0%, ${V[100]}, transparent 70%),
             radial-gradient(40% 40% at 85% 10%, ${V[200]}80, transparent 70%),
             radial-gradient(40% 40% at 15% 20%, #FDE68A55, transparent 70%)`,
        }}
      />

      {/* ============ HERO ============ */}
      {/* overflow-x-clip: the soft glow behind the demo reaches past the page padding, and on a phone in
          Safari that let the whole page slide sideways */}
      <section className="relative pt-16 sm:pt-20 pb-16 sm:pb-20 overflow-x-clip">
        <Container size="wide">
          <div className="grid lg:grid-cols-[1.15fr_1fr] gap-12 lg:gap-16 items-start">
            <div>
              <Reveal>
                <div className="inline-flex items-center gap-2 rounded-full border pl-1 pr-4 py-1"
                     style={{ borderColor: V[200], background: V.soft }}>
                  <img src="/scroll-logo.svg" alt="Scroll" className="w-6 h-6 rounded-md" draggable={false} />
                  <span className="text-[12.5px] font-semibold" style={{ color: V[700] }}>
                    Part of the SimplifyQA Platform · Scroll
                  </span>
                </div>
              </Reveal>

              <Reveal delay={0.05}>
                <h1 className="mt-6 font-display text-display-md leading-[1.1] pb-[0.06em] text-ink-900 text-balance">
                  The AI-native documentation platform for{' '}
                  <Grad>every team.</Grad>
                </h1>
              </Reveal>

              <Reveal delay={0.1}>
                <p className="mt-6 text-[17px] leading-relaxed text-ink-500 max-w-xl">
                  Scroll is a real-time collaborative wiki for product, engineering, QA,
                  design, sales, and ops. Write together live, see every change in full
                  version history, draft with AI, and turn any page into a diagram. Teams
                  on SimplifyQA also get live test cases, execution reports, and
                  traceability embedded as first-class blocks.
                </p>
              </Reveal>

              <Reveal delay={0.15}>
                <div className="mt-9 flex flex-col sm:flex-row items-start sm:items-center gap-3">
                  <a
                    href={SCROLL_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 h-12 px-6 rounded-full text-[15px] font-semibold text-white transition-all"
                    style={{
                      background: `linear-gradient(180deg, ${V[500]} 0%, ${V[600]} 60%, ${V[800]} 100%)`,
                      boxShadow: `0 12px 32px -8px ${V[600]}66, 0 1px 0 rgba(255,255,255,0.2) inset`,
                    }}
                  >
                    Try Scroll <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <Link
                    href="#features"
                    className="inline-flex items-center gap-1 h-12 px-6 rounded-full text-[15px] font-medium text-ink-800 border border-ink-900/10 bg-white hover:bg-ink-50 transition-colors"
                  >
                    See the features <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </Reveal>

              {/* Compact stat bar, fills space below the copy inside the left column */}
              <Reveal delay={0.22}>
                <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-2.5 max-w-xl">
                  {stats.map((s) => (
                    <div
                      key={s.k}
                      className="rounded-2xl border bg-white px-3.5 py-3"
                      style={{ borderColor: V[100] }}
                    >
                      <div
                        className="font-display text-[22px] tracking-tight leading-none"
                        style={{ color: V[700] }}
                      >
                        {s.v}
                      </div>
                      <div className="mt-1 text-[11.5px] text-ink-500 leading-tight">
                        {s.k}
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.18}>
              <ScrollHeroDemo />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ============ THREE PILLARS ============ */}
      <section id="pillars" className="relative py-20 sm:py-28" style={{ background: V.soft }}>
        <Container size="wide">
          <div className="max-w-3xl">
            <Reveal><VEyebrow icon={<Sparkles className="w-3.5 h-3.5" />}>The three pillars</VEyebrow></Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-5 font-display text-display-md text-ink-900 text-balance">
                Three architectural decisions{' '}
                <Grad>no other doc tool can retrofit.</Grad>
              </h2>
            </Reveal>
          </div>

          <RevealGroup className="mt-12 grid md:grid-cols-3 gap-4" delay={0.06}>
            {pillars.map((p) => (
              <motion.article key={p.tag} variants={fadeUp}
                className="rounded-3xl bg-white p-7 border transition-all hover:-translate-y-1 hover:shadow-[0_28px_60px_-24px_rgba(37,99,235,0.30)]"
                style={{ borderColor: V[100] }}
              >
                <div className="inline-flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.14em]"
                     style={{ color: V[700] }}>
                  <span className="grid place-items-center w-6 h-6 rounded-full border"
                        style={{ background: V[50], color: V[700], borderColor: V[100] }}>
                    {p.icon}
                  </span>
                  {p.tag}
                </div>
                <h3 className="mt-5 font-display text-[22px] text-ink-900">{p.title}</h3>
                <p className="mt-3 text-[14.5px] text-ink-500 leading-relaxed">{p.body}</p>
              </motion.article>
            ))}
          </RevealGroup>
        </Container>
      </section>

      {/* ============ CORE FEATURES ============ */}
      <section id="features" className="relative py-20 sm:py-28 bg-white">
        <Container size="wide">
          <div className="max-w-3xl">
            <Reveal><VEyebrow icon={<Sparkles className="w-3.5 h-3.5" />}>Built for real-time teams</VEyebrow></Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-5 font-display text-display-md text-ink-900 text-balance">
                Write together, version everything, <Grad>draft with AI.</Grad>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 text-[17px] text-ink-500 max-w-2xl leading-relaxed">
                Scroll is a documentation workspace first: live multiplayer editing, full
                document history, AI-assisted writing, and diagrams, all in one place.
              </p>
            </Reveal>
          </div>

          <RevealGroup className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4" delay={0.05}>
            {coreFeatures.map((f) => (
              <motion.div key={f.title} variants={fadeUp}
                className="rounded-3xl bg-white p-6 border transition-all hover:-translate-y-1 hover:shadow-[0_24px_50px_-24px_rgba(37,99,235,0.25)]"
                style={{ borderColor: V[100] }}
              >
                <div className="grid place-items-center w-11 h-11 rounded-2xl"
                     style={{ background: V[50], color: V[700], border: `1px solid ${V[100]}` }}>
                  {f.icon}
                </div>
                <h3 className="mt-5 font-display text-[17px] text-ink-900">{f.title}</h3>
                <p className="mt-2 text-[13.5px] text-ink-500 leading-relaxed">{f.body}</p>
              </motion.div>
            ))}
          </RevealGroup>
        </Container>
      </section>

      {/* ============ QA-NATIVE BLOCKS ============ */}
      <section className="relative py-20 sm:py-28 bg-white">
        <Container size="wide">
          <div className="max-w-3xl">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full pl-1 pr-3 py-1 text-[11.5px] font-semibold uppercase tracking-[0.14em]"
                    style={{ background: '#FEF3C7', color: '#92400E' }}>
                <span className="grid place-items-center w-5 h-5 rounded-full" style={{ background: AMBER, color: 'white' }}>
                  <Zap className="w-3 h-3" />
                </span>
                Also included
              </span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-5 font-display text-display-md text-ink-900 text-balance">
                QA-native blocks <Grad>for SimplifyQA teams.</Grad>{' '}
                All live, all bidirectional.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 text-[17px] text-ink-500 max-w-2xl leading-relaxed">
                Not embeds. Not screenshots. Not iframes. Live React components rendered
                inside the editor, pulling real data from SimplifyQA in real time.
              </p>
            </Reveal>
          </div>

          <RevealGroup className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-4" delay={0.05}>
            {blocks.map((b) => (
              <motion.div key={b.title} variants={fadeUp}
                className="group rounded-3xl bg-white p-6 border transition-all hover:-translate-y-1 hover:shadow-[0_24px_50px_-24px_rgba(37,99,235,0.25)]"
                style={{ borderColor: '#EDF3FF' }}
              >
                <div className="grid place-items-center w-11 h-11 rounded-2xl transition-transform group-hover:scale-110"
                     style={{ background: V[50], color: V[700], border: `1px solid ${V[100]}` }}>
                  {b.icon}
                </div>
                <h3 className="mt-5 font-display text-[17px] text-ink-900">{b.title}</h3>
                <p className="mt-2 text-[13.5px] text-ink-500 leading-relaxed">{b.body}</p>
              </motion.div>
            ))}
          </RevealGroup>
        </Container>
      </section>

      {/* ============ AI CAPABILITIES ============ */}
      <section className="relative py-20 sm:py-28"
        style={{
          background: `linear-gradient(180deg, ${V.soft} 0%, #ffffff 100%)`,
        }}
      >
        <Container size="wide">
          <div className="max-w-3xl">
            <Reveal><VEyebrow icon={<Brain className="w-3.5 h-3.5" />}>AI capabilities</VEyebrow></Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-5 font-display text-display-md text-ink-900 text-balance">
                AI features, every one through{' '}
                <Grad>a hardened MCP server.</Grad>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 text-[17px] text-ink-500 max-w-2xl leading-relaxed">
                Multi-LLM. Per-org daily cost caps. Per-user rate limiting. Secret detection
                on every input. Prompt-injection wrapping. Full audit log. Enterprise AI, not
                a sidebar chatbot.
              </p>
            </Reveal>
          </div>

          <RevealGroup className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-3" delay={0.04}>
            {aiCapabilities.map((c) => (
              <motion.div key={c.title} variants={fadeUp}
                className="rounded-2xl bg-white border p-5 hover:-translate-y-0.5 transition-transform"
                style={{ borderColor: V[100] }}
              >
                <div className="grid place-items-center w-9 h-9 rounded-xl"
                     style={{ background: V[50], color: V[700], border: `1px solid ${V[100]}` }}>
                  {c.icon}
                </div>
                <div className="mt-4 text-[13.5px] font-semibold text-ink-900">{c.title}</div>
                <p className="mt-1.5 text-[12.5px] text-ink-500 leading-relaxed">{c.body}</p>
              </motion.div>
            ))}
          </RevealGroup>
        </Container>
      </section>

      {/* ============ KNOWLEDGE BASE / BRAIN GRAPH (commented out for now) ============ */}
      {/*
      <section id="knowledge-base" className="relative py-20 sm:py-28 bg-white scroll-mt-24">
        <Container size="wide">
          <div className="max-w-3xl">
            <Reveal>
              <VEyebrow icon={<Network className="w-3.5 h-3.5" />}>Knowledge Base</VEyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-5 font-display text-display-md text-ink-900 text-balance">
                Your docs, <Grad>wired like a brain.</Grad>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 text-[17px] text-ink-500 max-w-2xl leading-relaxed">
                Every page{' '}
                <code className="px-1.5 py-0.5 rounded text-[13.5px] font-mono"
                  style={{ background: V[50], color: V[700], border: `1px solid ${V[100]}` }}>
                  [[wiki-links]]
                </code>{' '}
                to every other. Scroll draws the map, a live graph of what clusters, what
                bridges, and what&apos;s floating alone. Semantic search and grounded Q&amp;A
                ride the same graph your team writes.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.18}>
            <div className="mt-12">
              <KnowledgeBrainGraph />
            </div>
          </Reveal>

          <RevealGroup className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-3" delay={0.05}>
            {[
              {
                icon: <Link2 className="w-4 h-4" />,
                title: 'Wiki-links, not URLs',
                body: 'Type [[ and pull in any page. Every link becomes a live edge, renamed on both sides when the target moves.',
              },
              {
                icon: <GitBranch className="w-4 h-4" />,
                title: 'Automatic backlinks',
                body: 'Every page shows who cites it. No manual index. Hubs surface themselves; orphans stop hiding.',
              },
              {
                icon: <Network className="w-4 h-4" />,
                title: 'Force-directed graph',
                body: 'Drag, pin, zoom, filter by tag. Clusters show what your team actually writes about together.',
              },
              {
                icon: <Bot className="w-4 h-4" />,
                title: 'Grounded Q&A',
                body: 'Ask a KB and get an answer with citations, sourced from the same graph you can see.',
              },
            ].map((c) => (
              <motion.div
                key={c.title}
                variants={fadeUp}
                className="rounded-2xl bg-white border p-5 hover:-translate-y-0.5 transition-transform"
                style={{ borderColor: V[100] }}
              >
                <div
                  className="grid place-items-center w-9 h-9 rounded-xl"
                  style={{ background: V[50], color: V[700], border: `1px solid ${V[100]}` }}
                >
                  {c.icon}
                </div>
                <div className="mt-4 text-[13.5px] font-semibold text-ink-900">{c.title}</div>
                <p className="mt-1.5 text-[12.5px] text-ink-500 leading-relaxed">{c.body}</p>
              </motion.div>
            ))}
          </RevealGroup>
        </Container>
      </section>
      */}

      {/* ============ VS ALTERNATIVES ============ */}
      <section className="relative py-20 sm:py-24 bg-white">
        <Container size="wide">
          <div className="max-w-3xl">
            <Reveal>
              <VEyebrow icon={<Layers className="w-3.5 h-3.5" />}>
                Scroll vs. the alternatives
              </VEyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-5 font-display text-display-md text-ink-900 text-balance">
                Why teams pick Scroll over{' '}
                <Grad>Confluence, Notion, and the rest.</Grad>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 text-[16.5px] text-ink-500 max-w-2xl leading-relaxed">
                Every doc tool got the wiki part right. Scroll gets the QA part right too,
                and pairs it with an MCP-native AI backbone the others cannot retrofit.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <VsComparison />
          </Reveal>
        </Container>
      </section>

      {/* ============ INTEGRATION + ENTERPRISE strip ============ */}
      <section className="relative py-20 sm:py-24" style={{ background: V.soft }}>
        <Container size="wide">
          <div className="grid lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-14 items-center">
            <div>
              <Reveal><VEyebrow icon={<Link2 className="w-3.5 h-3.5" />}>SimplifyQA Integration</VEyebrow></Reveal>
              <Reveal delay={0.05}>
                <h2 className="mt-5 font-display text-display-md text-ink-900 text-balance">
                  Not an API connector.{' '}
                  <Grad>Shared infrastructure.</Grad>
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-5 text-[16.5px] text-ink-500 leading-relaxed max-w-xl">
                  Same SSO, same users, same organizations, same projects. A user already in
                  SimplifyQA is already in Scroll. Auto-refreshing tokens. Permission cache
                  invalidated on any role change. Auth is invisible to the user.
                </p>
              </Reveal>
              <Reveal delay={0.18}>
                <div className="mt-8 flex flex-wrap gap-2">
                  {['SAML SSO','OAuth 2.0','OIDC','Jira','Slack','GitHub','GitLab','REST API','Webhooks','Git sync'].map((t) => (
                    <span key={t}
                      className="px-3 py-1.5 rounded-full text-[12.5px] font-medium border"
                      style={{ background: 'white', color: V[800], borderColor: V[200] }}>
                      {t}
                    </span>
                  ))}
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.15}>
              <div className="rounded-3xl bg-white p-6 border"
                   style={{ borderColor: V[100], boxShadow: `0 30px 60px -30px ${V[700]}30` }}>
                <div className="flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-wider text-ink-400">
                  <Lock className="w-3.5 h-3.5" /> Enterprise-grade
                </div>
                <ul className="mt-4 space-y-3">
                  {[
                    ['Row-level security',   'Multi-tenant isolation baked into every query.'],
                    ['Fine-grained privileges', 'Role-based access that mirrors real org structures.'],
                    ['Full audit log',       'Every AI call, every doc change, every permission event.'],
                    ['Version history',      'Full page + block history with restore.'],
                  ].map(([t, d]) => (
                    <li key={t as string} className="flex items-start gap-3">
                      <span className="grid place-items-center w-6 h-6 rounded-lg mt-0.5"
                            style={{ background: V[50], color: V[700], border: `1px solid ${V[100]}` }}>
                        <ShieldCheck className="w-3.5 h-3.5" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-[14px] font-semibold text-ink-900">{t}</div>
                        <div className="text-[12.5px] text-ink-500 leading-snug">{d}</div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ============ FAQ ============ */}
      <ScrollFAQ />

      {/* ============ FINAL CTA ============ */}
      <section className="relative pt-0 pb-20 sm:pb-28 bg-white">
        <Container size="wide">
          <Reveal>
            <div className="relative overflow-hidden rounded-[32px] p-10 sm:p-16 border"
              style={{
                background: `linear-gradient(135deg, ${V[900]} 0%, ${V[700]} 55%, ${V[500]} 100%)`,
                borderColor: V[800],
              }}
            >
              <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 w-[500px] h-[500px] rounded-full opacity-40 blur-3xl"
                   style={{ background: AMBER }} />
              <div className="relative flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
                <div className="max-w-2xl">
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-3 py-1 text-[11.5px] font-semibold uppercase tracking-wider text-white">
                    <Users className="w-3.5 h-3.5" /> For every team
                  </div>
                  <h2 className="mt-5 font-display text-4xl sm:text-5xl text-white tracking-tight text-balance">
                    Wire your docs to the work they describe.
                  </h2>
                  <p className="mt-4 text-[16px] text-white/80 max-w-xl">
                    Every page linked, every hub surfaced, every test, defect, and release
                    live inside the same knowledge graph your team writes.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                  <a href={SCROLL_URL} target="_blank" rel="noreferrer"
                     className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full bg-white text-[15px] font-semibold hover:bg-white/90 transition-colors"
                     style={{ color: V[700] }}>
                    Try Scroll <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <BookDemoButton className="inline-flex items-center justify-center h-12 px-6 rounded-full border border-white/30 text-white text-[15px] font-semibold hover:bg-white/10 transition-colors">
                    Book a demo
                  </BookDemoButton>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </div>
  );
}

/* ============ FAQ section (blue themed) ============ */

const scrollFaqs = [
  {
    q: 'What is SimplifyQA Scroll?',
    a: 'Scroll is an AI-native documentation platform for any team, product, engineering, QA, design, sales, ops. It is a real-time collaborative wiki with live co-editing, full version history, AI writing, semantic search, and diagrams. For teams already on SimplifyQA, it also renders live test cases, execution reports, and traceability as first-class blocks inside the page.',
  },
  {
    q: 'How is Scroll different from Confluence or Notion?',
    a: 'Every existing doc tool treats a test plan as a wiki page and an execution report as a screenshot. Scroll treats them as structured objects: a test case is a first-class block, an execution report is live data with drill-down, and traceability is auto-generated from your real requirements-tests-defects graph.',
  },
  {
    q: 'Does it work with our existing SimplifyQA setup?',
    a: 'Yes. Scroll shares the same identity, users, organizations, and projects as SimplifyQA core. A user already in SimplifyQA is already in Scroll. Permissions and role mappings sync bidirectionally, so switching between testing and documentation is a single click, not a fresh onboarding.',
  },
  {
    q: 'What AI capabilities are included?',
    a: 'Through a hardened MCP server: writing assistant, tone and style control, semantic search, conversational Q&A grounded in your pages, AI diagram generation (Mermaid), and AI-from-repository. Multi-LLM (OpenAI, Anthropic, Google, Azure) with per-org cost caps, per-user rate limits, and full audit logging.',
  },
  {
    q: 'What integrations ship out of the box?',
    a: 'Jira, Azure DevOps, GitHub, GitLab, Slack, Microsoft Teams, plus a REST API, webhooks, and Git-based content sync. Anything you can already connect to SimplifyQA works in Scroll automatically because the two share the same integration layer.',
  },
];

const scrollFaqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: scrollFaqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

function ScrollFAQ() {
  return (
    <section className="relative pt-20 sm:pt-28 pb-12 sm:pb-14 bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(scrollFaqJsonLd) }}
      />
      <Container size="wide">
        <div className="grid lg:grid-cols-3 gap-12">
          <div>
            <Reveal>
              <VEyebrow icon={<HelpCircle className="w-3.5 h-3.5" />}>FAQ</VEyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-5 font-display text-display-md text-ink-900 text-balance">
                Everything teams ask <Grad>before switching.</Grad>
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-2">
            <RevealGroup className="space-y-2">
              {scrollFaqs.map((f) => (
                <motion.div key={f.q} variants={fadeUp}>
                  <ScrollFaqRow q={f.q} a={f.a} />
                </motion.div>
              ))}
            </RevealGroup>
          </div>
        </div>
      </Container>
    </section>
  );
}

function ScrollFaqRow({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="rounded-2xl bg-white overflow-hidden border transition-colors"
      style={{ borderColor: open ? '#BFDBFE' : '#DBEAFE' }}
    >
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-4 text-left px-5 py-4 transition-colors"
        style={{ background: open ? '#EFF6FF' : 'white' }}
        aria-expanded={open}
      >
        <span className="text-[14.5px] font-semibold text-ink-900">{q}</span>
        <ChevronDown
          className={cn('w-4 h-4 transition-transform shrink-0', open && 'rotate-180')}
          style={{ color: open ? '#1D4ED8' : '#6B7280' }}
        />
      </button>
      <motion.div
        initial={false}
        animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="overflow-hidden"
      >
        <div className="px-5 pb-5 text-[14px] text-ink-500 leading-relaxed">{a}</div>
      </motion.div>
    </div>
  );
}

/* ============ VS Alternatives comparison ============ */

function SupportCell({ v }: { v: Support }) {
  if (v === 'yes') {
    return (
      <span
        className="grid place-items-center w-6 h-6 rounded-full mx-auto"
        style={{ background: '#DCFCE7', color: '#166534', border: '1px solid #BBF7D0' }}
        aria-label="Supported"
        title="Supported"
      >
        <Check className="w-3.5 h-3.5" strokeWidth={3} />
      </span>
    );
  }
  if (v === 'partial') {
    return (
      <span
        className="grid place-items-center w-6 h-6 rounded-full mx-auto"
        style={{ background: '#FEF3C7', color: '#92400E', border: '1px solid #FDE68A' }}
        aria-label="Partial"
        title="Partial support"
      >
        <span className="text-[10px] font-bold leading-none">~</span>
      </span>
    );
  }
  return (
    <span
      className="grid place-items-center w-6 h-6 rounded-full mx-auto"
      style={{ background: '#FEE2E2', color: '#991B1B', border: '1px solid #FECACA' }}
      aria-label="Not supported"
      title="Not supported"
    >
      <X className="w-3.5 h-3.5" strokeWidth={3} />
    </span>
  );
}

function VsComparison() {
  return (
    <div
      className="mt-12 rounded-3xl border overflow-x-auto"
      style={{ borderColor: V[100], background: 'white', boxShadow: `0 24px 60px -30px ${V[700]}20` }}
    >
     <div className="min-w-[820px]">
      {/* Header row: feature label + 4 competitor logos + Scroll */}
      <div
        className="grid items-center border-b"
        style={{
          gridTemplateColumns: '1.6fr repeat(4, 1fr) 1.4fr',
          borderColor: V[100],
          background: V.soft,
        }}
      >
        <div className="px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-500">
          Capability
        </div>
        {competitors.map((c) => (
          <div key={c.name} className="px-3 py-4 flex flex-col items-center gap-1.5">
            <img
              src={c.logo}
              alt={c.name}
              className="h-6 w-6 object-contain"
              draggable={false}
              loading="lazy"
            />
            <div className="text-[12px] font-semibold text-ink-700">{c.name}</div>
          </div>
        ))}
        <div
          className="px-3 py-4 flex flex-col items-center gap-1.5"
          style={{ background: V[600], color: 'white', borderLeft: `1px solid ${V[100]}` }}
        >
          <img src="/scroll-logo.svg" alt="Scroll" className="w-6 h-6 rounded-md" draggable={false} />
          <div className="text-[12px] font-semibold">Scroll</div>
        </div>
      </div>

      {/* Rows */}
      {compareRows.map((r, i) => (
        <div
          key={r.feature}
          className="grid items-center"
          style={{
            gridTemplateColumns: '1.6fr repeat(4, 1fr) 1.4fr',
            background: i % 2 ? '#F8FAFF' : 'white',
            borderTop: `1px solid ${V[100]}`,
          }}
        >
          <div className="px-5 py-4 text-[14px] font-semibold text-ink-900">
            {r.feature}
          </div>
          {r.cells.map((v, idx) => (
            <div key={idx} className="px-3 py-4">
              <SupportCell v={v} />
            </div>
          ))}
          <div
            className="px-3 py-4 flex items-center gap-2"
            style={{ background: V[50], borderLeft: `1px solid ${V[100]}` }}
          >
            <span
              className="grid place-items-center w-6 h-6 rounded-full shrink-0"
              style={{ background: V[600], color: 'white' }}
            >
              <Check className="w-3.5 h-3.5" strokeWidth={3} />
            </span>
            <span className="text-[12.5px] text-ink-800 leading-tight">{r.scroll}</span>
          </div>
        </div>
      ))}

      {/* Legend */}
      <div
        className="px-5 py-3 text-[11.5px] flex items-center justify-end gap-4"
        style={{ borderTop: `1px solid ${V[100]}`, background: V.soft, color: '#6B7280' }}
      >
        <span className="inline-flex items-center gap-1.5">
          <SupportCell v="yes" /> Supported
        </span>
        <span className="inline-flex items-center gap-1.5">
          <SupportCell v="partial" /> Partial
        </span>
        <span className="inline-flex items-center gap-1.5">
          <SupportCell v="no" /> Not supported
        </span>
      </div>
     </div>
    </div>
  );
}

