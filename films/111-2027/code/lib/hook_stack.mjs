// H.06 to H.10 · Your house on its hill, and over it the ten years of the machines, one above the other. One comes down to you, nine stay up there.
// The camera goes under them and looks up: they are planes that have to wait. It flies up to the lowest one, and behind one of its windows sits you.
import {
  art, at, bk, blob, clamp, form, glide, H, halo, lin, memo, mix, mixHex, osc, P, prng, rgba, s2, scaled, sh, type, W, widthOf,
} from '../../../../bausatz/index.mjs';
import { eye, lookAt, place } from './eye.mjs';
import { farHouse, PANE, smallHouse } from './home.mjs';
import { cityAtNight, cityPlan, mirroredCity } from './hook_city.mjs';
import { morning } from './hook_morning.mjs';
import { smooth, timesOf, zoomBetween } from './passage.mjs';
import { plane, WINDOW, windowAt } from './plane.mjs';
import { holding, levelAt, LEVELS, skyRing, underTheStack, WALL } from './ring.mjs';
import { measure, rolling } from './signs.mjs';
import { cloudSea, dusk } from './sky.mjs';
import { firFromBelow, firTree } from './trees.mjs';
import { snow } from './winter.mjs';

/** A line of hills as a cut-out at depth z: heights along x in metres */
function hillLine(ctx, see, z, points, bottom, colour, ...steps) {
  const line = points.map(([x, y]) => see([x, y, z]));
  if (line.some((point) => point[3] < 1)) return;
  if (Math.min(...line.map((point) => point[1])) > H + 60) return;
  form(ctx, (c) => blob(c, [...line.map(([x, y]) => [x, y]), [line.at(-1)[0], Math.max(H + 80, bottom), 1], [line[0][0], Math.max(H + 80, bottom), 1]], { k: 0.5 }), colour, ...steps);
}

// depth in metres, heights along x, colour, light from the horizon, trees on it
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
  }).filter(({ x }) => layer !== 3 || x < 12 || x > 88) // “1 year for you” stands there
    .sort((one, other) => one.x - other.x);
});
/** Your own city begins right behind your hill: houses on the next two slopes, [x, kind] … */
const HOUSES = { 2: [[-132, 1], [-118, 0], [-104, 2], [-66, 0], [-52, 3], [-38, 1], [24, 1], [39, 0], [54, 2], [104, 1], [119, 0], [133, 2]], 3: [[-79, 0], [-64, 1], [-49, 2], [96, 0]] };
/** … and lights far out on both sides */
const town = () => memo('town in the valley', () => {
  const random = prng(49);
  return Array.from({ length: 330 }, (_, i) => {
    const spread = (random() + random() + random()) / 1.5 - 1;
    return { x: (i % 2 ? 205 : -165) + 115 * spread, y: 3 + 9 * random() ** 2 * (1 - Math.abs(spread)), size: 0.5 + random(), phase: random() * 7 };
  });
});

/** The land under the house. line = height of the horizon, k = px per metre at the house, gold and cyan 0..1 = light of the rings on the snow */
function valley(ctx, see, t, line, { gold = 0, cyan = 0, k }) {
  if (line > H + 1000) return;
  LAND.forEach(({ z, line: heights, tone, lit }, layer) => {
    const crest = see([0, Math.max(...heights.map(([, y]) => y)), z]);
    if (crest[3] < 1 || crest[1] > H + 80) return;
    const reach = 15 * crest[2] + 34;
    if (layer === 1) {
      for (const side of [-165, 205]) {
        const [x, y] = see([side, 5, 420]);
        halo(ctx, x, y, 360, P.amber, 0.5, { flat: 0.3 });
      }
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
    for (const [x, kind] of HOUSES[layer] ?? []) {
      const [px, py, pk] = see([x, heightAt(heights, x) - 0.5, z]);
      if (px > -160 && px < W + 160) farHouse(ctx, px, py, pk, kind);
    }
    hillLine(ctx, see, z, heights, line, tone, sh(W / 2, crest[1] - 6, W / 2, crest[1] + reach, lit, 0.8), sh(W / 2, crest[1] + 2.6 * reach, W / 2, crest[1] + 0.7 * reach, '#262f86', 0.7));
  });
  const foot = see([0, 0, 0]);
  hillLine(ctx, see, 1, HILL, line, '#6a7bd2', sh(foot[0], foot[1] - 14, foot[0], foot[1] + 150, '#d3dbfa', 0.95), sh(foot[0] + 1150, foot[1] + 60, foot[0] + 160, foot[1] + 40, '#1c2468', 0.8), sh(foot[0], H + 90, foot[0], foot[1] + 70, '#28328a', 0.85));
  for (const [x, z, high, seed] of [[-20.5, 3, 4.4, 1], [-16.4, 4, 7.2, 0], [-12.6, 5, 5.2, 3], [9.4, 6, 4.2, 2], [33.5, 3, 6.2, 1], [37, 3, 4.6, 0]]) {
    const [px, py, pk, away] = see([x, heightAt(HILL, x) - 0.06, z]);
    if (away > 2) firTree(ctx, px, py, high * pk, { seed, tone: '#1d3a7c', lit: '#8fa4ea', snowy: 1 });
  }
  halo(ctx, foot[0], foot[1] + 1.1 * k, 13 * k, P.c2, 0.4 * cyan, { flat: 0.2 });
  halo(ctx, foot[0], foot[1] + 0.8 * k, 9 * k, '#ffb257', 0.6, { flat: 0.24 });
  halo(ctx, foot[0], foot[1] + 0.6 * k, 15 * k, P.g2, 0.75 * gold, { flat: 0.26 });
}

/** The bedroom as it looks at the end of its picture, small, for the window of the house */
const lastLook = (s) => art('bedroom through the window', 640, 360, (c) => {
  c.scale(1 / 3, 1 / 3);
  const times = timesOf(s, 'H.05', 'H.06');
  morning(c, times.b + 0.9, times, { evening: 1 });
}, 1);

// ── the times ──
function plan(s) {
  const over = cityPlan(s);
  const w = (phrase, nth) => s.T.G(phrase, nth, s.r('H.06') - 0.2);
  return {
    first: w('machines') - 0.12, ten: w('ten years'), // the rings light up one after the other and are complete on “ten”
    sinks: w('you get one') - 0.12, lands: w('one') + 0.02,
    looksUp: w('where') + 0.1, under: w('nine go') + 0.66,
    circle: w('circling') - 0.24, takesOff: w('circling') + 0.72, beside: w('flight home') + 0.62, enters: s.r('H.11') - 0.55, close: s.r('H.11') + 0.55, through: over.through, out: over.out,
  };
}
const litAt = (i, times) => mix(times.first, times.ten - 0.16, i / 9);

// ── your plane: the lowest of the nine ──
const TOY = 0.045; // metres of the sky with the rings per metre of the plane
export const YOU = 0; // the window behind which you sit: the first one, from there no wing hides the ground
/** Turned angle of a flight that starts slowly at `start` */
const flown = (t, start, speed) => { const x = Math.max(0, t - start); return speed * (x < 0.8 ? (x * x) / 1.6 : x - 0.4); };
/** Where the plane on ring i is, as an angle on its ring. Yours slows down when we fly up to it, otherwise the sky would race past behind it. */
function angleOf(i, t, times) {
  if (i === 1) {
    const calm = smooth(times.takesOff, times.beside, t);
    const early = flown(Math.min(t, times.takesOff), times.circle, 0.42);
    const after = Math.max(0, t - times.takesOff);
    return 2.72 - early - 0.42 * Math.min(after, 1.2) * (1 - 0.35 * calm) - 0.1 * Math.max(0, after - 1.2);
  }
  return 0.9 + i * 2.4 - flown(t, times.circle, 0.42 * (1 + 0.16 * Math.sin(i * 2.2)));
}
const LIFT = 0.3; // it flies a little above its ring
const SWING = 1.05; // seconds from the edge of the picture into the ring
/** When the plane on ring i has reached it: one after the other */
const joins = (i, times) => times.circle - 0.2 + SWING + 0.045 * (i - 1);
/**
 * The plane on ring i at time t: it comes out from behind the wood, swings into its ring and circles there. r = radius, y = height of its flight.
 * null as long as it is still outside the picture.
 */
function flightOf(i, t, times, { r, y }, bank = 0.24) {
  const on = (time) => { const angle = angleOf(i, time, times); return [r * Math.cos(angle), r * Math.sin(angle)]; };
  const there = joins(i, times);
  if (t >= there) return place({ at: [on(t)[0], y, on(t)[1]], heading: angleOf(i, t, times) - Math.PI / 2, bank, size: TOY });
  const share = 1 - (there - t) / SWING;
  if (share <= 0) return null;
  const end = on(there);
  const heading = angleOf(i, there, times) - Math.PI / 2;
  const ahead = [Math.cos(heading), Math.sin(heading)];
  const edge = (y - 1.6) * (1100 / 660); // so far out it is hidden, seen from the ground
  const side = Math.abs(ahead[0]) < 0.35 ? Math.sign(end[0]) : -Math.sign(ahead[0]);
  const bow = 0.45 * edge;
  const bend = end.map((value, n) => value - ahead[n] * bow); // from here on it flies straight into the ring
  const start = [side * edge, clamp(bend[1] - ahead[1] * 0.3 * edge, -0.4 * edge, 0.4 * edge)];
  const arrives = (0.42 * r * SWING) / (2 * bow); // no faster than it circles afterwards
  const way = share * share * (3 - 2 * share) + 2.1 * share * (1 - share) ** 2 - arrives * share * share * (1 - share);
  const at = start.map((value, n) => (1 - way) ** 2 * value + 2 * way * (1 - way) * bend[n] + way * way * end[n]);
  const [first, last] = [start.map((value, n) => bend[n] - value), end.map((value, n) => value - bend[n])];
  const turn = (first[1] * last[0] - first[0] * last[1]) / (Math.hypot(...first) * Math.hypot(...last)); // above 0 to the right
  return place({ at: [at[0], y, at[1]], heading: Math.atan2(mix(first[1], last[1], way), mix(first[0], last[0], way)), bank: mix(0.6 * turn * Math.sin(Math.PI * way), bank, way ** 3), size: TOY });
}
function yourFlight(t, times) {
  const { r, y, w } = levelAt(1, 1);
  return flightOf(1, t, times, { r: r - w / 2, y: y + LIFT }, 0.16 + 0.02 * osc(t, 1, 1, 0.8));
}

// Where the camera is beside your plane, and where it looks, both in metres of the plane [ahead, up, right]. It never stops: past the nose, up to your window, in the end through the glass.
const pane = windowAt(YOU);
const before = (metres) => [pane[0], pane[1] + metres * Math.sin(WINDOW.angle), pane[2] + metres * Math.cos(WINDOW.angle)];
const standAt = (t, { beside, enters, close, through, out }) => glide(t, [[beside - 0.5, [24, 5.2, 21]], [enters, [pane[0] + 3.6, 2, 9.2]], [close, before(2.05)], [through, before(1.74)], [out, before(0.5)]]);
const aimAt = (t, { beside, enters, close }) => glide(t, [[beside - 0.5, [pane[0] - 7, pane[1] - 0.6, pane[2]]], [enters, [pane[0] - 0.9, pane[1] - 0.1, pane[2]]], [close, pane]]);

/** The camera at time t: from the next hill under the stack, then up to your plane */
export function stackCamera(t, s) {
  const times = plan(s);
  const up = smooth(times.looksUp, times.under, t);
  const rest = 1 - up;
  const ground = underTheStack(up, { drift: 7.2 * rest + (0.5 * osc(t, 1, 2, 1.2) + 0.5) * rest });
  if (t <= times.takesOff) return { up, away: 0, see: ground };
  const flight = yourFlight(t, times);
  const share = smooth(times.takesOff, times.beside, t);
  const stand = flight.put(standAt(t, times));
  const from = ground.at.map((value, i) => mix(value, stand[i], share));
  const pitch = Math.PI / 2 - 0.03;
  const skywards = [ground.at[0], ground.at[1] + 12 * Math.sin(pitch), ground.at[2] + 12 * Math.cos(pitch)]; // exactly where we looked before
  const aim = flight.put(aimAt(t, times));
  const to = skywards.map((value, i) => mix(value, aim[i], smooth(times.takesOff - 0.15, times.beside - 0.25, t)));
  return { up: 1, away: share, see: lookAt(from, to, { f: mix(660, 1350, share), near: 0.004 }) };
}

/** The picture of H.06 to H.12: from your house up to your window, and through the glass to the city. cam and inside only change on the way out of the bedroom */
export function tenOverYou(ctx, t, s, { cam = stackCamera(t, s), inside = null } = {}) {
  if (t >= cityPlan(s).out) return cityAtNight(ctx, t, s);
  const { up, away, see } = cam;
  const times = plan(s);
  const line = dusk(ctx, see, t);
  const lit = (i) => at(t, litAt(i, times), 0.22, s2);
  if (away === 0) fromTheGround(ctx, t, s, { see, up, times, line, lit, inside });
  else cloudSea(ctx, see, t, line, { high: 0.55 });
  const wood = () => {
    if (up <= 0.5 || away >= 0.4) return;
    for (const [round, far, high, seed] of TOPS) firFromBelow(ctx, see, [far * Math.cos(round), -1, far * Math.sin(round)], high, { seed, tone: '#0b1248', lit: '#3f74dc', floors: 14 });
  };
  if (away > 0) wood();
  const passed = clamp((away - 0.3) / 0.35);
  holding(ctx, see, t, {
    up, lit,
    levels: away > 0 ? [2, 3, 4, 5, 6, 7, 8, 9] : undefined,
    there: (i) => at(t, litAt(i, times) - 0.05, 0.16, s2) * (1 - passed),
    moving: (i) => at(t, joins(i, times) - 0.12, 0.35, s2) * (i === 1 ? 1 - clamp(away * 3) : 1 - passed), // the light it drags along its ring
    angle: (i) => angleOf(i, t, times),
  });
  for (const i of [9, 8, 7, 6, 5, 4, 3, 2]) {
    const { r, y, w } = levelAt(i, up);
    const flight = passed < 1 && flightOf(i, t, times, { r: r - w / 2, y: y + LIFT });
    if (!flight) continue;
    ctx.save();
    ctx.globalAlpha *= 1 - passed;
    plane(ctx, see, flight, { t: t + i, bright: 1, fin: P.c2, finLight: P.c0 });
    ctx.restore();
  }
  if (away > 0) { // your ring gets as thin as a track in the sky
    const { y, r, w } = levelAt(1, 1);
    const thin = mix(w, 0.035, s2(lin(0.1, 0.9, away)));
    skyRing(ctx, see, { at: [0, y, 0], r: r - w / 2 + thin / 2, w: thin, a: mix(1, 0.7, away) });
  }
  labels(ctx, t, times, see, lit, up, away);
  const yours = yourFlight(t, times);
  if (yours) {
    plane(ctx, see, yours, { t, bright: 1 - s2(lin(0.45, 0.95, away)), who: (i, side) => (i === YOU && side > 0 ? 'you' : i % 4 === 1 ? 'nobody' : 'somebody'), mirrors: (i, side) => (i === YOU && side > 0 ? mirroredCity(t, s) : null), passed: smooth(times.through + 0.05, times.through + 0.8, t) });
  }
  if (away === 0) wood(); // the planes come out from behind it
  if (up < 0.6) snow(ctx, t, { amount: 0.5, wind: -20, near: false, a: 0.8 * (1 - up / 0.6) * lin(700, 300, see([0, 0, 0])[2]) });
}
// The tops of the wood around us when we look up: direction, distance, height, kind. Most of them stand at the left and at the right.
const TOPS = (() => {
  const random = prng(58);
  const side = (from) => [-0.78, -0.55, -0.36, -0.17, 0.03, 0.2, 0.39, 0.6, 0.82].map((angle, i) => {
    const high = 12.4 + 3 * random();
    return [from + angle + 0.05 * random(), (high - 2.6) * (0.9 + 0.14 * (i % 2) + 0.14 * Math.abs(angle) + 0.1 * random()), high, Math.floor(random() * 4)];
  });
  return [...side(0), ...side(Math.PI)].sort((one, other) => other[1] / other[2] - one[1] / one[2]);
})();

/** House, hill and the ring that comes down to you */
function fromTheGround(ctx, t, s, { see, up, times, line, lit, inside }) {
  const fall = lin(times.sinks, times.lands, t) ** 2.1;
  const landed = at(t, times.lands, 0.4);
  const gold = s2(lin(times.sinks, times.lands, t));
  const [hx, hy, k, deep] = see([0, 0, 0]);
  valley(ctx, see, t, line, { gold: landed * (1 - up), cyan: lit(0) * (1 - gold), k });
  const height = mix(LEVELS[0].y, 0.35, fall);
  const mine = { at: [0, height, 0], r: 8.2, w: mix(0.8, 1.1, gold), tall: WALL * (1 - up), lit: Math.max(lit(0), gold), a: lit(0) };
  const showHouse = deep > 0.4 && hy - 7.4 * k < H + 40; // its chimney is the last thing to leave the picture
  if (showHouse) {
    if (gold > 0.5) skyRing(ctx, see, { ...mine, part: 'back', tone: 'gold' });
    smallHouse(ctx, hx, hy, k, t, {
      gold: landed,
      inside: inside ?? ((c) => c.drawImage(lastLook(s), -PANE.w / 2, -PANE.h / 2, PANE.w, PANE.h)),
    });
    halo(ctx, hx, hy + PANE.y * k, 3.6 * k, P.g1, 0.5 * lin(230, 90, k)); // close by we look through the glass, not into its glare
  }
  // the ring that comes down to you changes its colour on the way
  if (showHouse || height > 5) {
    if (gold <= 0.5) skyRing(ctx, see, mine);
    if (gold > 0 && gold <= 0.5) skyRing(ctx, see, { ...mine, tone: 'gold', a: 2 * gold });
    if (gold > 0.5) skyRing(ctx, see, { ...mine, part: 'front', tone: 'gold' });
  }
  if (landed > 0 && landed < 1 && up < 0.1) { // powder snow where it lands
    const random = prng(47);
    const since = t - times.lands;
    for (let i = 0; i < 46; i++) {
      const [angle, speed, size] = [random() * 2 * Math.PI, 1.2 + 2.8 * random(), 0.1 + 0.16 * random()];
      const way = 8.4 + 2.2 * speed * since;
      const [px, py, pk] = see([way * Math.cos(angle), 0.2 + 1.5 * speed * since - 4.2 * since * since, way * Math.sin(angle)]);
      ctx.fillStyle = rgba(P.cream, 0.85 * (1 - landed));
      ctx.beginPath();
      ctx.arc(px, py, size * pk, 0, 7);
      ctx.fill();
    }
  }
  // dark trees right in front of us frame the picture
  for (const [x, foot, high, seed] of [[-2.2, -4, 15.4, 3], [-3.9, -4, 18, 2], [-6, -4, 21.5, 0], [18.9, -4, 17.4, 2], [20.8, -4, 20.6, 1]]) {
    const [px, py, pk, far] = see([x, foot, -45]);
    if (far > 2 && py - high * pk < H + 40) firTree(ctx, px, py, high * pk, { seed, tone: '#0a0f3c', lit: '#2f3e96', floors: 14 });
  }
}

/** The measure beside the stack: 10 for the machines, then 9, and 1 for you. When we look up, the 9 stands in the middle of its rings. */
function labels(ctx, t, times, see, lit, up, away) {
  if (away > 0.6) return;
  const beside = 11.2; // metres to the right of the middle
  const point = (y) => see([beside, y, 0]);
  const leaves = s2(lin(times.sinks, times.lands, t));
  const count = LEVELS.reduce((sum, _, i) => sum + lit(i), 0);
  const [, first] = point(LEVELS[0].y);
  const [side, last, k, deep] = point(LEVELS[9].y);
  if (deep < 3 || count < 0.5) return;
  const tilt = clamp(up / 0.35);
  const size = Math.min(k / 22.7, 1.1);
  const shown = 1 - s2(lin(1.35, 2.1, k / 22.7)); // while the camera still flies away from the house there is no room for them
  if (tilt < 1) {
    const [, bottom] = point(mix(LEVELS[0].y, LEVELS[1].y, leaves));
    const [, top] = point(mix(mix(LEVELS[0].y, LEVELS[1].y, leaves), LEVELS[9].y, clamp((count - 1) / 9)));
    measure(ctx, side, top, bottom, { ticks: LEVELS.map(({ y }) => point(y)[1]), colour: P.c1, a: shown * (1 - tilt), wide: 4 * size, stroke: 30 * size });
    // this belongs to the ten: it comes as soon as the whole line has room in the picture, and goes when one of them leaves
    const [line, x, style] = ['YEARS FOR THE MACHINES', side + 52 * size, { size: 45 * size, font: 'sans', weight: 700, sp: 0.1 }];
    const room = W - 40 - x - widthOf(ctx, line, style);
    type(ctx, line, x, mix(first, last, 0.5) + 167 * size, { ...style, color: P.c1, a: shown * s2(lin(0, 60, room)) * (1 - tilt) * (1 - at(t, times.sinks, 0.24, s2)) });
  }
  const middle = s2(lin(0.1, 0.85, up));
  const high = mix(330 * size, 205, middle);
  const half = widthOf(ctx, '9', { size: high }) / 2;
  rolling(ctx, Math.max(1, count - leaves), mix(side + 44 * size, W / 2 - half, middle), mix(mix(first, last, 0.5) + 96 * size, H / 2 + 0.33 * high, middle), { size: high, color: P.c0, a: (up > 0 ? 1 : shown) * (1 - clamp(away * 4)) });
  const mine = at(t, times.lands - 0.1, 0.45, bk) * (1 - tilt);
  if (mine > 0) {
    const [, y] = see([beside, 1.6, 0]);
    type(ctx, '1', side + 44 * size, y + 34 * size, { size: 210 * size * Math.min(mine, 1.2), color: P.g1, a: clamp(mine) });
    type(ctx, 'YEAR FOR YOU', side + 132 * size, y + 33 * size, { size: 45 * size, font: 'sans', weight: 700, sp: 0.1, color: P.g1, a: clamp(mine) });
  }
}

/** The camera flies out through the bedroom window, backwards, until the whole house is small and the sky stands over it. */
export const outOfTheWindow = {
  k: 'fn', lead: 0.62, dur: 1.35,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u > 0.985) return after(ctx);
    const next = timesOf(s, 'H.06', 'H.11');
    const { see } = stackCamera(t, next);
    const [hx, hy, k] = see([0, 0, 0]);
    const share = s2(u) * 0.75 + (1 - (1 - u) ** 2.4) * 0.25;
    const now = zoomBetween({ x: W / 2, y: H / 2, r: W / 2 }, { x: hx, y: hy + PANE.y * k, r: (PANE.w / 2) * k }, share);
    const size = now.r / (PANE.w / 2); // px per metre at the house
    // the same world, seen from much closer: the camera stands on the line through the window and comes back from there
    const far = 1500 / size;
    const near = eye({ at: [(W / 2 - now.x) / size, -PANE.y + (now.y - 470) / size, -far], f: 1500, cy: 470 });
    tenOverYou(ctx, t, next, {
      cam: { up: 0, away: 0, see: near },
      inside: size > 90 ? (c) => scaled(c, 0, 0, PANE.w / W, (room) => {
        room.translate(-W / 2, -H / 2);
        morning(room, t, s, { evening: smooth(0, 0.45, u) }); // a whole day goes by while we leave
      }) : null,
    });
  },
};
