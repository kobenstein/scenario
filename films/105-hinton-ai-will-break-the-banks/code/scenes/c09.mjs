// Film 105 · c09 ACT 3 end: the channel, the leitbild, the question (3.30–3.37). Mid-roll 3 is the HARD CUT after S336.
// S330 '3.30' the channel's gold ring, small people walk in and stand round it: THIS CHANNEL EXISTS FOR ONE REASON · goes well · for
//      everybody · 3.31 the ring pulses: Want that too? · 3.32 click: SUBSCRIBE                       carrier: IRIS out of the ring →
// S333 '3.33' LEITBILD anchor 2: the bank with the golden crack, you on the steps, the crack glows: THE PART · no saver can fix ·
//      3.34 in your hands the coin splits in three: YOU CAN · split your money · 3.35 the crack lights top to bottom: A BANK CANNOT ·
//      split itself                                                                                 carrier: IRIS out of the crack →
// S336 '3.36' one bank; three gold streams run into it: PAYCHECK · MORTGAGE · PENSION · ALL RUN THROUGH BANKS · 3.37 the bank moves to
//      the middle, an arc rises over it: Who protects the bank?            carrier: HARD CUT (mid-roll 3; the arc becomes the shield dome of 4.01)
import * as K from '../lib/f105_kit.mjs';
import * as Q from '../lib/f102_parts.mjs';
const { W, H, P, rgba, clamp, lerp, span, sineIO, expoOut, big, caps, GOLD, INK, env, prng } = K;

// small people walk in and stand on an ellipse round (cx, cy), facing it; u 0..1 how many have arrived
function ringPeople(ctx, t, u, cx, cy, rx, ry, n = 22, seed = 330) {
  const r = prng(seed), list = [];
  for (let i = 0; i < n; i++) { const a = lerp(.12, .88, i / (n - 1)) * Math.PI + (r() - .5) * .08, x = cx + Math.cos(a) * rx * (.92 + r() * .16), y = cy + Math.sin(a) * ry * (.9 + r() * .2); list.push([x, y, 74 + r() * 30, r(), x < cx ? -1 : 1]); }
  list.sort((p, q) => p[1] - q[1]);
  for (const [x, y, h, d, side] of list) { const k = sineIO(span(u, d * .55, d * .55 + .45)); if (k <= 0) continue; const x0 = side < 0 ? -80 : W + 80, xx = lerp(x0, x, k), walking = k < 1;
    K.person(ctx, xx, y, h, { walk: walking ? t * 7 + d * 9 : undefined, pose: walking ? 'walk' : 'look', dir: walking ? -side : (x < cx ? 1 : -1), look: .35, light: 1, back: .6, view: walking ? 'side' : 'back', rim: GOLD.lit }); }
}

export default async function c09(Tm, R) {
  // ================================================================ S330 THE CHANNEL · SUBSCRIBE
  const RC = [600, 430, 240];
  const S330 = { id: '3.30', out: { k: 'iris', lead: .35, dur: 1.2, pushA: .5, rim: GOLD.core, flare: false, c: RC },
    draw(ctx, t, s) {
      const r30 = s.r('3.30'), r31 = s.r('3.31'), r32 = s.r('3.32'), tWell = s.w('goes well', 0, r30 + 4.6), tEv = s.w('everybody', 0, r30 + 5.4), tSub = s.w('subscribe', 0, r32 + .1);
      K.ground(ctx, t, { glow: [RC[0], RC[1], 900, .42], stars: 70, seed: 330 });
      ringPeople(ctx, t, span(t, s.a, tEv + .6), RC[0], RC[1] + 40, 440, 330);
      const su = span(t, s.a - .1, s.a + 1.3), click = span(t, tSub - .05, tSub + .3), pulse = env(t, r31 - .1, r32, .3, .3) * (.5 + .5 * Math.sin(t * 9)) + span(t, tSub + .1, tSub + .9);
      Q.subscribeRing(ctx, RC[0], RC[1], RC[2], t, { u: su, click, pulse: clamp(pulse) });
      const x = 1390, ta = env(t, r30 - .1, r31 - .15, .4, .3);
      caps(ctx, 'THIS CHANNEL EXISTS', x, 300, ta, { size: 30, col: INK.sub, align: 'center', spacing: .22 });
      caps(ctx, 'FOR ONE REASON', x, 342, ta, { size: 30, col: INK.sub, align: 'center', spacing: .22 });
      big(ctx, 'goes well', x, 470, 100, ta * span(t, tWell - .2, tWell + .4), { align: 'center' });
      big(ctx, [['for everybody', .8]], x, 580, 100, ta * span(t, tEv - .2, tEv + .4), { align: 'center' });
      big(ctx, 'Want that too?', x, 470, 100, env(t, r31 - .1, s.b, .3, .3), { align: 'center' });
      caps(ctx, 'SUBSCRIBE', x, 560, span(t, tSub - .1, tSub + .3), { size: 40, col: GOLD.lit, align: 'center', spacing: .3 });
    } };

  // ================================================================ S333 LEITBILD 2: THE PART NO SAVER CAN FIX
  const cam3 = (t, s) => ({ z: 1.02 + .07 * sineIO(span(t, s.a, s.b)), fx: 1440, fy: 520, x: 0, y: -10 * sineIO(span(t, s.a, s.b)) });
  const S333 = { id: '3.33', out: { k: 'iris', lead: .3, dur: 1.15, pushA: .8, rim: '#fff2c4', flare: true, c: (t, s) => { const c = cam3(t, s); return [c.fx + (1450 - c.fx) * c.z, c.fy + c.y + (480 - c.fy) * c.z, 34]; } },
    draw(ctx, t, s) {
      const r33 = s.r('3.33'), r34 = s.r('3.34'), r35 = s.r('3.35'), tFix = s.w('fix', 0, r33 + 1.9), tSplit = s.w('split', 0, r34 + .3), tItself = s.w('itself', 0, r35 + 1.3);
      K.leitbild(ctx, t, { cam: cam3(t, s), breath: 1 + .8 * span(t, tFix - .4, tFix + .3) + 1.2 * span(t, r35 - .2, r35 + .6), coins: span(t, tSplit - .3, tSplit + 1.1) });
      const a1 = env(t, r33 - .1, r34 - .15, .4, .3), a2 = env(t, r34 - .1, r35 - .15, .4, .3), a3 = span(t, r35 - .1, r35 + .4);
      caps(ctx, 'THE PART', 112, 330, a1, { size: 46, col: GOLD.lit, spacing: .24 });
      big(ctx, 'no saver', 104, 470, 120, a1 * span(t, r33 + .9, r33 + 1.4)); big(ctx, [['can fix', .8]], 104, 610, 120, a1 * span(t, tFix - .3, tFix + .3));
      caps(ctx, 'YOU CAN', 112, 330, a2, { size: 46, col: GOLD.lit, spacing: .24 });
      big(ctx, 'split', 104, 470, 120, a2 * span(t, tSplit - .2, tSplit + .3)); big(ctx, [['your money', .8]], 104, 610, 120, a2 * span(t, tSplit + .2, tSplit + .7));
      caps(ctx, 'A BANK CANNOT', 112, 330, a3, { size: 46, col: GOLD.lit, spacing: .24 });
      big(ctx, 'split', 104, 470, 120, a3 * span(t, r35 + .7, r35 + 1.2)); big(ctx, [['itself', .9]], 104, 610, 120, a3 * span(t, tItself - .3, tItself + .3));
    } };

  // ================================================================ S336 PAYCHECK · MORTGAGE · PENSION → ONE BANK · WHO PROTECTS IT?
  const BY = 800, BW = 560, ARC = 470;
  const S336 = { id: '3.36', out: { k: 'cut' },
    draw(ctx, t, s) {
      const r36 = s.r('3.36'), r37 = s.r('3.37'), tW = [s.w('paycheck', 0, r36 + .3), s.w('mortgage', 0, r36 + 1.1), s.w('pension', 0, r36 + 1.9)], tRun = s.w('run through', 0, r36 + 3);
      K.ground(ctx, t, { glow: [1100, 560, 1000, .38], stars: 50, seed: 336 });
      const mv = sineIO(span(t, r37 - .5, r37 + .5)), bx = lerp(1240, 960, mv), G = K.templeGeo(bx, BY, BW), [dx, dy] = [G.door[0] + G.door[2] / 2, G.door[1] + G.door[3] * .5];
      ctx.fillStyle = rgba(K.STEEL.lit, .2); ctx.fillRect(-W, BY, W * 3, 3);
      // the three streams
      const names = ['PAYCHECK', 'MORTGAGE', 'PENSION'], ys = [470, 600, 730], fade = 1 - span(t, r37 - .5, r37);
      names.forEach((nm, i) => { const k = span(t, tW[i] - .4, tW[i] + .6) * fade; if (k <= 0) return; const y0 = ys[i];
        ctx.save(); ctx.strokeStyle = rgba(GOLD.lit, .85 * k); ctx.lineWidth = 6; ctx.setLineDash([22, 14]); ctx.lineDashOffset = -t * 90; ctx.beginPath(); ctx.moveTo(-40, y0);
        const p = sineIO(k); ctx.bezierCurveTo(lerp(-40, dx, .45), y0, lerp(-40, dx, .6), dy, lerp(-40, dx, p), lerp(y0, dy, p * p)); ctx.stroke(); ctx.restore();
        caps(ctx, nm, 250, y0 - 26, k, { size: 36, col: P.cream, spacing: .22 }); });
      K.temple(ctx, bx, BY, BW, { lit: .55, glow: .5, door: .4 + .5 * span(t, tRun - .3, tRun + .4) * fade, t, seed: 36 });
      caps(ctx, 'ALL RUN THROUGH BANKS', 960, 170, env(t, tRun - .3, r37 - .2, .4, .3), { size: 38, col: GOLD.lit, align: 'center', spacing: .22 });
      // 3.37 the arc over the bank, the question
      const au = span(t, r37 - .1, r37 + 1.1);
      if (au > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (const [lw, al] of [[18, .1], [6, .35], [2.5, .95]]) { ctx.strokeStyle = rgba(GOLD.lit, al); ctx.lineWidth = lw; ctx.beginPath(); ctx.arc(960, BY, ARC, Math.PI, Math.PI + Math.PI * sineIO(au)); ctx.stroke(); } ctx.restore(); }
      big(ctx, [['Who protects the bank?', .5]], 960, 200, 96, span(t, r37 + .2, r37 + .8), { align: 'center' });
    } };
  return [S330, S333, S336];
}
