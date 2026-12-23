// Film 113 "The Biggest AI Boom Has Barely Begun" (The Good Takeoff) · one master timeline of SHOTS, each anchored on a ROW of docs/shots.md
// (row id = the sentence id of the timing file: H.01 … 1.01 … 2.01 … 3.01 … S.50, the clip slot C1, END). Engine and carriers = film #105's.
// Plan: docs/MOTION.md · rows: docs/rows/p1-p4.txt → tools/shots113.py → docs/shots.md + data/rows.json (id, type, flag, pkg, shot) · kit: lib/f113_kit.mjs.
// Timing: $TIMING, else audio/timing.json (the real VO, 1112.16 s), else audio/timing.est.json (provisional).
// Scene files, one per build package (all optional): scenes/p1.mjs (P1 hook + station 1) · p2.mjs · p3.mjs · p4.mjs · clips113.mjs (C1).
// Each default-exports async (T, R) => [shots]. A shot = { id (its first row), name ('P1.07'), last (optional: its last row; default = the
//   last row of its MOTION shot group in data/rows.json), draw(ctx, t, s), pre (s before the row), out: carrier into the NEXT shot (K.out.*) }.
// Rows no shot covers get a calm PLACEHOLDER (shot name, row id, the sentence) so the film always runs end to end; END defaults to the plate.
import fs from 'node:fs';
import { Film } from './engine.mjs';
import { timing } from './lib/kit.mjs';
import { finish as edFinish } from './lib/f10_editorial.mjs';
import * as K from './lib/f113_kit.mjs';
import { drawHud } from './scenes/hud.mjs';
import { prepareClipFrames } from './scenes/clips113.mjs';
const HERE = new URL('.', import.meta.url).pathname;
export const TIMING = process.env.TIMING || [HERE + 'audio/timing.json', HERE + 'audio/timing.est.json'].find((f) => fs.existsSync(f));
export const CHUNKS = ['p1', 'p2', 'p3', 'p4', 'clips113'];
const ROWS_ALL = JSON.parse(fs.readFileSync(HERE + 'data/rows.json', 'utf8'));
const IDX = Object.fromEntries(ROWS_ALL.map((r, i) => [r.id, i]));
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
// the last row of the MOTION shot group that starts at row id
const groupLast = (id) => { let i = IDX[id]; const g = ROWS_ALL[i].shot; while (i + 1 < ROWS_ALL.length && ROWS_ALL[i + 1].shot === g) i++; return ROWS_ALL[i].id; };
// a calm placeholder for rows nobody has built yet: night, a breathing ring, the shot name, the row id and its sentence (rows change inside)
function placeholder(rows, T, R) {
  const name = ROWS_ALL[IDX[rows[0]]].shot || rows[0];
  return { id: rows[0], last: rows[rows.length - 1], name, chunk: 'placeholder', out: K.out.cut(),
    draw(ctx, t) {
      K.night(ctx, t, { glow: [960, 420, 900, .35], stars: 40, seed: IDX[rows[0]] });
      let cur = rows[0]; for (const id of rows) if (t >= R[id] - .2) cur = id;
      const r0 = R[cur], text = (T.row(cur) || {}).text || (cur === 'C1' ? 'clip slot C1' : cur === 'END' ? 'end screen' : '');
      const k = (.5 + .5 * Math.sin(t * .9)); ctx.save(); ctx.globalAlpha *= .35; ctx.strokeStyle = K.rgba(K.GOLD.lit, .5 + .3 * k); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(960, 300, 70 + 6 * k, 0, 7); ctx.stroke(); ctx.restore();
      K.label(ctx, `${name} · TO BUILD · ${ROWS_ALL[IDX[cur]].type}`, 960, 450, 1, { align: 'center', size: 22, col: K.INK.sub });
      K.big(ctx, cur, 960, 330, 90, K.span(t, r0 - .2, r0 + .3), { align: 'center' });
      K.wrap(text, 44, 1300).slice(0, 4).forEach((ln, i) => K.big(ctx, ln, 960, 560 + i * 56, 44, K.span(t, r0 - .1, r0 + .45), { align: 'center', col: K.rgba(K.P.cream, .8) }));
    } };
}
// the end screen (15 s): the plate, calm; your boat far out on the gold path, no type, nothing in the end-screen areas
const endShot = (R) => ({ id: 'END', name: 'P4.43', chunk: 'film', draw: (ctx, t) => K.leitbild(ctx, t, { cam: { z: 1.03 - .025 * K.sineIO(K.span(t, R.END, R.END + 15)) + .03, fy: 600 }, away: .85 + .1 * K.sineIO(K.span(t, R.END, R.END + 15)), glint: .7 }) });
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
  if (!shots.some((s) => s.id === 'END')) shots.push(endShot(R));
  // coverage: a shot covers its rows id … last (default: the end of its MOTION group); every uncovered run of rows of one group → a placeholder
  const covered = new Set();
  for (const s of shots) { const last = s.last || groupLast(s.id); for (let i = IDX[s.id]; i <= IDX[last]; i++) covered.add(ROWS_ALL[i].id); }
  let run = [];
  const flush = () => { if (run.length) shots.push(placeholder(run, T, R)); run = []; };
  for (const r of ROWS_ALL) { if (covered.has(r.id)) { flush(); continue; } if (run.length && ROWS_ALL[IDX[run[0]]].shot !== r.shot) flush(); run.push(r.id); }
  flush();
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
  const film = new Film([{ a: 0, b: T.duration, draw: (ctx, t) => { master(ctx, t); drawHud(ctx, t, T, R); }, print: K.PRINT113 }], { finish: (ctx, t) => edFinish(ctx, t, K.PRINT113), float: cameraFloat });
  film.T = T; film.R = R; film.list = shots;
  film.prepare = async (t) => prepareClipFrames(T, t);
  return film;
}
