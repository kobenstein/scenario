// Film 123 "AI Insiders Are Quitting to Warn You" · one master timeline of SHOTS (scenes/s*.mjs), each anchored on a row of docs/shots.md.
// Plan: docs/MOTION.md + docs/shots.md. Kit of this film: lib/f123_kit.mjs. Clip slots: scenes/clips123.mjs.
// A shot = { id: 'H.02' (first row it covers), draw(ctx, t, s), pre?: seconds it starts before the row, out?: carrier into the NEXT shot }.
//   out = { k: 'cut' } (default) or { k: 'fn', fn(ctx, u, dA, dB, t, s), lead, dur }: from (next.a - lead) for dur seconds both shots are live;
//   u runs 0..1 linearly, dA(ctx) / dB(ctx) draw the two shots. No crossfades: the fn morphs a form of A into a form of B.
// s (helpers) = { a, b window · r(id) row start · e(id) row end · w(phrase, nth) start of a spoken phrase (from the shot start on) · we(…) its end · T timing }.
// Anchors are row ids and phrases, never seconds. Everything is a pure function of t (no Math.random, no Date).
import fs from 'node:fs';
import { Film, grain, vignette } from './engine.mjs';
import { timing } from './lib/timing.mjs';
import { prepareClipFrames } from './scenes/clips123.mjs';
const HERE = new URL('.', import.meta.url).pathname;
const ROWS = JSON.parse(fs.readFileSync(HERE + 'data/rows.json', 'utf8'));
export const CHUNKS = (process.env.CHUNKS || 'clips123,sH,s1,s2,s3,s4,s5,s6,s7,s8,s9,s10').split(',');
export function cameraFloat(t) {   // the camera never stops: a slow breath over the whole picture
  return { z: 1.03 + .008 * Math.sin(t * .31 + .7) + .003 * Math.sin(t * .83), x: 12 * Math.cos(t * .43 + .4 * Math.sin(t * .17)), y: 7 * Math.sin(t * .37), r: .0018 * Math.sin(t * .27 + 2) };
}
export async function build() {
  const T = timing(HERE + 'audio/timing.json'), R = Object.fromEntries(ROWS.map((r) => [r.id, r.start])), E = Object.fromEntries(ROWS.map((r) => [r.id, r.start + r.dur]));
  const shots = [];
  for (const id of CHUNKS) {
    const f = new URL(`./scenes/${id}.mjs`, import.meta.url); if (!fs.existsSync(f)) continue;
    for (const s of await (await import(f.href)).default(T, R)) { if (R[s.id] == null) throw new Error(`${id}: unknown row ${s.id}`); shots.push({ ...s, chunk: id }); }
  }
  for (const s of shots) s.a = s.id === 'H.01' ? 0 : R[s.id] - (s.pre ?? 0);
  shots.sort((p, q) => p.a - q.a);
  shots.forEach((s, i) => { s.b = shots[i + 1] ? shots[i + 1].a : T.duration; s.next = shots[i + 1] || null; });
  const warned = new Set();
  const safe = (f, ph, fb) => { try { return f(); } catch { if (!warned.has(ph)) { warned.add(ph); console.warn(`[film] phrase not found: "${ph}"`); } return fb; } };
  const need = (o, id) => { if (o[id] == null) throw new Error('unknown row ' + id); return o[id]; };
  for (const s of shots) s.h = { a: s.a, b: s.b, id: s.id, T, R, r: (id) => need(R, id), e: (id) => need(E, id),
    w: (ph, nth = 0) => safe(() => T.G(ph, nth, s.a - 1.5), ph, s.a + .35 * (s.b - s.a)), we: (ph, nth = 0) => safe(() => T.GE(ph, nth, s.a - 1.5), ph, s.a + .6 * (s.b - s.a)) };
  const draw1 = (ctx, s, t) => { ctx.save(); s.draw(ctx, t, s.h); ctx.restore(); };
  function master(ctx, t) {
    let i = shots.findIndex((s) => t >= s.a && t < s.b); if (i < 0) i = t < shots[0].a ? 0 : shots.length - 1;
    const tr = (A) => { const B = A.next, o = B && (typeof A.out === 'function' ? A.out(B, A.h) : A.out); if (!o || o.k !== 'fn') return null; const dur = o.dur ?? .9, t0 = B.a - (o.lead ?? .4); return t >= t0 && t < t0 + dur ? { o, A, B, u: (t - t0) / dur } : null; };
    const X = tr(shots[i]) || (i > 0 && tr(shots[i - 1]));
    if (!X) return draw1(ctx, shots[i], t);
    ctx.save(); X.o.fn(ctx, X.u, (c) => draw1(c, X.A, t), (c) => draw1(c, X.B, t), t, X.A.h); ctx.restore();
  }
  const film = new Film([{ a: 0, b: T.duration, draw: master }], { finish: (ctx, t) => { vignette(ctx, .32); grain(ctx, t, .05); }, float: cameraFloat });
  film.T = T; film.R = R; film.list = shots; film.prepare = (t) => prepareClipFrames(T, t);
  return film;
}
