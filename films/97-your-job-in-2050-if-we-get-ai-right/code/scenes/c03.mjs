// Film 97 · c03 (B1) · 1.01–1.14 + C3: chapter 1, NO TO THE FIFTH DAY. Five shots and the clip; the carrier of each boundary in brackets:
// S1 '1.01' (out of the clock's line 1: lineOutFn(1), c02) CHAPTER CARD 1: NO 1 OF 4 · No to the fifth day; the sign's fifth day tile
//    lifts on "fifth" · 1.02 the sign's five tiles grow into the week MON–FRI, FRI rocks on "shorter week" and stays: BY ITSELF? · FRI
//    folds into a small paper card                                            (morph: the office grows out of that card) →
// S2 '1.03' BELGIUM (outline): an office at night; a worker slides the request card 4 DAYS? across the desk to the manager: THE RIGHT TO
//    ASK · A WRITTEN REQUEST, A REASONED ANSWER WITHIN A MONTH          (shrink: the worker becomes one glyph of a hundred) →
// S3 '1.04' 100 figure glyphs, one turns gold: Fewer than 1 in 100 took it (ACERTA, data 31 Mar 2025) · 1.05 the gold glyph's week:
//    five 8-h bars; FRI's eight hour blocks fly onto MON–THU: SAME HOURS · 4 LONGER DAYS · 1.06 two bars of the hook return (NO A.I.
//    7.6 h · A.I. USERS 8.4–9.1 h · UP TO +1.5 H): TRACKING SOFTWARE · A LINK, NOT PROOF     (morph: Denmark grows out of the dashed band) →
// S4 '1.07' DENMARK + the study card HUMLUM & VESTERGAARD: SAME DIRECTION · 1.08 a screen pours out saved hour blocks; they bounce off
//    two papers, HOURS and PAY, both unchanged: NOTHING MEASURABLE · 1.09 the blocks lie in a pile: saved time → free time?
//                                                   (HARD CUT at MR 1: the pile becomes one week bar, same place, same size, same gold) →
// S5 '1.10' the week bar MON–FRI grows; a gold cut takes FRI off its end: CUT ON PURPOSE · 1.11 the cut piece splits into six sparks
//    that light six countries (AU · CA · IE · NZ · UK · US): THE BIGGEST STUDY YET · 1.12/1.13 two gauges: BURNOUT falls, SATISFACTION
//    rises · 1.14 Juliet Schor (lower third); the gauges slide into a 16:9 frame                 (openFn: the clip opens out of it) →
// C3 Juliet Schor, original footage                                  (pull back into the Mexico picture of c04: B.MEX_INTO)
import * as K from '../lib/f97_kit.mjs';
import * as B from '../lib/f97_b1.mjs';
import { clipShot, openFn } from './clips97.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, expoIn, drift, caps, T, halo, GOLD, STEEL, SHEET, KG, CH,
  CYAN, NIGHT, INK, PAPER } = K;
const { zoomAt, zr, pulse, GW, goldLine, glyph, dayTile } = B;
const C1 = CH[1];

// ================================================================ S1 1.01–1.02: the chapter card → the five day tiles → FRI folds into a card
const CB = K.CARD.band, SG = { x: CB[0] + CB[2] * .115, y: CB[1] + CB[3] * .5, s: CB[3] * .7 };   // the card's sign (K.chapterSign 'week')
const sgTile = (i) => { const s = SG.s, tw = s * .17, th = s * .42, gap = s * .045, x0 = SG.x - (5 * tw + 4 * gap) / 2; return [x0 + i * (tw + gap), SG.y - th / 2, tw, th]; };
const DAY = { w: 200, h: 270, gap: 34, y: 290 }, DX0 = 960 - (5 * DAY.w + 4 * DAY.gap) / 2, DAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI'];
const dayRect = (i) => [DX0 + i * (DAY.w + DAY.gap), DAY.y - (i === 4 ? 22 : 0), DAY.w, DAY.h];
const RQ = { w: 190, h: 74 }, RQA = [1428 - 63, 392 - 24.5, 126, 49];   // the request card (lying on the desk); RQA = FRI folded into it, in place (S1), 2/3 size
// the request card: paper, REQUEST, 4 DAYS? (the same drawing in S1 and S2, so the morph joins them)
function requestCard(ctx, r, o = {}) {
  const [x, y, w, h] = r; if ((o.a ?? 1) <= 0) return;
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.translate(x + w / 2, y + h / 2); ctx.rotate(o.rot ?? 0);
  ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.roundRect(-w / 2 + w * .05, -h / 2 + h * .1, w, h, w * .04); ctx.fill();
  ctx.fillStyle = K.lin(ctx, -w / 2, -h / 2, w / 2, h / 2, [[0, PAPER.lit], [.7, PAPER.body], [1, PAPER.edge]]); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, w * .04); ctx.fill();
  caps(ctx, 'REQUEST', -w * .42, -h * .16, o.tu ?? 1, { size: h * .17, col: PAPER.ink2, spacing: .18 });
  if ((o.tu ?? 1) > 0) T(ctx, '4 days?', -w * .42, h * .36, { size: h * .52, serif: true, col: PAPER.ink, a: o.tu ?? 1 });
  ctx.restore();
}
function camS1(t, s) { return 1 + .025 * sineIO(span(t, s.a, s.r('1.03'))); }
function friRect(t, s) {   // FRI on screen: the sign's lifted tile → the big tile (raised, rocking) → folded into the card RQA
  const tFifth = s.w('fifth day'), t2 = s.r('1.02'), tBy = s.w('by itself'), t3 = s.r('1.03');
  const lift = sineIO(span(t, tFifth - .1, tFifth + .5)), m = quartIO(span(t, t2 - .2, t2 + .75)), f = sineIO(span(t, tBy + .2, t3 - .62));
  const r0 = sgTile(4); r0[1] -= lift * SG.s * .34;
  return { r: K.lerpRect(K.lerpRect(r0, dayRect(4), m), RQA, f), lift, m, f };
}
function drawS1(ctx, t, s) {
  const tNo = s.w('no to'), t2 = s.r('1.02'), tSh = s.w('shorter week'), tBy = s.w('by itself'), z = camS1(t, s);
  K.ground(ctx, t, { glow: [960, 470, 1150, .45], col: mixHex(P.blue0, C1.col, .18), stars: 60, seed: 10 });
  ctx.save(); zoomAt(ctx, z, 960, 540);
  const out = smooth(span(t, t2 - .45, t2 + .35)), dy = drift(t, 3, 1);
  if (out < 1) { ctx.save(); ctx.translate(0, 80 * expoIn(out)); K.chapterCard(ctx, t, 1, { u: 1, text: span(t, tNo - .45, tNo + .35), sign: 0, ground: false, a: 1 - out }); ctx.restore(); }
  const fr = friRect(t, s), lu = span(t, t2 + .35, t2 + .8) * (1 - fr.f);
  for (let i = 0; i < 5; i++) {
    const m = i === 4 ? fr.m : quartIO(span(t, t2 - .35 + i * .06, t2 + .6 + i * .06));
    const r0 = sgTile(i); r0[1] += dy * (1 - m);
    let r = i === 4 ? fr.r : K.lerpRect(r0, dayRect(i), m);
    const dim = 1 - .7 * fr.f;   // while FRI becomes the card, the other four sink back
    if (i < 4) { dayTile(ctx, [r[0], r[1] + 50 * fr.f, r[2], r[3]], { col: mixHex(C1.deep, mixHex(C1.deep, C1.col, .55), m), label: DAYS[i], lu, a: dim }); continue; }
    // FRI: rocks on "shorter week" (almost tips, stays), then folds into the paper card of S2
    const tw = tSh + .05, k = t > tw ? Math.exp(-(t - tw) * 1.4) * (1 - fr.f) : 0, rot = .09 * Math.sin((t - tw) * 8.2) * k;
    const col = mixHex(mixHex(C1.deep, C1.col, .6 + .4 * m), PAPER.lit, smooth(span(fr.f, .2, .8)));
    dayTile(ctx, r, { col, label: 'FRI', lu: lu, a: 1 - .55 * fr.lift * (1 - m), rot, glow: m * (1 - fr.f) * .6 });
    if (fr.f > .5) requestCard(ctx, r, { tu: span(fr.f, .6, 1), a: smooth(span(fr.f, .5, .8)) });
  }
  caps(ctx, 'BY ITSELF?', 960, 700, span(t, tBy - .12, tBy + .32), { size: 40, col: P.cream, align: 'center', spacing: .26 });
  ctx.restore();
}

// ================================================================ S2 1.03: Belgium · the office · the request card slides across the desk
const DESK = { x0: 560, x1: 1500, back: 596, front: 664, bot: 830 };
const WK = { x: 470, y: 850, h: 420 }, MG = { x: 1400, y: 830, h: 400 };
const RQB = [590, 596, RQ.w, RQ.h];   // the card at the start of S2 (lying on the desk, seen a little from above)
function camS2(t, s) { return 1 + .035 * sineIO(span(t, s.a, s.r('1.04'))); }
const cardS2 = (t, s) => { const u = quartIO(span(t, s.w('right to') - .15, s.w('to ask') + .3)); return [lerp(RQB[0], 1090, u), RQB[1] + 4 * Math.sin(Math.PI * u), RQB[2], RQB[3]]; };
function drawS2(ctx, t, s) {
  const tBel = s.w('Belgium'), tRight = s.w('right to'), tFour = s.w('four-day'), z = camS2(t, s);
  K.ground(ctx, t, { glow: [1380, 330, 900, .32], stars: 0 });
  ctx.save(); zoomAt(ctx, z, 960, 560);
  // the room: back wall, a window on the night town, a lamp over the desk
  ctx.fillStyle = K.lin(ctx, 0, 0, 0, H, [[0, '#0c1440'], [.75, '#101a4e'], [1, '#0a1036']]); ctx.fillRect(-200, -200, W + 400, H + 400);
  const wx = 1220, wy = 206, ww = 420, wh = 280;
  ctx.fillStyle = '#070b26'; ctx.beginPath(); ctx.roundRect(wx - 14, wy - 14, ww + 28, wh + 28, 6); ctx.fill();
  ctx.fillStyle = K.lin(ctx, 0, wy, 0, wy + wh, [[0, '#0e1a52'], [1, '#26357a']]); ctx.fillRect(wx, wy, ww, wh);
  const rr = K.prng(31); for (let i = 0; i < 9; i++) { const bx = wx + i * 48 - 10 + rr() * 10, bh = 60 + rr() * 140; ctx.fillStyle = '#0b1340'; ctx.fillRect(bx, wy + wh - bh, 44, bh);
    for (let j = 0; j < 6; j++) if (rr() < .35) { ctx.fillStyle = rgba(K.WIN.core, .55 + .3 * Math.sin(t * .7 + i + j)); ctx.fillRect(bx + 8 + (j % 2) * 18, wy + wh - bh + 12 + Math.floor(j / 2) * 22, 8, 10); } }
  ctx.fillStyle = '#070b26'; ctx.fillRect(wx + ww / 2 - 4, wy, 8, wh); ctx.fillRect(wx, wy + wh * .45 - 4, ww, 8);
  halo(ctx, 900, 560, 620, .22, '#f6dc96', GOLD.core);
  // the manager: standing behind his desk, facing the worker; his hand comes forward when the card arrives
  const arr = smooth(span(t, s.w('to ask') + .1, s.w('to ask') + .7));
  K.person(ctx, MG.x, MG.y, MG.h, { dir: -1, look: .15 + .1 * arr, armR: [lerp(.12, .85, arr), lerp(.08, 1.35, arr)], light: -1 });
  // the desk (seen a little from above): top, front panel
  ctx.fillStyle = K.lin(ctx, 0, DESK.back, 0, DESK.front, [[0, '#2a3672'], [1, '#3a4890']]); ctx.beginPath(); ctx.moveTo(DESK.x0 + 40, DESK.back); ctx.lineTo(DESK.x1 - 40, DESK.back); ctx.lineTo(DESK.x1, DESK.front); ctx.lineTo(DESK.x0, DESK.front); ctx.closePath(); ctx.fill();
  ctx.fillStyle = K.lin(ctx, 0, DESK.front, 0, DESK.bot, [[0, '#18225a'], [1, '#0c1342']]); ctx.fillRect(DESK.x0, DESK.front, DESK.x1 - DESK.x0, DESK.bot - DESK.front);
  ctx.fillStyle = rgba(GOLD.core, .18); ctx.fillRect(DESK.x0, DESK.front - 2, DESK.x1 - DESK.x0, 3);
  // the card slides from the worker's hand to the manager ("the right to ask")
  const cr = cardS2(t, s); requestCard(ctx, cr, { rot: -.02 });
  // the worker: in front of the desk's left end, his arm on the card until it leaves
  const push = 1 - smooth(span(t, tRight + .2, tRight + .8));
  K.person(ctx, WK.x, WK.y, WK.h, { dir: 1, look: .12, armR: [lerp(.35, 1.02, push), lerp(.3, 1.62, push)], lean: .02 * push });
  ctx.restore();
  // Belgium (outline, a locator), the right, its rule, the source
  const bu = span(t, tBel - .15, tBel + .45);
  if (bu > 0) { K.countryShape(ctx, 'BEL', 180, 150, 290, 200, { col: GOLD.lit, u: bu }); caps(ctx, 'BELGIUM', 325, 392, span(bu, .3, 1), { size: 26, col: P.cream, align: 'center', spacing: .24 }); }
  caps(ctx, 'THE RIGHT TO ASK', 830, 290, span(t, tRight - .1, tRight + .35), { size: 44, col: GW, align: 'center', spacing: .2 });
  caps(ctx, 'A WRITTEN REQUEST', 830, 340, span(t, tFour - .1, tFour + .4), { size: 21, col: P.cream, align: 'center', spacing: .16 });
  caps(ctx, 'A REASONED ANSWER WITHIN A MONTH', 830, 372, span(t, tFour, tFour + .5), { size: 21, col: P.cream, align: 'center', spacing: .16 });
  K.source(ctx, 'SOURCE: BELGIAN LABOUR DEAL (ARBEIDSDEAL) · IN FORCE SINCE 20 NOV 2022', span(t, tBel, tBel + .5));
}
const workerRect = (t, s) => zr([WK.x - 96, WK.y - WK.h * 1.02, 192, WK.h * 1.02], camS2(t, s), 960, 560);

// ================================================================ S3 1.04–1.06: 1 in 100 → the gold glyph's week (squeezed) → the hook's bars
const GR = { s: 52, cols: 20 }; GR.gx = GR.s * 1.1; GR.gy = GR.s * 1.35; GR.x0 = 960 - (GR.cols - 1) * GR.gx / 2; GR.y0 = 384;
const gPos = (i) => [GR.x0 + (i % GR.cols) * GR.gx, GR.y0 + Math.floor(i / GR.cols) * GR.gy];
const LIT = 52, LITP = gPos(LIT);
const litRect = (t, s) => zr([LITP[0] - GR.s * .22, LITP[1] - GR.s * .94, GR.s * .44, GR.s * .94], camS3(t, s), 960, 500);
const WB = { x: 560, unit: 54, h: 42, ys: [330, 398, 466, 534, 602] };
const HB = { x: 470, unit: 118, r1: 430, r2: 590 };   // the hook's bars (c01: BX, UNIT, ROW1, ROW2)
function camS3(t, s) { return 1 + .02 * sineIO(span(t, s.a, s.r('1.05'))) + .015 * sineIO(span(t, s.r('1.06') - .3, s.r('1.07'))); }
function drawS3(ctx, t, s) {
  const tOne = s.w('one in'), t5 = s.r('1.05'), tSame = s.w('same hours'), tSq = s.w('squeezed'), tLong = s.w('four longer'), t6 = s.r('1.06');
  const tHalf = s.w('hour and'), tTrack = s.w('tracking'), tLink = s.w('a link'), z = camS3(t, s);
  K.ground(ctx, t, { glow: [960, 480, 1050, .36], stars: 30, seed: 33 });
  ctx.save(); zoomAt(ctx, z, 960, 500);
  // --- the hundred: they ripple out from the glyph the worker became; one turns gold on "one"
  const gu = span(t, s.a + .2, s.a + 1.5), ex = quartIO(span(t, t5 - .3, t5 + .6)), lit = smooth(span(t, tOne - .12, tOne + .3));
  if (ex < 1) for (let i = 0; i < 100; i++) {
    if (i === LIT) continue; const [x, y] = gPos(i), d = Math.hypot((i % 20) - (LIT % 20), Math.floor(i / 20) - Math.floor(LIT / 20));
    const ap = clamp(gu * 3.2 - d * .2); if (ap <= 0) continue;
    glyph(ctx, x, y + 40 * expoIn(ex) + drift(t, 1, i % 7), GR.s, mixHex(P.blue2, INK.sub, .3), ap * .55 * (1 - ex));
  }
  goldLine(ctx, [['Fewer than ', 0], ['1 in 100', 1], [' took it.', 0]], 960, 250, 72, span(t, s.r('1.04') - .1, s.r('1.04') + .4) * (1 - smooth(span(t, t5 - .4, t5 + .1))));
  K.source(ctx, 'SOURCE: ACERTA · 0.8 % OF FULL-TIME WORKERS ON A FOUR-DAY WEEK · DATA 31 MAR 2025', span(t, tOne, tOne + .5) * (1 - span(t, t5 + .2, t5 + .6)));
  // --- the gold glyph: it walks out of the grid to the left of its week, and stays until the hook's bars come back
  const gm = quartIO(span(t, t5 - .25, t5 + .65)), ga = 1 - smooth(span(t, t6 - .3, t6 + .3));
  const gx = lerp(LITP[0], 330, gm), gy = lerp(LITP[1], 620, gm), gs = lerp(GR.s, 170, gm);
  if (lit > 0) halo(ctx, gx, gy - gs * .5, gs * 1.3, .3 * lit * ga, GOLD.lit, GOLD.core);
  glyph(ctx, gx, gy, gs, mixHex(mixHex(P.blue2, INK.sub, .3), GOLD.lit, lit), ga * (lit > 0 ? 1 : .55));
  // --- 1.05: five 8-hour days; on "squeezed" FRI's eight blocks fly onto MON–THU (2 each): the same 40 hours in four longer days
  const flights = [], dep = (d) => tSq - .05 + d * .1;
  for (let d = 0; d < 8; d++) { const j = 7 - d, row = d % 4, slot = 8 + Math.floor(d / 4); flights.push({ j, row, slot, u: span(t, dep(d), dep(d) + .62) }); }
  const m6 = quartIO(span(t, t6 - .4, t6 + .65));
  const vIn = span(t, tSame - .1, tSame + .3);
  for (let i = 0; i < 5; i++) {
    const bu = span(t, t5 + .2 + i * .08, t5 + .95 + i * .08); if (bu <= 0) continue;
    let hours = 8;
    if (i === 4) hours = 8 - flights.filter((f) => f.u > 0).length;
    else hours = 8 + flights.filter((f) => f.row === i && f.u >= 1).length;
    const fade = i >= 2 ? 1 - smooth(span(m6, 0, .55)) : 1; if (fade <= 0) continue;
    let x = WB.x, unit = WB.unit, y = WB.ys[i] + (i >= 2 ? 40 * m6 : 0);
    if (i <= 1) {   // MON → NO A.I. 7.6 h · TUE → A.I. USERS 8.4 h (the hook's two bars)
      x = lerp(WB.x, HB.x, m6); unit = lerp(WB.unit, HB.unit, m6); y = lerp(WB.ys[i], i === 0 ? HB.r1 : HB.r2, m6); hours = lerp(hours, i === 0 ? 7.6 : 8.4, m6);
    }
    const fa = fade * (i === 4 ? 1 - smooth(span(t, dep(6), dep(7) + .5)) : 1); if (fa <= 0) continue;
    const r = K.hourBar(ctx, t, { x, y, unit, hours: Math.max(hours, .001), h: lerp(WB.h, 46, i <= 1 ? m6 : 0), u: bu, a: fa });
    // labels and values cross over (MON → NO A.I., TUE → A.I. USERS) instead of switching
    const la0 = clamp(bu * 3) * fa * (i <= 1 ? 1 - smooth(span(m6, .1, .45)) : 1), la1 = i <= 1 ? smooth(span(m6, .55, .9)) : 0;
    caps(ctx, DAYS[i], x - 26, y + 9, la0, { size: 24, col: P.cream, align: 'right' });
    if (la1 > 0) caps(ctx, i === 0 ? 'NO A.I.' : 'A.I. USERS', x - 26, y + 9, la1, { size: 24, col: P.cream, align: 'right' });
    const v0 = (i < 4 ? (span(t, tLong - .1, tLong + .3) > 0 ? '10 h' : '8 h') : '8 h'), va0 = vIn * fa * (i <= 1 ? 1 - smooth(span(m6, 0, .3)) : 1) * (i === 4 ? 1 - span(t, dep(0) - .1, dep(0) + .2) : 1);
    if (va0 > 0) T(ctx, v0, r.x1 + 26, y + 15, { size: 44, serif: true, col: P.cream, a: va0 });
    if (i <= 1) { const va1 = smooth(span(m6, .8, 1)); if (va1 > 0) T(ctx, i === 0 ? '7.6 h' : '8.4–9.1 h', x + (i === 0 ? 7.6 : 9.1) * unit + 26, y + 15, { size: 44, serif: true, col: P.cream, a: va1 }); }
  }
  for (const f of flights) {   // the flying blocks (drawn over the bars)
    if (f.u <= 0 || f.u >= 1) continue; const e = quartIO(f.u);
    const x0 = WB.x + f.j * WB.unit + 2.5, y0 = WB.ys[4] - WB.h / 2, x1 = WB.x + f.slot * WB.unit + 2.5, y1 = WB.ys[f.row] - WB.h / 2;
    K.hourBlock(ctx, lerp(x0, x1, e), lerp(y0, y1, e) - 90 * Math.sin(Math.PI * e), WB.unit - 5, WB.h, { glow: .5 * Math.sin(Math.PI * e) });
  }
  caps(ctx, 'SAME HOURS', 960, 730, vIn * (1 - smooth(span(m6, 0, .4))), { size: 34, col: P.cream, align: 'center', spacing: .22 });
  caps(ctx, '4 LONGER DAYS', 960, 776, span(t, tLong - .1, tLong + .35) * (1 - smooth(span(m6, 0, .4))), { size: 34, col: GW, align: 'center', spacing: .22 });
  // --- 1.06: the hook's stretch: the dashed band 8.4–9.1, UP TO +1.5 H, then where the number comes from
  if (m6 > 0) {
    const rk = span(t, t6 + .2, t6 + .8), ra = HB.x + 8.4 * HB.unit, rb = ra + .7 * HB.unit * expoOut(rk);
    if (rk > 0) { ctx.fillStyle = rgba(KG, .38); ctx.beginPath(); ctx.roundRect(ra, HB.r2 - 23, rb - ra, 46, 6); ctx.fill();
      ctx.save(); ctx.setLineDash([7, 6]); ctx.strokeStyle = rgba(GOLD.core, .7); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(ra, HB.r2 - 23, rb - ra, 46, 6); ctx.stroke(); ctx.restore(); }
    const br = span(t, tHalf - .15, tHalf + .45);
    if (br > 0) { K.bracket(ctx, HB.x + 7.6 * HB.unit, HB.x + 9.1 * HB.unit, HB.r1 - 62, br, 'UP TO +1.5 H', { size: 30 });
      ctx.save(); ctx.setLineDash([6, 8]); ctx.strokeStyle = rgba(GOLD.lit, .55 * br); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(HB.x + 7.6 * HB.unit, HB.r1 - 40); ctx.lineTo(HB.x + 7.6 * HB.unit, HB.r2 + 30); ctx.stroke(); ctx.restore(); }
  }
  ctx.restore();
  caps(ctx, 'TRACKING SOFTWARE', 960, 730, span(t, tTrack - .1, tTrack + .35), { size: 34, col: P.cream, align: 'center', spacing: .22 });
  caps(ctx, 'A LINK, NOT PROOF', 960, 778, span(t, tLink - .1, tLink + .35), { size: 34, col: GW, align: 'center', spacing: .22 });
  K.source(ctx, 'SOURCE: ACTIVTRAK · KNOWLEDGE WORKERS · APR–SEP 2026 · A CORRELATION', span(t, tTrack, tTrack + .5));
}
const bandS3 = (t, s) => zr([HB.x + 8.4 * HB.unit, HB.r2 - 23, .7 * HB.unit, 46], camS3(t, s), 960, 500);

// ================================================================ S4 1.07–1.09: Denmark → saved blocks bounce off HOURS and PAY → the pile
const STC = [900, 196, 640, 400];   // the study card
const SCR = { x: 250, y: 360, w: 400, h: 260 };   // the screen the saved time pours out of
const PAPERS = [{ x: 1150, label: 'HOURS' }, { x: 1440, label: 'PAY' }], PW = 250, PY = 320, PH = 330;
const BLK = { w: 40, h: 30 }, PILE = [813, 640, 294, 62];
const pileSlot = (j) => (j < 7 ? [PILE[0] + j * 42 + 1, PILE[1] + 32] : [PILE[0] + 42 + (j - 7) * 42 + 1, PILE[1]]);
function camS4(t, s) { return 1 + .02 * sineIO(span(t, s.a, s.r('1.08'))) + .02 * sineIO(span(t, s.r('1.09') - .4, s.r('1.10') - 1.6)); }
function blockAt(t, s, j) {   // block j: pours out of the screen, hovers, is thrown at HOURS (j < 6) or PAY, bounces back, falls onto the pile
  const tS = s.w('saved people'), tHit = j < 6 ? s.w('their hours') + .25 : s.w('their pay') + .2, te = tS - .05 + j * .1, tThrow = tHit - .42 - (j % 6) * .035, tLand = tHit + .75 + (j % 6) * .06;
  if (t < te) return null;
  const src = [SCR.x + SCR.w - 30, SCR.y + SCR.h * .45], hov = [760 + (j % 4) * 64 + 10 * Math.sin(j * 2.1), 330 + Math.floor(j / 4) * 62 + 8 * Math.cos(j * 1.7)];
  const hit = [PAPERS[j < 6 ? 0 : 1].x - BLK.w * .5, PY + 90 + (j % 6) * 34], ps = pileSlot(j);
  if (t < tThrow) { const u = expoOut(span(t, te, te + .7)); return { x: lerp(src[0], hov[0], u) + 6 * Math.sin(t * 2 + j), y: lerp(src[1], hov[1], u) - 50 * Math.sin(Math.PI * u) + 5 * Math.cos(t * 1.7 + j), r: .2 * (1 - u) }; }
  if (t < tHit) { const u = expoIn(span(t, tThrow, tHit)); return { x: lerp(hov[0], hit[0], u), y: lerp(hov[1], hit[1], u) - 40 * Math.sin(Math.PI * u), r: .3 * u }; }
  const u = span(t, tHit, tLand), e = sineIO(u); return { x: lerp(hit[0], ps[0] + BLK.w / 2, e) - 60 * Math.sin(Math.PI * Math.min(1, u * 1.3)), y: lerp(hit[1], ps[1] + BLK.h / 2, u * u) - 70 * Math.sin(Math.PI * u), r: (1 - u) * (j % 2 ? .8 : -.8) };
}
function drawS4(ctx, t, s) {
  const tWay = s.w('same way'), t8 = s.r('1.08'), tNo = s.w('nothing measurable'), tH = s.w('their hours'), tP = s.w('their pay'), t9 = s.r('1.09');
  const tSv = s.w('saved time'), tFree = s.w('free time'), z = camS4(t, s);
  K.ground(ctx, t, { glow: [960, 470, 1050, .36], stars: 30, seed: 35 });
  ctx.save(); zoomAt(ctx, z, 960, 520);
  // --- 1.07: Denmark and the study card; on 1.08 the card steps back to the top left, the outline sinks
  const back8 = quartIO(span(t, t8 - .25, t8 + .55)), dk = 1 - smooth(span(t, t8 - .3, t8 + .2));
  if (dk > 0) { ctx.save(); ctx.globalAlpha *= dk; ctx.translate(0, 40 * (1 - dk)); K.countryShape(ctx, 'DNK', 230, 230, 440, 360, { col: GOLD.lit }); caps(ctx, 'DENMARK', 450, 660, 1, { size: 28, col: P.cream, align: 'center', spacing: .24 }); ctx.restore(); }
  { const sc = lerp(1, .42, back8), cx = lerp(STC[0], 120, back8), cy = lerp(STC[1], 160, back8);   // parked below the tag zone (y > 100)
    ctx.save(); ctx.translate(cx, cy); ctx.scale(sc, sc); ctx.globalAlpha *= 1 - .35 * back8;
    K.plate(ctx, 0, 0, STC[2], STC[3], t, 1, { head: 'STUDY · DENMARK · 2025/26', title: 'Humlum & Vestergaard', titleSize: 52,
      lines: ['≈ 25,000 WORKERS · ≈ 7,000 WORKPLACES', '11 OCCUPATIONS · A.I. CHATBOTS AT WORK', 'TIME SAVED: ≈ 2.8 % OF WORK HOURS'] });
    ctx.restore(); }
  const sd = span(t, tWay - .2, tWay + .3) * (1 - smooth(span(t, t8 - .3, t8 + .1)));
  if (sd > 0) { caps(ctx, 'SAME DIRECTION', STC[0] + STC[2] - 60, STC[1] + STC[3] + 74, sd, { size: 30, col: GW, align: 'right', spacing: .22 });
    ctx.save(); ctx.globalAlpha *= sd; ctx.strokeStyle = GW; ctx.lineWidth = 4; ctx.lineCap = 'round'; const ax = STC[0] + STC[2] - 40, ay = STC[1] + STC[3] + 63, L = 44 * expoOut(sd);
      ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(ax + L, ay); ctx.moveTo(ax + L - 12, ay - 10); ctx.lineTo(ax + L, ay); ctx.lineTo(ax + L - 12, ay + 10); ctx.stroke(); ctx.restore(); }
  // --- 1.08: the screen (the machine inside) and the two papers rise in
  const sIn = expoOut(span(t, t8 - .2, t8 + .5)), pIn = (k) => expoOut(span(t, t8 + .3 + k * .12, t8 + 1 + k * .12)), fade9 = 1 - .55 * smooth(span(t, t9 - .2, t9 + .6));
  if (sIn > 0) {
    ctx.save(); ctx.globalAlpha *= clamp(sIn * 2) * fade9; ctx.translate(0, 80 * (1 - sIn));
    ctx.fillStyle = '#0a1036'; ctx.fillRect(SCR.x + SCR.w / 2 - 16, SCR.y + SCR.h, 32, 70); ctx.fillRect(SCR.x + SCR.w / 2 - 90, SCR.y + SCR.h + 66, 180, 12);
    ctx.fillStyle = '#060a24'; ctx.beginPath(); ctx.roundRect(SCR.x - 14, SCR.y - 14, SCR.w + 28, SCR.h + 28, 14); ctx.fill();
    ctx.fillStyle = K.lin(ctx, 0, SCR.y, 0, SCR.y + SCR.h, [[0, '#0d2a5e'], [1, '#0a1a46']]); ctx.beginPath(); ctx.roundRect(SCR.x, SCR.y, SCR.w, SCR.h, 6); ctx.fill();
    K.machine(ctx, SCR.x + SCR.w * .42, SCR.y + SCR.h * .5, 52, t, { think: .5 + .4 * span(t, s.w('saved people') - .2, s.w('saved people') + .3) * (1 - span(t, s.w('time, and'), s.w('time, and') + .6)) });
    ctx.restore();
  }
  PAPERS.forEach((p, k) => {
    const u = pIn(k); if (u <= 0) return; const tHit = k ? tP + .2 : tH + .25, sh = t > tHit ? 7 * Math.sin((t - tHit) * 40) * Math.exp(-(t - tHit) * 6) : 0;
    ctx.save(); ctx.globalAlpha *= clamp(u * 2) * fade9; ctx.translate(p.x + PW / 2 + sh, PY + PH / 2 + 60 * (1 - u)); ctx.rotate(drift(t, .004, 3 + k));
    ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.roundRect(-PW / 2 + 10, -PH / 2 + 14, PW, PH, 8); ctx.fill();
    ctx.fillStyle = K.lin(ctx, -PW / 2, -PH / 2, PW / 2, PH / 2, [[0, PAPER.lit], [.7, PAPER.body], [1, PAPER.edge]]); ctx.beginPath(); ctx.roundRect(-PW / 2, -PH / 2, PW, PH, 8); ctx.fill();
    caps(ctx, p.label, -PW / 2 + 28, -PH / 2 + 50, 1, { size: 28, col: PAPER.ink, spacing: .2 });
    ctx.fillStyle = rgba(PAPER.ink, .5); ctx.fillRect(-PW / 2 + 28, -PH / 2 + 66, PW - 56, 2);
    // a flat line: the level before and after (it does not move)
    ctx.strokeStyle = rgba(PAPER.ink2, .55); ctx.lineWidth = 1.5; for (let g = 0; g < 4; g++) { ctx.beginPath(); ctx.moveTo(-PW / 2 + 28, -PH / 2 + 120 + g * 44); ctx.lineTo(PW / 2 - 28, -PH / 2 + 120 + g * 44); ctx.stroke(); }
    ctx.strokeStyle = PAPER.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-PW / 2 + 28, -PH / 2 + 186); ctx.lineTo(PW / 2 - 28, -PH / 2 + 186); ctx.stroke();
    caps(ctx, 'UNCHANGED', 0, PH / 2 - 34, span(t, tHit + .1, tHit + .5), { size: 22, col: PAPER.ink2, align: 'center', spacing: .2 });
    ctx.restore();
  });
  // the blocks (saved time): out of the screen, thrown, bounced, piled
  for (let j = 0; j < 12; j++) { const b = blockAt(t, s, j); if (!b) continue;
    ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.r); K.hourBlock(ctx, -BLK.w / 2, -BLK.h / 2, BLK.w, BLK.h, { glow: t > s.r('1.09') ? .35 + .15 * Math.sin(t * 2 + j) : 0 }); ctx.restore(); }
  ctx.restore();
  caps(ctx, 'NOTHING MEASURABLE', 960, 790, span(t, tNo - .1, tNo + .35) * (1 - smooth(span(t, t9 - .3, t9 + .1))), { size: 36, col: P.cream, align: 'center', spacing: .22 });
  K.source(ctx, 'SOURCE: HUMLUM & VESTERGAARD · NBER WP 33777 (2025) · RFBERLIN DP 26078 (2026)', span(t, s.r('1.07'), s.r('1.07') + .5) * (1 - span(t, t9, t9 + .5)));
  // --- 1.09: the question over the pile
  const qy = 252, qa = ['saved time →\u2002', 'free time?'], qs = 88, w0 = K.measure(qa[0], qs), w1 = K.measure(qa[1], qs), x0 = 960 - (w0 + w1) / 2;
  goldLine(ctx, [[qa[0], 0]], x0, qy, qs, span(t, tSv - .15, tSv + .3), { align: 'left' });
  goldLine(ctx, [[qa[1], 1]], x0 + w0, qy, qs, span(t, tFree - .15, tFree + .3), { align: 'left' });
}

// ================================================================ S5 1.10–1.14: the week bar cut on purpose → six countries → two gauges → the frame
const WEEK = [460, 440, 1000, 92], MAP = { x: 960, y: 392, w: 1400, lon0: 10 };
const SIX = [['GBR', -2, 53.5], ['IRL', -8, 53.2], ['USA', -98, 39.5], ['CAN', -102, 57], ['AUS', 134, -25], ['NZL', 172, -41.5]];
const FR = [660, 232, 600], FRH = FR[2] * 9 / 16;
const PILE5 = zr(PILE, 1.04, 960, 520);   // the pile on screen at the cut (S4's push has ended at 1.04)
function weekRect(t, s) { const g = sineIO(span(t, s.a + .25, s.a + 1.35)); return K.lerpRect(PILE5, WEEK, g); }
function drawS5(ctx, t, s) {
  const tC = s.w('Cutting'), tPur = s.w('on purpose'), t11 = s.r('1.11'), tBig = s.w('biggest study'), tComp = s.w('companies'), tSix = s.w('six countries');
  const t12 = s.r('1.12'), tFell = s.w('fell'), t13 = s.r('1.13'), tRose = s.w('rose'), t14 = s.r('1.14'), tCo = s.w('co-led'), tRes = s.w('research'), tClip = s.T.clip('C3').start;
  K.ground(ctx, t, { glow: [960, 470, 1100, .38], stars: 40, seed: 37 });
  // --- the map rises in on 1.11 and recedes for the gauges
  const mu = span(t, t11 + .1, t11 + 1), mb = quartIO(span(t, t12 - .45, t12 + .45)), mOut = 1 - smooth(span(t, tRes - .1, tRes + .6));
  const land = (k) => tSix - .02 + k * .1;
  if (mu > 0 && mOut > 0) {
    ctx.save(); ctx.translate(960, 300); const sc = lerp(1, .62, mb); ctx.scale(sc, sc); ctx.translate(-960, -300 - 60 * mb);
    const hi = {}; SIX.forEach(([key], k) => { if (t >= land(k) + .5) hi[key] = mixHex(C1.deep, C1.col, .4); });
    K.worldMap97(ctx, t, { ...MAP, u: mu, hi, dim: .1, a: lerp(1, .45, mb) * mOut });
    ctx.restore();
  }
  const mp = (lon, lat) => { const p = K.mapPt(MAP, lon, lat), sc = lerp(1, .62, mb); return [960 + (p[0] - 960) * sc, 300 + (p[1] - 300 - 60 * mb) * sc]; };
  const park = mp(-35, 47);   // FRI's piece parks over the North Atlantic (open water between the six countries), the sparks start there
  // --- the week bar (out of the pile), the cut, FRI's piece
  const wr = weekRect(t, s), segW = wr[2] / 5, cut = span(t, tC - .05, tC + .3), sep = expoOut(span(t, tC + .22, tC + .8));
  const sinkB = quartIO(span(t, t11 - .1, t11 + .7)), fly = span(t, t11 + .05, t11 + 1.0), gone = smooth(span(t, tComp - .12, tComp + .15));
  for (let i = 0; i < 5; i++) {
    let x = wr[0] + i * segW, y = wr[1], a = 1 - smooth(span(sinkB, .2, 1)) * (i < 4 ? 1 : 0); if (a <= 0) continue; let rot = 0;
    if (i < 4) y += 60 * sinkB;
    if (i === 4) { x += 70 * sep; y += 24 * sep; rot = .05 * sep;
      if (fly > 0) { const e = sineIO(fly); x = lerp(x, park[0] - segW / 2, e); y = lerp(y, park[1] - wr[3] / 2, e); a = 1 - gone; } }
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x + segW / 2, y + wr[3] / 2); ctx.rotate(rot);
    const sc = i === 4 && fly > 0 ? lerp(1, .3, sineIO(fly)) : 1; ctx.scale(sc, sc);
    K.hourBlock(ctx, -segW / 2 + 3, -wr[3] / 2, segW - 6, wr[3], { glow: i === 4 ? .5 * sep + .5 * fly : 0 });
    ctx.strokeStyle = rgba(GOLD.shade, .35); ctx.lineWidth = 1.5; for (let h = 1; h < 8; h++) { const hx = -segW / 2 + 3 + (segW - 6) * h / 8; ctx.beginPath(); ctx.moveTo(hx, -wr[3] / 2 + wr[3] * .25); ctx.lineTo(hx, wr[3] / 2 - wr[3] * .12); ctx.stroke(); }
    ctx.restore();
    caps(ctx, DAYS[i], x + segW / 2, y + wr[3] + 40, span(t, s.a + 1, s.a + 1.6) * a * (i === 4 ? 1 - sep : 1), { size: 24, col: P.cream, align: 'center', spacing: .2 });
  }
  if (cut > 0 && cut < 1) {   // the cut: a clean gold line runs down between THU and FRI
    const cx = wr[0] + 4 * segW, y0 = wr[1] - 50, y1 = lerp(y0, wr[1] + wr[3] + 50, expoOut(cut));
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(GOLD.core, .95 * (1 - span(cut, .7, 1))); ctx.lineWidth = 5; ctx.shadowColor = GOLD.lit; ctx.shadowBlur = 18;
    ctx.beginPath(); ctx.moveTo(cx, y0); ctx.lineTo(cx, y1); ctx.stroke(); ctx.restore();
  }
  T(ctx, '40 h', wr[0] + wr[2] + 30, wr[1] + wr[3] * .5 + 16, { size: 48, serif: true, col: P.cream, a: span(t, s.a + 1.1, s.a + 1.6) * (1 - span(t, tC + .1, tC + .3)) });
  T(ctx, '32 h', wr[0] + 4 * segW - 26, wr[1] - 30, { size: 48, serif: true, col: GW, align: 'right', a: span(t, tC + .5, tC + .9) * (1 - smooth(span(sinkB, 0, .5))) });
  caps(ctx, 'CUT ON PURPOSE', 960, 700, span(t, tPur - .1, tPur + .35) * (1 - smooth(span(t, t11 - .25, t11 + .1))), { size: 40, col: P.cream, align: 'center', spacing: .24 });
  // --- six sparks out of the cut piece, each lands on its country (the country lights when it lands)
  SIX.forEach(([key, lon, lat], k) => {
    const t0 = tComp - .1 + k * .1, u = span(t, t0, land(k) + .5); if (u <= 0 || u >= 1.2) return;
    const from = park, to = mp(lon, lat), e = quartIO(clamp(u)), x = lerp(from[0], to[0], e), y = lerp(from[1], to[1], e) - 120 * Math.sin(Math.PI * e);
    const fl = pulse(t, land(k) + .45, .5);
    if (u < 1) { halo(ctx, x, y, 26, .8, GOLD.lit, GOLD.core); ctx.fillStyle = GOLD.core; ctx.beginPath(); ctx.arc(x, y, 5, 0, 7); ctx.fill(); }
    if (fl > 0) halo(ctx, to[0], to[1], 70, .6 * fl, GOLD.lit, GOLD.core);
  });
  const sixU = span(t, tBig - .1, tBig + .35) * (1 - smooth(span(t, t12 - .4, t12)));
  caps(ctx, 'THE BIGGEST STUDY YET', 960, 768, sixU, { size: 34, col: P.cream, align: 'center', spacing: .22 });
  caps(ctx, '141 ORGANIZATIONS · 2,896 WORKERS · 6 COUNTRIES', 960, 806, span(t, tComp - .1, tComp + .35) * (1 - smooth(span(t, t12 - .4, t12))), { size: 22, col: GOLD.lit, align: 'center', spacing: .18 });
  K.source(ctx, 'SOURCE: FAN, SCHOR, KELLY & GU · NATURE HUMAN BEHAVIOUR · JUL 2025 · BURNOUT 1–5, SATISFACTION 0–10', span(t, tBig, tBig + .5) * (1 - span(t, t14 - .3, t14)));
  // --- 1.12 / 1.13: the gauges; 1.14 they slide into the 16:9 frame the clip opens from
  const fu = expoOut(span(t, tCo - .15, tCo + .45)), gm = quartIO(span(t, tRes - .2, tRes + .75));
  if (fu > 0) {   // the frame grows from its centre (dark, a thin cream rim): the clip's window
    const w = FR[2] * lerp(.2, 1, fu), h = FRH * lerp(.2, 1, fu), x = FR[0] + (FR[2] - w) / 2, y = FR[1] + (FRH - h) / 2;
    ctx.save(); ctx.globalAlpha *= clamp(fu * 3); ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(x + 10, y + 14, w, h, 10); ctx.fill();
    ctx.fillStyle = K.lin(ctx, 0, y, 0, y + h, [[0, '#101a4c'], [1, '#0a1036']]); ctx.beginPath(); ctx.roundRect(x, y, w, h, 10); ctx.fill();
    ctx.strokeStyle = rgba(P.cream, .85); ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore();
  }
  const G2 = [{ x: 690, v0: .4575, v1: .345, tIn: t12, tMv: tFell, label: 'BURNOUT', num: ['2.83', '2.38'] }, { x: 1230, v0: .707, v1: .759, tIn: t13, tMv: tRose, label: 'SATISFACTION', num: ['7.07', '7.59'] }];
  G2.forEach((g, k) => {
    const u = span(t, g.tIn - .55, g.tIn + .25); if (u <= 0) return;
    const mv = quartIO(span(t, g.tMv - .05, g.tMv + .6)), v = lerp(g.v0, g.v1, mv);
    const x = lerp(g.x, FR[0] + FR[2] * (k ? .72 : .28), gm), y = lerp(560, FR[1] + FRH * .66, gm) + drift(t, 2, 4 + k), r = lerp(180, 96, gm);
    ctx.save(); ctx.globalAlpha *= clamp(u * 4); ctx.fillStyle = rgba(NIGHT.a, .9); ctx.beginPath(); ctx.arc(x, y, r * 1.08, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.restore();   // the dial's dark face first, so the needle never floats over the map
    K.gauge(ctx, x, y, r, t, { v, u: span(t, g.tIn - .42, g.tIn + .25), line: g.v0, label: gm < .3 ? g.label : null, a: 1 });
    if (gm >= .3) caps(ctx, g.label, x, y + 34, 1, { size: 14, col: P.cream, align: 'center', spacing: .16 });
    const nu = span(t, g.tMv - .05, g.tMv + .35) * (1 - smooth(span(gm, 0, .4)));
    if (nu > 0) { T(ctx, g.num[0] + ' → ', x, y + 132, { size: 44, serif: true, col: P.cream, align: 'right', a: nu }); T(ctx, g.num[1], x, y + 132, { size: 44, serif: true, col: GW, a: nu }); }
  });
  K.lowerThird(ctx, 'Juliet Schor', 'Boston College · co-led the research', span(t, t14 - .1, t14 + .6) * (1 - span(t, tClip - .7, tClip - .3)));
}

export default async function c03(Tm, R) {
  const S1 = { id: '1.01', out: { k: 'fn', lead: .4, dur: 1.2, fn: K.morphFn(RQA, RQB, { pushA: .97, radius: 16, fade: .2 }) }, draw: drawS1 };
  const S2 = { id: '1.03', pre: .25, out: { k: 'fn', lead: .45, dur: 1.3, fn: K.shrinkFn((t) => workerRect(t, S2.h), (t) => litRect(t, S3.h), { fadeFrom: .55, fadeTo: .95, radius: 14 }) }, draw: drawS2 };
  const S3 = { id: '1.04', pre: .35, out: { k: 'fn', lead: .45, dur: 1.25, fn: K.morphFn((t) => bandS3(t, S3.h), STC, { pushA: .96, radius: 18, fade: .16 }) }, draw: drawS3 };
  const S4 = { id: '1.07', pre: .3, out: { k: 'cut' }, draw: drawS4 };
  const S5 = { id: '1.10', pre: R['1.10'] - Tm.MR(1), out: { k: 'fn', lead: .45, dur: .9, fn: openFn(FR) }, draw: drawS5 };
  const C3 = clipShot(Tm, R, 'C3', '1.15', { into: B.MEX_INTO });
  return [S1, S2, S3, S4, S5, C3];
}
