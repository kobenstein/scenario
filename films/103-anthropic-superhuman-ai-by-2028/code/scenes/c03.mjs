// Film 103 · c03 ACT 1b "How much faster?" (1.11–1.17, ends on the hard cut of MID-ROLL 1).
// S1 '1.11' THE SCORECARD: many small test bars stream into one score       carrier: IRIS out of the ONE SCORE dot →
// S2 '1.12' THE INDEX: the line climbs steady, then bends upward at OCT 2025: ~15 → ~33 POINTS / YEAR    carrier: SLIDE →
// S3 '1.13' YEAR BLOCKS: BEFORE two years, NOW one year make the same progress: 1 YEAR NOW = 2 YEARS BEFORE
//                                                                            carrier: PULL into the 2× tick of the scale →
// S4 '1.14' THE LAB'S LINE: a 2× threshold on a speed scale: DRIVEN IN GOOD PART BY A.I. DOING RESEARCH · 1.15 the dot MODEL 7 rises past it
//    · 1.16 stamp MEASURED, NOT EXPECTED                                     carrier: PORTAL into the dot →
// S5 '1.17' the curve runs on into the dark toward 2028, a question mark. out = CUT (mid-roll 1).
import * as K from '../lib/f103_kit.mjs';
const { W, P, rgba, clamp, lerp, span, sineIO, rise, caps, GOLD, CYAN, AMBER, INK } = K;
const { lab, env, push, zoomAt, gstamp } = K;

export default async function c03(Tm, R) {
  const S1 = { id: '1.11', out: { k: 'iris', lead: .4, dur: 1.0, c: [1500, 470, 30] },
    draw(ctx, t, s) {
      const tSc = s.w('scorecard'), tM = s.w('many tests');
      K.ground(ctx, t, { glow: [1300, 470, 900, .3], stars: 20 });
      const z = push(t, s, .05); ctx.save(); zoomAt(ctx, z, 1100, 520);
      K.testsToScore(ctx, t, { u: span(t, s.a - .3, s.a + 1.2), flow: span(t, tM - .3, s.b - .3) });
      ctx.restore();
      lab(ctx, "THE LAB'S SCORECARD", 960, 200, env(t, tSc - .1, s.b + 1, .5), { size: 24, col: INK.sub });
      lab(ctx, 'ONE SCORE FROM MANY TESTS', 960, 250, span(t, tM, tM + .5), { size: 28, col: GOLD.lit });
    } };

  const S2 = { id: '1.12', out: { k: 'slide', lead: .5, dur: 1.1, dir: -1 },
    draw(ctx, t, s) {
      const tC = s.w('steady climb'), tB = s.w('bent upward');
      K.ground(ctx, t, { glow: [1200, 420, 1000, .3], stars: 20 });
      const z = 1.0 + .05 * sineIO(span(t, tB - .5, s.b + .5)); ctx.save(); zoomAt(ctx, z, 1250, 420);
      K.indexChart(ctx, t, { x: 260, y: 250, w: 1400, h: 500, u: sineIO(span(t, s.a - .3, tB + 1.0)), bend: span(t, tB - .1, tB + .8), slopes: span(t, tB + .4, s.b - .2), axis: span(t, s.a - .4, s.a + .3) });
      ctx.restore();
      lab(ctx, 'A STEADY CLIMB', 600, 210, env(t, tC - .1, tB, .4), { size: 22, col: INK.sub });
    } };

  const S3 = { id: '1.13', out: { k: 'pull', lead: .45, dur: 1.1, win: [880, 520, 240, 135] },
    draw(ctx, t, s) {
      const tN = s.w('One year now'), tT = s.w('two used to');
      K.ground(ctx, t, { glow: [960, 480, 1000, .3], stars: 20 });
      const z = push(t, s, .04); ctx.save(); zoomAt(ctx, z, 960, 500);
      K.yearBlocks(ctx, t, { u: sineIO(span(t, s.a - .4, s.a + .9)), now: sineIO(span(t, tN - .1, tN + 1.0)) });
      ctx.restore();
      lab(ctx, '1 YEAR NOW = 2 YEARS BEFORE', 960, 780, span(t, tT - .2, tT + .4), { size: 30 });
    } };

  const S4 = { id: '1.14', out: { k: 'portal', lead: .45, dur: 1.15, win: (t, s) => { const x = lerp(360, 1560, (2.17 - .5) / 2.5); return [x - 120, 412, 240, 135]; } },
    draw(ctx, t, s) {
      const tL = s.w('draw a line'), tD = s.w('double speed'), tG = s.w('in good part'), t15 = s.r('1.15'), tO = s.w('over it'), t16 = s.r('1.16'), tMe = s.w('On measurement');
      K.ground(ctx, t, { glow: [1100, 460, 1000, .3], stars: 20 });
      const z = push(t, s, .05); ctx.save(); zoomAt(ctx, z, 1000, 520);
      K.speedScale(ctx, t, { u: span(t, s.a - .4, s.a + .4), line: span(t, tL - .2, tL + .8), dot: span(t, t15 - .1, tO + .6), v: 2.17 });
      ctx.restore();
      lab(ctx, "THE LAB'S OWN SAFETY RULES: A LINE", 960, 180, env(t, s.a, t15, .4), { size: 22, col: INK.sub });
      lab(ctx, '2× · DRIVEN IN GOOD PART BY A.I. DOING RESEARCH', 960, 230, env(t, Math.max(tD, tG - .4), t15 + .3, .5), { size: 26, col: CYAN.core });
      lab(ctx, 'THE FIRST MACHINE OVER THE LINE', 960, 230, env(t, tO - .2, s.b + 1, .4), { size: 26, col: GOLD.lit });
      gstamp(ctx, 'MEASURED, NOT EXPECTED', 960, 790, span(t, Math.min(t16, tMe) - .1, Math.min(t16, tMe) + .35), { size: 34 });
    } };

  const S5 = { id: '1.17', out: { k: 'cut' },
    draw(ctx, t, s) {
      const tP = s.w('pace holds'), tL = s.w('where does it lead'), tY = s.w('twenty twenty-eight');
      K.ground(ctx, t, { glow: [1500, 400, 900, .25], stars: 50 });
      const z = 1.0 + .06 * sineIO(span(t, s.a - .4, s.b)); ctx.save(); zoomAt(ctx, z, 1500, 400);
      K.indexChart(ctx, t, { x: 220, y: 260, w: 1480, h: 480, x1: 2029, u: 1, bend: 1, slopes: .0, axis: 1, ext: sineIO(span(t, tP - .3, tY + .6)), dark: span(t, tL - .4, tY + .8) });
      ctx.restore();
      K.T(ctx, '?', 1660, 330, { size: 180 * rise(span(t, tY - .2, tY + .5)), serif: true, col: GOLD.lit, align: 'center', a: span(t, tY - .2, tY + .5) });
      lab(ctx, 'IF THAT PACE HOLDS', 960, 190, env(t, tP - .1, s.b + 1, .4), { size: 24 });
    } };

  return [S1, S2, S3, S4, S5];
}
