// Film 105 · c11 ACT 4 end: the border, the race, the direct line (4.22–4.31) → the clip K2.
// S422 '4.22' America lit left, China dark right, a dashed border between them; a law page slides right and stops hard at the border:
//      A LAW · stops at the border · 4.23 two lines race up from the two countries toward one bright point: THE RACE TOWARD ·
//      superintelligence · USA · RIVAL POWERS · CHINA · 4.24 the race dims, the quote rises over it: “as crazy as the race to win a
//      nuclear war” — GEOFFREY HINTON                                         carrier: SLIDE →
// S425 '4.25' chapter card 3 OF 3 · A direct line; under it two points, a gold line draws between them, signals run: EVEN RIVALS LEARNED
//      TO TALK                                                                carrier: SLIDE →
// S426 '4.26' world map: Cuba flashes (CUBAN MISSILE CRISIS), Washington and Moscow light, a gold arc draws between them, signals run:
//      1963 · DIRECT LINE · 4.27 the map pulls back to Beijing, a second arc draws: SEPT 2026 · DIALOGUE + INCIDENT CHANNEL · 4.28 the arc
//      turns dashed: On paper. · 4.29 two notes on it: NOVEMBER MEETING · did not happen · THE CHANNEL · no word · 4.30 the arc fills solid
//      gold, signals run: IT SHOULD EXIST · before the day it is needed       carrier: SLIDE →
// S431 '4.31' the network of H.02 again, Hinton's name card, three warning marks light and dim: FOR ALL HIS WARNINGS · still says this
//                                                                            carrier: PORTAL into the name card → the clip K2
import * as K from '../lib/f105_kit.mjs';
import * as Q from '../lib/f102_parts.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, expoOut, big, caps, capsW, GOLD, CYAN, STEEL, INK, STONE, env, prng } = K;
const LAND = mixHex(STONE.shade, STONE.base, .5);
const sea = (ctx) => { ctx.fillStyle = K.lin(ctx, 0, 0, 0, H, [[0, '#060a26'], [1, '#0b1446']]); ctx.fillRect(-W, -H, W * 3, H * 3); };
const cross = (ctx, x, y, s, u, col = P.cream) => { if (u <= 0) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = s * .16; ctx.lineCap = 'round'; const a = clamp(u * 2), b = clamp(u * 2 - 1);
  ctx.beginPath(); ctx.moveTo(x - s / 2, y - s / 2); ctx.lineTo(lerp(x - s / 2, x + s / 2, a), lerp(y - s / 2, y + s / 2, a)); ctx.stroke();
  if (b > 0) { ctx.beginPath(); ctx.moveTo(x + s / 2, y - s / 2); ctx.lineTo(lerp(x + s / 2, x - s / 2, b), lerp(y - s / 2, y + s / 2, b)); ctx.stroke(); } ctx.restore(); };
// a quadratic arc between two points that bulges by h (negative = up); returns a point function on it
const arcOf = (p0, p1, h) => { const c = [(p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2 + 2 * h]; return (u) => [(1 - u) * (1 - u) * p0[0] + 2 * (1 - u) * u * c[0] + u * u * p1[0], (1 - u) * (1 - u) * p0[1] + 2 * (1 - u) * u * c[1] + u * u * p1[1]]; };
function arcLine(ctx, f, u, o = {}) {
  if (u <= 0) return; const n = Math.max(2, Math.ceil(64 * u)), pts = []; for (let i = 0; i <= n; i++) pts.push(f(u * i / n));
  const path = () => { ctx.beginPath(); ctx.moveTo(...pts[0]); for (const p of pts) ctx.lineTo(...p); };
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; const a = o.a ?? 1, dash = o.dash ?? 0;
  if (dash < 1) { ctx.globalCompositeOperation = 'lighter'; for (const [lw, al] of [[18, .1], [7, .3]]) { ctx.strokeStyle = rgba(o.col || GOLD.lit, al * a * (1 - dash)); ctx.lineWidth = lw; path(); ctx.stroke(); } ctx.globalCompositeOperation = 'source-over'; }
  if (dash > 0) { ctx.setLineDash([16, 14]); ctx.strokeStyle = rgba(STEEL.lit, .85 * a * dash); ctx.lineWidth = 3; path(); ctx.stroke(); ctx.setLineDash([]); }
  if (dash < 1) { ctx.strokeStyle = rgba(GOLD.core, a * (1 - dash)); ctx.lineWidth = 3; path(); ctx.stroke(); }
  if (u < 1) K.halo(ctx, ...pts[pts.length - 1], 40, .8 * a, GOLD.base, GOLD.core);
  ctx.restore();
}
// small lights that run along a finished line, both ways (a conversation)
function signals(ctx, f, t, a, speed = .32) {
  if (a <= 0) return; for (let i = 0; i < 4; i++) { const ph = (t * speed + i / 4) % 1, u = i % 2 ? 1 - ph : ph, [x, y] = f(u), k = Math.sin(Math.PI * ph);
    K.halo(ctx, x, y, 22, .7 * a * k, GOLD.base, GOLD.core); ctx.fillStyle = rgba('#fff6dc', a * k); ctx.beginPath(); ctx.arc(x, y, 3.5, 0, 7); ctx.fill(); }
}
const dot = (ctx, x, y, u, col = GOLD.lit) => { if (u <= 0) return; K.halo(ctx, x, y, 34, .7 * u, GOLD.base, GOLD.core); ctx.fillStyle = rgba(col, u); ctx.beginPath(); ctx.arc(x, y, 6 + 3 * (1 - expoOut(u)), 0, 7); ctx.fill(); };

export default async function c11(Tm, R) {
  // ================================================================ S422 A LAW STOPS AT THE BORDER · THE RACE · THE QUOTE
  const USF = K.mapFrame({ lon0: -125, lon1: -66, lat0: 24, lat1: 50 }, [90, 420, 800, 340]);
  const CNF = K.mapFrame({ lon0: 73, lon1: 135, lat0: 17, lat1: 54 }, [1150, 390, 680, 380]);
  const BX = 1010, PSTAR = [1010, 322], PW = 210, PH = 270, PX0 = 230, PX1 = BX - PW - 8, PY = 446;
  // the two race lines: jagged climbs from each country toward the bright point (deterministic)
  const climb = (x0, y0, seed) => { const r = prng(seed), pts = [[x0, y0]]; for (let i = 1; i <= 12; i++) { const k = i / 12, x = lerp(x0, PSTAR[0], k), y = lerp(y0, PSTAR[1] + 30, Math.pow(k, .8)); pts.push([x + (r() - .5) * 40 * (1 - k), y + (i % 3 === 2 ? 30 : -8) * (1 - k)]); } return pts; };
  const LU = climb(540, 610, 4231), LC = climb(1470, 600, 4232);
  const runLine = (ctx, pts, u, col, a) => { if (u <= 0) return; const n = (pts.length - 1) * clamp(u), i = Math.floor(n), f = n - i, end = pts[Math.min(pts.length - 1, i + 1)], tip = [lerp(pts[i][0], end[0], f), lerp(pts[i][1], end[1], f)];
    ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (const [lw, al] of [[22, .12], [6, 1]]) { ctx.strokeStyle = rgba(col, al); ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(...pts[0]); for (let j = 1; j <= i; j++) ctx.lineTo(...pts[j]); ctx.lineTo(...tip); ctx.stroke(); }
    K.halo(ctx, tip[0], tip[1], 34, .8, col === GOLD.lit ? GOLD.base : CYAN.deep, col === GOLD.lit ? GOLD.core : CYAN.core); ctx.restore(); };
  const S422 = { id: '4.22', pre: .2, out: { k: 'slide', lead: .35, dur: 1.1, dir: -1 },
    draw(ctx, t, s) {
      const r22 = s.r('4.22'), r23 = s.r('4.23'), r24 = s.r('4.24');
      const tLaw = s.w('law', 0, r22 + .3), tStop = s.w('stops', 0, r22 + .85), tRace = s.w('race', 0, r23 + .2), tSup = s.w('superintelligence', 0, r23 + .8), tRiv = s.w('rival', 0, r23 + 2.8);
      K.ground(ctx, t, { glow: [960, 520, 1000, .36], stars: 50, seed: 422 });
      const q = span(t, r24 - .35, r24 + .4), dim = 1 - .7 * q;   // 4.24: the race steps back under the quote
      ctx.save(); ctx.globalAlpha *= dim; ctx.translate(0, 30 * sineIO(q));
      // America lit (the law's side), China dark beyond the border
      const lit = span(t, s.a, s.a + .8), race = span(t, tRace - .3, tRace + .4);
      K.mapDraw(ctx, USF, { lw: 1, shapes: K.US_STATES.map((id) => [id, mixHex(mixHex(STONE.base, STONE.lit, .35), GOLD.base, .28 * lit), rgba(GOLD.lit, .25 + .2 * lit), 1]) });
      K.mapDraw(ctx, CNF, { lw: 1.4, shapes: [['CHN', mixHex(STONE.shade, STONE.base, .35 + .5 * race), rgba(STEEL.lit, .3 + .3 * race), 1]] });
      // the border: a dashed line with posts; it flares where the page hits it
      const tHit = tStop + .32, hit = span(t, tHit, tHit + .5), flare = hit > 0 ? 1 - hit : 0;
      ctx.save(); ctx.setLineDash([18, 12]); ctx.strokeStyle = rgba(mixHex(STEEL.lit, GOLD.lit, flare), .55 + .4 * flare); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(BX, 400); ctx.lineTo(BX, 772); ctx.stroke(); ctx.restore();
      for (let y = 410; y < 772; y += 62) { ctx.fillStyle = rgba(STEEL.lit, .5); ctx.fillRect(BX - 7, y, 14, 5); }
      // the law page: it speeds up toward the border and stops dead, a small recoil
      const mv = span(t, tLaw - .25, tHit), px = mv < 1 ? lerp(PX0, PX1, mv * mv) : PX1 - 22 * Math.sin(Math.PI * hit) * (1 - hit);
      const pu = span(t, s.a, s.a + .6), pa = 1 - race;
      if (pu > 0) { ctx.save(); ctx.globalAlpha *= pa; K.page(ctx, t, { u: pu, x: px, y: PY, w: PW, h: PH, head: 'A LAW', title: 'Protects insiders', titleSize: 30, lines: ['', '', ''], size: 16, pad: 24, seed: 422 }); ctx.restore(); }
      if (flare > 0) { K.halo(ctx, BX, PY + PH / 2, 150, .9 * flare, GOLD.base, GOLD.core); ctx.strokeStyle = rgba(GOLD.lit, .8 * flare); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(BX, PY + PH / 2, 30 + 120 * hit, 0, 7); ctx.stroke(); }
      // 4.23 the race: two lines climb toward one bright point
      const su = span(t, tSup - .3, tSup + .5);
      if (su > 0) { K.halo(ctx, PSTAR[0], PSTAR[1], 150 * su, .7 * su * (.85 + .15 * Math.sin(t * 3)), GOLD.base, GOLD.core);
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba('#fff2c4', .5 * su); ctx.lineWidth = 2; for (let i = 0; i < 4; i++) { const a = i * Math.PI / 4 + t * .2, L = 46 * su; ctx.beginPath(); ctx.moveTo(PSTAR[0] - Math.cos(a) * L, PSTAR[1] - Math.sin(a) * L); ctx.lineTo(PSTAR[0] + Math.cos(a) * L, PSTAR[1] + Math.sin(a) * L); ctx.stroke(); } ctx.restore(); }
      const lead = (k, ph) => sineIO(clamp(k)) * .94 + .03 * Math.sin(k * 7 + ph) * k;   // they overtake each other on the way up
      const ku = span(t, tRace - .1, r24 - .2), kc = span(t, tRace + .1, r24);
      runLine(ctx, LU, lead(ku, 0), GOLD.lit, race); runLine(ctx, LC, lead(kc, 2), CYAN.body, race);
      const rv = span(t, tRiv - .3, tRiv + .3) * (1 - q);
      caps(ctx, 'USA', 490, 812, rv, { size: 28, col: GOLD.lit, align: 'center', spacing: .24 });
      caps(ctx, 'RIVAL POWERS', BX, 812, rv, { size: 28, col: P.cream, align: 'center', spacing: .24 });
      caps(ctx, 'CHINA', 1490, 812, rv, { size: 28, col: CYAN.core, align: 'center', spacing: .24 });
      ctx.restore();
      // headings: 4.22 the law · 4.23 the race
      const h1 = env(t, tLaw - .2, r23 + .1, .4, .35), h2 = env(t, tRace - .1, r24 - .1, .4, .35);
      caps(ctx, 'A LAW', 960, 150, h1, { size: 40, col: GOLD.lit, align: 'center', spacing: .26 });
      big(ctx, [['stops at the border', .6]], 960, 250, 96, h1 * span(t, tStop - .2, tStop + .4), { align: 'center' });
      caps(ctx, 'THE RACE TOWARD', 960, 140, h2, { size: 32, col: P.cream, align: 'center', spacing: .24 });
      big(ctx, [['superintelligence', .7]], 960, 236, 92, h2 * span(t, tSup - .25, tSup + .35), { align: 'center' });
      // 4.24 the quote over the dimmed race
      if (q > 0) { Q.backing(ctx, 960, 360, 1500, 420, q);
        const quote = 'as crazy as the race to win a nuclear war';
        K.quoteSync(ctx, t, { quote, times: K.wordTimes(Tm, '4.24', quote, r24 + 1.1), x: 960, y: 330, size: 74, w: 1120, name: 'GEOFFREY HINTON', a: q }); }
    } };

  // ================================================================ S425 CHAPTER 3 OF 3: A DIRECT LINE · EVEN RIVALS LEARNED TO TALK
  const TA = [640, 640], TB = [1280, 640], TL = arcOf(TA, TB, -40);
  const S425 = { id: '4.25', pre: .2, out: { k: 'slide', lead: .35, dur: 1.1, dir: -1 },
    draw(ctx, t, s) {
      const r25 = s.r('4.25'), tRiv = s.w('rivals', 0, r25 + 1.3), tTalk = s.w('talk', 0, r25 + 2.3);
      K.ground(ctx, t, { glow: [960, 520, 900, .4], stars: 50, seed: 425 });
      ctx.save(); K.zoomAt(ctx, 1 + .035 * sineIO(span(t, s.a, s.b)), 960, 520);
      K.chapter(ctx, t, 3, 3, 'A direct line', 960, 380, span(t, s.a, r25 + .6));
      const du = span(t, tRiv - .3, tRiv + .3); dot(ctx, ...TA, du, CYAN.core); dot(ctx, ...TB, du);
      const lu = span(t, tRiv + .1, tTalk + .2); arcLine(ctx, TL, sineIO(lu)); signals(ctx, TL, t, span(t, tTalk, tTalk + .4), .45);
      caps(ctx, 'EVEN RIVALS LEARNED TO TALK', 960, 742, span(t, tRiv - .2, tRiv + .4), { size: 30, col: P.cream, align: 'center', spacing: .22 });
      ctx.restore();
    } };

  // ================================================================ S426 THE DIRECT LINE: 1963 · SEPT 2026 · ON PAPER · BEFORE IT IS NEEDED
  const VA = { lon0: -110, lon1: 70, lat0: 5, lat1: 72 }, VB = { lon0: -130, lon1: 150, lat0: 5, lat1: 72 }, MR = [60, 140, 1800, 660];
  const C = { WAS: [-77.04, 38.9], MOS: [37.62, 55.75], BEI: [116.4, 39.9], CUB: [-79.4, 21.9] };
  const S426 = { id: '4.26', pre: .2, out: { k: 'slide', lead: .35, dur: 1.1, dir: -1 },
    draw(ctx, t, s) {
      const r26 = s.r('4.26'), r27 = s.r('4.27'), r28 = s.r('4.28'), r29 = s.r('4.29'), r30 = s.r('4.30');
      const tMis = s.w('missile', 0, r26 + .8), tWas = s.w('Washington', 0, r26 + 2.1), tMos = s.w('Moscow', 0, r26 + 2.7), tLine = s.w('direct line', 0, r26 + 3.9);
      const tBei = s.w('Beijing', 0, r27 + 1.8), tIdea = s.w('same idea', 0, r27 + 3), tDia = s.w('dialogue', 0, r27 + 5.6), tCh = s.w('channel', 0, r27 + 7.3);
      const tHap = s.w('happen', 0, r29 + 2), tWord = s.w('word', 0, r29 + 5.2), tBef = s.w('before', 0, r30 + .8);
      sea(ctx); K.stars(ctx, 426, 50, t, [0, 0, W, H], .3);
      const pb = sineIO(span(t, r27 - .1, r27 + 1.5)), V = { lon0: lerp(VA.lon0, VB.lon0, pb), lon1: lerp(VA.lon1, VB.lon1, pb), lat0: VA.lat0, lat1: VA.lat1 };
      const F = K.mapFrame(V, MR), Pw = F.P(...C.WAS), Pm = F.P(...C.MOS), Pb = F.P(...C.BEI), Pc = F.P(...C.CUB);
      const wu = span(t, tWas - .2, tWas + .4), mu = span(t, tMos - .2, tMos + .4), bu = span(t, tBei - .2, tBei + .4);
      ctx.save(); K.zoomAt(ctx, 1 + .03 * sineIO(span(t, s.a, s.b)), 960, 470);
      K.mapDraw(ctx, F, { land: LAND, landA: .85, lw: 1.1, shapes: [['USA', mixHex(LAND, GOLD.base, .42 * wu), rgba(GOLD.lit, .45 * wu), 1], ['RUS', mixHex(LAND, STONE.lit, .4 * mu), rgba(STEEL.lit, .4 * mu), 1], ['CHN', mixHex(LAND, STONE.lit, .4 * bu), rgba(STEEL.lit, .45 * bu), 1]] });
      // 4.26 Cuba flashes: the crisis
      const cu = env(t, tMis - .3, r27 + .2, .4, .5);
      if (cu > 0) { const ph = (t * 1.4) % 1; ctx.strokeStyle = rgba(CYAN.core, cu * (1 - ph)); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(Pc[0], Pc[1], 10 + 40 * ph, 0, 7); ctx.stroke(); ctx.fillStyle = rgba(CYAN.core, cu); ctx.beginPath(); ctx.arc(Pc[0], Pc[1], 6, 0, 7); ctx.fill();
        caps(ctx, 'CUBAN MISSILE CRISIS', Pc[0] + 30, Pc[1] + 10, cu, { size: 24, col: P.cream, spacing: .18 }); }
      // the 1963 line Washington – Moscow
      const L1 = arcOf(Pw, Pm, -18 * F.k), u1 = sineIO(span(t, tLine - .3, tLine + 1)), late = span(t, r28 - .2, r28 + .4);
      arcLine(ctx, L1, u1, { a: 1 - .35 * late }); signals(ctx, L1, t, span(t, tLine + .9, tLine + 1.4) * (1 - .5 * late));
      const ap1 = L1(.5); caps(ctx, '1963 · DIRECT LINE', ap1[0], ap1[1] - 26, span(t, tLine + .2, tLine + .8) * (1 - .4 * late), { size: 26, col: GOLD.lit, align: 'center', spacing: .2 });
      // the 2026 line Washington – Beijing: drawn, then dashed (on paper), then solid gold (before the day it is needed)
      const L2 = arcOf(Pw, Pb, 28 * F.k), u2 = sineIO(span(t, tIdea - .2, tIdea + 1.4)), dash = span(t, r28 - .15, r28 + .35) * (1 - span(t, tBef - .2, tBef + .9)), solid = span(t, tBef - .2, tBef + .9);
      arcLine(ctx, L2, u2, { dash }); signals(ctx, L2, t, solid);
      const ap2 = L2(.5), lu = span(t, tIdea + .5, tIdea + 1.1) * (1 - .5 * span(t, r29 - .2, r29 + .3) * (1 - solid));
      caps(ctx, 'SEPT 2026', ap2[0], ap2[1] + 46, lu, { size: 26, col: GOLD.lit, align: 'center', spacing: .22 });
      const dW = capsW('DIALOGUE', 24, .2), cW = capsW(' + INCIDENT CHANNEL', 24, .2), x0 = ap2[0] - (dW + cW) / 2;
      caps(ctx, 'DIALOGUE', x0, ap2[1] + 84, lu * span(t, tDia - .2, tDia + .3), { size: 24, col: P.cream, spacing: .2 });
      caps(ctx, ' + INCIDENT CHANNEL', x0 + dW, ap2[1] + 84, lu * span(t, tCh - .2, tCh + .3), { size: 24, col: P.cream, spacing: .2 });
      // the three cities
      dot(ctx, ...Pw, wu); dot(ctx, ...Pm, mu); dot(ctx, ...Pb, bu);
      caps(ctx, 'WASHINGTON', Pw[0] - 14, Pw[1] + 40, wu, { size: 22, col: P.cream, align: 'right', spacing: .18 });
      caps(ctx, 'MOSCOW', Pm[0], Pm[1] + 40, mu, { size: 22, col: P.cream, align: 'center', spacing: .18 });
      caps(ctx, 'BEIJING', Pb[0], Pb[1] - 26, bu, { size: 22, col: P.cream, align: 'center', spacing: .18 });
      // 4.29 two notes on the new line
      const note = (f, x, head, txt, u) => { if (u <= 0) return; const [px, py] = L2(f), w = 380, h = 128, y = py - 196; ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.translate(0, (1 - expoOut(u)) * 24);
        ctx.strokeStyle = rgba(STEEL.lit, .6); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(px, y + h); ctx.lineTo(px, py - 8); ctx.stroke();
        K.panel(ctx, x - w / 2, y, w, h, 1, { fill: '#0a1238', fa: .94, edge: STEEL.lit, ea: .5, r: 14 });
        caps(ctx, head, x - w / 2 + 26, y + 42, 1, { size: 20, col: INK.sub, spacing: .2 }); big(ctx, txt, x - w / 2 + 26, y + 100, 46, span(u, .2, 1));
        cross(ctx, x + w / 2 - 44, y + 78, 30, span(u, .4, 1)); ctx.restore(); };
      const nOut = 1 - span(t, tBef - .3, tBef + .3);
      note(1 / 3, 815, 'NOVEMBER MEETING', 'did not happen', span(t, tHap - .4, tHap + .3) * nOut);
      note(2 / 3, 1230, 'THE CHANNEL', 'no word', span(t, tWord - .4, tWord + .3) * nOut);
      ctx.restore();
      // 4.28 ON PAPER · 4.30 BEFORE THE DAY IT IS NEEDED (top right, over Siberia)
      const op = env(t, r28 - .1, tBef - .1, .3, .35), bf = span(t, r30 - .1, r30 + .4);
      if (op > 0 || bf > 0) Q.backing(ctx, 1520, 230, 720, 260, Math.max(op, bf));
      big(ctx, [['On paper.', .5]], 1520, 262, 100, op, { align: 'center' });
      caps(ctx, 'IT SHOULD EXIST', 1520, 176, bf, { size: 28, col: P.cream, align: 'center', spacing: .24 });
      big(ctx, [['before the day', .5]], 1520, 262, 78, bf * span(t, tBef - .2, tBef + .3), { align: 'center' });
      big(ctx, [['it is needed', .8]], 1520, 340, 78, bf * span(t, tBef + .3, tBef + .8), { align: 'center' });
    } };

  // ================================================================ S431 FOR ALL HIS WARNINGS, STILL SAYS THIS → the clip K2
  const NC = [960, 300, 720, 405], zN = (t, s) => 1 + .03 * sineIO(span(t, s.a, s.b));
  const S431 = { id: '4.31', pre: .2, out: { k: 'portal', lead: .35, dur: 1.2, ease: sineIO, fadeFrom: .05, fadeTo: .45, radius: 18, win: (t, s) => { const z = zN(t, s); return [1320 + (NC[0] - 1320) * z, 500 + (NC[1] - 500) * z, NC[2] * z, NC[3] * z]; } },
    draw(ctx, t, s) {
      const r31 = s.r('4.31'), tWarn = s.w('warnings', 0, r31 + 1.4), tStill = s.w('still', 0, r31 + 2.1);
      K.ground(ctx, t, { glow: [800, 500, 1000, .42], stars: 50, seed: 431 });
      ctx.save(); K.zoomAt(ctx, zN(t, s), 1320, 500);
      K.network(ctx, 160, 300, 600, 380, t, span(t, s.a, r31 + 1));
      // his warnings: three cyan marks light over the network, then dim when he "still says this"
      const wu = span(t, tWarn - .3, tWarn + .3), wd = 1 - .75 * span(t, tStill - .1, tStill + .5);
      for (let i = 0; i < 3; i++) { const k = span(wu, i * .2, i * .2 + .6) * wd, x = 300 + i * 160, y = 250 - (i % 2) * 26; if (k <= 0) continue;
        ctx.save(); ctx.globalAlpha *= k; ctx.strokeStyle = CYAN.core; ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x, y - 30); ctx.lineTo(x + 30, y + 22); ctx.lineTo(x - 30, y + 22); ctx.closePath(); ctx.stroke();
        ctx.fillStyle = CYAN.core; ctx.fillRect(x - 2.5, y - 12, 5, 20); ctx.beginPath(); ctx.arc(x, y + 14, 3, 0, 7); ctx.fill(); ctx.restore(); }
      // the name card (the clip opens out of it)
      const nu = span(t, s.a, s.a + .7), gold = span(t, tStill - .2, tStill + .5), [x, y, w, h] = NC;
      if (nu > 0) { ctx.save(); ctx.globalAlpha *= clamp(nu * 2); ctx.translate(0, (1 - expoOut(nu)) * 30);
        K.halo(ctx, x + w / 2, y + h / 2, 520, .3 + .25 * gold, GOLD.base, GOLD.core);
        K.panel(ctx, x, y, w, h, 1, { fill: '#0a1238', fa: .95, edge: mixHex(STEEL.lit, GOLD.lit, gold), ea: .45 + .4 * gold, r: 18 });
        big(ctx, 'Geoffrey Hinton', x + w / 2, y + 150, 80, span(nu, .2, 1), { align: 'center' });
        caps(ctx, 'FOR ALL HIS WARNINGS', x + w / 2, y + 228, span(t, tWarn - .3, tWarn + .3), { size: 28, col: INK.sub, align: 'center', spacing: .24 });
        big(ctx, [['still says this', .8]], x + w / 2, y + 318, 72, span(t, tStill - .2, tStill + .4), { align: 'center' });
        ctx.restore(); }
      ctx.restore();
    } };
  return [S422, S425, S426, S431];
}
