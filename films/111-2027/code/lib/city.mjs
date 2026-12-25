// Your city on a winter night, seen from the air: a round town whose streets lie like rings around your hill.
// In the middle stands your house with its golden year. Far outside, beyond the last street, lies the airport.
import { canvas, clamp, form, H, halo, lin, memo, mix, mixHex, orb, P, prng, rgba, sh, trace, W } from '../../../../bausatz/index.mjs';
import { smallHouse } from './home.mjs';
import { skyRing } from './ring.mjs';
import { firTree } from './trees.mjs';

const TURN = 2 * Math.PI;
/** Radii of the round streets, in metres */
const RINGS = [46, 80, 118, 160, 208, 262, 322, 390, 466, 552, 648];
/** How many streets lead outwards between round street g and the next one */
const spokes = (g) => (g < 2 ? 12 : g < 6 ? 24 : 48);
/** The tall houses stand in this direction, the airport in that one (radians, 0 = x, a quarter turn = z) */
export const DOWNTOWN = 2.55;
export const EDGE = RINGS.at(-1);

const polar = (r, angle, y = 0) => [r * Math.cos(angle), y, r * Math.sin(angle)];

/** Every house of the city once: its place, its size, which windows are lit */
const houses = () => memo('houses of the city', () => {
  const random = prng(71);
  const all = [];
  for (let g = 0; g < RINGS.length - 1; g++) {
    const [inner, outer] = [RINGS[g], RINGS[g + 1]];
    const count = spokes(g);
    for (let j = 0; j < count; j++) {
      const from = (j / count) * TURN;
      const wide = TURN / count;
      const middle = from + wide / 2;
      const away = Math.abs(((middle - DOWNTOWN + 3 * Math.PI) % TURN) - Math.PI);
      const town = clamp(1.25 - away / 0.42) * clamp(1.3 - Math.abs(g - 5.4) / 2.4);
      for (const row of [0, 1]) {
        const r = row === 0 ? inner + 13 : outer - 13;
        const room = r * wide - 12;
        const lot = town > 0.35 ? 34 : [15, 16, 18, 20, 24, 27, 30, 33, 36, 40][g];
        const lots = Math.max(1, Math.floor(room / lot));
        for (let n = 0; n < lots; n++) {
          if (random() < (town > 0.35 ? 0.12 : 0.1 + 0.022 * g)) continue; // gardens and parks
          const angle = middle + ((n + 0.5) / lots - 0.5) * (room / r);
          if (g === RINGS.length - 2 && Math.sin(angle) > 0 && Math.abs(r * Math.cos(angle)) < 140) continue; // the way out to the airport
          const tall = town > 0.35 && random() < 0.75;
          const w = Math.min((room / lots) * 0.72, tall ? 25 : 13 + g) * (0.85 + 0.25 * random());
          const h = tall ? 26 + 96 * town * random() ** 1.3 : 4.6 + 1.1 * g * random() + 1.6 * random();
          all.push({ r, angle, w, d: tall ? w * 0.86 : Math.min(11 + g * 0.6, 17), h, tall, gable: !tall && g < 6, seed: Math.floor(random() * 1e6), tint: random() });
        }
      }
    }
  }
  return all;
});

/** One street as strips on the ground. points = [x, z] along its middle. Pieces outside the picture or behind the lens are left out. */
function road(ctx, see, points, wide) {
  const sides = points.map(([x, z], i) => {
    const [ax, az] = points[Math.max(0, i - 1)];
    const [bx, bz] = points[Math.min(points.length - 1, i + 1)];
    const long = Math.hypot(bx - ax, bz - az) || 1;
    const [nx, nz] = [(-(bz - az) / long) * (wide / 2), ((bx - ax) / long) * (wide / 2)];
    return [see([x + nx, 0, z + nz]), see([x - nx, 0, z - nz])];
  });
  for (let i = 0; i < sides.length - 1; i++) {
    const corners = [...sides[i], sides[i + 1][1], sides[i + 1][0]];
    if (corners.some((corner) => corner[3] < 2)) continue;
    if (corners.every(([x]) => x < -40) || corners.every(([x]) => x > W + 40) || corners.every(([, y]) => y < -40) || corners.every(([, y]) => y > H + 40)) continue;
    ctx.moveTo(corners[0][0], corners[0][1]);
    for (const [x, y] of corners.slice(1)) ctx.lineTo(x, y);
    ctx.closePath();
  }
}

const streets = () => memo('streets of the city', () => {
  const round = RINGS.map((r) => {
    const count = Math.round(clamp(r / 4.2, 40, 150));
    return Array.from({ length: count + 1 }, (_, i) => polar(r, (i / count) * TURN)).map(([x, , z]) => [x, z]);
  });
  const outwards = [];
  for (let g = 0; g < RINGS.length - 1; g++) {
    for (let j = 0; j < spokes(g); j++) {
      const angle = (j / spokes(g)) * TURN;
      outwards.push([0, 1 / 3, 2 / 3, 1].map((share) => polar(mix(RINGS[g], RINGS[g + 1], share), angle)).map(([x, , z]) => [x, z]));
    }
  }
  return { round, outwards };
});
const lamps = () => memo('lamps of the city', () => {
  const all = [];
  RINGS.forEach((r, g) => {
    const count = Math.round((r * TURN) / (15 + g * 1.4));
    for (let i = 0; i < count; i++) all.push(polar(r + (i % 2 ? 3.4 : -3.4), (i / count) * TURN, 5));
  });
  for (let g = 0; g < RINGS.length - 1; g++) {
    for (let j = 0; j < spokes(g); j++) {
      const angle = (j / spokes(g)) * TURN;
      const count = Math.round((RINGS[g + 1] - RINGS[g]) / 14);
      for (let i = 1; i < count; i++) all.push(polar(mix(RINGS[g], RINGS[g + 1], i / count), angle + ((i % 2 ? 3 : -3) / RINGS[g]), 5));
    }
  }
  return all;
});

const quad = (ctx, points) => {
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
};
const fill = (ctx, colour, ...faces) => {
  ctx.fillStyle = colour;
  ctx.beginPath();
  for (const face of faces) quad(ctx, face);
  ctx.fill();
};
const between = (a, b, share) => [mix(a[0], b[0], share), mix(a[1], b[1], share)];

/** One house with snow on its roof. haze 0..1 = how much of it is lost in the distance */
function house(ctx, see, { r, angle, w, d, h, tall, gable, seed, tint }, middle, haze) {
  const [ca, sa] = [Math.cos(angle), Math.sin(angle)];
  const at = (out, along, y) => [middle[0] + out * ca - along * sa, y, middle[2] + out * sa + along * ca];
  const corners = [[-d / 2, -w / 2], [d / 2, -w / 2], [d / 2, w / 2], [-d / 2, w / 2]];
  const low = corners.map(([out, along]) => see(at(out, along, 0)));
  const high = corners.map(([out, along]) => see(at(out, along, h)));
  const k = low[0][2];
  const fog = (colour) => mixHex(colour, '#5a4a9e', Math.round(haze * 10) / 10);
  const random = prng(seed);
  // a wall is seen when its corners run around clockwise on the screen
  const seen = (a, b) => (low[b][0] - low[a][0]) * (high[a][1] - low[a][1]) - (low[b][1] - low[a][1]) * (high[a][0] - low[a][0]) < 0;
  for (let i = 0; i < 4; i++) {
    const n = (i + 1) % 4;
    if (!seen(i, n)) continue;
    const street = i === 3 || i === 1; // these two look at a street and get its light
    fill(ctx, fog(street ? mixHex('#3a3590', '#8a5a86', 0.35 * tint) : '#262b7c'), [low[i], low[n], high[n], high[i]]);
    if (k < 0.9) continue;
    const lit = [];
    const [columns, floors] = tall ? [4, Math.min(11, Math.round(h / 8))] : [street ? 3 : 2, h > 7 ? 2 : 1];
    for (let column = 0; column < columns; column++) {
      for (let floor = 0; floor < floors; floor++) {
        if (random() > (tall ? 0.62 : 0.66)) continue;
        const [x0, x1] = [(column + 0.24) / columns, (column + 0.74) / columns];
        const [y0, y1] = [(floor + 0.28) / floors, (floor + 0.72) / floors];
        const point = (x, y) => between(between(low[i], low[n], x), between(high[i], high[n], x), y);
        lit.push([point(x0, y0), point(x1, y0), point(x1, y1), point(x0, y1)]);
      }
    }
    if (lit.length) fill(ctx, fog(tint > 0.5 ? P.g1 : P.amber), ...lit);
  }
  if (!gable) {
    fill(ctx, fog('#9fabf0'), high);
    if (tall && k > 1.2) fill(ctx, fog('#6f7bd6'), [between(high[0], high[2], 0.22), between(high[1], high[3], 0.22), between(high[2], high[0], 0.22), between(high[3], high[1], 0.22)]);
    return;
  }
  const ridge = [see(at(0, -w / 2, h + 3.4)), see(at(0, w / 2, h + 3.4))];
  for (const [a, b, end] of [[0, 1, ridge[0]], [2, 3, ridge[1]]]) if (seen(a, b)) fill(ctx, fog('#262b7c'), [high[a], high[b], end]);
  const slopes = [[[high[0], ridge[0], ridge[1], high[3]], '#aeb9f6'], [[high[1], ridge[0], ridge[1], high[2]], '#7f8be2']];
  // the slope that looks at us lies in front
  if (high[0][3] < high[1][3]) slopes.reverse();
  for (const [face, colour] of slopes) fill(ctx, fog(colour), face);
}

const gardens = () => memo('trees of the city', () => {
  const random = prng(74);
  const all = [];
  while (all.length < 900) {
    const g = Math.floor(random() ** 0.8 * (RINGS.length - 1));
    const [r, turn] = [mix(RINGS[g] + 9, RINGS[g + 1] - 9, random()), random() * spokes(g)];
    if (Math.abs((turn % 1) - 0.5) > 0.42) continue; // not on a street
    all.push({ at: polar(r, (turn / spokes(g)) * TURN), high: 5 + 6 * random() });
  }
  return all;
});
/** The round glow around the head of a street lamp */
const lampGlow = () => memo('glow of a street lamp', () => {
  const [picture, c] = canvas(128, 128);
  const glow = c.createRadialGradient(64, 64, 0, 64, 64, 64);
  for (const [share, alpha] of [[0, 0.75], [0.25, 0.42], [0.55, 0.13], [1, 0]]) glow.addColorStop(share, rgba('#ffb45c', alpha));
  c.fillStyle = glow;
  c.fillRect(0, 0, 128, 128);
  return picture;
});
/** The light under one lamp, a soft round spot */
const pool = () => memo('light under a lamp', () => {
  const [spot, c] = canvas(64, 64);
  const light = c.createRadialGradient(32, 32, 0, 32, 32, 32);
  for (const [stop, alpha] of [[0, 1], [0.18, 0.62], [0.45, 0.24], [0.75, 0.06], [1, 0]]) light.addColorStop(stop, rgba('#ffae5a', alpha));
  c.fillStyle = light;
  c.fillRect(0, 0, 64, 64);
  return spot;
});

const lightPage = () => memo('page for the light of the lamps', () => {
  const [page, c] = canvas(W / 3, H / 3);
  c.scale(1 / 3, 1 / 3);
  return [page, c];
});

/**
 * The city from the air. line = height of the horizon on the screen (from dusk)
 * gold 0..1 = the golden ring around your hill · inside(c) draws what we see in the window of your house
 */
export function city(ctx, see, t, line, { gold = 1, inside = warmRoom } = {}) {
  const top = Math.max(-60, line);
  if (top > H) return;
  if (line > -160) hillsAround(ctx, see);
  const flat = see([0, 0, 0]);
  const near = (x, y, reach) => x > -reach && x < W + reach && y > line - reach && y < H + reach;
  ctx.save();
  ctx.beginPath();
  ctx.rect(-60, top, W + 120, H + 60 - top);
  ctx.clip();
  // the land: fields under snow, paler towards the horizon
  form(ctx, (c) => c.rect(-60, top, W + 120, H + 60 - top), '#2c3692', sh(W / 2, line, W / 2, line + 300, '#a5688f', 0.9), sh(W / 2, H + 120, W / 2, Math.max(line + 200, 420), '#161c5e', 0.75));
  for (const { corners, tone } of fields()) {
    const face = corners.map((corner) => see(corner));
    if (face.some((point) => point[3] < 8) || face.every(([x]) => x < 0) || face.every(([x]) => x > W) || face.every(([, y]) => y > H)) continue;
    fill(ctx, mixHex(tone, '#7a5f9e', Math.round(clamp((face[0][3] - 700) / 2600) * 10) / 10), face);
  }
  if (flat[3] > 20) halo(ctx, flat[0], flat[1], Math.min(1900, 300 * flat[2]), '#ff9d52', 0.3, { flat: 0.42, grain: 0 });

  const { round, outwards } = streets();
  for (const [wide, colour] of [[9, '#6b4d92'], [4.4, '#a8708a']]) {
    ctx.fillStyle = colour;
    for (const way of [...round, ...outwards]) {
      ctx.beginPath();
      road(ctx, see, way, wide);
      ctx.fill();
    }
  }
  // every lamp throws a round pool of light on the snow. They are collected on a small page, because they are soft anyway.
  const [page, light] = lightPage();
  light.globalCompositeOperation = 'source-over';
  light.fillStyle = '#000000';
  light.fillRect(0, 0, W, H);
  light.globalCompositeOperation = 'screen';
  const spots = [];
  for (const lamp of lamps()) {
    const [x, y, k, deep] = see([lamp[0], 0, lamp[2]]);
    if (deep < 6 || !near(x, y, 16 * k)) continue;
    const [wide, high] = [15 * k, 15 * k * clamp(see.at[1] / deep + 0.12, 0.2, 1)];
    if (wide > 5) light.drawImage(pool(), x - wide, y - high, 2 * wide, 2 * high);
    const head = see(lamp);
    spots.push([deep, 'lamp', head[0], head[1], clamp(0.62 * k, 0.9, 7)]);
  }
  ctx.globalCompositeOperation = 'screen';
  ctx.drawImage(page, 0, 0, W, H);
  ctx.globalCompositeOperation = 'source-over';

  // whatever stands on the ground, the farthest first
  const things = spots;
  for (const one of houses()) {
    const middle = polar(one.r, one.angle);
    const [x, y, k, deep] = see(middle);
    if (deep < 12 || !near(x, y - one.h * k * 0.5, (22 + one.h * 0.5) * k)) continue;
    things.push([deep, 'house', one, middle]);
  }
  for (const { at, high } of gardens()) {
    const [x, y, k, deep] = see(at);
    if (deep > 12 && k > 0.9 && near(x, y, high * k)) things.push([deep, 'tree', x, y, high * k]);
  }
  for (const { at, high, seed } of woods()) {
    const [x, y, k, deep] = see(at);
    if (deep > 12 && near(x, y, high * k)) things.push([deep, 'fir', x, y, high * k, seed]);
  }
  if (flat[3] > 12) things.push([flat[3] - 8, 'hill']);
  things.sort((one, other) => other[0] - one[0]);
  for (const [deep, kind, x, y, size, seed] of things) {
    if (kind === 'house') house(ctx, see, x, y, clamp((deep - 420) / 900) * 0.8);
    else if (kind === 'hill') yourHill(ctx, see, t, { gold, inside });
    else if (kind === 'fir') firTree(ctx, x, y, size, { seed, tone: '#1a2570', lit: '#8fa0ee', snowy: 1 });
    else if (kind === 'tree') {
      fill(ctx, '#7486dc', [[x, y - size], [x - 0.3 * size, y], [x, y + 0.05 * size]]);
      fill(ctx, '#1f2c80', [[x, y - size], [x + 0.3 * size, y], [x, y + 0.05 * size]]);
    } else {
      ctx.drawImage(lampGlow(), x - 4 * size, y - 4 * size, 8 * size, 8 * size);
      ctx.fillStyle = P.g0;
      ctx.beginPath();
      ctx.arc(x, y, size, 0, 7);
      ctx.fill();
    }
  }
  // cars drive along the round streets
  const random = prng(72);
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  for (let i = 0; i < 90; i++) {
    const [r, start, way] = [RINGS[Math.floor(random() * RINGS.length)], random() * TURN, random() < 0.5 ? 1 : -1];
    const [x, y, k, deep] = see(polar(r + way * 1.6, start + (way * t * 15) / r, 1));
    if (deep < 6 || k > 9) continue;
    const size = clamp(0.8 * k, 1, 5);
    ctx.moveTo(x + size, y);
    ctx.arc(x, y, size, 0, 7);
  }
  ctx.fill();
  ctx.restore();
  // the haze over the last houses
  if (line > -200) halo(ctx, W / 2, line + 20, 1500, '#ffb27c', 0.2 * clamp(lin(-200, 200, line)), { flat: 0.2, grain: 0 });
}

const FIRS = Array.from({ length: 15 }, (_, i) => {
  const random = prng(730 + i);
  return { angle: (i / 15) * TURN + 0.3 * random(), r: 25 + 8 * random(), high: 6 + 4 * random(), seed: i % 4 };
});
// ── the country around the city ──
/** Height of the hills at the horizon in every direction, layer 0 = the far ones */
const ridge = (angle, layer) => (layer === 0 ? 270 : 150) * (0.52 + 0.3 * Math.sin(angle * 5 + layer * 2.2) + 0.18 * Math.sin(angle * 11 + layer));
function hillsAround(ctx, see) {
  for (const [layer, far, tone, light] of [[0, 5200, '#6b4f9c', '#f09a80'], [1, 3000, '#3b3f98', '#9a7cc0']]) {
    const points = [];
    for (let i = -26; i <= 26; i++) {
      const angle = see.yaw + i * 0.036;
      const [x, y, , deep] = see([see.at[0] + far * Math.sin(angle), ridge(angle, layer), see.at[2] + far * Math.cos(angle)]);
      if (deep > 1) points.push([x, y]);
    }
    if (points.length < 4) continue;
    const crest = Math.min(...points.map(([, y]) => y));
    const [, foot] = see([see.at[0] + far * Math.sin(see.yaw), -20, see.at[2] + far * Math.cos(see.yaw)]);
    form(ctx, [...points, [points.at(-1)[0], foot + 10], [points[0][0], foot + 10]], tone, sh(W / 2, crest - 4, W / 2, foot, light, 0.75));
  }
}
/** Fields under snow, a patchwork between the last street and the hills */
const fields = () => memo('fields around the city', () => {
  const random = prng(75);
  const all = [];
  const step = 190;
  for (let ix = -13; ix < 13; ix++) for (let iz = -13; iz < 13; iz++) {
    const [x, z] = [(ix + 0.5) * step, (iz + 0.5) * step];
    if (Math.hypot(x, z) < EDGE + 90 || (Math.abs(x) < 150 && z > 0)) continue;
    const shift = (n) => 26 * Math.sin(ix * 2.1 + iz * 1.3 + n * 1.7);
    const half = step / 2 - 5;
    all.push({ corners: [[-half, -half], [half, -half], [half, half], [-half, half]].map(([dx, dz], n) => [x + dx + shift(n), 0, z + dz + shift(n + 2)]), tone: ['#3a48ac', '#4453b8', '#323e9e'][Math.floor(random() * 3)] });
  }
  return all;
});
const woods = () => memo('woods around the airfield', () => {
  const random = prng(76);
  return Array.from({ length: 240 }, (_, i) => {
    const [side, group] = [i % 2 ? 1 : -1, Math.floor(random() * 9)];
    return { at: [side * (105 + 60 * group * random() + 90 * random()), 0, EDGE + 60 + group * 150 + 90 * random()], high: 9 + 9 * random(), seed: i % 4 };
  });
});

const warmRoom = (c) => { c.fillStyle = P.g1; c.fillRect(-2, -2, 4, 4); };
/** Your hill in the middle: snow, a few firs, the house, and around it the golden ring of your year */
function yourHill(ctx, see, t, { gold, inside }) {
  const [x, y, k] = see([0, 2.5, 0]);
  const mound = (r, height) => Array.from({ length: 40 }, (_, i) => see(polar(r, (i / 40) * TURN, height)));
  form(ctx, (c) => trace(c, mound(38, 0)), '#4c5abf', orb(x - 14 * k, y - 8 * k, 34 * k, '#a9b6f6', 0.9), sh(x + 40 * k, y + 14 * k, x - 4 * k, y, '#232b84', 0.9));
  halo(ctx, x, y + 2 * k, 40 * k, P.g2, 0.8 * gold, { flat: 0.34 });
  const trees = FIRS.map((fir) => ({ ...fir, at: see(polar(fir.r, fir.angle, 0.6)) })).sort((one, other) => other.at[3] - one.at[3]);
  const draw = ({ at, high, seed }) => firTree(ctx, at[0], at[1], high * k, { seed, tone: '#1d2f7e', lit: '#a7b4f4', snowy: 1 });
  for (const tree of trees) if (tree.at[3] > see([0, 0, 0])[3]) draw(tree);
  const ring = { at: [0, 1.6, 0], r: 19, w: 3.2, tone: 'gold' };
  if (gold > 0) skyRing(ctx, see, { ...ring, part: 'back', a: gold });
  smallHouse(ctx, x, y + 1.6 * k, k * 1.9, t, { gold, glow: 1, inside });
  if (gold > 0) skyRing(ctx, see, { ...ring, part: 'front', a: gold });
  for (const tree of trees) if (tree.at[3] <= see([0, 0, 0])[3]) draw(tree);
}
