// Film 103 · c01 HOOK (H.01–H.14).
// S1 'H.01' THE LEITBILD (thumbnail A): the gold arm of light draws a bigger arm, you tiny below. Frame 0 = the thumbnail (AI NOW BUILDS AI);
//    the calendar sheet END OF 2028 drops on "the end of twenty twenty-eight"          carrier: PORTAL into the calendar sheet →
// S2 'H.02' THE STREET 2028: your house, your door lit; SAME HOME · SAME STREET · SAME JOB on the words      carrier: PORTAL into the sky →
// S3 'H.03' THE PODIUM: people on equal blocks, a cyan disc rises one step higher · H.04 the odds bar slides in: just past 50 %
//                                                                     carrier: IRIS out of the gold mark of the odds bar →
// S4 'H.05' the question · H.06 the instrument: the needle swings and settles: MEASURED       carrier: IRIS out of the dial's hub →
// S5 'H.07' THE LOOP: the ring draws, nodes MODEL → HELPS BUILD → NEXT MODEL · H.08 amber hands hold it: NOT ON ITS OWN · NOT YET ·
//    H.09 the ring speeds up, a small dial beside it runs past 2×             carrier: PULL: the loop shrinks into the real mark of S6 →
// S6 'H.10' THE TIME LINE: EXPECTED (dashed, late) vs the real mark (earlier): SOONER · WITH WEAKER MACHINES   carrier: IRIS from the mark →
// S7 'H.11' THE LEITBILD ALIVE: the drawn arm moves and draws a third arm: AI NOW BUILDS AI     carrier: PORTAL into the third arm →
// S8 'H.12' THE CABINET MODEL 7 · H.13 THE LAB'S STRONGEST A.I. · H.14 stamp NOT FOR RELEASE · INTERNAL ONLY
// Hand-over to c02 (1.01): PORTAL into the cabinet's plate → the door wall (its plate MODEL 4).
import * as K from '../lib/f103_kit.mjs';
const { W, H, P, rgba, clamp, lerp, span, sineIO, quartIO, rise, big, caps, GOLD, CYAN, AMBER, INK } = K;
const { sayLine, lab, env, push, zoomAt, zr, gstamp } = K;

export const C01_PLATE = [790, 162, 340, 191];   // the MODEL 7 plate region of S8 (the seam into c02)

export default async function c01(Tm, R) {
  // ================================================================ S1 THE LEITBILD
  const SHEET = [1110, 470, 250, 280];
  const S1 = { id: 'H.01', out: { k: 'portal', lead: .6, dur: 1.5, ease: sineIO, win: [SHEET[0] - 20, SHEET[1] + 50, 290, 163] },
    draw(ctx, t, s) {
      const tE = s.w('the end of twenty'), tS = s.w('superhuman');
      const z = 1 + .05 * sineIO(span(t, -.2, s.b + .3));
      ctx.save(); zoomAt(ctx, z, 960, 700);
      K.leitbild(ctx, t, { cam: { x: K.drift(t, 8, 1), y: K.drift(t, 4, 3) }, draw: .62 + .38 * sineIO(span(t, .2, tE + .8)), you: 1, stars: 1 });
      ctx.restore();
      const th = 1 - span(t, .5, 1.1);                // frame 0 = the thumbnail type, sinking as the voice starts
      if (th > 0) K.maskLine(ctx, [['AI NOW', 0]], W / 2, 190, 132, rise(th), { serif: false, weight: 600, glow: true, align: 'center' }), K.maskLine(ctx, [['BUILDS AI', .95]], W / 2, 320, 132, rise(th), { serif: false, weight: 600, glow: true, align: 'center' });
      lab(ctx, 'SUPERHUMAN A.I.', 760, 240, env(t, tS, s.b + 1, .5) , { size: 30, col: GOLD.lit });
      K.calSheet(ctx, t, SHEET[0], SHEET[1], SHEET[2], span(t, tE - .2, tE + .7), { top: 'END OF', big: '2028' });
    } };

  // ================================================================ S2 THE STREET 2028
  const S2 = { id: 'H.02', out: { k: 'portal', lead: .45, dur: 1.1, win: [700, 150, 520, 293] },
    draw(ctx, t, s) {
      const tH = s.w('Same home'), tS = s.w('Same street'), tJ = s.w('same job');
      const z = push(t, s, .06);
      ctx.save(); zoomAt(ctx, z, 900, 620);
      K.street2050(ctx, t, { cam: { x: K.drift(t, 8, 2) - 24 * span(t, s.a, s.b), y: K.drift(t, 3, 6) }, people: 1, yours: span(t, tH - .2, tH + .5), machine: 0, helpers: 0 });
      ctx.restore();
      K.calSheet(ctx, t, 1500, 120, 150, 1 - span(t, s.a + .2, s.a + .9), { top: 'END OF', big: '2028' });
      const out = 1 - span(t, s.b - .5, s.b - .1);
      sayLine(ctx, t, [['Same', tH], ['home.', tH + .2, .95]], 120, 300, 88, { out });
      sayLine(ctx, t, [['Same', tS], ['street.', tS + .2]], 120, 410, 88, { out });
      sayLine(ctx, t, [['Maybe', tJ - .5], ['the', tJ - .2], ['same', tJ], ['job.', tJ + .2]], 120, 520, 88, { out });
      lab(ctx, '2028', 960, 140, env(t, s.a + .2, s.b, .6), { size: 30 });
    } };

  // ================================================================ S3 THE PODIUM · THE ODDS
  const OB = { x: 460, y: 660, w: 1000, v: .56 };
  const S3 = { id: 'H.03', out: { k: 'iris', lead: .4, dur: 1.0, c: [OB.x + OB.w * OB.v, OB.y + 17, 30] },
    draw(ctx, t, s) {
      const tM = s.w('the best mind'), tP = s.w('no longer'), t4 = s.r('H.04'), tO = s.w('more likely');
      K.ground(ctx, t, { glow: [1380, 520, 900, .35], stars: 40 });
      const up = sineIO(span(t, t4 - .3, t4 + .6));
      ctx.save(); ctx.translate(0, -230 * up); const sc = 1 - .25 * up; zoomAt(ctx, sc, 960, 700);
      K.podium(ctx, t, { u: span(t, s.a - .3, s.a + .6), disc: span(t, tP - .3, tP + 1.2), y: 780 });
      ctx.restore();
      lab(ctx, 'BEST AT MOST THINKING WORK', 1380, 330 - 200 * up, env(t, tM, s.b + 1, .5) * (1 - up), { size: 26, col: CYAN.body });
      K.oddsBar(ctx, t, { u: span(t, t4 - .2, t4 + .5), ...OB, v: lerp(.02, OB.v, sineIO(span(t, t4, tO + .8))) });
      lab(ctx, 'BETTER THAN EVEN · BY END OF 2028', 960, 800, span(t, tO - .1, tO + .5), { size: 28 });
      lab(ctx, "THE LAB'S OWN ESTIMATE", 960, 840, span(t, tO + .3, tO + .9), { size: 18, col: INK.sub });
    } };

  // ================================================================ S4 THE QUESTION · MEASURED
  const DIAL = [960, 700, 300];
  const S4 = { id: 'H.05', out: { k: 'iris', lead: .4, dur: 1.0, c: [DIAL[0], DIAL[1], 26] },
    draw(ctx, t, s) {
      const t6 = s.r('H.06'), tMe = s.w('measurement');
      K.ground(ctx, t, { glow: [960, 600, 900, .4], stars: 50 });
      const qOut = sineIO(span(t, t6 - .2, t6 + .5));
      K.question(ctx, 'So should you believe them?', W / 2, lerp(480, 230, qOut), lerp(96, 64, qOut), span(t, s.a - .1, s.a + .5), { warm: 'believe' });
      const v = 1 + 1.15 * sineIO(span(t, tMe - .4, tMe + .9)) + .25 * Math.sin(span(t, tMe - .4, tMe + 1.5) * Math.PI * 2) * (1 - span(t, tMe + .6, tMe + 1.6));
      K.speedDial(ctx, DIAL[0], DIAL[1], DIAL[2], t, { u: span(t, t6 - .2, t6 + .5), v });
      gstamp(ctx, 'MEASURED', 960, 790, span(t, tMe + .5, tMe + .9), { size: 38 });
    } };

  // ================================================================ S5 THE LOOP
  const LP = [960, 500, 250];
  let spin = 0;
  const S5 = { id: 'H.07', out: { k: 'pull', lead: .45, dur: 1.1, win: [1060, 440, 240, 135], fadeFrom: .4 },
    draw(ctx, t, s) {
      const tL = s.w('the loop'), tH = s.w('helping to build'), t8 = s.r('H.08'), t9 = s.r('H.09'), tD = s.w('more than double');
      K.ground(ctx, t, { glow: [960, 500, 900, .35], stars: 40 });
      const sp = .25 + .55 * sineIO(span(t, tD - .3, tD + 1.5));                       // speed of the ring: doubles on "more than double"
      const ang = (t - s.a) * .25 + .55 * Math.max(0, t - tD) - .55 * Math.max(0, t - tD - 1.5) * 0;   // integral of sp (monotone)
      const dx = -260 * sineIO(span(t, t9 - .2, t9 + .7));
      K.loop(ctx, LP[0] + dx, LP[1], LP[2], t, { u: sineIO(span(t, tL - .3, tL + 1.2)), spin: ang + .05 * Math.sin(t), nodes: span(t, tH - .6, tH + 1.4), hands: span(t, t8 - .1, t8 + .7), speed: sp });
      lab(ctx, 'A.I. HELPING TO BUILD THE NEXT A.I.', LP[0] + dx, 840, env(t, tH, t8, .5), { size: 26, col: CYAN.body });
      lab(ctx, 'NOT ON ITS OWN · NOT YET', LP[0] + dx, 175, env(t, t8 + .1, s.b + 1, .4), { size: 26, col: AMBER.lit });
      const du = span(t, t9 - .1, t9 + .6);
      K.speedDial(ctx, 1500, 600, 190, t, { u: du, v: 1 + 1.2 * sineIO(span(t, tD - .2, tD + 1.2)) });
      lab(ctx, 'MORE THAN DOUBLE THE OLD SPEED', 1500, 690, span(t, tD + .3, tD + .9), { size: 22 });
      void spin;
    } };

  // ================================================================ S6 SOONER
  const TX = (yr) => lerp(260, 1660, (yr - 2025) / 3);
  const MARK = [TX(2025.8), 520];
  const S6 = { id: 'H.10', out: { k: 'iris', lead: .5, dur: 1.4, c: [MARK[0], MARK[1], 24] },
    draw(ctx, t, s) {
      const tS = s.w('sooner'), tW = s.w('weaker machines'), tE = s.w('expected');
      K.ground(ctx, t, { glow: [MARK[0], 520, 800, .35], stars: 40 });
      const u = span(t, s.a - .4, s.a + .5);
      ctx.save(); ctx.globalAlpha *= u;
      ctx.fillStyle = rgba(K.STEEL.deep, .9); ctx.fillRect(260, 600, 1400, 6);
      for (const yr of [2025, 2026, 2027, 2028]) { ctx.fillStyle = rgba(P.cream, .6); ctx.fillRect(TX(yr) - 1, 586, 2, 34); caps(ctx, String(yr), TX(yr), 660, 1, { size: 22, col: INK.sub, align: 'center' }); }
      ctx.restore();
      // the expected mark: dashed, later
      const ex = TX(2027.2), ek = span(t, s.a + .1, s.a + .7);
      if (ek > 0) { ctx.save(); ctx.globalAlpha *= ek; ctx.setLineDash([10, 9]); ctx.lineDashOffset = -t * 12; ctx.strokeStyle = rgba(INK.sub, .9); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(ex, 520, 24, 0, 6.28); ctx.stroke(); ctx.beginPath(); ctx.moveTo(ex, 548); ctx.lineTo(ex, 600); ctx.stroke(); ctx.restore();
        lab(ctx, 'EXPECTED', ex, 470, ek, { size: 20, col: INK.sub }); }
      // the real mark arrives earlier (slides left from the expected one)
      const rk = span(t, tS - .3, tS + .9), rx = lerp(ex, MARK[0], sineIO(rk));
      if (rk > 0) { K.halo(ctx, rx, 520, 110, .7 * rk, GOLD.base, GOLD.core); ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(rx, 520, 22, 0, 7); ctx.fill(); ctx.fillStyle = rgba(GOLD.lit, .7); ctx.fillRect(rx - 1.5, 542, 3, 58);
        lab(ctx, 'IT HAPPENED', rx, 470, span(rk, .6, 1), { size: 20 }); }
      if (rk > .5) { ctx.save(); ctx.strokeStyle = rgba(GOLD.lit, .7); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(ex - 34, 400); ctx.lineTo(MARK[0] + 34, 400); ctx.stroke(); ctx.beginPath(); ctx.moveTo(MARK[0] + 50, 388); ctx.lineTo(MARK[0] + 34, 400); ctx.lineTo(MARK[0] + 50, 412); ctx.stroke(); ctx.restore(); }
      sayLine(ctx, t, [['Sooner.', tS, .95]], W / 2, 270, 92, { align: 'center' });
      lab(ctx, 'WITH WEAKER MACHINES THAN THE LAB EXPECTED', W / 2, 340, span(t, tW - .1, tW + .5), { size: 24 });
      void tE;
    } };

  // ================================================================ S7 THE LEITBILD ALIVE
  const S7 = { id: 'H.11', out: { k: 'portal', lead: .45, dur: 1.15, win: [1050, 560, 300, 169] },
    draw(ctx, t, s) {
      const tF = s.w('the future'), tI = s.w('helps build itself');
      const z = 1.06 - .05 * sineIO(span(t, s.a - .4, s.b));
      ctx.save(); zoomAt(ctx, z, 960, 700);
      K.leitbild(ctx, t, { cam: { x: K.drift(t, 8, 1), y: K.drift(t, 4, 3) }, draw: 1, alive: span(t, s.a, tI + .5), third: sineIO(span(t, tI - .4, s.b + .3)), you: 1, stars: 1 });
      ctx.restore();
      ctx.save(); ctx.globalAlpha *= span(t, tF - .2, tF + .6); K.maskLine(ctx, [['AI NOW', 0]], W / 2, 190, 120, rise(span(t, tF - .2, tF + .6)), { serif: false, weight: 600, glow: true, align: 'center' }); ctx.restore();
      K.maskLine(ctx, [['BUILDS AI', .95]], W / 2, 310, 120, rise(span(t, tI - .2, tI + .6)), { serif: false, weight: 600, glow: true, align: 'center' });
    } };

  // ================================================================ S8 THE CABINET MODEL 7
  const CB = [810, 250, 300, 560];
  const S8 = { id: 'H.12', out: { k: 'portal', lead: .45, dur: 1.15, win: C01_PLATE },
    draw(ctx, t, s) {
      const tN = s.w('plain name'), tM = s.w('Model Seven'), t13 = s.r('H.13'), t14 = s.r('H.14'), tR = s.w('release');
      K.ground(ctx, t, { glow: [960, 480, 1000, .45], stars: 30 });
      const z = push(t, s, .07);
      ctx.save(); zoomAt(ctx, z, 960, 520);
      // a row of dim cabinets, the middle one tall and lit
      for (const dx of [-560, -330, 330, 560]) K.cabinet(ctx, CB[0] + dx + 60, CB[1] + 160, 180, 400, t + dx, { lit: .15, ring: 0, u: span(t, s.a - .3, s.a + .4) });
      K.cabinet(ctx, CB[0], CB[1], CB[2], CB[3], t, { u: span(t, s.a - .3, s.a + .4), lit: .5 + .5 * span(t, tM - .2, tM + .6), plate: span(t, tM - .2, tM + .2) > 0 ? 'MODEL 7' : ' ' });
      ctx.restore();
      lab(ctx, 'A PLAIN NAME', 960, 130, env(t, tN, tM, .4), { size: 22, col: INK.sub });
      K.panel(ctx, 1290, 370, 380, 320, env(t, t13 - .2, s.b + 1, .4), { fa: .8 });
      lab(ctx, "THE LAB'S STRONGEST A.I.", 1480, 420, env(t, t13, s.b + 1, .4), { size: 26, col: CYAN.core, align: 'center' });
      gstamp(ctx, 'NOT FOR RELEASE', 1480, 560, span(t, Math.min(t14, tR) - .1, Math.min(t14, tR) + .35), { size: 36, rot: -.08 });
      lab(ctx, 'INTERNAL ONLY', 1480, 640, span(t, t14 + .5, t14 + 1), { size: 22, col: GOLD.lit });
    } };

  return [S1, S2, S3, S4, S5, S6, S7, S8];
}
