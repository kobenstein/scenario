// Film 100 · c08 (8.01–8.13 + clip C4, builder B2) · chapter 3 FLOOR revisited: WHO PAYS · interest · fair rates · forests
// S1 '8.01' the zero line of 7.09 becomes THE FLOOR again, its BLANK PRICE TAG lying on it: WHO PAYS?
//                                                                   carrier: the tag flies into the economy block and becomes the sixth →
// S2 '8.02' a poor country's economy as a steel block, a sixth cut out: ≈ 16 % OF THEIR OWN GDP · 8.03 (beat) the block rocks, the sixth breaks off
//                                                                   carrier: PAN right, the sixth travels with the camera →
// S3 '8.04' the sixth lies like a long table in front of the rest of us (upright row, you in yellow): A DECISION
//                                                                   carrier: the table stretches and thins into the base line →
// S4 '8.05' the poor country's block and the lenders' block: an amber coin stream flows OUT: INTEREST
//                                                                   carrier: the stream keeps flowing and falls into the gap →
// S5 '8.06' two rate levels, the gap fills: EXTRA INTEREST ≈ $500 BN A YEAR (UNCTAD 2026; comparison: our calculation)
//                                                                   carrier: the gap lifts out as a block →
// S6 '8.07' WOW: the interest block beside the floor block: SAME SIZE · 8.08 (beat) the pair repeats along a strip of years
//                                                                   carrier: one year's tile grows into a 16:9 frame →
// S7 '8.09' BARBADOS · MIA MOTTLEY, PRIME MINISTER OF BARBADOS; the frame opens (openFn) → C4 (clip) pulls back into the stream of S8
// S8 '8.10' SCENARIO · 2050: the same stream thins (fair rates) and turns round into the floor plank: FAIR RATES
//                                                                   carrier: the plank turns upright and becomes the divider of the forests →
// S9 '8.11' forests from above, WITH CASH | WITHOUT: INDONESIA ≈ 30 % LESS FOREST LOSS · 8.12 (beat) MEXICO: THE OPPOSITE
//                                                                   carrier: push into one forest →
// S10 '8.13' SCENARIO · 2050: the forest inside its own small ring of protection light, apart from the floor plank
//                                                                   carrier: IRIS out of that ring's centre (B.irisS) into c09's card 5 OF 5 · PEACE
import * as K from '../lib/f100_kit.mjs';
import * as B from '../lib/f100_b2.mjs';
import { clipShot, openFn } from './clips100.mjs';
import { C07_ZERO } from './c07.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, bump, big, caps, halo, lin, GOLD, STEEL, AMBER, INK, CYAN } = K;

export const C08_RING = { x: 960, y: 420, r: 150 };   // 8.13's protection ring = the iris into 9.01

export default async function c08(Tm, R) {
  const G = B.finder(Tm);

  // ================================================================ S1 WHO PAYS? (the plank and its blank tag)
  const PLK = { x0: C07_ZERO.x0, x1: C07_ZERO.x1, y: C07_ZERO.y }, TAG = { x: 900, y: C07_ZERO.y, s: 118 };
  const S1 = { id: '8.01', out: B.handOver({ lead: .25, dur: .75 }),
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [960, 620, 1000, .42] });
      B.push(ctx, t, s, { amt: .03, fy: 600 });
      const m = sineIO(span(t, s.a - .25, s.a + .7));
      K.plank(ctx, PLK.x0, PLK.x1, PLK.y, t, { u: 1, th: lerp(2, 18, m), glow: m, label: m > .85 ? 'THE FLOOR' : '' });
      B.priceTag(ctx, TAG.x, TAG.y, TAG.s, t, { u: span(t, s.a + .25, s.a + 1.05) });
      const wp = s.w('who pays');
      big(ctx, [['Who', 0], [' pays?', .95]], W / 2, 380, 124, span(t, wp - .15, wp + .45), { align: 'center' });
    } };

  // ================================================================ S2 a sixth of everything they produce · 8.03 the block rocks
  const BLK = { x: 500, y: 760, w: 460, h: 420 }, SW = BLK.w * .16, SL = { x: BLK.x + BLK.w - SW, y: BLK.y - BLK.h, w: SW, h: BLK.h };
  const r83 = R['8.03'], r84 = R['8.04'], PAN = { lead: .55, dur: 1.6 };
  const rock = (t) => { const k = span(t, r83 - .05, r83 + 1.7); return .05 * Math.sin(k * Math.PI * 2.4) * (1 - k) ** 1.3; };
  const off = (t) => 16 * sineIO(span(t, r83 + .1, r83 + .8));      // the sixth breaks off
  // the sixth's centre and angle in S2 (block coordinates, rotated about the block's bottom-right corner)
  const sliceAt = (t) => { const a = rock(t), px = BLK.x + BLK.w, py = BLK.y, cx = SL.x + SL.w / 2 + off(t) - px, cy = SL.y + SL.h / 2 - py;
    return [px + cx * Math.cos(a) - cy * Math.sin(a), py + cx * Math.sin(a) + cy * Math.cos(a), a]; };
  const S2 = { id: '8.02',
    out: { k: 'fn', lead: PAN.lead, dur: PAN.dur, fn: B.panS({ dir: -1, carrier: (ctx, u, t) => {   // the sixth travels with the camera and lies down
      const e = sineIO(u), [ax, ay] = sliceAt(t), A = [ax - W * e, ay], Bc = [TBL.x + W * (1 - e), TBL.y], k = sineIO(u);
      B.slab(ctx, lerp(A[0], Bc[0], k), lerp(A[1], Bc[1], k) - 60 * Math.sin(Math.PI * k), lerp(SL.w, TBL.h, sineIO(span(u, .5, 1))), SL.h, lerp(0, -Math.PI / 2, sineIO(span(u, .15, .85))), { glow: 1 + .5 * Math.sin(Math.PI * u) });
    } }) },
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [800, 560, 1000, .4] });
      B.push(ctx, t, s, { amt: .025, fx: 800, fy: 560 });
      // the plank of 8.01 sinks away; the economy block rises in its place
      const pk = 1 - span(t, s.a - .1, s.a + .8); if (pk > 0) K.plank(ctx, PLK.x0, PLK.x1, PLK.y + (1 - pk) * 50, t, { u: 1, a: pk });
      const bu = span(t, s.a, s.a + 1.1), cutU = span(t, s.w('a sixth') - .15, s.w('a sixth') + .5), a = rock(t);
      ctx.fillStyle = rgba(STEEL.lit, .55 * bu); ctx.fillRect(BLK.x - 120, BLK.y, BLK.w + 240, 3);
      ctx.save(); ctx.translate(BLK.x + BLK.w, BLK.y); ctx.rotate(a); ctx.translate(-BLK.x - BLK.w, -BLK.y);
      B.steelBlock(ctx, BLK.x, BLK.y, BLK.w - SW * cutU, BLK.h, { u: bu });
      if (cutU < 1) B.steelBlock(ctx, SL.x, BLK.y, SW, BLK.h, { u: bu, a: 1 - cutU });
      ctx.restore();
      caps(ctx, 'EVERYTHING THEY PRODUCE', BLK.x + BLK.w / 2, BLK.y + 44, span(t, s.w('everything they') - .1, s.w('everything they') + .5), { size: 20, col: STEEL.lit, align: 'center', spacing: .2 });
      // the tag flies from the plank into the block's corner and becomes the sixth (gold)
      const tf = span(t, s.a - .1, s.w('a sixth') + .1), [scx, scy, sa] = sliceAt(t);
      if (tf < 1) { const e = sineIO(tf), x = lerp(TAG.x, scx - 40, e), y = lerp(TAG.y, SL.y - 20, e) - 120 * Math.sin(Math.PI * e);
        B.priceTag(ctx, x, y, lerp(TAG.s, 70, e), t, { u: 1, a: 1 - span(tf, .75, 1), rot: lerp(-.06, .5, e) }); }
      if (cutU > 0 && t < r84 - PAN.lead) B.slab(ctx, scx, scy, SL.w, SL.h, sa, { a: cutU, glow: .8 + .6 * bump(t, r83 + .4, 1.4) });
      // ≈ 16 % OF THEIR OWN GDP
      const tx = 1110, nu = span(t, s.w('would need') - .1, s.w('would need') + .5);
      caps(ctx, 'THE POOREST COUNTRIES WOULD NEED', tx, 420, nu, { size: 22, col: STEEL.lit, spacing: .16 });
      big(ctx, [['≈ ', 0], ['16 %', .95]], tx - 6, 540, 132, span(t, s.w('a sixth') - .1, s.w('a sixth') + .5));
      caps(ctx, 'OF THEIR OWN GDP', tx, 594, span(t, s.w('a sixth') + .1, s.w('a sixth') + .7), { size: 24, col: GOLD.lit, spacing: .18 });
      caps(ctx, 'SAHOO ET AL. 2026', tx, 634, span(t, s.w('a sixth') + .3, s.w('a sixth') + .9), { size: 16, col: INK.sub, spacing: .16 });
      caps(ctx, "CAN'T PAY IT ALONE", tx, 700, span(t, r83 + .2, r83 + .8), { size: 22, col: AMBER.lit, spacing: .2 });
    } };

  // ================================================================ S3 A DECISION (the sixth lies like a long table before the rest of us)
  const TBL = { x: 960, y: 818, h: 30 };   // the sixth lying in front of the row (its long side towards us)
  const S3 = { id: '8.04',
    out: { k: 'fn', lead: .35, dur: 1.0, fn: (ctx, u, dA, dB, t) => {   // the table stretches and thins into the base line of S4
      dB(ctx); ctx.save(); ctx.globalAlpha = 1 - sineIO(span(u, 0, .45)); dA(ctx); ctx.restore();
      const e = sineIO(u), w = lerp(SL.h, BASE.x1 - BASE.x0, e), h = lerp(TBL.h, 3, e), y = lerp(TBL.y, BASE.y, e);
      B.slab(ctx, W / 2, y, w, h, 0, { a: 1 - span(u, .8, 1), glow: 1 - e, col: K.mixHex(GOLD.lit, STEEL.lit, e) });
    } },
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [960, 600, 1000, .42] });
      B.push(ctx, t, s, { amt: .03, fy: 600 });
      const lit = span(t, s.a, s.a + .8);
      K.people(ctx, t, { x0: 560, x1: 1360, y: 790, h: 262, n: 8, seed: 21, you: 3, look: .12 });
      B.pool(ctx, TBL.x, 790, 700, .9 * lit);
      if (t >= s.a - PAN.lead + PAN.dur) B.slab(ctx, TBL.x, TBL.y, TBL.h, SL.h, -Math.PI / 2, { glow: 1.2 + .2 * Math.sin(t * 1.7) });
      const d = s.w('a decision');
      big(ctx, [['A ', 0], ['decision', .95]], W / 2, 330, 112, span(t, d - .15, d + .45), { align: 'center' });
      caps(ctx, 'FOR THE REST OF US', W / 2, 390, span(t, s.w('the rest') - .1, s.w('the rest') + .5), { size: 24, col: GOLD.lit, align: 'center', spacing: .24 });
    } };

  // ================================================================ S4 INTEREST (the stream flows out of the poor country)
  const BASE = { x0: 360, x1: 1560, y: 760 }, POOR = { x: 400, w: 300, h: 300 }, LEND = { x: 1220, w: 300, h: 470 };
  const ARC = { p0: [POOR.x + POOR.w - 20, BASE.y - POOR.h - 30], c: [960, 120], p1: [LEND.x + 30, BASE.y - LEND.h - 30] };
  const S4 = { id: '8.05', out: B.handOver({ lead: .3, dur: .9 }),
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [960, 520, 1000, .4] });
      B.push(ctx, t, s, { amt: .03, fy: 520 });
      ctx.fillStyle = rgba(STEEL.lit, .7); ctx.fillRect(BASE.x0, BASE.y, BASE.x1 - BASE.x0, 3);
      B.steelBlock(ctx, POOR.x, BASE.y, POOR.w, POOR.h, { u: span(t, s.a + .2, s.a + .95) });
      B.steelBlock(ctx, LEND.x, BASE.y, LEND.w, LEND.h, { u: span(t, s.a + .35, s.a + 1.15), col: STEEL.lit, lit: STEEL.core });
      caps(ctx, 'A POOR COUNTRY', POOR.x + POOR.w / 2, BASE.y + 44, span(t, s.a + .2, s.a + .8), { size: 20, col: STEEL.lit, align: 'center', spacing: .2 });
      caps(ctx, 'LENDERS', LEND.x + LEND.w / 2, BASE.y + 44, span(t, s.a + .4, s.a + 1), { size: 20, col: STEEL.lit, align: 'center', spacing: .2 });
      B.stream(ctx, t, { ...ARC, u: sineIO(span(t, s.w('interest') - .5, s.w('interest') + .6)), n: 16, speed: .32, r: 13 });
      big(ctx, [['Interest', .2]], W / 2, 600, 104, span(t, s.w('interest') - .1, s.w('interest') + .45), { align: 'center', col: AMBER.lit });
    } };

  // ================================================================ S5 EXTRA INTEREST ≈ $500 BN A YEAR
  const RG = { x: 360, y: 760, w: 1200, lo: 140, hi: 350 };
  const S5 = { id: '8.06', out: B.handOver({ lead: .3, dur: .9 }),
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [960, 560, 1000, .4] });
      B.push(ctx, t, s, { amt: .025, fy: 560 });
      // the stream of S4 keeps flowing, then falls into the gap (it fills it)
      const fall = span(t, s.w('half a trillion') - .6, s.w('half a trillion') + .9);
      if (fall < 1) for (let i = 0; i < 16; i++) { const p = ((t * .32 + i / 16) % 1 + 1) % 1, [x, y] = B.qPt(ARC.p0, ARC.c, ARC.p1, p), d = sineIO(clamp(fall * 1.7 - (i % 5) * .14)), ty = RG.y - RG.lo - 14 - (i % 4) * 46;
        B.smallCoin(ctx, x, lerp(y, ty, d * d), 13, { col: 'amber', a: clamp(p * 8) * clamp((1 - p) * 8 + d) * (1 - span(d, .75, 1)) }); }
      const gf = span(t, s.w('half a trillion') - .1, s.w('more in interest') + .3);   // the gap flows: faint coins drift right inside it
      if (gf > 0) { ctx.save(); ctx.beginPath(); ctx.rect(RG.x, RG.y - RG.hi, RG.w * sineIO(clamp(gf * 1.4)), RG.hi - RG.lo); ctx.clip();
        for (let i = 0; i < 26; i++) { const p = ((t * .05 + i / 26) % 1), row = i % 3; B.smallCoin(ctx, RG.x + p * RG.w, RG.y - RG.lo - 36 - row * 68 + 6 * Math.sin(t + i), 11, { col: 'amber', a: .28 * gf }); } ctx.restore(); }
      const tD = s.w('Developing countries'), tR = s.w('rich countries');
      B.rateLines(ctx, t, { ...RG, uHi: span(t, tD - .2, tD + .8), uLo: span(t, s.a + .2, s.a + 1.2), uGap: span(t, s.w('half a trillion') - .1, s.w('more in interest') + .3) });
      const vu = span(t, s.w('half a trillion') + .1, s.w('half a trillion') + .7);
      big(ctx, [['≈ ', 0], ['$500 BN', .9], [' a year', 0]], W / 2, RG.y - (RG.lo + RG.hi) / 2 + 26, 76, vu, { align: 'center' });
      caps(ctx, 'EXTRA INTEREST', W / 2, RG.y - RG.hi - 58, span(t, s.w('more in interest') - .1, s.w('more in interest') + .5), { size: 26, col: AMBER.lit, align: 'center', spacing: .26 });
      caps(ctx, 'UNCTAD, A WORLD OF DEBT 2026 · COMPARISON WITH RICH-COUNTRY RATES: OUR CALCULATION', RG.x, 812, span(t, tR - .1, tR + .6), { size: 16, col: INK.sub, spacing: .14 });
    } };

  // ================================================================ S6 WOW: SAME SIZE · 8.08 every year (a strip of years)
  const PS = 300, PG = 70, PX = W / 2 - PS - PG / 2, PY = 720, r88 = R['8.08'];
  const STRIP = { y: 520, s: .3, gap: 250 };                     // the pair as tiles: scale .3, tile pitch 250 px
  const S6 = { id: '8.07',
    out: B.handOver({ lead: .3, dur: .9 }),
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [960, 560, 1000, .44] });
      B.push(ctx, t, s, { amt: .02, fy: 560 });
      // 8.08: the pair shrinks into a tile of a strip of years (the camera pulls back)
      const pb = sineIO(span(t, r88 - .15, r88 + 1.1)), sc = lerp(1, STRIP.s, pb), cx = W / 2, cy = lerp(PY - PS / 2, STRIP.y, pb);
      const m = sineIO(span(t, s.a - .3, s.a + .9));                // the gap of S5 lifts out and becomes the interest block
      ctx.save(); ctx.translate(cx, cy); ctx.scale(sc, sc); ctx.translate(-W / 2, -(PY - PS / 2));
      ctx.fillStyle = rgba(STEEL.lit, .55 * (1 - pb)); ctx.fillRect(PX - 120, PY, 2 * PS + PG + 240, 3);
      const gx = lerp(RG.x, PX, m), gy = lerp(RG.y - RG.lo, PY, m), gw = lerp(RG.w, PS, m), gh = lerp(RG.hi - RG.lo, PS, m);
      if (m < 1) { ctx.fillStyle = rgba(AMBER.lit, .62); ctx.fillRect(gx, gy - gh, gw, gh); }
      const fl = sineIO(span(t, s.a + .2, s.a + 1.2));              // the floor block rises from the plank beside it
      if (m >= 1) B.pair(ctx, PX, PY, PS, t, { gap: PG });
      else { ctx.fillStyle = lin(ctx, PX + PS + PG, 0, PX + 2 * PS + PG, 0, [[0, mixHex(GOLD.base, P.night0, .25)], [.5, GOLD.lit], [1, mixHex(GOLD.base, P.night0, .4)]]); ctx.fillRect(PX + PS + PG, PY - PS * fl, PS, PS * fl); }
      K.plank(ctx, PX + PS + PG - 30, PX + 2 * PS + PG + 30, PY, t, { u: 1, th: 10, a: 1 - pb });
      // SAME SIZE: a light runs across both tops (the wow)
      const ss = span(t, s.w('the whole floor') - .2, s.w('the whole floor') + .6);
      if (ss > 0 && pb < 1) { const xx = lerp(PX - 40, PX + 2 * PS + PG + 40, sineIO(ss)); ctx.save(); ctx.globalAlpha *= 1 - pb; ctx.strokeStyle = rgba(P.cream, .9); ctx.lineWidth = 3; ctx.setLineDash([12, 9]); ctx.beginPath(); ctx.moveTo(PX - 40, PY - PS); ctx.lineTo(xx, PY - PS); ctx.stroke(); ctx.restore();
        halo(ctx, xx, PY - PS, 220, .5 * bump(t, s.w('the whole floor') + .2, 1.2) * (1 - pb), rgba(GOLD.lit, 1), GOLD.core); halo(ctx, W / 2, PY - PS / 2, 640, .25 * span(ss, .5, 1) * (1 - pb), rgba(GOLD.lit, 1), GOLD.core); }
      const la = 1 - pb;
      caps(ctx, 'EXTRA INTEREST', PX + PS / 2, PY + 44, span(t, s.a + .5, s.a + 1.1) * la, { size: 20, col: AMBER.lit, align: 'center', spacing: .18 });
      caps(ctx, '≈ $500 BN A YEAR', PX + PS / 2, PY + 74, span(t, s.a + .6, s.a + 1.2) * la, { size: 18, col: P.cream, align: 'center', spacing: .14 });
      caps(ctx, 'THE FLOOR', PX + 1.5 * PS + PG, PY + 44, span(t, s.w('the whole floor') - .1, s.w('the whole floor') + .5) * la, { size: 20, col: GOLD.lit, align: 'center', spacing: .18 });
      caps(ctx, '≈ $500 BN A YEAR · OUR ESTIMATE', PX + 1.5 * PS + PG, PY + 74, span(t, s.w('the whole floor'), s.w('the whole floor') + .6) * la, { size: 18, col: P.cream, align: 'center', spacing: .14 });
      ctx.restore();
      big(ctx, [['Same ', 0], ['size', .95]], W / 2, 250, 104, span(t, s.w('the whole floor') + .1, s.w('the whole floor') + .7) * (1 - span(pb, 0, .5)), { align: 'center' });
      // the strip: the same pair, year after year
      if (pb > 0) for (let k = -4; k <= 4; k++) { const yr = 2026 + k, x = cx + k * STRIP.gap * lerp(3.3, 1, pb), ap = k === 0 ? 1 : span(pb, .3 + Math.abs(k) * .06, .8 + Math.abs(k) * .05);
        if (k !== 0 && ap > 0) { ctx.save(); ctx.translate(x, STRIP.y); ctx.scale(STRIP.s, STRIP.s); ctx.translate(-W / 2, -(PY - PS / 2)); B.pair(ctx, PX, PY, PS, t, { gap: PG, a: ap }); ctx.restore(); }
        caps(ctx, String(yr), x, STRIP.y + PS * STRIP.s / 2 + 40, ap * span(pb, .5, 1), { size: 20, col: k === 0 ? P.cream : INK.sub, align: 'center', spacing: .14 }); }
      big(ctx, [['Every ', 0], ['year', .95]], W / 2, 330, 96, span(t, r88 + .2, r88 + .8), { align: 'center' });
    } };

  // ================================================================ S7 BARBADOS · MIA MOTTLEY → the frame opens (C4)
  const FR = [980, 250, 720];                                     // the 16:9 frame the clip opens from
  const S7 = { id: '8.09', out: { k: 'fn', lead: .4, dur: .9, fn: openFn(FR) },
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [900, 480, 1000, .42] });
      B.push(ctx, t, s, { amt: .025, fy: 480 });
      // the strip of years slides left and its 2027 tile grows into the 16:9 frame
      const g = sineIO(span(t, s.a - .1, s.a + 1.1)), tx = lerp(W / 2, FR[0] + FR[2] / 2, g), ty = lerp(STRIP.y, FR[1] + FR[2] * 9 / 32, g);
      for (let k = -4; k <= 4; k++) { if (k === 0) continue; const ap = 1 - span(g, 0, .6); if (ap <= 0) break; const x = W / 2 + k * STRIP.gap - 700 * g;
        ctx.save(); ctx.translate(x, STRIP.y); ctx.scale(STRIP.s, STRIP.s); ctx.translate(-W / 2, -(PY - PS / 2)); B.pair(ctx, PX, PY, PS, t, { gap: PG, a: ap }); ctx.restore(); }
      const fw = lerp((2 * PS + PG) * STRIP.s + 60, FR[2], g), fh = lerp(PS * STRIP.s + 60, FR[2] * 9 / 16, g);
      ctx.save(); ctx.fillStyle = rgba(P.night0, .55 * g); ctx.beginPath(); ctx.roundRect(tx - fw / 2, ty - fh / 2, fw, fh, 10); ctx.fill(); ctx.strokeStyle = rgba(P.cream, .8 * g); ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore();
      const ps = lerp(STRIP.s, .62, g); ctx.save(); ctx.translate(tx, ty + 20 * g); ctx.scale(ps, ps); ctx.translate(-W / 2, -(PY - PS / 2)); B.pair(ctx, PX, PY, PS, t, { gap: PG }); ctx.restore();
      caps(ctx, '2026', tx, ty + fh / 2 + 40, 1 - span(g, 0, .5), { size: 20, col: P.cream, align: 'center', spacing: .14 });
      // Barbados: outline, pin, name card
      const bu = span(t, s.w('Barbados') - .2, s.w('Barbados') + .7), Pj = B.fitGeo('barbados', [320, 300, 200, 250]);
      if (bu > 0) { B.outlineSmooth(ctx, 'barbados', Pj, { a: bu, fill: rgba(STEEL.shade, .45), stroke: rgba(STEEL.lit, .8), lw: 2.5 });
        const c = K.geoCentre('barbados'), [px, py] = Pj(c[0], c[1]); K.pin(ctx, px, py, t, { u: span(bu, .4, 1), col: GOLD.lit, r: 9, pulse: true });
        caps(ctx, 'BARBADOS', 420, 600, span(bu, .3, 1), { size: 22, col: P.cream, align: 'center', spacing: .3 }); }
      K.nameCard(ctx, 'Mia Mottley', 'PRIME MINISTER OF BARBADOS', 230, 716, span(t, s.w('prime minister') - .1, s.w('prime minister') + .8), { size: 66 });
      caps(ctx, 'HOW POOR COUNTRIES BORROW', FR[0] + FR[2] / 2, FR[1] + FR[2] * 9 / 16 + 46, span(t, s.w('change how') - .1, s.w('change how') + .6), { size: 20, col: AMBER.lit, align: 'center', spacing: .2 });
    } };

  // ================================================================ C4 (the clip; pulls back into the stream of S8)
  const INTO = [700, 232, 520];
  const C4 = clipShot(Tm, R, 'C4', '8.10', { into: INTO });

  // ================================================================ S8 SCENARIO · 2050: FAIR RATES (the stream turns round into the floor)
  const FLOOR = { x0: 360, x1: 1560, y: 790 };
  const S8 = { id: '8.10',
    out: { k: 'fn', lead: .45, dur: 1.3, fn: (ctx, u, dA, dB, t) => {   // the plank turns upright and becomes the divider of the forests
      dB(ctx); ctx.save(); ctx.globalAlpha = 1 - sineIO(span(u, 0, .55)); dA(ctx); ctx.restore();
      const e = sineIO(u), ang = lerp(0, Math.PI / 2, e), cx = lerp(W / 2, DIV.x, e), cy = lerp(FLOOR.y, (DIV.y0 + DIV.y1) / 2, e), L = lerp(FLOOR.x1 - FLOOR.x0, DIV.y1 - DIV.y0, e), th = lerp(18, 8, e);
      ctx.save(); ctx.globalAlpha = 1 - span(u, .85, 1); ctx.translate(cx, cy); ctx.rotate(ang); B.slab(ctx, 0, 0, L, th, 0, { glow: .6 }); ctx.restore();
    } },
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [960, 520, 1000, .45], low: mixHex(P.ind0, '#3a2c5c', .35) });
      B.push(ctx, t, s, { amt: .03, fy: 520 });
      ctx.fillStyle = rgba(STEEL.lit, .6); ctx.fillRect(BASE.x0, BASE.y, BASE.x1 - BASE.x0, 3);
      B.steelBlock(ctx, POOR.x, BASE.y, POOR.w, POOR.h, {}); B.steelBlock(ctx, LEND.x, BASE.y, LEND.w, LEND.h, { col: STEEL.lit, lit: STEEL.core });
      caps(ctx, 'A POOR COUNTRY', POOR.x + POOR.w / 2, BASE.y + 44, 1, { size: 20, col: STEEL.lit, align: 'center', spacing: .2 });
      caps(ctx, 'LENDERS', LEND.x + LEND.w / 2, BASE.y + 44, 1, { size: 20, col: STEEL.lit, align: 'center', spacing: .2 });
      // the stream thins at fair rates; what they save turns round and falls into the floor
      const fr = span(t, s.w('fair rates') - .3, s.w('fair rates') + 1), sv = span(t, s.w('what they save') - .3, s.w('what they save') + 1.2);
      B.stream(ctx, t, { ...ARC, u: 1, n: 16, speed: .32, r: 13, thin: .55 * sineIO(fr) });
      const TURN = { p0: B.qPt(ARC.p0, ARC.c, ARC.p1, .3), c: [690, 560], p1: [800, FLOOR.y - 14] };
      if (sv > 0) for (let i = 0; i < 9; i++) { const p = ((t * .42 + i / 9) % 1); if (p > sineIO(sv)) continue; const [x, y] = B.qPt(TURN.p0, TURN.c, TURN.p1, p);
        B.smallCoin(ctx, x, y, 13, { col: 'gold', a: clamp(p * 6) * clamp((1 - p) * 8) }); }
      const fl = sineIO(span(t, s.w('what they save') + .4, s.w('the floor') + .6));
      if (fl > 0) K.plank(ctx, FLOOR.x0, FLOOR.x1, FLOOR.y, t, { u: fl, glow: fl, label: fl > .8 ? 'THE FLOOR' : '' });
      big(ctx, [['Fair ', 0], ['rates', .95]], 1010, 520, 92, span(t, s.w('fair rates') - .1, s.w('fair rates') + .45), { align: 'center' });
      caps(ctx, 'WHAT THEY SAVE', 806, 650, span(t, s.w('what they save') - .1, s.w('what they save') + .5), { size: 20, col: GOLD.lit, spacing: .2 });
    } };

  // ================================================================ S9 forests: INDONESIA ≈ 30 % less loss · 8.12 MEXICO: the opposite
  const DIV = { x: 960, y0: 200, y1: 700 }, FC = { cols: 9, rows: 9, s: 40 };   // 81 crowns a side
  const FW = FC.cols * FC.s + FC.s / 2, FH = (FC.rows - 1) * FC.s * .86 + FC.s;
  const LOSS = { idCash: 7, idNone: 10, mxCash: 10, mxNone: 7 };   // schematic counts: Indonesia 30 % less loss with cash; Mexico the opposite
  const S9 = { id: '8.11',
    out: { k: 'fn', lead: .4, dur: 1.2, fn: (ctx, u, dA, dB, t) => {   // push into the Mexico forest: it becomes the forest of 8.13
      dB(ctx); const z = 1 + 2.2 * quartIO(u), [fx, fy] = MXC; ctx.save(); ctx.globalAlpha = 1 - sineIO(span(u, .2, .8)); B.zoomAt(ctx, z, fx, fy); dA(ctx); ctx.restore();
    } },
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [960, 480, 1000, .4] });
      B.push(ctx, t, s, { amt: .02, fy: 460 });
      const r12 = s.r('8.12'), mx = sineIO(span(t, r12 - .1, r12 + 1.1));   // 8.12: Indonesia shrinks to the left, Mexico comes in on the right
      const panel = (cx, sc, a, lossA, lossB, uLoss, seed) => {
        ctx.save(); ctx.globalAlpha *= a; ctx.translate(cx, 450); ctx.scale(sc, sc); ctx.translate(-W / 2, -450);
        B.forest(ctx, t, { x: DIV.x - 60 - FW + FC.s / 2, y: 260, ...FC, lost: lossA, lossU: uLoss, seed, u: span(t, s.a - .3, s.a + 1.2) });
        B.forest(ctx, t, { x: DIV.x + 60 + FC.s / 2, y: 260, ...FC, lost: lossB, lossU: uLoss, seed: seed + 1, u: span(t, s.a - .2, s.a + 1.3) });
        B.slab(ctx, DIV.x, (DIV.y0 + DIV.y1) / 2, 8, DIV.y1 - DIV.y0, 0, { glow: .5 });
        caps(ctx, 'WITH CASH', DIV.x - 60 - FW / 2, 236, 1, { size: 20, col: GOLD.lit, align: 'center', spacing: .22 });
        caps(ctx, 'WITHOUT', DIV.x + 60 + FW / 2, 236, 1, { size: 20, col: STEEL.lit, align: 'center', spacing: .22 });
        ctx.restore(); };
      const lossI = span(t, s.w('got cash') - .2, s.w('lost less') + .9), lossM = span(t, s.w('the opposite') - .4, s.w('the opposite') + .9);
      panel(lerp(W / 2, 500, mx), lerp(1, .5, mx), 1, LOSS.idCash, LOSS.idNone, lossI, 41);
      if (mx > 0) panel(lerp(W + 700, 1420, mx), .5, mx, LOSS.mxCash, LOSS.mxNone, lossM, 61);
      // the country outlines (locators) and the findings
      const iu = span(t, s.w('Indonesia') - .2, s.w('Indonesia') + .6), Pi = B.fitGeo('indonesia', [lerp(1440, 330, mx), lerp(380, 200, mx), lerp(400, 340, mx), lerp(120, 90, mx)]);
      K.outline(ctx, 'indonesia', Pi, { a: iu, fill: rgba(STEEL.shade, .45), stroke: rgba(STEEL.lit, .7), lw: 1.5 });
      caps(ctx, 'INDONESIA', 1640, 540, iu * (1 - span(mx, .05, .3)), { size: 18, col: P.cream, align: 'center', spacing: .3 });
      const fu = span(t, s.w('lost less') - .1, s.w('lost less') + .6) * (1 - span(mx, 0, .4));
      caps(ctx, 'INDONESIA: ≈ 30% LESS FOREST LOSS IN VILLAGES WITH CASH TRANSFERS', W / 2, 770, fu, { size: 21, col: P.cream, align: 'center', spacing: .12 });
      caps(ctx, 'FERRARO & SIMORANGKIR 2020', W / 2, 804, fu, { size: 16, col: INK.sub, align: 'center', spacing: .14 });
      caps(ctx, 'INDONESIA: LESS LOSS', 500, 700, span(mx, .6, 1), { size: 20, col: P.cream, align: 'center', spacing: .16 });
      caps(ctx, 'FERRARO & SIMORANGKIR 2020', 500, 732, span(mx, .7, 1), { size: 15, col: INK.sub, align: 'center', spacing: .14 });
      if (mx > 0) { const Pm = B.fitGeo('mexico', [1260, 190, 320, 100]); K.outline(ctx, 'mexico', Pm, { a: span(mx, .4, 1), fill: rgba(STEEL.shade, .45), stroke: rgba(STEEL.lit, .7), lw: 1.5 });
        const ou = span(t, s.w('the opposite') - .1, s.w('the opposite') + .5);
        caps(ctx, 'MEXICO: THE OPPOSITE', 1420, 700, ou, { size: 20, col: AMBER.lit, align: 'center', spacing: .16 });
        caps(ctx, 'ALIX-GARCIA ET AL. 2013', 1420, 732, ou, { size: 15, col: INK.sub, align: 'center', spacing: .14 });
        caps(ctx, 'TREES LOST: SCHEMATIC', W / 2, 804, ou, { size: 15, col: INK.sub, align: 'center', spacing: .16 }); }
    } };
  const MXC = [1420 - 30 - FW / 4, 450];   // the Mexico WITH CASH forest (S9, scale .5)

  // ================================================================ S10 SCENARIO · 2050: forests get their own protection
  const RING = C08_RING;
  const S10 = { id: '8.13', out: { k: 'fn', lead: .6, dur: 1.8, fn: B.irisS([RING.x, RING.y, 16], { rim: mixHex(CYAN.body, '#7fe0b0', .5), glow: '#7fe0b0' }) },   // opens from the ring's centre and passes through the ring (sine iris: no pop, no rush, no frame edge)
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [960, 460, 1000, .45], low: mixHex(P.ind0, '#24463e', .25) });
      B.push(ctx, t, s, { amt: .035, fx: RING.x, fy: RING.y });
      // the forest (centre), the floor plank apart from it (low), the ring of protection light around the forest
      const fu = span(t, s.a - .4, s.a + .6);
      ctx.save(); ctx.beginPath(); ctx.arc(RING.x, RING.y, RING.r * 3.2, 0, 7); ctx.clip();
      B.forest(ctx, t, { x: RING.x - 7 * 40, y: RING.y - 6 * 40 * .86, cols: 15, rows: 13, s: 40, lost: 0, seed: 71, u: fu, a: .9 });
      ctx.restore();
      const ru = sineIO(span(t, s.w('their own') - .3, s.w('protection') + .4)), RC = mixHex(CYAN.body, '#7fe0b0', .5);
      if (ru > 0) { halo(ctx, RING.x, RING.y, RING.r * 1.5, .3 * ru, rgba(RC, 1), CYAN.core);
        ctx.save(); ctx.strokeStyle = rgba(RC, .95); ctx.lineWidth = 6; ctx.shadowColor = rgba(RC, .9); ctx.shadowBlur = 22; B.ringArc(ctx, RING.x, RING.y, RING.r, ru); ctx.stroke(); ctx.restore();
        ctx.save(); ctx.globalAlpha *= .35 * ru; ctx.strokeStyle = RC; ctx.lineWidth = 2; ctx.setLineDash([6, 10]); ctx.lineDashOffset = -t * 12; ctx.beginPath(); ctx.arc(RING.x, RING.y, RING.r + 22, 0, 7); ctx.stroke(); ctx.restore(); }
      // a dark vignette around the patch so the ring reads as the hero light
      ctx.save(); ctx.fillStyle = K.rad(ctx, RING.x, RING.y, 760, [[0, rgba(P.night0, 0)], [.35, rgba(P.night0, .05)], [1, rgba(P.night0, .8)]]); ctx.fillRect(-W, -H, W * 3, H * 3); ctx.restore();
      K.plank(ctx, 460, 1460, 760, t, { u: 1, glow: .7, label: 'THE FLOOR' });
      big(ctx, [['Their own ', 0], ['protection', .3]], W / 2, 200, 84, span(t, s.w('their own') - .1, s.w('their own') + .5), { align: 'center', col: P.cream });
      caps(ctx, 'FORESTS GET THEIR OWN PROTECTION', W / 2, 660, span(t, s.w('protection') - .1, s.w('protection') + .6), { size: 22, col: RC, align: 'center', spacing: .2 });
    } };

  return [S1, S2, S3, S4, S5, S6, S7, C4, S8, S9, S10].filter(Boolean);
}
