// Film 97 · B3's own helpers (c08–c10), on top of lib/f97_kit.mjs (the kit is the lead's: never edited from here).
//   zoomAt / zr / zp / pulse ........ camera helpers (as in c01)
//   lateEase(c) / calmPan(o) ........ calm carriers (smooth.py <= 12): a late-loaded portal ease, a trapezoid pan instead of K.panFn's whip
//   sleeve(ctx, x, y, ang, L, t, o) .. a hand out of a sleeve (K.sleeveHand with a palette: o.coat = COAT_YOU (default) | COAT_COLL (indigo:
//                                      colleagues; only YOU wear yellow); returns the index fingertip)
//   pen(ctx, x, y, ang, len, t, o) ... a fountain pen, nib at (x, y), the body runs back along ang
//   front(ctx, t, x0, gy, w, h, o, fn) an OPEN workshop front (no door: canopy, two posts, the room behind; o.lit 0..1 the room turns gold)
//   desk / notebook / paperSheet / shield / planCard ... the objects of the next-12-months cards (c09)
//   classRoom(ctx, t, o) ............ an evening class: you at a training bench, a teacher (P.07 vignette, N.05/N.06)
//   meetingRoom(ctx, t, o) .......... a small meeting: you raise your hand, colleagues join (P.07 vignette)
//   world10(ctx, t, o) ............... the leitbild world of c10 with the sun RISEN (its HOURS box above the rooftops): K.sheetWorld + SUN10
import { Path2D } from '@napi-rs/canvas';
import * as K from './f97_kit.mjs';
import * as E from './f10_editorial.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, expoIn, drift, caps, T, halo, lin, rad, prng,
  GOLD, STEEL, SHEET, KG, WIN, NIGHT, INK, PAPER, CYAN } = K;

// ---------------------------------------------------------------- camera helpers
export const zoomAt = (ctx, z, fx, fy) => { ctx.translate(fx, fy); ctx.scale(z, z); ctx.translate(-fx, -fy); };
export const zr = (r, z, fx, fy) => [fx + (r[0] - fx) * z, fy + (r[1] - fy) * z, r[2] * z, r[3] * z];
export const zp = (p, z, fx, fy) => [fx + (p[0] - fx) * z, fy + (p[1] - fy) * z];
export const pulse = (t, t0, d = .5) => Math.sin(Math.PI * span(t, t0, t0 + d));
export const fade = (t, a0, a1, b0, b1) => span(t, a0, a1) * (1 - span(t, b0, b1));

// ---------------------------------------------------------------- calm carriers (smooth.py ≤ 12)
// lateEase(c, a): K.trapEase(a) on a warped clock w = u - c sin(pi u) / pi: slower at the start (where a big zoom still has the whole detailed
// picture in frame), faster once the window fills the frame. For portals into small windows (c09 W.06 → N.01, c10 E.12 → E.13).
export const lateEase = (c, a = .15) => { const tr = K.trapEase(a); return (u) => { u = clamp(u); return tr(u - c * Math.sin(Math.PI * u) / Math.PI); }; };
// calmPan(o): K.panFn with a trapezoid speed (K.panFn's quartIO peaks at 4x the mean speed: over 1 s a whip pan, smooth.py 25-28).
// o { dir -1 (everything moves left), a (trapEase ramp, .3), carrier(ctx, u, t) }; give it >= 1.5 s.
export const calmPan = (o = {}) => (ctx, u, dA, dB, t) => {
  const e = K.trapEase(o.a ?? .3)(u), d = (o.dir ?? -1) * W;
  ctx.save(); ctx.translate(d * e, 0); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); dA(ctx); ctx.restore();
  ctx.save(); ctx.translate(-d * (1 - e), 0); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); dB(ctx); ctx.restore();
  if (o.carrier) o.carrier(ctx, u, t, e);
};
// a caps line that swaps: a leaves upward, b rises from below inside one mask (c01's swapLine, caps type)
export function swapCaps(ctx, a, b, x, y, size, u, o = {}) {
  const e = quartIO(u); ctx.save(); ctx.beginPath(); ctx.rect(0, y - size * 1.1, W, size * 1.45); ctx.clip();
  if (e < 1 && a) T(ctx, a, x, y - e * size * 1.3, { size, weight: 600, col: o.colA ?? P.cream, align: o.align ?? 'center', spacing: o.spacing ?? .3 });
  if (e > 0 && b) T(ctx, b, x, y + (1 - e) * size * 1.3, { size, weight: 600, col: o.colB ?? P.cream, align: o.align ?? 'center', spacing: o.spacing ?? .3 });
  ctx.restore();
}

// ---------------------------------------------------------------- hands out of sleeves (you: yellow; colleagues: indigo)
export const COAT_YOU = E.COAT;
export const COAT_COLL = { base: '#2b3a78', lit: '#4a5fa8', shade: '#16204e', deep: '#0b1236' };
export const COAT_COLL2 = { base: '#22305f', lit: '#3d5090', shade: '#121a42', deep: '#0a1030' };
export function sleeve(ctx, x, y, ang, L, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return [x, y]; const flip = o.flip ?? 1, lt = clamp(o.light ?? .7), m = E.handMatrix(x, y, ang, L, flip), C = o.coat || COAT_YOU;
  ctx.save(); ctx.globalAlpha *= a;
  const ca = Math.cos(ang), sa = Math.sin(ang), back = (k, side) => [x - ca * L * k - sa * L * side * flip, y - sa * L * k + ca * L * side * flip];
  if (o.shadow !== false) { ctx.save(); ctx.translate(L * .18, L * .3); ctx.fillStyle = rgba(P.night0, .3); ctx.beginPath(); const s0 = back(.05, -.78), s1 = back(9, -1.05), s2 = back(9, 1.05), s3 = back(.05, .78); ctx.moveTo(...s0); ctx.lineTo(...s1); ctx.lineTo(...s2); ctx.lineTo(...s3); ctx.closePath(); ctx.fill(); ctx.restore(); }
  const hp = new Path2D(); hp.addPath(E.handPath(o), m);
  if (o.shadow !== false) { ctx.save(); ctx.translate(L * .14, L * .24); ctx.fillStyle = rgba(P.night0, .26); ctx.fill(hp); ctx.restore(); }
  const sk = o.skin ?? 0, s0c = mixHex('#5a4634', '#3a2a20', sk), s1c = mixHex('#b88a5e', '#8a6446', sk);
  ctx.fillStyle = lin(ctx, ...back(-.2, -.6), ...back(-.2, .6), [[0, mixHex(s0c, s1c, .45 * lt)], [.6, mixHex('#4a3a2c', '#8a6646', .35 * lt)], [1, '#2e2520']]); ctx.fill(hp);
  ctx.strokeStyle = rgba('#f3c98e', .35 * lt); ctx.lineWidth = Math.max(1, L * .025); ctx.stroke(hp);
  const sl = new Path2D(); const p0 = back(.08, -.74), p1 = back(9, -1.08), p2 = back(9, 1.08), p3 = back(.08, .74); sl.moveTo(...p0); sl.lineTo(...p1); sl.lineTo(...p2); sl.lineTo(...p3); sl.quadraticCurveTo(...back(-.12, 0), ...p0); sl.closePath();
  ctx.fillStyle = lin(ctx, ...back(1, -1), ...back(1, 1), [[0, C.lit], [.45, C.base], [1, C.shade]]); ctx.fill(sl);
  ctx.strokeStyle = rgba(C.deep, .7); ctx.lineWidth = L * .07; ctx.beginPath(); ctx.moveTo(...back(.55, -.82)); ctx.quadraticCurveTo(...back(.42, 0), ...back(.55, .82)); ctx.stroke();
  ctx.strokeStyle = rgba(C.deep, .35); ctx.lineWidth = L * .05; ctx.beginPath(); ctx.moveTo(...back(2.2, -.4)); ctx.quadraticCurveTo(...back(3.4, -.1), ...back(4.8, -.55)); ctx.stroke();
  ctx.restore();
  return E.applyM(m, ...E.handTip(o, 0));
}
// where the wrist must be so that the index fingertip of a hand (pose o) lands on `tip` with the fingers along ang
export function wristFor(tip, ang, L, o = {}) {
  const m = E.handMatrix(0, 0, ang, L, o.flip ?? 1), q = E.applyM(m, ...E.handTip(o, 0));
  return [tip[0] - q[0], tip[1] - q[1]];
}

// ---------------------------------------------------------------- a fountain pen (nib at x, y; the body runs back along ang)
export function pen(ctx, x, y, ang, len, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const th = len * .075;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(ang);
  if (o.shadow !== false) { ctx.save(); ctx.translate(len * .04, len * .07); ctx.fillStyle = rgba(P.night0, .28); ctx.beginPath(); ctx.roundRect(len * .12, -th * .55, len * .88, th * 1.1, th * .5); ctx.fill(); ctx.restore(); }
  // the nib (gold), the grip (dark), the barrel (indigo) with a gold ring and a clip
  ctx.fillStyle = lin(ctx, 0, -th * .4, 0, th * .4, [[0, GOLD.core], [.5, GOLD.base], [1, GOLD.shade]]);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(len * .15, -th * .42); ctx.lineTo(len * .15, th * .42); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(GOLD.deep, .7); ctx.lineWidth = Math.max(1, th * .07); ctx.beginPath(); ctx.moveTo(len * .02, 0); ctx.lineTo(len * .13, 0); ctx.stroke();
  ctx.fillStyle = lin(ctx, 0, -th / 2, 0, th / 2, [[0, '#3a4677'], [.45, '#1b2450'], [1, '#0c1234']]);
  ctx.beginPath(); ctx.roundRect(len * .15, -th * .46, len * .2, th * .92, th * .3); ctx.fill();
  ctx.beginPath(); ctx.roundRect(len * .33, -th * .52, len * .67, th * 1.04, th * .5); ctx.fill();
  ctx.fillStyle = GOLD.lit; ctx.fillRect(len * .34, -th * .53, len * .025, th * 1.06);
  ctx.fillStyle = lin(ctx, 0, -th * .6, 0, -th * .2, [[0, GOLD.lit], [1, GOLD.shade]]); ctx.beginPath(); ctx.roundRect(len * .45, -th * .66, len * .42, th * .2, th * .1); ctx.fill();
  ctx.fillStyle = rgba('#ffffff', .16); ctx.fillRect(len * .36, -th * .34, len * .6, th * .14);
  ctx.restore();
}

// ---------------------------------------------------------------- an OPEN workshop front (no door): canopy, posts, the room behind
// (x0, gy) = bottom left, w × h the opening. o { lit 0..1 (the room turns gold), sign (caps on the canopy board), signU 0..1, signGlow 0..1,
// wall (back-wall colour pair) }. fn(ctx, ox, gy, w, h, warm) draws the room's people and things (clipped to the opening).
export function front(ctx, t, x0, gy, w, h, o, fn) {
  const lit = clamp(o.lit ?? 0), warm = .18 + .82 * lit, top = gy - h;
  ctx.save();
  ctx.fillStyle = lin(ctx, 0, top, 0, gy, [[0, mixHex('#141a46', '#8a5c30', .8 * warm)], [.7, mixHex('#10163c', '#5c3c22', .8 * warm)], [1, mixHex('#0c1234', '#2e1e16', .8 * warm)]]); ctx.fillRect(x0, top, w, h);
  ctx.save(); ctx.beginPath(); ctx.rect(x0, top, w, h); ctx.clip();
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, x0 + w * .5, top + h * .35, w * .75, [[0, rgba(WIN.lit, .42 * lit)], [.5, rgba(WIN.base, .12 * lit)], [1, rgba(WIN.base, 0)]]); ctx.fillRect(x0, top, w, h); ctx.restore();
  ctx.fillStyle = mixHex('#26346e', SKY_DUSK, .5); ctx.fillRect(x0 + w * .08, top + 26, w * .84, 52);                        // the window strip (the sky outside)
  ctx.fillStyle = mixHex('#121840', '#2a1a10', warm); for (let i = 0; i <= 4; i++) ctx.fillRect(x0 + w * .08 + i * w * .84 / 4 - 2, top + 26, 4, 52);
  fn && fn(ctx, x0, gy, w, h, warm);
  ctx.restore();
  // canopy, posts, the sign board
  ctx.fillStyle = '#0b1234'; ctx.fillRect(x0 - 26, top - 24, w + 52, 28); ctx.fillStyle = rgba(SHEET.haze, .25 + .45 * lit); ctx.fillRect(x0 - 26, top + 3, w + 52, 3);
  ctx.fillStyle = '#0b1234'; ctx.fillRect(x0 - 10, top, 20, h); ctx.fillRect(x0 + w - 10, top, 20, h);
  if (o.sign) {
    const sw = Math.max(170, K.capsW(o.sign, 26, .3) + 60), sx = x0 + w / 2 - sw / 2, sy = top - 78, g = clamp(o.signGlow ?? 0);
    ctx.fillStyle = '#0b1234'; ctx.fillRect(x0 + w / 2 - 40, sy + 44, 6, 30); ctx.fillRect(x0 + w / 2 + 34, sy + 44, 6, 30);
    if (g > 0) halo(ctx, x0 + w / 2, sy + 22, sw * .8, .5 * g, WIN.lit, WIN.core);
    ctx.fillStyle = mixHex('#141c4e', '#f6d68a', .85 * g); ctx.beginPath(); ctx.roundRect(sx, sy, sw, 46, 8); ctx.fill();
    ctx.strokeStyle = rgba(SHEET.haze, .35 + .5 * g); ctx.lineWidth = 2; ctx.stroke();
    caps(ctx, o.sign, x0 + w / 2, sy + 33, o.signU ?? 1, { size: 26, col: mixHex(P.cream, SHEET.ink, g), align: 'center', spacing: .3 });
  }
  ctx.restore();
}
const SKY_DUSK = '#d08a4e';

// a small cabinet / piece of work on a bench (warm wood), a bench, a lamp with its cone
export function bench(ctx, x, y, w, warm, o = {}) {
  ctx.fillStyle = mixHex('#2a2030', '#8a6038', warm); ctx.fillRect(x, y, w, 18);
  ctx.fillStyle = mixHex('#0e1234', '#24160e', warm); ctx.fillRect(x + 14, y + 18, 12, o.legs ?? 96); ctx.fillRect(x + w - 26, y + 18, 12, o.legs ?? 96); ctx.fillRect(x + 14, y + 18 + (o.legs ?? 96) * .7, w - 28, 7);
}
export function lampCone(ctx, lx, ly, gy, lamp, o = {}) {
  if (lamp <= 0) return; ctx.save(); ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = lin(ctx, 0, ly, 0, gy, [[0, rgba(WIN.lit, .3 * lamp)], [1, rgba(WIN.lit, .06 * lamp)]]); const s = o.spread ?? 170;
  ctx.beginPath(); ctx.moveTo(lx - 16, ly); ctx.lineTo(lx + 16, ly); ctx.lineTo(lx + s, gy); ctx.lineTo(lx - s, gy); ctx.fill(); ctx.restore();
  ctx.fillStyle = '#121636'; ctx.beginPath(); ctx.moveTo(lx - 30, ly + 2); ctx.lineTo(lx - 14, ly - 16); ctx.lineTo(lx + 14, ly - 16); ctx.lineTo(lx + 30, ly + 2); ctx.closePath(); ctx.fill();
  halo(ctx, lx, ly + 2, 60, .7 * lamp, WIN.lit, WIN.core);
}

// ---------------------------------------------------------------- the leitbild world of c10: the sun has RISEN (its box above the town)
// SUN10 = the sheet [x, y, w] in the sun's plane (.4). world10 passes everything else to K.sheetWorld. o.sheet: extra timesheet options.
export const SUN10 = [960, 470, 480];
export const sunGeom10 = () => K.sheetGeom(...SUN10);
export function world10(ctx, t, o = {}) {
  return K.sheetWorld(ctx, t, { ...o, sheet: { x: SUN10[0], y: SUN10[1], w: SUN10[2], ...(o.sheet || {}) } });
}
// a camera for K.view / sheetWorld that puts the design point (px, py) of plane d at the screen point (sx, sy) with plane-d zoom zd
export function camOn(px, py, d, zd, sx = 960, sy = 540, extra = {}) {
  const z = Math.pow(zd, 1 / d);
  return { z, fx: 960, fy: 540, x: (px - 960 - (sx - 960) / zd) / d, y: (py - 540 - (sy - 540) / zd) / d, ...extra };
}
export const lerpCam = (a, b, u) => ({ z: Math.exp(lerp(Math.log(a.z), Math.log(b.z), u)), fx: lerp(a.fx ?? 960, b.fx ?? 960, u), fy: lerp(a.fy ?? 540, b.fy ?? 540, u), x: lerp(a.x ?? 0, b.x ?? 0, u), y: lerp(a.y ?? 0, b.y ?? 0, u) });

// ---------------------------------------------------------------- the step strip of NEXT 12 MONTHS (c09): four pills, step n lit
export function stepStrip(ctx, t, n, x, y, u, o = {}) {
  if (u <= 0) return; const k = clamp(u);
  caps(ctx, 'NEXT 12 MONTHS', x, y, k, { size: 26, col: P.cream, align: 'center', spacing: .32 });
  for (let i = 1; i <= 4; i++) {
    const px = x + (i - 2.5) * 74 - 30, py = y + 26, on = i < n ? 1 : i === n ? 1 : 0, ap = clamp(k * 4 - (i - 1) * .5); if (ap <= 0) continue;
    ctx.save(); ctx.globalAlpha *= ap; ctx.fillStyle = i === n ? KG : i < n ? rgba(GOLD.lit, .55) : rgba(INK.sub, .3); ctx.beginPath(); ctx.roundRect(px, py, 60, i === n ? 10 : 7, 4); ctx.fill();
    if (i === n) halo(ctx, px + 30, py + 5, 60, .35, KG, GOLD.core);
    ctx.restore();
    if (i === n && o.label) caps(ctx, String(i), px + 30, py + 44, k, { size: 22, col: KG, align: 'center', spacing: .1 });
  }
}

// ---------------------------------------------------------------- rooms with people (editorial silhouettes; you in yellow)
// meetingRoom: a small meeting in a warm room, side view. o { up 0..1 (you raise your hand: speak up), others 0..1 (two colleagues raise
// theirs: together with others), x0 (left of the group), gy (floor), h (figure height) }
export function meetingRoom(ctx, t, o = {}) {
  const gy = o.gy ?? 860, h = o.h ?? 330, x0 = o.x0 ?? 520, up = sineIO(clamp(o.up ?? 0)), oth = clamp(o.others ?? 0);
  ctx.fillStyle = lin(ctx, 0, 0, 0, gy, [[0, '#4a3326'], [.6, '#6e4a2e'], [1, '#3a2618']]); ctx.fillRect(-W, -H, W * 3, H * 3);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, 980, 330, 900, [[0, rgba(WIN.lit, .3)], [1, rgba(WIN.lit, 0)]]); ctx.fillRect(0, 0, W, H); ctx.restore();
  ctx.fillStyle = mixHex('#2c3a78', SKY_DUSK, .45); ctx.fillRect(220, 170, 1480, 200);                                 // the window band
  ctx.fillStyle = '#2a1a12'; for (let i = 0; i <= 6; i++) ctx.fillRect(220 + i * 1480 / 6 - 4, 170, 8, 200); ctx.fillRect(200, 366, 1520, 14);
  ctx.fillStyle = '#24160e'; ctx.fillRect(-W, gy, W * 3, H);                                                          // the floor
  ctx.fillStyle = rgba('#000000', .25); ctx.fillRect(-W, gy, W * 3, 6);
  // a long table with papers, the people around it: you stand (left), colleagues along the table
  ctx.fillStyle = '#5a3a22'; ctx.fillRect(x0 + 260, gy - 150, 700, 20); ctx.fillStyle = '#2a1a10'; ctx.fillRect(x0 + 290, gy - 130, 14, 130); ctx.fillRect(x0 + 916, gy - 130, 14, 130);
  for (let i = 0; i < 4; i++) { ctx.fillStyle = rgba(PAPER.lit, .9); ctx.fillRect(x0 + 320 + i * 150, gy - 158, 70, 8); }
  const r = prng(17), cols = [[x0 + 420, -1, .62, 0], [x0 + 600, -1, .55, 1], [x0 + 800, -1, .58, 0], [x0 + 1010, -1, .6, 1]];
  cols.forEach(([px, dir, hh, j], i) => {
    const raise = i === 1 || i === 3 ? sineIO(span(oth, i === 1 ? 0 : .25, i === 1 ? .75 : 1)) : 0;
    E.person(ctx, px, gy, h * (.94 + .08 * r()), { pose: 'stand', dir, look: .15 + .08 * Math.sin(t * .7 + i), light: 1, long: j === 1, armR: raise > 0 ? [lerp(.25, 2.75, raise), lerp(.15, 2.95, raise)] : undefined, lean: .02 * Math.sin(t * .5 + i) });
  });
  K.you(ctx, x0 + 160, gy, h * 1.02, { dir: 1, view: 'side', look: .25 + .1 * up, armR: [lerp(.2, 2.8, up), lerp(.12, 3.0, up)], lean: .03 * up });
}
// classRoom: an evening class, side view. o { gy, h, learn 0..1 (your piece lights up: the new skill works), point 0..1 (the teacher points),
// x0 }. You stand at a training bench with a small control panel; a teacher beside you; two learners at the bench behind.
export function classRoom(ctx, t, o = {}) {
  const gy = o.gy ?? 860, h = o.h ?? 330, x0 = o.x0 ?? 700, learn = clamp(o.learn ?? 0), pt = sineIO(clamp(o.point ?? 0)), dy = o.off ?? 0;
  ctx.fillStyle = lin(ctx, 0, 0, 0, gy, [[0, '#1b2456'], [.65, '#2a2c5a'], [1, '#2a2036']]); ctx.fillRect(-W, -H, W * 3, H * 3);
  ctx.fillStyle = '#0d1846'; ctx.fillRect(160, 150 + dy, 560, 260); ctx.fillRect(1200, 150 + dy, 560, 260);      // two night windows
  E.stars(ctx, 41, 26, t, [170, 160 + dy, 540, 240], .6); E.stars(ctx, 43, 26, t, [1210, 160 + dy, 540, 240], .6);
  ctx.fillStyle = '#121a44'; for (const wx of [160, 1200]) { ctx.fillRect(wx + 276, 150 + dy, 8, 260); ctx.fillRect(wx, 276 + dy, 560, 8); ctx.fillRect(wx - 10, 404 + dy, 580, 14); }
  const ly = o.lampY ?? 98 + dy * .6;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';                                                               // three ceiling lamps
  for (const lx of [520, 960, 1400]) { ctx.fillStyle = lin(ctx, 0, ly, 0, gy, [[0, rgba(WIN.lit, .2)], [1, rgba(WIN.lit, .03)]]); ctx.beginPath(); ctx.moveTo(lx - 20, ly - 18); ctx.lineTo(lx + 20, ly - 18); ctx.lineTo(lx + 300, gy); ctx.lineTo(lx - 300, gy); ctx.fill(); }
  ctx.restore();
  for (const lx of [520, 960, 1400]) { ctx.fillStyle = '#0c1030'; ctx.fillRect(lx - 1, ly - 150, 2, 132); ctx.fillStyle = '#121636'; ctx.beginPath(); ctx.moveTo(lx - 40, ly); ctx.lineTo(lx - 18, ly - 20); ctx.lineTo(lx + 18, ly - 20); ctx.lineTo(lx + 40, ly); ctx.closePath(); ctx.fill(); halo(ctx, lx, ly, 70, .6, WIN.lit, WIN.core); }
  ctx.fillStyle = '#17112a'; ctx.fillRect(-W, gy, W * 3, H); ctx.fillStyle = rgba('#000000', .25); ctx.fillRect(-W, gy, W * 3, 6);
  // the back bench with two learners (smaller: further away)
  const bb = gy - 60; ctx.fillStyle = '#3a2a2a'; ctx.fillRect(x0 + 380, bb - 96, 520, 14); ctx.fillStyle = '#1a1226'; ctx.fillRect(x0 + 400, bb - 82, 10, 82); ctx.fillRect(x0 + 880, bb - 82, 10, 82);
  E.person(ctx, x0 + 500, bb, h * .74, { pose: 'stand', dir: 1, look: -.05, light: 1, armR: [1.05 + .08 * Math.sin(t * 2.1), 1.6] });
  E.person(ctx, x0 + 760, bb, h * .72, { pose: 'stand', dir: -1, look: -.08, light: 1, long: true, armR: [1.0 + .08 * Math.sin(t * 1.7 + 1), 1.55] });
  // your training bench (front): a panel with a row of lights you are wiring; the teacher beside it
  const bx = x0 - 80, by = gy - 130; bench(ctx, bx, by, 420, .9, { legs: 112 });
  ctx.fillStyle = '#1f2650'; ctx.beginPath(); ctx.roundRect(bx + 120, by - 120, 210, 120, 8); ctx.fill(); ctx.strokeStyle = rgba(STEEL.base, .4); ctx.lineWidth = 2; ctx.stroke();
  for (let i = 0; i < 4; i++) { const on = clamp(learn * 5 - i), lx = bx + 160 + i * 44; ctx.fillStyle = mixHex('#2a3260', WIN.lit, on); ctx.beginPath(); ctx.arc(lx, by - 78, 10, 0, 7); ctx.fill(); if (on > 0) halo(ctx, lx, by - 78, 30, .6 * on, WIN.lit, WIN.core); }
  ctx.strokeStyle = rgba(STEEL.lit, .5); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(bx + 150, by - 34); ctx.bezierCurveTo(bx + 200, by - 10, bx + 260, by - 60, bx + 310, by - 30); ctx.stroke();
  E.person(ctx, bx + 520, gy, h * .98, { pose: 'stand', dir: -1, look: -.05, light: 1, long: true, armR: [lerp(.3, 1.75, pt), lerp(.2, 1.9, pt)] });
  K.you(ctx, bx + 40, gy, h, { dir: 1, view: 'side', look: -.12, armR: [1.0 + .1 * Math.sin(t * 2.4), 1.55 + .1 * Math.sin(t * 2.4 + .6)], armL: [.85, 1.35] });
}


// ================================================================ c09 / c10 parts
// hoursBox(ctx, t, r, o): THE HOURS BOX on its own (the timesheet's box, cut out: golden paper, HOURS:, a value written in from the left).
//   r = [x, y, w, h] (aspect ≈ .86 : .2 like the sheet's box). o { text, u (0..1 the value writes in), glow 0..1, a, pale (the value at half
//   strength) }. Returns the pen point [x, y] (the right end of the written part).
export function hoursBox(ctx, t, r, o = {}) {
  const [x, y, w, h] = r, a = o.a ?? 1; if (a <= 0 || w < 2) return [x, y];
  const sw = w / .86, g = clamp(o.glow ?? 0), vu = clamp(o.u ?? 0), vx = x + sw * .26;
  ctx.save(); ctx.globalAlpha *= a;
  if (g > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, x + w * .55, y + h * .5, w * .8, [[0, rgba(SHEET.core, .5 * g)], [.45, rgba(SHEET.halo, .16 * g)], [1, rgba(SHEET.halo, 0)]]); ctx.fillRect(x - w * .4, y - h * 2.5, w * 1.8, h * 6); ctx.restore(); }
  ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.roundRect(x + sw * .012, y + sw * .02, w, h, sw * .02); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, y, 0, y + h, [[0, mixHex(SHEET.paper, SHEET.core, .35 * g)], [1, mixHex(SHEET.paperLo, SHEET.lit, .25)]]); ctx.beginPath(); ctx.roundRect(x, y, w, h, sw * .02); ctx.fill();
  ctx.strokeStyle = rgba(SHEET.ink2, .65); ctx.lineWidth = Math.max(1.5, sw * .006); ctx.stroke();
  T(ctx, 'HOURS:', x + sw * .035, y + h * .6, { size: sw * .036, weight: 600, col: SHEET.ink2, spacing: .14 });
  let pen = [vx, y + h * .64];
  if (o.text && vu > 0) {
    const base = sw * .072, m = K.measure(o.text, base, true, 600), vs = m > w * .64 ? base * w * .64 / m : base, ww = K.measure(o.text, vs, true, 600) + 6;
    const cw = ww * sineIO(vu); pen = [vx + cw, y + h * .62];
    ctx.save(); ctx.beginPath(); ctx.rect(vx - 4, y, cw + 4, h); ctx.clip(); T(ctx, o.text, vx, y + h * .7, { size: vs, serif: true, col: SHEET.ink, a: o.pale ? .45 : 1 }); ctx.restore();
  } else if (!o.text) { ctx.fillStyle = rgba(SHEET.ink2, .5); ctx.fillRect(vx, y + h * .66, w * .55, Math.max(1, sw * .004)); }
  ctx.restore();
  return pen;
}
// HOUSES: a seeded row of town houses (G 'W.06'): [{ x, w, h, s }] on a ground line; houseWins(i) = its windows [x, y, w, h, lit]
export const HOUSES = (() => { const r = prng(57), out = []; for (let x = -460; x < 3400;) { const w = 250 + r() * 110, h = 330 + r() * 170; out.push({ x, w, h, s: r() }); x += w + 10 + r() * 30; } return out; })();
export function houseWins(i, gy) {
  const { x, w, h } = HOUSES[i], top = gy - h, cols = Math.max(2, Math.floor((w - 36) / 70)), rows = Math.max(3, Math.floor((h - 90) / 84)), dx = (w - 36) / cols, out = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) out.push([x + 18 + c * dx + 9, top + 44 + r * 84, dx - 18, 50, K.hash01(i * 7 + c, r * 3 + 1) < .68]);
  return out;
}
// houseRow(ctx, t, gy, dawn, o): the houses (flat roofs, chimneys, many lit windows: people are up and going to work), lit from the dawn side
export function houseRow(ctx, t, gy, dawn, o = {}) {
  HOUSES.forEach((hs, i) => {
    const top = gy - hs.h;
    ctx.fillStyle = lin(ctx, 0, top, 0, gy, [[0, mixHex('#1f2f72', '#3a3f7e', .35 * dawn)], [1, '#0f1a4a']]); ctx.fillRect(hs.x, top, hs.w, hs.h);
    ctx.fillStyle = rgba(K.SKY.dawnG, .2 * dawn); ctx.fillRect(hs.x, top, 7, hs.h);                                       // the dawn side
    ctx.fillStyle = rgba('#050a26', .35); ctx.fillRect(hs.x + hs.w - 10, top, 10, hs.h);
    ctx.fillStyle = '#0b1234'; ctx.fillRect(hs.x - 6, top - 10, hs.w + 12, 12);
    if (hs.s > .5) ctx.fillRect(hs.x + hs.w * (.2 + .5 * hs.s), top - 38, 20, 30);
    for (const [wx, wy, ww, wh, on] of houseWins(i, gy)) {
      if (on) { const k = .7 + .12 * Math.sin(t * .4 + wx * .013 + wy * .02); ctx.fillStyle = mixHex(WIN.deep, WIN.lit, k); ctx.fillRect(wx, wy, ww, wh);
        ctx.fillStyle = rgba(WIN.core, .35); ctx.fillRect(wx + 3, wy + 3, ww - 6, wh * .4); ctx.fillStyle = rgba('#3a2410', .55); ctx.fillRect(wx + ww / 2 - 1.5, wy, 3, wh); ctx.fillRect(wx, wy + wh * .45, ww, 3); }
      else { ctx.fillStyle = '#0e1744'; ctx.fillRect(wx, wy, ww, wh); }
    }
    ctx.fillStyle = '#0a1132'; ctx.fillRect(hs.x + hs.w * .4, gy - 70, hs.w * .2, 70);                                    // the entrance recess (no door leaf)
  });
}
// walkers(ctx, t, gy, o): people walking along the pavement (most of them to the right: to work); positions wrap inside [o.x0, o.x1] (world,
//   off screen). o { n, x0, x1, seed, h }. You are drawn by the caller.
export function walkers(ctx, t, gy, o = {}) {
  const n = o.n ?? 16, x0 = o.x0 ?? -700, x1 = o.x1 ?? 3700, L = x1 - x0, H0 = o.h ?? 170, sd = o.seed ?? 3;
  const list = [];
  for (let i = 0; i < n; i++) {
    const dir = K.hash01(i, sd) < .72 ? 1 : -1, v = 40 + 34 * K.hash01(i, sd + 1), hh = H0 * (.86 + .26 * K.hash01(i, sd + 2)), d = v * t;
    const x = x0 + (((x0 + L * K.hash01(i, sd + 3) + dir * d - x0) % L) + L) % L;
    list.push([x, hh, dir, d, i]);
  }
  list.sort((p, q) => p[1] - q[1]);
  for (const [x, hh, dir, d, i] of list) person(ctx, x, gy + (hh - H0) * .08, hh, { pose: 'walk', walk: K.walkPhase(d, hh), dir, look: .12, light: -1, long: K.hash01(i, sd + 4) < .4 });
}
const person = (ctx, x, y, h, o) => K.person(ctx, x, y, h, o);
// deskNight(ctx, t, o): your desk tonight from ABOVE: dark wood, the warm pool of a desk lamp (o.pool [x, y, r]), o.lamp 0..1
export function deskNight(ctx, t, o = {}) {
  const [px, py, pr] = o.pool || [1050, 470, 900], lamp = clamp(o.lamp ?? 1);
  ctx.fillStyle = lin(ctx, 0, 0, W, H, [[0, '#121a46'], [1, '#090f30']]); ctx.fillRect(-W, -H, W * 3, H * 3);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, px, py, pr, [[0, rgba('#c08040', .34 * lamp)], [.45, rgba('#8a5228', .16 * lamp)], [1, rgba('#8a5228', 0)]]); ctx.fillRect(-W, -H, W * 3, H * 3); ctx.restore();
  ctx.strokeStyle = rgba('#05081e', .45); ctx.lineWidth = 2; for (let y = -60; y < H + 80; y += 124) { ctx.beginPath(); ctx.moveTo(-80, y); ctx.lineTo(W + 80, y + 16); ctx.stroke(); }
  const r = prng(23); ctx.strokeStyle = rgba('#05081e', .2); ctx.lineWidth = 1; for (let i = 0; i < 36; i++) { const y = r() * H, x = r() * W; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 120, y + 5, x + 280, y + 2); ctx.stroke(); }
}
// tablet(ctx, t, x, y, w, h, o): a tablet lying on the desk (seen from above), the machine disc on its screen. o { rot, think }. Returns the disc centre.
export function tablet(ctx, t, x, y, w, h, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? -.05);
  ctx.fillStyle = rgba('#02040f', .5); ctx.beginPath(); ctx.roundRect(-w / 2 + 12, -h / 2 + 18, w, h, 22); ctx.fill();
  ctx.fillStyle = '#0a0f2c'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 22); ctx.fill(); ctx.strokeStyle = rgba(STEEL.base, .3); ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = lin(ctx, 0, -h / 2, 0, h / 2, [[0, '#14466a'], [1, '#0a2448']]); ctx.beginPath(); ctx.roundRect(-w / 2 + 18, -h / 2 + 18, w - 36, h - 36, 10); ctx.fill();
  ctx.restore();
  const c = [x, y]; K.machine(ctx, c[0], c[1], Math.min(w, h) * .14, t, { a: .95, think: o.think ?? .3 });
  return c;
}
// notebook(ctx, t, x, y, w, h, o): an open notebook (two cream pages) centred at (x, y), seen from above. o { rot, head (caps, left page) }
export function notebook(ctx, t, x, y, w, h, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? .025);
  ctx.fillStyle = rgba('#02040f', .5); ctx.beginPath(); ctx.roundRect(-w / 2 + 14, -h / 2 + 20, w, h, 10); ctx.fill();
  ctx.fillStyle = '#2a2450'; ctx.beginPath(); ctx.roundRect(-w / 2 - 10, -h / 2 - 8, w + 20, h + 16, 12); ctx.fill();          // the cover
  for (const s of [-1, 1]) { ctx.fillStyle = lin(ctx, s < 0 ? -w / 2 : 0, 0, s < 0 ? 0 : w / 2, 0, s < 0 ? [[0, PAPER.body], [.85, PAPER.lit], [1, PAPER.edge]] : [[0, PAPER.edge], [.12, PAPER.lit], [1, PAPER.body]]); ctx.fillRect(s < 0 ? -w / 2 : 0, -h / 2, w / 2, h); }
  ctx.fillStyle = rgba(PAPER.ink2, .22); for (const s of [-1, 1]) for (let i = 0; i < 9; i++) ctx.fillRect(s < 0 ? -w / 2 + 34 : 30, -h / 2 + 96 + i * 50, w / 2 - 64, 1.5);
  ctx.fillStyle = rgba('#000000', .18); ctx.fillRect(-3, -h / 2, 6, h);
  if (o.head) caps(ctx, o.head, -w / 2 + 36, -h / 2 + 62, 1, { size: 20, col: PAPER.ink2, spacing: .16 });
  ctx.restore();
}
// glassShield(ctx, t, cx, cy, rx, ry, u, o): a pale ice-blue dome over an object (the agreement protects), rising with u; o.hit [x, y, k]: a
//   beam touches the dome there (a bright spot)
export function glassShield(ctx, t, cx, cy, rx, ry, u, o = {}) {
  u = clamp(u); if (u <= 0) return; const e = expoOut(u), r = ry * e;
  ctx.save(); ctx.globalAlpha *= clamp(u * 2);
  ctx.fillStyle = rad(ctx, cx, cy, rx * 1.1, [[0, rgba(STEEL.lit, .04)], [.8, rgba(STEEL.base, .12)], [1, rgba(STEEL.lit, .22)]]);
  ctx.beginPath(); ctx.ellipse(cx, cy, rx, r, 0, Math.PI, 0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(STEEL.core, .75); ctx.lineWidth = 3.5; ctx.beginPath(); ctx.ellipse(cx, cy, rx, r, 0, Math.PI, 0); ctx.stroke();
  ctx.strokeStyle = rgba(STEEL.core, .25); ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(cx, cy, rx * .9, r * .88, 0, Math.PI * 1.08, Math.PI * 1.42); ctx.stroke();
  if (o.hit && o.hit[2] > 0) halo(ctx, o.hit[0], o.hit[1], 70, .8 * o.hit[2], STEEL.lit, STEEL.core);
  ctx.restore();
}
// planCard(ctx, t, x, y, w, o): THEIR PLAN? A portrait card in the proportions of the timesheet (1 : 1.25, sheetGeom layout): a header and
//   three empty fields HOURS · RETRAINING · FLOOR; o.f = [u1, u2, u3] (a field is asked for: its frame lights gold and a ? appears), o.u (in),
//   o.glow, o.rot, o.a. Returns sheetGeom.
export function planCard(ctx, t, x, y, w, o = {}) {
  const g = K.sheetGeom(x, y, w), u = clamp(o.u ?? 1), a = (o.a ?? 1) * clamp(u * 2.5); if (a <= 0) return g; const e = expoOut(u);
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y + (1 - e) * 50); ctx.rotate((o.rot ?? 0) + K.drift(t, .004, 5)); ctx.translate(-x, -y);
  const gl = clamp(o.glow ?? 0); if (gl > 0) halo(ctx, x, y, g.h * .9, .4 * gl, SHEET.halo, SHEET.core);
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(g.x0 + w * .02, g.y0 + w * .03, g.w, g.h, w * .05); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, g.y0, 0, g.y0 + g.h, [[0, PAPER.lit], [.7, PAPER.body], [1, PAPER.edge]]); ctx.beginPath(); ctx.roundRect(g.x0, g.y0, g.w, g.h, w * .05); ctx.fill();
  T(ctx, 'THEIR PLAN?', x, g.y0 + w * .19, { size: w * .1, serif: true, col: PAPER.ink, align: 'center' });
  ctx.fillStyle = rgba(PAPER.ink, .5); ctx.fillRect(g.x0 + w * .07, g.y0 + w * .235, w * .86, Math.max(1.5, w * .005));
  ['HOURS', 'RETRAINING', 'FLOOR'].forEach((lab, i) => {
    const [lx, ly, lw, lh] = g.lines[i], f = clamp((o.f || [])[i] ?? 0), fy = ly + lh * .12;
    T(ctx, lab, lx + w * .02, ly + lh * .42, { size: w * .042, weight: 600, col: PAPER.ink2, spacing: .14 });
    ctx.strokeStyle = f > 0 ? mixHex(PAPER.ink2, GOLD.base, f) : rgba(PAPER.ink2, .55); ctx.lineWidth = Math.max(1.5, w * (.005 + .004 * f));
    ctx.beginPath(); ctx.roundRect(lx + w * .02, ly + lh * .55, lw - w * .04, lh * .38, w * .015); ctx.stroke();
    if (f > 0) { ctx.fillStyle = rgba(GOLD.lit, .3 * f); ctx.fill(); T(ctx, '?', lx + lw - w * .08, ly + lh * .87, { size: w * .07, serif: true, col: PAPER.ink, align: 'center', a: f }); }
  });
  ctx.restore();
  return g;
}
