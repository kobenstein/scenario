// Film 103 · c07 ACT 3a "What does 2028 mean for you?" (3.01–3.13 + clip K2, both variants).
// S1 '3.01' YOUR STREET 2028 again (the hook street), the question       carrier: SLIDE →
// S2 '3.02' type: INTELLIGENCE IS NOT GDP (the GDP letters as a flat line)    carrier: PULL into the data center block →
// S3 '3.03' A DATA CENTER FULL OF GENIUSES (bulbs) beside the economy line, barely moving: NOT OVERNIGHT   carrier: IRIS out of a bulb →
// S4 '3.04' THE FUNNEL: many ideas pour in · 3.05 TESTED · PROVEN · APPROVED, few reach the bottom    carrier: PORTAL into the neck →
// S5 '3.06' your street again; above it the curve races, the street stays · 3.07 NOT A PROMISE · THE BOTTLENECK
//                                                                         carrier: PULL into the two-line chart →
// S6 '3.08' TWO LINES: THE CURVE fast, THE REAL WORLD slow; the gap: TIME   carrier: SLIDE →
// S7 '3.09' THE HELP WITHIN REACH: TUTOR · COACH · YOUR FINANCES · 3.10 the other side: SHARPER CYBERATTACKS · MANIPULATION
//                                                                         carrier: IRIS out of the coach tile's glyph →
// S8 '3.11' THE SPEED LEVER, a hand on it: RIGHT NOW: THE LABS            carrier: SLIDE →
// S9 '3.12' NEXT BIG TRAINING RUN, pushed back AT LEAST 6 WEEKS           carrier: IRIS out of the bar's end →
// S10 '3.13' name card DARIO AMODEI · CEO → K2 clip (openFn) or K2e quote card (ERSATZ)
// Hand-over to c08 (3.14): PULL (clip) / IRIS (card) into the race track.
import * as K from '../lib/f103_kit.mjs';
import { clipShot, openFn } from './clips103.mjs';
const { W, P, rgba, clamp, lerp, span, sineIO, rise, caps, big, GOLD, CYAN, AMBER, INK, NIGHT, STEEL } = K;
const { lab, env, push, zoomAt, gstamp } = K;

export function yourStreet(ctx, t, s, o = {}) {   // the hook street (S2 of c01), shared by the end (c10)
  const z = push(t, s, o.k ?? .05);
  ctx.save(); zoomAt(ctx, z, 900, 620);
  const res = K.street2050(ctx, t, { cam: { x: K.drift(t, 8, 2) - 20 * span(t, s.a, s.b) + (o.dx ?? 0), y: K.drift(t, 3, 6) }, people: 1, yours: o.yours ?? 1, machine: 0, helpers: 0, sketch: o.sketch ?? 0 });
  ctx.restore(); return res;
}

export default async function c07(Tm, R) {
  const S1 = { id: '3.01', out: { k: 'slide', lead: .5, dur: 1.1, dir: -1 },
    draw(ctx, t, s) {
      const tY = s.w('for you');
      yourStreet(ctx, t, s);
      K.question(ctx, 'So what does 2028 mean for you?', W / 2, 220, 76, span(t, s.a, s.a + .6), { warm: '2028' });
      void tY;
    } };

  const S2 = { id: '3.02', out: { k: 'pull', lead: .45, dur: 1.1, win: [580, 520, 520, 293] },
    draw(ctx, t, s) {
      const tI = s.w('intelligence is not');
      K.ground(ctx, t, { glow: [960, 480, 1000, .35], stars: 30 });
      lab(ctx, "THE ECONOMISTS' SURPRISING ANSWER", 960, 300, env(t, s.a, s.b + 1, .4), { size: 22, col: INK.sub });
      K.calSheet(ctx, t, 1480, 120, 160, span(t, s.a - .2, s.a + .6) * (1 - span(t, tI - .4, tI)), { top: 'END OF', big: '2028', q: span(t, s.a + .4, s.a + 1) });
      K.question(ctx, 'What does it change?', W / 2, 520, 84, span(t, s.a, s.a + .5) * (1 - span(t, tI - .45, tI - .1)));
      K.sayLine(ctx, t, [['Intelligence', tI], ['is', tI + .35], ['not', tI + .5, .95], ['GDP.', tI + .75]], W / 2, 520, 110, { align: 'center' });
      const lu = span(t, tI + .8, tI + 1.8); if (lu > 0) { ctx.fillStyle = rgba(STEEL.lit, .7); ctx.fillRect(560, 620, 800 * sineIO(lu), 4); }
    } };

  const S3 = { id: '3.03', out: { k: 'iris', lead: .4, dur: 1.0, c: [200 + 60 + 3 * 92, 250 + 70 + 2 * 96, 30] },
    draw(ctx, t, s) {
      const tG = s.w('full of geniuses'), tB = s.w('boom'), tO = s.w('overnight');
      K.ground(ctx, t, { glow: [580, 500, 900, .3], stars: 20 });
      const z = push(t, s, .04); ctx.save(); zoomAt(ctx, z, 960, 520);
      K.bulbHall(ctx, t, { u: span(t, s.a - .3, s.a + .5), bulbs: span(t, tG - .5, tG + 1.5), line: sineIO(span(t, tB - .6, tO + .8)) });
      ctx.restore();
      lab(ctx, 'NO BOOM · NO LONGER LIVES · NOT OVERNIGHT', 960, 160, span(t, tO - .2, tO + .4), { size: 22 });
    } };

  const S4 = { id: '3.04', out: { k: 'portal', lead: .45, dur: 1.1, win: [960 - 140, 780 - 160, 280, 158] },
    draw(ctx, t, s) {
      const tC = s.w('curing cancer'), t5 = s.r('3.05'), tA = s.w('approved'), tRw = s.w('in the real world');
      K.ground(ctx, t, { glow: [960, 300, 1000, .3], stars: 20 });
      const z = push(t, s, .04); ctx.save(); zoomAt(ctx, z, 960, 520);
      K.funnel(ctx, t, { u: span(t, s.a - .3, s.a + .5), pour: span(t, s.a, s.a + 1.2), stages: span(t, t5 - .3, tA + .4) });
      ctx.restore();
      lab(ctx, 'MANY IDEAS FOR CURING CANCER', 960, 150, span(t, tC - .3, tC + .3), { size: 26 });
      lab(ctx, 'EACH STILL HAS TO PASS · IN THE REAL WORLD', 960, 840, span(t, tRw - .3, tRw + .3), { size: 22, col: INK.sub });
    } };

  const S5 = { id: '3.06', out: { k: 'pull', lead: .45, dur: 1.1, win: [300, 200, 760, 427] },
    draw(ctx, t, s) {
      const t7 = s.r('3.07'), tB = s.w('the bottleneck');
      yourStreet(ctx, t, s, { k: .04 });
      // the curve races across the sky above the street
      const cu = span(t, s.a, s.a + 2.4); if (cu > 0) { ctx.save(); ctx.strokeStyle = rgba(GOLD.lit, .9); ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); for (let i = 0; i <= 50; i++) { const p = i / 50 * cu, x = 120 + p * 1700, y = 520 - 380 * p ** 1.8; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); K.halo(ctx, 120 + cu * 1700, 520 - 380 * cu ** 1.8, 70, .7, GOLD.base, GOLD.core); ctx.restore(); }
      K.sayLine(ctx, t, [['Same', s.a + .1], ['home.', s.a + .3], ['Same', s.a + .7], ['street.', s.a + .9]], 120, 640, 64, { out: 1 - span(t, t7 - .3, t7) });
      lab(ctx, 'NOT A PROMISE', 960, 640, env(t, t7, tB, .4), { size: 30 });
      lab(ctx, 'THE BOTTLENECK', 960, 640, env(t, tB - .1, s.b + 1, .4), { size: 34, col: AMBER.lit });
    } };

  const S6 = { id: '3.08', out: { k: 'slide', lead: .5, dur: 1.1, dir: -1 },
    draw(ctx, t, s) {
      const tS = s.w('moves slower'), tT = s.w('buys time');
      K.ground(ctx, t, { glow: [1300, 400, 1000, .3], stars: 20 });
      const z = push(t, s, .04); ctx.save(); zoomAt(ctx, z, 960, 520);
      K.twoLines(ctx, t, { u: sineIO(span(t, s.a - .3, tS + 1)), gap: span(t, tT - .3, tT + .6) });
      ctx.restore();
      lab(ctx, 'THE GAP BUYS TIME', 960, 190, span(t, tT - .1, tT + .4), { size: 30 });
    } };

  const S7 = { id: '3.09', out: { k: 'iris', lead: .4, dur: 1.0, c: [560, 470, 50] },
    draw(ctx, t, s) {
      const tTu = s.w('personal tutor'), tCo = s.w('A coach'), tFi = s.w('your finances'), t10 = s.r('3.10'), tCy = s.w('cyberattacks'), tMa = s.w('manipulating');
      K.ground(ctx, t, { glow: [960, 480, 1000, .3], stars: 20 });
      const sp = sineIO(span(t, t10 - .5, t10 + .6));
      ctx.save(); ctx.translate(lerp(0, -400, sp), 0); zoomAt(ctx, lerp(.95, .62, sp), W / 2, 520);
      K.tiles(ctx, t, { y: 300, tiles: [{ title: 'A personal tutor', glyph: 'book', k: span(t, tTu - .2, tTu + .4) }, { title: 'A coach', glyph: 'coach', k: span(t, tCo - .2, tCo + .4) }, { title: 'Help with your finances', glyph: 'coin', k: span(t, tFi - .3, tFi + .3) }] });
      ctx.restore();
      if (sp > 0) { ctx.save(); ctx.translate(lerp(900, 520, sp), 0); zoomAt(ctx, .62, W / 2, 520);
        K.tiles(ctx, t, { y: 300, tiles: [{ title: 'Sharper cyberattacks', glyph: 'mail', dark: 1, k: span(t, tCy - .3, tCy + .3) }, { title: 'Better at manipulating', glyph: 'mask', dark: 1, k: span(t, tMa - .3, tMa + .3) }] }); ctx.restore(); }
      lab(ctx, 'THE HELP WITHIN REACH', 960 - 400 * sp, 200, span(t, s.a, s.a + .5), { size: 24, col: CYAN.core });
      lab(ctx, 'AND ON THE OTHER SIDE', 1420, 200, sp, { size: 24, col: AMBER.lit });
    } };

  const S8 = { id: '3.11', out: { k: 'slide', lead: .5, dur: 1.1, dir: -1 },
    draw(ctx, t, s) {
      const tL = s.w('the labs themselves');
      K.ground(ctx, t, { glow: [960, 460, 1000, .35], stars: 30 });
      ctx.fillStyle = rgba(NIGHT.a, .9); ctx.fillRect(-W, 800, W * 3, 600);
      const z = push(t, s, .05); ctx.save(); zoomAt(ctx, z, 960, 560);
      K.lever(ctx, 960, 800, 560, t, { throw: .55 + .08 * Math.sin(t * .7), lit: 1 });
      K.hand(ctx, 960 + Math.sin(lerp(-.48, .48, sineIO(.55))) * 560 * .86, 800 - 560 * .14 - Math.cos(lerp(-.48, .48, sineIO(.55))) * 560 * .86 + 10, 46, -Math.PI / 2 + .3, span(t, s.a, s.a + .6));
      ctx.restore();
      K.question(ctx, 'Who sets the speed?', W / 2, 200, 76, span(t, s.a - .2, s.a + .4), { warm: 'speed' });
      lab(ctx, 'RIGHT NOW: THE LABS THEMSELVES', 960, 290, span(t, tL - .4, tL + .2), { size: 28 });
    } };

  const S9 = { id: '3.12', out: { k: 'iris', lead: .4, dur: 1.0, c: [960, 450, 40] },
    draw(ctx, t, s) {
      const tP = s.w('pushed its next'), tW = s.w('six weeks');
      K.ground(ctx, t, { glow: [960, 460, 1000, .3], stars: 20 });
      const z = push(t, s, .04); ctx.save(); zoomAt(ctx, z, 960, 520);
      K.monthStrip(ctx, t, { u: span(t, s.a - .3, s.a + .5), shift: span(t, tP - .1, tW + .6) });
      ctx.restore();
      lab(ctx, 'THIS LAB, THIS MONTH', 960, 220, env(t, s.a, s.b + 1, .4), { size: 22, col: INK.sub });
    } };

  const S10 = { id: '3.13', out: (next) => (next && next.clip ? { k: 'fn', lead: .1, dur: .9, fn: openFn([720, 380, 480]) } : { k: 'iris', lead: .4, dur: 1.0, c: [960, 380, 30] }),
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [960, 480, 1000, .4], stars: 30 });
      K.nameC(ctx, 'Dario Amodei', 'CEO, ANTHROPIC', W / 2, 470, span(t, s.w('Dario') - .3, s.w('Dario') + .5), { sub: s.has('K2') ? 'TO TIME · NOV 2026' : null });
    } };
  const SK2 = clipShot(Tm, R, 'K2', '3.14', { into: [1000, 260, 400] });
  const S10e = { id: 'K2e', out: { k: 'iris', lead: .4, dur: 1.0, c: [960, 560, 30] },
    draw(ctx, t, s) {
      const tE = s.w('eternity');
      K.ground(ctx, t, { glow: [960, 420, 1000, .4], stars: 30 });
      K.qcard(ctx, t, { x: W / 2, y: 380, w: 1300, size: 62, u: span(t, s.a - .3, tE + .8), quote: "Six weeks doesn't sound like a lot, but it's an eternity in AI world.", name: 'DARIO AMODEI · CEO, ANTHROPIC', src: 'INTERVIEW WITH TIME · 30 NOV 2026', warm: ['eternity'] });
    } };

  return [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, SK2, S10e];
}
