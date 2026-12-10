'use client';

/* The capabilities band: three groups, three panels each, every panel with a small screen that plays.
   The groups move on by themselves (the bar under a tab is the clock) until the visitor picks one,
   and they wait while the pointer or the keyboard focus is inside the band.
   Copy is in data.ts (CAPABILITY_TABS); the screens are in minis.ts. */

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { Blocks } from 'lucide-react';
import Mini from './Mini';
import { KitIcon } from './parts';
import { CAPABILITY_MORE, CAPABILITY_TABS } from './data';
import { MINIS } from './minis';
import { cn } from '../../design';

export default function Capabilities({ id = 'capabilities' }: { id?: string }) {
  const [tab, setTab] = useState(0);
  const [auto, setAuto] = useState(true); // false once the visitor has picked a group
  const [inView, setInView] = useState(false);
  const root = useRef<HTMLElement>(null);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const count = CAPABILITY_TABS.length;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => setInView(entries[0].isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const pick = (i: number, focus = false) => {
    setAuto(false);
    setTab(i);
    if (focus) tabs.current[i]?.focus();
  };

  const onKey = (e: KeyboardEvent) => {
    const to =
      e.key === 'ArrowRight' ? (tab + 1) % count
      : e.key === 'ArrowLeft' ? (tab + count - 1) % count
      : e.key === 'Home' ? 0
      : e.key === 'End' ? count - 1
      : -1;
    if (to < 0) return;
    e.preventDefault();
    pick(to, true);
  };

  return (
    <section ref={root} id={id} className={cn('lv-cap', auto && 'auto', inView && 'inview')}>
      <div className="lv-wrap">
        <div className="lv-sec-head center">
          <span className="eyebrow">
            <Blocks /> Built in
          </span>
          <h2>
            A real test needs more than clicks.
            <br />
            <span className="gradient-text">It is all here.</span>
          </h2>
          <p className="lv-lede">
            APIs, databases, mock services, logic, data, files and proof. Nine capabilities that sit under every
            test, each one shown working.
          </p>
        </div>

        <div className="lv-cap-tabs" role="tablist" aria-label="Capability groups" onKeyDown={onKey}>
          {CAPABILITY_TABS.map((t, i) => (
            <button
              key={t.label}
              ref={(node) => {
                tabs.current[i] = node;
              }}
              type="button"
              role="tab"
              id={`${id}-tab-${i}`}
              aria-controls={`${id}-panel-${i}`}
              aria-selected={i === tab}
              tabIndex={i === tab ? 0 : -1}
              className={cn('lv-cap-tab', auto && i < tab && 'done')}
              onClick={() => pick(i)}
            >
              <KitIcon name={t.icon} />
              <b>{t.label}</b>
              <span className="bar">
                <i onAnimationEnd={() => auto && setTab((n) => (n + 1) % count)} />
              </span>
            </button>
          ))}
        </div>

        {CAPABILITY_TABS.map((t, i) => (
          <div
            key={t.label}
            id={`${id}-panel-${i}`}
            role="tabpanel"
            aria-labelledby={`${id}-tab-${i}`}
            className="lv-cap-panels"
            tabIndex={0}
            hidden={i !== tab}
          >
            {t.panels.map((p, n) => (
              <article key={p.k} className="lv-cap-p" style={{ '--c': p.color, '--n': n } as CSSProperties}>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <Mini takes={MINIS[p.k]} seconds={p.seconds} active={i === tab && inView} label={p.alt} />
              </article>
            ))}
          </div>
        ))}

        <div className="lv-cap-more">
          <span>Also in the product</span>
          <ul>
            {CAPABILITY_MORE.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
