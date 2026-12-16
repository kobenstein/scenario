// Film 97 · builder B1 (c02 · c03 · c04): own helpers on top of lib/f97_kit.mjs (the kit stays the lead's; nothing here is shared with B2/B3).
// Same rules as the kit: pure functions of t, seeded randomness only, no canvas / pattern created per frame, never setTransform.
import * as K from './f97_kit.mjs';
import { createCanvas } from '@napi-rs/canvas';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, expoIn, drift, halo, T, caps, capsW, measure, maskLine, rise, prng,
  GOLD, STEEL, SHEET, KG, CH, CYAN, NIGHT, INK, PAPER, WIN, CITY, SKY } = K;
const { lin, rad } = K;

// ---------------------------------------------------------------- small shared helpers (as in c01)
export const zoomAt = (ctx, z, fx, fy) => { ctx.translate(fx, fy); ctx.scale(z, z); ctx.translate(-fx, -fy); };
export const zr = (r, z, fx, fy) => [fx + (r[0] - fx) * z, fy + (r[1] - fy) * z, r[2] * z, r[3] * z];
export const zp = (p, z, fx, fy) => [fx + (p[0] - fx) * z, fy + (p[1] - fy) * z];
export const pulse = (t, t0, d = .5) => Math.sin(Math.PI * span(t, t0, t0 + d));
// the start times of the n words of a row (in spoken order): robust against short words that a prefix search would mis-hit
export const rowWords = (s, id, n) => { const ws = s.T.words, i = ws.findIndex((w) => w.s >= s.r(id) - 1e-3); return ws.slice(i, i + n).map((w) => w.s); };
// camera for a K.view world so that an object of plane d, centred at (X, Y) with width SW, sits on screen at (sx, sy) with width sw
export function camFor(d, X, Y, SW, sx, sy, sw, fx = W / 2, fy = H / 2) {
  const zd = sw / SW, z = Math.pow(zd, 1 / d);
  return { x: (X - fx - (sx - fx) / zd) / d, y: (Y - fy - (sy - fy) / zd) / d, z, fx, fy };
}
// a serif word that swaps to another one inside one invisible mask (the old leaves upward, the new rises): centred at (x, y)
export function swapWord(ctx, a, b, x, y, size, u, o = {}) {
  const e = quartIO(clamp(u)), wa = measure(a, size), wb = measure(b, size), mw = Math.max(wa, wb);
  ctx.save(); ctx.beginPath(); ctx.rect(x - mw / 2 - size, y - size * 1.05, mw + size * 2, size * 1.38); ctx.clip();
  if (e < 1) T(ctx, a, x, y - e * size * 1.2, { size, serif: true, col: o.colA ?? P.cream, align: 'center', a: o.a ?? 1 });
  if (e > 0) T(ctx, b, x, y + (1 - e) * size * 1.2, { size, serif: true, col: o.colB ?? P.cream, align: 'center', a: o.a ?? 1 });
  ctx.restore();
}

// ---------------------------------------------------------------- M.02 / M.03: Musk's two products as plain symbols (no logos)
// chipIcon(ctx, x, y, s, t, o): a plain chip: a square body with pins on all four sides, a faint cyan die (A.I.). (x, y) = centre, s = size.
export function chipIcon(ctx, x, y, s, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0 || s <= 0) return; const b = s * .62, d = s * .3;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot ?? 0);
  ctx.fillStyle = STEEL.base; for (let side = 0; side < 4; side++) { ctx.save(); ctx.rotate(side * Math.PI / 2); for (let i = 0; i < 4; i++) { const px = -b * .36 + i * b * .24; ctx.beginPath(); ctx.roundRect(px - s * .028, -b / 2 - s * .13, s * .056, s * .15, s * .02); ctx.fill(); } ctx.restore(); }
  ctx.fillStyle = lin(ctx, 0, -b / 2, 0, b / 2, [[0, mixHex(STEEL.shade, STEEL.base, .35)], [1, STEEL.deep]]); ctx.beginPath(); ctx.roundRect(-b / 2, -b / 2, b, b, s * .06); ctx.fill();
  ctx.strokeStyle = rgba(STEEL.lit, .75); ctx.lineWidth = Math.max(1, s * .02); ctx.stroke();
  halo(ctx, 0, 0, d * 1.5, .35 + .08 * Math.sin(t * 1.3), CYAN.body, CYAN.core);
  ctx.fillStyle = lin(ctx, 0, -d / 2, 0, d / 2, [[0, mixHex(CYAN.body, STEEL.core, .3)], [1, CYAN.deep]]); ctx.beginPath(); ctx.roundRect(-d / 2, -d / 2, d, d, s * .03); ctx.fill();
  ctx.restore();
}
// armIcon(ctx, x, y, s, t, o): the robot-arm symbol: a pale silhouette on a small base plate (only as a product symbol, never a worker)
export function armIcon(ctx, x, y, s, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0 || s <= 0) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = rgba(STEEL.shade, .8); ctx.beginPath(); ctx.roundRect(x - s * .36, y + s * .36, s * .72, s * .07, s * .03); ctx.fill(); ctx.restore();
  K.robotArm(ctx, x - s * .05, y + s * .37, s * .95, t * .7, { col: mixHex(STEEL.base, STEEL.lit, .3), ph: o.ph ?? 1.1, a });
}
// makerTag(ctx, t, o): a paper maker's tag hanging on a string from an anchor point. o { ax, ay (anchor), len (string), w, h, drop 0..1 (the
//   string unrolls, the tag falls in with a small bounce), swing (rad), text, a }. Returns { L: [x, y], R: [x, y] } = the symbol slots (screen).
export function makerTag(ctx, t, o = {}) {
  const a = o.a ?? 1, w = o.w ?? 760, h = o.h ?? 110, len = o.len ?? 60, drop = clamp(o.drop ?? 1);
  const k = drop < 1 ? 1 - (1 - drop) ** 3 + .06 * Math.sin(Math.PI * drop) : 1, ax = o.ax ?? W / 2, ay = o.ay ?? 640, sw = o.swing ?? 0;
  const slotY = h * .5, slots = { L: [ax - w / 2 + h * .62, 0], R: [ax + w / 2 - h * .62, 0] };
  const top = len * k, rot = (pt) => { const dx = pt[0] - ax, dy = pt[1], c = Math.cos(sw), si = Math.sin(sw); return [ax + dx * c - dy * si, ay + dx * si + dy * c]; };
  if (a <= 0 || drop <= 0) return { L: rot([slots.L[0], top + slotY]), R: rot([slots.R[0], top + slotY]) };
  ctx.save(); ctx.globalAlpha *= a * clamp(drop * 4); ctx.translate(ax, ay); ctx.rotate(sw);
  ctx.strokeStyle = rgba(P.cream, .75); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, top + 16); ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.rect(-w, 0, w * 2, top + h + 40); ctx.clip();   // the tag comes down out of the quote's baseline
  ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.roundRect(-w / 2 + 8, top + 12, w, h, 10); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, top, 0, top + h, [[0, PAPER.lit], [1, PAPER.body]]); ctx.beginPath(); ctx.roundRect(-w / 2, top, w, h, 10); ctx.fill();
  ctx.strokeStyle = rgba(PAPER.edge, .9); ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = PAPER.edge; ctx.beginPath(); ctx.arc(0, top + 16, 8, 0, 7); ctx.fill(); ctx.fillStyle = P.night0; ctx.beginPath(); ctx.arc(0, top + 16, 4.5, 0, 7); ctx.fill();
  T(ctx, o.text ?? 'HE BUILDS THE ROBOTS', 0, top + h * .66, { size: o.size ?? 32, weight: 600, col: PAPER.ink, align: 'center', spacing: .16, a: clamp(drop * 2 - .6) });
  ctx.restore(); ctx.restore();
  return { L: rot([slots.L[0], top + slotY]), R: rot([slots.R[0], top + slotY]) };
}

// ---------------------------------------------------------------- M.04–M.06: the two cards (OPTIONAL splits: UNNECESSARY | OPTIONAL)
export const CARDF = (r) => [r[0] + 22, r[1] + 22, r[2] - 44, r[3] - 150];   // the card's window (field)
// card97(ctx, t, r, o): a card [x, y, w, h]: a window (field) on top, a caption band under it. o { label, label2, swap 0..1 (label → label2),
//   warm 0..1 (the caption glows gold), edge 0..1 (the frame warms to gold), inside(ctx, field) (draws into the window, clipped), empty 0..1
//   (dashed edge: an empty field), grow 0..1 (the frame grows out of the caption), a }. Returns the field rect.
export function card97(ctx, t, r, o = {}) {
  const [x, y, w, h] = r, f = CARDF(r), a = o.a ?? 1, g = clamp(o.grow ?? 1); if (a <= 0) return f;
  const capY = y + h - 44, size = o.size ?? 80;
  ctx.save(); ctx.globalAlpha *= a;
  if (g > 0) {
    const e = quartIO(g), gx = lerp(x + w * .3, x, e), gw = lerp(w * .4, w, e), gy = lerp(capY - size * .9, y, e), gh = lerp(size * 1.3, h, e);
    ctx.save(); ctx.globalAlpha *= clamp(g * 3);
    ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(gx + 10, gy + 16, gw, gh, 20); ctx.fill();
    ctx.fillStyle = lin(ctx, 0, gy, 0, gy + gh, [[0, NIGHT.c], [1, NIGHT.a]]); ctx.beginPath(); ctx.roundRect(gx, gy, gw, gh, 20); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.roundRect(gx, gy, gw, gh, 20); ctx.clip();
    ctx.fillStyle = '#070c26'; ctx.beginPath(); ctx.roundRect(f[0], f[1], f[2], f[3], 12); ctx.fill();
    if (o.inside) { ctx.save(); ctx.beginPath(); ctx.roundRect(f[0], f[1], f[2], f[3], 12); ctx.clip(); o.inside(ctx, f); ctx.restore(); }
    const em = clamp(o.empty ?? 0); if (em > 0) { ctx.save(); ctx.setLineDash([12, 10]); ctx.strokeStyle = rgba(mixHex(STEEL.base, o.emptyCol || STEEL.base, .5), .55 * em); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.roundRect(f[0] + 14, f[1] + 14, f[2] - 28, f[3] - 28, 8); ctx.stroke(); ctx.restore(); }
    ctx.fillStyle = rgba(STEEL.shade, .35); ctx.fillRect(f[0], f[1] + f[3] + 18, f[2], 2);
    ctx.restore();
    ctx.strokeStyle = (o.edge ?? 0) > 0 ? mixHex(STEEL.shade, GOLD.base, clamp(o.edge)) : rgba(STEEL.base, .55);
    ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(gx, gy, gw, gh, 20); ctx.stroke();
    ctx.restore();
  }
  // the caption (drawn even before the frame: the word comes first, the card grows around it)
  if (o.label) {
    const wm = clamp(o.warm ?? 0), col = mixHex(P.cream, GOLD.lit, wm);
    if (wm > 0) halo(ctx, x + w / 2, capY - size * .3, size * 2.2, .25 * wm, GOLD.base, GOLD.core);
    if ((o.swap ?? 0) > 0) swapWord(ctx, o.label, o.label2, x + w / 2, capY, size, o.swap, { colA: col, colB: P.cream });
    else T(ctx, o.label, x + w / 2, capY, { size, serif: true, col, align: 'center' });
  }
  ctx.restore();
  return f;
}
// hallInside(ctx, t, r, k, o): a production hall seen through a card window r: a back wall with a high window band, ceiling lamps, a conveyor
//   line with boxes, three machine discs on stalks working the line, two EMPTY benches in front (no people). k = light 0..1 (the hall wakes
//   up). o { skip: index of a disc that is not at its post (it flew off), a }. Returns the three disc posts [[x, y, r], …] (screen).
export function hallInside(ctx, t, r, k, o = {}) {
  const [x, y, w, h] = r, kk = clamp(k), posts = [];
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  ctx.fillStyle = lin(ctx, 0, y, 0, y + h, [[0, mixHex('#070c26', '#1b2a6a', kk)], [.7, mixHex('#060a22', '#121d52', kk)], [1, mixHex('#05081c', '#0c143e', kk)]]); ctx.fillRect(x, y, w, h);
  // the high window band (night outside) and its mullions
  const wy = y + h * .1, wh = h * .16; ctx.fillStyle = mixHex('#0a1032', '#2b4592', .6 * kk); ctx.fillRect(x + w * .04, wy, w * .92, wh);
  ctx.fillStyle = mixHex('#05081c', '#101a4c', kk); for (let i = 0; i <= 8; i++) ctx.fillRect(x + w * .04 + i * w * .115 - 2, wy, 4, wh);
  // ceiling lamps and their cones
  for (let i = 0; i < 4; i++) {
    const lx = x + w * (.14 + i * .24), ly = y + h * .32; ctx.fillStyle = mixHex('#1a2350', WIN.core, kk); ctx.fillRect(lx - 22, ly - 4, 44, 5);
    if (kk > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, ly, 0, y + h, [[0, rgba(STEEL.lit, .16 * kk)], [1, rgba(STEEL.lit, .02 * kk)]]);
      ctx.beginPath(); ctx.moveTo(lx - 18, ly); ctx.lineTo(lx + 18, ly); ctx.lineTo(lx + 90, y + h); ctx.lineTo(lx - 90, y + h); ctx.closePath(); ctx.fill(); ctx.restore(); }
  }
  // the conveyor line with its boxes (moving right)
  const cy = y + h * .62, ch = h * .055;
  ctx.fillStyle = mixHex('#0b1238', '#2a3570', kk); ctx.fillRect(x - 10, cy, w + 20, ch);
  ctx.fillStyle = mixHex('#080d2a', '#1a2356', kk); for (let i = 0; i < 14; i++) { ctx.beginPath(); ctx.arc(x + i * w / 13, cy + ch, ch * .45, 0, 7); ctx.fill(); }
  ctx.fillRect(x - 10, cy + ch * 1.4, w + 20, ch * .4);
  const sp = w * .19, off = (t * 46) % sp;
  for (let i = -1; i < 7; i++) { const bx = x + i * sp + off, bw = w * .075, bh = h * .075; ctx.fillStyle = mixHex('#2a2030', '#b8875a', .25 + .7 * kk); ctx.beginPath(); ctx.roundRect(bx, cy - bh, bw, bh, 3); ctx.fill(); ctx.fillStyle = rgba(GOLD.core, .25 * kk); ctx.fillRect(bx + 3, cy - bh + 2, bw - 6, 2); }
  // three discs on stalks: each dips to the box passing under it (the line runs without anyone)
  for (let i = 0; i < 3; i++) {
    const px = x + w * (.22 + i * .28), ph = ((t * 46 + (i * 37)) % sp) / sp, dip = Math.pow(Math.sin(Math.PI * ph), 6), dr = h * .062, py = y + h * .4 + dip * h * .07;
    ctx.fillStyle = mixHex('#0b1238', '#28336a', kk); ctx.fillRect(px - 3, y + h * .3, 6, py - (y + h * .3));
    posts.push([px, y + h * .4, dr]);
    if (o.skip === i) continue;
    K.machine(ctx, px, py, dr, t + i * 1.7, { a: .12 + .88 * kk, think: .4 + .4 * dip });
  }
  // two empty benches with stools in front (nobody at them)
  for (let i = 0; i < 2; i++) {
    const bx = x + w * (.14 + i * .5), by = y + h * .9; ctx.fillStyle = mixHex('#05081c', '#0f1846', kk);
    ctx.fillRect(bx, by - h * .1, w * .3, h * .025); ctx.fillRect(bx + 6, by - h * .08, 5, h * .2); ctx.fillRect(bx + w * .3 - 11, by - h * .08, 5, h * .2);
    ctx.beginPath(); ctx.roundRect(bx + w * .1, by - h * .02, w * .07, h * .02, 3); ctx.fill(); ctx.fillRect(bx + w * .13, by, 4, h * .1);
  }
  ctx.restore();
  return posts;
}

// irisFn(c, o): K.iris without the clip to B's frame (B's ground already reaches 3× its frame), so the growing circle never shows B's
// rectangle edge while B is still scaled down. c = (t) => [cx, cy, r0] (or a fixed triple). o.pushA, o.rim as K.iris; o.ease (quartIO;
// sineIO halves the peak speed of the circle's edge: smooth.py)
export function irisFn(c, o = {}) {
  const { W, H, clamp, lerp, quartIO, rgba, P } = K;
  return (ctx, u, dA, dB, t) => {
    const [cx, cy, r0] = typeof c === 'function' ? c(t) : c;
    const e = (o.ease || quartIO)(clamp(u)), R = Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy)) * 1.02, r = Math.exp(lerp(Math.log(Math.max(4, r0)), Math.log(R), e));
    const zA = 1 + e * (o.pushA ?? .6); ctx.save(); ctx.transform(zA, 0, 0, zA, cx - cx * zA, cy - cy * zA); dA(ctx); ctx.restore();
    const k = Math.exp(lerp(Math.log(clamp(r0 * 2.2 / H, .05, 1)), 0, e)), bx = lerp(cx, W / 2, e), by = lerp(cy, H / 2, e);
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.clip(); ctx.fillStyle = P.night0; ctx.fillRect(0, 0, W, H);
    ctx.transform(k, 0, 0, k, bx - W / 2 * k, by - H / 2 * k); dB(ctx); ctx.restore();
    if (o.rim !== false && e < .98) { ctx.save(); ctx.strokeStyle = rgba(o.rim || '#fff2c4', .9 * (1 - e)); ctx.lineWidth = 4; ctx.shadowColor = rgba('#f2b632', .9); ctx.shadowBlur = 18; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.stroke(); ctx.restore(); }
  };
}

// ---------------------------------------------------------------- c03 / c04 helpers
export const GW = K.mixHex(K.KG, K.GOLD.lit, .3);   // the gold of the ONE key word of a sentence (type gold, not your coat)
// goldLine(ctx, segs, x, y, size, u, o): a serif line rising word group by group; segs [[text, gold 0|1], …]; o { align 'center'|'left', col }
export function goldLine(ctx, segs, x, y, size, u, o = {}) {
  if (u <= 0) return; const ws = segs.map(([s]) => K.measure(s, size)), tot = ws.reduce((a, b) => a + b, 0); let xx = o.align === 'left' ? x : x - tot / 2;
  segs.forEach(([s, g], i) => { K.maskLine(ctx, [[s, 0]], xx, y, size, K.rise(u), { glow: true, col: g ? GW : (o.col || K.P.cream) }); xx += ws[i]; });
}
// glyph(ctx, x, y, s, col, a): one upright figure glyph of K.unitGrid (feet at y)
export function glyph(ctx, x, y, s, col, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = col;
  ctx.beginPath(); ctx.arc(x, y - s * .78, s * .16, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x - s * .22, y); ctx.lineTo(x - s * .2, y - s * .44); ctx.quadraticCurveTo(x - s * .19, y - s * .58, x, y - s * .59); ctx.quadraticCurveTo(x + s * .19, y - s * .58, x + s * .2, y - s * .44); ctx.lineTo(x + s * .22, y); ctx.closePath(); ctx.fill();
  ctx.restore();
}
// dayTile(ctx, r, o): a day of the week as a tile (chapter 1 gold). o { col, label, lu (label in), a, rot, glow, dx, dy }
export function dayTile(ctx, r, o = {}) {
  const [x, y, w, h] = r, col = o.col || K.CH[1].col; if ((o.a ?? 1) <= 0 || w <= 1) return;
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.translate(x + w / 2, y + h / 2); ctx.rotate(o.rot ?? 0);
  if (o.glow) K.halo(ctx, 0, 0, Math.max(w, h) * .9, .3 * o.glow, col, K.GOLD.core);
  ctx.fillStyle = K.lin(ctx, 0, -h / 2, 0, h / 2, [[0, K.mixHex(col, K.GOLD.core, .25)], [.3, col], [1, K.mixHex(col, K.GOLD.shade, .4)]]);
  ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, Math.min(w, h) * .08); ctx.fill();
  ctx.fillStyle = K.rgba(K.GOLD.core, .5); ctx.fillRect(-w * .4, -h / 2 + h * .05, w * .8, Math.max(1.5, h * .02));
  if (o.label && w > 60) K.caps(ctx, o.label, 0, h / 2 - h * .1, o.lu ?? 1, { size: Math.min(30, w * .14), col: K.SHEET.ink, align: 'center', spacing: .16 });
  ctx.restore();
}
// the 16:9 rect of the Mexico picture (c04 1.15) that the C3 clip pulls back into (c03 builds C3 with it): centred; c04 glides it left
// when the bars come in
export const MEX_INTO = [680, 290, 560];

// objFlyFn(src, dst, o): AN OBJECT OF A FLIES INTO B (the paper lands on the table as the contract): B is drawn whole; A's world, scaled
//   with the object, fades over the first part (bgTo); the object itself (A clipped to its rect src) flies on an arc, shrinks onto B's rect
//   dst and fades over its last part (fadeFrom → fadeTo); a soft shadow travels under it. src / dst may be (t) => rect (screen space).
//   A is drawn ONCE per frame into one scratch canvas (made on first use, never per frame), so it fades as one layer: drawn straight with
//   globalAlpha, its own ground would show through its paper and grey it.
//   o { ease, radius, bgTo (.35), fadeFrom (.72), fadeTo (1), arc (px, upwards), rot (rad, tilt at mid-flight), shadow (.35) }
let SCR = null;
const scratch = () => { if (!SCR) { const c = createCanvas(W, H); SCR = [c, c.getContext('2d')]; } return SCR; };
export const objFlyFn = (src, dst, o = {}) => (ctx, u, dA, dB, t) => {
  const e = (o.ease || quartIO)(clamp(u)), S = typeof src === 'function' ? src(t) : src, D = typeof dst === 'function' ? dst(t) : dst;
  const k = Math.exp(lerp(0, Math.log(D[2] / S[2]), e)), mid = Math.sin(Math.PI * e);
  const cx = lerp(S[0] + S[2] / 2, D[0] + D[2] / 2, e), cy = lerp(S[1] + S[3] / 2, D[1] + D[3] / 2, e) - (o.arc ?? 0) * mid;
  const ex = cx - (S[0] + S[2] / 2) * k, fy = cy - (S[1] + S[3] / 2) * k, r = [ex + S[0] * k, fy + S[1] * k, S[2] * k, S[3] * k], rr = (o.radius ?? 8) * Math.max(k, .5);
  dB(ctx);
  const aBg = 1 - smooth(span(u, 0, o.bgTo ?? .35)), aO = 1 - smooth(span(u, o.fadeFrom ?? .72, o.fadeTo ?? 1)); if (aBg <= 0 && aO <= 0) return;
  const [sc, sx] = scratch(); sx.clearRect(0, 0, W, H); dA(sx);
  if (aBg > 0) { ctx.save(); ctx.globalAlpha = aBg; ctx.beginPath(); ctx.rect(ex, fy, W * k, H * k); ctx.clip(); ctx.drawImage(sc, ex, fy, W * k, H * k); ctx.restore(); }
  if (aO <= 0) return;
  ctx.save(); ctx.translate(cx, cy); ctx.rotate((o.rot ?? 0) * mid); ctx.translate(-cx, -cy);
  const sh = (o.shadow ?? .35) * aO * Math.min(1, mid * 2.5);   // the shadow lifts off and lands with the object (none at either end)
  if (sh > 0) { ctx.fillStyle = rgba(P.night0, sh); ctx.beginPath(); ctx.roundRect(r[0] + (10 + 26 * mid) * Math.max(k, .4), r[1] + (14 + 40 * mid) * Math.max(k, .4), r[2], r[3], rr); ctx.fill(); }
  ctx.globalAlpha = aO; ctx.beginPath(); ctx.roundRect(r[0], r[1], r[2], r[3], rr); ctx.clip(); ctx.drawImage(sc, ex, fy, W * k, H * k);
  ctx.restore();
};

// revealFn1(rect, o): K.revealFn, but B fades in as ONE layer (drawn once into the scratch canvas). Drawn straight with globalAlpha, B's
//   own sky and hills show through its sheet during the fade and grey it (S.02: E's paper opens into the leitbild's sheet on the same spot).
//   o { pushA, radius, edge, fade } as K.revealFn
export const revealFn1 = (rect, o = {}) => (ctx, u, dA, dB, t) => {
  const e = quartIO(u), r = typeof rect === 'function' ? rect(t) : rect, x = lerp(r[0], -20, e), y = lerp(r[1], -20, e), w = lerp(r[2], W + 40, e), h = lerp(r[3], H + 40, e), z = lerp(1, o.pushA ?? 1.06, e);
  ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(z, z); ctx.translate(-W / 2, -H / 2); dA(ctx); ctx.restore();
  const fa = smooth(span(u, 0, o.fade ?? .16));
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, (o.radius ?? 6) * (1 - e)); ctx.clip();
  if (fa >= 1) dB(ctx); else if (fa > 0) { const [sc, sx] = scratch(); sx.clearRect(0, 0, W, H); dB(sx); ctx.globalAlpha = fa; ctx.drawImage(sc, 0, 0); }
  ctx.restore();
  if (e < .97) { ctx.save(); ctx.strokeStyle = rgba(o.edge || GOLD.core, .8 * (1 - e) * fa); ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(x, y, w, h, (o.radius ?? 6) * (1 - e)); ctx.stroke(); ctx.restore(); }
};
// tiltFn(o): a slow camera tilt across the boundary: the page goes on below (A moves up out of the frame, B follows it from below, one
//   continuous sheet of space). K.panFn eases with quartIO (peak 4× the mean speed: a whip over a full frame height); this one with sineIO
//   (1.57×) for a calm glide of ≥ 1.6 s. Both pages sink a little into the night while they travel (o.dim × sin(πe), the same for both, so
//   the seam shows no step) and a soft shadow lies on the seam: text-dense pages moving a full frame height stay under smooth.py's 12.
//   o { dir -1 (everything moves up) | 1, dim (.35), seam (shadow alpha on the seam, .5), dimCol }
export const tiltFn = (o = {}) => (ctx, u, dA, dB, t) => {
  const e = sineIO(clamp(u)), up = (o.dir ?? -1) < 0, d = (up ? -1 : 1) * H, col = o.dimCol ?? NIGHT.a, k = Math.sin(Math.PI * e), m = (o.dim ?? .35) * k;
  ctx.save(); ctx.translate(0, d * e); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); dA(ctx); if (m > 0) { ctx.fillStyle = rgba(col, m); ctx.fillRect(0, 0, W, H); } ctx.restore();
  ctx.save(); ctx.translate(0, -d * (1 - e)); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); dB(ctx); if (m > 0) { ctx.fillStyle = rgba(col, m); ctx.fillRect(0, 0, W, H); } ctx.restore();
  const ys = up ? H * (1 - e) : H * e, g = 150, sa = (o.seam ?? .5) * k;   // the seam between A's edge and B's edge
  if (sa > 0) { ctx.fillStyle = lin(ctx, 0, ys - g, 0, ys + g, [[0, rgba(col, 0)], [.5, rgba(col, sa)], [1, rgba(col, 0)]]); ctx.fillRect(0, ys - g, W, 2 * g); }
};
