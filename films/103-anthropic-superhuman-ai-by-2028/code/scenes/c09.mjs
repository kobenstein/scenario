// Film 103 · c09 ACT 3c objections and the test (3.32–3.40 + clip K3, both variants).
// S1 '3.32' name card DWARKESH PATEL · INDEPENDENT INTERVIEWER → K3 clip (openFn) or K3e quote card (ERSATZ)
// S2 '3.33' THE PIPELINE of a new treatment: the question · 3.34 the long stretch lit: TRIALS AND APPROVALS · 3.35 the short piece at the
//    top: A FEW MONTHS · TIME TO CHECK                                         carrier: PORTAL into the rule sheet →
// S3 '3.36' the question; the lab's own rule sheet: DON'T                    carrier: IRIS out of the sheet's gold seal →
// S4 '3.37' quote card DARIO AMODEI · ESSAY                                  carrier: IRIS out of the quote's gold rule →
// S5 '3.38' the three levers again, all lit: RULES THAT DON'T REQUIRE TRUSTING ANYONE   carrier: PULL into the time line →
// S6 '3.39' THE TIME LINE: TODAY: THE LABS · 2027: LAWMAKERS                 carrier: SLIDE →
// S7 '3.40' THE TEST: a checklist with two boxes, ticked on the words
// Hand-over to c10 (4.01): IRIS out of the second tick → the leitbild.
import * as K from '../lib/f103_kit.mjs';
import { clipShot, openFn } from './clips103.mjs';
const { W, P, rgba, clamp, lerp, span, sineIO, rise, caps, big, GOLD, CYAN, AMBER, INK, PAPER, STEEL } = K;
const { lab, env, push, zoomAt, gstamp } = K;

export default async function c09(Tm, R) {
  const S1 = { id: '3.32', out: (next) => (next && next.clip ? { k: 'fn', lead: .1, dur: .9, fn: openFn([720, 380, 480]) } : { k: 'iris', lead: .4, dur: 1.0, c: [960, 380, 30] }),
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [960, 480, 1000, .4], stars: 30 });
      K.nameC(ctx, 'Dwarkesh Patel', 'INDEPENDENT INTERVIEWER', W / 2, 470, span(t, s.w('Dwarkesh') - .3, s.w('Dwarkesh') + .5), { sub: 'GOES FURTHER' });
    } };
  const SK3 = clipShot(Tm, R, 'K3', '3.33', { into: [1000, 260, 400] });
  const S1e = { id: 'K3e', out: { k: 'iris', lead: .4, dur: 1.0, c: [960, 560, 30] },
    draw(ctx, t, s) {
      const tI = s.w('internal models');
      K.ground(ctx, t, { glow: [960, 420, 1000, .4], stars: 30 });
      K.qcard(ctx, t, { x: W / 2, y: 400, w: 1300, size: 70, u: span(t, s.a - .3, tI + .8), quote: 'The public deserves to see your internal models.', name: 'DWARKESH PATEL · INDEPENDENT INTERVIEWER', src: 'ESSAY · 2 DEC 2026', warm: ['internal'] });
    } };

  const S2 = { id: '3.33', out: { k: 'portal', lead: .55, dur: 1.4, win: [760, 300, 400, 225] },
    draw(ctx, t, s) {
      const t34 = s.r('3.34'), t35 = s.r('3.35'), tC = s.w('time to check');
      K.ground(ctx, t, { glow: [960, 460, 1000, .3], stars: 20 });
      const z = push(t, s, .04); ctx.save(); zoomAt(ctx, z, 400, 560);
      K.pipeline(ctx, t, { u: span(t, s.a, t34 + .5), long: span(t, t34 - .1, t34 + .5) * (1 - .5 * span(t, t35, t35 + .5)), wait: span(t, t35 - .1, t35 + .5) });
      ctx.restore();
      K.question(ctx, "Won't waiting delay the cures?", W / 2, 230, 70, span(t, s.a - .2, s.a + .4) * (1 - span(t, t34 - .4, t34)));
      lab(ctx, 'THE CURES WAIT ON TRIALS AND APPROVALS ANYWAY', 960, 230, env(t, t34, t35, .4), { size: 26 });
      lab(ctx, 'A FEW MONTHS AT THE TOP COST LITTLE OF THAT', 960, 230, env(t, t35, s.b + 1, .4), { size: 26 });
      lab(ctx, 'AND BUY TIME TO CHECK', 960, 720, span(t, tC - .2, tC + .4), { size: 26 });
    } };

  const S3 = { id: '3.36', out: { k: 'iris', lead: .4, dur: 1.0, c: [960, 300, 30] },
    draw(ctx, t, s) {
      const tD = s.w("Don't");
      K.ground(ctx, t, { glow: [960, 460, 1000, .3], stars: 20 });
      K.question(ctx, 'Why let a company help write its own rules?', W / 2, 220, 64, span(t, s.a - .2, s.a + .4));
      K.sheet(ctx, 960, 800, span(t, s.a, s.a + .7), { w: 360, h: 440, title: 'OUR RULES', lines: 8, rot: -.02 });
      gstamp(ctx, "DON'T", 960, 560, span(t, tD - .1, tD + .3), { size: 64, rot: -.08 });
    } };

  const S4 = { id: '3.37', out: { k: 'iris', lead: .4, dur: 1.0, c: [960, 640, 30] },
    draw(ctx, t, s) {
      const tC = s.w('complete solution');
      K.ground(ctx, t, { glow: [960, 420, 1000, .4], stars: 30 });
      K.qcard(ctx, t, { x: W / 2, y: 330, w: 1400, size: 58, u: span(t, s.a - .2, tC + .6), quote: 'No one should trust self-regulation by large tech companies as a complete solution.', name: 'DARIO AMODEI · CEO, ANTHROPIC', src: 'ESSAY · NOV 2026', warm: ['trust', 'complete'] });
    } };

  const S5 = { id: '3.38', out: { k: 'pull', lead: .45, dur: 1.1, win: [560, 380, 800, 450] },
    draw(ctx, t, s) {
      const tT = s.w('trusting anyone');
      K.ground(ctx, t, { glow: [960, 460, 1000, .35], stars: 20 });
      const z = push(t, s, .04); ctx.save(); zoomAt(ctx, z, 960, 560);
      K.threeRules(ctx, t, { u: 1, lit: [1, 1, 1], throw: [.9 * span(t, s.a, s.a + .8), .9 * span(t, s.a + .3, s.a + 1.1), .9 * span(t, s.a + .6, s.a + 1.4)] });
      ctx.restore();
      lab(ctx, "RULES THAT DON'T REQUIRE TRUSTING ANYONE", 960, 180, span(t, tT - .8, tT), { size: 30 });
    } };

  const TX = (x) => lerp(360, 1560, x);
  const S6 = { id: '3.39', out: { k: 'slide', lead: .5, dur: 1.1, dir: -1 },
    draw(ctx, t, s) {
      const tL = s.w('Lawmakers'), tB = s.w('binding next year');
      K.ground(ctx, t, { glow: [960, 460, 1000, .3], stars: 20 });
      const u = span(t, s.a - .3, s.a + .5); ctx.save(); ctx.globalAlpha *= u; ctx.fillStyle = rgba(STEEL.deep, .9); ctx.fillRect(TX(0), 560, TX(1) - TX(0), 6); ctx.restore();
      const a = span(t, s.a, s.a + .6), b = span(t, tL - .2, tL + .5);
      for (const [x, k, top, sub, col] of [[.2, a, 'TODAY', 'THE LABS CAN START', CYAN.core], [.8, b, '2027', 'LAWMAKERS CAN MAKE IT BINDING', GOLD.lit]]) { if (k <= 0) continue;
        K.halo(ctx, TX(x), 563, 90, .6 * k, GOLD.base, GOLD.core); ctx.fillStyle = rgba(GOLD.lit, k); ctx.beginPath(); ctx.arc(TX(x), 563, 16 * rise(k), 0, 7); ctx.fill();
        big(ctx, top, TX(x), 480, 72, k, { align: 'center' }); caps(ctx, sub, TX(x), 640, k, { size: 24, col, align: 'center' }); }
      void tB;
    } };

  const S7 = { id: '3.40', out: { k: 'iris', lead: .4, dur: 1.1, c: [360 + 35, 380 + 170 - 15, 40] },
    draw(ctx, t, s) {
      const tC = s.w('a candidate'), tTe = s.w('you have a test'), tW = s.w('a waiting period'), tO = s.w('outside inspector'), tP = s.w('pull the brake');
      K.ground(ctx, t, { glow: [960, 460, 1000, .3], stars: 20 });
      const z = push(t, s, .04); ctx.save(); zoomAt(ctx, z, 900, 500);
      K.checklist(ctx, t, { u: span(t, tTe - .6, tTe + .2), x: 360, y: 400, items: [{ txt: 'A waiting period?', k: span(t, tW + .4, tW + .9) }, { txt: 'An outside inspector who can pull the brake?', k: span(t, tP + .2, tP + .7) }] });
      ctx.restore();
      lab(ctx, 'WHEN A CANDIDATE TALKS ABOUT A.I.', 960, 200, span(t, tC - .2, tC + .4), { size: 24, col: INK.sub });
      lab(ctx, 'YOUR TEST', 960, 250, span(t, tTe - .2, tTe + .4), { size: 30 });
      void tO;
    } };

  return [S1, SK3, S1e, S2, S3, S4, S5, S6, S7];
}
