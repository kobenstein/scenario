// Film 117 · c01 · Builder B1 · HOOK · the leitbild (anchor 1)
// rows H.01–H.03 · 3 rows · ~0:00.7–0:08.4 (times of audio/timing.json 23.12., placeholder clips C7 C3 C14 still estimated: anchor on row ids / s.w(phrase) only)
// STATUS (B1, 23.12.): S1 built from the Bild-Lead's reference shot. Done from the self-critique: the press is a real beat now (anticipation:
// the glass dims and your hand glows → flash burst out of your hand + ring + the LIGHT CARPET shoots forward over the ground → the glass
// stays brighter), the thesis has no glow box (gold via colour, not the warm layer), REVERSE AGING lands in gold on "Reverse".
// Onset order: pulses run into the button (on "Artificial") → YOUR BODY → Age → backwards → SLOWER AGING + strike → press → REVERSE AGING.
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
const { P, W, H, rgba, clamp, lerp, span, sineIO, expoOut, big, caps, GOLD, ASH, LEIT, bump } = K;

export default async function c01(Tm, R) {
  // ================================================================ S1 LEITBILD + THESIS (anchor 1 of 3: frame 0 = the thumbnail without words)
  // camera: one slow push towards the button (never stops); on "Reverse" the hand presses. OUT: IRIS out of the light at your hand → the lamp
  // over the bathroom mirror (c02 H.04).
  const cam = (t) => ({ z: 1 + .085 * sineIO(span(t, 0, R['H.04'] + .5)), fx: 1380, fy: 560 });
  const scr = (c, x, y) => [c.fx + (x - c.fx) * c.z, c.fy + (y - c.fy) * c.z];
  const S1 = { id: 'H.01', out: { k: 'iris', lead: .35, dur: 1.25, pushA: .7, rim: GOLD.core, c: (t) => { const p = scr(cam(t), LEIT.hand[0], LEIT.hand[1]); return [p[0], p[1], 26]; } },
    draw(ctx, t, s) {
      const tAI = s.w('Artificial', 0, .8), tBody = s.w('your body', 0, 2.6), tAge = s.w('age backwards', 0, 3.4), tBack = s.w('backwards', 0, 3.7);
      const tSlow = s.w('slower', 0, s.r('H.02') + .3), tRev = s.w('Reverse', 0, s.r('H.03')), tAg = s.w('aging', 1, tRev + .6);
      // the press: 0.5 s of anticipation (the glass dims a little, your hand gathers light), then the hit on "Reverse"
      const ant = span(t, tRev - .55, tRev - .04) * (1 - span(t, tRev - .04, tRev + .05)), hit = t >= tRev - .04 ? Math.exp(-(t - tRev + .04) * 2.6) : 0;
      const after = span(t, tRev, tRev + .6);
      K.leitbild(ctx, t, { cam: cam(t), pulses: (.2 + .8 * span(t, tAI - .2, tAI + 1.2)) * (1 - .6 * ant), pulseDir: 1, press: bump(t, tRev - .05, 1.1), flip: tRev,
        touch: .25 * span(t, tBody, tBody + 1) + .75 * ant + .6 * hit, breath: 1 - .7 * ant + .9 * after,
        after: (c) => {
          // the light carpet: from the foot of the button a warm pool shoots forward over the ground towards you, the viewer, then stays
          const k = expoOut(span(t, tRev - .02, tRev + .8)); if (k <= 0) return;
          c.save(); c.globalCompositeOperation = 'lighter'; c.translate(1420, LEIT.ground + 4); c.scale(1, .2);
          const rr = lerp(260, 1500, k), ga = .55 * (.35 + .65 * hit);
          c.fillStyle = K.rad(c, 0, 0, rr, [[0, rgba(GOLD.lit, ga)], [.35, rgba(GOLD.base, ga * .55)], [1, rgba(GOLD.shade, 0)]]); c.fillRect(-rr, 0, rr * 2, rr * 1.05);
          c.restore(); c.save(); c.globalCompositeOperation = 'lighter';
          // the burst out of your hand: a soft disc of light that opens and fades
          const [hx, hy] = LEIT.hand; if (hit > .01) { c.fillStyle = K.rad(c, hx, hy, 120 + 700 * (1 - hit), [[0, rgba(GOLD.core, .7 * hit)], [.4, rgba(GOLD.lit, .3 * hit)], [1, rgba(GOLD.base, 0)]]); c.fillRect(hx - 900, hy - 900, 1800, 1800); }
          c.restore();
        } });
      // the thesis rises word by word in the empty sky left of the button (gold by colour: no glow box)
      const G = { glow: false };
      caps(ctx, 'YOUR BODY', 112, 330, span(t, tBody - .2, tBody + .4), { size: 44, col: GOLD.lit, spacing: .26 });
      big(ctx, 'Age', 104, 478, 132, span(t, tAge - .2, tAge + .35), G);
      big(ctx, 'backwards', 104 + K.measure('Age ', 132, true), 478, 132, span(t, tBack - .2, tBack + .35), { ...G, col: K.GOLDT });
      // H.02: SLOWER AGING rises under it and is struck through in cream
      const su = span(t, tSlow - .25, tSlow + .35), st = sineIO(span(t, tSlow + .45, tSlow + .85));
      if (su > 0) { ctx.save(); ctx.globalAlpha *= 1 - .5 * st; big(ctx, 'Slower aging', 108, 604, 70, su, { col: ASH.lit, glow: false }); ctx.restore();
        if (st > 0) { ctx.fillStyle = rgba(P.cream, .9); ctx.fillRect(104, 582, (K.measure('Slower aging', 70, true) + 10) * st, 4); } }
      // H.03: REVERSE AGING in gold, the first word ON the press, the second on its word
      big(ctx, 'Reverse', 108, 736, 96, span(t, tRev - .08, tRev + .4), { ...G, col: K.GOLDT });
      big(ctx, 'aging', 108 + K.measure('Reverse ', 96, true), 736, 96, span(t, tAg - .1, tAg + .4), { ...G, col: K.GOLDT });
    } };
  return [S1];
}
