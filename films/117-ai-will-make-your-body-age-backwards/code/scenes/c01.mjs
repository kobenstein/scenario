// Film 117 · c01 · Builder B1 · HOOK · the leitbild (anchor 1)
// rows H.01–H.03 · 3 rows · ~0:00.7–0:08.4 (times of audio/timing.json 23.12., placeholder clips C7 C3 C14 still estimated: anchor on row ids / s.w(phrase) only)
// STATUS: REFERENCE SHOT by the Bild-Lead (S1 below, one shot for H.01–H.03). B1 owns it: refine it, run the 5-second test and the motion
// critic on it like on every station (README §Bau-Ablauf); keep this header up to date.
// IN : film start (frame 0 = the leitbild)
// OUT: IRIS out of the press light at your hand → the lamp over the bathroom mirror (H.04)
// Rows (id · type · mark · what the picture shows, from docs/shots.md):
//   H.01  W N A *  Artificial intelligence is learning to make your body age backwards.
//         > LEITBILD Frame 0 = Thumbnail B ohne Schrift: riesige goldene Rückspul-Taste ◀◀, Platinenlinien, du winzig im gelben Mantel, Hand an der Taste; langsamer Push. Auf „Artificial intelligence“ laufen Lichtimpulse die Platinenlinien entlang zur Taste; im linken Himmel steigt YOUR BODY · AGE BACKWARDS Wort für Wort
//   H.02  W B      Not slower aging.
//         > unter der These steigt SLOWER AGING, ein Strich in Creme streicht es durch; die Sterne driften weiter wie bisher
//   H.03  W B R    Reverse aging.
//         > REVERSE AGING in Gold; die Hand drückt, beide Dreiecke blitzen auf, der Lichtteppich am Boden schießt nach vorn; die Sterndrift kehrt die Richtung um
import * as K from '../lib/f117_kit.mjs';
const { P, rgba, span, sineIO, quartIO, big, caps, GOLD, ASH, LEIT, bump } = K;

export default async function c01(Tm, R) {
  // ================================================================ S1 LEITBILD + THESIS (anchor 1 of 3: frame 0 = the thumbnail without words)
  // camera: a slow push towards the button; on "Reverse" the hand presses: flash over the glass, pulses run INTO the button, the dust turns
  // round (the R signature). OUT: IRIS out of the light at your hand → the lamp over the bathroom mirror (c02 H.04).
  const cam = (t) => ({ z: 1 + .07 * sineIO(span(t, 0, R['H.04'] + .5)), fx: 1380, fy: 560 });
  const scr = (c, x, y) => [c.fx + (x - c.fx) * c.z, c.fy + (y - c.fy) * c.z];
  const S1 = { id: 'H.01', out: { k: 'iris', lead: .35, dur: 1.2, pushA: .7, rim: GOLD.core, c: (t) => { const p = scr(cam(t), LEIT.hand[0], LEIT.hand[1]); return [p[0], p[1], 26]; } },
    draw(ctx, t, s) {
      const tAI = s.w('Artificial', 0, .8), tBody = s.w('your body', 0, 2.6), tAge = s.w('age backwards', 0, 3.4), tBack = s.w('backwards', 0, 3.7);
      const tNot = s.w('Not slower', 0, s.r('H.02')), tSlow = s.w('slower', 0, s.r('H.02') + .3), tRev = s.w('Reverse', 0, s.r('H.03')), tRevE = s.we('Reverse aging', 0, tRev + 1);
      K.leitbild(ctx, t, { cam: cam(t), pulses: .25 + .75 * span(t, tAI - .2, tAI + 1.2), pulseDir: 1, press: bump(t, tRev - .05, .9), flip: tRev, touch: span(t, tRev - .4, tRev) * (1 - span(t, tRevE + .6, tRevE + 1.6) * .4), breath: 1 + .8 * span(t, tRev, tRev + .5) });
      // the thesis rises word by word in the empty sky left of the button
      const G = { glow: false };
      caps(ctx, 'YOUR BODY', 112, 330, span(t, tBody - .2, tBody + .4), { size: 44, col: GOLD.lit, spacing: .26 });
      big(ctx, 'Age', 104, 478, 132, span(t, tAge - .2, tAge + .35), G);
      big(ctx, [['backwards', .5]], 104 + K.measure('Age ', 132, true), 478, 132, span(t, tBack - .2, tBack + .35), { ...G, col: GOLD.lit });
      // H.02: SLOWER AGING rises under it and is struck through in cream
      const su = span(t, tSlow - .25, tSlow + .35), st = sineIO(span(t, tSlow + .45, tSlow + .9));
      if (su > 0) { ctx.save(); ctx.globalAlpha *= 1 - .45 * st; big(ctx, 'Slower aging', 108, 604, 70, su, { col: ASH.lit, glow: false }); ctx.restore();
        if (st > 0) { ctx.fillStyle = rgba(P.cream, .9); ctx.fillRect(104, 582, (K.measure('Slower aging', 70, true) + 10) * st, 4); } }
      // H.03: REVERSE AGING in gold, on the press
      big(ctx, [['Reverse aging', .6]], 108, 730, 88, span(t, tRev - .15, tRev + .4), { ...G, col: GOLD.lit });
    } };
  return [S1];
}
