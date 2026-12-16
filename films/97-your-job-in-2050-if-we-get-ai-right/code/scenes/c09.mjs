// Film 97 · c09 (B3) · W.01–N.07: THE PATH and the NEXT 12 MONTHS. Six shots, five carriers:
// F 'W.01' THE PATH (starts ON the receipt's line, c08 TIMELINE0): Mexico's week as bars on the solid line, 48 → 40 h (FACT) · W.02 the camera
//    pulls back, the line runs on DASHED from 2030 (SCENARIO · ONE POSSIBLE PATH), nodes 2035 · 2040 · 2050 with their labels · W.05 the camera
//    pushes into the 2050 node, it opens into THE HOURS BOX (same rect as at MR 3): YOUR CHOICE writes in and glows full
//                                                                             carrier: the street opens out of the box (revealFn) →
// G 'W.06' a long street at dawn, houses with many lit windows, many small people walking to work: FOR EVERYONE, NOT JUST THE RICH
//                                                                     carrier: PORTAL into one lit window (your desk tonight) →
// H 'N.01' NEXT 12 MONTHS · 1: your desk tonight from above: the tablet (the machine disc), the notebook; an hour lifts off the screen and
//    becomes ink: your hand writes Mon 1.5 h · Wed 2 h · Thu 1 h · N.02 the hours rise and stack into one block: SHOW → NEGOTIATE
//                                                      carrier: pan right (B3.calmPan, 1.8 s), the block glides along onto the next desk →
// I 'N.03' 2: you and two colleagues hand the A.I. AGREEMENT across a desk, LIKE HYMER'S · N.04 the sheet is lifted towards us, a glass
//    shield rises over it, the machine's beam stops at the shield: NOT WATCHED · NOT DECIDED ABOUT · WITHOUT YOUR SAY       carrier: pan →
// J 'N.05' 3: the evening class; above it your age line, a mark at 55, your dot well before it · N.06 behind 55 the training employers pay
//    for drops away; your dot goes on: NOT DROPPED FROM TRAINING                                                         carrier: pan →
// K 'N.07' 4: a town-hall meeting, you stand and ask; the card THEIR PLAN? with three empty fields HOURS · RETRAINING · FLOOR (no ballot box)
//                                           carrier: the card (1 : 1.25, the sheet's shape) flies up and becomes the sun of c10's first shot →
import * as K from '../lib/f97_kit.mjs';
import * as B3 from '../lib/f97_b3.mjs';
import { TIMELINE0 } from './c08.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, expoIn, drift, big, caps, capsW, measure, rise, T, halo, lin, rad,
  GOLD, STEEL, SHEET, KG, WIN, NIGHT, INK, PAPER, CYAN, CH, SKY } = K;
const { pulse, fade } = B3;
const trap = (u, a = .35) => K.trapEase(a)(u);

// ================================================================ the step strip of the NEXT 12 MONTHS (top left, under the HUD tag)
const STRIP = { x: 104, y: 132 };
function strip(ctx, n, u, nu = 1) {   // n = the current step (1..4), u = in, nu = the step change (n-1 → n)
  if (u <= 0) return;
  caps(ctx, 'NEXT 12 MONTHS', STRIP.x, STRIP.y, u, { size: 22, col: P.cream, spacing: .2 });
  for (let i = 1; i <= 4; i++) {
    const ap = clamp(u * 4 - (i - 1) * .6); if (ap <= 0) continue;
    const cur = i === n ? nu : i === n - 1 ? 1 - nu : 0, done = i < n - 1 || (i === n - 1 && nu >= 1) ? 1 : i === n - 1 ? nu : 0;
    const x = STRIP.x + (i - 1) * 64, y = STRIP.y + 18, w = 52, h = lerp(7, 11, cur);
    ctx.save(); ctx.globalAlpha *= ap;
    ctx.globalAlpha *= lerp(lerp(.32, .55, done), 1, cur); ctx.fillStyle = mixHex(mixHex(INK.sub, GOLD.lit, done), KG, cur);
    ctx.beginPath(); ctx.roundRect(x, y - h / 2, w, h, 4); ctx.fill();
    if (cur > .01) halo(ctx, x + w / 2, y, 52, .35 * cur, KG, GOLD.core);
    ctx.restore();
  }
}

// ================================================================ F: THE PATH (a time line in a world of its own; screen = 960 + (x - cx) * z)
const LX = (y) => 180 + (y - 2026) * 62, LY = 600;
const MEX = [[2026, 48], [2027, 46], [2028, 44], [2029, 42], [2030, 40]], BU = 1.82, BW = 30;
const NODES = [
  { y: 2035, key: 'y35', side: 1, labels: [['32 H IN LEADING INDUSTRIES', 1, 't32'], ['PAID RETRAINING FROM 50', 2, 'paid']], right: true },
  { y: 2040, key: 'y40', side: -1, labels: [['THE SHORTER WEEK IS NORMAL', 1, 'shorter'], ['A.I. ONLY WITH AN AGREEMENT', 3, 'aiE']] },
  { y: 2050, key: 'y50', side: 1, labels: [['A FLOOR FOR EVERYONE', 4, 'floor']], right: true },
];
const BOX = K.SEAM.mr3;                       // the HOURS box of W.05 sits exactly where the box of MR 3 sat (YOUR CHOICE? → YOUR CHOICE)
const SP = (c, x, y) => [960 + (x - c.cx) * c.z, 540 + (y - c.cy) * c.z];
// the camera: zoom moves keep one PIVOT gliding on screen (2030 on the pull back, 2050 on the push in): no swing back and forth
function camF(t, tt) {
  const a = sineIO(span(t, tt.fA, tt.one + .5));
  let z = lerp(3.4, 3.16, a), cx = lerp(180 + (960 - TIMELINE0.x0) / 3.4, 318, a), cy = LY - (TIMELINE0.y - 540) / z;
  const move = (P, z1, s1, u) => { const s0 = SP({ z, cx, cy }, ...P), zz = Math.exp(lerp(Math.log(z), Math.log(z1), u)), s = [lerp(s0[0], s1[0], u), lerp(s0[1], s1[1], u)]; z = zz; cx = P[0] - (s[0] - 960) / z; cy = P[1] - (s[1] - 540) / z; };
  const p1 = trap(span(t, tt.one - .15, tt.one + 2.05));
  if (p1 > 0) { const b = sineIO(span(t, tt.y35, tt.y50 + .2)), zB = lerp(1.1, 1.14, b), P = [LX(2030), LY]; move(P, zB, SP({ z: zB, cx: lerp(924, 950, b), cy: LY - 20 / zB }, ...P), p1); }
  const p2 = trap(span(t, tt.y50 + .35, tt.then + .45), .3);
  if (p2 > 0) { const z2 = lerp(2.3, 2.42, sineIO(span(t, tt.then + .45, tt.w6))); move([LX(2050), LY], z2, [960, 520], p2); }
  return { z, cx, cy };
}
// the box on screen: grows out of the 2050 node, then breathes
function boxRect(t, tt) {
  const u = expoOut(span(t, tt.then + .02, tt.then + .72)), c = camF(t, tt), [nx, ny] = SP(c, LX(2050), LY);
  const k = 1 + .025 * sineIO(span(t, tt.then + .7, tt.w6 + .3)), w = BOX[2] * k, h = BOX[3] * k, bx = 960 - w / 2, by = BOX[1] + BOX[3] / 2 - h / 2;
  return [lerp(nx - 12, bx, u), lerp(ny - 12, by, u), lerp(24, w, u), lerp(24, h, u)];
}
function drawF(ctx, t, s, tt) {
  K.ground(ctx, t, { glow: [960, 500, 1050, .4], stars: 40, seed: 31 });
  const c = camF(t, tt), boxU = span(t, tt.then + .02, tt.then + .72), dim = 1 - .6 * smooth(span(boxU, .1, .8));
  const zoomOut = smooth(span(c.z, 1.75, 1.3)), closeA = 1 - smooth(span(c.z, 2.95, 2.25));           // overview labels · W.01 values
  ctx.save(); ctx.globalAlpha *= dim;
  // ---- the line: 2026 → 2030 solid (fact); beyond it at first the receipt's line, which fades to a faint guide; W.02 the dashed path
  const [x26, ly] = SP(c, LX(2026), LY), [x30] = SP(c, LX(2030), LY), [x50] = SP(c, LX(2050), LY);
  ctx.fillStyle = P.cream; ctx.fillRect(x26, ly - 3, x30 - x26, 6);
  const guide = 1 - .82 * smooth(span(t, tt.fA + .25, tt.fA + 1.3));
  ctx.fillStyle = rgba(P.cream, guide); ctx.fillRect(x30, ly - (guide > .5 ? 3 : 1.5), Math.max(TIMELINE0.x1, x50 + 200) - x30, guide > .5 ? 6 : 3);
  const dl = sineIO(span(t, tt.path - .2, tt.y35 + .3));
  if (dl > 0) { ctx.save(); ctx.setLineDash([18, 12]); ctx.lineDashOffset = -t * 14; ctx.strokeStyle = rgba(GOLD.lit, .95); ctx.lineWidth = 5; ctx.lineCap = 'butt';
    ctx.beginPath(); ctx.moveTo(x30 + 6, ly); ctx.lineTo(lerp(x30 + 6, x50, dl), ly); ctx.stroke(); ctx.restore(); }
  // ---- Mexico: five bars on the solid part, values, years; a dashed 48 h reference shows the shrink
  const barU = [tt.shrink - .35, tt.y27b - .2, tt.reaches - .1, tt.reaches + .16, tt.forty - .1];
  MEX.forEach(([yr, hrs], i) => {
    const u = expoOut(span(t, barU[i], barU[i] + .55)); if (u <= 0) return;
    const [bx0, by0] = SP(c, LX(yr) - BW / 2, LY - hrs * BU), [bx1] = SP(c, LX(yr) + BW / 2, LY), bh = (ly - by0) * u, hi = i === 4 ? smooth(span(t, tt.h40 - .1, tt.h40 + .4)) : 0;
    ctx.fillStyle = lin(ctx, 0, ly - bh, 0, ly, [[0, mixHex(GOLD.lit, KG, hi)], [1, mixHex(GOLD.base, GOLD.shade, .55)]]); ctx.beginPath(); ctx.roundRect(bx0, ly - bh - 3, bx1 - bx0, bh, [Math.min(8, (bx1 - bx0) * .12), Math.min(8, (bx1 - bx0) * .12), 0, 0]); ctx.fill();
    if (hi > 0) halo(ctx, (bx0 + bx1) / 2, ly - bh, (bx1 - bx0) * 1.4, .45 * hi, KG, GOLD.core);
    const va = span(u, .4, 1) * closeA;
    if (va > 0) T(ctx, `${hrs} h`, (bx0 + bx1) / 2, ly - bh - 22, { size: 46, serif: true, col: mixHex(P.cream, KG, hi), align: 'center', a: va });
    const ya = span(u, .2, 1) * closeA, y30 = i === 4 ? smooth(span(t, tt.y30 - .1, tt.y30 + .4)) : 0;
    if (ya > 0) caps(ctx, String(yr), (bx0 + bx1) / 2, ly + 44, ya, { size: 22, col: mixHex(INK.sub, P.cream, y30), align: 'center', spacing: .14 });
  });
  const ref = span(t, tt.y27b + .25, tt.y27b + .8) * closeA;
  if (ref > 0) { const [rx0, ry] = SP(c, LX(2026) - BW / 2, LY - 48 * BU), [rx1] = SP(c, LX(2030) + BW * .8, LY); ctx.save(); ctx.setLineDash([10, 9]); ctx.strokeStyle = rgba(STEEL.lit, .55 * ref); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(rx0, ry - 3); ctx.lineTo(lerp(rx0, rx1, sineIO(ref)), ry - 3); ctx.stroke(); ctx.restore(); }
  const [mx, my] = SP(c, LX(2028), LY - 48 * BU);
  caps(ctx, 'MEXICO · 48 → 40 H · BY LAW', Math.max(60, SP(c, LX(2026) - BW / 2, LY)[0]), my - 30, span(t, tt.path, tt.path + .5) * zoomOut, { size: 20, col: P.cream, spacing: .16 });
  // ---- the nodes of the path and their labels (chapter tints = the four lines of the timesheet)
  NODES.forEach((N) => {
    const u = span(t, tt[N.key] - .12, tt[N.key] + .35); if (u <= 0) return;
    const [nx, ny] = SP(c, LX(N.y), LY), e = expoOut(u), r = 11 * (1 + .35 * pulse(t, tt[N.key] - .12, .5));
    ctx.fillStyle = NIGHT.a; ctx.beginPath(); ctx.arc(nx, ny, r * e, 0, 7); ctx.fill(); ctx.strokeStyle = P.cream; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(nx, ny, r * .5 * e, 0, 7); ctx.fill();
    caps(ctx, String(N.y), nx, N.side > 0 ? ny - 26 : ny + 42, span(u, .2, 1), { size: 22, col: P.cream, align: 'center', spacing: .14 });
    N.labels.forEach(([txt, ch, key], j) => {
      const lu = span(t, tt[key] - .1, tt[key] + .4); if (lu <= 0) return;
      const yy = ny + N.side * (62 + j * 40) + (N.side > 0 ? 8 : 0), col = CH[ch].col, wtx = capsW(txt, 22, .16);
      const x0 = N.right ? nx + 16 - wtx - 26 : nx - 14;
      ctx.save(); ctx.globalAlpha *= rise(lu); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x0 + 7, yy - 8, 7, 0, 7); ctx.fill(); ctx.restore();
      caps(ctx, txt, x0 + 26, yy, lu, { size: 22, col: P.cream, spacing: .16 });
    });
  });
  // ---- W.01 header: Mexico, by law (left column); sinks on the pull back
  const hdr = span(t, tt.fA + .1, tt.fA + .7) * (1 - span(t, tt.one - .3, tt.one + .2));
  if (hdr > 0) {
    K.countryShape(ctx, 'MEX', 126, 318, 270, 160, { u: hdr, col: GOLD.lit });
    big(ctx, 'Mexico', 130, 250, 76, hdr);
    caps(ctx, 'THE WEEK SHRINKS BY LAW', 134, 292, span(hdr, .2, 1), { size: 22, col: GOLD.lit, spacing: .16 });
  }
  // ---- W.02 title (top left): One possible path · SCENARIO (sinks on the push into 2050)
  const ttl = span(t, tt.path - .1, tt.path + .5) * (1 - span(t, tt.y50 + .2, tt.y50 + .8));
  if (ttl > 0) { big(ctx, [['One ', 0], ['possible', .9], [' path', 0]], 130, 300, 76, ttl); caps(ctx, 'SCENARIO', 134, 346, span(ttl, .25, 1), { size: 22, col: GOLD.lit, spacing: .22 }); }
  K.source(ctx, 'SOURCE: DIARIO OFICIAL (DOF) · CONSTITUTIONAL REFORM 3 MAR 2026 · LABOUR LAW 1 MAY 2026', span(t, tt.fA + .5, tt.fA + 1) * (1 - span(t, tt.one - .3, tt.one + .2)));
  ctx.restore();
  // ---- W.05: the box
  if (boxU > 0) {
    const r = boxRect(t, tt), wu = span(t, tt.choice - .1, tt.choice + .62), g = smooth(span(t, tt.choice + .15, tt.choice + .7));
    B3.hoursBox(ctx, t, r, { text: 'YOUR CHOICE', u: wu, glow: g, a: smooth(clamp(boxU * 3)) });
  }
}

// ================================================================ G: the street at dawn, FOR EVERYONE
const GY = 810;
function camG(t, tt) {
  const k = span(t, tt.gA, tt.n1), push = sineIO(span(t, tt.n1 - 2.2, tt.n1 + .4));
  const base = { x: -150 + 40 * (t - tt.gA), y: drift(t, 3, 4), z: 1 + .04 * sineIO(k), fx: 960, fy: 700 };
  if (push <= 0 || !tt.gWin) return base;
  // the last seconds: a breath of a lean towards the window; the PORTAL then does the whole dive in one even move (lean 1.5x + portal stacked
  // two zooms: smooth.py 25.9)
  const [wx, wy, ww, wh] = tt.gWin, z = base.z * lerp(1, 1.08, push), fx = lerp(960, wx + ww / 2 - base.x * .8, push), fy = lerp(700, wy + wh / 2, push);
  return { ...base, z, fx, fy };
}
function skyG(ctx, c, t) {
  K.view(ctx, c, 0, () => {
    ctx.fillStyle = lin(ctx, 0, 0, 0, GY, [[0, SKY.top], [.42, SKY.mid], [.7, mixHex(SKY.low, '#22306e', .4)], [.88, mixHex(SKY.haze, '#b97a44', .7)], [1, mixHex(SKY.haze, SKY.dawnG, .95)]]);
    ctx.fillRect(-W, -H, W * 3, H * 3); halo(ctx, 420, GY - 30, 1000, .3, SKY.dawnG, '#ffe2a8');
  });
  K.view(ctx, c, .05, () => K.stars(ctx, 9, 60, t, [-300, -120, W + 600, 420], .22));
  K.view(ctx, c, .45, () => {   // far roofs between the houses
    const r = K.prng(61); ctx.fillStyle = '#12205a';
    for (let x = -600; x < 3600;) { const w = 120 + r() * 160, h = 160 + r() * 220; ctx.fillRect(x, GY - h, w, h + 4); x += w + r() * 20; }
  });
}
function drawG(ctx, t, s, tt) {
  const c = camG(t, tt);
  skyG(ctx, c, t);
  K.view(ctx, c, .8, () => B3.houseRow(ctx, t, GY, 1));
  K.view(ctx, c, 1, () => {
    ctx.fillStyle = lin(ctx, 0, GY, 0, GY + 300, [[0, '#1c2658'], [1, '#080e2c']]); ctx.fillRect(-W, GY, W * 5, 420);
    ctx.fillStyle = rgba(SHEET.haze, .25); ctx.fillRect(-W, GY, W * 5, 3);
    B3.walkers(ctx, t, GY + 4, { n: 18, seed: 5, h: 172, x0: -900, x1: 3900 });
    const d = 50 * (t - tt.gA); K.you(ctx, 640 + d, GY + 4, 186, { pose: 'walk', walk: K.walkPhase(d, 186), dir: 1, view: 'side', look: .15, light: -1 });
  });
  // FOR EVERYONE, NOT JUST THE RICH ("EVERYONE" gold)
  const u1 = span(t, tt.w6 - .05, tt.w6 + .45), u2 = span(t, tt.notJust - .08, tt.notJust + .4), out = 1 - span(t, tt.n1 - 1.4, tt.n1 - .8);
  const a = 'FOR ', b = 'EVERYONE,', sz = 46, wa = capsW(a, sz, .2), wb = capsW(b, sz, .2), x0 = 960 - (wa + wb) / 2, y = 176;
  if (out > 0) { ctx.save(); ctx.globalAlpha *= out;
    caps(ctx, a, x0, y, u1, { size: sz, col: P.cream, spacing: .2 }); caps(ctx, b, x0 + wa, y, u1, { size: sz, col: KG, spacing: .2 });
    caps(ctx, 'NOT JUST THE RICH', 960, y + 62, u2, { size: 34, col: P.cream, align: 'center', spacing: .22 });
    ctx.restore(); }
}
// the lit window the portal flies into (chosen once: the lit window nearest the screen centre at the portal time)
function pickWindow(tt) {
  const c = camG(tt.n1 - 1.7, tt); let best = null, bd = 1e9;
  B3.HOUSES.forEach((hs, i) => B3.houseWins(i, GY).forEach((wnd) => {
    if (!wnd[4]) return; const [sx, sy] = K.viewPt(c, .8, wnd[0] + wnd[2] / 2, wnd[1] + wnd[3] / 2), d = Math.hypot(sx - 1040, sy - 470);
    if (d < bd) { bd = d; best = wnd; }
  }));
  return best;
}

// ================================================================ H: your desk tonight (from above): write the hours down
const TAB = [470, 520, 470, 330], NB = [1250, 510, 820, 560];
const ENTRIES = [['Mon · 1.5 h', 1.5], ['Wed · 2 h', 2], ['Thu · 1 h', 1]];
const entryPos = (i) => [NB[0] - NB[2] / 2 + 46, NB[1] - NB[3] / 2 + 160 + i * 84];    // baseline start of entry i (left page)
const BLOCK_H = [1300, 300];                                                              // where the 4.5 h block stacks (right page, top)
function penPath(t, tt) {   // the nib: writes entry i in [w0, w1]; returns { tip, i, k (0..1 along the entry), down (pen on paper) }
  for (let i = 0; i < 3; i++) {
    // each entry is written in .38 s; between two entries the nib travels back to the next line start in .14 s (an instant jump was a POP)
    const w0 = tt.write + i * .52 - .05, w1 = w0 + .38, [ex, ey] = entryPos(i), len = measure(ENTRIES[i][0], 46, true) + 4;
    if (t < w1) { const k = clamp((t - w0) / (w1 - w0)), wig = Math.sin(t * 44) * 4 * (k > 0 && k < 1 ? 1 : 0);
      const pre = i === 0 ? sineIO(span(t, tt.write - .75, w0)) : sineIO(span(t, w0 - .14, w0)), from = i === 0 ? [ex + 380, ey + 200] : [entryPos(i - 1)[0] + measure(ENTRIES[i - 1][0], 46, true) + 4, entryPos(i - 1)[1] - 12];
      const tip = k > 0 ? [ex + len * sineIO(k), ey - 12 + wig] : [lerp(from[0], ex, pre), lerp(from[1], ey - 12, pre) - 30 * Math.sin(Math.PI * pre)];
      return { tip, i, k, down: k > 0 && k < 1 }; }
  }
  const last = entryPos(2), away = sineIO(span(t, tt.write + 1.6, tt.write + 2.5));
  return { tip: [lerp(last[0] + measure(ENTRIES[2][0], 46, true) + 4, 1700, away), lerp(last[1] - 12, 1000, away)], i: 3, k: 1, down: false };
}
function drawH(ctx, t, s, tt, hidePanBlock) {
  const z = 1 + .035 * sineIO(span(t, tt.n1, tt.n3));
  ctx.save(); B3.zoomAt(ctx, z, 1000, 520);
  B3.deskNight(ctx, t, { pool: [1080, 480, 950] });
  const disc = B3.tablet(ctx, t, TAB[0], TAB[1], TAB[2], TAB[3], { rot: -.06, think: .3 + .5 * pulse(t, tt.saves - .1, .8) });
  B3.notebook(ctx, t, NB[0], NB[1], NB[2], NB[3], { rot: 0, head: 'HOURS A.I. SAVED ME' });
  // an hour lifts off the screen (saves you time) and flies to the page, where it becomes ink
  const fl = span(t, tt.saves - .05, tt.saves + .95);
  if (fl > 0 && fl < 1) {
    const e = sineIO(fl), [ex, ey] = entryPos(0), p = [lerp(disc[0], ex + 30, e), lerp(disc[1] - 30, ey - 30, e) - 220 * Math.sin(Math.PI * e)], sh = 1 - smooth(span(fl, .78, 1));
    K.hourBlock(ctx, p[0] - 45 * sh, p[1] - 22 * sh, 90 * sh, 44 * sh, { glow: .8, label: sh > .7 ? '1 H' : '' });
  }
  // the written entries (revealed behind the nib), then each sends its hours up as a block (N.02): they stack into one
  const pp = penPath(t, tt);
  ENTRIES.forEach(([txt, hrs], i) => {
    const [ex, ey] = entryPos(i), len = measure(txt, 46, true) + 8, rv = i < pp.i ? 1 : i === pp.i ? sineIO(pp.k) : 0; if (rv <= 0) return;
    ctx.save(); ctx.beginPath(); ctx.rect(ex - 6, ey - 60, len * rv + 6, 90); ctx.clip(); T(ctx, txt, ex, ey, { size: 46, serif: true, col: PAPER.ink }); ctx.restore();
    const gl = pulse(t, tt.show - .25 + i * .12, .7); if (gl > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(GOLD.lit, .18 * gl); ctx.fillRect(ex - 10, ey - 46, len + 20, 60); ctx.restore(); }
  });
  // the blocks (one per entry, width ∝ hours) rise and stack end to end into 4.5 h
  const UNIT = 64;
  let acc = 0; const stackX0 = BLOCK_H[0] - 4.5 * UNIT / 2, gather = span(t, tt.show + .35, tt.show + 1.1);
  ENTRIES.forEach(([txt, hrs], i) => {
    const ru = span(t, tt.show - .05 + i * .12, tt.show + .45 + i * .12); if (ru <= 0 || hidePanBlock(t)) { acc += hrs; return; }
    const [ex, ey] = entryPos(i), len = measure(txt, 46, true), from = [ex + len + 26, ey - 40], to = [stackX0 + acc * UNIT, BLOCK_H[1]], g = quartIO(gather);
    const x = lerp(from[0], to[0], g), y = lerp(from[1] - 26 * expoOut(ru), to[1], g) - 60 * Math.sin(Math.PI * g);
    K.hourBlock(ctx, x, y, hrs * UNIT * expoOut(ru) - 4, 46, { glow: .5, label: g < .5 ? `${hrs} H` : '' });
    acc += hrs;
  });
  const merged = smooth(span(t, tt.show + 1.0, tt.show + 1.3));
  if (merged > 0 && !hidePanBlock(t)) K.hourBlock(ctx, stackX0, BLOCK_H[1], 4.5 * UNIT, 46, { glow: .8 * merged, label: '4.5 H', a: merged });
  // your hand with the pen
  const tip = pp.tip, ang = .78, hin = span(t, tt.write - 1.0, tt.write - .45) * (1 - span(t, tt.write + 2.0, tt.write + 2.6));
  if (hin > 0) {
    const off = (1 - sineIO(hin)) * 500, nib = [tip[0] + off, tip[1] + off * .7 - (pp.down ? 0 : 10)], ha = ang + Math.PI - .12, ho = { pose: 'point', curl: .35 };
    const grip = [nib[0] + Math.cos(ang) * 62, nib[1] + Math.sin(ang) * 62], wq = B3.wristFor(grip, ha, 74, ho);
    B3.pen(ctx, nib[0], nib[1], ang, 250, t);
    B3.sleeve(ctx, wq[0], wq[1], ha, 74, t, { ...ho, light: .8 });
  }
  ctx.restore();
  // SHOW → NEGOTIATE (above the notebook)
  const su = span(t, tt.show - .1, tt.show + .35), nu = span(t, tt.nego - .12, tt.nego + .35);
  if (su > 0) { const a1 = 'SHOW', a2 = '  →  NEGOTIATE', w1 = capsW(a1, 36, .24), w2 = capsW(a2, 36, .24), x0 = 1250 - (w1 + w2 * smooth(nu)) / 2;
    caps(ctx, a1, x0, 196, su, { size: 36, col: P.cream, spacing: .24 }); caps(ctx, a2, x0 + w1, 196, nu, { size: 36, col: KG, spacing: .24 }); }
}

// ================================================================ I: the A.I. agreement (side view: you + two colleagues, a manager)
const DESK = { x0: 860, x1: 1500, top: 690 }, IGY = 860;
const I_BLOCK = [1010, DESK.top - 30];                                    // the 4.5 h block lies on the desk here (the pan carrier lands on it)
function officeBg(ctx, t) {
  ctx.fillStyle = lin(ctx, 0, 0, 0, IGY, [[0, '#141d50'], [.7, '#1c2560'], [1, '#202460']]); ctx.fillRect(-W, -H, W * 3, H * 3);
  ctx.fillStyle = '#0b1440'; ctx.fillRect(140, 150, 1640, 300);                                          // the window band: the city tonight
  const r = K.prng(71); for (let i = 0; i < 26; i++) { const x = 150 + i * 64 + r() * 20, h = 50 + r() * 120; ctx.fillStyle = '#111d56'; ctx.fillRect(x, 450 - h, 50, h);
    for (let j = 0; j < 3; j++) if (r() < .35) { ctx.fillStyle = rgba(WIN.lit, .35 + .15 * Math.sin(t * .5 + i + j)); ctx.fillRect(x + 8 + r() * 30, 450 - h + 10 + r() * (h - 20), 5, 6); } }
  ctx.fillStyle = '#0f1744'; for (let i = 0; i <= 8; i++) ctx.fillRect(140 + i * 205 - 4, 150, 8, 300); ctx.fillRect(130, 444, 1660, 16);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, 120, 0, IGY, [[0, rgba(WIN.lit, .22)], [1, rgba(WIN.lit, .04)]]);
  ctx.beginPath(); ctx.moveTo(1150, 120); ctx.lineTo(1210, 120); ctx.lineTo(1560, IGY); ctx.lineTo(800, IGY); ctx.fill(); ctx.restore();
  ctx.fillStyle = '#0c1030'; ctx.fillRect(1179, -40, 2, 140); ctx.fillStyle = '#121636'; ctx.beginPath(); ctx.moveTo(1130, 122); ctx.lineTo(1160, 98); ctx.lineTo(1200, 98); ctx.lineTo(1230, 122); ctx.closePath(); ctx.fill(); halo(ctx, 1180, 122, 90, .6, WIN.lit, WIN.core);
  ctx.fillStyle = '#121236'; ctx.fillRect(-W, IGY, W * 3, H); ctx.fillStyle = rgba('#000000', .25); ctx.fillRect(-W, IGY, W * 3, 6);
}
function agreementCard(ctx, t, x, y, w, o = {}) {   // the sheet facing us: A.I. AGREEMENT, clauses, three signatures; (x, y) = centre
  const h = w * 1.3, a = o.a ?? 1; if (a <= 0 || w < 2) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot ?? 0);
  ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.roundRect(-w / 2 + w * .03, -h / 2 + w * .05, w, h, w * .03); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, -h / 2, 0, h / 2, [[0, PAPER.lit], [.8, PAPER.body], [1, PAPER.edge]]); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, w * .03); ctx.fill();
  caps(ctx, 'A.I. AGREEMENT', 0, -h / 2 + w * .16, 1, { size: w * .075, col: PAPER.ink, align: 'center', spacing: .14 });
  ctx.fillStyle = rgba(PAPER.ink, .55); ctx.fillRect(-w * .4, -h / 2 + w * .22, w * .8, Math.max(1, w * .008));
  ctx.fillStyle = rgba(PAPER.ink2, .45); for (let i = 0; i < 6; i++) ctx.fillRect(-w * .4, -h / 2 + w * (.32 + i * .1), w * (.8 - (i % 3) * .14), Math.max(1.5, w * .02));
  ctx.strokeStyle = rgba(PAPER.ink, .6); ctx.lineWidth = Math.max(1, w * .008); ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) { const sx = -w * .38 + i * w * .27, sy = h / 2 - w * .16; ctx.beginPath(); ctx.moveTo(sx, sy); for (let k = 1; k <= 8; k++) ctx.lineTo(sx + k * w * .025, sy - Math.sin(k * 1.9 + i) * w * .03); ctx.stroke(); ctx.fillStyle = rgba(PAPER.ink2, .4); ctx.fillRect(sx, sy + w * .03, w * .22, Math.max(1, w * .005)); }
  ctx.restore();
}
function drawI(ctx, t, s, tt, hideBlock) {
  const lift = sineIO(span(t, tt.hymer - .25, tt.hymer + .55)), push = trap(span(t, tt.n4 - .15, tt.n4 + 1.25), .3);
  const zc = 1 + .05 * sineIO(span(t, tt.iA, tt.n4)), card0 = [1440, 520];
  ctx.save(); B3.zoomAt(ctx, zc * lerp(1, 1.5, push), lerp(1000, card0[0], push), lerp(560, card0[1], push));
  officeBg(ctx, t);
  // the desk, the 4.5 h block on it
  ctx.fillStyle = '#5a3c26'; ctx.fillRect(DESK.x0, DESK.top, DESK.x1 - DESK.x0, 18); ctx.fillStyle = '#24170f'; ctx.fillRect(DESK.x0 + 20, DESK.top + 18, 16, IGY - DESK.top - 18); ctx.fillRect(DESK.x1 - 36, DESK.top + 18, 16, IGY - DESK.top - 18);
  ctx.fillStyle = rgba(WIN.lit, .25); ctx.fillRect(DESK.x0, DESK.top, DESK.x1 - DESK.x0, 3);
  if (!hideBlock(t)) K.hourBlock(ctx, I_BLOCK[0] - 72, I_BLOCK[1], 144, 30, { glow: .4, label: '4.5 H' });
  // people: two colleagues and you (left, facing right), the manager (right, facing left)
  const give = sineIO(span(t, tt.agreement - .45, tt.agreement + .45));
  K.person(ctx, 420, IGY, 318, { pose: 'stand', dir: 1, look: .08, light: 1, long: true });
  K.person(ctx, 545, IGY, 326, { pose: 'stand', dir: 1, look: .1, light: 1, armR: [.35 + .2 * give, .5] });
  K.you(ctx, 690, IGY, 336, { dir: 1, view: 'side', look: .1, armR: [lerp(.6, 1.45, give) - .5 * span(t, tt.agreement + .5, tt.agreement + 1), lerp(.9, 1.6, give)], lean: .03 * give });
  K.person(ctx, 1640, IGY, 330, { pose: 'stand', dir: -1, look: .05 + .15 * lift, light: -1, armR: [lerp(.3, 1.5, lift), lerp(.3, 1.9, lift)] });
  // the sheet: from your hand across the desk (flat), then the manager lifts it and turns it towards us
  if (lift <= 0) { const px = lerp(812, 1470, give), py = 560 - 40 * Math.sin(Math.PI * give) + 8 * span(give, .8, 1); agreementCard(ctx, t, px, py, 86, { rot: lerp(-.08, .05, give) }); }
  ctx.restore();
  // the lifted card in screen space: from the manager's hands to the centre of the frame (N.04), the scene dims behind it
  if (lift > 0) {
    const cA = [lerp(1470, card0[0], lift), lerp(568, card0[1], lift)], c0 = B3.zp(cA, zc * lerp(1, 1.5, push), lerp(1000, card0[0], push), lerp(560, card0[1], push)), cw = lerp(lerp(86, 150, lift) * zc, 400, push);
    const cx = lerp(c0[0], 960, push), cy = lerp(c0[1], 470, push);
    if (push > 0) { ctx.fillStyle = rgba(NIGHT.a, .55 * push); ctx.fillRect(-60, -60, W + 120, H + 120); }
    // the machine (right) and its beams, stopped by the shield
    const sh = span(t, tt.n4 + .05, tt.n4 + .75), mA = span(t, tt.n4 + .4, tt.n4 + 1.1);
    const mx = 1560 + drift(t, 8, 2), my = 300 + drift(t, 6, 5), dome = [cx, cy + cw * .65 + 30, cw * .85, cw * 1.5];
    const hitAt = (ang) => [dome[0] + Math.cos(ang) * dome[2], dome[1] - Math.sin(ang) * dome[3] * expoOut(sh)];
    const beam = (tb, ang, wide) => { const u = span(t, tb - .1, tb + .3), out = 1 - span(t, tb + 1.6, tb + 2.2); if (u <= 0 || out <= 0) return 0; const hp = hitAt(ang), e = expoOut(u);
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha *= out; const ex = lerp(mx, hp[0], e), ey = lerp(my, hp[1], e);
      if (wide) { ctx.fillStyle = lin(ctx, mx, my, ex, ey, [[0, rgba(CYAN.body, .45)], [1, rgba(CYAN.body, .12)]]); ctx.beginPath(); ctx.moveTo(mx, my - 10); ctx.lineTo(ex, ey - 46); ctx.lineTo(ex, ey + 46); ctx.lineTo(mx, my + 10); ctx.fill(); }
      else { ctx.strokeStyle = rgba(CYAN.body, .8); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(mx, my); ctx.lineTo(ex, ey); ctx.stroke(); }
      ctx.restore(); return e >= .99 ? out : 0; };
    const h1 = beam(tt.watching, .62, true), h2 = beam(tt.deciding, .35, false);
    K.machine(ctx, mx, my, 54 * mA, t, { a: mA, think: .5 });
    agreementCard(ctx, t, cx, cy, cw, { rot: lerp(.05, 0, lift) * (1 - push) });
    B3.glassShield(ctx, t, dome[0], dome[1], dome[2], dome[3], sh, { hit: h2 > 0 ? [...hitAt(.35), h2] : h1 > 0 ? [...hitAt(.62), h1] : null });
    // NOT WATCHED · NOT DECIDED ABOUT · WITHOUT YOUR SAY (left column)
    const l1 = span(t, tt.watching + .05, tt.watching + .5), l2 = span(t, tt.deciding + .05, tt.deciding + .5), l3 = span(t, tt.wsay - .05, tt.wsay + .4);
    caps(ctx, 'NOT WATCHED', 150, 380, l1, { size: 36, col: P.cream, spacing: .2 });
    caps(ctx, 'NOT DECIDED ABOUT', 150, 448, l2, { size: 36, col: P.cream, spacing: .2 });
    caps(ctx, 'WITHOUT YOUR SAY', 150, 516, l3, { size: 36, col: KG, spacing: .2 });
  }
  // ASK FOR AN A.I. AGREEMENT · LIKE HYMER'S (sink when the card comes to us)
  const out = 1 - span(t, tt.n4 - .2, tt.n4 + .3);
  if (out > 0) { ctx.save(); ctx.globalAlpha *= out;
    caps(ctx, 'ASK FOR AN A.I. AGREEMENT', 960, 236, span(t, tt.n3 + .35, tt.n3 + .85), { size: 40, col: P.cream, align: 'center', spacing: .22 });
    caps(ctx, "LIKE HYMER'S", 960, 284, span(t, tt.hymer - .05, tt.hymer + .4), { size: 26, col: GOLD.lit, align: 'center', spacing: .22 });
    ctx.restore(); }
  K.source(ctx, 'SOURCE: HYMER GROUP · GROUP WORKS AGREEMENT ON A.I. · 2025', span(t, tt.hymer, tt.hymer + .5) * (1 - span(t, tt.wsay + 1, tt.wsay + 1.5)));
}

// ================================================================ J: the evening class + your age line
const AGE = { y: 196, x: (a) => 390 + (a - 45) * 63 };
function drawJ(ctx, t, s, tt) {
  const z = 1 + .04 * sineIO(span(t, tt.jA, tt.n7));
  ctx.save(); B3.zoomAt(ctx, z, 960, 620);
  B3.classRoom(ctx, t, { gy: 860, h: 300, x0: 780, off: 210, lampY: 330, learn: span(t, tt.f55 - .35, tt.f55 + .7), point: span(t, tt.n5 + .2, tt.n5 + .8) });
  ctx.restore();
  // the age line (screen space, top): 45 … 65, a mark at 55, the training employers pay for, your dot
  const ly = AGE.y, inU = span(t, tt.jA + .3, tt.jA + 1.1), e = sineIO(inU);
  if (e <= 0) return;
  ctx.fillStyle = rgba('#0a0f30', .55 * e); ctx.beginPath(); ctx.roundRect(AGE.x(43.4), ly - 92, AGE.x(66.6) - AGE.x(43.4), 168, 16); ctx.fill();
  ctx.fillStyle = rgba(P.cream, .9); ctx.fillRect(AGE.x(45), ly - 1.5, (AGE.x(65) - AGE.x(45)) * e, 3);
  caps(ctx, 'AGE', AGE.x(45) - 24, ly + 8, inU, { size: 20, col: INK.sub, align: 'right', spacing: .16 });
  for (let a = 45; a <= 65; a += 5) { const k = span(e, (a - 45) / 25 - .05, (a - 45) / 25 + .1); if (k <= 0) continue; ctx.fillStyle = rgba(P.cream, .7 * k); ctx.fillRect(AGE.x(a) - 1, ly - 8, 2, 16); if (a !== 55) caps(ctx, String(a), AGE.x(a), ly + 40, k, { size: 20, col: INK.sub, align: 'center', spacing: .1 }); }
  // the training employers pay for: a band above the line, 45 → 65; behind 55 it drops away (N.06)
  const bu = sineIO(span(t, tt.employers - .1, tt.invest + .3)), drop = span(t, tt.dropped - .15, tt.dropped + .95);
  if (bu > 0) {
    const bx0 = AGE.x(45), bxm = AGE.x(55), bx1 = AGE.x(65), by = ly - 22, xb = lerp(bx0, bx1, bu);
    ctx.fillStyle = rgba(STEEL.base, .75); ctx.fillRect(bx0, by - 6, Math.min(xb, bxm) - bx0, 12);
    if (xb > bxm) { const d = expoIn(drop); ctx.save(); ctx.translate(bxm, by); ctx.rotate(.55 * d); ctx.globalAlpha *= 1 - smooth(span(drop, .55, 1)); ctx.fillStyle = rgba(STEEL.base, .75); ctx.fillRect(0, -6 + 140 * d, xb - bxm, 12); ctx.restore(); }
    caps(ctx, 'TRAINING PAID BY EMPLOYERS', bx0, by - 22, span(bu, .2, .8), { size: 18, col: STEEL.lit, spacing: .16 });
  }
  // the 55 mark
  const m = span(t, tt.f55 - .1, tt.f55 + .35);
  if (m > 0) { const mx = AGE.x(55), k = expoOut(m); ctx.fillStyle = KG; ctx.fillRect(mx - 2, ly - 52 * k, 4, 70 * k); halo(ctx, mx, ly - 20, 60, .45 * m, KG, GOLD.core); big(ctx, [['55', .9]], mx, ly + 52, 40, m, { align: 'center' }); }
  // your dot: well before 55, it moves on while you learn; after the drop it goes on past 55 on its own line (you have your new skill)
  const age = lerp(50.2, 52.6, sineIO(span(t, tt.n5, tt.invest))) + 3.6 * sineIO(span(t, tt.dropped + .3, tt.need + .6));
  const dx = AGE.x(age), lu = span(t, tt.n5 - .1, tt.n5 + .35);
  if (lu > 0) {
    const own = span(t, tt.dropped + .2, tt.dropped + .8);
    if (own > 0) { ctx.fillStyle = rgba(KG, .9); ctx.fillRect(AGE.x(50.2), ly - 3, dx - AGE.x(50.2), 6); }
    const r = 13 * (1 + .3 * pulse(t, tt.skill - .1, .6));
    halo(ctx, dx, ly, 50, .5 * lu, KG, GOLD.core); ctx.fillStyle = KG; ctx.beginPath(); ctx.arc(dx, ly, r * expoOut(lu), 0, 7); ctx.fill(); ctx.strokeStyle = rgba(P.night0, .8); ctx.lineWidth = 2; ctx.stroke();
    caps(ctx, 'YOU', dx, ly - 26, lu, { size: 18, col: KG, align: 'center', spacing: .16 });
    const sk = span(t, tt.skill - .05, tt.skill + .4) * (1 - span(t, tt.employers - .3, tt.employers));
    caps(ctx, 'NEXT SKILL', dx, ly + 40, sk, { size: 18, col: P.cream, align: 'center', spacing: .16 });
  }
  caps(ctx, 'NOT DROPPED FROM TRAINING', 960, 330, span(t, tt.dropped - .05, tt.dropped + .4), { size: 36, col: P.cream, align: 'center', spacing: .22 });
}

// ================================================================ K: the town hall: ask for their plan
const CARD = { x: 960, y: 352, w: 300 };
// the push on "2050" brings the card to (960, 575) on screen: its top stays below the caps line at y 126
function camK(t, tt) { const p = trap(span(t, tt.y2050 - .3, tt.without + .6), .3); return { z: lerp(1 + .05 * sineIO(span(t, tt.kA, tt.y2050)), 1.3, p), fx: lerp(960, CARD.x, p), fy: lerp(560, CARD.y, p), sx: 960, sy: lerp(560, 575, p) }; }
const camApply = (ctx, c) => { ctx.translate(c.sx, c.sy); ctx.scale(c.z, c.z); ctx.translate(-c.fx, -c.fy); };
const cardRectK = (t, tt) => { const c = camK(t, tt), g = K.sheetGeom(CARD.x, CARD.y, CARD.w); return [c.sx + (g.x0 - c.fx) * c.z, c.sy + (g.y0 - c.fy) * c.z, g.w * c.z, g.h * c.z]; };
function drawK(ctx, t, s, tt) {
  const c = camK(t, tt);
  ctx.save(); camApply(ctx, c);
  // the hall: tall night windows, a low stage on the right with a lectern and the candidate under a light
  ctx.fillStyle = lin(ctx, 0, 0, 0, 900, [[0, '#121a4c'], [1, '#1e2462']]); ctx.fillRect(-W, -H, W * 3, H * 3);
  for (let i = 0; i < 4; i++) { const wx = 120 + i * 260; ctx.fillStyle = '#0b1442'; ctx.beginPath(); ctx.roundRect(wx, 150, 170, 420, [85, 85, 0, 0]); ctx.fill(); K.stars(ctx, 51 + i, 9, t, [wx + 14, 170, 142, 360], .55); }
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, 0, 0, 640, [[0, rgba(WIN.lit, .26)], [1, rgba(WIN.lit, .05)]]); ctx.beginPath(); ctx.moveTo(1420, -40); ctx.lineTo(1500, -40); ctx.lineTo(1760, 620); ctx.lineTo(1160, 620); ctx.fill(); ctx.restore();
  ctx.fillStyle = '#2a2050'; ctx.fillRect(1100, 620, 900, 40); ctx.fillStyle = '#171438'; ctx.fillRect(1100, 660, 900, 300); ctx.fillStyle = rgba(WIN.lit, .3); ctx.fillRect(1100, 620, 900, 3);
  const talk = Math.sin(t * 2.2) * .5 + .5;
  K.person(ctx, 1500, 622, 300, { pose: 'stand', dir: -1, look: .1, light: 1, armR: [.5 + .35 * talk * span(t, tt.plan, tt.plan + .5), .8] });
  ctx.fillStyle = '#3a2c3c'; ctx.beginPath(); ctx.moveTo(1380, 622); ctx.lineTo(1392, 470); ctx.lineTo(1462, 470); ctx.lineTo(1474, 622); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#4e3a40'; ctx.fillRect(1380, 462, 96, 12);
  // the audience: two rows of seated backs; you stand in the back row and ask (arm up on "ask")
  const ask = sineIO(span(t, tt.askAny - .3, tt.askAny + .35)) * (1 - .35 * sineIO(span(t, tt.plan + .3, tt.plan + 1)));
  for (let i = 0; i < 9; i++) if (i !== 3) K.seatedBack(ctx, 190 + i * 178 + (i % 2) * 20, 760, 118, t, { lean: .02 * Math.sin(i * 2.3), rim: mixHex(P.blue0, WIN.lit, .3) });
  K.you(ctx, 735, 846, 340, { view: 'back', dir: 1, look: .3, armR: [lerp(.2, 2.55, ask), lerp(.1, 2.7, ask)], back: .9 });
  for (let i = 0; i < 9; i++) K.seatedBack(ctx, 110 + i * 214, 900, 150, t, { lean: .02 * Math.sin(i * 1.7 + 1), rim: mixHex(P.blue0, WIN.lit, .3) });
  // THEIR PLAN? (fields light on hours · retraining · a floor)
  const cu = span(t, tt.plan - .2, tt.plan + .45), f = [span(t, tt.hrs - .1, tt.hrs + .3), span(t, tt.retr - .1, tt.retr + .3), span(t, tt.afloor - .1, tt.afloor + .3)];
  B3.planCard(ctx, t, CARD.x, CARD.y, CARD.w, { u: cu, f, glow: smooth(span(t, tt.y2050, tt.without + .4)) });
  ctx.restore();
  caps(ctx, 'ASK FOR THEIR PLAN', 960, 126, span(t, tt.plan - .1, tt.plan + .4) * (1 - span(t, tt.y2050 - .3, tt.y2050 + .2)), { size: 36, col: P.cream, align: 'center', spacing: .24 });
  caps(ctx, "SO 2050 ISN'T DECIDED WITHOUT YOU", 960, 126, span(t, tt.y2050 + .1, tt.y2050 + .6), { size: 30, col: P.cream, align: 'center', spacing: .22 });
}

export default async function c09(Tm, R) {
  const G = (ph, after) => Tm.G(ph, 0, after);
  const tt = {};
  tt.fifties = G('fifties', R['P.07'] - .3); tt.fA = tt.fifties + 1.65 + .14;                   // c08's receipt has turned into the line by then
  tt.w1 = R['W.01']; tt.shrink = G('shrinking', tt.w1); tt.y27 = G('twenty twenty-seven', tt.w1); tt.y27b = G('twenty-seven', tt.y27); tt.reaches = G('reaches', tt.y27);
  tt.forty = G('forty hours', tt.reaches); tt.h40 = G('hours', tt.forty); tt.y30 = G('twenty thirty', tt.forty);
  tt.one = R['W.02']; tt.path = G('possible path', tt.one); tt.y35 = G('twenty thirty-five', tt.one); tt.t32 = G('thirty-two hours', tt.y35); tt.paid = G('paid retraining', tt.t32);
  tt.y40 = G('twenty forty', R['W.03'] - .2); tt.shorter = G('shorter week', tt.y40); tt.aiE = G('A.I. enters', tt.shorter); tt.agree = G('an agreement', tt.aiE);
  tt.y50 = G('twenty fifty', R['W.04'] - .2); tt.floor = G('a floor for', tt.y50);
  tt.then = R['W.05']; tt.choice = G('your choice', tt.then);
  tt.w6 = R['W.06']; tt.notJust = G('not just the rich', tt.w6); tt.gA = tt.w6 - .25;
  tt.n1 = R['N.01']; tt.saves = G('saves you time', tt.n1); tt.write = G('write it down', tt.saves);
  tt.n2 = R['N.02']; tt.show = G('show are', tt.n2); tt.nego = G('negotiate', tt.show);
  tt.n3 = R['N.03']; tt.iA = tt.n3 - .35; tt.agreement = G('agreement at work', tt.n3); tt.hymer = G("like Hymer's", tt.agreement);
  tt.n4 = R['N.04']; tt.watching = G('watching you', tt.n4); tt.deciding = G('deciding about', tt.watching); tt.wsay = G('without your say', tt.deciding);
  tt.n5 = R['N.05']; tt.jA = tt.n5 - .4; tt.skill = G('next skill', tt.n5); tt.f55 = G('fifty-five', tt.skill); tt.employers = G('employers still', tt.f55); tt.invest = G('invest in', tt.employers);
  tt.n6 = R['N.06']; tt.dropped = G('dropped from', tt.n6); tt.need = G('need it', tt.dropped);
  tt.n7 = R['N.07']; tt.kA = tt.n7 - .35; tt.askAny = G('ask anyone', tt.n7); tt.plan = G('their plan', tt.askAny); tt.hrs = G('hours', tt.plan); tt.retr = G('retraining and', tt.hrs);
  tt.afloor = G('a floor so', tt.retr); tt.y2050 = G('twenty fifty isn', tt.afloor); tt.without = G('without you', tt.y2050);
  tt.e1 = R['E.01'];
  tt.gWin = null; tt.gWin = pickWindow(tt);
  // pans between the steps (H → I → J → K): B3.calmPan (trapEase .25) over 1.8 s, each laid into the pause of the VO before its row (K.panFn's
  // 1 s quartIO was a whip: smooth.py 25-28); the moving block / strip is drawn by the carrier while a pan runs
  const PHI = { lead: .7, dur: 1.8 }, PIJ = { lead: .5, dur: 1.8 }, PJK = { lead: .6, dur: 1.8 }, pw = (a, p) => [a - p.lead, a - p.lead + p.dur];
  const panHI = pw(tt.iA, PHI), panIJ = pw(tt.jA, PIJ), panJK = pw(tt.kA, PJK);
  const inWin = (t, w) => t >= w[0] && t < w[1];
  const stripCarrier = (n, w) => (ctx, u) => strip(ctx, n, 1, sineIO(clamp((u - .2) / .6)));
  const blockCarrier = (ctx, u) => {   // the 4.5 h block glides from the notebook (H) onto the desk (I) while the camera pans
    const e = sineIO(u), zH = 1 + .035, a = B3.zp([BLOCK_H[0] - 4.5 * 32, BLOCK_H[1]], zH, 1000, 520), b = [I_BLOCK[0] - 72, I_BLOCK[1]];
    const x = lerp(a[0], b[0], e), y = lerp(a[1], b[1], e) - 120 * Math.sin(Math.PI * e), w = lerp(4.5 * 64 * zH, 144, e), h = lerp(46 * zH, 30, e);
    K.hourBlock(ctx, x, y, w, h, { glow: .6, label: '4.5 H' }); strip(ctx, 2, 1, sineIO(clamp((u - .2) / .6)));
  };
  const SUNRECT = (() => { const g = B3.sunGeom10(); return [g.x0, g.y0, g.w, g.h]; })();
  const F = { id: 'W.01', pre: R['W.01'] - tt.fA, draw: (ctx, t, s) => drawF(ctx, t, s, tt),
    out: { k: 'fn', lead: .35, dur: 1.15, fn: K.revealFn((t) => boxRect(t, tt), { pushA: 1.04, radius: 14, edge: GOLD.core }) } };
  const Gs = { id: 'W.06', pre: R['W.06'] - tt.gA, draw: (ctx, t, s) => drawG(ctx, t, s, tt),
    out: { k: 'portal', lead: 1.65, dur: 3.35, ease: B3.lateEase(.5), dimA: 1, dimFrom: 0, dimCol: NIGHT.a, fadeTo: .3, win: (t) => { const c = camG(t, tt), w = tt.gWin; return K.viewRect(c, .8, w[0], w[1], w[2], w[3]); } } };
  const Hs = { id: 'N.01', draw: (ctx, t, s) => { drawH(ctx, t, s, tt, (tq) => tq >= panHI[0]); if (!inWin(t, panHI)) strip(ctx, 1, span(t, tt.n1 + .7, tt.n1 + 1.3), 1); },
    out: { k: 'fn', ...PHI, fn: B3.calmPan({ dir: -1, a: .25, carrier: blockCarrier }) } };
  const Is = { id: 'N.03', pre: R['N.03'] - tt.iA, draw: (ctx, t, s) => { drawI(ctx, t, s, tt, (tq) => tq < panHI[1]); if (!inWin(t, panHI) && !inWin(t, panIJ)) strip(ctx, 2, 1, 1); },
    out: { k: 'fn', ...PIJ, fn: B3.calmPan({ dir: -1, a: .25, carrier: stripCarrier(3, panIJ) }) } };
  const Js = { id: 'N.05', pre: R['N.05'] - tt.jA, draw: (ctx, t, s) => { drawJ(ctx, t, s, tt); if (!inWin(t, panIJ) && !inWin(t, panJK)) strip(ctx, 3, 1, 1); },
    out: { k: 'fn', ...PJK, fn: B3.calmPan({ dir: -1, a: .25, carrier: stripCarrier(4, panJK) }) } };
  const Ks = { id: 'N.07', pre: R['N.07'] - tt.kA, draw: (ctx, t, s) => { drawK(ctx, t, s, tt); if (!inWin(t, panJK)) strip(ctx, 4, 1 - span(t, tt.y2050 - .2, tt.y2050 + .4), 1); },
    out: { k: 'fn', lead: .9, dur: 1.7, fn: K.shrinkFn((t) => cardRectK(t, tt), SUNRECT, { fadeFrom: .45, fadeTo: .95, radius: 18 }) } };
  return [F, Gs, Hs, Is, Js, Ks];
}
