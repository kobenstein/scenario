#!/usr/bin/env node
// tools/check.mjs · film 113 · finds what the eye misses in stills. Run it on your own rows after every round.
//   node tools/check.mjs jumps FROM TO            about 10 s per second of film. Something is there, gone or bigger in ONE frame: takes every frame interval that stands out against its neighbours, halves it until it is 0.1 ms short; what still differs then is a jump
//   node tools/check.mjs type  FROM TO [STEP=.4]  type in the subtitle band (below y 885) or cut by the edge of the picture, outside the carriers
//   node tools/check.mjs speed FROM TO [STEP=1]   ms per 1080p frame, the ten slowest moments (aim < 250)
//   node tools/check.mjs tempo FROM TO             pictures per section, how long each one stands without a transition (film 123: 4.0 s per picture, 3.2 s free, hardly any below 1.5 s)
//   node tools/check.mjs memory FROM TO [STEP=.2]  frames that need more than half a gigabyte for themselves. Cause so far: a scratch canvas drawn in strips without freeze(), every strip copies all its pixels
// FROM/TO: seconds or a sentence id (H.05). Wanted cuts ({k: 'cut'}) are skipped by jumps.
import { W, H } from '../engine.mjs';
import { build } from '../film.mjs';
const [mode, from, to, step] = process.argv.slice(2), film = await build(), { R } = film.T, at = (s) => (R[s] != null ? (s === 'H.01' ? 0 : R[s]) : +s), A = at(from), B = at(to);
const gc = global.gc || (await import('node:v8')).setFlagsFromString('--expose_gc') || (await import('node:vm')).runInNewContext('gc');
const carrier = (t, pad = .15) => film.shots.some((s) => s.tr && t > s.tr.t0 - pad && t < s.tr.t1 + pad), cut = (a, b) => film.shots.some((s) => s.next && !s.tr && a < s.b + 1e-4 && b >= s.b - 1e-4);
const name = (t) => { const { s, A: tr } = film.live(t); return tr ? `${tr.id}>${tr.next.id}` : s.id; };

if (mode === 'jumps') {
  const Q = 24, NX = W / Q, NY = H / Q;
  const small = async (t) => { await film.prepare(t); const d = film.frame(t).data(), o = new Float32Array(NX * NY * 3); for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { let r = 0, g = 0, b = 0; for (let y = 1; y < Q; y += 3) { let p = ((j * Q + y) * W + i * Q + 1) * 4; for (let x = 1; x < Q; x += 3, p += 12) { r += d[p]; g += d[p + 1]; b += d[p + 2]; } } const k = (j * NX + i) * 3; o[k] = r / 64; o[k + 1] = g / 64; o[k + 2] = b / 64; } return o; };
  // every frame once. A cell is worth a closer look when it changes far more in one interval than it and its neighbours do before and after; it stays in the race
  // only while the shorter and shorter interval keeps that change (a movement gets smaller with every halving, a jump does not)
  const same = (a, b) => { const o = new Float32Array(NX * NY); for (let k = 0; k < o.length; k++) o[k] = Math.max(Math.abs(a[k * 3] - b[k * 3]), Math.abs(a[k * 3 + 1] - b[k * 3 + 1]), Math.abs(a[k * 3 + 2] - b[k * 3 + 2])); return o; };
  const near = (p, k) => { if (!p) return 0; const i = k % NX, j = (k / NX) | 0; let m = 0; for (let y = Math.max(0, j - 1); y <= Math.min(NY - 1, j + 1); y++) for (let x = Math.max(0, i - 1); x <= Math.min(NX - 1, i + 1); x++) m = Math.max(m, p[y * NX + x]); return m; };
  const f0 = Math.round(A * 30), f1 = Math.round(B * 30), pic = new Map(), step1 = new Map(); let hits = 0;
  const get = async (f) => { if (!pic.has(f)) pic.set(f, await small(f / 30)); return pic.get(f); };
  const change = async (f) => { if (f < f0 || f >= f1 || cut(f / 30, (f + 1) / 30)) return null; if (!step1.has(f)) step1.set(f, same(await get(f), await get(f + 1))); return step1.get(f); };
  for (let f = f0; f < f1; f++) {
    const p = await change(f - 1), q = await change(f), r = await change(f + 1); let cells = []; if (q) for (let k = 0; k < q.length; k++) if (q[k] > 6 && q[k] > 1.8 * near(p, k) && q[k] > 1.8 * near(r, k)) cells.push(k);
    let a = f / 30, b = (f + 1) / 30, Fa = pic.get(f), Fb = pic.get(f + 1), m = null;
    for (let i = 0; i < 8 && cells.length >= 2; i++) {
      const c = (a + b) / 2, Fc = await small(c), l = same(Fa, Fc), h = same(Fc, Fb), keep = (d) => cells.filter((k) => d[k] > .6 * q[k]), L = keep(l), R = keep(h);
      if (L.length >= R.length) { b = c; Fb = Fc; m = l; cells = L; } else { a = c; Fa = Fc; m = h; cells = R; }
    }
    if (cells.length >= 2) { const X = cells.map((k) => k % NX), Y = cells.map((k) => (k / NX) | 0), top = Math.max(...cells.map((k) => m[k])); if (top > 7) { hits++; console.log(`JUMP ${((a + b) / 2).toFixed(3)} s  ${name((a + b) / 2)}  box ${Math.min(...X) * Q},${Math.min(...Y) * Q},${(Math.max(...X) + 1) * Q},${(Math.max(...Y) + 1) * Q}  strength ${top.toFixed(0)} on ${cells.length} cells`); } }
    pic.delete(f - 1); step1.delete(f - 2); if (f % 10 === 0) gc();
  }
  console.log(`${hits} jumps in ${A.toFixed(1)}–${B.toFixed(1)} s`);
} else if (mode === 'type') {
  const { createCanvas } = await import('@napi-rs/canvas'), proto = Object.getPrototypeOf(createCanvas(4, 4).getContext('2d')); let rec = null; const orig = proto.fillText;
  proto.fillText = function (s, x, y, ...r) { if (rec && String(s).trim().length > 1) { const m = this.getTransform(), fs = +((/([\d.]+)px/.exec(this.font) || [0, 24])[1]), w = (/Serif/.test(this.font) ? .42 : .58) * fs * String(s).length, P = [[x, y - .75 * fs], [x + w, y - .75 * fs], [x, y + .2 * fs], [x + w, y + .2 * fs]].map(([a, b]) => [m.a * a + m.c * b + m.e, m.b * a + m.d * b + m.f]), X = P.map((p) => p[0]), Y = P.map((p) => p[1]); rec.push({ s: String(s), x0: Math.min(...X), x1: Math.max(...X), y0: Math.min(...Y), y1: Math.max(...Y), a: this.globalAlpha, px: fs * Math.hypot(m.a, m.b) }); } return orig.call(this, s, x, y, ...r); };
  const hits = new Map(); let n = 0;
  for (let t = A; t < B; t += +(step || .4)) { if (carrier(t)) continue; rec = []; await film.prepare(t); film.frame(t); if (++n % 10 === 0) gc();
    for (const q of rec) { if (q.a < .25 || q.y0 > H || q.x0 > W || q.x1 < 0 || q.y1 < 0) continue; const why = q.y1 > 885 && q.y0 < 1000 ? 'BAND' : q.x0 < 0 || q.x1 > W || q.y0 < 0 ? 'EDGE' : q.px < 22 ? 'TINY' : null; if (!why) continue; const k = why + q.s, h = hits.get(k) || { why, ...q, t0: t, n: 0, row: name(t) }; h.t1 = t; h.n++; hits.set(k, h); } }
  for (const h of hits.values()) console.log(`${h.why} ${h.row} ${h.t0.toFixed(1)}–${h.t1.toFixed(1)} s  x ${h.x0.toFixed(0)}…${h.x1.toFixed(0)}  bottom ${h.y1.toFixed(0)}  ${h.px.toFixed(0)} px  "${h.s.slice(0, 50)}"`); console.log(`${hits.size} findings (type on props that is meant to be cut is fine: look at the frame)`);
} else if (mode === 'tempo') {
  const L = film.shots.filter((s) => s.a >= A - .01 && s.a < B), before = (s) => film.shots[film.shots.indexOf(s) - 1]?.tr, free = L.map((s) => (s.tr ? s.tr.t0 : s.b) - (before(s) ? before(s).t1 : s.a)), mid = (q) => [...q].sort((a, b) => a - b)[q.length >> 1].toFixed(1), trs = L.filter((s) => s.tr).map((s) => s.tr.t1 - s.tr.t0);
  console.log(`${L.length} pictures · ${((L.at(-1).b - L[0].a) / L.length).toFixed(1)} s each · free ${mid(free)} s (median) · ${trs.length} transitions, ${mid(trs)} s (median)`);
  L.forEach((s, i) => { if (free[i] < 1.5) console.log(`SHORT ${s.a.toFixed(1)} s  ${s.id}  ${free[i].toFixed(1)} s free, ${(s.b - s.a).toFixed(1)} s long`); });
} else if (mode === 'memory') {
  const { default: fs } = await import('node:fs'), rss = () => process.memoryUsage.rss() / 1e9, top = () => +/VmHWM:\s+(\d+)/.exec(fs.readFileSync('/proc/self/status', 'utf8'))[1] / 1e6; let hits = 0;
  for (let t = A; t < B; t += +(step || .2)) {
    await film.prepare(t); gc(); await new Promise(setImmediate); fs.writeFileSync('/proc/self/clear_refs', '5'); const before = rss(); film.frame(t).getContext('2d').getImageData(0, 0, 1, 1); const need = top() - before;      // clear_refs 5 = start a new high-water mark
    if (need > .5) { hits++; console.log(`MEMORY ${t.toFixed(2)} s  ${name(t)}  ${need.toFixed(1)} GB for one frame`); }
  }
  console.log(`${hits} hungry frames in ${A.toFixed(1)}–${B.toFixed(1)} s`);
} else {
  const L = []; for (let t = A; t < B; t += +(step || 1)) { await film.prepare(t); const t0 = performance.now(); film.frame(t); L.push([performance.now() - t0, t, name(t)]); if (L.length % 10 === 0) gc(); }
  L.sort((p, q) => q[0] - p[0]); console.log(`median ${L[L.length >> 1][0].toFixed(0)} ms · ` + L.slice(0, 10).map((l) => `${l[0].toFixed(0)} ms ${l[2]} ${l[1].toFixed(1)}`).join(' · '));
}
