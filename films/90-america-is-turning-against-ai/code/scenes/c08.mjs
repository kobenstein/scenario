// Film 90 · c08 (B3) · 5.01-5.12: Piqua → your own town → one town is not enough → the ladder town · state (· Washington in c09).
// S1 '5.01' (hard cut MR 3 on the lever's gold pivot at 960, 520) PIQUA, OHIO: the pivot IS the town's dot, Ohio draws round it
//    carrier: IRIS out of the gold dot →
// S2 '5.02' the city commission: three upright silhouettes sign under three lamps · the plan META DATA CENTER is stamped APPROVED, NOV 2025 ·
//    5.03 NOV 3, 2026: CAP PASSED, the three walk out of the light, their name labels are struck, the chairs stand empty (wow)
//    carrier: PULL (the empty room shrinks into the lit door of the polling station, far away) →
// S3 '5.04' ANCHOR your own town (K.town): you walk the path · 5.05 three signs light along it (A SIGNATURE · A COUNCIL MEETING · A VOTE),
//    PROTECTS YOUR power · water · land, the data center's power lines draw back
//    carrier: PULL (the whole town shrinks into one gold dot) →
// S4 '5.06' the ladder world (lib/f90_b3 ladderScene): one town among many → Trenton sued → TOWN · STATE · WASHINGTON → 99 TO 1 → your state's
//    own rules → New York, 3 days → the call to the state legislator. c09 continues the SAME drawing from 5.13 (out: cut, pixel-identical).
import * as K from '../lib/f90_kit.mjs';
import { ohio, council, signPlate, ladderScene, sayLine } from '../lib/f90_b3.mjs';
const { W, H, P, rgba, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, back, big, caps, GOLD, STEEL, INK } = K;

const PIV = [960, 520];
// the town camera of S3 and the screen rect of its door (for the pull of S2)
const camS3 = (t, a) => ({ z: 1.02 + .07 * sineIO(span(t, a - 1, a + 11)), x: K.drift(t, 5, 2), y: 100, fx: 1175, fy: 760 });
function doorRect(c, door) {
  const dw = 46 + door * 10, dX = 1175 - dw / 2, dY = 830 - 84, p = K.viewPt(c, 1, dX, dY), q = K.viewPt(c, 1, dX + dw, 830);
  const h = (q[1] - p[1]) * 2.2, w = h * 16 / 9, cx = (p[0] + q[0]) / 2, cy = (p[1] + q[1]) / 2; return [cx - w / 2, cy - h / 2, w, h];
}

export default async function c08(Tm, R) {
  // ================================================================ S1 Piqua
  const S1 = { id: '5.01', pre: .4, out: { k: 'iris', lead: .35, dur: 1.05, c: (t) => { const z = S1.z(t); return [PIV[0], PIV[1], 13 * z]; }, pushA: .5 },
    z: (t) => 1 + .05 * sineIO(span(t, R['5.01'] - .4, R['5.02'] + .5)) + .012 * (t - R['5.01'] + .4),   // linear push from frame 1: no still frames after the MR-3 cut
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [960 + 40 * Math.sin(t * .7), 500, 900 + 60 * Math.sin(t * 1.1), .45] });
      const z = S1.z(t);
      K.halo(ctx, PIV[0], PIV[1], 110 + 40 * Math.sin((t - R['5.01']) * 3.2), .3, P.halo0, GOLD.core);   // the dot breathes (alive from the MR-3 cut on)
      ctx.save(); ctx.translate(PIV[0], PIV[1]); ctx.scale(z, z); ctx.translate(-PIV[0], -PIV[1]);
      ohio(ctx, t, { dot: PIV, s: 420, line: span(t, s.a - .33, s.a + 1.2), fill: span(t, s.a + .2, s.a + 1.2), label: span(t, s.w('Piqua') - .15, s.w('Piqua') + .4), sub: 'META DATA CENTER · RECALL VOTE' });
      ctx.restore();
    } };
  // ================================================================ S2 the city commission
  const DOC = { x: 1340, y: 170, w: 430, h: 440 };
  const S2 = { id: '5.02', out: { k: 'pull', lead: .6, dur: 1.9, win: (t) => doorRect(camS3(t, R['5.04']), .7), fadeFrom: .45, fadeTo: .9 },
    draw(ctx, t, s) {
      const a = s.a, t3 = s.r('5.03'), tAp = s.w('approved'), tMe = s.w('Meta'), tNo = s.w('November'), tCa = s.w('capped'), tRe = s.w('removed');
      K.ground(ctx, t, { glow: [800, 300, 1100, .4], stars: 0 });
      const z = lerp(1.07, 1.0, sineIO(span(t, a - .5, a + 2))) - .05 * sineIO(span(t, tRe + .6, s.b + .5));
      K.view(ctx, { z, fx: 790, fy: 560, x: K.drift(t, 5, 3) }, 1, () => {
        const sign = [0, 1, 2].map((i) => span(t, tAp - .35 + i * .22, tAp + .55 + i * .22) * (1 - span(t, tNo, tNo + .8)));
        const leave = [0, 1, 2].map((i) => span(t, tRe - .1 + [0, .5, .25][i], tRe + 1.6 + [0, .5, .25][i]));
        council(ctx, t, { sign, leave, strike: span(t, tRe + .2, tRe + 1.2), lamps: 1 - .25 * span(t, tRe + .5, tRe + 2) });
      });
      // the plan: META DATA CENTER, stamped APPROVED (5.02); falls away on "This November"
      const du = span(t, s.w('colleagues') - .3, s.w('colleagues') + .5), dOut = span(t, t3 - .1, t3 + .7);
      if (du > 0 && dOut < 1) { ctx.save(); ctx.globalAlpha *= 1 - dOut; ctx.translate(0, expoIn(dOut) * 160);
        K.doc(ctx, t, { ...DOC, u: du, head: 'PIQUA CITY COMMISSION', title: 'Meta data center', titleSize: 48, date: 'PLAN · NOV 2025', lines: [null, null, null], seed: 4 });
        K.stamp(ctx, 'APPROVED', DOC.x + DOC.w / 2, DOC.y + DOC.h - 90, span(t, tAp, tAp + .4), { col: GOLD.shade, size: 44, rot: -.1 });
        ctx.restore(); }
      caps(ctx, 'NOV 2025', DOC.x, DOC.y + DOC.h + 50, span(t, tMe - .1, tMe + .4) * (1 - dOut), { size: 20, col: GOLD.lit, spacing: .24 });
      // 5.03 the result panel
      const px = 1340;
      big(ctx, [['Nov 3, ', 0], ['2026', .9]], px, 240, 76, span(t, tNo - .15, tNo + .4));
      const cu = span(t, tCa - .2, tCa + .4);
      if (cu > 0) { K.card55(ctx, px + 22, 336, 34, t, { flip: 1, a: clamp(cu * 2), rot: (1 - expoOut(cu)) * .4 }); caps(ctx, 'DATA CENTER CAP PASSED', px + 60, 345, cu, { size: 22, col: P.cream }); }
      const ru = span(t, tRe - .1, tRe + .4);
      caps(ctx, 'RECALLED', px + 60, 420, ru, { size: 22, col: GOLD.lit, spacing: .24 });
      caps(ctx, 'THE MAYOR AND', px + 60, 452, span(ru, .15, 1), { size: 20, col: P.cream }); caps(ctx, 'TWO COMMISSIONERS', px + 60, 480, span(ru, .25, 1), { size: 20, col: P.cream });
      K.source(ctx, 'SOURCES: BALLOTPEDIA, WYSO', span(t, tNo, tNo + .5), { x: px });
    } };
  // ================================================================ S3 your own town (ANCHOR)
  const S3 = { id: '5.04', out: { k: 'pull', lead: .6, dur: 1.7, win: [928, 452, 64, 36], radius: 18, fadeFrom: .5, fadeTo: .92 },
    draw(ctx, t, s) {
      const a = s.a, c = camS3(t, a), tPr = s.w('protects'), tPo = s.w('power'), tWa = s.w('water'), tLa = s.w('land'), tAw = s.w('away');
      const wk = span(t, a - 1, s.b), ux = lerp(700, 965, wk), uy = lerp(935, 866, wk), uh = lerp(74, 52, wk);
      K.town(ctx, t, { cam: c, door: .7 + .15 * Math.sin(t * .6) * .5, lines: 1 - sineIO(span(t, tPr, tAw + .3)), you: { x: ux, y: uy, h: uh, walk: t * 4.2 } });
      // three signs along your path (5.05)
      const signs = [['sign', 'A SIGNATURE', s.w('signature'), [430, 430], [760, 918]], ['meet', 'A COUNCIL MEETING', s.w('council'), [790, 370], [880, 892]], ['vote', 'A VOTE', s.w('vote:'), [1180, 320], [1010, 866]]];
      for (const [kind, label, tw, [x, y], foot] of signs) { const f = K.viewPt(c, 1, foot[0], foot[1]); signPlate(ctx, t, kind, label, x, y + K.drift(t, 3, x), span(t, tw - .15, tw + .45), [f[0], f[1]]); }
      // PROTECTS your power · water · land
      caps(ctx, 'PROTECTS YOUR', 960, 150, span(t, tPr - .1, tPr + .4), { size: 22, col: GOLD.lit, align: 'center', spacing: .26 });
      sayLine(ctx, t, [['power', tPo], ['·', tPo + .3], ['water', tWa], ['·', tWa + .3], ['land', tLa, .9]], 960, 226, 66, { align: 'center' });
      void H; void tAw;
    } };
  // ================================================================ S4 the ladder world (continued in c09 S1 with the same function)
  const S4 = { id: '5.06', out: { k: 'cut' }, draw(ctx, t, s) { ladderScene(ctx, t, s.T, s.R); } };
  return [S1, S2, S3, S4];
}
