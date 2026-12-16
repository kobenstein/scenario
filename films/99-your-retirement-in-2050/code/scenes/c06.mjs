// Film 99 · c06 (3.12–3.24, B2): WHO GIVES THE TIME? One image field: the armchair by the window → the street of the aides at dawn → their
// pay slip → (C1 Ai-jen Poo) → the slip, the two lanes, the hour ring → the price tags shrink, THE HOUR RING glows (WOW) → c07's club lamp.
// E '3.12' THE ARMCHAIR (3.12–3.14): dusk, you alone in the armchair by the window, one cup, the door stays shut; a row of 100 marks fills at
//    an even pace: ≈ 100 DEATHS EVERY HOUR · LINKED TO LONELINESS (WHO, 30 JUN 2025); WHO GIVES THAT TIME TODAY? and an empty hour ring.
//                                                     carrier: PORTAL into the window →
// F '3.15' THE AIDES (3.15–3.18): a dawn street, the aides walk to work (indigo coats, a warm rim, bags): +847,300 HOME CARE AIDES · #1 OF ALL
//    JOBS · PROJECTION 2025–2035 (BLS via O*NET); a pay slip rises out of a bag: MEDIAN PAY $35,800 A YEAR (2025); name card AI-JEN POO; a 16:9
//    frame → C1 opens out of it and pulls back into the slip of G.
// G '3.19' THE HOUR (3.19–3.24): CAN WE AFFORD TO PAY THEM WELL? over the slip; two lanes: a machine line that runs faster and faster, beside it
//    the hour ring closes at one calm pace round you and the carer: AN HOUR OF COMPANY · STILL AN HOUR; the schematic CARE ↑ / MOST OTHER
//    THINGS ↓ (BAUMOL EFFECT); the gold slice of the machine disc pours coins into the care slip: A SHARE · BELONGS IN CARE; WOW: the price
//    tags shrink, the hour ring stays, grows and glows: the one thing it can't give us; a coin rolls out of frame, the ring stays.
//                                                     carrier: the ring → the club lamp of c07 (circleMatch).
import * as K from '../lib/f99_kit.mjs';
import * as B from '../lib/f99_b2.mjs';
import { openFn, clipShot } from './clips99.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, back, big, caps, capsW, measure, drift, prng, halo, lin, rad, T, stars,
  GOLD, CYAN, STEEL, NIGHT, SUN, VIOLET, COLD, PAPER, INK, ROOM } = K;
const PI = Math.PI;
export const C06_LAMP = [1415, 352, 40];   // = c05's target (the floor lamp of the room)
export const FRAME_C1 = [1040, 190, 560];
export const C07_LAMP = [960, 300, 70];    // the club room's round lamp (c07 3.25 starts on it)
const SLIP = [960, 558, 472];              // G's pay slip (centre, w; h = .5 w): C1 pulls back into it

// ---------------------------------------------------------------- the armchair room (world = design space at z 1)
function room(ctx, t, o = {}) {
  const dusk = o.dusk ?? 1;
  ctx.fillStyle = lin(ctx, 0, -200, 0, 800, [[0, mixHex(ROOM.wall, NIGHT.a, .5)], [1, mixHex(ROOM.wall, VIOLET.a, .3)]]); ctx.fillRect(-600, -400, 3200, 1200);
  // the window (dusk: violet sky, a last band of gold, far windows, first stars)
  const [wx, wy, ww, wh] = [170, 150, 600, 470];
  ctx.fillStyle = mixHex(NIGHT.a, P.night0, .4); ctx.beginPath(); ctx.roundRect(wx - 18, wy - 18, ww + 36, wh + 36, 8); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.rect(wx, wy, ww, wh); ctx.clip();
  ctx.fillStyle = lin(ctx, 0, wy, 0, wy + wh, [[0, mixHex(NIGHT.b, VIOLET.a, .5)], [.6, VIOLET.b], [.85, mixHex(VIOLET.c, SUN.deep, .45 * dusk)], [1, mixHex(SUN.deep, SUN.gold, .3 * dusk)]]); ctx.fillRect(wx, wy, ww, wh);
  stars(ctx, 12, 26, t, [wx, wy, ww, wh * .45], .5);
  const r = prng(5); ctx.fillStyle = mixHex(NIGHT.a, VIOLET.a, .4); for (let x = wx - 20; x < wx + ww + 20; x += 40 + r() * 30) { const hh = 50 + r() * 120; ctx.fillRect(x, wy + wh - hh, 36 + r() * 30, hh); }
  ctx.fillStyle = rgba(SUN.hot, .7); const r2 = prng(8); for (let i = 0; i < 18; i++) { const x = wx + r2() * ww, y = wy + wh - 20 - r2() * 100; if (Math.sin(t * .4 + i * 3) > -.6) ctx.fillRect(x, y, 5, 6); }
  ctx.restore();
  ctx.fillStyle = mixHex(NIGHT.b, ROOM.wood, .35); ctx.fillRect(wx + ww / 2 - 6, wy, 12, wh); ctx.fillRect(wx, wy + wh * .42, ww, 12);
  ctx.fillStyle = mixHex(ROOM.woodLit, VIOLET.c, .3); ctx.fillRect(wx - 30, wy + wh + 14, ww + 60, 16);
  // curtains
  for (const [x0, s] of [[wx - 70, 1], [wx + ww + 70, -1]]) { ctx.fillStyle = lin(ctx, x0, 0, x0 + s * 90, 0, [[0, mixHex(VIOLET.a, NIGHT.a, .4)], [1, mixHex(VIOLET.b, NIGHT.c, .3)]]); ctx.beginPath(); ctx.moveTo(x0, wy - 40); ctx.lineTo(x0 + s * 80, wy - 40); ctx.quadraticCurveTo(x0 + s * (60 + drift(t, 4, s)), wy + wh * .5, x0 + s * 96, wy + wh + 60); ctx.lineTo(x0, wy + wh + 60); ctx.closePath(); ctx.fill(); }
  // dusk light on the floor
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, wx, wy, wx + 700, 820, [[0, rgba(VIOLET.c, .12)], [1, rgba(SUN.deep, 0)]]); ctx.beginPath(); ctx.moveTo(wx, wy + 40); ctx.lineTo(wx + ww, wy + 60); ctx.lineTo(wx + ww + 420, 830); ctx.lineTo(wx + 40, 830); ctx.closePath(); ctx.fill(); ctx.restore();
  // the door (shut), far right
  ctx.fillStyle = mixHex(NIGHT.a, P.night0, .3); ctx.fillRect(1612, 240, 236, 562); ctx.fillStyle = lin(ctx, 1625, 0, 1835, 0, [[0, mixHex(ROOM.wood, NIGHT.b, .5)], [1, mixHex(ROOM.woodLit, NIGHT.c, .45)]]); ctx.fillRect(1626, 254, 208, 548);
  ctx.fillStyle = rgba(GOLD.lit, .55); ctx.beginPath(); ctx.arc(1652, 540, 7, 0, 7); ctx.fill();
  // floor + rug
  ctx.fillStyle = lin(ctx, 0, 800, 0, 1200, [[0, mixHex(ROOM.floor, VIOLET.a, .2)], [1, P.night0]]); ctx.fillRect(-600, 800, 3200, 600);
  ctx.fillStyle = rgba(mixHex(VIOLET.b, SUN.deep, .2), .45); ctx.beginPath(); ctx.ellipse(1020, 850, 420, 40, 0, 0, 7); ctx.fill();
  // the floor lamp (its shade = C06_LAMP), warm pool
  const [lx, ly] = C06_LAMP; halo(ctx, lx, ly + 10, 330, .45 * (o.lamp ?? 1), SUN.hot, SUN.core);
  ctx.fillStyle = mixHex(NIGHT.a, P.night0, .3); ctx.fillRect(lx - 3, ly, 6, 800 - ly); ctx.beginPath(); ctx.ellipse(lx, 800, 40, 8, 0, 0, 7); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, ly - 40, 0, ly + 30, [[0, mixHex(SUN.hot, PAPER.lit, .4)], [1, mixHex(SUN.gold, SUN.deep, .4)]]); ctx.beginPath(); ctx.moveTo(lx - 34, ly - 36); ctx.lineTo(lx + 34, ly - 36); ctx.lineTo(lx + 56, ly + 26); ctx.lineTo(lx - 56, ly + 26); ctx.closePath(); ctx.fill();
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, ly + 26, 0, 820, [[0, rgba(SUN.hot, .16)], [1, rgba(SUN.hot, 0)]]); ctx.beginPath(); ctx.moveTo(lx - 56, ly + 26); ctx.lineTo(lx + 56, ly + 26); ctx.lineTo(lx + 300, 830); ctx.lineTo(lx - 380, 830); ctx.closePath(); ctx.fill(); ctx.restore();
}
// the armchair (side view, facing left): back + seat behind the figure, the arm in front
function chairBack(ctx, x, y) {
  const c0 = mixHex(VIOLET.a, SUN.deep, .25), c1 = mixHex(VIOLET.b, SUN.gold, .3);
  ctx.fillStyle = lin(ctx, x - 80, 0, x + 140, 0, [[0, c1], [1, c0]]); ctx.beginPath(); ctx.roundRect(x + 40, y - 280, 96, 300, 40); ctx.fill();   // back rest
  ctx.beginPath(); ctx.roundRect(x - 120, y - 16, 250, 70, 22); ctx.fill();   // seat
  ctx.fillStyle = mixHex(NIGHT.a, P.night0, .3); for (const lx of [x - 100, x + 112]) ctx.fillRect(lx, y + 50, 12, 800 - y - 50);
}
function chairArm(ctx, x, y) { ctx.fillStyle = lin(ctx, 0, y - 70, 0, y + 50, [[0, mixHex(VIOLET.c, SUN.gold, .3)], [1, mixHex(VIOLET.a, SUN.deep, .2)]]); ctx.beginPath(); ctx.roundRect(x - 112, y - 64, 240, 34, 16); ctx.fill(); ctx.beginPath(); ctx.roundRect(x + 82, y - 64, 40, 118, 12); ctx.fill(); }
function cup(ctx, x, y, t, steam = 1) { ctx.fillStyle = mixHex(ROOM.woodLit, NIGHT.b, .3); ctx.beginPath(); ctx.roundRect(x - 60, y, 120, 12, 4); ctx.fill(); ctx.fillRect(x - 6, y + 12, 12, 800 - y - 12);
  ctx.fillStyle = P.cream; ctx.beginPath(); ctx.moveTo(x - 16, y - 26); ctx.lineTo(x + 16, y - 26); ctx.lineTo(x + 13, y); ctx.lineTo(x - 13, y); ctx.closePath(); ctx.fill(); ctx.strokeStyle = P.cream; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x + 18, y - 14, 7, -1.4, 1.4); ctx.stroke();
  if (steam > 0) for (let i = 0; i < 2; i++) { const ph = (t * .3 + i * .5) % 1; ctx.strokeStyle = rgba(P.cream, .3 * steam * Math.sin(PI * ph)); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - 4 + i * 8, y - 30 - ph * 40); ctx.quadraticCurveTo(x + 6 + i * 8, y - 44 - ph * 40, x - 2 + i * 8, y - 58 - ph * 40); ctx.stroke(); } }

// ---------------------------------------------------------------- the dawn street of the aides
function street(ctx, t, o = {}) {
  ctx.fillStyle = lin(ctx, 0, -100, 0, 720, [[0, mixHex(NIGHT.a, P.night0, .3)], [.55, mixHex(NIGHT.c, VIOLET.a, .5)], [.85, VIOLET.b], [1, mixHex(VIOLET.c, SUN.deep, .5)]]); ctx.fillRect(-400, -300, 2800, 1100);
  stars(ctx, 21, 40, t, [0, 0, W, 320], .45);
  halo(ctx, 1500, 700, 700, .35, SUN.deep, SUN.gold);
  // houses (a row, a few warm windows lighting up: the day begins)
  const r = prng(77); let x = -200; while (x < 2200) { const w = 160 + r() * 120, h = 260 + r() * 170, base = 760; ctx.fillStyle = mixHex(NIGHT.b, VIOLET.a, .35 + r() * .15); ctx.fillRect(x, base - h, w, h);
    ctx.beginPath(); ctx.moveTo(x - 10, base - h); ctx.lineTo(x + w / 2, base - h - 60 - r() * 30); ctx.lineTo(x + w + 10, base - h); ctx.closePath(); ctx.fill();
    for (let k = 0; k < 4; k++) { const wx = x + 24 + (k % 2) * (w - 74), wy = base - h + 50 + Math.floor(k / 2) * 110, on = Math.sin(t * .23 + x * .01 + k) > -.3; ctx.fillStyle = on ? rgba(SUN.hot, .75) : rgba(NIGHT.a, .7); ctx.fillRect(wx, wy, 34, 46); }
    x += w + 16 + r() * 30; }
  // sidewalk + street
  ctx.fillStyle = mixHex(NIGHT.c, VIOLET.a, .3); ctx.fillRect(-400, 760, 2800, 50); ctx.fillStyle = rgba(SUN.hot, .2); ctx.fillRect(-400, 760, 2800, 3);
  ctx.fillStyle = lin(ctx, 0, 810, 0, 1100, [[0, mixHex(NIGHT.b, VIOLET.a, .2)], [1, P.night0]]); ctx.fillRect(-400, 810, 2800, 400);
  for (const lx of [150, 820, 1490]) { ctx.fillStyle = mixHex(NIGHT.a, VIOLET.a, .3); ctx.fillRect(lx - 4, 470, 8, 300); ctx.fillRect(lx - 4, 470, 50, 7); halo(ctx, lx + 46, 482, 90, .5, SUN.hot, SUN.core); }
}
// MEDIAN PAY slip (cream, a gold strip)
function medianSlip(ctx, x, y, w, t, u, o = {}) {
  if (u <= 0) return; const h = w * .5; ctx.save(); ctx.globalAlpha *= clamp(u * 3) * (o.a ?? 1); ctx.translate(x, y); ctx.rotate(drift(t, .01, 3) + (o.rot ?? 0)); const k = .6 + .4 * expoOut(u); ctx.scale(k, k);
  ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.roundRect(-w / 2 + 8, -h / 2 + 10, w, h, 8); ctx.fill();
  ctx.fillStyle = lin(ctx, -w / 2, 0, w / 2, 0, [[0, PAPER.lit], [1, PAPER.body]]); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 8); ctx.fill();
  ctx.fillStyle = GOLD.base; ctx.fillRect(-w / 2, -h / 2, w * .06, h);
  if (w > 120) { T(ctx, o.head ?? 'HOME CARE AIDES · MEDIAN PAY', w * .03, -h * .27, { size: w * .042, weight: 700, col: PAPER.ink2, align: 'center', spacing: .16 });
    T(ctx, o.big ?? '$35,800', w * .03, h * .16, { size: w * .19, serif: true, col: PAPER.ink, align: 'center' });
    T(ctx, o.sub ?? 'A YEAR (2025)', w * .03, h * .36, { size: w * .036, weight: 700, col: PAPER.ink2, align: 'center', spacing: .2 }); }
  ctx.restore();
}

export default async function c06(Tm, R) {
  const memo = new Map(), Wd = (ph, row, nth = 0) => { const k = ph + '|' + row + '|' + nth; if (!memo.has(k)) memo.set(k, Tm.G(ph, nth, R[row] - .25)); return memo.get(k); };
  const tw = { old: Wd('old', '3.12'), time: Wd('time', '3.12'), is: Wd('is', '3.12'), not: Wd('not', '3.12'), a: Wd('a luxury', '3.12'), luxury: Wd('luxury', '3.12'),
    lonely: Wd('Loneliness', '3.13'), hundred: Wd('hundred', '3.13'), deaths: Wd('deaths', '3.13'), hour: Wd('hour', '3.13'),
    who: Wd('who', '3.14'), gives: Wd('gives', '3.14'), that: Wd('that', '3.14'), time2: Wd('time', '3.14'), today: Wd('today', '3.14'),
    america: Wd('America', '3.15'), aides: Wd('aides', '3.15'), job: Wd('job', '3.15'), median: Wd('Median', '3.16'), thirty: Wd('thirty-six', '3.16'), year: Wd('year', '3.16'),
    aijen: Wd('Ai-jen', '3.17'), senate: Wd('Senate', '3.18'), afford: Wd('afford', '3.19'), pay: Wd('pay', '3.19'), well: Wd('well', '3.19'),
    care: Wd('Care', '3.20'), sped: Wd('sped', '3.20'), hour1: Wd('hour', '3.20'), company: Wd('company', '3.20'), still: Wd('still', '3.20'), hour2: Wd('hour', '3.20', 1),
    pricier: Wd('pricier', '3.21'), most: Wd('most', '3.21'), things: Wd('things', '3.21'), cheaper: Wd('cheaper', '3.21'),
    share: Wd('share', '3.22'), machines: Wd('machines', '3.22'), belongs: Wd('belongs', '3.22'), incare: Wd('care', '3.22'),
    cheaper2: Wd('cheaper', '3.23'), afford2: Wd('afford', '3.23'), well2: Wd('well', '3.23'), the: Wd('the one', '3.23'), one: Wd('one', '3.23'), thing: Wd('thing', '3.23'), cant: Wd("can't", '3.23'), give: Wd('give', '3.23'), us: Wd('us', '3.23'),
    money: Wd('Money', '3.24'), answer: Wd('answer', '3.24') };
  const r312 = R['3.12'], r313 = R['3.13'], r314 = R['3.14'], r315 = R['3.15'], r316 = R['3.16'], r317 = R['3.17'], r318 = R['3.18'], r319 = R['3.19'], r320 = R['3.20'], r321 = R['3.21'], r322 = R['3.22'], r323 = R['3.23'], r324 = R['3.24'];
  const c1 = Tm.clip('C1');

  // ======================================================================= E · the armchair (3.12–3.14)
  const YOU = [1010, 642];
  const camE = B.camKeys([{ t: 0, z: 1.0, cx: 960, cy: 540 }, { t: r312 + .5, z: 1.16, cx: 980, cy: 540, d: 3.6 }, { t: r313 + .2, z: .96, cx: 960, cy: 545, d: 2.2 }, { t: r314, z: 1.04, cx: 960, cy: 520, d: 2.2 }]);
  const winRect = (t) => B.camRect(camE(t), 170, 150, 600, 470);
  function drawE(ctx, t) {
    const c = camE(t); ctx.save(); B.camApply(ctx, c);
    room(ctx, t, {});
    chairBack(ctx, YOU[0], YOU[1]);
    cup(ctx, 760, 640, t, 1);
    B.seated(ctx, YOU[0], YOU[1] - 8, 340, t, { who: 'you', view: 'side', dir: -1, floor: 800, look: .12 + .08 * sineIO(span(t, tw.who - .3, tw.who + .6)) + drift(t, .02, 7), armR: [.5, 1.3], armL: [.3, 1.0], back: .45, lean: .02 });
    chairArm(ctx, YOU[0], YOU[1]);
    // the empty hour ring round you (3.14)
    const hr = span(t, tw.who - .2, tw.who + .8); if (hr > 0) K.hourRing(ctx, YOU[0] - 40, 560, 250, t, { u: 0, a: hr, w: 3 });
    ctx.restore();
    B.sayLine(ctx, t, [['Time', tw.time, 1], ['is', tw.is], ['not', tw.not], ['a', tw.a], ['luxury.', tw.luxury]], 1240, 236, 70, { align: 'center', out: 1 - span(t, r313 - .55, r313 - .1) });
    // 3.13: a row of 100 marks fills at an even pace
    const mu = span(t, r313 - .1, r313 + .5) * (1 - span(t, r314 + .2, r314 + .8));
    if (mu > 0) { const fu = span(t, tw.hundred - .3, tw.hour + .9), x0 = 250, x1 = 1670, y = 786;
      ctx.save(); ctx.globalAlpha *= mu; ctx.fillStyle = rgba(P.night0, .4); ctx.fillRect(x0 - 30, y - 40, x1 - x0 + 60, 64);
      for (let i = 0; i < 100; i++) { const x = lerp(x0, x1, i / 99), on = i < fu * 100; ctx.fillStyle = on ? STEEL.lit : rgba(STEEL.shade, .5); ctx.fillRect(x - 3, y - (on ? 26 : 18), 6, on ? 26 : 18); }
      ctx.restore();
      caps(ctx, '≈ 100 DEATHS EVERY HOUR', 960, 196, span(t, tw.hundred - .2, tw.hundred + .4) * mu, { size: 34, col: STEEL.core, align: 'center', spacing: .2 });
      caps(ctx, 'LINKED TO LONELINESS', 960, 244, span(t, tw.lonely - .1, tw.lonely + .5) * mu, { size: 24, col: STEEL.lit, align: 'center', spacing: .26 });
      K.source(ctx, 'WHO, 30 JUN 2025', span(t, r313 + .3, r313 + .9) * mu); }
    K.question(ctx, 'Who gives that time today?', 1250, 236, 66, span(t, tw.who - .1, tw.who + .5), { warm: 'time', w: 1100 });
  }
  const E = { id: '3.12', out: { k: 'portal', win: (t) => winRect(t), lead: .6, dur: 1.25 }, draw: drawE };

  // ======================================================================= F · the aides at dawn (3.15–3.18)
  const AIDE_N = 8, aideX = (i, t) => ((i * 290 + (t - r315) * 62) % 2320) - 200;
  function drawF(ctx, t) {
    ctx.save(); const z = 1 + .03 * sineIO(span(t, r315 - .5, r318 + 2)); ctx.translate(960, 600); ctx.scale(z, z); ctx.translate(-960, -600);
    street(ctx, t);
    let bagAt = null;
    for (let i = 0; i < AIDE_N; i++) { const x = aideX(i, t), h = 236 + (i % 3) * 8; const res = K.carer(ctx, x, 790, h, t, { dir: 1, walk: t * 3.1 + i * 1.3, view: 'side', bag: true });
      if (i === 3) bagAt = res.bag; }
    ctx.restore();
    // hero number
    const nu = span(t, tw.aides - .6, tw.aides + .2) * (1 - span(t, r316 - .2, r316 + .4));
    if (nu > 0) { K.bigNum(ctx, '+847,300', 960, 330, 150, nu, { align: 'center' });
      caps(ctx, 'HOME CARE AIDES · #1 OF ALL JOBS', 960, 400, span(t, tw.aides - .2, tw.aides + .5) * (1 - span(t, r316 - .2, r316 + .4)), { size: 28, col: P.cream, align: 'center', spacing: .22 });
      caps(ctx, 'PROJECTION 2025–2035', 960, 444, span(t, tw.job - .3, tw.job + .3) * (1 - span(t, r316 - .2, r316 + .4)), { size: 22, col: GOLD.lit, align: 'center', spacing: .3 });
      K.source(ctx, 'BLS EMPLOYMENT PROJECTIONS 2025–2035 · VIA O*NET', span(t, r315 + .5, r315 + 1.1) * (1 - span(t, r316 - .2, r316 + .4))); }
    // the pay slip rises out of an aide's bag (3.16) and moves aside for the name card (3.17)
    const su = span(t, tw.median - .45, tw.median + .55);
    if (su > 0 && bagAt) { const k = sineIO(su), side = sineIO(span(t, r317 - .2, r317 + 1.0)), sx = lerp(bagAt[0], lerp(960, 1380, side), k), sy = lerp(bagAt[1], lerp(470, 560, side), k), sw = lerp(60, lerp(560, 380, side), k);
      medianSlip(ctx, sx, sy, sw, t, su, { a: 1 - span(t, r318 + .3, r318 + .9) });
      K.source(ctx, 'O*NET 31-1122.00 · BLS', span(t, tw.thirty - .2, tw.thirty + .4) * (1 - span(t, r317 - .2, r317 + .2)), { y: 838 }); }
    const nc = span(t, tw.aijen - .1, tw.aijen + .7) * (1 - span(t, c1.start - .9, c1.start - .4));
    if (nc > 0) { ctx.fillStyle = lin(ctx, 60, 0, 1000, 0, [[0, rgba(P.night0, .55 * nc)], [.75, rgba(P.night0, .35 * nc)], [1, rgba(P.night0, 0)]]); ctx.fillRect(60, 240, 960, 150);
      K.nameCard(ctx, 'Ai-jen Poo', 'PRESIDENT, NATIONAL DOMESTIC WORKERS ALLIANCE', 150, 330, nc, { size: 64, sub: 20 }); }
    const fu = span(t, tw.senate - .3, tw.senate + .4); if (fu > 0) { const [fx, fy, fw] = FRAME_C1, fh = fw * 9 / 16; ctx.save(); ctx.globalAlpha *= fu;
      ctx.fillStyle = rgba('#05070f', .92); ctx.beginPath(); ctx.roundRect(fx, fy, fw, fh, 10); ctx.fill(); ctx.strokeStyle = rgba(P.cream, .85); ctx.lineWidth = 2.5; ctx.stroke();
      caps(ctx, 'ORIGINAL FOOTAGE · U.S. SENATE · 12 DEC 2024', fx + fw / 2, fy + fh / 2 + 8, 1, { size: 16, col: INK.sub, align: 'center', spacing: .2 }); ctx.restore(); }
  }
  const F = { id: '3.15', out: { k: 'fn', lead: .55, dur: .8, fn: openFn(FRAME_C1) }, draw: drawF };
  // C1 lands in a 560-wide 16:9 rect inside the slip (zoom ratio 3.4 like C2; a 420 rect made a 14-frame lurch), the slip then settles to SLIP
  const C1 = clipShot(Tm, R, 'C1', '3.19', { into: [SLIP[0] - 280, SLIP[1] - 157.5, 560] });
  C1.out = { ...C1.out, lead: C1.out.lead + .4, dur: C1.out.dur + 1.1 };   // a slower pull (the live footage made a 14-frame lurch at 1.1 s)
  const c1End = R['3.19'] - C1.out.lead + C1.out.dur;                      // the slip settles only after the pull has landed

  // ======================================================================= G · the hour (3.19–3.24)
  const RING = (t) => {   // the hour ring's centre + radius through G (it ends big at the centre: the WOW)
    const a = sineIO(span(t, r321 - .4, r321 + .6)), b = sineIO(span(t, r323 - .3, r323 + 1.2)), c = expoOut(span(t, tw.one - .5, tw.thing + .6));
    let x = lerp(1440, 1440, a), y = lerp(560, 560, a), r = lerp(200, 200, a);
    x = lerp(x, 1330, b); y = lerp(y, 500, b); r = lerp(r, 170, b);
    x = lerp(x, 960, sineIO(span(t, tw.give - .3, tw.money + .2))); r = lerp(r, 300, c);
    return [x, y, r]; };
  function lanes(ctx, t, u) {   // 3.20: a machine line that runs faster and faster | the hour ring closes at one calm pace round you + the carer
    if (u <= 0) return; ctx.save(); ctx.globalAlpha *= u;
    ctx.fillStyle = rgba(STEEL.shade, .5); ctx.fillRect(958, 300, 3, 520 * u);
    // left: the machine line
    const t0 = tw.care - .3, sp = (tt) => { const d = Math.max(0, tt - t0); return 60 * d + 18 * d * d * d; }, off = sp(t);
    ctx.fillStyle = mixHex(NIGHT.d, COLD.deep, .5); ctx.beginPath(); ctx.roundRect(120, 640, 760, 22, 11); ctx.fill();
    ctx.fillStyle = rgba(CYAN.body, .5); for (let x = 0; x < 760; x += 40) { const xx = 120 + ((x + off) % 760); ctx.fillRect(xx, 648, 14, 3); }
    K.machine(ctx, 210, 520, 46, t, { think: .6 });
    for (let i = 0; i < 6; i++) { const xx = 260 + ((i * 140 + off) % 640); ctx.fillStyle = lin(ctx, xx, 590, xx + 56, 640, [[0, mixHex(CYAN.deep, NIGHT.d, .2)], [1, mixHex(NIGHT.d, CYAN.deep, .5)]]); ctx.fillRect(xx, 590, 56, 48); ctx.fillStyle = rgba(CYAN.body, .8); ctx.fillRect(xx + 20, 606, 16, 16); }
    const blur = clamp((t - t0) / 3.5); if (blur > .2) { ctx.fillStyle = rgba(CYAN.body, .12 * blur); for (let i = 0; i < 5; i++) ctx.fillRect(260, 596 + i * 8, 620, 2); }
    caps(ctx, 'FASTER AND FASTER', 500, 740, span(t, tw.sped - .2, tw.sped + .4), { size: 22, col: CYAN.body, align: 'center', spacing: .28 });
    // right: you + the carer at a small table, the ring closes at one pace
    ctx.fillStyle = mixHex(ROOM.woodLit, NIGHT.b, .3); ctx.beginPath(); ctx.roundRect(1380, 600, 120, 12, 4); ctx.fill(); ctx.fillRect(1434, 612, 12, 140);
    B.seated(ctx, 1330, 640, 230, t, { who: 'you', view: 'side', dir: 1, floor: 752, armR: [.9, 1.6], look: .08, back: .3 });
    B.seated(ctx, 1550, 640, 240, t, { who: 'carer', view: 'side', dir: -1, floor: 752, armR: [.9, 1.65], look: .05 + drift(t, .03, 2), back: .25 });
    ctx.fillStyle = P.cream; for (const cx of [1410, 1470]) { ctx.beginPath(); ctx.moveTo(cx - 9, 584); ctx.lineTo(cx + 9, 584); ctx.lineTo(cx + 7, 600); ctx.lineTo(cx - 7, 600); ctx.closePath(); ctx.fill(); }
    ctx.restore();
  }
  function goods(ctx, t, u, shrink) {   // 3.23: goods with price tags that shrink (no prices: the tags only)
    if (u <= 0) return; const items = [['screen', 250], ['phone', 470], ['bread', 680]];
    items.forEach(([k, x0], i) => { const y = 640, x = 180 + i * 230, a = span(u, i * .15, .4 + i * .15); if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a * (1 - .45 * shrink); ctx.translate(x, y); ctx.scale(1.45, 1.45); ctx.translate(-x, -y);
      ctx.fillStyle = mixHex(NIGHT.d, COLD.deep, .5);
      if (k === 'screen') { ctx.beginPath(); ctx.roundRect(x - 80, y - 110, 160, 100, 6); ctx.fill(); ctx.fillStyle = rgba(CYAN.body, .35); ctx.fillRect(x - 70, y - 100, 140, 80); ctx.fillStyle = mixHex(NIGHT.d, COLD.deep, .5); ctx.fillRect(x - 6, y - 10, 12, 18); ctx.fillRect(x - 40, y + 6, 80, 6); }
      if (k === 'phone') { ctx.beginPath(); ctx.roundRect(x - 34, y - 120, 68, 128, 10); ctx.fill(); ctx.fillStyle = rgba(CYAN.body, .4); ctx.fillRect(x - 26, y - 108, 52, 100); }
      if (k === 'bread') { ctx.fillStyle = mixHex(PAPER.body, GOLD.base, .45); ctx.beginPath(); ctx.ellipse(x, y - 30, 70, 38, 0, PI, 0); ctx.lineTo(x + 70, y); ctx.lineTo(x - 70, y); ctx.closePath(); ctx.fill(); ctx.fillStyle = rgba(GOLD.shade, .6); for (let j = -1; j <= 1; j++) ctx.fillRect(x + j * 26 - 3, y - 58, 6, 22); }
      // the tag on a string, shrinking
      const s = lerp(1, .38, expoOut(span(shrink, i * .12, .6 + i * .12))), tx = x + 70, ty = y - 140;
      ctx.strokeStyle = rgba(P.cream, .6); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x + 30, y - 100); ctx.lineTo(tx - 20 * s, ty); ctx.stroke();
      ctx.translate(tx, ty); ctx.rotate(.18 + drift(t, .03, i)); ctx.scale(s, s); ctx.fillStyle = PAPER.lit; ctx.beginPath(); ctx.moveTo(-24, -18); ctx.lineTo(40, -18); ctx.lineTo(40, 18); ctx.lineTo(-24, 18); ctx.lineTo(-40, 0); ctx.closePath(); ctx.fill();
      ctx.fillStyle = P.night0; ctx.beginPath(); ctx.arc(-26, 0, 4, 0, 7); ctx.fill(); T(ctx, '$', 10, 10, { size: 28, serif: true, col: PAPER.ink, align: 'center' });
      ctx.restore(); });
  }
  function drawG(ctx, t) {
    K.ground(ctx, t, { glow: [960, 500, 950, .45] });
    // the slip + question (3.19), then it slides down-left and becomes the CARE slip of 3.22
    const sOut = sineIO(span(t, r320 - .4, r320 + .5)), sBack = sineIO(span(t, r322 - .3, r322 + .7)), sGone = span(t, r323 - .2, r323 + .5);
    const land = sineIO(span(t, c1End - .25, c1End + 1.2)), sw0 = lerp(SLIP[2] * 560 / 420, SLIP[2], land);   // landing size of C1 → the slip's own
    const sx = lerp(lerp(SLIP[0], 1500, sOut), 1350, sBack), sy = lerp(lerp(SLIP[1], 1180, sOut), 560, sBack), sw = lerp(lerp(sw0, 300, sOut), 400, sBack);
    if (sGone < 1 && (sOut < 1 || sBack > 0)) medianSlip(ctx, sx, sy, sw, t, 1, { a: 1 - sGone, head: sBack > .5 ? 'CARE WORK' : undefined, big: sBack > .5 ? 'PAID WELL' : undefined, sub: sBack > .5 ? 'A SHARE OF WHAT THE MACHINES MAKE' : undefined });
    K.question(ctx, 'Can we afford to pay them well?', 960, 236, 70, span(t, tw.afford - .3, tw.afford + .4) * (1 - span(t, r320 - .4, r320 + .1)), { warm: 'well', w: 1500 });
    // 3.20 the lanes
    const lu = span(t, r320 - .2, r320 + .6) * (1 - span(t, r321 - .3, r321 + .4)); lanes(ctx, t, lu);
    // the hour ring (one object through G)
    const [rx, ry, rr] = RING(t), ru = span(t, tw.hour1 - .6, tw.hour2 + .3);
    if (t > r320 - .3) { const ra = span(t, r320, r320 + .6); K.hourRing(ctx, rx, ry, rr, t, { u: Math.max(sineIO(ru), span(t, r321, r321 + .5)), a: ra, w: 3 + 2 * span(t, tw.one - .4, tw.thing + .5), label: t < r321 + .2 ? 'AN HOUR OF COMPANY · STILL AN HOUR' : '' });
      const gl = span(t, tw.one - .5, tw.thing + .4); if (gl > 0) { ctx.fillStyle = rad(ctx, rx, ry, rr, [[0, rgba(GOLD.lit, .2 * gl)], [.8, rgba(GOLD.base, .1 * gl)], [1, rgba(GOLD.lit, .02 * gl)]]); ctx.beginPath(); ctx.arc(rx, ry, rr, 0, 7); ctx.fill(); halo(ctx, rx, ry, rr * 1.6, .35 * gl + .05 * Math.sin(t * 1.5) * gl, GOLD.lit, GOLD.core); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(GOLD.core, .5 * gl); ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(rx, ry, rr, 0, 7); ctx.stroke(); ctx.restore(); } }
    // 3.21 the schematic (Baumol)
    const su = span(t, r321 - .1, r321 + .4) * (1 - span(t, r322 - .4, r322 + .2));
    if (su > 0) { K.schematic(ctx, t, { x: 260, y: 300, w: 760, h: 380, a: su, lines: [{ f: (p) => .45 + .45 * p * p, label: 'CARE', col: GOLD.lit, u: span(t, tw.pricier - .4, tw.pricier + .9) }, { f: (p) => .45 - .38 * Math.sqrt(p), label: 'MOST OTHER THINGS', col: STEEL.lit, u: span(t, tw.most - .2, tw.cheaper + .6) }] });
      K.source(ctx, 'CELEBI ET AL., 2025', su); }   // the tag SCHEMATIC · BAUMOL EFFECT sits in the HUD (hud.mjs TAGS 3.21)
    // 3.22 the gold slice of the machine disc pours coins into the care slip
    const du = span(t, r322 - .2, r322 + .6) * (1 - span(t, r323 - .3, r323 + .5));
    if (du > 0) { const dx = 560, dy = 520, dr = 200; ctx.save(); ctx.globalAlpha *= du; K.econDisc(ctx, dx, dy, dr, t, { spin: .4 }); K.slice(ctx, dx, dy - 10 * span(t, tw.share - .2, tw.share + .5), dr, -PI / 2, -PI / 2 + .9, t, { glow: .8 }); ctx.restore();
      const pu = span(t, tw.machines - .2, tw.incare + .8); for (let k = 0; k < 8; k++) { const ph = ((t - tw.machines) * .7 + k / 8) % 1; if (t - tw.machines + k / 8 / .7 < 0 || pu <= 0) continue; const p0 = [dx + 110, dy - 160], p1 = [sx - 120, sy - 40], c = [(p0[0] + p1[0]) / 2, p0[1] - 200]; const q = sineIO(ph);
        K.coin(ctx, (1 - q) ** 2 * p0[0] + 2 * (1 - q) * q * c[0] + q * q * p1[0], (1 - q) ** 2 * p0[1] + 2 * (1 - q) * q * c[1] + q * q * p1[1], 12, { a: du * Math.sin(PI * ph) }); }
      caps(ctx, 'A SHARE', 960, 214, span(t, tw.share - .2, tw.share + .3) * (1 - span(t, r323 - .3, r323 + .2)), { size: 30, col: GOLD.lit, align: 'center', spacing: .28 });
      caps(ctx, 'BELONGS IN CARE', 960, 258, span(t, tw.belongs - .2, tw.belongs + .3) * (1 - span(t, r323 - .3, r323 + .2)), { size: 24, col: P.cream, align: 'center', spacing: .28 }); }
    // 3.23 WOW: price tags shrink, the ring stays, grows and glows
    goods(ctx, t, span(t, r323 - .1, r323 + .7) * (1 - span(t, tw.give - .2, tw.us + .5)), span(t, tw.cheaper2 - .4, tw.cheaper2 + .9));
    B.sayLine(ctx, t, [['the', tw.the], ['one', tw.one, 1], ['thing', tw.thing, 1], ['it', tw.cant - .12], ["can’t", tw.cant], ['give', tw.give], ['us.', tw.us]], 960, 150, 66, { align: 'center', out: 1 - span(t, r324 + .2, r324 + .8) });
    // 3.24 a coin rolls out of frame; the ring stays
    const cu = span(t, tw.money - .3, tw.money + 1.6); if (cu > 0 && cu < 1) { const x = lerp(860, 2050, expoIn(cu) * .6 + cu * .4), y = 806 - Math.abs(Math.sin(cu * 9)) * 20 * (1 - cu); ctx.save(); ctx.translate(x, y); ctx.scale(Math.cos(cu * 14) * .5 + .5, 1); ctx.translate(-x, -y); K.coin(ctx, x, y, 22, {}); ctx.restore(); }
  }
  const G = { id: '3.19', out: { k: 'fn', lead: .7, dur: 1.5, fn: K.circleMatch((t) => RING(t), C07_LAMP, { pushA: 1.6, open: .85, rim: SUN.hot }) }, draw: drawG };
  return [E, F, C1, G];
}
