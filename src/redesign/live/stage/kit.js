/* kit.js: builders for the stage. Three kinds of thing are drawn here:
   1. SimplifyQA screens, to the product's own layout, labels and colours;
   2. the AI assistant window;
   3. the applications under test (browser, phones, green screen, Windows app, SAP GUI, API, database).
   Every builder returns HTML with timing hooks (data-at, data-cur, data-type, data-add, data-w, data-pt)
   that stage.js drives from one clock, so any moment of a scene can be drawn on demand. */
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/`(.+?)`/g, '<code>$1</code>');
  const R = n => Math.max(0, +n).toFixed(3);
  const at = u => ` data-at="${R(u)}"`;
  const off = u => ` data-off="${R(u)}"`;
  const cur = (a, b = 9) => ` data-cur="${R(a)},${R(b)}"`;
  const adds = list => { const l = list.filter(Boolean); return l.length ? ` data-add="${l.map(x => R(x[0]) + ',' + x[1]).join(';')}"` : ''; };
  const add = (u, c) => adds([[u, c]]);
  const wid = (a, b, max = 100) => ` data-w="${R(a)},${R(b)},${max}"`;
  const pt = u => ` data-pt="${R(u)}"`;
  const typ = (a, b, text, cls = '') => `<span class="ty ${cls}" data-type="${R(a)},${R(b)}" data-text="${esc(text)}"></span>`;

  /* ---------- icons (line set, in the spirit of the site's own) ---------- */
  const P = {
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', play: '<path d="M8 5.5v13l10.5-6.500z" fill="currentColor" stroke="none"/>', pause: '<path d="M8.5 5v14M15.5 5v14"/>',
    replay: '<path d="M4 12a8 8 0 1 0 2.600-5.900M4 4v5h5"/>', spark: '<path d="M12 3l1.900 5.100L19 10l-5.100 1.900L12 17l-1.900-5.100L5 10l5.100-1.900z"/><path d="M19 16l.700 1.800 1.800.700-1.800.700L19 21l-.700-1.800-1.800-.700 1.800-.700z"/>',
    check: '<path d="M5 12.500l4.500 4.500L19 7.500"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', bell: '<path d="M6 16V11a6 6 0 1 1 12 0v5l1.500 2h-15zM10 20a2 2 0 0 0 4 0"/>',
    video: '<rect x="3" y="6.500" width="12" height="11" rx="2"/><path d="M15 10.500l6-3v9l-6-3z"/>', monitor: '<rect x="3" y="4" width="18" height="12" rx="1.500"/><path d="M8 20h8M12 16v4"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-8M21 20H3"/>', layers: '<path d="M12 3l9 5-9 5-9-5zM3 12.500l9 5 9-5M3 17l9 5 9-5"/>', cube: '<path d="M12 3l8 4.500v9L12 21l-8-4.500v-9z"/><path d="M4 7.500l8 4.500 8-4.500M12 12v9"/>',
    list: '<path d="M9 6h11M9 12h11M9 18h11M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"/>', clip: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9zM9 12h6M9 16h4"/>',
    playlist: '<path d="M4 6h10M4 11h10M4 16h6M15 13.500v6l5-3z"/>', bug: '<rect x="8" y="8" width="8" height="11" rx="4"/><path d="M9 5l1.500 2.500M15 5l-1.500 2.500M4 10l4 1.500M20 10l-4 1.500M4 18l4-1.500M20 18l-4-1.500M12 12v7"/>',
    store: '<path d="M4 9l1.500-5h13L20 9M4 9v11h16V9M4 9h16M9 20v-6h6v6"/>', globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.500 3 14.500 0 18M12 3c-3 3.500-3 14.500 0 18"/>',
    android: '<rect x="7" y="2.500" width="10" height="19" rx="2.500"/><path d="M11 18.500h2"/>', ios: '<rect x="7" y="2.500" width="10" height="19" rx="3.500"/><path d="M10.500 5h3"/>',
    desktop: '<rect x="3" y="4" width="18" height="13" rx="1.500"/><path d="M3 8h18M6 6h.01M8.500 6h.01"/>', mainframe: '<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M7 9l3 2.500L7 14M12.500 14H17"/>',
    sap: '<path d="M3 7h18l-6 10H3z"/><path d="M7 11h5"/>', api: '<path d="M8 4c-3 0-2 4-2 5s-1 3-3 3c2 0 3 2 3 3s-1 5 2 5M16 4c3 0 2 4 2 5s1 3 3 3c-2 0-3 2-3 3s1 5-2 5"/>',
    db: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.700 3.100 3 7 3s7-1.300 7-3V6M5 12c0 1.700 3.100 3 7 3s7-1.300 7-3"/>',
    doc: '<path d="M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5"/>', mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>', lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    search: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.500-4.500"/>', cart: '<path d="M3 4h2l2.500 11h10L20 7H6.500"/><circle cx="9" cy="19" r="1.300"/><circle cx="17" cy="19" r="1.300"/>',
    chev: '<path d="M9 6l6 6-6 6"/>', back: '<path d="M15 6l-6 6 6 6"/>', volume: '<path d="M4 10v4h3l5 4V6L7 10zM16 9a4 4 0 0 1 0 6M18.500 6.500a8 8 0 0 1 0 11"/>',
    shield: '<path d="M12 3l8 3v6c0 4.500-3.200 7.800-8 9-4.800-1.200-8-4.500-8-9V6z"/>', link: '<path d="M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', cloud: '<path d="M7 18a4 4 0 0 1-.500-8A6 6 0 0 1 18 9.500 4.300 4.300 0 0 1 17.500 18z"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
    file: '<path d="M7 3h7l4 4v14H7zM14 3v4h4"/>', flask: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.800 3h10.400a2 2 0 0 0 1.800-3l-5-9V3"/>', pen: '<path d="M4 20l1-4L16 5l3 3L8 19zM14 7l3 3"/>',
    down: '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>', home: '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>', star: '<path d="M12 4l2.400 5 5.600.800-4 3.900.900 5.500L12 16.600 7.100 19.200l.900-5.500-4-3.900 5.600-.800z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', plus: '<path d="M12 5v14M5 12h14"/>', backpack: '<rect x="6" y="8" width="12" height="13" rx="3"/><path d="M9 8V6a3 3 0 0 1 6 0v2M9 14h6M9 14v3M15 14v3"/>',
    wifi: '<path d="M3 9a14 14 0 0 1 18 0M6 12.500a9.500 9.500 0 0 1 12 0M9 16a5 5 0 0 1 6 0"/><circle cx="12" cy="19" r=".8" fill="currentColor"/>', gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.100 2.100M16.300 16.300l2.100 2.100M5.600 18.400l2.100-2.100M16.300 7.700l2.100-2.100"/>',
    sign: '<path d="M3 17c2-6 4-9 5-9s0 8 2 8 2-5 4-5 1 4 3 4 2-1 4-2"/>', filter: '<path d="M4 5h16l-6 7v6l-4 2v-8z"/>', tree: '<path d="M6 4v12a2 2 0 0 0 2 2h4M6 9h6"/><rect x="12" y="6.500" width="8" height="5" rx="1"/><rect x="12" y="15.500" width="8" height="5" rx="1"/>'
  };
  P.web = P.globe;
  const ic = (n, c = '') => `<svg class="ic ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || ''}</svg>`;

  /* ---------- chips ---------- */
  const chipCls = v => /self-heal|healed|re-run|^de-|blocked|in review|medium/i.test(v) ? 'o'
    : /pass|approved|synced|connected|mapped|signed|ready|completed|saved|linked|^done|active|covered|^low/i.test(v) ? 'g'
    : /fail|no tests|not found|^high|critical|rejected/i.test(v) ? 'r'
    : /draft|progress|to do|scheduled|^new|open|running|queued|story|feature|epic/i.test(v) ? 'b' : '';
  const chip = (v, c) => `<span class="sq-chip ${c ?? chipCls(v)}">${esc(v)}</span>`;

  /* ---------- timing allocator: items that appear one after another share one clock ---------- */
  function Alloc(a = .1, b = .86) {
    let n = 0, i = 0, counting = true;
    return { next() { if (counting) { n++; return 0; } const u = n < 2 ? a : a + (b - a) * (i / (n - 1)); i++; return u; }, begin() { counting = false; i = 0; }, a, b };
  }
  function twoPass(a, b, fn) { const T = Alloc(a, b); fn(T); T.begin(); return fn(T); }

  /* ---------- SimplifyQA: test step as a sentence, the way the editor shows a collapsed step ---------- */
  function stepText(s) {
    const [k, a, b, c] = s;
    const pv = x => `<b class="pv">${esc(x)}</b>`, ob = x => `<b class="ob">${esc(x)}</b>`, kw = x => `<span class="kw">${x}</span>`;
    switch (k) {
      case 'go': return `Go to ${pv(a)}`;
      case 'type': return `Type ${pv(a)} in ${ob(b)}`;
      case 'click': return `Click on ${ob(a)}`;
      case 'sel': return `Select ${pv(a)} from ${ob(b)}`;
      case 'val': return `Validate text ${pv(a)} in ${ob(b)}`;
      case 'valp': return `Validate partial text ${pv(a)} in ${ob(b)}`;
      case 'key': return `Press ${pv(a)}`;
      case 'launch': return `Launch application ${pv(a)}`;
      case 'start': return `Start app ${pv(a)}`;
      case 'wait': return `Wait until text ${pv(a)} is present`;
      case 'store': return `Get text from ${ob(a)} and store in ${pv(b)}`;
      case 'api': return `${kw('API')} <span class="mth">${esc(a)}</span> ${pv(b)}${c ? ` <span class="as">${esc(c)}</span>` : ''}`;
      case 'db': return `${esc(a)} ${pv(b)}`;
      case 'fn': return `${kw('Function')} ${ob(a)} <span class="ver">${esc(b || 'v1.0')}</span>`;
      case 'if': return `${kw('IF')} ${pv(a)}`;
      case 'endif': return kw('END IF');
      case 'custom': return `${kw('Custom method')} ${ob(a)}${b ? ` with ${pv(b)}` : ''}`;
      case 'sw': return `${kw('Switch to')} ${pv(a)}`;
      case 'man': return `${esc(a)}${b ? ` <span class="as">Expected: ${esc(b)}</span>` : ''}`;
      default: return esc(a);
    }
  }
  /* one step card. o: {attr, cls, n, res} */
  const stepCard = (s, o = {}) => `<div class="sq-st ${o.cls || ''} ${s[0] === 'sw' || s[0] === 'if' || s[0] === 'endif' ? 'ctl' : ''}"${o.attr || ''}><i class="cb"></i><span class="n">${o.n}</span><span class="tx">${stepText(s)}</span>${o.res || ''}</div>`;
  const stepHead = (n, o = {}) => `<div class="sq-bar"><b>Steps</b><span class="sq-chip">${n} steps</span><span class="sq-tog"><u>Automation</u> ⇄ Manual</span><span class="sp"></span>${(o.btns || ['Run', 'Debug', 'Record']).map(x => Array.isArray(x) ? `<span class="sq-btn ${x[1] || ''}"${x[2] != null ? add(x[2], 'press') : ''}>${esc(x[0])}</span>` : `<span class="sq-btn">${esc(x)}</span>`).join('')}</div>`;

  /* ---------- SimplifyQA: content blocks ---------- */
  const tm = (b, T) => b.still ? '' : at(b.at ?? T.next());
  const BL = {
    h: b => `<div class="sq-lab">${esc(b.text)}</div>`,
    text: (b, T) => `<p class="sq-p"${tm(b, T)}>${fmt(b.text)}</p>`,
    rows: (b, T) => `<div class="sq-rows">${b.items.map(r => `<div class="sq-row ${r[3] || ''}"${b.still ? '' : at(T.next())}><span>${r[2] ? `<small>${esc(r[2])}</small>` : ''}${fmt(r[0])}</span>${r[1] != null ? chip(r[1]) : ''}</div>`).join('')}</div>`,
    cards: (b, T) => `<div class="sq-cards c${b.cols || 1}">${b.items.map(c => `<div class="sq-card2"${b.still ? '' : at(T.next())}><div class="hd">${c.id ? `<span class="sq-id">${esc(c.id)}</span>` : ''}<b>${fmt(c.title)}</b>${c.chip ? chip(c.chip) : ''}</div>${c.lines ? `<ul>${c.lines.map(l => `<li>${fmt(l)}</li>`).join('')}</ul>` : ''}</div>`).join('')}</div>`,
    steps: (b, T) => {
      const from = b.from || 0, n = b.items.length;
      const runA = b.run ? b.run[0] : null, runB = b.run ? b.run[1] : null;
      const cards = b.items.map((s, i) => {
        let attr = (i < from || b.still) ? '' : at(T.next()), cls = (i < from || b.still) ? 'on' : '', res = '';
        if (b.run) {
          const u = runA + (runB - runA) * ((i + 1) / n);
          if (b.fail != null && i === b.fail) { attr += add(u, 'fail'); res = `<span class="res"${at(u)}>${chip('Failed', 'r')}</span>`; }
          else if (b.fail != null && i > b.fail) { attr += add(u, 'skip'); }
          else if (b.heal != null && i === b.heal) { attr += add(u, 'heal'); res = `<span class="res"${at(u)}>${chip('Self-healed', 'o')}</span>`; }
          else attr += add(u, 'pass');
        } else if (b.status) {
          const st = (b.fail === i) ? 'fail' : (b.heal === i) ? 'heal' : (b.fail != null && i > b.fail) ? 'skip' : b.status;
          cls += ' ' + st;
          if (b.fail === i) res = `<span class="res on">${chip('Failed', 'r')}</span>`;
          if (b.heal === i) res = `<span class="res on">${chip('Self-healed', 'o')}</span>`;
        }
        if (b.mark && b.mark[i]) res += `<span class="res on">${chip(b.mark[i][0], b.mark[i][1])}</span>`;
        return stepCard(s, { attr, cls, n: b.num ? b.num[i] : i + 1, res });
      }).join('');
      return `${b.head === false ? '' : stepHead(b.count || n, { btns: b.btns })}<div class="sq-steps">${cards}</div>`;
    },
    board: (b, T) => {
      const mv = b.move || []; // [[cardIndex, toCol]]
      const mt = mv.map(() => T.next());
      return `<div class="sq-cols">${b.cols.map((c, ci) => {
        const here = b.cards.map((r, i) => [r, i]).filter(x => x[0][2] === ci);
        const arriving = mv.filter(m => m[1] === ci).map(m => [b.cards[m[0]], m[0], m]);
        const one = (r, extra, cls = '') => `<div class="sq-kc ${cls}"${extra}><span class="sq-id">${esc(r[1])}</span><p>${esc(r[0])}</p><u>${chip(r[3] || 'Medium')}<i class="av"></i></u></div>`;
        return `<div class="sq-col"><div class="sq-colh">${esc(c)}<span>${here.length}</span></div>${here.map(([r, i]) => { const k = mv.findIndex(x => x[0] === i); if (k < 0) return one(r, ''); return one(r, off(mt[k]), 'leaving'); }).join('')}${arriving.map(([r, i, m]) => one(r, at(mt[mv.indexOf(m)]), 'arriving')).join('')}</div>`;
      }).join('')}</div>`;
    },
    kv: (b, T) => `<div class="sq-kv c${b.cols || 3}">${b.items.map(f => `<div class="sq-f"${f[2] === 'new' ? at(T.next()) : ''}><label>${esc(f[0])}</label><span class="v">${fmt(f[1])}</span></div>`).join('')}</div>`,
    tiles: (b, T) => `<div class="sq-tiles c${b.cols || b.items.length}">${b.items.map(t => `<div class="sq-tile ${t[2] || ''}"${b.still ? '' : at(T.next())}><small>${esc(t[0])}</small><b>${esc(t[1])}</b>${t[3] ? `<em>${esc(t[3])}</em>` : ''}</div>`).join('')}</div>`,
    donut: (b, T) => {
      const tot = b.parts.reduce((s, p) => s + p[1], 0); let acc = 0; const u = b.still ? null : T.next();
      const segs = b.parts.map(p => { const f = p[1] / tot * 100; const s = `<circle r="15.915" cx="21" cy="21" fill="none" stroke="${p[2]}" stroke-width="5" stroke-dasharray="${f.toFixed(2)} ${(100 - f).toFixed(2)}" stroke-dashoffset="${(25 - acc).toFixed(2)}"/>`; acc += f; return s; }).join('');
      return `<div class="sq-chart"${u == null ? '' : at(u)}><div class="ct">${esc(b.title)}</div><div class="dn"><svg viewBox="0 0 42 42"><circle r="15.915" cx="21" cy="21" fill="none" stroke="#EEF0F4" stroke-width="5"/>${segs}<text x="21" y="22.500" text-anchor="middle">${esc(b.center || '')}</text></svg><ul>${b.parts.map(p => `<li><i style="background:${p[2]}"></i>${esc(p[0])}<b>${p[1]}</b></li>`).join('')}</ul></div></div>`;
    },
    bars: (b, T) => { const max = Math.max(...b.items.map(i => i[1])); const u = b.still ? 0 : T.next();
      return `<div class="sq-chart"${b.still ? '' : at(u)}><div class="ct">${esc(b.title)}</div><div class="hb">${b.items.map(i => `<div><span>${esc(i[0])}</span><s><b style="background:${i[2] || '#AD1927'}"${wid(u, Math.min(u + .16, .99), i[1] / max * 100)}></b></s><em>${i[1]}</em></div>`).join('')}</div></div>`; },
    seg: (b, T) => { const u = b.pick != null && !b.still ? T.next() : null;
      return `<div class="sq-line"><span class="sq-lab">${esc(b.label)}</span><span class="sq-seg">${b.opts.map((o, i) => `<span class="${i === (b.was ?? -1) ? 'was' : ''} ${b.still && i === b.pick ? 'on' : ''}"${i === b.pick && u != null ? add(u, 'on') : ''}${i === (b.was ?? -1) && u != null ? add(u, 'un') : ''}>${esc(o)}</span>`).join('')}</span>${b.note ? `<span class="sq-note"${u != null ? at(u) : ''}>${esc(b.note)}</span>` : ''}</div>`; },
    toggle: (b, T) => { const u = b.still ? null : T.next(); return `<div class="sq-line"><span class="sq-lab">${esc(b.label)}</span><span class="sq-sw ${b.still ? 'on' : ''}"${u != null ? add(u, 'on') : ''}><i></i></span>${b.note ? `<span class="sq-note"${u != null ? at(u) : ''}>${esc(b.note)}</span>` : ''}</div>`; },
    chips: (b, T) => { const u = b.still ? null : T.next(); return `<div class="sq-line wrap"><span class="sq-lab">${esc(b.label)}</span><span class="sq-opts">${b.opts.map((o, i) => `<span class="sq-chip ${b.still && i === b.pick ? 'sel' : ''}"${i === b.pick && u != null ? add(u, 'sel') : ''}>${esc(o)}</span>`).join('')}</span></div>`; },
    machines: (b, T) => { const u = b.still ? 0 : T.next(); return `<div class="sq-mach">${b.items.map((m, i) => `<div><span>${ic('cloud')}${esc(m[0])}</span><s><b${wid(u + i * .03, Math.min(u + .3 + i * .05, .99), m[1])}></b></s><em>${esc(m[2] || '')}</em></div>`).join('')}</div>`; },
    table: (b, T) => `<div class="sq-tbl"><table><tr>${b.cols.map(c => `<th>${esc(c)}</th>`).join('')}</tr>${b.rows.map(r => `<tr${b.still ? '' : at(T.next())}>${r.map((c, ci) => `<td>${Array.isArray(c) ? chip(c[0], c[1]) : (ci === 0 && b.idcol ? `<span class="sq-id">${esc(c)}</span>` : fmt(c))}</td>`).join('')}</tr>`).join('')}</table></div>`,
    banner: (b, T) => `<div class="sq-ban ${b.tone || ''}"${tm(b, T)}>${b.icon ? ic(b.icon) : ''}<span>${fmt(b.text)}</span></div>`,
    btns: (b, T) => `<div class="sq-bar">${b.items.map(x => `<span class="sq-btn ${x[1] || ''}"${x[2] ? add(T.next(), 'press') : ''}>${x[3] ? ic(x[3]) : ''}${esc(x[0])}</span>`).join('')}</div>`,
    code: (b, T) => { const u = b.still ? 0 : T.next(); const lines = b.text.split('\n'); return `<pre class="sq-code">${lines.map((l, i) => `<span${b.still ? '' : at(u + i * (b.gap ?? .035))}>${esc(l) || ' '}</span>`).join('\n')}</pre>`; },
    shots: (b, T) => `<div class="sq-shots">${Array.from({ length: b.n }, (_, i) => `<i${b.still ? '' : at(T.next())}><u></u><u></u><u></u></i>`).join('')}</div>`,
    cols: (b, T) => `<div class="sq-2" style="grid-template-columns:${(b.w || b.cols.map(() => 1)).map(x => `minmax(0,${x}fr)`).join(' ')}">${b.cols.map(c => `<div>${blocks(c, T)}</div>`).join('')}</div>`,
    file: (b, T) => `<div class="sq-file"${tm(b, T)}>${ic('doc')}<span><b>${esc(b.name)}</b><small>${esc(b.size || '')}</small></span>${b.chip ? chip(b.chip) : ''}</div>`,
    modal: (b, T) => { const u = b.at ?? T.next(); const inner = blocks(b.body, T); return `<div class="sq-modal"${at(u)}${b.off ? off(b.off) : ''}><div class="mb"><h5>${esc(b.title)}</h5>${inner}</div></div>`; },
    sign: (b, T) => { const u = b.still ? null : T.next(); return `<div class="sq-sign"${u != null ? at(u) : ''}><svg viewBox="0 0 120 40"><path d="M6 30c8-18 14-26 17-24s-6 26 1 25 9-18 14-17 0 13 6 12 8-10 13-9 3 8 9 7 14-6 22-7 16 2 24 1" fill="none" stroke="#1a1a1f" stroke-width="1.6" stroke-linecap="round"/></svg><div><b>${esc(b.name)}</b><small>${esc(b.meta)}</small></div></div>`; },
    studio: (b, T) => { const chat = blocks(b.chat, T); return `<div class="sq-studio"><div class="tr"><div class="trh">${esc(b.count || '0 features')}</div>${(b.tree || []).map(t => `<div class="tri d${t[1] || 0}"${at(T.next())}>${ic(t[1] ? 'doc' : 'cube')}${esc(t[0])}</div>`).join('')}</div><div class="chatp"><div class="cph"><span class="lg">${ic('layers')}</span><span><b>Story Studio</b><small>Content Assistant</small></span><span class="sq-btn f">+ New Chat</span></div><div class="cpb">${chat}</div><div class="cpi">What would you like to build today?<span>AUTO</span></div></div></div>`; }
  };
  function blocks(list, T) { return (list || []).map(b => BL[b.b] ? BL[b.b](b, T) : '').join(''); }

  /* ---------- SimplifyQA: the application window ---------- */
  const SIDE = ['layers', 'chart', 'cube', 'list', 'clip', 'playlist', 'bug', 'store'];
  function sqWin(o, body) {
    const side = o.side ?? 4;
    const acts = (o.actions || []).map(a => `<span class="sq-btn ${a[1] || ''}"${a[2] != null ? add(a[2], 'press') : ''}>${esc(a[0])}</span>`).join('');
    return `<div class="sq ${o.cls || ''}"><div class="sq-h"><img class="sq-logo" src="/stage/logo-app.svg" alt="SimplifyQA"><span class="sq-dd">${esc(o.project || 'Demo Bank')}<i></i></span><span class="sp"></span><span class="sq-ai">${ic('spark')}AI</span><span class="sq-hi ok">${ic('monitor')}</span><span class="sq-hi">${ic('video')}</span><span class="sq-hi">${ic('bell')}</span><span class="sq-av">QA</span></div>
      <div class="sq-b">${o.noside ? '' : `<div class="sq-side">${SIDE.map((n, i) => `<i class="${i === side ? 'on' : ''}">${ic(n)}</i>`).join('')}</div>`}
      <div class="sq-m">${o.crumb ? `<div class="sq-crumb">${esc(o.crumb)}</div>` : ''}<div class="sq-t">${o.id ? `<span class="sq-id"${o.idAt != null ? at(o.idAt) : ''}>${esc(o.id)}</span>` : ''}<h4>${esc(o.title || '')}</h4>${o.pill ? chip(o.pill) : ''}${o.pillAt ? `<span${at(o.pillAt[1])}>${chip(o.pillAt[0])}</span>` : ''}<span class="sp"></span>${acts}</div>
      ${o.tabs ? `<div class="sq-tabs">${o.tabs.map((t, i) => `<span class="${i === (o.tab || 0) ? 'on' : ''}">${esc(t)}</span>`).join('')}</div>` : ''}
      <div class="sq-body">${body}</div></div></div></div>`;
  }

  /* ---------- the AI assistant ---------- */
  function aiWin(client, inner) {
    return `<div class="ai"><div class="ai-h"><i></i><i></i><i></i><span>${esc(client)} · SimplifyQA MCP</span></div><div class="ai-b">${inner}</div></div>`;
  }
  const DARK = { rows: (b, T) => `<div class="ai-rows">${b.items.map(r => `<div${at(T.next())}><span>${r[2] ? `<small>${esc(r[2])}</small>` : ''}${fmt(r[0])}</span>${r[1] != null ? chip(r[1]) : ''}</div>`).join('')}</div>`,
    code: (b, T) => BL.code(b, T), shots: (b, T) => BL.shots(b, T), text: (b, T) => `<p${at(T.next())}>${fmt(b.text)}</p>` };
  function chatMsg(m, T) {
    if (m.u != null) { const a = m.at ?? T.next(); T.next(); const span = Math.min(.14, Math.max(.05, m.u.length * .0011)); return `<div class="m u"><small>You</small><p>${typ(a, a + span, m.u)}</p></div>`; }
    if (m.t != null) { const a = T.next(); return `<div class="m t"${at(a)}><i class="sp"${m.done === false ? '' : add(Math.min(a + .09, .99), 'ok')}></i><span>${fmt(m.t)}</span></div>`; }
    if (typeof m.a === 'string') return `<div class="m a"${at(T.next())}><p>${fmt(m.a)}</p></div>`;
    if (Array.isArray(m.a)) { const a = T.next(); return `<div class="m a"${at(a)}>${m.a.map(b => (DARK[b.b] || (() => ''))(b, T)).join('')}</div>`; }
    return '';
  }

  /* ---------- applications under test ---------- */
  const A = {};
  /* helpers bound to the step windows S of one recording */
  function H(S) {
    const s = i => S[Math.min(i, S.length - 1)];
    return {
      S, s,
      c: i => cur(s(i)[0], s(i)[1]),                    // highlighted while step i happens
      p: i => pt(s(i)[0]),                              // the pointer goes here when step i starts
      f: i => cur(s(i)[0], s(i)[1]) + pt(s(i)[0]),      // highlighted and pointed at
      d: i => at(s(i)[0] + (s(i)[1] - s(i)[0]) * .55),  // becomes true midway through step i
      e: i => at(s(i)[1]),                              // becomes true when step i ends
      st: i => at(s(i)[0]),                             // becomes true when step i starts
      t: (i, text, cls) => typ(s(i)[0] + (s(i)[1] - s(i)[0]) * .12, s(i)[0] + (s(i)[1] - s(i)[0]) * .8, text, cls),
      scr: (i, j) => cur(i <= 0 ? 0 : s(i)[0], j == null ? 9 : s(j)[1]),
      add: (i, c) => add(s(i)[0] + (s(i)[1] - s(i)[0]) * .6, c)
    };
  }
  const recPill = `<span class="rec-pill"><i></i>Recording</span>`;
  function browser(o, inner) {
    return `<div class="br"><div class="br-top"><span class="dots"><i></i><i></i><i></i></span><span class="br-tab">${esc(o.title)}</span><span class="br-url">${ic('lock')}${esc(o.url)}</span>${o.rec === false ? '' : recPill}</div><div class="br-page">${inner}</div></div>`;
  }
  /* A web application with a login, a form and a result. Skins: bank, hr, store. */
  A.web = (a, S) => {
    const h = H(S), L = a.login, F = a.form, RZ = a.res;
    const fld = f => `<label class="wf"${f.s != null ? h.c(f.s) : ''}><span>${esc(f.l)}</span><span class="in ${f.k === 'sel' ? 'sel' : ''}"${f.s != null ? h.p(f.s) : ''}>${f.s == null ? esc(f.v) : f.k === 'sel' ? `<span${h.d(f.s)} class="swap">${esc(f.v)}</span>` : h.t(f.s, f.v)}</span></label>`;
    const formEnd = RZ ? RZ.s - 1 : null, formStart = L ? L.s[2] + 1 : 0;
    const top = a.skin === 'hr'
      ? `<div class="w-side">${['Admin', 'PIM', 'Leave', 'Time', 'Recruitment', 'My Info'].map((x, i) => `<span class="${x === (a.navOn || 'PIM') ? 'on' : ''}"${a.menu && a.menu.label === x ? h.f(a.menu.s) : ''}>${esc(x)}</span>`).join('')}</div>`
      : `<div class="w-top"><b>${ic(a.skin === 'store' ? 'backpack' : 'shield')}${esc(a.brand)}</b>${(a.nav || []).map(x => `<span class="${a.menu && a.menu.label === x ? 'mn' : ''}"${a.menu && a.menu.label === x ? h.f(a.menu.s) + h.add(a.menu.s, 'on') : ''}>${esc(x)}</span>`).join('')}<span class="sp"></span><span class="usr"${L ? h.e(L.s[2]) : ''}>${ic('user')}${esc(a.user || 'John Smith')}</span></div>`;
    const login = L ? `<div class="w-scr w-login"${h.scr(0, L.s[2])}><div class="lg-card"><h5>${esc(a.loginTitle || 'Customer Login')}</h5>${fld({ l: 'Username', v: L.user, s: L.s[0] })}${fld({ l: 'Password', v: '••••••••', s: L.s[1] })}<span class="w-btn"${h.f(L.s[2])}>${esc(a.loginBtn || 'Log In')}</span></div><div class="lg-art"><b>${esc(a.tag || 'Banking, made simple.')}</b><span></span><span></span><span></span></div></div>` : '';
    const form = `<div class="w-scr w-form"${h.scr(formStart, formEnd)}><h5>${esc(F.title)}</h5>${F.note ? `<p class="w-note">${esc(F.note)}</p>` : ''}<div class="w-grid">${F.fields.map(fld).join('')}</div><div class="w-act">${F.btn2 ? `<span class="w-btn ghost">${esc(F.btn2)}</span>` : ''}<span class="w-btn"${h.f(F.btn.s)}>${esc(F.btn.t)}</span></div></div>`;
    const res = RZ ? `<div class="w-scr w-res"${h.scr(RZ.s)}><div class="okc">${ic('check')}</div><h5${h.f(RZ.s)}>${esc(RZ.title)}</h5><p>${esc(RZ.text)}</p>${RZ.kv ? `<dl>${RZ.kv.map(k => `<div><dt>${esc(k[0])}</dt><dd>${esc(k[1])}</dd></div>`).join('')}</dl>` : ''}</div>` : '';
    return browser({ title: a.brand, url: a.url, rec: a.rec }, `<div class="web sk-${a.skin || 'bank'}">${top}<div class="w-main">${login}${form}${res}</div></div>`);
  };
  /* a page whose button id changed after a release (self-healing locator) */
  A.dyn = (a, S) => {
    const h = H(S);
    return browser({ title: a.brand || 'Demo Store', url: a.url, rec: false }, `<div class="web sk-store"><div class="w-top"><b>${ic('backpack')}${esc(a.brand || 'Demo Store')}</b><span>Cart</span><span>Orders</span><span class="sp"></span></div><div class="w-main"><div class="w-scr w-form on" data-keep><h5>Review your order</h5><div class="ord"><span>Backpack × 1</span><b>29.99</b></div><div class="ord"><span>Delivery</span><b>Free</b></div><div class="w-act"><span class="w-btn"${h.f(a.s)}>Place order</span></div>
      <div class="insp"><div><small>Before the release</small><code>&lt;button id="<s>placeOrder_a1f3</s>"&gt;</code></div><div${h.st(a.s)}><small>After the release</small><code>&lt;button id="<b>placeOrder_9c2e</b>"&gt;</code></div></div></div></div></div>`);
  };
  /* a phone running the Demo Store app. os: android | ios */
  A.phone = (a, S) => {
    const h = H(S), m = a.map, ios = a.os === 'ios';
    const tile = (n, p, s) => `<div class="p-tile"${s != null ? h.f(s) : ''}><i>${ic(n === 'Backpack' ? 'backpack' : n === 'Bike light' ? 'spark' : n === 'T-shirt' ? 'user' : 'star')}</i><b>${n}</b><span>${p}</span></div>`;
    const bar = (title, backTo) => ios ? `<div class="p-bar"><span class="bk">${backTo ? ic('back') + esc(backTo) : ''}</span><span class="sp"></span><span class="crt"${m.cart != null ? h.f(m.cart) : ''}>${ic('cart')}<u${h.e(m.add)}>1</u></span></div><div class="p-lt">${esc(title)}</div>` : `<div class="p-bar">${backTo ? ic('back') : ic('menu')}<b>${esc(title)}</b><span class="sp"></span><span class="crt"${m.cart != null ? h.f(m.cart) : ''}>${ic('cart')}<u${h.e(m.add)}>1</u></span></div>`;
    const scr = (i, j, inner) => `<div class="p-scr"${h.scr(i, j)}>${inner}</div>`;
    const dev = ios ? ['iPhone 15', 'iOS 18'] : ['Pixel 8', 'Android 15'];
    const el = (i, rows, last) => `<div class="el"${last ? h.scr(i) : h.c(i)}>${rows.map(r => `<div><span>${r[0]}</span><code>${esc(r[1])}</code></div>`).join('')}</div>`;
    return `<div class="phone-wrap"><div class="ph ${ios ? 'ios' : 'and'}"><div class="ph-s"><div class="p-status"><span>9:41</span><i class="isl"></i><span class="si">${ic('wifi')}<i class="bat"></i></span></div>
      <div class="p-app">
        ${scr(0, m.item, `${bar(ios ? 'Products' : 'Demo Store')}<div class="p-grid">${tile('Backpack', '29.99', m.item)}${tile('Bike light', '9.99')}${tile('T-shirt', '15.99')}${tile('Fleece jacket', '49.99')}</div>`)}
        ${scr(m.add, m.cart != null ? m.cart - 1 : m.add, `${bar('Backpack', 'Products')}<div class="p-hero">${ic('backpack')}</div><div class="p-info"><b>Backpack</b><span>29.99</span><p>Carry all the things. Fits a 15-inch laptop.</p><span class="p-btn"${h.f(m.add)}>Add to cart</span></div>`)}
        ${scr(m.cart != null ? m.cart : m.addr, m.place, `${bar('Checkout', 'Cart')}<div class="p-list"><div class="li"><i>${ic('backpack')}</i><span><b>Backpack</b><small>Qty 1</small></span><em>29.99</em></div><div class="hd">Deliver to</div><div class="li sel"${h.f(m.addr)}><i class="rd"${h.add(m.addr, 'on')}></i><span><b>Saved address</b><small>12 Demo Street, Bengaluru</small></span></div><div class="tot"><span>Total</span><b>29.99</b></div><span class="p-btn"${h.f(m.place)}>Place order</span></div>`)}
        ${scr(m.done, null, `<div class="p-done"><div class="okc">${ic('check')}</div><b${h.f(m.done)}>Checkout Complete</b><span>Thank you for your order</span><small>Order #DS-10482</small></div>`)}
      </div><div class="p-home"></div></div></div>
      <div class="dev"><div class="dv"><b>${dev[0]}</b><small>${dev[1]} · connected to the SimplifyQA agent</small>${recPill}</div>
        <div class="elc"><small>Element captured</small>
        ${el(m.item, ios ? [['name', 'Backpack'], ['type', 'XCUIElementTypeStaticText']] : [['text', 'Backpack'], ['class', 'android.widget.TextView']])}
        ${el(m.add, ios ? [['name', 'Add To Cart'], ['type', 'XCUIElementTypeButton']] : [['text', 'Add to cart'], ['class', 'android.widget.Button']])}
        ${m.cart != null ? el(m.cart, ios ? [['name', 'Cart'], ['type', 'XCUIElementTypeButton']] : [['content-desc', 'Cart'], ['class', 'android.widget.ImageView']]) : ''}
        ${el(m.addr, ios ? [['name', 'Saved address'], ['type', 'XCUIElementTypeCell']] : [['text', 'Saved address'], ['class', 'android.widget.RadioButton']])}
        ${el(m.place, ios ? [['name', 'Place Order'], ['type', 'XCUIElementTypeButton']] : [['text', 'Place order'], ['class', 'android.widget.Button']])}
        ${el(m.done, ios ? [['name', 'Checkout Complete'], ['type', 'XCUIElementTypeStaticText']] : [['text', 'Checkout Complete'], ['class', 'android.widget.TextView']], true)}
        </div></div></div>`;
  };
  /* a green screen: 20 rows by 80 columns, the way a terminal emulator shows it */
  A.term = (a, S) => {
    const h = H(S), sc = a.screens, sp = n => ' '.repeat(n);
    const fld = (w, step, text, cls = '') => `<span class="fld" style="width:${w}ch">${step == null ? esc(text || '') : h.t(step, text, cls)}</span>`;
    const W = x => `<b class="w">${x}</b>`, Bl = x => `<b class="b">${x}</b>`;
    const lines = {
      signon: f => ['', sp(35) + W('Sign On'),
        sp(40) + 'System  . . . . . :   ' + W('DEMOBANK'), sp(40) + 'Subsystem . . . . :   ' + W('QINTER'), sp(40) + 'Display . . . . . :   ' + W('QPADEV0012'), '',
        ' User  . . . . . . . . . . . . . .   ' + fld(10, f.user, 'QAUSER01'), ' Password  . . . . . . . . . . . .   ' + fld(10, f.pass, '********'),
        ' Program/procedure . . . . . . . .   ' + fld(10), ' Menu  . . . . . . . . . . . . . .   ' + fld(10), ' Current library . . . . . . . . .   ' + fld(10),
        '', '', '', '', '', '', '', '', sp(27) + Bl('(C) DEMO BANK TEST SYSTEM')],
      menu: f => [' ' + W('BACKOFF') + sp(20) + W('Demo Bank Back Office') + sp(11) + 'System:   ' + W('DEMOBANK'), ' Select one of the following:', '',
        '      ' + W('1.') + ' Customer enquiry', '      ' + W('2.') + ' Standing instructions', '      ' + W('3.') + ' Stop payment request', '      ' + W('4.') + ' Statement request', '      ' + W('5.') + ' Branch reports', '',
        '     ' + W('90.') + ' Sign off', '', '', '', '', '', '', ' Selection or command', ' ===> ' + fld(60, f.sel, f.sel == null ? '' : '2'), '', ' ' + Bl('F3=Exit   F4=Prompt   F9=Retrieve   F12=Cancel')],
      entry: f => [' ' + W('STI010') + sp(21) + W('Add Standing Instruction') + sp(9) + 'System:   ' + W('DEMOBANK'), '', ' Type values, press Enter.', '',
        '   Account number . . . . . . .   ' + fld(12, f.acct, '0011873344'), '   Beneficiary account  . . . .   ' + fld(12, f.ben, '0029914402'), '   Amount . . . . . . . . . . .   ' + fld(12, f.amt, '2500.00'),
        '   Frequency  . . . . . . . . .   ' + fld(12, f.freq, 'MONTHLY') + '      <b class="t">DAILY, WEEKLY, MONTHLY</b>', '   Start date . . . . . . . . .   ' + fld(12, null, '01/01/27'), '   Narration  . . . . . . . . .   ' + fld(24, null, 'RENT'),
        '', '', '', '', '', '', '', ' ' + Bl('F3=Exit   F5=Refresh   F12=Cancel'), '',
        f.msg != null ? ` <b class="w msg"${h.st(f.msg)}${pt(h.s(f.msg)[0])}>Standing instruction 000482 added.</b>` : ''],
      done: f => lines.entry({ msg: f.msg })
    };
    const body = sc.map(s => { const L = lines[s.id](s.f || {}); while (L.length < 20) L.push(''); return `<pre class="tn-p"${h.scr(s.from, s.to)}>${L.slice(0, 20).join('\n')}</pre>`; }).join('');
    return `<div class="tn"><div class="tn-bar"><i></i><span>Session A · TN3270 · demobank.host</span>${a.rec === false ? '' : recPill}</div><div class="tn-menu"><span>File</span><span>Edit</span><span>View</span><span>Communication</span><span>Actions</span><span>Window</span><span>Help</span></div><div class="tn-scr">${body}</div><div class="tn-oia"><span>MA</span><span>a</span><span class="sp"></span><span>DEMOBANK</span><span>24 x 80</span></div></div>`;
  };
  /* a Windows back-office application */
  A.desk = (a, S) => {
    const h = H(S), f = a.f || {};
    const tb = (l, v, s, k) => `<label class="wn-f"${s != null ? h.c(s) : ''}><span>${esc(l)}</span><span class="tb ${k || ''}"${s != null ? h.p(s) : ''}>${s == null ? esc(v) : k === 'cb' ? `<span${h.d(s)} class="swap">${esc(v)}</span>` : h.t(s, v)}</span></label>`;
    return `<div class="wn"><div class="wn-bar"><i class="ap"></i><span>Demo Bank Back Office</span><span class="sp"></span><u>–</u><u>□</u><u>✕</u></div><div class="wn-menu"><span>File</span><span>Edit</span><span>Customer</span><span>Reports</span><span>Help</span></div>
      <div class="wn-body"><div class="wn-tree"><b>Customers</b><span class="on">Maintenance</span><span>Limits</span><span>Mandates</span><b>Reports</b><span>Daily summary</span></div>
      <div class="wn-main"><div class="wn-tool"><span>New</span><span>Open</span><span>Find</span><span>Print</span><span class="sp"></span><span>User: qa.tester</span></div><fieldset><legend>Customer maintenance</legend>${tb('Customer ID', a.cust || 'C-204518', f.cust)}${tb('Name', 'Meera Nair', null)}${tb('Branch', 'Koramangala', f.branch, 'cb')}${tb('Daily transfer limit', '5000', f.limit)}</fieldset>
      <div class="wn-act"><span class="wn-btn ${a.changed ? 'chg' : ''}"${f.save != null ? h.f(f.save) : ''}${a.fail && f.save != null ? h.add(f.save, 'bad') : ''}>${a.changed ? 'Save record' : 'Save'}</span><span class="wn-btn">Cancel</span>${a.changed ? `<span class="wn-tip"${a.fail && f.save != null ? h.d(f.save) : ''}>${a.fail ? 'Test expects a button named “Save”' : 'Button renamed in the update'}</span>` : ''}</div>
      <div class="wn-stat"${f.msg != null ? h.st(f.msg) : ''}><span${f.msg != null ? pt(h.s(f.msg)[0]) : ''}>${a.fail ? '' : esc(a.msg || 'Record saved.')}</span></div></div></div></div>`;
  };
  /* SAP GUI */
  A.sap = (a, S) => {
    const h = H(S);
    const fld = f => `<div class="sap-f"${f.s != null ? h.c(f.s) : ''}><label>${esc(f.l)}</label><span class="sin" style="width:${f.w || 86}px"${f.s != null ? h.p(f.s) : ''}>${f.s != null ? h.t(f.s, f.v) : f.at != null ? `<span class="swap"${h.st(f.at)}>${esc(f.v)}</span>` : esc(f.v || '')}</span>${f.d ? `<em${f.s != null ? h.e(f.s) : ''}>${esc(f.d)}</em>` : ''}</div>`;
    const scr = s => `<div class="sap-scr"${h.scr(s.from, s.to)}><div class="sap-title">${esc(s.title)}</div>
        ${s.bar ? `<div class="sap-app">${s.bar.map(b => Array.isArray(b) ? `<span${h.f(b[1])}>${esc(b[0])}</span>` : `<span>${esc(b)}</span>`).join('')}</div>` : ''}
        <div class="sap-body"><div class="sap-cols"><div>${(s.fields || []).map(fld).join('')}</div>${s.fields2 ? `<div>${s.fields2.map(fld).join('')}</div>` : ''}</div>
        ${s.group ? `<div class="sap-g">${esc(s.group)}</div>` : ''}
        ${s.tabs ? `<div class="sap-tabs">${s.tabs.map((t, i) => `<span class="${i === 0 ? 'on' : ''}">${esc(t)}</span>`).join('')}</div>` : ''}
        ${s.sub ? `<div class="sap-cols sub"><div>${s.sub.slice(0, Math.ceil(s.sub.length / 2)).map(fld).join('')}</div><div>${s.sub.slice(Math.ceil(s.sub.length / 2)).map(fld).join('')}</div></div>` : ''}
        ${s.table ? `${s.table.title ? `<div class="sap-g">${esc(s.table.title)}</div>` : ''}<table class="sap-grid"><tr>${s.table.cols.map(c => `<th>${esc(c)}</th>`).join('')}</tr>${s.table.rows.map(r => `<tr>${r.map(c => `<td>${Array.isArray(c) ? `<span${h.f(c[1])}>${h.t(c[1], c[0])}</span>` : esc(c)}</td>`).join('')}</tr>`).join('')}<tr>${s.table.cols.map(() => '<td>&nbsp;</td>').join('')}</tr></table>` : ''}
        ${s.tree ? `<div class="sap-tree">${s.tree.map(t => `<div class="d${t[2] || 0}">${ic(t[2] ? 'doc' : 'file')}<span>${esc(t[0])}</span><b>${esc(t[1])}</b></div>`).join('')}</div>` : ''}
      </div><div class="sap-status">${s.status ? `<span class="msg"${h.st(s.status.s)}><i>${ic('check')}</i><span${pt(h.s(s.status.s)[0])}>${esc(s.status.t)}</span></span>` : '<span></span>'}<span class="sys">${esc(s.tcode || '')}</span><span class="sys">S4D (1) 100</span><span class="sys">INS</span></div></div>`;
    return `<div class="sap"><div class="sap-bar"><span>SAP Easy Access · Demo client</span><span class="sp"></span>${a.rec === false ? '' : recPill}<u>–</u><u>□</u><u>✕</u></div><div class="sap-menu">${(a.menu || ['Sales document', 'Edit', 'Goto', 'Extras', 'Environment', 'System', 'Help']).map(m => `<span>${m}</span>`).join('')}</div>
      <div class="sap-tool"><i class="ok">${ic('check')}</i><span class="cmd"${a.cmd ? h.f(a.cmd.s) : ''}>${a.cmd ? h.t(a.cmd.s, a.cmd.v) : esc(a.tcode || '')}</span><i class="sv"${a.saveS != null ? h.f(a.saveS) : ''}>${ic('down')}</i><i>${ic('back')}</i><i>${ic('x')}</i><i>${ic('search')}</i><i>${ic('gear')}</i></div>
      <div class="sap-view">${a.screens.map(scr).join('')}</div></div>`;
  };
  /* an API call: request, response, assertions */
  A.api = (a, S) => {
    const h = H(S), s = a.s ?? 0;
    return `<div class="api"><div class="api-req"${h.f(s)}><span class="mth ${a.method}">${a.method}</span><code>${esc(a.url)}</code><span class="snd"${h.add(s, 'press')}>Send</span></div><div class="api-tabs"><span>Params</span><span>Headers</span><span>Body</span><span class="on">Assertions <b>${a.asserts.length}</b></span></div>
      <div class="api-res"><div class="rh"><span>Response</span><span class="st"${h.e(s)}>${esc(a.status || '200 OK')}</span><span class="tm"${h.e(s)}>${esc(a.time || '182 ms')}</span></div><pre${h.e(s)}>${a.body.map(l => `<span class="${l[1] ? 'hi' : ''}">${esc(l[0])}</span>`).join('\n')}</pre></div>
      <div class="api-as">${a.asserts.map((x, i) => `<div${at(h.s(a.sv ?? s)[0] + (h.s(a.sv ?? s)[1] - h.s(a.sv ?? s)[0]) * (.3 + i * .2))}><i>${ic('check')}</i>${fmt(x)}</div>`).join('')}</div></div>`;
  };
  /* a database query and its result */
  A.db = (a, S) => {
    const h = H(S);
    return `<div class="dbw"><div class="db-top"><span class="cn"${a.sc != null ? h.f(a.sc) : ''}>${ic('db')}${esc(a.conn)}<u${a.sc != null ? h.e(a.sc) : ''}>Connected</u></span><span class="sp"></span><span class="run"${h.f(a.s)}>${ic('play')}Execute</span></div>
      <pre class="db-sql">${a.sql.map(l => `<span>${l}</span>`).join('\n')}</pre>
      <div class="db-res"${h.e(a.s)}><table><tr>${a.cols.map(c => `<th>${esc(c)}</th>`).join('')}</tr>${a.rows.map(r => `<tr>${r.map((c, ci) => `<td class="${a.hi === ci ? 'hi' : ''}"${a.hi === ci && a.sv != null ? h.f(a.sv) : ''}>${esc(c)}</td>`).join('')}</tr>`).join('')}</table><div class="ft">${a.rows.length} row${a.rows.length > 1 ? 's' : ''} · ${esc(a.time || '14 ms')}</div></div></div>`;
  };
  /* several applications, one after another, for a test that crosses technologies */
  A.multi = (a, S) => { const h = H(S); return `<div class="multi">${a.parts.map(p => `<div class="mpart"${h.scr(p.from, p.to)}><span class="mtag" style="--c:${p.c}">${esc(p.label)}</span>${A[p.app.kind](p.app, S)}</div>`).join('')}</div>`; };

  /* ---------- documents ---------- */
  function pdfDoc(d, T) {
    return `<div class="pdf"><div class="pdf-h"><img src="/stage/logo.png" alt="SimplifyQA"><span>${esc(d.kind || 'Execution report')}</span></div><h5>${esc(d.title)}</h5>
      <dl>${d.meta.map(m => `<div><dt>${esc(m[0])}</dt><dd>${m[2] ? `<span class="mask">${esc(m[1])}</span>` : esc(m[1])}</dd></div>`).join('')}</dl>
      ${d.rows ? `<table>${d.rows.map(r => `<tr${at(T.next())}><td>${fmt(r[0])}</td><td>${chip(r[1])}</td></tr>`).join('')}</table>` : ''}
      ${d.sign ? `<div class="pdf-sign"${at(T.next())}><svg viewBox="0 0 120 40"><path d="M6 30c8-18 14-26 17-24s-6 26 1 25 9-18 14-17 0 13 6 12 8-10 13-9 3 8 9 7 14-6 22-7 16 2 24 1" fill="none" stroke="#1a1a1f" stroke-width="1.6" stroke-linecap="round"/></svg><div><b>${esc(d.sign[0])}</b><small>${esc(d.sign[1])}</small></div></div>` : ''}
      ${d.note ? `<p class="pdf-note"${at(T.next())}>${fmt(d.note)}</p>` : ''}</div>`;
  }
  function mailDoc(d, T) {
    return `<div class="mailw"><div class="ml-h"><span class="av">${ic('mail')}</span><span><b>SimplifyQA notifications</b><small>to the QA team · 06:12</small></span></div><h5>${esc(d.subject)}</h5><p>${fmt(d.text)}</p>
      <div class="ml-t">${d.tiles.map(t => `<div class="${t[2] || ''}"${at(T.next())}><b>${esc(t[1])}</b><small>${esc(t[0])}</small></div>`).join('')}</div><span class="ml-btn"${add(T.next(), 'press')}>View report</span></div>`;
  }

  /* ---------- beats ---------- */
  const TECHNAME = { web: 'Web', android: 'Android', ios: 'iOS', desktop: 'Desktop', mainframe: 'Mainframe', sap: 'SAP', api: 'API', db: 'Database' };
  function buildBeat(beat, ctx) {
    const client = beat.client || ctx.client || 'Claude';
    if (beat.k === 'sq') {
      return twoPass(beat.a ?? .12, beat.b ?? .86, T => {
        const body = blocks(beat.body, T);
        const fl = (beat.float || []).map((f, i) => `<div class="float f${i}"${at(.9 + i * .03)}><small>${esc(f[0])}</small><b>${esc(f[1])}</b></div>`).join('');
        return `<div class="beat L-sq ${beat.wide ? 'wide' : ''}">${sqWin(beat.win, body)}${fl}</div>`;
      });
    }
    if (beat.k === 'ai') {
      return twoPass(beat.a ?? .04, beat.b ?? .88, T => {
        const parts = beat.chat.map(m => m.late ? null : chatMsg(m, T));
        const win = beat.win ? sqWin(beat.win, blocks(beat.body, T)) : '';
        beat.chat.forEach((m, i) => { if (m.late) parts[i] = chatMsg(m, T); });
        return `<div class="beat ${beat.win ? 'L-ai' : 'L-ai solo'}">${aiWin(client, parts.join(''))}${win}</div>`;
      });
    }
    if (beat.k === 'rec') {
      const st = beat.steps, from = beat.from || 0, n = st.length - from, hasP = !!beat.prompt;
      const s0 = hasP ? (beat.pstill ? .08 : .2) : .05, recEnd = beat.save === false && !beat.run ? .9 : beat.save === false ? .8 : .72;
      const W = (recEnd - s0) / Math.max(1, n);
      const S = st.map((_, i) => i < from ? [0, 0] : [s0 + (i - from) * W, s0 + (i - from + 1) * W]);
      const saveAt = beat.save === false ? null : .78, runA = beat.run ? (beat.save === false ? .82 : .85) : null, runB = .97;
      const techName = beat.techName || TECHNAME[beat.tech] || '';
      const tick = (a, b, cls, text) => `<div class="tk ${cls}"${cur(a, b)}><i></i><span>${text}</span></div>`;
      const ticker = hasP ? [
        beat.pstill ? '' : tick(.17, s0, 'w', 'Connecting to the SimplifyQA agent'),
        tick(s0, recEnd, 'rec', `Recording on ${esc(techName)}`),
        saveAt != null ? tick(recEnd, saveAt, 'w', `${st.length} steps captured. Review them, then click Save Testcase.`) : tick(recEnd, runA ?? 9, 'ok', esc(beat.capText || `${st.length} steps captured.`)),
        saveAt != null ? tick(saveAt, runA ?? 9, 'ok', `Saved to SimplifyQA as ${esc(beat.tc.id)}.`) : '',
        runA != null ? tick(runA, runB, 'w', esc(beat.runText || 'Running the test')) : '',
        runA != null ? tick(runB, 9, 'ok', esc(beat.doneText || 'Passed. The report is ready.')) : ''
      ].join('') : '';
      const pbar = hasP ? `<div class="pbar"><div class="pb-you"><small>You, in ${esc(client)}</small><p>${beat.pstill ? esc(beat.prompt) : typ(.02, .16, beat.prompt)}</p></div><div class="pb-ai"><small>${esc(client)} · SimplifyQA MCP</small><div class="tks">${ticker}</div></div></div>` : '';
      const app = A[beat.app.kind](beat.app, S);
      const cards = st.map((s, i) => {
        let attr = '', cls = '', res = '';
        if (beat.pre) {
          const u = S[i][1];
          if (beat.fail != null && i === beat.fail) { attr = adds([[u, 'fail']]); res = `<span class="res"${at(u)}>${chip('Failed', 'r')}</span>`; }
          else if (beat.fail != null && i > beat.fail) attr = adds([[S[beat.fail][1], 'skip']]);
          else if (beat.heal != null && i === beat.heal) { attr = adds([[S[i][0], 'run'], [u, 'heal']]); res = `<span class="res"${at(u)}>${chip('Self-healed', 'o')}</span>`; }
          else attr = adds([[S[i][0], 'run'], [u, 'pass']]);
        } else {
          const a = [];
          if (i >= from) { attr = at(S[i][0]); a.push([S[i][0], 'new']); } else cls = 'on';
          if (runA != null) a.push([runA + (runB - runA) * ((i + 1) / st.length), 'pass']);
          else if (beat.status) cls += ' ' + beat.status;
          attr += adds(a);
        }
        return stepCard(s, { attr, cls, n: i + 1, res });
      }).join('');
      const tcPane = sqWin({ noside: true, project: beat.project, crumb: 'User / Test Management / Test Case', id: beat.tc.id, idAt: saveAt ?? undefined, title: beat.tc.name, pillAt: runA != null ? ['Passed', runB] : beat.pre ? [beat.fail != null ? 'Failed' : 'Passed', .92] : null },
        `${stepHead(st.length, { btns: beat.pre ? [['Run', 'f', .03], 'Debug', 'Record'] : beat.save === false ? ['Run', 'Debug', 'Record'] : [['Save Testcase', 'f', saveAt], 'Run'] })}<div class="sq-steps">${cards}</div>`);
      return `<div class="beat L-rec ${hasP ? '' : 'nop'} t-${beat.app.kind}">${pbar}<div class="app" data-ptr><span class="cap">${esc(beat.appLabel || 'Your application')}</span>${app}<i class="ptr ${beat.app.kind === 'phone' ? 'touch' : ''} ${beat.app.kind === 'term' || beat.app.kind === 'api' || beat.app.kind === 'db' ? 'none' : ''}"></i></div><div class="tcp"><span class="cap">SimplifyQA</span>${tcPane}</div></div>`;
    }
    if (beat.k === 'doc') {
      return twoPass(beat.a ?? .2, beat.b ?? .8, T => `<div class="beat L-doc">${beat.doc.type === 'mail' ? mailDoc(beat.doc, T) : pdfDoc(beat.doc, T)}${beat.side ? `<div class="docside">${beat.side.map(s => `<div${at(T.next())}>${ic(s[0])}<span>${fmt(s[1])}</span></div>`).join('')}</div>` : ''}</div>`);
    }
    return '<div class="beat"></div>';
  }

  export const KIT = { esc, fmt, ic, chip, buildBeat, sqWin, blocks, stepCard, stepHead, Alloc, twoPass, TECHNAME };
  export { esc, fmt, ic, chip, buildBeat, sqWin, blocks, stepCard, stepHead, TECHNAME };
