// Film 103 · c02 ACT 1a "What does that work look like?" (1.01–1.10 + clip K1, both variants).
// S1 '1.01' THE DOOR: one closed door, plate MODEL 4 (what outsiders knew) · 1.02 the wall opens: rooms 5 · 6 · 7, room 7 lights: AT WORK
//                                                                      carrier: PORTAL into room 7 →
// S2 '1.03' THE LAB AT NIGHT: agents at screens (A LARGE SHARE OF THE RESEARCH · OFTEN WITH LIMITED SUPERVISION) · 1.04 a person circles
//    one idea (PEOPLE: IDEAS) · 1.05 code runs, flasks bubble (MACHINES: CODE · EXPERIMENTS) · 1.06 dropped notes fly back onto the board
//                                                                      carrier: SLIDE (the board's light sweeps on) →
// S3 '1.07' START TO FINISH: a part travels from the design into the running machine, no hand · 1.08 RARE · BUT REAL
//                                                                      carrier: IRIS out of the machine's lit socket →
// S4 'K1i' name card JARED KAPLAN (slot variant)  → K1 clip (openFn) → PULL back into S6
// S4e 'K1e' quote card (ERSATZ variant): the risk update's own words, complements to humans
// S6 '1.09' THE CREW: fast cyan builders on a ring, a person holds the plan: NOT FROM SCRATCH · 1.10 FAST BUILDERS · HUMAN PLANS
// Hand-over to c03 (1.11): IRIS out of the ring's growing tip.
import * as K from '../lib/f103_kit.mjs';
import { clipShot, openFn } from './clips103.mjs';
const { W, P, rgba, clamp, lerp, span, sineIO, rise, caps, GOLD, CYAN, AMBER, INK } = K;
const { lab, env, push, zoomAt, gstamp } = K;

export default async function c02(Tm, R) {
  // ================================================================ S1 THE DOOR
  const ROOM7 = [1520, 270, 280, 158];
  const S1 = { id: '1.01', out: { k: 'portal', lead: .45, dur: 1.15, win: ROOM7 },
    draw(ctx, t, s) {
      const tF = s.w('Model Four'), t2 = s.r('1.02'), tW = s.w('already at work');
      const z = push(t, s, .05);
      ctx.save(); zoomAt(ctx, z, 1100, 560);
      K.ground(ctx, t, { glow: [1300, 420, 1000, .3], stars: 20 });
      K.doorWall(ctx, t, { plate: span(t, tF - .3, tF) > 0 ? 'MODEL 4' : null, cut: span(t, t2 - .6, t2 + .8), lit: [.25, .3, .3 + .7 * span(t, tW - .2, tW + .6)] });
      ctx.restore();
      lab(ctx, 'EARLIER THIS MONTH', 420, 230, env(t, s.a, s.b + 1, .4), { size: 22, col: INK.sub });
      lab(ctx, 'AT WORK · FOR WEEKS', 1650, 800, span(t, tW, tW + .5), { size: 24, col: CYAN.core });
    } };

  // ================================================================ S2 THE LAB AT NIGHT
  const S2 = { id: '1.03', out: { k: 'slide', lead: .5, dur: 1.1, dir: -1 },
    draw(ctx, t, s) {
      const tL = s.w('large share'), tS = s.w('limited supervision'), t4 = s.r('1.04'), t5 = s.r('1.05'), tR = s.w('run the experiments'), t6 = s.r('1.06'), tD = s.w('dropped');
      const cam = { x: K.drift(t, 10, 2) + 80 * sineIO(span(t, t4 - .5, t4 + 1)) - 80 * sineIO(span(t, t5 - .4, t5 + .8)) + 80 * sineIO(span(t, t6 - .4, t6 + .8)), y: K.drift(t, 4, 5), z: 1.02 + .03 * Math.sin(t * .2) };
      K.screenLab(ctx, t, { cam, agents: span(t, s.a - .4, s.a + 1.4), board: span(t, t4 - .6, t4), circle: span(t, t4 + .1, t4 + 1.1), code: span(t, t5 - .2, t5 + .8), flasks: span(t, tR - .3, tR + .6), notes: span(t, tD - .4, tD + 2.2) });
      lab(ctx, 'A LARGE SHARE OF THE RESEARCH', 1300, 220, env(t, tL - .1, t4, .5), { size: 26, col: CYAN.core });
      lab(ctx, 'OFTEN WITH LIMITED SUPERVISION', 1300, 262, env(t, tS - .1, t4, .5), { size: 20, col: CYAN.body });
      lab(ctx, 'PEOPLE: IDEAS', 350, 220, env(t, t4, s.b + 1, .4), { size: 26, col: AMBER.lit });
      lab(ctx, 'MACHINES: CODE · EXPERIMENTS', 1300, 220, env(t, t5, s.b + 1, .4), { size: 26, col: CYAN.core });
      lab(ctx, 'IDEAS ONCE DROPPED, NOW TESTED', 350, 650, span(t, tD + .6, tD + 1.2), { size: 20, col: GOLD.lit });
    } };

  // ================================================================ S3 START TO FINISH
  const SOCK = [1530, 560, 60];
  const S3 = { id: '1.07', out: { k: 'iris', lead: .4, dur: 1.0, c: SOCK },
    draw(ctx, t, s) {
      const tO = s.w('on its own'), tSF = s.w('start to finish'), tU = s.w('straight into use'), t8 = s.r('1.08'), tRe = s.w('But real');
      K.ground(ctx, t, { glow: [1530, 520, 900, .35], stars: 30 });
      const z = push(t, s, .05); ctx.save(); zoomAt(ctx, z, 960, 520);
      K.partTravel(ctx, t, sineIO(span(t, tO - .2, tU + .6)));
      ctx.restore();
      lab(ctx, 'NO HAND', 960, 250, env(t, tO, t8, .4), { size: 22, col: INK.sub });
      lab(ctx, 'START TO FINISH', 490, 720, span(t, tSF - .1, tSF + .5), { size: 26, col: CYAN.core });
      lab(ctx, 'STRAIGHT INTO USE', 1530, 860 - 30, span(t, tU - .1, tU + .5), { size: 26, col: CYAN.core });
      K.sayLine(ctx, t, [['Rare.', t8], ['But', tRe], ['real.', tRe + .2, .95]], W / 2, 200, 84, { align: 'center' });
    } };

  // ================================================================ S4 K1 lead-in: the name card (slot variant)
  const S4 = { id: 'K1i', out: { k: 'fn', lead: .1, dur: .9, fn: openFn([720, 380, 480]) },
    draw(ctx, t, s) {
      const tZ = s.w('Zurich');
      K.ground(ctx, t, { glow: [960, 480, 1000, .4], stars: 30 });
      K.nameC(ctx, 'Jared Kaplan', "CHIEF SCIENCE OFFICER, ANTHROPIC", W / 2, 470, span(t, s.w('Jared') - .2, s.w('Jared') + .6), { sub: 'TALK AT ETH ZURICH' });
      // the frame the clip opens from (a 16:9 screen, breathing)
      const fu = span(t, tZ - .6, tZ + .2); if (fu > 0) { ctx.save(); ctx.globalAlpha *= fu; ctx.strokeStyle = rgba(P.cream, .6); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.roundRect(720, 380 + 150, 480, 270 - 150, 10); ctx.stroke(); ctx.restore(); }
    } };
  const SK1 = clipShot(Tm, R, 'K1', '1.09', { into: [1000, 260, 400] });

  // ================================================================ S4e the ERSATZ variant: the lab's own words
  const S4e = { id: 'K1e', out: { k: 'iris', lead: .4, dur: 1.0, c: [960, 330, 40] },
    draw(ctx, t, s) {
      const tC = s.w('complements to humans'), tS = s.w('speed things up');
      K.ground(ctx, t, { glow: [960, 420, 1000, .4], stars: 30 });
      K.qcard(ctx, t, { x: W / 2, y: 380, w: 1300, size: 60, u: span(t, s.a, tC + 1.6), quote: '…as complements to humans, they are capable of accelerating progress significantly.', name: "THE LAB'S OWN WORDS", src: 'ANTHROPIC · RISK UPDATE · DEC 2026', warm: ['complements', 'significantly'] });
      void tS;
    } };

  // ================================================================ S6 THE CREW
  const S6 = { id: '1.09', out: { k: 'iris', lead: .4, dur: 1.0, c: [1180, 270, 70] },
    draw(ctx, t, s) {
      const tS = s.w('from scratch'), tC = s.w('a crew'), tP = s.w('human plans'), t10 = s.r('1.10');
      K.ground(ctx, t, { glow: [1180, 470, 900, .35], stars: 20 });
      const z = push(t, s, .05); ctx.save(); zoomAt(ctx, z, 960, 560);
      K.crew(ctx, t, { u: span(t, s.a - .4, s.a + .4), build: .2 + .78 * sineIO(span(t, s.a, s.b + .4)), plan: span(t, tP - .8, tP + .2) * 0 + 1 });
      ctx.restore();
      lab(ctx, 'NOT FROM SCRATCH', 1180, 180, env(t, tS - .1, t10, .4), { size: 26, col: GOLD.lit });
      lab(ctx, 'FAST BUILDERS', 1180, 180, env(t, Math.max(tC, t10 - .3), s.b + 1, .4) * span(t, t10 - .3, t10), { size: 26, col: CYAN.core });
      lab(ctx, 'HUMAN PLANS', 560, 400, span(t, tP - .1, tP + .5), { size: 24, col: AMBER.lit });
    } };

  return [S1, S2, S3, S4, SK1, S4e, S6];
}
