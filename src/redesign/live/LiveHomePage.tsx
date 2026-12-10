'use client';

/* The home page: each section sits beside a live stage or a control the visitor can operate.
   Hero, technology showcase, capabilities, AI, roles, set-up, demo wall; then what is coming and the closing call. */

import { useEffect, useMemo, useRef, useState, type CSSProperties, type FormEvent } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight, FlaskConical, Link2, PenLine, Play, Sparkles, User } from 'lucide-react';
import Stage, { stageFontClass, type StageHandle } from './Stage';
import { SCENE_ORDER, TECH } from './stage/scenes';
import { sqWin, stepCard, stepHead } from './stage/kit';
import { Figure, KitIcon, LiveCTA, LivePage, SceneCard, Seg } from './parts';
import Capabilities from './Capabilities';
import Roadmap from './Roadmap';
import { ASSISTANTS, DEPLOYMENT, ORBIT_INNER, ORBIT_OUTER, PROOF, ROLES, RUN_ON, type Satellite } from './data';
import { EXAMPLES, TECHNOLOGIES, draftFlow, type Draft, type Technology } from './draft';
import { draftWithAi } from './assist';
import { openBookDemo } from '../enquiry/bookDemo';
import { cn } from '../../design';

/* ---------- 1. hero ---------- */
function Hero() {
  const stage = useRef<StageHandle>(null);
  const wrap = useRef<HTMLDivElement>(null);
  return (
    <section className="lv-hero">
      <div className="lv-wrap">
        <span className="eyebrow lv-caps">
          <Sparkles /> Plan · Build · Test · Ship
        </span>
        {/* each line rises from behind its own edge; see "motion" in live.css */}
        <h1 className="lv-lines">
          <span className="ln">
            {'From idea to production.'.split(' ').map((word, w, all) => (
              <span key={word} className="wd" style={{ '--w': w } as CSSProperties}>
                {w < all.length - 1 ? `${word} ` : word}
              </span>
            ))}
          </span>{' '}
          <span className="ln" style={{ '--w': 4 } as CSSProperties}>
            <span className="gradient-text">AI drives every step.</span>
          </span>
        </h1>
        <p className="lv-lede">
          One intelligent workspace to plan projects, engineer quality, automate testing, and accelerate software
          delivery. With AI agents and SimplifyQA MCP, turn conversations into actionable work and test automation
          across your entire technology stack.
        </p>
        <div className="lv-cta-row">
          <button type="button" className="btn-primary" onClick={() => openBookDemo({ source: 'home hero' })}>
            Book a demo <ArrowRight />
          </button>
          <button
            type="button"
            className="btn-ghost"
            onClick={() => {
              wrap.current?.scrollIntoView({ block: 'center', behavior: 'smooth' });
              stage.current?.restart();
            }}
          >
            <Play /> Watch the 30-second story
          </button>
        </div>
        <div className="lv-stage-wrap" ref={wrap}>
          <Stage ref={stage} scene="idea" />
        </div>
        <ul className="lv-proof" aria-label="SimplifyQA in numbers">
          {PROOF.map(([figure, label]) => (
            <li key={label}>
              <Figure value={figure} />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- 2. technology showcase: the headline word, the colour, the dock and the scene change together ----------
   The eight technologies are a dock of glossy tiles. The demo of one plays on the stage below; its tile
   is lifted and the ring round it fills as the demo plays, then the next technology takes over, round
   and round. Picking a tile plays that technology, and the round carries on from there. */
function TechShowcase() {
  const keys = useMemo(() => Object.keys(TECH), []);
  const [i, setI] = useState(0);
  const stage = useRef<StageHandle>(null);
  const dock = useRef<HTMLDivElement>(null);
  const k = keys[i];

  // the ring round the playing tile follows the scene on the stage, while the dock is on the screen
  useEffect(() => {
    const el = dock.current;
    if (!el) return;
    let frame = 0;
    const paint = () => {
      el.style.setProperty('--p', (stage.current?.progress() ?? 0).toFixed(4));
      frame = requestAnimationFrame(paint);
    };
    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        if (!frame) frame = requestAnimationFrame(paint);
      } else if (frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // on a narrow screen the dock scrolls sideways: keep the playing tile in the middle (only the dock moves)
  useEffect(() => {
    const el = dock.current;
    const item = el?.children[i] as HTMLElement | undefined;
    if (!el || !item || el.scrollWidth <= el.clientWidth + 1) return;
    el.scrollTo({ left: item.offsetLeft - (el.clientWidth - item.offsetWidth) / 2, behavior: 'smooth' });
  }, [i]);

  return (
    <section className="lv-sec" id="tech" style={{ '--tech': TECH[k][1] } as CSSProperties}>
      <div className="lv-wrap">
        <div className="lv-sec-head">
          <span className="eyebrow">
            <FlaskConical /> No-code automation
          </span>
          <h2>
            Automate{' '}
            <span className="lv-cycle">
              <span className="w" key={k}>
                {TECH[k][2]}
              </span>
            </span>
            <br />
            without writing code.
          </h2>
          <p className="lv-lede">
            Eight technologies, one way of working. Pick one and watch a business flow become a test, step by step.
          </p>
          <div className="lv-dock" role="tablist" aria-label="Technology" ref={dock}>
            {keys.map((key, j) => (
              <button
                key={key}
                type="button"
                role="tab"
                className="lv-dock-b"
                aria-selected={j === i}
                style={{ '--c': TECH[key][1] } as CSSProperties}
                onClick={() => (j === i ? stage.current?.restart() : setI(j))}
              >
                <span className="lv-dock-r">
                  {/* the technology is named in data-k, never in a class: see "Style names" in the guide */}
                  <span className="lv-dock-t" data-k={key}>
                    {key === 'sap' ? (
                      // drawn, not a picture; hidden from screen readers so the button is read once, by its label
                      <b aria-hidden>SAP</b>
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={`/stage/tech/${key}.svg`} alt="" draggable={false} />
                    )}
                  </span>
                </span>
                <span className="lv-dock-l">{TECH[key][0]}</span>
              </button>
            ))}
          </div>
        </div>
        <Stage
          ref={stage}
          scene={`t_${k}`}
          hold={1800}
          onEnd={() => {
            setI((n) => (n + 1) % keys.length);
            return true;
          }}
        />
        <p style={{ marginTop: 22 }}>
          <Link className="lv-link" href="/demos?scene=multi#player">
            See one test case cross web, API, green screen and database <ArrowRight />
          </Link>
        </p>
      </div>
    </section>
  );
}

/* ---------- 3. AI: ask, review, run; and "describe your own flow" ---------- */
function draftHtml(d: Draft) {
  return sqWin(
    { noside: true, project: 'Your project', crumb: 'User / Test Management / Test Case', title: d.name, pill: 'Draft' },
    stepHead(d.steps.length, { btns: ['Run', 'Debug', 'Record'] }) +
      `<div class="sq-steps">${d.steps.map((s, n) => stepCard(s, { n: n + 1, cls: 'on' })).join('')}</div>`,
  );
}

const NOTE = {
  start: 'Example draft. Type your own flow to get a draft for it.',
  example: 'Example draft.',
  rules: 'A draft preview from your description. A real recording captures the exact objects on your application.',
  ai: 'Drafted by AI from your description. A real recording captures the exact objects on your application.',
  unclear: 'That did not read as a test flow. This is an example.',
};

function TryFlow() {
  const [text, setText] = useState('');
  const [tech, setTech] = useState<Technology>('Web');
  const [eg, setEg] = useState(0);
  const [busy, setBusy] = useState(false);
  const [out, setOut] = useState<{ draft: Draft; note: string }>({ draft: EXAMPLES[0].draft, note: NOTE.start });
  const html = useMemo(() => draftHtml(out.draft), [out.draft]);

  const showExample = (note: string) => {
    const match = EXAMPLES.find((x) => x.tech === tech) || EXAMPLES[eg];
    setOut({ draft: match.draft, note });
  };

  async function submit(e: FormEvent) {
    e.preventDefault();
    const flow = text.trim();
    if (!flow) return showExample(NOTE.start);
    if (flow === EXAMPLES[eg].text) return setOut({ draft: EXAMPLES[eg].draft, note: NOTE.example });
    setBusy(true);
    try {
      const fromAi = await draftWithAi(flow, tech); // null when the AI service is off or did not answer
      if (fromAi) return setOut({ draft: fromAi, note: NOTE.ai });
      const fromRules = draftFlow(flow, tech);
      if (fromRules) setOut({ draft: fromRules, note: NOTE.rules });
      else showExample(NOTE.unclear);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="lv-plate lv-try" style={{ marginTop: 22 }}>
      <form className="lv-try-in" onSubmit={submit}>
        <span className="eyebrow" style={{ justifySelf: 'start' }}>
          <PenLine /> Try it on your own flow
        </span>
        <h3>Describe a flow you test. See it as no-code steps.</h3>
        <label className="lv-field">
          Your flow, in one or two sentences
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            maxLength={400}
            placeholder="Log in to the claims portal, raise a motor claim with two photos and check the claim number appears."
          />
        </label>
        <div className="lv-egs" aria-label="Examples">
          {EXAMPLES.map((x, n) => (
            <button
              key={x.tech}
              type="button"
              onClick={() => {
                setEg(n);
                setText(x.text);
                setTech(x.tech);
                setOut({ draft: x.draft, note: NOTE.example });
              }}
            >
              {x.tech} example
            </button>
          ))}
        </div>
        <label className="lv-field" style={{ maxWidth: 240 }}>
          Technology
          <select value={tech} onChange={(e) => setTech(e.target.value as Technology)}>
            {TECHNOLOGIES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
          <button className="btn-primary btn-sm" type="submit" disabled={busy}>
            {busy ? 'Drafting the steps…' : 'Draft the steps'} <ArrowRight />
          </button>
          <span className="lv-small lv-muted">
            A draft preview. A real recording captures the exact objects on your application.
          </span>
        </div>
      </form>
      <div className="lv-try-out" aria-live="polite">
        <div className={cn('lv-kit', stageFontClass)} dangerouslySetInnerHTML={{ __html: html }} />
        <span className="lv-small lv-muted">{out.note}</span>
      </div>
    </div>
  );
}

function AiOnce() {
  return (
    <section className="lv-sec soft" id="ai">
      <div className="lv-wrap">
        <div className="lv-sec-head">
          <span className="eyebrow">
            <Sparkles /> AI, used where it pays
          </span>
          <h2>
            AI writes the test once.
            <br />
            <span className="gradient-text">Every run after that needs no AI.</span>
          </h2>
          <p className="lv-lede">
            Ask in plain language, in SimplifyQA or in the AI assistant you already use. You review what is saved.
            From then on the platform runs, schedules and reports by itself.
          </p>
        </div>
        <div className="lv-steps3">
          <div className="lv-card">
            <h3>Ask</h3>
            <p>
              Story Studio turns a requirement into user stories and test cases. SimplifyQA MCP records and runs tests
              from your AI assistant.
            </p>
            <div className="lv-pills" style={{ gap: 6 }}>
              {ASSISTANTS.map((a) => (
                <span className="lv-chip" key={a}>
                  {a}
                </span>
              ))}
            </div>
          </div>
          <div className="lv-card">
            <h3>Review</h3>
            <p>Nothing is saved until you approve it. Every recording waits for you to click Save Testcase.</p>
          </div>
          <div className="lv-card">
            <h3>Run</h3>
            <p>
              Schedules, parallel cloud runs, automatic re-runs, self-healing locators and reports come from the
              platform.
            </p>
            <Link className="lv-link" href="/demos?scene=aionce#player">
              Watch this in three steps <ArrowRight />
            </Link>
          </div>
        </div>
        <TryFlow />
        <p style={{ marginTop: 22 }}>
          <Link className="lv-link" href="/mcp">
            See SimplifyQA MCP <ArrowRight />
          </Link>
        </p>
      </div>
    </section>
  );
}

/* ---------- 4. roles ---------- */
function Roles() {
  const [i, setI] = useState(0);
  const stage = useRef<StageHandle>(null);
  const role = ROLES[i];
  return (
    <section className="lv-sec" id="roles">
      <div className="lv-wrap">
        <div className="lv-sec-head">
          <span className="eyebrow">
            <User /> For your role
          </span>
          <h2>
            Built for everyone who <span className="gradient-text">signs off on quality.</span>
          </h2>
          <Seg
            items={ROLES.map((r) => r.k)}
            value={i}
            onChange={(n) => (n === i ? stage.current?.restart() : setI(n))}
            label="Your role"
          />
        </div>
        <div style={{ marginBottom: 30 }}>
          <h3 style={{ fontSize: 28, lineHeight: 1.15, fontWeight: 500, letterSpacing: '-.02em', marginBottom: 18 }}>
            {role.h}
          </h3>
          <ul className="lv-points">
            {role.p.map(([title, text]) => (
              <li key={title}>
                <b>{title}</b>
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>
        <Stage ref={stage} scene={role.scene} />
      </div>
    </section>
  );
}

/* ---------- 5. set-up: integrations, deployment, where tests run ---------- */
function Orbit() {
  const sat = (x: Satellite, n: number, of: number, radius: string) => (
    <div className="sat" key={x.label} style={{ '--a': `${((360 / of) * n).toFixed(1)}deg`, '--r': radius } as CSSProperties}>
      {x.logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={`/stage/logos/${x.logo}.svg`} alt="" loading="lazy" />
      ) : (
        <KitIcon name={x.icon || 'link'} />
      )}
      <span>{x.label}</span>
    </div>
  );
  return (
    <div
      className="lv-orbit"
      role="img"
      aria-label={`Works with ${[...ORBIT_OUTER, ...ORBIT_INNER].map((x) => x.label).join(', ')}`}
    >
      <div className="ring1" />
      <div className="ring2" />
      <div className="spin">{ORBIT_OUTER.map((x, n) => sat(x, n, ORBIT_OUTER.length, '42cqw'))}</div>
      <div className="spin rev">{ORBIT_INNER.map((x, n) => sat(x, n, ORBIT_INNER.length, '23cqw'))}</div>
      <div className="core">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/stage/mark.svg" alt="" />
      </div>
    </div>
  );
}

function Setup() {
  const [dep, setDep] = useState(0);
  const [run, setRun] = useState(2);
  return (
    <section className="lv-sec soft" id="integrations">
      <div className="lv-wrap">
        <div className="lv-sec-head">
          <span className="eyebrow">
            <Link2 /> Fits your set-up
          </span>
          <h2>Your cloud or ours. Your AI keys. Your tools.</h2>
        </div>
        <div className="lv-split">
          <div>
            <Orbit />
            <p className="lv-lede" style={{ textAlign: 'center', margin: '26px auto 0', fontSize: 16 }}>
              Two-way sync with Jira and Azure DevOps. Slack and Microsoft Teams notifications. Any CI tool starts
              runs through the REST API.
            </p>
            <p style={{ textAlign: 'center', marginTop: 14 }}>
              <Link className="lv-link" href="/integrations">
                See all integrations <ArrowRight />
              </Link>
            </p>
          </div>
          <div style={{ display: 'grid', gap: 16 }}>
            <div className="lv-card lv-opt">
              <h3>Where SimplifyQA runs</h3>
              <Seg small items={DEPLOYMENT.map((x) => x[0])} value={dep} onChange={setDep} label="Deployment" />
              <p className="lv-opt-out">{DEPLOYMENT[dep][1]}</p>
              <ul className="lv-ticks">
                <li>Single sign-on</li>
                <li>Roles and privileges</li>
                <li>Audit trail</li>
              </ul>
            </div>
            <div className="lv-card lv-opt">
              <h3>Where your tests run</h3>
              <Seg small items={RUN_ON.map((x) => x[0])} value={run} onChange={setRun} label="Where tests run" />
              <p className="lv-opt-out">{RUN_ON[run][1]}</p>
            </div>
            <div className="lv-card">
              <h3>Your AI, your keys</h3>
              <p>AI features run on the AI provider you choose, with your own model keys.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 6. demo wall: two sideways rows that drift until touched ---------- */
function DemoWall() {
  const half = Math.ceil(SCENE_ORDER.length / 2);
  const lists = useMemo(() => [SCENE_ORDER.slice(0, half), SCENE_ORDER.slice(half)], [half]);
  const wall = useRef<HTMLDivElement>(null);
  const rows = useRef<Array<HTMLDivElement | null>>([]);
  const held = useRef([false, false]);

  useEffect(() => {
    const root = wall.current;
    if (!root) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const drift = rows.current.map((_, n) => ({ dir: n % 2 ? -1 : 1, acc: 0 }));
    let visible = false;
    let frame = 0;

    // the second row starts from its far end and drifts the other way
    const second = rows.current[1];
    if (second) second.scrollLeft = second.scrollWidth;

    const step = () => {
      frame = 0;
      if (!visible) return; // starts again when the wall is back in view
      if (!document.hidden) {
        rows.current.forEach((row, n) => {
          if (!row || held.current[n]) return;
          const d = drift[n];
          d.acc += 0.4;
          if (d.acc < 1) return;
          const px = Math.floor(d.acc);
          d.acc -= px;
          const max = row.scrollWidth - row.clientWidth;
          row.scrollLeft += px * d.dir;
          // turn round at either end
          if (row.scrollLeft <= 0) d.dir = 1;
          else if (row.scrollLeft >= max - 1) d.dir = -1;
        });
      }
      frame = requestAnimationFrame(step);
    };
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0].isIntersecting;
        if (visible && !frame && !reduced) frame = requestAnimationFrame(step);
      },
      { threshold: 0.1 },
    );
    io.observe(root);
    return () => {
      io.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const nudge = (direction: number) =>
    rows.current.forEach((row, n) => {
      if (!row) return;
      held.current[n] = true;
      row.scrollBy({ left: direction * 628, behavior: 'smooth' });
      window.setTimeout(() => {
        held.current[n] = false;
      }, 4000);
    });

  return (
    <section className="lv-sec" id="wall" style={{ paddingBottom: 60 }}>
      <div className="lv-wrap">
        <div className="lv-sec-head center">
          <span className="eyebrow">
            <Play /> Demos
          </span>
          <h2>
            Twenty-one real scenarios.
            <br />
            <span className="gradient-text">No video to wait for.</span>
          </h2>
          <p className="lv-lede">
            A bank, a store, an HR team and a pharma lab. Every demo is drawn live from a short script. Pick one.
          </p>
        </div>
      </div>
      <div className="lv-wall" ref={wall}>
        {lists.map((list, n) => (
          <div
            key={n}
            className="lv-wall-row"
            tabIndex={0}
            role="group"
            aria-label="Scenarios"
            ref={(node) => {
              rows.current[n] = node;
            }}
            onPointerEnter={() => (held.current[n] = true)}
            onPointerLeave={() => (held.current[n] = false)}
            onFocus={() => (held.current[n] = true)}
            onBlur={() => (held.current[n] = false)}
            onTouchStart={() => (held.current[n] = true)}
            onKeyDown={(e) => {
              if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
              e.currentTarget.scrollBy({ left: e.key === 'ArrowRight' ? 314 : -314, behavior: 'smooth' });
              e.preventDefault();
            }}
          >
            {list.map((id) => (
              <SceneCard key={id} id={id} />
            ))}
          </div>
        ))}
      </div>
      <div className="lv-wall-ctl">
        <button className="lv-rbtn" type="button" aria-label="Previous scenarios" onClick={() => nudge(-1)}>
          <ChevronLeft />
        </button>
        <Link className="btn-ghost btn-sm" href="/demos">
          See all 21 demos
        </Link>
        <button className="lv-rbtn" type="button" aria-label="Next scenarios" onClick={() => nudge(1)}>
          <ChevronRight />
        </button>
      </div>
    </section>
  );
}

export default function LiveHomePage() {
  return (
    <LivePage>
      <Hero />
      <TechShowcase />
      <Capabilities />
      <AiOnce />
      <Roles />
      <Setup />
      <DemoWall />
      <Roadmap />
      <LiveCTA />
    </LivePage>
  );
}
