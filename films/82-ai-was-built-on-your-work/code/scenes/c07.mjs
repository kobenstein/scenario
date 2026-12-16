// Film 82 · c07 ACT 5a "Alaska already does it" (5.01–5.12). Starts on a HARD CUT after mid-roll 2.
// S35 '5.01' ALASKA: a wide northern landscape at dusk, snow mountains, the pipeline on stilts, a few lit houses; 5.02 ALASKA; 5.03 the camera
//    sinks below the ground line: the dark-gold oil; 5.04 from the oil one thin line to every house: BELONGS TO EVERYONE
//                                                    carrier: PULL: the landscape shrinks into the glass of the fund (S36) →
// S36 '5.05' THE FUND: the pipeline pours gold into the fund: FUND; 5.06 every year one drop to every house: EVERY YEAR; 5.07 equal drops:
//    THE SAME FOR EACH; 5.08 $1,200 · 2026                            carrier: IRIS out of the house a drop lands at →
// S37 '5.09' THE RESIDENT: a woman in front of her house, no papers in her hands: NO PROOF NEEDED; 5.10 the drop lands at her door:
//    LIVING THERE IS ENOUGH; 5.11 CHARITY, struck through; 5.12 OWNERS
// Hand-over to c08 (5.13): PULL: the Alaska picture shrinks into the left half of the split.
import * as K from '../lib/f82_kit.mjs';
const { W, H, P, rgba, clamp, lerp, span, sineIO, quartIO, expoOut, GOLD, CYAN, AMBER, INK, NIGHT, STEEL, PAPER } = K;
const { lab, env, push, zoomAt, zr, head } = K;
export const DUSK = (ctx, t, hor = 640) => K.sky(ctx, t, { dawn: .35, hor, stars: 60, sunX: 1500 });

export default async function c07(Tm, R) {
  // ================================================================ S35 ALASKA · THE OIL · BELONGS TO EVERYONE
  const FUND = { x: 400, y: 700, w: 230, h: 260 };
  const S35 = { id: '5.01', pre: (R, T) => R['5.01'] - T.MR(2), out: { k: 'pull', lead: .5, dur: 1.4, win: [FUND.x - FUND.w / 2 + 20, FUND.y - FUND.h + 70, FUND.w - 40, (FUND.w - 40) * 9 / 16] },
    draw(ctx, t, s) {
      const t3 = s.r('5.03'), t4 = s.r('5.04'), dn = sineIO(span(t, t3 - .2, t3 + 1.6)), z = 1.04 + .04 * sineIO(span(t, s.a, s.b));
      ctx.save(); zoomAt(ctx, z, 960, 560); ctx.translate(K.drift(t, 6, 2) - 30 * span(t, s.a, s.b), -300 * dn);
      DUSK(ctx, t, 640);
      K.alaska(ctx, t, { gy: 660, under: dn, oil: .6 + .4 * dn, houses: 8, pipe: span(t, s.a - 1, s.a + 3), lines: span(t, t4 + .3, t4 + 2.2) });
      ctx.restore();
      head(ctx, 'ALASKA', 960, 260, 150, env(t, s.r('5.02') - .15, t3 + .2, .6));
      lab(ctx, 'OIL', 960, 640, env(t, s.w('oil', 0, t3 + 1.9) - .1, t4 + .2, .4), { size: 34, col: GOLD.lit });
      lab(ctx, 'BELONGS TO EVERYONE', 960, 200, env(t, s.w('belongs', 0, t4 + 2.2) - .1, s.b + 1, .4), { size: 34, col: GOLD.lit });
    } };

  // ================================================================ S36 THE FUND · EVERY YEAR · THE SAME FOR EACH · $1,200
  const S36 = { id: '5.05', out: { k: 'iris', lead: .45, dur: 1.2, c: [1325, 652, 28] },   // a drop lands at one house: open there
    draw(ctx, t, s) {
      const t6 = s.r('5.06'), t7 = s.r('5.07'), t8 = s.r('5.08'), z = push(t, s, .05);
      ctx.save(); zoomAt(ctx, z, 900, 560);
      DUSK(ctx, t, 640);
      const al = K.alaska(ctx, t, { gy: 700, under: 0, houses: 7, pipe: 1, dx: 120 });
      const lv = lerp(.15, .7, sineIO(span(t, s.a, s.a + 3)));
      const fr = K.fund(ctx, t, { ...FUND, level: lv, inflow: 1 - span(t, t8 + .5, t8 + 1.5) * 0, label: '' });
      // drops from the tap to every house: one per house per year tick
      const du = span(t, t6 + .2, t6 + 1.2);
      if (du > 0) al.houses.forEach((hp, i) => { if (hp[0] < FUND.x + 160) return; K.thread(ctx, fr.tap, [hp[0], 640], du, { sag: -90, w: 1.4, a: .6 }); const ph = ((t - t6) * .45 + i * .07) % 1; const c = [(fr.tap[0] + hp[0]) / 2, (fr.tap[1] + 640) / 2 - 90], q = 1 - ph;
        K.drop(ctx, q * q * fr.tap[0] + 2 * q * ph * c[0] + ph * ph * hp[0], q * q * fr.tap[1] + 2 * q * ph * c[1] + ph * ph * 640, 9, du * Math.sin(Math.PI * ph)); });
      ctx.restore();
      lab(ctx, 'FUND', FUND.x, 330, env(t, s.w('fund', 0, s.a + 2) - .1, t6, .4), { size: 34, col: GOLD.lit });
      lab(ctx, 'EVERY YEAR', 1100, 230, env(t, t6 + .1, t7, .4), { size: 34, col: P.cream });
      lab(ctx, 'THE SAME FOR EACH', 1100, 230, env(t, t7 + .1, t8, .4), { size: 34, col: GOLD.lit });
      head(ctx, [['$1,200', .6]], 1100, 260, 120, env(t, s.w('twelve hundred', 0, t8 + .8) - .15, s.b + 1, .4));
      lab(ctx, '2026', 1100, 320, env(t, t8 + .1, s.b + 1, .4), { size: 26, col: P.cream });
    } };

  // ================================================================ S37 THE RESIDENT · NOT CHARITY · OWNERS
  const S37 = { id: '5.09', out: { k: 'pull', lead: .5, dur: 1.4, win: [180, 300, 600, 338] },
    draw(ctx, t, s) {
      const t10 = s.r('5.10'), t11 = s.r('5.11'), t12 = s.r('5.12'), z = push(t, s, .05, 1.0);
      ctx.save(); zoomAt(ctx, z, 1100, 600);
      DUSK(ctx, t, 700);
      ctx.fillStyle = K.lin(ctx, 0, 700, 0, H, [[0, '#b8c3e2'], [.1, '#8f9bc6'], [1, '#55608f']]); ctx.fillRect(-W, 700, W * 3, 600);
      // her house, lit
      ctx.fillStyle = '#2e3766'; ctx.fillRect(1100, 420, 460, 300); ctx.beginPath(); ctx.moveTo(1070, 420); ctx.lineTo(1330, 270); ctx.lineTo(1590, 420); ctx.closePath(); ctx.fill();
      ctx.fillStyle = rgba('#e9eef9', .75); ctx.beginPath(); ctx.moveTo(1070, 420); ctx.lineTo(1330, 270); ctx.lineTo(1590, 420); ctx.lineTo(1570, 432); ctx.lineTo(1330, 296); ctx.lineTo(1090, 432); ctx.closePath(); ctx.fill();
      ctx.fillStyle = rgba(GOLD.lit, .92); ctx.fillRect(1160, 500, 90, 80); ctx.fillRect(1420, 500, 90, 80); K.halo(ctx, 1290, 560, 300, .3, GOLD.lit, GOLD.core);
      ctx.fillStyle = '#1d2450'; ctx.fillRect(1300, 560, 70, 160);
      K.person(ctx, 920, 760, 260, { pose: 'stand', dir: 1, long: true, light: 1, look: .15 + .05 * Math.sin(t * .5) });
      const d = span(t, t10 - .3, t10 + 1.0); if (d > 0) { const y = lerp(120, 690, K.expoIn(d)); if (d < 1) K.drop(ctx, 1335, y, 16, 1); else { K.halo(ctx, 1335, 700, 180 * (1 + .1 * Math.sin(t * 2)), .5, GOLD.lit, GOLD.core); } }
      if (d >= 1) K.halo(ctx, 1335, 700, 160, .45 * (1 - span(t, t10 + 1, t10 + 2.5) * .5), GOLD.lit, GOLD.core);
      ctx.restore();
      lab(ctx, 'NO PROOF NEEDED', 920, 400, env(t, s.a + .5, t10, .4), { size: 30, col: P.cream });
      lab(ctx, 'LIVING THERE IS ENOUGH', 920, 400, env(t, t10 + .3, t11, .4), { size: 30, col: GOLD.lit });
      head(ctx, 'CHARITY', 560, 250, 110, env(t, s.w('charity', 0, t11 + 1) - .2, t12 + .4, .4)); K.strike(ctx, 560, 215, 440, span(t, s.w('charity', 0, t11 + 1) + .2, s.w('charity', 0, t11 + 1) + .7));
      head(ctx, [['OWNERS', .8]], 560, 400, 130, env(t, s.w('owners', 0, t12 + .3) - .15, s.b + 1, .4));
    } };

  return [S35, S36, S37];
}
