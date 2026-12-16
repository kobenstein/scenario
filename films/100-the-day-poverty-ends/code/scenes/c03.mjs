// Film 100 · c03 (B1) · rows 3.01–3.20 + C1 · 1:31–3:01 · chapter 1 of 5: FIND
// S1  '3.01' the coin of 2.11 shrinks into the scan ring: CHAPTER CARD 1 OF 5 · FIND
// S2  '3.02' the scan ring descends onto West Africa (the map opens behind its sweep), TOGO lights · 3.03 the camera falls into Togo, its strip
//     becomes the spine of a register that opens empty: NO LIST OF THE POOREST · 3.04 the blank lines lift off into ten day tiles: NOVISSI,
//     BUILT IN 10 DAYS · 3.05 the tiles become phones across Togo, a coin of light drops into each · carrier: portal into one phone's screen
// S3  '3.06' WOW: inside that screen a satellite view; the camera rises from the phone's trace to the whole district (roofs: tin, thatch), the
//     machine; SATELLITES + PHONE DATA → MACHINE LEARNING (roofs and traces merge into a poverty map) · 3.07 the machine's scan selects the
//     poorest cells, coins drop only into those: ONE ROUND · 140,000 PEOPLE CHOSEN BY THE MACHINE ALONE
// S4  '3.08' one selected cell grows into a 16:9 frame beside the name card CINA LAWSON → CLIP C1 (openFn) → pulls back into the payment plate
// S5  '3.09' the plate counts to >920,000 PEOPLE PAID IN ALL · 3.10 a hairline crack runs through it
// S6  '3.11' the plate breaks along the crack; the crack straightens into the zero line of three schematic bars (poor people missed)
// S7  '3.12' the machine's bar sinks into the ground line of a row of neighbours; a scan lights their phones, coins drop – one has no phone
// S8  '3.13' a neighbour's phone comes close: its record strip (calls, top-ups, no names) unrolls into the machine
// S9  '3.14' the strip hangs between a lock and an open hand: Who should hold data like that?
// S10 '3.15' SCENARIO 2050: the lock flies onto a small server house in Lomé; an assembly under a lamp raises hands: OUR DATA, OUR RULES
// S11 '3.16' into the server's window: the live counter (its zero = the HUD's 0) and families counted one by one across Togo
// S12 '3.17' LEITBILD visit 2: the screen's zero grows into the ring over the village street; the counter falls inside it (call-back)
// S13 '3.18' TODAY: the ring shrinks into an empty coin socket beside a found dot: FOUND ≠ PAID
// S14 '3.19' money flows into poorer countries: a thin line ALL FOREIGN AID, a far thicker one with an empty label slot · 3.20 ? → MR 1 (cut)
import * as K from '../lib/f100_kit.mjs';
import * as B1 from '../lib/f100_b1.mjs';
import { clipShot, openFn } from './clips100.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, caps, big, T, halo, person, GOLD, STEEL, AMBER, NIGHT, CYAN, INK, SUN, DAWN, PAPER, VIL } = K;

// ---------------------------------------------------------------- geometry shared across shots (pure)
// the West Africa map: equal px per degree, Togo's centroid near (1150, 556)
const MAPK = 46, LL0 = [.95, 8.5], MC = [1150, 556];
const PJ = (lon, lat) => [MC[0] + (lon - LL0[0]) * MAPK, MC[1] - (lat - LL0[1]) * MAPK];
const TG = K.geoCentre('togo') || [.98, 8.5], TOGO = PJ(TG[0], TG[1]);
const WEST = [...((K.GEO_NE && K.GEO_NE.westafrica) || ['nigeria', 'mali', 'niger']), 'cameroon', 'chad'].filter((n) => K.GEO[n] && n !== 'togo');
const TOGO_RING = (() => { const s = K.GEO.togo; return Array.isArray(s[0][0]) ? s.reduce((a, b) => (b.length > a.length ? b : a)) : s; })();
const inTogo = (lon, lat) => { let c = false; for (let i = 0, j = TOGO_RING.length - 1; i < TOGO_RING.length; j = i++) { const [xi, yi] = TOGO_RING[i], [xj, yj] = TOGO_RING[j]; if ((yi > lat) !== (yj > lat) && lon < (xj - xi) * (lat - yi) / (yj - yi) + xi) c = !c; } return c; };
const latSpan = (lat) => { const xs = []; for (let i = 0; i < TOGO_RING.length; i++) { const [x0, y0] = TOGO_RING[i], [x1, y1] = TOGO_RING[(i + 1) % TOGO_RING.length]; if ((y0 - lat) * (y1 - lat) < 0) xs.push(x0 + (lat - y0) / (y1 - y0) * (x1 - x0)); } xs.sort((a, b) => a - b); return xs.length >= 2 ? [xs[0], xs[xs.length - 1]] : [TG[0] - .3, TG[0] + .3]; };
// ten phones across Togo (world coordinates of the map), the camera dives into phone CH
const PHONES = Array.from({ length: 10 }, (_, i) => { const lat = lerp(10.62, 6.62, i / 9), [a, b] = latSpan(lat); return PJ(lerp(a, b, i % 2 ? .68 : .32), lat); });
const CH = 4, PHW = 18.4;
// the register (3.03) in screen space: centre (960, 470), 860 × 500 (K.register), its ruled lines (12 rows a page)
const REG = { x: 530, y: 220, w: 860, h: 500 }, REGC = [REG.x + REG.w / 2, REG.y + REG.h / 2];
const TILE = { x: 329, y: 400, s: 110, gap: 18 }, tileRect = (i) => [TILE.x + i * (TILE.s + TILE.gap), TILE.y, TILE.s, TILE.s];
const regLine = (i) => {   // line i (0..9): rows 3..7 of the left page, then of the right page → [x, y, len] on screen (the book's -0.02 rad tilt)
  const row = 3 + (i % 5), left = i < 5, yy = -REG.h / 2 + 70 + row * (REG.h - 100) / 12, x0 = left ? -REG.w / 2 + 30 : 26, c = Math.cos(-.02), s = Math.sin(-.02);
  return [REGC[0] + x0 * c - yy * s, REGC[1] + x0 * s + yy * c, REG.w / 2 - 56];
};
// the satellite field (3.06/3.07): replicate K.roofs' seeded layout (it draws 160 roofs; we pass dots > 0 always, so its PRNG sequence is fixed)
const FIELD = { x: 230, y: 190, w: 1120, h: 610, seed: 12 }, FC = [FIELD.x + FIELD.w / 2, FIELD.y + FIELD.h / 2];
const POV = (() => { const o = []; for (let j = 0; j < 7; j++) for (let i = 0; i < 12; i++) o.push(.5 + .5 * Math.sin(i * .9 + j * 1.7) * Math.cos(i * .37 - j * .5)); return o; })();
const ROOFS = (() => { const r = K.prng(FIELD.seed), cw = FIELD.w / 12, chh = FIELD.h / 7, out = [];
  for (let n = 0; n < 160; n++) { const x = FIELD.x + r() * FIELD.w, y = FIELD.y + r() * FIELD.h, ci = Math.min(11, Math.floor((x - FIELD.x) / cw)), cj = Math.min(6, Math.floor((y - FIELD.y) / chh)), th = r() < POV[cj * 12 + ci]; r(); if (th) r(); out.push({ x, y, th, dot: r() < .6 }); }
  return out; })();
const SEL = (() => { const cw = FIELD.w / 12, chh = FIELD.h / 7, o = []; for (let j = 0; j < 7; j++) for (let i = 0; i < 12; i++) if (POV[j * 12 + i] > .72) o.push([FIELD.x + i * cw + cw / 2, FIELD.y + j * chh + chh / 2, cw, chh]); return o.sort((a, b) => a[0] - b[0]); })();
const R0 = ROOFS.filter((q) => q.dot && q.x > FIELD.x + 240 && q.x < FIELD.x + FIELD.w - 240 && q.y > FIELD.y + 130 && q.y < FIELD.y + FIELD.h - 130).sort((a, b) => Math.hypot(a.x - 640, a.y - 470) - Math.hypot(b.x - 640, b.y - 470))[0] || { x: 640, y: 470 };
const DOT0 = [R0.x + 10, R0.y - 18];
// the payment plate (3.09/3.10): C1 pulls back into it
const PL = { x: 560, y: 250, w: 800, h: 450 }, CRACK = B1.crackPts(992, PL.y - 6, 936, PL.y + PL.h + 6, 17, 11, 15);
// the chart (3.11), the neighbours (3.12), the record strip (3.13/3.14)
const ZX = 820, BL = 740, BARS = [{ y: 392, v: 1, label: 'PICKING POOR REGIONS' }, { y: 478, v: .66, label: 'THE MACHINE' }, { y: 564, v: .42, label: 'A FULL REGISTRY' }];
const GY = 760, NX = (i) => 390 + i * 190, NHT = (i) => 252 + 18 * ((i * 5) % 3) - (i === 3 ? 6 : 0), NDIR = (i) => (i < 3 ? 1 : i > 3 ? -1 : 1), NOPHONE = 3, HOLD = [.75, 2.35];
const nPhone = (i) => { const [hx, hy] = B1.handPos(NX(i), GY, NHT(i), NDIR(i), HOLD); return [hx + NDIR(i) * 4, hy - 10]; };
const NB = 4, BIGP = [560, 520, 560], MACH = [1480, 500, 70], STRIP = { x0: 682, x1: MACH[0] - MACH[2] + 6, y: 500, h: 56 };
const RECS = ['CALL · 2 MIN', 'TOP-UP · 500', 'CALL · 4 MIN', 'SMS', 'TOP-UP · 1,000', 'CALL · 1 MIN', 'DATA · 50 MB', 'CALL · 3 MIN', 'TOP-UP · 200', 'SMS'];
const LOCK0 = [400, 566, 76], HAND0 = [1648, 592];
// 2050: the assembly and the server house; the screen; the socket
const HOUSE = { x: 1180, yb: 790, w: 420, h: 250 }, HWIN = [HOUSE.x + HOUSE.w * .1, HOUSE.yb - HOUSE.h + HOUSE.h * .2, HOUSE.w * .58, HOUSE.h * .52];
const HLOCK = [HOUSE.x + HOUSE.w * .84, HOUSE.yb - HOUSE.h + HOUSE.h * .48, Math.min(56, HOUSE.w * .16)];
const ZERO = [1290, 468, 100], ZR = ZERO[2] * VIL.r / VIL.R;   // the screen's counter zero: a ring squeezed to .74 (the serif 0)
const SOCK = [1300, 560, 62], FOUND = [880, 560];
const PJ2 = (lon, lat) => [600 + (lon - TG[0]) * 92, 500 - (lat - TG[1]) * 92];   // Togo on the server screen
const FAM = (() => { const r = K.prng(77), o = []; let n = 0; while (o.length < 86 && n < 4000) { n++; const lon = lerp(-.1, 1.8, r()), lat = lerp(6.1, 11.1, r()); if (inTogo(lon, lat)) o.push(PJ2(lon, lat)); } return o.sort((a, b) => a[1] - b[1]); })();

// the money line (3.19/3.20 → 4.01 after MR 1): K.streams target (SOCK) at y 560; the thick line runs level at y 560 from x 140
export const MR1_LINE = { x0: 140, x1: SOCK[0], y: 560, thick: 28, thin: 7, thinDy: -190 };

// ---------------------------------------------------------------- small drawing parts
function phoneBody(ctx, x, y, w, h, t, o = {}) {   // a phone as a rect (the tile → phone morph and the close-up of 3.13): dark body, cyan screen
  const lit = o.lit ?? 1; ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  if (lit > 0 && o.glow !== false) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.rad(ctx, x, y, h * 1.05, [[0, rgba(CYAN.body, .2 * lit)], [1, rgba(CYAN.body, 0)]]); ctx.fillRect(x - h * 1.1, y - h * 1.1, h * 2.2, h * 2.2); ctx.restore(); }
  ctx.fillStyle = o.body || '#0b1234'; ctx.beginPath(); ctx.roundRect(x - w / 2, y - h / 2, w, h, Math.min(w, h) * .16); ctx.fill(); ctx.strokeStyle = rgba(STEEL.base, .5); ctx.lineWidth = Math.max(1, h * .008); ctx.stroke();
  ctx.fillStyle = mixHex('#0a1036', mixHex(CYAN.deep, CYAN.body, .25), lit); ctx.beginPath(); ctx.roundRect(x - w * .42, y - h * .43, w * .84, h * .86, w * .08); ctx.fill();
  ctx.restore(); return [x - w * .42, y - h * .43, w * .84, h * .86];
}
function emptySocket(ctx, x, y, r, t, o = {}) {   // an empty coin socket: a dark recess with a gold rim (o.fill 0..1: light pours in)
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  halo(ctx, x, y, r * 2.2, .22, rgba(GOLD.lit, 1), GOLD.core);
  ctx.fillStyle = K.rad(ctx, x, y - r * .2, r, [[0, mixHex(P.night0, NIGHT.b, .4)], [1, P.night0]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  const f = clamp(o.fill ?? 0); if (f > 0) { ctx.save(); ctx.globalAlpha *= f; K.coin(ctx, x, y, r * .86, t, { label: '' }); ctx.restore(); }
  ctx.strokeStyle = GOLD.lit; ctx.lineWidth = Math.max(2, r * .08); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke();
  ctx.setLineDash([6, 7]); ctx.lineDashOffset = -t * 6; ctx.strokeStyle = rgba(GOLD.lit, .45 * (1 - f)); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, r * .7, 0, 7); ctx.stroke(); ctx.setLineDash([]);
  ctx.restore();
}
// the hills of the leitbild (far plane, depth .3): the ring is seen only above them (K.village draws the ring before its hills and palms)
function hillPath(ctx, cam) {
  const p = (x, y) => K.viewPt(cam, .3, x, y), q = (cx, cy, x, y) => { const a = p(cx, cy), b = p(x, y); ctx.quadraticCurveTo(a[0], a[1], b[0], b[1]); };
  let a = p(-300, -4000); ctx.moveTo(a[0], a[1]); a = p(-300, 700); ctx.lineTo(a[0], a[1]); q(250, 590, 620, 670); q(900, 600, 1080, 650); q(1300, 610, 1500, 640); q(1750, 580, 2250, 680); a = p(2250, -4000); ctx.lineTo(a[0], a[1]); ctx.closePath();
}
const PALMS = [[760, 800, 330, -.1, 1, 1], [655, 812, 250, -.18, 0, 2], [1040, 790, 210, .08, 1, 3], [1690, 790, 300, .2, 1, 4], [1820, 800, 380, -.12, 0, 5], [1560, 780, 180, .1, 0, 6]];
// ringLeit: the leitbild ring drawn by hand (moving carriers), occluded like K.village's own ring: occ 1 = the hills and palms stand in front
function ringLeit(ctx, t, cam, x, y, R, r, o = {}, occ = 1) {
  if (occ > 0) { ctx.save(); ctx.beginPath(); hillPath(ctx, cam); ctx.clip(); K.ring(ctx, x, y, R, r, t, o); ctx.restore(); }
  if (occ < 1) { ctx.save(); ctx.globalAlpha *= 1 - occ; ctx.beginPath(); ctx.rect(-W, -H, W * 3, H * 3); hillPath(ctx, cam); ctx.clip('evenodd'); K.ring(ctx, x, y, R, r, t, o); ctx.restore(); }
  if (occ > 0) { ctx.save(); ctx.globalAlpha *= occ; K.view(ctx, cam, .7, () => { for (const [px, py, ph, ln, rim, sd] of PALMS) K.palm(ctx, px, py, ph, t, { lean: ln, rim: rim ? (o.rg ?? 1) : 0, seed: sd }); }); ctx.restore(); }
}

export default async function c03(Tm, R) {
  const F = B1.finder(Tm);
  const t31 = R['3.01'], t32 = R['3.02'], t33 = R['3.03'], t34 = R['3.04'], t35 = R['3.05'], t36 = R['3.06'], t37 = R['3.07'], t38 = R['3.08'];
  const t39 = R['3.09'], t310 = R['3.10'], t311 = R['3.11'], t312 = R['3.12'], t313 = R['3.13'], t314 = R['3.14'], t315 = R['3.15'], t316 = R['3.16'];
  const t317 = R['3.17'], t318 = R['3.18'], t319 = R['3.19'], t320 = R['3.20'], MR1 = Tm.MR(1);
  const w = (ph, row, fb) => F.G(ph, R[row] - .25, fb ?? R[row] + 1), we = (ph, row, fb) => F.GE(ph, R[row] - .25, fb ?? R[row] + 1.5);
  const tTogo = w('Togo', '3.02'), tWA = w('West Africa', '3.02'), tNoList = w('no list', '3.03'), tPoorest = w('poorest', '3.03');
  const tBuilt = w('built', '3.04'), tTen = w('ten days', '3.04'), tStraight = w('straight', '3.05'), tPh5 = w('phones', '3.05');
  const tMach = w('machine', '3.06'), tSpace = w('space', '3.06'), tTraces = w('traces', '3.06'), tPh6 = w('phones', '3.06', t37 - 1);
  const tRound = w('one round', '3.07'), tAlone = w('alone', '3.07'), tPaid = w('paid', '3.07'), tMin = w('minister', '3.08');
  const tMillion = w('million', '3.09'), tFlaw = w('flawless', '3.10'), tLeft = w('left out', '3.11'), tFewer = w('fewer', '3.11'), tPick = w('picking', '3.11'), tRegions = w('regions', '3.11');
  const tNoPh = w('no phone', '3.12'), tGot = w('got', '3.12'), tNothing = w('nothing', '3.12');
  const tRead = w('read', '3.13'), tRecords = w('phone records', '3.13');
  const tWho = w('who', '3.14'), tShould = w('should', '3.14'), tHold = w('hold', '3.14'), tData = w('data', '3.14'), tLike = w('like', '3.14'), tThat = w('that', '3.14');
  const tTF = w('twenty fifty', '3.15'), tWrite = w('write', '3.15'), tRules = w('rules', '3.15'), tStays = w('stays', '3.15'), tOwn = w('own country', '3.15');
  const tCounts = w('counts', '3.16'), tLive = w('live', '3.16'), tNumber = w('number', '3.17'), tFall = w('fall', '3.17');
  const tFinding = w('finding', '3.18'), tIsnt = w("isn't", '3.18'), tPaying = w('paying', '3.18');
  const tStream = w('stream', '3.19'), tPoorer = w('poorer', '3.19'), tAid = w('foreign aid', '3.19'), tNoGov = w('no government', '3.19'), tWhoDoes = w('who does', '3.20');

  // ================================================================ S1 the coin → the scan ring: CHAPTER 1 OF 5 · FIND
  const S1 = { id: '3.01', out: B1.handOver({ lead: .3, dur: .5 }),
    draw(ctx, t, s) {
      B1.ground(ctx, t, { glow: [960, 300, 820, .32] });
      const m = sineIO(span(t, s.a + .1, s.a + .85)), cy = 222 + 5 * Math.sin(t * 1.1) * (1 - m);
      if (m < 1) { ctx.save(); ctx.translate(960, cy); ctx.scale(.82 + .18 * Math.cos(t * .9), 1); B1.lightCoin(ctx, 0, 0, lerp(40, 15, m), t, 1 - m); ctx.restore(); }
      if (m > 0) B1.scanRing(ctx, 960, lerp(cy, 220, m), lerp(40, 42, m), t, { a: m });
      const C = K.CHAPTERS[0], u = span(t, s.a + .4, s.a + 1.5), o = 1 - sineIO(span(t, t32 - .75, t32 - .15)), Y = 470;
      caps(ctx, '1 OF 5', 960, Y - 150, span(u, .1, .6) * o, { size: 26, col: C.col, align: 'center', spacing: .4 });
      big(ctx, [[C.name, 0]], 960, Y + 40, 150, span(u, .2, 1) * o, { align: 'center', serif: true });
      caps(ctx, C.line, 960, Y + 110, span(u, .5, 1) * o, { size: 22, col: P.cream, align: 'center', spacing: .26 });
      const k = sineIO(span(u, .3, 1)) * o; if (k > 0) { ctx.fillStyle = rgba(C.col, .8); ctx.fillRect(960 - 300 * k, Y + 64, 600 * k, 2); }
    } };

  // ================================================================ S2 Togo: the map → the empty register → ten days → phones
  const camMap = (t) => {
    const p = .06 * sineIO(span(t, t32, t33)), e = sineIO(span(t, t33 - .05, t33 + 1.4)), e2 = sineIO(span(t, t36 - 1.2, t36 - .25));
    const z = lerp(1 + p, 2.5, e), c = K.lerpPt(TOGO, [960, 500], e);
    return { S: K.lerpPt(c, [960, 540], e2), F: K.lerpPt(TOGO, PHONES[CH], e2), Z: z * lerp(1, 2.4, e2) };
  };
  const camApply = (ctx, m) => { ctx.translate(m.S[0], m.S[1]); ctx.scale(m.Z, m.Z); ctx.translate(-m.F[0], -m.F[1]); };
  const camPt = (m, [x, y]) => [m.S[0] + (x - m.F[0]) * m.Z, m.S[1] + (y - m.F[1]) * m.Z];
  const ringAt = (t) => { const m = camMap(t), tg = camPt(m, TOGO), e = sineIO(span(t, t32 + .15, t32 + 1.35)); return { x: lerp(960, tg[0], e), y: lerp(220, tg[1], e) - 60 * Math.sin(Math.PI * e) * (1 - e), r: lerp(42, 116 * m.Z, e), e }; };
  const phoneScr = (t) => { const m = camMap(t), [x, y] = camPt(m, PHONES[CH]), h = PHW * m.Z, ww = h * .5; return [x - ww * .42, y - h * .43, ww * .84, h * .86]; };
  const S2 = { id: '3.02', out: { k: 'portal', lead: .45, dur: 1.2, ease: sineIO, fadeFrom: 0, fadeTo: .3, radius: 4, win: (t) => phoneScr(t) },
    draw(ctx, t, s) {
      B1.ground(ctx, t, { glow: [1100, 520, 1000, .3], stars: 40 });
      const m = camMap(t), rg = ringAt(t);
      // --- the map (3.02), opened by the scan's sweep; it fades as the camera falls into Togo (3.03)
      const rv = Math.exp(lerp(Math.log(40), Math.log(2600), sineIO(span(t, t32 + .35, t32 + 2.1)))), mapA = 1 - sineIO(span(t, t33 + .25, t33 + 1.1));
      const lit = sineIO(span(t, tTogo - .15, tTogo + .5)), back = sineIO(span(t, t35 - .2, t35 + .6)), sq = sineIO(span(t, tNoList - .5, tNoList + .25)) * (1 - back);
      const lw = 1.5 / Math.sqrt(m.Z), land = mixHex(NIGHT.c, NIGHT.d, .45);
      // the map stays until the portal into the phone (which ends ~.75 s after 3.06) has filled the frame: a cut-off AT t36 dropped Togo in one frame mid-push (POP Δ 28)
      if (t < t36 + 1 && rv > 0) { ctx.save(); ctx.beginPath(); ctx.arc(rg.x, rg.y, rv, 0, 7); ctx.clip();
        if (mapA > 0) { ctx.save(); camApply(ctx, m); K.outline(ctx, 'africa', PJ, { fill: land, stroke: null, a: mapA }); for (const n of WEST) K.outline(ctx, n, PJ, { fill: land, stroke: rgba(STEEL.base, .4), lw, a: mapA }); ctx.restore(); }
        // Togo: lit gold; in 3.03 it squeezes into the register's spine; it returns in 3.05 to carry the phones
        const ta = (1 - sq) * (t < tNoList + .3 ? 1 : back);
        if (ta > 0) { ctx.save(); ctx.translate(960, 0); ctx.scale(Math.max(.02, 1 - sq), 1); ctx.translate(-960, 0); camApply(ctx, m);
          if (lit > 0) halo(ctx, TOGO[0], TOGO[1], 150, .32 * lit * ta, rgba(GOLD.lit, 1), GOLD.core);
          K.outline(ctx, 'togo', PJ, { fill: mixHex(land, GOLD.base, (.75 - .45 * back) * lit), stroke: mixHex(STEEL.lit, GOLD.core, lit), lw: lw * (1.6 + .8 * lit), a: ta }); ctx.restore(); }
        if (rv < 2500) { ctx.strokeStyle = rgba(CYAN.body, .35 * (1 - rv / 2600)); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(rg.x, rg.y, rv - 1, 0, 7); ctx.stroke(); }
        ctx.restore(); }
      // the scan ring (it lands round Togo and sweeps; the fall into Togo flies through it)
      const ra = 1 - sineIO(span(t, t33 - .05, t33 + .7)); if (ra > 0) B1.scanRing(ctx, rg.x, rg.y, rg.r, t, { a: ra, dot: 1 - rg.e, lw: lerp(7, 4, rg.e), wedge: rg.e });
      const lab = 1 - sineIO(span(t, t33 - .35, t33 + .15)), lx = rg.x + rg.r + 34;
      caps(ctx, 'TOGO', lx, rg.y + 2, span(t, tTogo - .05, tTogo + .45) * lab, { size: 36, col: GOLD.lit, spacing: .24 });
      caps(ctx, 'WEST AFRICA', lx + 2, rg.y + 42, span(t, tWA - .05, tWA + .45) * lab, { size: 21, col: P.cream, spacing: .24 });
      // --- 3.03 the register opens out of Togo's strip: every line blank
      // 3.04: once its lines have lifted off, the empty book folds shut onto its spine and sinks away (no alpha slab)
      const regU = span(t, tNoList - .4, tNoList + .75), shut = sineIO(span(t, t34 + .05, t34 + .65)), regA = 1 - span(shut, .45, .95);
      if (regU > 0 && regA > 0) { ctx.save(); ctx.globalAlpha *= regA; ctx.translate(REGC[0], REGC[1] + 46 * shut); ctx.scale(lerp(1, .035, shut), lerp(1, .9, shut)); ctx.translate(-REGC[0], -REGC[1]); K.register(ctx, REG.x, REG.y, REG.w, REG.h, t, { u: regU, head: 'NAME  ·  VILLAGE  ·  INCOME' }); ctx.restore(); }
      const capU = span(t, tNoList - .05, tNoList + .5) * (1 - span(t, t34 - .4, t34 + .05));
      caps(ctx, 'NO LIST OF THE POOREST', 960, 806, capU, { size: 30, col: P.cream, align: 'center', spacing: .24 });
      // --- 3.04 ten of the blank lines lift off into ten day tiles; they fill one by one (NOVISSI, BUILT IN 10 DAYS)
      const k = 10 * span(t, tBuilt - .2, tTen + .05), tOut = sineIO(span(t, t35 - .35, t35 + .15));
      for (let i = 0; i < 10; i++) {
        const p = sineIO(span(t, t34 - .15 + i * .035, t34 + .6 + i * .035)); if (p <= 0) continue;
        const q = sineIO(span(t, t35 - .3 + i * .045, t35 + .5 + i * .045)), f = clamp(k - i);
        if (q >= 1) continue;   // a phone now (drawn in the world below)
        const [lx0, ly0, ll] = regLine(i), [tx, ty, ts] = tileRect(i);
        let x = lerp(lx0, tx, p), y = lerp(ly0 - 1, ty, p), ww = lerp(ll, ts, p), hh = lerp(2, ts, p), rr = 8 * p;
        if (q > 0) { const m2 = camMap(t), [px, py] = camPt(m2, PHONES[i]), ph = PHW * m2.Z, pw = ph * .5; x = lerp(x, px - pw / 2, q); y = lerp(y, py - ph / 2, q); ww = lerp(ww, pw, q); hh = lerp(hh, ph, q); rr = lerp(rr, pw * .16, q); }
        ctx.save();
        ctx.fillStyle = p < 1 ? mixHex(PAPER.ink2, mixHex(NIGHT.d, INK.sub, .3), p) : mixHex(mixHex(NIGHT.d, INK.sub, .3), '#0b1234', q); ctx.globalAlpha *= p < 1 ? lerp(.6, .55, p) : lerp(.55, 1, q); ctx.beginPath(); ctx.roundRect(x, y, ww, hh, rr); ctx.fill(); ctx.globalAlpha = 1;
        if (f > 0) { const fe = expoOut(f) * (1 - q); ctx.fillStyle = mixHex(NIGHT.d, GOLD.lit, f); ctx.globalAlpha = 1 - q * .6; ctx.beginPath(); ctx.roundRect(x, y + hh * (1 - fe), ww, hh * fe, rr); ctx.fill(); ctx.globalAlpha = 1; }
        if (p > 0 && p < 1) { ctx.strokeStyle = rgba(GOLD.core, .7 * Math.sin(Math.PI * p)); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(x, y, ww, hh, rr); ctx.stroke(); }
        caps(ctx, `DAY ${i + 1}`, tx + ts / 2, ty + ts + 30, clamp(f * 2) * (1 - tOut), { size: 13, col: INK.sub, align: 'center', spacing: .12 });
        ctx.restore();
      }
      const nv = span(t, t34 + .35, t34 + 1.0) * (1 - tOut);
      big(ctx, [['Novissi', .25]], 960, 330, 96, nv, { align: 'center' });
      caps(ctx, 'BUILT IN 10 DAYS', 960, 628, span(t, tTen - .1, tTen + .4) * (1 - tOut), { size: 28, col: P.cream, align: 'center', spacing: .24 });
      caps(ctx, 'IMF, F&D 2022', 960, 668, span(t, tTen + .2, tTen + .7) * (1 - tOut), { size: 15, col: INK.sub, align: 'center', spacing: .16 });
      // --- 3.05 the phones across Togo (world): a coin of light drops into each; the camera closes on one of them
      if (t > t35 - .4) { ctx.save(); camApply(ctx, m);
        for (let i = 0; i < 10; i++) { const q = sineIO(span(t, t35 - .3 + i * .045, t35 + .5 + i * .045)); if (q < 1) continue;
          const cu = span(t, tStraight - .25 + i * .085, tStraight + .75 + i * .085), litP = .3 + .7 * span(cu, .45, .8), [px, py] = PHONES[i], foc = i === CH ? 1 : 1 - .35 * sineIO(span(t, t36 - 1.2, t36 - .4));
          if (i === CH) halo(ctx, px, py, PHW * 3, .35 * sineIO(span(t, t36 - 1.3, t36 - .3)), rgba(CYAN.body, 1), CYAN.core);
          K.miniPhone(ctx, px, py, PHW, t, { lit: litP, coin: cu, a: foc }); }
        ctx.restore(); }
    } };

  // ================================================================ S3 WOW: the satellite view, the machine, the poverty map → 140,000 chosen
  const cam6 = (t) => { const e = sineIO(span(t, t36 - .45, t36 + 2.3)); return { S: K.lerpPt([960, 540], DOT0, e), Z: Math.exp(lerp(Math.log(6.5), 0, e)), P: 1 + .1 * sineIO(span(t, t37 - .3, t38 + .6)) }; };
  const c6apply = (ctx, m) => { B1.zoomAt(ctx, m.P, FC[0], FC[1]); ctx.translate(m.S[0], m.S[1]); ctx.scale(m.Z, m.Z); ctx.translate(-DOT0[0], -DOT0[1]); };
  const c6pt = (m, [x, y]) => { const sx = m.S[0] + (x - DOT0[0]) * m.Z, sy = m.S[1] + (y - DOT0[1]) * m.Z; return [FC[0] + (sx - FC[0]) * m.P, FC[1] + (sy - FC[1]) * m.P]; };
  const MX = 1640, machY = (t) => lerp(470, 318, sineIO(span(t, t37 - .1, t37 + .7))), machR = (t) => lerp(50, 40, sineIO(span(t, t37 - .1, t37 + .7)));
  const S3 = { id: '3.06', out: B1.handOver({ lead: .35, dur: .7 }),
    draw(ctx, t, s) {
      B1.ground(ctx, t, { glow: [800, 500, 1100, .22], stars: 50 });
      const m = cam6(t), dots = span(t, tTraces - .15, tTraces + .95), cells = span(t, tPh6 - .55, tPh6 + .85), sel = span(t, tRound + .2, tAlone + .6);
      ctx.save(); c6apply(ctx, m);
      K.roofs(ctx, t, { ...FIELD, u: 1, dots: Math.max(1e-6, dots), cells, select: sel });
      const pu = .5 + .5 * Math.sin(t * 3.1), da = 1 - .7 * cells; halo(ctx, DOT0[0], DOT0[1], 16 + 4 * pu, .8 * da, rgba(CYAN.body, 1), CYAN.core);
      ctx.fillStyle = rgba(CYAN.core, da); ctx.beginPath(); ctx.arc(DOT0[0], DOT0[1], 3.6, 0, 7); ctx.fill();
      // the satellite's pass: a soft band sweeps the district
      const sp = span(t, tSpace - .9, tSpace + 1.9); if (sp > 0 && sp < 1) { const bx = lerp(FIELD.x - 80, FIELD.x + FIELD.w + 80, sp); ctx.save(); ctx.beginPath(); ctx.rect(FIELD.x, FIELD.y, FIELD.w, FIELD.h); ctx.clip(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.lin(ctx, bx - 90, 0, bx + 90, 0, [[0, rgba(CYAN.body, 0)], [.5, rgba(CYAN.body, .13)], [1, rgba(CYAN.body, 0)]]); ctx.fillRect(bx - 90, FIELD.y, 180, FIELD.h); ctx.restore(); }
      ctx.restore();
      if (sp > 0 && sp < 1) B1.satellite(ctx, lerp(FIELD.x - 40, FIELD.x + FIELD.w + 60, sp), 160 + 6 * Math.sin(t * 1.3), 22, t, { a: Math.sin(Math.PI * sp) ** .5 });
      // the machine (a calm cyan disc), the formula, the data flowing in
      const mu = expoOut(span(t, tMach - .1, tMach + .6)), my = machY(t), mr = machR(t) * mu, think = span(t, tPh6 - .6, tPh6) * (1 - span(t, t37 + .5, t37 + 1.2)) + .6 * sel * (1 - sel);
      if (mu > 0) K.machine(ctx, MX, my, mr, t, { a: clamp(mu * 2), think });
      const flow = span(t, tPh6 - .7, tPh6 - .3) * (1 - span(t, t37 - .2, t37 + .3));
      if (flow > 0) for (let i = 0; i < 5; i++) { const y0 = FIELD.y + 90 + i * 110, x0 = FIELD.x + FIELD.w + 4, x1 = MX - mr - 8, cy = my + (i - 2) * 10;
        ctx.strokeStyle = rgba(CYAN.body, .28 * flow); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.bezierCurveTo(x0 + 120, y0, x1 - 120, cy, x1, cy); ctx.stroke();
        for (let k = 0; k < 3; k++) { const p = (t * .7 + k / 3 + i * .13) % 1, bx = (1 - p) ** 3 * x0 + 3 * (1 - p) ** 2 * p * (x0 + 120) + 3 * (1 - p) * p * p * (x1 - 120) + p ** 3 * x1, by = (1 - p) ** 3 * y0 + 3 * (1 - p) ** 2 * p * y0 + 3 * (1 - p) * p * p * cy + p ** 3 * cy; ctx.fillStyle = rgba(CYAN.core, .8 * flow); ctx.beginPath(); ctx.arc(bx, by, 2.6, 0, 7); ctx.fill(); } }
      const f1 = 1 - sineIO(span(t, t37 - .15, t37 + .3));
      caps(ctx, 'SATELLITES', MX, 268, span(t, tSpace - .1, tSpace + .4) * f1, { size: 23, col: STEEL.lit, align: 'center', spacing: .22 });
      caps(ctx, '+ PHONE DATA', MX, 306, span(t, tTraces - .1, tTraces + .4) * f1, { size: 23, col: CYAN.body, align: 'center', spacing: .22 });
      caps(ctx, '→ MACHINE LEARNING', MX, 640, span(t, tPh6 - .3, tPh6 + .2) * f1, { size: 23, col: P.cream, align: 'center', spacing: .2 });
      caps(ctx, 'AIKEN, BLUMENSTOCK ET AL.', MX, 676, span(t, tPh6, tPh6 + .5) * f1, { size: 14, col: INK.sub, align: 'center', spacing: .16 });
      caps(ctx, 'NATURE 2022', MX, 700, span(t, tPh6, tPh6 + .5) * f1, { size: 14, col: INK.sub, align: 'center', spacing: .16 });
      // 3.07 the machine's scan: a fan of light to the scan line; coins drop only into the selected cells
      if (sel > 0 && sel < 1) { const a = c6pt(m, [FIELD.x + FIELD.w * sel, FIELD.y]), b = c6pt(m, [FIELD.x + FIELD.w * sel, FIELD.y + FIELD.h]);
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(CYAN.body, .07 * Math.sin(Math.PI * sel) ** .4); ctx.beginPath(); ctx.moveTo(MX - mr * .8, my); ctx.lineTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.closePath(); ctx.fill(); ctx.restore(); }
      const n = SEL.length; SEL.forEach((c, i) => { const t0 = tPaid - .85 + .9 * i / Math.max(1, n - 1), d = span(t, t0, t0 + .45); if (d <= 0) return; const [x, y] = c6pt(m, [c[0], c[1]]), e = expoOut(d);
        B1.lightCoin(ctx, x, y - 150 * (1 - e) + 2 * Math.sin(t * 2 + i), 10 * m.P, t, clamp(d * 3) * (1 - span(t, t38 - .1, t38 + .25))); });
      const f2 = 1 - span(t, t38 - .45, t38 - .05);
      caps(ctx, 'ONE ROUND', MX, 446, span(t, tRound - .05, tRound + .4) * f2, { size: 22, col: CYAN.body, align: 'center', spacing: .26 });
      big(ctx, [['140,000', .5]], MX, 546, 92, span(t, tRound + .3, tRound + .8) * f2, { align: 'center' });
      caps(ctx, 'PEOPLE CHOSEN BY', MX, 598, span(t, tAlone - .4, tAlone + .1) * f2, { size: 20, col: P.cream, align: 'center', spacing: .2 });
      caps(ctx, 'THE MACHINE ALONE', MX, 630, span(t, tAlone - .25, tAlone + .25) * f2, { size: 20, col: P.cream, align: 'center', spacing: .2 });
      caps(ctx, 'GIVEDIRECTLY, 2020', MX, 672, span(t, tAlone + .3, tAlone + .8) * f2, { size: 14, col: INK.sub, align: 'center', spacing: .16 });
    } };

  // ================================================================ S4 the name card, a selected cell grows into the 16:9 frame (→ C1)
  const FRAME = [940, 300, 840], FH = FRAME[2] * 9 / 16;
  const SEED = SEL.slice().sort((a, b) => Math.hypot(a[0] - 1150, a[1] - 420) - Math.hypot(b[0] - 1150, b[1] - 420))[0] || [1100, 450, 93, 87];
  const S4 = { id: '3.08', out: { k: 'fn', lead: .4, dur: .9, fn: openFn(FRAME) },
    draw(ctx, t, s) {
      B1.ground(ctx, t, { glow: [1300, 520, 900, .34], stars: 40 });
      const m6 = cam6(t), [cx, cy] = c6pt(m6, [SEED[0], SEED[1]]), cw = (SEED[2] - 8) * m6.Z * m6.P, ch = (SEED[3] - 8) * m6.Z * m6.P;
      const e = quartIO(span(t, t38 - .35, t38 + .75)), x = lerp(cx - cw / 2, FRAME[0], e), y = lerp(cy - ch / 2, FRAME[1], e), ww = lerp(cw, FRAME[2], e), hh = lerp(ch, FH, e);
      ctx.save(); ctx.fillStyle = rgba(P.night0, .45 * e); ctx.beginPath(); ctx.roundRect(x + 14, y + 18, ww, hh, 10); ctx.fill();
      ctx.fillStyle = K.lin(ctx, x, y, x + ww, y + hh, [[0, mixHex(NIGHT.b, CYAN.deep, .18)], [1, P.night0]]); ctx.globalAlpha = .35 + .65 * e; ctx.beginPath(); ctx.roundRect(x, y, ww, hh, lerp(3, 10, e)); ctx.fill(); ctx.globalAlpha = 1;
      ctx.fillStyle = K.rad(ctx, x + ww * .5, y + hh * .45, ww * .6, [[0, rgba(CYAN.body, .1 * e)], [1, rgba(CYAN.body, 0)]]); ctx.fillRect(x, y, ww, hh);
      ctx.strokeStyle = mixHex(CYAN.core, P.cream, e); ctx.lineWidth = lerp(3, 2, e); ctx.globalAlpha = lerp(1, .75, e); ctx.beginPath(); ctx.roundRect(x, y, ww, hh, lerp(3, 10, e)); ctx.stroke(); ctx.restore();
      K.nameCard(ctx, 'Cina Lawson', "LED TOGO'S DIGITAL CASH PROGRAM", 150, 560, span(t, tMin - .65, tMin + .2));
    } };

  const C1 = clipShot(Tm, R, 'C1', '3.09', { into: [PL.x, PL.y, PL.w] });

  // ================================================================ S5 the payment plate: >920,000 · 3.10 a hairline crack
  const plateBody = (ctx, t, o) => {
    ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(PL.x + 12, PL.y + 18, PL.w, PL.h, 12); ctx.fill();
    ctx.fillStyle = K.lin(ctx, PL.x, PL.y, PL.x + PL.w, PL.y + PL.h, [[0, mixHex(NIGHT.c, NIGHT.b, .5)], [1, P.night0]]); ctx.beginPath(); ctx.roundRect(PL.x, PL.y, PL.w, PL.h, 12); ctx.fill();
    ctx.strokeStyle = rgba(GOLD.lit, .45); ctx.lineWidth = 2; ctx.stroke();
    caps(ctx, 'NOVISSI · PAYMENTS', PL.x + 40, PL.y + 54, 1, { size: 15, col: INK.sub, spacing: .2 });
    const r = K.digits(ctx, Math.round(o.v), 984, 522, 150, { align: 'center', lead: 6, glow: .5 * o.lab, warm: .12 });
    if (o.gt > 0) T(ctx, '>', r.x0 - 20, 510, { size: 110, serif: true, col: GOLD.lit, align: 'right', a: o.gt });
    caps(ctx, 'PEOPLE PAID IN ALL', 960, 588, o.lab, { size: 26, col: P.cream, align: 'center', spacing: .22 });
    caps(ctx, 'CEGA 2021', 960, 630, o.src, { size: 15, col: INK.sub, align: 'center', spacing: .16 });
  };
  const LPOLY = [[PL.x - 40, PL.y - 40], [CRACK[0][0], PL.y - 40], ...CRACK, [CRACK[CRACK.length - 1][0], PL.y + PL.h + 50], [PL.x - 40, PL.y + PL.h + 50]];
  const RPOLY = [[CRACK[0][0], PL.y - 40], [PL.x + PL.w + 50, PL.y - 40], [PL.x + PL.w + 50, PL.y + PL.h + 50], [CRACK[CRACK.length - 1][0], PL.y + PL.h + 50], ...CRACK.slice().reverse()];
  const poly = (ctx, pts) => { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); };
  const drawPlate = (ctx, t, o) => {
    const sp = o.split ?? 0, ap = o.apart ?? 0;
    if (sp <= 0 && ap <= 0) plateBody(ctx, t, o);
    else { const fa = 1 - sineIO(span(ap, .25, 1));
      ctx.save(); ctx.translate(-ap * 820, ap * 60); ctx.globalAlpha *= fa; poly(ctx, LPOLY); ctx.clip(); plateBody(ctx, t, o); ctx.restore();
      ctx.save(); ctx.translate(sp * 6 + ap * 820, sp * 3 + ap * 60); ctx.globalAlpha *= fa; poly(ctx, RPOLY); ctx.clip(); plateBody(ctx, t, o); ctx.restore(); }
    const cu = o.crack ?? 0; if (cu > 0 && ap <= 0) { ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.strokeStyle = rgba(AMBER.base, .35); ctx.lineWidth = 8; B1.polyPart(ctx, CRACK, cu); ctx.strokeStyle = mixHex(P.cream, AMBER.core, .4); ctx.lineWidth = 2.2; const hd = B1.polyPart(ctx, CRACK, cu);
      if (cu < 1) halo(ctx, hd[0], hd[1], 40, .6, rgba(AMBER.lit, 1), AMBER.core); ctx.restore(); }
  };
  const plateState = (t) => ({ v: K.rollTo(t, t39 + .1, 0, 920000, Math.max(.6, tMillion + .05 - (t39 + .1))), gt: span(t, tMillion - .1, tMillion + .4), lab: span(t, t39 + .05, t39 + .6), src: span(t, tMillion + .2, tMillion + .7),
    crack: sineIO(span(t, tFlaw - .32, tFlaw + .02)), split: sineIO(span(t, tFlaw - .02, tFlaw + .35)) });
  const S5 = { id: '3.09', out: B1.handOver({ lead: .12, dur: .25 }),
    draw(ctx, t, s) {
      B1.ground(ctx, t, { glow: [960, 470, 900, .4], stars: 40 });
      ctx.save(); B1.push(ctx, t, s.a + .4, s.b + 2, { amt: .025, fx: 960, fy: 475 }); drawPlate(ctx, t, plateState(t)); ctx.restore();
    } };

  // ================================================================ S6 the plate breaks; the crack straightens into the zero line of three bars
  const S6 = { id: '3.11', out: B1.handOver({ lead: .3, dur: .6 }),
    draw(ctx, t, s) {
      B1.ground(ctx, t, { glow: [960, 470, 900, .4], stars: 40 });
      const ap = sineIO(span(t, s.a + .05, s.a + .95)), pz = 1 + .025 * sineIO(span(t, t39 + .4, t39 + 2 + (s.b - t39)));
      ctx.save(); B1.zoomAt(ctx, lerp(pz, 1, ap), 960, 475); drawPlate(ctx, t, { ...plateState(t), crack: 1, split: 1, apart: ap }); ctx.restore();
      // the crack → the zero line (x ZX, y 350 … 606)
      ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = mixHex(mixHex(P.cream, AMBER.core, .4), INK.sub, ap); ctx.lineWidth = lerp(2.2, 2, ap);
      ctx.beginPath(); CRACK.forEach(([x, y], i) => { const zx = 960 + (x - 960) * lerp(pz, 1, ap), zy = 475 + (y - 475) * lerp(pz, 1, ap), tx = ZX, ty = lerp(350, 606, i / (CRACK.length - 1)), X = lerp(zx + 3, tx, ap), Y = lerp(zy, ty, ap); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.globalAlpha = lerp(1, .6, ap); ctx.stroke(); ctx.restore();
      // three schematic bars: poor people missed (no numbers)
      const us = [span(t, tPick - .1, tPick + .75), span(t, tLeft - .1, tLeft + .75), span(t, tRegions + .15, tRegions + .9)];
      BARS.forEach((b, i) => { const u = us[i]; if (u <= 0) return; const len = BL * b.v * expoOut(u), col = i === 1 ? CYAN.body : STEEL.base;
        caps(ctx, b.label, ZX - 26, b.y + 8, clamp(u * 2.5), { size: 22, col: i === 1 ? CYAN.body : P.cream, align: 'right', spacing: .16 });
        ctx.save(); if (i === 2) { ctx.strokeStyle = rgba(STEEL.lit, .8); ctx.lineWidth = 2; ctx.setLineDash([9, 7]); ctx.lineDashOffset = -t * 6; ctx.beginPath(); ctx.roundRect(ZX + 2, b.y - 13, Math.max(2, len), 26, [0, 6, 6, 0]); ctx.stroke(); }
        else { ctx.fillStyle = i === 1 ? col : mixHex(col, NIGHT.d, .25); ctx.beginPath(); ctx.roundRect(ZX + 2, b.y - 13, Math.max(2, len), 26, [0, 6, 6, 0]); ctx.fill(); if (i === 1) halo(ctx, ZX + 2 + len, b.y, 50, .4 * u, rgba(CYAN.body, 1), CYAN.core); }
        ctx.restore(); });
      caps(ctx, 'POOR PEOPLE MISSED', ZX + 4, 328, span(t, s.a + .7, s.a + 1.2), { size: 17, col: INK.sub, spacing: .2 });
      caps(ctx, 'SCHEMATIC', ZX + BL, 640, span(t, s.a + .9, s.a + 1.4), { size: 14, col: INK.faint, align: 'right', spacing: .16 });
      caps(ctx, 'MISSED FEWER POOR PEOPLE THAN GEOGRAPHIC TARGETING,', 960, 718, span(t, tFewer - .05, tFewer + .5), { size: 20, col: P.cream, align: 'center', spacing: .16 });
      caps(ctx, 'MORE THAN A FULL REGISTRY WOULD', 960, 752, span(t, tRegions + .3, tRegions + .8), { size: 20, col: P.cream, align: 'center', spacing: .16 });
      caps(ctx, 'NATURE 2022', 960, 790, span(t, tRegions + .5, tRegions + 1), { size: 14, col: INK.sub, align: 'center', spacing: .16 });
    } };

  // ================================================================ S7 the machine's bar becomes the ground line: NO PHONE, NO MONEY
  const nbScan = (t) => lerp(230, 1700, span(t, tNoPh - .5, tNoPh + .8));
  const S7 = { id: '3.12',
    out: { k: 'fn', lead: .35, dur: 1.0, fn: (ctx, u, dA, dB, t) => {   // one neighbour's phone lifts out of the row (S8 grows it into the close-up)
      dB(ctx); const a = 1 - sineIO(span(u, 0, .55)); if (a <= .003) return; const e = sineIO(u), [nx, ny] = nPhone(NB), z = 1 + .22 * e;
      ctx.save(); ctx.globalAlpha = a; ctx.translate(nx, ny); ctx.scale(z, z); ctx.translate(-nx, -ny); dA(ctx); ctx.restore();
      const [px, py, ph] = bigPhone(t); phoneBody(ctx, px, py, ph * .5, ph, t, { lit: 1, glow: false }); } },
    draw(ctx, t, s) {
      B1.ground(ctx, t, { glow: [960, 600, 1000, .34], stars: 50 });
      const e = sineIO(span(t, s.a - .3, s.a + .6)), b = BARS[1], bx0 = lerp(ZX + 2, 230, e), bx1 = lerp(ZX + 2 + BL * b.v, 1690, e), by = lerp(b.y, GY, e), bh = lerp(26, 3, e);
      ctx.fillStyle = mixHex(CYAN.body, mixHex(CYAN.deep, NIGHT.d, .3), e * .6); ctx.globalAlpha = lerp(1, .8, e); ctx.beginPath(); ctx.roundRect(bx0, by - bh / 2, bx1 - bx0, bh, lerp(6, 1.5, e)); ctx.fill(); ctx.globalAlpha = 1;
      const sx = nbScan(t);
      if (sx > 230 && sx < 1700) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.lin(ctx, sx - 110, 0, sx + 110, 0, [[0, rgba(CYAN.body, 0)], [.5, rgba(CYAN.body, .12)], [1, rgba(CYAN.body, 0)]]); ctx.fillRect(sx - 110, 420, 220, GY - 420); ctx.fillStyle = rgba(CYAN.core, .7); ctx.fillRect(sx - 1, GY - 2, 2, 4); ctx.restore(); }
      for (let i = 0; i < 7; i++) {
        const ri = expoOut(span(t, s.a + .3 + i * .06, s.a + 1.05 + i * .06)); if (ri <= 0) continue; const x = NX(i), h = NHT(i), np = i === NOPHONE;
        ctx.save(); ctx.beginPath(); ctx.rect(-W, -H, W * 3, GY + H); ctx.clip(); ctx.translate(0, (1 - ri) * h * 1.05);
        const lit = np ? 0 : clamp((sx - x) / 90), cu = np ? 0 : span(t, tGot - .55 + i * .07, tGot + .45 + i * .07);
        person(ctx, x, GY, h, { pose: np ? 'stand' : 'hold', dir: NDIR(i), long: i % 3 === 1, look: np ? .02 : .05 + .03 * Math.sin(t * .8 + i), light: 1, armR: np ? [.15, .08] : HOLD,
          rim: np ? mixHex(P.night1, P.blue0, .3) : mixHex(P.blue0, CYAN.body, .5 * lit), back: np ? .9 : 0 });
        if (!np) { if (i !== NB || t < t313 - .35) { const [px, py] = nPhone(i); K.miniPhone(ctx, px, py, 34, t, { lit: .2 + .8 * lit + .4 * span(cu, .5, .7) * (1 - span(cu, .7, 1)), coin: 0 });
          if (cu > 0 && cu < .78) { const f = span(cu, 0, .52), yy = lerp(py - 330, py - 4, f * f), sc = 1 - .6 * span(cu, .55, .78); B1.lightCoin(ctx, px, yy, 12 * sc, t, clamp(cu * 6) * (1 - span(cu, .6, .78)));
            if (cu > .5) halo(ctx, px, py, 40, .5 * Math.sin(Math.PI * span(cu, .5, .78)), rgba(GOLD.lit, 1), GOLD.core); } } }
        else { const g = span(t, tNoPh - .1, tNoPh + .4), [hx, hy] = B1.handPos(x, GY, h, NDIR(i), [.15, .08]); if (g > 0) { ctx.save(); ctx.strokeStyle = rgba(STEEL.lit, .7 * g); ctx.lineWidth = 2; ctx.setLineDash([5, 5]); ctx.lineDashOffset = -t * 6; ctx.beginPath(); ctx.roundRect(hx + 8, hy - 44, 18, 34, 4); ctx.stroke(); ctx.restore(); } }
        ctx.restore();
      }
      caps(ctx, 'NO PHONE, NO MONEY', 960, 834, span(t, tNothing - .3, tNothing + .3), { size: 30, col: P.cream, align: 'center', spacing: .24 });
    } };

  // ================================================================ S8 the phone's record strip unrolls into the machine
  // the neighbour's phone rises on an arc (up over the heads first, then down into the close-up): it never passes in front of a head
  const bigPhone = (t) => { const e = sineIO(span(t, t313 - .35, t313 + .65)), [nx, ny] = nPhone(NB), cx = nx - 40, cy = ny - 520, q = 1 - e;
    return [q * q * nx + 2 * q * e * cx + e * e * BIGP[0], q * q * ny + 2 * q * e * cy + e * e * BIGP[1], Math.exp(lerp(Math.log(34), Math.log(BIGP[2]), e)), e]; };
  // conveyor time: runs with t, then slows to a stop while the strip bends into its hang (S9: bend = sineIO over t314 - .3 … t314 + .7)
  const convT = (t) => { const b0 = t314 - .3, b1 = t314 + .7; if (t <= b0) return t; const u = span(t, b0, b1); return b0 + (b1 - b0) * (u / 2 + Math.sin(Math.PI * u) / (2 * Math.PI)); };
  const stripLen = (t) => (STRIP.x1 - STRIP.x0) * sineIO(span(t, tRead - .9, tRecords + .35));
  const stripDraw = (ctx, t, a, bend = 0) => {   // the strip: a ribbon of records (no names), from the phone toward the machine; bend 0..1 → it hangs (3.14)
    const L = stripLen(t); if (L <= 2 || a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
    const P0 = K.lerpPt([STRIP.x0, STRIP.y], [LOCK0[0] + 40, LOCK0[1] + 4], bend), P2 = K.lerpPt([STRIP.x0 + L, STRIP.y], [HAND0[0] - 52, HAND0[1] - 10], bend), C = K.lerpPt([(P0[0] + P2[0]) / 2, STRIP.y], [960, 720], bend);
    const pt = (s) => [(1 - s) ** 2 * P0[0] + 2 * (1 - s) * s * C[0] + s * s * P2[0], (1 - s) ** 2 * P0[1] + 2 * (1 - s) * s * C[1] + s * s * P2[1]], hh = lerp(STRIP.h, 40, bend);
    ctx.lineCap = 'butt'; ctx.strokeStyle = rgba(CYAN.deep, .55); ctx.lineWidth = hh; ctx.beginPath(); for (let i = 0; i <= 40; i++) { const p = pt(i / 40); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.stroke();
    ctx.strokeStyle = rgba(CYAN.body, .5); ctx.lineWidth = 1.5; for (const sd of [-1, 1]) { ctx.beginPath(); for (let i = 0; i <= 40; i++) { const p = pt(i / 40), q = pt(Math.min(1, i / 40 + .01)), ang = Math.atan2(q[1] - p[1], q[0] - p[0]) || 0; const xx = p[0] - Math.sin(ang) * sd * hh / 2, yy = p[1] + Math.cos(ang) * sd * hh / 2; i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); }
    // the entries slide along toward the machine (straight strip) and come to rest while it bends into its hang (conveyor time tc)
    const tc = convT(t), run = tc * 70, off = run % 190, Lc = Math.hypot(P2[0] - P0[0], P2[1] - P0[1]) || 1, n = RECS.length;
    for (let k = -1; k < 9; k++) { const d = k * 190 + off + 30; if (d < 4 || d > Lc - 150) continue; const s0 = d / Lc, p = pt(s0), q = pt(Math.min(1, s0 + .02)), ang = Math.atan2(q[1] - p[1], q[0] - p[0]);
      ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(ang); caps(ctx, RECS[(((k - Math.floor(run / 190)) % n) + n) % n], 0, 6, 1, { size: 15, col: CYAN.core, spacing: .14 }); ctx.restore(); }
    ctx.restore();
  };
  const S8 = { id: '3.13', out: B1.handOver({ lead: .3, dur: .6 }),
    draw(ctx, t, s) {
      B1.ground(ctx, t, { glow: [1000, 500, 1000, .3], stars: 50 });
      const [px, py, ph, e] = bigPhone(t), pw = ph * .5, mu = sineIO(span(t, s.a + .2, s.a + .9)), read = span(t, tRead - .4, tRecords + .5);
      if (mu > 0) K.machine(ctx, MACH[0], MACH[1], MACH[2] * mu, t, { a: clamp(mu * 2), think: read });
      stripDraw(ctx, t, 1);
      const scr = phoneBody(ctx, px, py, pw, ph, t, { lit: 1 });
      if (e > .3) { const a = span(e, .3, .85), q = ph / BIGP[2], sw = scr[2] / q, sh = scr[3] / q;   // the screen's content is laid out at full size and scales with the phone
        ctx.save(); ctx.beginPath(); ctx.rect(...scr); ctx.clip(); ctx.translate(scr[0], scr[1]); ctx.scale(q, q);
        caps(ctx, 'RECORDS', 22, 44, a, { size: 13, col: INK.sub, spacing: .2 });
        ctx.beginPath(); ctx.rect(0, 58, sw, sh - 66); ctx.clip();   // the list scrolls under the RECORDS header
        const sc = (t * 26) % 40; for (let k = 0; k < 12; k++) { const yy = 84 + k * 40 - sc; if (yy < 40 || yy > sh + 20) continue; const ea = a * clamp((yy - 58) / 30); ctx.fillStyle = rgba(CYAN.body, .16 * ea); ctx.fillRect(16, yy - 22, sw - 32, 30); caps(ctx, RECS[(k + Math.floor(t * 26 / 40)) % RECS.length], 26, yy, ea, { size: 15, col: CYAN.core, spacing: .12 }); }
        ctx.restore(); }
      caps(ctx, 'PHONE RECORDS', 1040, 430, span(t, tRecords - .35, tRecords + .2), { size: 22, col: CYAN.body, align: 'center', spacing: .24 });
    } };

  // ================================================================ S9 Who should hold data like that? (the strip hangs between a lock and an open hand)
  const S9 = { id: '3.14',
    out: B1.handOver({ lead: .35, dur: .8 }),
    draw(ctx, t, s) {
      B1.ground(ctx, t, { glow: [960, 520, 1000, .3], stars: 50 });
      const bend = sineIO(span(t, s.a - .3, s.a + .7)), la = sineIO(span(t, s.a - .1, s.a + .6));
      stripDraw(ctx, t, 1, bend);
      B1.padlock(ctx, LOCK0[0], LOCK0[1], LOCK0[2], t, { a: la, glow: .5 });
      B1.openHand(ctx, HAND0[0] + 70, HAND0[1] + 6, 66, Math.PI + .25, t, { a: la, flip: -1 });
      B1.sayLine(ctx, t, [['Who', tWho], ['should', tShould], ['hold', tHold, .95], ['data', tData], ['like', tLike], ['that?', tThat]], 960, 300, 80, { align: 'center', out: sineIO(span(t, t315 - .5, t315 - .1)) });
    } };

  // ================================================================ S10 SCENARIO 2050: the assembly under the lamp, the server house in Lomé
  const lockFly = (t) => { const e = sineIO(span(t, t315 - .3, t315 + .75)); return [lerp(LOCK0[0], HLOCK[0], e), lerp(LOCK0[1], HLOCK[1], e) - 120 * Math.sin(Math.PI * e), lerp(LOCK0[2], HLOCK[2], e), e]; };
  const dawnSky = (ctx, t, k = 1) => {
    ctx.fillStyle = K.lin(ctx, 0, -200, 0, 900, [[0, P.night0], [.4, mixHex(P.ind1, DAWN.a, .6 * k)], [.75, mixHex(NIGHT.edge, DAWN.b, .8 * k)], [1, mixHex(DAWN.c, DAWN.glow, .5 * k)]]); ctx.fillRect(-W, -H, W * 3, H * 3);
    B1.stars(ctx, 19, 70, t, [0, 0, W, H * .5], .35);
    ctx.fillStyle = K.lin(ctx, 0, 640, 0, 800, [[0, mixHex(NIGHT.d, DAWN.c, .35 * k)], [1, NIGHT.b]]); ctx.beginPath(); ctx.moveTo(-300, 800); ctx.lineTo(-300, 700); ctx.quadraticCurveTo(400, 610, 900, 690); ctx.quadraticCurveTo(1350, 630, 1700, 670); ctx.quadraticCurveTo(1900, 640, 2250, 700); ctx.lineTo(2250, 800); ctx.fill();
    ctx.fillStyle = K.lin(ctx, 0, 785, 0, 1100, [[0, mixHex(NIGHT.c, SUN.deep, .22 * k)], [.3, NIGHT.b], [1, P.night0]]); ctx.fillRect(-W, 785, W * 3, H);
  };
  const S10 = { id: '3.15', out: { k: 'portal', lead: .45, dur: 1.2, ease: sineIO, fadeFrom: 0, fadeTo: .3, radius: 4, win: HWIN },
    draw(ctx, t, s) {
      dawnSky(ctx, t, 1);
      ctx.save(); B1.push(ctx, t, s.a, s.b + 1, { amt: .025, fx: 960, fy: 640 });
      const lift = sineIO(span(t, tWrite - .3, tWrite + .8)), lamp = sineIO(span(t, s.a - .2, s.a + .8));
      B1.lampPost(ctx, 600, 792, 330, t, { lit: lamp });
      K.crowd(ctx, t, { x0: 250, x1: 900, y: 800, h: 132, n: 11, lift, rim: SUN.hot, seed: 31 });
      const hs = B1.serverHouse(ctx, HOUSE.x, HOUSE.yb, HOUSE.w, HOUSE.h, t, { lit: 1, lock: false });
      caps(ctx, 'LOMÉ', HOUSE.x + HOUSE.w / 2, HOUSE.yb - HOUSE.h - 34, span(t, s.a + .5, s.a + 1.1), { size: 20, col: P.cream, align: 'center', spacing: .3 });
      // the people's data flows into their own server (it stays in the country)
      const df = span(t, tStays - .6, tStays + .2); if (df > 0) { const a = [760, 640], b = [hs.win[0] + 10, hs.win[1] + hs.win[3] * .5], c = [1010, 520];
        ctx.save(); ctx.strokeStyle = rgba(CYAN.body, .4 * df); ctx.lineWidth = 2; ctx.setLineDash([8, 8]); ctx.lineDashOffset = -t * 30; ctx.beginPath(); ctx.moveTo(...a); ctx.quadraticCurveTo(...c, ...b); ctx.stroke(); ctx.setLineDash([]);
        for (let k = 0; k < 4; k++) { const p = (t * .45 + k / 4) % 1, x = (1 - p) ** 2 * a[0] + 2 * (1 - p) * p * c[0] + p * p * b[0], y = (1 - p) ** 2 * a[1] + 2 * (1 - p) * p * c[1] + p * p * b[1]; halo(ctx, x, y, 14, .6 * df, rgba(CYAN.body, 1), CYAN.core); } ctx.restore(); }
      ctx.restore();
      const [lx, ly, ls, le] = lockFly(t), glow = .5 + .6 * Math.sin(Math.PI * span(t, tOwn - .2, tOwn + .7));
      ctx.save(); if (le >= 1) B1.zoomAt(ctx, 1 + .025 * sineIO(span(t, s.a, s.b + 1)), 960 + K.drift(t, 5, 1), 640 + K.drift(t, 3, 3)); B1.padlock(ctx, lx, ly, ls, t, { glow }); ctx.restore();
      caps(ctx, 'OUR DATA, OUR RULES', 960, 236, span(t, tRules - .15, tRules + .4), { size: 32, col: GOLD.lit, align: 'center', spacing: .26 });
    } };

  // ================================================================ S11 the server's screen: the live counter (its zero) and families counted one by one
  const scanY = (t) => lerp(270, 760, span(t, t316 + .2, tLive + .3));
  const S11 = { id: '3.16',
    out: { k: 'fn', lead: .45, dur: 1.25, fn: (ctx, u, dA, dB, t) => {   // the zero grows into the leitbild ring (S12 draws the ring under A)
      dB(ctx); const a = 1 - sineIO(span(u, .12, .62)); if (a <= .003) return; const e = sineIO(u), g = Math.exp(lerp(0, Math.log(VIL.R / ZERO[2]), e)), to = K.viewPt(leitCam(t), .15, VIL.rx, VIL.ry), pos = K.lerpPt([ZERO[0], ZERO[1]], [to[0], to[1]], e);
      ctx.save(); ctx.globalAlpha = a; ctx.translate(pos[0], pos[1]); ctx.scale(g, g); ctx.translate(-ZERO[0], -ZERO[1]); dA(ctx); ctx.restore(); } },
    draw(ctx, t, s) {
      ctx.fillStyle = K.lin(ctx, 0, 0, 0, H, [[0, '#06112b'], [1, '#0a1d3d']]); ctx.fillRect(-W, -H, W * 3, H * 3);
      ctx.strokeStyle = rgba(CYAN.body, .05); ctx.lineWidth = 1; for (let x = 0; x <= W; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); } for (let y = 0; y <= H; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
      ctx.save(); B1.push(ctx, t, s.a, s.b + 1, { amt: .02, fx: 960, fy: 520 });
      K.outline(ctx, 'togo', PJ2, { fill: rgba(CYAN.deep, .22), stroke: rgba(CYAN.body, .7), lw: 2 });
      const sy = scanY(t);
      FAM.forEach(([x, y], i) => { const d = sy - y, c = clamp(d / 40), ring = d > 0 && d < 70 ? Math.sin(Math.PI * d / 70) : 0;
        ctx.fillStyle = c > 0 ? mixHex(CYAN.body, GOLD.lit, c) : rgba(STEEL.lit, .5); ctx.beginPath(); ctx.arc(x, y, 4.2, 0, 7); ctx.fill();
        if (ring > 0) { ctx.strokeStyle = rgba(CYAN.core, .8 * ring); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, y, 6 + 8 * ring, 0, 7); ctx.stroke(); } });
      if (sy > 270 && sy < 760) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.lin(ctx, 0, sy - 30, 0, sy + 4, [[0, rgba(CYAN.body, 0)], [1, rgba(CYAN.body, .22)]]); ctx.fillRect(380, sy - 30, 440, 34); ctx.fillStyle = rgba(CYAN.core, .7); ctx.fillRect(380, sy, 440, 1.5); ctx.restore(); }
      caps(ctx, 'TOGO', 600, 812, 1, { size: 17, col: CYAN.body, align: 'center', spacing: .3 });
      ctx.restore();
      // the counter: its zero (a ring squeezed into the serif 0, as in the hook), the label, LIVE
      K.ring(ctx, ZERO[0], ZERO[1], ZERO[2], ZR, t, { sx: .74, rays: 0, inner: '#0a1838' });
      caps(ctx, 'PEOPLE IN EXTREME POVERTY', ZERO[0], 640, 1, { size: 22, col: P.cream, align: 'center', spacing: .22 });
      const lv = .5 + .5 * Math.sin(t * 4); halo(ctx, ZERO[0] - 46, 680, 16, .5 * lv, rgba(GOLD.lit, 1), GOLD.core); ctx.fillStyle = mixHex(GOLD.shade, GOLD.core, lv); ctx.beginPath(); ctx.arc(ZERO[0] - 46, 680, 6, 0, 7); ctx.fill();
      caps(ctx, 'LIVE', ZERO[0] - 30, 688, 1, { size: 20, col: GOLD.lit, spacing: .3 });
    } };

  // ================================================================ S12 LEITBILD visit 2: the ring over the village street, the counter falls inside it
  const leitCam = (t) => ({ x: K.drift(t, 6, 1), y: K.drift(t, 3, 4), z: 1 + .03 * sineIO(span(t, t317 - .5, t318 + .5)), fx: VIL.rx, fy: VIL.ry + 200 });
  const ringIn = (t) => { const u = span(t, t317 - .45, t317 + .8), e = sineIO(u), c = leitCam(t), to = K.viewPt(c, .15, VIL.rx, VIL.ry), g = Math.exp(lerp(0, Math.log(VIL.R / ZERO[2]), e));
    return { x: lerp(ZERO[0], to[0], e), y: lerp(ZERO[1], to[1], e), R: ZERO[2] * g * (e < 1 ? 1 : to[2]), sx: lerp(.74, 1, e), rays: e, u }; };
  const S12 = { id: '3.17',
    out: { k: 'fn', lead: .4, dur: 1.1, fn: (ctx, u, dA, dB, t) => {   // the ring shrinks into the empty coin socket (S13), the village fades behind it
      dB(ctx); const aA = 1 - sineIO(span(u, .1, .75)), e = sineIO(u), c = leitCam(t), to = K.viewPt(c, .15, VIL.rx, VIL.ry);
      if (aA > .003) { ctx.save(); ctx.globalAlpha = aA; dA(ctx); ctx.restore(); }
      const x = lerp(to[0], SOCK[0], e), y = lerp(to[1], SOCK[1], e), R = Math.exp(lerp(Math.log(VIL.R * to[2]), Math.log(SOCK[2]), e));
      if (e < 1) { ctx.save(); ctx.globalAlpha = 1 - span(u, .7, 1); ringLeit(ctx, t, c, x, y, R, R * VIL.r / VIL.R, { rays: 1 - e, inner: mixHex(P.ind1, DAWN.b, .33 * (1 - e)), rg: aA }, aA); ctx.restore(); }
      emptySocket(ctx, x, y, R, t, { a: span(u, .45, 1) });
    } },
    draw(ctx, t, s) {
      const c = leitCam(t), dawn = .55;
      K.village(ctx, t, { cam: c, dawn, ring: 1, ringA: 0, crowd: 1, lift: .85, you: { look: .6 } });
      const ri = ringIn(t), outing = t > t318 - .4;
      if (!outing) { const to = K.viewPt(c, .15, VIL.rx, VIL.ry); ringLeit(ctx, t, c, ri.x, ri.y, ri.u < 1 ? ri.R : VIL.R * to[2], (ri.u < 1 ? ri.R : VIL.R * to[2]) * VIL.r / VIL.R, { sx: ri.sx, rays: ri.rays, inner: mixHex(P.ind1, DAWN.b, dawn * .6) }, 1); }
      // the counter inside the ring: the number you watched fall (a fast replay, 811,000,000 → 0)
      const to = K.viewPt(c, .15, VIL.rx, VIL.ry), p = sineIO(span(t, tNumber - .1, tFall + .4)), v = p < 1 ? Math.exp(lerp(Math.log(811e6 + 1), 0, p)) - 1 : 0;
      const ca = span(t, tNumber - .3, tNumber + .1) * (1 - span(t, t318 - .5, t318 - .2));
      if (ca > 0) K.digits(ctx, Math.round(v), to[0], to[1] + 26, 64, { align: 'center', a: ca, glow: .25 });
    } };

  // ================================================================ S13 TODAY: FOUND ≠ PAID (a found dot, an empty coin socket)
  const S13 = { id: '3.18', out: B1.handOver({ lead: .2, dur: .4 }),
    draw(ctx, t, s) {
      B1.ground(ctx, t, { glow: [1100, 560, 1000, .32], stars: 60 });
      if (foundPaid(ctx, t, s, 0)) emptySocket(ctx, SOCK[0], SOCK[1], SOCK[2], t);   // S12's carrier hands the socket over exactly at its end
    } };
  function foundPaid(ctx, t, s, out) {
    const fa = span(t, tFinding - .2, tFinding + .4) * (1 - out), sk = t >= t318 - .4 + 1.1;   // the end of S12's carrier (lead .4, dur 1.1): from here S13 draws the socket itself
    if (fa > 0) { B1.scanRing(ctx, FOUND[0], FOUND[1], 34, t, { a: fa, dot: 1, lw: 3.5 }); halo(ctx, FOUND[0], FOUND[1], 60, .3 * fa, rgba(CYAN.body, 1), CYAN.core); }
    caps(ctx, 'FOUND', FOUND[0], 656, fa, { size: 26, col: CYAN.body, align: 'center', spacing: .26 });
    T(ctx, '≠', 1090, 668, { size: 64, serif: true, col: P.cream, align: 'center', a: span(t, tIsnt - .1, tIsnt + .3) * (1 - out) });
    caps(ctx, 'PAID', SOCK[0], 656, span(t, tPaying - .1, tPaying + .4) * (1 - out), { size: 26, col: GOLD.lit, align: 'center', spacing: .26 });
    return sk;
  }

  // ================================================================ S14 the money lines: ALL FOREIGN AID (thin), one far thicker without a label · 3.20 ? → MR 1
  const S14 = { id: '3.19', out: { k: 'cut' },
    draw(ctx, t, s) {
      B1.ground(ctx, t, { glow: [1100, 560, 1000, .32], stars: 60 });
      const out = sineIO(span(t, s.a + .05, s.a + .5)); if (out < 1) foundPaid(ctx, t, s, out);
      const thick = span(t, tStream - .25, tStream + 1.35), thin = span(t, tAid - .45, tAid + .85);
      K.streams(ctx, t, { x0: MR1_LINE.x0, x1: MR1_LINE.x1, y: MR1_LINE.y, lines: [{ w: MR1_LINE.thin, dy: MR1_LINE.thinDy, label: 'ALL FOREIGN AID', u: thin, mute: false }, { w: MR1_LINE.thick, dy: 0, u: thick }] });
      emptySocket(ctx, SOCK[0], SOCK[1], SOCK[2], t, { fill: sineIO(span(t, tStream + .9, tStream + 1.6)) });
      caps(ctx, 'POORER COUNTRIES', SOCK[0], 656, span(t, tPoorer - .1, tPoorer + .4), { size: 20, col: P.cream, align: 'center', spacing: .22 });
      // the thick line's label slot stays empty: no government sends it → So who does? (a ? pulses in the slot)
      const sl = span(t, tNoGov - .1, tNoGov + .4), sy = MR1_LINE.y - MR1_LINE.thick / 2 - 18, q = span(t, tWhoDoes - .1, tWhoDoes + .3);
      if (sl > 0) { ctx.save(); ctx.globalAlpha *= sl; ctx.strokeStyle = rgba(P.cream, .55); ctx.lineWidth = 2; ctx.setLineDash([8, 7]); ctx.lineDashOffset = -t * 8; ctx.beginPath(); ctx.roundRect(MR1_LINE.x0 + 4, sy - 30, 250, 42, 6); ctx.stroke(); ctx.restore(); }
      if (q > 0) { const pz = 1 + .1 * Math.sin(Math.PI * span(t, tWhoDoes + .3, tWhoDoes + 1.0)); ctx.save(); ctx.translate(MR1_LINE.x0 + 129, sy - 9); ctx.scale(pz, pz); big(ctx, [['?', .95]], 0, 16, 44, q, { align: 'center' }); ctx.restore(); }
    } };

  return [S1, S2, S3, S4, C1, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14].filter(Boolean);
}
