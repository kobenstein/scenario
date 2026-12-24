// film.mjs · film 113 "The Biggest AI Boom Has Barely Begun" · one timeline of SHOTS (scenes/*.mjs), each anchored on a sentence (row id) of docs/shots.md.
// A shot = { id: 'H.02' (first sentence it covers), draw(ctx, t, s), pre?: seconds it starts before that sentence, out?: carrier into the NEXT shot, fast?: s => [[t0, t1], …] }.
//   out  = { k: 'cut' } (default) or { k: 'fn', fn(ctx, u, dA, dB, t, s), lead, dur }: from (next.a - lead) for dur seconds both shots are live; u runs 0..1 linearly, dA(ctx) / dB(ctx) draw
//          the two shots. No crossfades: the fn turns a form of A into a form of B.
//   fast = windows with a quick camera or a quick object: there (and in every fn carrier) the final render mixes five moments of the frame, real motion blur instead of a strobe.
// s (helpers) = { a, b: window · r(id) start of a sentence · e(id) start of the sentence after it · w(phrase, nth) start of a spoken phrase, looked up from the start of the shot · we(…) its end · T }.
// Everything is a pure function of t. A scene file that does not load yet is skipped with a warning (several people build at once); STRICT=1 (final render) turns every warning into an error.
import fs from 'node:fs';
import { W, H, canvas, clamp, lin, finish } from './engine.mjs';
import { timing } from './lib/timing.mjs';
const HERE = new URL('.', import.meta.url).pathname, STRICT = process.env.STRICT === '1';
export const SCENES = (process.env.SCENES || 'clip,sH,s1,s2a,s2b,s2c,s3a,s3b,sS').split(',');

// the camera never stops: a slow breath over the whole picture (after the carriers, so both shots of a carrier breathe together)
export const breath = (t) => ({ z: 1.028 + .009 * Math.sin(t * .29 + .4) + .003 * Math.sin(t * .81 + 1), x: 11 * Math.cos(t * .41 + .5 * Math.sin(t * .15)), y: 6.5 * Math.sin(t * .35 + 1.2), r: .0017 * Math.sin(t * .25 + 1.6) });

const warned = new Set();
const warn = (m) => { if (STRICT) throw new Error(m); if (!warned.has(m)) { warned.add(m); console.warn('[film] ' + m); } };

export async function build({ scenes = SCENES, missing = true } = {}) {
  const T = timing(HERE + 'audio/timing.json'), { R, E } = T, shots = [];
  for (const id of scenes) {
    const f = new URL(`./scenes/${id}.mjs`, import.meta.url); if (!fs.existsSync(f)) { if (STRICT) throw new Error('scene file missing: ' + id); continue; }
    let list = []; try { list = await (await import(f.href)).default(T, R); } catch (e) { warn(`scenes/${id}.mjs does not load: ${e.message}`); }
    for (const s of list) { if (R[s.id] == null) { warn(`${id}: unknown row ${s.id}`); continue; } shots.push({ ...s, file: id }); }
  }
  shots.sort((p, q) => R[p.id] - R[q.id]);
  // sentences nobody has drawn yet: a plain card with the number of the sentence, so previews keep their length (never in the final render)
  if (missing) { const first = shots[0] ? R[shots[0].id] : Infinity; if (first > 1) shots.unshift({ id: 'H.01', draw: (ctx) => card(ctx, 'H.01'), todo: true }); }
  for (const s of shots) s.a = s.id === 'H.01' ? 0 : R[s.id] - (s.pre ?? 0);
  shots.forEach((s, i) => { s.next = shots[i + 1] || null; s.b = s.next ? s.next.a : T.duration; if (s.b <= s.a) warn(`${s.id} ends before it starts (next ${s.next?.id})`); });
  for (const s of shots) {
    const say = (fn, ph, nth, fb) => { try { return T[fn](ph, nth, s.a - 1.5); } catch (e) { warn(`${s.id}: ${e.message}`); return fb; } }, need = (o, id) => { if (o[id] == null) throw new Error('unknown row ' + id); return o[id]; };
    s.h = { a: s.a, b: s.b, id: s.id, T, r: (id) => need(R, id), e: (id) => need(E, id), w: (ph, nth = 0) => say('G', ph, nth, s.a + .35 * (s.b - s.a)), we: (ph, nth = 0) => say('GE', ph, nth, s.a + .6 * (s.b - s.a)) };
    const o = s.next && (typeof s.out === 'function' ? s.out(s.next, s.h) : s.out); if (o && o.k === 'fn') { const dur = o.dur ?? .9, t0 = s.b - (o.lead ?? .4); s.tr = { ...o, t0, t1: t0 + dur, dur }; }
    s.fastAt = (s.fast ? s.fast(s.h) : []).filter(Boolean);
  }
  shots.forEach((s) => { const n = s.next; if (s.tr && n?.tr && n.tr.t0 < s.tr.t1 - 1e-6) warn(`carriers overlap: ${s.id} → ${n.id} still runs when ${n.id} → ${n.next.id} starts`); });

  const draw1 = (ctx, s, t) => { ctx.save(); try { s.draw(ctx, t, s.h); } catch (e) { warn(`${s.id} (${s.file}) at ${t.toFixed(2)} s: ${e.stack.split('\n').slice(0, 2).join(' ')}`); } ctx.restore(); };
  const live = (t) => { let i = shots.findIndex((s) => t >= s.a && t < s.b); if (i < 0) i = t < shots[0].a ? 0 : shots.length - 1; const A = [shots[i], shots[i - 1]].find((s) => s?.tr && t >= s.tr.t0 && t < s.tr.t1); return { s: shots[i], A }; };
  // one moment · the mixed moments · the finished frame. reset() before every use: a canvas that is only painted over keeps a copy of every picture ever read from it (8 MB per frame)
  const [M, mx] = canvas(), [S, sx] = canvas(), [F, fx] = canvas();
  const paint = (t) => {
    const { s, A } = live(t); mx.reset(); mx.fillStyle = '#070a22'; mx.fillRect(0, 0, W, H); mx.save();
    if (A) A.tr.fn(mx, clamp((t - A.tr.t0) / A.tr.dur), (c) => draw1(c, A, t), (c) => draw1(c, A.next, t), t, A.h); else draw1(mx, s, t); mx.restore();
  };
  const put = (ctx, im, t, a) => { const b = breath(t); ctx.save(); ctx.globalAlpha = a; ctx.translate(W / 2 + b.x, H / 2 + b.y); ctx.rotate(b.r); ctx.scale(b.z, b.z); ctx.drawImage(im, -W / 2, -H / 2); ctx.restore(); };
  const film = {
    T, shots, duration: T.duration, live,
    transition: (s) => (s.tr ? { to: s.next, start: s.tr.t0, dur: s.tr.dur } : null), problems: warned,      // what bausatz/pruefen.mjs asks for
    moments: (t) => { const { s, A } = live(t); return A || s.fastAt.some(([a, b]) => t > a - 1 / 30 && t < b + 1 / 30) ? 5 : 1; },
    prepare: async (t) => { for (const s of shots) if (s.prepare && t > s.a - 1.5 && t < s.b + 1.5) await s.prepare(t); },
    // blur: mix several moments of the frame (shutter 0.55 of a frame) wherever something moves fast
    frame(t, { blur = false } = {}) {
      const n = blur ? film.moments(t) : 1; fx.reset();
      if (n === 1) { paint(t); put(fx, M, t, 1); }
      else { sx.reset(); for (let i = 0; i < n; i++) { const q = Math.max(0, t + ((i + .5) / n - .5) * .55 / 30); paint(q); put(sx, M, q, 1 / (i + 1)); } fx.drawImage(S, 0, 0); }
      finish(fx, t, live(t).s.print || {}); return F;
    },
  };
  return film;
}
function card(ctx, id) { ctx.fillStyle = '#0e1a50'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#4f7be0'; ctx.font = '600 60px Inter'; ctx.textAlign = 'center'; ctx.fillText(`${id} · not drawn yet`, W / 2, H / 2); }
