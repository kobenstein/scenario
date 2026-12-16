// Film 100 · c04 (B1) · rows 4.01–4.13 · 3:01–3:52 · chapter 2 of 5: PAY
// S1 '4.01' after MR 1 (hard cut + rhyme): the same thick money line at y 560, its empty label slot still asks "?"; CHAPTER CARD 2 OF 5 · PAY
//     rises above it; Family. → the slot says FAMILY, the line ends in a phone: MONEY RECEIVED
// S2 '4.02' the line rises and thickens into a bar: MIGRANTS SEND HOME $704 BN; ALL FOREIGN AID $174 BN fits into it four times (≈ 4×)
// S3 '4.03' the big bar rolls up into a $1 coin on its way along the transfer path; a 6.36 % slice breaks off into a FEES tray ·
//     4.04 the coin slides into the family's phone, the slice in the tray shrinks (fully digital ≈ 4.6 %) · carrier: portal into the screen
// S4 '4.05' the world outline: a dim point SILICON VALLEY · 4.06 three points light: M-PESA · KENYA, UPI · INDIA, PIX · BRAZIL → iris out of Kenya
// S5 '4.07' SCENARIO 2050: a phone sends a text and money side by side, both with the same tiny price → the money's coin flies on
// S6 '4.08' WOW: THE PLAN builds word by word FIND → PAY → FLOOR (the coin is PAY's sign); under FLOOR a plank of light under a row of people,
//     a ladder stands on it · 4.09 FIND ✓ · 4.10 PAY ✓, FLOOR stays dashed (open)
// S7 '4.11' the camera goes down to the plank: a long row of people in warm light, the one in ten among them · 4.12 they look up · 4.13 a quiet
//     SUBSCRIBE light (no logo) · carrier into c05: the dashed plank shrinks into the plank sign of card 3 FLOOR
import * as K from '../lib/f100_kit.mjs';
import * as B1 from '../lib/f100_b1.mjs';
import { MR1_LINE } from './c03.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, caps, big, T, halo, drift, person, GOLD, STEEL, AMBER, NIGHT, CYAN, INK, SUN, DAWN } = K;

// ---------------------------------------------------------------- geometry (pure)
const L = MR1_LINE, SLOT = [L.x0 + 4, L.y - L.thick / 2 - 18 - 30, 250, 42];   // the label slot of 3.20 (same place)
const PH1 = [L.x1, L.y, 180];                                                   // 4.01: the line ends in a phone (where 3.19's coin socket was)
const ZX = 420, LBIG = 1100, B1Y = 450, B2Y = 604, BTH = 84, L2 = LBIG * 174 / 704;   // 4.02 bars: $704 BN · $174 BN (≈ 4.05 ×)
const C0 = [560, 420], CR = 96, CX1 = 760, PATHY = 420, PH3 = [1680, 420, 150];       // 4.03 the coin, the path, the family's phone
const TRAY = { x: CX1 - 115, y: 628, w: 230, h: 132 }, FEE = .0636, FEE_DIG = .046, LIFT = 2.62;
const phScreen = ([x, y, h]) => { const w = h * .5; return [x - w * .42, y - h * .43, w * .84, h * .86]; };
const MAPBOX = [140, 190, 1640, 640];
const PINS = { sv: [-122.1, 37.4], ke: [36.8, -1.3], in: [78.9, 22.4], br: [-51.9, -11.5] };
const PA = [600, 500, 420], BUB = { x: 820, w: 330, h: 96, ty: 392, my: 556 }, CHIP = 1196;   // 4.07 phone, the two bubbles, their price chips
const PX = 900, PY = 452, PG = 420, PSIGN = [PX, PY - 120, 28];                            // 4.08 the plan: FIND 480 · PAY 900 · FLOOR 1320
const FL = { x0: 1110, x1: 1600, y: 712 }, LADX = 1586;                                     // under FLOOR: the plank, the row, the ladder
const ROW = { x0: 360, x1: 1560, y: 760 };                                                  // 4.11: the long plank (= MR 2's plank geometry)
export const C05_SIGN = [960, 220, 100];                                                    // card 3 FLOOR's plank sign (K.chapterCard default)

// a bar of money: a rounded line that can thicken into a bar (rl / rr: end radii), gold grain gradient + a soft glow
function moneyBar(ctx, x0, x1, y, th, o = {}) {
  const col = o.col || GOLD.lit, a = o.a ?? 1; if (a <= 0 || x1 - x0 < 1) return; ctx.save(); ctx.globalAlpha *= a;
  if ((o.glow ?? 1) > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(col, .12 * (o.glow ?? 1)); ctx.beginPath(); ctx.roundRect(x0 - th * .4, y - th * 1.1, x1 - x0 + th * .8, th * 2.2, th); ctx.fill(); ctx.restore(); }
  const fl = 1 - clamp(o.flat ?? 0); ctx.fillStyle = K.lin(ctx, 0, y - th / 2, 0, y + th / 2, [[0, mixHex(col, '#fff6dc', .25 * fl)], [.45, col], [1, mixHex(col, P.night0, .38 * fl)]]);
  const rl = Math.min(o.rl ?? th / 2, th / 2, (x1 - x0) / 2), rr = Math.min(o.rr ?? th / 2, th / 2, (x1 - x0) / 2);
  ctx.beginPath(); ctx.roundRect(x0, y - th / 2, x1 - x0, th, [rl, rr, rr, rl]); ctx.fill(); ctx.restore();
}
// the chapter card raised above the line (K.chapterCard's parts; its own layout would cross the line at y 560)
function cardHigh(ctx, t, n, u, out, Y) {
  const C = K.CHAPTERS[n - 1], o = 1 - sineIO(clamp(out)); if (u <= 0 || o <= 0) return;
  ctx.save(); ctx.translate(0, -40 * sineIO(clamp(out)));
  K.chapterSign(ctx, n, 960, Y - 212, 92, u * o, t);
  caps(ctx, `${n} OF 5`, 960, Y - 126, span(u, .1, .6) * o, { size: 26, col: C.col, align: 'center', spacing: .4 });
  big(ctx, [[C.name, 0]], 960, Y, 132, span(u, .2, 1) * o, { align: 'center', serif: true });
  const k = sineIO(span(u, .3, 1)); ctx.fillStyle = rgba(C.col, .8 * o); ctx.fillRect(960 - 300 * k, Y + 24, 600 * k, 2);
  caps(ctx, C.line, 960, Y + 66, span(u, .5, 1) * o, { size: 22, col: P.cream, align: 'center', spacing: .26 });
  ctx.restore();
}
// the warm sky of the scenario frames (3.15's dawn palette, without hills): k 0..1
function warmSky(ctx, t, k = 1) {
  ctx.fillStyle = K.lin(ctx, 0, -200, 0, 1150, [[0, P.night0], [.42, mixHex(P.ind1, DAWN.a, .6 * k)], [.78, mixHex(NIGHT.edge, DAWN.b, .75 * k)], [1, mixHex(DAWN.c, DAWN.glow, .42 * k)]]); ctx.fillRect(-W, -H, W * 3, H * 3);
  B1.stars(ctx, 23, 60, t, [0, 0, W, H * .5], .3);
}
// a chat bubble (4.07): rounded box with a tail toward the phone; kind 'text' (three short bars) or 'money' (a coin + a bar)
function bubble(ctx, x, y, w, h, t, kind, u, o = {}) {
  if (u <= 0) return; const e = expoOut(u), money = kind === 'money'; ctx.save(); ctx.globalAlpha *= clamp(u * 2.5); ctx.translate(x, y + (1 - e) * 26); ctx.scale(lerp(.6, 1, e), lerp(.6, 1, e));
  ctx.fillStyle = money ? mixHex(NIGHT.d, GOLD.shade, .35) : mixHex(NIGHT.d, STEEL.shade, .5); ctx.beginPath(); ctx.roundRect(0, -h / 2, w, h, 22); ctx.fill();
  ctx.beginPath(); ctx.moveTo(10, h / 2 - 22); ctx.lineTo(-16, h / 2 + 6); ctx.lineTo(30, h / 2 - 6); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = money ? rgba(GOLD.lit, .85) : rgba(STEEL.lit, .7); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(0, -h / 2, w, h, 22); ctx.stroke();
  if (money) { if (!o.noCoin) B1.lightCoin(ctx, 52, 0, 26, t, 1); ctx.fillStyle = rgba(GOLD.lit, .7); ctx.beginPath(); ctx.roundRect(96, -9, w - 140, 18, 9); ctx.fill(); }
  else { ctx.fillStyle = rgba(STEEL.core, .55); [[.78, -22], [.55, 0], [.68, 22]].forEach(([f, dy]) => { ctx.beginPath(); ctx.roundRect(30, dy - 7, (w - 60) * f, 14, 7); ctx.fill(); }); }
  ctx.restore();
}
// a tiny price chip: the same for the text and the money (a sliver of a coin: almost nothing)
function chip(ctx, x, y, t, u) {
  if (u <= 0) return; const e = expoOut(u); ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.translate(x, y); ctx.scale(e, e);
  ctx.fillStyle = rgba(P.night0, .85); ctx.beginPath(); ctx.roundRect(-34, -22, 68, 44, 12); ctx.fill(); ctx.strokeStyle = rgba(GOLD.lit, .7); ctx.lineWidth = 1.5; ctx.stroke();
  K.coin(ctx, 0, 0, 13, t, { label: '', a: .9 }); ctx.restore();
}

export default async function c04(Tm, R) {
  const F = B1.finder(Tm), MR1 = Tm.MR(1);
  const t401 = R['4.01'], t402 = R['4.02'], t403 = R['4.03'], t404 = R['4.04'], t405 = R['4.05'], t406 = R['4.06'], t407 = R['4.07'];
  const t408 = R['4.08'], t409 = R['4.09'], t410 = R['4.10'], t411 = R['4.11'], t412 = R['4.12'], t413 = R['4.13'], t501 = R['5.01'] ?? t413 + 2.2;
  const w = (ph, row, fb) => F.G(ph, R[row] - .25, fb ?? R[row] + 1);
  const tFamily = w('family', '4.01'), tMigr = w('migrants', '4.02'), tFour = w('four times', '4.02'), tAll = w('all foreign', '4.02'), tComb = w('combined', '4.02');
  const tTyp = w('typical', '4.03'), tSix = w('six cents', '4.03'), tDollar = w('dollar', '4.03'), tFees = w('fees', '4.03');
  const tPhone4 = w('phone', '4.04'), tChange = w('change', '4.04'), tSV = w('silicon', '4.05'), tKe = w('kenya', '4.06'), tIn = w('india', '4.06'), tBr = w('brazil', '4.06');
  const tTF = w('twenty fifty', '4.07'), tSend = w('sending money', '4.07'), tCosts = w('costs', '4.07'), tText = w('a text', '4.07');
  const tPlan = w('plan', '4.08'), tFind = w('find every', '4.08'), tPay = w('pay them', '4.08'), tKeep = w('keep', '4.08'), tFloor = w('floor', '4.08'), tClimb = w('climb', '4.08');
  const tFW = w('works', '4.09'), tPW = w('works', '4.10'), tOne = w('one in ten', '4.11'), tWant = w('want', '4.12'), tSub = w('subscribe', '4.13');

  // ================================================================ S1 MR 1 → FAMILY: the same line, the card 2 PAY above it, the phone at its end
  // the slot and the phone ride on the line while it rises into bar 1 (S1 and S2 draw them identically: the hand-over shows no double)
  const barE = (t) => sineIO(span(t, t402 - .3, t402 + .75));
  const bar1Body = (ctx, t) => {   // the line rising and thickening into bar 1 (+ its flowing dots while it is still a line)
    const e = barE(t), pl = 1 - span(e, 0, .6), x0 = lerp(L.x0, ZX + 2, e), x1 = lerp(L.x1, ZX + LBIG, e), y = lerp(L.y, B1Y, e), th = lerp(L.thick, BTH, e);
    moneyBar(ctx, x0, x1, y, th, { rl: lerp(th / 2, 0, e), rr: lerp(th / 2, 8, e), glow: lerp(1, .5, e), flat: 1 - span(e, 0, .5) });
    if (pl > 0) for (let k = 0; k < 6; k++) { const p = ((t * .22 + k / 6) % 1), px = lerp(x0, x1, p); ctx.fillStyle = rgba(GOLD.core, .7 * pl); ctx.beginPath(); ctx.arc(px, y, Math.max(2, th * .35), 0, 7); ctx.fill(); }
  };
  const famParts = (ctx, t) => {
    const e = barE(t), dx = lerp(L.x0, ZX + 2, e) - L.x0, dy = lerp(L.y, B1Y, e) - L.y, pa = 1 - span(e, 0, .55);
    const fam = span(t, tFamily - .15, tFamily + .3), q = 1 - span(t, tFamily - .35, tFamily - .05), [sx0, sy0, sw, sh] = SLOT, sx = sx0 + dx, sy = sy0 + dy - (lerp(L.thick, BTH, e) - L.thick) / 2;
    if (pa > 0) { ctx.save(); ctx.globalAlpha *= pa; ctx.lineWidth = 2; if (fam < 1) { ctx.strokeStyle = rgba(P.cream, .55 * (1 - fam)); ctx.setLineDash([8, 7]); ctx.lineDashOffset = -t * 8; ctx.beginPath(); ctx.roundRect(sx, sy, sw, sh, 6); ctx.stroke(); ctx.setLineDash([]); }
      if (fam > 0) { ctx.fillStyle = rgba(GOLD.shade, .28 * fam); ctx.strokeStyle = rgba(GOLD.lit, .9 * fam); ctx.beginPath(); ctx.roundRect(sx, sy, sw, sh, 6); ctx.fill(); ctx.stroke(); } ctx.restore(); }
    if (q > 0) { const pz = 1 + .08 * Math.sin(t * 3.2); ctx.save(); ctx.translate(sx + sw / 2, sy + sh / 2 + 12); ctx.scale(pz, pz); big(ctx, [['?', .95]], 0, 4, 44, q, { align: 'center' }); ctx.restore(); }
    caps(ctx, 'FAMILY', sx + sw / 2, sy + sh / 2 + 9, fam * pa, { size: 26, col: GOLD.lit, align: 'center', spacing: .3 });
    // the phone at the line's end: it rises in after the cut, buzzes on "Family.", a coin drops in: MONEY RECEIVED; it rides the bar's end and fades
    const pu = expoOut(span(t, MR1 + .15, MR1 + .9)), buzz = Math.sin(Math.PI * span(t, tFamily - .05, tFamily + .55)), rot = .035 * buzz * Math.sin(t * 2 * Math.PI * 9.5);
    const px = lerp(L.x1, ZX + LBIG, e), py = lerp(L.y, B1Y, e), fa = 1 - span(e, .05, .5);
    if (pu > 0 && fa > 0) { K.miniPhone(ctx, px, py + (1 - pu) * 40, PH1[2] * lerp(1, .8, span(e, 0, .5)), t, { a: clamp(pu * 1.5) * fa, lit: .35 + .65 * span(t, tFamily, tFamily + .4), coin: span(t, tFamily + .05, tFamily + 1.1), rot });
      caps(ctx, 'MONEY RECEIVED', px, py + PH1[2] / 2 + 52, span(t, tFamily + .3, tFamily + .8) * (1 - span(e, 0, .3)), { size: 22, col: GOLD.lit, align: 'center', spacing: .24 }); }
  };
  const S1 = { id: '4.01', pre: (Rr, T) => Rr['4.01'] - T.MR(1), out: B1.handOver({ lead: .3, dur: .7 }),
    draw(ctx, t, s) {
      B1.ground(ctx, t, { glow: [1100, 560, 1000, .32], stars: 60 });   // the ground of 3.19/3.20: the cut rhymes
      if (t < t402 - .3) K.streams(ctx, t, { x0: L.x0, x1: L.x1, y: L.y, lines: [{ w: L.thick, dy: 0, u: 1 }] }); else bar1Body(ctx, t);   // = S2's bar under the hand-over
      famParts(ctx, t);
      // CHAPTER CARD 2 OF 5 · PAY (raised: the line stays free)
      cardHigh(ctx, t, 2, span(t, s.a + .1, s.a + 1.3), span(t, t402 - .65, t402 - .1), 392);
    } };

  // the bar → coin morph (S2 → S3 carrier): bar 1 rolls up into the $1 coin's disc; S2 draws it too (its fading layer must not dim it)
  const s2z = (t) => ({ z: 1 + .02 * sineIO(span(t, t402, t403 + 1)), fx: 960 + drift(t, 5, 1), fy: 520 + drift(t, 3, 3) });   // = S2's B1.push
  const morphE = (t) => sineIO(span(t, t403 - .4, t403 + .5));
  const morphPill = (ctx, t) => {   // drawn in S3's frame (s3z): from where S2's pushed bar stood to the coin's place
    const e = morphE(t); if (e >= 1) return; const m = s2z(t403 - .4), P = (x) => m.fx + (x - m.fx) * m.z, ay = m.fy + (B1Y - m.fy) * m.z, ew = sineIO(span(e, 0, .8));
    const x0 = lerp(P(ZX + 2), C0[0] - CR, ew), x1 = lerp(P(ZX + LBIG), C0[0] + CR, ew), y = lerp(ay, C0[1], ew), th = lerp(BTH * m.z, 2 * CR, ew);
    moneyBar(ctx, x0, x1, y, th, { rl: lerp(0, CR, ew), rr: lerp(8 * m.z, CR, ew), glow: .5 * (1 - span(ew, 0, .3)), a: 1 - span(e, .8, 1) });
  };
  // ================================================================ S2 the line becomes the big bar: $704 BN; four times: one quarter drops into ALL FOREIGN AID $174 BN
  const S2 = { id: '4.02', out: { k: 'fn', lead: .4, dur: .9, fn: (ctx, u, dA, dB) => { dB(ctx); const a = 1 - sineIO(clamp(u * 1.4)); if (a > .002) { ctx.save(); ctx.globalAlpha = a; dA(ctx); ctx.restore(); } } },
    draw(ctx, t, s) {
      B1.ground(ctx, t, { glow: [1100, 560, 1000, .32], stars: 60 });
      const e = barE(t);
      ctx.save(); B1.push(ctx, t, s.a, s.b + 1, { amt: .02, fx: 960, fy: 520 });
      // the zero line, the labels, the source
      const z = span(e, .5, 1); if (z > 0) { ctx.fillStyle = rgba(INK.sub, .55 * z); ctx.fillRect(ZX - 1, B1Y - 90, 2, B2Y - B1Y + 150); }
      caps(ctx, 'MIGRANTS SEND HOME', ZX + 4, B1Y - BTH / 2 - 20, span(e, .6, 1) * span(t, tMigr - .3, tMigr + .3), { size: 24, col: P.cream, spacing: .2 });
      // bar 1: from the line (x 140 … 1300, y 560, 28 px) to the bar (ZX … ZX + LBIG, y B1Y, BTH); hidden once S3's coin takes it over
      const segs = span(t, tFour - .1, tFour + .7), drop = sineIO(span(t, tAll - .15, tAll + .6));
      if (t < R['4.03'] - .4) { bar1Body(ctx, t);
        // "four times": the bar splits into four equal parts (each the size of all foreign aid)
        for (let k = 0; k < 4; k++) { const g = clamp(segs * 4.4 - k); if (g <= 0) continue; const xa = ZX + 2 + k * L2, xb = Math.min(ZX + LBIG, xa + L2);
          ctx.save(); ctx.globalAlpha *= g; ctx.strokeStyle = rgba(P.night0, .75); ctx.lineWidth = 3; ctx.setLineDash([7, 6]); ctx.beginPath(); ctx.roundRect(xa + 4, B1Y - BTH / 2 + 7, xb - xa - 8, BTH - 14, 6); ctx.stroke(); ctx.restore(); }
        T(ctx, '$704 BN', ZX + LBIG + 26, B1Y + 22, { size: 62, serif: true, col: P.cream, a: span(t, tMigr + .2, tMigr + .7) * span(e, .7, 1) }); }
      // "all foreign aid": the first part drops out of the bar and turns steel: bar 2
      if (drop > 0) { const y = lerp(B1Y, B2Y, drop), st = span(drop, .15, .8);
        ctx.save(); ctx.fillStyle = K.lin(ctx, 0, y - BTH / 2, 0, y + BTH / 2, [[0, mixHex(GOLD.lit, STEEL.lit, st)], [.5, mixHex(GOLD.base, STEEL.base, st)], [1, mixHex(GOLD.shade, STEEL.shade, st)]]);
        ctx.globalAlpha *= clamp(drop * 4); ctx.beginPath(); ctx.roundRect(ZX + 2, y - BTH / 2, L2, BTH, [0, 8, 8, 0]); ctx.fill(); ctx.restore(); }
      caps(ctx, 'ALL FOREIGN AID', ZX + 4, B2Y - BTH / 2 - 20, span(drop, .5, 1), { size: 24, col: P.cream, spacing: .2 });
      T(ctx, '$174 BN', ZX + 2 + L2 + 26, B2Y + 22, { size: 62, serif: true, col: P.cream, a: span(drop, .6, 1) });
      // ≈ 4× (on "four times"), the source line
      big(ctx, [['≈ 4×', .95]], ZX + LBIG / 2, B1Y - 118, 104, span(t, tFour - .05, tFour + .5), { align: 'center' });
      caps(ctx, '2025 · WORLD BANK WDI; OECD', ZX + 4, B2Y + 108, span(t, tAll + .4, tAll + .9), { size: 15, col: INK.sub, spacing: .16 });
      ctx.restore();
      famParts(ctx, t);   // the slot and the phone of 4.01, riding the rising line until they fade (outside the push, like S1)
      if (t >= t403 - .4) { const m = s3z(t); ctx.save(); B1.zoomAt(ctx, m.z, m.fx, m.fy); morphPill(ctx, t); ctx.restore(); }
    } };

  // ================================================================ S3 the $1 coin on its way · the fee slice → the tray · 4.04 into the phone
  const coinX = (t) => t < t404 ? lerp(C0[0], CX1, sineIO(span(t, t403 + .05, t403 + 1.9))) : lerp(CX1, PH3[0], sineIO(span(t, t404 + .12, t404 + 1.15)));
  const coinR = (t) => lerp(CR, 20, sineIO(span(t, t404 + .12, t404 + 1.15)));
  const lift = (t) => .12 * sineIO(span(t, tSix - .15, tSix + .2)) + (LIFT - .12) * quartIO(span(t, tSix + .35, tSix + 1.25));
  const landT = tSix + 1.25, feeF = (t) => lerp(FEE, FEE_DIG, sineIO(span(t, tChange - .15, tChange + .7)));
  const textOut = (t) => sineIO(span(t, t405 - 1.05, t405 - .5));
  const s3z = (t) => ({ z: 1 + .02 * sineIO(span(t, t403 - .4, t405 + 1)), fx: 1000 + drift(t, 5, 1), fy: 480 + drift(t, 3, 3) });   // = B1.push below
  const s3win = (t) => { const { z, fx, fy } = s3z(t), [x, y, w, h] = phScreen(PH3); return [fx + (x - fx) * z, fy + (y - fy) * z, w * z, h * z]; };
  const S3 = { id: '4.03', out: { k: 'fn', lead: .5, dur: 1.15, fn: B1.expandFn(s3win, { pushA: .2, radius: 8 }) },   // the phone's screen opens up into the world
    draw(ctx, t, s) {
      B1.ground(ctx, t, { glow: [1000, 460, 1100, .3], stars: 60 });
      const e = morphE(t), to = textOut(t);
      { const m = s3z(t); ctx.save(); B1.zoomAt(ctx, m.z, m.fx, m.fy); }
      // the transfer path (faint), the family's phone at its end
      const pa = span(t, t403 - .1, t403 + .6); if (pa > 0) { ctx.save(); ctx.strokeStyle = rgba(GOLD.lit, .22 * pa); ctx.lineWidth = 3; ctx.setLineDash([3, 14]); ctx.lineCap = 'round'; ctx.lineDashOffset = -t * 20; ctx.beginPath(); ctx.moveTo(170, PATHY); ctx.lineTo(PH3[0] - 60, PATHY); ctx.stroke(); ctx.restore(); }
      const inPh = span(t, t404 + .95, t404 + 1.25);
      K.miniPhone(ctx, PH3[0], PH3[1], PH3[2], t, { a: pa, lit: .25 + .75 * inPh, text: inPh > .3 ? 'MONEY RECEIVED' : '' });
      if (inPh > 0) halo(ctx, PH3[0], PH3[1], 150, .4 * Math.sin(Math.PI * span(inPh, 0, 1) * .5 + .3), rgba(GOLD.lit, 1), GOLD.core);
      // the tray (FEES) under the coin's stop
      const ta = span(t, tSix - .2, tSix + .4) * (1 - to); if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; ctx.fillStyle = rgba(P.night0, .7); ctx.beginPath(); ctx.roundRect(TRAY.x, TRAY.y, TRAY.w, TRAY.h, 14); ctx.fill();
        ctx.strokeStyle = rgba(STEEL.lit, .55); ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); caps(ctx, 'FEES', TRAY.x + TRAY.w / 2, TRAY.y + TRAY.h + 38, ta, { size: 22, col: STEEL.lit, align: 'center', spacing: .3 }); }
      // the coin: first the bar rolls up into it (pill → circle), then the $1 coin with its slice
      const cx = coinX(t), cr = coinR(t), cy = PATHY;
      morphPill(ctx, t);
      if (e > .75) { const ca = span(e, .75, 1), gone = span(t, t404 + 1.0, t404 + 1.25), cut = span(t, tSix - .3, tSix - .05);
        // the fee: a slice cut off the coin's rim (a circular segment of 6.36 % of its area: it reads as a slice, never as a pointer)
        const slv = (lf, gl) => ({ frac: FEE, lift: lf, ang: Math.PI / 2, glow: gl, shape: 'cap' });
        if (t < landT) { if (cut > 0) K.coin(ctx, cx, cy, cr, t, { a: ca, sliver: slv(lift(t), .8 + .6 * span(t, tSix - .1, tSix + .3)) });
          if (cut < 1) K.coin(ctx, cx, cy, cr, t, { a: ca * (1 - cut) }); }   // whole until "six cents"
        else if (gone < 1) { ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, cr * 1.9, 0, 7); ctx.clip(); K.coin(ctx, cx, cy, cr, t, { a: ca * (1 - gone), label: cr > 50 ? '$1' : '', sliver: slv(30, 0) }); ctx.restore(); }
        // the slice, resting in the tray (drawn here once it has landed, exactly where the coin's own slice came down): it shrinks when paying goes digital
        if (t >= landT) { const f = feeF(t), ch = K.capAngle(f), mid = CR * (1 + Math.cos(K.capAngle(FEE))) / 2, ax = CX1, ay = PATHY + .9 * LIFT * CR, sa = 1 - to, gl = lerp(1.4, .8, span(t, landT, landT + 1));
          ctx.save(); ctx.globalAlpha *= sa; ctx.translate(ax, ay); ctx.globalCompositeOperation = 'lighter'; halo(ctx, 0, mid, CR * .42, .55 * gl, rgba(GOLD.lit, 1), GOLD.core); ctx.restore();
          ctx.save(); ctx.globalAlpha *= sa; ctx.translate(ax, ay); ctx.fillStyle = GOLD.core; ctx.beginPath(); ctx.arc(0, 0, CR, Math.PI / 2 - ch, Math.PI / 2 + ch); ctx.closePath(); ctx.fill(); ctx.restore(); } }
      ctx.restore();
      // the numbers (type outside the push: steady)
      const tx = 1010;
      caps(ctx, 'FEES: 6.36% ON A $200 TRANSFER', tx, 652, span(t, tSix + .2, tSix + .7) * (1 - to), { size: 27, col: P.cream, spacing: .16 });
      caps(ctx, 'GLOBAL GOAL: UNDER 3%', tx, 700, span(t, tDollar - .1, tDollar + .4) * (1 - to), { size: 23, col: GOLD.lit, spacing: .18 });
      caps(ctx, 'IFAD, SENDING MONEY HOME 2026; DATA Q3 2025', tx, 738, span(t, tFees - .3, tFees + .2) * (1 - to), { size: 15, col: INK.sub, spacing: .14 });
      caps(ctx, 'FULLY DIGITAL REMITTANCE SERVICES: ≈ 4.6% FEES (IFAD 2026)', tx, 790, span(t, tChange - .1, tChange + .4) * (1 - to), { size: 17, col: GOLD.lit, spacing: .14 });
    } };

  // ================================================================ S4 the world outline: SILICON VALLEY (dim) · Kenya, India, Brazil light
  const MAPPUSH = (t) => ({ z: 1 + .035 * sineIO(span(t, t405 - .5, t407 + .5)), fx: 960 + drift(t, 5, 1), fy: 540 + drift(t, 3, 3) });
  const Pj = K.geo(MAPBOX, [-170, -45, 180, 75]), pinAt = (t, k) => { const m = MAPPUSH(t), [x, y] = Pj(...PINS[k]); return [m.fx + (x - m.fx) * m.z, m.fy + (y - m.fy) * m.z]; };
  const S4 = { id: '4.05', out: { k: 'fn', lead: .5, dur: 1.15, fn: B1.irisFn((t) => { const [x, y] = pinAt(t, 'ke'); return [x, y, 14]; }, { k0: 1.25, pushA: .4 }) },
    draw(ctx, t, s) {
      B1.ground(ctx, t, { glow: [960, 480, 1100, .26], stars: 50 });
      const m = MAPPUSH(t); ctx.save(); B1.zoomAt(ctx, m.z, m.fx, m.fy);
      K.worldMap(ctx, t, { box: MAPBOX, fill: rgba(NIGHT.d, .9), stroke: rgba(STEEL.base, .4) });
      const sv = span(t, tSV - .1, tSV + .5), dim = 1 - .45 * span(t, tKe - .2, tKe + .6), [sx, sy] = Pj(...PINS.sv);
      ctx.save(); ctx.globalAlpha *= dim; K.pin(ctx, sx, sy, t, { col: STEEL.base, r: 7, u: sv, label: 'SILICON VALLEY', lcol: INK.sub, size: 20 }); ctx.restore();
      [['ke', tKe, 'M-PESA · KENYA'], ['in', tIn, 'UPI · INDIA'], ['br', tBr, 'PIX · BRAZIL']].forEach(([k, tk, lab]) => { const [x, y] = Pj(...PINS[k]); K.pin(ctx, x, y, t, { u: span(t, tk - .1, tk + .5), label: lab, pulse: true, r: 9 }); });
      ctx.restore();
    } };

  // ================================================================ S5 SCENARIO 2050: a text and money, side by side, the same tiny price
  const moneyCoin = () => [BUB.x + 52, BUB.my, 26];
  const S5 = { id: '4.07', out: B1.handOver({ lead: .5, dur: 1.0 }),
    draw(ctx, t, s) {
      warmSky(ctx, t, 1);   // SCENARIO 2050: the dawn palette of 3.15
      ctx.save(); B1.push(ctx, t, s.a, s.b + 1, { amt: .025, fx: 900, fy: 500 });
      K.miniPhone(ctx, PA[0], PA[1], PA[2], t, { lit: .55 + .45 * span(t, tSend - .3, tSend + .3) });
      const ut = span(t, tSend - .25, tSend + .45), um = span(t, tSend + .2, tSend + .9), carried = t >= t408 - .5;
      bubble(ctx, BUB.x, BUB.ty, BUB.w, BUB.h, t, 'text', ut); bubble(ctx, BUB.x, BUB.my, BUB.w, BUB.h, t, 'money', um, { noCoin: carried });
      const cu = span(t, tCosts - .1, tCosts + .4); chip(ctx, CHIP, BUB.ty, t, cu); chip(ctx, CHIP, BUB.my, t, span(t, tCosts + .05, tCosts + .55));
      const br = span(t, tText - .5, tText + .2); if (br > 0) { ctx.save(); ctx.strokeStyle = rgba(GOLD.lit, .75 * br); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(CHIP + 46, BUB.ty); ctx.lineTo(CHIP + 66, BUB.ty); ctx.lineTo(CHIP + 66, BUB.my); ctx.lineTo(CHIP + 46, BUB.my); ctx.stroke(); ctx.restore(); }
      caps(ctx, 'SAME PRICE', CHIP + 90, (BUB.ty + BUB.my) / 2 + 8, br, { size: 24, col: GOLD.lit, spacing: .26 });
      caps(ctx, 'A TEXT', BUB.x + BUB.w / 2, BUB.ty - BUB.h / 2 - 18, ut, { size: 17, col: STEEL.lit, align: 'center', spacing: .24 });
      caps(ctx, 'MONEY HOME', BUB.x + BUB.w / 2, BUB.my + BUB.h / 2 + 34, um, { size: 17, col: GOLD.lit, align: 'center', spacing: .24 });
      ctx.restore();
      if (carried) flyCoin(ctx, t);
    } };

  // ================================================================ S6 WOW: THE PLAN · FIND → PAY → FLOOR · the floor under the row · ✓ ✓
  const s6z = (t) => ({ z: 1 + .035 * sineIO(span(t, tPlan, t411 + 1)), fx: 1000 + drift(t, 5, 1), fy: 520 + drift(t, 3, 3) });   // S6's push (S7 starts the plank from it)
  const flyCoin = (ctx, t) => {   // the money bubble's coin flies to PAY's sign (S5 draws it too during the hand-over); drawn unzoomed (S6's push starts at "plan")
    const ce = sineIO(span(t, t408 - .5, t408 + .45)), [fx, fy, fr] = carryFrom(Math.min(t, t408 - .5)), ca = 1 - span(t, tPay + .3, tPay + .6);
    if (ca > 0) { const x = lerp(fx, PSIGN[0], ce), y = lerp(fy, PSIGN[1], ce) - 90 * Math.sin(Math.PI * ce), r = lerp(fr, PSIGN[2], ce); B1.lightCoin(ctx, x, y, r, t, ca); }
  };
  const S5PUSH = (t) => 1 + .025 * sineIO(span(t, t407, R['4.08'] + 1));
  const carryFrom = (t) => { const z = S5PUSH(t), fx = 900 + drift(t, 5, 1), fy = 500 + drift(t, 3, 3), [x, y, r] = moneyCoin(); return [fx + (x - fx) * z, fy + (y - fy) * z, r * z]; };
  const S6 = { id: '4.08', out: { k: 'fn', lead: .5, dur: 1.25, fn: (ctx, u, dA, dB) => {   // the plank carries: S7 slides it from under FLOOR into the long row
      dB(ctx); const a = 1 - sineIO(span(u, 0, .45)); if (a <= .003) return; ctx.save(); ctx.globalAlpha = a; dA(ctx); ctx.restore(); } },
    draw(ctx, t, s) {
      B1.ground(ctx, t, { glow: [1100, 600, 1100, .36], stars: 50 });
      { const m = s6z(t); ctx.save(); B1.zoomAt(ctx, m.z, m.fx, m.fy); }
      caps(ctx, 'THE PLAN', PX, 214, span(t, tPlan - .1, tPlan + .4), { size: 26, col: GOLD.lit, align: 'center', spacing: .4 });
      const uF = span(t, tFind - .15, tFind + .6), uP = span(t, tPay - .15, tPay + .6), uL = span(t, tFloor - .15, tFloor + .6);
      const tk = [sineIO(span(t, tFW - .1, tFW + .35)), sineIO(span(t, tPW - .1, tPW + .35)), 0], dsh = sineIO(span(t, t410 + .3, t410 + 1.0));
      B1.planChain(ctx, t, { x: PX, y: PY, gap: PG, u: [uF, uP, uL], tick: tk, dashed: dsh });   // (B1's: keeps the carrier's fade)
      // the carried coin waits as PAY's sign until PAY arrives (then the chain's own coin sign lies exactly on it)
      flyCoin(ctx, t);
      // under FLOOR: a row of people, the plank of light slides under them, a ladder rises from it
      const ppl = span(t, tKeep - .3, tKeep + .4); if (ppl > 0) { ctx.save(); ctx.globalAlpha *= clamp(ppl * 1.5); ctx.translate(0, (1 - expoOut(ppl)) * 30); K.people(ctx, t, { x0: FL.x0 + 55, x1: FL.x1 - 120, y: FL.y, h: 118, n: 5, seed: 41, look: .12 }); ctx.restore(); }
      if (t < t411 - .5) K.plank(ctx, FL.x0, FL.x1, FL.y, t, { u: span(t, tFloor - .2, tFloor + .6), th: 16, dashed: dsh * .85, glow: 1.2 });   // then S7 carries it
      K.ladder(ctx, LADX, FL.y, FL.y - 230, t, { u: span(t, tClimb - .25, tClimb + .7), w: 64, n: 5 });
      ctx.restore();
      if (t >= t411 - .5) { const pk = plankAt(t); K.plank(ctx, pk.x0, pk.x1, pk.y, t, { u: 1, th: pk.th, dashed: .85, glow: pk.glow }); }   // = S7's plank (the carrier)
    } };

  // ================================================================ S7 SUBSCRIBE 1: the long row in warm light on the plank, the one in ten (lit as in 2.02) · a quiet light
  const RN = 10, RLIT = 6, rX = (i) => lerp(ROW.x0 + 70, ROW.x1 - 70, i / (RN - 1)), rH = (i) => 214 * (.9 + .14 * (((i * 37) % 11) / 10)), rDir = (i) => ((i * 5) % 3 ? 1 : -1);
  const plankAt = (t) => {   // the plank slides from under FLOOR (S6, pushed) into the long row
    const k = sineIO(span(t, t411 - .5, t411 + .75)), m = s6z(Math.min(t, t411 - .5)), fx0 = m.fx + (FL.x0 - m.fx) * m.z, fx1 = m.fx + (FL.x1 - m.fx) * m.z, fy = m.fy + (FL.y - m.fy) * m.z;
    return { x0: lerp(fx0, ROW.x0, k), x1: lerp(fx1, ROW.x1, k), y: lerp(fy, ROW.y, k), th: lerp(16 * m.z, 18, k), glow: lerp(1.2, 1.4, k), k };
  };
  // each figure rises once the sliding plank's left end has passed under it (sampled once: pure)
  const RISE = Array.from({ length: RN }, (_, i) => { for (let k = 0; k <= 240; k++) { const tt = t411 - .5 + k * 1.25 / 240; if (plankAt(tt).x0 <= rX(i) - 10) return Math.max(tt - .05, t411 - .1); } return t411 + .75; });   // not before the plan has faded
  // the carrier into c05: the picture shrinks toward card 3's plank sign and is gone early (its ground must never show as a box); the plank
  // itself (drawn here, not by S7, from the carrier's start) shrinks on into the sign (c05 draws the card)
  const s7push = (ctx, t) => B1.push(ctx, t, t411, t501 + 1, { amt: .03, fx: 960, fy: 620 });   // = S7's push (its s.a, s.b)
  const S7 = { id: '4.11', out: { k: 'fn', lead: .55, dur: 1.3, fn: (ctx, u, dA, dB, t) => {
      dB(ctx); const e = quartIO(u), [sx, sy, sw] = C05_SIGN, k = lerp(1, sw / (ROW.x1 - ROW.x0), e);
      const tr = () => { ctx.translate(lerp(960, sx, e), lerp(ROW.y, sy, e)); ctx.scale(k, k); ctx.translate(-960, -ROW.y); };
      const a = 1 - sineIO(span(u, .05, .42)); if (a > .003) { ctx.save(); ctx.globalAlpha = a; tr(); dA(ctx); ctx.restore(); }
      const pa = 1 - span(u, .8, 1); if (pa > 0) { ctx.save(); ctx.globalAlpha = pa; tr(); s7push(ctx, t); K.plank(ctx, ROW.x0, ROW.x1, ROW.y, t, { u: 1, th: 18, dashed: .85, glow: 1.4 }); ctx.restore(); } } },
    draw(ctx, t, s) {
      B1.ground(ctx, t, { glow: [960, 640, 1100, .34], stars: 60 });
      // the warm light: a low sun-glow behind the row (rises with the people)
      const wl = sineIO(span(t, t411 - .2, t411 + 1.4));
      if (wl > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.translate(960, ROW.y - 70); ctx.scale(1, .5); ctx.fillStyle = K.rad(ctx, 0, 0, 1150, [[0, rgba(SUN.gold, .42 * wl)], [.4, rgba(SUN.deep, .2 * wl)], [1, rgba(SUN.deep, 0)]]); ctx.fillRect(-1300, -1300, 2600, 2600); ctx.restore(); }
      ctx.save(); s7push(ctx, t);
      const pk = plankAt(t), look = .08 + .2 * sineIO(span(t, tWant - .2, tWant + .7)), land = sineIO(span(t, tOne - .25, tOne + .45));
      for (let i = 0; i < RN; i++) {
        const ri = expoOut(span(t, RISE[i], RISE[i] + .8)); if (ri <= 0) continue; const x = rX(i), h = rH(i), lit = i === RLIT;
        ctx.save(); ctx.beginPath(); ctx.rect(-W, -H, W * 3, ROW.y + H); ctx.clip(); ctx.translate(0, (1 - ri) * h * 1.05);
        if (lit && land > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.rad(ctx, x, ROW.y - h * .5, h * .95, [[0, rgba(GOLD.lit, .34 * land)], [.45, rgba(GOLD.lit, .12 * land)], [1, rgba(GOLD.lit, 0)]]); ctx.fillRect(x - h, ROW.y - h * 1.5, h * 2, h * 2); ctx.restore(); }
        person(ctx, x, ROW.y, h, { pose: 'stand', dir: rDir(i), long: (i * 3) % 4 === 1, look: look + .04 * Math.sin(t * .7 + i * 1.3), light: 1,
          rim: lit && land > 0 ? mixHex(SUN.hot, GOLD.core, land) : mixHex(P.blue0, SUN.hot, .7 * wl), back: lit ? lerp(.35 * wl, .85, land) : .35 * wl });
        ctx.restore();
      }
      const lx = rX(RLIT);
      caps(ctx, 'THE ONE IN TEN', lx, ROW.y - rH(RLIT) - 46, land * (1 - span(t, tWant - .4, tWant)), { size: 20, col: GOLD.lit, align: 'center', spacing: .26 });
      if (t < t501 - .55) K.plank(ctx, pk.x0, pk.x1, pk.y, t, { u: 1, th: pk.th, dashed: .85, glow: pk.glow });   // then the carrier draws it
      // the quiet subscribe light: a soft pill that lights once (no logo, no bell)
      const sb = span(t, tSub - .15, tSub + .45); if (sb > 0) { const g = .5 + .5 * Math.sin(Math.PI * span(t, tSub, tSub + 1.2)); ctx.save(); ctx.globalAlpha *= clamp(sb * 2);
        halo(ctx, 960, 318, 220, .3 * g, rgba(GOLD.lit, 1), GOLD.core); ctx.strokeStyle = rgba(GOLD.lit, .85); ctx.lineWidth = 2.5; ctx.fillStyle = rgba(P.night0, .55); ctx.beginPath(); ctx.roundRect(800, 282, 320, 72, 36); ctx.fill(); ctx.stroke(); ctx.restore();
        caps(ctx, 'SUBSCRIBE', 960, 328, sb, { size: 26, col: P.cream, align: 'center', spacing: .34 }); }
      ctx.restore();
    } };

  return [S1, S2, S3, S4, S5, S6, S7];
}
