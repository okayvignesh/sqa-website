'use client';

/* Shared parts of the live pages: the page wrapper with its dotted background,
   the kit icon, the segmented control, the scenario card and the closing call. */

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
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

/** Wraps a live page: tokens, background and the Ask SimplifyQA widget. */
export function LivePage({ children, ask = true }: { children: ReactNode; ask?: boolean }) {
  return (
    <div className={cn('lv', stageFontClass)}>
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
            A 30-minute walkthrough with a solutions engineer. Bring a real workflow and we will record it live.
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
