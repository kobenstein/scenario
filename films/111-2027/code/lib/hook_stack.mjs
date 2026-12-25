// H.06 to H.09 · Your house on its hill, and over it the ten years of the machines, one above the other. One comes down to you, nine stay up there and circle.
import { art, at, bk, blob, clamp, mixHex, form, H, halo, lin, memo, mix, osc, P, plate, prng, rgba, s2, sh, type, W } from '../../../../bausatz/index.mjs';
import { PANE, smallHouse } from './home.mjs';
import { morning } from './hook_morning.mjs';
import { timesOf, zoomBetween } from './passage.mjs';
import { eye, holding, LEVELS, skyRing, underTheStack } from './ring.mjs';
import { measure, rolling } from './signs.mjs';
import { firTree } from './trees.mjs';
import { snow } from './winter.mjs';

/** Night above, and the first light along the horizon. Its lower edge is the horizon. */
const HIGH = 2300;
const sky = () => memo('sky before sunrise', () => plate(2120, HIGH, (x, y) => {
  const up = (HIGH - y) / 1000; // 0 = horizon
  const side = Math.abs(x - 1060) / 1500;
  return clamp(1 - (up * (1.12 + 0.9 * side)) ** 0.62);
}, [[0, '#070a26'], [0.22, '#0d1445'], [0.42, '#1f2b78'], [0.62, '#5c4a9c'], [0.8, '#c2708c'], [0.92, '#ffab6e'], [1, '#ffd58e']], { grain: 0.3, seed: 41 }));

/** Stars far away, in all directions above the horizon */
const stars = () => memo('stars over the house', () => {
  const random = prng(42);
  return Array.from({ length: 420 }, () => {
    const [round, height, size] = [random() * 2 * Math.PI, Math.asin(0.12 + 0.88 * random()), random() ** 3];
    return { to: [9000 * Math.cos(height) * Math.sin(round), 9000 * Math.sin(height), 9000 * Math.cos(height) * Math.cos(round)], size, phase: random() * 7, low: height < 0.35 };
  });
});

/** A line of hills as a cut-out at depth z: heights along x in metres */
function hillLine(ctx, see, z, points, bottom, colour, ...steps) {
  const line = points.map(([x, y]) => see([x, y, z]));
  if (line.some((point) => point[3] < 1)) return;
  if (Math.min(...line.map((point) => point[1])) > H + 60) return;
  form(ctx, (c) => blob(c, [...line.map(([x, y]) => [x, y]), [line.at(-1)[0], Math.max(H + 80, bottom), 1], [line[0][0], Math.max(H + 80, bottom), 1]], { k: 0.5 }), colour, ...steps);
}

// [depth in metres, heights along x, colour, light from the horizon, trees on it]
const LAND = [
  { z: 520, line: [[-420, 8], [-300, 24], [-200, 10], [-120, 28], [-40, 12], [40, 20], [130, 34], [210, 14], [320, 26], [430, 10]], tone: '#5a479c', lit: '#e58f86' },
  { z: 300, line: [[-300, -2], [-220, 7], [-140, -3], [-70, 5], [0, -4], [70, 2], [150, 9], [230, 0], [300, 5]], tone: '#4a4aa6', lit: '#b98bc4', trees: 26, high: 9 },
  { z: 170, line: [[-190, -9], [-130, -4], [-80, -13], [-30, -10], [30, -15], [90, -7], [140, -11], [190, -5]], tone: '#4650ae', lit: '#9f9ae0', trees: 34, high: 10 },
  { z: 84, line: [[-120, -15], [-80, -19], [-46, -26], [0, -30], [50, -25], [84, -18], [120, -13]], tone: '#3d49a6', lit: '#8f9ae6', trees: 22, high: 9 },
];
const HILL = [[-64, -19], [-44, -12.5], [-26, -4.9], [-13, -0.8], [0, 0.15], [13, -0.7], [27, -4.7], [46, -12], [66, -19]];
const heightAt = (line, x) => {
  const i = Math.max(1, line.findIndex(([px]) => px >= x));
  const [[x0, y0], [x1, y1]] = [line[i - 1], line[i]];
  return mix(y0, y1, s2((x - x0) / (x1 - x0)));
};
/** Trees that stand on a line of hills, always in groups */
const woods = LAND.map(({ line, trees = 0, high = 0 }, layer) => {
  const random = prng(48 + layer);
  const groups = Array.from({ length: 6 }, () => mix(line[0][0], line.at(-1)[0], random()));
  return Array.from({ length: trees }, () => {
    const x = clamp(groups[Math.floor(random() * 6)] + (random() - 0.5) * high * 7, line[0][0] + 1, line.at(-1)[0] - 1);
    return { x, y: heightAt(line, x) - 0.6, high: high * (0.6 + 0.7 * random()), seed: Math.floor(random() * 4) };
  }).filter(({ x }) => layer !== 3 || x < 28 || x > 88) // “1 year for you” stands there
    .sort((one, other) => one.x - other.x);
});
/** Your own city lies far out in the valley */
const town = () => memo('town in the valley', () => {
  const random = prng(49);
  return Array.from({ length: 170 }, () => {
    const spread = (random() + random() + random()) / 1.5 - 1;
    return { x: 215 + 95 * spread, y: 3 + 9 * random() ** 2 * (1 - Math.abs(spread)), size: 0.5 + random(), phase: random() * 7 };
  });
});

/** Sky, hills and the hill of the house for any camera. k = px per metre at the house, gold and cyan 0..1 = light of the rings on the snow */
function valley(ctx, see, t, { gold = 0, cyan = 0, k }) {
  const horizon = see([0, 16, 100000]);
  const line = horizon[3] > 1 ? Math.min(horizon[1], H + 1500) : H + 1500;
  ctx.fillStyle = '#070a26';
  ctx.fillRect(-60, -60, W + 120, H + 120);
  ctx.drawImage(sky(), -100, line - HIGH + 30);
  for (const { to, size, phase, low } of stars()) {
    const [x, y, , deep] = see(to);
    if (deep < 1 || x < -10 || x > W + 10 || y < -10 || y > H + 10) continue;
    const shine = (low ? 0.35 : 0.8) * (0.55 + 0.45 * Math.sin(t * (1.2 + size) + phase));
    ctx.fillStyle = rgba(P.c0, Math.round(shine * 20) / 20);
    ctx.beginPath();
    ctx.arc(x, y, 1.2 + 2.6 * size, 0, 7);
    ctx.fill();
  }
  if (line > H + 1000) return;
  LAND.forEach(({ z, line: heights, tone, lit }, layer) => {
    const crest = see([0, Math.max(...heights.map(([, y]) => y)), z]);
    if (crest[3] < 1 || crest[1] > H + 80) return;
    const reach = 15 * crest[2] + 34;
    if (layer === 1) {
      const [x, y] = see([215, 5, 420]);
      halo(ctx, x, y, 300, P.amber, 0.5, { flat: 0.3 });
      for (const { x: tx, y: ty, size, phase } of town()) {
        const [px, py] = see([tx, ty, 420]);
        ctx.fillStyle = rgba(P.g1, Math.round((0.6 + 0.4 * Math.sin(t * 2 + phase)) * 12) / 12);
        ctx.fillRect(px - size, py - size, 2 * size + 0.6, 2 * size + 0.6);
      }
    }
    for (const { x, y, high, seed } of woods[layer]) {
      const [px, py, pk] = see([x, y, z]);
      if (px > -80 && px < W + 80) firTree(ctx, px, py, high * pk, { seed, tone: mixHex('#141c58', tone, 0.35), lit });
    }
    hillLine(ctx, see, z, heights, line, tone, sh(W / 2, crest[1] - 6, W / 2, crest[1] + reach, lit, 0.8), sh(W / 2, crest[1] + 2.6 * reach, W / 2, crest[1] + 0.7 * reach, '#262f86', 0.7));
  });
  const foot = see([0, 0, 0]);
  const onHill = (list) => {
    for (const [x, z, high, seed] of list) {
      const [px, py, pk] = see([x, heightAt(HILL, x) - 0.02 * Math.abs(z), z]);
      firTree(ctx, px, py, high * pk, { seed, tone: '#1d3a7c', lit: '#8fa4ea', snowy: 1 });
    }
  };
  hillLine(ctx, see, 1, HILL, line, '#6a7bd2', sh(foot[0], foot[1] - 14, foot[0], foot[1] + 150, '#d3dbfa', 0.95), sh(foot[0] + 1150, foot[1] + 60, foot[0] + 160, foot[1] + 40, '#1c2468', 0.8), sh(foot[0], H + 90, foot[0], foot[1] + 70, '#28328a', 0.85));
  onHill([[-20.5, 3, 4.4, 1], [-16.4, 4, 7.2, 0], [-12.6, 5, 5.2, 3], [9.4, 6, 4.2, 2], [29.5, 3, 6.2, 1], [33, 3, 4.6, 0]]);
  halo(ctx, foot[0], foot[1] + 1.1 * k, 13 * k, P.c2, 0.4 * cyan, { flat: 0.2 });
  halo(ctx, foot[0], foot[1] + 0.8 * k, 9 * k, '#ffb257', 0.6, { flat: 0.24 });
  if (gold > 0) halo(ctx, foot[0], foot[1] + 0.6 * k, 15 * k, P.g2, 0.75 * gold, { flat: 0.26 });
}

/** The bedroom as it looks at the end of its picture, small, for the window of the house */
const lastLook = (s) => art('bedroom through the window', 640, 360, (c) => {
  c.scale(1 / 3, 1 / 3);
  const times = timesOf(s, 'H.05', 'H.06');
  morning(c, times.b + 0.9, times);
}, 1);

// ── the times ──
function plan(s) {
  const w = (phrase, nth) => s.T.G(phrase, nth, s.r('H.06') - 0.2);
  return {
    first: w('machines') - 0.12, ten: w('ten years'), // the rings light up one after the other and are complete on “ten”
    sinks: w('you get one') - 0.12, lands: w('one') + 0.02,
    looksUp: w('where') + 0.12, under: w('nine go') + 0.72,
    circle: w('circling') - 0.24,
  };
}
const litAt = (i, times) => mix(times.first, times.ten - 0.16, i / 9);

/** The camera at time t */
export function stackCamera(t, s) {
  const { looksUp, under } = plan(s);
  const up = s2(lin(looksUp, under, t));
  const rest = 1 - up;
  return { up, see: underTheStack(up, { drift: 7.2 * rest + (0.5 * osc(t, 1, 2, 1.2) + 0.5) * rest }) };
}

/** The picture of H.06 to H.09. moving and cam only change on the way to the plane */
export function tenOverYou(ctx, t, s, { cam = stackCamera(t, s), inside = null } = {}) {
  const { up, see } = cam;
  const times = plan(s);
  const fall = lin(times.sinks, times.lands, t) ** 2.1;
  const landed = at(t, times.lands, 0.4);
  const gold = s2(lin(times.sinks, times.lands, t));
  const [hx, hy, k, deep] = see([0, 0, 0]);
  const lit = (i) => at(t, litAt(i, times), 0.22, s2);
  valley(ctx, see, t, { gold: landed * (1 - up), cyan: lit(0) * (1 - gold), k });
  const height = mix(LEVELS[0].y, 0.35, fall);
  const mine = { at: [0, height, 0], r: 8.2, w: mix(0.8, 1.1, gold), lit: Math.max(lit(0), gold), a: lit(0) };
  const showHouse = deep > 0.4 && hy - 7.4 * k < H + 40; // its chimney is the last thing to leave the picture
  if (showHouse) {
    if (gold > 0.5) skyRing(ctx, see, { ...mine, part: 'back', tone: 'gold' });
    smallHouse(ctx, hx, hy, k, t, {
      gold: landed,
      inside: inside ?? ((c) => c.drawImage(lastLook(s), -PANE.w / 2, -PANE.h / 2, PANE.w, PANE.h)),
    });
    halo(ctx, hx, hy + PANE.y * k, 3.6 * k, P.g1, 0.55 * lin(420, 110, k)); // close by we look through the glass, not into its glare
  }
  // the ring that comes down to you changes its colour on the way
  if (showHouse || height > 5) {
    if (gold <= 0.5) skyRing(ctx, see, mine);
    if (gold > 0 && gold <= 0.5) skyRing(ctx, see, { ...mine, tone: 'gold', a: 2 * gold });
    if (gold > 0.5) {
      if (gold < 1) skyRing(ctx, see, { ...mine, part: 'back', tone: 'gold', a: 1 });
      skyRing(ctx, see, { ...mine, part: 'front', tone: 'gold' });
    }
  }
  if (landed > 0 && landed < 1 && up < 0.1) { // powder snow where it lands
    const random = prng(47);
    for (let i = 0; i < 46; i++) {
      const [angle, speed] = [random() * 2 * Math.PI, 1.2 + 2.8 * random()];
      const since = t - times.lands;
      const way = 8.4 + speed * since * 2.2;
      const [px, py, pk] = see([way * Math.cos(angle), 0.2 + speed * since * 1.5 - 4.2 * since * since, way * Math.sin(angle)]);
      ctx.fillStyle = rgba(P.cream, 0.85 * (1 - landed));
      ctx.beginPath();
      ctx.arc(px, py, (0.1 + 0.16 * random()) * pk, 0, 7);
      ctx.fill();
    }
  }
  holding(ctx, see, t, { levels: [1, 2, 3, 4, 5, 6, 7, 8, 9], lit, moving: (i) => at(t, times.circle + 0.045 * i, 0.3, s2), size: mix(1, 1.15, up), there: (i) => at(t, litAt(i, times) - 0.05, 0.16, s2) });
  labels(ctx, t, times, see, lit);
  // dark trees right in front of us frame the picture
  for (const [x, foot, high, seed] of [[-2.2, -4, 15.4, 3], [-3.9, -4, 18, 2], [-6, -4, 21.5, 0], [18.9, -4, 17.4, 2], [20.8, -4, 20.6, 1]]) {
    const [px, py, pk, away] = see([x, foot, -45]);
    if (away > 2 && py - high * pk < H + 40) firTree(ctx, px, py, high * pk, { seed, tone: '#0a0f3c', lit: '#2f3e96' });
  }
  if (up < 0.6) snow(ctx, t, { amount: 0.5, wind: -20, near: false, a: 0.8 * (1 - up / 0.6) * lin(700, 300, k) });
}

/** The measure beside the stack: 10 for the machines, then 9, and 1 for you */
function labels(ctx, t, times, see, lit) {
  const beside = 11.2; // metres to the right of the middle
  const point = (y) => see([beside, y, 0]);
  if (point(LEVELS[9].y)[3] < 3) return;
  const leaves = s2(lin(times.sinks, times.lands, t));
  const count = LEVELS.reduce((sum, _, i) => sum + lit(i), 0);
  const lowest = mix(LEVELS[0].y, LEVELS[1].y, leaves);
  const [, bottom] = point(lowest);
  const [x, top, k] = point(mix(lowest, LEVELS[9].y, clamp((count - 1) / 9)));
  const size = Math.min(k / 22.7, 1.1);
  const shown = 1 - s2(lin(1.35, 2.1, k / 22.7)); // while the camera still flies away from the house there is no room for them
  measure(ctx, x, top, bottom, { ticks: LEVELS.map(({ y }) => point(y)[1]), colour: P.c1, a: shown, wide: 4 * size, stroke: 30 * size });
  const middle = mix(point(LEVELS[0].y)[1], point(LEVELS[9].y)[1], 0.5);
  if (count > 0.5) {
    rolling(ctx, Math.max(1, count - leaves), x + 44 * size, middle + 96 * size, { size: 330 * size, color: P.c0, a: shown });
    type(ctx, 'YEARS FOR THE MACHINES', x + 52 * size, middle + 158 * size, { size: 34 * size, font: 'sans', weight: 700, sp: 0.14, color: P.c1, a: shown });
  }
  const mine = at(t, times.lands - 0.1, 0.45, bk);
  if (mine > 0) {
    const [, y] = see([beside, 1.6, 0]);
    type(ctx, '1', x + 44 * size, y + 34 * size, { size: 210 * size * mine, color: P.g1, a: clamp(mine) });
    type(ctx, 'YEAR FOR YOU', x + 132 * size, y + 30 * size, { size: 34 * size, font: 'sans', weight: 700, sp: 0.14, color: P.g1, a: clamp(mine) });
  }
}

/** The camera flies out through the bedroom window, backwards, until the whole house is small and the sky stands over it. */
export const outOfTheWindow = {
  k: 'fn', lead: 0.62, dur: 1.35,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u > 0.985) return after(ctx);
    const next = timesOf(s, 'H.06', 'H.10');
    const { see } = stackCamera(t, next);
    const [hx, hy, k] = see([0, 0, 0]);
    const share = s2(u) * 0.75 + (1 - (1 - u) ** 2.4) * 0.25;
    const now = zoomBetween({ x: W / 2, y: H / 2, r: W / 2 }, { x: hx, y: hy + PANE.y * k, r: (PANE.w / 2) * k }, share);
    const size = now.r / (PANE.w / 2); // px per metre at the house
    // the same world, seen from much closer: the camera stands on the line through the window and comes back from there
    const far = 1500 / size;
    const near = eye({ at: [(W / 2 - now.x) / size, -PANE.y + (now.y - 470) / size, -far], f: 1500, cy: 470 });
    tenOverYou(ctx, t, next, {
      cam: { up: 0, see: near },
      inside: size > 90 ? (c) => {
        c.scale(PANE.w / W, PANE.w / W);
        c.translate(-W / 2, -H / 2);
        before(c);
      } : null,
    });
  },
};
