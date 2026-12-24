// Film 111 "AI Insiders: 2027 Will Feel Like 10 Years" (The Good Takeoff) · one master timeline of SHOTS from the nine scene files of the
// three build packages (docs/BAUPAKETE.md), each shot anchored on a ROW of docs/shots.md (row id = sentence id of timing.json "lines",
// clip slots C1-C5, END). Engine, render and carriers = film 105's; kit: lib/f111_kit.mjs. Plan: docs/MOTION.md + docs/shots.md.
// Timing: $TIMING, else audio/timing.json (bash audio/rerun.sh rewrites it, also with the real clips), else /tmp/claude-0/f111/audio/out.
// Every anchor is a row id, never a second: when a real clip replaces a placeholder slot, every later shot moves with it.
// A shot = { id (its first row), draw(ctx, t, s), pre (s before the row), out: carrier into the NEXT shot { k: 'portal'|'pull'|'iris'|'slide'|'fn'|'cut', … } }.
import fs from 'node:fs';
import { Film } from './engine.mjs';
import { timing } from './lib/timing.mjs';
import { finish as edFinish } from './lib/f10_editorial.mjs';
import * as K from './lib/f111_kit.mjs';
import { drawHud } from './scenes/hud.mjs';
const HERE = new URL('.', import.meta.url).pathname;
export const TIMING = process.env.TIMING || [HERE + 'audio/timing.json', '/tmp/claude-0/f111/audio/out/timing.json'].find((f) => fs.existsSync(f));
export const CHUNKS = ['p1_hook', 'p1_k1', 'p1_k2', 'p2_k3', 'p2_k3b', 'p2_k4', 'p3_k5', 'p3_k5b', 'p3_s'];   // P1 · P2 · P3
const ROWS_ALL = JSON.parse(fs.readFileSync(HERE + 'data/rows.json', 'utf8'));
export function rowTimes(T) {
  const out = {};
  for (const r of ROWS_ALL) {
    const row = T.row(r.id), c = T.clip(r.id);
    if (row && row.kind !== 'end_screen') out[r.id] = row.start; else if (c) out[r.id] = c.start; else if (r.id === 'END') out[r.id] = row?.start ?? T.duration - 15;
    else throw new Error(`row ${r.id}: not in the timing file (re-run tools/shots111.py and check the script version)`);
  }
  return out;
}
export function cameraFloat(t) {   // the camera never stops: a slow breath over the whole picture
  const z = 1.046 + .012 * Math.sin(t * .31 + .7) + .004 * Math.sin(t * .83), w = t * .8 + .4 * Math.sin(t * .17);
  return { z, x: 21 * Math.cos(w), y: 12 * Math.sin(w), r: .0025 * Math.sin(t * .27 + 2) };
}
export async function build({ timingFile = TIMING, only = process.env.CHUNKS } = {}) {
  const T = timing(timingFile), R = rowTimes(T);
  let shots = [];
  for (const id of CHUNKS) {
    const f = new URL(`./scenes/${id}.mjs`, import.meta.url);
    if (!fs.existsSync(f)) continue;
    const mod = await import(f.href);
    for (const s of await mod.default(T, R)) if (s && R[s.id] != null) shots.push({ ...s, chunk: id });
  }
  for (const s of shots) s.a = s.id === 'H.01' ? 0 : R[s.id] - (typeof s.pre === 'function' ? s.pre(R, T) : (s.pre ?? 0));
  shots.sort((p, q) => p.a - q.a);
  shots.forEach((s, i) => { s.b = shots[i + 1] ? shots[i + 1].a : T.duration; s.next = shots[i + 1] || null; s.i = i; });
  // helpers for every draw: s.a / s.b shot window · s.r('H.05') row start · s.e('H.05') row end · s.w('phrase') start of a phrase (searched
  // from the shot start on; nth = 1 for the second hit) · s.we(…) its end · s.T timing · s.R all row times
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
    const dA = (c) => draw1(c, A, t), dB = (c) => draw1(c, B, t), o = X.o, val = (v) => (typeof v === 'function' ? v(t, A.h) : v);
    if (o.k === 'portal') K.portal(ctx, X.u, val(o.win), dA, dB, o);
    else if (o.k === 'pull') K.pull(ctx, X.u, val(o.win), dA, dB, o);
    else if (o.k === 'iris') K.iris(ctx, X.u, val(o.c), dA, dB, o);
    else if (o.k === 'slide') K.slide(ctx, X.u, dA, dB, o);
    else if (o.k === 'fn') o.fn(ctx, X.u, dA, dB, t);
    else draw1(ctx, X.u < .5 ? A : B, t);
    return B;
  }
  const film = new Film([{ a: 0, b: T.duration, draw: (ctx, t) => { master(ctx, t); drawHud(ctx, t, T, R); }, print: K.PRINT111 }], { finish: (ctx, t) => edFinish(ctx, t, K.PRINT111), float: cameraFloat });
  film.T = T; film.R = R; film.list = shots;
  film.prepare = async (t) => K.prepareClipFrames(T, t);
  return film;
}
