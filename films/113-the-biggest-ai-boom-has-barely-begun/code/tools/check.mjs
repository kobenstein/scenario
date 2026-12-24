#!/usr/bin/env node
// tools/check.mjs · film 113 · finds what the eye misses in stills. Run it on your own rows after every round.
//   node tools/check.mjs jumps FROM TO [STEP=1]   something is there, gone or bigger in ONE frame: halves every frame interval until it is 0.1 ms short; what still differs then is a jump
//   node tools/check.mjs type  FROM TO [STEP=.4]  type in the subtitle band (below y 885) or cut by the edge of the picture, outside the carriers
//   node tools/check.mjs speed FROM TO [STEP=1]   ms per 1080p frame, the ten slowest moments (aim < 250)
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
  const diff = (a, b) => { let s = 0, n = 0, mx = 0, x0 = NX, y0 = NY, x1 = 0, y1 = 0; for (let k = 0; k < NX * NY; k++) { const q = Math.max(Math.abs(a[k * 3] - b[k * 3]), Math.abs(a[k * 3 + 1] - b[k * 3 + 1]), Math.abs(a[k * 3 + 2] - b[k * 3 + 2])); if (q > 5) { s += q - 5; n++; mx = Math.max(mx, q); const i = k % NX, j = (k / NX) | 0; x0 = Math.min(x0, i); x1 = Math.max(x1, i + 1); y0 = Math.min(y0, j); y1 = Math.max(y1, j + 1); } } return { s, n, mx, box: [x0 * Q, y0 * Q, x1 * Q, y1 * Q] }; };
  let last = null, hits = 0;
  for (let f = Math.round(A * 30); f < Math.round(B * 30); f += +(step || 1)) {
    let a = f / 30, b = (f + 1) / 30; if (cut(a, b)) { last = null; continue; } let Fa = last?.t === a ? last.d : await small(a), Fb = await small(b), m = diff(Fa, Fb); last = { t: b, d: Fb };
    for (let i = 0; i < 9 && m.n >= 2; i++) { const c = (a + b) / 2, Fc = await small(c), l = diff(Fa, Fc), r = diff(Fc, Fb); if (l.s >= r.s) { b = c; Fb = Fc; m = l; } else { a = c; Fa = Fc; m = r; } }
    // the film grain jumps 24 times a second everywhere: only a local change or a strong one is a jump
    if (m.n >= 2 && m.mx > 7) { hits++; console.log(`JUMP ${((a + b) / 2).toFixed(3)} s  ${name((a + b) / 2)}  box ${m.box.join(',')}  strength ${m.mx.toFixed(0)} on ${m.n} cells`); } if (f % 20 === 0) gc();
  }
  console.log(`${hits} jumps in ${A.toFixed(1)}–${B.toFixed(1)} s`);
} else if (mode === 'type') {
  const { createCanvas } = await import('@napi-rs/canvas'), proto = Object.getPrototypeOf(createCanvas(4, 4).getContext('2d')); let rec = null; const orig = proto.fillText;
  proto.fillText = function (s, x, y, ...r) { if (rec && String(s).trim().length > 1) { const m = this.getTransform(), fs = +((/([\d.]+)px/.exec(this.font) || [0, 24])[1]), w = (/Serif/.test(this.font) ? .42 : .58) * fs * String(s).length, P = [[x, y - .75 * fs], [x + w, y - .75 * fs], [x, y + .2 * fs], [x + w, y + .2 * fs]].map(([a, b]) => [m.a * a + m.c * b + m.e, m.b * a + m.d * b + m.f]), X = P.map((p) => p[0]), Y = P.map((p) => p[1]); rec.push({ s: String(s), x0: Math.min(...X), x1: Math.max(...X), y0: Math.min(...Y), y1: Math.max(...Y), a: this.globalAlpha, px: fs * Math.hypot(m.a, m.b) }); } return orig.call(this, s, x, y, ...r); };
  const hits = new Map(); let n = 0;
  for (let t = A; t < B; t += +(step || .4)) { if (carrier(t)) continue; rec = []; await film.prepare(t); film.frame(t); if (++n % 10 === 0) gc();
    for (const q of rec) { if (q.a < .25 || q.y0 > H || q.x0 > W || q.x1 < 0 || q.y1 < 0) continue; const why = q.y1 > 885 && q.y0 < 1000 ? 'BAND' : q.x0 < 0 || q.x1 > W || q.y0 < 0 ? 'EDGE' : q.px < 22 ? 'TINY' : null; if (!why) continue; const k = why + q.s, h = hits.get(k) || { why, ...q, t0: t, n: 0, row: name(t) }; h.t1 = t; h.n++; hits.set(k, h); } }
  for (const h of hits.values()) console.log(`${h.why} ${h.row} ${h.t0.toFixed(1)}–${h.t1.toFixed(1)} s  x ${h.x0.toFixed(0)}…${h.x1.toFixed(0)}  bottom ${h.y1.toFixed(0)}  ${h.px.toFixed(0)} px  "${h.s.slice(0, 50)}"`); console.log(`${hits.size} findings (type on props that is meant to be cut is fine: look at the frame)`);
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
