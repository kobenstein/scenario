// Film 108 · c10 THE CLOSE (7.23–7.31, END).
// S1 '7.23' SUBSCRIBE: the leitbild at dusk, SO THAT SUPERINTELLIGENCE GOES WELL FOR EVERYBODY · 7.25 a gold ring breathes: SUBSCRIBE
//    carrier: PORTAL into the waitlist card →
// S2 '7.26' THE WAITLIST: HOW FILMS LIKE THIS ARE MADE · SOON · The waitlist · IN THE PINNED COMMENT   carrier: PULL back into the leitbild
// S3 '7.29' FINALE: "Hello World" rises in cyan over the wall · 7.30 print("Hello World") · 7.31 the pen writes, the eye hears it
// S4 'END' 15 s calm: the leitbild breathes, slow pull back, room for the end screen (no type)
import * as K from '../lib/f108_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, rise, caps, big, T, GOLD, CYAN, AMBER, NIGHT, INK, PAPER, LT } = K;
const { lab, env, drift, halo } = K;

export default async function c10(Tm, R) {
  const RING = [1500, 300, 58];
  const S1 = { id: '7.23', out: { k: 'portal', lead: .5, dur: 1.2, win: [560, 190, 800, 230], ease: sineIO },
    draw(ctx, t, s) {
      const tE = s.w('everybody'), t24 = s.r('7.24'), tSu = s.w('subscribe');
      const k = sineIO(span(t, s.a - .5, s.b + .5));
      K.leit(ctx, t, { cam: { x: drift(t, 8, 1) + 30 * k, y: drift(t, 4, 2) + 20 * k, z: 1.02 + .04 * k }, dusk: .5 + .4 * k, listen: .3, rings: .8 });
      lab(ctx, 'THIS CHANNEL EXISTS', 1840, 250, env(t, s.a - .2, t24 - .1, .5, .4), { size: 24, col: P.cream, align: 'right' });
      lab(ctx, 'SO THAT SUPERINTELLIGENCE', 1840, 294, env(t, s.a + .4, t24 + .3, .5, .4) * span(t, tE - 2.6, tE - 1.6), { size: 24, col: GOLD.lit, align: 'right' });
      lab(ctx, 'GOES WELL FOR EVERYBODY', 1840, 338, env(t, s.a + .4, t24 + .3, .5, .4) * span(t, tE - 1.6, tE - .6), { size: 24, col: GOLD.lit, align: 'right' });
      const su = span(t, tSu - .6, tSu + .1);
      if (su > 0) { const [rx, ry, rr] = RING; halo(ctx, rx, ry, 150, .5 * su, GOLD.base, GOLD.core); ctx.save(); ctx.strokeStyle = rgba(GOLD.lit, su); ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(rx, ry, rr + 4 * Math.sin(t * 3), 0, 7); ctx.stroke(); ctx.restore(); lab(ctx, 'SUBSCRIBE', rx, ry + 110, su, { size: 24 }); }
    } };

  const S2 = { id: '7.26', out: { k: 'slide', lead: .5, dur: 1.1, dir: -1 },
    draw(ctx, t, s) {
      const tK = s.w('share my knowledge'), tP = s.w('pinned comment');
      const k = sineIO(span(t, s.a - .5, s.b + .5));
      K.leit(ctx, t, { cam: { x: drift(t, 8, 1) + 30, y: drift(t, 4, 2) + 20, z: 1.06 - .02 * k }, dusk: .9, listen: .2, rings: .6 });
      ctx.fillStyle = rgba(P.night0, .35); ctx.fillRect(0, 0, W, H);
      const cu = span(t, s.a - .3, s.a + .5);
      K.panel(ctx, 560, 190, 800, 250, cu, { fa: .97 });   // opaque enough that the pen behind does not show through the type
      ctx.save(); ctx.globalAlpha *= cu;
      caps(ctx, 'HOW FILMS LIKE THIS ARE MADE', 960, 250, 1, { size: 22, col: INK.sub, align: 'center' });
      big(ctx, 'The waitlist', 960, 334, 64, 1, { align: 'center' });
      caps(ctx, 'SOON', 960, 384, span(t, tK - .3, tK + .3) * (1 - span(t, tP - .6, tP - .3)), { size: 22, col: CYAN.core, align: 'center' });
      caps(ctx, 'IN THE PINNED COMMENT', 960, 392, span(t, tP - .3, tP + .3), { size: 24, col: GOLD.lit, align: 'center' });
      ctx.restore();
    } };

  // the finale and the end picture share one camera path (a cut between them is invisible)
  const camF = (t, s0, endT) => { const k = sineIO(span(t, s0, endT + 6)), q = sineIO(span(t, endT, endT + 15)); return { x: drift(t, 8, 1) + 30 * (1 - k), y: drift(t, 4, 2) + 20 * (1 - k) - 20 * q, z: 1.04 - .1 * k - .04 * q }; };
  const S3 = { id: '7.29', out: { k: 'cut' },
    draw(ctx, t, s) {
      const tH = s.w('Hello World'), t30 = s.r('7.30'), t31 = s.r('7.31'), tHd = s.w('hand write them'), tE = s.has('END') ? s.r('END') : s.b;
      const out = 1 - span(t, tE + 2, tE + 5);
      K.leit(ctx, t, { cam: camF(t, s.a, tE), dusk: .6, listen: .3 + .7 * span(t, tHd - .4, tHd + .4), rings: 1, write: 1,
        text: ['Hello World', span(t, tH - .25, tH + .5) * out], textX: 1620, textY: 300, textSize: 110 });
      lab(ctx, 'print("Hello World")', 1620, 380, env(t, t30 - .1, t31 + .5, .5, .5), { size: 24, col: CYAN.core, spacing: .04 });
      lab(ctx, 'FIRST WORDS A COMPUTER IS TAUGHT TO SAY', 1620, 420, env(t, t30 + .3, t31 + .3, .5, .5), { size: 16, col: INK.sub });
      lab(ctx, 'NOW IT HEARD A HAND WRITE THEM', 1620, 420, env(t, tHd - .5, tE + 1.5, .5, .8), { size: 18, col: GOLD.lit });
    } };
  const S4 = { id: 'END', out: { k: 'cut' },
    draw(ctx, t, s) {
      const tE = s.a, out = 1 - span(t, tE + 2, tE + 5);
      K.leit(ctx, t, { cam: camF(t, s.R['7.29'], tE), dusk: .6, listen: .3, rings: 1, write: 1, text: ['Hello World', out], textX: 1620, textY: 300, textSize: 110 });
      lab(ctx, 'NOW IT HEARD A HAND WRITE THEM', 1620, 420, out, { size: 18, col: GOLD.lit });
    } };

  return [S1, S2, S3, S4];
}
