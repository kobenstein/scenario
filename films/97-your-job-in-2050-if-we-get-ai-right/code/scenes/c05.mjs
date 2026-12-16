// Film 97 · c05 CHAPTER 2 · NO TO BEING DROPPED (2.01–2.18, builder B2). Seven shots, five carriers, ends on the MR 2 hard cut.
// S1 '2.01' CHAPTER CARD 2 (lineOutFn(2) of c04 lands its band): NO 2 OF 4 · No to being dropped, the span sign draws in
//                                                                       carrier: the sign's span grows into the YEAR PATH (morphFn) →
// S2 '2.02' THE DESK AT NIGHT: you (52) from behind, the raincoat over the chair; the year path 2026 … 2050, YOU: 52 lands on "fifty-two"
//    2.03 push into the screen: the disc does YOUR WORK row by row · 2.04 the camera glides to the three bills in the lamp light · 2.05 a gold
//    line runs on from you over 2050 to RETIREMENT, STILL YEARS AWAY       carrier: IRIS out of the RETIREMENT ring →
// S3 '2.06' ONE EXPLAINER (you stand at its left): 32 % / 49 % GET TRAINING (OECD) · 2.08 the bars drop, your brochure unfolds a strip of
//    twelve months with empty pay slots: A YEAR WITHOUT PAY = A YEAR'S SALARY · 2.09 Who pays for that year? · 2.10 Singapore rises behind,
//    a seal slides under the strip: THE GOVERNMENT PAYS · 2.11 the slots fill to half: AGE 40+ · FULL TIME · 50 % OF WHAT YOU EARNED ·
//    2.12 CAPPED, a second row: UP TO 24 MONTHS · 2.13 Switch to where?   carrier: the two rows shrink into the switchboard (shrinkFn) →
// S4 '2.14' WIRING A NEW HOUSE: an electrician at the board (two rows of twelve breakers), ~72,700 ELECTRICIAN OPENINGS A YEAR (BLS)
//                                                                       carrier: PULL back: the room is the NEW JOB plate of →
// S5 '2.15' THE MECHANISM: JOB LOST AT 52 (your desk) | NEW JOB (the electrician); the span arcs over (PAID WHILE YOU RETRAIN), you walk
//    onto it, the seal BY LAW lands under it                             carrier: the sheet opens round the mechanism; it lands in line 2 (liftFn) →
// S6 '2.16' THE TIMESHEET: line 2 fills apricot on "no to being dropped" (the wow of c05)
//                                                                       carrier: line 2 grows into the safety net (morphFn) →
// S7 '2.17' THE NET under a ledge, you stand in it (caught; nobody falls): ONLY AFTER YOU FALL · 2.18 the camera rises to the ledge: the
//    disc nudges your WORK block toward the edge; Who decides whether A.I. pushes you out? HARD CUT (MR 2): the disc stops exactly where
//    chapter card 3's sign disc is (c06 opens on it).
import * as K from '../lib/f97_kit.mjs';
import * as B from '../lib/f97_b2.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, expoIn, drift, big, caps, capsW, T, halo, GOLD, STEEL, SHEET, KG, CH, NIGHT, INK } = K;

// ---------------------------------------------------------------- the chapter card's span sign (the morph into S2 starts here)
const [CBX, CBY, CBW, CBH] = K.CARD.band, SGN = { x: CBX + CBW * .115, y: CBY + CBH * .5, s: CBH * .7 };
const z1 = (t, s) => 1 + .03 * sineIO(span(t, s.a + .6, s.a + 2.4));
const signArc = (t, s) => { const y = SGN.y + drift(t, 3, 2), r = [SGN.x - .41 * SGN.s, y - .275 * SGN.s, .82 * SGN.s, .225 * SGN.s]; return B.zr(r, z1(t, s), SGN.x, SGN.y); };
function drawS1(ctx, t, s) {
  ctx.save(); B.zoomAt(ctx, z1(t, s), SGN.x, SGN.y);
  K.chapterCard(ctx, t, 2, { u: 1, text: span(t, s.a + .02, s.a + .85), sign: span(t, s.a - .3, s.a + 1.05), strip: 1 });
  ctx.restore();
}

// ---------------------------------------------------------------- S2 the desk at night + the year path
function camS2(t, s) {
  const t3 = s.r('2.03'), t4 = s.r('2.04'), t5 = s.r('2.05');
  return B.camKeys(t, [[s.a - .4, { z: 1, cx: 960, cy: 560 }], [t3 - .05, { z: 1.035, cx: 972, cy: 562 }], [t3 + 1.5, { z: 1.28, cx: 1120, cy: 590 }],
    [t4 - .3, { z: 1.3, cx: 1126, cy: 592 }], [t4 + 1.0, { z: 1.24, cx: 1400, cy: 730 }], [t5 - .1, { z: 1.26, cx: 1404, cy: 732 }],
    [t5 + 1.7, { z: 1.05, cx: 1000, cy: 566 }], [t5 + 4.5, { z: 1.075, cx: 1012, cy: 562 }]]);
}
const YPD = 1;    // the year path hangs in the room (the desk's plane): the camera's push and glide carry it (no overlay over the screen)
const ypArcS = (t, s) => K.viewRect(B.V(camS2(t, s)), YPD, ...B.YP_ARC);
const retS = (t, s) => { const p = K.viewPt(B.V(camS2(t, s)), YPD, B.YP.ret, B.YP.y); return [p[0], p[1], 17 * p[2]]; };
function drawS2(ctx, t, s) {
  const tN = s.w('A.I. now'), t52 = s.w('fifty-two'), tR = s.w('retirement'), tY = s.w('years away'), t3 = s.r('2.03'), t5 = s.r('2.05'), cam = camS2(t, s);
  B.deskScene(ctx, t, { cam, work: span(t, tN - .1, tN + 1.4) });
  const t4 = s.r('2.04'), back = 1 - smooth(span(t, t5 - .3, t5 + .5)), a = 1 - (.6 * smooth(span(t, t3 - .1, t3 + .6)) + .25 * smooth(span(t, t4 - .2, t4 + .6))) * back;
  K.view(ctx, B.V(cam), YPD, () => B.yearPath(ctx, t, { a, p: .625 * sineIO(span(t, s.a + .3, t52 + .05)), you: 1, lab: span(t, t52 - .08, t52 + .32),
    hot: B.pulse(t, s.w('twenty fifty') - .05, .75), ext: sineIO(span(t, tR - .05, tY + .15)), ret: span(t, tY - .2, tY + .3) }));
}

// ---------------------------------------------------------------- S3 one explainer: bars → your year → Singapore pays half → two years
// one slow camera drift to the right over the whole explainer (the city behind at depth .55: parallax)
const YOU3 = [236, 792, 322], SEAL3 = [B.STRIP_CX, 712, 62];
const cam3 = (t, s) => {   // settles out of the iris (a small pull-back), then one slow drift to the right over the whole explainer
  const e = sineIO(span(t, s.a - .5, s.r('2.14') + .5)), k = 1 - sineIO(span(t, s.a - .6, s.a + 2.6));
  return { z: lerp(1, 1.06, e) + .06 * k, cx: lerp(925, 990, e) - 30 * k, cy: lerp(545, 520, e) + 10 * k }; };
const strip3 = (t, s) => B.rectS(cam3(t, s), B.STRIP_RECT);
function capsRow(ctx, parts, x, y, size, o = {}) {   // a caps line in parts, each rising on its own u; centred on x as a whole
  const sp = o.spacing ?? .18, gap = size * .7, ws = parts.map(([s]) => capsW(s, size, sp)), tot = ws.reduce((a, b) => a + b, 0) + gap * (parts.length - 1);
  let x0 = x - tot / 2;
  parts.forEach(([s, u, col], i) => { caps(ctx, s, x0, y, u, { size, col: col || P.cream, spacing: sp }); x0 += ws[i] + gap; });
}
const lin2 = (ctx) => K.lin(ctx, 0, YOU3[1], 0, YOU3[1] + 300, [[0, rgba('#22306e', .95)], [.05, rgba('#121a48', .95)], [1, rgba(P.night0, .95)]]);
function drawS3(ctx, t, s) {
  const t8 = s.r('2.08'), t10 = s.r('2.10'), t13 = s.r('2.13'), t14 = s.r('2.14'), c = cam3(t, s);
  const tOne = s.w('one in three'), tAH = s.w('about half'), tWP = s.w('without pay'), tYS = s.w("year's salary"), tWho = s.w('who pays');
  const tSG = s.w('Singapore'), tGov = s.w('government'), tF = s.w('forty'), tFT = s.w('full time'), tHalf = s.w('pays half'), tCap = s.w('cap'), tTwo = s.w('two years'), tSw = s.w('switch');
  K.ground(ctx, t, { glow: [960, 600, 1150, .42], stars: 50, seed: 25 });
  // Singapore (2.10): flat towers rise behind everything, centre first (far plane)
  K.view(ctx, B.V(c), .55, () => B.skylineSG(ctx, t, { u: span(t, tSG - .2, tSG + 1.2), base: 850 }));
  ctx.save(); B.camApply(ctx, c);
  ctx.fillStyle = lin2(ctx); ctx.fillRect(-300, YOU3[1], W + 600, 400);   // the ground you stand on
  // the bars (2.06 / 2.07), dropping away on 2.08
  const drop = (k) => span(t, t8 + .15 + k * .08, t8 + 1.05 + k * .08) ** 2;   // quad-in over .9 s (an expoIn whip lurched: smooth.py 13–16)
  if (drop(1) < 1) {
    ctx.save(); ctx.translate(0, 340 * drop(0)); ctx.globalAlpha *= 1 - smooth(span(drop(0), .3, 1));
    B.bars97(ctx, t, { axis: span(t, s.w('in Europe') - .1, s.w('in Europe') + .6), title: 'GET TRAINING', rows: [
      { label: 'AGE 55–65', v: 32, sub: 'ONE IN THREE', lu: span(t, tOne - .4, tOne + .1), u: span(t, tOne - .15, tOne + 1.0) },
      { label: 'AGE 25–54', v: 49, sub: 'ABOUT HALF', lu: span(t, s.r('2.07') - .05, s.r('2.07') + .45), u: span(t, tAH - .3, tAH + .8) }] });
    ctx.restore();
  }
  // you, with the brochure (2.08: up); the year strip unfolds out of it
  const up = sineIO(span(t, t8 + .1, t8 + .6));
  const bro = B.youBrochure(ctx, t, YOU3[0], YOU3[1], YOU3[2], up, { lean: drift(t, .012, 3), look: lerp(.3, .22, up) + .05 * Math.sin(t * .4) });
  const row = (r, t0) => {   // one row of 12 months: the first tile flies out of the brochure, the others unfold after it
    for (let j = 0; j < 12; j++) {
      const i = r * 12 + j, k = j === 0 ? span(t, t0, t0 + .5) : span(t, t0 + .36 + j * .05, t0 + .66 + j * .05); if (k <= 0) continue;
      const [x, y] = B.tileRect(i), fly = j === 0 ? expoOut(k) : 1;
      ctx.save();
      if (j === 0 && fly < 1) { const sc = lerp(.3, 1, fly); ctx.translate(lerp(bro[0] - x - 22, 0, fly), lerp(bro[1] - y - 30, 0, fly) - 70 * Math.sin(Math.PI * fly)); B.zoomAt(ctx, sc, x, y); }
      const payIn = r === 0 ? span(t, tHalf - .25 + Math.abs(j - 5.5) * .05, tHalf + .3 + Math.abs(j - 5.5) * .05) : span(t, t0 + .5 + j * .05, t0 + .9 + j * .05);
      const lit = r === 0 ? B.pulse(t, tWP - .1 + j * .03, .5) : 0;
      B.monthTile(ctx, i, t, { k: j === 0 ? 1 : k, pay: payIn, empty: .8 + .2 * lit, lit });
      ctx.restore();
    }
  };
  row(0, t8 + .45);
  if (t > tTwo - .25) row(1, tTwo - .25);
  // the cap line(s) (2.12) and the labels at the right end
  const x1 = B.STRIP.x0 + B.STRIP_RECT[2], RX = x1 + 26;
  for (let r = 0; r < 2; r++) { const u = r === 0 ? span(t, tCap - .1, tCap + .5) : span(t, tTwo + .5, tTwo + 1.0); if (u <= 0) continue;
    const [, sy, , sh] = B.slotRect(r * 12), y = sy + sh * .5 - 1, x0 = B.STRIP.x0 - 6;
    ctx.save(); ctx.setLineDash([12, 8]); ctx.strokeStyle = GOLD.core; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(lerp(x0, x1 + 6, sineIO(u)), y); ctx.stroke(); ctx.restore(); }
  const [, r0y, , r0h] = B.slotRect(0), [, r1y] = B.tileRect(12);
  caps(ctx, 'CAPPED', RX, r0y + r0h * .5 + 9, span(t, tCap + .1, tCap + .55), { size: 24, col: GOLD.core, spacing: .2 });
  caps(ctx, 'UP TO', RX, r1y + 52, span(t, tTwo + .1, tTwo + .6), { size: 20, col: P.cream, spacing: .2 });
  caps(ctx, '24 MONTHS', RX, r1y + 86, span(t, tTwo + .25, tTwo + .75), { size: 26, col: GOLD.lit, spacing: .16 });
  // the seal (2.10): rises out of the city and settles under the strip; the half pay flows up out of it into the slots (2.11)
  const sr = expoOut(span(t, tGov - .3, tGov + .45)), sy = lerp(1010, SEAL3[1], sr);
  if (sr > 0) {
    const fl = span(t, tHalf - .45, tHalf + .15) * (1 - span(t, tHalf + .6, tHalf + 1.2)), yTop = B.tileRect(0)[1] + B.STRIP.h;
    if (fl > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.lin(ctx, 0, sy - SEAL3[2], 0, yTop, [[0, rgba(GOLD.lit, .55 * fl)], [1, rgba(GOLD.lit, .08 * fl)]]); ctx.fillRect(SEAL3[0] - 6, yTop, 12, sy - SEAL3[2] - yTop); ctx.restore(); }
    K.seal(ctx, 'round', SEAL3[0], sy, SEAL3[2], 1, t, { col: GOLD.lit, a: clamp(sr * 2) });
  }
  caps(ctx, 'THE GOVERNMENT PAYS', SEAL3[0], 836, span(t, tGov + .1, tGov + .6) * (1 - span(t, tF - .3, tF + .1)), { size: 24, col: GOLD.lit, align: 'center', spacing: .2 });
  ctx.restore();
  // type in screen space, centred over the strip: the caps line above the strip, the questions
  const mx = B.toS(c, B.STRIP_CX, 0)[0], out8 = 1 - span(t, t10 - .05, t10 + .35);
  if (out8 > 0) capsRow(ctx, [['A YEAR WITHOUT PAY', span(t, tWP - .08, tWP + .35) * out8, P.cream], ["= A YEAR'S SALARY", span(t, tYS - .08, tYS + .35) * out8, KG]], mx, 292, 30);
  if (t > tF - .5) capsRow(ctx, [['AGE 40+', span(t, tF - .1, tF + .3)], ['· FULL TIME', span(t, tFT - .1, tFT + .3)], ['· 50 % OF WHAT YOU EARNED', span(t, tHalf - .05, tHalf + .35), GOLD.lit]], mx, 292, 28);
  K.question(ctx, 'Who pays for that year?', mx, 206, 84, span(t, tWho - .2, tWho + .7) * (1 - span(t, tGov + .5, tGov + .95)), { warm: 'pays' });
  K.question(ctx, 'Switch to where?', mx, 206, 92, span(t, t13 + .05, tSw + .35), { warm: 'where' });
  K.source(ctx, 'SOURCE: OECD EMPLOYMENT OUTLOOK 2025 · NON-FORMAL TRAINING · 23 EUROPEAN COUNTRIES · DATA 2023', span(t, tOne, tOne + .6) * (1 - span(t, t8 + .3, t8 + .7)));
  K.source(ctx, 'SOURCE: SKILLSFUTURE SINGAPORE · MID-CAREER TRAINING ALLOWANCE · SINCE 10 MAR 2025', span(t, tF, tF + .6) * (1 - span(t, t14 - .7, t14 - .3)));
}

// ---------------------------------------------------------------- S4 wiring a new house: ~72,700 openings a year
const cam4 = (t, R) => { const e = sineIO(span(t, R['2.14'] - .6, R['2.15'] + .4)); return { z: 1 + .07 * e, cx: lerp(960, 920, e), cy: lerp(540, 520, e) }; };
function drawS4(ctx, t, s) {
  const tS = s.w('seventy thousand'), tE = s.w('electrician');
  B.wiringScene(ctx, t, { cam: cam4(t, s.R) });
  const u = span(t, tS - .25, tS + 1.2);
  if (u > 0) { ctx.save(); ctx.globalAlpha *= clamp(u * 4); K.rollNum(ctx, 0, 72700, 1488, 372, 124, u, { fmt: (v) => '~' + v.toLocaleString('en-US'), col: P.cream, align: 'center' }); ctx.restore(); }
  caps(ctx, 'ELECTRICIAN OPENINGS A YEAR', 1488, 430, span(t, tE - .1, tE + .4), { size: 25, col: GOLD.lit, align: 'center', spacing: .18 });
  caps(ctx, 'UNITED STATES · 2025–2035', 1488, 470, span(t, s.w('next decade') - .1, s.w('next decade') + .4), { size: 20, col: P.cream, align: 'center', spacing: .2 });
  K.source(ctx, 'SOURCE: BLS OCCUPATIONAL OUTLOOK HANDBOOK · ELECTRICIANS · PROJECTION 2025–35', span(t, tS, tS + .6));
}

// ---------------------------------------------------------------- S5 the mechanism
const cam5 = (t, R) => { const e = sineIO(span(t, R['2.15'] + .8, R['2.16'] + .2)); return { z: 1 + .045 * e, cx: 960, cy: lerp(540, 520, e) }; };
const deskMini = (t) => (c) => B.deskScene(c, t, { cam: { z: 1.22, cx: 1110, cy: 600 }, work: 1, empty: true });   // your desk, your chair empty
const wireMini = (t) => (c) => B.wiringScene(c, t, { cam: { z: 1.0, cx: 960, cy: 540 } });
function drawS5(ctx, t, s) {
  const tL = s.w('lose your'), tP = s.w('paid while'), tLaw = s.w('by law');
  K.ground(ctx, t, { glow: [960, 560, 1100, .45], col: mixHex(P.blue0, CH[2].col, .15), stars: 40, seed: 33 });
  ctx.save(); B.camApply(ctx, cam5(t, s.R));
  const w0 = tP + .2, w1 = tLaw + .45, wk = t < w0 ? -1 : .5 * (1 - (1 - span(t, w0, w1)) ** 2);
  B.mechanism(ctx, t, { lost: span(t, tL + .1, tL + .9), deck: sineIO(span(t, tP - .2, tP + .65)), walk: wk, moving: t < w1 - .05, seal: span(t, tLaw - .08, tLaw + .45),
    lab: { r: span(t, s.a + .9, s.a + 1.4), l: span(t, tL - .05, tL + .4), paid: span(t, tP + .1, tP + .6) }, left: deskMini(t), right: wireMini(t) });
  ctx.restore();
}

// ---------------------------------------------------------------- S6 the timesheet: line 2 fills apricot (wow)
const cam6 = (t, R) => { const e = sineIO(span(t, R['2.16'] - .4, R['2.17'] + .2)); return { z: 1 + .075 * e, f: [960, 433] }; };
const line2Band = (t, R) => { const c = cam6(t, R), g = K.sheetGeom(B.BIGS.x, B.BIGS.y, B.BIGS.w), [tx, ly, tw, lh] = g.texts[1], w = g.w;
  return B.zr([tx - w * .02, ly + lh * .1, tw + w * .045, lh * .8], c.z, c.f[0], c.f[1]); };
const line2Rect = (t, R) => { const c = cam6(t, R), g = K.sheetGeom(B.BIGS.x, B.BIGS.y, B.BIGS.w); return B.zr(g.lines[1], c.z, c.f[0], c.f[1]); };
// the whole mechanism (both plates, the span, you on it) lifts out and lands in line 2, at the line's height, centred
const MECH_ALL = [230, 255, 1460, 391];
const mechIn2 = (t, R) => { const r = line2Rect(t, R), w = r[3] * MECH_ALL[2] / MECH_ALL[3]; return [r[0] + r[2] / 2 - w / 2, r[1], w, r[3]]; };
function drawS6(ctx, t, s) {
  const tN = s.w('no to being'), f = span(t, tN - .1, tN + .95), c = cam6(t, s.R), settle = B.pulse(t, tN + .8, .6);
  K.ground(ctx, t, { glow: [960, 470, 1050, .5], col: mixHex(P.blue0, CH[2].col, .22 * smooth(f)), stars: 40, seed: 18 });
  ctx.save(); B.zoomAt(ctx, c.z * (1 + .006 * settle), c.f[0], c.f[1]);
  B.bigSheet(ctx, t, { lit: 0, lines: [{ fill: 1 }, { fill: f }, {}, {}], hi: f < .12 ? 2 : 0, won: 2, f, bloom: B.pulse(t, tN + .7, 1.2), box: { text: '___' } });
  ctx.restore();
}

// ---------------------------------------------------------------- S7 the net under the ledge, the disc on the ledge → MR 2
// the cut frame: the disc at chapter card 3's sign disc (K.chapterSign 'frame': centre (0, -.1 s), r .17 s of the card's sign)
const SG3 = { x: CBX + CBW * .115, y: CBY + CBH * .5 - .1 * CBH * .7, r: .17 * CBH * .7 };   // (374.8, 441.56), r 34.75
const ZE = 1.4, RD = SG3.r / ZE, DX = 960 + (SG3.x - 960) / ZE, DY = B.LEDGE.top - RD, CYE = DY + (540 - SG3.y) / ZE;
function camS7(t, s) {
  const t18 = s.r('2.18');
  return B.camKeys(t, [[s.a - .6, { z: 1, cx: 960, cy: 670 }], [t18 - .15, { z: 1.035, cx: 960, cy: 656 }], [t18 + 2.0, { z: ZE, cx: 960, cy: CYE }]]);
}
const netRect = (t, s) => { const N = B.LEDGE.net; return B.rectS(camS7(t, s), [N.NL[0], N.FL[1] - 20, N.NR[0] - N.NL[0], N.NL[1] - N.FL[1] + 60]); };
function discX(t, s) {   // creeps toward the block, nudges it on "pushes", settles back to the cut position
  const tW = s.w('Who decides'), tP = s.w('pushes');
  if (t < tP - .2) return lerp(470, 520, sineIO(span(t, tW, tP - .2)));
  if (t < tP + .15) return lerp(520, DX + 23, expoIn(span(t, tP - .2, tP + .15)) * .3 + span(t, tP - .2, tP + .15) * .7);
  return lerp(DX + 23, DX, sineIO(span(t, tP + .35, tP + 1.0)));
}
function drawS7(ctx, t, s) {
  const tA = s.w('after you'), tW = s.w('Who decides'), c = camS7(t, s), dx = discX(t, s);
  K.ground(ctx, t, { glow: [960, 640, 1100, .38], col: mixHex(P.blue0, CH[2].col, .12), stars: 60, seed: 44 });
  const bx = Math.max(DX + RD, dx + RD);   // the block's left edge: pushed by the disc, then it stays
  const settle = smooth(span(t, s.w('pushes') + .2, s.w('pushes') + 1.0));
  ctx.save(); B.camApply(ctx, c);
  B.ledgeNet(ctx, t, { block: Math.max(bx, t > s.w('pushes') ? DX + RD + 23 * smooth(span(t, s.w('pushes') - .05, s.w('pushes') + .35)) : bx), disc: [dx, DY + drift(t, 3, 3) / ZE * settle, RD, 1] });
  caps(ctx, 'ONLY AFTER YOU FALL', 1390, 666, span(t, tA - .1, tA + .4) * (1 - span(t, s.r('2.18') + .5, s.r('2.18') + 1.3)), { size: 30, col: mixHex(CH[2].col, '#ffe6cf', .35), align: 'center', spacing: .2 });
  ctx.restore();
  K.question(ctx, 'Who decides whether A.I. pushes you out?', 1300, 300, 66, span(t, tW - .05, tW + 1.1), { warm: 'decides', w: 760 });
}

export default async function c05(Tm, R) {
  const S1 = { id: '2.01', out: { k: 'fn', lead: .3, dur: 1.45, fn: K.morphFn((t) => signArc(t, S1.h), (t) => ypArcS(t, S2.h), { pushA: .94, fade: .2, radius: 22 }) }, draw: drawS1 };
  const S2 = { id: '2.02', out: { k: 'iris', lead: .6, dur: 1.9, c: retS, pushA: .35 }, draw: drawS2 };
  const S3 = { id: '2.06', out: { k: 'fn', lead: .45, dur: 1.35, fn: K.shrinkFn((t) => strip3(t, S3.h), (t) => B.rectS(cam4(t, R), B.BRK), { fadeFrom: .55, fadeTo: .93, radius: 16 }) }, draw: drawS3 };
  const S4 = { id: '2.14', out: { k: 'pull', lead: .5, dur: 2.3, ease: K.trapEase(.3), fadeFrom: .6, fadeTo: .97, radius: 8, win: (t) => B.rectS(cam5(t, R), B.MECH.plate.r) }, draw: drawS4 };
  const S5 = { id: '2.15', out: { k: 'fn', lead: .35, dur: 1.6, fn: B.liftFn((t) => B.rectS(cam5(t, R), MECH_ALL), (t) => mechIn2(t, R), { ease: (u) => quartIO(clamp(u / .8)), aspect: true, arc: 24, radius: 18, bg: .5, reveal: true, ring: CH[2].col, fadeFrom: .84, fadeTo: 1 }) }, draw: drawS5 };
  const S6 = { id: '2.16', out: { k: 'fn', lead: .2, dur: 1.35, fn: K.morphFn((t) => line2Band(t, R), (t) => netRect(t, S7.h), { pushA: .95, fade: .2, radius: 18 }) }, draw: drawS6 };
  const S7 = { id: '2.17', out: { k: 'cut' }, draw: drawS7 };
  return [S1, S2, S3, S4, S5, S6, S7];
}
