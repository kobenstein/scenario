// 2.37 · The whole way of a medicine as a country road, from the lab on one hill to your door on the other. In the valley between them it lies grey and still: 45 percent, Marty Makary's own figure.
// The frame around the real film is this road. It opens at the top, and its two halves fall over the hills; the film itself becomes a board at the roadside.
// All in px of the screen. The road is cut into 400 equal parts, so its shares can be measured in the picture: 112 alive, 180 dead, 108 alive.
import { art, blob, canvas, clamp, form, H, halo, limb, lin, memo, mix, mixHex, orb, personF, plate, prng, resample, rgba, s2, scaled, sh, soft, spline, trace, type, W } from '../../../../bausatz/index.mjs';
import { ampouleShape } from './ampoule.mjs';
import { smooth, through, timesOf } from './passage.mjs';
import { CAST } from './people.mjs';
import { evenly } from './s3_teile.mjs';
import { crown } from './trees.mjs';

const TURN = 2 * Math.PI;
export function roadPlan(s) {
  const row = timesOf(s, '2.37', '2.38');
  const dead = row.w('dead');
  return { a: row.a, b: row.b, dead, time: row.w('time'), patient: row.w('patient'), treated: row.w('treated'), nothing: row.w('nothing'), tested: row.w('tested'), wave: [dead + 0.2, dead + 1.2] };
}

// ── the way ──
const PARTS = 400;
const [DEAD, ALIVE] = [112, 292]; // 180 of 400 parts = 45 percent
export const WAY = evenly(spline([[150, 500], [240, 542], [330, 520], [420, 478], [505, 500], [560, 575], [606, 665], [700, 748], [830, 790], [960, 800], [1090, 790], [1222, 748], [1318, 668], [1366, 575], [1425, 498], [1512, 470], [1600, 500], [1690, 522], [1790, 474]], 900), PARTS + 1);
const wideAt = (y) => mix(56, 96, smooth(450, 790, y));
/** The two edges of the road along any line of points. wide(point) = px across */
function edges(points, wide = ([, y]) => wideAt(y)) {
  return points.map((p, i) => {
    const [a, b] = [points[Math.max(0, i - 1)], points[Math.min(points.length - 1, i + 1)]];
    const long = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const [nx, ny] = [(b[1] - a[1]) / long, -(b[0] - a[0]) / long];
    const half = wide(p) / 2;
    return { p, n: [nx, ny], half, far: [p[0] + nx * half, p[1] + ny * half], near: [p[0] - nx * half, p[1] - ny * half] };
  });
}
/** A strip of the road from part `from` to part `to`, between two shares across: 0 = its upper edge, 1 = its lower edge */
function strip(list, from, to, one = 0, other = 1) {
  const at = (e, u) => [mix(e.far[0], e.near[0], u), mix(e.far[1], e.near[1], u)];
  const part = list.slice(from, to + 1);
  return [...part.map((e) => at(e, one)), ...part.toReversed().map((e) => at(e, other))];
}
const EDGES = () => memo('edges of the road', () => edges(WAY));
/** How far the still part has come along the road, in parts */
const front = (t, q) => mix(DEAD, ALIVE, lin(...q.wave, t));
/** 0..1 how grey a thing is that stands at part i of the road */
const greyAt = (i, t, q) => (i <= DEAD || i >= ALIVE ? 0 : smooth(0, 0.24, t - mix(...q.wave, (i - DEAD) / (ALIVE - DEAD))));

function layRoad(c, list, { body, side, lit, edge, dash, last = PARTS }) {
  form(c, (q) => trace(q, strip(list, 0, last).map(([x, y]) => [x, y + 9])), side);
  form(c, (q) => trace(q, strip(list, 0, last)), body);
  form(c, (q) => trace(q, strip(list, 0, last, 0, 0.22)), rgba(lit, 0.4));
  form(c, (q) => trace(q, strip(list, 0, last, 0, 0.09)), rgba(lit, 0.5));
  form(c, (q) => trace(q, strip(list, 0, last, 0.8, 1)), rgba(side, 0.35));
  for (const [one, other] of [[0.055, 0.085], [0.915, 0.945]]) form(c, (q) => trace(q, strip(list, 0, last, one, other)), rgba(edge, 0.75));
  form(c, (q) => { for (let i = 5; i + 5 <= last; i += 10) trace(q, strip(list, i, i + 5, 0.475, 0.525)); }, rgba(dash, 0.95));
}
const ALIVE_ROAD = { body: '#43318f', side: '#15123f', lit: '#8a6ae0', edge: '#f3efe2', dash: '#ffe3a8' };
/** The road painted once: alive, or dead with cracks, weeds and dust. The light of its lamps comes later, see pools() */
const roadPainting = (dead) => art(`road ${dead ? 'dead' : 'alive'}`, W + 120, H + 120, (c) => {
  c.translate(60, 60);
  const list = EDGES();
  if (!dead) {
    layRoad(c, list, ALIVE_ROAD);
    return;
  }
  layRoad(c, list, { body: '#a5a2b8', side: '#4a4769', lit: '#d3d0de', edge: '#e2dfe9', dash: '#cbc8d8' });
  c.save();
  c.beginPath();
  trace(c, strip(list, 0, PARTS));
  c.clip();
  const random = prng(2372);
  for (let i = DEAD; i < ALIVE; i += 6) form(c, null, null, orb(list[i].p[0] + 30 * (random() - 0.5), list[i].p[1] + 34 * (random() - 0.5), 26 + 30 * random(), random() < 0.5 ? '#7d7a98' : '#b9b5cb', 0.5));
  for (let i = DEAD + 6; i < ALIVE - 4; i += 9 + Math.floor(random() * 9)) { // cracks run in from the edges
    const from = random() < 0.5 ? 0.02 : 0.98;
    const way = from < 0.5 ? 1 : -1;
    const deep = 0.24 + 0.4 * random();
    const bend = 7 * (random() - 0.5);
    const at = (step, across) => { const e = list[Math.round(clamp(i + step, 0, PARTS))]; return [mix(e.far[0], e.near[0], across), mix(e.far[1], e.near[1], across)]; };
    form(c, limb([at(0, from), at(bend, from + way * 0.3 * deep), at(0.4 * bend, from + way * 0.66 * deep), at(1.5 * bend, from + way * deep)], [2.6, 1.7, 0.6], 14), '#56536f');
    form(c, limb([at(bend, from + way * 0.3 * deep), at(bend + 3, from + way * 0.5 * deep), at(bend + 6, from + way * 0.56 * deep)], [1.4, 0.5], 8), '#56536f');
  }
  c.restore();
  for (let i = DEAD + 3; i < ALIVE; i += 5 + Math.floor(random() * 8)) { // weeds at its edges and out of the cracks
    const across = random() < 0.62 ? (random() < 0.5 ? 0.01 : 0.99) : 0.12 + 0.76 * random();
    const [x, y] = [mix(list[i].far[0], list[i].near[0], across), mix(list[i].far[1], list[i].near[1], across)];
    const tall = 8 + 13 * random();
    for (const lean of [-0.9, -0.35, 0.2, 0.75]) form(c, limb([[x, y], [x + 0.4 * lean * tall, y - 0.6 * tall], [x + lean * tall, y - tall * (1 - 0.3 * Math.abs(lean))]], [1.7, 1.2, 0.3], 8), random() < 0.5 ? '#5e6a78' : '#74808a');
  }
});

// ── the land ──
const CREST = {
  left: [[-90, 432], [60, 408], [220, 400], [380, 426], [512, 486], [640, 588], [770, 680], [900, 745]],
  right: [[2010, 420], [1866, 394], [1706, 392], [1556, 414], [1424, 474], [1300, 576], [1170, 676], [1030, 745]],
};
/** A point on one of the two hills: u 0..1 along its crest, from the edge of the picture down into the valley, v 0..1 from the crest to the foot of the picture */
function onHill(side, u, v) {
  const crest = memo(`crest ${side}`, () => evenly(spline(CREST[side], 200), 201));
  const [x, y] = crest[Math.round(clamp(u) * 200)];
  return [mix(x, side === 'left' ? mix(-120, 900, u) : mix(2040, 1020, u), v), mix(y, 1190, v ** 1.12)];
}
const line = (c, points, wide, colour) => form(c, (q) => trace(q, strip(edges(points, () => wide), 0, points.length - 1)), colour);
const FIELDS = [ // u from, to · v from, to · colour · which way its rows run
  [0, 0.22, 0, 0.16, '#2f8478', 0], [0.22, 0.4, 0, 0.2, '#d9a860', 1], [0.4, 0.56, 0, 0.26, '#2a7a78', 0], [0.56, 0.78, 0, 0.24, '#8a72c8', 1], [0.78, 1, 0, 0.3, '#2c6f7c', 0],
  [0, 0.17, 0.16, 0.36, '#8a72c8', 1], [0.17, 0.36, 0.2, 0.42, '#2c7d74', 0], [0.36, 0.55, 0.26, 0.46, '#b98f5c', 1], [0.55, 0.8, 0.24, 0.5, '#2a7272', 0], [0.8, 1, 0.3, 0.56, '#3a6a86', 1],
  [0, 0.24, 0.36, 0.6, '#d9a860', 1], [0.24, 0.46, 0.42, 0.66, '#2a7672', 0], [0.46, 0.74, 0.46, 0.72, '#7460b4', 1], [0.74, 1, 0.5, 0.78, '#2a6470', 0],
  [0, 0.34, 0.6, 1, '#256a6a', 0], [0.34, 0.68, 0.66, 1, '#2f5f7e', 1], [0.68, 1, 0.72, 1, '#25586a', 0],
];
const land = () => art('land of the road', W + 120, H + 120, (c) => {
  c.drawImage(plate(W + 120, 640, (x, y) => clamp(y / 540 + 0.05 * Math.sin(x / 300)), [[0, '#20247c'], [0.3, '#46399c'], [0.56, '#8c5cae'], [0.76, '#e08d9c'], [0.9, '#ffc08a'], [1, '#ffe0a6']], { grain: 0.22, seed: 2370 }), 0, 0);
  c.translate(60, 60);
  const random = prng(2371);
  // long clouds, lit from below
  for (const [x, y, wide, high] of [[250, 120, 300, 26], [420, 172, 220, 18], [1540, 96, 330, 28], [1730, 160, 240, 20], [90, 232, 230, 18], [1420, 226, 200, 16], [1870, 262, 190, 15]]) {
    form(c, (q) => blob(q, [[x - wide, y + high, 1], [x - 0.8 * wide, y - 0.1 * high], [x - 0.45 * wide, y - 0.3 * high], [x - 0.2 * wide, y - high], [x + 0.2 * wide, y - 0.9 * high], [x + 0.46 * wide, y - 0.2 * high], [x + 0.8 * wide, y + 0.1 * high], [x + wide, y + high, 1]], { k: 0.5 }), '#6a55b0', sh(0, y + high + 2, 0, y - 0.5 * high, '#ffb08c', 0.95), sh(0, y - high, 0, y, '#4a3f9c', 0.5));
  }
  // mountains far away
  for (const [base, high, tone, lit, seed] of [[468, 92, '#7a5cb0', '#e79aa4', 5], [496, 66, '#564aa0', '#a578bc', 11], [530, 60, '#3d4390', '#7a6cb8', 17]]) {
    const own = prng(2380 + seed);
    form(c, (q) => blob(q, [[-90, 620, 1], ...Array.from({ length: 15 }, (_, i) => [-90 + (i / 14) * 2100, base - high * (0.2 + 0.8 * own())]), [2010, 620, 1]], { k: 0.5 }), tone, sh(0, base - high, 0, base - 0.1 * high, lit, 0.6), sh(0, 620, 0, base - 10, '#c98fb4', 0.4));
  }
  // the floor of the valley
  form(c, (q) => blob(q, [[-90, 700, 1], [500, 590], [760, 562], [960, 556], [1160, 562], [1420, 590], [2010, 700, 1], [2010, 1200, 1], [-90, 1200, 1]], { k: 0.4 }), '#2d6a78', sh(0, 555, 0, 640, '#c795a8', 0.6), sh(0, 1180, 0, 760, '#122a54', 0.85));
  for (let i = -9; i <= 9; i++) form(c, [[960 + 44 * i, 562], [960 + 44 * i + 17, 562], [960 + 190 * i + 74, 1200], [960 + 190 * i, 1200]], rgba(i % 2 ? '#1f5568' : '#4a8a8c', 0.16));
  for (let i = 0; i < 1300; i++) { // rough grass on its floor, taller towards us
    const [x, y] = [420 + 1080 * random(), 580 + 560 * random() ** 0.8];
    const tall = mix(4, 19, (y - 580) / 560) * (0.6 + 0.7 * random());
    form(c, [[x - 1.6, y], [x + 1.6, y], [x + 0.7 * tall * (random() - 0.4), y - tall]], rgba(['#174a62', '#4f9890', '#1b3f62', '#7fb8a2'][Math.floor(4 * random())], 0.55));
  }
  // the two hills with their fields
  for (const side of ['right', 'left']) {
    const sideOf = (u, v) => onHill(side, u, v);
    const run = (u0, v0, u1, v1, n = 14) => Array.from({ length: n + 1 }, (_, i) => sideOf(mix(u0, u1, i / n), mix(v0, v1, i / n)));
    const whole = [...run(0, 0, 1, 0, 60), ...run(1, 0, 1, 1), ...run(1, 1, 0, 1)];
    form(c, (q) => trace(q, whole), '#256a70');
    for (const [u0, u1, v0, v1, colour, down] of FIELDS) {
      const field = [...run(u0, v0, u1, v0), ...run(u1, v0, u1, v1), ...run(u1, v1, u0, v1), ...run(u0, v1, u0, v0)];
      const [x, y] = sideOf((u0 + u1) / 2, (v0 + v1) / 2);
      form(c, (q) => trace(q, field), colour, orb(x - 80, y - 60, 230, mixHex(colour, '#fff0c0', 0.42), 0.5), sh(...sideOf((u0 + u1) / 2, mix(v0, v1, 1.1)), x, y, mixHex(colour, '#12184c', 0.4), 0.26), (q) => {
        const rows = down ? Math.round(15 * (u1 - u0) / 0.2) : 8;
        for (let i = 1; i < rows; i++) {
          const own = i / rows;
          const points = down ? run(mix(u0, u1, own), v0, mix(u0, u1, own), v1, 10) : run(u0, mix(v0, v1, own), u1, mix(v0, v1, own), 16);
          line(q, points.map(([px, py]) => [px, py + 2]), down ? 3.4 : 2, rgba(mixHex(colour, '#12184c', 0.6), down ? 0.5 : 0.28));
          line(q, points, 1.6, rgba(mixHex(colour, '#fff0c0', 0.55), down ? 0.55 : 0.3));
        }
      });
    }
    for (let i = 0; i < 900; i++) { // blades of grass over all of it, so that nothing looks printed
      const [x, y] = sideOf(random(), random() ** 1.3);
      const tall = 4 + 7 * random();
      form(c, [[x - 1, y], [x + 1, y], [x + 2 * (random() - 0.3), y - tall]], rgba(random() < 0.5 ? '#8fd0a0' : '#143a5a', 0.4));
    }
    // hedges between the fields
    for (const [u0, v0, u1, v1] of [[0.22, 0, 0.17, 0.36], [0, 0.17, 0.22, 0.18], [0.4, 0.02, 0.36, 0.42], [0.17, 0.4, 0.55, 0.46], [0.56, 0.02, 0.55, 0.46], [0.24, 0.42, 0.24, 0.62], [0, 0.6, 0.46, 0.66], [0.46, 0.5, 0.46, 0.7]]) {
      for (const [x, y] of evenly(run(u0, v0, u1, v1, 30), 26)) {
        const r = 5 + 5 * random();
        form(c, (q) => q.ellipse(x + 4 * (random() - 0.5), y - 0.4 * r, r, 0.85 * r, 0, 0, TURN), '#17405c', orb(x - 0.4 * r, y - 0.9 * r, r, '#6fc09a', 0.8));
      }
    }
    // the evening light on the crest
    const crest = run(0, 0, 0.82, 0, 60);
    form(c, (q) => trace(q, [...crest, ...crest.toReversed().map(([x, y]) => [x, y + 70])]), null, (q) => { for (let i = 0; i < 60; i += 3) orb(crest[i][0], crest[i][1] - 6, 62, '#ffc878', 0.5 * (1 - i / 75))(q); });
    line(c, crest, 3, rgba('#ffe2a4', 0.85));
  }
});

// ── what stands on it ──
const TONES = ['#112f55', '#1a5668', '#2f8a7c', '#7cc48e', '#ffdf9a'];
const tree = (kind) => art(`tree of the road ${kind}`, 150, 210, (c) => {
  c.translate(75, 200);
  form(c, limb([[0, 4], [1, -30], [0, -70]], [5, 4, 3], 10), '#241f58');
  if (kind < 3) crown(c, 0, -104, 27, 88, TONES, { seed: 40 + kind, count: 700, size: 7 });
  else crown(c, 0, -78, 62, 54, TONES, { seed: 40 + kind, count: 900, size: 7.5 });
}, 1.5);
const TREES = [ // x, y, height, kind
  [22, 414, 96, 3], [-20, 424, 118, 4], [62, 412, 84, 5], [292, 412, 122, 0], [326, 418, 134, 1], [360, 425, 126, 2], [396, 434, 138, 0], [432, 448, 124, 1],
  [58, 640, 104, 4], [18, 668, 128, 3], [108, 664, 92, 5], [300, 640, 100, 3], [352, 664, 86, 4], [470, 742, 104, 5], [236, 786, 120, 4], [180, 806, 96, 3], [388, 834, 112, 5],
  [1484, 442, 130, 1], [1522, 428, 140, 2], [1560, 418, 128, 0], [1598, 410, 142, 1], [1636, 404, 126, 2], [1888, 398, 96, 5], [1930, 404, 122, 4], [1972, 412, 104, 3],
  [1470, 640, 96, 4], [1520, 668, 112, 3], [1640, 620, 88, 5], [1696, 640, 104, 4], [1850, 610, 110, 3], [1902, 632, 126, 5], [1580, 806, 116, 4], [1730, 790, 104, 3], [1800, 820, 128, 5],
];
function trees(ctx, t) {
  for (const [i, [x, y, h, kind]] of TREES.entries()) {
    const wide = (h * 150) / 210;
    ctx.save();
    ctx.translate(x, y + 0.045 * h);
    ctx.transform(1, 0, 0.03 * Math.sin(1.7 * t + 0.02 * x) + 0.018 * Math.sin(3.1 * t + i), 1, 0, 0); // the wind goes over the hills
    ctx.drawImage(tree(kind), -wide / 2, -h, wide, h);
    ctx.restore();
  }
}
/** The lab where it was found: a white box with one round cyan window */
const lab = () => art('lab on the hill', 190, 170, (c) => {
  c.translate(95, 158);
  form(c, (q) => q.roundRect(-74, -92, 112, 94, 8), '#d9d6ee', sh(40, 0, -20, 0, '#6d66b0', 0.9), sh(0, 4, 0, -40, '#7a74b8', 0.6), sh(-78, 0, -40, 0, '#fff4dc', 0.9));
  form(c, (q) => q.roundRect(38, -58, 40, 60, 5), '#a7a2d2', sh(80, 0, 44, 0, '#4d4690', 0.9));
  form(c, (q) => q.roundRect(-80, -100, 124, 12, 5), '#f3efe2', sh(46, 0, -20, 0, '#9a94cc', 0.9));
  form(c, limb([[-52, -98], [-52, -138]], [2.4, 2], 6), '#6d66b0');
  form(c, (q) => q.arc(-52, -141, 5, 0, TURN), '#8fe6ff');
  form(c, (q) => q.rect(48, -34, 20, 36), '#2a2464');
  halo(c, -18, -46, 70, '#37bde0', 0.8, { grain: 0.2 });
  form(c, (q) => q.arc(-18, -46, 30, 0, TURN), '#2a2464');
  form(c, (q) => q.arc(-18, -46, 25, 0, TURN), '#8fe6ff', sh(-44, -20, -10, -60, '#0f7f9f', 0.8));
}, 2);
/** Your house at the other end, a light in its round window: 190 units wide and high, its foot 12 units above the lower edge */
export const yourHouse = () => art('house at the end of the road', 190, 190, (c) => {
  c.translate(95, 178);
  form(c, (q) => q.rect(22, -140, 18, 46), '#6a5ab0', sh(42, 0, 24, 0, '#2a2464', 0.8));
  form(c, [[-56, 2], [-56, -66], [0, -116], [56, -66], [56, 2]], '#e9dfe0', sh(60, 0, 0, 0, '#7d6cb4', 0.9), sh(0, 6, 0, -40, '#8a7abf', 0.5), sh(-60, 0, -20, 0, '#fff4dc', 0.8));
  form(c, [[-70, -58], [0, -122], [70, -58], [62, -48], [0, -104], [-62, -48]], '#4a3f98', sh(-70, -70, -10, -80, '#a892e0', 0.8), sh(70, -50, 20, -90, '#1d1a52', 0.8));
  halo(c, 0, -58, 60, '#ffb257', 0.9, { grain: 0.2 });
  form(c, (q) => q.arc(0, -58, 21, 0, TURN), '#4a3f98');
  form(c, (q) => q.arc(0, -58, 17, 0, TURN), '#ffe9b0', sh(-18, -40, 6, -66, '#ffa53e', 0.8));
  form(c, (q) => q.roundRect(-38, -30, 22, 32, [11, 11, 0, 0]), '#6a3f7a', sh(-14, 0, -34, 0, '#2a2464', 0.7));
  form(c, (q) => q.rect(18, -28, 24, 20), '#ffd98a', sh(42, -8, 20, -28, '#ff9f45', 0.7));
}, 2);
/** A street lamp, 100 units high, foot at (0, 0). The light itself is drawn later */
const lampPost = () => art('street lamp of the road', 60, 120, (c) => {
  c.translate(24, 114);
  form(c, limb([[0, 2], [0, -60], [2, -90], [16, -98]], [3.4, 2.6, 2.4, 2.2], 24), '#2a2464', sh(-5, 0, 1, 0, '#a892e0', 0.8));
  form(c, (q) => blob(q, [[8, -98, 1], [12, -106], [20, -107], [26, -98, 1]], { k: 0.4 }), '#3a3280', sh(6, -108, 18, -100, '#c9b6f0', 0.7));
  form(c, (q) => q.ellipse(17, -97.5, 8, 3.4, 0, 0, TURN), '#6d6a88');
}, 2);
const LAMPS = Array.from({ length: 40 }, (_, i) => 10 * i + 5); // forty of them, and exactly eighteen stand in the grey part
const glowSprite = () => soft('glow of a street lamp', 160, 160, (c) => { orbLight(c, 80, 80, 74, '#ffae4a', 0.85); orbLight(c, 80, 80, 34, '#ffe6ae', 1); }, 3, 1);
function orbLight(c, x, y, r, colour, a) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, rgba(colour, a));
  g.addColorStop(0.4, rgba(colour, 0.34 * a));
  g.addColorStop(1, rgba(colour, 0));
  c.fillStyle = g;
  c.fillRect(x - r, y - r, 2 * r, 2 * r);
}
/** grown(i) 0..1 = how far the post has come out of the ground */
function posts(ctx, grown) {
  const list = EDGES();
  for (const i of LAMPS) {
    const up = grown(i);
    if (up <= 0) continue;
    const e = list[i];
    const high = 0.62 * wideAt(e.p[1]) + 14;
    const [x, y] = [e.far[0] + 5 * e.n[0], e.far[1] + 5 * e.n[1]];
    ctx.drawImage(lampPost(), x - 0.24 * high, y - 1.14 * high * up, 0.6 * high, 1.2 * high * up);
  }
}
/** The lamps themselves. burns(i) 0..1 = how bright each one is */
function lampLight(ctx, t, grown, burns) {
  const list = EDGES();
  const headOf = (i) => {
    const e = list[i];
    const high = 0.62 * wideAt(e.p[1]) + 14;
    return { high, x: e.far[0] + 5 * e.n[0] + 0.17 * high, foot: e.far[1] + 5 * e.n[1], up: high * grown(i) };
  };
  const whole = ctx.globalAlpha;
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (const i of LAMPS) {
    const lit = burns(i);
    if (lit <= 0) continue;
    const { high, x, foot, up } = headOf(i);
    const r = 1.05 * high * (0.97 + 0.03 * Math.sin(2.3 * t + i));
    ctx.globalAlpha = whole * lit;
    ctx.drawImage(glowSprite(), x - r, foot - 0.93 * up - r, 2 * r, 2 * r);
  }
  ctx.restore();
  for (const i of LAMPS) {
    const lit = burns(i);
    const { high, x, foot, up } = headOf(i);
    if (lit > 0) form(ctx, (c) => c.ellipse(x, foot - 0.955 * up, 0.075 * high, 0.05 * high, 0, 0, TURN), rgba('#fff3cc', lit));
  }
}
const poolSprite = () => art('light of a street lamp on the road', 160, 160, (c) => form(c, (q) => q.rect(0, 0, 160, 160), null, orb(80, 80, 78, '#ffb03e', 0.85)));
/** The light that each lamp throws on the far half of the road. burns(i) 0..1 = how bright it is */
function pools(ctx, burns) {
  const list = EDGES();
  const whole = ctx.globalAlpha;
  ctx.save();
  ctx.beginPath();
  trace(ctx, strip(list, 0, PARTS));
  ctx.clip();
  for (const i of LAMPS) {
    const lit = burns(i);
    if (lit <= 0) continue;
    const { far, p, half } = list[i];
    const r = (0.62 * half + 14) * (80 / 78);
    ctx.globalAlpha = whole * lit;
    ctx.drawImage(poolSprite(), mix(far[0], p[0], 0.1) - r, mix(far[1], p[1], 0.1) - r, 2 * r, 2 * r);
  }
  ctx.restore();
}

const VAN = { w: 156, h: 112 };
/** A small delivery van that drives to the right, 150 units long, its wheels at (0, 0). In its round window stands the medicine */
const drawVan = (c) => {
  c.translate(VAN.w / 2, VAN.h - 12);
  form(c, (q) => q.ellipse(0, 3, 72, 7, 0, 0, TURN), rgba('#0c0b2c', 0.45));
  form(c, (q) => blob(q, [[24, -10, 1], [24, -74, 1], [48, -72], [62, -44], [72, -36], [74, -10, 1]], { k: 0.4 }), '#efe6d6', sh(80, 0, 40, -20, '#8a7abf', 0.9), sh(0, -2, 0, -34, '#7a6cb4', 0.7));
  form(c, (q) => blob(q, [[33, -40, 1], [33, -64, 1], [47, -62], [57, -40, 1]], { k: 0.4 }), '#2a2a72', sh(30, -66, 48, -46, '#8fe6ff', 0.6));
  form(c, (q) => q.roundRect(-74, -90, 100, 82, 12), '#fbf4e4', sh(30, 0, -20, 0, '#9a8cc8', 0.85), sh(0, -4, 0, -44, '#8a7abf', 0.6), sh(-78, -92, -40, -60, '#ffffff', 0.9));
  form(c, (q) => { q.rect(-74, -24, 148, 9); }, '#6a55c0', sh(74, 0, 0, 0, '#352a80', 0.7));
  form(c, (q) => q.arc(-24, -55, 27, 0, TURN), '#3b2f86');
  form(c, (q) => q.arc(-24, -55, 23, 0, TURN), '#4a2f5e', orb(-24, -52, 26, '#ffb84a', 1));
  form(c, (q) => ampouleShape(q, -24, -54, 40), '#f6cf62', sh(-10, 0, -26, 0, '#c07a2c', 0.8), sh(-36, 0, -26, 0, '#fffbe2', 0.9));
  form(c, (q) => q.roundRect(-30.5, -79, 13, 9, 2.5), '#7a5fd0');
  form(c, (q) => q.roundRect(68, -22, 9, 11, 4), '#fff3cc');
  for (const x of [-44, 46]) {
    form(c, (q) => q.arc(x, -9, 16, 0, TURN), '#17143f', sh(x - 14, -24, x, -10, '#6d62ab', 0.7));
    form(c, (q) => q.arc(x, -9, 6.5, 0, TURN), '#c9c2e4', sh(x + 6, -2, x - 3, -11, '#6d62ab', 0.8));
  }
};
const vanPicture = () => art('van with a medicine', VAN.w, VAN.h, drawVan, 2);
/** The van that is caught in the grey part, once more: a passage lays something over the road and needs it on top. dark 0..1 = how far it has gone into the night. Same place as in the picture */
export function vanThatWaits(ctx, dark) {
  const step = Math.round(12 * dark) / 12;
  const picture = art(`van in the dark ${step}`, VAN.w, VAN.h, (c) => {
    c.save();
    drawVan(c);
    c.restore();
    c.globalCompositeOperation = 'saturation';
    c.fillStyle = 'rgb(122,122,134)';
    c.fillRect(0, 0, VAN.w, VAN.h);
    c.globalCompositeOperation = 'source-over';
    c.fillStyle = rgba('#0c0d38', 0.86 * step);
    c.fillRect(0, 0, VAN.w, VAN.h);
    c.globalCompositeOperation = 'destination-in';
    c.drawImage(vanPicture(), 0, 0, VAN.w, VAN.h);
    c.globalCompositeOperation = 'source-over';
  }, 5);
  const [[x, y], [ax, ay], [bx, by]] = [WAY[176], WAY[169], WAY[184]];
  const [angle, wide] = [Math.atan2(by - ay, bx - ax), wideAt(y)];
  const size = (1.06 * wide) / 100;
  ctx.save();
  ctx.translate(x - 0.2 * wide * Math.sin(angle), y + 0.2 * wide * Math.cos(angle));
  ctx.rotate(angle);
  ctx.drawImage(picture, (-VAN.w / 2) * size, (12 - VAN.h) * size, VAN.w * size, VAN.h * size);
  ctx.restore();
}
/** [part of the road it comes from, when, part where it stops, when]. The first one is caught in the grey part, two wait before it, and one has been through already and brings its medicine home */
const vansOf = (q) => [
  [104, q.a - 1.1, 176, q.dead + 0.95], [40, q.a - 1, 97, q.patient + 0.2], [-8, q.a - 0.6, 70, q.nothing + 0.2], [290, q.a - 1.4, 388, q.tested + 0.3],
].map(([from, start, to, end]) => ({ at: (t) => mix(from, to, smooth(start, end, t)), to }));
/** Draws them on any line of points that has the 401 parts of the road */
function vans(ctx, t, q, points, lights) {
  for (const van of vansOf(q)) {
    const i = van.at(t);
    if (i < 1) continue;
    const [k, share] = [Math.floor(clamp(i, 0, PARTS - 1)), i % 1];
    const [a, b] = [points[k], points[k + 1]];
    const [p0, p1] = [points[Math.max(0, k - 7)], points[Math.min(PARTS, k + 8)]];
    const angle = Math.atan2(p1[1] - p0[1], p1[0] - p0[0]);
    const [x, y] = [mix(a[0], b[0], share), mix(a[1], b[1], share)];
    const wide = wideAt(y);
    const size = (1.06 * wide) / 100;
    const grey = greyAt(i, t, q);
    const there = clamp((i - 1) / 5);
    ctx.save();
    ctx.globalAlpha *= there;
    ctx.translate(x - 0.2 * wide * Math.sin(angle), y + 0.2 * wide * Math.cos(angle));
    ctx.rotate(angle);
    ctx.translate(0, -0.6 * size * (1 - grey) * Math.abs(Math.sin(9 * t + k)));
    ctx.drawImage(vanPicture(), (-VAN.w / 2) * size, (12 - VAN.h) * size, VAN.w * size, VAN.h * size);
    ctx.restore();
    if (grey < 1) lights.push({ x: x + 0.72 * wide * Math.cos(angle) + 0.02 * wide, y: y + 0.72 * wide * Math.sin(angle) + 0.02 * wide, angle, wide, a: there * (1 - grey) });
  }
}

/** The empty couch with its lamp. k = px per unit, the couch is 250 units long, its feet at (x, y). awake 1..0 = the lamp shines on it … it hangs down */
function couch(ctx, x, y, k, awake) {
  scaled(ctx, x, y, k, (c) => {
    form(c, (q) => q.ellipse(6, 4, 150, 13, 0, 0, TURN), rgba('#0b1034', 0.5));
    // the lamp behind it
    const sleeps = 1 - awake;
    const bow = [[88, -150], [88, -218], [88 + 40 * Math.cos(mix(-2.2, -2.75, sleeps)), -218 + 40 * Math.sin(mix(-2.2, -2.75, sleeps))]];
    const last = [bow[2][0] + 44 * Math.cos(mix(-3.05, -4.45, sleeps)), bow[2][1] + 44 * Math.sin(mix(-3.05, -4.45, sleeps))];
    form(c, limb([[88, 0], [88, -150]], [4, 3.4], 6), '#4a4690', sh(82, 0, 90, 0, '#c9c2f0', 0.8));
    form(c, (q) => q.roundRect(66, -7, 46, 9, 4), '#3a3680');
    if (awake > 0) {
      c.save();
      c.globalCompositeOperation = 'screen';
      const g = c.createLinearGradient(last[0], last[1], last[0] - 20, -90);
      g.addColorStop(0, rgba('#ffe6b0', 0.55 * awake));
      g.addColorStop(1, rgba('#ffc878', 0.06 * awake));
      c.fillStyle = g;
      c.beginPath();
      trace(c, [[last[0] - 22, last[1] + 4], [last[0] + 20, last[1] + 8], [70, -88], [-96, -88]]);
      c.fill();
      c.restore();
    }
    form(c, limb([...bow, last], [3.4, 3, 2.8, 2.8], 34), '#4a4690', sh(80, -240, 96, -210, '#c9c2f0', 0.7));
    c.save();
    c.translate(...last);
    c.rotate(mix(-0.12, 0.62, sleeps));
    form(c, (q) => blob(q, [[-31, 9, 1], [-24, -9], [0, -19], [24, -9], [31, 9, 1]], { k: 0.45 }), '#5a54a4', sh(-30, -18, 6, 0, '#e4defa', 0.8), sh(32, 10, 4, 0, '#2a2668', 0.7));
    form(c, (q) => q.ellipse(0, 9, 31, 5.5, 0, 0, TURN), mixHex('#3a3670', '#fff3cc', Math.round(12 * awake) / 12));
    c.restore();
    // legs, cushion, the raised head end, a strip of paper and a pillow nobody has touched
    for (const px of [-74, 92]) form(c, limb([[px, -66], [px, 0]], [4.4, 4], 6), '#3a3680', sh(px - 5, 0, px + 1, 0, '#b6aef0', 0.8));
    form(c, limb([[-74, -20], [92, -20]], [3, 3], 6), '#3a3680');
    form(c, (q) => q.roundRect(-84, -72, 188, 10, 5), '#322e74');
    form(c, (q) => q.roundRect(-72, -96, 182, 27, 11), '#3aa2ae', sh(0, -66, 0, -90, '#1b4a78', 0.85), sh(0, -98, 0, -86, '#c9f2ec', 0.85));
    c.save();
    c.translate(-70, -84);
    c.rotate(0.62);
    form(c, (q) => q.roundRect(-92, -14, 100, 26, 11), '#3aa2ae', sh(0, 14, 0, -6, '#1b4a78', 0.85), sh(0, -16, 0, -4, '#c9f2ec', 0.85));
    form(c, (q) => q.roundRect(-84, -29, 46, 19, 9), '#f6efe2', sh(0, -8, 0, -26, '#9a94cc', 0.8));
    c.restore();
    form(c, (q) => blob(q, [[-52, -99, 1], [96, -99], [112, -94], [115, -60], [113, -34, 1], [103, -36, 1], [105, -62], [100, -88], [90, -92], [-52, -92, 1]], { k: 0.3 }), '#f6efe2', sh(120, 0, 100, 0, '#a9a2d0', 0.7), sh(0, -88, 0, -98, '#c9c3e2', 0.6));
  });
}
/** The outline of the cloth when it lies over the microscope, from the top to the right. Units of the microscope */
const COVERED = [[-26, -326], [14, -322], [44, -286], [88, -226], [104, -150], [112, -76], [122, -8], [96, -14], [74, -4], [50, -13], [26, -3], [2, -13], [-24, -3], [-50, -13], [-74, -4], [-96, -13], [-120, -6], [-108, -72], [-94, -132], [-78, -206], [-60, -286]];
/** The microscope. k = px per unit, it is 310 units high, its foot at (x, y). covered 0..1 = a cloth drops over it from above. It comes out from behind the board, which is drawn after it */
function microscope(ctx, x, y, k, covered) {
  scaled(ctx, x, y, k, (c) => {
    form(c, (q) => q.ellipse(14, 4, 132, 14, 0, 0, TURN), rgba('#0b1034', 0.55));
    if (covered < 1) {
      const metal = (path, tone, ...more) => form(c, path, tone, ...more);
      const [lit, dark] = ['#a7a4ee', '#14143f'];
      metal((q) => blob(q, [[-92, 2, 1], [-92, -16], [-70, -30], [20, -34], [70, -46], [98, -26], [98, 2, 1]], { k: 0.4 }), '#34368a', sh(0, 6, 0, -34, dark, 0.85), sh(-98, -40, -40, -16, lit, 0.8));
      metal(limb([[60, -30], [88, -110], [80, -190], [28, -232]], [24, 20, 18, 20], 40), '#34368a', sh(112, 0, 76, 0, dark, 0.85), sh(40, -240, 74, -180, lit, 0.7));
      metal((q) => q.roundRect(-84, -112, 142, 15, 5), '#4a4ca4', sh(0, -94, 0, -108, dark, 0.8), sh(-88, 0, -30, 0, lit, 0.7)); // the stage with a slide of glass on it
      metal((q) => q.roundRect(-58, -117, 60, 6, 2), '#8fe6ff', sh(4, 0, -40, 0, '#0f7f9f', 0.7));
      metal((q) => q.roundRect(-48, -96, 40, 30, 6), '#2a2c74', sh(-50, 0, -30, 0, lit, 0.6));
      c.save();
      c.translate(-26, -158);
      c.rotate(-0.12);
      metal((q) => q.roundRect(-9, 2, 18, 38, 4), '#d79f38', sh(10, 0, -4, 0, '#6a3f24', 0.8), sh(-10, 0, -2, 0, '#fff2c0', 0.8));
      metal((q) => q.roundRect(-22, -10, 44, 17, 8), '#c9ccff', sh(24, 0, -6, 0, '#4a4690', 0.9));
      metal((q) => q.roundRect(-17, -118, 34, 110, 7), '#34368a', sh(20, 0, -4, 0, dark, 0.85), sh(-20, 0, -6, 0, lit, 0.8));
      metal((q) => q.roundRect(-20, -78, 40, 12, 4), '#d79f38', sh(22, 0, -4, 0, '#6a3f24', 0.8), sh(-22, 0, -8, 0, '#fff2c0', 0.8));
      metal((q) => q.roundRect(-13, -150, 26, 34, 5), '#d79f38', sh(15, 0, -4, 0, '#6a3f24', 0.8), sh(-15, 0, -5, 0, '#fff2c0', 0.8));
      metal((q) => q.ellipse(0, -150, 15, 5, 0, 0, TURN), '#1b1b52');
      c.restore();
      for (const [px, py, r] of [[84, -128, 22], [84, -76, 14]]) metal((q) => q.arc(px, py, r, 0, TURN), '#d79f38', sh(px + r, py + r, px - 0.2 * r, py - 0.2 * r, '#6a3f24', 0.85), sh(px - r, py - r, px, py, '#fff2c0', 0.75), (q) => form(q, (z) => z.arc(px, py, 0.4 * r, 0, TURN), '#8f6126'));
    }
    if (covered <= 0) return;
    const fall = clamp(covered / 0.55) ** 1.8; // it falls faster and faster, then its hem swings out and comes to rest
    const rest = clamp((covered - 0.55) / 0.45);
    const flare = 0.3 * Math.sin(Math.PI * Math.min(1, fall)) + 0.17 * Math.sin(3 * Math.PI * rest) * (1 - rest) ** 1.5;
    const put = ([px, py]) => {
      const low = clamp((py + 326) / 326); // 0 at its top, 1 at the hem
      return [px * (1 + flare * low ** 1.6), py - 345 * (1 - fall) + 12 * flare * low * Math.sin(0.09 * px + 16 * covered)];
    };
    const points = memo('cloth on the microscope', () => resample(COVERED, 120)).map(put);
    form(c, (q) => trace(q, points), '#a19ace', sh(136, -60, 10, -170, '#4d4690', 0.85), sh(-116, -300, -10, -190, '#efeafc', 0.85),
      (q) => { // folds hang from its highest point, and little stars are printed on it
        for (const [top, foot, deep] of [[[-30, -300], [-84, -4], 0.7], [[-14, -306], [-38, -4], 0.5], [[4, -300], [14, -4], 0.62], [[40, -268], [62, -6], 0.58], [[80, -210], [100, -8], 0.55]]) form(q, limb([top, [mix(top[0], foot[0], 0.35), mix(top[1], foot[1], 0.5)], foot].map(put), [1, 5, 8], 16), rgba('#5a5398', deep));
        const random = prng(2377);
        for (let i = 0; i < 26; i++) {
          const [px, py] = put([-96 + 200 * random(), -290 + 270 * random()]);
          form(q, Array.from({ length: 10 }, (_, n) => { const [r, angle] = [n % 2 ? 2.3 : 5.4, (n / 10) * TURN - Math.PI / 2]; return [px + r * Math.cos(angle), py + r * Math.sin(angle)]; }), rgba('#fbf4e4', 0.95));
        }
      });
    form(c, limb(points.slice(38, 92).filter((_, i) => i % 3 === 0), [3.2, 3.2], 60), '#fbf4e4'); // the border of the cloth
  });
}

// ── the board ──
const BOARD = { x: 960, y: 238, w: 600 };
const poster = () => art('45 percent', 640, 360, (c) => {
  form(c, (q) => q.rect(0, 0, 640, 360), '#e6e1ee', sh(640, 360, 200, 120, '#a29bc8', 0.75), sh(0, 0, 220, 160, '#fffaf0', 0.8));
  for (const x of [213, 427]) form(c, (q) => q.rect(x - 1, 0, 2, 360), rgba('#8f88b8', 0.5)); // it was glued on in three strips
  type(c, '45%', 320, 178, { size: 208, color: '#1b1750', align: 'center' });
  type(c, 'DEAD TIME', 320, 274, { size: 92, color: '#1b1750', align: 'center' });
  type(c, 'MARTY MAKARY’S FIGURE', 321, 326, { size: 28, font: 'sans', weight: 700, sp: 2.6, color: '#4d4690', align: 'center' });
}, 2);
/** The two legs of the board, they stand behind everything in the valley. stands 0..1 = how far they have come down */
function legs(ctx, { x, y, w }, stands) {
  const [h, k] = [(w * 9) / 16, w / 640];
  if (stands > 0) for (const side of [-1, 1]) form(ctx, (c) => c.rect(x + side * 262 * k - 10, y + 0.4 * h, 20, (0.1 * h + 236) * stands), '#2c2668', sh(x + side * 262 * k - 12, 0, x + side * 262 * k + 2, 0, '#8a7cc8', 0.8));
}
/** The board at the roadside: at = { x, y, w } on the screen, film(ctx) = what still runs on it, rolled 0..1 = how far the poster has come down over it, frame 0..1 = its dark frame */
function board(ctx, { x, y, w }, { film = null, rolled = 1, frame = 1 }) {
  const h = (w * 9) / 16;
  const k = w / 640;
  if (frame > 0) {
    ctx.save();
    ctx.globalAlpha *= frame;
    form(ctx, (c) => c.roundRect(x - w / 2 - 14, y - h / 2 - 14, w + 28, h + 28, 8), '#2c2668', sh(0, y + h / 2 + 14, 0, y, '#110f38', 0.9), sh(x - w / 2 - 14, y - h / 2 - 14, x - w / 6, y - h / 6, '#a08fe0', 0.8));
    ctx.restore();
  }
  ctx.save();
  ctx.translate(x - w / 2, y - h / 2);
  ctx.beginPath();
  ctx.rect(0, 0, w, h);
  ctx.clip();
  if (film) {
    ctx.save();
    ctx.scale(w / W, w / W);
    film(ctx);
    ctx.restore();
  }
  if (rolled > 0) {
    ctx.scale(k, k);
    const low = 360 * rolled;
    if (rolled < 1) form(ctx, (c) => c.rect(0, low, 640, 46), null, sh(0, low - 10, 0, low + 44, '#0b0a2c', 0.8));
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, 640, low);
    ctx.clip();
    ctx.drawImage(poster(), 0, 0, 640, 360);
    ctx.restore();
    if (rolled < 1) form(ctx, (c) => c.rect(0, low - 24, 640, 28), '#f3eef6', sh(0, low + 4, 0, low - 12, '#6d66a8', 0.9), sh(0, low - 26, 0, low - 16, '#8f88b8', 0.7));
  }
  ctx.restore();
}

// ── the picture ──
/** Where the colours have gone, as a mask of soft edges on the land and exact ones on the road */
function greyMask(t, q) {
  const [picture, c] = memo('grey part of the road', () => canvas(W + 120, H + 120));
  c.reset();
  const list = EDGES();
  const now = front(t, q);
  const edge = list[Math.min(PARTS, Math.round(now))].p[0];
  c.save();
  c.translate(60, 60);
  c.save();
  c.translate(975, 760);
  c.scale(1, 0.62);
  const g = c.createRadialGradient(0, 0, 0, 0, 0, 720);
  for (const [at, a] of [[0, 1], [0.6, 1], [0.74, 0.72], [0.88, 0.22], [1, 0]]) g.addColorStop(at, `rgba(122,122,134,${a})`);
  c.fillStyle = g;
  c.fillRect(-1200, -1400, 2400, 3000);
  c.restore();
  c.restore();
  c.globalCompositeOperation = 'destination-in';
  const far = edge + 60 + 200 * smooth(0.8, 1, lin(...q.wave, t)); // px of the canvas
  const wave = c.createLinearGradient(far - 90, 0, far + 130, 0);
  wave.addColorStop(0, '#000');
  wave.addColorStop(1, `rgba(0,0,0,${smooth(0.9, 1, lin(...q.wave, t))})`);
  c.fillStyle = wave;
  c.fillRect(0, 0, W + 120, H + 120);
  c.globalCompositeOperation = 'destination-out';
  c.translate(60, 60);
  c.fillStyle = '#000';
  for (const [from, to] of [[0, DEAD], [ALIVE, PARTS]]) { c.beginPath(); trace(c, strip(list, from, to, -0.02, 1.12)); c.fill(); }
  c.globalCompositeOperation = 'source-over';
  c.fillStyle = 'rgb(122,122,134)';
  if (now > DEAD + 1) { c.beginPath(); trace(c, strip(list, DEAD, Math.round(now), 0, 1.1)); c.fill(); }
  return picture;
}
/**
 * The whole picture. road = whether the painted road lies there already (the passage brings its own), line = the points the vans drive on, grown(i) = how far the lamps have come out of the ground,
 * burns(i) = how bright they are, at = where the board stands, film(ctx), rolled, frame as in board(), stands as in legs() · over(ctx, lit) = a road of its own above everything on the land, before the vans come
 */
function countryside(ctx, t, q, { road = true, line: points = WAY, grown = () => 1, burns = () => 1, at = BOARD, film = null, rolled = 1, stands = 1, frame = 1, over = null } = {}) {
  ctx.drawImage(land(), -60, -60);
  const list = EDGES();
  const now = front(t, q);
  const lit = (i) => burns(i) * (1 - greyAt(i, t, q));
  if (road) {
    ctx.save();
    ctx.drawImage(roadPainting(false), -60, -60);
    if (now > DEAD) {
      ctx.beginPath();
      trace(ctx, strip(list, DEAD, Math.round(now), -0.4, 1.4));
      ctx.clip();
      ctx.drawImage(roadPainting(true), -60, -60);
    }
    ctx.restore();
    pools(ctx, lit);
  }
  trees(ctx, t);
  ctx.drawImage(lab(), 30, 340, 172, 154);
  ctx.drawImage(yourHouse(), 1722, 296, 176, 176);
  personF(ctx, 1744, 470, 74, { t, look: CAST.you, back: 0, turn: -0.4, arms: 'down', l: 0.6, r: 0.8 }); // you, waiting at the end of the road
  const still = smooth(q.wave[0], q.wave[1], t);
  // mist lies in the valley as soon as it is still: everything that stands there is dark before it
  if (still > 0) halo(ctx, 960, 600, 520, '#d5d1e2', 0.86 * still, { flat: 0.36, op: 'source-over', grain: 0.16 });
  legs(ctx, at, stands);
  posts(ctx, grown);
  const lights = [];
  couch(ctx, 806, 716, 1.02, 1 - smooth(q.patient + 0.06, q.treated + 0.02, t));
  microscope(ctx, 1130, 724, 0.92, lin(q.nothing - 0.3, q.nothing + 0.72, t));
  over?.(ctx, lit);
  board(ctx, at, { film, rolled, frame });
  vans(ctx, t, q, points, lights);
  // the colours go out of the valley, and with them the light
  if (now > DEAD) {
    const mask = greyMask(t, q);
    const gone = smooth(0, 0.24, lin(...q.wave, t)); // left of the road's grey part the fields lose their colour little by little
    ctx.save();
    ctx.globalCompositeOperation = 'saturation';
    ctx.globalAlpha = 0.9 * gone;
    ctx.drawImage(mask, -60, -60);
    ctx.globalCompositeOperation = 'source-over'; // and it looks dusty
    ctx.globalAlpha = 0.16 * gone;
    ctx.drawImage(mask, -60, -60);
    ctx.restore();
  }
  lampLight(ctx, t, grown, lit);
  for (const { x, y, angle, wide, a } of lights) {
    halo(ctx, x, y, 0.42 * wide, '#ffd28a', 0.9 * a, { grain: 0.05 });
    halo(ctx, x + 0.75 * wide * Math.cos(angle), y + 0.75 * wide * Math.sin(angle) + 0.1 * wide, 0.8 * wide, '#ffc060', 0.4 * a, { flat: 0.4, rot: angle, grain: 0.1 });
  }
}
/** Dark crowns close to us in the two lower corners */
const near = (n) => soft(`crown close to us ${n}`, 620, 460, (c) => crown(c, 310, 250, 270, 180, ['#070923', '#0a0e30', '#10184a', '#1b2f66', '#40549a'], { seed: 70 + n, count: 900, size: 20 }), 7, 2);
/** there 0..1 = how far they have come up from below */
function foreground(ctx, t, there = 1) {
  if (there <= 0) return;
  for (const [n, x, y, size, side] of [[0, -190, 850, 1, 1], [1, 1560, 842, 1.06, -1]]) {
    ctx.save();
    ctx.translate(x + 310 * size, y + 460 * size + 330 * (1 - there));
    ctx.transform(1, 0, side * 0.012 * Math.sin(1.2 * t + n), 1, 0, 0);
    ctx.drawImage(near(n), -310 * size, -460 * size, 620 * size, 460 * size);
    ctx.restore();
  }
  form(ctx, (c) => c.rect(-60, 960, W + 120, 180), null, sh(0, 1130, 0, 950, '#080a2a', 0.8 * there));
}

/** 2.37 */
export function roadPicture(ctx, t, s) {
  const q = roadPlan(s);
  const closer = 1 + 0.045 * s2(lin(q.a + 0.3, q.b + 0.6, t));
  through(ctx, { x: 960, y: 560, r: 100 }, { x: 960, y: 560, r: 100 * closer }, (c) => countryside(c, t, q));
  foreground(ctx, t);
}

// ── out of the real film ──
/** The frame of the film as 401 points: from the middle of its upper side to the left, down, along its foot and up again */
function frameLine({ x, y, w }, out) {
  const [a, b, r] = [w / 2 + out, (w * 9) / 32 + out, 40];
  const corner = (cx, cy, from) => Array.from({ length: 13 }, (_, i) => { const angle = from - (i / 12) * (Math.PI / 2); return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)]; });
  return evenly([[x, y - b], ...corner(x - a + r, y - b + r, -Math.PI / 2), ...corner(x - a + r, y + b - r, -Math.PI), ...corner(x + a - r, y + b - r, Math.PI / 2), ...corner(x + a - r, y - b + r, 0), [x, y - b]], PARTS + 1);
}
/** Directions and lengths of its 400 parts, turned on without jumps */
function parts(points, first) {
  let before = first;
  return points.slice(1).map(([x, y], i) => {
    const [dx, dy] = [x - points[i][0], y - points[i][1]];
    const turn = Math.atan2(dy, dx) - before;
    before += Math.atan2(Math.sin(turn), Math.cos(turn));
    return [before, Math.hypot(dx, dy)];
  });
}
/** The frame opens at the top and is bent into the road like a wire. share 0 = the frame, 1 = the road. Its foot moves first, its two ends come last */
function wire(frame, share) {
  const [one, other] = [parts(frame, Math.PI), memo('parts of the road', () => parts(WAY, 0))];
  const late = (i) => smooth(0, 1, clamp(share * 1.45 - 0.45 * Math.abs(i - 200) / 200));
  const bent = one.map(([angle, long], i) => { const e = late(i); return [mix(angle, other[i][0], e), mix(long, other[i][1], e)]; });
  const middle = smooth(0, 1, clamp(share * 1.45));
  const points = [];
  points[200] = [mix(frame[200][0], WAY[200][0], middle), mix(frame[200][1], WAY[200][1], middle)];
  for (let i = 200; i < PARTS; i++) points[i + 1] = [points[i][0] + bent[i][1] * Math.cos(bent[i][0]), points[i][1] + bent[i][1] * Math.sin(bent[i][0])];
  for (let i = 199; i >= 0; i--) points[i] = [points[i + 1][0] - bent[i][1] * Math.cos(bent[i][0]), points[i + 1][1] - bent[i][1] * Math.sin(bent[i][0])];
  return points;
}
/** 2.36 → 2.37 */
export const frameIsARoad = {
  k: 'fn',
  lead: 0.14,
  dur: 1.3, // the frames of the film last 1.5 seconds longer than the film
  fn(ctx, u, clip, after, t, s) {
    if (u === 0) return clip(ctx);
    if (u >= 1) return after(ctx);
    const q = roadPlan(s);
    const small = s2(lin(0, 0.5, u));
    const w = Math.exp(mix(Math.log(W), Math.log(BOARD.w), small));
    const along = (W - w) / (W - BOARD.w);
    const at = { x: 960, y: mix(540, BOARD.y, along), w };
    const open = lin(0.33, 0.88, u);
    const points = wire(frameLine(at, 54), open);
    const wide = ([, y]) => mix(92, wideAt(y), smooth(0.4, 1, open));
    const seconds = q.a - 0.9 + 1.3 * u;
    const later = (i, from, long) => smooth(0, 1, clamp((u - from - 0.06 * Math.abs(i - 200) / 200) / long)); // the middle of the road lies there first
    const lay = (c, lit) => {
      const list = edges(points, wide);
      const floats = 1 - smooth(0.5, 1, open);
      if (floats > 0) for (let i = 0; i < 4; i++) form(c, (z) => trace(z, strip(list, 0, PARTS).map(([x, y]) => [x + (3 + 5 * i) * floats, y + 9 + (3 + 9 * i) * floats])), rgba('#070a2c', 0.12));
      layRoad(c, list, ALIVE_ROAD);
      pools(c, lit);
    };
    countryside(ctx, t, q, {
      road: open >= 1, line: points, at, film: clip, rolled: lin(q.dead - 0.27, q.dead + 0.2, seconds), frame: smooth(0.3, 0.5, u), stands: smooth(0.42, 0.72, u),
      grown: (i) => later(i, 0.66, 0.26),
      burns: (i) => later(i, 0.76, 0.18),
      over: (c, lit) => {
        if (open < 1) return lay(c, lit);
        // now it is exactly the painted road, only above all that stands on the land. So it gives way to that one, as one picture
        const [picture, own] = memo('road that has just landed', () => canvas(W + 120, H + 120));
        own.reset();
        own.translate(60, 60);
        lay(own, lit);
        c.save();
        c.globalAlpha *= 1 - smooth(0.88, 1, u);
        c.drawImage(picture, -60, -60);
        return c.restore();
      },
    });
    foreground(ctx, t, smooth(0.12, 0.66, u));
  },
};
