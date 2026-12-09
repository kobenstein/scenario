// Film 87 · c10 (N2, new ending 9.12., vo-v6) F.15–F.33: Norway's fund · but that is oil? it can · the three steps · who pays · share vs bill
// · the June week · talk is not a decision.
// S1 'F.15' (pre .3) starts on seamFund (the gold FUND coin) · the coin opens into Norway's globe of company dots: A SLICE OF EACH ≈ 1.5 %,
//    ≈ 7,100 COMPANIES (F.15) · the globe glides left, $406,000 PER NORWEGIAN (F.16) · a check, crossed out: IT SENDS NO CHECKS · the
//    budget circle, a quarter fills gold from the globe: ≈ 1/4 OF THE NATIONAL BUDGET (F.17)          carrier: IRIS out of the budget circle →
// S2 'F.18' an oil derrick (OIL) · the machine disc (A.I.) · ? between them · F.19 IT CAN: the derrick folds into a gold coin that flies into
//    the disc, the disc wears the gold ring (here is what it takes)                                carrier: IRIS out of the machine disc →
// S3 'F.20' STEP 1 · PUBLIC MONEY IN → SHARES BACK: a coin flies from the public building into the A.I. chip plant, a share flies back ·
//    F.21 WASHINGTON · $8.9 BN CHIP GRANTS · INTEL · 433 M SHARES ≈ 10 % · F.22 (wow) the bars: PUT IN $8.9 BN vs WORTH ≈ $36 BN
//    carrier: PULL (the whole step-1 picture shrinks into the window of card 1) →
// S4 'F.23' the THREE STEP CARDS stay on screen and fill: 1 (BEGUN) · 2 ONE FUND, EVERY CITIZEN THE SAME SHARE (shares fly into the fund,
//    every citizen lights the same) · 3 THE PAYOUT LOCKED IN LAW (the seal lands) · F.25 ALASKA 2016: ≈ $2,000, the VETO stamp (rose), the
//    bar halves: ≈ $1,000 · F.26 cards 2 + 3 empty into dashed outlines: STILL MISSING           carrier: SLIDE (a light edge wipes) →
// S5 'F.27' WHO PAYS? A.I. COMPANIES (data centre) vs THE PUBLIC (houses) · F.28 a share goes from the company into the public fund: IN
//    SHARES, NOT CASH · F.29 the public already pays in: YOUR ELECTRICITY BILL, money flows to the data centre, TAX BREAKS FOR DATA CENTERS ·
//    ≈ 3 DOZEN STATES (36 dots)                                                                carrier: PORTAL into the bill card →
// S6 'F.30' (wow) the split: AN INVESTOR puts in → A SHARE · THE PUBLIC puts in → A BILL (rose)   carrier: IRIS out of the share token →
// S7 'F.31' FAR-FETCHED? in the night sky · F.32 ONE WEEK · JUNE 2026 (a week row) · THE PUBLIC OWNING A PIECE OF A.I. · three nameless
//    cards fill on their words: THE PRESIDENT · A SENATOR · THE HEAD OF OPENAI (AP, 6 JUN 2026) · F.33 the cards tilt apart, TALK IS NOT A
//    DECISION · the camera tilts down to the plain: the K of light lies there, you at the knick = exactly seamG01 (out: cut → c11 G.01).
import * as K from '../lib/f87_kit.mjs';
import { seamFund, seamG01, FUND } from '../lib/f87_seams.mjs';
import { glowLine, cam, camRect, card } from '../lib/f87_b3.mjs';
import { fundCoin, dotGlobe, derrick, cheque, budgetPie, shareToken, coin, arcPt, arcPath, stepCard, house, weekRow } from '../lib/f87_n2.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, back, bump, T, caps, GOLD, BLUE, LOSS, INK, CYAN, PAPER } = K;
const qInv = (y) => (y < .5 ? Math.pow(y / 8, .25) : 1 - Math.pow((1 - y) / 8, .25));   // inverse of quartIO: lets K.pull run on another ease

// K.big with an extra alpha o.a (maskLine has none)
const big = (ctx, segs, x, y, size, u, o = {}) => { const a = o.a ?? 1; if (a <= 0 || u <= 0) return null; ctx.save(); ctx.globalAlpha *= a; const r = K.big(ctx, segs, x, y, size, u, o); ctx.restore(); return r; };
// a serif line with a drawn arrow between two parts (the font's → sits too tight): left → right; o.align 'center' centres the whole line
const segTxt = (g) => (typeof g === 'string' ? g : g.map((x) => x[0]).join(''));
function bigArrow(ctx, left, right, x, y, size, u, o = {}) {
  if (u <= 0 || (o.a ?? 1) <= 0) return; const w1 = K.measure(segTxt(left), size, true), gap = size * 1.0, w2 = K.measure(segTxt(right), size, true);
  const x0 = o.align === 'center' ? x - (w1 + gap + w2) / 2 : x, k = K.rise(u);
  big(ctx, left, x0, y, size, u, { a: o.a }); big(ctx, right, x0 + w1 + gap, y, size, span(u, .15, 1), { a: o.a });
  ctx.save(); ctx.globalAlpha *= k * (o.a ?? 1); ctx.strokeStyle = o.col || P.cream; ctx.lineWidth = Math.max(2, size * .05); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const ay = y - size * .3, ax0 = x0 + w1 + gap * .2, ax1 = x0 + w1 + gap * .2 + gap * .6 * k;
  ctx.beginPath(); ctx.moveTo(ax0, ay); ctx.lineTo(ax1, ay); ctx.moveTo(ax1 - size * .16, ay - size * .14); ctx.lineTo(ax1, ay); ctx.lineTo(ax1 - size * .16, ay + size * .14); ctx.stroke(); ctx.restore();
}
// source line that can also fade out (K.source only rises)
const src = (ctx, s, u, a = 1) => { if (u > 0 && a > 0) caps(ctx, s, 110, 838, u, { size: 16, col: INK.faint, spacing: .14, a }); };

export default async function c10(Tm, R) {
  const G = (ph, from, nth = 0) => Tm.G(ph, nth, from - .05), GE = (ph, from, nth = 0) => Tm.GE(ph, nth, from - .05);

  // ================================================================ S1 Norway: the coin opens into the globe of companies
  const r15 = R['F.15'], r16 = R['F.16'], r17 = R['F.17'];
  const tNor = G('Norway', r15), tSlice = G('slice', r15), tThous = G('thousands', r15), tComp = G('companies', r15);
  const tFour = G('four hundred', r16), tEvery = G('every Norwegian', r16), tNo = G('no checks', r17), tCov = G('covers', r17), tQuar = G('quarter', r17);
  const PIE = { x: 1330, y: 450, r: 170 };
  const camS1 = (t, s) => ({ f: [960, 470], z: 1 + .035 * sineIO(span(t, s.a, s.b + .5)) });
  const S1 = { id: 'F.15', pre: .3,
    out: { k: 'iris', lead: .45, dur: 1.0, c: (t, s) => { const c = camS1(t, s); return [c.f[0] + (PIE.x - c.f[0]) * c.z, c.f[1] + (PIE.y - c.f[1]) * c.z, PIE.r * c.z]; } },
    draw(ctx, t, s) {
      const mx = span(t, s.a, tNor + .9), m = 1 - (1 - mx) * (1 - mx) * (1 - mx);   // 0 on the seam frame, moving from the first frame on, long settle
      const c = camS1(t, s); ctx.save(); cam(ctx, c.f[0], c.f[1], c.z);
      if (m <= 0) { seamFund(ctx, t); ctx.restore(); return; }   // the seam frame, exactly
      K.ground(ctx, t, { glow: [960, 470, 900, .42] });
      const mv = sineIO(span(t, r16 - .45, r16 + .9)), gx = lerp(FUND.x, 600, mv), gy = FUND.y, Rg = lerp(FUND.r, 245, m) - 15 * mv;
      // the coin dissolves into the dots of the globe
      dotGlobe(ctx, t, gx, gy, Rg, { u: m, lit: .3 * m + .7 * span(t, tThous - .2, tComp + .7) });
      fundCoin(ctx, t, FUND.x, FUND.y, FUND.r * (1 + .35 * m), 1 - smooth(span(m, .15, .65)));
      caps(ctx, 'NORWAY\'S OIL FUND', gx, gy + Rg + 64, span(t, tNor + .2, tNor + .8), { size: 24, align: 'center', col: P.cream });
      // F.15 labels: a slice of each (one company dot singled out), ≈ 7,100 companies
      const l15 = 1 - span(t, r16 - .4, r16 + .1);
      if (l15 > 0) {
        const su = span(t, tSlice - .15, tSlice + .4), px = gx + Rg * .42, py = gy - Rg * .36;
        if (su > 0) {
          ctx.save(); ctx.globalAlpha *= su * l15; K.halo(ctx, px, py, 50, .5, GOLD.base, GOLD.core);
          ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(px, py, 16 + 4 * (1 - su), 0, 7); ctx.stroke();
          ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(px + 16, py - 6); ctx.lineTo(gx + Rg + 60, gy - Rg * .55); ctx.stroke(); ctx.restore();
          caps(ctx, 'A SLICE OF EACH', gx + Rg + 76, gy - Rg * .55 - 8, su * l15, { size: 22, col: P.cream });
          big(ctx, [['≈ 1.5 %', .9]], gx + Rg + 74, gy - Rg * .55 + 56, 64, su, { a: l15 });
        }
        const cu = span(t, tThous - .1, tThous + .45);
        if (cu > 0) { ctx.save(); ctx.globalAlpha *= l15; big(ctx, '≈ 7,100', gx + Rg + 74, gy + 70, 110, cu); caps(ctx, 'COMPANIES WORLDWIDE', gx + Rg + 80, gy + 118, span(t, tComp - .15, tComp + .4), { size: 22 }); ctx.restore(); }
      }
      // F.16 the counter
      const cA = 1 - span(t, r17 - .25, r17 + .25);
      if (cA > 0) {
        ctx.save(); ctx.globalAlpha *= cA;
        K.counter(ctx, t, { x: 1010, y: 500, size: 150, from: 0, to: 406000, prefix: '$', u: span(t, tFour - .1, tFour + 1.7), warm: .9 });
        caps(ctx, 'PER NORWEGIAN', 1016, 568, span(t, tEvery - .15, tEvery + .4), { size: 26, col: P.cream });
        ctx.restore();
      }
      // F.17 no checks: a check, crossed out · then the budget circle fills a quarter from the globe
      const chA = 1 - span(t, tCov - .35, tCov + .1);
      if (chA > 0) cheque(ctx, t, PIE.x, PIE.y - 10 + 90 * span(t, tCov - .1, tCov + .45), 440, { u: span(t, r17 - .2, r17 + .4), cross: span(t, tNo - .05, tNo + .75), a: chA });
      const pu = span(t, tCov + .05, tCov + .8), pf = expoOut(span(t, tQuar - .2, tQuar + 1.1));
      if (pu > 0) {
        budgetPie(ctx, t, PIE.x, PIE.y, PIE.r, { u: pu, fill: pf, frac: .266 });
        // the fund's returns flow into the budget: small gold coins along an arc from the globe
        const fl = span(t, tQuar - .5, tQuar);
        if (fl > 0) { const p0 = [gx + Rg * .95, gy - Rg * .2], p1 = [PIE.x + PIE.r * .35, PIE.y - PIE.r * .55];
          arcPath(ctx, p0, p1, -150, fl, rgba(GOLD.lit, .35));
          for (let k = 0; k < 4; k++) { const f = ((t - tQuar) * .55 + k / 4) % 1; if (t < tQuar - .3) continue; coin(ctx, ...arcPt(p0, p1, -150, sineIO(f)), 9, fl * Math.sin(Math.PI * f)); } }
        big(ctx, [['≈ 1/4', .9]], PIE.x, PIE.y + PIE.r + 92, 84, span(t, tQuar - .1, tQuar + .5), { align: 'center' });
        caps(ctx, 'OF THE NATIONAL BUDGET', PIE.x, PIE.y + PIE.r + 136, span(t, tQuar + .3, tQuar + .9), { size: 22, align: 'center', col: P.cream });
      }
      ctx.restore();
      src(ctx, 'NBIM · Q3 2026 · HOLDINGS: ANNUAL REPORT 2025', span(t, tSlice, tSlice + .6), 1 - span(t, r16 - .3, r16));
      src(ctx, 'NBIM · Q3 2026 · ≈ $2.29 TRN ÷ 5.65 M NORWEGIANS (SSB)', span(t, tFour, tFour + .6), 1 - span(t, r17 - .3, r17));
      src(ctx, 'NORWEGIAN MINISTRY OF FINANCE · NATIONAL BUDGET 2027 · 26.6 % OF SPENDING', span(t, tQuar, tQuar + .6));
    } };

  // ================================================================ S2 but that is oil · it can
  const r18 = R['F.18'], r19 = R['F.19'];
  const tOil = G('oil', r18), tCan = G('Can it work', r18), tAI = GE('A.I.', tCan), tItCan = G('It can', r19), tHere = G('Here is what', r19);
  const DK = { x: 600, y: 720, h: 420 }, MD = { x: 1320, y: 470, r: 92 };
  const zS2 = (t, s) => 1 + .05 * sineIO(span(t, s.a, s.b + .4));
  const S2 = { id: 'F.18', pre: .25,
    out: { k: 'iris', lead: .4, dur: 1.0, c: (t, s) => [MD.x, MD.y, MD.r * 1.3 * zS2(t, s)] },
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [960, 520, 950, .42] });
      ctx.save(); cam(ctx, MD.x, MD.y, zS2(t, s));
      const du = expoOut(span(t, s.a + .1, r18 + .7)), sq = quartIO(span(t, tItCan - .05, tItCan + .55));
      if (sq < 1) { ctx.save(); ctx.translate(0, (1 - du) * 70); derrick(ctx, t, DK.x, DK.y, DK.h, { a: du * (1 - span(sq, .7, 1)), sq, glow: span(t, tOil - .2, tOil + .5) * (1 - sq) }); ctx.restore(); }
      caps(ctx, 'OIL', DK.x, DK.y + 56, span(t, tOil - .15, tOil + .4) * (1 - span(t, tItCan, tItCan + .4)), { size: 26, align: 'center', col: GOLD.lit });
      // the machine disc arrives on "A.I."
      const mu = expoOut(span(t, tAI - .45, tAI + .35));
      if (mu > 0) K.machine(ctx, MD.x, MD.y, MD.r * (.6 + .4 * mu), t, { a: mu, think: span(t, tHere - .2, tHere + .6) });
      caps(ctx, 'A.I.', MD.x, MD.y + MD.r + 90, span(t, tAI - .3, tAI + .2), { size: 26, align: 'center', col: CYAN.body });
      // the question between them
      const qu = span(t, tAI - .1, tAI + .4) * (1 - span(t, tItCan - .1, tItCan + .3));
      if (qu > 0) big(ctx, '?', 960, 540, 190, qu, { align: 'center' });
      // IT CAN: the derrick folds into a gold coin that flies into the disc; the disc wears a gold ring from then on
      const fu = quartIO(span(t, tItCan + .15, tItCan + 1.05)), ring = span(t, tItCan + .9, tItCan + 1.4);
      if (fu > 0 && fu < 1) coin(ctx, ...arcPt([DK.x, DK.y - DK.h * .12], [MD.x - 20, MD.y], -220, fu), 26 * (1 - .4 * fu), clamp(fu * 5));
      if (ring > 0) {
        K.halo(ctx, MD.x, MD.y, MD.r * 2.4, .4 * ring, GOLD.base, GOLD.core);
        ctx.save(); ctx.strokeStyle = rgba(GOLD.lit, .9 * ring); ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(MD.x, MD.y, MD.r * (1.22 + .03 * Math.sin(t * 2)), -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * expoOut(ring)); ctx.stroke(); ctx.restore();
      }
      big(ctx, [['It can.', .9]], 960, 790, 96, span(t, tItCan - .1, tItCan + .45), { align: 'center' });
      ctx.restore();
    } };

  // ================================================================ S3 step 1: public money in → shares back · Intel · $8.9 bn → ≈ $36 bn
  const r20 = R['F.20'], r21 = R['F.21'], r22 = R['F.22'];
  const tFirst = G('First', r20), tPub = G('public money', r20), tAI2 = GE('A.I.', tPub), tSh = G('shares come back', r20), tShE = GE('shares come back', r20);
  const tWash = G('Washington', r21), tNine = G('nine billion', r21), tChip = G('chip grants', r21), tIntel = G('Intel', r21), tIS = G('shares', tIntel);
  const tWithin = G('Within', r22), tWorth = G('worth', r22), t36 = G('thirty-six', r22), t36E = GE('billion', t36);
  const GOV = { x: 250, w: 300, h: 210 }, FAB = { x: 1390, w: 360, h: 190 }, BASE = 575;
  const C0 = [GOV.x + GOV.w + 20, 420], C1 = [FAB.x - 30, 420], S0 = [FAB.x - 30, 500], S1p = [GOV.x + GOV.w + 30, 500];
  // the step-1 picture (also drawn small in card 1 of S4: mini = true leaves out the small type)
  function step1(ctx, t, mini = false) {
    const cu = quartIO(span(t, tPub - .1, tAI2 + .1)), su = quartIO(span(t, tSh - .1, tShE + .15));
    K.building(ctx, t, GOV.x, BASE, GOV.w, GOV.h, { kind: 'bank', seed: 4, a: expoOut(span(t, r20 - .6, r20 + .1)) });
    K.building(ctx, t, FAB.x, BASE, FAB.w, FAB.h, { kind: 'factory', seed: 9, warm: false, lit: (k) => .55 + .45 * Math.sin(t * 1.3 + k * 1.7) ** 2, a: expoOut(span(t, r20 - .5, r20 + .2)) });
    K.halo(ctx, FAB.x + FAB.w / 2, BASE - FAB.h * .5, FAB.w * .8, .22, CYAN.deep, CYAN.body);
    // the money: one coin flies in (path stays), the share flies back
    arcPath(ctx, C0, C1, -130, cu, rgba(GOLD.lit, .4));
    if (cu > 0) coin(ctx, ...arcPt(C0, C1, -130, cu), 22, cu < 1 ? 1 : 1 - span(t, tAI2 + .1, tAI2 + .6));
    arcPath(ctx, S0, S1p, 100, su, rgba(P.cream, .35));
    if (su > 0) { const p = arcPt(S0, S1p, 100, su); shareToken(ctx, t, p[0], p[1], 92, { glow: .5 * bump(t, tShE - .2, 1.2) + .8 * bump(t, t36 - .3, 2.2), seed: 1 }); }
    // the numbers on the paths (F.21)
    const nu = span(t, tNine - .1, tNine + .45);
    if (nu > 0) { big(ctx, [['$8.9 bn', .9]], 960, 300, 60, nu, { align: 'center' }); if (!mini) caps(ctx, 'CHIP GRANTS', 960, 332, span(t, tChip - .1, tChip + .4), { size: 20, align: 'center', col: P.cream }); }
    const iu = span(t, tIS - .15, tIS + .4);
    if (iu > 0) { big(ctx, '433 M shares', 960, 614, 48, iu, { align: 'center' }); if (!mini) caps(ctx, '≈ 10 % OF INTEL', 960, 646, span(t, tIS + .1, tIS + .6), { size: 20, align: 'center', col: P.cream }); }
    if (!mini) {
      const pubA = 1 - span(t, tWash - .2, tWash + .2), wa = span(t, tWash - .1, tWash + .4);
      caps(ctx, 'PUBLIC MONEY', GOV.x + GOV.w / 2, BASE - GOV.h - 34, span(t, tPub - .15, tPub + .4), { size: 22, align: 'center', col: GOLD.lit, a: pubA });
      caps(ctx, 'WASHINGTON', GOV.x + GOV.w / 2, BASE - GOV.h - 34, wa, { size: 22, align: 'center', col: P.cream });
      const aiA = 1 - span(t, tIntel - .2, tIntel + .2);
      caps(ctx, 'A.I. CHIPS', FAB.x + FAB.w / 2, BASE - FAB.h - 120, span(t, tAI2 - .3, tAI2 + .2), { size: 22, align: 'center', col: CYAN.body, a: aiA });
      caps(ctx, 'INTEL', FAB.x + FAB.w / 2, BASE - FAB.h - 120, span(t, tIntel - .1, tIntel + .35), { size: 24, align: 'center', col: P.cream });
      caps(ctx, 'SHARES BACK', S1p[0] + 40, S1p[1] + 100, span(t, tSh, tSh + .5) * (1 - span(t, tIS - .3, tIS)), { size: 20, col: P.cream });
    }
    // F.22 (wow): put in vs worth within a year
    const b1 = span(t, tWithin - .2, tWithin + .6), b2 = span(t, tWorth - .1, t36 + .5);
    if (b1 > 0 && !mini) {
      const v = lerp(8.9, 36, expoOut(b2));
      K.bars(ctx, t, { x: 330, y: 716, w: 1060, h: 30, gap: 40, max: 36, valueSize: 44, rows: [
        { label: 'PUT IN · AUG 2025', v: 8.9, text: '$8.9 bn', u: b1, col: mixHex(GOLD.base, '#8a7a5a', .45) },
        { label: 'WORTH WITHIN A YEAR', v: b2 > 0 ? v : 0, text: b2 > 0 ? `≈ $${Math.round(v)} bn` : '', u: b2, col: GOLD.base, textCol: GOLD.lit },
      ] });
    }
  }
  const S3 = { id: 'F.20', pre: .3,
    out: { k: 'fn', lead: .6, dur: 1.8, fn: (ctx, u, dA, dB) => K.pull(ctx, qInv(sineIO(u)), [140, 360, 470, 470 * 9 / 16], dA, dB, { radius: 6 }) },   // K.pull on a sine ease (calmer peak); win = the window of card 1 in S4
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [960, 470, 1000, .42] });
      ctx.save(); cam(ctx, 960, 500, 1 + .025 * sineIO(span(t, s.a, s.b + .5)), 0, -6 * sineIO(span(t, s.a, s.b)));
      caps(ctx, 'STEP 1', 160, 140, span(t, tFirst - .15, tFirst + .35), { size: 24, col: GOLD.lit });
      bigArrow(ctx, 'Public money in', [['shares back', .9]], 160, 200, 54, span(t, tPub - .1, tSh + .3));
      step1(ctx, t, false);
      ctx.restore();
      src(ctx, 'INTEL / U.S. COMMERCE DEPT. · 22 AUG 2025 · 433.3 M SHARES AT $20.47', span(t, tWash, tWash + .6), 1 - span(t, tWithin - .3, tWithin));
      src(ctx, 'STAKE ≈ $36 BN: BLOOMBERG, 24 APR 2026 · GRANTS: INTEL, AUG 2025', span(t, tWithin, tWithin + .6));
    } };

  // ================================================================ S4 the three step cards stay and fill
  const r23 = R['F.23'], r24 = R['F.24'], r25 = R['F.25'], r26 = R['F.26'];
  const tThose = G('those shares', r23), tFund = G('fund', r23), tEC = G('every citizen', r23), tSame = GE('same share', r23);
  const tLock = G('locked', r24), tNot = G('not just', r24), tVeto = G('veto', r25), tCut = G('cut', r25), tHalf = G('half', r25), tTwo = G('two steps', r26), tMiss = G('missing', r26);
  const CX = [110, 695, 1280], CY = 170, CW = 530, CH = 640;
  const zS4 = (t) => 1 + .02 * sineIO(span(t, r24 - .3, r24 + 1.6)) * (1 - sineIO(span(t, r26 - .4, r26 + .9)));
  const people = (ctx, t, x, y, lit, o = {}) => K.dotGrid(ctx, t, { x, y, cols: 6, rows: 3, gap: 34, r: 9, n: 18, u: o.u ?? 1, litU: lit, on: GOLD.base, off: '#2b3878', kind: 'person' });
  const S4 = { id: 'F.23', pre: .1,
    out: { k: 'slide', lead: .35, dur: .85, dir: -1 },
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [960, 480, 1100, .4] });
      ctx.save(); cam(ctx, 1100, 490, zS4(t), -4 * sineIO(span(t, s.a, s.b)), 0);
      const dash = smooth(span(t, tTwo - .2, tMiss + .2)), begun = span(t, r26 - .1, r26 + .5);
      // card 1 (already filled: the step-1 picture lives on in its window)
      const w1 = stepCard(ctx, t, CX[0], CY, CW, CH, { u: 1, num: '1', title: ['Public money in,', 'shares back'], status: 'BEGUN ✓', statusU: .45 + .55 * begun, statusCol: GOLD.lit, glow: .6 * bump(t, r26 - .1, 1.6) });
      ctx.save(); ctx.beginPath(); ctx.roundRect(...w1, 8); ctx.clip(); ctx.fillStyle = rgba(P.night0, .6); ctx.fillRect(...w1); ctx.translate(w1[0], w1[1]); ctx.scale(w1[2] / W, w1[2] / W); step1(ctx, t, true); ctx.restore();
      caps(ctx, 'INTEL · AUG 2025', CX[0] + 30, w1[1] + w1[3] + 44, 1, { size: 20 });
      bigArrow(ctx, '$8.9 bn', [['≈ $36 bn', .9]], CX[0] + 30, w1[1] + w1[3] + 100, 44, 1);
      // card 2: one fund, every citizen the same share
      const u2 = span(t, r23 - .1, r23 + .5), d2 = dash;
      const w2 = stepCard(ctx, t, CX[1], CY, CW, CH, { u: u2, num: '2', title: ['One fund,', 'equal shares'], dash: d2, status: 'STILL MISSING', statusU: span(t, tMiss - .2, tMiss + .3) });
      if (u2 > 0) {
        ctx.save(); ctx.globalAlpha *= clamp(u2 * 2) * (1 - .7 * d2); ctx.translate(0, (1 - expoOut(u2)) * 50);
        const fc = [w2[0] + 110, w2[1] + w2[3] / 2];
        fundCoin(ctx, t, fc[0], fc[1], 48, span(t, r23 - .1, r23 + .5));
        for (let k = 0; k < 3; k++) { const f = quartIO(span(t, tThose - .1 + k * .3, tFund + .1 + k * .3)); if (f > 0 && f < 1) shareToken(ctx, t, ...arcPt([w2[0] + 30 + k * 30, w2[1] + 30], fc, -40, f), 46, { seed: k }); }
        const lit = span(t, tEC - .1, tSame + .1);
        if (lit > 0) for (let j = 0; j < 18; j++) { const px = w2[0] + 250 + (j % 6) * 34, py = w2[1] + 80 + Math.floor(j / 6) * 50; ctx.strokeStyle = rgba(GOLD.lit, .22 * span(lit * 18, j, j + 1.5)); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(fc[0] + 40, fc[1]); ctx.lineTo(px, py); ctx.stroke(); }
        people(ctx, t, w2[0] + 250, w2[1] + 80, lit, { u: span(t, tEC - .5, tEC) });
        caps(ctx, 'EVERY CITIZEN', w2[0] + 250 - 10, w2[1] + w2[3] - 22, span(t, tEC - .1, tEC + .4), { size: 18, col: P.cream });
        ctx.restore();
        caps(ctx, 'EVERY CITIZEN', CX[1] + 30, w2[1] + w2[3] + 44, span(t, tEC - .1, tEC + .4) * (1 - .6 * d2), { size: 20 });
        big(ctx, [['the same share', .9]], CX[1] + 30, w2[1] + w2[3] + 100, 44, span(t, tSame - .5, tSame), { a: 1 - .6 * d2 });
      }
      // card 3: the payout locked in law · the veto
      const u3 = span(t, r24 - .1, r24 + .5), d3 = dash;
      const w3 = stepCard(ctx, t, CX[2], CY, CW, CH, { u: u3, num: '3', title: ['The payout,', 'locked in law'], dash: d3, status: 'STILL MISSING', statusU: span(t, tMiss - .1, tMiss + .4) });
      if (u3 > 0) {
        const pay = 1 - span(t, r25 - .3, r25 + .15), vet = span(t, r25 - .1, r25 + .4);
        ctx.save(); ctx.globalAlpha *= clamp(u3 * 2) * (1 - .7 * d3); ctx.translate(0, (1 - expoOut(u3)) * 50);
        ctx.save(); ctx.beginPath(); ctx.rect(...w3); ctx.clip();
        if (pay > 0) {
          ctx.save(); ctx.globalAlpha *= pay; ctx.translate(0, -60 * (1 - pay));
          const fc = [w3[0] + 90, w3[1] + w3[3] / 2];
          fundCoin(ctx, t, fc[0], fc[1], 40, 1);
          people(ctx, t, w3[0] + 270, w3[1] + 80, 1);
          // the payout: a steady stream from the fund to the people
          const flow = span(t, r24, r24 + .6);
          for (let k = 0; k < 6; k++) { const f = ((t - r24) * .5 + k / 6) % 1, j = (k * 7) % 18, px = w3[0] + 270 + (j % 6) * 34, py = w3[1] + 80 + Math.floor(j / 6) * 34; if (t > r24) coin(ctx, lerp(fc[0] + 40, px, sineIO(f)), lerp(fc[1], py, sineIO(f)) - 30 * Math.sin(Math.PI * f), 6, flow * Math.sin(Math.PI * f)); }
          // the seal lands on "locked"
          const sl = span(t, tLock - .1, tLock + .45);
          if (sl > 0) { const k = 1 + (1 - back(sl)) * .9, sx = w3[0] + w3[2] - 70, sy = w3[1] + 60;
            ctx.save(); ctx.translate(sx, sy); ctx.scale(k, k); ctx.globalAlpha *= clamp(sl * 3);
            ctx.fillStyle = K.rad(ctx, -12, -14, 56, [[0, GOLD.lit], [.6, GOLD.base], [1, GOLD.deep]]); ctx.beginPath(); for (let i = 0; i < 18; i++) { const an = i / 18 * Math.PI * 2, rr = 42 * (i % 2 ? .92 : 1); ctx.lineTo(Math.cos(an) * rr, Math.sin(an) * rr); } ctx.closePath(); ctx.fill();
            T(ctx, 'LAW', 0, 7, { size: 18, weight: 600, align: 'center', col: PAPER.ink, spacing: .14 }); ctx.restore(); }
          ctx.restore();
        }
        // F.25 in the window: ALASKA 2016 · the dividend by formula ≈ $2,000 · VETO (rose) · the bar halves: ≈ $1,000
        if (vet > 0) {
          ctx.save(); ctx.globalAlpha *= vet; ctx.translate(0, 50 * (1 - expoOut(vet)));
          const bx = w3[0] + 34, by = w3[1] + 118, bw = 410, cutU = expoOut(span(t, tCut - .05, tCut + .7)), len = bw * (1 - .5 * cutU);
          caps(ctx, 'ALASKA DIVIDEND · 2016', bx, w3[1] + 52, 1, { size: 20, col: P.cream });
          T(ctx, 'BY FORMULA ≈ $2,000', bx, by - 16, { size: 18, weight: 600, col: INK.sub, spacing: .12 });
          ctx.fillStyle = rgba(LOSS.body, .3 * cutU); ctx.beginPath(); ctx.roundRect(bx + len, by, bw - len, 46, 6); ctx.fill();
          ctx.fillStyle = K.lin(ctx, bx, 0, bx + len, 0, [[0, mixHex(GOLD.base, P.night1, .35)], [1, GOLD.base]]); ctx.beginPath(); ctx.roundRect(bx, by, len, 46, 6); ctx.fill();
          K.stamp(ctx, 'VETO', bx + bw * .75, by + 26, span(t, tVeto - .12, tVeto + .3), { size: 36, col: LOSS.hot, rot: -.12 });
          caps(ctx, 'PAID', bx, by + 92, span(t, tHalf - .2, tHalf + .2), { size: 18, col: INK.sub });
          big(ctx, [['≈ $1,000', .9]], bx + 70, by + 100, 50, span(t, tHalf - .15, tHalf + .3));
          ctx.restore();
        }
        ctx.restore();
        ctx.restore();
        // under the window: NOT JUST THE FUND, then ONE VETO
        const nj = span(t, tNot - .1, tNot + .4) * (1 - span(t, r25 - .35, r25 - .05));
        caps(ctx, 'NOT JUST THE FUND', CX[2] + 30, w3[1] + w3[3] + 74, nj, { size: 22, col: P.cream });
        caps(ctx, 'ONE VETO', CX[2] + 30, w3[1] + w3[3] + 74, span(t, tVeto - .1, tVeto + .4) * (1 - .7 * d3), { size: 22, col: LOSS.hot });
      }
      ctx.restore();
      src(ctx, 'ALASKA 2016: DIVIDEND BY FORMULA ≈ $2,000, PAID ≈ $1,000 AFTER THE GOVERNOR\'S VETO', span(t, tVeto, tVeto + .6), 1 - span(t, tTwo - .3, tTwo));
    } };

  // ================================================================ S5 who pays? · the companies, in shares · the public already pays in
  const r27 = R['F.27'], r28 = R['F.28'], r29 = R['F.29'];
  const tWho = G('Who pays', r27), tCo = G('companies', r28), tInSh = G('in shares', r28), tNotN = G('not for nothing', r28);
  const tPubP = G('public already', r29), tBill = G('bill', r29), tTax = G('tax breaks', r29), tDoz = G('dozens', r29);
  const DC = { x: 450, y: 620, w: 520 }, FC = { x: 960, y: 300, r: 54 }, BILL = { x: 1510, y: 382, w: 250, h: 141 };
  const HX = [1180, 1300, 1420, 1540, 1660];
  const zS5 = (t, s) => 1 + .03 * sineIO(span(t, s.a, s.b + .5));
  const S5 = { id: 'F.27', pre: .2,
    out: { k: 'portal', lead: .7, dur: 1.7, radius: 8, win: (t, s) => camRect([BILL.x - BILL.w / 2, BILL.y - BILL.h / 2, BILL.w, BILL.h], 960, 500, zS5(t, s)) },
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [960, 520, 1000, .4] });
      ctx.save(); cam(ctx, 960, 500, zS5(t, s));
      ctx.fillStyle = K.lin(ctx, 0, 620, 0, 860, [[0, rgba('#1a2660', .9)], [1, rgba(P.night0, 0)]]); ctx.fillRect(-200, 620, W + 400, 300);
      ctx.fillStyle = rgba('#7f93d6', .28); ctx.fillRect(-200, 620, W + 400, 2);
      const ap = expoOut(span(t, s.a - .2, s.a + .6));
      K.dataCenter(ctx, t, DC.x, DC.y, DC.w, { a: ap, seed: 12 });
      HX.forEach((x, i) => { ctx.save(); ctx.globalAlpha *= ap; house(ctx, x, 620, 96, 84 + (i % 2) * 14, (i * 37 % 10) / 10 > .3 ? .8 : 0, i + 1); ctx.restore(); });
      caps(ctx, 'A.I. COMPANIES', DC.x, 680, span(t, tWho - .3, tWho + .2), { size: 22, align: 'center', col: CYAN.body });
      caps(ctx, 'THE PUBLIC', 1470, 680, span(t, tWho - .1, tWho + .4), { size: 22, align: 'center', col: P.cream });
      const qu = span(t, tWho - .15, tWho + .3) * (1 - span(t, tCo - .2, tCo + .2));
      if (qu > 0) big(ctx, '?', 960, 470, 200, qu, { align: 'center' });
      // F.28: the public fund; a share goes from the company into it; it belongs to every house
      const fu = expoOut(span(t, tCo - .2, tCo + .5));
      if (fu > 0) {
        fundCoin(ctx, t, FC.x, FC.y, FC.r * (.7 + .3 * fu), fu);
        caps(ctx, 'PUBLIC FUND', FC.x, FC.y - FC.r - 34, fu, { size: 20, align: 'center', col: GOLD.lit });
        const th = span(t, tNotN - .2, tNotN + .8);
        if (th > 0) HX.forEach((x, i) => { const p1 = [x + 48, 520]; ctx.save(); ctx.strokeStyle = rgba(GOLD.lit, .3 * th); ctx.lineWidth = 1.5; ctx.setLineDash([4, 7]); ctx.beginPath(); ctx.moveTo(FC.x + FC.r * .8, FC.y + FC.r * .5); ctx.quadraticCurveTo((FC.x + p1[0]) / 2 + 60, FC.y + 40, p1[0], p1[1]); ctx.stroke(); ctx.restore(); });
      }
      const sh = quartIO(span(t, tInSh - .25, tInSh + .7));
      if (sh > 0 && sh < 1) shareToken(ctx, t, ...arcPt([DC.x + 60, DC.y - 170], [FC.x - 40, FC.y + 10], -120, sh), 84, { glow: .4 });
      caps(ctx, 'IN SHARES, NOT CASH', FC.x, FC.y + FC.r + 54, span(t, tInSh, tInSh + .5), { size: 22, align: 'center', col: P.cream });
      // F.29: the public already pays in: the bill at your house, money flows to the data centre; tax breaks in ≈ 3 dozen states
      const pb = span(t, tPubP - .2, tPubP + .5), P0 = [1300, 640], P1 = [DC.x + 140, 640];
      if (pb > 0) {
        arcPath(ctx, P0, P1, 100, pb, rgba(GOLD.lit, .35));
        for (let k = 0; k < 5; k++) { const f = ((t - tPubP) * .38 + k / 5) % 1; if (t > tPubP) coin(ctx, ...arcPt(P0, P1, 100, f), 9, pb * Math.sin(Math.PI * f)); }
        caps(ctx, 'THE PUBLIC PAYS IN', 960, 650, pb * (1 - span(t, tTax - .3, tTax)), { size: 20, align: 'center', col: P.cream });
      }
      card(ctx, t, BILL.x, BILL.y, BILL.w, BILL.h, 'ELECTRICITY BILL', span(t, tBill - .2, tBill + .35), { size: 20, sub: 'YOUR HOUSE', band: LOSS.body, seed: 5 });
      const tx = span(t, tTax - .1, tTax + .4);
      caps(ctx, 'TAX BREAKS FOR DATA CENTERS', 960, 734, tx, { size: 22, align: 'center', col: GOLD.lit });
      const dz = span(t, tDoz - .15, tDoz + .9);
      if (dz > 0) { K.dotGrid(ctx, t, { x: 960 - 11 * 11, y: 758, cols: 12, rows: 3, gap: 22, r: 6, n: 36, u: dz, litU: dz, on: GOLD.base });
        caps(ctx, 'IN ≈ 3 DOZEN STATES', 960 + 150, 790, span(t, tDoz, tDoz + .5), { size: 20, col: P.cream }); }
      ctx.restore();
      src(ctx, 'GOOD JOBS FIRST · ≈ 3 DOZEN STATES GIVE DATA-CENTER TAX BREAKS', span(t, tTax, tTax + .6));
    } };

  // ================================================================ S6 (wow) the split: an investor gets a share, the public gets the bill
  const r30 = R['F.30'];
  const tAny = G('Any investor', r30), tGet = G('get shares', r30), tPG = G('public gets', r30), tBl = G('bill', tPG);
  const MC = { x: 980, y: 495, r: 68 }, LT = 330, LB = 660, OUT = 1470;
  const S6 = { id: 'F.30', pre: .3,
    out: { k: 'iris', lead: .45, dur: 1.0, c: [OUT, LT, 70] },
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [980, 495, 1000, .42] });
      ctx.save(); cam(ctx, 980, 495, 1 + .03 * sineIO(span(t, s.a, s.b + .4)));
      ctx.fillStyle = rgba('#7f93d6', .14); for (let x = 140; x < 1780; x += 26) ctx.fillRect(x, 494, 12, 2);   // the divider between the two lanes
      K.machine(ctx, MC.x, MC.y, MC.r, t, { a: expoOut(span(t, s.a - .2, s.a + .5)) });
      // the two actors (left), each puts the same coin in
      const ai = span(t, s.a, s.a + .6);
      K.halo(ctx, 300, LT + 10, 150, .3 * ai, P.halo0, P.core1); ctx.save(); ctx.globalAlpha *= ai; K.person(ctx, 300, LT + 70, 140, { pose: 'look', look: .2 }); ctx.restore();
      caps(ctx, 'AN INVESTOR', 300, LT - 110, span(t, tAny - .2, tAny + .3), { size: 22, align: 'center', col: P.cream });
      ctx.save(); ctx.globalAlpha *= ai; [200, 290, 380].forEach((x, i) => house(ctx, x, LB + 70, 74, 64 + (i % 2) * 12, .8, i + 3)); ctx.restore();
      caps(ctx, 'THE PUBLIC', 300, LB - 80, span(t, tPG - .2, tPG + .3), { size: 22, align: 'center', col: P.cream });
      const inT = quartIO(span(t, tAny - .1, tAny + .8)), inB = quartIO(span(t, tPG - .5, tPG + .3));
      arcPath(ctx, [420, LT], [MC.x - MC.r, MC.y - 30], -40, inT, rgba(GOLD.lit, .4)); if (inT > 0 && inT < 1) coin(ctx, ...arcPt([420, LT], [MC.x - MC.r, MC.y - 30], -40, inT), 16);
      arcPath(ctx, [470, LB], [MC.x - MC.r, MC.y + 30], 40, inB, rgba(GOLD.lit, .4)); if (inB > 0 && inB < 1) coin(ctx, ...arcPt([470, LB], [MC.x - MC.r, MC.y + 30], 40, inB), 16);
      caps(ctx, 'PUTS MONEY IN', 560, LT - 20, span(t, tAny + .1, tAny + .6), { size: 18, col: INK.sub });
      caps(ctx, 'PAYS IN, TOO', 560, LB + 44, span(t, tPG - .3, tPG + .2), { size: 18, col: INK.sub });
      // what comes back out (right)
      const oT = quartIO(span(t, tGet - .2, tGet + .7)), oB = quartIO(span(t, tBl - .35, tBl + .5));
      arcPath(ctx, [MC.x + MC.r, MC.y - 30], [OUT - 70, LT], -40, oT, rgba(GOLD.lit, .4));
      if (oT > 0) { const p = arcPt([MC.x + MC.r, MC.y - 30], [OUT, LT], -40, oT); shareToken(ctx, t, p[0], p[1], 110, { glow: .7 * span(oT, .8, 1), seed: 2 }); }
      big(ctx, [['a share', .9]], OUT + 100, LT + 20, 72, span(t, tGet, tGet + .5));
      arcPath(ctx, [MC.x + MC.r, MC.y + 30], [OUT - 70, LB], 40, oB, rgba(LOSS.hot, .4));
      if (oB > 0) { const p = arcPt([MC.x + MC.r, MC.y + 30], [OUT, LB], 40, oB); if (oB >= 1) K.halo(ctx, p[0], p[1], 130, .3 * span(t, tBl, tBl + .6), LOSS.body, LOSS.hot); card(ctx, t, p[0], p[1], 130, 80, 'BILL', clamp(oB * 1.5), { size: 22, band: LOSS.body, seed: 7 }); }
      big(ctx, 'a bill', OUT + 100, LB + 20, 72, span(t, tBl - .05, tBl + .45), { col: LOSS.hot, glow: false });
      ctx.restore();
    } };

  // ================================================================ S7 far-fetched? · the June week · three nameless cards · talk is not a decision → the anchor
  const r31 = R['F.31'], r32 = R['F.32'], r33 = R['F.33'];
  const tFar = G('Far-fetched', r31), tWeek = G('one week', r32), tThree = G('three people', r32), tPO = G('public owning', r32);
  const tPres = G('The American president', r32), tSen = G('A senator', r32), tRar = G('rarely', r32), tHead = G('the head of', r32);
  const tDis = G('disagree', r33), wTalk = [['Talk', G('Talk', r33)], ['is', G('is not', r33)], ['not', G('not a decision', r33)], ['a', G('a decision', r33)], ['decision.', G('decision', r33), .9]];
  const tDecE = GE('decision', r33), tTalk = G('Talk', r33);
  const DY0 = 1000, CARDS = [[470, 'THE PRESIDENT', '', () => tPres], [960, 'A SENATOR', 'RARELY AGREES WITH HIM', () => tSen], [1450, 'THE HEAD OF OPENAI', '', () => tHead]];
  const S7 = { id: 'F.31', pre: .35,
    out: { k: 'cut' },
    draw(ctx, t, s) {
      // the camera looks up into the night sky above the plain; at the end it tilts down onto the K (seamG01, exact at DY = 0)
      const DY = DY0 * (1 - sineIO(span(t, tTalk - .2, s.b - .15)));
      ctx.save(); ctx.translate(0, DY); seamG01(ctx, t); ctx.restore();
      if (DY < .5) return;   // from here on the frame IS seamG01
      ctx.save(); ctx.translate(0, DY - DY0);
      K.stars(ctx, 61, 70, t, [0, 0, W, 720], .5);
      const fu = span(t, tFar - .15, tFar + .35), fo = span(t, r32 - .25, r32 + .25);
      if (fu > 0 && fo < 1) big(ctx, 'Far-fetched?', 960, 520 - 40 * fo, 120, fu, { align: 'center', a: 1 - fo });
      // one week in June 2026 (1 June 2026 is a Monday)
      const wu = span(t, tWeek - .2, tWeek + .9), wf = 1 - .4 * span(t, tDis - .2, tDis + .6);
      if (wu > 0) { caps(ctx, 'ONE WEEK · JUNE 2026', 960, 168, span(t, tWeek - .1, tWeek + .4) * wf, { size: 22, align: 'center', col: P.cream });
        ctx.save(); ctx.globalAlpha *= wf; weekRow(ctx, t, 960 - (7 * 104 + 6 * 12) / 2, 192, 104, 96, 12, [1, 2, 3, 4, 5, 6, 7], () => .35 + .65 * span(t, tWeek + .2, tWeek + 1), wu); ctx.restore(); }
      big(ctx, [['The public owning ', 0], ['a piece of A.I.', .9]], 960, 400, 52, span(t, tPO - .15, tPO + .5), { align: 'center', a: 1 - span(t, tDis - .3, tDis + .3) });
      // the three nameless cards: empty slots on "three people", each fills on its words; they tilt apart on "disagree"
      const slot = span(t, tThree - .15, tThree + .4), ap = expoOut(span(t, tDis - .1, tDis + 1.1));
      CARDS.forEach(([x, label, sub, tw], i) => {
        const tc = tw(), cu = span(t, tc - .12, tc + .45), dx = [-80, 0, 80][i] * ap + K.drift(t, 3, i), dy = [26, -18, 26][i] * ap, rot = [-.16, .05, .16][i] * ap;
        if (slot > 0) { ctx.save(); ctx.globalAlpha *= slot * (1 - cu); ctx.translate(x + dx, 600 + dy); ctx.rotate(rot); ctx.strokeStyle = rgba(P.cream, .45); ctx.lineWidth = 2; ctx.setLineDash([10, 8]); ctx.beginPath(); ctx.roundRect(-200, -62, 400, 124, 10); ctx.stroke(); ctx.restore(); }
        if (cu > 0) card(ctx, t, x + dx, 600 + dy, 400, 124, label, cu, { size: 26, rot, seed: 11 + i, glow: .5 * bump(t, tc - .1, 1.2) });
        if (sub) caps(ctx, sub, x + dx, 600 + dy + 100, span(t, tRar - .1, tRar + .4), { size: 16, align: 'center', col: INK.sub });
      });
      ctx.restore();
      // the last line floats on a middle layer (drifts up at 15 % of the tilt, lands between the K's arms), then fades (gone before the seam frame)
      const ta = 1 - span(t, s.b - .75, s.b - .32);
      if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; K.wordsIn(ctx, t, wTalk, 1400, 765 - .15 * (DY0 - DY), 64, { align: 'center' }); ctx.restore(); }
      src(ctx, 'AP · 6 JUNE 2026', span(t, tThree, tThree + .6) * (1 - span(t, tDecE - .1, tDecE + .3)));
    } };

  return [S1, S2, S3, S4, S5, S6, S7];
}
