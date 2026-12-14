// Film 103 · c10 THE END (4.01–END).
// S1 '4.01' THE LEITBILD returns: the question once more                    carrier: IRIS out of the pen's light →
// S2 '4.02' THE LOOP turns, human hands on it: BELIEVE THE MEASUREMENT · NOT ON ITS OWN, NOT YET · FASTER THAN BEFORE
//                                                                          carrier: PULL into the calendar sheet →
// S3 '4.03' the END OF 2028 sheet becomes a slider: DON'T BELIEVE THE DATE IS FATE · IT ASSUMES NOBODY SLOWS DOWN
//                                                                          carrier: IRIS out of the slider's knob →
// S4 '4.04' card: ACCELERATION IS A CHOICE (the economists' own words)      carrier: PORTAL into the gold rule →
// S5 '4.05' THE LEITBILD, the wow: the drawn arm draws on, you hold the speed lever: THE SPEED IS STILL OURS TO CHOOSE
//                                                                          carrier: SLIDE (dusk light sweeps in) →
// S6 '4.06' the street at dusk, a subscribe ring in your window · 4.07 a quiet card: THE WAITLIST · PINNED COMMENT
//                                                                          carrier: PORTAL into your window →
// S7 '4.08' YOUR STREET AT EVENING: 2028 · SAME HOME · SAME STREET · AND STILL TIME TO SET THE SPEED; then the end picture (END, 15 s,
//    thirds free for the end cards)
import * as K from '../lib/f103_kit.mjs';
import { yourStreet } from './c07.mjs';
const { W, P, rgba, clamp, lerp, span, sineIO, rise, caps, big, GOLD, CYAN, AMBER, INK } = K;
const { lab, env, push, zoomAt, gstamp } = K;

export default async function c10(Tm, R) {
  const S1 = { id: '4.01', out: { k: 'iris', lead: .4, dur: 1.0, c: [600, 560, 40] },
    draw(ctx, t, s) {
      const z = 1.04 - .03 * sineIO(span(t, s.a - .3, s.b));
      ctx.save(); zoomAt(ctx, z, 960, 700);
      K.leitbild(ctx, t, { cam: { x: K.drift(t, 8, 1), y: K.drift(t, 4, 3) }, draw: 1, alive: .4, third: 1, you: 1 });
      ctx.restore();
      K.question(ctx, 'So should you believe them?', W / 2, 230, 84, span(t, s.a - .2, s.a + .4), { warm: 'believe' });
    } };

  const S2 = { id: '4.02', out: { k: 'pull', lead: .6, dur: 1.6, win: [880, 420, 160, 180] },
    draw(ctx, t, s) {
      const tM = s.w('the measurement'), tS = s.w('started turning'), tN = s.w('not on its own'), tF = s.w('faster than before');
      K.ground(ctx, t, { glow: [960, 500, 900, .35], stars: 40 });
      const sp = (t - s.a) * (.3 + .2 * span(t, tF - .4, tF + 1));
      K.loop(ctx, 960, 520, 250, t, { u: 1, spin: sp * 1.4, nodes: 1, hands: span(t, tN - .3, tN + .5), speed: .4 + .5 * span(t, tF - .4, tF + 1) });
      lab(ctx, 'BELIEVE THE MEASUREMENT', 960, 160, span(t, tM - .5, tM + .1), { size: 30 });
      lab(ctx, 'THE LOOP HAS STARTED TURNING', 960, 840, env(t, tS - .2, tN, .4), { size: 24, col: CYAN.core });
      lab(ctx, 'NOT ON ITS OWN · NOT YET', 960, 840, env(t, tN, tF, .4), { size: 24, col: AMBER.lit });
      lab(ctx, 'BUT FASTER THAN BEFORE', 960, 840, env(t, tF - .1, s.b + 1, .4), { size: 24 });
    } };

  const S3 = { id: '4.03', out: { k: 'iris', lead: .4, dur: 1.0, c: [lerp(460, 1460, .25), 600, 50] },
    draw(ctx, t, s) {
      const tF = s.w('is fate'), tA = s.w('assumes nobody');
      K.ground(ctx, t, { glow: [960, 500, 1000, .3], stars: 30 });
      const k = sineIO(span(t, tF - .2, tA + .6));
      K.calSheet(ctx, t, lerp(810, 1000, k), lerp(260, 520, k), lerp(300, 100, k), 1 - span(t, tA - .2, tA + .4), { top: 'END OF', big: '2028' });
      K.slider(ctx, t, { u: span(t, tA - .4, tA + .4), v: lerp(.1, .25, sineIO(span(t, tA, s.b))), hand: span(t, tA + .4, tA + 1) });
      lab(ctx, "DON'T BELIEVE THE DATE IS FATE", 960, 170, span(t, s.a - .1, s.a + .4), { size: 30 });
      lab(ctx, 'IT ASSUMES NOBODY SLOWS DOWN', 960, 220, span(t, tA - .2, tA + .4), { size: 24, col: INK.sub });
    } };

  const S4 = { id: '4.04', out: { k: 'portal', lead: .6, dur: 1.6, win: [760, 520, 400, 225] },
    draw(ctx, t, s) {
      const tC = s.w('is a choice');
      K.ground(ctx, t, { glow: [960, 480, 1000, .45], stars: 30 });
      lab(ctx, "IN THE ECONOMISTS' OWN WORDS", 960, 330, span(t, s.a - .3, s.a + .3), { size: 22, col: INK.sub });
      K.sayLine(ctx, t, [['Acceleration', Math.min(tC - .6, s.a + .35)], ['is', tC], ['a', tC + .15], ['choice.', tC + .3, .95]], W / 2, 520, 120, { align: 'center' });
      const ru = span(t, tC + .5, tC + 1.1); if (ru > 0) { ctx.fillStyle = rgba(GOLD.lit, .8); ctx.fillRect(960 - 120 * sineIO(ru), 600, 240 * sineIO(ru), 3); }
    } };

  const S5 = { id: '4.05', out: { k: 'slide', lead: .5, dur: 1.2, dir: -1 },
    draw(ctx, t, s) {
      const tB = s.w('helps build itself'), tSp = s.w('the speed is still'), tC = s.w('ours to choose');
      const pull = sineIO(span(t, s.a - .3, s.b + .3)), z = lerp(1.12, 1.0, pull);   // the pull-back to scale (the wow)
      ctx.save(); zoomAt(ctx, z, 960, 820);
      K.leitbild(ctx, t, { cam: { x: K.drift(t, 8, 1), y: K.drift(t, 4, 3) }, draw: 1, alive: 1, third: 1, you: 1, lever: span(t, tSp - .6, tSp + .2), leverThrow: lerp(.2, .65, sineIO(span(t, tC - .3, tC + 1))), dusk: span(t, s.a, s.b) });
      ctx.restore();
      K.maskLine(ctx, [['The speed is still', 0]], W / 2, 210, 92, rise(span(t, tSp - .2, tSp + .5)), { glow: true, align: 'center' });
      K.maskLine(ctx, [['ours to choose.', .95]], W / 2, 320, 92, rise(span(t, tC - .2, tC + .5)), { glow: true, align: 'center' });
      lab(ctx, 'THE MACHINE THAT BUILDS THE FUTURE NOW HELPS BUILD ITSELF', 960, 120, env(t, s.a, tSp - .3, .4), { size: 22 });
      void tB;
    } };

  const S6 = { id: '4.06', out: { k: 'portal', lead: .45, dur: 1.2, win: [700, 300, 520, 293] },
    draw(ctx, t, s) {
      const tSu = s.w('subscribe'), t7 = s.r('4.07'), tP = s.w('pinned comment');
      yourStreet(ctx, t, s, { k: .04 });
      const su = env(t, tSu - .6, t7 + .3, .5);
      if (su > 0) { ctx.save(); ctx.strokeStyle = rgba(GOLD.lit, su); ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(960, 260, 56 + 4 * Math.sin(t * 3), 0, 6.28); ctx.stroke(); ctx.restore(); K.halo(ctx, 960, 260, 140, .5 * su, GOLD.base, GOLD.core); lab(ctx, 'SUBSCRIBE', 960, 360, su, { size: 24 }); }
      lab(ctx, 'SO THAT SUPERINTELLIGENCE GOES WELL FOR EVERYBODY', 960, 150, env(t, s.a, tSu - .6, .4), { size: 22 });
      const cu = span(t, t7 - .2, t7 + .5);
      if (cu > 0) { K.panel(ctx, 560, 190, 800, 230, cu, { fa: .85 }); ctx.save(); ctx.globalAlpha *= cu;
        caps(ctx, 'HOW FILMS LIKE THIS ARE MADE', 960, 250, 1, { size: 22, col: INK.sub, align: 'center' });
        big(ctx, 'The waitlist', 960, 330, 64, 1, { align: 'center' });
        caps(ctx, 'IN THE PINNED COMMENT', 960, 390, span(t, tP - .3, tP + .3), { size: 24, col: GOLD.lit, align: 'center' }); ctx.restore(); }
    } };

  const S7 = { id: '4.08', out: { k: 'cut' },
    draw(ctx, t, s) {
      const tY = s.w('Twenty twenty-eight'), tH = s.w('Same home'), tS = s.w('Same street'), tT = s.w('still time'), tE = s.r('END');
      yourStreet(ctx, t, s, { k: .07 });
      const out = 1 - span(t, tE + .5, tE + 2);
      K.sayLine(ctx, t, [['2028.', tY, .95]], W / 2, 220, 96, { align: 'center', out });
      K.sayLine(ctx, t, [['Same', tH], ['home.', tH + .2], ['Same', tS], ['street.', tS + .2]], W / 2, 330, 64, { align: 'center', out });
      K.sayLine(ctx, t, [['And', tT - .3], ['still', tT], ['time', tT + .2, .95], ['to', tT + .4], ['set', tT + .55], ['the', tT + .7], ['speed.', tT + .85, .95]], W / 2, 420, 64, { align: 'center', out });
    } };

  return [S1, S2, S3, S4, S5, S6, S7];
}
