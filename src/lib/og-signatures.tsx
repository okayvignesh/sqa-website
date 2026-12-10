// Per-page signature visuals for OG cards. Each renders in a ~460x420 slot
// on a cream canvas - white cards, brand-red accents, ink typography, to
// match the site (bg-white text-ink-900 with brand-600 highlights).
//
// Rendered by Satori: SVG shapes + positioned HTML divs (Satori does not
// support <text> inside SVG).

import type { CSSProperties, ReactElement } from 'react';
import { OG_TOKENS as T } from './og';

const MONO: CSSProperties = { fontFamily: 'Geist Mono, ui-monospace, monospace' };
const BOX: CSSProperties = { position: 'absolute', display: 'flex' };
const CARD_BG = T.paper;
const CARD_BORDER = 'rgba(15,19,34,0.08)';
const CARD_SHADOW = { boxShadow: '0 8px 30px -12px rgba(15,19,34,0.10)' } as CSSProperties;

function frame(children: ReactElement | ReactElement[]): ReactElement {
  return (
    <div style={{ position: 'relative', width: 460, height: 420, display: 'flex' }}>
      {children as any}
    </div>
  );
}

function mkRng(seed: number) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 0xffffffff; };
}

// ============ PRICING - three tier chips ========================
export function SigPricing(): ReactElement {
  const tiers = [
    { y: 60,  h: 90,  price: 'ALM',     tag: 'INCLUDED',  accent: T.ink400,   note: 'Plan, test, defects and reports' },
    { y: 165, h: 110, price: 'Add-ons', tag: 'YOUR PICK', accent: T.brand600, note: 'Automation for the technologies you test' },
    { y: 290, h: 100, price: 'Quote',   tag: 'ON A DEMO', accent: '#9A1525',  note: 'Sized for your team · 14-day pilot' },
  ];
  return frame(
    <>
      <svg width="460" height="420" viewBox="0 0 460 420" xmlns="http://www.w3.org/2000/svg" style={{ position: 'absolute' }}>
        {tiers.map((t, i) => (
          <g key={i}>
            <rect x="40" y={t.y} width="380" height={t.h} rx="14"
                  fill={CARD_BG}
                  stroke={i === 1 ? t.accent : CARD_BORDER}
                  strokeWidth={i === 1 ? 2 : 1} />
            {/* Tag chip fill */}
            <rect x="230" y={t.y + 22} width="120" height="26" rx="13" fill={i === 1 ? T.brand50 : T.ink050} />
            <line x1="60" y1={t.y + 66} x2="400" y2={t.y + 66} stroke={T.hairline} />
          </g>
        ))}
      </svg>
      {tiers.map((t, i) => (
        <div key={i} style={{ display: 'flex' }}>
          <div style={{ ...BOX, top: t.y + 14, left: 60, fontSize: 30, fontWeight: 800, color: T.ink900, letterSpacing: -1, fontFamily: 'Geist, Inter, sans-serif' }}>
            {t.price}
          </div>
          <div style={{ ...BOX, top: t.y + 26, left: 245, fontSize: 13, fontWeight: 700, letterSpacing: 3, color: t.accent }}>
            {t.tag}
          </div>
          <div style={{ ...BOX, top: t.y + t.h - 26, left: 60, fontSize: 14, color: T.ink500 }}>
            {t.note}
          </div>
        </div>
      ))}
    </>,
  );
}

// ============ CUSTOMER SUCCESS - constellation ==================
export function SigCustomerSuccess(): ReactElement {
  const rings = [
    { r: 60,  n: 6,  size: 12 },
    { r: 120, n: 10, size: 9 },
    { r: 180, n: 14, size: 6 },
  ];
  const cx = 230, cy = 200;
  return frame(
    <>
      <svg width="460" height="420" viewBox="0 0 460 420" xmlns="http://www.w3.org/2000/svg" style={{ position: 'absolute' }}>
        {rings.map((ring, r) => (
          <g key={r}>
            <circle cx={cx} cy={cy} r={ring.r} fill="none" stroke={T.brand600} strokeOpacity="0.18" strokeDasharray="2 6" />
            {Array.from({ length: ring.n }).map((_, i) => {
              const a = (i / ring.n) * Math.PI * 2 + r * 0.3;
              return (
                <circle
                  key={i}
                  cx={cx + Math.cos(a) * ring.r}
                  cy={cy + Math.sin(a) * ring.r}
                  r={ring.size / 2}
                  fill={r === 0 ? '#9A1525' : T.brand600}
                  opacity={r === 0 ? 1 : r === 1 ? 0.85 : 0.55}
                />
              );
            })}
          </g>
        ))}
        <circle cx={cx} cy={cy} r="26" fill={T.brand600} />
      </svg>
      <div style={{
        ...BOX, top: cy - 14, left: 0, width: 460,
        justifyContent: 'center', fontSize: 24, fontWeight: 800, color: 'white', fontFamily: 'Geist, Inter, sans-serif',
      }}>
        S
      </div>
      <div style={{
        ...BOX, top: 388, left: 0, width: 460,
        justifyContent: 'center', fontSize: 13, fontWeight: 700, letterSpacing: 4, color: T.ink500,
      }}>
        40+ ENTERPRISES · 3 CONTINENTS
      </div>
    </>,
  );
}

// ============ ABOUT - QA sigil ==================================
export function SigAbout(): ReactElement {
  return frame(
    <>
      <svg width="460" height="420" viewBox="0 0 460 420" xmlns="http://www.w3.org/2000/svg" style={{ position: 'absolute' }}>
        <circle cx="230" cy="210" r="184" fill="none" stroke={T.brand600} strokeOpacity="0.14" strokeWidth="1" />
        <circle cx="230" cy="210" r="142" fill="none" stroke={T.brand600} strokeOpacity="0.22" strokeWidth="1" />
        <circle cx="230" cy="210" r="100" fill={T.brand50} />
        {[0, 90, 180, 270].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const x1 = 230 + Math.cos(rad) * 178, y1 = 210 + Math.sin(rad) * 178;
          const x2 = 230 + Math.cos(rad) * 190, y2 = 210 + Math.sin(rad) * 190;
          return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} stroke={T.brand600} strokeWidth="2.5" />;
        })}
      </svg>
      <div style={{
        ...BOX, top: 40, left: 0, width: 460, height: 340,
        alignItems: 'center', justifyContent: 'center',
        fontSize: 220, fontWeight: 800, letterSpacing: -14, color: T.brandQA,
        fontFamily: 'Geist, Inter, sans-serif',
      }}>
        QA
      </div>
    </>,
  );
}

// ============ SCROLL (dark) - brain graph on deep blue ==========
// Scroll's marketing page has a dark brain-graph section on a light page;
// this OG mirrors that dark card as a full canvas. Violet nodes + amber
// synapse spark.
export function SigScrollDark(): ReactElement {
  const rng = mkRng(42);
  const nodes: { x: number; y: number; r: number; hemi: 'L' | 'R' }[] = [];
  const push = (cx: number, cy: number, rx: number, ry: number, count: number, hemi: 'L' | 'R') => {
    let placed = 0, guard = 0;
    while (placed < count && guard < 800) {
      guard++;
      const u = rng() * 2 - 1, v = rng() * 2 - 1;
      if (u * u + v * v > 1) continue;
      const nx = cx + u * rx;
      const ny = cy + v * ry * (v > 0 ? 0.9 : 1);
      if (nodes.some((n) => n.hemi === hemi && Math.hypot(n.x - nx, n.y - ny) < 34)) continue;
      nodes.push({ x: nx, y: ny, r: 3 + rng() * 2.5, hemi });
      placed++;
    }
  };
  push(150, 210, 120, 160, 16, 'L');
  push(320, 210, 120, 160, 16, 'R');
  const edges: [number, number][] = [];
  const seen = new Set<string>();
  nodes.forEach((n, i) => {
    const near = nodes
      .map((o, j) => ({ j, d: Math.hypot(o.x - n.x, o.y - n.y), same: o.hemi === n.hemi }))
      .filter((o) => o.j !== i && o.same)
      .sort((a, b) => a.d - b.d)
      .slice(0, 2);
    near.forEach(({ j }) => {
      const k = i < j ? `${i}-${j}` : `${j}-${i}`;
      if (seen.has(k)) return;
      seen.add(k);
      edges.push([i, j]);
    });
  });
  edges.push([
    nodes.findIndex((n) => n.hemi === 'L' && Math.abs(n.y - 210) < 40),
    nodes.findIndex((n) => n.hemi === 'R' && Math.abs(n.y - 210) < 40),
  ]);
  return (
    <svg width="460" height="420" viewBox="0 0 460 420" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="150" cy="210" rx="128" ry="168" fill="#60A5FA" opacity="0.12" />
      <ellipse cx="320" cy="210" rx="128" ry="168" fill="#60A5FA" opacity="0.12" />
      <line x1="235" y1="70" x2="235" y2="350" stroke="#60A5FA" strokeWidth="0.8" strokeDasharray="2 5" opacity="0.35" />
      {edges.map(([a, b], i) => {
        const na = nodes[a], nb = nodes[b];
        if (!na || !nb) return null;
        return <line key={i} x1={na.x} y1={na.y} x2={nb.x} y2={nb.y} stroke="#60A5FA" strokeOpacity="0.55" strokeWidth="1" />;
      })}
      {nodes.map((n, i) => (
        <circle key={i} cx={n.x} cy={n.y} r={n.r} fill="#DBEAFE" />
      ))}
      <circle cx="235" cy="210" r="18" fill="#F59E0B" opacity="0.30" />
      <circle cx="235" cy="210" r="9"  fill="#F59E0B" opacity="0.80" />
      <circle cx="235" cy="210" r="4"  fill="#FEF3C7" />
    </svg>
  );
}

// ============ AGENT (dark) - MCP terminal on deep navy ============
export function SigAgentDark(): ReactElement {
  return frame(
    <>
      <svg width="460" height="420" viewBox="0 0 460 420" xmlns="http://www.w3.org/2000/svg" style={{ position: 'absolute' }}>
        <rect x="30" y="60" width="400" height="300" rx="18" fill="#0F172A" stroke="#1E293B" strokeWidth="1.5" />
        <circle cx="52" cy="82" r="5" fill="#F87171" />
        <circle cx="70" cy="82" r="5" fill="#FBBF24" />
        <circle cx="88" cy="82" r="5" fill="#34D399" />
        <rect x="332" y="70" width="80" height="24" rx="6" fill="#38BDF8" opacity="0.18" />
        <circle cx="60" cy="182" r="4" fill="#34D399" />
        <circle cx="60" cy="212" r="4" fill="#34D399" />
        <circle cx="60" cy="242" r="4" fill="#34D399" />
        <circle cx="60" cy="272" r="4" fill="#F472B6" />
        <rect x="40" y="298" width="380" height="46" rx="10" fill="#082F49" stroke="#0369A1" strokeWidth="1" />
      </svg>
      <div style={{ ...BOX, top: 74, left: 342, ...MONO, fontSize: 12, color: '#7DD3FC', fontWeight: 700 }}>MCP</div>
      <div style={{ ...BOX, top: 128, left: 52, ...MONO, fontSize: 16, display: 'flex', alignItems: 'center' }}>
        <span style={{ color: '#38BDF8', fontWeight: 700 }}>→ agent.explore(</span>
        <span style={{ color: '#FBBF24' }}>&quot;url&quot;</span>
        <span style={{ color: '#38BDF8', fontWeight: 700 }}>)</span>
      </div>
      <div style={{ ...BOX, top: 172, left: 76, ...MONO, fontSize: 14, color: '#94A3B8' }}>explored 42 screens</div>
      <div style={{ ...BOX, top: 202, left: 76, ...MONO, fontSize: 14, color: '#94A3B8' }}>generated 128 tests</div>
      <div style={{ ...BOX, top: 232, left: 76, ...MONO, fontSize: 14, color: '#94A3B8' }}>ran 128 · passed 124</div>
      <div style={{ ...BOX, top: 262, left: 76, ...MONO, fontSize: 14, color: '#94A3B8' }}>filed 4 defects to Jira</div>
      <div style={{ ...BOX, top: 312, left: 56, ...MONO, fontSize: 14, color: '#7DD3FC', fontWeight: 700 }}>
        ← done. 96.9% pass · 4 filed.
      </div>
    </>,
  );
}
