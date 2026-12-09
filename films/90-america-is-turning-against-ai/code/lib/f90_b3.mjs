// Film 90 · B3 helpers (c08-c10) on top of lib/f90_kit.mjs (kit untouched). Pure functions of t, no setTransform, subtitle band free.
//   sayLine      a serif line whose words rise on their spoken words (as in c01)
//   card2        a name card whose gold rule can be switched off (the rule arrives as a morph from another object)
//   ohio         the Ohio outline + PIQUA dot with separate controls (the dot is there from frame 1: the hard cut of MR 3 lands on it)
//   council      the Piqua city commission: table, three chairs under three lamps, three upright silhouettes, name labels on the table front
//   signPlate    a small night plate with an icon (signature / meeting / vote) on a stem
//   ladder world ladderScene(): 5.06 your town as one dot → 5.07 Trenton sued → 5.08 the ladder TOWN · STATE · WASHINGTON → 5.09 99 TO 1 →
//                5.10 your state's own rules → 5.11 New York, 3 days → 5.12 the call → 5.13 Washington reads results → 5.14 the bar becomes
//                a name card's rule. Drawn by c08 (until 5.13) AND c09 (from 5.13): the seam is a pixel-identical cut.
import * as K from './f90_kit.mjs';
import { Path2D } from '@napi-rs/canvas';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, back, bump, big, caps, capsW, measure, GOLD, STEEL, CYAN, NIGHT, INK, PAPER, AMBER } = K;

// ---------------------------------------------------------------- type
export function sayLine(ctx, t, words, x, y, size, o = {}) {
  const ws = words.map(([w]) => measure(w + ' ', size, true)), tot = ws.reduce((a, b) => a + b, 0) - measure(' ', size, true);
  let xx = o.align === 'center' ? x - tot / 2 : x; const out = o.out ?? 1;
  words.forEach(([w, tw, warm], i) => { const u = span(t, tw - .1, tw + .35) * out; if (u > 0) big(ctx, [[w, warm ?? 0]], xx, y, size, u); xx += ws[i]; });
  return tot;
}
export const lineW = (s, size) => measure(s, size, true);
// card2(): NAME (serif) + ROLE (caps); o.rule false = no rule (someone else draws it); rule rect = [x - 26, y - size * .82, 5, size * 1.5]
export function card2(ctx, name, role, x, y, u, o = {}) {
  if (u <= 0) return; const size = o.size ?? 64, k = K.rise(clamp(u));
  if (o.rule !== false) { ctx.fillStyle = rgba(P.halo0, k); ctx.fillRect(x - 26, y - size * .82 + (1 - k) * 20, 5, size * 1.5 * k); }
  if (name) big(ctx, name, x, y, size, u, { glow: true });
  if (role) caps(ctx, role, x + 2, y + size * .58, o.roleU ?? span(u, .25, 1), { size: o.sub ?? 22 });
}
export const ruleRect = (x, y, size = 64) => [x - 26, y - size * .82, 5, size * 1.5];

// ---------------------------------------------------------------- Ohio + Piqua (copy of the kit's outline data; the kit's dot drops in, ours is fixed)
const OH = [[-84.82, 41.70], [-83.45, 41.73], [-82.7, 41.48], [-81.6, 41.5], [-80.52, 41.98], [-80.52, 40.64], [-80.62, 40.3], [-80.8, 39.9], [-81.2, 39.4], [-81.7, 39.2], [-82.0, 38.9], [-82.6, 38.4], [-82.8, 38.75], [-83.3, 38.62], [-83.7, 38.64], [-84.3, 38.98], [-84.82, 39.1]];
// ohio(ctx, t, o): o { dot: [x, y] where PIQUA must sit, s (height px), line 0..1 (outline draws), fill 0..1, label 0..1, sub, a }
export function ohio(ctx, t, o = {}) {
  const s = o.s ?? 440, [dx, dy] = o.dot || [960, 520], a = o.a ?? 1; if (a <= 0) return;
  const lat0 = OH.reduce((m, p) => m + p[1], 0) / OH.length, cs = Math.cos(lat0 * Math.PI / 180);
  const ys = OH.map((p) => -p[1]), k = s / (Math.max(...ys) - Math.min(...ys));
  const pj = (lon, lat) => [dx + (lon - -84.24) * cs * k, dy + (-lat - -40.14) * k];
  ctx.save(); ctx.globalAlpha *= a;
  const path = new Path2D(); OH.forEach((p, i) => { const q = pj(...p); i ? path.lineTo(...q) : path.moveTo(...q); }); path.closePath();
  if ((o.fill ?? 1) > 0) { ctx.fillStyle = rgba(NIGHT.d, .9 * (o.fill ?? 1)); ctx.fill(path); }
  const ln = o.line ?? 1; if (ln > 0) { ctx.save(); ctx.strokeStyle = rgba(STEEL.base, .7); ctx.lineWidth = 2.5; ctx.setLineDash([4000]); ctx.lineDashOffset = 4000 * (1 - sineIO(ln)); ctx.stroke(path); ctx.restore(); }
  K.halo(ctx, dx, dy, 90 + 10 * Math.sin(t * 1.3), .45, P.halo0, GOLD.core); ctx.fillStyle = GOLD.core; ctx.beginPath(); ctx.arc(dx, dy, 11, 0, 7); ctx.fill();
  const lu = o.label ?? 1; if (lu > 0) { caps(ctx, 'PIQUA, OHIO', dx + 30, dy + 8, lu, { size: 26, col: P.cream, spacing: .2 }); if (o.sub) caps(ctx, o.sub, dx + 30, dy + 40, span(lu, .2, 1), { size: 18, col: INK.sub }); }
  ctx.restore();
}

// ---------------------------------------------------------------- the city commission (5.02-5.03)
export const COUNCIL = { y: 700, x0: 330, x1: 1250, seats: [520, 790, 1060], labels: ['COMMISSIONER', 'MAYOR', 'COMMISSIONER'] };
// council(ctx, t, o): o { sign: [u per seat] (the arm reaches to the sheet, a gold line is written), leave: [u per seat] (the figure turns
// and walks out of the light), strike 0..1 (the name labels on the table front are struck), lamps 0..1, a }
export function council(ctx, t, o = {}) {
  const C = COUNCIL, a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  // back wall: a darker band with three tall windows of night
  ctx.fillStyle = rgba(NIGHT.a, .7); ctx.fillRect(-200, 120, W + 400, C.y - 100);
  for (let i = 0; i < 3; i++) { const x = 400 + i * 400 + 160; ctx.fillStyle = rgba(NIGHT.c, .8); ctx.fillRect(x - 60, 170, 120, 300); ctx.fillStyle = rgba(STEEL.shade, .25); ctx.fillRect(x - 2, 170, 4, 300); }
  C.seats.forEach((x, i) => {
    const lamp = (o.lamps ?? 1) * (.92 + .08 * Math.sin(t * .8 + i * 2));
    // pendant lamp + cone
    ctx.fillStyle = rgba(STEEL.shade, .7); ctx.fillRect(x - 1, -20, 2, 150); ctx.fillStyle = NIGHT.edge; ctx.beginPath(); ctx.moveTo(x - 46, 146); ctx.lineTo(x + 46, 146); ctx.lineTo(x + 24, 120); ctx.lineTo(x - 24, 120); ctx.closePath(); ctx.fill();
    K.halo(ctx, x, 150, 90, .5 * lamp, P.halo0, GOLD.core);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.lin(ctx, 0, 146, 0, C.y, [[0, rgba(GOLD.lit, .2 * lamp)], [1, rgba(GOLD.lit, .05 * lamp)]]);
    ctx.beginPath(); ctx.moveTo(x - 44, 146); ctx.lineTo(x + 44, 146); ctx.lineTo(x + 170, C.y); ctx.lineTo(x - 170, C.y); ctx.closePath(); ctx.fill(); ctx.restore();
    // the chair: a tall back above the table
    ctx.fillStyle = K.lin(ctx, 0, 380, 0, C.y, [[0, mixHex(NIGHT.d, GOLD.shade, .25 * lamp)], [1, NIGHT.b]]); ctx.beginPath(); ctx.roundRect(x - 62, 400, 124, C.y - 400, [18, 18, 0, 0]); ctx.fill();
    ctx.fillStyle = rgba(GOLD.lit, .22 * lamp); ctx.fillRect(x - 58, 404, 116, 3);
    // the figure (upright), standing in front of the chair behind the table; leaves by turning and walking out
    const lv = clamp(o.leave?.[i] ?? 0), sg = clamp(o.sign?.[i] ?? 0);
    if (lv < 1) {
      const dir = i === 0 ? -1 : 1, walk = lv > 0, fx = x + dir * 260 * sineIO(lv), fa = 1 - span(lv, .35, 1);
      ctx.save(); ctx.globalAlpha *= fa;
      if (walk) K.person(ctx, fx, C.y + 70, 330 * (1 - .12 * lv), { pose: 'walk', walk: t * 4.4 + i, dir, light: 1, long: i === 1 });
      else K.person(ctx, x, C.y + 70, 330, { pose: 'stand', dir: i === 2 ? -1 : 1, long: i === 1, look: .05 + .03 * Math.sin(t * .6 + i), light: 1, armR: sg > 0 ? [lerp(.15, .95, sineIO(sg)), lerp(.2, 1.5, sineIO(sg))] : undefined });
      ctx.restore();
    }
  });
  // the table: a long slab, lit top edge, a front panel with the three name labels
  ctx.fillStyle = K.lin(ctx, 0, C.y - 26, 0, C.y + 140, [[0, mixHex(NIGHT.edge, GOLD.shade, .4)], [.2, NIGHT.d], [1, NIGHT.a]]); ctx.beginPath(); ctx.moveTo(C.x0 - 30, C.y - 26); ctx.lineTo(C.x1 + 30, C.y - 26); ctx.lineTo(C.x1 + 50, C.y + 150); ctx.lineTo(C.x0 - 50, C.y + 150); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(GOLD.lit, .5); ctx.fillRect(C.x0 - 30, C.y - 27, C.x1 - C.x0 + 60, 3);
  C.seats.forEach((x, i) => {
    // the small sheet in front of each seat + the signature line
    const sg = clamp(o.sign?.[i] ?? 0);
    ctx.fillStyle = rgba(PAPER.lit, .85); ctx.beginPath(); ctx.moveTo(x - 50, C.y - 24); ctx.lineTo(x + 50, C.y - 24); ctx.lineTo(x + 44, C.y - 44); ctx.lineTo(x - 44, C.y - 44); ctx.closePath(); ctx.fill();
    if (sg > 0) { ctx.strokeStyle = PAPER.ink; ctx.lineWidth = 2; ctx.beginPath(); const n = Math.floor(14 * span(sg, .3, 1)); for (let j = 0; j <= n; j++) { const xx = x - 34 + j * 4.6, yy = C.y - 32 + Math.sin(j * 1.7 + i) * 3; j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); }
    const lb = C.labels[i], lw = capsW(lb, 18, .18);
    K.T(ctx, lb, x, C.y + 56, { size: 18, weight: 600, col: rgba(STEEL.lit, .75), align: 'center', spacing: .18 });
    const st = span(o.strike ?? 0, i * .15, .55 + i * .15); if (st > 0) { ctx.fillStyle = P.cream; ctx.fillRect(x - lw / 2 - 8, C.y + 49, (lw + 16) * sineIO(st), 3); }
  });
  ctx.restore();
}

// ---------------------------------------------------------------- signs along your path (5.05)
// signPlate(ctx, t, kind, label, x, y, u, foot): a plate (night card, gold icon, caps label) at (x, y) centre with a thin stem to foot [x, y]
export function signPlate(ctx, t, kind, label, x, y, u, foot) {
  if (u <= 0) return; const e = expoOut(clamp(u)), w = capsW(label, 20, .16) + 96, h = 62, yy = y + (1 - e) * 30;
  ctx.save(); ctx.globalAlpha *= clamp(u * 2.5);
  if (foot) { ctx.strokeStyle = rgba(GOLD.lit, .35); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - w / 2 + 34, yy + h / 2); ctx.lineTo(foot[0], foot[1]); ctx.stroke(); ctx.fillStyle = rgba(GOLD.core, .8); ctx.beginPath(); ctx.arc(foot[0], foot[1], 4, 0, 7); ctx.fill(); }
  K.halo(ctx, x - w / 2 + 34, yy, 60, .3 * bump(u, .3, .9) + .1, P.halo0, GOLD.core);
  ctx.fillStyle = rgba(NIGHT.a, .92); ctx.beginPath(); ctx.roundRect(x - w / 2, yy - h / 2, w, h, 10); ctx.fill(); ctx.strokeStyle = rgba(GOLD.lit, .6); ctx.lineWidth = 1.5; ctx.stroke();
  const ix = x - w / 2 + 34, iy = yy; ctx.strokeStyle = GOLD.core; ctx.fillStyle = GOLD.core; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
  if (kind === 'sign') { ctx.beginPath(); for (let j = 0; j <= 12; j++) { const xx = ix - 14 + j * 2.4, y2 = iy + 2 + Math.sin(j * 1.6) * 5; j ? ctx.lineTo(xx, y2) : ctx.moveTo(xx, y2); } ctx.stroke(); ctx.fillRect(ix - 15, iy + 11, 30, 2); }
  else if (kind === 'meet') { ctx.fillRect(ix - 15, iy + 4, 30, 4); for (const d of [-10, 0, 10]) { ctx.beginPath(); ctx.arc(ix + d, iy - 7, 4, 0, 7); ctx.fill(); } }
  else { ctx.beginPath(); ctx.roundRect(ix - 10, iy - 13, 20, 26, 3); ctx.fill(); ctx.fillStyle = NIGHT.a; ctx.fillRect(ix - 6, iy + 3, 12, 4); }
  K.T(ctx, label, ix + 30, yy + 7, { size: 20, weight: 600, col: P.cream, spacing: .16 });
  ctx.restore();
}

// ---------------------------------------------------------------- the ladder world (5.06-5.14), shared by c08 and c09
export const LAD = { x: 300, ys: [740, 500, 260], names: ['TOWN', 'STATE', 'WASHINGTON'], top: 236, bot: 764 };
const OTHERS = (() => { const r = K.prng(77), o = []; while (o.length < 70) { const x = 120 + r() * 1680, y = 110 + r() * 700; if (Math.hypot(x - 960, y - 470) > 120) o.push([x, y, .4 + r() * .6, r() * 6]); } return o; })();
const BILL = { x: 640, y: 150, w: 660, h: 500 }, SHEET = { x: 640, y: 160, w: 660, h: 400 };
function vote100(ctx, t, x, y, u, a) {   // 10 × 10 cells: 99 gold (to strike the ban), 1 pale
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  for (let i = 0; i < 100; i++) { const c = i % 10, r = Math.floor(i / 10), k = span(u, i * .0075, i * .0075 + .25); const xx = x + c * 34, yy = y + r * 34;
    ctx.fillStyle = rgba(STEEL.shade, .25); ctx.beginPath(); ctx.roundRect(xx, yy, 28, 28, 4); ctx.fill();
    if (k > 0) { ctx.fillStyle = i < 99 ? rgba(GOLD.lit, .35 + .6 * k) : rgba(STEEL.lit, .7 * k); const s = 28 * expoOut(k), o2 = (28 - s) / 2; ctx.beginPath(); ctx.roundRect(xx + o2, yy + o2, s, s, 4); ctx.fill(); } }
  ctx.restore();
}
function legislator(ctx, t, x, y, u) {   // a small desk with an upright figure behind it (steel = institution)
  if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u * 2); const e = expoOut(u);
  K.halo(ctx, x, y - 60, 120, .25, P.halo0, STEEL.core);
  K.person(ctx, x + 6, y + 40, 150 * (.8 + .2 * e), { pose: 'stand', dir: -1, look: .1, light: 1, long: true });
  ctx.fillStyle = K.lin(ctx, 0, y, 0, y + 60, [[0, STEEL.shade], [1, NIGHT.b]]); ctx.fillRect(x - 70, y, 140, 50); ctx.fillStyle = STEEL.lit; ctx.fillRect(x - 74, y - 4, 148, 5);
  caps(ctx, 'STATE LEGISLATOR', x, y + 86, span(u, .3, 1), { size: 18, align: 'center', col: STEEL.lit });
  ctx.restore();
}
// ladderScene(ctx, t, T, R): returns { bar: [x, y, w, h] } (the gold bar of 5.13, morphing into the name card rule of 5.14)
export const HAWLEY_CARD = { x: 660, y: 610 };
export function ladderScene(ctx, t, T, R) {
  const g = (ph, n = 0) => T.G(ph, n, R['5.06'] - .3);
  const r6 = R['5.06'], r7 = R['5.07'], r8 = R['5.08'], r9 = R['5.09'], r10 = R['5.10'], r11 = R['5.11'], r12 = R['5.12'], r13 = R['5.13'], r14 = R['5.14'];
  K.ground(ctx, t, { glow: [lerp(960, 700, span(t, r7, r9)), 470, 1100, .42] });
  // ---- the other towns (5.06): faint dots around yours
  const oa = span(t, r6 + .85, r6 + 1.6) * (1 - .6 * span(t, g('single') - .2, g('single') + .5)) * (1 - span(t, r7 - .2, r7 + .5));
  if (oa > 0) for (const [x, y, s, ph] of OTHERS) { ctx.fillStyle = rgba(STEEL.lit, oa * .6 * s * (.75 + .25 * Math.sin(t * .9 + ph))); ctx.beginPath(); ctx.arc(x + K.drift(t, 3, ph), y + K.drift(t, 2, ph + 1), 3 + 2 * s, 0, 7); ctx.fill(); }
  // ---- the dot (your town → Trenton → the marker on the ladder)
  const m7 = quartIO(span(t, r7 - .1, r7 + .8)), m8 = quartIO(span(t, r8 + .55, r8 + 1.35));
  const climb1 = back(span(t, g('up') - .25, g('up') + .45)), climb2 = back(span(t, g('Washington reads') - .1, g('Washington reads') + .6));
  let dx = lerp(lerp(960, 420, m7), LAD.x, m8), dy = lerp(470, LAD.ys[0], m8);
  dy = lerp(dy, LAD.ys[1], climb1); dy = lerp(dy, LAD.ys[2], climb2);
  const out14 = span(t, r14 - .15, r14 + .45);
  // ---- the ladder (5.08 →): the rail grows up out of the dot, rungs and labels bottom-up
  const lg = span(t, r8 + .7, r8 + 1.6), la = (1 - out14);
  if (lg > 0 && la > 0) {
    ctx.save(); ctx.globalAlpha *= la;
    const yTop = lerp(LAD.bot, LAD.top, sineIO(lg)); ctx.fillStyle = K.lin(ctx, 0, LAD.top, 0, LAD.bot, [[0, STEEL.lit], [1, STEEL.shade]]); ctx.fillRect(LAD.x - 3, yTop, 6, LAD.bot - yTop);
    LAD.ys.forEach((y, i) => { const k = span(t, r8 + .8 + i * .22, r8 + 1.3 + i * .22); if (k <= 0) return; const e = expoOut(k);
      ctx.fillStyle = STEEL.base; ctx.beginPath(); ctx.roundRect(LAD.x - 75 * e, y - 6, 150 * e, 12, 6); ctx.fill();
      const cur = (i === 1 && climb1 > .5 && climb2 < .5) || (i === 2 && climb2 > .5) || (i === 0 && climb1 < .5);
      caps(ctx, LAD.names[i], LAD.x + 100, y + 9, k, { size: 24, col: cur ? GOLD.core : STEEL.lit, spacing: .22 }); });
    ctx.restore();
  }
  // ---- the bar of results (5.13): gold from TOWN up to the marker; 5.14 it becomes the name card's rule
  const b13 = span(t, g('Washington reads') - .1, g('results') + .4);
  let bar = null;
  if (b13 > 0) {
    const yb = lerp(LAD.ys[0], dy, sineIO(b13)), R0 = [LAD.x - 5, yb, 10, LAD.ys[0] - yb], R1 = ruleRect(HAWLEY_CARD.x, HAWLEY_CARD.y), mm = quartIO(span(t, r14 - .1, r14 + .9));
    bar = [lerp(R0[0], R1[0], mm), lerp(R0[1], R1[1], mm), lerp(R0[2], R1[2], mm), lerp(R0[3], R1[3], mm)];
    K.halo(ctx, bar[0] + bar[2] / 2, bar[1] + bar[3] / 2, 60 + bar[3] * .4, .22, P.halo0, GOLD.core);
    ctx.fillStyle = K.lin(ctx, 0, bar[1], 0, bar[1] + bar[3], [[0, GOLD.core], [1, GOLD.base]]); ctx.beginPath(); ctx.roundRect(bar[0], bar[1], bar[2], bar[3], 3); ctx.fill();
    // three small gold cards ride up the bar ("reads results")
    for (let i = 0; i < 3; i++) { const k = span(t, g('results') - .3 + i * .18, g('results') + .7 + i * .18); if (k <= 0 || k >= 1) continue; K.card55(ctx, LAD.x + 34, lerp(LAD.ys[0], LAD.ys[2], sineIO(k)), 24, t, { flip: 1, mark: false, a: Math.sin(Math.PI * k) * (1 - out14) }); }
  }
  const dotA = 1 - out14;
  if (dotA > 0) { ctx.save(); ctx.globalAlpha *= dotA; K.halo(ctx, dx, dy, 80 + 8 * Math.sin(t * 1.4), .5, P.halo0, GOLD.core); ctx.fillStyle = GOLD.core; ctx.beginPath(); ctx.arc(dx, dy, 13, 0, 7); ctx.fill(); ctx.restore(); }
  // ---- 5.06 labels: YOUR TOWN · ONE TOWN?
  caps(ctx, 'YOUR TOWN', dx, dy + 52, span(t, r6 + .85, r6 + 1.3) * (1 - span(t, r7 - .3, r7)), { size: 22, align: 'center', col: GOLD.lit });
  const ring = span(t, g('single') - .1, g('single') + .5) * (1 - span(t, r7 - .3, r7));
  if (ring > 0) { ctx.save(); ctx.globalAlpha *= ring; ctx.strokeStyle = rgba(GOLD.lit, .6); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(dx, dy, lerp(160, 34, expoOut(ring)), 0, 7); ctx.stroke(); ctx.restore();
    caps(ctx, 'ONE TOWN', dx, dy - 60, ring, { size: 22, align: 'center', col: P.cream, spacing: .3 }); }
  // ---- 5.07 Trenton sued: the doc grows out of the dot, then folds back into it (5.08)
  const dU = span(t, r7 + .3, r7 + 1.1) * (1 - span(t, r8 - .1, r8 + .55));
  const lt = span(t, g('Trenton') - .15, g('Trenton') + .35) * (1 - span(t, r8, r8 + .5));
  if (lt > 0) { caps(ctx, 'TRENTON, OHIO', dx, dy + 52, lt, { size: 22, align: 'center', col: P.cream, spacing: .2 }); caps(ctx, 'VOTE NOV 3 · SUED NOV 12', dx, dy + 82, span(lt, .2, 1), { size: 17, align: 'center', col: INK.sub }); }
  if (dU > 0) {
    const e = quartIO(dU), D = { x: 700, y: 190, w: 760, h: 500 }, sc = lerp(.04, 1, e);
    ctx.save(); ctx.globalAlpha *= clamp(dU * 3);
    ctx.strokeStyle = rgba(GOLD.lit, .45 * e); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(dx + 16, dy); ctx.lineTo(lerp(dx, D.x, e), lerp(dy, D.y + D.h / 2, e)); ctx.stroke();
    ctx.restore();
    // draw the doc in a transform that maps its rect from the dot (scale sc about the dot, then slide to its place)
    ctx.save(); ctx.globalAlpha *= clamp(dU * 3); const cx = lerp(dx, D.x + D.w / 2, e), cy = lerp(dy, D.y + D.h / 2, e);
    ctx.translate(cx, cy); ctx.scale(sc, sc); ctx.translate(-(D.x + D.w / 2), -(D.y + D.h / 2));
    const r = K.doc(ctx, t, { x: D.x, y: D.y, w: D.w, h: D.h, u: 1, head: 'FEDERAL COURT · LAWSUIT', title: 'Prologis v. City of Trenton', titleSize: 52, date: 'FILED NOV 12, 2026', lines: [null, null, null, null], seed: 12 });
    K.stamp(ctx, 'SUED', D.x + D.w - 170, D.y + D.h - 90, span(t, g('sued') - .1, g('sued') + .35), { col: PAPER.ink, size: 50, rot: -.08 });
    ctx.restore(); void r;
  }
  K.source(ctx, 'SOURCE: WCPO', span(t, g('Trenton') - .1, g('Trenton') + .4) * (1 - span(t, r8, r8 + .4)));
  // ---- 5.09 the budget bill: the ban struck, 99 to 1
  const bU = span(t, r9 - .2, r9 + .6), bOut = span(t, r10 - .25, r10 + .35);
  if (bU > 0 && bOut < 1) {
    ctx.save(); ctx.globalAlpha *= 1 - bOut; ctx.translate(0, expoIn(bOut) * 120);
    const res = K.doc(ctx, t, { ...BILL, u: bU, head: 'U.S. SENATE · BUDGET BILL · JULY 2025', title: 'The budget bill', titleSize: 46, lines: [null, 'Ban on state AI laws', null, null], size: 34, seed: 21 });
    const st = span(t, g('struck') - .05, g('struck') + .45), L = res.lines[1];
    if (st > 0 && L) { ctx.fillStyle = PAPER.ink; ctx.fillRect(L.x - 8, L.y - 12, (L.w + 16) * sineIO(st), 4); caps(ctx, 'STRUCK OUT', L.x + L.w + 30, L.y - 2, span(st, .5, 1), { size: 18, col: GOLD.shade }); }
    const vu = span(t, g('ninety') - .2, g('ninety') + 1.4);
    vote100(ctx, t, 1430, 300, vu, span(t, g('ninety') - .4, g('ninety')));
    big(ctx, [['99', .9], [' to 1', 0]], 1430, 262, 96, span(t, g('ninety') - .1, g('ninety') + .35));
    caps(ctx, 'SENATE VOTE TO', 1430, 680, span(t, g('votes to') - .1, g('votes to') + .4), { size: 20, col: INK.sub }); caps(ctx, 'STRIKE THE BAN', 1430, 708, span(t, g('votes to'), g('votes to') + .5), { size: 20, col: INK.sub });
    K.source(ctx, 'SOURCE: THE HILL', span(t, g('Senate struck') - .1, g('Senate struck') + .4), { x: 640 });
    ctx.restore();
  }
  // ---- 5.10 your state's own rules → 5.11 New York: the same sheet, the gold line written by a pen
  const sU = span(t, r10 - .1, r10 + .6), sOut = span(t, r12 - .2, r12 + .4);
  if (sU > 0 && sOut < 1) {
    ctx.save(); ctx.globalAlpha *= 1 - sOut; ctx.translate(0, expoIn(sOut) * 120);
    const ny = span(t, g("New York's") - .2, g("New York's") + .4);
    K.doc(ctx, t, { ...SHEET, u: sU, head: ny > .5 ? 'NEW YORK · RAISE ACT' : 'YOUR STATE', lines: [], seed: 31 });
    const yx = SHEET.x + 44, yy = SHEET.y + 190 + (1 - expoOut(sU)) * 90;
    const wr = [['Your', g('Your state')], ["state's", g('Your state') + .16], ['own', g('own rules')], ['rules', g('own rules') + .2, 1]];
    ctx.save(); ctx.globalAlpha *= 1 - ny; let xx = yx; for (const [w, tw, warm] of wr) { const u = span(t, tw - .05, tw + .3); if (u > 0) K.maskLine(ctx, [[w, 0]], xx, yy, 68, K.rise(u), { col: warm ? GOLD.shade : PAPER.ink, glow: false }); xx += measure(w + ' ', 68, true); } ctx.restore();
    // the pen follows the writing, then rests
    const pw = span(t, g('Your state') - .1, g('own rules') + .55); if (pw > 0 && ny < 1) { ctx.save(); ctx.globalAlpha *= (1 - ny) * clamp(pw * 4); K.pen(ctx, lerp(yx + 20, xx, sineIO(pw)), yy + 6 - 14 * Math.abs(Math.sin(t * 9)) * (pw < 1 ? 1 : 0), -.75, 130); ctx.restore(); }
    // New York: the head changes, the date, the locator, the 3-day row
    if (ny > 0) {
      ctx.save(); ctx.globalAlpha *= ny;
      const fu = span(t, g("New York's") + .1, g("New York's") + .6), du2 = span(t, g("Year's") - .15, g("Year's") + .4);
      if (fu > 0) K.maskLine(ctx, [['In force', 0]], yx, SHEET.y + 200, 62, K.rise(fu), { col: PAPER.ink, glow: false });
      if (du2 > 0) K.maskLine(ctx, [['Jan 1, 2027', 0]], yx + measure('In force ', 62, true), SHEET.y + 200, 62, K.rise(du2), { col: GOLD.shade, glow: false });
      caps(ctx, 'THE BIGGEST AI DEVELOPERS', yx, SHEET.y + 290, span(t, g('biggest') - .1, g('biggest') + .4), { size: 20, col: PAPER.ink2 });
      ctx.restore();
      K.locator(ctx, t, 'NEWYORK', { x: 1600, y: 300, s: 210, u: span(t, g("New York's") - .2, g("New York's") + 1.2) });
      const row = span(t, g('critical') - .3, g('critical') + .3), bx = 640, by = 640, bw = 200, gap = 22;
      for (let i = 0; i < 4; i++) {
        const k = i === 0 ? row : span(t, g('within') - .1 + (i - 1) * .22, g('within') + .3 + (i - 1) * .22); const x = bx + i * (bw + gap);
        ctx.save(); ctx.globalAlpha *= clamp(row * 2.5); ctx.fillStyle = rgba(NIGHT.c, .9); ctx.beginPath(); ctx.roundRect(x, by, bw, 96, 10); ctx.fill();
        if (k > 0) { const C = i === 0 ? CYAN.body : GOLD.lit; ctx.strokeStyle = rgba(C, .9 * k); ctx.lineWidth = 2.5; ctx.stroke();
          if (i === 0) { K.halo(ctx, x + 34, by + 48, 40, .5 * k, CYAN.body, CYAN.core); ctx.fillStyle = CYAN.core; ctx.beginPath(); ctx.arc(x + 34, by + 48, 9 * k, 0, 7); ctx.fill(); }
          K.T(ctx, i === 0 ? 'INCIDENT' : `DAY ${i}`, x + (i === 0 ? 58 : 24), by + 56, { size: 20, weight: 600, col: P.cream, spacing: .14, a: k });
          if (i === 3) { const tk = span(t, g('days') - .05, g('days') + .45); K.uiCheck(ctx, x + bw - 40, by + 48, 30, GOLD.core, tk); caps(ctx, 'REPORTED', x + bw / 2, by + 132, tk, { size: 18, align: 'center', col: GOLD.lit }); } }
        ctx.restore();
      }
      caps(ctx, 'CRITICAL INCIDENT → REPORT WITHIN 3 DAYS', bx, by - 22, span(t, g('within') - .2, g('within') + .3), { size: 20, col: INK.sub });
      K.source(ctx, 'SOURCE: NEW YORK DFS', span(t, g("New York's"), g("New York's") + .5), { x: 640 });
    }
    ctx.restore();
  }
  // ---- 5.12 the call: you with your phone, a gold line up to the state legislator
  const cU = span(t, r12 - .1, r12 + .7), cOut = span(t, r13 - .2, r13 + .5);
  if (cU > 0 && cOut < 1) {
    ctx.save(); ctx.globalAlpha *= 1 - cOut;
    const yx = 1460, yy0 = 830, hands = (() => { ctx.save(); ctx.globalAlpha *= clamp(cU * 2); const hh = K.you(ctx, yx, yy0 + (1 - expoOut(cU)) * 40, 280, { armR: [.5, 2.6], look: .2 + .05 * Math.sin(t * .7) }); ctx.restore(); return hh; })();
    const ph = hands && hands.R ? hands.R : [yx + 30, yy0 - 200];
    ctx.save(); ctx.globalAlpha *= clamp(cU * 2); ctx.fillStyle = NIGHT.a; ctx.beginPath(); ctx.roundRect(ph[0] - 9, ph[1] - 26, 18, 32, 4); ctx.fill(); K.halo(ctx, ph[0], ph[1] - 10, 30, .5, P.halo0, GOLD.core); ctx.restore();
    const lu = span(t, g('call') - .1, g('legislator') + .5), D = [760, 520];
    if (lu > 0) { const p0 = [ph[0] - 6, ph[1] - 20], c1 = [1150, 260], n = 40, m = Math.floor(n * sineIO(lu));
      ctx.strokeStyle = rgba(GOLD.lit, .85); ctx.lineWidth = 3; ctx.setLineDash([10, 9]); ctx.lineDashOffset = -t * 40; ctx.beginPath();
      for (let i = 0; i <= m; i++) { const u = i / n, x = (1 - u) ** 2 * p0[0] + 2 * (1 - u) * u * c1[0] + u * u * (D[0] + 80), y = (1 - u) ** 2 * p0[1] + 2 * (1 - u) * u * c1[1] + u * u * (D[1] - 60); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
      ctx.stroke(); ctx.setLineDash([]); }
    legislator(ctx, t, D[0], D[1], span(t, g('legislator') - .3, g('legislator') + .5));
    caps(ctx, 'PROTECTS:', 1000, 190, span(t, g('protects that') - .1, g('protects that') + .4), { size: 22, col: GOLD.lit, spacing: .24 });
    big(ctx, [['Rules that ', 0], ['hold', .9]], 1000, 262, 64, span(t, g('rules that') - .1, g('rules that') + .4));
    caps(ctx, 'WHILE WASHINGTON ARGUES', 1004, 316, span(t, g('while Washington') - .1, g('while Washington') + .4), { size: 22, col: P.cream });
    ctx.restore();
  }
  // ---- 5.13 Washington: the Capitol at the top rung
  const wU = span(t, g('Washington reads') + .1, g('Washington reads') + .8) * (1 - out14);
  if (wU > 0) { ctx.save(); ctx.globalAlpha *= wU; ctx.translate(0, (1 - expoOut(wU)) * 30); K.front(ctx, 1020, 300, 260, 'capitol', t, { lit: .7 }); ctx.restore();
    caps(ctx, 'RESULTS', LAD.x + 34, (LAD.ys[0] + LAD.ys[2]) / 2 + 120, span(t, g('results') - .1, g('results') + .4) * (1 - out14), { size: 18, col: GOLD.lit }); }
  return { bar, dot: [dx, dy] };
}
