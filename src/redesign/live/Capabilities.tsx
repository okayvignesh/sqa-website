'use client';

/* The capabilities band: three groups, three panels each, every panel with a small screen that plays.

   It is a showcase that runs by itself, so nobody has to work out that the group names can be
   clicked: when the screens of one group have played, the next group shows, round and round. The
   bar under a group name fills while its screens play. Picking a group jumps to it and the showcase
   carries on from there. It waits while the pointer or the keyboard is on a panel, and the Pause
   button stops it until it is pressed again.

   On a tablet or a phone the three panels of a group sit in one sideways row; there the showcase
   plays them one at a time, sliding the row along, before it moves to the next group.

   Copy is in data.ts (CAPABILITY_TABS); the screens are in minis.ts. */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { Blocks, Pause, Play } from 'lucide-react';
import Mini from './Mini';
import { KitIcon } from './parts';
import { CAPABILITY_MORE, CAPABILITY_TABS } from './data';
import { MINIS } from './minis';
import { cn } from '../../design';

/** Seconds a finished screen stays on view before the showcase moves on. */
const HOLD = 1.6;
const NARROW = '(max-width: 900px)';
const COUNT = CAPABILITY_TABS.length;

/** How long each step of a group lasts, in milliseconds: one step when the three screens play side
    by side, three steps when they play one after another. */
function steps(tab: number, narrow: boolean): number[] {
  const each = CAPABILITY_TABS[tab].panels.map((p) => (p.seconds + HOLD) * 1000);
  return narrow ? each : [Math.max(...each)];
}

export default function Capabilities({ id = 'capabilities' }: { id?: string }) {
  const [tab, setTab] = useState(0);
  const [panel, setPanel] = useState(0); // in a sideways row: which panel is playing
  const [narrow, setNarrow] = useState(false);
  const [inView, setInView] = useState(false);
  const [stopped, setStopped] = useState(false); // the visitor pressed Pause
  const [held, setHeld] = useState(false); // the pointer, a finger or the keyboard is on a panel
  const [calm, setCalm] = useState(false); // the device asks for less motion: nothing moves by itself

  const root = useRef<HTMLElement>(null);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const rows = useRef<Array<HTMLDivElement | null>>([]);
  // the clock lives outside React's state so a frame does not cause a render
  const clock = useRef({ tab: 0, panel: 0, ms: 0, narrow: false });
  const release = useRef(0);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => setInView(entries[0].isIntersecting), { threshold: 0.2 });
    io.observe(el);
    const small = window.matchMedia(NARROW);
    const quiet = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      clock.current.narrow = small.matches;
      setNarrow(small.matches);
      setCalm(quiet.matches);
    };
    sync();
    small.addEventListener('change', sync);
    quiet.addEventListener('change', sync);
    return () => {
      io.disconnect();
      small.removeEventListener('change', sync);
      quiet.removeEventListener('change', sync);
      window.clearTimeout(release.current);
    };
  }, []);

  /** Show how far the playing group has got on the bar under its name. */
  const paint = useCallback(() => {
    const c = clock.current;
    const total = steps(c.tab, c.narrow).reduce((a, b) => a + b, 0);
    tabs.current[c.tab]?.style.setProperty('--p', Math.min(1, c.ms / total).toFixed(4));
  }, []);

  const go = useCallback(
    (toTab: number, toPanel = 0) => {
      const c = clock.current;
      c.tab = toTab;
      c.panel = toPanel;
      c.ms = steps(toTab, c.narrow).slice(0, toPanel).reduce((a, b) => a + b, 0);
      setTab(toTab);
      setPanel(toPanel);
      paint();
    },
    [paint],
  );

  // the clock: runs while the band is on the screen and nobody has stopped it
  const running = inView && !stopped && !held && !calm;
  useEffect(() => {
    if (!running) return;
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const c = clock.current;
      c.ms += Math.min(now - last, 100);
      last = now;
      const st = steps(c.tab, c.narrow);
      let from = 0;
      let k = 0;
      while (k < st.length - 1 && c.ms >= from + st[k]) from += st[k++];
      if (c.ms >= from + st[k]) {
        go((c.tab + 1) % COUNT); // the last screen of this group has played: on to the next group
      } else {
        if (k !== c.panel) {
          c.panel = k;
          setPanel(k);
        }
        paint();
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [running, go, paint]);

  // in a sideways row, bring the playing panel to the middle (only the row moves, never the page)
  useEffect(() => {
    const row = rows.current[tab];
    const item = row?.children[panel] as HTMLElement | undefined;
    if (!row || !item || !narrow) return;
    row.scrollTo({ left: item.offsetLeft - (row.clientWidth - item.offsetWidth) / 2, behavior: calm ? 'auto' : 'smooth' });
  }, [tab, panel, narrow, calm]);

  /** A finger moved the row: wait for it to settle, then carry on from the panel now in the middle. */
  const settle = (row: HTMLDivElement) => {
    window.clearTimeout(release.current);
    release.current = window.setTimeout(() => {
      if (!clock.current.narrow) {
        setHeld(false); // side by side there is no row to have moved
        return;
      }
      const middle = row.scrollLeft + row.clientWidth / 2;
      let nearest = 0;
      [...row.children].forEach((child, n) => {
        const at = (child as HTMLElement).offsetLeft + (child as HTMLElement).offsetWidth / 2;
        const best = (row.children[nearest] as HTMLElement).offsetLeft + (row.children[nearest] as HTMLElement).offsetWidth / 2;
        if (Math.abs(at - middle) < Math.abs(best - middle)) nearest = n;
      });
      go(clock.current.tab, nearest);
      setHeld(false);
    }, 1400);
  };

  const onKey = (e: KeyboardEvent) => {
    const to =
      e.key === 'ArrowRight' ? (tab + 1) % COUNT
      : e.key === 'ArrowLeft' ? (tab + COUNT - 1) % COUNT
      : e.key === 'Home' ? 0
      : e.key === 'End' ? COUNT - 1
      : -1;
    if (to < 0) return;
    e.preventDefault();
    go(to);
    tabs.current[to]?.focus();
  };

  return (
    <section ref={root} id={id} className={cn('lv-cap', calm && 'calm')}>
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
              className={cn('lv-cap-tab', i < tab && 'done')}
              onClick={() => go(i)}
            >
              <KitIcon name={t.icon} />
              <b>{t.label}</b>
              <span className="bar">
                <i />
              </span>
            </button>
          ))}
        </div>

        {!calm && (
          <div className="lv-cap-ctl">
            <button type="button" className="lv-cap-pp" aria-pressed={stopped} onClick={() => setStopped((s) => !s)}>
              {stopped ? <Play /> : <Pause />}
              {stopped ? 'Play' : 'Pause'}
            </button>
            <span>{stopped ? 'Paused. Pick a group, or press Play.' : 'Plays by itself. Pick a group to jump to it.'}</span>
          </div>
        )}

        {CAPABILITY_TABS.map((t, i) => (
          <div
            key={t.label}
            ref={(node) => {
              rows.current[i] = node;
            }}
            id={`${id}-panel-${i}`}
            role="tabpanel"
            aria-labelledby={`${id}-tab-${i}`}
            className="lv-cap-panels"
            tabIndex={0}
            hidden={i !== tab}
            onPointerEnter={(e) => e.pointerType === 'mouse' && setHeld(true)}
            onPointerLeave={(e) => e.pointerType === 'mouse' && setHeld(false)}
            onFocus={() => setHeld(true)}
            onBlur={() => setHeld(false)}
            onTouchStart={() => {
              window.clearTimeout(release.current);
              setHeld(true);
            }}
            onTouchEnd={(e) => settle(e.currentTarget)}
            onTouchCancel={(e) => settle(e.currentTarget)}
          >
            {t.panels.map((p, n) => (
              <article key={p.k} className="lv-cap-p" style={{ '--c': p.color, '--n': n } as CSSProperties}>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <Mini
                  takes={MINIS[p.k]}
                  seconds={p.seconds}
                  // side by side all three play; in a sideways row only the one in the middle does
                  active={i === tab && inView && (!narrow || n === panel)}
                  // while the showcase runs a screen plays once and waits; once the visitor has stopped
                  // on a group, its screens keep going round their variants
                  loop={stopped || held}
                  label={p.alt}
                />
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
