// Film 89 · c01 HOOK (H.01–H.23): the good city 2050 → the street → the owners' tower → the three ropes, the danger, the deadline.
// S01 'H.01' THE LEITBILD = thumbnail A (frame 0): title, orb, city, crowd, child · H.02 rays to every hand (FOR ALL)
//                                                                     carrier: PORTAL into the lit arch under the orb →
// S03 'H.03' THE GOOD STREET: H.04 the orb settles (SUPERINTELLIGENCE) · H.05 machine discs at work · H.06 gold threads, coins into the
//      windows (YOUR SHARE · EVERY MONTH) · H.07 your door opens, you step out (MONDAY)        carrier: PULL back into the city →
// S08 'H.08' the city wide, THE TOWER rises behind it (THE OWNERS) · H.09 a gate swings shut (IF THEY SHARE) · H.10 the crowd's arms
//      come down · H.11 the owners turn away (NEVER)                  carrier: PORTAL into the tower →
// S12 'H.12' THE CLOCK: the tower on the ground, a question mark · H.13 KIND? crossed · H.14 three ropes drop to the many · H.15–H.17
//      WORK · TAXES · VOTE · H.18 a machine clamps WORK, hands let go · H.19 two more (NOT NEEDED?) · H.20 cold, dark (THE ONE BIG DANGER)
//      · H.21 a fuse (DEADLINE) · H.22 the many take hold again · H.23 the ropes tighten (TODAY · STILL NEEDED)
//                                                                     carrier: IRIS out of the WORK tag → c02 1.01
import * as K from '../lib/f89_kit.mjs';
import { leitbild, street, towerStage, camAt, word, backing, ORB, TW, ROPES, HOUSES, STREET_Y } from './world89.mjs';
const { W, H, P, rgba, clamp, lerp, span, sineIO, quartIO, expoOut, view, viewPt, GOLD, CYAN, STEEL, caps, lab } = K;

export default async function c01(Tm, R) {
  // ================================================================ S01 THE LEITBILD
  const camL = (t) => camAt(t, { z: 1, fy: 560 }, [[0, 7.2, { z: 1.07, y: 30 }, sineIO]]);
  const S01 = { id: 'H.01', out: { k: 'portal', lead: .55, dur: 1.25, ease: sineIO, fadeFrom: .1, fadeTo: .5, radius: 30,
    win: (t) => { const [x, y, z] = viewPt(camL(t), .42, 960, 640); return [x - 100 * z, y - 56 * z, 200 * z, 112 * z]; } },
    draw(ctx, t, s) {
      const tAll = s.w('for all', 0, 5.2), tRight = s.we('right', 0, 4.1);
      leitbild(ctx, t, { cam: camL(t), title: 1, titleOut: sineIO(span(t, tRight + .15, tRight + .95)), rays: span(t, tAll - .15, tAll + 1.4), lift: 1 });
      // FOR ALL: the words of the title's second half rise once more, small, under the orb
      const k = span(t, tAll + .25, tAll + .85); if (k > 0) { backing(ctx, 960, 150, 900, 150, k); lab(ctx, 'FOR ALL · NOT JUST A FEW', 960, 166, k, { size: 36 }); }
    } };

  // ================================================================ S03 THE GOOD STREET
  const t3 = R['H.03'], t4 = R['H.04'], t5 = R['H.05'], t6 = R['H.06'], t7 = R['H.07'];
  const camS = (t) => camAt(t, { z: 1.14, y: -30, fx: 960, fy: 600 }, [[t3, 1.6, { z: 1.03, y: 0 }, sineIO], [t4 + .2, 2.4, { x: 160, y: -60, z: 1.08 }, quartIO],
    [t5 - .2, 1.6, { x: -60, y: 30, z: 1.06 }, quartIO], [t6, 2.2, { x: 0, y: -10, z: .99 }, quartIO], [t7 + .1, 3.2, { x: 0, y: 90, z: 1.24, fx: 950, fy: 760 }, quartIO]]);
  const S03 = { id: 'H.03', out: { k: 'pull', lead: .5, dur: 1.4, ease: sineIO, fadeFrom: .45, fadeTo: .95, radius: 20, win: (t) => { const [x, y, z] = viewPt(camB(t), .62, 960, 700); return [x - 150 * z, y - 84 * z, 300 * z, 168 * z]; } },
    draw(ctx, t, s) {
      const tSI = s.w('Superintelligence', 0, t4 + .1), tMach = s.w('Machines', 0, t5 + .05), tShare = s.w('share', 0, t6 + .3), tLand = s.w('lands', 0, t6 + 1.3),
        tMonth = s.w('every month', 0, t6 + 2.3), tMon = s.w('Monday', 0, t7 + 2.2);
      const settle = expoOut(span(t, tSI - .3, tSI + 1.4));
      const r = street(ctx, t, { cam: camS(t), dawn: .58, orb: { y: lerp(150, 236, settle), r: lerp(78, 96, settle) }, mach: span(t, tMach - .35, tMach + .6),
        threads: span(t, tShare - .25, tShare + 1.8), coins: span(t, tLand - .1, tLand + .6), door: span(t, tMon - 1.1, tMon - .2), step: span(t, tMon - .5, tMon + 2.8), people: 1 });
      const [ox, oy] = r.orb;
      lab(ctx, 'SUPERINTELLIGENCE', ox, oy + 150, span(t, tSI, tSI + .5) * (1 - span(t, tMach - .4, tMach)), { size: 26 });
      { const k = span(t, tMonth - .1, tMonth + .45) * (1 - span(t, t7 - .3, t7 + .1)); if (k > 0) { backing(ctx, 960, 150, 900, 160, k); lab(ctx, 'YOUR SHARE · EVERY MONTH', 960, 170, k, { size: 34 }); } }
      { const k = span(t, tMon - .05, tMon + .5); if (k > 0) { backing(ctx, 960, 190, 700, 200, k); word(ctx, 'Monday', 960, 230, k, { size: 110, warm: .7 }); } }
    } };

  // ================================================================ S08 THE OWNERS' TOWER behind the city · the gate · NEVER
  const t8 = R['H.08'], t9 = R['H.09'], t10 = R['H.10'], t11 = R['H.11'];
  const camB = (t) => camAt(t, { z: 1.0, fy: 600 }, [[t8 + .4, 2.6, { x: 80, z: .97 }, sineIO], [t10 - .3, 2.2, { x: 0, y: 120, z: 1.2, fy: 900 }, quartIO], [t11 + .2, 2.4, { x: 90, y: 20, z: 1.08, fy: 700 }, quartIO]]);
  const TOWER_WIN = (t) => { const c = camB(t), [x, y, z] = viewPt(c, .28, 1490, 420); return [x - 170 * z, y - 96 * z, 340 * z, 192 * z]; };
  const S08 = { id: 'H.08', out: { k: 'portal', lead: .5, dur: 1.3, ease: sineIO, fadeFrom: .12, fadeTo: .5, radius: 16, win: TOWER_WIN },
    draw(ctx, t, s) {
      const tBel = s.w('belong', 0, t8 + .8), tSome = s.w('somebody', 0, t8 + 1.6), tOnly = s.w('only exists', 0, t9 + 1), tShare = s.w('share', 0, t9 + 2.8),
        tNever = s.w('never', 0, t11 + 1.2);
      const gateOpen = 1 - sineIO(span(t, tOnly - .2, tShare + .2)), gateU = span(t, tOnly - .5, tOnly + .2);
      leitbild(ctx, t, { cam: camB(t), tower: span(t, tBel - .5, tBel + 1.3), lift: 1 - sineIO(span(t, t10 + .3, t11 + .4)) * .92, child: 1 - sineIO(span(t, t10 + .8, t11 + .9)),
        turn: span(t, tNever - .3, tNever + .3), orb: { lit: 1 - .35 * span(t, tShare, tShare + 1) },
        gate: gateU > 0 ? (c) => { c.save(); c.globalAlpha *= clamp(gateU * 2); K.gate89(c, 960, 748, 560, 290, t, { open: gateOpen, glow: .8, shadow: span(t, t11 - .3, t11 + 1.2) }); c.restore(); } : null });
      const c = camB(t), [tx, ty] = viewPt(c, .28, 1490, 70);
      { const k = span(t, tSome - .05, tSome + .45) * (1 - span(t, t9 - .2, t9 + .2)); if (k > 0) lab(ctx, 'THE OWNERS', tx, ty, k, { size: 30 }); }
      { const k = span(t, tShare - .05, tShare + .5) * (1 - span(t, t10 - .25, t10 + .15)); if (k > 0) { backing(ctx, 960, 180, 800, 180, k); word(ctx, 'if they share', 960, 210, k, { size: 92 }); } }
      { const k = span(t, tNever - .05, tNever + .5); if (k > 0) { backing(ctx, 760, 210, 700, 200, k); word(ctx, 'never', 760, 250, k, { size: 120, warm: .2 }); } }
    } };

  // ================================================================ S12 THE CLOCK: tower and ropes
  const t12 = R['H.12'], t13 = R['H.13'], t14 = R['H.14'], t15 = R['H.15'], t16 = R['H.16'], t17 = R['H.17'], t18 = R['H.18'], t19 = R['H.19'], t20 = R['H.20'], t21 = R['H.21'], t22 = R['H.22'], t23 = R['H.23'];
  const camT = (t) => camAt(t, { z: 1.12, y: -60, fy: 520 }, [[t12, 2.4, { z: 1.0, y: 0 }, sineIO], [t18 - .2, 2.2, { x: -260, y: 60, z: 1.2, fy: 760 }, quartIO], [t20 - .2, 2.6, { x: 0, y: 0, z: .96, fy: 540 }, quartIO],
    [t22, 2.4, { x: -120, y: 40, z: 1.08 }, quartIO], [t23 + .2, 2.2, { x: 0, y: 0, z: 1.02 }, sineIO]]);
  let lastTag = [400, 600];
  const S12 = { id: 'H.12', out: { k: 'iris', lead: .5, dur: 1.2, c: () => [lastTag[0], lastTag[1] + 40, 46], pushA: .5 },
    draw(ctx, t, s) {
      const tWhy = s.w('why', 0, t12 + .6), tKind = s.w('kind', 0, t13 + 1.8), tNeed = s.w('needed us', 0, t14 + 1.2), tWork = s.w('work', 0, t15 + .2), tTax = s.w('taxes', 0, t16 + .2), tVote = s.w('votes', 0, t17 + .2);
      const tMach = s.w('machines', 0, t18 + .3), tNot = s.w('not need', 0, t19 + 1.5), tDang = s.w('danger', 0, t20 + 1.4), tDead = s.w('deadline', 0, t21 + 1.6),
        tWon = s.w('won', 0, t22 + .8), tStill = s.w('still do', 0, t23 + 1.2);
      const ropesIn = (d) => sineIO(span(t, tNeed - .4 + d, tNeed + .9 + d));
      const back_ = span(t, tWon - .3, tWon + 1.6), hold = 1 - back_;
      const let1 = span(t, tMach + .2, tMach + 1.6) * hold, let2 = span(t, tNot - .6, tNot + .8) * hold;
      const dim = span(t, tDang - .4, tDang + .4) * hold, tight = span(t, tStill - .3, tStill + .6);
      const lit = (tw) => Math.max(span(t, tw - .1, tw + .3) * (1 - .6 * span(t, tMach, tMach + 1) * hold), tight);
      const o = towerStage(ctx, t, { cam: camT(t), cold: dim * .9 + .2 * span(t, tNot - .5, tNot + .5) * hold, dim,
        turn: span(t, t12 - 1, t12) , qmark: span(t, tWhy - .2, tWhy + .5) * (1 - span(t, tNeed - .5, tNeed)), kind: span(t, t13 + .2, t13 + .9) * (1 - span(t, t14 + .3, t14 + .8)), kindX: span(t, tKind, tKind + .4),
        holders: span(t, tNeed - .1, tNeed + .8),
        ropes: {
          WORK: { u: ropesIn(0), lit: lit(tWork), tag: span(t, tWork - .05, tWork + .4), let: let1, mach: span(t, tMach - .3, tMach + .9) * (1 - span(t, tWon - .2, tWon + .9)) },
          TAXES: { u: ropesIn(.15), lit: lit(tTax), tag: span(t, tTax - .05, tTax + .4), let: let2, mach: span(t, tNot - .9, tNot + .2) * (1 - span(t, tWon, tWon + 1.1)) },
          VOTE: { u: ropesIn(.3), lit: lit(tVote), tag: span(t, tVote - .05, tVote + .4), let: let2, mach: span(t, tNot - .6, tNot + .5) * (1 - span(t, tWon + .1, tWon + 1.2)) } },
        fuse: span(t, tDead - .3, t23 + 3.5) * .55 });
      if (o.ropes.WORK) { const p = o.ropes.WORK.pt(ROPES.WORK.tag); lastTag = viewPt(camT(t), 1, p[0], p[1] + 30); }
      { const k = span(t, tNot - .1, tNot + .4) * (1 - span(t, t20 - .2, t20 + .2)); if (k > 0) { backing(ctx, 960, 170, 900, 180, k); word(ctx, 'not needed?', 960, 200, k, { size: 96 }); } }
      { const k = span(t, tDang - .1, tDang + .5) * (1 - span(t, t21 - .2, t21 + .2)); if (k > 0) { backing(ctx, 960, 170, 1100, 180, k); word(ctx, 'the one big danger', 960, 200, k, { size: 96, warm: .1 }); } }
      { const k = span(t, tDead - .05, tDead + .45) * (1 - span(t, t22 - .2, t22 + .2)); if (k > 0) { backing(ctx, 960, 170, 800, 170, k); word(ctx, 'deadline', 960, 205, k, { size: 104, warm: .8 }); } }
      { const k = span(t, tStill - .05, tStill + .45); if (k > 0) { backing(ctx, 960, 170, 1000, 170, k); lab(ctx, 'TODAY · STILL NEEDED', 960, 186, k, { size: 40 }); } }
    } };
  return [S01, S03, S08, S12];
}
