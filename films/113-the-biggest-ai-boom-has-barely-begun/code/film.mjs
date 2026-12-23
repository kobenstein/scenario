// Film 113 "The Biggest AI Boom Has Barely Begun" (The Good Takeoff) · one master timeline of SHOTS, each anchored on a ROW of docs/shots.md
// (row id = the sentence id of the timing file: H.01 … 1.01 … 2.01 … 3.01 … S.50, the clip slot C1, END). Engine and carriers = film #105's
// (= #102's). Plan: docs/MOTION.md · rows: docs/rows/p1-p4.txt → tools/shots113.py → docs/shots.md + data/rows.json · kit: lib/f113_kit.mjs.
// Timing: $TIMING, else audio/timing.json (the real VO, the audio agent writes it), else audio/timing.est.json (PROVISIONAL, tools/est_timing113.py).
// Scene files (one per build package part, all optional while the packages build): scenes/p1a.mjs p1b.mjs (P1 hook + station 1) · p2a p2b
// (P2) · p3a p3b (P3) · p4a p4b (P4) · clips113.mjs (C1). Each default-exports async (T, R) => [shots].
// A shot = { id (its first row), name ('P1.07', the MOTION.md shot), draw(ctx, t, s), pre (s before the row), out: carrier into the NEXT shot
//   { k: 'portal'|'pull'|'iris'|'slide'|'fn'|'cut', … } }. 'cut' only after the five mid-roll rows (docs/MOTION.md § mid-rolls).
import fs from 'node:fs';
import { Film } from './engine.mjs';
import { timing } from './lib/kit.mjs';
import { finish as edFinish } from './lib/f10_editorial.mjs';
import * as K from './lib/f113_kit.mjs';
import { drawHud } from './scenes/hud.mjs';
import { prepareClipFrames } from './scenes/clips113.mjs';
const HERE = new URL('.', import.meta.url).pathname;
export const TIMING = process.env.TIMING || [HERE + 'audio/timing.json', HERE + 'audio/timing.est.json'].find((f) => fs.existsSync(f));
export const CHUNKS = ['p1a', 'p1b', 'p2a', 'p2b', 'p3a', 'p3b', 'p4a', 'p4b', 'clips113'];
const ROWS_ALL = JSON.parse(fs.readFileSync(HERE + 'data/rows.json', 'utf8'));
export function rowTimes(T) {   // row id → start time
  const out = {};
  for (const r of ROWS_ALL) {
    const row = T.row(r.id), c = T.clip(r.id);
    if (row) out[r.id] = row.start; else if (c) out[r.id] = c.start; else if (r.id === 'END') out[r.id] = T.duration - 15;
    else throw new Error(`row ${r.id}: not in the timing file (re-run tools/shots113.py and check the script version)`);
  }
  return out;
}
export function cameraFloat(t) {   // the camera never stops: a slow breath over the whole picture (scenario-motion §6)
  const z = 1.046 + .012 * Math.sin(t * .31 + .7) + .004 * Math.sin(t * .83), w = t * .8 + .4 * Math.sin(t * .17);
  return { z, x: 21 * Math.cos(w), y: 12 * Math.sin(w), r: .0025 * Math.sin(t * .27 + 2) };
}
export async function build({ timingFile = TIMING } = {}) {
  const T = timing(timingFile);
  if (T.provisional) console.warn('[film] PROVISIONAL timing (audio/timing.est.json): picture timing is an estimate until the VO exists');
  const R = rowTimes(T);
  await K.loadPlate();
  let shots = [];
  for (const id of CHUNKS) {
    const f = new URL(`./scenes/${id}.mjs`, import.meta.url);
    if (!fs.existsSync(f)) continue;
    const mod = await import(f.href);
    for (const s of await mod.default(T, R)) if (s && R[s.id] != null) shots.push({ ...s, chunk: id });
  }
  // until the packages deliver: one holding shot on the leitbild from 0, so render/snap/seam work on an empty film
  if (!shots.some((s) => s.id === 'H.01')) shots.push({ id: 'H.01', name: 'stub', chunk: 'stub', draw: (ctx, t) => K.leitbild(ctx, t, { cam: { z: 1 + .004 * t }, wake: 1 }) });
  for (const s of shots) s.a = s.id === 'H.01' ? 0 : R[s.id] - (typeof s.pre === 'function' ? s.pre(R, T) : (s.pre ?? 0));
  shots.sort((p, q) => p.a - q.a);
  shots.forEach((s, i) => { s.b = shots[i + 1] ? shots[i + 1].a : T.duration; s.next = shots[i + 1] || null; s.i = i; });
  // helpers handed to every draw: s.a / s.b shot window · s.r('H.05') row start · s.e('H.05') row end (last word) · s.w('phrase') start of a
  // phrase (searched from the shot start on; nth = 1 for the second hit) · s.we(…) its end · s.T the timing object · s.R all row times
  const warned = new Set(); const safe = (f, ph, fb) => { try { return f(); } catch { if (!warned.has(ph)) { warned.add(ph); console.warn(`[film] phrase not found: "${ph}" (fallback)`); } return fb; } };
  const rowEnd = (id) => { const row = T.row(id); if (row) return row.end; const c = T.clip(id); if (c) return c.end; return R[id] + 2; };
  const helpers = (s) => ({ a: s.a, b: s.b, has: (id) => R[id] != null, r: (id) => { if (R[id] == null) throw new Error('unknown row ' + id); return R[id]; }, e: rowEnd,
    w: (ph, nth = 0, fb) => safe(() => T.G(ph, nth, s.a - 1.5), ph, fb ?? s.a + .35 * (s.b - s.a)), we: (ph, nth = 0, fb) => safe(() => T.GE(ph, nth, s.a - 1.5), ph, fb ?? s.a + .6 * (s.b - s.a)), T, R });
  for (const s of shots) s.h = helpers(s);
  const draw1 = (ctx, s, t) => { ctx.save(); s.draw(ctx, t, s.h); ctx.restore(); };
  function master(ctx, t) {
    let i = shots.findIndex((s) => t >= s.a && t < s.b); if (i < 0) i = t < 0 ? 0 : shots.length - 1;
    const s = shots[i], n = s.next;
    const outOf = (A) => (typeof A.out === 'function' ? A.out(A.next) : A.out) || { k: 'cut' };
    const tr = (A, B) => { const o = outOf(A), lead = o.lead ?? .4, dur = o.dur ?? .9, t0 = B.a - lead; return t >= t0 && t < t0 + dur && o.k !== 'cut' ? { o, u: (t - t0) / dur } : null; };
    let X = n && tr(s, n), A = s, B = n;
    if (!X && i > 0) { const p = shots[i - 1], Y = tr(p, s); if (Y) { X = Y; A = p; B = s; } }
    if (!X) { draw1(ctx, s, t); return s; }
    const dA = (c) => draw1(c, A, t), dB = (c) => draw1(c, B, t), o = X.o;
    const val = (v) => (typeof v === 'function' ? v(t, A.h) : v);
    if (o.k === 'portal') K.portal(ctx, X.u, val(o.win), dA, dB, o);
    else if (o.k === 'pull') K.pull(ctx, X.u, val(o.win), dA, dB, o);
    else if (o.k === 'iris') K.iris(ctx, X.u, val(o.c), dA, dB, o);
    else if (o.k === 'slide') K.slide(ctx, X.u, dA, dB, o);
    else if (o.k === 'fn') o.fn(ctx, X.u, dA, dB, t);
    else draw1(ctx, X.u < .5 ? A : B, t);
    return B;
  }
  const film = new Film([{ a: 0, b: T.duration, draw: (ctx, t) => { master(ctx, t); drawHud(ctx, t, T, R); }, print: K.PRINT95 }], { finish: (ctx, t) => edFinish(ctx, t, K.PRINT95), float: cameraFloat });
  film.T = T; film.R = R; film.list = shots;
  film.prepare = async (t) => prepareClipFrames(T, t);
  return film;
}
