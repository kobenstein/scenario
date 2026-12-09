// Film 81 · c05 DOOR 3 · THE WAY BACK (3.01–3.14, B2). Opens right after MR 2 (hard cut on the desk lamp at (960, 470)).
// S1 '3.01' the DOOR 3 OF 3 card: its amber light sits where the lamp was (rhyme over the MR 2 cut) · 3.02 THE WAY BACK writes in
//                                                                          carrier: the return arrow opens into your desk (revealFn) →
// S2 '3.03' you (yellow) at your desk in a team · 3.04 your desk lit, the things you built glow: MID-CAREER · 3.05 the desks turn into an
//    org chart, the boxes re-sort around a cyan disc, your box goes dark and drops: YOUR JOB IS GONE    carrier: the dropped box opens →
// S3 '3.06' you walk at night, folder under the arm · 3.07 the profile card writes in · 3.08 three call lines go out · 3.09 nothing comes
//    back, the far windows go out one by one                               carrier: the last far window opens into the plate →
// S4 '3.10' the Goldman note plate · 3.11 two groups of laid-off workers: +10 PERCENTAGE POINTS    carrier: the gap label opens →
// S5 '3.12' week bars: 35 AND OVER ≈ +5 WEEKS · UNDER 35 ≈ +3 WEEKS                                 carrier: pan right →
// S6 '3.13' 100 figures, 28 lit amber: 28.0 % (NOV 2026) · 3.14 beside it 24.4 % (NOV 2025): RARELY SEEN OUTSIDE A RECESSION
//                                                                          carrier (into c06): the lit block opens →
import * as K from '../lib/f81_kit.mjs';
import * as B2 from '../lib/f81_b2.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, bump, big, caps, GOLD, STEEL, AMBER, CYAN, NIGHT, INK, PAPER } = K;
const src = (ctx, s, u) => K.source(ctx, s, u);
const GOLDMAN_SRC = 'SOURCE: GOLDMAN SACHS RESEARCH NOTE, OCT 29, 2026 · AS REPORTED BY FORTUNE (OCT 30) AND AXIOS (NOV 3, 2026)';

export default async function c05(Tm, R) {
  // ================================================================ S1 the DOOR 3 card (out of the lamp)
  const S1 = { id: '3.01', pre: R['3.01'] - Tm.MR(2), out: { k: 'fn', lead: .5, dur: 1.15, fn: K.revealFn([890, 330, 140, 130], { edge: AMBER.lit, radius: 8 }) },
    draw(ctx, t, s) {
      const a = s.a, tWay = s.w('The way'), z = 1 + .05 * sineIO(span(t, a, s.b + .6));
      K.ground(ctx, t, { glow: [960, 470, 900, .4], col: AMBER.shade, stars: 40 });
      // the lamp's bulb (the last thing before the cut) blooms and becomes the card's light, centred on (960, 470)
      const bloom = 1 - span(t, a, a + .9);
      if (bloom > 0) { const e = expoOut(1 - bloom); K.halo(ctx, 960, 470, 90 + 420 * e, .85 * bloom + .12, rgba(AMBER.base, 1), AMBER.core); ctx.fillStyle = rgba('#ffffff', bloom); ctx.beginPath(); ctx.arc(960, 470, 16 + 10 * e, 0, 7); ctx.fill(); }
      K.view(ctx, { z, fx: 960, fy: 470 }, 1, () => {
        K.chapterCard(ctx, t, 2, span(t, a + .1, a + 1.1), { y: 510, name: span(t, tWay - .15, tWay + .45) });
      });
    } };

  // ================================================================ S2 your desk in the team → the org chart re-sorts around the machine
  const DX = [360, 660, 960, 1260, 1560], FY = 780, DW = 230;
  const RING = (i, n) => { const q = -Math.PI / 2 + i / n * Math.PI * 2; return [960 + Math.cos(q) * 360, 430 + Math.sin(q) * 220]; };
  const BOX = [120, 62];
  const S2 = { id: '3.03', pre: .2, out: { k: 'fn', lead: .45, dur: 1.15, fn: K.revealFn((t) => S2.drop || [900, 740, 120, 62], { edge: GOLD.lit, radius: 6 }) },
    draw(ctx, t, s) {
      const t4 = s.r('3.04'), t5 = s.r('3.05'), tAround = s.w('around'), tGone = s.w('job is gone'), tCompany = s.w('company');
      K.ground(ctx, t, { glow: [960, 560, 1000, .4], stars: 30 });
      // the camera: close on you, then back to the whole team; on the reorg it lifts a little
      const z = lerp(1.22, 1.0, sineIO(span(t, s.a, t4 + 1.2))) + .02 * sineIO(span(t, t5, s.b));
      const morph = quartIO(span(t, tCompany - .2, tAround - .1));   // desks → boxes
      K.view(ctx, { z, fx: 960, fy: 640, x: K.drift(t, 4, 1) }, 1, () => {
        ctx.fillStyle = K.lin(ctx, 0, FY, 0, H + 100, [[0, NIGHT.a], [1, P.night0]]); ctx.fillRect(-W, FY, W * 3, 500); ctx.fillStyle = rgba(P.blue0, .4); ctx.fillRect(-W, FY, W * 3, 2);
        if (morph < 1) { ctx.save(); ctx.globalAlpha *= 1 - morph;
          DX.forEach((x, i) => { const me = i === 2, lit = me ? .55 + .45 * span(t, t4 - .2, t4 + .4) : .45;
            const d = K.desk(ctx, x, FY, DW, t, { who: me ? 'you' : 'person', whoH: 230, dir: i < 2 ? 1 : -1, lamp: lit, look: .05 * Math.sin(t * .7 + i),
              screenFn: (c, sx, sy, sw, sh) => { for (let l = 0; l < 3; l++) { c.fillStyle = rgba(me ? GOLD.lit : STEEL.base, .5); c.fillRect(sx + 6, sy + 8 + l * sh / 3.6, (sw - 16) * (.5 + .4 * ((l + i) % 2)), 3); } } });
            if (me) S2.lampP = d.lamp; });
          // 3.04: the things you built glow over your desk: a plate, a chart, a plan (gold, rising out of your screen)
          const g = span(t, t4 - .1, t4 + .8);
          if (g > 0) { [[-150, -330, 'chart'], [0, -380, 'plate'], [150, -330, 'plan']].forEach(([ox, oy, kind], j) => { const k = expoOut(span(t, t4 - .1 + j * .15, t4 + .9 + j * .15)); if (k <= 0) return;
            const x = 960 + ox * k, y = FY - 170 + (oy + 170) * k + K.drift(t, 3, j);
            ctx.save(); ctx.globalAlpha *= clamp(k * 2); ctx.fillStyle = rgba(NIGHT.b, .9); ctx.strokeStyle = rgba(GOLD.lit, .8); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(x - 56, y - 40, 112, 80, 8); ctx.fill(); ctx.stroke();
            ctx.fillStyle = rgba(GOLD.lit, .85);
            if (kind === 'chart') for (let b = 0; b < 4; b++) { const bh = 14 + b * 9; ctx.fillRect(x - 36 + b * 20, y + 26 - bh, 12, bh); }
            else if (kind === 'plate') for (let l = 0; l < 4; l++) ctx.fillRect(x - 38, y - 22 + l * 13, l === 3 ? 40 : 76, 4);
            else { ctx.beginPath(); ctx.arc(x - 22, y, 12, 0, 7); ctx.fill(); ctx.fillRect(x - 10, y - 2, 30, 4); ctx.beginPath(); ctx.arc(x + 28, y, 9, 0, 7); ctx.fill(); }
            ctx.restore(); });
            caps(ctx, 'MID-CAREER', 960, FY - 500, g * (1 - morph), { size: 26, align: 'center', col: GOLD.lit }); }
          ctx.restore(); }
      });
      // 3.05: the org chart in screen space: a top box, the team boxes; they re-sort into a ring around the machine; your box drops out
      if (morph > 0) {
        const sort = quartIO(span(t, tAround - .05, tAround + 1.1)), gone = span(t, tGone - .35, tGone + .1), fall = expoIn(span(t, tGone, tGone + .9));
        const dk = span(t, tAround - .2, tAround + .5); if (dk > 0) K.machine(ctx, 960, 430, 46 * expoOut(dk), t, { a: dk, think: .6 });
        const SLOT = [1, 2, 3, 5, 4];   // team box i → ring slot (of 6; slot 0 = the old top box); your box (i 2) sits at slot 3, the bottom
        const top = [960, 160];
        // the old lines of the chart (fade as the boxes leave them)
        ctx.save(); ctx.globalAlpha *= morph * (1 - sort); ctx.strokeStyle = rgba(STEEL.base, .5); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(top[0], top[1] + 31); ctx.lineTo(top[0], 300); ctx.moveTo(DX[0], 300); ctx.lineTo(DX[4], 300); for (const x of DX) { ctx.moveTo(x, 300); ctx.lineTo(x, 369); } ctx.stroke(); ctx.restore();
        const boxAt = (x, y, me, a2) => { ctx.save(); ctx.globalAlpha *= a2; ctx.fillStyle = me ? mixHex(NIGHT.c, GOLD.shade, .5 * (1 - gone)) : NIGHT.c; ctx.strokeStyle = me ? rgba(P.coat, .9 * (1 - gone) + .2) : rgba(STEEL.base, .7); ctx.lineWidth = me ? 3 : 2;
          ctx.beginPath(); ctx.roundRect(x - BOX[0] / 2, y - BOX[1] / 2, BOX[0], BOX[1], 8); ctx.fill(); ctx.stroke();
          ctx.fillStyle = me ? rgba(P.coat, 1 - .7 * gone) : rgba(STEEL.lit, .6); ctx.beginPath(); ctx.arc(x - 34, y, 11, 0, 7); ctx.fill(); ctx.fillRect(x - 16, y - 8, 46, 5); ctx.fillRect(x - 16, y + 4, 30, 4); ctx.restore(); };
        const tp = K.lerpPt(top, RING(0, 6), sort); boxAt(tp[0], tp[1], false, morph);
        DX.forEach((x, i) => { const k = expoOut(span(morph, i * .08, .7 + i * .06)), p = K.lerpPt([x, 400], RING(SLOT[i], 6), sort);
          if (i === 2) { const y = p[1] + fall * 130, xx = p[0] + fall * 30; ctx.save(); ctx.translate(xx, y); ctx.rotate(fall * .45); ctx.translate(-xx, -y); boxAt(xx, y, true, k); ctx.restore(); S2.drop = [xx - 70, y - 40, 140, 80]; return; }
          boxAt(p[0], p[1], false, k); });
        // the machine's lines to every box (cyan, thin)
        if (sort > .3) { ctx.save(); ctx.strokeStyle = rgba(CYAN.body, .4 * span(sort, .3, 1)); ctx.lineWidth = 1.5; ctx.beginPath(); for (const q of [0, 1, 2, 4, 5]) { const p = RING(q, 6); ctx.moveTo(960, 430); ctx.lineTo(p[0], p[1]); } ctx.stroke(); ctx.restore(); }
        caps(ctx, 'REORGANIZED AROUND AI', 110, 300, span(t, tAround, tAround + .5) * (1 - span(t, tGone - .2, tGone + .2)), { size: 22, col: CYAN.body });
        big(ctx, [['Your job', 0]], 110, 640, 72, span(t, tGone - .3, tGone + .2)); big(ctx, [['is ', 0], ['gone', .5]], 110, 730, 72, span(t, tGone - .1, tGone + .4));
      }
    } };

  // ================================================================ S3 the night: walk, profile, calls, silence
  const LASTW = B2.WIN.reduce((bi, w, i) => (Math.abs(w.x - 1420) + Math.abs(w.y - 560) * .5 < Math.abs(B2.WIN[bi].x - 1420) + Math.abs(B2.WIN[bi].y - 560) * .5 ? i : bi), 0);
  const CALLS = [400, 900, 1250].map((tx) => B2.WIN.reduce((bi, w, i) => (i !== LASTW && Math.abs(w.x - tx) < Math.abs(B2.WIN[bi].x - tx) ? i : bi), 0));
  const S3 = { id: '3.06', pre: .3, out: { k: 'fn', lead: .5, dur: 1.2, fn: K.revealFn((t) => S3.last || [1400, 560, 10, 13], { edge: STEEL.lit, radius: 3, pushA: 1.04 }) },
    draw(ctx, t, s) {
      const t7 = s.r('3.07'), t8 = s.r('3.08'), t9 = s.r('3.09'), tSil = s.w('silence');
      const walkK = span(t, s.a - .3, t7 + .2), yx = lerp(480, 820, sineIO(walkK)), walking = walkK > 0 && walkK < 1;
      const cam = { z: 1.04 + .03 * sineIO(span(t, s.a, s.b)), fx: 900, fy: 620, x: lerp(-60, 40, sineIO(span(t, s.a - .3, t8))) };
      const order = (i) => (i * 7919 % B2.WIN.length) / B2.WIN.length;   // a fixed order for the windows going out
      const deep = span(t, tSil - .2, s.b);
      B2.nightCity(ctx, t, cam, { stars: 1 - .5 * deep, lit: (i) => (i === LASTW ? 1 : 1 - span(t, tSil + order(i) * 2.2, tSil + order(i) * 2.2 + .25)) });
      S3.last = B2.winRect(cam, LASTW);
      // the call lines: three thin dashed lines go out from you to three far windows; nothing comes back, they thin out
      const yp = K.viewPt(cam, 1, yx, 600);
      CALLS.forEach((wi, j) => { const t0 = t8 + .15 + j * .35, p = span(t, t0, t0 + 1.0), fade = 1 - span(t, t9 + .2 + j * .2, t9 + 1.2 + j * .2); if (p <= 0 || fade <= 0) return;
        const q = B2.winPt(cam, wi), m = [(yp[0] + q[0]) / 2, Math.min(yp[1], q[1]) - 160];
        ctx.save(); ctx.strokeStyle = rgba(GOLD.lit, .75 * fade); ctx.lineWidth = 2; ctx.setLineDash([10, 8]); ctx.lineDashOffset = -t * 30; ctx.beginPath();
        for (let k = 0; k <= 40; k++) { const u = k / 40 * sineIO(p), x = (1 - u) ** 2 * yp[0] + 2 * (1 - u) * u * m[0] + u * u * q[0], y = (1 - u) ** 2 * yp[1] + 2 * (1 - u) * u * m[1] + u * u * q[1]; k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
        ctx.stroke(); ctx.setLineDash([]); if (p > .98) { ctx.fillStyle = rgba(GOLD.core, .8 * fade * (1 - span(t, t0 + 1, t0 + 1.6))); ctx.beginPath(); ctx.arc(q[0], q[1], 4, 0, 7); ctx.fill(); } ctx.restore(); });
      // you
      K.view(ctx, cam, 1, () => {
        const hands = K.you(ctx, yx, 788, 200, walking ? { pose: 'walk', walk: (t - s.a) * 4.0, dir: 1, back: .5 } : { pose: 'stand', dir: 1, look: .2 + .25 * span(t, t8, t8 + .5) - .2 * deep, back: .5, armR: [.35, .5] });
        if (hands && hands.R) { const [hx, hy] = hands.R; ctx.save(); ctx.translate(hx, hy); ctx.rotate(.1); ctx.fillStyle = K.lin(ctx, -10, 0, 20, 0, [[0, PAPER.edge], [1, PAPER.lit]]); ctx.fillRect(-6, -30, 24, 34); ctx.restore(); }
      });
      // 3.07 the profile card writes in above you; 3.08 it slides aside
      const pu = span(t, t7 - .25, t7 + .35), pk = span(t, t7, t8 - .1), aside = sineIO(span(t, t8 - .1, t8 + .7)), pout = 1 - span(t, t9 - .2, t9 + .4);
      const pp = K.viewPt(cam, 1, yx + lerp(40, -230, aside), lerp(420, 380, aside));
      B2.profileCard(ctx, t, pp[0], pp[1], lerp(400, 220, aside), pu * pout, pk);
      caps(ctx, 'MAKE SOME CALLS', yp[0] + 40, 860 - 60, span(t, t8, t8 + .4) * (1 - span(t, t9 - .2, t9 + .3)), { size: 20, col: GOLD.lit });
      caps(ctx, 'NOTHING COMES BACK', 960, 200, span(t, tSil - .1, tSil + .5), { size: 26, align: 'center', col: INK.sub });
    } };

  // ================================================================ S4 the Goldman note → two groups, +10 percentage points
  const S4 = { id: '3.10', pre: .2, out: { k: 'fn', lead: .5, dur: 1.15, fn: K.revealFn([1180, 230, 560, 120], { edge: GOLD.lit, radius: 8 }) },
    draw(ctx, t, s) {
      const t11 = s.r('3.11'), tGold = s.w('Goldman'), tDec = s.w('decade'), tLater = s.w('year later'), tMore = s.w('more likely');
      K.ground(ctx, t, { glow: [960, 480, 1100, .4], stars: 30 });
      // the plate: big in the middle first, then it steps aside to the left column
      const side = quartIO(span(t, t11 - .3, t11 + .7)), pw = lerp(760, 520, side), ph = lerp(380, 300, side), px = lerp(580, 110, side), py = lerp(190, 230, side);
      K.plate(ctx, px, py, pw, ph, t, span(t, s.a + .05, s.a + .8), { head: 'GOLDMAN SACHS · RESEARCH NOTE · OCT 29, 2026', title: '15,000+ laid-off workers', titleSize: lerp(60, 42, side),
        lines: span(t, tDec - .2, tDec + .3) > 0 ? ['A DECADE OF LAYOFFS · 2016–2025', 'THE NOTE ITSELF IS NOT PUBLIC'] : [] });
      // 3.11: two groups of laid-off workers (steel = others, the cyan rim = jobs AI can do), one year later
      const g = span(t, t11 - .1, t11 + .7);
      if (g > 0) {
        const G = [[1000, 'OTHER LAID-OFF WORKERS', STEEL.lit], [1480, 'JOBS AI CAN DO', CYAN.body]];
        G.forEach(([cx, label, col], gi) => { const k = span(t, t11 + gi * .25, t11 + .7 + gi * .25); if (k <= 0) return;
          ctx.save(); ctx.globalAlpha *= clamp(k * 2); K.others(ctx, t, cx, 720, 5, 150, { seed: 30 + gi, gap: 64 }); ctx.restore();
          if (gi === 1) { const rim = span(t, s.w('A.I. can') - .2, s.w('A.I. can') + .4); if (rim > 0) { ctx.save(); ctx.strokeStyle = rgba(CYAN.body, .8 * rim); ctx.lineWidth = 2.5; ctx.shadowColor = rgba(CYAN.body, .7); ctx.shadowBlur = 14; ctx.beginPath(); ctx.roundRect(cx - 200, 540, 400, 200, 16); ctx.stroke(); ctx.restore(); } }
          caps(ctx, label, cx, 782, k, { size: 20, align: 'center', col }); });
        // one year later: a thin time arrow above both groups
        const ya = span(t, tLater - .3, tLater + .3); if (ya > 0) { ctx.strokeStyle = rgba(INK.sub, .6 * ya); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(800, 500); ctx.lineTo(800 + 880 * sineIO(ya), 500); ctx.stroke(); caps(ctx, 'ONE YEAR LATER: STILL LOOKING?', 800, 480, ya, { size: 18, col: INK.sub }); }
        // the gap: +10 percentage points, over the cyan group
        const gp = span(t, tMore - .25, tMore + .35);
        big(ctx, [['+10', .7]], 1460, 330, 110, gp, { align: 'center' });
        caps(ctx, 'PERCENTAGE POINTS', 1460, 378, span(gp, .2, 1), { size: 22, align: 'center', col: GOLD.lit });
        caps(ctx, 'MORE LIKELY TO STILL BE LOOKING AFTER A YEAR', 1460, 410, span(gp, .4, 1), { size: 16, align: 'center', col: INK.sub });
      }
      src(ctx, GOLDMAN_SRC, span(t, tGold, tGold + .5));
    } };

  // ================================================================ S5 the week bars (over 35: about five weeks longer)
  const S5 = { id: '3.12', pre: .2, out: { k: 'fn', lead: .5, dur: 1.2, fn: K.panFn({ dir: -1 }) },
    draw(ctx, t, s) {
      const tOver = s.w('thirty-five'), tFive = s.w('five weeks'), tOthers = s.w('others');
      K.ground(ctx, t, { glow: [900, 470, 1000, .4], stars: 30 });
      const z = 1 + .03 * sineIO(span(t, s.a, s.b + .5));
      K.view(ctx, { z, fx: 900, fy: 480 }, 1, () => {
        big(ctx, [['About ', 0], ['five weeks', .7], [' longer', 0]], 140, 250, 76, span(t, tFive - .3, tFive + .2));
        caps(ctx, 'EXTRA WEEKS OF JOB SEARCH · VS OTHERS LAID OFF AT THE SAME AGE', 144, 300, span(t, tFive, tFive + .5), { size: 18, col: INK.sub });
        K.hbars(ctx, t, { x: 560, y: 440, max: 5, L: 900, gap: 130, th: 26, col: AMBER.base, rows: [
          { label: '35 AND OVER', v: 5, text: '≈ +5 weeks', u: span(t, tOver - .2, tFive + .6) },
          { label: 'UNDER 35', v: 3, text: '≈ +3 weeks', u: span(t, tOthers - .5, tOthers + .6), mute: true } ] });
      });
      src(ctx, GOLDMAN_SRC, span(t, s.a + .2, s.a + .7));
    } };

  // ================================================================ S6 28.0 % of everyone out of work, six months or longer · 24.4 % a year earlier
  const GR = { cols: 10, s: 34, gap: 38 };
  const S6 = { id: '3.13', pre: .2, out: { k: 'fn', lead: .5, dur: 1.2, fn: K.revealFn((t) => S6.block || [1080, 300, 380, 140], { edge: AMBER.lit, radius: 6 }) },
    draw(ctx, t, s) {
      const t14 = s.r('3.14'), tQuarter = s.w('quarter'), tSix = s.w('six months'), tRare = s.w('rarely');
      K.ground(ctx, t, { glow: [1100, 480, 1000, .4], stars: 30 });
      const move = quartIO(span(t, t14 - .3, t14 + .7)), x26 = lerp(1080, 1400, move), y0 = 330;
      caps(ctx, 'EVERYONE OUT OF WORK · 1 FIGURE = 1 %', 960, 230, span(t, s.a + .2, s.a + .7) * (1 - span(t, s.w('rarely') - .4, s.w('rarely'))), { size: 20, align: 'center', col: INK.sub });
      // 2026: the grid of 100, 28 lit amber (lit on "a quarter"); its label sits to its left
      const lit = 28 * sineIO(span(t, tQuarter - .3, tSix + .3));
      K.unitGrid(ctx, t, { x: x26, y: y0, n: 100, cols: GR.cols, s: GR.s, gap: GR.gap, k: lit, col: AMBER.base, u: span(t, s.a - .1, s.a + .9) });
      S6.block = [x26 - 26, y0 - 40, GR.cols * GR.gap + 14, 3 * GR.s * 1.35 + 8];
      const lx = x26 - 50;
      big(ctx, [['28.0 %', .7]], lx, 470, 96, span(t, tSix - .2, tSix + .3), { align: 'right' });
      caps(ctx, 'NOV 2026', lx, 516, span(t, tSix, tSix + .4), { size: 20, col: AMBER.lit, align: 'right' });
      caps(ctx, 'OF EVERYONE OUT OF WORK', lx, 566, span(t, tSix + .1, tSix + .5), { size: 17, col: INK.sub, align: 'right' });
      caps(ctx, 'LOOKING 6 MONTHS OR LONGER', lx, 594, span(t, tSix + .2, tSix + .6), { size: 17, col: INK.sub, align: 'right' });
      // 3.14: a year earlier beside it, in steel: 24.4 %
      const e = span(t, t14 - .1, t14 + .6);
      if (e > 0) { const x25 = 560;
        K.unitGrid(ctx, t, { x: x25, y: y0, n: 100, cols: GR.cols, s: GR.s, gap: GR.gap, k: 24.4 * sineIO(span(t, t14 + .1, t14 + 1.0)), col: STEEL.base, u: e });
        const l2 = x25 - 50;
        big(ctx, [['24.4 %', 0]], l2, 470, 80, span(t, t14 + .3, t14 + .8), { align: 'right' }); caps(ctx, 'NOV 2025', l2, 512, span(t, t14 + .4, t14 + .9), { size: 20, col: STEEL.lit, align: 'right' }); }
      caps(ctx, 'RARELY SEEN OUTSIDE A RECESSION', 960, 260, span(t, tRare - .1, tRare + .4), { size: 24, align: 'center', col: P.cream });
      caps(ctx, 'INDEED HIRING LAB', 960, 290, span(t, tRare + .2, tRare + .6), { size: 16, align: 'center', col: INK.sub });
      src(ctx, 'SOURCE: BLS, EMPLOYMENT SITUATION NOV 2026 (DEC 4, 2026) · 1 FIGURE = 1 % OF THE UNEMPLOYED', span(t, tSix, tSix + .5));
    } };

  return [S1, S2, S3, S4, S5, S6];
}
