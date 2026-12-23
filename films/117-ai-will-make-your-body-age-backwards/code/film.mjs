// Film 117 "AI Will Make Your Body Age Backwards" (The Good Takeoff) · one master timeline of SHOTS (scenes/c01.mjs … c16.mjs + the clip
// shots of scenes/clips117.mjs), each anchored on a ROW of docs/shots.md (row id = sentence id of tools/shots117.py: H.01 … S.58, clip rows
// C7 C4 C3 C6 C14, END = start of the 15-s end screen). Engine and carriers = film #105's. Plan: docs/MOTION.md · kit: lib/f117_kit.mjs.
// Timing: $TIMING, else audio/timing.json (the real VO of the audio agent), else /tmp/claude-0/f117/audio/out/timing.json, else the
// ESTIMATE data/timing-est.json (150 wpm, silent clip slots). Row times come from data/rows.json, which tools/shots117.py writes FROM THAT
// SAME timing file: after every new timing.json run `python3 tools/shots117.py` (film.mjs warns when rows.json is older than the timing).
// Every anchor is a row id or a phrase (s.w), never a second: when the real VO or a real clip cut arrives, every shot moves with it.
// A shot = { id (its first row), draw(ctx, t, s), pre (s before the row, number or (R, T) => s), out: carrier into the NEXT shot
//   { k: 'portal'|'pull'|'iris'|'slide'|'fn'|'cut', lead, dur, … } }. Mid-roll shots: pre = R[id] − T.MR(i) (the hard cut lands on the studio time).
import fs from 'node:fs';
import { Film } from './engine.mjs';
import { timing } from './lib/kit.mjs';
import { finish as edFinish } from './lib/f10_editorial.mjs';
import * as K from './lib/f117_kit.mjs';
import { drawHud } from './scenes/hud.mjs';
import { prepareClipFrames } from './scenes/clips117.mjs';
const HERE = new URL('.', import.meta.url).pathname;
export const TIMING = process.env.TIMING || [HERE + 'audio/timing.json', '/tmp/claude-0/f117/audio/out/timing.json', HERE + 'data/timing-est.json'].find((f) => fs.existsSync(f));
export const CHUNKS = ['c01', 'c02', 'c03', 'c04', 'c05', 'c06', 'c07', 'c08', 'c09', 'c10', 'c11', 'c12', 'c13', 'c14', 'c15', 'c16', 'clips117'];
const ROWS_FILE = HERE + 'data/rows.json';
export const ROWS = JSON.parse(fs.readFileSync(ROWS_FILE, 'utf8'));
// row id → start time (rows.json, written from the same timing file) · END = the end screen
export function rowTimes(T, TM) {
  const out = {};
  for (const r of ROWS) { const c = T.clip(r.id); out[r.id] = c && !T.provisional ? c.start : r.start; }
  out.END = TM.end_screen?.start ?? T.duration - 15;
  return out;
}
export function cameraFloat(t) {   // the camera never stops: a slow breath over the whole picture
  const z = 1.046 + .012 * Math.sin(t * .31 + .7) + .004 * Math.sin(t * .83), w = t * .8 + .4 * Math.sin(t * .17);
  return { z, x: 21 * Math.cos(w), y: 12 * Math.sin(w), r: .0025 * Math.sin(t * .27 + 2) };
}
export async function build({ timingFile = TIMING, only = process.env.CHUNK } = {}) {
  const TM = JSON.parse(fs.readFileSync(timingFile, 'utf8'));
  if (!TM.sections) TM.sections = { all: { start: 0, end: TM.duration, sec: 'H' } };
  const T = timing(timingFile);
  if (fs.statSync(timingFile).mtimeMs > fs.statSync(ROWS_FILE).mtimeMs + 1000) console.warn(`[film] ${timingFile} is newer than data/rows.json: run python3 tools/shots117.py`);
  if (T.provisional) console.warn('[film] timing = ESTIMATE (data/timing-est.json): times move when the real VO arrives');
  const R = rowTimes(T, TM);
  const rowById = Object.fromEntries(ROWS.map((r) => [r.id, r]));
  await K.loadPlate();
  let shots = [];
  for (const id of CHUNKS) {
    if (only && id !== 'clips117' && !only.split(',').includes(id)) continue;
    const f = new URL(`./scenes/${id}.mjs`, import.meta.url);
    if (!fs.existsSync(f)) continue;
    const mod = await import(f.href);
    for (const s of await mod.default(T, R)) if (s && R[s.id] != null) shots.push({ ...s, chunk: id });
  }
  const nStub = shots.filter((s) => s.stub).length; if (nStub) console.warn(`[film] ${nStub} storyboard stub shots left (${[...new Set(shots.filter((s) => s.stub).map((s) => s.chunk))].join(' ')})`);
  for (const s of shots) s.a = s.id === 'H.01' ? 0 : R[s.id] - (typeof s.pre === 'function' ? s.pre(R, T) : (s.pre ?? 0));
  shots.sort((p, q) => p.a - q.a);
  shots.forEach((s, i) => { s.b = shots[i + 1] ? shots[i + 1].a : T.duration; s.next = shots[i + 1] || null; s.i = i; });
  // helpers handed to every draw: s.a / s.b shot window · s.r('H.05') row start · s.e('H.05') row end · s.w('phrase') start of a phrase
  // (searched from the shot start on; nth = 1 for the second hit) · s.we(…) its end · s.row(id) the row (text, picture) · s.T · s.R
  const warned = new Set(); const safe = (f, ph, fb) => { try { return f(); } catch { if (!warned.has(ph)) { warned.add(ph); console.warn(`[film] phrase not found: "${ph}" (fallback)`); } return fb; } };
  const rowEnd = (id) => { const c = T.clip(id); if (c) return c.end; const r = rowById[id]; return r ? r.start + r.dur : R[id] + 2; };
  const helpers = (s) => ({ a: s.a, b: s.b, has: (id) => R[id] != null, r: (id) => { if (R[id] == null) throw new Error('unknown row ' + id); return R[id]; }, e: rowEnd, row: (id) => rowById[id],
    w: (ph, nth = 0, fb) => safe(() => T.G(ph, nth, s.a - 1.5), ph, fb ?? s.a + .35 * (s.b - s.a)), we: (ph, nth = 0, fb) => safe(() => T.GE(ph, nth, s.a - 1.5), ph, fb ?? s.a + .6 * (s.b - s.a)), T, R });
  for (const s of shots) s.h = helpers(s);
  const draw1 = (ctx, s, t) => { ctx.save(); s.draw(ctx, t, s.h); ctx.restore(); };
  function master(ctx, t) {
    if (!shots.length) { K.storyCard(ctx, t, { id: '—', text: 'no shots' }); return null; }
    let i = shots.findIndex((s) => t >= s.a && t < s.b); if (i < 0) i = t < 0 ? 0 : shots.length - 1;
    const s = shots[i], n = s.next;
    const outOf = (A) => (typeof A.out === 'function' ? A.out(A.next) : A.out) || { k: 'cut' };
    const tr = (A, Bs) => { const o = outOf(A), lead = o.lead ?? .4, dur = o.dur ?? .9, t0 = Bs.a - lead; return t >= t0 && t < t0 + dur && o.k !== 'cut' ? { o, u: (t - t0) / dur } : null; };
    let X = n && tr(s, n), A = s, Bs = n;
    if (!X && i > 0) { const p = shots[i - 1], Y = tr(p, s); if (Y) { X = Y; A = p; Bs = s; } }
    if (!X) { draw1(ctx, s, t); return s; }
    const dA = (c) => draw1(c, A, t), dB = (c) => draw1(c, Bs, t), o = X.o;
    const val = (v) => (typeof v === 'function' ? v(t, A.h) : v);
    if (o.k === 'portal') K.portal(ctx, X.u, val(o.win), dA, dB, o);
    else if (o.k === 'pull') K.pull(ctx, X.u, val(o.win), dA, dB, o);
    else if (o.k === 'iris') K.iris(ctx, X.u, val(o.c), dA, dB, o);
    else if (o.k === 'slide') K.slide(ctx, X.u, dA, dB, o);
    else if (o.k === 'fn') o.fn(ctx, X.u, dA, dB, t);
    else draw1(ctx, X.u < .5 ? A : Bs, t);
    return Bs;
  }
  const film = new Film([{ a: 0, b: T.duration, draw: (ctx, t) => { master(ctx, t); drawHud(ctx, t, T, R); }, print: K.PRINT117 }], { finish: (ctx, t) => edFinish(ctx, t, K.PRINT117), float: cameraFloat });
  film.T = T; film.R = R; film.list = shots;
  film.prepare = async (t) => prepareClipFrames(T, t);
  return film;
}
