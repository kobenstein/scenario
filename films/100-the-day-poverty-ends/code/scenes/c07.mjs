// Film 100 · c07 (7.01–7.09, builder B2) · chapter 4 LADDER continued: not with a floor alone · growth alone too slow · the floor feeds the climb
// S1 '7.01' after the MR 2 HARD CUT: the SAME plank (y 760, x 360–1560) with the figure on it, the ladder gone: NOT WITH A FLOOR ALONE ·
//    7.02 FLOOR ≠ LADDER (the plank slides left, a ladder grows on the right) · 7.03 the ladder alone, too short for the 2050 line high above
//                                                                   carrier: the 2050 line comes down and becomes the chart's 3 % GOAL line →
// S2 '7.04' WORLD BANK BEST CASE: growth 2× → the line only nears the 3 % goal by 2050 (schematic, PPP report 2026)
//                                                                   carrier: the goal line solidifies into the floor plank →
// S3 '7.05' WOW: plank + ladder together, coins from the people on the plank climb the rungs, every rung lights: ×2.5 (the Kenya loop)
//                                                                   carrier: the rungs stretch into the rows of a screen wall →
// S4 '7.06' SCENARIO · 2050: an engineering room at night, the screen wall, upright engineers · 7.07 the cyan disc on the wall listens,
//    SWAHILI · YORUBA float in                                      carrier: PORTAL into the disc's screen →
// S5 '7.08' a field at dawn: a farmer sends a voice note (gold waveform) to the disc; a shopkeeper under an awning asks too; the disc answers
//                                                                   carrier: the farmer's waveform flattens into a flat bar at zero →
// S6 '7.09' TODAY · 2026: A HOPE, NOT A PROMISE · KENYA, 640 SMALL BUSINESSES, A.I. MENTOR: NO GAIN ON AVERAGE (a flat bar at zero) ·
//    FARMER TRIAL IN 600 KENYAN VILLAGES: RESULTS DUE 2027        hand-over to c08: the zero line (y 700, x 360–1560) becomes the plank
import * as K from '../lib/f100_kit.mjs';
import * as B from '../lib/f100_b2.mjs';
import { createCanvas } from '@napi-rs/canvas';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, bump, big, caps, measure, rise, halo, lin, GOLD, STEEL, AMBER, INK, CYAN, SUN, NIGHT, DAWN } = K;

export const C07_ZERO = { x0: 360, x1: 1560, y: 700 };   // 7.09's zero line = 8.01's plank
const PL = { x0: 360, x1: 1560, y: 760 };                 // the MR 2 plank (B1's 6.14 → B2's 7.01)
const FIG = { x: 860, h: 236 };                           // the figure on the plank (keep equal to 6.14's)
const rungsOf = (x, yb, yt, n, w = 150) => Array.from({ length: n }, (_, i) => { const yy = lerp(yb, yt, (i + .6) / (n + .2)); return [x - w / 2 * (1 - .08 * i / n), x + w / 2 * (1 - .08 * i / n), yy]; });

export default async function c07(Tm, R) {
  const G = B.finder(Tm), GE = B.finderE(Tm);
  const MR2 = (() => { try { return Tm.MR(2); } catch { return R['7.01'] - 1.4; } })();

  // ================================================================ S1 the plank alone → FLOOR ≠ LADDER → the ladder alone, too short
  const r2 = R['7.02'], r3 = R['7.03'];
  const L2050 = { x0: 600, x1: 1320, y: 210 };
  const S1 = { id: '7.01', pre: R['7.01'] - MR2, out: B.handOver({ lead: .25, dur: .75 }),
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [960, 600, 1000, .42] });
      B.push(ctx, t, s, { amt: .03, fy: 620 });
      const k2 = sineIO(span(t, s.w('a floor is') - .25, s.w('a floor is') + .75)), k3 = sineIO(span(t, r3 - .15, r3 + .85));
      // the plank (and the figure on it): at the cut exactly 6.14's plank; 7.02 slides it left; 7.03 it leaves the frame
      const x0 = lerp(PL.x0, 200, k2) - 760 * k3, x1 = lerp(PL.x1, 860, k2) - 760 * k3, pa = 1 - span(k3, .4, 1);
      if (pa > 0) {
        K.plank(ctx, x0, x1, PL.y, t, { u: 1, a: pa, label: k2 > .3 ? 'FLOOR' : '' });
        const fx = lerp(FIG.x, 560, k2) - 760 * k3, down = sineIO(span(t, s.a + .15, s.a + 1.3));   // the reaching arm comes down after the cut
        ctx.save(); ctx.globalAlpha *= pa; B.pool(ctx, fx, PL.y, 220, .7);
        K.person(ctx, fx, PL.y, FIG.h, { pose: 'stand', dir: 1, long: true, look: lerp(.85, .25, down), light: 1, rim: GOLD.lit, armR: [lerp(2.5, .22, down), lerp(2.62, .1, down)] }); ctx.restore();
      }
      // 7.01 NOT WITH A FLOOR ALONE (sinks away for 7.02)
      const o1 = 1 - span(t, r2 - .2, r2 + .3), t1 = R['7.01'];
      if (o1 > 0) B.sayLine(ctx, t, [['Not', t1], ['with', G('with a', t1 - .2)], ['a', G('a floor', t1 - .2)], ['floor', G('floor alone', t1 - .2)], ['alone.', G('alone', t1 - .2), .95]], W / 2, 360, 92, { align: 'center', out: o1 });
      // 7.02 FLOOR ≠ LADDER
      const ne = span(t, s.w('is not') - .1, s.w('is not') + .4) * (1 - span(t, r3 - .1, r3 + .4));
      if (ne > 0) big(ctx, [['≠', .3]], 1078, 640, 170, ne, { align: 'center' });
      const tl = s.w('a ladder'), lu = span(t, tl - .35, tl + .9);
      const lx = lerp(1380, 960, k3), ytop = lerp(430, 400, k3);
      if (lu > 0) {
        const rr = K.ladder(ctx, lx, PL.y, ytop, t, { u: lu, n: 5, w: 150 });
        caps(ctx, k3 > .5 ? 'GROWTH ALONE' : 'LADDER', lx, PL.y + 44, span(lu, .4, 1), { size: 22, col: k3 > .5 ? STEEL.lit : P.cream, align: 'center', spacing: .24 });
        ctx.save(); ctx.globalAlpha *= .5; ctx.fillStyle = rgba(P.night0, .6); ctx.beginPath(); ctx.ellipse(lx, PL.y + 4, 110, 8, 0, 0, 7); ctx.fill(); ctx.restore();
      }
      // 7.03 the 2050 line high above: the ladder is too short (the gap breathes)
      const gu = sineIO(span(t, s.w('get there') - .2, s.w('in time') + .5));
      if (gu > 0) {
        ctx.save(); ctx.setLineDash([16, 12]); ctx.lineDashOffset = -t * 12; ctx.strokeStyle = rgba(GOLD.lit, .9); ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(L2050.x0, L2050.y); ctx.lineTo(lerp(L2050.x0, L2050.x1, gu), L2050.y); ctx.stroke(); ctx.restore();
        K.pin(ctx, L2050.x1, L2050.y, t, { u: span(gu, .7, 1), r: 10, col: GOLD.lit });
        caps(ctx, '2050', L2050.x1 + 26, L2050.y + 9, span(gu, .7, 1), { size: 26, col: GOLD.lit, spacing: .2 });
        const gap = span(t, s.w('in time') + .1, s.w('in time') + .7);
        if (gap > 0) { const yb = ytop - 20, ya = L2050.y + 24, br = .55 + .45 * Math.sin(t * 3.1);
          ctx.save(); ctx.globalAlpha *= gap * br; ctx.strokeStyle = rgba(P.cream, .7); ctx.lineWidth = 2; ctx.setLineDash([6, 8]); ctx.beginPath(); ctx.moveTo(lx, yb); ctx.lineTo(lx, ya); ctx.stroke(); ctx.setLineDash([]);
          ctx.beginPath(); ctx.moveTo(lx - 10, ya + 12); ctx.lineTo(lx, ya); ctx.lineTo(lx + 10, ya + 12); ctx.stroke(); ctx.restore(); }
      }
    } };

  // ================================================================ S2 WORLD BANK BEST CASE: only close to the 3 % goal by 2050
  const CH = { x0: 420, x1: 1500, y0: 720, yTop: 400 };
  const Y = (pc) => CH.y0 - (CH.y0 - CH.yTop) * pc / 10, GOALY = Y(3);
  const pov = (p) => 3 + 7 * Math.exp(-2.86 * p) - .02 * Math.sin(p * 9) * (1 - p);
  const S2 = { id: '7.04', out: B.handOver({ lead: .2, dur: .7 }),
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [900, 560, 1000, .4] });
      B.push(ctx, t, s, { amt: .025, fx: 900, fy: 560 });
      // the 2050 line of S1 comes down and becomes the 3 % GOAL line (dashed, a plank outline 4 px thin: it becomes the floor in S3)
      const m = sineIO(span(t, s.a - .15, s.a + .95)), gx0 = lerp(L2050.x0, CH.x0, m), gx1 = lerp(L2050.x1, CH.x1, m), gy = lerp(L2050.y, GOALY, m);
      K.plank(ctx, gx0, gx1, gy - 2, t, { u: 1, dashed: 1, th: 4 });
      K.pin(ctx, gx1, gy, t, { u: 1 - span(m, 0, .5), r: 10, col: GOLD.lit });
      caps(ctx, '2050', L2050.x1 + 26, L2050.y + 9, 1 - span(m, 0, .3), { size: 26, col: GOLD.lit, spacing: .2 });
      caps(ctx, '3 % GOAL', CH.x0 - 22, GOALY + 8, span(m, .6, 1), { size: 20, col: GOLD.lit, align: 'right', spacing: .16 });
      // the time axis 2026 … 2050 (0 % line)
      K.timeStrip(ctx, t, { x0: CH.x0, x1: CH.x1, y: CH.y0, y0: 2026, y1: 2050, every: 4, u: span(t, s.a + .3, s.a + 1.3) });
      caps(ctx, '0 %', CH.x0 - 22, CH.y0 + 7, span(t, s.a + .5, s.a + 1.2), { size: 18, col: INK.sub, align: 'right' });
      // titles: Growth doubled · WORLD BANK BEST CASE …
      big(ctx, [['Growth', 0], [' doubled', .95]], CH.x0, 262, 92, span(t, s.w('growth doubled') - .1, s.w('growth doubled') + .5));
      caps(ctx, 'WORLD BANK BEST CASE: GROWTH 2× THE LAST 25 YEARS', CH.x0 + 4, 312, span(t, s.w('the World Bank') - .1, s.w('the World Bank') + .6), { size: 22, col: STEEL.lit, spacing: .16 });
      // the line: from TODAY ≈ 1 IN 10 down towards the goal, only near it at 2050
      const st = span(t, s.a + .7, s.a + 1.4);
      if (st > 0) { K.pin(ctx, CH.x0, Y(pov(0)), t, { u: st, r: 10, col: P.cream }); caps(ctx, 'TODAY ≈ 1 IN 10', CH.x0 + 24, Y(pov(0)) - 18, st, { size: 19, col: P.cream, spacing: .16 }); }
      const dl = sineIO(span(t, s.w('extreme poverty') - .4, s.we('twenty fifty') + .1));
      if (dl > 0) {
        ctx.save(); ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath();
        for (let i = 0; i <= 120 * dl; i++) { const p = i / 120, x = lerp(CH.x0, CH.x1, p), y = Y(pov(p)); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore();
        const p = dl, ex = lerp(CH.x0, CH.x1, p), ey = Y(pov(p)); halo(ctx, ex, ey, 40, .5, rgba(GOLD.lit, 1), GOLD.core);
        if (dl > .985) { const gap = bump(t, s.we('twenty fifty'), 1.6) * .5 + .5; ctx.save(); ctx.globalAlpha *= gap; ctx.strokeStyle = rgba(P.cream, .8); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(ex + 16, ey); ctx.lineTo(ex + 16, GOALY); ctx.stroke(); ctx.restore(); }
      }
      const oc = span(t, s.w('only get close') - .1, s.w('only get close') + .5);
      big(ctx, [['Only close', .9]], CH.x1, 520, 66, oc, { align: 'right' });
      caps(ctx, 'TO THE 3% GOAL BY 2050', CH.x1, 556, span(t, s.w('only get close') + .1, s.w('only get close') + .7), { size: 20, col: GOLD.lit, align: 'right', spacing: .18 });
      caps(ctx, 'SOURCE: WORLD BANK, POVERTY, PROSPERITY AND PLANET REPORT 2026 · LINE SCHEMATIC', CH.x0, 812, span(t, s.w('the World Bank'), s.w('the World Bank') + .8), { size: 16, col: INK.sub, spacing: .14 });
    } };

  // ================================================================ S3 WOW: the floor feeds the climb
  const LX = 1080, LYT = 196, NR = 7, RUNGS = rungsOf(LX, PL.y, LYT, NR, 160);
  const S3 = { id: '7.05',
    out: { k: 'fn', lead: .5, dur: 2.2, fn: (ctx, u, dA, dB, t) => {   // three rungs travel to the rows of the screen wall and open into them (S4)
      const e = sineIO(span(u, .05, .5)), z = 1 + .4 * sineIO(span(u, 0, .6)), fx = LX, fy = 470, k2 = sineIO(span(u, .45, 1)), rows = WALL.rects();   // rungs land, THEN the rows open
      ctx.fillStyle = P.night0; ctx.fillRect(-W, -H, W * 3, H * 3);
      ctx.save(); ctx.globalAlpha = 1 - span(u, .1, .5); ctx.translate(fx, fy); ctx.scale(z, z); ctx.translate(-fx, -fy); dA(ctx); ctx.restore();
      const lines = [2, 3, 4].map((ri, j) => { const [xa, xb, y] = RUNGS[ri], [rx0, rx1, ry] = rows[2 - j];
        return [lerp(fx + (xa - fx) * z, rx0, e), lerp(fx + (xb - fx) * z, rx1, e), lerp(fy + (y - fy) * z, ry, e)]; });
      const hh = lerp(4, 620, k2), ox = (x) => lerp(x, x < W / 2 ? -240 : W + 240, k2);
      ctx.save(); ctx.beginPath(); lines.forEach(([x0, x1, y]) => ctx.rect(ox(x0), y - hh, ox(x1) - ox(x0), 2 * hh)); ctx.clip(); dB(ctx); ctx.restore();
      const la = 1 - span(u, .45, .62);   // the gold edges fade as the rows open (fast bright lines across the frame read as a lurch)
      if (la > 0) lines.forEach(([x0, x1, y]) => { ctx.save(); ctx.fillStyle = rgba(GOLD.lit, .95 * la); ctx.shadowColor = rgba(GOLD.core, .8 * la); ctx.shadowBlur = 16;
        ctx.fillRect(ox(x0), y - hh - 4, ox(x1) - ox(x0), 8); if (hh > 6) ctx.fillRect(ox(x0), y + hh - 4, ox(x1) - ox(x0), 8); ctx.restore(); });
    } },
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [LX, 520, 1100, .45] });
      B.push(ctx, t, s, { amt: .04, fx: LX, fy: 420 });
      // the goal line of S2 comes down and becomes the plank of light (dashed → solid)
      const m = sineIO(span(t, s.a - .1, s.a + .85));
      K.plank(ctx, lerp(CH.x0, PL.x0, m), lerp(CH.x1, PL.x1, m), lerp(GOALY - 2, PL.y, m), t, { u: 1, dashed: 1 - m, th: lerp(4, 18, m), label: m > .9 ? 'THE FLOOR' : '' });
      // people rise onto the floor (upright, staggered)
      ctx.save(); ctx.beginPath(); ctx.rect(-W, -H, W * 3, H + PL.y); ctx.clip();
      [[470, 206, 1, 31], [590, 224, -1, 32], [720, 198, 1, 33]].forEach(([x, h, dir, seed], i) => { const e = expoOut(span(t, s.a + .55 + i * .12, s.a + 1.35 + i * .12)); if (e <= 0) return;
        K.person(ctx, x, PL.y + (1 - e) * h * 1.05, h, { pose: 'stand', dir, long: i === 1, look: .3 + .1 * Math.sin(t * .8 + i), light: 1, rim: GOLD.lit }); });
      ctx.restore();
      // the ladder grows from the floor; coins from the people climb its rungs, each rung lights; ×2.5
      const gr = expoOut(span(t, s.w('feeds') - .3, s.w('the climb') + .5));
      if (gr > 0) {
        K.ladder(ctx, LX, PL.y, LYT, t, { u: gr, n: NR, w: 160 });
        const top = lerp(PL.y, LYT, expoOut(gr));
        const lit = B.coinsUp(ctx, t, { x0: 640, y: PL.y, rungs: RUNGS, t0: s.w('feeds'), n: 6, gap: .24, dur: 1.5, top });
        let yy = PL.y; for (let i = 0; i < NR; i++) { const k = RUNGS[i][2] >= top - 1 ? lit[i] ?? 0 : 0; if (k <= 0) break; yy = lerp(i ? RUNGS[i - 1][2] : PL.y, RUNGS[i][2], k); if (k < 1) break; }
        if (yy < PL.y) { ctx.save(); ctx.strokeStyle = rgba(GOLD.lit, .95); ctx.lineWidth = 9; ctx.lineCap = 'round';
          const rx = (y) => 80 * (1 - .08 * (PL.y - y) / (PL.y - LYT)); for (const sg of [-1, 1]) { ctx.beginPath(); ctx.moveTo(LX + sg * rx(PL.y), PL.y); ctx.lineTo(LX + sg * rx(yy), yy); ctx.stroke(); } ctx.restore(); }
        B.litRungs(ctx, RUNGS, lit, t, top);
        const allLit = lit.length === NR ? Math.min(...lit) : 0;
        if (allLit > 0) { halo(ctx, LX, LYT + 40, 420, .42 * allLit, rgba(GOLD.lit, 1), GOLD.core); halo(ctx, LX, (PL.y + LYT) / 2, 520, .2 * allLit, rgba(GOLD.lit, 1), GOLD.core); }
      }
      const kx = span(t, s.w('Kenyan villages') - .15, s.w('Kenyan villages') + .45);
      big(ctx, [['×2.5', 1]], 1236, 352, 132, kx);
      caps(ctx, 'KENYA: $1 SENT → ≈ $2.50 OF LOCAL ACTIVITY', 1244, 400, span(kx, .3, 1), { size: 20, col: P.cream, spacing: .14 });
      caps(ctx, 'EGGER ET AL., ECONOMETRICA 2022', 1244, 430, span(kx, .5, 1), { size: 15, col: INK.sub, spacing: .14 });
      caps(ctx, 'THE CLIMB', LX + 110, 620, span(t, s.w('the climb') - .1, s.w('the climb') + .5), { size: 20, col: STEEL.lit, spacing: .24 });
    } };

  // ================================================================ S4 SCENARIO · 2050: the engineering room · 7.07 the disc listens
  const WALL = { cols: 5, rows: 3, w: 230, h: 124, g: 22, y: 196 };
  WALL.x = W / 2 - (WALL.cols * (WALL.w + WALL.g) - WALL.g) / 2;
  WALL.rects = () => Array.from({ length: WALL.rows }, (_, j) => [WALL.x, WALL.x + WALL.cols * (WALL.w + WALL.g) - WALL.g, WALL.y + j * (WALL.h + WALL.g) + WALL.h / 2, WALL.h]);
  const DISC = { x: 960, y: WALL.y + 1.5 * (WALL.h + WALL.g) - WALL.g / 2, r: 92 };
  const ENG = [[540, 852, 300, 1, 'back'], [835, 862, 318, -1, 'back'], [1395, 852, 296, -1, 'back']];
  const S4 = { id: '7.06', pre: .1, out: { k: 'portal', lead: .6, dur: 2.0, ease: sineIO, radius: 10, win: [DISC.x - 220, DISC.y - 84, 440, 248] },
    draw(ctx, t, s) {
      // the room: a night window over the city behind the screen wall, a dark floor with the wall's cyan light
      ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, P.night0], [.55, '#0a1240'], [1, P.night0]]); ctx.fillRect(-W, -H, W * 3, H * 3);
      B.push(ctx, t, s, { amt: .035, fy: 470 });
      ctx.save(); ctx.fillStyle = lin(ctx, 0, 60, 0, 700, [[0, mixHex(P.night0, NIGHT.b, .5)], [1, mixHex(NIGHT.c, CYAN.deep, .15)]]); ctx.fillRect(60, 60, W - 120, 640);
      K.stars(ctx, 11, 40, t, [60, 60, W - 120, 260], .5); B.skyline(ctx, t, { x0: 60, x1: W - 60, y: 700, h: 330, seed: 35 }); ctx.restore();
      ctx.strokeStyle = rgba(STEEL.shade, .35); ctx.lineWidth = 6; for (const x of [60, 520, 960, 1400, W - 60]) { ctx.beginPath(); ctx.moveTo(x, 60); ctx.lineTo(x, 700); ctx.stroke(); }
      ctx.fillStyle = lin(ctx, 0, 690, 0, H, [[0, mixHex(NIGHT.a, CYAN.deep, .12)], [1, P.night0]]); ctx.fillRect(-W, 690, W * 3, H);
      B.pool(ctx, 960, 760, 900, .8, CYAN.body, .18);
      // the wall: its rows are the ladder's rungs (S3 carrier); the disc sits in its centre for 7.07
      const on = span(t, s.a - .4, s.a + .5), disc = expoOut(span(t, s.r('7.07') - .25, s.r('7.07') + .6));
      ctx.fillStyle = '#04071c'; ctx.beginPath(); ctx.roundRect(WALL.x - 26, WALL.y - 26, WALL.cols * (WALL.w + WALL.g) - WALL.g + 52, WALL.rows * (WALL.h + WALL.g) - WALL.g + 52, 10); ctx.fill();
      B.screenWall(ctx, t, { x: WALL.x, y: WALL.y, cols: WALL.cols, rows: WALL.rows, w: WALL.w, h: WALL.h, gap: WALL.g, u: on, glow: 1 + disc, rowsLit: [1 - on, 1 - on, 1 - on].map((v) => clamp(v * 1.4)) });
      if (disc > 0) { ctx.save(); ctx.globalAlpha *= disc; ctx.fillStyle = rgba(P.night0, .55); ctx.beginPath(); ctx.arc(DISC.x, DISC.y, DISC.r * 2.1, 0, 7); ctx.fill(); ctx.restore();
        K.machine(ctx, DISC.x, DISC.y, DISC.r * disc, t, { think: 1, a: disc }); }
      // the engineers (upright, from behind), one points at the wall
      ENG.forEach(([x, y, h, dir, view], i) => { const pt = i === 1 ? sineIO(span(t, s.w('train') - .3, s.w('train') + .5)) : 0;
        K.person(ctx, x + K.drift(t, 4, i), y, h, { pose: 'stand', view, dir, long: i === 2, look: .45 + .08 * Math.sin(t * .6 + i), light: 1, rim: CYAN.body, armR: [lerp(.2, 1.95, pt), lerp(.1, 2.02, pt)] }); });
      // 7.07 SWAHILI · YORUBA: two language chips float from the engineers into the disc
      const tl = s.w('local languages');
      [['SWAHILI', 560, 520, -.1], ['YORUBA', 1380, 520, .25]].forEach(([w, x, y, d], i) => { const p = span(t, tl - .5 + d, tl + 1.1 + d); if (p <= 0) return; const e = sineIO(p), cx = lerp(x, DISC.x + (i ? 1 : -1) * 120, e), cy = lerp(y, DISC.y + 60, e) - 90 * Math.sin(Math.PI * e);
        B.chip(ctx, w, cx, cy, span(p, 0, .25), { a: 1 - span(p, .85, 1) * .6, size: 22 }); });
      caps(ctx, 'LOCAL ENGINEERS · LOCAL LANGUAGES', 960, 790, span(t, s.w('Local engineers') - .1, s.w('Local engineers') + .6), { size: 20, col: CYAN.body, align: 'center', spacing: .24 });
    } };

  // ================================================================ S5 a field at dawn: the farmer's voice note, the shopkeeper, the disc answers
  const D5 = { x: 960, y: 300, r: 66 };
  const FARM = [420, 812, 276], SHOP = [1452, 800, 258];
  const farmPath = (ph) => [ph, [ph[0] + 160, ph[1] - 160], [D5.x - 230, D5.y + 40], [D5.x - D5.r - 8, D5.y + 6]];
  const shopPath = (ph) => [ph, [ph[0] - 150, ph[1] - 150], [D5.x + 230, D5.y + 50], [D5.x + D5.r + 8, D5.y + 8]];
  const FARM_PHONE = B.talker(createCanvas(8, 8).getContext('2d'), FARM[0], FARM[1], FARM[2], 0, { dir: 1, light: 1 });   // where the farmer holds the phone (static measure)
  const S5 = { id: '7.08', pre: .25,
    out: { k: 'fn', lead: .35, dur: 1.15, fn: (ctx, u, dA, dB, t) => {   // the farmer's waveform flattens into the flat bar at zero (S6)
      dB(ctx); ctx.save(); ctx.globalAlpha = 1 - sineIO(span(u, 0, .6)); dA(ctx); ctx.restore();
      const e = sineIO(u), src = farmPath(FARM_PHONE), dst = [[C1X - 140, C07_ZERO.y - 3], [C1X - 50, C07_ZERO.y - 3], [C1X + 50, C07_ZERO.y - 3], [C1X + 140, C07_ZERO.y - 3]];
      B.wave(ctx, src.map((p, i) => K.lerpPt(p, dst[i], e)), t, { u: 1, amp: 30, flat: e, w: lerp(3.5, 6, e), a: 1 - span(u, .85, 1) });
    } },
    draw(ctx, t, s) {
      // dawn sky (2050: warmer), far hills, the field on the left, a lane and a kiosk on the right
      ctx.fillStyle = lin(ctx, 0, -100, 0, 640, [[0, mixHex(P.night0, DAWN.a, .7)], [.55, DAWN.b], [.85, DAWN.c], [1, mixHex(DAWN.glow, SUN.hot, .2)]]); ctx.fillRect(-W, -H, W * 3, H * 3);
      B.push(ctx, t, s, { amt: .03, fy: 480 });
      K.stars(ctx, 5, 30, t, [0, 0, W, 300], .35);
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.rad(ctx, 760, 640, 900, [[0, rgba(SUN.hot, .35)], [.4, rgba(SUN.gold, .12)], [1, rgba(SUN.gold, 0)]]); ctx.fillRect(-W, -H, W * 3, H * 3); ctx.restore();
      ctx.fillStyle = mixHex(DAWN.b, NIGHT.b, .55); ctx.beginPath(); ctx.moveTo(-100, 640); ctx.quadraticCurveTo(400, 560, 900, 610); ctx.quadraticCurveTo(1400, 570, 2050, 620); ctx.lineTo(2050, 660); ctx.lineTo(-100, 660); ctx.fill();
      B.field(ctx, t, { x0: -200, x1: 1180, y: 636, yb: 1120, vx: 470, n: 16 });
      ctx.fillStyle = lin(ctx, 0, 636, 0, H, [[0, mixHex(NIGHT.c, SUN.deep, .35)], [1, P.night0]]); ctx.beginPath(); ctx.moveTo(1150, 636); ctx.lineTo(2200, 636); ctx.lineTo(2200, 1200); ctx.lineTo(1050, 1200); ctx.closePath(); ctx.fill();
      B.kiosk(ctx, 1290, 806, 380, 290, t);
      // the disc of the adviser (cyan), calm
      const da = span(t, s.a - .5, s.a + .2); K.machine(ctx, D5.x, D5.y, D5.r, t, { think: .5 + .5 * bump(t, s.w('learn to') - .2, 1.6), a: da });
      // the farmer (left) and the shopkeeper (right, under the awning) send voice notes
      const fph = B.talker(ctx, FARM[0], FARM[1], FARM[2], t, { dir: 1, light: 1, rim: SUN.hot });
      const sph = B.talker(ctx, SHOP[0], SHOP[1], SHOP[2], t, { dir: -1, light: -1, rim: SUN.hot, long: true });
      const wf = span(t, s.w('Farmers') - .2, s.w('ask it') + .4), ws = span(t, s.w('shopkeepers') - .1, s.w('advice') + .2);
      B.wave(ctx, farmPath(fph), t, { u: sineIO(wf), amp: 24 });
      B.wave(ctx, shopPath(sph), t, { u: sineIO(ws), amp: 20, a: .9 });
      // the disc answers (thin cyan waves back down)
      const an = span(t, s.w('learn to') - .2, s.w('learn to') + 1.2);
      if (an > 0) { B.wave(ctx, [...farmPath(fph)].reverse().map(([x, y]) => [x + 6, y + 14]), t, { u: sineIO(an), amp: 10, col: CYAN.body, w: 2.5, speed: -7, a: .9 });
        B.wave(ctx, [...shopPath(sph)].reverse().map(([x, y]) => [x - 6, y + 14]), t, { u: sineIO(span(an, .1, 1)), amp: 9, col: CYAN.body, w: 2.5, speed: -7, a: .85 }); }
      caps(ctx, 'FARMERS', FARM[0], FARM[1] + 40, span(t, s.w('Farmers') - .1, s.w('Farmers') + .5), { size: 19, col: P.cream, align: 'center', spacing: .24 });
      caps(ctx, 'SHOPKEEPERS', SHOP[0], SHOP[1] + 40, span(t, s.w('shopkeepers') - .1, s.w('shopkeepers') + .5), { size: 19, col: P.cream, align: 'center', spacing: .24 });
    } };

  // ================================================================ S6 TODAY · 2026: a hope, not a promise · no gain on average · results due 2027
  const C1X = 640, C2X = 1270, CW = 250;
  const S6 = { id: '7.09', out: B.handOver({ lead: .3, dur: .85 }),   // the zero line is 8.01's plank (c08 starts on it)
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [960, 560, 1000, .4] });
      B.push(ctx, t, s, { amt: .025, fy: 560 });
      B.sayLine(ctx, t, [['A', s.w('a hope')], ['hope,', s.w('hope'), .95], ['not', s.w('not a promise')], ['a', s.w('a promise')], ['promise.', s.w('promise')]], W / 2, 250, 88, { align: 'center' });
      // the zero line (arrives with the flattened waveform; it becomes c08's plank)
      const zl = span(t, s.a - .3, s.a + .6); ctx.fillStyle = rgba(P.cream, .75 * zl); ctx.fillRect(C07_ZERO.x0, C07_ZERO.y - 1, (C07_ZERO.x1 - C07_ZERO.x0) * sineIO(zl), 2);
      caps(ctx, 'GAIN', C07_ZERO.x0 - 18, C07_ZERO.y - 120, span(t, s.a + .4, s.a + 1), { size: 16, col: INK.sub, align: 'right', spacing: .2 });
      ctx.save(); ctx.globalAlpha *= span(t, s.a + .4, s.a + 1); ctx.strokeStyle = rgba(INK.sub, .6); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(C07_ZERO.x0 - 30, C07_ZERO.y - 20); ctx.lineTo(C07_ZERO.x0 - 30, C07_ZERO.y - 100); ctx.moveTo(C07_ZERO.x0 - 38, C07_ZERO.y - 90); ctx.lineTo(C07_ZERO.x0 - 30, C07_ZERO.y - 102); ctx.lineTo(C07_ZERO.x0 - 22, C07_ZERO.y - 90); ctx.stroke(); ctx.restore();
      // column 1: the A.I. mentor test – the bar tries to rise and settles flat at zero
      const tg = s.w('no gain'), b1 = span(t, s.w('an early') - .2, tg + .9), hgt = 70 * Math.sin(Math.PI * clamp(b1 * 1.25)) * (1 - span(b1, .6, 1));
      if (b1 > 0) { ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.roundRect(C1X - CW / 2, C07_ZERO.y - 7 - hgt, CW, 7 + hgt, 3); ctx.fill(); halo(ctx, C1X, C07_ZERO.y - 4, 160, .25 * span(b1, .8, 1), rgba(GOLD.lit, 1), GOLD.core); }
      big(ctx, [['No gain on average', 0]], C1X, 620, 54, span(t, tg - .1, tg + .5), { align: 'center' });
      const lb1 = span(t, s.w('test of') - .1, s.w('test of') + .6);
      caps(ctx, 'KENYA, 640 SMALL BUSINESSES,', C1X, C07_ZERO.y + 42, lb1, { size: 18, col: P.cream, align: 'center', spacing: .14 });
      caps(ctx, 'A.I. MENTOR', C1X, C07_ZERO.y + 68, lb1, { size: 18, col: CYAN.body, align: 'center', spacing: .14 });
      caps(ctx, 'OTIS ET AL., MANAGEMENT SCIENCE 2026', C1X, C07_ZERO.y + 96, span(lb1, .4, 1), { size: 15, col: INK.sub, align: 'center', spacing: .14 });
      // column 2: the farmer trial – an empty dashed column, results due 2027
      const c2 = span(t, GE('on average', s.a) - .7, GE('on average', s.a) - .1);
      if (c2 > 0) { const hh = 250 * expoOut(c2); ctx.save(); ctx.strokeStyle = rgba(P.cream, .7); ctx.setLineDash([10, 8]); ctx.lineDashOffset = -t * 10; ctx.lineWidth = 2.5; ctx.strokeRect(C2X - CW / 2, C07_ZERO.y - hh, CW, hh); ctx.restore();
        big(ctx, [['?', .4]], C2X, C07_ZERO.y - 90, 96, span(c2, .3, 1), { align: 'center' }); }
      big(ctx, [['Results due 2027', 0]], C2X, 404, 54, span(c2, .2, .9), { align: 'center' });
      caps(ctx, 'FARMER TRIAL IN 600 KENYAN VILLAGES', C2X, C07_ZERO.y + 42, span(c2, .3, 1), { size: 18, col: P.cream, align: 'center', spacing: .14 });
      caps(ctx, 'IFPRI', C2X, C07_ZERO.y + 70, span(c2, .5, 1), { size: 15, col: INK.sub, align: 'center', spacing: .14 });
      // the zero line glows before it becomes the plank (c08)
      const gl = span(t, GE('on average', s.a) + .6, GE('on average', s.a) + 1.6); if (gl > 0) halo(ctx, W / 2, C07_ZERO.y, 700, .18 * gl, rgba(GOLD.lit, 1), GOLD.core);
    } };

  return [S1, S2, S3, S4, S5, S6];
}
