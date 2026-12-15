// Film 97 · c01 HOOK (H.01–T.14, LEAD; the quality bar for c02–c10, docs/BRIEF-builders.md). Five shots, four carriers, no cut:
// S1 'H.01' THE LEITBILD (frame 0 = thumbnail A): the timesheet sun over the night town, you on the walkway. WORK → YOUR JOB on "Your job",
//    IN 2050 pulses on "twenty fifty", caps IF WE GET A.I. RIGHT · H.02 the title leaves upward, the camera sinks to your block of flats:
//    dawn on "Monday", your window lights on "morning"                      carrier: PORTAL into your lit window (trapEase, 1.9 s) →
// S2 'H.03' THE TABLE from above in the window light: RENT gets its gold PAID ("paid"), WORK ✓ ("work"), NO WORK ✓ ("not"); your time card
//    lies beside it · H.04 your hand (yellow sleeve) takes the card           carrier: the card opens the street (revealFn) →
// S3 'H.04' THE STREET, Monday morning 2050: you walk to the open workshop (no door), card in hand · H.05 the card goes into the terminal:
//    IN · BY CHOICE ("chose"), the lamp comes on and the room turns gold (the hero light), you step in; WORK YOU CHOSE
//                                                                          carrier: the street shrinks into the workbench panel (shrinkFn) →
// S4 'T.01' TODAY (one explainer shot, every sentence its own state): three workplaces, an hour block lifts off each screen (SAVED HOURS,
//    "saving") · T.02 they sink, WORK YOU CHOOSE? · T.03 the blocks fall into one day bar, SHORTER? → LONGER · T.04 NO A.I. 7.6 H vs A.I.
//    USERS 8.4–9.1 H · T.05 UP TO +1.5 H · T.06 YOUR DAY, a machine disc sweeps it, the end stays: NOT UP TO THE MACHINES · T.07 the disc
//    clones, a time card unrolls under each: GERMANY / UNITED STATES, SAME TECHNOLOGY · T.08 1,331 H vs 1,796 H · T.09 SAME MACHINES · T.10
//    two different seals: DIFFERENT DEALS · T.11 a FORECAST line, struck: NOT A FORECAST · the cards slide together
//                                                                          carrier: PULL (the camera pulls back: the cards lie on a table) →
// S5 'T.12' A NEGOTIATION: the two cards on the table, people on both sides, a lamp; the cards slide to the ends · T.13 YOUR hand (the
//    yellow sleeve of H.04) puts a gold hour block on the table: YOUR HOURS · T.14 then the empty card NO beside it; it glows on "say no",
//    the camera pushes in, the word sinks out of the field
// Hand-over to c02 (M.01): out = PORTAL into the NO field (C01_NO(t, s) = its inner rect on screen, lead 1.1, dur 2.4). c02's first shot
// { id: 'M.01' } draws the ELON MUSK name card on night blue, full frame; it is seen inside the field from M.01 − 1.1 s, fills the frame
// at ≈ M.01 + .75 s, and the portal ends at M.01 + 1.3 s (draw it for t < s.a too).
import * as K from '../lib/f97_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, expoIn, back, drift, big, caps, measure, maskLine, rise, T, halo,
  GOLD, STEEL, SHEET, KG, WIN, CH, WORLD, STREET, INK, PAPER, NIGHT } = K;

// ---------------------------------------------------------------- shared
const zoomAt = (ctx, z, fx, fy) => { ctx.translate(fx, fy); ctx.scale(z, z); ctx.translate(-fx, -fy); };
const zr = (r, z, fx, fy) => [fx + (r[0] - fx) * z, fy + (r[1] - fy) * z, r[2] * z, r[3] * z];
const zp = (p, z, fx, fy) => [fx + (p[0] - fx) * z, fy + (p[1] - fy) * z];
const pulse = (t, t0, d = .5) => Math.sin(Math.PI * span(t, t0, t0 + d));
// a line that swaps: `a` leaves upward, `b` rises from below inside one invisible mask (Inter caps, the thumbnail's title type)
function swapLine(ctx, a, b, x, y, size, u, o = {}) {
  const e = quartIO(u); ctx.save(); ctx.beginPath(); ctx.rect(0, y - size * 1.02, W, size * 1.32); ctx.clip();
  if (e < 1) T(ctx, a, x, y - e * size * 1.15, { size, weight: 600, col: o.colA ?? P.cream, align: 'center', glow: true });
  if (e > 0) T(ctx, b, x, y + (1 - e) * size * 1.15, { size, weight: 600, col: o.colB ?? P.cream, align: 'center', glow: true });
  ctx.restore();
}

// ================================================================ S1 the leitbild: the timesheet sun over the night town (thumbnail A)
const HWIN = WORLD.home, WC = [HWIN[0] + HWIN[2] / 2, HWIN[1] + HWIN[3] / 2];
function camS1(t, s) {
  const tR = s.w('right'), e = sineIO(span(t, tR + .1, s.w('morning') + .45));   // the push ends where the portal takes over
  const z0 = 1 + .035 * sineIO(span(t, 0, tR + .2)), z = Math.exp(lerp(Math.log(z0), Math.log(3.3), e));
  return { x: e * (WC[0] - 960) / .8 + drift(t, 4, 1) * (1 - e), y: e * (WC[1] - 540) / .8 - 12 * sineIO(span(t, 0, tR + .2)) + drift(t, 2, 3) * (1 - e), z, fx: 960, fy: 540 };
}
const S1win = (t, s) => K.viewRect(camS1(t, s), .8, ...HWIN);
function drawS1(ctx, t, s) {
  const tM = s.w('Monday'), tm = s.w('morning'), c = camS1(t, s);
  K.sheetWorld(ctx, t, { cam: c, dawn: sineIO(span(t, tM - .35, tm + .9)), home: span(t, tm - .08, tm + .28),
    you: { x: 958 - 9 * t, y: WORLD.gy + 2 * t, h: 128 + 3 * t, walk: 46 * t, view: 'back', look: .2 } });
  // the title: frame 0 = the thumbnail type; it swaps to the spoken words, then leaves upward with the sky as the camera sinks
  const tY = s.w('Your job'), tT = s.w('twenty fifty'), tI = s.w('if we'), tR = s.w('right');
  const ex = sineIO(span(t, tR + .2, tR + 1.25)); if (ex >= 1) return;
  ctx.save(); ctx.globalAlpha *= 1 - smooth(span(ex, .3, .95)); ctx.translate(0, -320 * ex);
  swapLine(ctx, 'WORK', 'YOUR JOB', W / 2, 222, 204, span(t, tY - .12, tY + .32));
  const g = pulse(t, tT - .05, .7);
  T(ctx, 'IN 2050', W / 2, 394, { size: 204, weight: 600, col: mixHex(KG, '#ffd978', .35 * g), align: 'center', glow: true });
  caps(ctx, 'IF WE GET A.I. RIGHT', W / 2, 442, span(t, tI - .08, tI + .4), { size: 28, col: P.cream, align: 'center', spacing: .32 });
  ctx.restore();
}

// ================================================================ S2 the table from above: rent PAID, your time card, your hand
const RC = [720, 520, 330], CARD0 = [1255, 556, 290];   // receipt [x, y, w] · time card [x, y, w] (a small timesheet, h = 1.25 w)
function cardState(t, s) {   // the time card: where it is and how big, while your hand takes and lifts it
  const tY = s.w('You go'), gr = span(t, tY + .1, tY + .3), lift = span(t, tY + .28, tY + 1.2), e = quartIO(lift);
  const x = CARD0[0] + 40 * e, y = CARD0[1] - 70 * e + 8 * (1 - gr) * 0, w = CARD0[2] * (1 + .16 * e), rot = .06 * (1 - quartIO(gr)) + .0;
  return { x, y, w, rot, gr, lift: e, tY };
}
const camS2 = (t, s) => 1.025 + .045 * sineIO(span(t, s.a - .3, s.r('H.04') + 1.2));
function S2card(t, s) { const c = cardState(t, s), z = camS2(t, s), h = c.w * K.SHEET_AR; return zr([c.x - c.w / 2, c.y - h / 2, c.w, h], z, 980, 540); }
function drawS2(ctx, t, s) {
  const tP = s.w('paid'), tW = s.w('work or'), tN = s.w('not'), c = cardState(t, s), z = camS2(t, s);
  ctx.save(); zoomAt(ctx, z, 980, 540);
  K.tableTop(ctx, t, { light: .85 + .15 * smooth(span(t, s.a - .4, s.a + .8)), cup: [1530, 250] });
  K.receipt(ctx, t, { x: RC[0], y: RC[1], w: RC[2], rot: -.05, stamp: span(t, tP - .12, tP + .28), checks: [span(t, tW - .06, tW + .3), span(t, tN - .06, tN + .3)] });
  // the time card (your timesheet, small): it lies there, then your hand lifts it toward you
  const sh = 1 + 2.2 * c.lift;
  ctx.save(); ctx.translate(10 * sh, 16 * sh); ctx.globalAlpha *= .4 - .15 * c.lift; ctx.fillStyle = P.night0; ctx.beginPath(); ctx.roundRect(c.x - c.w / 2, c.y - c.w * 1.25 / 2, c.w, c.w * 1.25, c.w * .05); ctx.fill(); ctx.restore();
  K.timesheet(ctx, t, { x: c.x, y: c.y, w: c.w, lit: 0, ink: .5, rot: c.rot, glow: false });
  // your hand: in from the bottom right, takes the card by its right edge, lifts it
  const tY = c.tY, reach = expoOut(span(t, tY - .45, tY + .12)), gx = c.x + c.w * .47, gy = c.y + c.w * .22;
  if (reach > 0) {
    const ang = -2.5, L = 112, tip = [gx - 8, gy], wx = tip[0] - Math.cos(ang) * L * 1.72, wy = tip[1] - Math.sin(ang) * L * 1.72;
    K.sleeveHand(ctx, lerp(wx + 640, wx, reach), lerp(wy + 420, wy, reach), ang, L, t, { pose: c.gr > .5 ? 'hold' : 'open', curl: c.gr * .35, light: .8 });
  }
  ctx.restore();
}

// ================================================================ S3 the street, Monday morning 2050: to the workshop, card in, IN · BY CHOICE
const YOU_H = 330, STOP = STREET.terminal - 86;          // you stop left of the terminal post
function youX(t, s) {   // you walk at 230 px/s, glide to a stop left of the terminal (arrival tA), and step in to the bench once the card is in
  const tA = s.w('this is') + .3, v = 230, T0 = .5, inT = s.w('chose') + .55, k = clamp((t - (tA - T0)) / T0);
  const x0 = t < tA - T0 ? STOP - v * T0 / 2 - v * (tA - T0 - t) : STOP - v * T0 / 2 + v * T0 * (k - k * k / 2);   // speed v → 0 at tA
  const inside = sineIO(span(t, inT, inT + 1.3)), x = x0 + 230 * inside;
  return { x, walk: x, moving: t < tA - .08 || (inside > .02 && inside < .98), tA, inT, inside };
}
function camS3(t, s) {   // follows you (you at x ≈ 700), settles on you + terminal + bench, then leans in as you step to the bench
  const y = youX(t, s), settle = sineIO(span(t, y.tA - 1.3, y.tA + .5)), into = sineIO(span(t, y.inT, y.inT + 1.8));
  return { x: lerp(y.x - 747, 870, settle) + 150 * into, y: 0, z: 1.22 + .12 * into, fx: 960, fy: 800 };
}
function drawS3(ctx, t, s) {
  const y = youX(t, s), c = camS3(t, s), tC = s.w('chose'), card = span(t, tC - .55, tC - .12);
  const r = K.street2050(ctx, t, { cam: c, dawn: .85, shopLamp: span(t, tC + .15, tC + .55), terminal: { text: 'IN · BY CHOICE', u: span(t, tC - .04, tC + .28), card }, termScale: 1.8 });
  // you (in the plane of the pavement: the same camera)
  K.view(ctx, c, 1, () => {
    const reach = sineIO(span(t, tC - .8, tC - .35)) * (1 - sineIO(span(t, tC + .1, tC + .55)));
    const walking = y.moving && reach < .05, gy = STREET.gy;
    const o = walking ? { pose: 'walk', walk: K.walkPhase(y.walk, YOU_H), dir: 1, look: .12 } : { pose: 'stand', view: 'side', dir: 1, look: .18, armR: [lerp(.25, 1.42, reach), lerp(.2, 1.62, reach)] };
    const hands = K.you(ctx, y.x, gy, YOU_H, o);
    if (card <= 0 && hands && hands.R) { const [hx, hy] = hands.R; ctx.save(); ctx.translate(hx, hy); ctx.rotate(walking ? .1 * Math.sin(K.walkPhase(y.walk, YOU_H)) : -.2); ctx.fillStyle = SHEET.paper; ctx.fillRect(-9, -26, 22, 28); ctx.fillStyle = rgba(SHEET.ink2, .5); ctx.fillRect(-5, -20, 14, 2); ctx.fillRect(-5, -14, 14, 2); ctx.restore(); }
  });
  caps(ctx, 'WORK YOU CHOSE', W / 2, 150, span(t, tC + .2, tC + .7), { size: 34, col: KG, align: 'center', spacing: .32 });
}

// ================================================================ S4 TODAY: saved hours, longer days, same machines, different deals
const PANEL = [[100, 290, 560, 380], [680, 290, 560, 380], [1260, 290, 560, 380]], KINDS = [['bench', 'A WORKSHOP'], ['till', 'A SHOP'], ['desk', 'AN OFFICE']];
const BX = 470, UNIT = 118, ROW1 = 430, ROW2 = 590;           // the bars: zero line x, px per hour, rows
const CARDS = [[450, 330], [1090, 330]];                       // T.07-T.11: GERMANY / UNITED STATES time cards (top left; TCW × TCH)
const DISC = (i) => [CARDS[i][0] + TCW / 2, 262];
function drawS4(ctx, t, s) {
  const t1 = s.r('T.01'), t2 = s.r('T.02'), t3 = s.r('T.03'), t4 = s.r('T.04'), t5 = s.r('T.05'), t6 = s.r('T.06'), t7 = s.r('T.07'), t8 = s.r('T.08'), t9 = s.r('T.09'), t10 = s.r('T.10'), t11 = s.r('T.11'), t12 = s.r('T.12');
  // the ground: as the camera pulls back into S5 it dissolves, so the two cards are seen lying on the table at once (no picture-in-picture)
  const gA = 1 - smooth(span(t, t12 - .25, t12 + .12));
  if (gA > 0) { ctx.save(); ctx.globalAlpha *= gA; K.ground(ctx, t, { glow: [960, 470, 1000, .42], stars: 40, seed: 12 }); ctx.restore(); }
  const tS = s.w('saving'), tO = s.w('other way'), tU = s.w('use A.I.'), tL = s.w('longer days'), tH = s.w('hour and'), tMa = s.w('machines'), tG = s.w('Germans and'), tSame = s.w('same technology'), tF = s.w('far fewer'), tSM = s.w('Same machines'), tD = s.w('Different'), tFo = s.w('forecast');
  // ---- A: three workplaces of today; hour blocks lift off their screens
  const sink = (i) => expoIn(span(t, t2 - .05 + i * .08, t2 + .55 + i * .08));   // the workplaces drop away fast
  // a moving hold: the camera leans slowly into the three workplaces while the sentence runs (they are a picture, not a slide)
  const zA = 1 + .045 * sineIO(span(t, s.a + .4, t2 + .4)), PF = [960, 480];
  const lifts = [];
  PANEL.forEach((p, i) => {
    const u = i === 0 ? 1 : span(t, s.a + .2 + i * .22, s.a + 1.0 + i * .22), k = sink(i);
    if (k >= 1) { lifts.push(null); return; }
    ctx.save(); ctx.translate(0, 560 * k); zoomAt(ctx, zA, PF[0], PF[1]); ctx.globalAlpha *= 1 - smooth(span(k, .4, 1));
    const pt = K.workplace(ctx, KINDS[i][0], p[0], p[1], p[2], p[3], t, { u, label: KINDS[i][1] });
    ctx.restore(); lifts.push(pt && [PF[0] + (pt[0] - PF[0]) * zA, PF[1] + (pt[1] - PF[1]) * zA + 560 * k]);
  });
  // the three hour blocks: lift (A) → drift without a place (B) → fall into one day bar (C) → that bar is row 1 (D)
  const BW = UNIT - 5, BH = 46, src = PANEL.map((p, i) => lifts[i] || [p[0] + p[2] * [.55, .48, .45][i], p[1] + p[3] * .5]);
  const blockAt = (i) => {
    const l = expoOut(span(t, tS + i * .28, tS + .9 + i * .28)); if (l <= 0) return null;
    const F = [PANEL[i][0] + PANEL[i][2] / 2, 214], Cc = [840 + i * 120, 300 + 16 * Math.sin(t * .9 + i * 2)], dr = sineIO(span(t, t2 + .15 + i * .1, t2 + 1.7 + i * .1));
    const slot = [BX + (5 + i) * UNIT + UNIT / 2, ROW1 + 110], fall = expoIn(span(t, t3 + .25 + i * .07, t3 + .75 + i * .07));
    let p = [lerp(src[i][0], F[0], l), lerp(src[i][1], F[1], l) + drift(t, 4, i)];
    p = [lerp(p[0], Cc[0], dr), lerp(p[1], Cc[1], dr)];
    p = [lerp(p[0], slot[0], fall), lerp(p[1], slot[1], fall)];
    return { p, l, fall };
  };
  const blocks = [0, 1, 2].map(blockAt);
  caps(ctx, 'SAVED HOURS', W / 2, 140, span(t, tS + .6, tS + 1.1) * (1 - span(t, t2 + .3, t2 + .7)), { size: 26, col: GOLD.lit, align: 'center', spacing: .3 });
  // ---- B: the question
  const qIn = span(t, t2 + .75, t2 + 1.45) * (1 - span(t, t3 - .05, t3 + .4));   // the question rises once the workplaces are gone
  if (qIn > 0) K.question(ctx, 'Work you choose?', W / 2, 600, 128, qIn, { warm: 'choose', w: 1400 });
  // ---- C + D + E + F: the day bars
  const dayIn = span(t, t3 + .2, t3 + 1.0), merge = sineIO(span(t, t6 + .1, t6 + 1.0)), barsOut = expoIn(span(t, t7 - .55, t7 + .2));   // gone before the cards unroll
  if (dayIn > 0 && barsOut < 1) {
    ctx.save(); ctx.globalAlpha *= 1 - smooth(barsOut); ctx.translate(0, 120 * barsOut);
    // row 1: the day bar of C, then NO A.I. 7.6 h (D); the first five hours rise from the zero line, the saved three fall in
    const toRow = sineIO(span(t, t4 - .2, t4 + .6)), y1 = lerp(ROW1 + 110, ROW1, toRow), len1 = lerp(8, 7.6, toRow), yM = lerp(y1, (ROW1 + ROW2) / 2, merge);
    const grow = lerp(len1, lerp(7.6, 8.75, smooth(span(t, tL - .1, tL + .6))), merge);
    K.hourBar(ctx, t, { x: BX, y: lerp(y1, yM, merge), unit: UNIT, hours: Math.min(grow, 5 + (blocks.every((b) => b && b.fall >= 1) ? 3 : 0)), u: dayIn, label: toRow > .5 ? (merge > .5 ? 'YOUR DAY' : 'NO A.I.') : 'A WORKDAY', value: toRow > .5 && merge < .5 ? '7.6 h' : null, h: 46 });
    // the arrow above the end of the day bar: SHORTER? (what you'd expect) → LONGER (on "the other way")
    const ar = span(t, t3 + .5, t3 + 1.0) * (1 - span(t, t4 - .1, t4 + .3)), flip = sineIO(span(t, tO - .1, tO + .35));
    if (ar > 0) { const ax = BX + 8 * UNIT, ay = ROW1 + 32; ctx.save(); ctx.globalAlpha *= ar; ctx.strokeStyle = mixHex(INK.sub, GOLD.lit, flip); ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      const dir = lerp(-1, 1, flip), len = 150; ctx.beginPath(); ctx.moveTo(ax - len / 2 * dir, ay); ctx.lineTo(ax + len / 2 * dir, ay); ctx.moveTo(ax + len / 2 * dir - 18 * dir, ay - 14); ctx.lineTo(ax + len / 2 * dir, ay); ctx.lineTo(ax + len / 2 * dir - 18 * dir, ay + 14); ctx.stroke(); ctx.restore();
      caps(ctx, 'SHORTER?', ax, ay - 34, ar * (1 - flip), { size: 26, col: INK.sub, align: 'center' }); caps(ctx, 'LONGER', ax, ay - 34, ar * flip, { size: 28, col: GOLD.lit, align: 'center', spacing: .24 }); }
    // row 2: A.I. USERS 8.4-9.1 h (D), its extra stretch glows (E); rows merge into one bar (F)
    const r2 = span(t, tU - .1, tU + 1.2);
    if (r2 > 0 && merge < 1) {
      ctx.save(); ctx.globalAlpha *= 1 - smooth(merge);
      K.hourBar(ctx, t, { x: BX, y: lerp(ROW2, (ROW1 + ROW2) / 2, merge), unit: UNIT, hours: 8.4, range: span(t, tL - .2, tL + .3) > 0 ? [8.4, 9.1] : null, u: r2 * (span(t, tL - .2, tL + .5) > 0 ? 1 : .985), label: 'A.I. USERS', value: span(t, tL, tL + .4) > 0 ? '8.4–9.1 h' : null, glowFrom: span(t, tH - .2, tH + .2) > 0 ? 7.6 : null });
      ctx.restore();
    }
    // the bracket over the extra stretch: UP TO +1.5 H
    const br = span(t, t5 - .05, t5 + .5) * (1 - span(t, t6 + .1, t6 + .5));
    if (br > 0) { K.bracket(ctx, BX + 7.6 * UNIT, BX + 9.1 * UNIT, ROW1 - 62, br, 'UP TO +1.5 H', { size: 30 });
      ctx.save(); ctx.setLineDash([6, 8]); ctx.strokeStyle = rgba(GOLD.lit, .55 * br); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(BX + 7.6 * UNIT, ROW1 - 40); ctx.lineTo(BX + 7.6 * UNIT, ROW2 + 30); ctx.stroke(); ctx.restore(); }
    K.source(ctx, 'SOURCE: ACTIVTRAK · KNOWLEDGE WORKERS · APR–SEP 2026 · A CORRELATION', span(t, tU, tU + .6) * (1 - span(t, t6 + .2, t6 + .6)));
    ctx.restore();
  }
  // the saved blocks while they float (A-C); once they have fallen, the day bar draws them
  blocks.forEach((b, i) => { if (!b || b.fall >= 1) return; K.hourBlock(ctx, b.p[0] - BW / 2, b.p[1] - BH / 2, BW, BH, { glow: .6 + .4 * Math.sin(t * 2 + i), a: clamp(b.l * 3) }); });
  // ---- F: the machine disc sweeps over the bar; the blocks light as it passes, the bar's end stays
  const dIn = span(t, t6 + .5, t6 + 1.0), sweep = sineIO(span(t, t6 + .7, tMa + .2));
  const cl = sineIO(span(t, t7, t7 + .8)), home = sineIO(span(t, t7 - .5, t7 + .1));
  if (dIn > 0) {
    const dx = lerp(BX - 60, BX + 8.75 * UNIT + 80, sweep), dy = lerp(ROW1 - 20, 300, 0);
    const p0 = [lerp(dx, 960, home), lerp(dy + 18 * Math.sin(t * 1.3), 262, home)];
    if (cl < 1) K.machine(ctx, p0[0], p0[1], 38, t, { a: dIn * (1 - smooth(span(cl, .5, 1))), think: .4 });
    for (let i = 0; i < 2; i++) if (cl > 0) { const q = DISC(i); K.machine(ctx, lerp(960, q[0], cl), lerp(262, q[1], cl), 38 * (1 + .12 * (pulse(t, tSM - .05, .45) + pulse(t, tSM + .35, .45))), t, { a: clamp(cl * 2) * (1 - span(t, t11 + .2, t11 + .8)), think: .4 }); }
    // the light it casts on the bar as it passes (cause → effect, 60 ms later)
    if (sweep > 0 && sweep < 1 && merge > .9) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.rad(ctx, dx, (ROW1 + ROW2) / 2, 120, [[0, rgba(K.CYAN.body, .35)], [1, rgba(K.CYAN.body, 0)]]); ctx.fillRect(dx - 130, (ROW1 + ROW2) / 2 - 80, 260, 160); ctx.restore(); }
  }
  caps(ctx, 'NOT UP TO THE MACHINES', W / 2, 760, span(t, tMa - .15, tMa + .35) * (1 - span(t, t7 - .55, t7 - .1)), { size: 32, col: P.cream, align: 'center', spacing: .26 });
  // ---- G-K: the two time cards (GERMANY / UNITED STATES)
  const apart = sineIO(span(t, t11, t11 + .9)), together = sineIO(span(t, t12 - .75, t12 - .1));
  CARDS.forEach((cr, i) => {
    const u = span(t, tG + .6 + i * .25, tG + 1.3 + i * .25); if (u <= 0) return;   // unrolls once its disc has arrived
    const sc = lerp(1, .86, apart), ox = lerp(0, i ? 330 : -330, apart), tgt = 960 + (i ? 1 : -1) * (TCW * sc / 2 + 6), mx = lerp(ox, tgt - (cr[0] + TCW / 2), together);
    timeCard(ctx, i, cr[0] + TCW / 2 + mx, cr[1] + TCH / 2, sc, t, { u, hv: span(t, tF - .1, tF + .9), seal: span(t, tD - .05 + i * .22, tD + .4 + i * .22) });
  });
  K.source(ctx, 'SOURCE: OECD · 2024 · AVERAGE HOURS ACTUALLY WORKED PER WORKER', span(t, tF, tF + .6) * (1 - span(t, t11 - .2, t11 + .3)));
  // the words between the discs: SAME TECHNOLOGY → SAME MACHINES → DIFFERENT DEALS
  const w1 = span(t, tSame - .1, tSame + .4) * (1 - span(t, tSM - .2, tSM + .05)), w2 = span(t, tSM - .05, tSM + .3) * (1 - span(t, tD - .2, tD + .05)), w3 = span(t, tD - .05, tD + .3) * (1 - span(t, t11 - .1, t11 + .3));
  caps(ctx, 'SAME TECHNOLOGY', W / 2, 200, w1, { size: 30, col: P.cream, align: 'center', spacing: .26 });
  caps(ctx, 'SAME MACHINES', W / 2, 200, w2, { size: 30, col: P.cream, align: 'center', spacing: .26 });
  caps(ctx, 'DIFFERENT DEALS', W / 2, 200, w3, { size: 34, col: KG, align: 'center', spacing: .26 });
  // ---- K: the FORECAST line, struck through
  const fl = span(t, t11 + .3, tFo - .1), st = expoOut(span(t, tFo - .05, tFo + .3)), fo = 1 - span(t, t12 - .8, t12 - .35);
  if (fl > 0 && fo > 0) {
    ctx.save(); ctx.globalAlpha *= fo; const x0 = 640, y0 = 640, x1 = 1280, y1 = 330, e = sineIO(fl);
    ctx.strokeStyle = rgba(INK.sub, .6); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0, y0 + 30); ctx.lineTo(x1 + 20, y0 + 30); ctx.stroke();
    caps(ctx, '2026', x0, y0 + 64, fl, { size: 20, col: INK.sub, align: 'center' }); caps(ctx, '2050', x1, y0 + 64, span(fl, .6, 1), { size: 20, col: INK.sub, align: 'center' });
    ctx.save(); ctx.setLineDash([16, 12]); ctx.strokeStyle = rgba(STEEL.lit, .9); ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.bezierCurveTo(x0 + 260 * e, y0 - 40 * e, x0 + (x1 - x0) * .6 * e, y0 + (y1 - y0) * .7 * e, x0 + (x1 - x0) * e, y0 + (y1 - y0) * e); ctx.stroke(); ctx.restore();
    caps(ctx, 'FORECAST', x1 + 24, y1 + 8, span(fl, .7, 1), { size: 24, col: STEEL.lit, spacing: .2 });
    if (st > 0) { ctx.strokeStyle = P.cream; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0 - 30, y1 - 20); ctx.lineTo(lerp(x0 - 30, x1 + 200, st), lerp(y1 - 20, y0 + 10, st)); ctx.stroke(); }
    ctx.restore();
  }
  caps(ctx, 'NOT A FORECAST', W / 2, 790, span(t, tFo + .05, tFo + .45) * fo, { size: 34, col: KG, align: 'center', spacing: .3 });
}
// timeCard: GERMANY (i 0) / UNITED STATES (i 1), a time card in the shape of the timesheet. (cx, cy) centre, sc scale; st { u (unrolls from
// the top), hv (the hours roll in), seal (its seal stamps at the foot), notch (colour behind the notch), rot }
const TCW = 380, TCH = 450;
function timeCard(ctx, i, cx, cy, sc, t, st = {}) {
  const u = clamp(st.u ?? 1), hv = clamp(st.hv ?? 1), w = TCW, h = TCH; if (u <= 0) return;
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(st.rot ?? 0); ctx.scale(sc, sc); ctx.translate(-w / 2, -h / 2);
  ctx.save(); ctx.beginPath(); ctx.rect(-30, -40, w + 70, (h + 80) * expoOut(u)); ctx.clip();
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(10, 16, w, h, 18); ctx.fill();
  ctx.fillStyle = K.lin(ctx, 0, 0, 0, h, [[0, SHEET.hi], [.6, SHEET.paper], [1, SHEET.paperLo]]); ctx.beginPath(); ctx.roundRect(0, 0, w, h, 18); ctx.fill();
  ctx.fillStyle = st.notch ?? NIGHT.a; ctx.beginPath(); ctx.arc(w / 2, 0, 24, 0, Math.PI); ctx.fill();   // the timesheet notch
  caps(ctx, i ? 'UNITED STATES' : 'GERMANY', w / 2, 66, span(u, .3, 1), { size: 26, col: SHEET.ink, align: 'center', spacing: .2 });
  K.countryShape(ctx, i ? 'USA' : 'DEU', 70, 88, w - 140, 150, { col: i ? STEEL.shade : GOLD.shade, u: span(u, .4, 1), filter: i ? (ring) => ring.every(([lo, la]) => la < 50 && lo > -130) : null });
  if (hv > 0) {   // T.08: the hours per worker and year
    const v = i ? 1796 : 1331; K.rollNum(ctx, 0, v, w / 2, 316, 74, hv, { fmt: (n) => n.toLocaleString('en-US'), suffix: ' h', col: SHEET.ink, align: 'center' });
    ctx.fillStyle = rgba(SHEET.rule, .45); ctx.fillRect(40, 342, w - 80, 20); ctx.fillStyle = i ? STEEL.shade : GOLD.shade; ctx.beginPath(); ctx.roundRect(40, 342, (w - 80) * v / 1796 * expoOut(hv), 20, 6); ctx.fill();
    caps(ctx, 'HOURS PER WORKER · A YEAR', w / 2, 392, span(hv, .4, 1), { size: 15, col: SHEET.ink2, align: 'center', spacing: .14 });
  }
  ctx.restore();
  K.seal(ctx, i ? 'square' : 'round', w - 60, h - 34, 46, clamp(st.seal ?? 0), t, { col: i ? STEEL.lit : GOLD.lit });   // T.10: its own seal
  ctx.restore();
}
// the two cards side by side at the end of S4 (the pull into S5 lands them on the table)
const S4merged = [960 - TCW * .86 - 6, 555 - TCH * .86 / 2, TCW * .86 * 2 + 12, TCH * .86];

// ================================================================ S5 A NEGOTIATION: YOUR HOURS and the NO card on the table
const TB = { cx: 960, cy: 600, w: 1380, depth: 300 };
function camS5(t, s) {   // one slow push from the pull's end toward the NO field (a breathing hold that never stops); it eases out while the
  // portal into the field accelerates, so the two zooms add up to one even fly-in. z in log space: 1 → 1.7 over s.a + .9 … M.01 + .9
  const e = sineIO(span(t, s.a + .9, s.r('M.01') + .9));
  return { z: Math.exp(lerp(0, Math.log(1.7), e)), fx: lerp(960, NOPOS[0], e * .9), fy: lerp(540, NOPOS[1], e * .9) };
}
const NOPOS = [1130, 590], NOW = 230, NOH = 150;
const DEAL = [960, 548], KD = 300 / S4merged[2];   // S4's whole frame lands in DEAL_WIN: its two cards become the two deals on the table
const dealWin = (t, s) => { const c = camS5(t, s); return zr([DEAL[0] - W * KD / 2, DEAL[1] - H * KD / 2, W * KD, H * KD], c.z, c.fx, c.fy); };
function deals(ctx, t, s) {   // the GERMANY and U.S. cards on the table: first exactly where the pull lands them, then aside to the ends
  const side = sineIO(span(t, s.a + 1.15, s.a + 2.2)), wood = '#5a3a22';
  for (let i = 0; i < 2; i++) {
    const ax = DEAL[0] + (960 + (i ? 1 : -1) * (TCW * .86 / 2 + 6) - 960) * KD, ay = DEAL[1] + (555 - 540) * KD, bx = i ? 1455 : 465, by = 575;
    ctx.fillStyle = rgba(P.night0, .35 * side); ctx.beginPath(); ctx.ellipse(lerp(ax, bx, side) + 6, lerp(ay, by, side) + 10, 70, 24, 0, 0, 7); ctx.fill();
    timeCard(ctx, i, lerp(ax, bx, side), lerp(ay, by, side) - 14 * Math.sin(Math.PI * side), .86 * KD * lerp(1, .9, side), t, { u: 1, hv: 1, seal: 1, notch: wood, rot: (i ? .07 : -.07) * side });
  }
}
// YOUR hand carries an object onto the table: in from your side (below the frame) along a soft arc, held a little above the table, set down
// at tSet (the object's near edge lands on `to`), then the hand lets go and leaves. Returns the object's state; carryHand draws the hand.
const HB = [800, 600], HBW = 250, HBH = 70;          // YOUR HOURS: near-edge centre on the table, block size (the label fits inside)
function trip(t, t0, tSet, tOut, to) {
  const u = span(t, t0, tSet), e = 1 - (1 - u) ** 3, from = [to[0] + 170, to[1] + 640];
  const p = [lerp(from[0], to[0], e) - 40 * Math.sin(Math.PI * e), lerp(from[1], to[1], e)];   // a soft arc, not a straight slide
  return { u, e, p, to, from, lift: 18 * (1 - smooth(span(t, tSet - .28, tSet))), back: expoIn(span(t, tSet + .14, tOut)), rel: smooth(span(t, tSet + .02, tSet + .22)) };
}
function tableShadow(ctx, x, y, rx, tr) {   // the object's shadow on the table top (none while it is still over the people on your side)
  const on = clamp((TB.cy + TB.depth / 2 + 30 - y) / 70) * (1 - tr.lift / 40); if (on <= 0) return;
  ctx.fillStyle = rgba(P.night0, .45 * on); ctx.beginPath(); ctx.ellipse(x + 6, y + 5, rx * (1 - tr.lift / 90), 14, 0, 0, 7); ctx.fill();
}
function carryHand(ctx, t, tr) {
  if (tr.u <= 0 || tr.back >= 1) return;
  // held: the curled fingers grip the object's near edge (they overlap it); let go: the hand relaxes flat (fingers together, no wave), leaves
  const ang = -1.86, L = 76, hold = [tr.p[0] + 4, tr.p[1] - tr.lift - 8 * (1 - tr.rel)], k = lerp(1.42, 1.66, tr.rel);
  const tip = [lerp(hold[0], tr.from[0] + 60, tr.back), lerp(hold[1], tr.from[1] + 120, tr.back)];
  const wx = tip[0] - Math.cos(ang) * L * k, wy = tip[1] - Math.sin(ang) * L * k;
  K.sleeveHand(ctx, wx, wy, ang, L, t, { pose: tr.rel < .5 ? 'hold' : 'open', curl: tr.rel < .5 ? .35 : .18, spread: tr.rel < .5 ? undefined : .12, light: .75 });
}
// the NO card's rect on screen at t (the portal into c02 aims here)
export function C01_NO(t, s) { const c = camS5(t, s), r = [NOPOS[0] - NOW / 2, NOPOS[1] - NOH / 2, NOW, NOH]; return zr([r[0] + 16, r[1] + 16, r[2] - 32, r[3] - 32], c.z, c.fx, c.fy); }
function drawS5(ctx, t, s) {
  const tY = s.w('your hours'), tWh = s.w('whether you'), tN = s.w('say no'), c = camS5(t, s);
  K.ground(ctx, t, { glow: [960, 520, 1100, .35], stars: 0 });
  ctx.save(); zoomAt(ctx, c.z, c.fx, c.fy);
  K.negotiationTable(ctx, t, { ...TB, n: 4, lamp: 1 });
  deals(ctx, t, s);
  // T.13: YOUR hand (the yellow sleeve of H.04) puts YOUR HOURS on the table ("your hours") · T.14: then the empty card NO beside it
  // ("whether you"); it glows on "say no". Both come up from your side of the table (below the frame), are held, set down, let go.
  const tE = s.r('M.01');   // c02's first row: the field empties just before the portal opens in it
  const t1 = trip(t, tY - 1.05, tY + .02, tY + .62, HB), t2 = trip(t, tY + .72, tWh + .3, tWh + .9, [NOPOS[0], NOPOS[1] + NOH / 2]);
  if (t1.u > 0) {
    const [x, y] = t1.p, sq = 1 - .1 * Math.sin(Math.PI * span(t, tY + .02, tY + .38)), w = HBW * (2 - sq), h = HBH * sq;
    tableShadow(ctx, x, y, HBW * .56, t1);
    K.hourBlock(ctx, x - w / 2, y - t1.lift - h, w, h, { glow: .8, label: 'YOUR HOURS' });
  }
  if (t2.u > 0) {
    const [x, y] = t2.p;
    tableShadow(ctx, x, y, NOW * .52, t2);
    ctx.save(); ctx.translate(x, y - t2.lift - NOH / 2); ctx.rotate(-.07 * (1 - t2.e)); ctx.translate(-x, -(y - t2.lift - NOH / 2));
    K.noCard(ctx, t, { x, y: y - t2.lift - NOH / 2, w: NOW, h: NOH, u: 1, glow: smooth(span(t, tN - .1, tN + .4)), open: span(t, tE - 1.55, tE - 1.1) });
    ctx.restore();
  }
  carryHand(ctx, t, t1); carryHand(ctx, t, t2);
  ctx.restore();
  caps(ctx, 'A NEGOTIATION', W / 2, 104, span(t, s.a + .5, s.a + 1.0) * (1 - span(t, tY - .6, tY - .2)), { size: 34, col: KG, align: 'center', spacing: .3 });
}

export default async function c01(Tm, R) {
  const S1 = { id: 'H.01', out: { k: 'portal', lead: .6, dur: 1.9, ease: K.trapEase(.4), dimA: .75, dimFrom: .1, dimCol: NIGHT.a, fadeTo: .3, win: (t, s) => S1win(t, s) }, draw: drawS1 };
  const S2 = { id: 'H.03', pre: .55, out: { k: 'fn', lead: .35, dur: 1.3, fn: K.revealFn((t) => S2card(t, S2.h), { pushA: 1.08, radius: 14 }) }, draw: drawS2 };
  const S3 = { id: 'H.04', pre: -.6, out: { k: 'fn', lead: .35, dur: 1.15, fn: K.shrinkFn([0, 0, W, H], PANEL[0], { fadeFrom: .42, fadeTo: .95, radius: 22 }) }, draw: drawS3 };
  const S4 = { id: 'T.01', pre: .3, out: { k: 'pull', lead: .05, dur: 1.35, ease: K.trapEase(.3), fadeFrom: .62, fadeTo: .97, radius: 26, win: (t) => dealWin(t, S5.h) }, draw: drawS4 };
  const S5 = { id: 'T.12', pre: .2, out: { k: 'portal', lead: 1.1, dur: 2.4, ease: K.trapEase(.25), zlin: .3, dimA: .9, dimFrom: .08, dimCol: NIGHT.a, fadeTo: .15, radius: 10, win: (t, s) => C01_NO(t, S5.h) }, draw: drawS5 };
  return [S1, S2, S3, S4, S5];
}
