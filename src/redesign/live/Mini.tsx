'use client';

/* A small screen that plays in a loop. It is drawn with the same kit as the stage and driven by the
   same timing hooks (data-at, data-type, data-add, data-cur, data-w), but it has no chapters, no
   controls and no caption: it is for places where a whole stage would be too much, such as the
   capability panels. Give it one or more "takes" (HTML strings from minis.ts); it plays them in turn. */

import { useEffect, useRef } from 'react';
import { applyBeat, indexBeat, type BeatIndex } from './stage/stage';
import { stageFontClass } from './Stage';
import { cn } from '../../design';
import './minis.css';

type Player = { tick: (ms: number) => void };

/** The width the screens are drawn for. In a narrower place the whole screen is scaled down, like a picture. */
const DESIGN_WIDTH = 342;

// one animation loop for every mini on the page; it stops by itself when the last one leaves
const players = new Set<Player>();
let looping = false;
let last = 0;
function startLoop() {
  if (looping) return;
  looping = true;
  requestAnimationFrame(function loop(now) {
    if (!players.size) {
      looping = false;
      return;
    }
    const ms = Math.min(now - last, 100);
    last = now;
    players.forEach((p) => p.tick(ms));
    requestAnimationFrame(loop);
  });
}

type Props = {
  /** One or more drawn screens, played one after another. Keep the array identity stable. */
  takes: readonly string[];
  /** How long one take plays, in seconds. */
  seconds?: number;
  /** How long it rests on the last frame before the next take, in seconds. */
  rest?: number;
  /** false: hold still (for a panel that is not showing). When it is switched on again it plays the
      next take, so a screen with several takes shows a different one on each visit. */
  active?: boolean;
  /** false: play one take, then wait on its last frame until switched off and on again. */
  loop?: boolean;
  /** What the picture shows, for people who cannot see it. */
  label: string;
  className?: string;
};

export default function Mini({ takes, seconds = 8, rest = 1.8, active = true, loop = true, label, className }: Props) {
  const el = useRef<HTMLDivElement>(null);
  const on = useRef(active);
  const round = useRef(loop);
  round.current = loop;
  const restart = useRef<() => void>(() => {});

  useEffect(() => {
    const root = el.current;
    if (!root || !takes.length) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let fitted = -1;
    const fit = () => {
      const width = root.clientWidth;
      if (width === fitted) return;
      fitted = width;
      root.style.setProperty('--s', Math.min(1, width / DESIGN_WIDTH).toFixed(4));
    };
    fit();
    // The scale changes this element's own height, so it is applied on the next frame, not inside the
    // observer: changing a watched element's size from within its observer makes browsers report a
    // "ResizeObserver loop" error.
    let fitFrame = 0;
    const sized =
      typeof ResizeObserver === 'function'
        ? new ResizeObserver(() => {
            if (!fitFrame) {
              fitFrame = requestAnimationFrame(() => {
                fitFrame = 0;
                fit();
              });
            }
          })
        : null;
    sized?.observe(root);
    let take = 0;
    let t = 0;
    let resting = 0;
    let waiting = false; // played once and holding its last frame (loop is off)
    let fresh = true; // the take on show has not started playing yet
    let visible = false;
    let frozen = false;
    let beat: BeatIndex;

    const draw = (i: number, u: number) => {
      root.innerHTML = takes[i];
      beat = indexBeat(root);
      applyBeat(beat, u);
    };
    // with reduced motion the finished screen is shown and nothing moves
    draw(0, reduced ? 1 : 0);
    // a handle for automated tests and debugging, like a stage's __stage:
    // document.querySelector('.lv-mini').__mini.show(take, moment) holds that take at that moment (0 to 1)
    const handle = {
      takes: takes.length,
      show(i: number, u: number) {
        frozen = true;
        take = i;
        draw(i, u);
      },
    };
    (root as HTMLDivElement & { __mini?: typeof handle }).__mini = handle;
    if (reduced) {
      return () => {
        sized?.disconnect();
        if (fitFrame) cancelAnimationFrame(fitFrame);
        root.innerHTML = '';
      };
    }

    restart.current = () => {
      if (!fresh) take = (take + 1) % takes.length;
      fresh = true;
      t = 0;
      resting = 0;
      waiting = false;
      draw(take, 0);
    };
    const player: Player = {
      tick(ms) {
        if (frozen || !visible || !on.current || document.hidden) return;
        if (waiting) {
          if (!round.current) return;
          waiting = false; // looping was switched on while it waited: rest, then go on to the next take
          resting = rest * 1000;
        }
        if (resting > 0) {
          resting -= ms;
          if (resting <= 0) {
            take = (take + 1) % takes.length;
            t = 0;
            draw(take, 0);
          }
          return;
        }
        fresh = false;
        t += ms / 1000;
        if (t >= seconds) {
          applyBeat(beat, 1);
          if (round.current) resting = rest * 1000;
          else waiting = true;
          return;
        }
        applyBeat(beat, t / seconds);
      },
    };
    players.add(player);
    startLoop();
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0].isIntersecting;
      },
      { threshold: 0.15 },
    );
    io.observe(root);
    return () => {
      players.delete(player);
      io.disconnect();
      sized?.disconnect();
      if (fitFrame) cancelAnimationFrame(fitFrame);
      restart.current = () => {};
      root.innerHTML = '';
    };
  }, [takes, seconds, rest]);

  // a panel that comes back into use plays again: the same take if it never started, else the next one
  useEffect(() => {
    const was = on.current;
    on.current = active;
    if (active && !was) restart.current();
  }, [active]);

  return <div ref={el} role="img" aria-label={label} className={cn('lv-kit lv-mini', stageFontClass, className)} />;
}
