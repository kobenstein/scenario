// Film 111 · P1 · Kapitel 1 · 1.01–1.16 (Wende-Anker 1.05/1.15, Mid-Roll 1 nach 1.16) · 1:31–2:30
// Shots (one picture per sentence; transitions = an element of A that becomes a form of B, §13.5a):
//  A '1.01'  1.01 a long row of year pages receding into the dark (dolly back out of the nearest page = your calendar page of H.26)
//            1.02 a farmer (hoe) and a king (crown) turn their pages in sync · 1.03 you at the near end, year labels 1990…2026 run
//            1.04 the cyan disc rises at the far end, its page flickers · 1.05 ANCHOR: above it the machines' light pad builds up
//                                                                                         carrier: PORTAL into the light pad →
//  B '1.06'  1.06 the light sheets turn cream and deal out as five puzzle cards, a bar of 90 day ticks: PEOPLE · 3 MONTHS
//            1.07 the bar becomes the edge of a desk at night (lamp, cold coffee, crumpled paper, the moon arcs again and again)
//            1.08 back on the bar: a cyan sliver of two days · 1.09 the bar's ticks become ruled scoreboard lines, the sliver slides in
//            1.10 the lines stand up as 100 tiny people, a gold season bar above each · 1.11 a cyan marker stops past 97
//            1.12 the sliver and the 90-day bar trade places                          carrier: the bar breaks into tiles (match frame) →
//  D '1.13'  1.13 hour tiles: the disc carries a small stack alone · 1.14 ×10 every year, log pull-back
//                                                                                         carrier: the stack becomes the light pad →
//  F '1.15'  1.15 ANCHOR · WOW: their light pad flips 10 pages while your paper calendar turns 1 · 1.16 your next page curls up, ?
//            → HARD CUT at mid-roll 1 (the page's top edge rhymes with the gold line of 2.01 at y 300)
import * as K from '../lib/f111_kit.mjs';
import * as Q from '../lib/f111_p1.mjs';
import { capsWords } from './p1_hook.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, expoIn, back, big, caps, capsW, label, T, CYAN, PAPER, INK, GOLD, STEEL, measure, rise, lin, rad, prng } = K;
const { bell, at, atE, view, zoomAt } = Q;
export const ROWS = ["1.01", "1.02", "1.03", "1.04", "1.05", "1.06", "1.07", "1.08", "1.09", "1.10", "1.11", "1.12", "1.13", "1.14", "1.15", "1.16"];
export const RHYME_Y = 300, RHYME_X = [600, 1320];   // MR1: the page edge at the end of 1.16 = the gold line at the start of 2.01

// ---------------------------------------------------------------- the year row (perspective): page i at depth 1 + i * DZ toward VP
const VP = [470, 396], FR = [1230, 520], PW = 250, PH = 312, DZ = .95, NP = 48;
const pageAt = (i) => { const s = 1 / (1 + i * DZ); return { s, x: VP[0] + (FR[0] - VP[0]) * s, y: VP[1] + (FR[1] - VP[1]) * s, w: PW * s, h: PH * s }; };
function yearPage(ctx, g, fog, o = {}) {
  const { x, y, w, h } = g; if (w < 1.2) return;
  ctx.fillStyle = rgba('#03050f', .35 * (1 - fog)); ctx.fillRect(x - w / 2 + w * .04, y - h / 2 + h * .05, w, h);
  ctx.fillStyle = mixHex(mixHex(PAPER.lit, PAPER.body, .4), '#1a2552', fog); ctx.beginPath(); ctx.roundRect(x - w / 2, y - h / 2, w, h, Math.max(1, w * .02)); ctx.fill();
  if (w > 18) { ctx.fillStyle = rgba(PAPER.ink2, .35 * (1 - fog)); for (let k = 0; k < 4; k++) ctx.fillRect(x - w * .32, y - h * .18 + k * h * .14, w * (k % 2 ? .4 : .64), Math.max(1, h * .012)); }
  if (o.flip > 0 && o.flip < 1) { const k = Math.cos(Math.PI * quartIO(o.flip)); ctx.save(); ctx.globalAlpha *= Math.sin(Math.PI * o.flip) ** .5;   // fades in/out at both ends (no pop of the full-width overlay, smooth.py 24.12.)
    ctx.fillStyle = mixHex(PAPER.body, PAPER.edge, .5 + .3 * (1 - Math.abs(k))); ctx.beginPath(); ctx.roundRect(x - w / 2, y - h / 2, w * Math.abs(k), h, 2); ctx.fill(); ctx.restore(); }
}
// a held page (farmer / king / you): a cream sheet in front of the figure that turns (scaleX by cos) on u
function heldPage(ctx, x, y, w, h, u, t) {
  const k = Math.cos(Math.PI * quartIO(clamp(u))), sw = 1 + .02 * Math.sin(t * 1.7);
  ctx.save(); ctx.translate(x, y); ctx.rotate(-.05);
  ctx.fillStyle = PAPER.body; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 3); ctx.fill();
  ctx.fillStyle = mixHex(PAPER.lit, PAPER.edge, .5 * (1 - Math.abs(k))); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w * Math.abs(k) * sw, h, 3); ctx.fill();
  ctx.fillStyle = rgba(PAPER.ink2, .4); for (let i = 0; i < 3; i++) ctx.fillRect(-w * .3, -h * .15 + i * h * .16, w * .5 * Math.abs(k), 2);
  ctx.restore();
}
function crown(ctx, x, y, s) { ctx.save(); ctx.fillStyle = GOLD.base; ctx.beginPath(); ctx.moveTo(x - s, y); ctx.lineTo(x - s, y - s * .9); ctx.lineTo(x - s * .5, y - s * .35); ctx.lineTo(x, y - s * 1.1); ctx.lineTo(x + s * .5, y - s * .35); ctx.lineTo(x + s, y - s * .9); ctx.lineTo(x + s, y); ctx.closePath(); ctx.fill(); ctx.fillStyle = GOLD.lit; ctx.fillRect(x - s, y - s * .2, s * 2, s * .2); ctx.restore(); }
function hoe(ctx, x, y, h) { ctx.save(); ctx.strokeStyle = '#3a3a5e'; ctx.lineWidth = h * .022; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - h * .12, y - h * .02); ctx.lineTo(x + h * .08, y - h * 1.02); ctx.stroke();
  ctx.fillStyle = '#4a4a70'; ctx.beginPath(); ctx.moveTo(x + h * .08, y - h * 1.02); ctx.lineTo(x + h * .2, y - h * .98); ctx.lineTo(x + h * .19, y - h * .9); ctx.closePath(); ctx.fill(); ctx.restore(); }

// ---------------------------------------------------------------- puzzle cards, the 90-day bar, the desk, the scoreboard, tiny people
const CARD = { y: 330, w: 150, h: 196, xs: [560, 760, 960, 1160, 1360] }, BAR = { x0: 420, x1: 1500, y: 610, h: 26 }, DAYW = (BAR.x1 - BAR.x0) / 90;
function puzzleCard(ctx, x, y, w, h, k, cyan, t, u = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(u, u);
  ctx.fillStyle = rgba('#03050f', .35); ctx.fillRect(-w / 2 + 6, -h / 2 + 8, w, h);
  ctx.fillStyle = mixHex(PAPER.lit, '#9fe9ff', cyan * .7); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 8); ctx.fill();
  if (cyan > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(CYAN.body, .35 * cyan); ctx.fill(); ctx.restore(); }
  ctx.strokeStyle = rgba(PAPER.ink, .7 * (1 - cyan * .6)); ctx.lineWidth = 2.2; ctx.lineCap = 'round'; ctx.beginPath();
  const s = w * .32;
  if (k === 0) { for (let i = 0; i < 4; i++) { ctx.moveTo(-s + i * s * .66, -s); ctx.lineTo(-s + i * s * .66, s); ctx.moveTo(-s, -s + i * s * .66); ctx.lineTo(s, -s + i * s * .66); } }
  if (k === 1) { ctx.moveTo(0, -s); ctx.lineTo(-s * .7, 0); ctx.moveTo(0, -s); ctx.lineTo(s * .7, 0); ctx.moveTo(-s * .7, 0); ctx.lineTo(-s, s); ctx.moveTo(-s * .7, 0); ctx.lineTo(-s * .3, s); ctx.moveTo(s * .7, 0); ctx.lineTo(s * .4, s); ctx.moveTo(s * .7, 0); ctx.lineTo(s, s); }
  if (k === 2) { const pts = [[-s, s * .6], [-s * .3, -s * .7], [s * .5, -s * .2], [s, s * .8], [-s * .2, s * .3]]; pts.forEach(([a, b], i) => pts.forEach(([c, d], j) => { if (j > i && (i + j) % 2) { ctx.moveTo(a, b); ctx.lineTo(c, d); } })); }
  if (k === 3) { ctx.moveTo(-s, -s); ctx.lineTo(s, -s); ctx.lineTo(s, s); ctx.lineTo(-s * .5, s); ctx.lineTo(-s * .5, -s * .4); ctx.lineTo(s * .5, -s * .4); ctx.lineTo(s * .5, s * .5); }
  if (k === 4) { for (let i = 0; i < 5; i++) { ctx.moveTo(-s, -s + i * s * .5); ctx.lineTo(-s + (i % 2 ? s * 2 : s * 1.3), -s + i * s * .5); } }
  ctx.stroke();
  if (k === 2) { ctx.fillStyle = rgba(PAPER.ink, .75); for (const [a, b] of [[-s, s * .6], [-s * .3, -s * .7], [s * .5, -s * .2], [s, s * .8], [-s * .2, s * .3]]) { ctx.beginPath(); ctx.arc(a, b, 4, 0, 7); ctx.fill(); } }
  ctx.restore();
}
// the 90-day bar: 90 cream ticks drawn left→right with u; o.hh = desk edge thickness growth; o.a
function dayBar(ctx, u, t, o = {}) {
  if (u <= 0) return; const n = Math.round(90 * clamp(u)), y = o.y ?? BAR.y, hh = o.h ?? BAR.h;
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  for (let i = 0; i < n; i++) { const x = BAR.x0 + i * DAYW, wk = i % 7 === 6; ctx.fillStyle = wk ? PAPER.lit : mixHex(PAPER.body, PAPER.edge, .25); ctx.fillRect(x + 1, y - hh / 2, DAYW - 2.4, hh); }
  ctx.restore();
}
function tinyFig(ctx, x, y, h, rot, a, o = {}) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = o.col ?? mixHex(P.ind2, STEEL.base, .45); ctx.beginPath(); ctx.roundRect(-h * .14, -h * .74, h * .28, h * .74, [h * .1, h * .1, h * .03, h * .03]); ctx.fill();
  ctx.beginPath(); ctx.arc(0, -h * .86, h * .12, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(STEEL.lit, .7); ctx.fillRect(h * .07, -h * .72, h * .05, h * .66);
  ctx.restore();
}


// ---------------------------------------------------------------- 1.13–1.14 HOUR TILES: the bar breaks into tiles; the disc carries ten (2×5)
// alone; ×10 every year = cloning with a log pull-back (ten stacks → a block, ten blocks → a tower); the tower folds into the light pad (1.15)
const SL_Y = 668, TB = { x: 960, y: 700 }, PADF = { x: 600, y: 470, w: 300 }, TP = 36, TS = 30, Z1 = 1.5, Z2 = .74, Z3 = .25;
const W1 = 2 * TP, H1 = 5 * TP, G1 = 14, W2 = 5 * W1 + 4 * G1, H2 = 2 * H1 + G1, G2 = 30;
const O2 = Array.from({ length: 10 }, (_, j) => [((j % 5) - 2) * (W1 + G1), -Math.floor(j / 5) * (H1 + G1)]);   // j = 2 is the original stack
const O3 = Array.from({ length: 10 }, (_, m) => [(m % 2) * (W2 + G2), -Math.floor(m / 2) * (H2 + G2)]);       // m = 0 is the original block
const tileXY = (k) => [-TP + (k % 2) * TP + (TP - TS) / 2, -(Math.floor(k / 2) + 1) * TP + (TP - TS) / 2];
const rank2 = O2.map((o, j) => [Math.hypot(o[0], o[1] * 1.3), j]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
const rank3 = O3.map((o, m) => [Math.hypot(o[0], o[1]), m]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
const STK = [8, 17, 26, 35, 44, 53, 62, 71, 80, 87];   // the ten ticks that become the stack
function hourTileAct(ctx, t, s, { t13 }) {
  const t14 = s.r('1.14'), t15 = s.r('1.15');
  const tBig = at(s, '1.13', 'biggest'), tMach = at(s, '1.13', 'machine can'), tAlone = at(s, '1.13', 'alone'), tHours = at(s, '1.13', 'hours'), tPerson = at(s, '1.13', 'person');
  const tEach = at(s, '1.14', 'Each year'), tTen = at(s, '1.14', 'ten times');
  const c1 = sineIO(span(t, tEach + .1, tEach + 1.2)), c2 = sineIO(span(t, tTen - .2, tTen + 1.0));
  const z = Z1 * Math.pow(Z2 / Z1, c1) * Math.pow(Z3 / Z2, c2), shift = -(W2 + G2) / 2 * c2, bx = TB.x, by = TB.y + Math.sin(t * 1.3) * 5;
  const S = (wx, wy) => [bx + (wx + shift) * z, by + wy * z], ts = TS * z;
  const toPad = span(t, t15 - .9, t15 - .05);
  // the disc (the sliver arrives and rounds into it) carries the stack; it melts into the pad at the end
  const dG = expoOut(span(t, t13 + .1, t13 + .75)), dA = span(t, t13 + .08, t13 + .5) * (1 - smooth(toPad)), rD = 40 * Math.pow(z / Z1, .35) * lerp(.3, 1, dG);
  const dcx = lerp(bx, PADF.x, sineIO(toPad)), dcy = lerp(by + rD + 8, PADF.y, sineIO(toPad));
  if (dA > 0) { Q.glowDot(ctx, dcx, dcy - rD, 260 * Math.pow(z / Z1, .4), .3 * dA, CYAN.body, CYAN.core); Q.rings(ctx, dcx, dcy, rD * 1.15, rD * 2.7, 4, t, { col: CYAN.body, a: .32 * dA }); K.machine(ctx, dcx, dcy, rD, t, { pupil: false, think: .5, a: dA }); }
  // the 90 ticks: the bar breaks (centre first) and falls away; ten ticks fly on arcs into the stack on the disc
  for (let i = 0; i < 90; i++) {
    const x0 = BAR.x0 + i * DAYW + 1, w0 = DAYW - 2.4, k = STK.indexOf(i), col0 = i % 7 === 6 ? PAPER.lit : mixHex(PAPER.body, PAPER.edge, .25);
    if (k >= 0) {
      const u = span(t, t13 + .2 + k * .07, t13 + .8 + k * .07); if (u >= 1) continue;
      const e = expoOut(u), [tx, ty] = tileXY(k), [sx, sy] = S(tx, ty), cx0 = x0 + w0 / 2, cy0 = SL_Y, cx1 = sx + ts / 2, cy1 = sy + ts / 2, mx = (cx0 + cx1) / 2, my = Math.min(cy0, cy1) - 170;
      const X = (1 - e) * (1 - e) * cx0 + 2 * (1 - e) * e * mx + e * e * cx1, Y = (1 - e) * (1 - e) * cy0 + 2 * (1 - e) * e * my + e * e * cy1, ww = lerp(w0, ts, e), hh = lerp(BAR.h, ts, e);
      ctx.save(); ctx.translate(X, Y); ctx.rotate((k % 2 ? .7 : -.7) * Math.sin(Math.PI * e)); ctx.fillStyle = mixHex(col0, PAPER.body, e); ctx.fillRect(-ww / 2, -hh / 2, ww, hh); ctx.restore();
    } else {
      const f = t - (t13 - .2 + Math.abs(i - 45) / 45 * .35); if (f > 1.1) continue;
      const fall = f > 0 ? 1100 * f * f : 0, a = 1 - span(f, .3, .85), sq = expoOut(span(f, 0, .3)), ww = lerp(w0, 12, sq), hh = lerp(BAR.h, 12, sq);
      ctx.save(); ctx.globalAlpha *= a; ctx.translate(x0 + w0 / 2 + (i - 45) * Math.max(0, f) * 60, SL_Y + fall); ctx.rotate(Math.max(0, f) * ((i % 3) - 1) * 2.6); ctx.fillStyle = col0; ctx.fillRect(-ww / 2, -hh / 2, ww, hh); ctx.restore();
    }
  }
  // the structure: clones slide out from behind the original (cloning) while the camera pulls back in log steps
  const p2 = (j) => (j === 2 ? 1 : expoOut(span(t, tEach + .2 + rank2.indexOf(j) * .045, tEach + .8 + rank2.indexOf(j) * .045)));
  const p3 = (m) => (m === 0 ? 1 : expoOut(span(t, tTen - .12 + rank3.indexOf(m) * .05, tTen + .5 + rank3.indexOf(m) * .05)));
  const arrived = (k) => t >= t13 + .8 + k * .07, ORD2 = [0, 1, 3, 4, 5, 6, 7, 8, 9, 2], ORD3 = [9, 8, 7, 6, 5, 4, 3, 2, 1, 0];
  const sheetA = 1 - span(t, t15 - .3, t15 - .02);
  for (const m of ORD3) { const q3 = p3(m); if (q3 <= 0) continue;
    const fm = expoOut(span(t, t15 - .9 + (9 - m) * .035, t15 - .36 + (9 - m) * .035));
    const [bx0, by0] = S(O3[m][0] * q3 - W2 / 2, O3[m][1] * q3 - H2), [bx1, by1] = S(O3[m][0] * q3 + W2 / 2, O3[m][1] * q3);
    const tw = PADF.w, th = PADF.w * 1.2, tx0 = PADF.x - tw / 2 + (m - 5) * 1.5, ty0 = PADF.y - th / 2 + (m - 5) * 3;
    ctx.save();
    if (fm > 0) { const rx = lerp(bx0, tx0, fm), ry = lerp(by0, ty0, fm), rw = lerp(bx1 - bx0, tw, fm), rh = lerp(by1 - by0, th, fm); ctx.translate(rx, ry); ctx.scale(rw / Math.max(1, bx1 - bx0), rh / Math.max(1, by1 - by0)); ctx.translate(-bx0, -by0); ctx.globalAlpha *= 1 - smooth(fm); }
    for (const j of ORD2) { const q2 = p2(j); if (q2 <= 0) continue; const ox = O3[m][0] * q3 + O2[j][0] * q2, oy = O3[m][1] * q3 + O2[j][1] * q2;
      for (let k = 0; k < 10; k++) { if (m === 0 && j === 2 && !arrived(k)) continue; const [tx, ty] = tileXY(k), [sx, sy] = S(ox + tx, oy + ty); ctx.fillStyle = ((m * 13 + j * 7 + k * 3) % 11) ? PAPER.body : PAPER.lit; ctx.fillRect(sx, sy, ts, ts); }
      const ob = bell(t, tEach - .25, tEach + 1.35); if (ob > 0 && m === 0) { const [ax, ay] = S(ox - W1 / 2 - 4, oy - H1 - 4), [cx2, cy2] = S(ox + W1 / 2 + 4, oy + 4); ctx.strokeStyle = rgba(GOLD.lit, .7 * ob); ctx.lineWidth = 2; ctx.strokeRect(ax, ay, cx2 - ax, cy2 - ay); } }
    const ob3 = bell(t, tTen - .3, tTen + 1.25); if (ob3 > 0) { ctx.strokeStyle = rgba(GOLD.lit, .7 * ob3); ctx.lineWidth = 2; ctx.strokeRect(bx0 - 5, by0 - 5, bx1 - bx0 + 10, by1 - by0 + 10); }
    ctx.restore();
    if (fm > 0 && sheetA > 0) { const rx = lerp(bx0, tx0, fm), ry = lerp(by0, ty0, fm), rw = lerp(bx1 - bx0, tw, fm), rh = lerp(by1 - by0, th, fm);
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha *= smooth(fm) * sheetA; ctx.fillStyle = rgba(CYAN.body, .05); ctx.fillRect(rx, ry, rw, rh); ctx.strokeStyle = rgba(CYAN.core, .5); ctx.lineWidth = 2; ctx.strokeRect(rx, ry, rw, rh); ctx.restore(); }
  }
  K.lightCalendar(ctx, PADF.x, PADF.y, t, { w: PADF.w, flips: 0, a: span(t, t15 - .5, t15 - .1) });
  // type: the heading, the legend (a tile clones out of the stack), × 10 EVERY YEAR
  capsWords(ctx, t, [['BIGGEST JOB', tBig], ['A MACHINE FINISHES', tMach], ['ALONE', tAlone, 1]], 960, 190, 26, { out: span(t, t14 - .1, t14 + .25) });
  const lg = span(t, tHours - .4, tHours + .2), lgA = 1 - span(t, t15 - 1.2, t15 - .75);
  if (lg > 0 && lgA > 0) { const [tx, ty] = tileXY(9), [sx, sy] = S(tx, ty), e = expoOut(lg), X = lerp(sx, 140, e), Y = lerp(sy, 744, e) - Math.sin(Math.PI * e) * 70, sz = lerp(ts, 34, e);
    ctx.save(); ctx.globalAlpha *= lgA; ctx.fillStyle = PAPER.lit; ctx.fillRect(X, Y, sz, sz); ctx.restore();
    capsWords(ctx, t, [['= 1 HOUR', tHours + .05], ["OF A PERSON'S WORK", tPerson + .05]], 192, 772, 22, { align: 'left', out: 1 - lgA }); }
  const lbA = 1 - span(t, t15 - .95, t15 - .55), xR = 640;
  const ey = span(t, tEach - .05, tEach + .4) * lbA; if (ey > 0) caps(ctx, 'EVERY YEAR', xR - capsW('EVERY YEAR', 26), 530, ey, { size: 26, col: P.cream });
  const xt = span(t, tTen - .1, tTen + .35) * lbA; if (xt > 0) { const k = back(clamp(xt * 1.2)); ctx.save(); ctx.translate(xR, 476); ctx.scale(.7 + .3 * k, .7 + .3 * k); T(ctx, '× 10', 0, 0, { size: 132, serif: true, col: GOLD.lit, align: 'right', a: clamp(xt * 2) }); ctx.restore(); }
}

export default async function p1_k1(Tm, R) {
  const built = [];

  // ================================================================ A · 1.01–1.05 THE YEAR ROW → farmer & king → you → the disc → its own calendar
  const PADA = { x: VP[0], y: 216, w: 150 };
  const A = { id: '1.01', out: { k: 'portal', lead: .45, dur: 1.6, ease: sineIO, win: [PADA.x - PADA.w / 2, PADA.y - PADA.w * .6, PADA.w, PADA.w * 1.2], fadeFrom: .05, fadeTo: .45, radius: 6 },
    draw(ctx, t, s) {
      const t1 = s.r('1.01'), t2 = s.r('1.02'), t3 = s.r('1.03'), t4 = s.r('1.04'), t5 = s.r('1.05');
      const tThous = at(s, '1.01', 'thousands'), tYear = at(s, '1.01', 'year was'), tTurned = at(s, '1.02', 'turned'), tSame = at(s, '1.02', 'same speed');
      const tYou = at(s, '1.03', 'you'), tEvery = at(s, '1.03', 'every year'), tMach = at(s, '1.04', 'machines'), tDont = at(s, '1.04', "don't"), tCal = at(s, '1.05', 'calendar'), tOwn = at(s, '1.05', 'own');
      // camera: dolly back out of the nearest page, then a slow drift toward the far end (1.04–1.05)
      const back1 = quartIO(span(t, t1 - .3, t1 + 2.2)), toFar = sineIO(span(t, t4 - .3, t5 + 1.4));
      const z = lerp(lerp(3.1, 1, back1), 1.22, toFar), cx = lerp(lerp(FR[0], 960, back1), 760, toFar), cy = lerp(lerp(FR[1], 540, back1), 470, toFar);
      ctx.save(); view(ctx, z, cx, cy);
      K.night(ctx, t, { glow: [VP[0], VP[1], 900, .45 + .2 * span(t, t4 - .3, t4 + .6)], snow: .6, seed: 31 });
      ctx.fillStyle = lin(ctx, 0, 640, 0, 1100, [[0, '#0e1846'], [1, '#070c2a']]); ctx.fillRect(-400, 640, W + 800, 800);
      ctx.strokeStyle = rgba(P.cream, .12); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(VP[0], VP[1] + 90); ctx.lineTo(FR[0] + 420, 860); ctx.stroke();
      // the row, far → near; the disc's own page at the far end flickers
      for (let i = NP - 1; i >= 0; i--) { const g = pageAt(i), fog = clamp(i / 26) ** .6; yearPage(ctx, g, fog, { flip: span(t, tTurned - .1 + i * .012, tTurned + .5 + i * .012) * (1 - span(t, t3, t3 + .01)) + span(t, tEvery - .3 + i * .01, tEvery + .3 + i * .01) }); }
      // year labels 1990…2026 run under the near pages (1.03)
      for (let i = 0; i < 37; i++) { const g = pageAt(i), u = span(t, tEvery - .5 + (36 - i) * .02, tEvery + (36 - i) * .02); if (u <= 0 || g.w < 6) continue;
        T(ctx, String(2026 - i), g.x, g.y + g.h / 2 + 12 + g.h * .1, { size: Math.max(7, 20 * g.s), weight: 600, col: INK.sub, align: 'center', spacing: .08, a: rise(u) * (1 - .6 * clamp(i / 30)) }); }
      // the disc rises at the far end (1.04), its page flickers; above it the light pad builds (1.05)
      const dU = expoOut(span(t, tMach - .35, tMach + .6)), dy = lerp(VP[1] + 70, VP[1] - 28, dU);
      if (dU > 0) { ctx.save(); ctx.beginPath(); ctx.rect(VP[0] - 200, 0, 400, VP[1] + 34); ctx.clip(); Q.rings(ctx, VP[0], dy, 34, 120, 5, t, { col: CYAN.body, a: .5 * dU }); K.machine(ctx, VP[0], dy, 28, t, { pupil: false, think: .6, a: dU }); ctx.restore();
        const fl = span(t, tDont - .4, tDont + .3); if (fl > 0) { const ph = (t * 9) % 1; Q.yearSheet(ctx, VP[0] + 54, dy - 4, .1, 26, 34, '', fl * (.5 + .5 * Math.abs(Math.sin(t * 19)))); Q.yearSheet(ctx, VP[0] + 54, dy - 4 - ph * 16, .1 - ph * .3, 26, 34, '', fl * (1 - ph) * .8); } }
      const pU = span(t, t5 - .25, tOwn + .2);
      if (pU > 0) { for (let i = 0; i < 6; i++) { const k = expoOut(span(pU, i * .1, .45 + i * .1)); if (k <= 0) continue; ctx.save(); ctx.globalAlpha *= k; ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(CYAN.core, .6); ctx.lineWidth = 2;
          const yy = lerp(dy, PADA.y + 26 - i * 6, k), ww = lerp(40, PADA.w, k); ctx.beginPath(); ctx.ellipse(VP[0], yy, ww / 2, ww * .14 * (1 - k) + 2, 0, 0, 7); ctx.stroke(); ctx.restore(); }
        K.lightCalendar(ctx, PADA.x, PADA.y, t, { w: PADA.w, flips: (t - tOwn) > 0 ? (t - tOwn) * 1.4 : 0, a: span(pU, .45, 1) }); }
      ctx.restore();
      // figures in front of the row (screen space, independent of the dolly): farmer and king (1.02), you (1.03)
      const fg = (1 - toFar * .55);
      const fk = span(t, t2 - .6, t2 + .3) * fg;
      if (fk > 0) { ctx.save(); ctx.globalAlpha *= fk;
        for (const [x, kind] of [[300, 'farmer'], [560, 'king']]) { const yy = 860 + (1 - expoOut(fk)) * 40;
          if (kind === 'farmer') hoe(ctx, x - 64, yy, 300);
          K.other(ctx, x, yy, 300, t, { pose: 'hold', dir: 1, rim: P.halo0 });
          if (kind === 'king') crown(ctx, x - 2, yy - 300 * .94, 20);
          heldPage(ctx, x + 46, yy - 300 * .52, 74, 94, span(t, tTurned - .05, tTurned + .55) + span(t, tEvery - .3, tEvery + .3), t); }
        ctx.restore(); }
      const yu = span(t, tYou - .7, tYou + .1) * fg;
      if (yu > 0) { ctx.save(); ctx.globalAlpha *= yu; const yy = 860 + (1 - expoOut(yu)) * 40; K.you(ctx, 1520, yy, 300, t, { pose: 'hold', dir: -1 }); heldPage(ctx, 1520 - 46, yy - 300 * .52, 74, 94, span(t, tEvery - .3, tEvery + .3), t); ctx.restore(); }
      // captions (bottom left, ≤ y 820)
      capsWords(ctx, t, [['FOR THOUSANDS OF YEARS', tThous]], 140, 790, 26, { align: 'left', out: span(t, t2 - .5, t2 - .2) });
      capsWords(ctx, t, [['1 YEAR = 1 YEAR', tYear, 1]], 140, 740, 26, { align: 'left', out: span(t, t2 - .5, t2 - .2) });
      capsWords(ctx, t, [['SAME SPEED', tSame, 1]], 140, 790, 26, { align: 'left', out: span(t, t3 - .4, t3 - .1) });
      capsWords(ctx, t, [['EVERY YEAR OF YOUR LIFE', tEvery + .1, 1]], 140, 790, 26, { align: 'left', out: span(t, t4 - .4, t4 - .1) });
      capsWords(ctx, t, [["THE MACHINES DON'T", tDont]], 960, 790, 26, { out: span(t, t5 - .3, t5) });
      capsWords(ctx, t, [['A CALENDAR', tCal], ['OF THEIR OWN', tOwn - .1, 1]], 960, 790, 26, {});
    } };
  built.push(A);

  // ================================================================ B · 1.06–1.12 CONTEST → DESK → SLIVER → SCOREBOARD → 100 PEOPLE → 97 → SWAP
  const SL = { y: SL_Y }, BOARD = { x0: 560, x1: 1360, y0: 250, n: 9, gap: 46 }, ROW100 = { x0: 172, x1: 1748, y: 720, h: 66 };
  const B = { id: '1.06', out: { k: 'cut' },
    draw(ctx, t, s) {
      const t6 = s.r('1.06'), t7 = s.r('1.07'), t8 = s.r('1.08'), t9 = s.r('1.09'), t10 = s.r('1.10'), t11 = s.r('1.11'), t12 = s.r('1.12'), t13 = s.r('1.13');
      const tCont = at(s, '1.06', 'contests'), tPeople = at(s, '1.06', 'people'), tThree = at(s, '1.06', 'three months'), tBrutal = at(s, '1.06', 'brutal');
      const tEven = at(s, '1.07', 'evenings'), tCold = at(s, '1.07', 'cold coffee'), tSamePz = at(s, '1.08', 'same puzzles'), tWeek = at(s, '1.08', 'weekend');
      const tScores = at(s, '1.09', 'scores'), tBoards = at(s, '1.09', 'scoreboards'), tHund = at(s, '1.10', 'hundred'), tSeason = at(s, '1.10', 'season');
      const tAhead = at(s, '1.11', 'ahead'), tN97 = at(s, '1.11', 'ninety-seven'), tWk = at(s, '1.12', 'weekend'), tBeat = at(s, '1.12', 'beat');
      const desk = smooth(span(t, t7 - .35, t7 + .55)) * (1 - smooth(span(t, t8 - .4, t8 + .35)));
      K.night(ctx, t, { glow: [960, lerp(470, 420, desk), 1100, .42 + .1 * desk], snow: .5 * (1 - desk), seed: 41, warm: .25 * desk });
      // ---- 1.06 cards: a cyan stack (the light pad seen close) turns cream and deals out
      const deal = span(t, tCont - .35, tCont + .55), cardsOut = quartIO(span(t, t7 - .45, t7 + .25)), cyan = 1 - span(t, t6 - .1, tCont);
      for (let k = 4; k >= 0; k--) { const ck = Math.pow(span(t, t7 - .62 + k * .06, t7 + .26 + k * .06), 2.2), e = expoOut(span(deal, k * .08, .55 + k * .08)), x = lerp(960 + k * 3, CARD.xs[k], e), y = lerp(470 - k * 4, CARD.y, e) - Math.sin(Math.PI * e) * 70 - ck * 760, r = lerp(-.04 + k * .02, (k - 2) * .02, e);
        if (ck < 1) { ctx.save(); ctx.translate(x, y); ctx.rotate(r + Math.sin(t * .9 + k) * .01); ctx.translate(-x, -y); puzzleCard(ctx, x, y, CARD.w, CARD.h, k, cyan, t, lerp(1.25, 1, e)); ctx.restore(); } }
      caps(ctx, 'BRUTAL PUZZLES', 960 - capsW('BRUTAL PUZZLES', 22) / 2, CARD.y + CARD.h / 2 + 50, span(t, tBrutal - .1, tBrutal + .3) * (1 - cardsOut), { size: 22, col: INK.sub });
      // ---- the 90-day bar: draws on "three months", is the desk edge in 1.07, back in 1.08; becomes scoreboard lines in 1.09
      const barU = span(t, tThree - .25, tThree + .9), toBoard = quartIO(span(t, t9 - .2, t9 + .7)), barBack = span(t, t12 - .5, t12 + .2);
      const barY = BAR.y + 120 * desk, barA = 1 - toBoard;
      if (barA > 0) dayBar(ctx, barU, t, { y: barY, h: BAR.h + 10 * desk, a: clamp(barA) });
      caps(ctx, 'PEOPLE · 3 MONTHS', BAR.x0, BAR.y - 34, span(t, tThree - .1, tThree + .4) * (1 - desk) * (1 - toBoard), { size: 26, col: P.cream });
      // ---- 1.07 the desk at night grows out of the bar (screen space around it)
      if (desk > .002) {
        ctx.save(); ctx.globalAlpha *= desk; const dy = BAR.y + 120 - (BAR.h + 10) / 2;
        ctx.fillStyle = lin(ctx, 0, dy - 70, 0, dy, [[0, '#1f2a62'], [1, '#2b3874']]); ctx.beginPath(); ctx.moveTo(BAR.x0 + 60, dy - 70 * desk); ctx.lineTo(BAR.x1 - 60, dy - 70 * desk); ctx.lineTo(BAR.x1, dy); ctx.lineTo(BAR.x0, dy); ctx.closePath(); ctx.fill();
        // window with the moon arcing over and over (the evenings pass)
        const wx = 1240, wy = 150, ww = 400, wh = 280; ctx.save(); ctx.beginPath(); ctx.rect(wx, wy, ww, wh); ctx.clip(); ctx.fillStyle = lin(ctx, 0, wy, 0, wy + wh, [[0, '#060a24'], [1, '#14275e']]); ctx.fillRect(wx, wy, ww, wh);
        const mp = ((t - t7 + .3) / .95) % 1, mx = wx + lerp(-30, ww + 30, mp), my = wy + wh * .85 - Math.sin(Math.PI * mp) * wh * .7; Q.glowDot(ctx, mx, my, 60, .5, P.halo0); ctx.fillStyle = P.cream; ctx.beginPath(); ctx.arc(mx, my, 16, 0, 7); ctx.fill(); ctx.restore();
        ctx.strokeStyle = '#1d2858'; ctx.lineWidth = 10; ctx.strokeRect(wx, wy, ww, wh); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(wx + ww / 2, wy); ctx.lineTo(wx + ww / 2, wy + wh); ctx.stroke();
        // lamp (warm cone), the worker seen from behind, cold coffee with dying steam, crumpled paper
        const lx = 600, ly = dy - 70; ctx.strokeStyle = '#3b4680'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(lx + 40, ly - 150); ctx.lineTo(lx + 140, ly - 190); ctx.stroke();
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, lx + 150, ly - 180, lx + 220, ly, [[0, rgba(P.halo0, .4)], [1, rgba(P.halo0, 0)]]); ctx.beginPath(); ctx.moveTo(lx + 120, ly - 182); ctx.lineTo(lx + 175, ly - 186); ctx.lineTo(lx + 420, ly); ctx.lineTo(lx + 40, ly); ctx.closePath(); ctx.fill(); ctx.restore();
        ctx.fillStyle = '#3b4680'; ctx.beginPath(); ctx.moveTo(lx + 120, ly - 196); ctx.lineTo(lx + 186, ly - 196); ctx.lineTo(lx + 170, ly - 176); ctx.lineTo(lx + 130, ly - 176); ctx.closePath(); ctx.fill();
        const px = 980, py = dy - 40; ctx.fillStyle = P.ind2; ctx.beginPath(); ctx.ellipse(px, py - 150, 46, 52, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(px - 120, py + 10); ctx.quadraticCurveTo(px - 110, py - 100, px, py - 104); ctx.quadraticCurveTo(px + 110, py - 100, px + 120, py + 10); ctx.closePath(); ctx.fill();
        ctx.fillStyle = rgba(P.halo0, .35); ctx.beginPath(); ctx.ellipse(px - 30, py - 160, 12, 30, -.3, 0, 7); ctx.fill();
        const cxp = 1320, cyp = dy - 72; ctx.fillStyle = P.cream; ctx.beginPath(); ctx.roundRect(cxp - 22, cyp - 46, 44, 46, [3, 3, 10, 10]); ctx.fill(); ctx.strokeStyle = P.cream; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(cxp + 24, cyp - 26, 11, -1.2, 1.2); ctx.stroke();
        const steam = 1 - span(t, tEven, tCold + .2); for (let i = 0; i < 3; i++) { ctx.strokeStyle = rgba(P.cream, .35 * steam); ctx.lineWidth = 3; ctx.beginPath(); for (let j = 0; j < 14; j++) { const yy = cyp - 52 - j * 7, xx = cxp - 10 + i * 10 + Math.sin(j * .7 + t * 2 + i) * 5; j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); }
        for (const [bx, by, br] of [[760, dy - 82, 20], [820, dy - 76, 15], [1180, dy - 80, 18]]) { ctx.fillStyle = mixHex(PAPER.body, PAPER.edge, .3); ctx.beginPath(); for (let k = 0; k < 9; k++) { const q = k / 9 * 6.28, rr = br * (.82 + .18 * Math.sin(k * 2.7)); ctx.lineTo(bx + Math.cos(q) * rr, by + Math.sin(q) * rr); } ctx.closePath(); ctx.fill(); }
        ctx.restore();
        capsWords(ctx, t, [['EVENINGS', tEven], ['· FALSE STARTS', at(s, '1.07', 'false')], ['· COLD COFFEE', tCold, 1]], 960, 800, 24, { out: span(t, t8 - .4, t8 - .1) });
      }
      capsWords(ctx, t, [['MACHINES', at(s, '1.08', 'machines')], ['· SAME PUZZLES', tSamePz], ['· ONE WEEKEND', tWeek, 1]], BAR.x0, SL.y + 64, 24, { align: 'left', out: span(t, t9 - .3, t9) });
      const slU = span(t, tWeek - .12, tWeek + .12), swap = sineIO(span(t, tWk - .2, tBeat + .3)), slToBoard = quartIO(span(t, tScores - .3, tScores + .6)) * (1 - barBack);
      // ---- 1.09 the scoreboard: the bar's ticks rise into ruled name lines (score digits right), the cyan line slides in among them
      const bdA = toBoard * (1 - span(t, t10 - .1, t10 + .8));
      if (bdA > 0) { ctx.save(); ctx.globalAlpha *= bdA; ctx.fillStyle = rgba('#0b1236', .8); ctx.beginPath(); ctx.roundRect(BOARD.x0 - 40, BOARD.y0 - 70, BOARD.x1 - BOARD.x0 + 80, BOARD.n * BOARD.gap + 90, 12); ctx.fill(); ctx.strokeStyle = rgba(STEEL.lit, .35); ctx.lineWidth = 2; ctx.stroke();
        const r = prng(9); for (let i = 0; i < BOARD.n; i++) { const yy = BOARD.y0 + i * BOARD.gap + (i >= 3 ? BOARD.gap * slToBoard : 0), k = sineIO(span(toBoard, i * .05, .5 + i * .05));
          ctx.fillStyle = rgba(P.cream, .75); ctx.fillRect(BOARD.x0, yy, (BOARD.x1 - BOARD.x0 - 140) * (.45 + .4 * r()) * k, 3);
          T(ctx, String(980 - i * 37 - Math.floor(r() * 20)), BOARD.x1, yy + 6, { size: 22, weight: 500, col: INK.sub, align: 'right', a: k }); }
        ctx.restore(); }
      // ---- 1.08 the cyan sliver of two days under the bar (snaps in on "weekend"); 1.12 it trades places with the bar
      if (slU > 0) { const sy = lerp(lerp(SL.y, BOARD.y0 + 3 * BOARD.gap, slToBoard), BAR.y - 60, swap), sx0 = lerp(BAR.x0, BOARD.x0, slToBoard * (1 - swap)), sw = lerp(lerp(DAYW * 2, BOARD.x1 - BOARD.x0, slToBoard), DAYW * 2, swap);
        const markerHide = span(t, t10 - .4, t10) * (1 - span(t, t12 - .5, t12 - .2));
        const toD = quartIO(span(t, t13 - .15, t13 + .75)); if (toD >= 1) { /* the sliver is the disc now */ } else {
        ctx.save(); ctx.globalAlpha *= (1 - markerHide) * (1 - span(toD, .25, .7)); ctx.translate(lerp(0, TB.x - (sx0 + sw / 2), toD), lerp(0, TB.y + 46 - sy, toD) - Math.sin(Math.PI * toD) * 90); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(CYAN.body, .9); ctx.fillRect(sx0 + 1, sy - BAR.h / 2 * (slToBoard > .5 ? .25 : 1) * lerp(1.6, 1, slU), Math.max(4, sw * expoOut(slU)), BAR.h * (slToBoard > .5 ? .25 : 1)); Q.glowDot(ctx, sx0 + sw / 2, sy, 90, .45 * (1 - slToBoard), CYAN.body, CYAN.core); ctx.restore(); } }
      caps(ctx, 'THE OLD SCOREBOARDS', 960 - capsW('THE OLD SCOREBOARDS', 24) / 2, 790, span(t, tBoards - .1, tBoards + .3) * (1 - span(t, t10 - .2, t10 + .2)), { size: 24, col: P.cream });
      // ---- 1.10–1.11 the lines stand up as 100 tiny people with a gold season bar each; a cyan marker stops past 97
      const stand = span(t, t10 - .1, tHund + 1.6), rowOut = sineIO(span(t, t12 - .55, t12 + .25)), mk = span(t, tAhead - .7, tN97 + .05);
      if (stand > 0 && rowOut < 1) {
        const step = (ROW100.x1 - ROW100.x0) / 99, mx = lerp(ROW100.x0 - 30, ROW100.x0 + 96.5 * step, sineIO(mk));
        ctx.save(); ctx.globalAlpha *= 1 - rowOut;
        for (let i = 0; i < 100; i++) { const k = expoOut(span(stand, i * .0065, .3 + i * .0065)); if (k <= 0) continue; const x = ROW100.x0 + i * step, passed = mx > x + step * .5 ? 1 : 0;
          tinyFig(ctx, x, ROW100.y, ROW100.h, (1 - k) * -1.5, clamp(k * 2) * (1 - .62 * passed * span(t, tAhead - .7, tAhead)));
          const sb = expoOut(span(t, tSeason - .4 + i * .004, tSeason + .1 + i * .004)); if (sb > 0) { ctx.fillStyle = rgba(GOLD.base, .9 * (1 - .55 * passed)); ctx.fillRect(x - 6, ROW100.y - ROW100.h - 16, 12 * sb, 5); } }
        if (mk > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(CYAN.body, .85); ctx.fillRect(mx - 2, ROW100.y - 96, 4, 104); ctx.restore(); K.machine(ctx, mx, ROW100.y - 112, 13, t, { pupil: false });
          T(ctx, String(Math.round(96.5 * sineIO(mk) + .5 * (mk > .999 ? 1 : 0))).replace(/^(\d+)$/, (m) => String(Math.min(97, Math.max(0, Number(m))))), mx, ROW100.y - 150, { size: 54, serif: true, col: P.cream, align: 'center', a: span(mk, 0, .2) }); }
        ctx.restore();
        capsWords(ctx, t, [['100 PEOPLE', tHund], ['· A SEASON EACH', tSeason, 1]], 960, 520, 26, { out: span(t, t11 - .35, t11 - .05) });
        capsWords(ctx, t, [['AHEAD OF ABOUT 97', tN97, 1]], 960, 520, 26, { out: span(t, t12 - .45, t12 - .15) });
      }
      // ---- 1.12 the 90-day bar comes back above, the sliver trades places with it (1.13: the bar breaks into hour tiles, see below)
      if (barBack > 0 && t < t13 - .25) { const by = lerp(BAR.y - 60, SL.y, swap); ctx.save(); ctx.globalAlpha *= barBack; dayBar(ctx, 1, t, { y: by, a: 1 }); ctx.restore(); }
      if (swap > 0) Q.glowDot(ctx, BAR.x0 + DAYW, BAR.y - 60, 200, .5 * bell(t, tBeat - .3, tBeat + .9), CYAN.body, CYAN.core);
      caps(ctx, 'A WEEKEND BEAT A SEASON', 960 - capsW('A WEEKEND BEAT A SEASON', 28) / 2, 800, span(t, tBeat - .2, tBeat + .3) * (1 - span(t, t13 - .4, t13 - .05)), { size: 28, col: P.cream });
      if (t > t13 - .3) hourTileAct(ctx, t, s, { t13 });
    } };
  built.push(B);


  // ================================================================ F · 1.15–1.16 WOW: their pad flips ten while your page turns once → your next page, a pencil "?"
  const NX = 1320, NY = 200, CW2 = 360, PG = { x: NX - CW2 / 2, y: NY + 30, w: CW2, h: CW2 * 1.25 };
  const F = { id: '1.15', out: { k: 'cut' },
    draw(ctx, t, s) {
      const t15 = s.r('1.15'), t16 = s.r('1.16');
      const tTheir = at(s, '1.15', 'their calendar'), tTurns = at(s, '1.15', 'turns'), tYours = at(s, '1.15', 'yours');
      const tWhat = at(s, '1.16', 'What'), tWritten = at(s, '1.16', 'written'), tNext = at(s, '1.16', 'next year');
      K.night(ctx, t, { glow: [960, 470, 1100, .42 + .12 * bell(t, tTurns - .2, tYours + .8)], snow: .5, seed: 41, warm: 0 });
      // camera: a slow push through the WOW, then (1.16) into your page; last frame = its top edge at y 300 from x 600 to 1320 (→ 2.01)
      const cam = sineIO(span(t, t16 - .45, t16 + 1.75)), zPre = 1 + .03 * sineIO(span(t, t15, t16)), zf = 2 * (1 + .003 * span(t, t16 + 1.75, t16 + 2.4));
      const z = Math.exp(lerp(Math.log(zPre), Math.log(zf), cam)), cx = lerp(960, NX, cam), cy = lerp(510, PG.y + 240 / zf, cam);
      ctx.save(); view(ctx, z, cx, cy);
      // their light pad: ten weightless flips, each lifting as light, in the time your page turns once
      const f = K.flipsAt(t, tTurns, tYours - tTurns + .05, 10), padA = 1 - span(t, t16 - .15, t16 + .7);
      for (let i = 0; i < 10; i++) { const u = f - i; if (u <= 0 || u >= 1) continue; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha *= padA * (1 - u);
        for (let j = 0; j < 7; j++) { const px = PADF.x + (j - 3) * 40 + Math.sin(i * 3 + j) * 12, py = PADF.y - PADF.w * .6 - u * (90 + j * 14); ctx.fillStyle = rgba(CYAN.core, .7); ctx.beginPath(); ctx.arc(px, py, 2.4, 0, 7); ctx.fill(); } ctx.restore(); }
      Q.glowDot(ctx, PADF.x, PADF.y, 420, .18 * padA * bell(t, tTurns - .1, tYours + .6), CYAN.body, CYAN.core);
      K.lightCalendar(ctx, PADF.x, PADF.y, t, { w: PADF.w, flips: f, a: padA });
      if (f > .12) T(ctx, String(Math.max(1, Math.min(10, Math.floor(f + .35)))), PADF.x, PADF.y + PADF.w * .6 + 92, { size: 64, serif: true, col: CYAN.core, align: 'center', a: span(f, .12, .45) * padA });
      // your paper calendar slides in on its nail (the wall trucks in), swings and settles; turns ONE page; 1.16: the corner curls, a pencil "?"
      const sl = 1 - Math.pow(1 - span(t, t15, t15 + 1.1), 4), dx = (1 - sl) * 1150,   /* starts fully off-frame (calendar and its lamp glow): the 1.06→1.15 cut stays invisible */ ta = t - (t15 + .6), sw = ta > 0 ? .05 * Math.exp(-ta * 2.6) * Math.sin(ta * 7) : -.05 * (1 - sl);
      ctx.save(); ctx.translate(NX + dx, NY); ctx.rotate(sw); ctx.translate(-NX, -NY);
      K.wallCalendar(ctx, NX, NY, t, { w: CW2, page: 0, flip: span(t, tTurns + .05, tYours + .05), lamp: .75 });
      const cu = smooth(span(t, t16 - .3, t16 + .55)) * (1 - .25 * span(t, t16 + .8, t16 + 1.5)); Q.pageCurl(ctx, PG.x, PG.y, PG.w, PG.h, 6 + 84 * cu + 3 * Math.sin(t * 2.3) * cu, { under: PAPER.lit });
      Q.question(ctx, NX, PG.y + 200, 118, span(t, tWritten - .3, tNext + .5), { col: rgba(PAPER.ink, .82), lw: 5.5 });
      ctx.restore();
      ctx.restore();
      // type (screen space)
      const o15 = span(t, t16 - .4, t16 - .05);
      caps(ctx, 'THEIR CALENDAR', PADF.x - capsW('THEIR CALENDAR', 24) / 2, 806, span(t, tTheir - .1, tTheir + .35) * (1 - o15), { size: 24, col: CYAN.body });
      const yu = span(t, tYours - .15, tYours + .3) * (1 - o15);
      if (yu > 0) { T(ctx, '1', NX, 768, { size: 64, serif: true, col: P.cream, align: 'center', a: yu }); caps(ctx, 'YOURS', NX - capsW('YOURS', 24) / 2, 806, yu, { size: 24, col: P.cream }); }
      capsWords(ctx, t, [['WHAT IS', tWhat + .12], ['WRITTEN', tWritten]], 140, 690, 28, { align: 'left' });
      capsWords(ctx, t, [['ON', tNext - .1], ['NEXT YEAR?', tNext, 1]], 140, 738, 28, { align: 'left' });
    } };
  built.push(F);

  const done = new Set(built.map((s) => s.id).concat(['1.02', '1.03', '1.04', '1.05', '1.07', '1.08', '1.09', '1.10', '1.11', '1.12', '1.13', '1.14', '1.16']));
  return [...built, ...K.placeholderShots(ROWS.filter((id) => !done.has(id)), Tm, R)];
}
