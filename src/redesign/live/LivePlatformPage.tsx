'use client';

/* /platform: seven areas on one page. Choose an area and its scenes play on the stage.
   Below them, the capabilities band shows what sits under every test. */

import { useEffect, useRef, useState } from 'react';
import { Layers, Play } from 'lucide-react';
import Stage, { type StageHandle } from './Stage';
import { SCENES } from './stage/scenes';
import { KitIcon, LiveCTA, LivePage } from './parts';
import Capabilities from './Capabilities';
import { AREAS } from './data';

const slug = (name: string) => name.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-');

export default function LivePlatformPage() {
  const [area, setArea] = useState(0);
  const [scene, setScene] = useState(AREAS[0].sc[0]);
  const stage = useRef<StageHandle>(null);
  const a = AREAS[area];

  // /platform#test-automation opens on that area
  useEffect(() => {
    const fromHash = () => {
      const i = AREAS.findIndex((x) => slug(x.k) === window.location.hash.slice(1));
      if (i >= 0) {
        setArea(i);
        setScene(AREAS[i].sc[0]);
      }
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, []);

  const play = (id: string) => (id === scene ? stage.current?.restart() : setScene(id));

  return (
    <LivePage>
      <section className="lv-hero left" style={{ paddingBottom: 10 }}>
        <div className="lv-wrap">
          <span className="eyebrow">
            <Layers /> Platform
          </span>
          <h1>
            Every stage of quality,
            <br />
            <span className="gradient-text">in one workspace.</span>
          </h1>
          <p className="lv-lede">Seven areas, one page. Choose an area and watch it work.</p>
        </div>
      </section>

      <section style={{ padding: '34px 0 90px' }}>
        <div className="lv-wrap">
          <div className="lv-plat">
            <div className="lv-plat-list" role="tablist" aria-label="Platform areas">
              {AREAS.map((x, i) => (
                <button
                  key={x.k}
                  id={slug(x.k)}
                  type="button"
                  role="tab"
                  aria-selected={i === area}
                  onClick={() => {
                    setArea(i);
                    play(x.sc[0]);
                  }}
                >
                  <span className="ic">
                    <KitIcon name={x.i} />
                  </span>
                  <span>
                    <b>{x.k}</b>
                    <small>{x.s}</small>
                  </span>
                </button>
              ))}
            </div>
            <div>
              <Stage ref={stage} scene={scene} />
              <div className="lv-plat-info">
                <div>
                  <h3 style={{ fontSize: 26, fontWeight: 500, letterSpacing: '-.02em', lineHeight: 1.15, marginBottom: 14 }}>
                    {a.h}
                  </h3>
                  <ul className="lv-ticks">
                    {a.f.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="lv-small lv-muted" style={{ marginBottom: 10 }}>
                    Watch it work
                  </div>
                  <div className="lv-pills">
                    {a.sc.map((id) => (
                      <button key={id} className="lv-pill" type="button" aria-pressed={id === scene} onClick={() => play(id)}>
                        <Play />
                        {SCENES[id].title}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Capabilities />
      <div style={{ height: 70 }} />
      <LiveCTA />
    </LivePage>
  );
}
