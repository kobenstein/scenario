// Film 111 "AI Insiders: 2027 Will Feel Like 10 Years" · the ONE kit all three builders import (scenes import only this file).
// Shared building blocks (docs/MOTION.md §3): night ground + snow · figure (du / person) · TYPE · wallCalendar (your paper calendar 2027) ·
// lightCalendar (the machines' calendar of cyan light sheets) · monthStrip (2027 · J … D) · bulbWire (the bet's ten tasks) · stakes (1:10) ·
// hourTiles (task size in human hours) · lowerThird · audioCard (Clark original-audio card) · clipShot (+ prepareClipFrames) · midroll() ·
// endCard · yearRoll (2026 → 2027 stamp) · placeholder shots (animatic of data/rows.json until a builder replaces a row).
// RULES (REGELN §13.15, film 105): pure function of t, seeded randomness only, never ctx.setTransform/resetTransform, globalAlpha only
// multiplied, no canvas/pattern created per frame, design space 1920x1080, subtitle band y > 860 free, no red, no faces, no logos.
// Package-local helpers go into lib/p1_parts.mjs / p2_parts.mjs / p3_parts.mjs; changes here only via the lead (docs/BAUPAKETE.md).
import fs from 'node:fs';
import { loadImage } from '@napi-rs/canvas';
import * as B from './base.mjs';
import * as E from './f10_editorial.mjs';
export * from './base.mjs';
export { measure, maskLine, rise } from './type.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, rad, lin, prng, drift, T, big, caps, capsW, CYAN, PAPER, INK } = B;
import { measure, maskLine, rise } from './type.mjs';

// ---------------------------------------------------------------- palette (STIL editorial night + machine cyan + gold; NO red)
export const GOLD = { core: '#fff6d6', lit: '#f6dc96', base: '#e2b862', shade: '#9a7038', deep: '#4a3320', mark: '#f2b632' };
export const STEEL = { lit: '#a9b2d8', base: '#6a78a8', deep: '#2a3566' };
export const PRINT111 = { grain: 12, floor: 3, vig: .5 };   // = film 105 PRINT95 (approved grain level; stay below it)
export const SAFE = { top: 70, bottom: 820, sub: 860 };      // type baselines <= 820, subtitles below 860

// ---------------------------------------------------------------- ground: the continuous night (every shot starts on it, §13.11)
// o { glow: [x, y, r, a], col, warm 0..1 (solution part: warmer pool), snow 0..1, stars, seed }
export function night(ctx, t, o = {}) {
  B.ground(ctx, t, { glow: o.glow, col: o.warm ? mixHex(P.blue0, P.halo1, .55 * o.warm) : o.col, stars: o.stars ?? 60, seed: o.seed ?? 11, low: o.low });
  if ((o.snow ?? 1) > 0) snow(ctx, t, { a: o.snow ?? 1, seed: o.seed ?? 11 });
}
const FLAKES = (() => { const r = prng(1117), out = []; for (let i = 0; i < 140; i++) out.push([r(), r(), .6 + r() * 1.8, .25 + r() * .6, r() * 6.28]); return out; })();
// slow cream snow, never stops (ambient secondary motion; subordinate: alpha <= .35)
export function snow(ctx, t, o = {}) {
  const a = (o.a ?? 1) * .32; if (a <= 0) return; ctx.save(); ctx.fillStyle = P.cream; const ga = ctx.globalAlpha;   // P1 fix: multiply the inherited alpha (§13.15)
  for (const [x, y, s, v, ph] of FLAKES) {
    const yy = ((y * (H + 80) + t * 26 * v) % (H + 80)) - 40, xx = ((x * W + Math.sin(t * .4 * v + ph) * 26 + t * 6) % W + W) % W;
    ctx.globalAlpha = ga * a * (.4 + .6 * v); ctx.beginPath(); ctx.arc(xx, yy, s, 0, 7); ctx.fill();
  }
  ctx.restore();
}

// ---------------------------------------------------------------- figures: "du" (yellow raincoat, hood) and others (indigo, never yellow)
// h = height in px; breathing and a slow head move are built in (nothing stands still). o = f10 pose options (pose: stand/look/lift/point/
// reach/hold/walk/sit, flip, a). Upright always (§13.14).
export function you(ctx, x, y, h, t, o = {}) { return E.du(ctx, x, y + Math.sin(t * 1.3) * h * .004, h, { t, ...o }); }
export function other(ctx, x, y, h, t, o = {}) { return E.person(ctx, x, y + Math.sin(t * 1.2 + x) * h * .004, h, { t, ...o }); }

// ---------------------------------------------------------------- type (Instrument Serif: years, numbers, names; Inter caps: labels)
export const TYPE = { hero: 168, num: 120, mid: 80, name: 64, label: 30, caps: 24, src: 16 };
// label(): CAPS label rising in at u; o.gold for the one warm word
export function label(ctx, s, x, y, u, o = {}) { caps(ctx, s, x, y, u, { size: o.size ?? TYPE.caps, col: o.gold ? GOLD.lit : o.col ?? P.cream, align: o.align, spacing: o.spacing ?? .16, a: o.a }); }
// strike(): a gold line drawn through a word/area (u 0..1) — the film's "not" gesture
export function strike(ctx, x0, y, x1, u, o = {}) {
  if (u <= 0) return; const e = expoOut(u); ctx.save(); ctx.strokeStyle = o.col ?? GOLD.mark; ctx.lineWidth = o.w ?? 5; ctx.lineCap = 'round';
  ctx.shadowColor = rgba(GOLD.mark, (.6) * ctx.globalAlpha); ctx.shadowBlur = 10; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(lerp(x0, x1, e), y + (o.tilt ?? -6) * e); ctx.stroke(); ctx.restore();
}

// ---------------------------------------------------------------- KALENDERBLATT: your paper wall calendar 2027 (anchors only)
// Hangs from a nail (x, y = nail), spiral on top, cream page with month name (serif) and day grid. Never torn off (pages turn UP over the
// spiral), never a flat grid card, never in the window itself. o { w, page (0 = JAN … 11 = DEC), flip 0..1 (current page turning up),
// riffle 0..1 (all pages flutter once), marks: [[col,row,'tick'|'circle']], draw(ctx, gridBox) = pencil drawing inside the grid,
// scribble 0..1 (pencil guess on the page), lamp 0..1 (warm light), a }
const MONTHS = ['JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'];
export const MON3 = MONTHS.map((m) => m.slice(0, 3));
function pageFace(ctx, x, y, w, h, m, t, o) {
  ctx.fillStyle = lin(ctx, x, y, x + w * .3, y + h, [[0, PAPER.lit], [1, PAPER.body]]); ctx.beginPath(); ctx.roundRect(x, y, w, h, w * .015); ctx.fill();
  ctx.fillStyle = rgba(PAPER.edge, .5); ctx.fillRect(x, y + h - 3, w, 3);
  T(ctx, MONTHS[m], x + w * .07, y + h * .16, { size: w * .1, serif: true, col: PAPER.ink });
  T(ctx, '2027', x + w * .93, y + h * .16, { size: w * .05, weight: 600, col: PAPER.ink2, align: 'right', spacing: .12 });
  const gx = x + w * .07, gy = y + h * .24, gw = w * .86, gh = h * .68, cw = gw / 7, ch = gh / 5;
  ctx.strokeStyle = rgba(PAPER.ink2, .28); ctx.lineWidth = Math.max(1, w * .002);
  for (let i = 0; i <= 7; i++) { ctx.beginPath(); ctx.moveTo(gx + i * cw, gy); ctx.lineTo(gx + i * cw, gy + gh); ctx.stroke(); }
  for (let j = 0; j <= 5; j++) { ctx.beginPath(); ctx.moveTo(gx, gy + j * ch); ctx.lineTo(gx + gw, gy + j * ch); ctx.stroke(); }
  const start = (new Date(Date.UTC(2027, m, 1)).getUTCDay() + 6) % 7, days = new Date(Date.UTC(2027, m + 1, 0)).getUTCDate();
  for (let d = 1; d <= days; d++) { const k = start + d - 1, c = k % 7, r = Math.min(4, Math.floor(k / 7)); T(ctx, String(d), gx + c * cw + cw * .1, gy + r * ch + ch * .3, { size: w * .026, weight: 500, col: rgba(PAPER.ink2, .8) }); }
  for (const [c, r, kind] of o.marks || []) { const cx = gx + (c + .5) * cw, cy = gy + (r + .5) * ch; ctx.strokeStyle = GOLD.mark; ctx.lineWidth = w * .006; ctx.beginPath(); if (kind === 'circle') ctx.ellipse(cx, cy, cw * .46, ch * .42, -.1, 0, 7); else { ctx.moveTo(cx - cw * .2, cy); ctx.lineTo(cx - cw * .05, cy + ch * .2); ctx.lineTo(cx + cw * .25, cy - ch * .25); } ctx.stroke(); }
  if (o.draw) { ctx.save(); o.draw(ctx, [gx, gy, gw, gh], t); ctx.restore(); }
  if ((o.scribble ?? 0) > 0) pencil(ctx, gx + gw * .1, gy + gh * .3, gw * .8, gh * .4, o.scribble, 2027);
}
// pencil(): hand-written graphite scribble lines growing with u (no readable text)
export function pencil(ctx, x, y, w, h, u, seed = 1) {
  const r = prng(seed), n = 3; ctx.save(); ctx.strokeStyle = rgba(PAPER.ink, .75); ctx.lineWidth = 2.4; ctx.lineCap = 'round';
  for (let l = 0; l < n; l++) { const k = clamp(u * n - l); if (k <= 0) break; ctx.beginPath(); const yy = y + l * h / n; for (let i = 0; i <= 40 * k; i++) { const xx = x + (i / 40) * w * (l === n - 1 ? .6 : 1); ctx.lineTo(xx, yy + Math.sin(i * 1.7 + r() * 2) * h * .06); } ctx.stroke(); }
  ctx.restore();
}
const FLIP_P = Math.log(Math.acos(1 / 3) / Math.PI) / Math.log(.5);   // f^P maps .5 to acos(1/3)/π, so the eased angle is π/2 at f = .5
export function wallCalendar(ctx, x, y, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const w = o.w ?? 520, h = w * 1.25, px = x - w / 2, py = y + 30, m = o.page ?? 0;
  ctx.save(); ctx.globalAlpha *= a;
  if ((o.lamp ?? 1) > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, x - w * .2, py + h * .2, w * 1.3, [[0, rgba(P.halo0, .22 * (o.lamp ?? 1))], [1, rgba(P.halo0, 0)]]); ctx.fillRect(px - w, py - h * .5, w * 3, h * 2); ctx.restore(); }
  ctx.strokeStyle = rgba(P.shade0, .8); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(px + w * .2, py); ctx.moveTo(x, y); ctx.lineTo(px + w * .8, py); ctx.stroke();
  ctx.fillStyle = P.shade0; ctx.beginPath(); ctx.arc(x, y, 5, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(P.night0, .35); ctx.fillRect(px + 10, py + 14, w, h);            // paper shadow on the wall (lamp from top left)
  for (let i = 3; i >= 1; i--) { ctx.fillStyle = mixHex(PAPER.body, PAPER.edge, .3 + i * .1); ctx.fillRect(px + i * 2, py + h - 2 + i * 2, w - i * 2, 3); }   // page stack
  const rif = o.riffle ?? 0, sway = Math.sin(t * .9) * .004 + Math.sin(rif * Math.PI * 6) * .03 * Math.sin(Math.PI * rif);
  ctx.save(); ctx.translate(x, py); ctx.rotate(sway); ctx.translate(-x, -py);
  const nx = o.under === 'next' ? (o.flip ?? 0) > 0 : (o.flip ?? 0) >= .5;   // under: 'next' = the page beneath the turning one is already the next page (no switch at f = .5; riffles, smooth.py 24.12.)
  pageFace(ctx, px, py, w, h, Math.min(11, m + (nx ? 1 : 0)), t, nx ? { marks: o.nextMarks } : o);
  const f = o.flip ?? 0;
  if (f > 0 && f < 1) {   // the turning page: foreshortened up over the spiral (cosine), its back cream-grey
    // P3 fix: the page turns on over the top and folds away against the wall (it used to stand full height above the spiral at f → 1 and vanish in one frame)
    const th = 1.5 * Math.PI * (1 - Math.cos(Math.PI * f ** FLIP_P)) / 2, k = Math.cos(th), hh = h * Math.abs(k);   // one smooth ease over 0 … 3π/2, edge-on (π/2) exactly at f = .5 where the face below switches
    ctx.save(); if (k > 0) { ctx.beginPath(); ctx.rect(px, py, w, hh); ctx.clip(); pageFace(ctx, px, py, w, h, m, t, o); }
    else if (o.fold !== false) { ctx.fillStyle = mixHex(PAPER.body, PAPER.edge, .5); ctx.fillRect(px, py - hh, w, hh); }   // fold: false (riffles): no fold-over above the spiral (it strobed at ~9 pages/s)
    ctx.restore(); ctx.fillStyle = rgba(P.night0, .25 * Math.sin(Math.PI * f)); ctx.fillRect(px, py, w, h * .2);
  }
  ctx.restore();
  for (let i = 0; i < 14; i++) { const sx = px + w * (.06 + i * .88 / 13); ctx.strokeStyle = P.shade1; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(sx, py, 5, 11, 0, Math.PI * .9, Math.PI * 2.1); ctx.stroke(); }
  ctx.restore();
}

// ---------------------------------------------------------------- the machines' calendar: a pad of thin cyan light sheets
// Flips WEIGHTLESS (no overshoot), ten for every paper page. (x, y) = pad centre. o { w, flips (float, pages turned so far), count (show
// counter), a, label }. A flip = sheet lifts and dissolves upward as light. Never a split-flap board (#98/#77): no hinged flaps, no letters.
export function lightCalendar(ctx, x, y, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const w = o.w ?? 300, h = w * 1.2, f = o.flips ?? 0, n = Math.floor(f), u = f - n;
  ctx.save(); ctx.globalAlpha *= a; ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = rad(ctx, x, y, w * 1.4, [[0, rgba(CYAN.body, .22)], [1, rgba(CYAN.deep, 0)]]); ctx.fillRect(x - w * 1.5, y - h * 1.3, w * 3, h * 2.6);
  for (let i = 5; i >= 0; i--) { const yy = y + i * 4; ctx.fillStyle = rgba(CYAN.body, .025 + .01 * (5 - i)); ctx.fillRect(x - w / 2 + i * 2, yy - h / 2, w, h); }
  ctx.strokeStyle = rgba(CYAN.core, .55 + .15 * Math.sin(t * 2.1)); ctx.lineWidth = 2; ctx.strokeRect(x - w / 2, y - h / 2, w, h);
  for (let r = 0; r < 4; r++) { ctx.fillStyle = rgba(CYAN.core, .18); ctx.fillRect(x - w * .38, y - h * .25 + r * h * .16, w * .76 * (.5 + .5 * ((r * 37 + n * 13) % 7) / 7), 3); }
  if (u > 0) { const lift = expoOut(u); ctx.save(); ctx.translate(x, y - h / 2); ctx.transform(1, 0, -.4 * lift, 1 - lift * .9, 0, -lift * h * .25); ctx.globalAlpha *= (1 - u) * Math.min(1, u / .12);   // P1 fix: the lifting sheet fades in over its first 12 % (was a one-frame pop)
    ctx.fillStyle = rgba(CYAN.core, .35); ctx.fillRect(-w / 2, 0, w, h); ctx.restore(); }
  ctx.restore();
  if (o.count) T(ctx, String(Math.min(o.count, n + (u > .5 ? 1 : 0))), x, y + h / 2 + 70, { size: 54, serif: true, col: CYAN.core, align: 'center', a });
  if (o.label) label(ctx, o.label, x, y - h / 2 - 28, 1, { align: 'center', col: CYAN.body });
}
// flipsAt(): the 10:1 signature timing — paper page turns once over [t0, t0+dur]; the light pad turns ten in the same window (eased start)
export const flipsAt = (t, t0, dur, n = 10) => n * sineIO(span(t, t0, t0 + dur));

// ---------------------------------------------------------------- LEISTE: month strip 2027 · J F M A M J J A S O N D (chapters 2 and 4)
// o { active 0..11 (float: the gold glow slides), circle: index (pencil circle drawn by o.circleU), y, a }
export function monthStrip(ctx, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const y = o.y ?? 92, x0 = o.x ?? 640, step = o.step ?? 56;
  ctx.save(); ctx.globalAlpha *= a;
  T(ctx, '2027', x0 - 40, y + 9, { size: 30, serif: true, col: P.cream, align: 'right' });
  ctx.fillStyle = rgba(P.cream, .25); ctx.fillRect(x0 - 10, y + 22, step * 12, 2);
  for (let i = 0; i < 12; i++) {
    const k = o.active == null ? 0 : clamp(1 - Math.abs(o.active - i)), cx = x0 + step * (i + .5);
    if (k > 0) { ctx.fillStyle = rgba(GOLD.mark, .9 * k); ctx.fillRect(cx - step * .38, y + 20, step * .76, 4); }
    T(ctx, 'JFMAMJJASOND'[i], cx, y + 8, { size: 22, weight: 600, col: mixHex(INK.sub, GOLD.core, k), align: 'center' });
  }
  if (o.circle != null && (o.circleU ?? 0) > 0) { const cx = x0 + step * (o.circle + .5), e = expoOut(o.circleU); ctx.strokeStyle = GOLD.mark; ctx.lineWidth = 3; const sw = 6.5 * e; ctx.beginPath(); ctx.ellipse(cx, y, step * .5, 26, -.15, -1.6, -1.6 + Math.min(sw, 5.9)); if (sw > 5.9) ctx.ellipse(cx, y, step * .5, 26, -.15, 4.3, -1.6 + sw); ctx.stroke(); }   // two segments: a sweep > 2π draws nothing in @napi-rs/canvas
  ctx.restore();
}

// ---------------------------------------------------------------- LICHTERKETTE: the bet's ten tasks as ten bulbs on a sagging wire
// o { x0, x1, y, sag, lit: [0..1 x10] (cyan = a machine pulled it off), tags: [string x10] (paper tag under each), unroll 0..1, big: [8,9,10]}
export function bulbWire(ctx, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const x0 = o.x0 ?? 160, x1 = o.x1 ?? 1760, y = o.y ?? 170, sag = o.sag ?? 60, un = o.unroll ?? 1;
  const pt = (u) => [lerp(x0, x1, u), y + sag * Math.sin(Math.PI * u) + Math.sin(t * .8 + u * 4) * 3];
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = rgba(STEEL.lit, .7); ctx.lineWidth = 2; ctx.beginPath();
  for (let i = 0; i <= 60 * un; i++) { const [px, py] = pt(i / 60); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke();
  for (let i = 0; i < 10; i++) {
    const u = (i + .5) / 10; if (u > un) break; const [bx, by] = pt(u), sw = Math.sin(t * 1.1 + i * .7) * .06, r = (o.big || []).includes(i + 1) ? 20 : 15, L = clamp(o.lit?.[i] ?? 0);
    ctx.save(); ctx.translate(bx, by); ctx.rotate(sw);
    ctx.fillStyle = STEEL.deep; ctx.fillRect(-r * .45, 0, r * .9, r * .7);
    if (L > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, 0, r * 1.9, r * 5, [[0, rgba(CYAN.body, .5 * L)], [1, rgba(CYAN.deep, 0)]]); ctx.fillRect(-r * 5, -r * 3, r * 10, r * 10); ctx.restore(); }
    ctx.fillStyle = L > 0 ? mixHex('#1a2350', CYAN.core, L) : '#1a2350'; ctx.strokeStyle = rgba(STEEL.lit, .6); ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.ellipse(0, r * 1.8, r, r * 1.2, 0, 0, 7); ctx.fill(); ctx.stroke();
    const tag = o.tags?.[i]; if (tag) { ctx.strokeStyle = rgba(PAPER.edge, .7); ctx.beginPath(); ctx.moveTo(0, r * 3); ctx.lineTo(0, r * 3 + 30); ctx.stroke();
      const tw = Math.max(60, capsW(tag, 14, .12) + 18); ctx.fillStyle = PAPER.body; ctx.fillRect(-tw / 2, r * 3 + 30, tw, 30); T(ctx, tag, 0, r * 3 + 50, { size: 14, weight: 600, col: PAPER.ink, align: 'center', spacing: .12 }); }
    ctx.restore();
  }
  ctx.restore();
}

// ---------------------------------------------------------------- EINSATZ: the two stakes, gold bars 1 : 10 (dataviz: one axis, baseline)
// o { x, base (baseline y), unit (px for $2,000), uL, uR (grow 0..1), names: [l, r], amounts: ['$20,000','$2,000'] }
export function stakes(ctx, t, o = {}) {
  const x = o.x ?? 960, base = o.base ?? 760, unit = o.unit ?? 48, bw = 90, gap = 260;
  const bars = [[x - gap / 2, 10 * unit * expoOut(o.uL ?? 1), o.amounts?.[0] ?? '10 ×', o.names?.[0]], [x + gap / 2, unit * expoOut(o.uR ?? 1), o.amounts?.[1] ?? '1 ×', o.names?.[1]]];
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.fillStyle = rgba(P.cream, .3); ctx.fillRect(x - gap, base, gap * 2, 2);
  for (const [bx, hh, amt, nm] of bars) { if (hh <= .5) continue; ctx.fillStyle = lin(ctx, 0, base - hh, 0, base, [[0, GOLD.lit], [1, GOLD.shade]]); ctx.beginPath(); ctx.roundRect(bx - bw / 2, base - hh, bw, hh, [8, 8, 0, 0]); ctx.fill();
    T(ctx, amt, bx, base - hh - 18, { size: 40, serif: true, col: P.cream, align: 'center' }); if (nm) label(ctx, nm, bx, base + 40, 1, { align: 'center', size: 20 }); }
  ctx.restore();
}

// ---------------------------------------------------------------- STUNDEN: hour tiles (1 cream tile = 1 hour of a person's work)
// stack of n tiles in a grid at (x, base), cols per row; o { n, cols, s (tile px), dashed (outline only), a, grow 0..1 }
export function hourTiles(ctx, x, base, o = {}) {
  const n = Math.round((o.n ?? 10) * clamp(o.grow ?? 1)), cols = o.cols ?? 10, s = o.s ?? 18, g = Math.max(1, s * .18);
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  for (let i = 0; i < n; i++) { const c = i % cols, r = Math.floor(i / cols), px = x + c * (s + g) - cols * (s + g) / 2, py = base - (r + 1) * (s + g);
    if (o.dashed) { ctx.strokeStyle = rgba(P.cream, .55); ctx.setLineDash([4, 3]); ctx.strokeRect(px, py, s, s); ctx.setLineDash([]); } else { ctx.fillStyle = (i * 7) % 11 ? PAPER.body : PAPER.lit; ctx.fillRect(px, py, s, s); } }
  ctx.restore();
}

// ---------------------------------------------------------------- BAUCHBINDE: ORIGINAL FOOTAGE · NAME · SOURCE · DATE (bottom left, y 772)
export function lowerThird(ctx, t, t0, t1, name, line, o = {}) {
  const lu = o.quick ? span(t, t0 + .08, t0 + .5) * (1 - span(t, t1 - .32, t1 - .02)) : span(t, t0 + .25, t0 + 1) * (1 - span(t, t1 - .55, t1 - .05)); if (lu <= 0) return;   // quick: one window per camera shot
  const x = o.x ?? 120, y = o.y ?? 772, k = rise(lu);
  ctx.save(); ctx.fillStyle = lin(ctx, 0, 560, 0, 860, [[0, rgba('#05070f', 0)], [1, rgba('#05070f', .55 * lu)]]); ctx.fillRect(0, 560, W, 300);
  ctx.fillStyle = rgba(GOLD.lit, k); ctx.fillRect(x - 26, y - 46, 5, 96 * k);
  big(ctx, name, x, y, 52, lu);
  const parts = line.split(' · '), head = parts.shift();
  caps(ctx, head, x + 2, y + 44, span(lu, .2, 1), { size: 20, col: GOLD.lit });
  if (parts.length) caps(ctx, '· ' + parts.join(' · '), x + 12 + capsW(head, 20, .16), y + 44, span(lu, .3, 1), { size: 20, col: P.cream, spacing: .14 });
  ctx.restore();
}

// ---------------------------------------------------------------- ZITAT-/AUDIO-KARTE: original audio without usable picture (Clark C4/C5)
// A designed card, never the lecture slide: night card, a cyan waveform driven by the slot's word times (louder while a word is spoken),
// the quote rising word by word as spoken (centre), and the lower third. words = [[word, start, end]] (clip timing) or spread evenly.
let CFG = {}; try { CFG = JSON.parse(fs.readFileSync(new URL('../audio/clips_cfg.json', import.meta.url), 'utf8')); } catch {}
let CJ = {}; try { for (const c of JSON.parse(fs.readFileSync(new URL('../audio/clips.json', import.meta.url), 'utf8')).clips || []) CJ[c.id] = c; } catch {}
// cueAt = measured line starts (s from the slot start, pocketsphinx alignment on the real cut, audio/clips.json; null while a placeholder) · cueEnd = end of speech
// lt = lower-third windows [[from, to|null, name, line]] in s from the slot start (clips_cfg.json lt_windows: one per camera shot, e.g. C1 Erdil / Dwarkesh / Erdil)
export const clipInfo = (id) => { const c = CFG[id] || {}, j = CJ[id] || {}, real = j.cues && !j.placeholder;
  return { speaker: c.speaker || id, quote: c.transcript || '', lt_name: c.lt_name || (c.speaker || id).toUpperCase(), lt_line: c.lt_line || 'ORIGINAL FOOTAGE', cues: c.cues || [],
    cueAt: real && j.cues.length === (c.cues || []).length ? j.cues.map((q) => q[0]) : null, cueEnd: real ? j.cue_end : null, lt: c.lt_windows || null }; };
// the lower third(s) of a clip slot: one window per camera shot when clips_cfg has lt_windows, else one over the whole slot
export function clipLowerThirds(ctx, t, c, I) {
  if (!I.lt) { lowerThird(ctx, t, c.start, c.end, I.lt_name, I.lt_line); return; }
  for (const [a, b, name, line] of I.lt) lowerThird(ctx, t, c.start + a, b == null ? c.end : c.start + b, name, line, { quick: true });
}
function spreadWords(q, t0, t1) { const ws = q.split(' '), d = (t1 - t0 - 1.2) / ws.length; return ws.map((w, i) => [w, t0 + .4 + i * d, t0 + .4 + (i + .8) * d]); }
// words with times from the measured cue starts: each cue's words spread over its window (cue start .. next cue start / end of speech)
export function cueWindows(I, t0) { const st = I.cueAt, e = I.cueEnd ?? st[st.length - 1] + 1.5; return st.map((a, i) => [t0 + a, t0 + Math.max(a + .3, (i + 1 < st.length ? st[i + 1] : e) - .15)]); }
function cueWords(I, t0) { const out = []; cueWindows(I, t0).forEach(([a, b], i) => { const ws = I.cues[i].split(' '); ws.forEach((w, k) => out.push([w, a + (b - a) * k / ws.length, a + (b - a) * (k + .8) / ws.length])); }); return out; }
export function audioCard(ctx, t, c, I, o = {}) {
  const t0 = c.start, t1 = c.end, words = o.words || (I.cueAt ? cueWords(I, t0) : spreadWords(I.quote, t0, t1));
  night(ctx, t, { glow: [960, 420, 1000, .4], snow: .4, stars: 40, seed: 5 });
  const speaking = words.reduce((m, [, a, b]) => Math.max(m, span(t, a - .05, a + .08) * (1 - span(t, b, b + .15))), 0);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(CYAN.body, .8); ctx.lineWidth = 3; ctx.beginPath();
  for (let i = 0; i <= 240; i++) { const x = 360 + i * 5, env = Math.sin(Math.PI * i / 240), v = (Math.sin(i * .9 + t * 17) * .6 + Math.sin(i * .37 - t * 9) * .4) * env * (12 + 70 * speaking); i ? ctx.lineTo(x, 250 + v) : ctx.moveTo(x, 250 + v); }
  ctx.stroke(); ctx.restore();
  const size = words.length > 24 ? 50 : 58, lines = B.wrap(words.map((w) => w[0]).join(' '), size, 1400); let n = 0;
  lines.forEach((ln, li) => { const lw = measure(ln, size, true); let xx = 960 - lw / 2;
    for (const wd of ln.split(' ')) { const tw = words[n]?.[1] ?? t0, k = span(t, tw - .1, tw + .35); if (k > 0) maskLine(ctx, [[wd, 0]], xx, 420 + li * size * 1.25, size, rise(k), { glow: true }); xx += measure(wd + ' ', size, true); n++; } });
  T(ctx, '“', 960 - Math.min(1400, measure(lines[0] || '', size, true)) / 2 - 50, 440, { size: 140, serif: true, col: GOLD.lit, a: .5 * span(t, t0, t0 + .6) });
  lowerThird(ctx, t, t0, t1, I.lt_name, I.lt_line);
}

// ---------------------------------------------------------------- CLIPS: one full-frame shot per slot (C1-C5, anchored on the slot)
// Video slots (C1, C2, C3): frames from $F111CLIPS/<id>/f00001.jpg (tools/clipframes.py); missing frames → the same card as audio (quote
// plate) until the cut exists. Clark (C4, C5): ALWAYS the audio card (the source shows only a slide). IDs are the timing ids, never K-names.
export const VIDEO = ['C1', 'C2', 'C3'], AUDIO_ONLY = ['C4', 'C5'];
const DIR = (process.env.F111CLIPS || '/tmp/claude-0/f111/clipframes/').replace(/\/?$/, '/');
const nF = new Map(), cache = new Map();
const count = (id) => { if (!nF.has(id)) { let n = 0; try { n = fs.readdirSync(DIR + id).filter((f) => /^f\d{5}\.jpg$/.test(f)).length; } catch {} nF.set(id, n); } return nF.get(id); };
const fpath = (id, k) => `${DIR}${id}/f${String(k).padStart(5, '0')}.jpg`;
const frameAt = (Tm, id, t, c) => { if (!VIDEO.includes(id) || c.placeholder || !count(id)) return 0; return Math.max(1, Math.min(count(id), Math.floor((t - c.start) * 30 + 1e-6) + 1)); };
export async function prepareClipFrames(Tm, t) {
  for (const id of VIDEO) { const c = Tm.clip(id); if (!c || t < c.start - 1.2 || t > c.end + 1.5) continue; const k = frameAt(Tm, id, t, c); if (!k) continue;
    const f = fpath(id, k); if (cache.has(f)) continue; if (cache.size > 24) cache.delete(cache.keys().next().value); cache.set(f, await loadImage(fs.readFileSync(f))); }
}
export function clipFull(ctx, t, Tm, id) {
  const c = Tm.clip(id); if (!c) return; const I = clipInfo(id), k = frameAt(Tm, id, t, c), fr = k ? cache.get(fpath(id, k)) : null;
  ctx.fillStyle = '#05070f'; ctx.fillRect(-W, -H, W * 3, H * 3);
  if (!fr) { audioCard(ctx, t, c, I); return; }
  const s = Math.max(W / fr.width, H / fr.height); ctx.drawImage(fr, W / 2 - fr.width * s / 2, H / 2 - fr.height * s / 2, fr.width * s, fr.height * s);
  clipLowerThirds(ctx, t, c, I);
}
// the clip shot; o.out = carrier into the next shot (default: pull back into o.into = [x, y, w] 16:9 of the next shot)
export function clipShot(Tm, R, id, nextId, o = {}) {
  const c = Tm.clip(id); if (!c) return null; const lead = Math.max(.3, Math.min(.8, (R[nextId] ?? c.end + .6) - c.end)), into = o.into || [720, 360, 480];
  return { id, clip: true, pre: o.pre ?? 0, out: o.out || { k: 'pull', lead, dur: lead + .55, ease: sineIO, fadeFrom: .45, fadeTo: .95, radius: 12, win: [into[0], into[1], into[2], into[2] * 9 / 16] },
    draw(ctx, t) { clipFull(ctx, t, Tm, id); } };
}

// ---------------------------------------------------------------- MID-ROLL: hard picture cut on the studio time (REGELN; 4 in this film)
// midroll(Tm, R, i, firstRowId) → pre for the first shot after mid-roll i, so it starts EXACTLY on the cut (studio_time). The shot before
// keeps out: { k: 'cut' }. Shape rhyme: the last element of A and the first of B share position and size (docs/MOTION.md §8).
export const midroll = (Tm, R, i, rowId) => R[rowId] - Tm.MR(i);
export const MR_ROWS = { 1: ['1.16', '2.01'], 2: ['2.42', '3.01'], 3: ['3.57', '4.01'], 4: ['4.45', '5.01'] };

// ---------------------------------------------------------------- year roll: 2026 → 2027 (channel stamp), then shrinks into the HUD tag
export function yearRoll(ctx, t, t0, o = {}) {
  const u = span(t, t0, t0 + .9), shrink = smooth(span(t, o.hud ?? t0 + 99, (o.hud ?? t0 + 99) + 1.1)), size = lerp(o.size ?? 260, 34, shrink);
  const x = lerp(o.x ?? 960, 150, shrink), y = lerp(o.y ?? 560, 92, shrink);
  ctx.save(); T(ctx, '202', x - measure('7', size, true) / 2, y, { size, serif: true, col: P.cream, align: 'right' });
  ctx.beginPath(); ctx.rect(x - size, y - size * .95, size * 2, size * 1.15); ctx.clip(); const k = B.back(u);
  T(ctx, '6', x - measure('6', size, true) / 2, y - k * size * 1.05, { size, serif: true, col: P.cream });
  T(ctx, '7', x - measure('7', size, true) / 2, y + (1 - k) * size * 1.05, { size, serif: true, col: mixHex(P.cream, GOLD.lit, .4) });
  ctx.restore();
}

// ---------------------------------------------------------------- ENDKARTE: the calm 15 s end picture (END row)
// Your window at first light of 1 January (warm dawn), the 2027 calendar on the inner wall with its last page written, snow, the disc
// small and calm far away. Left and right thirds stay free for YouTube end-screen cards; centre band holds the picture. No text.
export function endCard(ctx, t, t0, o = {}) {
  const u = span(t, t0, t0 + 12);
  night(ctx, t, { glow: [960, 760, 1400, .5 + .3 * u], warm: .6 + .4 * u, snow: .7, stars: 40 });
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, 600, 0, H, [[0, rgba(P.halo1, 0)], [1, rgba(P.halo1, .25 * u)]]); ctx.fillRect(0, 600, W, H - 600); ctx.restore();
  B.machine(ctx, 1260, 520, 16, t, { pupil: false, a: .7 });
  ctx.fillStyle = '#0b1030'; ctx.fillRect(760, 300, 400, 480); ctx.fillStyle = rgba(P.halo0, .18 + .1 * u); ctx.fillRect(780, 320, 360, 440);   // the window
  wallCalendar(ctx, 960, 360, t, { w: 210, page: 11, scribble: 1, lamp: .5 + .5 * u });
  you(ctx, 880, 760, 150, t, { pose: 'look' });
}

// ---------------------------------------------------------------- placeholder animatic (until a builder replaces a row)
// Every row of data/rows.json gets a calm card: id, type, the planned picture ("zeigt wörtlich") and the sentence being spoken.
const ROWS = JSON.parse(fs.readFileSync(new URL('../data/rows.json', import.meta.url), 'utf8'));
export const rowInfo = (id) => ROWS.find((r) => r.id === id);
const TC = { E: CYAN.body, M: GOLD.lit, S: P.halo0, C: STEEL.lit };
export function placeholder(ctx, t, s, id) {
  const r = rowInfo(id) || { id, type: 'E', shows: '' }, u = span(t, s.a, s.a + .6);
  night(ctx, t, { glow: [960, 480, 1100, .45], seed: id.length * 7 });
  ctx.save(); ctx.globalAlpha *= .9;
  T(ctx, `${id} · ${({ E: 'EXPL', M: 'MIX', S: 'SZENE', C: 'CLIP' })[r.type]}${r.flag ? ' · ' + r.flag : ''} · P${r.pkg ?? '?'} · ${r.file ?? ''}`, 120, 200, { size: 24, weight: 600, col: TC[r.type], spacing: .12 });
  const lines = B.wrap(r.shows || '', 34, 1600, false, 500).slice(0, 8);
  lines.forEach((ln, i) => maskLine(ctx, [[ln, 0]], 120, 300 + i * 50, 34, rise(span(u, i * .06, .6 + i * .06)), { serif: false, weight: 500, col: P.cream, glow: false }));
  const line = s.T?.row?.(id)?.text; if (line) T(ctx, line.length > 110 ? line.slice(0, 107) + '…' : line, 120, 760, { size: 30, serif: true, col: INK.sub });
  ctx.restore();
  B.machine(ctx, 1700, 760, 10, t, { pupil: false, a: .5 });   // a living element: placeholders never freeze
}
// stub shots for a list of row ids (scene files return these until built)
export function placeholderShots(ids, Tm, R) {
  const mrPre = (id) => { for (const [i, [, b]] of Object.entries(MR_ROWS)) if (b === id) return midroll(Tm, R, Number(i), id); return 0; };
  return ids.filter((id) => R[id] != null).map((id) => Tm.clip(id) ? clipShot(Tm, R, id, null, { out: { k: 'cut' } }) : id === 'END' ? { id, out: { k: 'cut' }, draw(ctx, t, s) { endCard(ctx, t, s.a); } } : { id, placeholder: true, pre: mrPre(id), out: { k: 'cut' }, draw(ctx, t, s) { placeholder(ctx, t, s, id); } });
}
