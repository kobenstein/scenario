// Film 95 · c06 (B2) · rows 3.15–4.16 · 2030 A DEADLINE, the share comes into view, the coins seep away (MR 2) · SWITCH 3 land before
// dividend · SWITCH 4 a share for all · SWITCH 5 shared, verifiable control
// S1 '3.15' the road map, counter 2030, levers 3·4·5 light: 2030 · DECIDE BY · SWITCHES 3, 4, 5 · 3.16 NOT A PROPHECY · 3.17 A DEADLINE
//           stamps on the milestone (wow of c06)                    carrier: the road line drops to the horizon (slotFn) →
// S2 '3.18' the data center on the horizon, coin lights run toward the houses · 3.19 lever 3 between them · 3.20 the coins seep into the
//           ground line (y 760) just before the doors               HARD CUT (mid-roll 2) on the ground line →
// S3 '4.01' (opens on MR 2) the cross-section, ground top at y 760, + SWITCH 3 card; the camera rises to the house · 4.02 goods tags shrink ·
//           4.03 the land tag stays · 4.04 the monthly coin flows on into RENT + the 80 % card · 4.05 LAND BEFORE DIVIDEND · 4.06 the tax mark
//           lands on the ground, the house untouched                carrier: PORTAL into the ground block →
// S4 '4.07' the Baden-Württemberg outline (no flag) + LAND VALUE TAX SINCE 1 JAN 2025 · FEDERAL FISCAL COURT · 4.08 PRICE TAG 3 on an
//           empty lot                                               carrier: PAN right along the ground →
// S5 '4.09' the widow before her paid-off house, the letter into the drawer: DUE AT SALE · 4.10 the camera walks the row of houses, vote
//           ticks rise: CAN COST AN ELECTION                        carrier: a lit window opens the council (revealFn) →
// S6 '4.11' the council: hands, the town map's parcels colour: LEASE, NEVER SELL     carrier: PORTAL into the town map →
// S7 '4.12' SWITCH 4 + the grant contract, stamps STAKE · VOTE · 4.13 the payout meter   carrier: PORTAL into the contract →
// S8 '4.14' SWITCH 5 + the closed data center, ONE over it · 4.15 a window is set in, an inspector looks inside · 4.16 PRICE TAG 5: SPEED,
//           the speed dial eases back a notch                       carrier: PULL into the road map (2031, c07) →
import * as K from '../lib/f95_kit.mjs';
import * as B from '../lib/f95_b2.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, big, caps, GOLD, CYAN, INK, NIGHT, STEEL, AMBER, PAPER } = K;
const { sayLine, zoomAt, zr, slotFn, mapBoard, mapWin, MAPY } = B;
const GY = 760;   // the ground line of 3.18-3.20 and of the cross-section at the mid-roll cut

export default async function c06(Tm, R) {
  // ================================================================ S1 2030: not a prophecy, a deadline
  const X30 = K.mapX(2030);
  const zf = (t, s) => 1 + .3 * sineIO(span(t, s.a - .2, s.r('3.17'))) + .05 * K.bump(t, s.r('3.17') + .05, .5);
  const S1 = { id: '3.15', out: { k: 'fn', lead: .45, dur: 1.1, fn: slotFn(MAPY + 23, GY) },
    draw(ctx, t, s) {
      const t16 = s.r('3.16'), t17 = s.r('3.17'), tD = s.w('deadline'), z = zf(t, s);
      const l3 = span(t, s.a + .2, s.a + .9), lit = K.LEVER_YEARS.map((_, i) => (i >= 2 && i <= 4 ? .35 + .65 * l3 : i < 2 ? .6 : .25));
      const pan = (960 - X30) * sineIO(span(t, s.a + .1, t17));
      mapBoard(ctx, t, s, { z, fx: X30, pan, hold: (i) => i >= 2, lit, bracket: { y0: 2029, y1: 2031, u: span(t, s.a + .1, s.a + 1), label: '2030 · DECIDE BY · SWITCHES 3, 4, 5' } });
      // the stamp lands on the milestone (the one hard accent of c06)
      const su = span(t, tD - .12, tD + .25);
      ctx.save(); ctx.translate(pan, 0); zoomAt(ctx, z, X30, MAPY); K.stamp(ctx, 'A DEADLINE', X30, MAPY - 285, su, { col: GOLD.lit, size: 40, rot: -.06 }); ctx.restore();
      caps(ctx, 'NOT A PROPHECY', 960, 170, span(t, t16 - .05, t16 + .35) * (1 - span(t, t17 - .35, t17 - .05)), { size: 30, col: P.cream, align: 'center', spacing: .3 });
    } };

  // ================================================================ S2 the share comes into view; one switch first; the coins seep away
  const DC = [1300, 420, 260], HOUSES = [260, 470, 680], LV = 980;
  const coinX = (i, t, t0) => { const p = (t - t0 - i * .23) / 3.4; return p; };
  const S2 = { id: '3.18', out: { k: 'cut' },
    draw(ctx, t, s) {
      const tSh = s.w('A share'), tSw = s.w('one switch'), t20 = s.r('3.20'), tO = s.w('Otherwise'), seep = span(t, tO - .3, tO + 1.6);
      const cam = { x: K.drift(t, 5, 2) - 30 * sineIO(span(t, s.a, s.b)), y: K.drift(t, 2, 4) };
      K.view(ctx, cam, .2, () => { ctx.fillStyle = K.lin(ctx, 0, -200, 0, GY, [[0, P.night0], [.7, NIGHT.b], [1, mixHex(NIGHT.c, K.VIOLET.b, .5)]]); ctx.fillRect(-W, -H, W * 3, H * 2.2); K.stars(ctx, 8, 60, t, [-100, -80, W + 200, 420], .6); });
      const zc = 1.16; ctx.save(); zoomAt(ctx, zc, 960, GY);
      K.view(ctx, cam, 1, () => {
        ctx.fillStyle = K.lin(ctx, 0, GY, 0, H, [[0, NIGHT.c], [1, P.night0]]); ctx.fillRect(-200, GY, W + 400, 400); ctx.fillStyle = rgba(STEEL.lit, .3); ctx.fillRect(-200, GY, W + 400, 2);
        B.dataCenter(ctx, DC[0], GY, DC[1], DC[2], t, {});
        HOUSES.forEach((hx, i) => B.house(ctx, hx, GY, 150, t, { win: .7 }));
        K.lever(ctx, LV, GY + 4, 230, t, { a: span(t, tSw - .4, tSw + .2), lit: .5 + .5 * span(t, tSw, tSw + .5), n: 3 });
        // coin lights run along the ground from the data center toward the doors; from "Otherwise" they seep into the ground before the doors
        for (let i = 0; i < 14; i++) { const p = coinX(i, t, tSh - .2); if (p <= 0) continue; const pp = p % 1, x = lerp(DC[0] - 10, HOUSES[2] + 90, sineIO(Math.min(1, pp * 1.05)));
          const sk = seep * clamp((HOUSES[2] + 260 - x) / 200), y = GY - 10 + sk * 26, a = (1 - span(pp, .92, 1)) * (1 - sk * .85);
          B.coin(ctx, x, y, 6, a); if (sk > .1) { ctx.fillStyle = rgba(GOLD.lit, .5 * sk * (1 - pp)); ctx.fillRect(x - 10, GY - 1, 20, 2); } }
        if (seep > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.lin(ctx, 0, GY - 6, 0, GY + 40, [[0, rgba(GOLD.lit, .25 * seep)], [1, rgba(GOLD.lit, 0)]]); ctx.fillRect(HOUSES[2] + 40, GY - 6, 300, 46); ctx.restore(); }
      });
      ctx.restore();
      caps(ctx, 'A SHARE FOR EVERYONE', 960, 220, span(t, tSh - .1, tSh + .4) * (1 - span(t, tSw - .4, tSw)), { size: 28, col: GOLD.lit, align: 'center', spacing: .3 });
      caps(ctx, 'ONE SWITCH BEFORE ANY PAYOUT', 960, 220, span(t, tSw - .05, tSw + .4) * (1 - span(t, t20 - .4, t20)), { size: 28, col: GOLD.lit, align: 'center', spacing: .3 });
      K.question(ctx, 'Otherwise, who ends up with your share?', 960, 230, 64, span(t, t20 - .1, t20 + 1.2), { warm: 'share', w: 1500 });
    } };

  // ================================================================ S3 SWITCH 3: the cross-section (opens on the mid-roll cut)
  const HX = 1340, BW = [1080, 1600], RENT = [1720, 0];
  const goods = [[760, 'box'], [880, 'bulb'], [1000, 'phone']];
  const S3 = { id: '4.01', pre: R['4.01'] - Tm.MR(2), out: { k: 'portal', lead: .6, dur: 1.5, win: (t, s) => { const L = S3.lift(t, s); return [BW[0], GY - L + 40, BW[1] - BW[0], 270]; } },
    lift: (t, s) => 230 * sineIO(span(t, s.a - .25, s.a + 2.2)),
    draw(ctx, t, s) {
      const L = S3.lift(t, s), t02 = s.r('4.02'), tC = s.w('cheap'), t03 = s.r('4.03'), t04 = s.r('4.04'), tM = s.w('monthly sum'), tRn = s.w('the rent'), t05 = s.r('4.05'), t06 = s.r('4.06'), tTx = s.w('Tax the');
      K.ground(ctx, t, { glow: [HX, GY - L - 120, 900, .3], stars: 40 });
      ctx.save(); ctx.translate(K.drift(t, 3, 2), -L);
      // the cross-section: the ground block (big), the house on top
      ctx.fillStyle = K.lin(ctx, 0, GY, 0, GY + 400, [[0, mixHex(NIGHT.d, AMBER.shade, .22)], [1, mixHex(NIGHT.a, AMBER.shade, .1)]]); ctx.fillRect(-200, GY, W + 400, 420);
      const r = K.prng(3); ctx.fillStyle = rgba(AMBER.lit, .07); for (let i = 0; i < 70; i++) ctx.fillRect(BW[0] + r() * (BW[1] - BW[0]), GY + 20 + r() * 360, 4 + r() * 8, 3);
      ctx.strokeStyle = rgba(GOLD.lit, .55 + .3 * span(t, t03 - .2, t03 + .4) * (1 - span(t, t04, t04 + .6))); ctx.lineWidth = 3; ctx.strokeRect(BW[0], GY, BW[1] - BW[0], 420);
      ctx.fillStyle = rgba(STEEL.lit, .3); ctx.fillRect(-200, GY, W + 400, 2);
      B.house(ctx, HX, GY, 230, t, { win: .8, door: span(t, tM + .3, tM + .8) * (1 - span(t, tM + 1.4, tM + 2)) });
      // the big land tag on the ground block (it never shrinks)
      const tg = K.priceTag(ctx, BW[0] + 130, GY + 30, 170, t, { u: span(t, s.a + 1.2, s.a + 2), mini: true, swing: .3 });
      if (tg) K.T(ctx, 'LAND', tg[0] + 2, tg[1] + 26, { size: 28, weight: 700, col: PAPER.ink, align: 'center', spacing: .1, a: span(t, s.a + 1.4, s.a + 2) });
      // 4.02 the goods and their shrinking tags
      const gu = span(t, t02 - .3, t02 + .4) * (1 - span(t, t04 - .3, t04 + .1)), shr = span(t, tC - .2, tC + .8);
      if (gu > 0) goods.forEach(([gx, kind], i) => { const gyy = GY - 70; ctx.save(); ctx.globalAlpha *= clamp(gu * 2 - i * .3); ctx.fillStyle = mixHex(NIGHT.d, STEEL.lit, .35);
        if (kind === 'box') ctx.fillRect(gx - 28, gyy - 20, 56, 50); else if (kind === 'bulb') { ctx.beginPath(); ctx.arc(gx, gyy - 6, 24, 0, 7); ctx.fill(); ctx.fillRect(gx - 10, gyy + 16, 20, 14); } else { ctx.beginPath(); ctx.roundRect(gx - 18, gyy - 28, 36, 60, 6); ctx.fill(); }
        K.priceTag(ctx, gx + 30, gyy - 40, lerp(70, 30, sineIO(shr)), t, { u: 1, mini: true, swing: .6 }); ctx.restore(); });
      caps(ctx, 'CHEAP', 880, GY - 190, shr * (1 - span(t, t03 - .2, t03)), { size: 22, col: GOLD.lit, align: 'center', spacing: .3 });
      caps(ctx, "CAN'T MAKE LAND", (BW[0] + BW[1]) / 2, GY + 210, span(t, t03 - .05, t03 + .4) * (1 - span(t, t04 - .2, t04 + .2)), { size: 24, col: GOLD.lit, align: 'center', spacing: .3 });
      // 4.04 the monthly coin: into the house, on to RENT
      const c1 = span(t, tM - .5, tM + .3), c2 = span(t, tRn - 1.6, tRn), rentU = span(t, s.w('end up') - .4, s.w('end up') + .2);
      if (rentU > 0) { ctx.save(); ctx.globalAlpha *= clamp(rentU * 2) * (1 - span(t, t06 - .3, t06 + .2)); ctx.fillStyle = mixHex(NIGHT.d, AMBER.shade, .25); ctx.fillRect(RENT[0] - 70, GY - 150, 140, 150); ctx.strokeStyle = rgba(GOLD.lit, .6); ctx.lineWidth = 2; ctx.strokeRect(RENT[0] - 70, GY - 150, 140, 150);
        K.T(ctx, 'RENT', RENT[0], GY - 66, { size: 26, weight: 700, col: P.cream, align: 'center', spacing: .16 }); ctx.restore(); }
      if (c1 > 0 && c2 < 1) { const x = c2 > 0 ? lerp(HX, RENT[0], sineIO(c2)) : HX, y = c2 > 0 ? GY - 90 - 80 * Math.sin(Math.PI * c2) : lerp(GY - 520, GY - 90, quartIO(c1)); B.coin(ctx, x, y, 12, 1); }
      caps(ctx, 'MONTHLY', HX, GY - 560 + 0, span(t, tM - .5, tM) * (1 - span(t, tM + .6, tM + 1)), { size: 20, col: GOLD.lit, align: 'center' });
      // 4.06 the tax mark on the ground, the house untouched
      ctx.save(); K.stamp(ctx, 'TAX', (BW[0] + BW[1]) / 2 + 120, GY + 170, span(t, tTx - .1, tTx + .25), { col: GOLD.lit, size: 56, rot: -.08 }); ctx.restore();
      ctx.restore();
      // the switch card (4.01), the 80 % card (4.04), LAND BEFORE DIVIDEND (4.05)
      K.switchCard(ctx, t, { n: 3, x: 90, y: 170, w: 820, u: span(t, s.a + .1, s.a + 1.1), out: span(t, t02 - .4, t02 + .1) });
      const pu = span(t, t04 + .2, t04 + 1) * (1 - span(t, t05 - .4, t05 + .1));
      K.plate(ctx, 90, 170, 820, 330, t, pu, { head: 'KNOLL, SCHULARICK, STEGER · AER 2017', title: 'Rising land prices explain about 80 % of the house price boom since World War II', titleSize: 44, lines: ['14 ADVANCED ECONOMIES'] });
      K.source(ctx, 'KNOLL, SCHULARICK, STEGER · "NO PRICE LIKE HOME" · AMERICAN ECONOMIC REVIEW 2017', pu);
      sayLine(ctx, t, [['Land', s.w('land before'), .9], ['before', s.w('before dividend')], ['dividend.', s.w('dividend')]], 110, 330, 92, {});
      caps(ctx, 'TAX THE LAND, NOT THE HOUSE', 114, 420, span(t, t06 - .05, t06 + .4), { size: 26, col: GOLD.lit, spacing: .26 });
    } };

  // ================================================================ S4 Baden-Württemberg · PRICE TAG 3
  const OX = 560, OY = 480, OS = 230;
  const S4 = { id: '4.07', out: { k: 'fn', lead: .55, dur: 1.5, fn: K.panFn({ dir: -1 }) },
    draw(ctx, t, s) {
      const tG = s.w('German state'), tU = s.w('upheld'), t08 = s.r('4.08'), tO = s.w('owners of'), mv = sineIO(span(t, t08 - .4, t08 + .5));
      K.ground(ctx, t, { glow: [lerp(OX, 1250, mv), 520, 900, .3], stars: 40 });
      // the outline draws in on "German state"; it shrinks to the left for the price tag
      ctx.save(); ctx.translate(lerp(0, -230, mv), lerp(0, -40, mv)); zoomAt(ctx, lerp(1, .62, mv) * (1 + .02 * sineIO(span(t, s.a, s.b))), OX, OY);
      B.outline(ctx, B.BW, OX, OY, OS, t, { u: span(t, s.a - .3, tG + .6), fill: span(t, tG, tG + .8), w: 3 });
      caps(ctx, 'BADEN-WÜRTTEMBERG', OX, OY + 300, span(t, tG - .1, tG + .4), { size: 24, col: GOLD.lit, align: 'center', spacing: .26 });
      ctx.restore();
      const pu = span(t, tG + .2, tG + 1) * (1 - span(t, t08 - .75, t08 - .25));
      K.plate(ctx, 1000, 300, 760, 300, t, pu, { head: 'LAND VALUE TAX', title: 'Since 1 Jan 2025', titleSize: 56, lines: [] });
      if (pu > 0) caps(ctx, 'FEDERAL FISCAL COURT: CONSTITUTIONAL (2026)', 1044, 540, span(t, tU - .2, tU + .3) * pu, { size: 20, col: PAPER.ink, spacing: .1 });
      K.source(ctx, 'STATE OF BADEN-WÜRTTEMBERG · FEDERAL FISCAL COURT, 2026', pu);
      // PRICE TAG 3 on an empty lot
      const lu = span(t, t08 - .2, t08 + .6);
      if (lu > 0) { ctx.save(); ctx.globalAlpha *= clamp(lu * 2); const gy = 790, x0 = 900, x1 = 1640;
        ctx.fillStyle = mixHex(NIGHT.d, AMBER.shade, .2); ctx.fillRect(x0, gy - 8, x1 - x0, 16);
        for (let x = x0; x <= x1; x += 74) { ctx.fillStyle = mixHex(NIGHT.edge, STEEL.shade, .3); ctx.fillRect(x - 3, gy - 60, 6, 60); } ctx.fillRect(x0, gy - 48, x1 - x0, 3);
        const rr = K.prng(7); ctx.fillStyle = rgba(STEEL.lit, .25); for (let i = 0; i < 26; i++) { const wx = x0 + 20 + rr() * (x1 - x0 - 40); ctx.fillRect(wx, gy - 12 - rr() * 10, 2, 12); }
        ctx.fillStyle = mixHex(NIGHT.d, P.night0, .2); ctx.fillRect(1236, 170, 8, gy - 170); ctx.restore();
        const lo = span(t, tO - .2, tO + .3); K.priceTag(ctx, 1240, 182, 440, t, { u: lu, n: 3, title: 'Revenue', lines: ['NOT SPENDING', 'PAID BY OWNERS OF EXPENSIVE, IDLE LAND'], lineU: [1, lo, lo, lo, lo] });
        caps(ctx, 'AN EMPTY LOT', 1270, 836, lu, { size: 18, col: INK.sub, align: 'center' }); }
    } };

  // ================================================================ S5 the widow (DUE AT SALE) · the row of houses (CAN COST AN ELECTION)
  const S5cam = (t) => 760 * sineIO(span(t, R['4.10'] - .5, R['4.10'] + 1.4)) + 30 * sineIO(span(t, R['4.09'], R['4.11']));
  const WH = 520, ROW = [1180, 1460, 1740, 2020, 2300];
  const S5 = { id: '4.09', out: { k: 'fn', lead: .35, dur: .9, fn: K.revealFn((t) => { const c = S5cam(t); return [ROW[2] - 60 - c - 1, GY - 140, 120, 60]; }, { radius: 8 }) },
    draw(ctx, t, s) {
      const tW = s.w('widow'), tU = s.w('unless'), tS = s.w('sold'), t10 = s.r('4.10'), tE = s.w('election'), cx = S5cam(t);
      K.ground(ctx, t, { glow: [960, 560, 1000, .3], stars: 40 });
      ctx.save(); ctx.translate(-cx + K.drift(t, 4, 3), 0);
      ctx.fillStyle = K.lin(ctx, 0, GY, 0, H, [[0, NIGHT.c], [1, P.night0]]); ctx.fillRect(-200, GY, 3200, 400); ctx.fillStyle = rgba(STEEL.lit, .3); ctx.fillRect(-200, GY, 3200, 2);
      B.house(ctx, WH, GY, 300, t, { win: .85 });
      B.pers(ctx, 760, GY + 4, 200, { long: true, lean: .08, look: -.05, dir: -1, light: 1, back: .5, a: span(t, s.a - .5, s.a + .3) });
      const op = span(t, tU - .3, tU + .2) * (1 - span(t, tS - .1, tS + .4)), slot = B.drawer(ctx, 900, GY, 120, t, { open: op });
      const lt = span(t, tU, tS - .2); if (lt > 0 && lt < 1) { const ly = lerp(GY - 360, slot[1] + 10, sineIO(lt)); ctx.fillStyle = PAPER.lit; ctx.fillRect(slot[0] - 34, ly - 22, 68, 44); ctx.strokeStyle = PAPER.edge; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(slot[0] - 34, ly - 22); ctx.lineTo(slot[0], ly); ctx.lineTo(slot[0] + 34, ly - 22); ctx.stroke(); }
      K.stamp(ctx, 'DUE AT SALE', 900, GY - 170, span(t, tS - .1, tS + .25), { col: GOLD.lit, size: 30, rot: -.05 });
      caps(ctx, 'A PAID-OFF HOUSE', WH, GY - 330, span(t, tW - .1, tW + .4), { size: 20, col: INK.sub, align: 'center' });
      ROW.forEach((hx, i) => { B.house(ctx, hx, GY, 200, t, { win: .75 }); B.tick(ctx, hx, GY - 300, 22, span(t, t10 + .5 + i * .22, t10 + 1.3 + i * .22)); });
      ctx.restore();
      caps(ctx, 'HOMEOWNERS VOTE', 960, 230, span(t, t10 + .2, t10 + .7) * (1 - span(t, tE - .4, tE)), { size: 28, col: P.cream, align: 'center', spacing: .3 });
      caps(ctx, 'CAN COST AN ELECTION', 960, 230, span(t, tE - .1, tE + .3), { size: 30, col: GOLD.lit, align: 'center', spacing: .3 });
    } };

  // ================================================================ S6 the council: LEASE, NEVER SELL
  const S6 = { id: '4.11', out: { k: 'portal', lead: .6, dur: 1.5, win: [560, 110, 800, 360] },
    draw(ctx, t, s) {
      const tC = s.w('council vote'), tL = s.w('lease'), tN = s.w('never sell'), z = 1.02 + .03 * sineIO(span(t, s.a - .3, s.b + .3));
      ctx.save(); zoomAt(ctx, z, 960, 300);
      K.council(ctx, t, { cam: { x: K.drift(t, 5, 3) }, map: span(t, s.a - .3, s.a + .6), parcels: span(t, tL - .2, tN + .4), hand: span(t, tC - .35, tC + .25), throw: span(t, tC + .1, tC + .6), n_lever: 3, label: span(t, tN - .1, tN + .3), text: 'LEASE, NEVER SELL' });
      ctx.restore();
      caps(ctx, 'FIRST STEP: ONE COUNCIL VOTE', 960, 800, span(t, s.a, s.a + .5) * (1 - span(t, tN - .3, tN)), { size: 24, col: GOLD.lit, align: 'center', spacing: .26 });
    } };

  // ================================================================ S7 SWITCH 4: stake + vote · the payout meter
  const DOC = { x: 1060, y: 230, w: 640, h: 560 };
  const S7 = { id: '4.12', out: { k: 'fn', lead: .55, dur: 1.5, fn: K.panFn({ dir: -1 }) },
    draw(ctx, t, s) {
      const tP = s.w('public money'), tSt = s.w('a stake'), tV = s.w('a vote'), t13 = s.r('4.13'), tPr = s.w('promised');
      K.ground(ctx, t, { glow: [1300, 480, 900, .3], stars: 40 });
      K.switchCard(ctx, t, { n: 4, x: 90, y: 200, w: 820, u: span(t, s.a + .1, s.a + 1.1), out: span(t, t13 - .5, t13) });
      K.doc(ctx, t, { x: DOC.x, y: DOC.y, w: DOC.w, h: DOC.h, u: span(t, tP - .4, tP + .4), rot: -.015, head: 'GRANT CONTRACT', title: 'Public money for a data center', lines: [null, null, null, 'THE PUBLIC RECEIVES:', null, null], size: 20 });
      K.stamp(ctx, 'STAKE', DOC.x + 210, DOC.y + 450, span(t, tSt - .05, tSt + .3), { col: GOLD.shade, size: 46, rot: -.1 });
      K.stamp(ctx, 'VOTE', DOC.x + 460, DOC.y + 470, span(t, tV - .05, tV + .3), { col: GOLD.shade, size: 46, rot: .06 });
      const mu = span(t, t13 - .2, t13 + .7);
      B.meter(ctx, 180, 560, 720, t, { u: mu, v: .52 });
      caps(ctx, 'THE PAYOUT', 180, 440, mu, { size: 22, col: P.cream, spacing: .3 });
      caps(ctx, "PAYS WHAT'S THERE, NEVER WHAT WAS PROMISED", 180, 720, span(t, tPr - .3, tPr + .3), { size: 22, col: GOLD.lit, spacing: .2 });
    } };

  // ================================================================ S8 SWITCH 5: one hand over the block · the window · PRICE TAG 5: SPEED
  const BX = 200, BWd = 520, BH = 360;
  const S8 = { id: '4.14', out: { k: 'pull', lead: .6, dur: 1.5, win: () => mapWin(2031, 1, K.mapX(2031)) },
    draw(ctx, t, s) {
      const t15 = s.r('4.15'), tI = s.w('see inside'), t16 = s.r('4.16'), tSp = s.w('speed'), tA = s.w('alone'), tO = s.w('one company');
      K.ground(ctx, t, { glow: [960, 640, 900, .3], stars: 40 });
      ctx.save(); ctx.translate(K.drift(t, 4, 2), 0);
      ctx.fillStyle = K.lin(ctx, 0, 800, 0, H, [[0, NIGHT.c], [1, P.night0]]); ctx.fillRect(-200, 800, W + 400, 400); ctx.fillStyle = rgba(STEEL.lit, .3); ctx.fillRect(-200, 800, W + 400, 2);
      const win = span(t, t15 - .1, t15 + .8);
      const wr = B.dataCenter(ctx, BX, 800, BWd, BH, t, { dark: 1 - .6 * win, win, a: span(t, s.a + .4, s.a + 1.2) });
      // ONE over it: a single figure on the roof, arm stretched over the block (until the window opens)
      const one = span(t, tO - .2, tO + .4) * (1 - span(t, t15 - .2, t15 + .4));
      if (one > 0) B.pers(ctx, BX + BWd * .5, 800 - BH - 8, 150, { pose: 'reach', dir: 1, long: true, light: 1, back: .5, a: one });
      caps(ctx, 'ONE', BX + BWd * .5, 800 - BH - 200, one, { size: 26, col: P.cream, align: 'center', spacing: .3 });
      // the inspector walks to the window and looks inside
      const iu = span(t, t15 + .2, tI);
      if (iu > 0) B.pers(ctx, lerp(BX - 260, BX - 60, sineIO(iu)), 804, 190, { pose: iu < 1 ? 'walk' : 'stand', walk: t * 5, dir: 1, look: .05, light: 1, back: .6, rim: CYAN.body, a: clamp(iu * 3) });
      caps(ctx, 'INDEPENDENT', BX - 60, 520, span(t, tI - .4, tI + .1), { size: 22, col: CYAN.body, align: 'center', spacing: .3 });
      ctx.restore();
      K.switchCard(ctx, t, { n: 5, x: 690, y: 190, w: 1190, u: span(t, s.a + .1, s.a + 1.1), out: span(t, t15 - .5, t15) });
      caps(ctx, 'CONTROLS THE STRONGEST MACHINES ALONE', BX + BWd / 2, 860 - 30, span(t, tA - .4, tA + .2) * (1 - span(t, t15 - .4, t15)), { size: 20, col: INK.sub, align: 'center', spacing: .2 });
      // PRICE TAG 5 and the speed dial
      const pu = span(t, t16 - .2, t16 + .6);
      if (pu > 0) { K.priceTag(ctx, 1460, 230, 300, t, { u: pu, n: 5, title: 'Speed', lines: [] });
        K.gauge(ctx, 1460, 720, 130, t, { u: pu, line: 1, v: lerp(.84, .7, sineIO(span(t, tSp, tSp + .9))) });
        caps(ctx, 'SPEED', 1460, 770, pu, { size: 20, col: P.cream, align: 'center', spacing: .3 }); }
    } };

  return [S1, S2, S3, S4, S5, S6, S7, S8];
}
