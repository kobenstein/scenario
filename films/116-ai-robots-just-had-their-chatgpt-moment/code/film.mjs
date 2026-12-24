// Film 116 "AI Robots Just Had Their ChatGPT Moment" (The Good Takeoff) · one master timeline of SHOTS (scenes/s1…s4.mjs + clips116.mjs).
// Every shot is anchored on a ROW of docs/shots.md. data/rows.json holds only ANCHORS (first words of the row's sentence, or a clip id);
// they are resolved HERE, at render time, against the current audio/timing.json (sequential phrase search; clip rows from timing.slots).
// So after audio/rerun.sh (real clips, shifted times) nothing in the code changes: re-render. No seconds are hard-coded anywhere.
// A scene file exports default async (T, R, H) => [shot, …]; shot = { id (first row), draw(ctx, t, s), out: carrier into the NEXT shot
// { k: 'portal'|'pull'|'iris'|'slide'|'seam'|'fn'|'cut', win/c/yA,yB, lead, dur }, pre: seconds (or fn) the shot starts before its row, clip: true }.
// Helpers in s: s.a/s.b shot window · s.r('H.05') row start · s.w('phrase') phrase start searched from the shot start · s.we(…) its end.
import fs from 'node:fs';
import { Film, W, H, C } from './engine.mjs';
import { timing } from './lib/timing.mjs';
import * as K from './lib/render_tools.mjs';
const HERE = new URL('.', import.meta.url).pathname;
export const TIMING = process.env.TIMING || HERE + 'audio/timing.json';
export const CHUNKS = ['s1', 's2', 's3', 's4', 'clips116'];
const ROWS = JSON.parse(fs.readFileSync(HERE + 'data/rows.json', 'utf8'));
export const CFG = JSON.parse(fs.readFileSync(HERE + 'audio/clips_cfg.json', 'utf8'));

export function resolveRows(T, TM) {
  const R = {}, warn = []; let fence = -1;
  for (const r of ROWS) {
    if (r.clip) {
      const sl = (TM.slots || []).find((s) => s.id === r.clip);
      if (!sl) { warn.push('no slot for ' + r.clip); continue; }
      let t0 = sl.start;
      if (sl.kind === 'ersatz') { const al = CFG[r.clip]?.align?.[0]; if (al) { try { t0 = T.G(al, 0, sl.start - .05); } catch { warn.push('quote start not found in slot ' + r.clip); } } }
      R[r.id] = t0; fence = t0; continue;
    }
    try { const t = T.G(r.anchor, 0, fence + .01); R[r.id] = t; fence = t; } catch { warn.push(`anchor not found: ${r.id} "${r.anchor}"`); }
  }
  R.END = TM.end_screen?.start ?? T.duration - 15;
  return { R, warn };
}
export function cameraFloat(t) {   // the camera never stops: a slow breath over the whole picture
  const z = 1.04 + .01 * Math.sin(t * .31 + .7) + .004 * Math.sin(t * .83), w = t * .8 + .4 * Math.sin(t * .17);
  return { z, x: 18 * Math.cos(w), y: 10 * Math.sin(w), r: .002 * Math.sin(t * .27 + 2) };
}
export async function build({ timingFile = TIMING } = {}) {
  const TM = JSON.parse(fs.readFileSync(timingFile, 'utf8'));
  const T = timing(timingFile); T.TM = TM;
  const { R, warn } = resolveRows(T, TM);
  if (warn.length && !process.env.QUIET) console.warn('[film] ' + warn.join('\n[film] '));
  const helpersBase = { T, R, CFG, TM };
  let shots = [];
  for (const id of CHUNKS) {
    if (process.env.ONLY && !process.env.ONLY.split(',').includes(id) && id !== 'clips116') continue;
    const f = new URL(`./scenes/${id}.mjs`, import.meta.url); if (!fs.existsSync(f)) continue;
    const mod = await import(f.href);
    for (const s of await mod.default(T, R, helpersBase)) if (s && R[s.id] != null) shots.push({ ...s, chunk: id });
  }
  for (const s of shots) s.a = s.id === 'H.01' ? 0 : R[s.id] - (typeof s.pre === 'function' ? s.pre(R, T) : (s.pre ?? 0));
  if (!shots.length || process.env.ONLY) shots.push({ id: '_hold', a: -1, draw: (ctx) => { ctx.fillStyle = K.NIGHT; ctx.fillRect(-1920, -1080, 5760, 3240); } });
  shots.sort((p, q) => p.a - q.a);
  shots.forEach((s, i) => { s.b = shots[i + 1] ? shots[i + 1].a : T.duration; s.next = shots[i + 1] || null; s.prev = shots[i - 1] || null; s.i = i; });
  const warned = new Set(); const safe = (f, ph, fb) => { try { return f(); } catch { if (!warned.has(ph)) { warned.add(ph); if (!process.env.QUIET) console.warn(`[film] phrase not found: "${ph}" (fallback)`); } return fb; } };
  const helpers = (s) => ({
    a: s.a, b: s.b, T, R, TM, CFG,
    r: (id) => (R[id] != null ? R[id] : safe(() => { throw 0; }, 'row ' + id, s.a + .3 * (s.b - s.a))),
    w: (ph, nth = 0, fb) => safe(() => T.G(ph, nth, s.a - 1.5), ph, fb ?? s.a + .35 * (s.b - s.a)),
    we: (ph, nth = 0, fb) => safe(() => T.GE(ph, nth, s.a - 1.5), ph, fb ?? s.a + .6 * (s.b - s.a)),
  });
  for (const s of shots) s.h = helpers(s);
  // v2 (critic): soften every carrier so no scene change reads as a cut (calm.py / scdet) or lurches (smooth.py). Each carrier keeps its
  // CENTRE (the switch moment the builder anchored on the VO via timing.json) but grows to at least SOFT_MIN s and eases in sine instead of
  // quart; it only grows into slack, so every shot is still seen whole for >= GAP s between its in- and its out-carrier. F116_HARD=1 = v1.
  const SOFT_MIN = { portal: 1.6, pull: 1.6, iris: 1.5, seam: 1.4, slide: 1.4, fn: 1.3 }, GAP = .3;
  if (!process.env.F116_HARD) {
    const BD = shots.map((s) => {
      const n = s.next; if (!n) return null;
      const o0 = (typeof s.out === 'function' ? s.out(n) : s.out) || { k: 'cut' }, lead = o0.lead ?? .45, dur = o0.dur ?? .9;
      if (o0.k === 'cut' || !(dur >= .5) || !SOFT_MIN[o0.k]) return { o: o0, c: n.a, h0: 0, ext: 0, cut: true };
      return { o: o0, c: n.a - lead + dur / 2, h0: dur / 2, ext: Math.max(0, SOFT_MIN[o0.k] - dur) / 2 };
    });
    const allow = BD.map((b) => (b ? b.ext : 0));
    shots.forEach((s, j) => {
      const bi = j > 0 ? BD[j - 1] : null, bo = BD[j];
      const inEnd0 = bi ? bi.c + bi.h0 : s.a, outStart0 = bo ? bo.c - bo.h0 : s.b, slack = Math.max(0, outStart0 - inEnd0 - GAP);
      const ei = bi && !bi.cut ? bi.ext : 0, eo = bo && !bo.cut ? bo.ext : 0, tot = ei + eo; if (tot <= 0) return;
      const f = Math.min(1, slack / tot);
      if (ei > 0) allow[j - 1] = Math.min(allow[j - 1], ei * f);
      if (eo > 0) allow[j] = Math.min(allow[j], eo * f);
    });
    shots.forEach((s, j) => { const b = BD[j]; if (!b || b.cut) return; const h = b.h0 + allow[j]; s._out = { ...b.o, lead: s.next.a - (b.c - h), dur: 2 * h, ease: b.o.ease || K.sineIO }; });
  }
  const draw1 = (ctx, s, t) => { ctx.save(); s.draw(ctx, t, s.h); ctx.restore(); };
  let cur = null;
  function master(ctx, t) {
    let i = shots.findIndex((s) => t >= s.a && t < s.b); if (i < 0) i = t < 0 ? 0 : shots.length - 1;
    const s = shots[i], n = s.next; cur = s;
    const outOf = (A) => A._out || (typeof A.out === 'function' ? A.out(A.next) : A.out) || { k: 'cut' };
    const tr = (A, B) => { const o = outOf(A), lead = o.lead ?? .45, dur = o.dur ?? .9, t0 = B.a - lead; return t >= t0 && t < t0 + dur && o.k !== 'cut' ? { o, u: (t - t0) / dur } : null; };
    let X = n && tr(s, n), A = s, B = n;
    if (!X && i > 0) { const p = shots[i - 1], Y = tr(p, s); if (Y) { X = Y; A = p; B = s; } }
    if (!X) { draw1(ctx, s, t); return; }
    const dA = (c) => draw1(c, A, t), dB = (c) => draw1(c, B, t), o = X.o, val = (v) => (typeof v === 'function' ? v(t, A.h, B.h) : v);
    if (o.k === 'portal') K.portal(ctx, X.u, val(o.win), dA, dB, o);
    else if (o.k === 'pull') K.pull(ctx, X.u, val(o.win), dA, dB, o);
    else if (o.k === 'iris') K.iris(ctx, X.u, val(o.c), dA, dB, o);
    else if (o.k === 'slide') K.slide(ctx, X.u, dA, dB, o);
    else if (o.k === 'seam') K.seam(ctx, X.u, val(o.yA), val(o.yB ?? o.yA), dA, dB, o);
    else if (o.k === 'fn') o.fn(ctx, X.u, dA, dB, t);
    else draw1(ctx, X.u < .5 ? A : B, t);
  }
  const hudMod = fs.existsSync(HERE + 'scenes/hud.mjs') ? await import('./scenes/hud.mjs') : null;
  const film = new Film((ctx, t) => { master(ctx, t); if (hudMod) hudMod.drawHud(ctx, t, T, R, cur); }, T.duration, {
    finish: (ctx, t) => K.finish(ctx, t, cur && cur.clip ? { grain: 5, floor: 2, vig: 0 } : K.PRINT),
    float: (t) => (cur && cur.clip ? { x: 0, y: 0, z: 1, r: 0 } : cameraFloat(t)),
  });
  film.T = T; film.R = R; film.list = shots; film.warn = warn;
  const clips = await import('./scenes/clips116.mjs');
  film.prepare = async (t) => { await clips.prepareClipFrames(T, TM, t); };
  return film;
}
