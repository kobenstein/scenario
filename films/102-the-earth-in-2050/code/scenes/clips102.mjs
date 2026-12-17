// Film 102 · the two INTERVIEW CLIP slots C3 Brockovich (act 1, after 1.09) · C2 Ritchie (act 7, after 7.25). Each clip is its own
// full-frame SHOT with the clip's row id ('C3' / 'C2'), anchored on the slot of audio/timing.json (T.clip(id): kind 'clip', or kind
// 'ersatz' = a SILENT slot of the clip's length; the audio agent swaps in the real clip, every time after it moves).
// Two variants, chosen per clip by whether footage frames exist in $F102CLIPS/<id>/f00001.jpg … (30 fps, 1920×1080, made by
// tools/clipframes.sh from the audio cut; default /tmp/claude-0/f102/clipframes/):
//  · FOOTAGE (REGELN clip-schritt, 16.12.2026): the lead-in shot (its out = clipIn: 1.07 the signed contract, 7.25 the name card) lights
//    its rect up as a FRAME, the clip switches on inside it on the slot start (a screen turning on, no dissolve) and the camera pushes in
//    until the frame fills the screen; the lower third ORIGINAL FOOTAGE · NAME · ROLE · DATE sits on a dark panel bottom left (readable
//    on any footage, above the subtitle band), the source tag top left; out (clipShot) = the framed clip PULLS BACK into a 16:9 rect of
//    the next shot (Louisiana on the world map, the hall screen), starting on the last word.
//  · ERSATZ (no frames): the QUOTE CARD PLATE in final quality (her verbatim words line by line at reading pace + name card) with the
//    original portal / pull carriers (o.plate). Nothing else changes between the two variants.
import fs from 'node:fs';
import { loadImage } from '@napi-rs/canvas';
import * as K from '../lib/f102_kit.mjs';
const { W, H, P, rgba, clamp, lerp, span, sineIO, quartIO, expoOut, big, caps, capsW, measure, wrap, rise, maskLine, GOLD, INK } = K;
const own = JSON.parse(fs.readFileSync(new URL('../data/clips102.json', import.meta.url), 'utf8'));
let aud = {}; try { aud = JSON.parse(fs.readFileSync(new URL('../audio/clips_cfg.json', import.meta.url), 'utf8')); } catch {}
export const CLIP_IDS = ['C3', 'C2'];
// the audio agent's clip config wins for the wording once it is checked against the cut (same speaker only)
export const CFG = Object.fromEntries(CLIP_IDS.map((id) => [id, aud[id] && aud[id].speaker === own[id].speaker ? { ...own[id], quote: aud[id].transcript || own[id].quote, cues: aud[id].cues || own[id].cues } : own[id]]));
const DIR = (process.env.F102CLIPS || '/tmp/claude-0/f102/clipframes/').replace(/\/?$/, '/');
const nF = new Map();
const count = (id) => { if (!nF.has(id)) { let n = 0; try { n = fs.readdirSync(DIR + id).filter((f) => /^f\d{5}\.jpg$/.test(f)).length; } catch {} nF.set(id, n); } return nF.get(id); };
const fpath = (id, k) => `${DIR}${id}/f${String(k).padStart(5, '0')}.jpg`;
const frameAt = (id, t, c) => { const n = count(id); return n ? Math.max(1, Math.min(n, Math.floor((t - c.start) * 30 + 1e-6) + 1)) : 0; };
const cache = new Map(), last = new Map();
export const hasFootage = (id) => count(id) > 0;
// frames are loaded for the whole time the clip can be on screen: the push in (from 1.6 s before), the pull out and the hall screen of
// S726 that keeps the last frame until it dims (to 3 s after); any render shard can start anywhere in there
export async function prepareClipFrames(Tm, t) {
  for (const id of CLIP_IDS) {
    const c = Tm.clip(id); if (!c || t < c.start - 1.6 || t > c.end + 3) continue;
    const k = frameAt(id, t, c); if (!k) continue; const f = fpath(id, k); if (cache.has(f)) continue;
    if (cache.size > 24) cache.delete(cache.keys().next().value);
    cache.set(f, await loadImage(fs.readFileSync(f)));
  }
}
export function clipCover(t, Tm) {
  let k = 0; for (const id of CLIP_IDS) { const c = Tm.clip(id); if (c && hasFootage(id)) k = Math.max(k, span(t, c.start - .6, c.start - .1) * (1 - span(t, c.end + .15, c.end + .7))); }
  return k;
}
// the quote card plate (ERSATZ, silent slot): words rise one after another over the slot at reading pace (all on screen 1.4 s before the
// end); the name card sits under the words; a quiet glow and dust keep the frame alive; a thin line shows the slot running.
function plate(ctx, t, c, info) {
  const t0 = c.start, t1 = c.end, dur = t1 - t0;
  K.ground(ctx, t, { glow: [960, 420, 1100, .42], stars: 40, seed: info.speaker.length });
  K.dust(ctx, 5, 60, 960, 470, 900, 380, t, .5);
  const size = 58, wmax = 1380, lines = wrap(info.quote, size, wmax), lh = size * 1.24, y0 = 330 - (lines.length - 4) * lh * .5;
  const words = info.quote.split(' '), N = words.length, a = t0 + .5, b = t1 - 1.4;
  K.T(ctx, '“', 960 - wmax / 2 - 30, y0 + 20, { size: 170, serif: true, col: GOLD.lit, a: .55 * span(t, t0 - .2, t0 + .5) });
  let n = 0;
  lines.forEach((ln, i) => {
    const ws = ln.split(' '), lw = measure(ln, size, true); let xx = 960 - lw / 2;
    for (const wd of ws) { const tw = lerp(a, b, n / Math.max(1, N - 1)), k = span(t, tw - .12, tw + .38); if (k > 0) maskLine(ctx, [[wd, 0]], xx, y0 + i * lh, size, rise(k), { glow: true }); xx += measure(wd + ' ', size, true); n++; }
  });
  const yb = y0 + lines.length * lh + 70, nu = span(t, t0 + .1, t0 + .9);
  if (nu > 0) {
    const kk = rise(nu); ctx.fillStyle = rgba(GOLD.lit, .85 * kk); ctx.fillRect(960 - 60 * kk, yb - 44, 120 * kk, 3);
    big(ctx, info.speaker, 960, yb + 14, 50, nu, { align: 'center' });
    caps(ctx, `${info.role} · ${info.date}`.toUpperCase(), 960, yb + 58, span(nu, .25, 1), { size: 20, col: GOLD.lit, align: 'center', spacing: .18 });
  }
  ctx.fillStyle = rgba(P.cream, .22); ctx.fillRect(760, 840, 400, 2); ctx.fillStyle = rgba(GOLD.lit, .55); ctx.fillRect(760, 840, 400 * clamp((t - t0) / dur), 2);
}
// ---------------------------------------------------------------- footage variant
// timing of the type over the footage: in once the frame has filled the screen (slot start + LT_IN), out before the pull back starts
// (it starts OUT_EARLY before the slot end, on the last word)
const LT_IN = .9, LT_OUT = .8, OUT_EARLY = .2, KICK = 'ORIGINAL FOOTAGE';
// the lower third: dark panel (x 84, y 690–834: above the subtitle band also under the camera float) with a gold bar; three lines in
// the order of REGELN clip-schritt: ORIGINAL FOOTAGE (gold kicker) · NAME (serif) · ROLE · DATE (cream caps). The bar grows first,
// the panel wipes open from it, the lines rise staggered (overlapping action); out in the same order, faster.
function lowerThird(ctx, t, c, info) {
  const ti = c.start + LT_IN, to = c.end - LT_OUT;
  const kIn = (d, len) => span(t, ti + d, ti + d + len), kOut = (d, len) => 1 - span(t, to + d, to + d + len);
  const bar = sineIO(kIn(0, .35)) * sineIO(kOut(.3, .25)); if (bar <= 0) return;
  const pan = expoOut(kIn(.12, .55)) * sineIO(kOut(.12, .35));
  const name = info.speaker, role = `${info.role} · ${info.date}`.toUpperCase();
  const X = 84, Y = 690, HH = 144, PL = 34;
  const w = Math.max(capsW(KICK, 18, .22), measure(name, 50, true), capsW(role, 20, .13)) + PL + 38;
  ctx.save();
  if (pan > 0) {
    ctx.fillStyle = rgba(P.night0, .86); ctx.beginPath(); ctx.roundRect(X, Y, w * pan, HH, 4); ctx.fill();
    ctx.beginPath(); ctx.rect(X, Y - 10, w * pan, HH + 20); ctx.clip();
    caps(ctx, KICK, X + PL, Y + 35, kIn(.25, .5), { size: 18, col: GOLD.lit, spacing: .22, a: kOut(0, .3) });
    ctx.save(); ctx.globalAlpha *= kOut(.04, .3); big(ctx, name, X + PL, Y + 88, 50, kIn(.33, .7)); ctx.restore();
    caps(ctx, role, X + PL, Y + 123, kIn(.45, .55), { size: 20, col: P.cream, spacing: .13, a: kOut(.08, .3) });
  }
  ctx.restore();
  ctx.fillStyle = rgba(GOLD.lit, .95); ctx.fillRect(X, Y + HH / 2 * (1 - bar), 6, HH * bar);
}
// the source tag top left, in the style and place of the HUD tag (gold = a person / a dated source), rolling in from below like it
function sourceTag(ctx, t, c, info) {
  const u = span(t, c.start + LT_IN + .25, c.start + LT_IN + .7), v = 1 - span(t, c.end - LT_OUT, c.end - LT_OUT + .3), k = rise(u) * v;
  if (k <= 0) return; const dy = 44 * (1 - rise(u));
  ctx.save(); ctx.beginPath(); ctx.rect(60, 44, 1500, 44); ctx.clip(); ctx.globalAlpha *= .92 * k;
  ctx.fillStyle = P.halo0; ctx.fillRect(84, 56 + dy, 5, 20);
  K.T(ctx, (info.tag || info.src).toUpperCase(), 102, 74 + dy, { size: 19, weight: 600, col: P.halo0, spacing: .16 });
  ctx.restore();
}
export function clipFull(ctx, t, Tm, id) {
  const c = Tm.clip(id), info = CFG[id]; if (!c || !info) return;
  const k = frameAt(id, t, c); let fr = k ? cache.get(fpath(id, k)) : null;
  if (fr) last.set(id, fr); else if (k) fr = last.get(id) || null;   // never the plate inside running footage
  ctx.save();
  ctx.fillStyle = '#05070f'; ctx.fillRect(-W, -H, W * 3, H * 3);
  if (!fr) { plate(ctx, t, c, info); ctx.restore(); return; }
  const s = Math.max(W / fr.width, H / fr.height); ctx.drawImage(fr, W / 2 - fr.width * s / 2, H / 2 - fr.height * s / 2, fr.width * s, fr.height * s);
  // constant soft shades (no pumping when the type comes and goes): top for the tag, bottom for the lower third and the subtitles
  ctx.fillStyle = K.lin(ctx, 0, 0, 0, 170, [[0, rgba('#05070f', .42)], [1, rgba('#05070f', 0)]]); ctx.fillRect(-W, -H, W * 3, H + 170);
  ctx.fillStyle = K.lin(ctx, 0, 560, 0, H, [[0, rgba('#05070f', 0)], [1, rgba('#05070f', .4)]]); ctx.fillRect(-W, 560, W * 3, H * 2);
  lowerThird(ctx, t, c, info); sourceTag(ctx, t, c, info);
  ctx.restore();
}
// the clip frame: a thin cream line with the gold glow of the film's iris rim, GAP px outside the clip's rect (a dark mat between frame
// and picture). a = opacity, draw = how much of it is drawn (0..1, clockwise from the top left corner), fl = 0..1 flash (screen on)
const GAP = 7;
function frameRim(ctx, x, y, w, h, r, a, draw = 1, fl = 0) {
  const al = clamp(a + .7 * fl); if (al <= .003 || draw <= 0) return;
  const X = x - GAP, Y = y - GAP, WW = w + 2 * GAP, HH = h + 2 * GAP, rr = Math.max(0, r + GAP * Math.min(1, r / 6)), len = 2 * (WW + HH);
  ctx.save(); ctx.globalAlpha *= al; ctx.strokeStyle = '#fff2c4'; ctx.lineWidth = 3 + 2.5 * fl; ctx.lineCap = 'round';
  ctx.shadowColor = rgba('#f2b632', .9); ctx.shadowBlur = 14 + 22 * fl;
  if (draw < 1) ctx.setLineDash([len * draw, len + 10]);
  ctx.beginPath(); ctx.roundRect(X, Y, WW, HH, rr); ctx.stroke(); ctx.restore();
}
// clipIn(Tm, id, o): shot.out of the LEAD-IN shot (1.07 → C3, 7.25 → C2). o = { win: [x, y, w, h] or (t, s) => rect (the contract,
// the name card), lead, dur, radius, plate: the carrier without footage }. With footage (the camera pushes into win like a portal):
// the frame draws itself round the rect while the push starts (anticipation), the clip switches ON inside it on the exact slot start
// (one frame, a flash of the frame and a short bloom: a screen coming on, no dissolve) and the push carries the frame out of the
// picture. The footage always just covers the visible part of the frame (no zoom overshoot): it opens up to the full 16:9 picture.
export function clipIn(Tm, id, o = {}) {
  const c = Tm.clip(id); if (!c || !hasFootage(id)) return o.plate;
  const lead = o.lead ?? .45, dur = o.dur ?? 1.3, u0 = lead / dur, ease = o.ease || sineIO, radius = o.radius ?? 6;
  return { k: 'fn', lead, dur, fn(ctx, u, dA, dB, t, s) {
    const win = typeof o.win === 'function' ? o.win(t, s) : o.win;
    const e = ease(clamp(u)), cx = win[0] + win[2] / 2, cy = win[1] + win[3] / 2, z = Math.pow(Math.max(W / win[2], H / win[3]) * 1.02, e);
    const ox = lerp(cx, W / 2, e), oy = lerp(cy, H / 2, e);
    ctx.save(); ctx.transform(z, 0, 0, z, ox - cx * z, oy - cy * z); dA(ctx); ctx.restore();
    const x = ox - win[2] / 2 * z, y = oy - win[3] / 2 * z, w = win[2] * z, h = win[3] * z, r = radius * z * (1 - e);
    if (u >= u0) {
      const x0 = Math.max(x, 0), y0 = Math.max(y, 0), x1 = Math.min(x + w, W), y1 = Math.min(y + h, H);
      const k = Math.max(2 * (ox - x0) / W, 2 * (x1 - ox) / W, 2 * (oy - y0) / H, 2 * (y1 - oy) / H);
      ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.clip();
      ctx.save(); ctx.transform(k, 0, 0, k, ox - W / 2 * k, oy - H / 2 * k); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); dB(ctx); ctx.restore();
      const bl = 1 - span(u, u0, u0 + .3 / dur);
      if (bl > 0) { ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(GOLD.core, .14 * sineIO(bl)); ctx.fillRect(x, y, w, h); }
      ctx.restore();
    }
    const dr = sineIO(span(u, .03, Math.max(.08, u0 - .04))), fl = span(u, u0 - .5 / 30 / dur, u0) * (1 - span(u, u0, u0 + .45 / dur));
    frameRim(ctx, x, y, w, h, r, 1 - span(e, .5, .9), dr, fl);
  } };
}
// the pull back out of the clip with its frame: the footage keeps running while it starts to shrink (on the last word), the frame
// shows the whole way down and hands over to the target rect of the next shot (which shows the same frame there, or a map dot)
function frameOut(win, radius) {
  return (ctx, u, dA, dB) => {
    K.pull(ctx, u, win, dA, dB, { ease: sineIO, radius, fadeFrom: .82, fadeTo: 1 });
    const e = sineIO(clamp(u)), cx = win[0] + win[2] / 2, cy = win[1] + win[3] / 2, z = Math.pow(Math.max(W / win[2], H / win[3]), 1 - e);
    const ox = lerp(W / 2, cx, e), oy = lerp(H / 2, cy, e), kA = Math.min(win[2] / W, win[3] / H) * z;
    frameRim(ctx, ox - W / 2 * kA, oy - H / 2 * kA, W * kA, H * kA, radius * e, span(e, .005, .1) * (1 - span(u, .8, 1)));
  };
}
// clipShot(Tm, R, id, nextId, o): the shot of clip id; out = PULL back into a 16:9 rect of the next shot (o.into = [x, y, w]);
// o.nextA = the next shot's start when it has a pre (else R[nextId]).
export function clipShot(Tm, R, id, nextId, o = {}) {
  const c = Tm.clip(id); if (!c) return null;
  const into = o.into || [720, 400, 480], win = [into[0], into[1], into[2], into[2] * 9 / 16], nextA = o.nextA ?? R[nextId];
  let out;
  if (hasFootage(id)) { const lead = Math.max(.3, nextA - c.end + OUT_EARLY); out = { k: 'fn', lead, dur: lead + .3, fn: frameOut(win, 10) }; }
  else { const lead = Math.max(.3, Math.min(.8, R[nextId] - c.end)); out = { k: 'pull', lead, dur: lead + .5, ease: sineIO, fadeFrom: .45, fadeTo: .95, radius: 10, win }; }
  return { id, clip: true, out, draw(ctx, t) { clipFull(ctx, t, Tm, id); } };
}
