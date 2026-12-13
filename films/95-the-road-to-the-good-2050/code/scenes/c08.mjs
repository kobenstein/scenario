// Film 95 · c08 (B3): 6.01–7.08 · 2036 THE ROAD NEXT TO OURS (without switch 2) · K2 · MR 3 · back on our road 2038 / 2040 / 2045.
// A '6.01' THE LEITBILD, COLD (visit 2 of 4): the cold road, our warm road beside it; 6.02 the camera pushes to lever 2, never thrown; the same
//    disc-head machines walk the cold road; a small house with a shut door stands beyond the lever        carrier: PORTAL into that door →
// B '6.03' THE SHUT DOOR: one door, a long queue of young upright silhouettes that grows · 6.04 WHAT FOLLOWS?
//                                                                   carrier: PULL, the door scene shrinks into the heart of the map →
// C '6.05' WESTERN EUROPE: outline map, the 13 countries of the PNAS study shade steel; MORE EXPOSED TO FACTORY ROBOTS → MORE VOTES FOR
//    THE RADICAL RIGHT (no red)                                     carrier: the camera pans east (panFn, a steel dot leads) →
// D '6.06' NANDAN NILEKANI name card · 6.07 the context tag · K2 the card becomes the quote card (the name slides into its plate)
//                                                                   carrier: PORTAL into the warm word "backlash" →
// E '6.08' THE COLD ROAD MAP: lever 7's price tag grows: EXPENSIVE LATE · 6.09 NOT TOO LATE · 6.10 a crowd with hot amber edges gathers
//    round the later levers · 6.11 AN OPEN QUESTION · 6.12 WHO THROWS THEM IN TIME? · 6.13 the receipt rolls in, lines blank, its top edge
//    at y 468                                                       HARD CUT (MR 3) on the receipt's top edge →
// G '7.01' THE WARM ROAD MAP, its road band's top edge at y 468 (the rhyme), then it settles; you walk on with the counter: 2038 the last
//    village lights · 2040 the net folds like a tent, a stream of coin lights runs to every house · 2045 LAND VALUE TAX among ordinary road
//    signs, nobody looks up                                         carrier: PORTAL into the sun at the road's end → c09 (7.09)
import * as K from '../lib/f95_kit.mjs';
import * as B3 from '../lib/f95_b3.mjs';
import { yearAt } from './hud.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, caps, big, measure, GOLD, CYAN, INK, STEEL, COLD, AMBER, NIGHT, SUN, ROAD, roadAt, uOfYear } = K;
const { sayLine, zoomAt, zr, zp } = B3;

// the screen rect of one word of a quote card (same layout as K.quoteCard95)
function quoteWord(Tm, id, word) {
  const q = Tm.quote(id), ws = Tm.words.filter((w) => w.s >= q.start - .05 && w.s <= q.end + .05), n = ws.reduce((s, w) => s + w.w.length + 1, 0);
  const size = n < 90 ? 74 : n < 150 ? 62 : 52, x = 700, w = 1080, lines = []; let cur = [], cw = 0;
  for (const wd of ws) { const ww = measure(wd.w + ' ', size, true); if (cw + ww > w && cur.length) { lines.push(cur); cur = []; cw = 0; } cur.push(wd); cw += ww; } if (cur.length) lines.push(cur);
  const lh = size * 1.22, y0 = Math.round(470 - (lines.length - 1) * lh / 2); let hit = null;
  lines.forEach((ln, li) => { let xx = x; for (const wd of ln) { const ww = measure(wd.w, size, true); if (wd.w.toLowerCase().replace(/[^a-z]/g, '') === word) hit = [xx, y0 + li * lh - size * .82, ww, size * 1.05]; xx += measure(wd.w + ' ', size, true); } });
  return { rect: hit || [1200, 500, 200, 70], plateY: y0 - size * .2, size };
}

export default async function c08(Tm, R) {
  // ================================================================ A the cold leitbild, lever 2
  const L2 = (() => { const p = roadAt(uOfYear(2028)); return [p.x + p.hw + 60 * p.s + 5, p.y]; })();
  const AF = [L2[0] - 60, 760];                                          // zoom focus: lever 2 and the house beyond it
  const aZ = (t, s) => 1 + .24 * sineIO(span(t, s.r('6.02') - .4, s.b + .4));
  const aY = (t, s) => 100 * sineIO(span(t, s.a - .5, s.r('6.02') + 1.5));
  const A = { id: '6.01', out: { k: 'portal', lead: .55, dur: 1.4, ease: sineIO, radius: 4, win: () => A.door || [1380, 600, 60, 90] },
    draw(ctx, t, s) {
      const t2 = s.r('6.02'), tM = s.w('machines'), tN = s.w('never thrown'), z = aZ(t, s), cam = { x: K.drift(t, 6, 1) + 30 * span(t, s.a, s.b), y: aY(t, s) + K.drift(t, 3, 4) };
      ctx.save(); zoomAt(ctx, z, AF[0], AF[1]);
      K.roadView(ctx, t, { cam, sun: .42, cold: 1, stars: 1, travel: t * .25, you: null, milestones: 0, levers: [1, 1, 1, 1, 1, 1, 1, 1], throws: [1, 0, 0, 0, 0, 0, 0, 0],
        lit: [.25, .35 + .65 * span(t, tN - .4, tN + .3), .2, .2, .2, .2, .2, .2] });
      const our = B3.sideRoad(ctx, t, { cam, off: -1180, warm: 1, a: 1 });
      // our road's far warm light (the sunrise we head for), small, left of the cold sun
      K.view(ctx, cam, .12, () => K.halo(ctx, ROAD.sx - 150, ROAD.hor - 4, 260, .35, rgba(SUN.gold, 1), SUN.core));
      // the same machines walk the cold road (6.02)
      const mk = span(t, tM - .4, tM + .5); if (mk > 0) K.view(ctx, cam, 1, () => { for (const [u0, dx] of [[.42, -.3], [.55, .25]]) { const p = roadAt(u0 + .02 * Math.sin(t * .2 + dx)); K.discHead(ctx, p.x + dx * p.hw, p.y, 300 * p.s + 10, t, { a: mk, dir: dx < 0 ? 1 : -1 }); } });
      const door = B3.roadHouse(ctx, t, { cam, u: .36, side: 1, dx: 760, h: 380, door: .3 + .7 * span(t, t2 + 1, t2 + 2), cold: 1 });
      ctx.restore();
      if (door) A.door = zr(door, z, AF[0], AF[1]);
      // labels: OUR ROAD (gold) · THE ROAD NEXT TO OURS (steel); SWITCH 2 · NEVER THROWN at the lever
      const lab = span(t, s.a + .2, s.a + .8) * (1 - span(t, t2 - .2, t2 + .3)), p0 = our(.32), p1 = K.viewPt(cam, 1, roadAt(.32).x, roadAt(.32).y);
      caps(ctx, 'OUR ROAD', p0[0], p0[1] - 40, lab, { size: 22, col: GOLD.lit, align: 'center', spacing: .26 });
      caps(ctx, 'THE ROAD NEXT TO OURS', p1[0], p1[1] - 40, lab, { size: 22, col: COLD.lit, align: 'center', spacing: .26 });
      const lh = 260 * roadAt(uOfYear(2028)).s + 12, lp = zp(K.viewPt(cam, 1, L2[0] - lh * .45, L2[1] - lh * .55), z, AF[0], AF[1]);
      caps(ctx, 'SWITCH 2 · NEVER THROWN', lp[0], lp[1], span(t, tN - .3, tN + .3), { size: 24, col: COLD.core, align: 'right', spacing: .22 });
    } };

  // ================================================================ B the shut door, the queue
  const MAP = { x: 600, y: 452, s: 20.5 };
  const B = { id: '6.03', out: { k: 'pull', lead: .45, dur: 1.1, ease: sineIO, win: [MAP.x - 120, MAP.y - 70, 240, 135] },
    draw(ctx, t, s) {
      const tQ = s.r('6.04'), z = 1.0 + .05 * sineIO(span(t, s.a - .5, s.b + .5));
      ctx.save(); zoomAt(ctx, z, 520, 600);
      B3.queue(ctx, t, { cam: { x: 160 * sineIO(span(t, s.a - .5, s.b + .4)) + K.drift(t, 4, 2), y: K.drift(t, 2, 6) }, n: lerp(9, 22, sineIO(span(t, s.a, tQ + .6))), gy: 790, doorX: 560 });
      ctx.restore();
      caps(ctx, 'ONE DOOR · A WHOLE GENERATION OF BEGINNERS', 960, 200, span(t, s.w('generation') - .2, s.w('generation') + .4) * (1 - span(t, tQ - .4, tQ)), { size: 24, col: COLD.lit, align: 'center', spacing: .24 });
      K.question(ctx, 'What follows?', 960, 230, 92, span(t, tQ - .15, tQ + .6), { warm: '' });
    } };

  // ================================================================ C Western Europe (PNAS 2021)
  const C = { id: '6.05', out: { k: 'fn', lead: .4, dur: 1.0, fn: K.panFn({ dir: -1, carrier: (ctx, u) => { const x = lerp(1180, 260, quartIO(u)); K.halo(ctx, x, 470, 40, .6 * Math.sin(Math.PI * u), rgba(STEEL.lit, 1), STEEL.core); } }) },
    draw(ctx, t, s) {
      const tWE = s.w('Western Europe'), tEx = s.w('exposed'), tRo = s.w('factory robots'), tRR = s.w('radical right'), z = 1.0 + .04 * sineIO(span(t, s.a - 1, s.b + .5));
      K.ground(ctx, t, { glow: [700, 420, 900, .35], stars: 40, col: COLD.deep });
      ctx.save(); zoomAt(ctx, z, MAP.x, MAP.y);
      B3.europe(ctx, t, { x: MAP.x + K.drift(t, 3, 2), y: MAP.y + K.drift(t, 2, 5), s: MAP.s, u: 1, study: span(t, tWE - .2, tWE + 1.6) });
      ctx.restore();
      const X0 = 1100;
      caps(ctx, '13 WESTERN EUROPEAN COUNTRIES · 1999–2015', X0, 250, span(t, Math.max(tWE, s.a + .9), Math.max(tWE, s.a + .9) + .5), { size: 22, col: STEEL.lit, spacing: .18 });
      // the finding as a calm two-step: exposure → votes (one hue, no red)
      const u1 = span(t, tEx - .2, tRo + .4), u2 = span(t, tRR - .7, tRR + .3);
      if (u1 > 0) { const gx = X0 + 20, gy = 360; ctx.save(); ctx.globalAlpha *= clamp(u1 * 2); ctx.fillStyle = mixHex(NIGHT.d, CYAN.deep, .5); ctx.beginPath(); ctx.moveTo(gx - 20, gy + 26); ctx.lineTo(gx - 20, gy - 6); ctx.lineTo(gx - 6, gy + 4); ctx.lineTo(gx - 6, gy - 6); ctx.lineTo(gx + 8, gy + 4); ctx.lineTo(gx + 8, gy - 14); ctx.lineTo(gx + 22, gy - 14); ctx.lineTo(gx + 22, gy + 26); ctx.closePath(); ctx.fill(); K.halo(ctx, gx + 2, gy + 8, 30, .4, rgba(CYAN.body, 1), CYAN.core); ctx.restore(); }
      big(ctx, 'More exposed to', X0 + 64, 362, 50, u1); big(ctx, 'factory robots', X0 + 64, 420, 50, span(u1, .2, 1));
      if (u2 > 0) { const ax = X0 + 64, e = expoOut(u2); ctx.strokeStyle = rgba(STEEL.lit, .85); ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(ax + 6, 456); ctx.lineTo(ax + 6, 456 + 80 * e); ctx.stroke(); if (e > .9) { ctx.beginPath(); ctx.moveTo(ax - 6, 524); ctx.lineTo(ax + 6, 538); ctx.lineTo(ax + 18, 524); ctx.stroke(); } }
      big(ctx, [['More votes for the', 0]], X0 + 64, 612, 50, span(u2, .2, 1)); big(ctx, [['radical right', .35]], X0 + 64, 670, 50, span(u2, .35, 1));
      caps(ctx, 'INDIVIDUAL VOTING BEHAVIOUR', X0 + 66, 712, span(u2, .6, 1), { size: 16, col: INK.sub, spacing: .18 });
      K.source(ctx, 'ANELLI, COLANTONE, STANIG · PNAS, 2021', span(t, tWE, tWE + .6));
    } };

  // ================================================================ D Nilekani → K2
  const q2 = Tm.quote('K2'), QW = quoteWord(Tm, 'K2', 'backlash');
  const D = { id: '6.06', out: { k: 'iris', lead: .45, dur: 1.05, pushA: .35, c: () => { const r = QW.rect; return [r[0] + r[2] / 2, r[1] + r[3] / 2, r[2] * .5]; } },
    draw(ctx, t, s) {
      const t7 = s.r('6.07'), k = sineIO(span(t, q2.start - .8, q2.start - .05)), qu = span(t, q2.start - .1, q2.start + .5);
      K.ground(ctx, t, { glow: [520, 460, 900, .38], stars: 40 });
      // the name card (6.06) slides into the speaker plate of the quote card (K2)
      const nx = lerp(420, 170, k), ny = lerp(470, QW.plateY, k), sz = lerp(86, 50, k), na = 1 - span(t, q2.start - .1, q2.start + .2);
      if (na > 0) { ctx.save(); ctx.globalAlpha *= na; K.nameCard(ctx, 'Nandan Nilekani', 'CO-FOUNDER OF INFOSYS · ARCHITECT OF AADHAAR', nx, ny, span(t, s.a - .2, s.a + .7), { size: sz, sub: lerp(22, 18, k) }); ctx.restore(); }
      // 6.06 'built India's digital identity system': a rebuilt ID card draws in at the right, folds away before the quote
      B3.idCard(ctx, t, 1180 + K.drift(t, 3, 1), 330 + K.drift(t, 2, 3), 470, span(t, s.w('digital identity') - .4, s.w('digital identity') + 1.6), { a: 1 - span(t, q2.start - 1.0, q2.start - .3) });
      // 6.07 the context tag, folds away as the quote begins
      const tg = span(t, t7 - .15, t7 + .5) * (1 - span(t, q2.start - .6, q2.start - .1));
      if (tg > 0) { ctx.fillStyle = rgba(STEEL.lit, .7 * tg); ctx.fillRect(420, 600, 4, 64); caps(ctx, 'ASKED ABOUT ONE LAB AND THE U.S. MILITARY', 442, 624, tg, { size: 20, col: STEEL.lit, spacing: .16 }); caps(ctx, 'HE ANSWERED MORE BROADLY', 442, 656, span(t, s.w('answered') - .2, s.w('answered') + .4) * (tg > 0 ? 1 : 0), { size: 20, col: P.cream, spacing: .16 }); }
      K.quoteCard95(ctx, t, s.T, 'K2', { u: qu });
      // the warm word glows as the carrier approaches
      const g = span(t, q2.end, s.b); if (g > 0) { const r = QW.rect; K.halo(ctx, r[0] + r[2] / 2, r[1] + r[3] / 2, r[2], .25 * g, rgba(AMBER.lit, 1), AMBER.core); }
    } };

  // ================================================================ E the cold road map: expensive late → the receipt
  const MY = 640, X = (yr) => K.mapX(yr);
  const E = { id: '6.08', out: { k: 'cut' },
    draw(ctx, t, s) {
      const t9 = s.r('6.09'), t10 = s.r('6.10'), t11 = s.r('6.11'), t12 = s.r('6.12'), t13 = s.r('6.13'), tA = s.w('angry');
      const dim = .55 * span(t, t11 - .3, t11 + .5) + .25 * span(t, t13 - .2, t13 + .8), z = 1.24 + .05 * sineIO(span(t, s.a - .6, t11));
      K.ground(ctx, t, { glow: [1300, 520, 1000, .32], stars: 40, col: COLD.deep });
      ctx.save(); zoomAt(ctx, z, 760, 600); ctx.translate(0, 60 * sineIO(span(t, t11 - .3, t11 + .6)));
      const grow = span(t, s.a + .1, s.a + 1.3) * (1 - .45 * span(t, t10 - .2, t10 + .8));
      const M = K.roadMap(ctx, t, { y: MY, u: 1, ticks: 1, sun: .5, cold: 1, levers: 1, throws: [1, 0, 0, 0, 0, 0, 0, 0], lit: [.2, .5, .25, .25, .25, .25, .4 + .6 * clamp(grow * 2), .25],
        tags: [1, 1, 1, 1, 1, 1, 0, 1] });
      B3.crowd(ctx, t, X(2028.6), X(2035.6), MY + 40, { n: 46, h: 96, u: span(t, t10 - .1, tA + .6), heat: .6 + .6 * span(t, tA - .2, tA + .5) });
      const gp = M.grip(6); if (gp) K.priceTag(ctx, gp[0] + 6, gp[1] + 6, lerp(52, 330, sineIO(grow)), t, { u: 1, n: 7, lines: grow > .35 ? ['EXPENSIVE LATE'] : null, mini: grow <= .35, lineU: [span(grow, .45, .8)] });
      ctx.restore();
      if (dim > 0) { ctx.fillStyle = rgba(P.night0, .85 * dim); ctx.fillRect(0, 0, W, H); }
      caps(ctx, 'THE ROAD NEXT TO OURS · 2036', 960, 200, span(t, s.a - .3, s.a + .3) * (1 - span(t, t9 - .3, t9)), { size: 22, col: COLD.lit, align: 'center', spacing: .26 });
      sayLine(ctx, t, [['Not', t9, .95], ['too', t9 + .2], ['late.', t9 + .4]], 960, 250, 96, { align: 'center', out: 1 - span(t, t10 + .8, t10 + 1.3) });
      // AN OPEN QUESTION (a calm card) · WHO THROWS THEM IN TIME?
      const oq = span(t, t11 - .1, t11 + .5) * (1 - span(t, t12 - .45, t12 - .1)); if (oq > 0) { const w = 640, x = 960 - w / 2, y = 170, e = expoOut(oq); ctx.save(); ctx.globalAlpha *= clamp(oq * 2); ctx.translate(0, (1 - e) * 30);
        ctx.fillStyle = K.lin(ctx, 0, y, 0, y + 150, [[0, NIGHT.c], [1, NIGHT.a]]); ctx.beginPath(); ctx.roundRect(x, y, w, 150, 14); ctx.fill(); ctx.strokeStyle = rgba(STEEL.lit, .6); ctx.lineWidth = 2; ctx.stroke();
        big(ctx, 'An open question', 960, y + 92, 66, oq, { align: 'center' }); caps(ctx, 'WHETHER A NET ALONE PREVENTS THAT', 960, y + 132, span(oq, .4, 1), { size: 17, col: INK.sub, align: 'center', spacing: .18 }); ctx.restore(); }
      K.question(ctx, 'Who throws them in time?', 960, 250, 88, span(t, t12 - .02, t12 + .75) * (1 - .35 * span(t, t13 + .2, t13 + .8)), { warm: 'time' });
      // 6.13 the receipt from 1.21 rolls in, its lines still blank; its top edge at y 468 = the horizon of 7.01
      const roll = span(t, t13 - .2, t13 + 1.2);
      if (roll > 0) K.bill(ctx, 960, ROAD.hor, 470, t, { roll: .85 * sineIO(roll), lines: [0, 1, 2, 3].map(() => ({ text: '', u: 0 })) });
    } };

  // ================================================================ G back on our road: 2038 · 2040 · 2045
  const GX0 = -2400, GX1 = 2600, GXf = (yr) => K.mapX(yr, GX0, GX1);
  const gY = (t, s) => lerp(ROAD.hor, 690, sineIO(span(t, s.r('7.01') + .1, s.r('7.02') + .4)));
  const gPan = (t, s) => { const y = yearAt(t, s.R).year, extra = 3.2 * sineIO(span(t, s.r('7.08') + 2.2, s.r('7.09') + .4)); return 760 - GXf(Math.max(2036, y) + extra); };
  const G = { id: '7.01', pre: R['7.01'] - Tm.MR(3), out: { k: 'portal', lead: .45, dur: 1.0, ease: sineIO, win: (t, s) => { const sy = gY(t, s), sx = 760 + (GX1 + 70 + gPan(t, s) - 760) * 1.45; const w = 330, h = w * 9 / 16; return [sx - w * (1010 / W), sy - h * (440 / H), w, h]; } },
    draw(ctx, t, s) {
      const y = gY(t, s), tx = gPan(t, s), yr = yearAt(t, s.R).year, tV = s.w('last villages'), tF = s.w('folded'), tS = s.w('share for everyone'), tL = s.w('land rule'), tO = s.w('ordinary');
      K.ground(ctx, t, { glow: [1300, y - 60, 1100, .4], stars: 50, col: mixHex(P.blue0, SUN.deep, .25) });
      // our road is warm again: a dusk band above the horizon and the sunrise glow ahead (to the right, where the road runs)
      const wm = span(t, s.r('7.01') - .1, s.r('7.01') + 1.2);
      ctx.fillStyle = K.lin(ctx, 0, y - 420, 0, y + 40, [[0, rgba(SUN.deep, 0)], [.6, rgba(mixHex(SUN.deep, K.VIOLET.c, .4), .4 * wm)], [1, rgba(SUN.hot, .34 * wm)]]); ctx.fillRect(0, y - 420, W, 460);
      K.halo(ctx, 1820, y - 30, 820, .5 * wm, rgba(SUN.hot, 1), SUN.core);
      const gz = lerp(1, 1.45, sineIO(span(t, s.r('7.01') + .1, s.r('7.02') + .4)));
      ctx.save(); zoomAt(ctx, gz, 760, y); ctx.translate(tx, K.drift(t, 3, 2));
      // vignettes behind the road (far first)
      B3.valley(ctx, t, GXf(2038), y - 6, 560, { lights: span(t, tV - .2, tV + 1.8), a: span(t, s.a, s.a + 1.2) });
      K.net(ctx, GXf(2039.2), GXf(2041), y - 60, t, { span: 1, fold: span(t, tF - .3, tF + 1.4), h: 150, sag: 50 });
      if (span(t, tF, tF + 1.4) > .9) { const fx = GXf(2039.2); ctx.fillStyle = mixHex(GOLD.shade, NIGHT.d, .3); ctx.beginPath(); ctx.ellipse(fx + 22, y - 40, 22, 12, 0, 0, 7); ctx.fill(); }
      const hx = [2041.6, 2042.4, 2043.2, 2044].map(GXf), doors = B3.houses(ctx, t, hx, y - 4, 92, { lit: 1, door: span(t, tS, tS + 1.5) });
      B3.coinStream(ctx, t, [GXf(2039.4), y - 40], doors, { u: span(t, tS - .3, tS + 1.2) });
      B3.roadSign(ctx, GXf(2044.2), y - 2, 120, 'speed', t, { num: 50 });
      B3.roadSign(ctx, GXf(2045.4), y - 2, 190, 'text', t, { text: 'LAND VALUE TAX' });
      B3.roadSign(ctx, GXf(2046.7), y - 2, 120, 'curve', t);
      K.roadMap(ctx, t, { x0: GX0, x1: GX1, y, u: 1, ticks: 1, sun: .95, levers: 1, throws: [1, 1, 1, 1, 1, 1, 1, 1], lit: Array(8).fill(.3), now: Math.max(2036, yr), you: 1 });
      // 2045: two passers-by walk under the sign, nobody looks up
      const pw = span(t, tL - .6, s.b); if (pw > 0) for (const [k, d] of [[0, 1], [1, -1]]) { const px = GXf(2045.4) + d * (-170 + 42 * (t - tL + .6) + k * 130); K.person(ctx, px, y + 34, 70, { pose: 'walk', walk: t * 5 + k, dir: d, look: -.2, a: clamp(pw * 4) }); }
      ctx.restore();
      caps(ctx, 'OUR ROAD', 760, y - 230, span(t, s.r('7.01'), s.r('7.01') + .5) * (1 - span(t, s.r('7.02') + .8, s.r('7.02') + 1.3)), { size: 24, col: GOLD.lit, align: 'center', spacing: .3 });
      caps(ctx, 'AS ORDINARY AS A SPEED LIMIT', 760 + (GXf(2045.4) + tx - 760) * 1.45, y - 380, span(t, tO - .2, tO + .4), { size: 20, col: GOLD.lit, align: 'center', spacing: .22 });
    } };

  return [A, B, C, D, E, G];
}
