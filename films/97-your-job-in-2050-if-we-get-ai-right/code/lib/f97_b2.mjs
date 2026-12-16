// Film 97 · builder B2's own helpers for c05–c07 (chapters 2–4). Built ON lib/f97_kit.mjs (never edited); everything here is B2's.
// Rules as in the kit: pure functions of t, seeded randomness only, no canvas / pattern created per frame, never setTransform,
// design space 1920×1080, nothing important below y 860, HUD tag zone (x < 1160, y < 100) and clock zone (x > 1660, y < 170) kept free.
import { Path2D, createCanvas } from '@napi-rs/canvas';
import * as K from './f97_kit.mjs';
import { COAT } from './f10_editorial.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, expoIn, rad, lin, prng, drift, halo, stars, T, big, caps,
  capsW, measure, rise, GOLD, STEEL, SHEET, SUN, KG, CH, NIGHT, WIN, CITY, SKY, PAPER, INK, CYAN, person } = K;

// ================================================================ small math + a simple scene camera
export const zoomAt = (ctx, z, fx, fy) => { ctx.translate(fx, fy); ctx.scale(z, z); ctx.translate(-fx, -fy); };
export const zr = (r, z, fx, fy) => [fx + (r[0] - fx) * z, fy + (r[1] - fy) * z, r[2] * z, r[3] * z];
export const zp = (p, z, fx, fy) => [fx + (p[0] - fx) * z, fy + (p[1] - fy) * z];
export const pulse = (t, t0, d = .5) => Math.sin(Math.PI * span(t, t0, t0 + d));
// a camera on a composed scene: c = { z, cx, cy } = zoom and the world point at the frame centre
export const camApply = (ctx, c) => { ctx.translate(W / 2, H / 2); ctx.scale(c.z, c.z); ctx.translate(-c.cx, -c.cy); };
export const toS = (c, x, y) => [(x - c.cx) * c.z + W / 2, (y - c.cy) * c.z + H / 2];
export const rectS = (c, r) => { const p = toS(c, r[0], r[1]); return [p[0], p[1], r[2] * c.z, r[3] * c.z]; };
export const V = (c) => ({ x: c.cx - W / 2, y: c.cy - H / 2, z: c.z, fx: W / 2, fy: H / 2 });   // the same camera for K.view (depth 1 = this plane)
// camKeys(t, keys): keys [[t, { z, cx, cy }], …] → piecewise sineIO (zoom in log space); held before the first and after the last key
export function camKeys(t, keys) {
  if (t <= keys[0][0]) return { ...keys[0][1] };
  for (let i = 1; i < keys.length; i++) {
    const [t1, b] = keys[i], [t0, a] = keys[i - 1];
    if (t <= t1) { const e = sineIO(span(t, t0, t1)); return { z: Math.exp(lerp(Math.log(a.z), Math.log(b.z), e)), cx: lerp(a.cx, b.cx, e), cy: lerp(a.cy, b.cy, e) }; }
  }
  return { ...keys[keys.length - 1][1] };
}
// draw fn (a full 1920×1080 scene) into the rect r (16:9), clipped
export function inRect(ctx, r, fn, rad0 = 8) {
  ctx.save(); ctx.beginPath(); ctx.roundRect(r[0], r[1], r[2], r[3], rad0); ctx.clip();
  ctx.translate(r[0], r[1]); ctx.scale(r[2] / W, r[3] / H); fn(ctx); ctx.restore();
}
const check = (ctx, x, y, s, col, u) => { if (u <= 0) return; const e = expoOut(u); ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = s * .22; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(x - s * .42, y); ctx.lineTo(x - s * .42 + s * .3 * Math.min(1, e * 2), y + s * .3 * Math.min(1, e * 2)); if (e > .5) ctx.lineTo(x - s * .12 + s * .6 * (e - .5) * 2, y + s * .3 - s * .72 * (e - .5) * 2); ctx.stroke(); ctx.restore(); };

// ================================================================ c05 · THE YEAR PATH (2.02 / 2.05): the chapter-2 sign (a span between two piers)
// grown into your way to 2050: a quadratic arc from (x0, y) to (x1, y), its peak h above (same proportions as K.chapterSign 'span'); YOU = a
// gold dot on it; on 2.05 a gold line runs on from you over 2050 to RETIREMENT, far to the right. Screen space (an overlay on the desk scene).
export const YP = { x0: 700, x1: 1220, y: 300, h: 143, post: 58, ret: 1700 };
export const ypPt = (p) => { const { x0, x1, y, h } = YP, cx = (x0 + x1) / 2, cy = y - 2 * h, q = 1 - p; return [q * q * x0 + 2 * q * p * cx + p * p * x1, q * q * y + 2 * q * p * cy + p * p * y]; };
export const YP_ARC = [YP.x0, YP.y - YP.h, YP.x1 - YP.x0, YP.h];
// o { a, p (your place 0..1), you 0..1 (dot), lab 0..1 (YOU: 52), ext 0..1 (the line to retirement), ret 0..1 (labels), hot 0..1 ("2050" pulse) }
export function yearPath(ctx, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const C = CH[2], p = clamp(o.p ?? 0), ext = clamp(o.ext ?? 0);
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const x of [YP.x0, YP.x1]) { ctx.fillStyle = mixHex(C.deep, C.col, .45); ctx.beginPath(); ctx.roundRect(x - 8, YP.y - 2, 16, YP.post, 4); ctx.fill(); }
  const N = 60, seg = (p0, p1, col, w, dash) => { ctx.save(); if (dash) ctx.setLineDash(dash); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); for (let i = 0; i <= N; i++) { const q = lerp(p0, p1, i / N), [x, y] = ypPt(q); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore(); };
  seg(0, 1, rgba(C.col, .32), 6, [10, 12]);          // the way ahead (pale, dashed)
  if (p > 0) seg(0, p, C.col, 7);                     // the way behind you (apricot)
  // 2.05: the line from you on: along the arc to 2050, then straight on to retirement (gold = time)
  if (ext > 0) {
    const L1 = .32, e1 = clamp(ext / L1), e2 = clamp((ext - L1) / (1 - L1));
    seg(p, lerp(p, 1, e1), GOLD.lit, 7);
    if (e2 > 0) { const xe = lerp(YP.x1, YP.ret, expoOut(e2) * .15 + e2 * .85); ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(YP.x1, YP.y); ctx.lineTo(xe, YP.y); ctx.stroke(); }
    const ru = span(ext, .9, 1); if (ru > 0) { const e = expoOut(ru); halo(ctx, YP.ret, YP.y, 70 * e, .5 * ru, GOLD.lit, GOLD.core); ctx.strokeStyle = GOLD.core; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(YP.ret, YP.y, 17 * e, 0, 7); ctx.stroke(); ctx.fillStyle = NIGHT.a; ctx.beginPath(); ctx.arc(YP.ret, YP.y, 11 * e, 0, 7); ctx.fill(); }
  }
  caps(ctx, '2026', YP.x0, YP.y + YP.post + 34, 1, { size: 24, col: P.cream, align: 'center', spacing: .14 });
  const hot = clamp(o.hot ?? 0);
  caps(ctx, '2050', YP.x1, YP.y + YP.post + 34, 1, { size: 24 + 4 * hot, col: mixHex(P.cream, KG, hot), align: 'center', spacing: .14 });
  const ru = clamp(o.ret ?? 0);
  caps(ctx, 'RETIREMENT', YP.ret, YP.y - 40, ru, { size: 28, col: GOLD.lit, align: 'center', spacing: .2 });
  caps(ctx, 'STILL YEARS AWAY', YP.ret, YP.y + 56, span(ru, .35, 1), { size: 22, col: P.cream, align: 'center', spacing: .2 });
  // YOU (the gold dot) and its label
  const yu = clamp(o.you ?? 1); if (yu > 0) { const [x, y] = ypPt(p), r = 12 * expoOut(yu) * (1 + .06 * Math.sin(t * 2.2));
    halo(ctx, x, y, 58, .5 * yu, KG, GOLD.core); ctx.fillStyle = KG; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.strokeStyle = rgba(P.night0, .8); ctx.lineWidth = 2.5; ctx.stroke();
    caps(ctx, 'YOU: 52', x, y - 30, clamp(o.lab ?? 0), { size: 26, col: KG, align: 'center', spacing: .16 }); }
  ctx.restore();
}

// ================================================================ c05 · THE DESK AT NIGHT (2.02–2.05; a small plate in 2.15)
// you (52, in the yellow raincoat, hood down) at your desk, seen from behind; the screen glows (the machine disc does YOUR WORK on it); three
// bills in the warm lamp light. Planes: wall .8 (window .2), desk 1, you + chair 1.2. o { cam, work 0..1, lost 0..1, empty (no you: the chair is empty) }
export const DESK = { screen: [880, 430, 500, 282], you: [724, 652, 300], lamp: [1500, 478] };
export const BILLS = [[1312, 774, -.09, 'RENT'], [1454, 788, .04, 'POWER'], [1600, 772, -.05, 'FOOD']];
const DESKTOP = [[-400, 702], [2400, 702], [2400, 884], [-400, 884]];
export function deskScene(ctx, t, o = {}) {
  const c = o.cam || { z: 1, cx: W / 2, cy: H / 2 }, v = V(c), work = clamp(o.work ?? 0);
  K.view(ctx, v, .8, () => {   // the wall
    ctx.fillStyle = lin(ctx, 0, -200, 0, 900, [[0, '#080f2c'], [.55, '#0f1842'], [1, '#141d4e']]); ctx.fillRect(-W, -H, W * 3, H * 3);
  });
  const wr = K.viewRect(v, .8, 110, 132, 430, 340);
  ctx.save(); ctx.beginPath(); ctx.rect(...wr); ctx.clip(); K.view(ctx, v, .2, () => outside(ctx, t)); ctx.restore();
  K.view(ctx, v, .8, () => {   // window frame, the screen's light on the wall
    ctx.strokeStyle = '#0a1030'; ctx.lineWidth = 16; ctx.strokeRect(110, 132, 430, 340); ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(325, 132); ctx.lineTo(325, 472); ctx.moveTo(110, 300); ctx.lineTo(540, 300); ctx.stroke();
    ctx.fillStyle = '#0c1438'; ctx.fillRect(96, 470, 458, 14);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, 1130, 560, 760, [[0, rgba('#2f7fb0', .34)], [.5, rgba('#1d4d86', .12)], [1, rgba('#1d4d86', 0)]]); ctx.fillRect(-W, -H, W * 3, H * 3); ctx.restore();
  });
  K.view(ctx, v, 1, () => {
    // the desk top (dark wood), its front edge; the lamp's warm pool and the screen's cold light on it
    const dp = new Path2D(); dp.moveTo(...DESKTOP[0]); for (const q of DESKTOP.slice(1)) dp.lineTo(...q); dp.closePath();
    ctx.fillStyle = lin(ctx, 0, 702, 0, 884, [[0, '#1d1830'], [1, '#2a2034']]); ctx.fill(dp);
    ctx.fillStyle = '#0e0b1c'; ctx.fillRect(-400, 884, 2800, 40);
    ctx.fillStyle = lin(ctx, 0, 924, 0, 1300, [[0, '#0a0a1e'], [1, '#04050f']]); ctx.fillRect(-400, 924, 2800, 600);   // under the desk: dark
    ctx.save(); ctx.clip(dp); ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = rad(ctx, 1450, 790, 360, [[0, rgba(WIN.base, .42)], [.55, rgba(WIN.deep, .16)], [1, rgba(WIN.deep, 0)]]); ctx.fillRect(0, 600, W, 400);
    ctx.fillStyle = rad(ctx, 1130, 720, 420, [[0, rgba('#3d8fc4', .22)], [1, rgba('#3d8fc4', 0)]]); ctx.fillRect(0, 600, W, 400);
    ctx.restore();
    // the monitor
    const [sx, sy, sw, sh] = DESK.screen;
    ctx.fillStyle = '#0a0f2a'; ctx.fillRect(sx + sw / 2 - 14, sy + sh + 12, 28, 40); ctx.beginPath(); ctx.ellipse(sx + sw / 2, sy + sh + 54, 80, 11, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#0b1030'; ctx.beginPath(); ctx.roundRect(sx - 14, sy - 14, sw + 28, sh + 28, 12); ctx.fill();
    halo(ctx, sx + sw / 2, sy + sh / 2, sw * .9, .22, '#4aa8d8', CYAN.core);
    screenWork(ctx, sx, sy, sw, sh, t, work, o.lost ?? 0);
    // the desk lamp: base, arm, shade, its cone onto the bills
    const [lx, ly] = DESK.lamp;
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, lx, ly, 1420, 790, [[0, rgba(WIN.lit, .26)], [1, rgba(WIN.lit, .02)]]);
    ctx.beginPath(); ctx.moveTo(lx - 34, ly + 16); ctx.lineTo(lx + 22, ly + 30); ctx.lineTo(1660, 800); ctx.lineTo(1200, 800); ctx.closePath(); ctx.fill(); ctx.restore();
    ctx.strokeStyle = '#0c0f26'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(1668, 754); ctx.lineTo(1630, 566); ctx.lineTo(lx + 22, ly - 6); ctx.stroke();
    ctx.fillStyle = '#0c0f26'; ctx.beginPath(); ctx.ellipse(1668, 758, 58, 12, 0, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.moveTo(lx - 56, ly + 14); ctx.lineTo(lx - 6, ly - 30); ctx.lineTo(lx + 40, ly - 4); ctx.lineTo(lx + 22, ly + 30); ctx.closePath(); ctx.fill();
    halo(ctx, lx - 6, ly + 20, 70, .8, WIN.lit, WIN.core);
    // three bills, flat on the desk in the lamp light (they do not shrink)
    for (const [bx, by, br, lab] of BILLS) bill(ctx, bx, by, br, lab, t);
  });
  K.view(ctx, v, 1.2, () => { if (!o.empty) youSeatedBack(ctx, ...DESK.you, t); chairBack(ctx, t); });
}
function outside(ctx, t) {   // the night town through the window (depth .2)
  ctx.fillStyle = lin(ctx, 0, 100, 0, 520, [[0, SKY.top], [.7, SKY.mid], [1, mixHex(SKY.low, '#2a3c8a', .3)]]); ctx.fillRect(0, 0, 700, 700);
  stars(ctx, 41, 26, t, [100, 120, 460, 200], .7);
  const r = prng(52); for (let x = 90; x < 600;) { const w = 26 + r() * 40, h = 60 + r() * 120; ctx.fillStyle = mixHex(CITY.far, CITY.mid, r()); ctx.fillRect(x, 500 - h, w, h + 40);
    for (let j = 0; j < 4; j++) if (r() < .45) { ctx.fillStyle = rgba(WIN.lit, .55 + .2 * Math.sin(t * .5 + x + j)); ctx.fillRect(x + 4 + r() * (w - 10), 500 - h + 8 + r() * (h - 16), 4, 5); }
    x += w + 2; }
}
// you at the desk seen from BEHIND: the yellow raincoat on your shoulders (hood down, bunched at the neck), grey-dark hair. The lamp and the
// screen are to your right: warm light on the right shoulder, a cold rim on the right of your head. (x, y) = centre of the shoulder line, s = size.
function youSeatedBack(ctx, x, y, s, t) {
  const br = .007 * Math.sin(t * 1.25 + .4), tilt = -.035 + drift(t, .012, 7);
  ctx.save(); ctx.translate(x, y); ctx.rotate(tilt); ctx.scale(1 + br * .4, 1 - br);
  // the coat: shoulders and back (the chair hides the rest)
  const coat = new Path2D();
  coat.moveTo(-.47 * s, 1.0 * s); coat.bezierCurveTo(-.5 * s, .4 * s, -.48 * s, .12 * s, -.37 * s, .05 * s);
  coat.bezierCurveTo(-.26 * s, -.01 * s, -.14 * s, -.06 * s, 0, -.065 * s); coat.bezierCurveTo(.14 * s, -.06 * s, .26 * s, -.01 * s, .37 * s, .05 * s);
  coat.bezierCurveTo(.48 * s, .12 * s, .5 * s, .4 * s, .47 * s, 1.0 * s); coat.closePath();
  ctx.fillStyle = lin(ctx, -.5 * s, 0, .5 * s, 0, [[0, COAT.deep], [.3, COAT.shade], [.68, COAT.base], [1, COAT.lit]]); ctx.fill(coat);
  ctx.save(); ctx.clip(coat);
  ctx.fillStyle = rgba(COAT.deep, .45); ctx.beginPath(); ctx.moveTo(-.02 * s, .05 * s); ctx.quadraticCurveTo(-.05 * s, .5 * s, -.03 * s, 1.0 * s); ctx.lineTo(.02 * s, 1.0 * s); ctx.quadraticCurveTo(0, .5 * s, .02 * s, .05 * s); ctx.fill();   // the back seam
  ctx.fillStyle = rgba(COAT.deep, .32); ctx.beginPath(); ctx.ellipse(-.4 * s, .5 * s, .07 * s, .5 * s, -.05, 0, 7); ctx.fill();                                   // the left arm's shadow fold
  ctx.fillStyle = rgba(COAT.lit, .25); ctx.beginPath(); ctx.ellipse(.36 * s, .45 * s, .05 * s, .42 * s, .05, 0, 7); ctx.fill();                                  // the lit right arm
  ctx.fillStyle = lin(ctx, 0, .1 * s, 0, .9 * s, [[0, rgba(COAT.deep, 0)], [1, rgba(COAT.deep, .45)]]); ctx.fillRect(-s, .1 * s, 2 * s, s);               // darker lower back
  ctx.restore();
  ctx.strokeStyle = rgba(mixHex(COAT.lit, '#fff2c8', .5), .75); ctx.lineWidth = Math.max(1.5, s * .012); ctx.beginPath(); ctx.moveTo(.3 * s, .02 * s); ctx.bezierCurveTo(.44 * s, .08 * s, .5 * s, .3 * s, .48 * s, .75 * s); ctx.stroke();
  // the hood, down: a soft roll across the top of the back, its opening a dark crescent
  ctx.fillStyle = lin(ctx, -.22 * s, 0, .22 * s, 0, [[0, COAT.shade], [.6, COAT.base], [1, COAT.lit]]); ctx.beginPath(); ctx.ellipse(0, .03 * s, .22 * s, .085 * s, 0, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(COAT.deep, .75); ctx.beginPath(); ctx.ellipse(0, .002 * s, .14 * s, .04 * s, 0, Math.PI, 0); ctx.fill();
  // neck, head: dark grey hair with a lighter grey sheen (mid-fifties), the screen's cold rim on the right
  ctx.fillStyle = '#1a1f44'; ctx.fillRect(-.06 * s, -.17 * s, .12 * s, .17 * s);
  ctx.fillStyle = lin(ctx, -.17 * s, -.45 * s, .17 * s, -.1 * s, [[0, '#191e42'], [.55, '#2b3160'], [1, '#3c4272']]); ctx.beginPath(); ctx.ellipse(0, -.275 * s, .16 * s, .19 * s, 0, 0, 7); ctx.fill();
  ctx.fillStyle = rgba('#8c93b8', .22); ctx.beginPath(); ctx.ellipse(.03 * s, -.36 * s, .09 * s, .055 * s, -.3, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(mixHex(CYAN.body, '#bfe9ff', .4), .55); ctx.lineWidth = Math.max(1.5, s * .012); ctx.beginPath(); ctx.ellipse(0, -.275 * s, .16 * s, .19 * s, 0, -Math.PI * .42, Math.PI * .3); ctx.stroke();
  ctx.restore();
}
function chairBack(ctx, t) {   // the office chair's back (between us and you): dark, a soft lamp rim on its right edge
  const [x, y] = DESK.you, w = 226, top = y + 140;
  ctx.fillStyle = lin(ctx, x - w / 2, 0, x + w / 2, 0, [[0, '#090d26'], [.7, '#111739'], [1, '#1b1f40']]); ctx.beginPath(); ctx.roundRect(x - w / 2, top, w, 330, [34, 34, 10, 10]); ctx.fill();
  ctx.strokeStyle = rgba(WIN.lit, .28); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x + w / 2 - 6, top + 22); ctx.quadraticCurveTo(x + w / 2 - 2, top + 4, x + w / 2 - 28, top + 2); ctx.stroke();
  ctx.fillStyle = rgba('#ffffff', .05); ctx.beginPath(); ctx.roundRect(x - w / 2 + 18, top + 16, w - 36, 10, 5); ctx.fill();
}
function bill(ctx, x, y, rot, lab, t) {   // a bill lying flat on the desk (squashed by the view)
  ctx.save(); ctx.translate(x, y); ctx.scale(1, .56); ctx.rotate(rot + drift(t, .004, x));
  ctx.fillStyle = rgba(P.night0, .5); ctx.fillRect(-70, -50, 148, 112);
  ctx.fillStyle = lin(ctx, -74, -56, 74, 56, [[0, PAPER.lit], [.7, PAPER.body], [1, PAPER.edge]]); ctx.fillRect(-74, -56, 148, 112);
  T(ctx, lab, -60, -20, { size: 24, weight: 600, col: PAPER.ink, spacing: .12 });
  ctx.fillStyle = rgba(PAPER.ink2, .45); ctx.fillRect(-60, -4, 96, 7); ctx.fillRect(-60, 10, 70, 7);
  ctx.fillStyle = rgba(PAPER.ink, .75); ctx.fillRect(10, 30, 50, 10);
  ctx.restore();
}
// the screen: YOUR WORK, six task rows; the machine disc goes down the rows and does them (work 0..1), you watch. lost 0..1 (2.15: the job is gone)
export function screenWork(ctx, x, y, w, h, t, work, lost = 0) {
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 6); ctx.clip();
  ctx.fillStyle = lin(ctx, 0, y, 0, y + h, [[0, '#14416e'], [1, '#0a2347']]); ctx.fillRect(x, y, w, h);
  caps(ctx, 'YOUR WORK', x + 26, y + 40, 1, { size: 19, col: P.cream, spacing: .2, a: .85 });
  ctx.fillStyle = rgba(STEEL.base, .3); ctx.fillRect(x + 26, y + 54, w - 52, 2);
  const lens = [.78, .58, .7, .48, .66, .4], dy = (h - 96) / 5.4;
  for (let i = 0; i < 6; i++) {
    const ry = y + 84 + i * dy, done = clamp((work * 6.4 - i - .3) * 4), bx = x + 64, bl = (w - 150) * lens[i];
    ctx.strokeStyle = rgba(mixHex(STEEL.base, CYAN.body, done), .7); ctx.lineWidth = 2; ctx.strokeRect(x + 28, ry - 10, 20, 20);
    ctx.fillStyle = rgba(mixHex('#5f86b8', CYAN.body, done), .55 + .3 * done); ctx.beginPath(); ctx.roundRect(bx, ry - 6, bl, 12, 6); ctx.fill();
    check(ctx, x + 38, ry - 1, 18, CYAN.core, span(done, .2, 1));
  }
  // the disc: idle top right, then down the rows (it does the work on its own)
  const k = clamp(work * 6.4 - .3) / 6, dx = x + w - 52, dyy = y + 84 + Math.min(5, k * 6) * dy + 3 * Math.sin(t * 1.7);
  K.machine(ctx, dx, work > 0 && work < 1 ? dyy : lerp(y + 40, y + 84 + 5 * dy, work >= 1 ? 1 : 0), 17, t, { a: .95, think: work > 0 && work < 1 ? 1 : .3 });
  if (lost > 0) { ctx.fillStyle = rgba(P.night0, .55 * lost); ctx.fillRect(x, y, w, h); }
  ctx.restore();
}

// ================================================================ c05 · THE EXPLAINER OF 2.06–2.13 (one picture that changes: bars → your year →
// Singapore pays half → two years → switch to what?). Bars in pale steel, the year strip in night blue with gold pay slips.
export const BARS = { x: 660, rows: [392, 556], th: 68, pp: 17 };     // zero line x, row centres y, bar height, px per percent
// bars97(ctx, t, o): o { rows: [{ label, v, val, sub, u }], title, tu, axis 0..1, a }
export function bars97(ctx, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  const ax = clamp(o.axis ?? 1);
  if (ax > 0) { ctx.fillStyle = rgba(STEEL.lit, .6 * ax); ctx.fillRect(BARS.x - 1, BARS.rows[0] - 80, 3, (BARS.rows[1] - BARS.rows[0] + 160) * expoOut(ax)); }
  caps(ctx, o.title ?? 'GET TRAINING', BARS.x, BARS.rows[0] - 104, clamp(o.tu ?? ax), { size: 26, col: STEEL.lit, spacing: .26 });
  (o.rows || []).forEach((r, i) => {
    const y = BARS.rows[i], lu = clamp(r.lu ?? 1), u = clamp(r.u ?? 0);
    caps(ctx, r.label, BARS.x - 30, y + 10, lu, { size: 28, col: P.cream, align: 'right', spacing: .14 });
    if (u <= 0) return; const len = r.v * BARS.pp * expoOut(u);
    ctx.fillStyle = lin(ctx, 0, y - BARS.th / 2, 0, y + BARS.th / 2, [[0, STEEL.lit], [1, STEEL.base]]); ctx.beginPath(); ctx.roundRect(BARS.x + 3, y - BARS.th / 2, Math.max(1, len), BARS.th, [0, 6, 6, 0]); ctx.fill();
    ctx.fillStyle = rgba('#ffffff', .25); ctx.fillRect(BARS.x + 3, y - BARS.th / 2 + 4, Math.max(0, len - 8), 3);
    K.rollNum(ctx, 0, r.v, BARS.x + len + 30, y + 26, 84, u, { fmt: (v) => v + ' %', col: P.cream, a: clamp(u * 3) });
    caps(ctx, r.sub, BARS.x + len + 34, y + 66, span(u, .55, 1), { size: 21, col: STEEL.lit, spacing: .2 });
  });
  ctx.restore();
}
// the year strip: 12 (or 24) month tiles, each with a pay slot (dashed = empty; 2.11 a gold slip of half height = 50 % of what you earned)
export const STRIP = { x0: 420, y: 330, w: 88, pitch: 96, h: 136, gap: 16 };
export const STRIP_RECT = [STRIP.x0, STRIP.y, STRIP.pitch * 11 + STRIP.w, STRIP.h * 2 + STRIP.gap];
export const tileRect = (i) => [STRIP.x0 + (i % 12) * STRIP.pitch, STRIP.y + Math.floor(i / 12) * (STRIP.h + STRIP.gap), STRIP.w, STRIP.h];
export const slotRect = (i) => { const [x, y, w, h] = tileRect(i); return [x + 11, y + 46, w - 22, h - 58]; };
export const STRIP_CX = STRIP.x0 + STRIP_RECT[2] / 2;
// monthTile: k 0..1 (unfolds from its left edge), pay 0..1 (the half slip rises), empty 0..1 (the dashed slot shows), lit 0..1
export function monthTile(ctx, i, t, o = {}) {
  const k = clamp(o.k ?? 1); if (k <= 0) return; const [x, y, w, h] = tileRect(i), e = expoOut(k), [sx, sy, sw, sh] = slotRect(i);
  ctx.save(); ctx.translate(x, y); ctx.scale(Math.max(.02, e), 1); ctx.translate(-x, -y); ctx.globalAlpha *= clamp(k * 3);
  ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.roundRect(x + 5, y + 8, w, h, 10); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, y, 0, y + h, [[0, mixHex(NIGHT.d, '#33458e', .4 * (o.lit ?? 0))], [1, NIGHT.b]]); ctx.beginPath(); ctx.roundRect(x, y, w, h, 10); ctx.fill();
  ctx.strokeStyle = rgba(STEEL.base, .4); ctx.lineWidth = 1.5; ctx.stroke();
  T(ctx, String(i + 1), x + w / 2, y + 33, { size: 26, serif: true, col: P.cream, align: 'center', a: .85 });
  const em = clamp(o.empty ?? 1); if (em > 0) { ctx.save(); ctx.setLineDash([6, 5]); ctx.strokeStyle = rgba(STEEL.lit, .65 * em); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(sx, sy, sw, sh, 5); ctx.stroke(); ctx.restore(); }
  const pay = clamp(o.pay ?? 0); if (pay > 0) { const ph = sh * .5 * expoOut(pay), py = sy + sh - ph;
    ctx.fillStyle = lin(ctx, 0, py, 0, sy + sh, [[0, GOLD.lit], [1, GOLD.base]]); ctx.beginPath(); ctx.roundRect(sx, py, sw, ph, 4); ctx.fill();
    ctx.fillStyle = rgba(GOLD.core, .7); ctx.fillRect(sx + 6, py + 4, sw - 12, 2); }
  ctx.restore();
}
// Singapore at night as flat shapes (no landmark, no logo): towers of the city rise behind the strip, centre first. o { u, base, a }
const SGT = (() => { const r = prng(65), out = []; for (let x = 120; x < 1800;) { const w = 54 + r() * 70, dc = Math.abs(x + w / 2 - 960) / 840, h = (210 + r() * 260) * (1 - .45 * dc), kind = r(); out.push([x, w, h, kind, r()]); x += w + 8 + r() * 26; } return out; })();
export function skylineSG(ctx, t, o = {}) {
  const u = clamp(o.u ?? 1), a = o.a ?? 1; if (u <= 0 || a <= 0) return; const base = o.base ?? 800;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, 960, base, 900, [[0, rgba('#3a5cc0', .28 * u)], [1, rgba('#3a5cc0', 0)]]); ctx.fillRect(0, 0, W, H); ctx.restore();
  for (const [x, w, h, kind, ph] of SGT) {
    const d = Math.abs(x + w / 2 - 960) / 960, k = expoOut(clamp(u * 1.7 - d * .7)); if (k <= 0) continue; const hh = h * k, top = base - hh;
    ctx.fillStyle = lin(ctx, 0, top, 0, base, [[0, mixHex(CITY.far, '#3354a8', .35)], [1, CITY.mid]]);
    ctx.beginPath(); if (kind < .25) { ctx.moveTo(x, base); ctx.lineTo(x, top + w * .5); ctx.quadraticCurveTo(x + w / 2, top - w * .1, x + w, top + w * .5); ctx.lineTo(x + w, base); }
    else if (kind < .5) { ctx.moveTo(x, base); ctx.lineTo(x, top + 30); ctx.lineTo(x + w * .2, top + 30); ctx.lineTo(x + w * .2, top); ctx.lineTo(x + w * .8, top); ctx.lineTo(x + w * .8, top + 30); ctx.lineTo(x + w, top + 30); ctx.lineTo(x + w, base); }
    else ctx.rect(x, top, w, hh + 2);
    ctx.closePath(); ctx.fill();
    if (kind > .82) { ctx.fillRect(x + w / 2 - 2, top - 40 * k, 4, 40 * k); }
    ctx.fillStyle = rgba(CITY.edge, .35); ctx.fillRect(x + w - 4, top + 6, 3, hh - 6);
    const wr = prng(Math.floor(x * 3 + 7)); for (let j = 0; j < hh / 26; j++) { if (wr() > .42) continue; ctx.fillStyle = rgba(wr() < .7 ? WIN.lit : STEEL.lit, (.35 + .2 * Math.sin(t * .5 + j + ph * 9)) * k); ctx.fillRect(x + 6 + wr() * (w - 16), top + 10 + wr() * (hh - 24), 5, 6); }
  }
  ctx.restore();
}
// you holding the RETRAINING brochure (a small paper with a gold band), standing on the explainer's ground; up 0..1 raises it in front of
// you. Returns the brochure's top centre [x, y] (the first month tile flies out of it).
export function youBrochure(ctx, t, x, y, h, up, o = {}) {
  const armR = [lerp(.3, 1.0, up), lerp(.22, 1.95, up)];
  const hands = K.you(ctx, x, y, h, { view: 'side', dir: 1, look: lerp(.15, .3, up), armR, ...o });
  const [hx, hy] = hands && hands.R ? hands.R : [x + h * .12, y - h * .42];
  const bw = h * .19, bh = h * .25, rot = lerp(.5, -.08, up) + .025 * Math.sin(t * .9), x0 = -bw * .2;
  ctx.save(); ctx.translate(hx, hy); ctx.rotate(rot);
  ctx.fillStyle = rgba(P.night0, .4); ctx.fillRect(x0 + 4, -bh + 6, bw, bh);
  ctx.fillStyle = lin(ctx, x0, -bh, x0 + bw, 0, [[0, PAPER.lit], [1, PAPER.body]]); ctx.fillRect(x0, -bh, bw, bh);
  ctx.fillStyle = GOLD.base; ctx.fillRect(x0, -bh, bw, bh * .2);
  ctx.fillStyle = rgba(PAPER.ink2, .5); for (const [yy, ww] of [[.66, .7], [.52, .55], [.38, .62]]) ctx.fillRect(x0 + bw * .12, -bh * yy, bw * ww, bh * .055);
  ctx.restore();
  const px = x0 + bw / 2, py = -bh, c = Math.cos(rot), sn = Math.sin(rot);
  return [hx + px * c - py * sn, hy + px * sn + py * c];
}

// ================================================================ c05 · WIRING A NEW HOUSE (2.14; a small plate in 2.15): an electrician at the
// switchboard (two rows of twelve breakers: the two rows of months land here), a cable reel, bare studs with a window opening on the left,
// drywall already up on the right (the clean ground for the number), a work lamp. o { cam }
export const PANEL = [596, 372, 388, 268], BRK = [647, 444, 286, 71], WOPEN = [150, 236, 330, 286];
export function wiringScene(ctx, t, o = {}) {
  const c = o.cam || { z: 1, cx: W / 2, cy: H / 2 }, v = V(c);
  K.view(ctx, v, .7, () => {   // the back wall: bare studs on the left (a window opening onto the night), drywall already up on the right
    ctx.fillStyle = lin(ctx, 0, -100, 0, 900, [[0, '#0b1232'], [1, '#141c48']]); ctx.fillRect(-W, -H, W * 3, H * 3);
    for (let x = -120; x < 1190; x += 150) { ctx.fillStyle = lin(ctx, x, 0, x + 34, 0, [[0, '#3a2a24'], [1, '#22181a']]); ctx.fillRect(x, -200, 34, 1300); }
    const wo = WOPEN;
    ctx.fillStyle = lin(ctx, 0, wo[1], 0, wo[1] + wo[3], [[0, SKY.mid], [.75, mixHex(SKY.low, '#2a3c8a', .3)], [1, mixHex(SKY.haze, '#33468e', .4)]]); ctx.fillRect(...wo);
    stars(ctx, 77, 10, t, [wo[0], wo[1], wo[2], wo[3] * .5], .6);
    ctx.fillStyle = CITY.far; for (let i = 0; i < 6; i++) { const hh = 30 + 40 * hash(i); ctx.fillRect(wo[0] + 6 + i * 54, wo[1] + wo[3] - hh, 44, hh); }
    for (let i = 0; i < 6; i++) if (hash(i + 30) < .6) { ctx.fillStyle = rgba(WIN.lit, .5 + .2 * Math.sin(t * .6 + i)); ctx.fillRect(wo[0] + 20 + i * 54, wo[1] + wo[3] - 20 - 20 * hash(i + 40), 4, 5); }
    ctx.fillStyle = '#2e211e'; ctx.fillRect(wo[0] - 30, wo[1], 30, wo[3]); ctx.fillRect(wo[0] + wo[2], wo[1], 30, wo[3]);
    ctx.fillStyle = '#1c1416'; ctx.fillRect(wo[0] - 30, wo[1] - 18, wo[2] + 60, 18); ctx.fillRect(wo[0] - 30, wo[1] + wo[3], wo[2] + 60, 16);
    // the drywall: flat boards with taped joints and screw dots, a little of the lamp's light on them
    ctx.fillStyle = lin(ctx, 1190, 0, 1900, 0, [[0, '#222b58'], [1, '#19214a']]); ctx.fillRect(1190, 150, 1300, 660);
    ctx.fillStyle = rgba(P.night0, .5); ctx.fillRect(1190, 150, 8, 660);
    for (let x = 1190 + 400; x < 2400; x += 400) { ctx.fillStyle = rgba('#3a4578', .5); ctx.fillRect(x - 14, 150, 28, 660); }
    ctx.fillStyle = rgba('#3a4578', .7); for (let x = 1214; x < 2400; x += 100) for (let y = 190; y < 800; y += 90) ctx.fillRect(x, y, 3, 3);
    ctx.fillStyle = '#2a1e1c'; ctx.fillRect(-W, 150, W * 3, 26); ctx.fillRect(-W, 800, W * 3, 30);
  });
  K.view(ctx, v, 1, () => {
    // the floor (plywood) and the work lamp's pool
    ctx.fillStyle = lin(ctx, 0, 820, 0, 1100, [[0, '#2a2030'], [1, '#120e1c']]); ctx.fillRect(-W, 820, W * 3, 400);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, 800, 500, 620, [[0, rgba(WIN.base, .34)], [.5, rgba(WIN.deep, .12)], [1, rgba(WIN.deep, 0)]]); ctx.fillRect(-W, -H, W * 3, H * 3); ctx.restore();
    // cables from the panel up into the beam and down to the floor
    ctx.strokeStyle = '#d9cfb6'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    for (let i = 0; i < 5; i++) { const x0 = PANEL[0] + 70 + i * 58; ctx.beginPath(); ctx.moveTo(x0, PANEL[1]); ctx.quadraticCurveTo(x0 + (i - 2) * 30, 260, x0 + (i - 2) * 70, 162); ctx.stroke(); }
    ctx.strokeStyle = '#a8b4cc'; for (let i = 0; i < 3; i++) { const x0 = PANEL[0] + 120 + i * 70; ctx.beginPath(); ctx.moveTo(x0, PANEL[1] + PANEL[3]); ctx.quadraticCurveTo(x0 + 10, 760, x0 + 60 + i * 120, 826); ctx.stroke(); }
    // the switchboard: an open box (no door), two rows of twelve breakers, the main switch
    const [px, py, pw, ph] = PANEL;
    ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(px + 10, py + 14, pw, ph, 10); ctx.fill();
    ctx.fillStyle = lin(ctx, 0, py, 0, py + ph, [[0, '#8fa0c4'], [1, '#5c6c94']]); ctx.beginPath(); ctx.roundRect(px, py, pw, ph, 10); ctx.fill();
    ctx.fillStyle = '#26305a'; ctx.beginPath(); ctx.roundRect(px + 22, py + 22, pw - 44, ph - 44, 6); ctx.fill();
    for (let rI = 0; rI < 2; rI++) {
      const ry = BRK[1] + rI * 40; ctx.fillStyle = '#9aa6c2'; ctx.fillRect(BRK[0] - 10, ry + 12, BRK[2] + 20, 7);
      for (let i = 0; i < 12; i++) { const bx = BRK[0] + i * 24; ctx.fillStyle = lin(ctx, 0, ry, 0, ry + 31, [[0, '#f3f0e6'], [1, '#c9c4b4']]); ctx.beginPath(); ctx.roundRect(bx, ry, 22, 31, 3); ctx.fill();
        const on = hash(i + rI * 12) < .8; ctx.fillStyle = on ? '#3a4470' : '#6a7090'; ctx.fillRect(bx + 7, ry + (on ? 6 : 15), 8, 10); }
    }
    ctx.fillStyle = '#f3f0e6'; ctx.beginPath(); ctx.roundRect(px + 52, py + 34, 64, 30, 4); ctx.fill(); ctx.fillStyle = '#3a4470'; ctx.fillRect(px + 74, py + 40, 20, 12);
    ctx.fillStyle = rgba('#ffffff', .35); ctx.fillRect(px + 4, py + 4, pw - 8, 3);
    // the work lamp clamped on a stud
    ctx.fillStyle = '#121636'; ctx.fillRect(1098, 228, 26, 18); ctx.beginPath(); ctx.moveTo(1092, 240); ctx.lineTo(1132, 240); ctx.lineTo(1150, 290); ctx.lineTo(1074, 290); ctx.closePath(); ctx.fill();
    halo(ctx, 1112, 290, 120, .7, WIN.lit, WIN.core);
    // the cable reel on the floor
    reel(ctx, 1290, 828, 86, t);
    // the electrician (indigo, not you): reaching up into the board
    K.person(ctx, 1072, 832, 452, { pose: 'stand', dir: -1, look: .3, light: 1, armR: [2.25, 2.7 + .06 * Math.sin(t * 1.3)], armL: [.35, .5] });
  });
}
const hash = (i) => K.hash01(i, 97);
function reel(ctx, x, y, r, t) {   // a cable drum: two discs, the cable wound between, one end running off
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.ellipse(x + 10, y + 4, r * 1.1, 14, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#6a4a30'; ctx.beginPath(); ctx.arc(x, y - r, r, 0, 7); ctx.fill();
  ctx.fillStyle = '#d9cfb6'; ctx.beginPath(); ctx.arc(x, y - r, r * .72, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba('#8a826c', .6); ctx.lineWidth = 2; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(x, y - r, r * (.36 + i * .08), 0, 7); ctx.stroke(); }
  ctx.fillStyle = '#3a2a1c'; ctx.beginPath(); ctx.arc(x, y - r, r * .2, 0, 7); ctx.fill();
  ctx.strokeStyle = '#d9cfb6'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x - r * .6, y - r * .5); ctx.quadraticCurveTo(x - r * 1.6, y - 4, x - r * 2.6, y - 2); ctx.stroke();
}

// ================================================================ c05 · THE MECHANISM (2.15): JOB LOST AT 52 → a span → NEW JOB. Two piers with a
// picture plate each (your old desk, the electrician), the span arcs over on "paid while", you walk onto it, the law's seal lands under it.
export const MECH = { pl: [300, 566, 180], pr: [1440, 566, 180], top: 566, plate: { l: [230, 360, 320, 180], r: [1370, 360, 320, 180] }, peak: 448 };
export const mechPt = (u) => { const x0 = MECH.pl[0] + MECH.pl[2], x1 = MECH.pr[0], y = MECH.top, cy = 2 * MECH.peak - y, q = 1 - u; return [q * q * x0 + 2 * q * u * ((x0 + x1) / 2) + u * u * x1, q * q * y + 2 * q * u * cy + u * u * y]; };
export const MECH_SPAN = [MECH.pl[0], MECH.peak - 30, MECH.pr[0] + MECH.pr[2] - MECH.pl[0], MECH.top - MECH.peak + 110];
// o { u, lost 0..1 (the old job dims), deck 0..1 (the span draws from left to right), walk (you on the span 0..1; < 0 = on the left pier),
//   seal 0..1, lab { l, r, paid, law } (0..1 each), left(ctx) / right(ctx) (the two plate pictures, full-frame scene functions) }
export function mechanism(ctx, t, o = {}) {
  const C = CH[2], [lx, top, pw] = MECH.pl, [rx] = MECH.pr, L = o.lab || {};
  // the gap between the piers: a soft apricot depth (the drop the span bridges)
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, 960, 980, 640, [[0, rgba(C.col, .2)], [.5, rgba(C.deep, .08)], [1, rgba(C.deep, 0)]]); ctx.fillRect(lx + pw, top - 300, rx - lx - pw, 900); ctx.restore();
  // the piers (night blue, a warm rim on the inner edges) and the two plates on them
  for (const [x, side] of [[lx, -1], [rx, 1]]) {
    ctx.fillStyle = lin(ctx, x, 0, x + pw, 0, [[0, NIGHT.c], [1, NIGHT.b]]); ctx.fillRect(x, top, pw, 600);
    ctx.fillStyle = rgba(C.col, .5); ctx.fillRect(side < 0 ? x + pw - 5 : x, top, 5, 600);
    ctx.fillStyle = mixHex(NIGHT.d, C.deep, .3); ctx.fillRect(x - 10, top - 6, pw + 20, 12);
  }
  const plate = (r, fn, dim) => { ctx.fillStyle = rgba(P.night0, .55); ctx.beginPath(); ctx.roundRect(r[0] + 10, r[1] + 14, r[2], r[3], 8); ctx.fill();
    if (fn) inRect(ctx, r, fn); if (dim > 0) { ctx.fillStyle = rgba(P.night0, .6 * dim); ctx.beginPath(); ctx.roundRect(r[0], r[1], r[2], r[3], 8); ctx.fill(); }
    ctx.strokeStyle = rgba(P.cream, .55 - .25 * dim); ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(r[0], r[1], r[2], r[3], 8); ctx.stroke(); };
  plate(MECH.plate.l, o.left, clamp(o.lost ?? 0)); plate(MECH.plate.r, o.right, 0);
  caps(ctx, 'JOB LOST AT 52', MECH.plate.l[0] + MECH.plate.l[2] / 2, MECH.plate.l[1] - 22, clamp(L.l ?? 0), { size: 26, col: P.cream, align: 'center', spacing: .18 });
  caps(ctx, 'NEW JOB', MECH.plate.r[0] + MECH.plate.r[2] / 2, MECH.plate.r[1] - 22, clamp(L.r ?? 0), { size: 26, col: P.cream, align: 'center', spacing: .18 });
  // the span: an apricot deck arcing from pier to pier (draws from the left), the seal of the law under its crown
  const dk = clamp(o.deck ?? 0);
  if (dk > 0) {
    const N = 64, n = Math.ceil(N * dk), pts = []; for (let i = 0; i <= n; i++) pts.push(mechPt(Math.min(dk, i / N)));
    ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(C.col, .25); ctx.lineWidth = 46; ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(...p) : ctx.moveTo(...p))); ctx.stroke(); ctx.restore();
    ctx.strokeStyle = mixHex(C.col, C.deep, .25); ctx.lineWidth = 20; ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(...p) : ctx.moveTo(...p))); ctx.stroke();
    ctx.strokeStyle = mixHex(C.col, '#ffe6cf', .45); ctx.lineWidth = 4; ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y - 8) : ctx.moveTo(x, y - 8))); ctx.stroke();
    ctx.restore();
  }
  K.seal(ctx, 'law', 960, MECH.peak + 66, 54, clamp(o.seal ?? 0), t, { col: GOLD.lit, label: 'BY LAW' });
  caps(ctx, 'PAID WHILE YOU RETRAIN', 960, 672, clamp(L.paid ?? 0), { size: 30, col: mixHex(C.col, '#ffe6cf', .3), align: 'center', spacing: .2 });
  // you: on the left pier, then walking onto the span
  const wk = o.walk ?? -1, h = 168;
  if (wk < 0) K.you(ctx, lx + pw * .55, top, h, { view: 'side', dir: 1, look: .15 });
  else { const u = clamp(wk), [x, y] = mechPt(u), dist = u * (rx - lx - pw) * 1.05, moving = (o.moving ?? true) && u < 1;
    K.you(ctx, x, y - 10, h, moving ? { pose: 'walk', walk: K.walkPhase(dist + 40, h), dir: 1, look: .12 } : { view: 'side', dir: 1, look: .2 }); }
}

// ================================================================ the BIG TIMESHEET of the line shots (2.16, 3.16, 4.01–4.04, 4.10): the kit's
// timesheet plus the light of the line being won: a glow runs with the band's front, a bloom when it is full. o = timesheet options +
// { won: n, f (0..1 the band), bloom 0..1 }
export const BIGS = { x: 960, y: 500, w: 560 };
export function bigSheet(ctx, t, o = {}) {
  const g = K.timesheet(ctx, t, { x: BIGS.x, y: BIGS.y, w: BIGS.w, ...o });
  const n = o.won; if (!n) return g; const C = CH[n], f = clamp(o.f ?? 0), [tx, ty, tw, th] = g.texts[n - 1], w = g.w;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  if (f > 0 && f < 1) { const xe = tx - w * .02 + (tw + w * .045) * quartIO(f), k = Math.sin(Math.PI * f);
    ctx.fillStyle = rad(ctx, xe, ty + th / 2, th * 1.4, [[0, rgba(C.col, .7 * k)], [.4, rgba(C.col, .25 * k)], [1, rgba(C.col, 0)]]); ctx.fillRect(xe - th * 1.5, ty - th, th * 3, th * 3); }
  const b = clamp(o.bloom ?? 0); if (b > 0) { ctx.fillStyle = rad(ctx, tx + tw * .4, ty + th / 2, tw * .9, [[0, rgba(C.col, .42 * b)], [.5, rgba(C.col, .14 * b)], [1, rgba(C.col, 0)]]); ctx.fillRect(tx - tw * .6, ty - tw * .6, tw * 2.2, tw * 1.4); }
  ctx.restore();
  return g;
}

// ================================================================ c05 · THE LEDGE AND THE NET (2.17 / 2.18), world coordinates (camera by caller):
// a ledge (the top of a tall dark block, its edge at LEDGE.edge) and below it, to the right, a SAFETY NET seen from above at an angle (four
// posts, edge ropes, a mesh), you standing in it, caught: the net dips under your feet. On the ledge the machine disc and a gold WORK block.
// o { disc [x, y, r, a], block x, sag 0..1, you (false: none) }
export const LEDGE = { top: 300, edge: 720, net: { NL: [700, 918], NR: [1580, 918], FL: [800, 812], FR: [1480, 812], you: [.5, .45] } };
const netPt = (u, v, sag) => { const N = LEDGE.net, nx = lerp(N.NL[0], N.NR[0], u), ny = lerp(N.NL[1], N.NR[1], u), fx = lerp(N.FL[0], N.FR[0], u), fy = lerp(N.FL[1], N.FR[1], u);
  const d = sag * (16 * Math.sin(Math.PI * u) * Math.sin(Math.PI * v) + 50 * Math.exp(-((u - N.you[0]) ** 2) / .03 - ((v - N.you[1]) ** 2) / .07) * Math.sin(Math.PI * u) * Math.sin(Math.PI * v));
  return [lerp(nx, fx, v), lerp(ny, fy, v) + d]; };
export const netYou = (sag = 1) => netPt(LEDGE.net.you[0], LEDGE.net.you[1], sag);
export function ledgeNet(ctx, t, o = {}) {
  const C = CH[2], { top, edge } = LEDGE, N = LEDGE.net, sag = (o.sag ?? 1) * (1 + .03 * Math.sin(t * 1.6));
  // the void: a soft apricot light under the net
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, 1140, 960, 640, [[0, rgba(C.col, .2)], [.5, rgba(C.deep, .08)], [1, rgba(C.deep, 0)]]); ctx.fillRect(-W, -H, W * 3, H * 4); ctx.restore();
  // the block under the ledge: a tall dark wall; the ledge slab with a lit top edge
  ctx.fillStyle = lin(ctx, 0, top, 0, top + 1200, [[0, NIGHT.b], [1, '#070c26']]); ctx.fillRect(-900, top + 50, edge - 40 + 900, 1600);
  ctx.fillStyle = lin(ctx, 0, top, 0, top + 56, [[0, NIGHT.edge], [1, NIGHT.c]]); ctx.beginPath(); ctx.roundRect(-900, top, edge + 900, 56, [0, 8, 8, 0]); ctx.fill();
  ctx.fillStyle = rgba(STEEL.lit, .5); ctx.fillRect(-900, top, edge + 896, 3);
  // the net: far posts, the mesh, you, then the near part of the mesh, the near rope and the near posts in front
  const post = (p, w, h, a) => { ctx.fillStyle = '#1a2152'; ctx.fillRect(p[0] - w / 2, p[1] - h, w, 900); ctx.fillStyle = rgba(C.col, a); ctx.fillRect(p[0] - w / 2, p[1] - h, Math.max(2, w * .25), 900); };
  post(N.FL, 10, 34, .35); post(N.FR, 10, 34, .35);
  const line = (pts, w, col) => { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(...p) : ctx.moveTo(...p))); ctx.stroke(); };
  const pu = (u, v0, v1) => { const out = []; for (let i = 0; i <= 14; i++) out.push(netPt(u, lerp(v0, v1, i / 14), sag)); return out; };
  const pv = (v, u0, u1) => { const out = []; for (let i = 0; i <= 24; i++) out.push(netPt(lerp(u0, u1, i / 24), v, sag)); return out; };
  const mesh = (v0, v1) => { const mc = rgba(mixHex(C.col, C.deep, .3), .75);
    for (let i = 1; i < 16; i++) line(pu(i / 16, v0, v1), 2, mc);
    for (let j = 1; j < 8; j++) { const v = j / 8; if (v >= v0 - 1e-6 && v <= v1 + 1e-6) line(pv(v, 0, 1), 2, mc); } };
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  // the far rope and the side ropes (behind you)
  line(pv(1, 0, 1), 4, mixHex(C.col, C.deep, .3)); line(pu(0, 0, 1), 4.5, mixHex(C.col, C.deep, .15)); line(pu(1, 0, 1), 4.5, mixHex(C.col, C.deep, .15));
  mesh(N.you[1] - .02, 1);
  if (o.you !== false) { const [x, y] = netYou(sag); K.you(ctx, x, y + 4, 206, { view: 'side', dir: -1, look: .45, armL: [-.3, -.15], armR: [.38, .3] }); }
  mesh(0, N.you[1] - .02);
  line(pv(0, 0, 1), 7, C.col);
  ctx.restore();
  post(N.NL, 18, 46, .55); post(N.NR, 18, 46, .55);
  // the work block and the machine disc on the ledge
  if (o.block != null) K.hourBlock(ctx, o.block, top - 56, 100, 56, { glow: .5, label: 'WORK' });
  if (o.disc) { const [x, y, r, a] = o.disc; K.machine(ctx, x, y, r, t, { a: a ?? 1, think: .5 }); }
}

// ================================================================ c06 · THE COMPANY BLOCKS (3.01–3.06), world coordinates (camera by caller):
// two plain company blocks BUILD A.I. · BUY A.I. rise out of the floor (the sunk chapter band) and hold the machine disc; the disc grows a
// handle (the tool), a post lifts it into a balance (INCENTIVES), the handle swings between INSTEAD OF / TOWARD THE WORKER.
export const CO = { gy: 820, bl: [540, 470, 380, 350], br: [1000, 470, 380, 350], disc: [960, 431, 56], piv: [960, 318], post: 22, beam: 290, wk: [1446, 820, 300] };
export const CF = [440, 262, 1040];   // the 16:9 frame around the blocks: C1 opens out of it and lands back in it ([x, y, w], h = w · 9 / 16)
// a company block rising out of the floor (clipped at the floor line). o { u (rise 0..1), label, lu (label 0..1), seed, lit (window light) }
export function coBlock(ctx, r, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const [x, y, w, h] = r, gy = y + h, k = sineIO(u), top = gy - h * k + 3 * Math.sin(Math.PI * span(u, .82, 1));
  ctx.save(); ctx.beginPath(); ctx.rect(x - 60, -H, w + 120, gy + H); ctx.clip(); ctx.translate(0, top - y);
  ctx.fillStyle = rgba(P.night0, .45); ctx.fillRect(x + 14, y + 18, w, h);
  ctx.fillStyle = lin(ctx, 0, y, 0, y + h, [[0, '#33509e'], [.45, '#23367e'], [1, '#172561']]); ctx.beginPath(); ctx.roundRect(x, y, w, h + 40, [8, 8, 0, 0]); ctx.fill();
  const inner = o.inner ?? 1, ix = inner > 0 ? x + w : x;   // the disc's light on the inner edge (the side facing the gap)
  ctx.fillStyle = lin(ctx, ix, 0, ix - inner * w * .55, 0, [[0, rgba(CYAN.body, .2)], [1, rgba(CYAN.body, 0)]]); ctx.fillRect(x, y, w, h + 40);
  ctx.fillStyle = rgba(CYAN.body, .45); ctx.fillRect(inner > 0 ? x + w - 3 : x, y + 6, 3, h);
  ctx.fillStyle = rgba(STEEL.lit, .55); ctx.fillRect(x + 6, y, w - 12, 3);
  const r0 = prng(o.seed ?? 3), lit = o.lit ?? 1;
  for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) { const on = r0() < .45, wx = x + 26 + i * (w - 52) / 6, wy = y + 104 + j * 36;
    ctx.fillStyle = on ? rgba(STEEL.lit, (.28 + .3 * r0()) * lit) : rgba(P.night0, .45); ctx.fillRect(wx + 6, wy, (w - 52) / 6 - 12, 18); }
  if (o.label) caps(ctx, o.label, x + w / 2, y + 66, clamp(o.lu ?? 1), { size: 34, col: P.cream, align: 'center', spacing: .2 });
  ctx.restore();
}
// the floor: the background drawn again below the floor line (whatever sinks below it disappears), the floor line drawn out from x0 with k
export function coFloor(ctx, t, o = {}) {
  const gy = CO.gy, k = clamp(o.line ?? 1);
  ctx.save(); ctx.beginPath(); ctx.rect(-W, gy, W * 3, H * 2); ctx.clip(); K.ground(ctx, t, o.ground); ctx.fillStyle = lin(ctx, 0, gy, 0, gy + 260, [[0, rgba('#050a26', .55)], [1, rgba('#050a26', .9)]]); ctx.fillRect(-W, gy, W * 3, H); ctx.restore();
  if (k > 0) { const e = expoOut(k), cx = o.cx ?? 960, half = 1500 * e; ctx.fillStyle = rgba(CH[3].col, .5); ctx.fillRect(cx - half, gy, half * 2, 2.5); ctx.fillStyle = rgba(CH[3].col, .12); ctx.fillRect(cx - half, gy + 3, half * 2, 8); }
}
// the tool: a handle from the disc centre (px, py), angle phi (0 = straight down, + = toward the right), length L; a grip at its end. → grip end
export function tool(ctx, px, py, phi, L, t, o = {}) {
  const dx = Math.sin(phi), dy = Math.cos(phi), x1 = px + dx * L, y1 = py + dy * L; if (L < 3) return [x1, y1];
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.lineCap = 'round';
  const seg = (a, b, w, col) => { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(px + dx * a, py + dy * a); ctx.lineTo(px + dx * b, py + dy * b); ctx.stroke(); };
  ctx.save(); ctx.translate(8, 12); seg(0, L, 14, rgba(P.night0, .4)); ctx.restore();
  seg(0, L, 12, STEEL.shade); ctx.save(); ctx.translate(-dy * 2.5, dx * 2.5); seg(0, L, 3, rgba(STEEL.lit, .7)); ctx.restore();
  const g0 = Math.max(0, L - 78); seg(g0, L, 22, CH[3].deep); seg(g0 + 6, L - 4, 8, rgba(CH[3].col, .55));
  ctx.restore(); return [x1, y1];
}
// a stack of bills (money) and a pan: the two loads of the balance
function bills(ctx, x, y, t) {
  for (let i = 0; i < 5; i++) { const ox = Math.sin(i * 2.1) * 4; ctx.fillStyle = i % 2 ? PAPER.body : PAPER.lit; ctx.beginPath(); ctx.roundRect(x - 52 + ox, y - 14 - i * 11, 104, 13, 2); ctx.fill();
    ctx.fillStyle = rgba(PAPER.ink2, .35); ctx.fillRect(x - 40 + ox, y - 9 - i * 11, 80, 2); }
  T(ctx, '$', x, y - 63, { size: 30, serif: true, col: PAPER.ink, align: 'center' });
}
function pan(ctx, x, y, w) {
  ctx.fillStyle = lin(ctx, 0, y - 6, 0, y + 18, [[0, STEEL.base], [1, STEEL.shade]]); ctx.beginPath(); ctx.moveTo(x - w / 2, y); ctx.quadraticCurveTo(x, y + 30, x + w / 2, y); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(STEEL.core, .6); ctx.fillRect(x - w / 2, y - 1.5, w, 3);
}
// the balance (3.04): o { x, y (pivot), half (beam half length), beta (tilt, + = the left end lower), drop 0..1 (the pans hang down), a }
export function balance(ctx, t, o = {}) {
  const half = o.half ?? 0; if (half < 3) return; const { x, y } = o, b = o.beta ?? 0, c = Math.cos(b), s = Math.sin(b), drop = clamp(o.drop ?? 0);
  const L = [x - half * c, y + half * s], R = [x + half * c, y - half * s];
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.lineCap = 'round';
  if (drop > 0) for (const [p, side] of [[L, -1], [R, 1]]) {
    const hy = p[1] + 100 * expoOut(drop), pw = 150;
    ctx.strokeStyle = rgba(STEEL.lit, .6); ctx.lineWidth = 2; for (const k of [-1, 0, 1]) { ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + k * pw * .45, hy); ctx.stroke(); }
    if (side < 0) bills(ctx, p[0], hy, t);
    else for (let i = 0; i < 3; i++) person(ctx, p[0] - 40 + i * 40, hy + 1, 58 + 4 * Math.sin(i * 2.3), { pose: 'stand', dir: i === 2 ? -1 : 1, look: .1 + .05 * Math.sin(t * .8 + i), light: 1 });
    pan(ctx, p[0], hy, pw);
  }
  ctx.strokeStyle = STEEL.shade; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(...L); ctx.lineTo(...R); ctx.stroke();
  ctx.strokeStyle = rgba(STEEL.lit, .7); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(L[0], L[1] - 3); ctx.lineTo(R[0], R[1] - 3); ctx.stroke();
  for (const p of [L, R]) { ctx.fillStyle = STEEL.base; ctx.beginPath(); ctx.arc(p[0], p[1], 9, 0, 7); ctx.fill(); }
  ctx.restore();
}
// the post that lifts the disc (3.04): from the floor up to y0
export function post(ctx, x, y0, t) {
  const gy = CO.gy, w = CO.post; if (y0 >= gy - 2) return;
  ctx.fillStyle = lin(ctx, x - w / 2, 0, x + w / 2, 0, [[0, STEEL.deep], [.6, STEEL.shade], [1, STEEL.deep]]); ctx.fillRect(x - w / 2, y0, w, gy - y0);
  ctx.fillStyle = rgba(STEEL.lit, .4); ctx.fillRect(x - w / 2 + 4, y0, 3, gy - y0);
  ctx.fillStyle = STEEL.shade; ctx.beginPath(); ctx.roundRect(x - 46, gy - 14, 92, 16, [6, 6, 0, 0]); ctx.fill();
}

// ================================================================ c06 · HYMER (3.07–3.10): a camper-van hall (type only: HYMER on the wall, no
// logo), vans on the line moving slowly, small workers; the agreement document (GROUP WORKS AGREEMENT ON A.I.). World coordinates.
export const HALL = { floor: 690, line: 784, van: [520, 232], pitch: 640, speed: 13 };
function van(ctx, x, y, w, h, t) {   // a camper van, side view, cab to the right (no door drawn)
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.ellipse(x + w * .5, y + 4, w * .54, 12, 0, 0, 7); ctx.fill();
  const body = new Path2D(); body.moveTo(x + 8, y - h * .14); body.lineTo(x + 4, y - h + 18); body.quadraticCurveTo(x + 4, y - h, x + 24, y - h);
  body.lineTo(x + w * .8, y - h); body.quadraticCurveTo(x + w * .9, y - h, x + w * .93, y - h * .62); body.lineTo(x + w - 6, y - h * .46); body.quadraticCurveTo(x + w, y - h * .42, x + w, y - h * .3);
  body.lineTo(x + w, y - h * .14); body.closePath();
  ctx.fillStyle = lin(ctx, 0, y - h, 0, y, [[0, PAPER.lit], [.7, PAPER.body], [1, PAPER.edge]]); ctx.fill(body);
  ctx.save(); ctx.clip(body);
  ctx.fillStyle = rgba(CH[3].deep, .85); ctx.fillRect(x, y - h * .36, w, h * .07); ctx.fillStyle = rgba(CH[3].col, .7); ctx.fillRect(x, y - h * .29, w, h * .025);
  ctx.fillStyle = '#1b2a66'; for (const [a, b] of [[.08, .2], [.36, .3]]) { ctx.beginPath(); ctx.roundRect(x + w * a, y - h * .8, w * b, h * .26, 6); ctx.fill(); }
  ctx.beginPath(); ctx.moveTo(x + w * .82, y - h * .9); ctx.lineTo(x + w * .9, y - h * .9); ctx.lineTo(x + w * .955, y - h * .56); ctx.lineTo(x + w * .82, y - h * .56); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(STEEL.lit, .35); ctx.fillRect(x + w * .1, y - h * .78, w * .05, h * .2);
  ctx.fillStyle = rgba(P.night0, .18); ctx.fillRect(x, y - h * .14 - 6, w, 6);
  ctx.restore();
  for (const a of [.2, .79]) { const cx = x + w * a, r = h * .12; ctx.fillStyle = '#0a0f2a'; ctx.beginPath(); ctx.arc(cx, y - r * .55, r, 0, 7); ctx.fill(); ctx.fillStyle = STEEL.shade; ctx.beginPath(); ctx.arc(cx, y - r * .55, r * .45, 0, 7); ctx.fill(); }
}
export function hymerHall(ctx, t, o = {}) {
  const fl = HALL.floor, ln = HALL.line;
  ctx.fillStyle = lin(ctx, 0, -200, 0, fl, [[0, '#0b143e'], [.6, '#17225c'], [1, '#1e2b68']]); ctx.fillRect(-W, -H, W * 3, H + fl);
  // the high windows (dusk outside), the roof truss
  for (let i = -1; i < 8; i++) { const x = 40 + i * 300, y = 120, w = 180, h = 190;
    ctx.fillStyle = lin(ctx, 0, y, 0, y + h, [[0, '#2b3f8e'], [.7, '#5a4f97'], [1, mixHex('#5a4f97', WIN.base, .45)]]); ctx.fillRect(x, y, w, h);
    ctx.fillStyle = '#0d1640'; ctx.fillRect(x + w / 2 - 3, y, 6, h); ctx.fillRect(x, y + h / 2 - 3, w, 6); ctx.strokeStyle = '#0d1640'; ctx.lineWidth = 8; ctx.strokeRect(x, y, w, h); }
  ctx.fillStyle = '#0a1238'; ctx.fillRect(-W, 40, W * 3, 22); ctx.fillRect(-W, 96, W * 3, 10);
  ctx.strokeStyle = '#0a1238'; ctx.lineWidth = 6; ctx.beginPath(); for (let x = -600; x < 2600; x += 120) { ctx.moveTo(x, 60); ctx.lineTo(x + 60, 98); ctx.lineTo(x + 120, 60); } ctx.stroke();
  // HYMER painted on the wall (type only)
  T(ctx, 'HYMER', o.nameX ?? 330, 470, { size: 128, weight: 700, col: rgba(P.cream, .82), spacing: .28 });
  caps(ctx, 'CAMPER VANS · GERMANY', (o.nameX ?? 330) + 8, 522, clamp(o.sub ?? 1), { size: 24, col: rgba(P.cream, .55), spacing: .3 });
  // lamps and their light
  for (const lx of [260, 820, 1380, 1940]) { ctx.strokeStyle = '#0a1238'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(lx, 106); ctx.lineTo(lx, 236); ctx.stroke();
    ctx.fillStyle = '#121a46'; ctx.beginPath(); ctx.moveTo(lx - 46, 262); ctx.lineTo(lx - 20, 236); ctx.lineTo(lx + 20, 236); ctx.lineTo(lx + 46, 262); ctx.closePath(); ctx.fill();
    halo(ctx, lx, 266, 120, .5, WIN.lit, WIN.core);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, 262, 0, ln, [[0, rgba(WIN.lit, .12)], [1, rgba(WIN.lit, .02)]]); ctx.beginPath(); ctx.moveTo(lx - 44, 262); ctx.lineTo(lx + 44, 262); ctx.lineTo(lx + 230, ln); ctx.lineTo(lx - 230, ln); ctx.closePath(); ctx.fill(); ctx.restore(); }
  // the floor and the line
  ctx.fillStyle = lin(ctx, 0, fl, 0, fl + 400, [[0, '#1c2a62'], [1, '#0b1236']]); ctx.fillRect(-W, fl, W * 3, H);
  ctx.fillStyle = rgba(STEEL.base, .18); ctx.fillRect(-W, fl, W * 3, 2);
  ctx.fillStyle = '#0e1540'; ctx.fillRect(-W, ln, W * 3, 22); ctx.fillStyle = rgba(STEEL.lit, .3); ctx.fillRect(-W, ln, W * 3, 2.5);
  ctx.fillStyle = rgba(STEEL.base, .25); for (let x = -600 + ((t * HALL.speed) % 40); x < 2600; x += 40) ctx.fillRect(x, ln + 8, 20, 4);
  // the vans on the line (moving slowly to the right) and the workers between them
  const [vw, vh] = HALL.van, x0 = (t - (o.t0 ?? 0)) * HALL.speed;
  for (let i = -1; i < 4; i++) van(ctx, -360 + i * HALL.pitch + x0, ln, vw, vh, t);
  const wk = [[210, 168, 1, [2.5, 2.7]], [700, 160, -1, [.3, .2]], [890, 172, 1, [2.2, 2.5]], [1460, 164, -1, [2.6, 2.8]], [1700, 158, 1, [.25, .15]]];
  for (const [x, h, d, arm] of wk) person(ctx, x + x0 * .15, ln + 58, h, { pose: 'stand', dir: d, armR: arm, look: .2 + .1 * Math.sin(t * .7 + x), light: 1 });
}
// the agreement document (3.07–3.10): o { u (slides up), sig [council, management] 0..1, l1, l2 (the clauses light), a, dx, dim }
export const DOC = [1000, 172, 724, 636];
function scribble(ctx, x, y, w, u, seed) {
  if (u <= 0) return; const r = prng(seed), N = 46, n = Math.max(2, Math.floor(N * clamp(u)));
  ctx.save(); ctx.strokeStyle = PAPER.ink; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
  const amp = [], f = [r() * 2 + 5, r() * 3 + 9]; for (let i = 0; i <= N; i++) amp.push(.6 + .5 * r());
  for (let i = 0; i <= n; i++) { const p = i / N, xx = x + w * p, yy = y - 14 * amp[i] * Math.sin(p * f[0] * Math.PI) * (1 - p * .6) - 6 * Math.sin(p * f[1] * 3); i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); }
  ctx.stroke(); ctx.restore();
}
export function agreementDoc(ctx, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return DOC; const [x0, y0, w, h] = DOC, e = expoOut(u), x = x0 + (o.dx ?? 0), y = y0 + (1 - e) * 420 + drift(t, 2, 8);
  ctx.save(); ctx.globalAlpha *= (o.a ?? 1) * clamp(u * 2.5);
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(x + 14, y + 20, w, h, 10); ctx.fill();
  ctx.fillStyle = lin(ctx, x, y, x + w, y + h, [[0, PAPER.lit], [.7, PAPER.body], [1, PAPER.edge]]); ctx.beginPath(); ctx.roundRect(x, y, w, h, 10); ctx.fill();
  const px = x + 54;
  caps(ctx, 'GROUP WORKS AGREEMENT ON A.I.', px, y + 70, 1, { size: 25, col: PAPER.ink, spacing: .16 });
  ctx.fillStyle = rgba(PAPER.ink, .5); ctx.fillRect(px, y + 88, w - 108, 2);
  caps(ctx, 'WORKS COUNCIL + MANAGEMENT · HYMER', px, y + 122, 1, { size: 18, col: PAPER.ink2, spacing: .16 });
  const clause = (n, lines, yy, l) => {
    const lit = clamp(l ?? 0), lh = 44;
    if (lit > 0) { const bw = (w - 84) * quartIO(lit); ctx.fillStyle = rgba(CH[3].col, .5); ctx.beginPath(); ctx.roundRect(px - 14, yy - 38, bw, lines.length * lh + 18, 8); ctx.fill(); }
    T(ctx, String(n), px + 6, yy, { size: 30, serif: true, col: PAPER.ink2, align: 'center' });
    lines.forEach((s, i) => T(ctx, s, px + 46, yy + i * lh, { size: 33, serif: true, col: PAPER.ink }));
  };
  clause(1, ['As a rule, no A.I. surveillance', 'of how people behave or perform.'], y + 200, o.l1);
  clause(2, ['No A.I. in personnel decisions', "without the council's consent,", 'or an arbitration ruling.'], y + 330, o.l2);
  const sy = y + h - 80, sw = (w - 108 - 60) / 2, sig = o.sig || [0, 0];
  [['WORKS COUNCIL', 0], ['MANAGEMENT', 1]].forEach(([lab, i]) => { const sx = px + i * (sw + 60);
    ctx.fillStyle = rgba(PAPER.ink, .55); ctx.fillRect(sx, sy, sw, 2); caps(ctx, lab, sx, sy + 30, 1, { size: 16, col: PAPER.ink2, spacing: .16 });
    scribble(ctx, sx + 14, sy - 10, sw - 40, sig[i], 11 + i * 7); });
  if ((o.veil ?? 0) > 0) { ctx.fillStyle = rgba(P.night0, o.veil); ctx.beginPath(); ctx.roundRect(x, y, w, h, 10); ctx.fill(); }   // dimmed, still solid paper
  ctx.restore(); return [x, y, w, h];
}

// ================================================================ c06 · THE PORT AT DUSK (3.11–3.14), world coordinates: the U.S. East Coast,
// two ship-to-shore cranes (flat shapes), a container ship, small dockworkers on the quay. Crane A carries the sign of 3.12; the pay bar of
// 3.13 hangs in the free sky between the cranes.
export const PORT = { hz: 600, quay: 770, deck: 580, cA: 470, cB: 1720, boomY: 212, sign: [150, 236, 590, 196], bar: { x: 980, y: 352, h: 46, px: 9 } };
const CONT = (() => { const r = prng(77), cols = ['#3d5aa8', '#9ed6ea', '#efe6cf', '#9a7038', '#2c3d84', '#6f86c4', '#cfe0f4', '#55719f'], out = [];
  for (let x = 900; x < 2000; x += 66) { const n = 2 + Math.floor(r() * 3); for (let j = 0; j < n; j++) out.push([x, PORT.deck - (j + 1) * 34, cols[Math.floor(r() * cols.length)], r()]); }
  return out; })();
export const PORT_BOX = [1164, PORT.deck - 4 * 34, 62, 32];   // a container on the top tier (the quote card lands in it)
function crane(ctx, cx, t, o = {}) {
  const P0 = PORT, by = P0.boomY, lx = cx - 92, rx = cx + 92, foot = P0.quay + 34, col = '#16214f', lit = rgba(STEEL.lit, .32);
  ctx.save(); ctx.fillStyle = col;
  for (const x of [lx, rx]) { ctx.fillRect(x - 12, by + 10, 24, foot - by - 10); ctx.fillStyle = lit; ctx.fillRect(x - 12, by + 10, 4, foot - by - 10); ctx.fillStyle = col; }
  ctx.fillRect(lx - 12, by + 92, rx - lx + 24, 18); ctx.fillRect(lx - 12, P0.quay - 150, rx - lx + 24, 14);
  ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(lx, by + 110); ctx.lineTo(rx, P0.quay - 150); ctx.moveTo(rx, by + 110); ctx.lineTo(lx, P0.quay - 150); ctx.stroke();
  const b0 = o.b0 ?? cx - 380, b1 = o.b1 ?? cx + 690;
  ctx.fillRect(b0, by, b1 - b0, 22); ctx.fillStyle = lit; ctx.fillRect(b0, by, b1 - b0, 3); ctx.fillStyle = col;
  ctx.beginPath(); ctx.moveTo(lx - 12, by); ctx.lineTo(cx, by - 118); ctx.lineTo(rx + 12, by); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(cx, by - 118); ctx.lineTo(b1 - 40, by + 2); ctx.moveTo(cx, by - 118); ctx.lineTo(b0 + 30, by + 2); ctx.stroke();
  ctx.fillRect(lx - 30, by - 34, 112, 34);
  ctx.fillStyle = rgba(WIN.lit, .7); ctx.fillRect(lx - 18, by - 24, 30, 12);
  // the trolley and a container on its cables (slowly lowered)
  const tx = o.tx ?? cx + 420, hy = by + 22 + (o.hang ?? 150) + 26 * Math.sin(t * .35 + cx);
  ctx.fillStyle = col; ctx.fillRect(tx - 34, by + 20, 68, 16);
  ctx.strokeStyle = rgba(STEEL.lit, .45); ctx.lineWidth = 2; for (const k of [-22, 22]) { ctx.beginPath(); ctx.moveTo(tx + k, by + 36); ctx.lineTo(tx + k, hy); ctx.stroke(); }
  ctx.fillStyle = '#121b46'; ctx.fillRect(tx - 34, hy, 68, 8); ctx.fillStyle = o.boxCol || '#6f86c4'; ctx.fillRect(tx - 32, hy + 8, 64, 30); ctx.fillStyle = rgba(P.night0, .25); ctx.fillRect(tx - 32, hy + 30, 64, 8);
  for (const x of [cx - 380, b1 - 8]) halo(ctx, x, by + 4, 26, .6, STEEL.lit, STEEL.core);
  ctx.restore();
}
export function portScene(ctx, t, o = {}) {
  const P0 = PORT, hz = P0.hz;
  ctx.fillStyle = lin(ctx, 0, -300, 0, hz, [[0, '#060d30'], [.45, '#0f1d5c'], [.8, '#3b3f8a'], [.94, mixHex('#5a4f97', WIN.base, .35)], [1, mixHex(WIN.base, SKY.dawnG, .4)]]); ctx.fillRect(-W, -H, W * 3, H + hz);
  stars(ctx, 61, 40, t, [-200, -100, 2300, 440], .5);
  halo(ctx, 1240, hz, 700, .28, WIN.base, WIN.lit);
  // the far shore: a low town with lights
  const r = prng(19); ctx.fillStyle = '#18225a'; for (let x = -300; x < 2300;) { const w = 40 + r() * 90, h = 10 + r() * 34; ctx.fillRect(x, hz - h, w + 2, h); if (r() < .6) { ctx.fillStyle = rgba(WIN.lit, .6); ctx.fillRect(x + w * r(), hz - h * .6, 3, 3); ctx.fillStyle = '#18225a'; } x += w; }
  // the water
  ctx.fillStyle = lin(ctx, 0, hz, 0, P0.quay, [[0, '#1a2766'], [1, '#0a1240']]); ctx.fillRect(-W, hz, W * 3, P0.quay - hz + 10);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 26; i++) { const x = (i * 97.3) % 2200 - 140, y = hz + 8 + (i * 37) % (P0.quay - hz - 20), w = 30 + (i * 13) % 70;
    ctx.fillStyle = rgba(WIN.lit, .08 + .06 * Math.sin(t * .9 + i)); ctx.fillRect(x + 12 * Math.sin(t * .3 + i), y, w, 2); } ctx.restore();
  // the ship: hull, bridge, containers
  ctx.fillStyle = '#121a48'; ctx.beginPath(); ctx.moveTo(700, P0.deck); ctx.lineTo(2100, P0.deck); ctx.lineTo(2100, 700); ctx.lineTo(760, 700); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(STEEL.lit, .3); ctx.fillRect(700, P0.deck, 1400, 3); ctx.fillStyle = rgba(CH[3].col, .22); ctx.fillRect(730, 668, 1400, 6);
  ctx.fillStyle = '#1b2760'; ctx.fillRect(740, 396, 130, P0.deck - 396); ctx.fillRect(720, 380, 170, 24);
  ctx.fillStyle = rgba(WIN.lit, .75); for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) if ((i + j * 3) % 5) ctx.fillRect(756 + i * 28, 420 + j * 38, 16, 10);
  for (const [x, y, c, v] of CONT) { ctx.fillStyle = c; ctx.fillRect(x, y, 62, 32); ctx.fillStyle = rgba(P.night0, .32); ctx.fillRect(x, y + 24, 62, 8); ctx.fillStyle = rgba(P.night0, .2); for (let k = 1; k < 6; k++) ctx.fillRect(x + k * 10, y + 3, 2, 20); }
  // the cranes
  crane(ctx, P0.cA, t, { b0: 90, b1: 1160, tx: 880, hang: 120, boxCol: '#9ed6ea' });
  crane(ctx, P0.cB, t, { b0: 1330, b1: 2200, tx: 1880, hang: 170, boxCol: '#efe6cf' });
  // the quay and the dockworkers
  ctx.fillStyle = lin(ctx, 0, P0.quay, 0, P0.quay + 300, [[0, '#1a2560'], [1, '#080d2c']]); ctx.fillRect(-W, P0.quay, W * 3, H);
  ctx.fillStyle = rgba(STEEL.lit, .4); ctx.fillRect(-W, P0.quay, W * 3, 3);
  const dw = [[250, 1, [.3, .2]], [330, -1, [1.6, 1.8]], [640, 1, [.2, .1]], [1080, -1, [2.4, 2.6]], [1160, 1, [.4, .2]], [1500, -1, [.3, .2]]];
  for (const [x, d, arm] of dw) person(ctx, x, 836, 112 + 8 * Math.sin(x), { pose: 'stand', dir: d, armR: arm, look: .15 + .08 * Math.sin(t * .6 + x), light: 1 });
}
// the crane sign (3.12): unrolls down from crane A's boom. u 0..1
export function craneSign(ctx, t, u) {
  u = clamp(u); if (u <= 0) return; const [x, y, w, h] = PORT.sign, e = expoOut(u), hh = h * e, sw = Math.sin(t * .7) * .004;
  ctx.save(); ctx.translate(x + w / 2, y); ctx.rotate(sw); ctx.translate(-x - w / 2, -y);
  ctx.strokeStyle = rgba(STEEL.lit, .6); ctx.lineWidth = 2; for (const k of [.12, .88]) { ctx.beginPath(); ctx.moveTo(x + w * k, y - 24); ctx.lineTo(x + w * k, y + 4); ctx.stroke(); }
  ctx.fillStyle = rgba(P.night0, .45); ctx.fillRect(x + 10, y + 14, w, hh);
  ctx.save(); ctx.beginPath(); ctx.rect(x - 4, y, w + 8, hh); ctx.clip();
  ctx.fillStyle = lin(ctx, 0, y, 0, y + h, [[0, PAPER.lit], [1, PAPER.body]]); ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = CH[3].deep; ctx.lineWidth = 6; ctx.strokeRect(x + 9, y + 9, w - 18, h - 18);
  caps(ctx, 'NO FULLY AUTOMATED TERMINALS', x + w / 2, y + 70, 1, { size: 28, col: PAPER.ink, align: 'center', spacing: .14 });
  caps(ctx, 'UNTIL 2030', x + w / 2, y + 146, 1, { size: 54, col: PAPER.ink, align: 'center', spacing: .16 });
  ctx.restore(); ctx.fillStyle = '#16214f'; ctx.fillRect(x - 6, y + hh - 6, w + 12, 10); ctx.restore();
}
// the pay bar (3.13): grows out of its zero line. o { line 0..1, u (the bar), lab 0..1 }
export function payBar(ctx, t, o = {}) {
  const { x, y, h, px } = PORT.bar, ln = clamp(o.line ?? 1), u = clamp(o.u ?? 0), lab = clamp(o.lab ?? 0); if (ln <= 0) return;
  const x39 = x + 39 * px, x63 = x + 63 * px, e = quartIO(u), xe = lerp(x, x63, e);
  ctx.fillStyle = rgba(P.cream, .8); ctx.fillRect(x - 2, y + h + 6 - (h + 30) * expoOut(ln), 3, (h + 30) * expoOut(ln));
  if (u > 0) {
    ctx.fillStyle = STEEL.base; ctx.beginPath(); ctx.roundRect(x, y, Math.min(xe, x39) - x, h, [0, 4, 4, 0]); ctx.fill();
    if (xe > x39) { ctx.fillStyle = CH[3].col; ctx.beginPath(); ctx.roundRect(x39 + 2, y, xe - x39 - 2, h, [0, 6, 6, 0]); ctx.fill(); halo(ctx, xe, y + h / 2, 60, .4 * Math.sin(Math.PI * u), CH[3].col, '#ffffff'); }
  }
  const v = Math.round(62 * clamp(span(u, .35, 1)));
  if (u > .3) T(ctx, `+${v} %`, x, y - 26, { size: 88, serif: true, col: P.cream, a: clamp((u - .3) * 4) });
  caps(ctx, 'OVER THE CONTRACT', x + 290, y - 30, clamp(o.lab2 ?? lab), { size: 26, col: CH[3].col, spacing: .18 });
  caps(ctx, "BY THE UNION'S COUNT", x, y - 136, lab, { size: 22, col: P.cream, spacing: .2 });
  caps(ctx, '$39 → $63 AN HOUR', x, y + h + 36, span(u, .6, 1), { size: 24, col: P.cream, spacing: .12 });
}

// ================================================================ c06 · THE AGREEMENT FRAME (3.15): a workplace seen through a frame (16:9,
// C6 lands in it); the frame's band carries two signatures; the disc enters only through the signed frame.
export const AF = [620, 186, 680];   // [x, y, w] of the frame's picture, h = w · 9 / 16
export const AFR = [AF[0], AF[1], AF[2], AF[2] * 9 / 16];
export const AF_OUT = [AF[0] - 18, AF[1] - 18, AF[2] + 36, AF[2] * 9 / 16 + 112];   // the whole frame with its signature band
// the room inside: wall, window, lamp, a bench, a worker at it; the screen at SCR (lit with o.lit). Drawn into r (clipped by the caller)
export const ROOM_SCR = [.52, .5];   // the bench screen, relative to the picture rect (the disc lands here)
export function workRoom(ctx, t, r, o = {}) {
  const [x, y, w, h] = r, s = w / 680, gy = y + h * .84, lit = clamp(o.lit ?? 0);
  ctx.fillStyle = lin(ctx, 0, y, 0, gy, [[0, '#22357c'], [1, '#30479a']]); ctx.fillRect(x, y, w, h);
  ctx.fillStyle = lin(ctx, 0, y + h * .1, 0, y + h * .5, [[0, '#2b3f8e'], [1, mixHex('#5a4f97', WIN.base, .4)]]); ctx.fillRect(x + w * .07, y + h * .1, w * .2, h * .4);
  ctx.strokeStyle = '#132060'; ctx.lineWidth = 6 * s; ctx.strokeRect(x + w * .07, y + h * .1, w * .2, h * .4); ctx.fillStyle = '#132060'; ctx.fillRect(x + w * .17 - 3 * s, y + h * .1, 6 * s, h * .4);
  ctx.fillStyle = '#0c1440'; ctx.fillRect(x, gy, w, h);
  halo(ctx, x + w * .5, y + h * .3, w * .55, .5, GOLD.lit, GOLD.core);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, y + h * .19, 0, gy, [[0, rgba(WIN.lit, .16)], [1, rgba(WIN.lit, .04)]]);
  ctx.beginPath(); ctx.moveTo(x + w * .45, y + h * .19); ctx.lineTo(x + w * .55, y + h * .19); ctx.lineTo(x + w * .78, gy); ctx.lineTo(x + w * .22, gy); ctx.closePath(); ctx.fill(); ctx.restore();
  ctx.strokeStyle = '#0c1440'; ctx.lineWidth = 3 * s; ctx.beginPath(); ctx.moveTo(x + w * .5, y); ctx.lineTo(x + w * .5, y + h * .14); ctx.stroke();
  ctx.fillStyle = '#121a46'; ctx.beginPath(); ctx.moveTo(x + w * .45, y + h * .19); ctx.lineTo(x + w * .475, y + h * .14); ctx.lineTo(x + w * .525, y + h * .14); ctx.lineTo(x + w * .55, y + h * .19); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#3a2c2a'; ctx.fillRect(x + w * .3, gy - h * .26, w * .5, h * .045); ctx.fillStyle = '#121838'; ctx.fillRect(x + w * .33, gy - h * .215, w * .025, h * .215); ctx.fillRect(x + w * .74, gy - h * .215, w * .025, h * .215);
  const [sx, sy] = [x + w * ROOM_SCR[0], y + h * ROOM_SCR[1]];
  ctx.fillStyle = mixHex('#0e2c52', '#1d5a7e', lit); ctx.beginPath(); ctx.roundRect(sx - w * .085, sy - h * .1, w * .17, h * .17, 5 * s); ctx.fill();
  if (lit > 0) halo(ctx, sx, sy, w * .16, .35 * lit, CYAN.body, CYAN.core);
  ctx.fillStyle = '#6a4a30'; ctx.fillRect(x + w * .36, gy - h * .3, w * .1, h * .04);
  person(ctx, x + w * .8, gy + h * .02, h * .6, { pose: 'stand', dir: -1, look: -.1 + .05 * Math.sin(t * .8), light: 1, armR: [1.25 + .06 * Math.sin(t * 1.3), 1.65] });
}
// the frame around the picture and its signature band. o { sig [workers, employer] 0..1, open 0..1 (the frame lights up), knock 0..1 }
export function agreementFrame(ctx, t, o = {}) {
  const [x, y, w, h] = AFR, open = clamp(o.open ?? 0), C = CH[3], bandY = y + h + 10, bh = 84;
  ctx.save();
  if (open > 0) halo(ctx, x + w / 2, y + h / 2, w * .75, .3 * open, C.col, '#ffffff');
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(x - 18 + 12, y - 18 + 16, w + 36, h + bh + 46, 16); ctx.fill();
  const fr = new Path2D(); fr.roundRect(x - 18, y - 18, w + 36, h + bh + 46, 16); fr.roundRect(x, y, w, h, 6);
  ctx.fillStyle = lin(ctx, 0, y - 18, 0, y + h + bh, [[0, mixHex(C.deep, C.col, .35 + .35 * open)], [1, mixHex(C.deep, '#0b1338', .3)]]); ctx.fill(fr, 'evenodd');
  ctx.strokeStyle = rgba(C.col, .45 + .45 * open); ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(x - 2, y - 2, w + 4, h + 4, 7); ctx.stroke();
  const k = clamp(o.knock ?? 0); if (k > 0) { ctx.strokeStyle = rgba(C.col, .8 * k); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x - 1, y + h * .25); ctx.lineTo(x - 1, y + h * .75); ctx.stroke(); }
  const sig = o.sig || [0, 0], sw = (w - 120) / 2;
  [['WORKERS', 0], ['EMPLOYER', 1]].forEach(([lab, i]) => { const sx = x + 30 + i * (sw + 60), sy = bandY + 46;
    ctx.fillStyle = rgba(P.cream, .55); ctx.fillRect(sx, sy, sw, 2); caps(ctx, lab, sx, sy + 26, 1, { size: 15, col: rgba(P.cream, .75), spacing: .18 });
    ctx.save(); ctx.translate(0, 0); if (sig[i] > 0) { ctx.strokeStyle = P.cream; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; const r0 = prng(23 + i * 5), N = 40, n = Math.max(2, Math.floor(N * clamp(sig[i])));
      ctx.beginPath(); for (let j = 0; j <= n; j++) { const p = j / N, xx = sx + 10 + (sw - 30) * p, yy = sy - 10 - 13 * Math.sin(p * (6 + i * 2) * Math.PI) * (1 - .5 * p) - 4 * r0(); j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); }
    ctx.restore(); });
  ctx.restore();
}

// ================================================================ c06 → c07 · THE SHEET OF 3.16–4.04: ONE picture across the chunk boundary
// (c06's last shot and c07's first shot both draw it, so the boundary is invisible). 3.16 line 3 fills ice blue on "no to A.I." (the wow of
// c06); 4.01–4.04 continue in c07. Tm = the timing object, R = row times. Camera: a push onto line 3, back to the whole sheet on 4.01.
export const g34 = () => K.sheetGeom(BIGS.x, BIGS.y, BIGS.w);
export function sheetCam(t, R) {
  const g = g34(), l3 = g.lines[2], f3 = [960, l3[1] + l3[3] / 2], fc = [960, 520];
  const a = sineIO(span(t, R['3.16'] - .5, R['3.16'] + 1.8)), b = sineIO(span(t, R['4.01'] - .2, R['4.01'] + 1.4)), c = sineIO(span(t, R['4.03'] - .3, R['4.05']));
  const z = 1 + .075 * a - .075 * b + .035 * c, f = [lerp(lerp(fc[0], f3[0], a), fc[0], b), lerp(lerp(fc[1], f3[1], a), fc[1], b) + 90 * c];
  return { z, f };
}
export const sheetLineRect = (t, R, n) => { const c = sheetCam(t, R); return zr(g34().lines[n - 1], c.z, c.f[0], c.f[1]); };
export const sheetBoxRect = (t, R) => { const c = sheetCam(t, R); return zr(g34().box, c.z, c.f[0], c.f[1]); };
// the chapter sign of line n (its frame / plank shape) on screen: where a carrier lands before the sign draws itself
export const sheetSignRect = (t, R, n) => { const g = g34(), [cx, , cw] = g.cells[n - 1], [, ly, , lh] = g.lines[n - 1], s = lh * .62, X = cx + cw * .55, Y = ly + lh * .5, c = sheetCam(t, R); return zr([X - .32 * s, Y - .4 * s, .64 * s, .6 * s], c.z, c.f[0], c.f[1]); };
export function sheet34(ctx, t, Tm, R, o = {}) {
  const tN = Tm.G('no to A.I.', 0, R['3.16'] - .5), f = span(t, tN - .1, tN + .95), c = sheetCam(t, R), settle = pulse(t, tN + .8, .6);
  K.ground(ctx, t, { glow: [960, 470, 1050, .5], col: mixHex(P.blue0, CH[3].col, .22 * smooth(f)), stars: 40, seed: 18 });
  ctx.save(); zoomAt(ctx, c.z * (1 + .006 * settle), c.f[0], c.f[1]);
  const g = bigSheet(ctx, t, { lit: 0, lines: [{ fill: 1 }, { fill: 1 }, { fill: f }, {}], hi: t < tN - .1 && t > R['3.16'] - .3 ? 3 : 0, won: 3, f, bloom: pulse(t, tN + .7, 1.2), box: { text: '___' }, ...(o.sheet || {}) });
  if (o.after) o.after(ctx, g);
  ctx.restore();
  return { g, c };
}

// ================================================================ B2's carrier (c06 3.15 → 3.16 · c07 card 4 → the floor · 4.09 → 4.10)
let SCR = null;
const scratch = () => { if (!SCR) { const c = createCanvas(W, H); SCR = [c, c.getContext('2d')]; } return SCR; };   // made once, never per frame
// A leaves (k 0 → 1): B opens out of (ox, oy) in a circle growing from r0 to the far corner, A stays outside it, pushing in a little (z) about
//   that point; a ring of colour ring rides the edge. The scratch canvas sc holds A.
function openOut(ctx, sc, k, ox, oy, r0, z, ring) {
  const R = lerp(r0, Math.hypot(Math.max(ox, W - ox), Math.max(oy, H - oy)), k);
  ctx.save(); ctx.beginPath(); ctx.rect(-W, -H, W * 3, H * 3); ctx.arc(ox, oy, R, 0, Math.PI * 2); ctx.clip('evenodd');
  ctx.translate(ox, oy); ctx.scale(z, z); ctx.translate(-ox, -oy); ctx.drawImage(sc, 0, 0); ctx.restore();
  const ra = .4 * (1 - k) * smooth(span(k, 0, .1)), rw = 26 + 60 * k;   // a soft band of warm light rides the edge (light spreading, not a lens rim)
  if (ring && ra > .003) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const R1 = R + rw * .4;
    ctx.fillStyle = rad(ctx, ox, oy, R1, [[Math.max(0, (R - rw) / R1), rgba(ring, 0)], [R / R1, rgba(ring, ra)], [1, rgba(ring, 0)]]); ctx.fillRect(ox - R1, oy - R1, R1 * 2, R1 * 2); ctx.restore(); }
}
// liftFn(src, dst, o): AN OBJECT LIFTS OUT OF A AND LANDS ON B (the signed agreement frame becomes the sign of line 3; the chapter band
//   becomes the floor). B is drawn whole. A is drawn once per frame into one scratch canvas, so it fades as
//   ONE layer: around the object it stays in place, pushes in a little (o.push) and fades over the first part (o.bg), the object's place left
//   empty; the object (A clipped to src) travels on an arc (o.arc px up) and scales onto dst, fading over its last part (fadeFrom → fadeTo).
//   o.aspect: width and height scale separately (a band flattening into a plank; the height on its own ease power o.yPow). A soft shadow
//   travels under it. src / dst: [x, y, w, h] or (t) => rect (screen space).
//   o { ease (quartIO), xEase (= ease: the sideways move and the width on their own curve: the band slides off you fast, then falls),
//       radius (8), bg (.4), push (1.03), arc, shadow (.3), fadeFrom (.72), fadeTo (1), aspect, yPow (1),
//       reveal (B opens out of the object in a growing circle instead of A fading: no crossfade where A and B are far apart in light), ring }
export const liftFn = (src, dst, o = {}) => (ctx, u, dA, dB, t) => {
  u = clamp(u); const e = (o.ease || quartIO)(u), ex = o.xEase ? o.xEase(u) : e, S = typeof src === 'function' ? src(t) : src, D = typeof dst === 'function' ? dst(t) : dst;
  const kx = Math.exp(Math.log(D[2] / S[2]) * ex), ky = o.aspect ? Math.exp(Math.log(D[3] / S[3]) * Math.pow(e, o.yPow ?? 1)) : kx, mid = Math.sin(Math.PI * e);
  const cx = lerp(S[0] + S[2] / 2, D[0] + D[2] / 2, ex), cy = lerp(S[1] + S[3] / 2, D[1] + D[3] / 2, e) - (o.arc ?? 0) * mid;
  const ix = cx - (S[0] + S[2] / 2) * kx, fy = cy - (S[1] + S[3] / 2) * ky, r = [ix + S[0] * kx, fy + S[1] * ky, S[2] * kx, S[3] * ky];
  const rr = (o.radius ?? 8) * Math.max(Math.min(kx, ky), .25);
  dB(ctx);
  const bgU = smooth(span(u, 0, o.bg ?? .4)), aO = 1 - smooth(span(u, o.fadeFrom ?? .72, o.fadeTo ?? 1)); if (bgU >= 1 && aO <= 0) return;
  const [sc, sx] = scratch(); sx.clearRect(0, 0, W, H); dA(sx);
  if (bgU < 1 && o.reveal) openOut(ctx, sc, smooth(span(u, 0, o.bg ?? .4)), S[0] + S[2] / 2, S[1] + S[3] / 2, Math.min(S[2], S[3]) / 2 - 4, lerp(1, o.push ?? 1.03, bgU), o.ring);
  else if (bgU < 1) {
    const z = lerp(1, o.push ?? 1.03, bgU), px = S[0] + S[2] / 2, py = S[1] + S[3] / 2;
    ctx.save(); ctx.globalAlpha = 1 - bgU; ctx.translate(px, py); ctx.scale(z, z); ctx.translate(-px, -py);
    ctx.beginPath(); ctx.rect(-W, -H, W * 3, H * 3); ctx.roundRect(S[0], S[1], S[2], S[3], o.radius ?? 8); ctx.clip('evenodd');
    ctx.drawImage(sc, 0, 0); ctx.restore();
  }
  if (aO <= 0) return;
  const sh = (o.shadow ?? .3) * aO * Math.min(1, mid * 2.5);
  if (sh > 0) { ctx.fillStyle = rgba(P.night0, sh); ctx.beginPath(); ctx.roundRect(r[0] + (8 + 22 * mid) * Math.max(kx, .4), r[1] + (12 + 32 * mid) * Math.max(ky, .4), r[2], r[3], rr); ctx.fill(); }
  ctx.save(); ctx.globalAlpha = aO; ctx.beginPath(); ctx.roundRect(r[0], r[1], r[2], r[3], rr); ctx.clip(); ctx.drawImage(sc, ix, fy, W * kx, H * ky); ctx.restore();
};
// flyFn(from, to, o): ONE GLYPH LEAVES A AND LANDS IN B, drawn as itself (no snapshot rect round it: your No flies into line 4). B opens out
//   of the glyph's light: a circle from the glyph's start grows over the first part (o.bg) and shows B, A (drawn with o.hide(true) set, so its
//   own copy of the glyph is left out) stays outside it and pushes in a little; a warm ring rides the edge (o.ring colour). The glyph flies on
//   an arc (o.arc px up) from from to to, scaling between their sizes, lands at o.land and hands over to B's own copy (fadeFrom → fadeTo).
//   from / to: [x, y, size] or (t) => [x, y, size] (screen space; x, y = the glyph's anchor, e.g. its left end on the baseline).
//   o.draw(ctx, x, y, size, e, t) draws it (e: 0 → 1 along the flight).  o { draw, hide, ease (quartIO), land (.85), arc, bg (.45),
//   push (1.03), origin ([x, y]: the circle's centre, default size * .35 above the anchor), r0 (its first radius: 0), ring,
//   ctrl ([x, y] or (t) => [x, y]: the flight bends through it, a quadratic curve, instead of the straight line + arc), fadeFrom (.86), fadeTo (1) }
export const flyFn = (from, to, o = {}) => (ctx, u, dA, dB, t) => {
  u = clamp(u); const F = typeof from === 'function' ? from(t) : from, D = typeof to === 'function' ? to(t) : to;
  const e = (o.ease || quartIO)(clamp(u / (o.land ?? .85))), mid = Math.sin(Math.PI * e);
  dB(ctx);
  const bgU = smooth(span(u, 0, o.bg ?? .45));   // a soft curve: the circle never sweeps the frame in a few frames
  if (bgU < 1) {
    const [sc, sx] = scratch(); sx.clearRect(0, 0, W, H); o.hide?.(true); dA(sx); o.hide?.(false);
    const [ox, oy] = o.origin || [F[0], F[1] - F[2] * .35];
    openOut(ctx, sc, bgU, ox, oy, o.r0 ?? 0, lerp(1, o.push ?? 1.03, bgU), o.ring);
  }
  const a = 1 - smooth(span(u, o.fadeFrom ?? .86, o.fadeTo ?? 1)); if (a <= 0) return;
  const C = typeof o.ctrl === 'function' ? o.ctrl(t) : o.ctrl, size = Math.exp(lerp(Math.log(F[2]), Math.log(D[2]), e));
  const x = C ? (1 - e) ** 2 * F[0] + 2 * e * (1 - e) * C[0] + e * e * D[0] : lerp(F[0], D[0], e), y = C ? (1 - e) ** 2 * F[1] + 2 * e * (1 - e) * C[1] + e * e * D[1] : lerp(F[1], D[1], e) - (o.arc ?? 0) * mid;
  ctx.save(); ctx.globalAlpha *= a; o.draw(ctx, x, y, size, e, t); ctx.restore();
};
// camFor(d, X, Y, SW, sx, sy, sw, fx, fy): the K.view camera that puts a sheet of plane d (world centre X, Y, width SW) on screen with its
//   centre at (sx, sy) and width sw, zooming about (fx, fy) (B1's formula, kept here so the chunks stay independent)
export function camFor(d, X, Y, SW, sx, sy, sw, fx = W / 2, fy = H / 2) { const zd = sw / SW; return { x: (X - fx - (sx - fx) / zd) / d, y: (Y - fy - (sy - fy) / zd) / d, z: Math.pow(zd, 1 / d), fx, fy }; }

// ================================================================ c07 · THE JOB YOU'D RATHER LEAVE (4.05–4.09): one place, world coordinates (camera
// by the caller). A dark slab ends at JOB.edge; right of it the void. On the slab: the desk of a job you'd rather leave (a cold screen with a
// grey sheet of cells, a cold lamp, a stack of papers) and a pinboard with the WAGE slip. The RENT receipt stands on its corner at the edge,
// leaning out over the void, held by ONE string tied to the slip (4.05); it tips over and falls (4.06). 4.07–4.09: the FLOOR, a cream plank,
// lies over the void from the edge; the A.I. GAINS disc feeds it.
export const JOB = { gy: 760, edge: 1236, desk: [292, 600, 440, 18], scr: [396, 424, 240, 152], board: [360, 186, 336, 206], slip: [420, 216, 214, 142], lamp: [700, 600] };
export const JOB_KNOT = [JOB.slip[0] + JOB.slip[2] - 12, JOB.slip[1] + JOB.slip[3] * .55];   // where the string is tied to the slip
export const RCPT = { w: 210, h: 210 * 1.36, piv: [JOB.edge - 2, JOB.gy], lean: .5 };      // the receipt stands on its bottom-right corner
export const PLANK = [JOB.edge + 2, JOB.gy, 1100, 50];                                   // the floor [x, y, w, h] (world)
const rot2 = (x, y, a) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
// rcptTop(p): the receipt's top centre (where the string is tied) for a pose p = { x, y (its bottom-right corner), th (lean, rad) }
export const rcptTop = (p) => { const [dx, dy] = rot2(-RCPT.w / 2, -RCPT.h, p.th); return [p.x + dx, p.y + dy]; };
export const rcptMid = (p) => { const [dx, dy] = rot2(-RCPT.w / 2, -RCPT.h / 2, p.th); return [p.x + dx, p.y + dy]; };
// the place: sky, void, slab. o { warm 0..1 (the floor's cream light in the sky) }
export function jobGround(ctx, t, o = {}) {
  const { gy, edge } = JOB, warm = clamp(o.warm ?? 0);
  K.ground(ctx, t, { glow: [1500, 600, 1000, .3 + .08 * warm], col: mixHex('#3c4f9c', CH[4].col, .3 * warm), stars: 46, seed: 44 });
  ctx.fillStyle = lin(ctx, 0, gy - 60, 0, H + 80, [[0, rgba('#070b24', 0)], [.3, rgba('#060a22', .75)], [1, '#03051a']]); ctx.fillRect(edge, gy - 60, W * 2, H);   // the void
  ctx.fillStyle = lin(ctx, 0, gy, 0, gy + 420, [[0, NIGHT.b], [1, '#070c26']]); ctx.fillRect(-500, gy, edge + 500, 700);                                // the slab
  ctx.fillStyle = lin(ctx, 0, gy, 0, gy + 42, [[0, NIGHT.edge], [1, NIGHT.c]]); ctx.fillRect(-500, gy, edge + 500, 42);
  ctx.fillStyle = rgba(STEEL.lit, .5); ctx.fillRect(-500, gy, edge + 500, 3);
  ctx.fillStyle = lin(ctx, 0, gy, 0, gy + 380, [[0, rgba(STEEL.shade, .7)], [1, rgba(STEEL.shade, 0)]]); ctx.fillRect(edge - 5, gy, 5, 380);         // the edge's face
}
// the job: o { scr 0..1 (screen on), flick 0..1 (it flickers before it dies), lamp 0..1, slip 0..1 (1 lit · 0 the wage has stopped), hot 0..1 (the slip glows) }
export function jobDesk(ctx, t, o = {}) {
  const { desk: [dx, dy, dw, dh], scr: [sx, sy, sw, sh], board: [bx, by, bw, bh], slip: [px, py, pw, ph], lamp: [lx], gy } = JOB;
  const fl = clamp(o.flick ?? 0), fk = fl > 0 && fl < 1 && K.hash01(Math.floor(t * 30), 7) < .45 ? .3 : 1, scr = clamp(o.scr ?? 1) * fk, lamp = clamp(o.lamp ?? 1), sl = clamp(o.slip ?? 1);
  // the pinboard on its post, behind the desk
  ctx.fillStyle = '#121a48'; ctx.fillRect(bx + bw / 2 - 7, by + bh, 14, gy - by - bh);
  ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.roundRect(bx + 10, by + 14, bw, bh, 8); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, by, 0, by + bh, [[0, '#2a3470'], [1, '#1d2656']]); ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 8); ctx.fill();
  ctx.strokeStyle = '#121a48'; ctx.lineWidth = 6; ctx.stroke();
  // the WAGE slip (cool grey paper, one pin)
  ctx.fillStyle = rgba(P.night0, .4); ctx.fillRect(px + 6, py + 8, pw, ph);
  ctx.fillStyle = lin(ctx, px, py, px + pw, py + ph, [[0, mixHex(PAPER.lit, STEEL.lit, .35)], [1, mixHex(PAPER.body, STEEL.base, .4)]]); ctx.fillRect(px, py, pw, ph);
  T(ctx, 'WAGE', px + 20, py + 56, { size: 46, serif: true, col: PAPER.ink });
  T(ctx, 'PAY SLIP · MONTHLY', px + 22, py + 82, { size: 13, weight: 600, col: PAPER.ink2, spacing: .14 });
  for (let i = 0; i < 2; i++) { ctx.fillStyle = rgba(PAPER.ink2, .3); ctx.fillRect(px + 22, py + 100 + i * 17, (pw - 44) * (.8 - i * .3), 7); }
  ctx.fillStyle = rgba(PAPER.ink, .8); ctx.beginPath(); ctx.arc(px + pw / 2, py + 12, 6, 0, 7); ctx.fill();
  ctx.fillStyle = rgba('#ffffff', .6); ctx.beginPath(); ctx.arc(px + pw / 2 - 2, py + 10, 2, 0, 7); ctx.fill();
  const [kx, ky] = JOB_KNOT; ctx.strokeStyle = rgba(PAPER.ink, .8); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(kx, ky, 5, 0, 7); ctx.stroke();   // the eyelet
  const hot = clamp(o.hot ?? 0); if (hot > 0) halo(ctx, px + pw / 2, py + ph / 2, pw * .85, .28 * hot, STEEL.lit, '#ffffff');
  if (sl < 1) { ctx.fillStyle = rgba(P.night0, .6 * (1 - sl)); ctx.fillRect(px - 2, py - 2, pw + 12, ph + 14); }
  // the desk, a stack of papers
  ctx.fillStyle = '#141b4a'; ctx.fillRect(dx + 16, dy + dh, 14, gy - dy - dh); ctx.fillRect(dx + dw - 30, dy + dh, 14, gy - dy - dh);
  ctx.fillStyle = lin(ctx, 0, dy, 0, dy + dh, [[0, '#3a4380'], [1, '#232a5e']]); ctx.fillRect(dx, dy, dw, dh);
  ctx.fillStyle = rgba(STEEL.lit, .3 + .3 * lamp); ctx.fillRect(dx, dy, dw, 2);
  for (let i = 0; i < 6; i++) { ctx.fillStyle = mixHex('#6d7398', '#b9bed6', i / 6 * (.4 + .6 * lamp)); ctx.fillRect(dx + 14 + (i % 2) * 5, dy - 5 - i * 5, 96, 5); }
  // the screen: a grey sheet of cells (the work), a cursor
  const cx = sx + sw / 2;
  ctx.fillStyle = '#0d1338'; ctx.fillRect(cx - 9, sy + sh, 18, dy - sy - sh); ctx.fillRect(cx - 44, dy - 6, 88, 6);
  ctx.fillStyle = '#0b1034'; ctx.beginPath(); ctx.roundRect(sx - 10, sy - 10, sw + 20, sh + 20, 8); ctx.fill();
  ctx.fillStyle = mixHex('#0c1238', '#5d6c9e', scr); ctx.fillRect(sx, sy, sw, sh);
  if (scr > 0) {
    ctx.save(); ctx.globalAlpha *= scr;
    ctx.fillStyle = rgba('#2a3466', .8); ctx.fillRect(sx + 10, sy + 10, sw - 20, 14);
    for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) { ctx.fillStyle = rgba('#26305e', .45 + .1 * ((i + j) % 2)); ctx.fillRect(sx + 12 + j * (sw - 24) / 4, sy + 32 + i * 18, (sw - 24) / 4 - 4, 12); }
    if (Math.floor(t * 1.6) % 2) { ctx.fillStyle = rgba('#e8eeff', .8); ctx.fillRect(sx + 70, sy + 32 + 3 * 18, 2, 12); }
    ctx.restore();
    halo(ctx, cx, sy + sh / 2, sw * .85, .2 * scr, STEEL.lit, STEEL.core);
  } else { ctx.fillStyle = rgba('#3a4a86', .25); ctx.fillRect(sx + 8, sy + 6, sw * .4, 3); }
  // the lamp: cold light on the desk
  ctx.strokeStyle = '#1a2154'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(lx, dy); ctx.lineTo(lx + 14, dy - 92); ctx.lineTo(lx - 18, dy - 128); ctx.stroke();
  ctx.fillStyle = '#1a2154'; ctx.beginPath(); ctx.ellipse(lx, dy - 2, 26, 6, 0, 0, 7); ctx.fill();
  if (lamp > 0) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, dy - 118, 0, dy, [[0, rgba(STEEL.core, .2 * lamp)], [1, rgba(STEEL.core, .05 * lamp)]]);
    ctx.beginPath(); ctx.moveTo(lx - 34, dy - 116); ctx.lineTo(lx - 8, dy - 108); ctx.lineTo(lx - 40, dy); ctx.lineTo(lx - 210, dy); ctx.closePath(); ctx.fill(); ctx.restore();
    halo(ctx, lx - 24, dy - 112, 44, .55 * lamp, STEEL.lit, STEEL.core);
  }
  ctx.save(); ctx.translate(lx - 18, dy - 128); ctx.rotate(-.55); ctx.fillStyle = '#222a62'; ctx.beginPath(); ctx.moveTo(-30, 18); ctx.lineTo(-14, -8); ctx.lineTo(14, -8); ctx.lineTo(30, 18); ctx.closePath(); ctx.fill(); ctx.restore();
}
// the rent receipt on the edge and its string. o { pose { x, y, th }, a, glow 0..1 (its warm light: "rent"), str { from [x, y], sag (px),
//   a, run 0..1 (a light runs along it from the receipt to the slip: "hangs on") } | null }
export function rentOnString(ctx, t, o = {}) {
  const p = o.pose, S = o.str, a = o.a ?? 1;
  if (S && (S.a ?? 1) > 0) {
    const [ax, ay] = S.from, [bx, by] = rcptTop(p), mx = (ax + bx) / 2, my = (ay + by) / 2 + (S.sag ?? 4);
    ctx.save(); ctx.globalAlpha *= S.a ?? 1; ctx.strokeStyle = rgba(P.cream, .85); ctx.lineWidth = 2.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(ax, ay); ctx.quadraticCurveTo(mx, my, bx, by); ctx.stroke(); ctx.restore();
    const run = clamp(S.run ?? 0); if (run > 0 && run < 1) { const v = 1 - run, q = 1 - v, x = q * q * ax + 2 * q * v * mx + v * v * bx, y = q * q * ay + 2 * q * v * my + v * v * by; halo(ctx, x, y, 38, .7 * Math.sin(Math.PI * run), WIN.lit, WIN.core); }
  }
  if (a <= 0) return;
  const [mx, my] = rcptMid(p);
  halo(ctx, mx, my, 250, (.14 + .22 * clamp(o.glow ?? 0)) * a, WIN.base, WIN.core);
  ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.th); ctx.translate(-RCPT.w / 2, -RCPT.h / 2);
  K.receipt(ctx, t, { x: 0, y: 0, w: RCPT.w, rot: 0, u: 1, month: 'EVERY MONTH', empty: .85, a });
  ctx.restore();
}
// the FLOOR: a plank from the edge over the void. o { m 0..1 (its colour: the chapter band's paper → cream), sq 0..1 (squashed on landing),
//   dip px (it gives under you at dipX), glow 0..1, feed 0..1 + feedX (where the stream of the A.I. gains hits it), a }
export function floorPlank(ctx, t, o = {}) {
  const [x, y, w, h] = PLANK, C = CH[4], m = clamp(o.m ?? 1), th = h * (1 - .45 * clamp(o.sq ?? 0)), dip = o.dip ?? 0, dX = o.dipX ?? x + 400, gl = clamp(o.glow ?? 1), a = o.a ?? 1;
  if (a <= 0) return;
  const top = (xx) => y + dip * Math.exp(-(((xx - dX) / 200) ** 2)) * clamp((xx - x) / 140);
  ctx.save(); ctx.globalAlpha *= a;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, x + 420, y + 20, 700, [[0, rgba(C.col, .17 * gl)], [.5, rgba(C.col, .05 * gl)], [1, rgba(C.col, 0)]]); ctx.fillRect(x - 400, y - 700, 1600, 1200); ctx.restore();
  const shape = (ox, oy) => { ctx.beginPath(); const N = 28; for (let i = 0; i <= N; i++) { const xx = x + w * i / N; i ? ctx.lineTo(xx + ox, top(xx) + oy) : ctx.moveTo(xx + ox, top(xx) + oy); } for (let i = N; i >= 0; i--) { const xx = x + w * i / N; ctx.lineTo(xx + ox, top(xx) + th + oy); } ctx.closePath(); };
  shape(8, 18); ctx.fillStyle = rgba(P.night0, .45); ctx.fill();
  shape(0, 0); ctx.fillStyle = lin(ctx, 0, y, 0, y + th, [[0, mixHex(SHEET.hi, C.col, m)], [.6, mixHex(SHEET.paper, mixHex(C.col, C.deep, .22), m)], [1, mixHex(SHEET.paperLo, mixHex(C.col, C.deep, .5), m)]]); ctx.fill();
  ctx.strokeStyle = rgba(SHEET.core, .85); ctx.lineWidth = 2.5; ctx.beginPath(); for (let i = 0; i <= 28; i++) { const xx = x + w * i / 28; i ? ctx.lineTo(xx, top(xx) + 1) : ctx.moveTo(xx, top(xx) + 1); } ctx.stroke();
  const fd = clamp(o.feed ?? 0); if (fd > 0) halo(ctx, o.feedX, top(o.feedX) + 4, 120, .5 * fd, C.col, '#ffffff');
  ctx.restore();
  return top;
}
// the A.I. GAINS feed: the machine disc at (x, y), its label above it, its stream down into the floor. o { x, y, r, a, lab 0..1, flow 0..1 (the stream runs down), y1 }
export function gainsFeed(ctx, t, o) {
  const { x, y } = o, r = o.r ?? 40, fl = clamp(o.flow ?? 0), y0 = y + r + 12, y1 = o.y1 ?? PLANK[1] - 4;
  if (fl > 0) {
    const ye = lerp(y0 + 20, y1, sineIO(fl));
    ctx.save(); ctx.lineCap = 'round';
    ctx.strokeStyle = lin(ctx, 0, y0, 0, y1, [[0, rgba(CYAN.body, .9)], [1, rgba(CH[4].col, .95)]]); ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, ye - 16); ctx.stroke();
    ctx.setLineDash([10, 24]); ctx.lineDashOffset = -t * 110; ctx.strokeStyle = rgba('#ffffff', .65); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, ye - 16); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = CH[4].col; ctx.beginPath(); ctx.moveTo(x - 17, ye - 24); ctx.lineTo(x + 17, ye - 24); ctx.lineTo(x, ye); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  K.machine(ctx, x, y, r, t, { think: .5, a: o.a ?? 1 });
  caps(ctx, 'A.I. GAINS', x, y - r - 26, o.lab ?? 0, { size: 26, col: CYAN.body, align: 'center', spacing: .18 });
}
