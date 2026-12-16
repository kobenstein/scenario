// Film 82 · c03 ACT 1 "Who already pays — and what's inside" (1.01–1.15 + clip K2, both variants).
// S10 '1.01' INSIDE THE PORT: rings recede to the gold core, tiles stream in; 1.02 post cards ride in: plate META · FACEBOOK · INSTAGRAM,
//    PUBLIC POSTS; 1.03 a profile card + the switch AI TRAINING standing ON: plate LINKEDIN, ON BY DEFAULT
//                                                   carrier: PULL: the tunnel shrinks back into the port of the machine (S11) →
// S11 '1.04' ONE LIT OFFICE: the machine's face, one window, a person writing late; 1.05 the paper comes out of the window: INTERNAL PAPER ·
//    2023, stamp MADE PUBLIC · SEP 2026                                carrier: PORTAL into the paper →
// S12 '1.06' THE MEMO QUOTE: the exact words rise as spoken; 1.07 it shrinks onto one window among hundreds: ONE EMPLOYEE; 1.08 the
//    statement on cream paper, exact words; 1.09 it is set aside: filed           carrier: PULL into a page of the stream (S13) →
// S13 '1.10' THEFT? · LEARNING? over the stream from the globe into the machine; 1.11 LEARNING lights; 1.12 name card SAM ALTMAN · CEO, OPENAI:
//    ONE OF THE COMPANIES BEING SUED          carrier: K2 clip (openFn out of the name card) or IRIS into the FAIR USE card (K2e) →
// S14 'K2e' FAIR USE (ERSATZ variant; with the clip it starts at 1.13): an original page and a transformed page beside it: TRANSFORMS ·
//    DOESN'T REPLACE; 1.13 a weight settles on it: A SERIOUS ARGUMENT        carrier: PORTAL into the original page →
// S15 '1.14' YOU READ: you under the lamp, a book, pages turn             carrier: PULL into the court's doorway (S16) →
// S16 '1.15' NO RULING YET: the court as a plain building sign, an empty verdict line, a caret
// Hand-over to c04 (2.01): PAN (the camera trucks right along the strip of deals).
import * as K from '../lib/f82_kit.mjs';
import { clipShot, openFn } from './clips82.mjs';
const { W, H, P, rgba, clamp, lerp, span, sineIO, quartIO, expoOut, GOLD, CYAN, AMBER, INK, NIGHT, STEEL, PAPER } = K;
const { lab, env, push, zoomAt, zr, head } = K;
const cp = (z, f, p) => [f[0] + (p[0] - f[0]) * z, f[1] + (p[1] - f[1]) * z];

export default async function c03(Tm, R) {
  // ================================================================ S10 INSIDE THE PORT
  const CORE = [1180, 470], HB = { x: 560, y: 450, r: 240 };
  const S10 = { id: '1.01', out: { k: 'pull', lead: .5, dur: 1.4, win: [HB.x - 90, HB.y - 50, 180, 101] },
    draw(ctx, t, s) {
      const t2 = s.r('1.02'), t3 = s.r('1.03'), tD = s.w('default', 0, t3 + 3.5), z = push(t, s, .06);
      ctx.save(); zoomAt(ctx, z, ...CORE);
      K.tunnel(ctx, t, { x: CORE[0], y: CORE[1], R: 1000, feed: .2, pk: .7 });   // a calm flow inward (was the busiest shot of the film)
      // post cards ride into the core (1.02), one after another
      for (let i = 0; i < 7; i++) { const t0 = t2 + .4 + i * .9; K.intoCore(ctx, t, { p0: [170 + (i % 3) * 140, 520 + (i % 4) * 70], p1: CORE, k: span(t, t0, t0 + 2.6), kind: i % 3 === 2 ? 'photo' : 'post', w: 240, seed: 20 + i, a: 1 - span(t, t3 - .5, t3) }); }
      ctx.restore();
      const m = env(t, t2 + .1, t3 - .1, .5);
      K.nameplate(ctx, 'META', 400, 190, m, { sub: 'FACEBOOK · INSTAGRAM', size: 30 });
      lab(ctx, 'PUBLIC POSTS', 400, 330, env(t, s.w('public', 0, t2 + 3.3) - .1, t3 - .1, .4), { size: 30, col: P.cream });
      const l = env(t, t3 + .05, s.b + 1, .5);
      K.nameplate(ctx, 'LINKEDIN', 420, 230, l, { size: 30 });
      K.card(ctx, t, { x: 420, y: 470, w: 380, kind: 'profile', u: span(t, t3 + .3, t3 + 1.1), seed: 31, a: l });
      K.toggle(ctx, 470, 700, 96, span(t, tD - .9, tD - .4), { label: 'AI TRAINING', a: l, state: true });
      lab(ctx, 'ON BY DEFAULT', 420, 800, env(t, tD - .1, s.b + 1, .4), { size: 30, col: CYAN.body });
    } };

  // ================================================================ S11 ONE LIT OFFICE · THE PAPER
  const WIN = [1232, 422], PAPR = [1060, 230, 420, 540];
  const z11 = (t) => 1 + .55 * sineIO(span(t, R['1.04'] + .2, R['1.05'] + .3));
  const S11 = { id: '1.04', out: { k: 'portal', lead: .5, dur: 1.3, win: [PAPR[0] + 40, PAPR[1] + 120, 340, 191] },
    draw(ctx, t, s) {
      const t5 = s.r('1.05'), tO = s.w('open', 0, t5 + 2.8), z = z11(t);
      ctx.save(); zoomAt(ctx, z, ...WIN);
      K.sky(ctx, t, { hor: 900, stars: 70 }); K.city(ctx, t, { y: 1150, lit: .4, seed: 5, depth: .7, a: .7 });
      const hr = K.hull(ctx, t, { ...HB, win: 1, litWin: 16, glow: .6, feed: .5 });
      const g = .6 + .4 * Math.sin(t * 1.7) ** 2; K.halo(ctx, WIN[0], WIN[1], 140, .45 * g, GOLD.lit, GOLD.core); void hr;
      ctx.restore();
      const du = span(t, t5 - .1, t5 + .9);
      K.doc(ctx, t, { x: PAPR[0], y: PAPR[1], w: PAPR[2], h: PAPR[3], u: du, rot: .02, head: 'MICROSOFT · INTERNAL', title: 'Internal paper', date: '2023', lines: [null, null, null, null, null, null] });
      lab(ctx, 'INTERNAL PAPER · 2023', 1270, 840 - 20, env(t, t5 + .5, s.b + 1, .4), { size: 24, col: P.cream });
      K.gstamp(ctx, 'MADE PUBLIC · SEP 2026', 1270, 690, span(t, tO - .2, tO + .3), { size: 30, rot: -.08 });
      lab(ctx, 'ONE SCIENTIST', 560, 150, env(t, s.w('scientists', 0, s.a + 1.2), t5 + .2, .4), { size: 30, col: P.cream });
    } };

  // ================================================================ S12 THE QUOTE · ONE EMPLOYEE · THE STATEMENT
  const Q1 = 'the largest theft of labor in human history';
  const Q2 = "one employee's individual perspective, are not a legal analysis, and do not represent the company's views.";
  const S12 = { id: '1.06', out: { k: 'pull', lead: .5, dur: 1.4, win: [1000, 300, 220, 124] },
    draw(ctx, t, s) {
      const t7 = s.r('1.07'), t8 = s.r('1.08'), t9 = s.r('1.09');
      K.ground(ctx, t, { glow: [960, 420, 1000, .3], stars: 30 });
      const tq = K.quoteTimes(Tm, '"the', 'history."', s.a - .5) || K.quoteTimes(Tm, 'the', 'history', s.a - .5);
      const sh = sineIO(span(t, t7 - .1, t7 + 1.0)), out1 = span(t, t8 - .4, t8 + .1);
      // the windows (one employee among hundreds) appear as the quote shrinks onto one of them
      const gw = env(t, t7 + .2, t8 + .2, .6);
      if (gw > 0) { const r = K.prng(9); for (let j = 0; j < 7; j++) for (let i = 0; i < 16; i++) { const x = 300 + i * 84, y = 180 + j * 84, lit = i === 9 && j === 3; ctx.fillStyle = lit ? rgba(GOLD.lit, gw) : rgba(r() < .5 ? '#e9cf98' : NIGHT.d, (r() < .5 ? .35 : .9) * gw); ctx.fillRect(x, y, 56, 64); }
        K.halo(ctx, 300 + 9 * 84 + 28, 180 + 3 * 84 + 32, 120, .5 * gw, GOLD.lit, GOLD.core); }
      ctx.save(); const qx = lerp(960, 300 + 9 * 84 + 28, sh), qy = lerp(0, 180 + 3 * 84 + 32 - 470, sh), k = lerp(1, .05, sh); ctx.translate(qx, 470 + qy); ctx.scale(k, k); ctx.translate(-960, -470);
      K.qcard(ctx, t, { x: 960, y: 380, w: 1400, size: 70, u: span(t, s.a - .2, s.a + .5), quote: Q1, times: tq, name: 'MICROSOFT SCIENTIST', src: 'INTERNAL PAPER, 2023', out: sh > .98 ? 1 : 0, warm: ['theft'] });
      ctx.restore();
      lab(ctx, 'ONE EMPLOYEE', 960, 820, env(t, t7 + .5, t8 - .1, .4), { size: 30, col: P.cream });
      const t2q = K.quoteTimes(Tm, '"one', 'views."', t8 - .5) || K.quoteTimes(Tm, 'one', 'views', t8 - .5);
      const fi = sineIO(span(t, t9 + .1, t9 + 1.2));
      ctx.save(); ctx.translate(lerp(0, -560, fi), lerp(0, 120, fi)); const sc = lerp(1, .45, fi); zoomAt(ctx, sc, 960, 300);
      K.paperQuote(ctx, t, { x: 960, y: 150, w: 1340, size: 58, u: span(t, t8 - .2, t8 + .6), quote: Q2, times: t2q, name: fi < .3 ? 'MICROSOFT · STATEMENT' : '', src: fi < .3 ? 'SEPTEMBER 2026' : '' });
      ctx.restore();
      lab(ctx, 'FILED', 420, 700, env(t, t9 + .9, s.b + 1, .4), { size: 26, col: INK.sub });
    } };

  // ================================================================ S13 THEFT? · LEARNING? · THE BUILDER
  const F13 = [1380, 380], z13 = (t) => 1.25 - .08 * sineIO(span(t, R['1.10'], R['1.12'] + 1));
  const S13 = { id: '1.10', out: (next) => (next && next.clip ? { k: 'fn', lead: .1, dur: .9, fn: openFn([720, 330, 480]) } : { k: 'iris', lead: .45, dur: 1.2, c: [960, 300, 30] }),
    draw(ctx, t, s) {
      const t11 = s.r('1.11'), t12 = s.r('1.12'), tA = s.w('Sam Altman', 0, t12 + 3), z = z13(t), dim = span(t, t12 + .6, tA);
      ctx.save(); zoomAt(ctx, z, ...F13);
      K.world(ctx, t, { globe: { mine: 0, speed: lerp(.14, .22, span(t, t11, t11 + 1)) }, you: false, roof: false });
      ctx.restore();
      if (dim > 0) { ctx.fillStyle = rgba(P.night0, .62 * dim); ctx.fillRect(0, 0, W, H); }
      const lu = span(t, t11 + .2, t11 + .9), o = 1 - dim;
      head(ctx, [['THEFT?', 0]], 330, 230, 110, env(t, s.w('theft', 0, s.a + .4) - .1, s.b + 1, .4) * o, { a: lerp(1, .35, lu) });
      head(ctx, [['LEARNING?', lu]], 1420, 790, 110, env(t, s.w('learning', 0, s.a + 2.3) - .1, s.b + 1, .4) * o);
      K.nameC(ctx, 'Sam Altman', 'CEO, OPENAI', 960, 470, span(t, tA - .3, tA + .5));
      lab(ctx, 'ONE OF THE COMPANIES BEING SUED', 960, 640, span(t, s.w('being sued', 0, tA + 2.4) - .2, s.w('being sued', 0, tA + 2.4) + .4), { size: 24, col: P.cream });
    } };
  const SK2 = clipShot(Tm, R, 'K2', '1.13', { into: [1080, 250, 420] });

  // ================================================================ S14 FAIR USE (ERSATZ 'K2e'; with the clip from '1.13') · A SERIOUS ARGUMENT
  const PG = [[560, 230, 330, 430], [1030, 230, 330, 430]];
  const fairDraw = (ctx, t, s) => {
    const t13 = s.r('1.13'), tT = s.w('transforms', 0, s.a + 4.6), tR = s.w('replacing', 0, s.a + 6.7), z = push(t, s, .05);
    K.ground(ctx, t, { glow: [960, 450, 1000, .32], stars: 30 });
    ctx.save(); zoomAt(ctx, z, 960, 450);
    head(ctx, 'FAIR USE', 960, 160, 92, span(t, s.w('fair use', 0, s.a + 3) - .2, s.w('fair use', 0, s.a + 3) + .4) || (s.a > t13 - 1 ? 1 : 0));
    // the original page and the transformed page beside it (a different layout, not a copy)
    K.doc(ctx, t, { x: PG[0][0], y: PG[0][1], w: PG[0][2], h: PG[0][3], u: span(t, s.a - .1, s.a + .6), rot: -.02, head: 'ORIGINAL', lines: [null, null, null, null, null, null, null] });
    const tu = span(t, tT - .2, tT + .7);
    if (tu > 0) { K.arrow(ctx, [905, 445], [1010, 445], span(t, tT - .3, tT + .2), { col: GOLD.lit }); K.card(ctx, t, { x: PG[1][0] + 165, y: PG[1][1] + 215, w: 330, kind: 'gen', u: tu, seed: 51 }); }
    lab(ctx, 'TRANSFORMS', 1195, 720, env(t, tT, s.b + 1, .4), { size: 26, col: GOLD.lit });
    lab(ctx, "DOESN'T REPLACE", 725, 720, env(t, tR, s.b + 1, .4), { size: 26, col: P.cream });
    K.weight(ctx, t, 960, 700, 110, span(t, t13 + .1, t13 + .9));
    ctx.restore();
    K.nameplate(ctx, 'OPENAI', 1530, 300, env(t, s.w('company', 0, s.a + .3), s.b + 1, .5), { size: 22 });
    K.nameplate(ctx, 'MICROSOFT', 1530, 380, env(t, s.w("Microsoft's", 0, s.a + 1.5), s.b + 1, .5), { size: 22 });
    lab(ctx, 'A SERIOUS ARGUMENT', 960, 810, env(t, t13 + .5, s.b + 1, .4), { size: 30, col: P.cream });
  };
  const fairOut = { k: 'portal', lead: .5, dur: 1.3, win: [PG[0][0] + 20, PG[0][1] + 120, 290, 163] };
  const S14 = R['K2e'] != null ? { id: 'K2e', out: fairOut, draw: fairDraw } : { id: '1.13', out: fairOut, draw: fairDraw };

  // ================================================================ S15 YOU READ
  const DOOR = [890, 520, 140, 79];
  const S15 = { id: '1.14', out: { k: 'pull', lead: .45, dur: 1.3, win: DOOR },
    draw(ctx, t, s) {
      const z = push(t, s, .06, 1.38);
      ctx.save(); zoomAt(ctx, z, 820, 660);
      ctx.fillStyle = K.lin(ctx, 0, 0, 0, H, [[0, '#0b1132'], [1, '#070a22']]); ctx.fillRect(-W, -H, W * 3, H * 3);
      K.halo(ctx, 760, 380, 700, .38, AMBER.base, AMBER.lit);
      ctx.strokeStyle = '#26305e'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(1180, 900); ctx.lineTo(1150, 300); ctx.lineTo(1010, 250); ctx.stroke();
      ctx.fillStyle = '#2d3a72'; ctx.beginPath(); ctx.moveTo(950, 220); ctx.lineTo(1070, 240); ctx.lineTo(1030, 300); ctx.closePath(); ctx.fill(); K.halo(ctx, 1020, 290, 110, .6, AMBER.lit, AMBER.core);
      ctx.fillStyle = '#141c48'; ctx.beginPath(); ctx.roundRect(560, 620, 420, 260, 30); ctx.fill();   // the armchair
      K.du(ctx, 800, 880, 330, { pose: 'hold', hood: false, dir: -1, look: .05 + .02 * Math.sin(t * .6), light: 1, back: .5 });
      // the open book in the hands; a page turns now and then
      const bx = 742, by = 640, ph = (t * .35) % 1;
      ctx.fillStyle = PAPER.body; ctx.beginPath(); ctx.moveTo(bx - 70, by - 10); ctx.lineTo(bx, by); ctx.lineTo(bx, by + 60); ctx.lineTo(bx - 70, by + 50); ctx.closePath(); ctx.fill();
      ctx.fillStyle = PAPER.lit; ctx.beginPath(); ctx.moveTo(bx + 70, by - 10); ctx.lineTo(bx, by); ctx.lineTo(bx, by + 60); ctx.lineTo(bx + 70, by + 50); ctx.closePath(); ctx.fill();
      if (ph < .3) { const k = ph / .3, xx = bx + 70 * Math.cos(Math.PI * k); ctx.fillStyle = rgba(PAPER.edge, .9); ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(xx, by - 10 - 14 * Math.sin(Math.PI * k)); ctx.lineTo(xx, by + 50 - 14 * Math.sin(Math.PI * k)); ctx.lineTo(bx, by + 60); ctx.closePath(); ctx.fill(); }
      K.halo(ctx, bx, by + 20, 160, .35, GOLD.lit, GOLD.core);
      ctx.restore();
      lab(ctx, 'YOU LEARN BY READING TOO', 1300, 470, env(t, s.a + .3, s.b + 1, .5), { size: 26, col: P.cream });
    } };

  // ================================================================ S16 NO RULING YET
  const S16 = { id: '1.15', out: { k: 'fn', lead: .5, dur: 1.3, fn: K.panFn({ dir: -1 }) },
    draw(ctx, t, s) {
      const z = push(t, s, .05);
      K.ground(ctx, t, { glow: [960, 420, 900, .3], stars: 40 });
      ctx.save(); zoomAt(ctx, z, 960, 480);
      K.court(ctx, t, 960, 470, 230, span(t, s.a - .3, s.a + .5));
      K.emptyLine(ctx, t, 960, 700, 520, span(t, s.a + .5, s.a + 1.2));
      ctx.restore();
      lab(ctx, 'NO RULING YET', 960, 800, env(t, s.w('ruled', 0, s.a + 1.1) - .1, s.b + 1, .4), { size: 32, col: P.cream });
    } };

  return [S10, S11, S12, S13, SK2, S14, S15, S16];
}
