// Film 82 · c01 HOOK I (H.01–H.10).
// S1 'H.01' THE LEITBILD (thumbnail A): the gold globe of our words, bitten, its crumbs streaming into the machine's round port; you on the
//    rooftop. Frame 0 = the thumbnail type AI ATE / OUR INTERNET; on "built" it turns into BUILT ON / YOUR WORK and YOUR tile gets its gold
//    edge; the camera leans into that tile                                              carrier: PORTAL into your tile →
// S2 'H.02' THE DESK AT NIGHT: you from behind, the lamp, the window with the city; on the screen a stranger's question and your answer
//    typing: LATE AT NIGHT · FOR A STRANGER                                          carrier: PORTAL into the screen →
// S3 'H.03' THE CARDS: your answer (from the screen) slides into a row; REVIEW (H.03), POST (H.04), PHOTO (H.05, its caption types)
//                                                    carrier: PULL: the row of cards shrinks into a patch of tiles on the globe (S4) →
// S4 'H.06' IT'S ALL IN THERE: close on the globe, the camera pulls back to the whole world (H.07 MORE THAN ANY HUMAN); H.08 your tile
//    leaves along the stream: NOBODY ASKED; H.09 the way back stays a dashed empty line: $0; H.10 WHAT ARE YOU OWED?
// Hand-over to c02 (H.11): the same wide world, identical frame (S5 starts where S4 ends, its labels gone): an invisible 'cut'.
import * as K from '../lib/f82_kit.mjs';
const { W, H, P, rgba, clamp, lerp, span, sineIO, quartIO, expoOut, GOLD, CYAN, AMBER, INK, NIGHT, STEEL } = K;
const { lab, env, push, zoomAt, zr, head } = K;
const WG = K.WORLD.g, MINE = [WG.x - .28 * WG.r, WG.y - .18 * WG.r];
export const PORT = [K.WORLD.h.x + K.WORLD.h.r * .1, K.WORLD.h.y];
export const YOU_HEAD = [K.WORLD.you.x, K.WORLD.roof.y - 14 - K.WORLD.you.h * .92];
const cp = (z, f, p) => [f[0] + (p[0] - f[0]) * z, f[1] + (p[1] - f[1]) * z];

// a line of title type (Inter 600, like the thumbnail): segs = [[text, col]]; u rise
function titleLine(ctx, segs, x, y, size, u) {
  if (u <= 0) return; let xx = x;
  for (const [s, col] of segs) { K.maskLine(ctx, [[s, 0]], xx, y, size, K.rise(u), { serif: false, weight: 600, glow: true, col }); xx += K.measure(s + ' ', size, false, 600); }
}

export default async function c01(Tm, R) {
  // ================================================================ S1 THE LEITBILD
  const z1 = (t) => 1 + .17 * sineIO(span(t, .3, R['H.02'] + .3));
  const S1 = { id: 'H.01', out: { k: 'portal', lead: .55, dur: 1.35, ease: sineIO, win: (t) => zr([MINE[0] - 80, MINE[1] - 45, 160, 90], z1(t), MINE[0], MINE[1]) },
    draw(ctx, t, s) {
      const tB = s.w('built', 0, 1.5), z = z1(t);
      ctx.save(); zoomAt(ctx, z, MINE[0], MINE[1]);
      K.world(ctx, t, { globe: { mine: span(t, tB + .1, tB + .9) }, you: { look: .7 } });
      ctx.restore();
      const o1 = 1 - span(t, tB - .35, tB + .05), i2 = span(t, tB + .05, tB + .6);
      if (o1 > 0) { titleLine(ctx, [['AI ATE', P.cream], ['OUR', P.coat]], 80, 250, 112, o1); titleLine(ctx, [['INTERNET', P.cream]], 80, 375, 112, o1); }
      titleLine(ctx, [['BUILT ON', P.cream]], 80, 250, 112, i2); titleLine(ctx, [['YOUR', GOLD.lit], ['WORK', P.cream]], 80, 375, 112, span(t, tB + .25, tB + .8));
    } };

  // ================================================================ S2 THE DESK AT NIGHT
  const SCR = [800, 300, 480, 270];   // the monitor's screen (16:9)
  const S2 = { id: 'H.02', out: { k: 'portal', lead: .5, dur: 1.2, win: (t, s) => zr(SCR, push(t, s, .05), 1040, 470) },
    draw(ctx, t, s) {
      const tL = s.w('late at night', 0, s.a + 2), tS = s.w('stranger', 0, s.a + 3.4), z = push(t, s, .05);
      ctx.save(); zoomAt(ctx, z, 1040, 470);
      // the room: wall, window with the night city and a moon
      ctx.fillStyle = K.lin(ctx, 0, 0, 0, H, [[0, '#0d1436'], [1, '#080c26']]); ctx.fillRect(-W, -H, W * 3, H * 3);
      ctx.save(); ctx.beginPath(); ctx.rect(1330, 90, 520, 520); ctx.clip();
      K.sky(ctx, t, { hor: 640, stars: 30 }); ctx.save(); ctx.translate(1330, 0); ctx.scale(.42, .6); K.city(ctx, t, { y: 1060, lit: .5, seed: 9 }); ctx.restore();
      ctx.fillStyle = rgba(GOLD.core, .85); ctx.beginPath(); ctx.arc(1730, 190, 26, 0, 7); ctx.fill(); K.halo(ctx, 1730, 190, 120, .3, GOLD.lit, GOLD.core);
      ctx.restore();
      ctx.strokeStyle = '#1a2458'; ctx.lineWidth = 18; ctx.strokeRect(1330, 90, 520, 520); ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(1590, 90); ctx.lineTo(1590, 610); ctx.moveTo(1330, 350); ctx.lineTo(1850, 350); ctx.stroke();
      // the lamp's warm pool, the desk
      K.halo(ctx, 560, 560, 520, .32, AMBER.base, AMBER.lit);
      ctx.fillStyle = K.lin(ctx, 0, 700, 0, 1080, [[0, '#1b2350'], [1, '#0a0f2c']]); ctx.fillRect(-200, 700, W + 400, 500);
      ctx.fillStyle = rgba(GOLD.lit, .18); ctx.fillRect(-200, 700, W + 400, 3);
      ctx.strokeStyle = '#26305e'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(470, 700); ctx.lineTo(500, 520); ctx.lineTo(600, 470); ctx.stroke();
      ctx.fillStyle = '#2d3a72'; ctx.beginPath(); ctx.moveTo(560, 440); ctx.lineTo(660, 470); ctx.lineTo(620, 520); ctx.closePath(); ctx.fill(); K.halo(ctx, 625, 505, 90, .6, AMBER.lit, AMBER.core);
      // the monitor
      ctx.fillStyle = '#1a2250'; ctx.fillRect(1010, 600, 60, 100); ctx.fillRect(950, 690, 180, 14);
      ctx.fillStyle = '#0a0f2c'; ctx.beginPath(); ctx.roundRect(SCR[0] - 18, SCR[1] - 18, SCR[2] + 36, SCR[3] + 36, 12); ctx.fill();
      K.halo(ctx, SCR[0] + SCR[2] / 2, SCR[1] + SCR[3] / 2, 520, .28, '#6f8de0', '#b9ccff');
      ctx.save(); ctx.beginPath(); ctx.rect(...SCR); ctx.clip(); ctx.fillStyle = '#0f1740'; ctx.fillRect(...SCR);
      // on the screen: the stranger's question (top) and your answer typing
      K.card(ctx, t, { x: SCR[0] + SCR[2] / 2, y: SCR[1] + 62, w: 420, kind: 'q', u: 1, seed: 3 });
      K.card(ctx, t, { x: SCR[0] + SCR[2] / 2, y: SCR[1] + 300, w: 420, kind: 'answer', u: span(t, s.a - .2, s.a + .3), type: span(t, s.a + .2, tS + .6), mine: span(t, tS, tS + .6), seed: 11 });
      ctx.restore();
      // you, from behind, at the desk (the desk hides the legs)
      K.du(ctx, 640, 1240, 640, { view: 'back', hood: false, armR: [.32, .62], armL: [-.32, -.62], look: .05 + .03 * Math.sin(t * .7), light: -1, back: .9 });
      ctx.restore();
      lab(ctx, 'LATE AT NIGHT', 1590, 680, env(t, tL, s.b - .2, .5), { size: 28 });
      lab(ctx, 'FOR A STRANGER', 1040, 228, env(t, tS - .1, s.b - .2, .5), { size: 24, col: STEEL.lit });
    } };

  // ================================================================ S3 THE CARDS
  const SLOT = [330, 760, 1190, 1620], CY = 470, CW = 380;
  const KINDS = [['answer', 'ANSWER', 11], ['review', 'REVIEW', 12], ['post', 'POST', 13], ['photo', 'PHOTO', 14]];
  const S3 = { id: 'H.03', out: { k: 'pull', lead: .45, dur: 1.4, win: () => zr([MINE[0] - 120, MINE[1] - 68, 240, 135], 3, MINE[0], MINE[1]) },
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [960, 470, 1000, .32], stars: 40 });
      const tR = s.r('H.03'), tP = s.r('H.04'), tF = s.r('H.05'), tC = s.w('caption', 0, tF + 1);
      const z = 1.03 + .04 * sineIO(span(t, s.a, s.b));
      ctx.save(); zoomAt(ctx, z, 960, 470);
      // the answer card arrives big from the screen and moves to slot 1
      const m = quartIO(span(t, tR - .35, tR + .55));
      const arr = [0, tR + .35, tP - .05, tF - .05], DY = [-12, 22, -16, 18], ROT = [-.03, .022, -.016, .026];
      K.halo(ctx, 960, 470, 900, .12, GOLD.base, GOLD.lit);
      KINDS.forEach(([kind, label, seed], i) => {
        if (i === 0) K.card(ctx, t, { x: lerp(960, SLOT[0], m), y: lerp(470, CY + DY[0], m), w: lerp(840, CW, m), kind, u: 1, type: 1, mine: 1, rot: ROT[0] * m, label: m > .6 ? label : '', seed });
        else { const u = span(t, arr[i], arr[i] + .8); K.card(ctx, t, { x: SLOT[i] + (1 - expoOut(u)) * 140, y: CY + DY[i], w: CW, kind, u, rot: ROT[i], type: i === 3 ? span(t, tC - .3, tC + 1.2) : 1, mine: span(t, arr[i] + .5, arr[i] + 1.1), label, seed }); }
      });
      ctx.restore();
      lab(ctx, 'ALL YOURS', 960, 760, env(t, tF + 1.6, s.b - .3, .5), { size: 26, col: P.coat });
    } };

  // ================================================================ S4 IT'S ALL IN THERE · NOBODY ASKED · NOBODY PAID
  const S4 = { id: 'H.06', out: { k: 'cut' },
    draw(ctx, t, s) {
      const t7 = s.r('H.07'), t8 = s.r('H.08'), t9 = s.r('H.09'), t10 = s.r('H.10');
      const zb = lerp(3, 1, sineIO(span(t, t7 - .4, t7 + 2.8))), f = MINE;
      ctx.save(); zoomAt(ctx, zb, f[0], f[1]);
      const res = K.world(ctx, t, { globe: { mine: 1 - span(t, t8 + .3, t8 + .9) }, you: { look: lerp(.25, .85, span(t, t8 - .4, t8 + .6)) } });
      // H.08: your tile leaves along the stream
      const p = span(t, t8 + .2, t8 + 2.6);
      if (p > 0 && p < 1) { const a = MINE, c = [1420, 230], b = PORT, q = 1 - sineIO(p), e = sineIO(p), x = q * q * a[0] + 2 * q * e * c[0] + e * e * b[0], y = q * q * a[1] + 2 * q * e * c[1] + e * e * b[1], sz = lerp(18, 8, e);
        K.halo(ctx, x, y, 60, .5, GOLD.lit, GOLD.core); ctx.fillStyle = GOLD.core; ctx.fillRect(x - sz / 2, y - sz / 2, sz, sz); ctx.strokeStyle = P.coat; ctx.lineWidth = 3; ctx.strokeRect(x - sz * .8, y - sz * .8, sz * 1.6, sz * 1.6); }
      // H.09: the way back is a dashed empty line
      const d = span(t, t9 + .1, t9 + 1.3) * (1 - span(t, s.b - .7, s.b - .15));
      if (d > 0) { ctx.save(); ctx.strokeStyle = rgba(P.cream, .55 * clamp(d * 2)); ctx.lineWidth = 3; ctx.setLineDash([12, 12]); ctx.lineDashOffset = t * 10; ctx.beginPath(); const N = 40, a = [PORT[0] - 60, PORT[1] + 160], b = [YOU_HEAD[0] + 90, YOU_HEAD[1] - 20], c = [1150, 900];
        for (let i = 0; i <= N * sineIO(d); i++) { const u = i / N, q = 1 - u, x = q * q * a[0] + 2 * q * u * c[0] + u * u * b[0], y = q * q * a[1] + 2 * q * u * c[1] + u * u * b[1]; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore(); }
      ctx.restore();
      const kz = zb < 1.05 ? 1 : 0;
      lab(ctx, 'MORE THAN ANY HUMAN', 1370, 690, env(t, t7 + 1.6, t8 + .2, .5) * kz, { size: 26 });
      lab(ctx, 'NOBODY ASKED', 470, 650, env(t, t8 + .1, t9 + .3, .4), { size: 32, col: P.cream });
      head(ctx, [['$0', .5]], 700, 760, 84, env(t, t9 + 1.0, s.b - .7, .4));
      lab(ctx, 'NOBODY PAID', 470, 650, env(t, t9 + .3, t10 + .1, .4), { size: 32, col: P.cream });
      head(ctx, 'WHAT ARE', 90, 560, 96, env(t, t10 + .05, s.b - .35, .5), { align: 'left' });
      head(ctx, [['YOU', .9], [' OWED?', 0]], 90, 660, 96, env(t, t10 + .3, s.b - .35, .5), { align: 'left' });
    } };

  return [S1, S2, S3, S4];
}
