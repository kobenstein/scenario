// Film 82 · c06 ACT 4 "The machine still needs you" (4.01–4.21 + clip K3, both variants). Ends on a HARD CUT into mid-roll 2.
// S26 '4.01' DOOM LOOP: the internal paper again, DOOM LOOP marked; 4.02 the machine's output loops back into its own port, a bar sinks: QUALITY
//                                                                     carrier: PULL into one question card of S27 →
// S27 '4.03' STACK OVERFLOW: plate, question cards; 4.04 the two bars 200,000 (PEAK 2014) → 3,862 (DEC 2025); 4.05 the question cards turn
//    away and fly into the machine                                     carrier: PORTAL into the reading hall's door →
// S28 '4.06' THE READING HALL (WIKIPEDIA): visitors walk in, fewer and fewer: FEWER HUMAN VISITS; 4.07 name card MARSHALL MILLER
//    → K3 clip (openFn) or the ERSATZ quote card K3e (exact words)       carrier: IRIS out of the quote mark →
// S30 '4.08' THE LOOP: cyan cards ride the machine's own loop; 4.09 GEN 1 → GEN 5, the bars scramble: NONSENSE; 4.10 plate RESEARCHERS ·
//    LONDON; 4.11 ONE gold tile rides in from outside; 4.12 the bars straighten; 4.13 1      carrier: IRIS out of the gold tile →
// S31 '4.14' THE LESSON: SIMPLE MODELS · THE LESSON; 4.15 the machine presses a tile of its own: it comes out cyan
//                                                                     carrier: PAN right to the expert's desk →
// S32 '4.16' THE EXPERT: a person at a desk feeds gold sheets into a port, gold drops come back; 4.17 plate MERCOR: $100 · PER HOUR
//                                                                     carrier: PULL into the tile of S33 →
// S33 '4.18' ONCE: one tile, struck through; 4.19 the stream runs along a year line: AS LONG AS IT RUNS; 4.20 one payment block against a
//    debt bar that keeps growing                                       carrier: PULL into the stream over the rooftop (S34) →
// S34 '4.21' EVERYONE · FOREVER?: you on the rooftop under the stream that never stops.  → HARD CUT (mid-roll 2)
import * as K from '../lib/f82_kit.mjs';
import { clipShot, openFn } from './clips82.mjs';
const { W, H, P, rgba, clamp, lerp, span, sineIO, quartIO, expoOut, GOLD, CYAN, AMBER, INK, NIGHT, STEEL, PAPER } = K;
const { lab, env, push, zoomAt, zr, head } = K;

export default async function c06(Tm, R) {
  // ================================================================ S26 DOOM LOOP · QUALITY
  const S26 = { id: '4.01', out: { k: 'pull', lead: .45, dur: 1.3, win: [380, 300, 200, 113] },
    draw(ctx, t, s) {
      const t2 = s.r('4.02'), tD = s.w('doom loop', 0, s.a + 3), z = push(t, s, .05), mv = sineIO(span(t, t2 - .3, t2 + .7));
      K.ground(ctx, t, { glow: [960, 450, 1000, .3], stars: 40 });
      ctx.save(); zoomAt(ctx, z, 960, 480);
      const dx = lerp(760, 230, mv), sc = lerp(1, .7, mv);
      ctx.save(); zoomAt(ctx, sc, dx + 200, 480);
      const d = K.doc(ctx, t, { x: dx, y: 200, w: 400, h: 520, u: span(t, s.a - .3, s.a + .5), rot: -.015, head: 'MICROSOFT · INTERNAL', title: 'Internal paper', date: '2023', lines: [null, null, null, null, null, null, null] });
      void d; const mk = span(t, tD - .1, tD + .6); if (mk > 0) { ctx.fillStyle = rgba(GOLD.lit, .55); ctx.fillRect(dx + 44, 470, 300 * mk, 34); K.T(ctx, 'DOOM LOOP', dx + 54, 497, { size: 24, weight: 600, col: PAPER.ink, spacing: .16, a: mk }); }
      ctx.restore();
      if (mv > 0) { K.hull(ctx, t, { x: 1250, y: 460, r: 120, glow: .6, feed: .6, a: mv }); K.loopTrack(ctx, t, { x: 1280, y: 460, rx: 330, ry: 230, u: span(t, t2, t2 + 1.4), cards: 6, deg: span(t, t2 + 1, t2 + 3), cw: 90, a: mv });
        const q = lerp(1, .35, sineIO(span(t, t2 + 1.2, s.b))); ctx.fillStyle = rgba(NIGHT.d, .9 * mv); ctx.fillRect(1720, 240, 56, 420); ctx.fillStyle = rgba(STEEL.base, mv); ctx.fillRect(1720, 240 + 420 * (1 - q), 56, 420 * q); }
      ctx.restore();
      lab(ctx, 'QUALITY', 1748, 720, env(t, s.w('quality', 0, t2 + .7) - .1, s.b + 1, .4), { size: 26, col: STEEL.lit });
    } };

  // ================================================================ S27 STACK OVERFLOW
  const S27 = { id: '4.03', out: { k: 'portal', lead: .5, dur: 1.3, win: [1530, 330, 160, 90] },
    draw(ctx, t, s) {
      const t4 = s.r('4.04'), t5 = s.r('4.05'), z = push(t, s, .04), tP = s.w('peak', 0, t4 + 3.5), tF = s.w('fewer than', 0, t4 + 4.2);
      K.ground(ctx, t, { glow: [960, 450, 1000, .3], stars: 30 });
      ctx.save(); zoomAt(ctx, z, 960, 480);
      K.nameplate(ctx, 'STACK OVERFLOW', 460, 190, span(t, s.a, s.a + .7), { sub: 'HELP SITE FOR PROGRAMMERS', size: 28 });
      // question cards: around the site; on 4.05 they turn away and fly into the machine (right)
      const away = span(t, t5 + .2, t5 + 2.2);
      K.hull(ctx, t, { x: 1620, y: 380, r: 120, glow: .6, feed: .7, a: span(t, t5 - .4, t5 + .4) });
      for (let i = 0; i < 6; i++) { const x0 = 240 + (i % 3) * 230, y0 = 360 + Math.floor(i / 3) * 160, k = clamp(away * 1.6 - i * .12);
        const x = lerp(x0, 1600, K.expoIn(k)), y = lerp(y0, 380, K.expoIn(k)), w = lerp(200, 20, K.expoIn(k));
        if (k < 1) K.card(ctx, t, { x, y, w, kind: 'q', u: span(t, s.a + .3 + i * .1, s.a + .9 + i * .1), seed: 80 + i, a: 1 - k * .5 }); }
      K.barPair(ctx, t, { x: 1180, y: 740, w: 150, H: 420, gap: 280, v: [200000, 734], labels: [['200,000', 'PEAK 2014'], ['734', 'NOV 2026']], u: span(t, t4 + .3, tP + .3), u2: span(t, tF - .3, tF + .4) });
      ctx.restore();
      lab(ctx, 'NEW QUESTIONS PER MONTH', 1180, 220, env(t, t4 + .1, t5 + .5, .4), { size: 24, col: P.cream });
      lab(ctx, 'ASK THE MACHINE', 1350, 560, env(t, s.w('ask', 0, t5 + .8), s.b + 1, .4), { size: 30, col: CYAN.body });
    } };

  // ================================================================ S28 THE READING HALL · MILLER
  const S28 = { id: '4.06', out: (next) => (next && next.clip ? { k: 'fn', lead: .1, dur: .9, fn: openFn([720, 380, 480]) } : { k: 'iris', lead: .4, dur: 1.1, c: [960, 384, 20] }),
    draw(ctx, t, s) {
      const t7 = s.r('4.07'), z = push(t, s, .05), dim = span(t, t7 - .2, t7 + .6);
      ctx.save(); zoomAt(ctx, z, 960, 520);
      K.sky(ctx, t, { hor: 760, stars: 80 });
      // the hall: a wide plain building, tall lit windows, open doors, steps
      ctx.fillStyle = K.mixHex(NIGHT.b, NIGHT.c, .5); ctx.fillRect(360, 300, 1200, 460); ctx.fillStyle = NIGHT.d; ctx.beginPath(); ctx.moveTo(320, 300); ctx.lineTo(960, 170); ctx.lineTo(1600, 300); ctx.closePath(); ctx.fill();
      for (let i = 0; i < 8; i++) { const x = 420 + i * 140; if (i === 3 || i === 4) continue; ctx.fillStyle = rgba('#f3d9a0', .55); ctx.fillRect(x, 380, 70, 220); K.halo(ctx, x + 35, 490, 90, .12, GOLD.lit, GOLD.core); }
      ctx.fillStyle = rgba(GOLD.lit, .85); ctx.fillRect(880, 440, 160, 320); K.halo(ctx, 960, 600, 260, .35, GOLD.lit, GOLD.core);
      for (let i = 0; i < 4; i++) { ctx.fillStyle = K.mixHex(NIGHT.c, NIGHT.d, i / 4); ctx.fillRect(300 - i * 30, 760 + i * 22, 1320 + i * 60, 22); }
      ctx.fillStyle = K.mixHex(NIGHT.a, P.night0, .3); ctx.fillRect(-W, 848, W * 3, 400);
      // visitors walk in, fewer and fewer over time
      for (let i = 0; i < 9; i++) { const born = s.a - 2 + i * (1 + i * .35), ph = (t - born) / 4.5; if (ph < 0 || ph > 1) continue;
        ctx.save(); ctx.globalAlpha *= 1 - span(ph, .85, 1); K.person(ctx, lerp(i % 2 ? 1700 : 220, 960, sineIO(ph)), lerp(850, 760, sineIO(ph)), lerp(130, 90, ph), { pose: 'walk', walk: t * 5 + i, dir: i % 2 ? -1 : 1, light: 1 }); ctx.restore(); }
      ctx.restore();
      K.nameplate(ctx, 'WIKIPEDIA', 960, 130, env(t, s.a + .2, s.b + 1, .5) * (1 - dim), { size: 30 });
      lab(ctx, 'FEWER HUMAN VISITS', 960, 830 - 0, env(t, s.w('fewer', 0, s.a + 1.3) - .1, t7, .4), { size: 30, col: P.cream });
      if (dim > 0) { ctx.fillStyle = rgba(P.night0, .7 * dim); ctx.fillRect(0, 0, W, H); }
      K.nameC(ctx, 'Marshall Miller', 'WIKIMEDIA FOUNDATION', 960, 480, span(t, s.w('Marshall', 0, t7) - .2, s.w('Marshall', 0, t7) + .6));
    } };
  const SK3 = clipShot(Tm, R, 'K3', '4.08', { into: [1500, 120, 260] });
  const Q3 = 'these declines reflect the impact of generative AI and social media';
  const S29 = { id: 'K3e', out: { k: 'iris', lead: .45, dur: 1.2, c: [400, 380, 30] },
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [960, 450, 1000, .3], stars: 30 });
      const tq = K.quoteTimes(Tm, 'these declines', 'social media', s.a - .3);
      ctx.save(); zoomAt(ctx, push(t, s, .07), 400, 380);   // a slow lean into the quote (anchored on the out-iris point: no stillness while it is read)
      K.qcard(ctx, t, { x: 960, y: 400, w: 1350, size: 72, u: span(t, s.a - .2, s.a + .6), quote: Q3, times: tq, name: 'WIKIMEDIA FOUNDATION', src: 'MARSHALL MILLER · OCT 2025' });
      ctx.restore();
    } };

  // ================================================================ S30 THE LOOP · NONSENSE · ONE TILE · 1
  const LP = { x: 1100, y: 470, rx: 420, ry: 250 }, LSP = .035;   // the loop turns slowly (calm.py: this was the busiest stretch of act 4)
  const S30 = { id: '4.08', out: { k: 'iris', lead: .45, dur: 1.2, c: [960, 470, 30] },
    draw(ctx, t, s) {
      const t9 = s.r('4.09'), t10 = s.r('4.10'), t11 = s.r('4.11'), t12 = s.r('4.12'), t13 = s.r('4.13'), z = push(t, s, .05);
      const deg = span(t, t9 + .2, t9 + 2.4) * (1 - sineIO(span(t, s.w('stop the slide', 0, t12 + 3) - 1.5, s.w('stop the slide', 0, t12 + 3) + .5)));
      K.ground(ctx, t, { glow: [LP.x, LP.y, 900, .3], stars: 30 });
      ctx.save(); zoomAt(ctx, z, LP.x, LP.y);
      K.hull(ctx, t, { x: LP.x - 40, y: LP.y, r: 110, glow: .5, feed: .7 });
      K.loopTrack(ctx, t, { ...LP, u: span(t, s.a, s.a + 1.4), cards: 7, deg, cw: 140, speed: LSP });
      // the one gold tile from outside
      const gk = span(t, t11 + .2, t11 + 2.4); if (gk > 0) { const an = -Math.PI / 2 + ((t * LSP) % 1) * Math.PI * 2, tx = LP.x + Math.cos(an) * LP.rx, ty = LP.y + Math.sin(an) * LP.ry, x = lerp(180, tx, sineIO(gk)), y = lerp(860, ty, sineIO(gk));
        K.halo(ctx, x, y, 90, .6, GOLD.lit, GOLD.core); ctx.fillStyle = GOLD.lit; ctx.fillRect(x - 16, y - 16, 32, 32); ctx.strokeStyle = GOLD.core; ctx.lineWidth = 3; ctx.strokeRect(x - 16, y - 16, 32, 32); }
      ctx.restore();
      const g = Math.min(5, 1 + Math.floor(span(t, t9, t9 + 2.2) * 4.99));
      lab(ctx, `GEN ${g}`, 300, 300, env(t, t9, t11, .3), { size: 34, col: CYAN.body });
      lab(ctx, 'NONSENSE', 300, 360, env(t, s.w('nonsense', 0, t9 + 2.3) - .1, t10 + .2, .4), { size: 30, col: AMBER.lit });
      K.nameplate(ctx, 'RESEARCHERS · LONDON', 380, 200, env(t, t10 + .1, s.b + 1, .5), { size: 22 });
      lab(ctx, 'REAL HUMAN WORK', 330, 820 - 40, env(t, s.w('real human', 0, t11 + 3.6) - .2, t13, .4), { size: 26, col: GOLD.lit });
      head(ctx, [['1', .7]], 300, 560, 200, env(t, t13 - .1, s.b + 1, .4));
    } };

  // ================================================================ S31 THE LESSON · IT COMES OUT CYAN
  const S31 = { id: '4.14', out: { k: 'fn', lead: .5, dur: 1.3, fn: K.panFn({ dir: -1 }) },
    draw(ctx, t, s) {
      const t15 = s.r('4.15'), z = push(t, s, .05);
      K.ground(ctx, t, { glow: [960, 450, 1000, .3], stars: 30 });
      ctx.save(); zoomAt(ctx, z, 960, 480);
      head(ctx, 'SIMPLE MODELS', 960, 300, 88, env(t, s.a, t15 - .2, .5));
      lab(ctx, 'THE LESSON', 960, 380, env(t, s.w('lesson', 0, s.a + 1.8) - .1, t15 - .2, .4), { size: 30, col: GOLD.lit });
      const mu = span(t, t15 - .3, t15 + .5);
      if (mu > 0) { K.hull(ctx, t, { x: 1150, y: 470, r: 150, glow: .5, feed: .8, a: mu }); const p = span(t, t15 + .5, t15 + 2.0), x = lerp(1120, 700, sineIO(p)), y = 470 + 30 * Math.sin(Math.PI * p);
        if (p > 0) { const c = K.mixHex(GOLD.lit, CYAN.body, span(p, .2, .7)); K.halo(ctx, x, y, 100, .5, c, '#ffffff'); ctx.fillStyle = c; ctx.fillRect(x - 26, y - 26, 52, 52); } }
      ctx.restore();
      lab(ctx, "IT CAN'T MAKE IT", 700, 620, env(t, t15 + 1.6, s.b + 1, .4), { size: 30, col: CYAN.body });
    } };

  // ================================================================ S32 THE EXPERT · MERCOR
  const S32 = { id: '4.16', out: { k: 'pull', lead: .45, dur: 1.3, win: [880, 420, 160, 90] },
    draw(ctx, t, s) {
      const t17 = s.r('4.17'), z = push(t, s, .05);
      K.ground(ctx, t, { glow: [800, 520, 900, .32], stars: 30, col: '#3b3170' });
      ctx.save(); zoomAt(ctx, z, 900, 560);
      const dk = K.desk(ctx, 640, 820, 520, t, { who: 'person', whoH: 300, lamp: 1, screen: 1 }); void dk;
      K.hull(ctx, t, { x: 1450, y: 420, r: 150, glow: .7, feed: .7 });
      for (let i = 0; i < 4; i++) { const ph = (t * .22 + i / 4) % 1, x = lerp(760, 1440, ph), y = lerp(560, 420, ph) - 80 * Math.sin(Math.PI * ph); ctx.save(); ctx.translate(x, y); ctx.rotate(ph * 2); ctx.fillStyle = rgba(GOLD.lit, Math.sin(Math.PI * ph)); ctx.fillRect(-22, -28, 44, 56); ctx.restore(); }
      for (let i = 0; i < 3; i++) { const ph = (t * .3 + i / 3 + .5) % 1; K.drop(ctx, lerp(1380, 740, ph), lerp(560, 640, ph) + 50 * Math.sin(Math.PI * ph), 8, Math.sin(Math.PI * ph) * span(t, s.a + .8, s.a + 1.6)); }
      ctx.restore();
      K.nameplate(ctx, 'MERCOR', 1450, 160, env(t, t17 + .2, s.b + 1, .5), { sub: 'ITS OWN FIGURE', size: 30 });
      head(ctx, [['$100', .6]], 1450, 720, 96, env(t, s.w('hundred dollars', 0, t17 + 2.8) - .2, s.b + 1, .4));
      lab(ctx, 'PER HOUR', 1450, 790, env(t, s.w('hour', 0, t17 + 3.8) - .1, s.b + 1, .4), { size: 26 });
      lab(ctx, 'FRESH HUMAN WORK', 640, 300, env(t, s.w('fresh', 0, t17 + 6) - .1, s.b + 1, .4), { size: 26, col: GOLD.lit });
    } };

  // ================================================================ S33 ONCE · AS LONG AS IT RUNS · THE DEBT
  const S33 = { id: '4.18', out: { k: 'pull', lead: .45, dur: 1.3, win: [1300, 240, 200, 113] },
    draw(ctx, t, s) {
      const t19 = s.r('4.19'), t20 = s.r('4.20'), z = push(t, s, .05);
      K.ground(ctx, t, { glow: [960, 450, 1000, .3], stars: 30 });
      ctx.save(); zoomAt(ctx, z, 960, 480);
      const o1 = 1 - span(t, t19 - .2, t19 + .4);
      if (o1 > 0) { ctx.save(); ctx.globalAlpha *= o1; ctx.fillStyle = GOLD.lit; ctx.fillRect(920, 360, 80, 80); K.halo(ctx, 960, 400, 140, .5, GOLD.lit, GOLD.core); head(ctx, 'ONCE', 960, 600, 110, span(t, s.a, s.a + .5)); K.strike(ctx, 960, 565, 330, span(t, s.w('once', 0, s.a + 1.2) - .1, s.w('once', 0, s.a + 1.2) + .4)); ctx.restore(); }
      // the year line and the stream along it
      const yu = span(t, t19 - .1, t19 + 1.2);
      if (yu > 0) { ctx.strokeStyle = rgba(P.cream, .4 * yu); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(200, 560); ctx.lineTo(200 + 1520 * sineIO(yu), 560); ctx.stroke();
        ['2026', '2030', '2035', '2040', '2045', '2050'].forEach((y, i) => K.caps(ctx, y, 260 + i * 290, 600, span(yu, i * .12, i * .12 + .4), { size: 20, col: INK.sub, align: 'center' }));
        for (let i = 0; i < 50; i++) { const ph = (t * .08 + i / 50) % 1; if (ph > yu) continue; ctx.fillStyle = rgba(GOLD.lit, .8); ctx.fillRect(200 + ph * 1520, 520 + 20 * Math.sin(i * 1.7 + t), 8, 8); } }
      // the debt bar keeps growing; one payment block stays the same
      const du = span(t, t20 - .1, t20 + .6), gr = (t - t20) * .09;
      if (du > 0) { ctx.save(); ctx.globalAlpha *= du; ctx.fillStyle = GOLD.base; ctx.fillRect(300, 300, 120, 120); K.caps(ctx, 'ONE PAYMENT', 360, 460, 1, { size: 20, col: GOLD.lit, align: 'center' });
        ctx.fillStyle = rgba(STEEL.shade, .9); ctx.fillRect(560, 340, Math.min(1260, 220 + gr * 1400), 60); K.caps(ctx, 'WHAT IT KEEPS TAKING', 560, 460, 1, { size: 20, col: STEEL.lit }); ctx.restore(); }
      ctx.restore();
      lab(ctx, 'AS LONG AS IT RUNS', 960, 760, env(t, s.w('as long as', 0, t19 + .8) - .1, t20, .4), { size: 32, col: GOLD.lit });
    } };

  // ================================================================ S34 EVERYONE · FOREVER?
  const S34 = { id: '4.21', out: { k: 'cut' },
    draw(ctx, t, s) {
      const z = lerp(1.35, 1.18, sineIO(span(t, s.a, s.b + .5)));
      ctx.save(); zoomAt(ctx, z, 470, 700);
      K.world(ctx, t, { globe: { mine: 0, speed: .2 }, you: { look: .9 } });
      ctx.restore();
      head(ctx, 'EVERYONE', 470, 250, 96, env(t, s.w('everyone', 0, s.a + 1.2) - .1, s.b + 1, .5));
      head(ctx, [['FOREVER?', .8]], 470, 360, 96, env(t, s.w('forever', 0, s.a + 4) - .15, s.b + 1, .5));
    } };

  return [S26, S27, S28, SK3, S29, S30, S31, S32, S33, S34];
}
