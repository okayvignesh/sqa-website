'use client';

/* Shared parts of the live pages: the page wrapper with its dotted background and its
   reveal-on-scroll, the kit icon, the counting figure, the segmented control, the scenario card
   and the closing call. */

import { useEffect, useRef, type CSSProperties, type ReactNode, type RefObject } from 'react';
import Link from 'next/link';
import { ArrowRight, Play } from 'lucide-react';
import { ic } from './stage/kit';
import { SCENES, SCENE_GROUPS } from './stage/scenes';
import { stageFontClass } from './Stage';
import { cn } from '../../design';
import { openBookDemo } from '../enquiry/bookDemo';
import AskWidget from './AskWidget';
import './live.css';

/** An icon from the scene kit, so page chrome and scenes share one icon set. */
export function KitIcon({ name }: { name: string }) {
  return <span aria-hidden className="lv-ic" dangerouslySetInnerHTML={{ __html: ic(name) }} />;
}

/** The dot grid with the red glow that follows the pointer, fixed behind the whole page. */
export function LiveBackdrop() {
  const el = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fx = el.current;
    if (!fx || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const target = { x: -400, y: -400, v: 0 };
    const now = { x: -400, y: -400, v: 0 };
    let frame = 0;

    const step = () => {
      now.x += (target.x - now.x) * 0.14;
      now.y += (target.y - now.y) * 0.14;
      now.v += (target.v - now.v) * (target.v ? 0.08 : 0.05);
      fx.style.setProperty('--mx', `${now.x.toFixed(1)}px`);
      fx.style.setProperty('--my', `${now.y.toFixed(1)}px`);
      fx.style.setProperty('--mv', now.v.toFixed(3));
      const settled =
        Math.abs(target.x - now.x) < 0.3 && Math.abs(target.y - now.y) < 0.3 && Math.abs(target.v - now.v) < 0.004;
      frame = settled ? 0 : requestAnimationFrame(step);
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(step);
    };
    const move = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      target.v = 1;
      wake();
    };
    const leave = () => {
      target.v = 0;
      wake();
    };
    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    return () => {
      window.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', leave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={el} className="lv-bg" aria-hidden>
      <i className="dots" />
      <i className="halo" />
      <i className="orb" />
    </div>
  );
}

/* Parts that rise into place when they are scrolled to. Only what is still below the screen when the
   page starts is held back; anything already showing, and anything added to the page later, is left
   alone, so nothing can stay hidden if this script does not run. Stages, minis, the hero (it has its
   own entrance) and the scenario wall are never touched. */
const REVEAL =
  '.lv-sec-head > *, .lv-card, .lv-plate, .lv-points li, .lv-cta, .lv-orbit, .lv-codebox, .lv-tw, .lv-six > div, ' +
  '.lv-nums li, .lv-journey li, .lv-people li, .lv-facts > div, .lv-band, .lv-issue, .lv-addon, .lv-pkg, ' +
  '.lv-groups > *, .lv-cap-tabs, .lv-cap-ctl, .lv-cap-more, .lv-road-col, .lv-vision';
const NEVER = '.lv-hero, .stage, .lv-kit, .lv-wall, .lv-cap-panels, .lv-ask';

function useReveal(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = root.current;
    if (!el || typeof IntersectionObserver !== 'function') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const below = window.innerHeight - 24;
    const timers: number[] = [];
    const show = (node: HTMLElement, delay: number) => {
      node.style.setProperty('--rv-d', `${delay}ms`);
      node.dataset.rv = 'in';
      // once it has arrived, hand the element back exactly as it was
      timers.push(
        window.setTimeout(() => {
          node.removeAttribute('data-rv');
          node.style.removeProperty('--rv-d');
        }, 1100 + delay),
      );
    };
    const io = new IntersectionObserver(
      (entries) => {
        // parts that arrive together follow one another, by their order under the same parent
        const turn = new Map<Element | null, number>();
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry) => {
            const node = entry.target as HTMLElement;
            io.unobserve(node);
            const n = turn.get(node.parentElement) ?? 0;
            turn.set(node.parentElement, n + 1);
            show(node, Math.min(n, 6) * 80);
          });
      },
      { rootMargin: '0px 0px -7% 0px', threshold: 0.06 },
    );
    el.querySelectorAll<HTMLElement>(REVEAL).forEach((node) => {
      if (node.closest(NEVER)) return;
      if (node.parentElement?.closest('[data-rv]')) return; // something around it already rises
      if (node.getBoundingClientRect().top < below) return; // already on the screen, or above it
      node.dataset.rv = 'wait';
      io.observe(node);
    });
    return () => {
      io.disconnect();
      timers.forEach((t) => window.clearTimeout(t));
      el.querySelectorAll<HTMLElement>('[data-rv]').forEach((node) => {
        node.removeAttribute('data-rv');
        node.style.removeProperty('--rv-d');
      });
    };
  }, [root]);
}

/** A figure such as "300K+" that counts up to its value the first time it is seen. */
export function Figure({ value }: { value: string }) {
  const el = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = el.current;
    const parts = /^(\d+)(.*)$/.exec(value);
    if (!node || !parts || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // a finished number must never be seen dropping back to zero: count only while the page's entrance
    // still covers it, or when it is below the screen
    if (performance.now() > 1300 && node.getBoundingClientRect().top < window.innerHeight) return;
    const target = Number(parts[1]);
    const unit = parts[2];
    let frame = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        io.disconnect();
        const started = performance.now();
        const step = (now: number) => {
          const p = Math.min(1, (now - started) / 1400);
          node.textContent = p < 1 ? `${Math.round(target * (1 - Math.pow(1 - p, 3)))}${unit}` : value;
          frame = p < 1 ? requestAnimationFrame(step) : 0;
        };
        frame = requestAnimationFrame(step);
      },
      { threshold: 0.6 },
    );
    io.observe(node);
    return () => {
      io.disconnect();
      if (frame) cancelAnimationFrame(frame);
      node.textContent = value;
    };
  }, [value]);

  return <b ref={el}>{value}</b>;
}

/** Wraps a live page: tokens, background, reveal-on-scroll and the Ask SimplifyQA widget. */
export function LivePage({ children, ask = true }: { children: ReactNode; ask?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  useReveal(root);
  return (
    <div ref={root} className={cn('lv', stageFontClass)}>
      <LiveBackdrop />
      {children}
      {ask && <AskWidget />}
    </div>
  );
}

/** A segmented control: one choice out of a few. */
export function Seg({
  items, value, onChange, label, small,
}: {
  items: readonly string[];
  value: number;
  onChange: (index: number) => void;
  label: string;
  small?: boolean;
}) {
  return (
    <div className={cn('lv-seg', small && 'sm')} role="tablist" aria-label={label}>
      {items.map((item, i) => (
        <button key={item} type="button" role="tab" aria-selected={i === value} onClick={() => onChange(i)}>
          {item}
        </button>
      ))}
    </div>
  );
}

/**
 * A card for one demo. By default it links to the demo on /demos;
 * give `onPick` to handle the choice in place instead.
 */
export function SceneCard({
  id, current, onPick,
}: {
  id: string;
  current?: boolean;
  onPick?: (id: string) => void;
}) {
  const s = SCENES[id];
  if (!s) return null;
  const style = { '--c1': s.color, '--c2': `color-mix(in srgb, ${s.color} 45%, #0E1322)` } as CSSProperties;
  return (
    <Link
      href={`/demos?scene=${id}#player`}
      className="lv-scard"
      style={style}
      aria-current={current ? 'true' : undefined}
      onClick={
        onPick
          ? (e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
              e.preventDefault();
              onPick(id);
            }
          : undefined
      }
    >
      <span className="top">
        <b>{s.co}</b>
        <span className="ticons">
          {(s.tech?.length ? s.tech : ['spark']).map((t) => (
            <KitIcon key={t} name={t} />
          ))}
        </span>
        <span className="play">
          <Play fill="currentColor" strokeWidth={0} />
          Play
        </span>
      </span>
      <span className="bd">
        <span className="meta">{SCENE_GROUPS[s.group]}</span>
        <span className="h">{s.title}</span>
        <span className="p">{s.sum}</span>
      </span>
    </Link>
  );
}

/** The closing call on every live page. */
export function LiveCTA() {
  return (
    <section style={{ padding: '20px 0 70px' }}>
      <div className="lv-wrap">
        <div className="lv-cta">
          <h2>See it on your own application.</h2>
          <p className="lv-lede">
            A live walkthrough with a solutions engineer. Bring a real workflow and we will record it live.
          </p>
          <div className="lv-cta-row" style={{ marginTop: 0 }}>
            <button type="button" className="btn-primary" onClick={() => openBookDemo()}>
              Book a demo <ArrowRight />
            </button>
            <Link href="/pricing" className="btn-ghost">
              Build your package
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
