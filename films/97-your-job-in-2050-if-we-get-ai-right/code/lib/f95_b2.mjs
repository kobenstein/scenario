// Film 95 · B2 helpers (c05-c07) on top of lib/f95_kit.mjs (owned by B2; the kit stays untouched).
//   sayLine / zoomAt / zr (as in c01) · slotFn (a line of A moves to a line of B and opens B around it) · mapBoard (the road map of a
//   scenario year, the walker at the HUD counter's year) · dusk (side-view road at dusk) · towers · jar · dataCenter · house · coin ·
//   mailbox · balance · outline (Baden-Württemberg) · worldDots (land mask) · gasPlant · solarField · forest · drawer · meter · tick
//   Data: WORLD = land mask from Natural Earth 110 m (world-atlas, as in film 02) · BW = Baden-Württemberg outline (deutschlandGeoJSON).
import * as K from './f95_kit.mjs';
import { yearAt } from '../scenes/hud.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, big, caps, measure, GOLD, CYAN, INK, NIGHT, STEEL, AMBER, SUN, VIOLET, halo, lin, rad, prng, T } = K;
export const WORLD = ['...............#.#...#.#..#..##############......................#........####..................','...............##..#.##.##.#.....#########....................#......#############..............','.....######.####.#####.#.#..##....########...........####.......#.#.###########################.','...################################################......##.....................................','....###################......#.....##.............###.##########################################','.....##....############....##.#..................####.###################################..#....','.....#.......############..#####..................##..###############################....##.....','..............############.######............#.#.#####################################..........','..............#################.##..............#####################################.#.........','...............#################................###.####..###.#######################...........','...............##############.................###.##.##....##.#####################..#..........','...............#############.................###....##.######.#################..#...#..........','................############..................#.###.......######################..###...........','.................#########...................#######.#...#######################................','..................####.......................################.##################................','...................###....#.................#############.###...#.##############................','....................##...#.................#####################..######.#####..................','....................####.....#..............##############.####....###...###....................','.......................###.................###################......#.....###...................','.........................#..................###############..#......#.....###...................','..........................######............#################........#....#......#..............','...........................#######.............#.############............#.#...#................','...........................########................#########..............#..###................','..........................##########..............#########................#.##....#............','..........................#############............#######...........................##.#.......','...........................############.............######.....................###...#.#........','...........................###########..............#######........................#............','............................##########.............########.#....................###..#.....#...','.............................########..............#######..#...................#######.........','.............................########...............#####...#.................##########....#...','.............................######.................#####.....................###########.......','.............................######.................####.......................##########.......','.............................#####...................###.......................##...#####.......','.............................####....................................................###......#.','............................###...............................................................#.','.............................##.................................................................','............................##..............................................................#...','............................##....................................#.............................','............................##..................................................................','................................................................................................'];
// Baden-Wuerttemberg outline (deutschlandGeoJSON, simplified), units = degrees of latitude, centred near 9.0E 48.6N
export const BW = [[0.430,-1.176],[0.422,-1.090],[0.444,-1.083],[0.473,-1.124],[0.486,-1.084],[0.526,-1.125],[0.553,-1.099],[0.551,-1.051],[0.582,-1.003],[0.546,-0.951],[0.573,-0.940],[0.609,-0.981],[0.599,-0.955],[0.617,-0.955],[0.623,-0.878],[0.676,-0.879],[0.708,-0.942],[0.720,-0.905],[0.747,-0.905],[0.729,-0.842],[0.775,-0.792],[0.738,-0.776],[0.750,-0.747],[0.735,-0.736],[0.762,-0.725],[0.769,-0.679],[0.740,-0.655],[0.755,-0.652],[0.748,-0.600],[0.836,-0.543],[0.803,-0.498],[0.833,-0.491],[0.834,-0.440],[0.902,-0.430],[0.970,-0.338],[0.951,-0.309],[0.970,-0.294],[0.951,-0.250],[0.966,-0.213],[0.940,-0.176],[0.995,-0.090],[0.939,-0.065],[0.958,-0.098],[0.936,-0.102],[0.898,-0.059],[0.891,-0.096],[0.846,-0.110],[0.835,-0.070],[0.880,-0.015],[0.861,-0.011],[0.872,0.070],[0.816,0.081],[0.823,0.099],[0.779,0.134],[0.686,0.137],[0.690,0.166],[0.643,0.216],[0.707,0.314],[0.718,0.415],[0.756,0.496],[0.753,0.579],[0.716,0.639],[0.735,0.661],[0.731,0.717],[0.713,0.729],[0.750,0.781],[0.706,0.811],[0.739,0.837],[0.746,0.923],[0.717,0.924],[0.710,0.961],[0.677,0.909],[0.638,0.946],[0.558,0.921],[0.494,0.993],[0.375,1.014],[0.330,0.947],[0.208,0.923],[0.029,0.776],[0.117,0.862],[0.146,0.932],[0.109,0.946],[-0.006,0.852],[0.007,0.870],[-0.039,0.868],[0.004,0.905],[-0.072,0.945],[-0.097,0.916],[-0.083,0.892],[-0.127,0.858],[-0.151,0.880],[-0.133,0.920],[-0.180,0.903],[-0.178,0.834],[-0.205,0.837],[-0.227,0.794],[-0.245,0.834],[-0.251,0.796],[-0.285,0.786],[-0.280,0.811],[-0.349,0.830],[-0.394,0.921],[-0.349,0.957],[-0.264,0.923],[-0.245,0.949],[-0.267,0.953],[-0.275,1.000],[-0.317,0.962],[-0.358,0.995],[-0.334,1.015],[-0.372,1.029],[-0.443,1.025],[-0.469,0.986],[-0.526,0.974],[-0.603,1.037],[-0.698,1.050],[-0.734,1.006],[-0.780,1.005],[-0.880,1.063],[-0.904,1.038],[-0.873,1.029],[-0.879,1.007],[-0.921,1.019],[-0.976,0.940],[-0.954,0.719],[-0.911,0.626],[-0.947,0.564],[-0.940,0.479],[-0.882,0.379],[-0.864,0.298],[-0.830,0.270],[-0.838,0.201],[-0.790,0.086],[-0.790,0.007],[-0.681,-0.156],[-0.604,-0.202],[-0.531,-0.357],[-0.466,-0.404],[-0.422,-0.500],[-0.405,-0.634],[-0.336,-0.701],[-0.363,-0.733],[-0.334,-0.760],[-0.331,-0.793],[-0.354,-0.792],[-0.325,-0.841],[-0.367,-0.850],[-0.352,-0.873],[-0.384,-0.952],[-0.378,-0.986],[-0.270,-0.925],[-0.248,-0.952],[-0.264,-1.013],[-0.200,-1.027],[-0.210,-0.979],[-0.179,-0.922],[-0.065,-0.911],[-0.080,-0.874],[-0.114,-0.877],[-0.106,-0.841],[-0.132,-0.818],[-0.094,-0.805],[-0.030,-0.861],[-0.030,-0.912],[0.088,-0.920],[0.061,-0.946],[0.072,-0.983],[0.171,-0.986],[0.208,-1.057],[0.276,-1.045],[0.283,-1.112],[0.264,-1.130],[0.241,-1.105],[0.256,-1.127],[0.203,-1.138],[0.222,-1.142],[0.214,-1.168],[0.337,-1.186],[0.379,-1.142],[0.378,-1.179],[0.430,-1.176]];

// ---------------------------------------------------------------- type + camera (as in c01)
export function sayLine(ctx, t, words, x, y, size, o = {}) {
  const ws = words.map(([w]) => measure(w + ' ', size, true)), tot = ws.reduce((a, b) => a + b, 0) - measure(' ', size, true);
  let xx = o.align === 'center' ? x - tot / 2 : o.align === 'right' ? x - tot : x; const out = o.out ?? 1;
  words.forEach(([w, tw, warm], i) => { const u = span(t, tw - .1, tw + .35) * out; if (u > 0) big(ctx, [[w, warm ?? 0]], xx, y, size, u); xx += ws[i]; });
  return tot;
}
export const zoomAt = (ctx, z, fx, fy) => { ctx.translate(fx, fy); ctx.scale(z, z); ctx.translate(-fx, -fy); };
export const zr = (r, z, fx, fy) => [fx + (r[0] - fx) * z, fy + (r[1] - fy) * z, r[2] * z, r[3] * z];
// slotFn(yA, yB, o): carrier. A gold line sits on a line of A (yA), glides to the matching line of B (yB); B opens in a slot that widens
//   around it, A stays underneath. o { x0A, x1A, x0B, x1B (line ends), col, keepLine }
export const slotFn = (yA, yB, o = {}) => (ctx, u, dA, dB) => {
  const e = quartIO(u), y = lerp(yA, yB, e), hh = lerp(0, H * 1.8, quartIO(span(u, .12, 1)));
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); dA(ctx); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(0, y - hh * .55, W, hh); ctx.clip(); dB(ctx); ctx.restore();
  const a = 1 - span(u, .7, 1); if (a > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, y - 18, 0, y + 18, [[0, rgba(GOLD.lit, 0)], [.5, rgba(GOLD.lit, .35 * a)], [1, rgba(GOLD.lit, 0)]]); ctx.fillRect(0, y - 18, W, 36); ctx.restore();
    ctx.fillStyle = rgba(GOLD.core, .9 * a); ctx.fillRect(lerp(o.x0A ?? 0, o.x0B ?? 0, e), y - 1.5, lerp(o.x1A ?? W, o.x1B ?? W, e) - lerp(o.x0A ?? 0, o.x0B ?? 0, e), 3); }
};

// ---------------------------------------------------------------- the road map of a scenario year (3.01, 3.06, 3.15, 5.01, 5.20)
// mapBoard(ctx, t, s, o): ground + K.roadMap; the walker stands at the HUD counter's year (map and counter agree); levers whose year the
//   walker has passed are thrown (our road). o { z (zoom), fx, fy (zoom centre), lit [8], card (caps line above the walker), cardU,
//   hide8 (lever 8 drawn by the caller), hold(i) → true keeps lever i standing,
//   pan (screen x offset before the zoom), u (road in), extra(ctx, M) }. Returns M (+ M.now).
export const MAPY = 640;
export function mapBoard(ctx, t, s, o = {}) {
  K.ground(ctx, t, { glow: [1500, 560, 1000, .35], stars: 50 });
  const now = yearAt(t, s.R).year, z = o.z ?? 1;
  ctx.save(); if (o.pan) ctx.translate(o.pan, 0); zoomAt(ctx, z, o.fx ?? K.mapX(now), o.fy ?? MAPY);
  // levers not yet thrown stand upright (.5), thrown ones lean forward (1): a thrown lever next to a back-leaning one would cross it
  const throws = K.LEVER_YEARS.map((yr, i) => (o.hide8 && i === 7 ? 0 : o.hold && o.hold(i) ? .5 : .5 + .5 * clamp((now - yr - .15) / .5)));
  const lit = o.lit || K.LEVER_YEARS.map((_, i) => .25 + .45 * throws[i]);
  const levers = K.LEVER_YEARS.map((_, i) => (o.hide8 && i === 7 ? 0 : 1));
  const M = K.roadMap(ctx, t, { y: MAPY, u: o.u ?? 1, ticks: 1, sun: .9, levers, lit, throws, tags: K.LEVER_YEARS.map(() => o.tags ?? 1), now, you: 1, bracket: o.bracket });
  M.now = now;
  if (o.card) caps(ctx, o.card, K.mapX(now), MAPY - 250, o.cardU ?? 1, { size: 26, col: GOLD.lit, align: 'center', spacing: .26 });
  if (o.extra) o.extra(ctx, M);
  ctx.restore(); return M;
}
// rect of the road map around a year (for portals / pulls), in screen space after mapBoard's zoom
export const mapWin = (yr, z = 1, fx, fy = MAPY, w = 320) => zr([K.mapX(yr) - w / 2, MAPY + 23 - w * .28, w, w * .5625], z, fx ?? K.mapX(yr), fy);

// ---------------------------------------------------------------- dusk: a side-view road at dusk (SUBSCRIBE 1)
export const DUSK = { gy: 760 };
export function dusk(ctx, t, o = {}) {
  const c = o.cam || {}, gy = DUSK.gy;
  K.view(ctx, c, .15, () => { ctx.fillStyle = lin(ctx, 0, -200, 0, gy, [[0, P.night0], [.45, NIGHT.b], [.72, VIOLET.b], [.9, mixHex(VIOLET.c, SUN.deep, .55)], [1, SUN.haze]]); ctx.fillRect(-W, -H, W * 3, H * 2.2); K.stars(ctx, 77, 50, t, [-100, -80, W + 200, 300], .5); halo(ctx, 1500, gy - 120, 700, .35, rgba(SUN.gold, 1), SUN.core); });
  K.view(ctx, c, .4, () => { ctx.fillStyle = mixHex(VIOLET.a, NIGHT.b, .5); ctx.beginPath(); ctx.moveTo(-600, gy); for (let x = -600; x <= W + 800; x += 40) ctx.lineTo(x, gy - 90 - 50 * Math.sin(x * .0042 + 1) - 30 * Math.sin(x * .011)); ctx.lineTo(W + 800, gy); ctx.fill(); });
  K.view(ctx, c, 1, () => {
    ctx.fillStyle = lin(ctx, 0, gy - 40, 0, H + 80, [[0, mixHex(NIGHT.c, VIOLET.b, .4)], [1, P.night0]]); ctx.fillRect(-W, gy - 34, W * 4, H);
    ctx.fillStyle = mixHex(NIGHT.b, P.night0, .3); ctx.fillRect(-W, gy - 6, W * 4, 50);
    ctx.fillStyle = rgba(GOLD.lit, .55); ctx.fillRect(-W, gy - 6, W * 4, 2);
    ctx.fillStyle = rgba(P.cream, .35); for (let x = -W + ((t * 30) % 70); x < W * 3; x += 70) ctx.fillRect(x, gy + 18, 30, 3);
    if (o.fg) o.fg(ctx);
  });
}
// a subscribe light by the road: a slim post, a round light with a ring that breathes (no logo)
export function lampPost(ctx, x, gy, h, u, t) {
  ctx.fillStyle = mixHex(NIGHT.d, P.night0, .3); ctx.fillRect(x - 3, gy - h, 6, h);
  if (u <= 0) return; const r = 16 + 3 * Math.sin(t * 2.2);
  halo(ctx, x, gy - h, 130 * u, .55 * u, rgba(GOLD.lit, 1), GOLD.core);
  ctx.fillStyle = rgba(GOLD.core, u); ctx.beginPath(); ctx.arc(x, gy - h, r * .6, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(GOLD.lit, .7 * u); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, gy - h, r + 10 + 6 * ((t * .8) % 1), 0, 7); ctx.globalAlpha *= 1 - ((t * .8) % 1); ctx.stroke(); ctx.globalAlpha = 1;
}

// ---------------------------------------------------------------- 2028: office towers, a fund jar
export function towers(ctx, t, x0, x1, gy, o = {}) {
  const r = prng(o.seed ?? 44), dark = clamp(o.dark ?? 0); let x = x0;
  while (x < x1) { const w = 90 + r() * 110, h = 220 + r() * 300, sh = mixHex(NIGHT.a, P.night0, .3 + r() * .3);
    ctx.fillStyle = sh; ctx.fillRect(x, gy - h, w, h);
    for (let yy = gy - h + 24; yy < gy - 20; yy += 30) for (let xx = x + 12; xx < x + w - 16; xx += 22) { const k = r(); if (k > .55) continue; const off = clamp((dark - k * .9) * 6); const lit = (1 - off) * (.35 + .2 * Math.sin(t * .4 + xx * .3 + yy));
      ctx.fillStyle = lit > .02 ? rgba(mixHex(STEEL.lit, AMBER.lit, .3), lit) : rgba(NIGHT.c, .6); ctx.fillRect(xx, yy, 10, 14); }
    x += w + 14 + r() * 30; }
}
export function jar(ctx, x, gy, h, t, o = {}) {
  const w = h * .62, fill = clamp(o.fill ?? 1), a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  const coins = Math.round(14 * fill + .4); for (let i = 0; i < coins; i++) { const cy = gy - 14 - i * (h * .055); ctx.fillStyle = mixHex(GOLD.shade, GOLD.lit, .4 + .4 * (i % 2)); ctx.beginPath(); ctx.ellipse(x + Math.sin(i * 2.1) * 6, cy, w * .36, h * .028, 0, 0, 7); ctx.fill(); }
  ctx.strokeStyle = rgba(STEEL.lit, .55); ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(x - w / 2, gy - h, w, h, [w * .12, w * .12, w * .22, w * .22]); ctx.stroke();
  ctx.fillStyle = rgba(STEEL.lit, .08); ctx.fill(); ctx.fillStyle = mixHex(NIGHT.d, STEEL.shade, .5); ctx.fillRect(x - w * .42, gy - h - 18, w * .84, 20);
  ctx.fillStyle = rgba(P.cream, .18); ctx.fillRect(x - w * .36, gy - h * .9, 6, h * .7);
  ctx.restore();
}

// ---------------------------------------------------------------- data center, houses, coins, a mailbox, a balance
// dataCenter(ctx, x, gy, w, h, t, o): a flat dark block with cyan seams and slow fans. o { dark 0..1 (closed: seams off), win 0..1 (a window
//   is set into the face; cyan light falls out), a } · returns the window rect
export function dataCenter(ctx, x, gy, w, h, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return null; const dark = clamp(o.dark ?? 0), y = gy - h; ctx.save(); ctx.globalAlpha *= a;
  halo(ctx, x + w / 2, y + h * .4, w * .9, .22 * (1 - dark * .8), rgba(CYAN.body, 1), CYAN.core);
  ctx.fillStyle = lin(ctx, x, y, x + w, gy, [[0, mixHex(NIGHT.d, CYAN.deep, .25)], [1, NIGHT.a]]); ctx.fillRect(x, y, w, h);
  ctx.fillStyle = mixHex(NIGHT.c, CYAN.deep, .2); ctx.fillRect(x - 6, y - 10, w + 12, 12);
  for (let i = 1; i < 6; i++) { ctx.fillStyle = rgba(CYAN.body, (.35 + .15 * Math.sin(t * 1.3 + i)) * (1 - dark)); ctx.fillRect(x + 14, y + i * h / 6, w - 28, 2); }
  for (let i = 0; i < 3; i++) { const fx = x + w * (.2 + i * .3), fy = y - 10; ctx.fillStyle = mixHex(NIGHT.b, P.night0, .2); ctx.beginPath(); ctx.ellipse(fx, fy, w * .09, 9, 0, 0, 7); ctx.fill(); ctx.strokeStyle = rgba(CYAN.body, .4 * (1 - dark)); ctx.lineWidth = 2; const ph = t * 3 + i; ctx.beginPath(); ctx.moveTo(fx - Math.cos(ph) * w * .07, fy - Math.sin(ph) * 6); ctx.lineTo(fx + Math.cos(ph) * w * .07, fy + Math.sin(ph) * 6); ctx.stroke(); }
  const wn = clamp(o.win ?? 0), r = [x + w * .32, y + h * .3, w * .36, h * .4];
  if (wn > 0) { const ww = r[2] * expoOut(wn), wx = r[0] + (r[2] - ww) / 2;
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, r[1], 0, gy + 120, [[0, rgba(CYAN.body, .28 * wn)], [1, rgba(CYAN.body, 0)]]); ctx.beginPath(); ctx.moveTo(wx, r[1] + r[3]); ctx.lineTo(wx + ww, r[1] + r[3]); ctx.lineTo(wx + ww + 160, gy + 100); ctx.lineTo(wx - 160, gy + 100); ctx.closePath(); ctx.fill(); ctx.restore();
    ctx.fillStyle = mixHex(NIGHT.a, CYAN.body, .75); ctx.fillRect(wx, r[1], ww, r[3]); ctx.fillStyle = rgba(CYAN.core, .8); for (let i = 0; i < 4; i++) ctx.fillRect(wx + 8, r[1] + 12 + i * r[3] / 4.4, ww - 16, 3);
    ctx.strokeStyle = mixHex(NIGHT.edge, STEEL.lit, .4); ctx.lineWidth = 4; ctx.strokeRect(wx, r[1], ww, r[3]); }
  ctx.restore(); return r;
}
export function house(ctx, x, gy, w, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const h = w * .7, rf = w * .42; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = o.col || mixHex(NIGHT.c, P.ind1, .3); ctx.beginPath(); ctx.moveTo(x - w / 2, gy); ctx.lineTo(x - w / 2, gy - h); ctx.lineTo(x, gy - h - rf); ctx.lineTo(x + w / 2, gy - h); ctx.lineTo(x + w / 2, gy); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(STEEL.lit, .14); ctx.beginPath(); ctx.moveTo(x - w / 2, gy - h); ctx.lineTo(x, gy - h - rf); ctx.lineTo(x + 3, gy - h - rf + 3); ctx.lineTo(x - w / 2 + 3, gy - h + 3); ctx.fill();
  const win = o.win ?? .7; ctx.fillStyle = mixHex(NIGHT.a, AMBER.lit, win * (.85 + .1 * Math.sin(t * .7 + x))); ctx.fillRect(x - w * .32, gy - h * .72, w * .2, w * .18); ctx.fillRect(x + w * .12, gy - h * .72, w * .2, w * .18);
  ctx.fillStyle = mixHex(NIGHT.a, AMBER.base, (o.door ?? 0) * .9); ctx.fillRect(x - w * .07, gy - h * .42, w * .14, h * .42);
  ctx.restore();
}
export function coin(ctx, x, y, r, a = 1) { if (a <= 0) return; halo(ctx, x, y, r * 4, .45 * a, rgba(GOLD.lit, 1), GOLD.core); ctx.fillStyle = rgba(GOLD.core, a); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.strokeStyle = rgba(GOLD.shade, .8 * a); ctx.lineWidth = Math.max(1, r * .18); ctx.beginPath(); ctx.arc(x, y, r * .62, 0, 7); ctx.stroke(); }
export function mailbox(ctx, x, gy, h, t, o = {}) {
  ctx.fillStyle = mixHex(NIGHT.d, P.night0, .3); ctx.fillRect(x - 5, gy - h * .62, 10, h * .62);
  ctx.fillStyle = mixHex(NIGHT.d, STEEL.shade, .35); ctx.beginPath(); ctx.roundRect(x - h * .28, gy - h, h * .56, h * .38, [h * .19, h * .19, 4, 4]); ctx.fill();
  ctx.fillStyle = rgba(GOLD.lit, .25 + .6 * (o.lit ?? 0)); ctx.fillRect(x - h * .16, gy - h * .8, h * .32, 4);
  if ((o.lit ?? 0) > 0) halo(ctx, x, gy - h * .8, h * .6, .4 * o.lit, rgba(GOLD.lit, 1), GOLD.core);
}
// balance(ctx, x, y, h, t, o): a beam balance; left pan coins, right pan a heart and a leaf. o { tilt (-1 left down … 1), u, a }
export function balance(ctx, x, y, h, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const ang = (o.tilt ?? 0) * .16 + .01 * Math.sin(t * 1.1), L = h * .62, col = mixHex(STEEL.lit, GOLD.lit, .3);
  ctx.save(); ctx.globalAlpha *= clamp(u * 2) * (o.a ?? 1); ctx.translate(0, (1 - expoOut(u)) * 40);
  ctx.fillStyle = mixHex(NIGHT.d, STEEL.shade, .4); ctx.beginPath(); ctx.moveTo(x - h * .18, y); ctx.lineTo(x + h * .18, y); ctx.lineTo(x + 6, y - h * .82); ctx.lineTo(x - 6, y - h * .82); ctx.fill();
  const py = y - h * .82, ends = [-1, 1].map((d) => [x + d * Math.cos(ang) * L, py + d * Math.sin(ang) * L]);
  ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(...ends[0]); ctx.lineTo(...ends[1]); ctx.stroke();
  ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(x, py, 9, 0, 7); ctx.fill();
  ends.forEach(([ex, ey], i) => { ctx.strokeStyle = rgba(col, .7); ctx.lineWidth = 2; const by = ey + h * .3; ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(ex - h * .16, by); ctx.moveTo(ex, ey); ctx.lineTo(ex + h * .16, by); ctx.stroke();
    ctx.fillStyle = mixHex(NIGHT.d, STEEL.shade, .5); ctx.beginPath(); ctx.ellipse(ex, by, h * .2, h * .035, 0, 0, 7); ctx.fill();
    if (i === 0) for (let k = 0; k < 5; k++) { ctx.fillStyle = mixHex(GOLD.shade, GOLD.lit, k % 2 ? .5 : .9); ctx.beginPath(); ctx.ellipse(ex + (k % 2 ? 8 : -8) * (k > 2 ? 0 : 1), by - 10 - k * 9, h * .09, h * .022, 0, 0, 7); ctx.fill(); }
    else { const s = h * .06; ctx.fillStyle = P.cream; ctx.beginPath(); ctx.moveTo(ex - s * 1.3, by - s * 2.3); ctx.bezierCurveTo(ex - s * 1.3, by - s * 4, ex - s * .1, by - s * 3.9, ex - s * .9 + s * .9, by - s * 3); ctx.bezierCurveTo(ex + s * .1, by - s * 3.9, ex + s * 1.3, by - s * 4, ex + s * 1.3, by - s * 2.3); ctx.lineTo(ex, by - s * .6); ctx.closePath(); ctx.fill();
      ctx.fillStyle = mixHex(GOLD.lit, '#9fd6a8', .55); ctx.save(); ctx.translate(ex + s * 2.4, by - s * 1.6); ctx.rotate(-.6); ctx.beginPath(); ctx.ellipse(0, 0, s * 1.4, s * .6, 0, 0, 7); ctx.fill(); ctx.restore(); } });
  ctx.restore();
}

// ---------------------------------------------------------------- outlines and maps
// outline(ctx, pts, cx, cy, s, t, o): a region outline (no flag): stroke draws in with o.u, fill rises with o.fill. pts in degrees (x east, y south)
export function outline(ctx, pts, cx, cy, s, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const n = Math.max(2, Math.floor(pts.length * u)), col = o.col || GOLD.lit;
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.beginPath(); for (let i = 0; i < n; i++) { const [px, py] = pts[i]; i ? ctx.lineTo(cx + px * s, cy + py * s) : ctx.moveTo(cx + px * s, cy + py * s); }
  if ((o.fill ?? 0) > 0) { ctx.save(); ctx.closePath(); ctx.fillStyle = rgba(col, .16 * o.fill); ctx.fill(); ctx.restore(); }
  ctx.strokeStyle = col; ctx.lineWidth = o.w ?? 3; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore();
}
// worldDots(ctx, t, o): the world as a flat dot map (land mask, no borders, no flags). o { x, y, cell, a, col (fn(c, r, lon, lat) → [hex, alpha, radiusK] | null) }
export function worldDots(ctx, t, o = {}) {
  const x0 = o.x ?? 240, y0 = o.y ?? 200, c = o.cell ?? 15, a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  for (let r = 0; r < WORLD.length; r++) for (let k = 0; k < WORLD[r].length; k++) { if (WORLD[r][k] !== '#') continue; const lon = -180 + (k + .5) * 3.75, lat = 78 - (r + .5) * 3.4;
    const st = o.col ? o.col(k, r, lon, lat) : null, col = st ? st[0] : mixHex(NIGHT.d, STEEL.shade, .45), al = st ? st[1] : .8, rk = st ? st[2] ?? 1 : 1;
    ctx.fillStyle = rgba(col, al); ctx.beginPath(); ctx.arc(x0 + (k + .5) * c, y0 + (r + .5) * c, c * .3 * rk, 0, 7); ctx.fill(); }
  ctx.restore();
}
export const worldPt = (lon, lat, o = {}) => [(o.x ?? 240) + ((lon + 180) / 3.75) * (o.cell ?? 15), (o.y ?? 200) + ((78 - lat) / 3.4) * (o.cell ?? 15)];

// ---------------------------------------------------------------- energy, nature
export function gasPlant(ctx, x, gy, s, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; ctx.save(); ctx.globalAlpha *= o.a ?? 1; const g = expoOut(u);
  ctx.fillStyle = mixHex(NIGHT.d, STEEL.shade, .25); ctx.fillRect(x, gy - s * .5 * g, s * 1.1, s * .5 * g);
  ctx.fillRect(x + s * .75, gy - s * 1.25 * g, s * .16, s * 1.25 * g);
  ctx.fillStyle = rgba(AMBER.base, .5); ctx.fillRect(x + s * .75, gy - s * 1.25 * g, s * .16, 3); ctx.fillRect(x, gy - s * .5 * g, s * 1.1, 2);
  for (let i = 0; i < 6 && u > .6; i++) { const p = ((t * .18 + i / 6) % 1), px = x + s * .83 + p * s * .9 + 18 * Math.sin(p * 5 + i), py = gy - s * 1.25 - p * s * 1.1, r = s * (.08 + p * .22); ctx.fillStyle = rgba(STEEL.lit, .22 * (1 - p) * span(u, .6, 1)); ctx.beginPath(); ctx.arc(px, py, r, 0, 7); ctx.fill(); }
  for (let i = 0; i < 3; i++) { ctx.fillStyle = rgba(AMBER.lit, .55 * g); ctx.fillRect(x + s * (.12 + i * .2), gy - s * .32, s * .08, s * .1); }
  ctx.restore();
}
export function solarField(ctx, x, gy, w, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const n = o.n ?? 6, pw = w / n; ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  for (let i = 0; i < n; i++) { const k = expoOut(clamp(u * 2.2 - i * .2)); if (k <= 0) continue; const px = x + i * pw + (1 - k) * 300;
    ctx.fillStyle = mixHex(NIGHT.d, P.night0, .3); ctx.fillRect(px + pw * .42, gy - 22, 4, 22);
    ctx.fillStyle = lin(ctx, px, gy - 60, px + pw, gy - 26, [[0, mixHex(STEEL.shade, NIGHT.d, .3)], [1, mixHex(NIGHT.c, STEEL.deep, .5)]]); ctx.beginPath(); ctx.moveTo(px + 4, gy - 26); ctx.lineTo(px + pw * .2, gy - 62); ctx.lineTo(px + pw - 4, gy - 62); ctx.lineTo(px + pw * .8, gy - 26); ctx.closePath(); ctx.fill();
    ctx.fillStyle = rgba(GOLD.lit, .45 + .25 * Math.sin(t * .9 + i)); ctx.fillRect(px + pw * .22, gy - 61, pw * .7, 2); }
  ctx.restore();
}
export function forest(ctx, t, o = {}) {
  const x0 = o.x ?? -100, y0 = o.y ?? 80, x1 = o.x1 ?? W + 100, y1 = o.y1 ?? 640, r = prng(o.seed ?? 21);
  for (let i = 0; i < (o.n ?? 260); i++) { const x = lerp(x0, x1, r()), y = lerp(y0, y1, r()), s = 22 + r() * 26, k = r();
    ctx.fillStyle = mixHex(mixHex(NIGHT.b, '#2c6b66', .35), P.night0, k * .5); ctx.beginPath(); ctx.arc(x, y, s, 0, 7); ctx.fill();
    ctx.fillStyle = rgba(mixHex(STEEL.lit, '#9fd6a8', .5), .14 + .05 * Math.sin(t * .5 + i)); ctx.beginPath(); ctx.arc(x - s * .3, y - s * .3, s * .45, 0, 7); ctx.fill(); }
}
// a small chest with a drawer; o.open 0..1 (drawer out), returns the slot point
export function drawer(ctx, x, gy, w, t, o = {}) {
  const h = w * .8, op = clamp(o.open ?? 0); ctx.fillStyle = mixHex(NIGHT.c, AMBER.shade, .15); ctx.fillRect(x - w / 2, gy - h, w, h);
  ctx.fillStyle = mixHex(NIGHT.d, AMBER.shade, .25); ctx.fillRect(x - w * .42 - op * w * .3, gy - h * .8, w * .84, h * .3); ctx.fillStyle = rgba(GOLD.lit, .6); ctx.fillRect(x - w * .08 - op * w * .3, gy - h * .66, w * .16, 4);
  return [x - op * w * .3, gy - h * .8];
}
// meter(ctx, x, y, w, t, o): the payout meter: a tube, a dashed ghost to PROMISED, the gold fill to what is there. o { v (0..1 there), u }
export function meter(ctx, x, y, w, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const h = 44, v = clamp((o.v ?? .55) + .008 * Math.sin(t * 2)) * expoOut(clamp(u * 1.4 - .3));
  ctx.save(); ctx.globalAlpha *= clamp(u * 2);
  ctx.fillStyle = rgba(NIGHT.a, .9); ctx.beginPath(); ctx.roundRect(x, y - h / 2, w, h, h / 2); ctx.fill();
  ctx.setLineDash([10, 8]); ctx.strokeStyle = rgba(P.cream, .5); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(x, y - h / 2, w, h, h / 2); ctx.stroke(); ctx.setLineDash([]);
  ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.roundRect(x + 4, y - h / 2 + 4, Math.max(8, (w - 8) * v), h - 8, (h - 8) / 2); ctx.fill();
  caps(ctx, "WHAT'S THERE", x + (w - 8) * v, y + 64, span(u, .5, 1), { size: 20, col: GOLD.lit, align: 'center' });
  caps(ctx, 'WHAT WAS PROMISED', x + w, y - 46, span(u, .3, .8), { size: 20, col: INK.sub, align: 'right' });
  ctx.restore();
}
// a tick that rises in a small ring (vote ticks, 4.10)
export function tick(ctx, x, y, s, u) { if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u * 3); const yy = y - expoOut(u) * 40; ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, yy, s, 0, 7); ctx.stroke(); K.uiCheck(ctx, x + s * .1, yy, s * 1.1, GOLD.core, span(u, .3, 1)); ctx.restore(); }
// a small plain card with a caps line (rule cards, step cards)
export function card(ctx, s, x, y, u, o = {}) {
  if (u <= 0) return; const size = o.size ?? 22, w = (o.w ?? K.capsW(s, size, .16)) + 60, h = size + 40, e = expoOut(clamp(u));
  ctx.save(); ctx.globalAlpha *= clamp(u * 2.5) * (o.a ?? 1); ctx.translate(0, (1 - e) * 30);
  const x0 = o.align === 'left' ? x : x - w / 2;
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(x0 + 6, y + 8, w, h, 10); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, y, 0, y + h, [[0, NIGHT.c], [1, NIGHT.a]]); ctx.beginPath(); ctx.roundRect(x0, y, w, h, 10); ctx.fill(); ctx.strokeStyle = rgba(o.col || GOLD.lit, .8); ctx.lineWidth = 2; ctx.stroke();
  T(ctx, s, x0 + w / 2, y + h / 2 + size * .36, { size, weight: 600, col: o.col || GOLD.lit, align: 'center', spacing: .16 });
  ctx.restore(); return [x0, y, w, h];
}
// person with alpha: base person() ignores o.a, so fade it here (a <= 0 draws nothing)
export function pers(ctx, x, y, h, o = {}) { const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(a); K.person(ctx, x, y, h, o); ctx.restore(); }
