// Film 103 · c04 ACT 1c "Where does it lead?" (1.18–1.34; starts on the hard cut of MID-ROLL 1).
// S1 '1.18' THE STAIRS (economists' model): 1.19 step 2019 · GPT-2 with a stammering bubble · 1.20 step TODAY, the same height again ·
//    1.21 step END OF 2028 (dashed): IN MOST SCENARIOS · IF NOBODY SLOWS DOWN · 1.22 the calendar sheet lands on the top step
//                                                                    carrier: PULL: the stairs shrink into the second card →
// S2 '1.23' TWO FORECASTS: THIS CHANNEL, NOV 2026: INSIDERS: NEXT YEAR · 1.24 dims: PERSONAL FORECASTS · 1.25 THE LAB'S ESTIMATE
//                                                                    carrier: IRIS out of the scale's pivot (gold) →
// S3 '1.26' THE SCALE: 1.27 left pan INTEREST · 1.28 the S-1 sheet drops in · 1.29 a page with black bars: MUCH OF THE EVIDENCE IS REDACTED
//                                                                    carrier: PORTAL into the redacted page →
// S4 '1.30' THREE CAVEATS as cards: FIRST BEND: MOSTLY OTHER FACTORS · 1.31 ONE OUTSIDE EVALUATOR: A LITTLE UNDER 2× · 1.32 IF A ONE-TIME
//    JUMP: MID-2030                                                  carrier: PULL back into the scale's left pan →
// S5 '1.33' THE SCALE SETTLES: SPEED-UP: REAL · A.I.'S SHARE: GROWING · 1.34 THE YEAR: SOFT
// Hand-over to c05 (2.01): SLIDE (the balance's beam light sweeps on into the lab desk).
import * as K from '../lib/f103_kit.mjs';
const { W, H, P, rgba, clamp, lerp, span, sineIO, expoOut, rise, caps, big, GOLD, CYAN, AMBER, INK, PAPER, STEEL, NIGHT } = K;
const { lab, env, push, zoomAt, gstamp } = K;

function card(ctx, x, y, w, h, u, o = {}) {   // a forecast card (night glass)
  if (u <= 0) return; const e = expoOut(clamp(u)); ctx.save(); ctx.globalAlpha *= clamp(u * 2) * (o.dim ? 1 - .6 * o.dim : 1); ctx.translate(0, (1 - e) * 60);
  K.panel(ctx, x, y, w, h, 1, { fa: .85, ea: o.gold ? .7 : .25, edge: o.gold ? GOLD.lit : P.cream });
  caps(ctx, o.top, x + w / 2, y + 56, 1, { size: 20, col: INK.sub, align: 'center' });
  big(ctx, o.big, x + w / 2, y + 170, 64, 1, { align: 'center' });
  if (o.sub) caps(ctx, o.sub, x + w / 2, y + 240, 1, { size: 22, col: o.gold ? GOLD.lit : P.cream, align: 'center' });
  ctx.restore();
}

export default async function c04(Tm, R) {
  // ================================================================ S1 THE STAIRS
  const S1 = { id: '1.18', pre: (R2, T) => R2['1.18'] - T.MR(1), out: { k: 'pull', lead: .45, dur: 1.15, win: [1040, 320, 520, 293] },
    draw(ctx, t, s) {
      const t19 = s.r('1.19'), tB = s.w('barely string'), t20 = s.r('1.20'), t21 = s.r('1.21'), tN = s.w('if nobody slows'), tT = s.w("beyond today's"), t22 = s.r('1.22');
      K.ground(ctx, t, { glow: [1450, 300, 900, .3], stars: 40 });
      const z = push(t, s, .04); ctx.save(); zoomAt(ctx, z, 960, 600);
      ctx.save(); ctx.globalAlpha *= .22 * (1 - span(t, t21, t21 + 1)); K.stairs(ctx, t, { x0: 300, y0: 800, sw: 440, sh: 160, steps: [{ top: '', u: 1, dash: true }, { top: '', u: 1, dash: true }, { top: '', u: 1, dash: true }] }); ctx.restore();
      const pts = K.stairs(ctx, t, { x0: 300, y0: 800, sw: 440, sh: 160, steps: [
        { top: '2019', sub: 'GPT-2', u: span(t, t19 - .4, t19 + .6) },
        { top: 'Today', sub: "TODAY'S BEST", u: span(t, t20 - .3, t20 + .7) },
        { top: '2028', sub: 'IN MOST SCENARIOS', u: span(t, t21 - .3, t21 + .9), dash: true }] });
      ctx.restore();
      lab(ctx, "THE ECONOMISTS' MODEL", 420, 200, env(t, s.a, s.b + 1, .5), { size: 22, col: INK.sub });
      K.stammer(ctx, t, 520, 470, span(t, tB - .2, tB + 1.4) * (1 - span(t, t21, t21 + .5)));
      lab(ctx, 'IF NOBODY SLOWS DOWN', 1400, 850, span(t, tN - .1, tN + .5), { size: 24 });
      lab(ctx, '69 % OF SCENARIOS', 1460, 280, span(t, tT - .2, tT + .5) * (1 - span(t, t22 - .3, t22)), { size: 20, col: INK.sub });
      K.calSheet(ctx, t, 1315, 128, 170, span(t, t22 - .2, t22 + .6), { top: 'END OF', big: '2028' });
      void pts;
    } };

  // ================================================================ S2 TWO FORECASTS
  const S2 = { id: '1.23', out: { k: 'iris', lead: .4, dur: 1.0, c: [960, 300, 24] },
    draw(ctx, t, s) {
      const tI = s.w('insiders'), t24 = s.r('1.24'), t25 = s.r('1.25'), tC = s.w('more careful'), tE = s.w('better than even');
      K.ground(ctx, t, { glow: [1350, 460, 900, .3], stars: 30 });
      const z = push(t, s, .04); ctx.save(); zoomAt(ctx, z, 960, 500);
      card(ctx, 260, 300, 620, 300, span(t, s.a - .2, s.a + .5), { top: 'THIS CHANNEL · NOV 2026', big: 'Next year', sub: 'INSIDERS EXPECTED', dim: span(t, t24, t24 + .6) });
      lab(ctx, 'PERSONAL FORECASTS', 570, 660, span(t, t24, t24 + .5), { size: 22, col: INK.sub });
      card(ctx, 1040, 300, 620, 300, span(t, t25 - .2, t25 + .5), { top: "THE LAB'S OWN ESTIMATE", big: 'End of 2028', sub: span(t, tE - .1, tE) > 0 ? 'BETTER THAN EVEN' : ' ', gold: 1 });
      lab(ctx, 'LATER · MORE CAREFUL', 1350, 660, span(t, tC - .1, tC + .5), { size: 22 });
      ctx.restore();
      void tI;
    } };

  // ================================================================ S3 THE SCALE (who is talking)
  const LPAN = [960 - 520, 300 + 230];
  const S3 = { id: '1.26', out: { k: 'portal', lead: .6, dur: 1.5, win: [380, 330, 300, 169] },
    draw(ctx, t, s) {
      const t27 = s.r('1.27'), t28 = s.r('1.28'), tM = s.w('worth money'), t29 = s.r('1.29');
      K.ground(ctx, t, { glow: [960, 340, 1000, .3], stars: 30 });
      const tilt = -.5 * sineIO(span(t, t28 - .1, t28 + .9)) - .3 * sineIO(span(t, t29, t29 + .8)) + .5;
      const z = push(t, s, .04); ctx.save(); zoomAt(ctx, z, 960, 500);
      K.balance(ctx, t, { u: span(t, s.a - .4, s.a + .4), tilt,
        left: (c, x, y) => { K.sheet(c, x - 60, y - 6, span(t, t28 - .1, t28 + .6), { w: 120, h: 160, title: 'S-1', rot: -.08 }); K.sheet(c, x + 70, y - 6, span(t, t29 - .1, t29 + .6), { w: 120, h: 160, bars: span(t, t29 + .2, t29 + 1.4), rot: .07, seed: 3 }); },
        right: (c, x, y) => { c.save(); c.strokeStyle = GOLD.lit; c.lineWidth = 5; c.beginPath(); c.moveTo(x - 80, y - 20); c.lineTo(x - 10, y - 50); c.lineTo(x + 80, y - 120); c.stroke(); c.restore(); },
        lL: span(t, t27 - .1, t27) > 0 ? 'INTEREST' : null, lR: 'THE MEASUREMENT' });
      ctx.restore();
      K.question(ctx, 'Look at who is talking.', W / 2, 190, 64, env(t, s.a, t28, .4));
      lab(ctx, 'FILED TO GO PUBLIC · NOV 2026', 440, 210, env(t, t28, t29, .4), { size: 22 });
      lab(ctx, 'BEING AHEAD IS WORTH MONEY', 440, 250, env(t, tM - .1, t29, .4), { size: 20, col: INK.sub });
      lab(ctx, 'MUCH OF THE EVIDENCE IS REDACTED', 960, 200, env(t, t29 + .1, s.b + 1, .4), { size: 26 });
    } };

  // ================================================================ S4 THREE CAVEATS
  const S4 = { id: '1.30', out: { k: 'pull', lead: .45, dur: 1.15, win: [LPAN[0] - 200, LPAN[1] - 150, 400, 225] },
    draw(ctx, t, s) {
      const t31 = s.r('1.31'), t32 = s.r('1.32'), tM = s.w('middle of twenty thirty');
      K.ground(ctx, t, { glow: [960, 460, 1000, .3], stars: 30 });
      const z = push(t, s, .03); ctx.save(); zoomAt(ctx, z, 960, 500);
      const cw = 500, cy = 280, chh = 440, xs = [130, 710, 1290];
      const u1 = span(t, s.a - .3, s.a + .5), u2 = span(t, t31 - .3, t31 + .5), u3 = span(t, t32 - .3, t32 + .5);
      [u1, u2, u3].forEach((u, i) => K.panel(ctx, xs[i], cy + (1 - expoOut(clamp(u))) * 60, cw, chh, u, { fa: .8 }));
      // 1 · the first bend: mostly other reasons
      if (u1 > 0) { ctx.save(); ctx.globalAlpha *= u1; const x = xs[0] + 50, y = cy + 300; ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 220, y - 60); ctx.lineTo(x + 400, y - 220); ctx.stroke(); K.halo(ctx, x + 220, y - 60, 50, .6, GOLD.base, GOLD.core); ctx.restore();
        caps(ctx, 'THE FIRST BEND', xs[0] + cw / 2, cy + 60, u1, { size: 22, col: GOLD.lit, align: 'center' }); caps(ctx, 'MOSTLY OTHER FACTORS', xs[0] + cw / 2, cy + 380, u1, { size: 22, col: P.cream, align: 'center' }); caps(ctx, "THE LAB'S OWN READING", xs[0] + cw / 2, cy + 414, u1, { size: 15, col: INK.sub, align: 'center' }); }
      // 2 · one outside evaluator: a little under double
      if (u2 > 0) { K.speedDial(ctx, xs[1] + cw / 2, cy + 300, 170, t, { u: u2, v: 1 + .9 * sineIO(span(t, t31, t31 + 1.2)), line: 2 });
        caps(ctx, 'ONE OUTSIDE EVALUATOR', xs[1] + cw / 2, cy + 60, u2, { size: 22, col: GOLD.lit, align: 'center' }); caps(ctx, 'A LITTLE UNDER 2×', xs[1] + cw / 2, cy + 380, u2, { size: 22, col: P.cream, align: 'center' }); caps(ctx, 'METR', xs[1] + cw / 2, cy + 414, u2, { size: 15, col: INK.sub, align: 'center' }); }
      // 3 · a one-time jump: the leap moves to mid-2030
      if (u3 > 0) { const x0 = xs[2] + 50, x1 = xs[2] + cw - 50, y = cy + 260, X = (yr) => lerp(x0, x1, (yr - 2027) / 4); ctx.save(); ctx.globalAlpha *= u3; ctx.fillStyle = rgba(STEEL.deep, .9); ctx.fillRect(x0, y, x1 - x0, 5);
          for (const yr of [2027, 2029, 2031]) caps(ctx, String(yr), X(yr), y + 40, 1, { size: 16, col: INK.sub, align: 'center' });
          const m = lerp(X(2028.9), X(2030.5), sineIO(span(t, tM - .5, tM + .6))); ctx.setLineDash([6, 6]); ctx.strokeStyle = rgba(INK.sub, .8); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(X(2028.9), y - 40, 16, 0, 6.28); ctx.stroke(); ctx.setLineDash([]);
          K.halo(ctx, m, y - 40, 60, .6, GOLD.base, GOLD.core); ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(m, y - 40, 15, 0, 7); ctx.fill(); ctx.restore();
        caps(ctx, 'IF THE BEND WAS A ONE-TIME JUMP', xs[2] + cw / 2, cy + 60, u3, { size: 19, col: GOLD.lit, align: 'center' }); caps(ctx, 'THE LEAP: MID-2030', xs[2] + cw / 2, cy + 380, span(t, tM - .1, tM + .5), { size: 22, col: P.cream, align: 'center' }); caps(ctx, "ECONOMISTS' BACKUP MATH", xs[2] + cw / 2, cy + 414, u3, { size: 15, col: INK.sub, align: 'center' }); }
      ctx.restore();
    } };

  // ================================================================ S5 THE SCALE SETTLES
  const S5 = { id: '1.33', out: { k: 'slide', lead: .5, dur: 1.1, dir: -1 },
    draw(ctx, t, s) {
      const tR = s.w('looks real'), tG = s.w('is growing'), t34 = s.r('1.34');
      K.ground(ctx, t, { glow: [960, 340, 1000, .3], stars: 30 });
      const z = push(t, s, .04); ctx.save(); zoomAt(ctx, z, 960, 500);
      K.balance(ctx, t, { u: 1, tilt: lerp(-.25, .12, sineIO(span(t, s.a, tG + 1))),
        left: (c, x, y) => { K.sheet(c, x - 60, y - 6, 1, { w: 120, h: 160, title: 'S-1', rot: -.08 }); K.sheet(c, x + 70, y - 6, 1, { w: 120, h: 160, bars: 1, rot: .07, seed: 3 }); },
        right: (c, x, y) => { c.save(); c.strokeStyle = GOLD.lit; c.lineWidth = 5; c.beginPath(); c.moveTo(x - 80, y - 20); c.lineTo(x - 10, y - 50); c.lineTo(x + 80, y - 120); c.stroke(); c.restore(); },
        lL: 'CAVEATS', lR: 'THE MEASUREMENT' });
      ctx.restore();
      lab(ctx, 'SPEED-UP: REAL', 960, 170, span(t, tR - .2, tR + .4), { size: 30 });
      lab(ctx, "A.I.'S SHARE OF IT: GROWING", 960, 220, span(t, tG - .2, tG + .4), { size: 24, col: CYAN.core });
      gstamp(ctx, 'THE YEAR: SOFT', 960, 120 + 600, span(t, t34 - .1, t34 + .35), { size: 34 });
    } };

  return [S1, S2, S3, S4, S5];
}
