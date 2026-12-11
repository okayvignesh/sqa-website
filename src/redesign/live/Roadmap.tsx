'use client';

/* What is coming: shipped, in progress and next on one rail that fills as the section is scrolled
   through, then the vision with a preview of the desktop app. Copy is in data.ts (ROADMAP, VISION). */

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowRight, Milestone } from 'lucide-react';
import Mini from './Mini';
import { ROADMAP, VISION } from './data';
import { MINIS } from './minis';

export default function Roadmap() {
  const rail = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const cols = [...el.querySelectorAll<HTMLElement>('.lv-road-col')];
    const set = (p: number) => {
      el.style.setProperty('--p', p.toFixed(3));
      cols.forEach((c, i) => c.classList.toggle('lit', p >= (i + 0.06) / cols.length));
    };
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      set(1);
      return;
    }
    let frame = 0;
    let near = false;
    // the line starts when the rail comes up to the lower part of the screen and is full near the middle
    const measure = () => {
      frame = 0;
      const top = el.getBoundingClientRect().top;
      const vh = window.innerHeight;
      set(Math.max(0, Math.min(1, (vh * 0.88 - top) / (vh * 0.5))));
    };
    const queue = () => {
      if (near && !frame) frame = requestAnimationFrame(measure);
    };
    const io = new IntersectionObserver(
      (entries) => {
        near = entries[0].isIntersecting;
        queue();
      },
      { rootMargin: '25% 0px' },
    );
    io.observe(el);
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    measure();
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="lv-sec" id="coming">
      <div className="lv-wrap">
        <div className="lv-sec-head">
          <span className="eyebrow">
            <Milestone /> What is coming
          </span>
          <h2>
            Shipped, in progress <span className="gradient-text">and next.</span>
          </h2>
          <p className="lv-lede">
            What reached customers recently, what the team is building now, and what is planned after that.
          </p>
        </div>

        <div className="lv-road" ref={rail}>
          <div className="lv-road-rail" aria-hidden>
            <i />
          </div>
          {ROADMAP.map((col) => (
            <div className="lv-road-col" key={col.stage}>
              <div className="lv-road-h">
                <b>{col.stage}</b>
                <small>{col.note}</small>
              </div>
              {col.items.map(([title, text]) => (
                <div className="lv-road-item" key={title}>
                  <b>{title}</b>
                  <span>{text}</span>
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="lv-vision">
          <div className="lv-vision-t">
            <small>Where this is going</small>
            <h3>{VISION.promise}</h3>
            <p>{VISION.text}</p>
            <Link className="lv-link" href="/newsletters/simplifyqa-at-10">
              Read the ten-year newsletter <ArrowRight />
            </Link>
          </div>
          <div className="lv-vision-p">
            <Mini
              takes={MINIS.desktop}
              seconds={10}
              className="dark"
              label="A design preview of the desktop app: a request typed in plain language, then the agent opens a Windows application and a web portal, records the steps and hands one test case back for review."
            />
            <small>In development. A design preview, not the finished product.</small>
          </div>
        </div>
        <p className="lv-small lv-muted" style={{ marginTop: 16 }}>
          {VISION.note}
        </p>
      </div>
    </section>
  );
}
