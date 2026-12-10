'use client';

/* /demos: all 21 demos. Each is a scene drawn in the page; pick one, then pause, replay or open any chapter.
   /demos?scene=<id>#player opens on that demo. */

import { useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';
import Stage, { type StageHandle } from './Stage';
import { SCENES, SCENE_GROUPS, SCENE_ORDER, type SceneGroup } from './stage/scenes';
import { LiveCTA, LivePage, SceneCard, Seg } from './parts';

const GROUPS = Object.keys(SCENE_GROUPS) as SceneGroup[];
const FILTERS = ['All', ...GROUPS.map((g) => SCENE_GROUPS[g])];

export default function LiveDemosPage() {
  const [scene, setScene] = useState('idea');
  const [filter, setFilter] = useState(0);
  const stage = useRef<StageHandle>(null);
  const player = useRef<HTMLDivElement>(null);
  const s = SCENES[scene];

  // arriving from a card elsewhere on the site
  useEffect(() => {
    const asked = new URLSearchParams(window.location.search).get('scene');
    if (asked && SCENE_ORDER.includes(asked)) setScene(asked);
  }, []);

  const pick = (id: string) => {
    if (id === scene) stage.current?.restart();
    else setScene(id);
    window.history.replaceState(null, '', `/demos?scene=${id}`);
    player.current?.scrollIntoView({ block: 'start', behavior: 'smooth' });
  };

  const shown = SCENE_ORDER.filter((id) => filter === 0 || SCENES[id].group === GROUPS[filter - 1]);

  return (
    <LivePage>
      <section className="lv-hero left" style={{ paddingBottom: 0 }}>
        <div className="lv-wrap">
          <span className="eyebrow">
            <Play /> Demos
          </span>
          <h1>
            Watch it work.
            <br />
            <span className="gradient-text">No video to wait for.</span>
          </h1>
          <p className="lv-lede">
            Every demo is a scene drawn in the page from a short script. Pick one, then pause, replay or open any
            chapter.
          </p>
        </div>
      </section>

      <section style={{ padding: '40px 0 90px' }}>
        <div className="lv-wrap">
          <div id="player" ref={player} style={{ display: 'grid', gap: 6, marginBottom: 16, scrollMarginTop: 96 }}>
            <span className="lv-small" style={{ color: 'var(--brand-700)', fontWeight: 500 }}>
              {String(s.n ?? 0).padStart(2, '0')} · {SCENE_GROUPS[s.group]} · {s.co}
            </span>
            <h2 style={{ fontSize: 24, fontWeight: 600, letterSpacing: '-.022em', lineHeight: 1.25 }}>{s.title}</h2>
            <p className="lv-muted">{s.prompt ? `“${s.prompt}”` : s.sum}</p>
          </div>
          <Stage ref={stage} scene={scene} />

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', margin: '44px 0 20px' }}>
            <Seg small items={FILTERS} value={filter} onChange={setFilter} label="Filter demos" />
          </div>
          <div className="lv-dgrid">
            {shown.map((id) => (
              <SceneCard key={id} id={id} current={id === scene} onPick={pick} />
            ))}
          </div>
        </div>
      </section>
      <LiveCTA />
    </LivePage>
  );
}
