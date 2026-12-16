// Film 89 "Power in 2050 If We Get AI Right" (The Good Takeoff) · one master timeline of SHOTS (scenes/c01.mjs … c08.mjs), each anchored
// on a row of docs/shots.md (row id → sentence → its time in the VO). Engine = film #102's (= #103's = #95's). Plan: docs/MOTION.md +
// docs/shots.md (tools/shots89.py) · kit: lib/f89_kit.mjs (city, orb, tower, ropes, gate, papers) on lib/f102_kit.mjs + lib/f102_parts.mjs;
// the shared worlds: scenes/world89.mjs. Clip rows K1 / K4 / K6 / K5 anchor on the clip slots of the timing file (T.clip(id): kind 'clip', or
// 'ersatz' = a silent quote card of the clip's length): full-frame clip shots (scenes/clips89.mjs) that show the footage once its frames
// exist, else the quote card plate. Row times: the audio row list (timing.json "lines", one row per sentence), else a phrase search.
// A shot = { id (its first row), draw(ctx, t, s), out: carrier into the NEXT shot { k: 'portal'|'pull'|'iris'|'slide'|'fn'|'cut', … , lead, dur } }.
// The carrier runs from (next.a - lead) for dur seconds; both shots are drawn live (no frozen frames, no crossfades).
// Timing: $TIMING, else audio/timing.json (the real VO, owned by the audio agent), else data/provisional_timing.json.
// Anchors are row ids and phrases, never seconds.
import fs from 'node:fs';
import { Film } from './engine.mjs';
import { timing } from './lib/kit.mjs';
import { finish as edFinish } from './lib/f10_editorial.mjs';
import * as K from './lib/f89_kit.mjs';
import { drawHud } from './scenes/hud.mjs';
import { prepareClipFrames } from './scenes/clips89.mjs';
import { createCanvas } from '@napi-rs/canvas';
let SCR = null;
const HERE = new URL('.', import.meta.url).pathname;
const PROVISIONAL = HERE + 'data/provisional_timing.json';
const ok = (f) => { try { return fs.existsSync(f) && JSON.parse(fs.readFileSync(f, 'utf8')).words.some((w) => /^twenty$/i.test(w.w)); } catch { return false; } };
export const TIMING = process.env.TIMING || [HERE + 'audio/timing.json', PROVISIONAL].find(ok) || PROVISIONAL;
export const CHUNKS = ['c01', 'c02', 'c03', 'c04', 'c05', 'c06', 'c07', 'c08'];
const ROWS_ALL = JSON.parse(fs.readFileSync(HERE + 'data/rows.json', 'utf8'));
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
// row id → start time (row list of the timing file, else a sequential search like tools/shots89.py, so repeated phrases resolve in film order); optional rows may be missing
export function rowTimes(T) {
  const ws = T.words, out = {}; let after = -1;
  for (const r of ROWS_ALL) {
    const c = T.clip(r.id);
    if (c) { out[r.id] = c.start; after = c.end; continue; }
    const row = T.row(r.id);
    if (row) { out[r.id] = row.start; after = row.start; continue; }
    if (r.id === 'END') { out[r.id] = T.duration - 15; continue; }
    if (!r.phrase) { if (r.flag.includes('opt')) continue; throw new Error(`row ${r.id}: no clip slot in the timing file`); }
    const q = r.phrase.split(/\s+/).map(norm); let hit = null;
    for (let i = 0; i + q.length <= ws.length && hit == null; i++) {
      if (ws[i].s < after - 1e-3) continue;
      if (q.every((p, j) => (j < q.length - 1 ? norm(ws[i + j].w) === p : norm(ws[i + j].w).startsWith(p)))) hit = ws[i].s;
    }
    if (hit == null) { if (r.flag.includes('opt')) continue; throw new Error(`row ${r.id}: phrase not found "${r.phrase}" after ${after.toFixed(2)} (script changed? edit tools/shots89.py and re-run it)`); }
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
  // helpers handed to every draw: s.a / s.b shot window · s.r('H.05') row start · s.has('C3') row present? · s.w('kitchen') start of a phrase
  // (searched from the shot start on; nth = 1 for the second hit) · s.we(…) its end · s.T the timing object · s.R all row times
  const warned = new Set(); const safe = (f, ph, fb) => { try { return f(); } catch { if (!warned.has(ph)) { warned.add(ph); console.warn(`[film] phrase not found: "${ph}" (fallback)`); } return fb; } };
  // F89_WLOG=file: log where every s.w / s.we phrase lands (row + word), to catch a phrase that hits an earlier sentence
  const WLOG = process.env.F89_WLOG ? new Map() : null;
  const logW = (s, kind, ph, nth, v) => { if (!WLOG) return v; const k = `${s.id}|${kind}|${ph}|${nth}`; if (!WLOG.has(k)) { const w = T.words.find((x) => Math.abs(x.s - v) < 1e-6) || T.words.find((x) => Math.abs(x.e - v) < 1e-6); WLOG.set(k, { shot: s.id, kind, ph, nth, t: +v.toFixed(2), line: w ? w.line : null, word: w ? w.w : '(fallback)' }); } return v; };
  if (WLOG) process.on('exit', () => fs.writeFileSync(process.env.F89_WLOG, JSON.stringify([...WLOG.values()], null, 1)));
  const helpers = (s) => ({ a: s.a, b: s.b, has: (id) => R[id] != null, r: (id) => { if (R[id] == null) throw new Error('unknown row ' + id); return R[id]; }, w: (ph, nth = 0, fb) => logW(s, 'w', ph, nth, safe(() => T.G(ph, nth, s.a - 1.5), ph, fb ?? s.a + .35 * (s.b - s.a))), we: (ph, nth = 0, fb) => logW(s, 'we', ph, nth, safe(() => T.GE(ph, nth, s.a - 1.5), ph, fb ?? s.a + .6 * (s.b - s.a))), T, R });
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
    // anchors that a draw stores in a closure (e.g. c01 lastTag) would be one frame stale here (and wrong at a shard's first frame):
    // draw A once on a tiny scratch canvas first, so the closure holds this frame's value
    if (typeof o.win === 'function' || typeof o.c === 'function') { SCR = SCR || createCanvas(4, 4).getContext('2d'); draw1(SCR, A, t); }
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
