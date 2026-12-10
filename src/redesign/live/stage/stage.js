/* stage.js: plays a scene. One clock per stage; every element's state is a function of that clock,
   so a scene can be paused, replayed or opened at any chapter. Nothing is recorded video. */
import { KIT } from './kit';
import { SCENES } from './scenes';

  const { ic, esc, buildBeat } = KIT;
  /* this module is also evaluated on the server when a page is pre-rendered, so nothing here may touch the browser at load */
  const REDUCED = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = x => Math.max(0, Math.min(1, x));
  const all = new Set();
  let looping = false, last = 0, TTS = null;

  function index(el) {
    const q = (sel, fn) => [...el.querySelectorAll(sel)].map(fn);
    const pair = v => v.split(',').map(Number);
    return {
      el,
      at: q('[data-at]', e => [e, +e.dataset.at]),
      off: q('[data-off]', e => [e, +e.dataset.off]),
      cur: q('[data-cur]', e => [e, ...pair(e.dataset.cur)]),
      typ: q('[data-type]', e => [e, ...pair(e.dataset.type), e.dataset.text]),
      w: q('[data-w]', e => [e, ...pair(e.dataset.w)]),
      add: q('[data-add]', e => [e, e.dataset.add.split(';').map(x => { const i = x.indexOf(','); return [+x.slice(0, i), x.slice(i + 1)]; })]),
      pts: q('[data-pt]', e => [e, +e.dataset.pt]).sort((a, b) => a[1] - b[1]),
      ptr: el.querySelector('.ptr'), box: el.querySelector('[data-ptr]'),
      scr: [...el.querySelectorAll('.tcp .sq-steps')]
    };
  }
  function apply(B, u) {
    for (const [e, t] of B.at) e.classList.toggle('on', u >= t);
    for (const [e, t] of B.off) e.classList.toggle('off', u >= t);
    for (const [e, a, b] of B.cur) e.classList.toggle('cur', u >= a && u < b);
    for (const [e, list] of B.add) for (const [t, c] of list) e.classList.toggle(c, u >= t);
    for (const [e, a, b, text] of B.typ) {
      const p = clamp((u - a) / (b - a)), n = Math.round(p * text.length);
      if (e._n !== n) { e._n = n; e.textContent = text.slice(0, n); }
      e.classList.toggle('typing', p > 0 && p < 1);
    }
    for (const [e, a, b, max] of B.w) e.style.width = (clamp((u - a) / (b - a)) * max) + '%';
    for (const s of B.scr) {           // keep the step being recorded or run in view
      if (s.scrollHeight <= s.clientHeight + 1) continue;
      let tgt = null; for (const k of s.children) if (k.classList.contains('run') || (k.dataset.at && k.classList.contains('on'))) tgt = k;
      const want = tgt ? Math.max(0, tgt.offsetTop - s.firstElementChild.offsetTop + tgt.offsetHeight - s.clientHeight + 10) : 0;
      if (Math.abs(s.scrollTop - want) > 1) s.scrollTop = want;
      s.classList.toggle('scrolled', want > 2);
    }
    if (B.ptr && B.box) {
      let target = null;
      for (const [e, t] of B.pts) { if (t > u) break; if (e.offsetParent !== null) target = e; }
      if (target) {
        const r = target.getBoundingClientRect(), br = B.box.getBoundingClientRect();
        B.ptr.style.transform = `translate(${(r.left - br.left + Math.min(r.width * .5, 70)).toFixed(1)}px,${(r.top - br.top + r.height * .55).toFixed(1)}px)`;
        B.ptr.classList.add('show');
      } else B.ptr.classList.remove('show');
    }
  }

  class Stage {
    constructor(root, opt = {}) {
      this.root = root; this.opt = opt; this.client = opt.client || 'Claude';
      this.t = 0; this.playing = !REDUCED; this.vis = false; this.seen = false; this.hold = 0; this.narr = false; this.speaking = false; this.cur = -1;
      root.classList.add('stage');
      root.innerHTML = `<div class="st-top"><button class="st-pp" type="button"></button><div class="st-rail" role="tablist" aria-label="Chapters"></div><span class="st-live"><i></i>Live scene</span><button class="st-nar" type="button" aria-pressed="false" hidden>${ic('volume')}<span>Narrate</span></button></div><div class="st-view"></div><div class="st-cap"><b></b><span></span><em>Demo data</em></div>`;
      const $ = s => root.querySelector(s);
      this.ui = { pp: $('.st-pp'), rail: $('.st-rail'), view: $('.st-view'), capB: $('.st-cap b'), capS: $('.st-cap span'), nar: $('.st-nar') };
      this.ui.pp.addEventListener('click', () => { if (this.t >= this.total - .01) { this.t = 0; this.hold = 0; this.play(true); } else this.play(!this.playing); });
      this.ui.rail.addEventListener('click', e => { const b = e.target.closest('.st-seg'); if (!b) return; this.goto(+b.dataset.i); });
      this.ui.nar.addEventListener('click', () => this.narrate(!this.narr));
      this.io = new IntersectionObserver(en => {
        this.vis = en[0].isIntersecting;
        if (this.vis && !this.seen) { this.seen = true; if (!REDUCED && this.opt.autoplay !== false) { this.t = 0; this.cur = -1; this.render(); this.btn(); } }
        if (!this.vis && this.narr) this.narrate(false);
      }, { threshold: .25 }); this.io.observe(root);
      if (typeof ResizeObserver === 'function') { this.ro = new ResizeObserver(() => { if (this.beats) this.render(); }); this.ro.observe(root); }   // positions depend on size
      all.add(this);
      root.__stage = this;   // a handle for automated tests and debugging: document.querySelector('.stage').__stage
      if (TTS) this.ui.nar.hidden = false;
      if (!looping) { looping = true; requestAnimationFrame(function loop(ts) { if (!all.size) { looping = false; return; } const dt = Math.min(ts - last, 100); last = ts; all.forEach(s => s.tick(dt)); requestAnimationFrame(loop); }); }
    }
    load(id, o = {}) {
      const sc = SCENES[id]; if (!sc || this.dead) return;
      this.id = id; this.sc = sc;
      this.root.style.setProperty('--tech', sc.color || '#B91D2D');
      this.ui.view.innerHTML = sc.beats.map(b => buildBeat(b, { client: this.client })).join('');
      this.beats = [...this.ui.view.children].map((el, i) => Object.assign(index(el), { d: sc.beats[i].d || 5, b: sc.beats[i] }));
      this.starts = []; let acc = 0; for (const B of this.beats) { this.starts.push(acc); acc += B.d; } this.total = acc;
      this.ui.rail.innerHTML = sc.beats.map((b, i) => `<button class="st-seg" type="button" role="tab" data-i="${i}" title="${esc(b.label)}"><span class="bar"><i></i></span><span class="lb">${esc(b.label)}</span></button>`).join('');
      this.segs = [...this.ui.rail.children];
      this.cur = -1; this.hold = 0; if (TTS) TTS.stop && this.narr && TTS.stop();
      this.speaking = false;
      this.t = o.t != null ? o.t : (this.seen && !REDUCED ? 0 : REDUCED ? this.starts[0] + this.beats[0].d - .01 : this.total - .01);
      if (o.play != null) this.playing = o.play;
      this.render(); this.btn();
      if (this.opt.onLoad) this.opt.onLoad(id, this);
    }
    /* release everything this stage holds; the page framework calls it when the stage leaves the page */
    destroy() { if (this.dead) return; if (this.narr) this.narrate(false); this.dead = true; all.delete(this); this.io.disconnect(); if (this.ro) this.ro.disconnect(); this.beats = null; this.root.innerHTML = ''; delete this.root.__stage; }
    setClient(c) { if (c === this.client) return; this.client = c; if (!this.id) return; const t = this.t; this.load(this.id, { t }); }
    btn() { const end = this.t >= this.total - .01; this.ui.pp.innerHTML = ic(end ? 'replay' : this.playing ? 'pause' : 'play'); this.ui.pp.setAttribute('aria-label', end ? 'Replay' : this.playing ? 'Pause' : 'Play'); }
    play(on) { this.playing = on; if (!on && this.narr && TTS) { try { TTS.pause && TTS.pause(); } catch (e) { } } if (on && this.narr && TTS) { try { TTS.resume && TTS.resume(); } catch (e) { } } this.btn(); }
    goto(i) { this.hold = 0; this.t = REDUCED && !this.playing ? this.starts[i] + this.beats[i].d - .01 : this.starts[i] + .001; this.cur = -1; this.render(); if (!REDUCED) this.play(true); else this.btn(); }
    where() { const t = Math.min(this.t, this.total - 1e-4); let i = this.beats.length - 1; while (i > 0 && this.starts[i] > t) i--; return [i, clamp((t - this.starts[i]) / this.beats[i].d)]; }
    render() {
      if (!this.beats) return;
      const [i, u] = this.where(), B = this.beats[i];
      if (i !== this.cur) {
        this.beats.forEach((x, j) => x.el.classList.toggle('show', j === i));
        this.cur = i;
        this.ui.capB.textContent = String(i + 1).padStart(2, '0') + ' ' + B.b.label;
        this.ui.capS.textContent = B.b.cap || '';
        this.segs.forEach((s, j) => { s.classList.toggle('cur', j === i); s.classList.toggle('done', j < i); s.setAttribute('aria-selected', j === i); });
        if (this.narr) this.say(B.b.cap);
      }
      apply(B, u);
      this.segs.forEach((s, j) => { s.firstChild.firstChild.style.width = (j < i ? 100 : j === i ? u * 100 : 0) + '%'; });
    }
    tick(dt) {
      if (!this.beats || !this.playing || !this.vis || document.hidden) return;
      if (this.hold > 0) { this.hold -= dt; if (this.hold <= 0) { if (this.narr) { this.narrate(false); this.playing = false; this.btn(); return; } if (this.opt.onEnd && this.opt.onEnd(this) === true) return; this.t = 0; this.cur = -1; this.render(); this.btn(); } return; }
      let nt = this.t + dt / 1000;
      if (this.narr && this.speaking) { const [i] = this.where(), end = this.starts[i] + this.beats[i].d - .02; if (nt > end) nt = Math.max(this.t, end); }
      this.t = nt;
      if (this.t >= this.total) { this.t = this.total; this.render(); this.hold = this.opt.hold ?? 2400; this.btn(); return; }
      this.render();
    }
    /* narration: the captions, spoken. Offered only where a voice is available. */
    narrate(on) {
      if (!TTS) return;
      this.narr = on; this.ui.nar.setAttribute('aria-pressed', on);
      if (on) { all.forEach(s => { if (s !== this && s.narr) s.narrate(false); }); const [i] = this.where(); this.hold = 0; this.t = this.starts[i] + .001; this.cur = -1; this.play(true); this.render(); }
      else { this.speaking = false; try { TTS.stop(); } catch (e) { } }
    }
    say(text) {
      if (!TTS || !text) return;
      this.speaking = true; const mine = this.cur;
      Promise.resolve().then(() => TTS.speak(text)).then(() => { if (this.cur === mine) this.speaking = false; }, e => { if (this.cur === mine) this.speaking = false; if (e && (e.code === 'not_granted' || e.code === 'viewer_stopped')) { this.narr = false; this.ui.nar.setAttribute('aria-pressed', false); if (e.code === 'not_granted') all.forEach(s => s.ui.nar.hidden = true); } });
    }
  }
  Stage.setVoice = t => { TTS = t; if (t) all.forEach(s => s.ui.nar.hidden = false); };
  Stage.all = all;

/* index and apply are also used on their own by small looping screens outside a stage (see Mini.tsx) */
export { Stage, index as indexBeat, apply as applyBeat };
export default Stage;
