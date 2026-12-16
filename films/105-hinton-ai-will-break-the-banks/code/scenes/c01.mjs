// Film 105 · c01 HOOK, opening (H.01–H.05) → the clip K1.
// S1 'H.01' LEITBILD (thumbnail A at frame 0, no text): the bank with the golden crack, you on the steps; the thesis rises in the left sky as
//    it is spoken: HINTON: · AI WILL BREAK · THE BANKS                                 carrier: IRIS out of the crack's light →
// S2 'H.02' WHO: the crack light becomes a small neural network (gold), GEOFFREY HINTON · HELPED INVENT MODERN A.I. · H.03 the gold medal
//    NOBEL PRIZE IN PHYSICS · 2024 · H.04 his savings: one coin stack splits into three, each lands at a bank: 3 DIFFERENT BANKS · H.05 the
//    middle bank's door lights, the camera pushes in                                 carrier: PORTAL through that door into the clip K1
import * as K from '../lib/f105_kit.mjs';
import * as Q from '../lib/f102_parts.mjs';
const { P, rgba, clamp, lerp, span, sineIO, expoOut, big, caps, GOLD, INK, zoomAt } = K;

export default async function c01(Tm, R) {
  // ================================================================ S1 LEITBILD + THESIS
  const cam1 = (t) => ({ z: 1 + .055 * sineIO(span(t, 0, R['H.02'] + .6)), fx: 1452, fy: 430, x: 0, y: 0 });
  const scr = (c, x, y) => [c.fx + (x - c.fx) * c.z, c.fy + (y - c.fy) * c.z];
  const S1 = { id: 'H.01', out: { k: 'iris', lead: .3, dur: 1.15, pushA: .8, rim: '#fff2c4', flare: true, c: (t) => { const p = scr(cam1(t), 1450, 400); return [p[0], p[1], 34]; } },
    draw(ctx, t, s) {
      K.leitbild(ctx, t, { cam: cam1(t), breath: 1 + .6 * span(t, 2.6, 3.6) });
      const tH = s.w('Hinton', 0, .9), tAI = s.w('A.I.', 0, 1.9), tBa = s.w('banks', 0, 3.1);
      caps(ctx, 'HINTON:', 112, 330, span(t, tH - .25, tH + .35), { size: 46, col: GOLD.lit, spacing: .24 });
      big(ctx, 'AI WILL BREAK', 104, 476, 124, span(t, tAI - .2, tAI + .45));
      big(ctx, [['THE BANKS', .9]], 104, 618, 124, span(t, tBa - .35, tBa + .35));
    } };

  // ================================================================ S2 WHO HE IS → HIS SAVINGS → HIS REASON
  const BX = [520, 960, 1400], BY = 720, BW = 300, G = K.bankGeo(960, BY, BW), dc = [G.door[0] + G.door[2] / 2, G.door[1] + G.door[3] / 2];
  const zoom5 = (t) => 1 + 2.4 * sineIO(span(t, R['H.05'] + .2, R['K1'] + .25));
  const doorScr = (t) => { const z = zoom5(t), [x, y, w, h] = G.door; return [dc[0] + (x - dc[0]) * z, dc[1] + (y - dc[1]) * z, w * z, h * z]; };
  const S2 = { id: 'H.02', pre: .25, out: { k: 'portal', lead: .3, dur: 1.15, ease: sineIO, fadeFrom: .05, fadeTo: .4, win: (t) => doorScr(t) },
    draw(ctx, t, s) {
      const t2 = s.r('H.02'), t3 = s.r('H.03'), t4 = s.r('H.04'), t5 = s.r('H.05'), tThree = s.w('three', 0, t4 + 1.6);
      K.ground(ctx, t, { glow: [960, 440, 1000, .45], stars: 60, seed: 12 });
      // phase A: the network, the name, the medal; it rises out of frame when the savings come in
      const up = sineIO(span(t, t4 - .15, t4 + .9));
      if (up < 1) {
        ctx.save(); ctx.translate(0, -620 * up); ctx.globalAlpha *= 1 - span(up, .4, .9);
        K.network(ctx, 200, 270, 640, 400, t, span(t, t2 - .4, t2 + 1.3));
        big(ctx, 'Geoffrey Hinton', 1000, 430, 92, span(t, t2 - .1, t2 + .5));
        caps(ctx, 'HELPED INVENT MODERN A.I.', 1004, 498, span(t, t2 + .35, t2 + .95), { size: 30, col: GOLD.lit, spacing: .18 });
        const mu = span(t, t3 - .25, t3 + .6);
        K.medal(ctx, 1080, 668, 58, t, mu);
        caps(ctx, 'NOBEL PRIZE IN PHYSICS', 1176, 660, span(t, t3 - .05, t3 + .45), { size: 30, col: P.cream, spacing: .16 });
        caps(ctx, '2024', 1176, 706, span(t, t3 + .1, t3 + .6), { size: 30, col: GOLD.lit, spacing: .22 });
        ctx.restore();
      }
      // phase B: his savings, one stack → three banks; H.05 the middle door lights and the camera pushes in
      const inB = span(t, t4 - .1, t4 + .7); if (inB <= 0) return;
      const z = zoom5(t);
      ctx.save(); zoomAt(ctx, z, dc[0], dc[1]); ctx.globalAlpha *= inB;
      BX.forEach((x, i) => { const k = span(t, tThree - .5 + i * .18, tThree + .2 + i * .18); K.bankIcon(ctx, x, BY + (1 - expoOut(k)) * 40, BW, { a: k, lit: .45 + .3 * (i === 1 ? span(t, t5 - .2, t5 + .6) : 0), door: i === 1 ? span(t, t5 - .2, t5 + .7) : 0, glow: .6, t }); });
      const sp = span(t, t4 + .5, tThree + .5), r = 30;
      if (sp <= 0) { Q.coinStack(ctx, 960, 560, r, 9); caps(ctx, 'HIS SAVINGS', 960, 420, span(t, t4 - .1, t4 + .4) * (1 - span(t, t4 + .4, t4 + .7)), { size: 28, col: GOLD.lit, align: 'center', spacing: .2 }); }
      else for (let i = 0; i < 3; i++) { const k = sineIO(span(sp, i * .12, .7 + i * .12)), x = lerp(960, BX[i], k), y = lerp(560 - i * 3 * r * .32, 806, k) - Math.sin(Math.PI * k) * 60; Q.coinStack(ctx, x, y, r, 3); }
      ctx.restore();
      big(ctx, '3 different banks', 960, 230, 84, span(t, tThree - .2, tThree + .4) * (1 - span(t, t5 + .4, t5 + 1)), { align: 'center' });
      caps(ctx, 'HIS REASON · IN HIS OWN WORDS', 960, 230, span(t, t5 + .2, t5 + .7) * (1 - span(z, 1.8, 2.3)), { size: 30, col: GOLD.lit, align: 'center', spacing: .2 });
    } };
  return [S1, S2];
}
