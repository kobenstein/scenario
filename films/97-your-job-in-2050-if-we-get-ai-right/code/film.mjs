// Film 97 "Your Job in 2050 If We Get AI Right" · one master timeline of SHOTS (scenes/c01.mjs … c10.mjs), each anchored on a row of
// docs/shots.md (row id → sentence → its time in the VO). Plan: docs/MOTION.md + docs/shots.md (tools/shots97.py) · kit: lib/f97_kit.mjs
// (gallery: tools/kit97.mjs) · builders: docs/BRIEF-builders.md. Clip rows (C3, C1, C6, C5) anchor on the clip slots of the timing file
// (T.clip(id)): real interview footage, one full-frame shot each (scenes/clips97.mjs).
// A shot = { id (its first row), pre (s before the row), draw(ctx, t, s), out: carrier into the NEXT shot { k: 'portal'|'pull'|'iris'|'slide'|'fn'|'cut', … , lead, dur } }.
// The carrier runs from (next.a - lead) for dur seconds; both shots are drawn live (no frozen frames, no crossfades).
//   portal: { win: [x,y,w,h] | (t, s) => rect }   push into a rect of A          pull: { win }   A shrinks into a rect of B
//   iris:   { c: [x,y,r0] | (t, s) => … }          B opens out of a round object  slide: { dir }  a light edge wipes B in
//   fn:     { fn(ctx, u, drawA, drawB, t, hA, hB) } anything else (morphFn, shrinkFn, lineOutFn, lineInFn, revealFn, panFn of the kit;
//           hA / hB = the helpers of both shots, so a carrier can aim at an object of either side)
//   cut:    hard cut (only the three mid-roll points, each with a form rhyme, REGELN §13.5)
// Timing: $TIMING, else audio/timing.json (the real VO, owned by the audio agent), else <ROOT>audio/timing.json, else
// data/provisional_timing.json; a file counts only if it is #97's (its words contain "timesheet"). Anchors are row ids and phrases, never seconds.
import fs from 'node:fs';
import { Film, W, H, drift } from './engine.mjs';
import { timing, ROOT } from './lib/kit.mjs';
import { finish as edFinish } from './lib/f10_editorial.mjs';
import * as K from './lib/f97_kit.mjs';
import { drawHud } from './scenes/hud.mjs';
import { prepareClipFrames } from './scenes/clips97.mjs';
export { ROOT };
const HERE = new URL('.', import.meta.url).pathname;
const PROVISIONAL = HERE + 'data/provisional_timing.json';
const ok = (f) => { try { return fs.existsSync(f) && JSON.parse(fs.readFileSync(f, 'utf8')).words.some((w) => /timesheet/i.test(w.w)); } catch { return false; } };
export const TIMING = process.env.TIMING || [HERE + 'audio/timing.json', ROOT + 'audio/timing.json', PROVISIONAL].find(ok) || PROVISIONAL;
export const CHUNKS = ['c01', 'c02', 'c03', 'c04', 'c05', 'c06', 'c07', 'c08', 'c09', 'c10'];
const ROWS_ALL = JSON.parse(fs.readFileSync(HERE + 'data/rows.json', 'utf8'));
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
// row id → start time (sequential search like tools/shots97.py, so repeated phrases resolve in film order)
export function rowTimes(T) {
  const ws = T.words, out = {}; let after = -1;
  for (const r of ROWS_ALL) {
    const c = T.clip(r.id) || T.quote(r.id);
    if (c) { out[r.id] = c.start; after = c.end; continue; }
    if (r.id === 'END') { out[r.id] = T.duration - 15; continue; }
    const q = r.phrase.split(/\s+/).map(norm); let hit = null;
    for (let i = 0; i + q.length <= ws.length && hit == null; i++) {
      if (ws[i].s < after - 1e-3) continue;
      if (q.every((p, j) => (j < q.length - 1 ? norm(ws[i + j].w) === p : norm(ws[i + j].w).startsWith(p)))) hit = ws[i].s;
    }
    if (hit == null) throw new Error(`row ${r.id}: phrase not found "${r.phrase}" after ${after.toFixed(2)} (script changed? edit tools/shots97.py and re-run it)`);
    out[r.id] = hit; after = hit;
  }
  return out;
}
export function cameraFloat(t) {   // the camera never stops: a slow breath over the whole picture
  // a slow ellipse (constant speed, the velocity is never zero) + a breathing zoom + a hint of roll
  const z = 1.046 + .012 * Math.sin(t * .31 + .7) + .004 * Math.sin(t * .83), w = t * .8 + .4 * Math.sin(t * .17);
  return { z, x: 21 * Math.cos(w), y: 12 * Math.sin(w), r: .0025 * Math.sin(t * .27 + 2) };
}
export async function build({ timingFile = TIMING } = {}) {
  const T = timing(timingFile);
  if (T.provisional) console.warn(`[film] PROVISIONAL timing (${timingFile})`);
  const R = rowTimes(T);
  let shots = [];
  for (const id of CHUNKS) {
    const f = new URL(`./scenes/${id}.mjs`, import.meta.url);
    if (!fs.existsSync(f)) continue;
    const mod = await import(f.href);
    for (const s of await mod.default(T, R)) shots.push(Object.assign(s, { chunk: id }));   // the same object: a carrier fn may read S2.h
  }
  for (const s of shots) { if (R[s.id] == null) throw new Error('unknown row ' + s.id); s.a = s.id === 'H.01' ? 0 : R[s.id] - (s.pre ?? 0); }
  shots.sort((p, q) => p.a - q.a);
  shots.forEach((s, i) => { s.b = shots[i + 1] ? shots[i + 1].a : T.duration; s.next = shots[i + 1] || null; s.i = i; });
  // helpers handed to every draw: s.a / s.b shot window · s.r('H.05') row start · s.w('kitchen') start of a phrase (searched from the shot
  // start on; nth = 1 for the second hit) · s.we(…) its end · s.T the timing object (s.T.quote('K4')) · s.R all row times
  const helpers = (s) => ({ a: s.a, b: s.b, r: (id) => { if (R[id] == null) throw new Error('unknown row ' + id); return R[id]; }, w: (ph, nth = 0) => T.G(ph, nth, s.a - 1.5), we: (ph, nth = 0) => T.GE(ph, nth, s.a - 1.5), T, R });
  for (const s of shots) s.h = helpers(s);
  const draw1 = (ctx, s, t) => { ctx.save(); s.draw(ctx, t, s.h); ctx.restore(); };
  function master(ctx, t) {
    let i = shots.findIndex((s) => t >= s.a && t < s.b); if (i < 0) i = t < 0 ? 0 : shots.length - 1;
    const s = shots[i], n = s.next;
    const tr = (A, B) => { const o = A.out || { k: 'cut' }, lead = o.lead ?? .4, dur = o.dur ?? .9, t0 = B.a - lead; return t >= t0 && t < t0 + dur && o.k !== 'cut' ? { o, u: (t - t0) / dur } : null; };
    let X = n && tr(s, n), A = s, B = n;
    if (!X && i > 0) { const p = shots[i - 1], Y = tr(p, s); if (Y) { X = Y; A = p; B = s; } }
    if (!X) { draw1(ctx, s, t); return s; }
    const dA = (c) => draw1(c, A, t), dB = (c) => draw1(c, B, t), o = X.o;
    const val = (v) => (typeof v === 'function' ? v(t, A.h) : v);   // rects / centres may be computed from shot A at this frame
    if (o.k === 'portal') K.portal(ctx, X.u, val(o.win), dA, dB, o);
    else if (o.k === 'pull') K.pull(ctx, X.u, val(o.win), dA, dB, o);
    else if (o.k === 'iris') K.iris(ctx, X.u, val(o.c), dA, dB, o);
    else if (o.k === 'slide') K.slide(ctx, X.u, dA, dB, o);
    else if (o.k === 'fn') o.fn(ctx, X.u, dA, dB, t, A.h, B.h);
    else draw1(ctx, X.u < .5 ? A : B, t);
    return B;
  }
  const film = new Film([{ a: 0, b: T.duration, draw: (ctx, t) => { master(ctx, t); drawHud(ctx, t, T, R); }, print: K.PRINT97 }], { finish: (ctx, t) => edFinish(ctx, t, K.PRINT97), float: cameraFloat });
  film.T = T; film.R = R; film.list = shots;
  film.prepare = async (t) => prepareClipFrames(T, t);   // the clip frames (scenes/clips97.mjs) are loaded before each synchronous frame
  return film;
}
