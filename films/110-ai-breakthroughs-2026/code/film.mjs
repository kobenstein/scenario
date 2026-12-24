// Film 110 "The 30 Biggest AI Breakthroughs of 2026" (The Good Takeoff) · one master timeline of SHOTS (scenes/*.mjs, list CHUNKS), each
// anchored on a row of docs/shots.md (row id → sentence → its time in the VO). Engine = film #115's (#103 ← #95). Plan: docs/MOTION.md +
// docs/shots.md (tools/shots110.py from audio/timing.json + docs/pictures.tsv) · kit: lib/f110_kit.mjs (on f103_kit → f95_kit → base_kit → f10_editorial).
// Clip rows: C3 (script clip, place 10) and the extra clips C1 C2 C4 … C8 anchor on the clip slots of the timing file (T.clip(id), kind
// 'clip'): full-frame clip shots (scenes/clips110.mjs). The audio agent keeps ONE variant: the clip (lead-in / einordnung take + clip) OR
// the ERSATZ take (C3: the narrator reads the quote, row C3e; the extra clips: nothing). Rows flagged 'opt' that are not in the timing are
// dropped, and so are the shots that start on them: both variants are built, the timing decides.
// A shot = { id (its first row), draw(ctx, t, s), out: carrier into the NEXT shot { k: 'portal'|'pull'|'iris'|'slide'|'fn'|'cut', … , lead, dur } }.
// The carrier runs from (next.a - lead) for dur seconds; both shots are drawn live (no frozen frames, no crossfades).
// Timing: $TIMING, else audio/timing.json (the real VO, owned by the audio agent), else data/provisional_timing.json.
// Anchors are row ids and phrases, never seconds.
import fs from 'node:fs';
import { Film } from './engine.mjs';
import { timing } from './lib/kit.mjs';
import { finish as edFinish } from './lib/f10_editorial.mjs';
import * as K from './lib/f110_kit.mjs';
import { drawHud } from './scenes/hud.mjs';
import { prepareClipFrames } from './scenes/clips110.mjs';
const HERE = new URL('.', import.meta.url).pathname;
const PROVISIONAL = HERE + 'data/provisional_timing.json';
const ok = (f) => { try { return fs.existsSync(f) && JSON.parse(fs.readFileSync(f, 'utf8')).words.some((w) => /^pompeii/i.test(w.w)); } catch { return false; } };
export const TIMING = process.env.TIMING || [HERE + 'audio/timing.json', PROVISIONAL].find(ok) || PROVISIONAL;
// scene files in film order (a missing file is skipped, so the film renders while the builders work): h = hook (motion director, probe) ·
// builder A: p30_25 p24_19 · builder B: p18_14 p13_11 az p10_09 · builder C: p08_05 p04_02 p01 close · clips110 = the clip shots
export const CHUNKS = ['h', 'p30_25', 'p24_19', 'p18_14', 'p13_11', 'az', 'p10_09', 'p08_05', 'p04_02', 'p01', 'close', 'clips110'];
const ROWS_ALL = JSON.parse(fs.readFileSync(HERE + 'data/rows.json', 'utf8'));
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
// row id → start time (sequential search like tools/shots103.py, so repeated phrases resolve in film order); optional rows may be missing
export function rowTimes(T) {
  const ws = T.words, out = {}; let after = -1;
  for (const r of ROWS_ALL) {
    const c = T.clip(r.id);
    if (c) { out[r.id] = c.start; after = c.end; continue; }
    if (r.id === 'END') { out[r.id] = T.duration - 15; continue; }
    if (!r.phrase) { if (r.flag.includes('opt')) continue; throw new Error(`row ${r.id}: no clip slot in the timing file`); }
    const q = r.phrase.split(/\s+/).map(norm); let hit = null;
    const opt = r.flag.includes('opt');   // an optional row (clip variant) is only accepted close to the row before it: a common phrase must not jump ahead
    for (let i = 0; i + q.length <= ws.length && hit == null; i++) {
      if (ws[i].s < after - 1e-3) continue;
      if (opt && ws[i].s > after + 40) break;
      if (q.every((p, j) => (j < q.length - 1 ? norm(ws[i + j].w) === p : norm(ws[i + j].w).startsWith(p)))) hit = ws[i].s;
    }
    if (hit == null) { if (r.flag.includes('opt')) continue; throw new Error(`row ${r.id}: phrase not found "${r.phrase}" after ${after.toFixed(2)} (script changed? re-run tools/shots110.py)`); }
    out[r.id] = hit; after = hit;
  }
  return out;
}
export function cameraFloat(t) {   // the camera never stops: a slow breath over the whole picture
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
    for (const s of await mod.default(T, R)) if (s && R[s.id] != null) shots.push({ ...s, chunk: id });
  }
  for (const s of shots) s.a = s.id === 'H.01' ? 0 : R[s.id] - (typeof s.pre === 'function' ? s.pre(R, T) : (s.pre ?? 0));
  shots.sort((p, q) => p.a - q.a);
  shots.forEach((s, i) => { s.b = shots[i + 1] ? shots[i + 1].a : T.duration; s.next = shots[i + 1] || null; s.i = i; });
  // helpers handed to every draw: s.a / s.b shot window · s.r('H.05') row start · s.has('K1e') row present? · s.w('kitchen') start of a phrase
  // (searched from the shot start on; nth = 1 for the second hit) · s.we(…) its end · s.T the timing object · s.R all row times
  const warned = new Set(); const safe = (f, ph, fb) => { try { return f(); } catch { if (!warned.has(ph)) { warned.add(ph); console.warn(`[film] phrase not found: "${ph}" (fallback)`); } return fb; } };
  const helpers = (s) => ({ a: s.a, b: s.b, has: (id) => R[id] != null, r: (id) => { if (R[id] == null) throw new Error('unknown row ' + id); return R[id]; }, w: (ph, nth = 0, fb) => safe(() => T.G(ph, nth, s.a - 1.5), ph, fb ?? s.a + .35 * (s.b - s.a)), we: (ph, nth = 0, fb) => safe(() => T.GE(ph, nth, s.a - 1.5), ph, fb ?? s.a + .6 * (s.b - s.a)), T, R });
  // a phrase the real VO spells differently must not kill a render: warn once, fall back to a point inside the shot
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
