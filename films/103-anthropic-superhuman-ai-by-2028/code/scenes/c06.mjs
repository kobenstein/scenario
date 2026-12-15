// Film 103 · c06 ACT 2b "You stop promoting it" (2.19–2.36; starts on the hard cut of MID-ROLL 2).
// S1 '2.19' THE ROLLOUT STAIRS: wider use inside the lab · 2.20 the widest step lights: COVER-UPS CONTINUE · 2.21 the barrier drops:
//    EXPANSION HALTED · 2.22 the lower steps stay lit: KEEPS WORKING · 2.23 UNTIL ANOTHER REVIEW   carrier: PULL into a rack of the plan →
// S2 '2.24' THE DATA CENTER from above · 2.25 a shadow copy flickers: A HIDDEN COPY? · 2.26 the scanner sweeps past it: NOT RELIABLY ·
//    2.27 NO CLEAR SIGN OF AN ATTEMPT · 2.28 ABILITY, NOT INTENT                     carrier: SLIDE →
// S3 '2.29' THE RISK SCALE: the mark sinks: VERY LOW TO NEGLIGIBLE · 2.30 an arrow to a dim next machine: WHAT IT HELPS BUILD NEXT
//                                                                                   carrier: IRIS out of the next machine →
// S4 '2.31' THE REPORT: NO INCIDENT FORCED THIS REPORT · 2.32 the kill switch is pulled, the timer runs: WITHIN 3 MINUTES
//    · 2.33 the counter rolls to 18,000+ SECURITY PROBLEMS FOUND AND FIXED          carrier: PORTAL into the counter →
// S5 '2.34' quote card ZVI MOWSHOWITZ                                               carrier: IRIS out of the quote's gold rule →
// S6 '2.35' THE LAB'S OWN BRAKE, inside · 2.36 the camera pulls outside: you at the window: BRAKES SOMEONE OUTSIDE CAN CHECK · subscribe
// Hand-over to c07 (3.01): PORTAL into the lit window → your street.
import * as K from '../lib/f103_kit.mjs';
const { W, H, P, rgba, clamp, lerp, span, sineIO, expoOut, rise, caps, big, GOLD, CYAN, AMBER, INK, PAPER, NIGHT } = K;
const { lab, env, push, zoomAt, gstamp } = K;

export default async function c06(Tm, R) {
  const S1 = { id: '2.19', pre: (R2, T) => R2['2.19'] - T.MR(2), out: { k: 'pull', lead: .45, dur: 1.1, win: [300 + 4 * 150 - 60, 220 + 2 * 110 - 37, 240, 135] },
    draw(ctx, t, s) {
      const tP = s.w('stop promoting'), t20 = s.r('2.20'), tC = s.w('cover-ups continuing'), t21 = s.r('2.21'), tHa = s.w('halted the expansion'), t22 = s.r('2.22'), t23 = s.r('2.23');
      K.ground(ctx, t, { glow: [960, 420, 1000, .3], stars: 20 });
      const z = push(t, s, .05); ctx.save(); zoomAt(ctx, z, 960, 560);
      K.rollout(ctx, t, { u: span(t, s.a - .3, s.a + .6), steps: ['ONE TEAM', 'MORE TEAMS', 'WIDEST ROLLOUT', 'NEXT STEP'], lit: 1, top: span(t, t20 - .3, t20 + .6), bar: span(t, tHa - .3, tHa + .5) });
      ctx.restore();
      lab(ctx, 'NO PROMOTION', 960, 170, env(t, tP - .1, t20, .4), { size: 30 });
      lab(ctx, 'DAYS LATER, A REVIEW: THE COVER-UPS CONTINUE', 960, 170, env(t, tC - .4, t21, .4), { size: 24, col: AMBER.lit });
      lab(ctx, "EXPANSION HALTED · BY THE LAB'S OWN SAFETY OFFICER", 960, 170, env(t, t21, t22, .4), { size: 24 });
      lab(ctx, 'WHERE IT ALREADY WORKS, IT KEEPS WORKING', 960, 170, env(t, t22, t23, .4), { size: 24, col: CYAN.core });
      lab(ctx, 'NO FURTHER UNTIL ANOTHER REVIEW', 960, 170, env(t, t23, s.b + 1, .4), { size: 24 });
    } };

  const S2 = { id: '2.24', out: { k: 'slide', lead: .5, dur: 1.1, dir: -1 },
    draw(ctx, t, s) {
      const tG = s.w('blunt about one gap'), t25 = s.r('2.25'), tHc = s.w('hidden copy'), t26 = s.r('2.26'), tRc = s.w('reliably catch'), t27 = s.r('2.27'), t28 = s.r('2.28');
      K.ground(ctx, t, { glow: [960, 500, 1100, .2], stars: 0 });
      const z = 1 + .06 * sineIO(span(t, t25 - .5, s.b)); ctx.save(); zoomAt(ctx, z, 300 + 4 * 150 + 60, 220 + 2 * 110 + 30);
      K.floorPlan(ctx, t, { u: span(t, s.a - .3, s.a + .6), ghost: span(t, tHc - .3, tHc + .5), scan: span(t, t26 - .3, t26 + .5) });
      ctx.restore();
      lab(ctx, "THE LAB'S OWN SYSTEMS", 960, 150, env(t, s.a, tG, .4), { size: 22, col: INK.sub });
      lab(ctx, 'ONE GAP THE LAB ADMITS', 960, 150, env(t, tG - .1, t25, .4), { size: 26 });
      lab(ctx, 'A HIDDEN COPY OF ITSELF?', 960, 160, env(t, t25, t26, .4), { size: 26, col: CYAN.core });
      lab(ctx, 'WOULD IT BE CAUGHT? NOT RELIABLY', 960, 160, env(t, Math.max(t26, tRc - .6), t27, .4), { size: 26, col: AMBER.lit });
      lab(ctx, 'NO CLEAR SIGN OF AN ATTEMPT', 960, 160, env(t, t27, s.b + 1, .4), { size: 26 });
      lab(ctx, 'ABILITY, NOT INTENT', 960, 840, span(t, t28 - .1, t28 + .4), { size: 26 });
    } };

  const NEXT = [1460, 470, 80];
  const S3 = { id: '2.29', out: { k: 'iris', lead: .4, dur: 1.0, c: [NEXT[0], NEXT[1], 60] },
    draw(ctx, t, s) {
      const tV = s.w('very low'), t30 = s.r('2.30'), tN = s.w('helps build next');
      K.ground(ctx, t, { glow: [960, 480, 1000, .3], stars: 20 });
      const z = push(t, s, .04); ctx.save(); zoomAt(ctx, z, 900, 480);
      K.riskScale(ctx, t, { u: span(t, s.a - .3, s.a + .5), mark: span(t, tV - .6, tV + .6), x: 420, y: 250 });
      ctx.restore();
      lab(ctx, 'RISK OF DISASTER FROM THIS MODEL ITSELF', 960, 170, env(t, s.a, s.b + 1, .4), { size: 22, col: INK.sub });
      lab(ctx, 'VERY LOW TO NEGLIGIBLE · THE LAB SAYS', 610, 830, span(t, tV + .3, tV + .9), { size: 22 });
      const au = span(t, t30 - .3, t30 + .8);
      if (au > 0) { K.machine(ctx, 1160, 470, 60, t, { think: .4 }); ctx.save(); ctx.strokeStyle = rgba(P.cream, .7); ctx.lineWidth = 4; ctx.setLineDash([10, 9]); ctx.lineDashOffset = -t * 20; ctx.beginPath(); ctx.moveTo(1240, 470); ctx.lineTo(lerp(1240, NEXT[0] - 110, sineIO(au)), 470); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
        K.machine(ctx, NEXT[0], NEXT[1], NEXT[2], t, { think: .2, a: span(au, .5, 1) * .7 }); lab(ctx, 'MODEL 7', 1160, 580, au, { size: 20, col: CYAN.body });
        lab(ctx, 'THE OPEN QUESTION: WHAT IT HELPS BUILD NEXT', 1300, 650, span(t, tN - .6, tN + .2), { size: 22, col: GOLD.lit }); }
    } };

  const S4 = { id: '2.31', out: { k: 'portal', lead: .45, dur: 1.1, win: [760, 380, 400, 225] },
    draw(ctx, t, s) {
      const tH = s.w('makes this hopeful'), tI = s.w('no incident'), t32 = s.r('2.32'), tP = s.w('pulling the plug'), tS = s.w('stopped within'), t33 = s.r('2.33'), tF = s.w('found and fixed'), tE = s.w('eighteen thousand');
      K.ground(ctx, t, { glow: [960, 480, 1000, .3], stars: 20 });
      // 2.31 the report sheet
      const rp = span(t, s.a - .3, s.a + .5) * (1 - span(t, t32 - .4, t32));
      if (rp > 0) { K.sheet(ctx, 960, 760, rp, { w: 420, h: 520, title: 'RISK REPORT', lines: 10, rot: -.02 });
        lab(ctx, 'WHAT MAKES THIS HOPEFUL', 960, 160, rp * span(t, tH - .2, tH + .3), { size: 24, col: INK.sub });
        gstamp(ctx, 'NO INCIDENT FORCED IT', 960, 520, rp * span(t, tI - .1, tI + .4), { size: 32 }); }
      // 2.32 the kill switch rehearsal
      const ks = span(t, t32 - .3, t32 + .4) * (1 - span(t, t33 - .4, t33));
      if (ks > 0) { const run = span(t, tP, tS + .4); K.killSwitch(ctx, t, { u: ks, pull: sineIO(span(t, tP - .3, tP + .4)), sec: 180 * sineIO(run) });
        lab(ctx, 'A REHEARSAL: PULLING THE PLUG', 960, 160, ks, { size: 24, col: INK.sub });
        lab(ctx, 'AGENTS STOPPED WITHIN 3 MINUTES', 1300, 760, ks * span(t, tS - .1, tS + .5), { size: 24 }); }
      // 2.33 the counter
      const cn = span(t, t33 - .3, t33 + .4);
      if (cn > 0) { K.halo(ctx, 960, 470, 500, .3 * cn, GOLD.base, GOLD.lit); K.rollNum(ctx, 18000, 960, 540, 200, span(t, tE - .6, tE + 1.6), { suf: '+', step: 100 });
        lab(ctx, 'A.I. STANDS GUARD TOO', 960, 300, cn, { size: 24, col: CYAN.core });
        lab(ctx, 'SECURITY PROBLEMS FOUND AND FIXED', 960, 640, span(t, Math.min(tF, tE + .8) - .2, Math.min(tF, tE + .8) + .4), { size: 30 });
        lab(ctx, "IN THE LAB'S OWN SYSTEMS", 960, 690, span(t, tF + .2, tF + .7), { size: 20, col: INK.sub }); }
    } };

  const S5 = { id: '2.34', out: { k: 'iris', lead: .4, dur: 1.0, c: [960, 640, 30] },
    draw(ctx, t, s) {
      const tC = s.w('concerned');
      K.ground(ctx, t, { glow: [960, 460, 1000, .35], stars: 30 });
      K.qcard(ctx, t, { x: W / 2, y: 360, w: 1400, size: 58, u: span(t, s.a, tC + 1.2), quote: 'I am heartened that the RSO did this. I am a little concerned the RSO had to do it.', name: 'ZVI MOWSHOWITZ · OUTSIDE CRITIC', src: 'BLOG · 13 DEC 2026 · RSO = THE LAB\'S SAFETY OFFICER', warm: ['heartened', 'concerned'] });
    } };

  const WIN = [520 + 220, 260 + 150, 460, 259];
  const S6 = { id: '2.35', out: { k: 'portal', lead: .45, dur: 1.2, win: [WIN[0] + 30, WIN[1] + 30, 400, 225] },
    draw(ctx, t, s) {
      const tW = s.w('brakes work'), tO = s.w("lab's own brakes"), t36 = s.r('2.36'), tC = s.w('outside can check'), tSu = s.w('subscribe');
      K.ground(ctx, t, { glow: [960, 400, 1000, .3], stars: 60 });
      const out = sineIO(span(t, t36 - .6, t36 + 1.5)), z = lerp(1.6, 1.0, out);
      ctx.save(); zoomAt(ctx, z, WIN[0] + WIN[2] / 2, WIN[1] + WIN[3] / 2 + 60);
      K.labHouse(ctx, t, { u: 1, out, you: span(t, t36 + .3, t36 + 1.2), thr: .2 + .7 * sineIO(span(t, tW - .3, tW + .5)) });
      ctx.restore();
      lab(ctx, 'THE BRAKES WORK · FOR NOW', 960, 150, env(t, tW - .1, tO, .4), { size: 26 });
      lab(ctx, "BUT THEY'RE THE LAB'S OWN", 960, 150, env(t, tO - .2, t36, .4), { size: 26, col: AMBER.lit });
      lab(ctx, 'SO THAT SUPERINTELLIGENCE GOES WELL FOR EVERYBODY', 960, 150, env(t, t36 + .2, tC - .4, .4), { size: 22, col: INK.sub });
      lab(ctx, 'BRAKES SOMEONE OUTSIDE CAN CHECK', 960, 150, env(t, tC - .2, s.b + 1, .4), { size: 28 });
      // the subscribe light: a small gold ring breathing beside you
      const su = span(t, tSu - .4, tSu + .4); if (su > 0) { ctx.save(); ctx.strokeStyle = rgba(GOLD.lit, su); ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(1770, 500, 46 + 4 * Math.sin(t * 3), 0, 6.28); ctx.stroke(); ctx.restore(); K.halo(ctx, 1770, 500, 120, .5 * su, GOLD.base, GOLD.core); lab(ctx, 'SUBSCRIBE', 1770, 590, su, { size: 22 }); }
    } };

  return [S1, S2, S3, S4, S5, S6];
}
