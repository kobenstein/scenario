// Film 103 · c08 ACT 3b THE RACE and the THREE RULES (3.14–3.31; mid-roll 3 cuts between 3.17 and 3.18).
// S1 '3.14' THE RACE: lanes of labs; one brakes · 3.15 the others close in: NO LAB WAITS ALONE FOR LONG · 3.16 the MODEL 7 LEVEL line, a
//    rival reaches it: SOON, IF NOT ALREADY · 3.17 an empty referee chair: WHO CAN? out = CUT (mid-roll 3)
// S2 '3.18' THREE RULES: three levers on one wall: WAIT · INSPECT · REPORT · 3.19 each against a different failure
//                                                                       carrier: PORTAL into lever 1 →
// S3 '3.20' RULE 1 · A LEGAL WAITING PERIOD · 3.21 MODEL → hourglass → its successor         carrier: IRIS out of the hourglass' neck →
// S4 '3.22' THE REACTOR: control rods sink, the chain reaction calms: A CONTROL ROD          carrier: PULL into the counter card →
// S5 '3.23' 60–90 DAYS · 3.24 the lab's own small hourglass: AN EXPERIMENT · NOT FOR MODEL 7  carrier: SLIDE →
// S6 '3.25' THE TABLE: WAIT 1 · 2 · 3 MONTHS → THE LEAP ABOUT 3 · 6 · 9 MONTHS LATER          carrier: SLIDE →
// S7 '3.26' RULE 2 · THE GATE: an outside inspector raises a stop sign before a new model goes out   carrier: PORTAL into the sign →
// S8 '3.27' card MICROSOFT · 8 DEC 2026 · 3.28 a self-graded report card is crossed out      carrier: SLIDE →
// S9 '3.29' RULE 3 · THE SHOP WINDOW: in front what it sells, behind what it runs inside · 3.30 ANTHROPIC ASKS ALL LABS · 3.31 the store
//    room lights: DUTY BY LAW
// Hand-over to c09 (3.32): IRIS out of the store room's lamp.
import * as K from '../lib/f103_kit.mjs';
const { W, P, rgba, clamp, lerp, span, sineIO, expoOut, rise, caps, big, GOLD, CYAN, AMBER, INK, PAPER, NIGHT } = K;
const { lab, env, push, zoomAt, gstamp } = K;

export default async function c08(Tm, R) {
  const S1 = { id: '3.14', out: { k: 'cut' },
    draw(ctx, t, s) {
      const tT = s.w('the trap'), t15 = s.r('3.15'), t16 = s.r('3.16'), tR = s.w('one rival'), tA = s.w("hasn't already"), t17 = s.r('3.17'), tW = s.w('who can');
      K.ground(ctx, t, { glow: [1420, 480, 1000, .3], stars: 20 });
      const z = push(t, s, .04); ctx.save(); zoomAt(ctx, z, 1200, 520);
      K.raceTrack(ctx, t, { u: span(t, s.a - .3, s.a + .5), brake: span(t, s.a, s.a + 1), catch: span(t, t15 - .2, tR + 1.2), line: span(t, t16 - .3, t16 + .5), chair: span(t, t17 - .2, t17 + .7) });
      ctx.restore();
      lab(ctx, "THAT'S THE TRAP", 960, 180, env(t, tT - .2, t15, .4), { size: 30 });
      lab(ctx, 'NO LAB WAITS ALONE FOR LONG', 960, 180, env(t, t15, t16, .4), { size: 28 });
      lab(ctx, 'A RIVAL AT MODEL 7 LEVEL · SOON, IF NOT ALREADY', 960, 180, env(t, Math.max(t16, tR - .5), t17, .4), { size: 26, col: CYAN.core });
      K.question(ctx, 'If no single lab can slow down, who can?', 760, 210, 60, span(t, t17 - .1, t17 + .5));
      void tA; void tW;
    } };

  const S2 = { id: '3.18', pre: (R2, T) => R2['3.18'] - T.MR(3), out: { k: 'portal', lead: .45, dur: 1.15, win: [560 - 160, 760 - 300, 320, 180] },
    draw(ctx, t, s) {
      const tL = s.w('by law'), tT = s.w('three rules'), t19 = s.r('3.19'), tD = s.w('different failure');
      K.ground(ctx, t, { glow: [960, 460, 1000, .35], stars: 20 });
      const z = push(t, s, .05); ctx.save(); zoomAt(ctx, z, 560, 600);
      K.threeRules(ctx, t, { u: span(t, s.a - .3, s.a + 1.4), lit: [.3 + .7 * span(t, tT, tT + .5), .3 + .7 * span(t, tT + .3, tT + .8), .3 + .7 * span(t, tT + .6, tT + 1.1)], throw: [0, 0, 0] });
      ctx.restore();
      lab(ctx, 'ALL OF THEM TOGETHER · BY LAW', 960, 180, env(t, tL - .6, t19, .4), { size: 28 });
      lab(ctx, 'EACH AGAINST A DIFFERENT FAILURE', 960, 180, env(t, Math.min(t19, tD - .6), s.b + 1, .4), { size: 26 });
    } };

  const HG = [960, 470, 260];
  const S3 = { id: '3.20', out: { k: 'iris', lead: .4, dur: 1.0, c: [HG[0], HG[1], 30] },
    draw(ctx, t, s) {
      const t21 = s.r('3.21'), tS = s.w('its successor');
      K.ground(ctx, t, { glow: [960, 460, 1000, .3], stars: 20 });
      lab(ctx, 'RULE 1', 960, 180, span(t, s.a - .2, s.a + .3), { size: 22, col: INK.sub });
      K.big(ctx, 'A legal waiting period', 960, 270, 76, span(t, s.a, s.a + .6), { align: 'center' });
      const u = span(t, t21 - .3, t21 + .6);
      if (u > 0) { K.machine(ctx, 520, HG[1], 70, t, { think: .5, a: u }); lab(ctx, 'NEW MODEL', 520, 600, u, { size: 20, col: CYAN.body });
        K.hourglass(ctx, HG[0], HG[1], HG[2], t, { u, flow: span(t, t21, s.b + .5) });
        const su = span(t, tS - .3, tS + .5); K.machine(ctx, 1400, HG[1], 70, t, { think: .2, a: .35 + .65 * su }); lab(ctx, 'ITS SUCCESSOR', 1400, 600, su, { size: 20, col: CYAN.body });
        ctx.save(); ctx.strokeStyle = rgba(P.cream, .5 * u); ctx.lineWidth = 3; ctx.setLineDash([8, 8]); ctx.lineDashOffset = -t * 10; ctx.beginPath(); ctx.moveTo(610, HG[1]); ctx.lineTo(860, HG[1]); ctx.moveTo(1060, HG[1]); ctx.lineTo(1310, HG[1]); ctx.stroke(); ctx.restore();
        lab(ctx, 'WAIT BEFORE IT MAY WORK ON ITS SUCCESSOR', 960, 720, span(t, tS - .2, tS + .4), { size: 24 }); }
    } };

  const S4 = { id: '3.22', out: { k: 'pull', lead: .45, dur: 1.1, win: [760, 380, 400, 225] },
    draw(ctx, t, s) {
      const tC = s.w('control rod'), tR = s.w('under control');
      K.ground(ctx, t, { glow: [960, 500, 1000, .2], stars: 20 });
      const z = push(t, s, .05); ctx.save(); zoomAt(ctx, z, 960, 520);
      K.reactor(ctx, t, { u: span(t, s.a - .3, s.a + .5), rods: span(t, tC - .2, tR + 1.2) });
      ctx.restore();
      lab(ctx, 'AMODEI: "A CONTROL ROD"', 960, 150, span(t, tC - .1, tC + .4), { size: 28 });
      lab(ctx, 'LIKE THE RODS THAT KEEP A CHAIN REACTION UNDER CONTROL', 960, 830, span(t, tR - .4, tR + .2), { size: 20, col: INK.sub });
    } };

  const S5 = { id: '3.23', out: { k: 'slide', lead: .5, dur: 1.1, dir: -1 },
    draw(ctx, t, s) {
      const t24 = s.r('3.24'), tE = s.w('an experiment'), tM = s.w('apply to Model');
      K.ground(ctx, t, { glow: [960, 460, 1000, .3], stars: 20 });
      const mv = sineIO(span(t, t24 - .4, t24 + .5));
      K.halo(ctx, lerp(960, 560, mv), 480, 400, .3, GOLD.base, GOLD.lit);
      ctx.save(); zoomAt(ctx, lerp(1, .6, mv), 560, 480);
      big(ctx, [['60–90', .95]], lerp(960, 560, mv), 520, 220, span(t, s.a - .2, s.a + .6), { align: 'center' });
      ctx.restore();
      lab(ctx, 'DAYS · HIS SUGGESTION', lerp(960, 560, mv), lerp(620, 580, mv), span(t, s.a + .3, s.a + .8), { size: 28 });
      const hu = span(t, t24 - .2, t24 + .6);
      if (hu > 0) { K.hourglass(ctx, 1400, 480, 130, t, { u: hu, flow: span(t, t24, t24 + 3) });
        lab(ctx, "THE LAB'S OWN WAIT · MUCH SHORTER", 1400, 640, hu, { size: 22 });
        lab(ctx, 'STILL AN EXPERIMENT', 1400, 690, span(t, tE - .2, tE + .4), { size: 20, col: INK.sub });
        gstamp(ctx, 'NOT FOR MODEL 7', 1400, 300, span(t, tM - .2, tM + .3), { size: 30 }); }
    } };

  const S6 = { id: '3.25', out: { k: 'slide', lead: .5, dur: 1.1, dir: -1 },
    draw(ctx, t, s) {
      const tM = s.w('each month'), tT = s.w('three months');
      K.ground(ctx, t, { glow: [960, 460, 1000, .3], stars: 20 });
      const z = push(t, s, .04); ctx.save(); zoomAt(ctx, z, 900, 520);
      K.waitTable(ctx, t, { u: span(t, s.a - .3, s.a + .5), rows: span(t, Math.min(tM - .3, s.a + .4), tT + 1.5) });
      ctx.restore();
    } };

  const SIGN = [980, 470];
  const S7 = { id: '3.26', out: { k: 'portal', lead: .45, dur: 1.1, win: [SIGN[0] - 120, SIGN[1] - 68, 240, 135] },
    draw(ctx, t, s) {
      const tI = s.w('outside inspectors'), tH = s.w('halt a dangerous'), tO = s.w('goes out');
      K.ground(ctx, t, { glow: [1000, 460, 1000, .3], stars: 20 });
      const z = push(t, s, .05); ctx.save(); zoomAt(ctx, z, 960, 560);
      K.gate(ctx, t, { u: span(t, s.a - .3, s.a + .5), box: span(t, s.a, tO + .4), sign: span(t, tH - .3, tH + .4) });
      ctx.restore();
      lab(ctx, 'RULE 2', 960, 150, span(t, s.a - .2, s.a + .3), { size: 22, col: INK.sub });
      lab(ctx, 'AN OUTSIDE INSPECTOR WHO CAN HALT A DANGEROUS MODEL', 960, 195, span(t, tI - .1, tI + .5), { size: 24 });
    } };

  const S8 = { id: '3.27', out: { k: 'slide', lead: .5, dur: 1.1, dir: -1 },
    draw(ctx, t, s) {
      const tC = s.w('asks Congress'), tP = s.w('that power'), tN = s.w('middle of next year'), t28 = s.r('3.28'), tG = s.w('grading their own');
      K.ground(ctx, t, { glow: [960, 460, 1000, .3], stars: 20 });
      const mv = sineIO(span(t, t28 - .4, t28 + .5));
      ctx.save(); ctx.translate(-420 * mv, 0); zoomAt(ctx, 1 - .3 * mv, 960, 460);
      K.panel(ctx, 460, 260, 1000, 400, span(t, s.a - .3, s.a + .4), { fa: .85 });
      caps(ctx, 'MICROSOFT · 8 DEC 2026', 960, 330, span(t, s.a, s.a + .5), { size: 22, col: INK.sub, align: 'center' });
      big(ctx, 'Asks Congress for', 960, 430, 60, span(t, tC - .2, tC + .5), { align: 'center' });
      big(ctx, [['government testers', .9]], 960, 510, 60, span(t, tC + .3, tC + 1), { align: 'center' });
      caps(ctx, 'WITH THAT POWER · BY MID-2027', 960, 590, span(t, Math.min(tP, tN) - .1, Math.min(tP, tN) + .4), { size: 24, col: GOLD.lit, align: 'center' });
      ctx.restore();
      const ru = span(t, t28 - .2, t28 + .5);
      if (ru > 0) { K.sheet(ctx, 1380, 720, ru, { w: 320, h: 400, title: 'SELF-GRADED', lines: 6, rot: .04 });
        ctx.save(); ctx.globalAlpha *= ru; T2(ctx, 'A+', 1380, 560); ctx.restore();
        const xk = span(t, tG - .2, tG + .5); if (xk > 0) { ctx.save(); ctx.strokeStyle = AMBER.lit; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(1220, 360); ctx.lineTo(lerp(1220, 1540, xk), lerp(360, 700, xk)); ctx.stroke(); ctx.restore(); }
        lab(ctx, 'NO GRADING YOUR OWN HOMEWORK', 1380, 800, span(t, tG, tG + .5), { size: 24 }); }
    } };
  const T2 = (ctx, s2, x, y) => K.T(ctx, s2, x, y, { size: 110, serif: true, col: PAPER.ink, align: 'center' });

  const S9 = { id: '3.29', out: { k: 'iris', lead: .4, dur: 1.0, c: [1340, 340, 30] },
    draw(ctx, t, s) {
      const tS = s.w('not just what it sells'), t30 = s.r('3.30'), t31 = s.r('3.31'), tD = s.w('a duty'), tG = s.w('the public can see');
      K.ground(ctx, t, { glow: [960, 460, 1000, .25], stars: 10 });
      const z = push(t, s, .05); ctx.save(); zoomAt(ctx, z, 1100, 520);
      K.shopWindow(ctx, t, { u: span(t, s.a - .3, s.a + .5), back: span(t, tD - .3, tD + .8), duty: span(t, tD + .2, tD + .7) });
      ctx.restore();
      lab(ctx, 'RULE 3 · EVERY LAB REPORTS ON THE RISKS OF WHAT IT RUNS INSIDE', 960, 150, env(t, s.a, t30, .4), { size: 22 });
      lab(ctx, 'ANTHROPIC NOW ASKS ALL LABS TO DO THAT', 960, 150, env(t, t30, t31, .4), { size: 24 });
      lab(ctx, 'A LAW WOULD MAKE IT A DUTY', 960, 150, env(t, t31, s.b + 1, .4), { size: 26 });
      lab(ctx, "CLOSING THE GAP: WHAT'S BUILT · WHAT THE PUBLIC CAN SEE", 960, 860 - 20, span(t, tG - .6, tG), { size: 18, col: INK.sub });
      void tS;
    } };

  return [S1, S2, S3, S4, S5, S6, S7, S8, S9];
}
