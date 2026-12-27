// 4.01, 4.02, 4.25, 4.26 · The garden. Its clipped hedges are twice as high as you, and their ground plan is a word: from below there are only strange curves, from above you can read SLOW.
// One world for all of these pictures, in metres: x to the right, y up, z away from us. (0, 0) is the middle of the O, that is where you stand.
// The camera never tilts, it looks straight ahead and shifts its picture instead. So every hedge stands upright on the screen: its walls are drawn column by column, the lawn and the clipped tops line by line.
import { art, blob, canvas, clamp, form, freeze, H, halo, memo, mix, mixHex, plate, prng, rgba, s2, sh, W } from '../../../../bausatz/index.mjs';

// ── the ground plan ──
export const HIGH = 3.4;
const THICK = 2.3;
export const [FOOT, HEAD] = [-9.5, 9.5]; // the letters lie on the lawn with their feet towards us
export const O_WIDE = 5.7; // half the width of the O

/** A band of hedge along a line of points. Corners are mitred, the ends are cut off square. */
function band(points, half) {
  const side = (sign) => points.map(([x, z], i) => {
    const direction = ([ax, az], [bx, bz]) => { const long = Math.hypot(bx - ax, bz - az); return [(bx - ax) / long, (bz - az) / long]; };
    const before = i ? direction(points[i - 1], points[i]) : direction(points[0], points[1]);
    const after = i < points.length - 1 ? direction(points[i], points[i + 1]) : before;
    const [nx, nz] = [-(before[1] + after[1]), before[0] + after[0]];
    const reach = (2 * half * sign) / Math.max(0.02, nx * nx + nz * nz);
    return [x + nx * reach, z + nz * reach];
  });
  return [...side(-1), ...side(1).reverse()];
}
/** What of an outline lies between two heights of the letters */
function cutAcross(points, low, high) {
  const half = (list, keep, at) => list.flatMap((point, i) => {
    const next = list[(i + 1) % list.length];
    const cut = () => [mix(point[0], next[0], (at - point[1]) / (next[1] - point[1])), at];
    if (keep(point[1])) return keep(next[1]) ? [point] : [point, cut()];
    return keep(next[1]) ? [cut()] : [];
  });
  return half(half(points, (z) => z <= high, high), (z) => z >= low, low);
}
const bezier = (from, stretches, steps) => stretches.reduce((line, [a, b, to]) => {
  const start = line.at(-1);
  for (let i = 1; i <= steps; i++) {
    const [u, v] = [i / steps, 1 - i / steps];
    line.push([0, 1].map((axis) => v ** 3 * start[axis] + 3 * v * v * u * a[axis] + 3 * v * u * u * b[axis] + u ** 3 * to[axis]));
  }
  return line;
}, [from]);
const oval = (wide, deep, count = 72) => Array.from({ length: count }, (_, i) => {
  const [c, s] = [Math.cos((i / count) * 2 * Math.PI), Math.sin((i / count) * 2 * Math.PI)];
  return [wide * Math.sign(c) * Math.abs(c) ** 0.88, deep * Math.sign(s) * Math.abs(s) ** 0.88];
});

function letters() {
  const half = THICK / 2;
  const sWide = 9.4;
  const s = band(bezier([0.94, 0.8], [
    [[0.86, 0.93], [0.7, 1], [0.5, 1]], [[0.23, 1], [0.04, 0.88], [0.04, 0.735]], [[0.04, 0.59], [0.22, 0.545], [0.5, 0.5]],
    [[0.8, 0.452], [0.98, 0.4], [0.98, 0.255]], [[0.98, 0.1], [0.77, 0], [0.5, 0]], [[0.27, 0], [0.09, 0.075], [0.02, 0.215]],
  ], 11).map(([x, z]) => [half + x * (sWide - THICK), mix(FOOT + half - 0.2, HEAD - half + 0.2, z)]), half);
  const l = [[0, FOOT], [7.4, FOOT], [7.4, FOOT + THICK], [THICK, FOOT + THICK], [THICK, HEAD], [0, HEAD]];
  const [slope, over] = [0.15, 2.4];
  const [leg, middle] = [slope * (HEAD - FOOT + over), slope * (HEAD - FOOT + 2 * over)];
  const w = cutAcross(band([[1.2 - slope * 3, HEAD + 3], [1.2 + leg, FOOT - over], [1.2 + leg + middle, HEAD + over], [1.2 + leg + 2 * middle, FOOT - over], [1.2 + 2 * leg + 2 * middle + slope * 3, HEAD + 3]], half), FOOT, HEAD);
  const shift = (points, dx) => points.map(([x, z]) => [x + dx, z]);
  const lAt = -O_WIDE - 1.5 - 7.4;
  return { S: shift(s, lAt - 1.9 - sWide), L: shift(l, lAt), O: oval(O_WIDE, HEAD + 0.25), hole: oval(O_WIDE - THICK, HEAD + 0.25 - THICK), W: shift(w, O_WIDE + 1.3) };
}
const area = (points) => points.reduce((sum, [x, z], i) => { const [nx, nz] = points[(i + 1) % points.length]; return sum + x * nz - nx * z; }, 0) / 2;
/** The outlines of the four letters. All run so that the open air lies to their right, the hole of the O runs the other way round. */
const WORD_RINGS = Object.entries(letters()).map(([name, points]) => ({ name, points: (area(points) < 0) === (name === 'hole') ? points : points.toReversed() }));

/** The rest of the garden: straight hedges behind the word and at its sides, with openings everywhere. [left, right, near, far] */
const MAZE_FROM = 19;
const MAZE = (() => {
  const random = prng(4013);
  const boxes = [
    [-41, -39, -4, 6], [-41, -39, 10, 19], [-50, -41, 4, 6], [-50, -48, -11, 4], [-50, -48, 8, 19], [-59, -57, -7, 14], [-57, -52, -7, -5],
    [36, 38, -2, 8], [36, 38, 12, 19], [38, 47, -2, 0], [45, 47, 3, 19], [54, 56, -8, 12], [49, 54, 10, 12],
  ];
  const rows = [MAZE_FROM, 26, 34, 44, 55];
  rows.forEach((z, i) => {
    const reach = 54 + 0.9 * (z - MAZE_FROM);
    for (let x = -reach + 5 * random(); x < reach;) {
      const long = 9 + 17 * random();
      boxes.push([x, Math.min(reach, x + long), z, z + 2]);
      if (i < rows.length - 1 && random() < 0.75) { const at = x + long * (0.1 + 0.7 * random()); boxes.push([at, at + 2, z + 2, rows[i + 1] - (random() < 0.4 ? 3 : 0)]); }
      x += long + 3.4 + 2.4 * random();
    }
  });
  return boxes;
})();
const MAZE_RINGS = MAZE.map(([l, r, near, far]) => ({ name: 'maze', points: [[l, near], [r, near], [r, far], [l, far]] }));
const RINGS = [...WORD_RINGS, ...MAZE_RINGS];

const LEAVES = 6; // metres of wall, then its leaves repeat
/**
 * Every straight piece of wall: a = where it starts, t = its direction, n = out into the open air, u = how far along the outline it starts. round = [n at its start, n at its end]: on a curve the light changes softly from piece to piece
 * joined = [the wall before it, the wall after it] where it goes on as a curve, null at a corner · fit = by how much its leaves are stretched: round the O they repeat a whole number of times, or there would be a cut where its outline closes
 */
const WALLS = RINGS.flatMap(({ name, points }) => {
  let u = 0;
  const walls = points.map(([ax, az], i) => {
    const [bx, bz] = points[(i + 1) % points.length];
    const long = Math.hypot(bx - ax, bz - az) || 1e-6;
    const [tx, tz] = [(bx - ax) / long, (bz - az) / long];
    const wall = { name, ax, az, tx, tz, nx: tz, nz: -tx, long, u };
    u += long;
    return wall;
  });
  const between = (one, other) => {
    if (one.nx * other.nx + one.nz * other.nz < 0.8) return null; // a corner stays a corner
    const [x, z] = [one.nx + other.nx, one.nz + other.nz];
    const size = Math.hypot(x, z);
    return [x / size, z / size];
  };
  const fit = name === 'O' || name === 'hole' ? (LEAVES * Math.round(u / LEAVES)) / u : 1;
  walls.forEach((wall, i) => {
    wall.fit = fit;
    const own = [wall.nx, wall.nz];
    const [last, next] = [walls.at(i - 1), walls[(i + 1) % walls.length]];
    const [before, after] = [between(last, wall), between(wall, next)];
    wall.round = before || after ? [before ?? own, after ?? own] : null;
    wall.joined = [before && last, after && next];
  });
  return walls;
});
const onPlan = (c, k, x0, z1, rings = RINGS) => {
  for (const { points } of rings) {
    points.forEach(([x, z], i) => c[i ? 'lineTo' : 'moveTo']((x - x0) * k, (z1 - z) * k));
    c.closePath();
  }
};
/** How far each outline reaches, so that nobody has to look at the ones that lie elsewhere */
const REACH = RINGS.map(({ points }) => { const [xs, zs] = [points.map(([x]) => x), points.map(([, z]) => z)]; return [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)]; });
/** Is this place inside a hedge? 0 = no, 1 = in a letter, 2 = in the rest of the garden */
const inHedge = (x, z) => {
  let odd = 0;
  for (let ring = 0; ring < RINGS.length; ring++) {
    const { points, name } = RINGS[ring];
    const [left, right, low, high] = REACH[ring];
    if (x < left || x > right || z < low || z > high) continue;
    for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
      const [[ax, az], [bx, bz]] = [points[i], points[j]];
      if (az > z !== bz > z && x < ((bx - ax) * (z - az)) / (bz - az) + ax) odd = odd ? 0 : name === 'maze' ? 2 : 1;
    }
  }
  return odd;
};

// ── light ──
// to = towards the sun, on the ground · low = the height of the sun (its tangent) · five leaf tones from the gaps to the brightest leaf: walls in the shade, in the first weak light, in full light, clipped tops
// lawn = grass in the shade, sunlit = in the sun, dots on it, path = the gravel in the O, shadow of the hedges, haze = the colour of the air in the distance · quiet = the camera is close above the tops, see tops()
export const EVENING = {
  name: 'evening', quiet: true, to: [-0.95, -0.31], low: 0.3,
  shade: ['#0a0e34', '#102450', '#174062', '#22646c', '#46908a'], dim: ['#1d1756', '#472a74', '#7e3c80', '#bd577e', '#f0857e'], light: ['#64285a', '#ad4560', '#ea7056', '#ffa45c', '#ffe4a2'],
  top: ['#1b2c62', '#31527c', '#5a7492', '#cc868a', '#ffc894'], lawn: '#3a3a80', lawnDark: '#1a1c54', dots: '#7f79bd', path: '#7d6ba8', shadow: '#12134a', sunlit: '#d9717a', haze: '#7a4c9c',
};
export const DAWN = {
  name: 'dawn', to: [0.42, 0.91], low: 0.5,
  shade: ['#0a1040', '#122458', '#1b4070', '#286a84', '#559f98'], dim: ['#101c50', '#1c3a68', '#2d5c80', '#4c8a94', '#84bfae'], light: ['#1b2f5c', '#2c5478', '#4b8590', '#86b8ae', '#d3ead2'],
  top: ['#2f5380', '#4c8398', '#78b0ac', '#aed8c0', '#ecfadc'], lawn: '#28327a', lawnDark: '#151c54', dots: '#4b57a8', path: '#6a68aa', shadow: '#0f133e', sunlit: '#3d4a8c', haze: '#6a62b4',
};
export const SUNRISE = {
  name: 'sunrise', to: [0.42, 0.91], low: 0.6,
  shade: ['#0e0b3a', '#1c1856', '#2f2a68', '#4c3f78', '#8f6a72'], dim: ['#2c1c5c', '#5a3866', '#94585e', '#cf8a52', '#f8c468'], light: ['#8a5018', '#c9822a', '#ffb840', '#ffdc78', '#fffad6'],
  top: ['#c07c20', '#f0ac38', '#ffcb56', '#ffe898', '#fffdea'], lawn: '#3c7078', lawnDark: '#2c4668', dots: '#d6ecb0', path: '#ecbf7c', shadow: '#2a1b5a', sunlit: '#5aa08e', haze: '#e88a90',
};
const mixTone = (moods, name) => (moods.length < 2 ? moods[0][0][name] : mixHex(moods[0][0][name], moods[1][0][name], moods[1][1]));

// ── leaves ──
const TILE = { wide: LEAVES, over: 0.24, spare: 1 }; // metres: a wall repeats after `wide`, `over` = what sticks out above the edge, `spare` = repeated once more at the right end
const FINEST = 384; // px per metre
/** One leaf: a pointed oval */
function leaf(c, x, y, long, wide, turn) {
  const [dx, dy] = [Math.cos(turn) * long * 0.5, Math.sin(turn) * long * 0.5];
  const [sx, sy] = [-Math.sin(turn) * wide, Math.cos(turn) * wide];
  c.moveTo(x - dx, y - dy);
  c.quadraticCurveTo(x + sx, y + sy, x + dx, y + dy);
  c.quadraticCurveTo(x - sx, y - sy, x - dx, y - dy);
}
/** All places where a leaf has to be painted, so that the leaves go on without a cut when the picture repeats */
const repeats = (x) => [x - TILE.wide, x, x + TILE.wide].filter((at) => at > -0.2 && at < TILE.wide + TILE.spare + 0.2);
/** A clipped wall of leaves, seen from the front. Its upper edge is straight, and here and there a leaf sticks out. */
const wallTile = (name, tones) => art(`hedge wall ${name}`, (TILE.wide + TILE.spare) * FINEST, (HIGH + TILE.over) * FINEST, (c) => {
  c.scale(FINEST, FINEST);
  c.fillStyle = tones[0];
  c.fillRect(0, TILE.over + 0.02, TILE.wide + TILE.spare, HIGH);
  const random = prng(4010);
  const waves = Array.from({ length: 9 }, () => [Math.ceil(random() * 5), random() * 7, 1.5 + 4 * random(), 0.5 + 0.5 * random()]);
  const cushion = (x, y) => waves.reduce((sum, [n, phase, down, strong]) => sum + strong * Math.sin((n * x * 2 * Math.PI) / TILE.wide + phase + y * down), 0) / 4.2; // soft lumps, −1 … 1
  for (const [layer, count, size] of [[0, 7000, 0.115], [1, 9000, 0.105], [2, 8000, 0.095]]) {
    const drops = tones.map(() => []);
    for (let i = 0; i < count; i++) {
      const [x, up, lie, big, chance] = [random() * TILE.wide, random(), random(), 0.7 + 0.6 * random(), random()];
      const y = TILE.over + 0.012 + up * (HIGH - 0.02) - (up < 0.03 ? 0.05 * lie : 0);
      const lump = cushion(x, y);
      const light = 0.35 + 0.75 * layer + 0.75 * lump + 0.55 * (1 - up) - 1.35 * clamp((up - 0.86) / 0.14) + 1.5 * (chance - 0.5);
      if (layer && chance < 0.3 - 0.25 * lump) continue; // gaps, where you look into the dark
      drops[Math.round(clamp(light, 0, 3.6 + 0.2 * layer))].push([x, y, size * big, size * big * (0.42 + 0.2 * lie), -Math.PI / 2 + (lie - 0.5) * 3.2 + 0.5 * lump]);
    }
    drops.forEach((list, tone) => {
      c.fillStyle = tones[tone];
      c.beginPath();
      for (const [x, y, long, wide, turn] of list) for (const at of repeats(x)) leaf(c, at, y, long, wide, turn);
      c.fill();
    });
  }
  for (let i = 0; i < 150; i++) { // single leaves above the edge
    const [x, lie, big] = [random() * TILE.wide, random(), 0.6 + 0.5 * random()];
    c.fillStyle = tones[2 + Math.floor(1.9 * lie)];
    c.beginPath();
    for (const at of repeats(x)) leaf(c, at, TILE.over - 0.012, 0.11 * big, 0.05 * big, -Math.PI / 2 + (lie - 0.5) * 1.5);
    c.fill();
  }
});
/** Where the light ends on a wall: single leaves that still catch it, from below more and more. From `sure` on they stand so close that the lit wall can begin behind them. */
const BAND = { high: 1.1, sure: 0.72 };
const bandTile = (name, tones) => art(`hedge band ${name}`, (TILE.wide + TILE.spare) * FINEST, BAND.high * FINEST, (c) => {
  c.scale(FINEST, FINEST);
  const random = prng(4016);
  const drops = tones.map(() => []);
  for (let i = 0; i < 6400; i++) {
    const [x, up, lie, big, chance, wanted] = [random() * TILE.wide, 0.06 + 0.88 * random(), random(), 0.7 + 0.6 * random(), random(), random()];
    if (wanted > Math.min(s2(up / 0.68) ** 1.5, 1 - s2((up - 0.84) / 0.12))) continue;
    drops[Math.round(clamp(1.1 + 2.6 * chance, 1, 4))].push([x, BAND.high * (1 - up), 0.1 * big, 0.1 * big * (0.42 + 0.2 * lie), -Math.PI / 2 + (lie - 0.5) * 3.2]);
  }
  drops.forEach((list, tone) => {
    c.fillStyle = tones[tone];
    c.beginPath();
    for (const [x, y, long, wide, turn] of list) for (const at of repeats(x)) leaf(c, at, y, long, wide, turn);
    c.fill();
  });
});
/** The leaves along the upper edge, whole ones: they hang over the line where a wall ends and its clipped top begins */
const FRINGE = { over: TILE.over, under: 0.16 };
const fringeTile = (name, tones) => art(`hedge fringe ${name}`, (TILE.wide + TILE.spare) * FINEST, (FRINGE.over + FRINGE.under) * FINEST, (c) => {
  c.scale(FINEST, FINEST);
  const random = prng(4017);
  for (let i = 0; i < 480; i++) {
    const [x, deep, lie, big, chance] = [random() * TILE.wide, random(), random(), 0.62 + 0.45 * random(), random()];
    c.fillStyle = tones[Math.round(clamp(3.1 - 1.7 * deep + 1.8 * (chance - 0.5), 1, 4))];
    c.beginPath();
    for (const at of repeats(x)) leaf(c, at, FRINGE.over - 0.03 + 0.11 * deep * deep, 0.11 * big, 0.05 * big, -Math.PI / 2 + (lie - 0.5) * 2.2);
    c.fill();
  }
});
/** The same picture in smaller and smaller sizes, or far hedges would flicker: [[px per metre, picture], …] */
const inSizes = (key, finest) => memo(`sizes of ${key}`, () => {
  const sizes = [[FINEST, finest()]];
  for (let k = FINEST / 2; k >= 12; k /= 2) {
    const above = sizes.at(-1)[1];
    const [small, c] = canvas(Math.round(above.width / 2), Math.round(above.height / 2));
    c.drawImage(above, 0, 0, small.width, small.height);
    sizes.push([k, freeze(small)]);
  }
  return sizes;
});
const wallSizes = (mood, name) => inSizes(`wall ${mood.name} ${name}`, () => wallTile(`${mood.name} ${name}`, mood[name]));
const bandSizes = (mood, name) => inSizes(`band ${mood.name} ${name}`, () => bandTile(`${mood.name} ${name}`, mood[name]));
const fringeSizes = (mood, name) => inSizes(`fringe ${mood.name} ${name}`, () => fringeTile(`${mood.name} ${name}`, mood[name]));

/** Which walls pass close to every square metre: nobody has to look at the ones that lie elsewhere */
const CLOSE = (() => {
  const squares = new Map();
  for (const wall of WALLS) {
    const own = new Set();
    for (let along = 0; along < wall.long + 0.4; along += 0.4) {
      const [x, z] = [wall.ax + wall.tx * Math.min(along, wall.long), wall.az + wall.tz * Math.min(along, wall.long)];
      for (const dx of [-0.55, 0, 0.55]) for (const dz of [-0.55, 0, 0.55]) own.add(Math.floor(x + dx) * 1000 + Math.floor(z + dz));
    }
    for (const square of own) squares.set(square, [...(squares.get(square) ?? []), wall]);
  }
  return squares;
})();
const NOWHERE = [0.5, 0, 0];
/** Nearest piece of wall to a place, if it is closer than half a metre: [distance, nx, nz] */
function nearestEdge(x, z) {
  const walls = CLOSE.get(Math.floor(x) * 1000 + Math.floor(z));
  if (!walls) return NOWHERE;
  let best = NOWHERE;
  for (const { ax, az, tx, tz, nx, nz, long } of walls) {
    if (Math.abs((x - ax) * nx + (z - az) * nz) > best[0]) continue;
    const along = clamp((x - ax) * tx + (z - az) * tz, 0, long);
    const far = Math.sqrt((x - ax - tx * along) ** 2 + (z - az - tz * along) ** 2);
    if (far < best[0]) best = [far, nx, nz];
  }
  return best;
}
/** A clipped hedge is no lawn: from above it swells in round cushions, one beside the other. Every cushion: [x, z, radius, how much lighter or darker than its neighbours, where it grows as in inHedge], in metres */
const CUSHION = 0.86;
const CUSHIONS = (() => {
  const random = prng(4012);
  const [x0, z0, wide, deep] = [-70, -18, Math.ceil(140 / CUSHION), Math.ceil(82 / CUSHION)];
  const list = Array.from({ length: wide * deep }, (_, i) => {
    const [x, z] = [x0 + ((i % wide) + 0.5 + 0.7 * (random() - 0.5)) * CUSHION, z0 + (Math.floor(i / wide) + 0.5 + 0.7 * (random() - 0.5)) * CUSHION];
    return [x, z, 0.46 + 0.16 * random(), random() - 0.5, inHedge(x, z)];
  });
  /** The cushion a place belongs to, how far it is from its middle (1 = one radius), and how deep it lies inside of it (0 = in the furrow to the next one, 1 = on its back) */
  return (x, z) => {
    const [column, row] = [Math.floor((x - x0) / CUSHION), Math.floor((z - z0) / CUSHION)];
    let [best, first, second] = [list[0], 9, 9];
    for (let j = Math.max(0, row - 1); j <= Math.min(deep - 1, row + 1); j++) {
      for (let i = Math.max(0, column - 1); i <= Math.min(wide - 1, column + 1); i++) {
        const one = list[j * wide + i];
        const far = Math.sqrt((x - one[0]) ** 2 + (z - one[1]) ** 2) / one[2];
        if (far < first) [best, first, second] = [one, far, first];
        else if (far < second) second = far;
      }
    }
    return [best, first, clamp((second - first) / 0.75)];
  };
})();
/** Leaves by their tone, each [x, y, length, width, turn] in px. In portions, because one huge path is slow */
function layLeaves(c, tones, drops) {
  drops.forEach((list, tone) => {
    c.fillStyle = tones[tone];
    for (let from = 0; from < list.length; from += 4000) {
      c.beginPath();
      for (const [x, y, long, wide, turn] of list.slice(from, from + 4000)) leaf(c, x, y, long, wide, turn);
      c.fill();
    }
  });
}
/** The tops for a camera close above them (4.01): a quiet cover of small leaves with a clean edge. Cushions would lie there flat like stains, and tufts would be torn into stripes. */
function quietTops(c, mood, [x0, z0], [x1, z1], k) {
  form(c, (q) => onPlan(q, k, x0, z1, MAZE_RINGS), mixHex(mood.top[0], mood.shade[2], 0.35));
  form(c, (q) => onPlan(q, k, x0, z1, WORD_RINGS), mood.top[1]);
  form(c, (q) => onPlan(q, k, x0, z1), null, (q) => {
    const random = prng(4011);
    const size = Math.max(0.1, 2.6 / k);
    const count = Math.min(150000, ((x1 - x0) * (z1 - z0) * 2.4) / (size * size * 0.5));
    const drops = mood.top.map(() => []);
    for (let i = 0; i < count; i++) {
      const [x, z, lie, chance] = [mix(x0, x1, random()), mix(z0, z1, random()), random(), random()];
      const where = inHedge(x, z);
      if (!where) continue;
      const [far, nx, nz] = nearestEdge(x, z);
      const facing = nx * mood.to[0] + nz * mood.to[1];
      const light = (where === 1 ? 1.75 : 0.5) + (where === 1 ? 2.6 : 3) * clamp(1 - far / 0.46) * facing + 1.9 * (chance - 0.5);
      drops[Math.round(clamp(light, 0, 4))].push([(x - x0) * k, (z1 - z) * k, size * k * (0.8 + 0.5 * lie), size * k * 0.45, lie * 40]);
    }
    layLeaves(q, mood.top, drops);
  });
}
/** The tops for a camera high up (4.25, 4.26). No edge is a straight cut: cushions swell over it, tufts of leaves stick out, and where it looks towards the sun it has a bright seam. */
function swellingTops(c, mood, [x0, z0], [x1, z1], k) {
  form(c, (q) => onPlan(q, k, x0, z1, MAZE_RINGS), mixHex(mood.top[0], mood.shade[1], 0.55));
  form(c, (q) => onPlan(q, k, x0, z1, WORD_RINGS), mixHex(mood.top[0], mood.shade[1], 0.3));
  const random = prng(4011);
  const size = Math.max(0.13, 3.5 / k);
  const drops = mood.top.map(() => []);
  const add = (light, x, z, long, wide, turn) => drops[Math.round(clamp(light, 0, 4))].push([(x - x0) * k, (z1 - z) * k, long * k, wide * k, turn]);
  const step = size * 0.56;
  const [columns, rows] = [Math.ceil((x1 - x0) / step), Math.ceil((z1 - z0) / step)];
  for (let i = 0; i < columns * rows; i++) {
    const [dx, dz, lie, chance] = [random(), random(), random(), random()];
    const [x, z] = [x0 + ((i % columns) + dx) * step, z0 + (Math.floor(i / columns) + dz) * step];
    const inside = inHedge(x, z);
    const [edge, nx, nz] = nearestEdge(x, z);
    if (!inside && edge > 0.3) continue;
    const [cushion, far, back] = CUSHIONS(x, z);
    const where = inside || (far < 0.72 ? cushion[4] : 0); // a cushion may swell over the edge
    if (!where) continue;
    const facing = nx * mood.to[0] + nz * mood.to[1];
    const lean = ((x - cushion[0]) * mood.to[0] + (z - cushion[1]) * mood.to[1]) / cushion[2]; // −1 on the far side of the cushion … 1 where it looks at the sun
    const light = (where === 1 ? 1.15 : 0.15) + 1.5 * back ** 0.7 + 0.95 * lean + 0.5 * cushion[3] + (where === 1 ? 1.9 : 2.2) * clamp(1 - edge / 0.4) * facing + 1.1 * (chance - 0.5);
    add(light, x, z, size * (0.8 + 0.6 * lie), size * 0.42, Math.atan2(cushion[1] - z, x - cushion[0]) + 2.2 * (lie - 0.5));
  }
  for (const { name, ax, az, tx, tz, nx, nz, long } of WALLS) { // tufts along the edge
    if (Math.max(ax, ax + tx * long) < x0 || Math.min(ax, ax + tx * long) > x1 || Math.max(az, az + tz * long) < z0 || Math.min(az, az + tz * long) > z1) continue;
    const facing = nx * mood.to[0] + nz * mood.to[1];
    for (let along = 0.2 * random(); along < long; along += 0.12 + 0.16 * random()) {
      const [root, big] = [0.13 * random() - 0.13, 0.75 + 0.7 * random()];
      for (let n = 0; n < 5; n++) {
        const [turn, chance] = [(random() - 0.5) * 2.7, random()];
        const [ux, uz] = [nx * Math.cos(turn) - nz * Math.sin(turn), nz * Math.cos(turn) + nx * Math.sin(turn)]; // which way the leaf points, away from the hedge
        const reach = Math.max(1.5 * size, 0.2) * big;
        add((name === 'maze' ? 0.7 : 1.7) + 2.1 * facing + 1.5 * (chance - 0.5), ax + tx * along + nx * root + ux * reach * 0.42, az + tz * along + nz * root + uz * reach * 0.42, reach, reach * 0.34, Math.atan2(-uz, ux));
      }
    }
  }
  layLeaves(c, mood.top, drops);
}
/** The clipped tops of the hedges from above. from = [left, near edge], to = [right, far edge], k = px per metre. The word is brighter than the rest of the garden. */
export const tops = (mood, from, to, k, quiet = mood.quiet) => art(`hedge tops ${mood.name}${quiet ? ', quiet' : ''} ${from[0]} ${from[1]} ${k}`, (to[0] - from[0]) * k, (to[1] - from[1]) * k, (c) => (quiet ? quietTops : swellingTops)(c, mood, from, to, k));

// ── the camera ──
export const horizonOf = (see) => see([see.at[0], see.at[1], see.at[2] + 1e6])[1];

/** Lays a picture that was painted from above on the height y, line by line. picture spans from x0 to the right and from z1 (its upper edge) towards us, k px per metre. Only what lies between the depths near and far. The strips lie on whole pixels and do not overlap, or soft edges would get the teeth of a comb. */
export function layFlat(ctx, see, picture, { x0, z1, k, y = 0, near = 0.3, far = 1e6, strip = 2 }) {
  const over = see.at[1] - y;
  if (over <= 0.02) return;
  const line = horizonOf(see);
  const first = Math.max(-20, Math.floor(line + (see.f * over) / Math.min(far, z1 - see.at[2])));
  const last = Math.min(H + 20, line + (see.f * over) / Math.max(near, 0.02, z1 - picture.height / k - see.at[2]));
  for (let row = first; row < last; row += strip) {
    const [top, bottom] = [row, row + strip].map((sy) => (see.f * over) / Math.max(1e-3, sy - line)); // metres in front of the lens
    const middle = (see.f * over) / Math.max(1e-3, row + strip / 2 - line);
    const [sy, ey] = [(z1 - see.at[2] - top) * k, (z1 - see.at[2] - bottom) * k];
    if (ey <= 0 || sy >= picture.height) continue;
    const [fromY, untilY] = [Math.max(0, sy), Math.min(picture.height, ey)];
    const size = see.f / middle;
    ctx.drawImage(picture, 0, fromY, picture.width, untilY - fromY, W / 2 + (x0 - see.at[0]) * size, row + ((fromY - sy) / (ey - sy)) * strip, (picture.width / k) * size, ((untilY - fromY) / (ey - sy)) * strip);
  }
}

// ── the walls ──
/** All walls that a line of sight meets, the farthest first. dx = how far it goes to the side for every metre ahead */
function meets(x, z, dx) {
  const found = [];
  for (const wall of WALLS) {
    const facing = dx * wall.nx + wall.nz;
    if (facing >= -1e-4) continue;
    const deep = ((wall.ax - x) * wall.nx + (wall.az - z) * wall.nz) / facing;
    if (deep < 0.05) continue;
    const along = (x + dx * deep - wall.ax) * wall.tx + (z + deep - wall.az) * wall.tz;
    if (along < 0 || along > wall.long) continue;
    found.push({ deep, wall });
  }
  return found.sort((one, other) => other.deep - one.deep);
}
/** How far it is from a place on a wall, `at` metres from its beginning, to the next hedge towards the sun. In an inner corner that is the wall next to it. Only on a curve the neighbours do not count, they would shade each other in stripes. */
function freeAt(wall, at, [dx, dz]) {
  const own = clamp(at, Math.min(0.02, wall.long / 2), Math.max(wall.long - 0.02, wall.long / 2)); // exactly in the corner it could be either side
  const [x, z] = [wall.ax + wall.tx * own + wall.nx * 0.05, wall.az + wall.tz * own + wall.nz * 0.05];
  const nearest = wall.round ? 0.3 : 0;
  let best = 60;
  for (const { ax, az, tx, tz, nx, nz, long } of WALLS) {
    const facing = dx * nx + dz * nz;
    if (facing >= -1e-4) continue;
    const far = ((ax - x) * nx + (az - z) * nz) / facing;
    if (far < nearest || far > best) continue;
    const along = (x + dx * far - ax) * tx + (z + dz * far - az) * tz;
    if (along >= 0 && along <= long) best = far;
  }
  return best;
}
const BLOCK = 64; // px, the widest piece of the picture that is drawn at once
const rayAt = (see, sx) => (sx - W / 2) / see.f;
/** The narrowest column in px. From high above they are finer, because there the walls are short and their slanting edges count. */
const finest = (see) => (see.at[1] > 9 ? 2 : 4);
/**
 * What the camera sees of the walls: [left edge on the screen, width, walls that are met there (the farthest first)].
 * Between two corners every line of sight meets the same walls. So a block is halved around the corners in it, and the last small piece is cut exactly at them. Looking only here and there would miss a wall that we see almost from its end: it would blink, and its edge would move in steps.
 */
function sightLines(see) {
  const [x, high, z] = see.at;
  const under = high < HIGH - 0.05; // from below the next hedge hides everything behind it
  const look = (sx) => { const all = meets(x, z, rayAt(see, sx)); return under ? all.slice(-1) : all; };
  const corners = [];
  for (const { ax, az, tx, tz, nx, nz, long } of WALLS) {
    if ((x - ax) * nx + (z - az) * nz <= 0) continue; // it looks away from us
    for (const along of [0, long]) {
      const deep = az + tz * along - z;
      const sx = W / 2 + (see.f * (ax + tx * along - x)) / Math.max(0.05, deep);
      if (deep <= 0.05 || sx <= -20 || sx >= W + 20) continue;
      if (!under || !(look(sx)[0]?.deep < deep - 0.05)) corners.push(sx);
    }
  }
  corners.sort((one, other) => one - other);
  const fine = finest(see);
  const list = [];
  const split = (sx, wide, cuts) => {
    if (cuts.length && wide > fine) {
      const middle = sx + wide / 2;
      split(sx, wide / 2, cuts.filter((cut) => cut < middle));
      split(middle, wide / 2, cuts.filter((cut) => cut > middle));
      return;
    }
    let from = sx;
    for (const to of [...cuts, sx + wide]) {
      if (to - from < 0.2) continue; // nobody can see so little
      const hits = look((from + to) / 2);
      if (hits.length) list.push([from, to - from, hits]);
      from = to;
    }
  };
  for (let sx = -20; sx < W + 20; sx += BLOCK) split(sx, BLOCK, corners.filter((cut) => cut > sx && cut < sx + BLOCK));
  return list;
}
/** Into how many columns a block of one wall is cut: so many that its slanting edges make no steps, and that the light on a curve changes softly */
function columnsOf(see, sx, wide, wall) {
  const [x, high, z] = see.at;
  const size = (at) => see.f / Math.max(0.05, ((wall.ax - x) * wall.nx + (wall.az - z) * wall.nz) / Math.min(-1e-4, rayAt(see, at) * wall.nx + wall.nz));
  const [one, other] = [size(sx), size(sx + wide)];
  const slope = Math.abs(other - one) * Math.max(Math.abs(high - HIGH), Math.min(high, (H - horizonOf(see)) / Math.max(1, Math.min(one, other))));
  return Math.min(Math.max(1, Math.round(wide / finest(see))), Math.max(Math.ceil(slope / 1.4), wall.round ? Math.ceil(wide / 24) : 1, Math.ceil((10 * Math.abs(other - one)) / one)));
}

const CROWN = HIGH + TILE.over;
/**
 * One upright piece of one wall, between two places on the screen. crown = with the leaves along the upper edge, body = with the wall below them, sunk = so deep it already stands in the ground, clear 0..1 = how much of it shows, reach = how far its leaves go on under the next piece, in px
 * It begins and ends on a whole pixel: if two pieces shared one, the dark layers would shine through there as a hairline. Only where the wall ends for us, at a corner or where a curve turns away, does its edge glide in between.
 */
function piece(ctx, see, from, to, wall, { sets, lit, low, rim, haze, main, air, sunk = 0, body = true, crown = true, clear = 1 }, reach = 0.7) {
  const [x, high, z] = see.at;
  const line = horizonOf(see);
  const deepAt = (at) => ((wall.ax - x) * wall.nx + (wall.az - z) * wall.nz) / Math.min(-1e-4, rayAt(see, at) * wall.nx + wall.nz);
  const deep = deepAt((from + to) / 2);
  const k = see.f / deep;
  const [lowest, highest] = [Math.max(body ? sunk : HIGH - FRINGE.under, high - (H + 20 - line) / k), Math.min(crown ? CROWN : HIGH, high + (line + 20) / k)]; // what of it lies in the picture
  if (lowest >= highest) return;
  const least = body ? sunk : HIGH - 1.5 / k;
  const alongAt = (at) => { const own = clamp(deepAt(at), 0.05, deep * 4); return (x + rayAt(see, at) * own - wall.ax) * wall.tx + (z + own - wall.az) * wall.tz; }; // metres from the beginning of the wall
  const goesOn = (next) => next && (x - next.ax) * next.nx + (z - next.az) * next.nz > 0;
  const [left, right] = [from, to].map((at) => {
    const metres = alongAt(at);
    return (metres < 1e-3 && !goesOn(wall.joined[0])) || (metres > wall.long - 1e-3 && !goesOn(wall.joined[1])) ? at : Math.round(at);
  });
  const wide = right - left;
  if (wide <= 0) return;
  const [one, other] = [alongAt(left), alongAt(right)];
  const spread = Math.min(0.9, Math.abs(other - one)) * wall.fit; // metres of leaves in this column
  const start = (wall.u + Math.min(one, other)) * wall.fit;
  const enough = Math.min(k, (2.2 * wide) / Math.max(1e-4, spread));
  const level = Math.min(sets[0].shade.length - 1, Math.max(0, Math.floor(Math.log2(FINEST / Math.max(1, enough)))));
  /** A picture whose upper edge lies at the height `upper`, between two heights */
  const lay = (sizes, upper, a, low1, high1, part = 0, parts = 1) => {
    const [bottom, top] = [Math.max(low1, lowest), Math.min(high1, highest)];
    if (a * clear <= 0.003 || bottom >= top) return;
    const [own, picture] = sizes[level];
    const u = (((start + (spread * part) / parts) % TILE.wide) + TILE.wide) % TILE.wide;
    ctx.globalAlpha = a * clear;
    ctx.drawImage(picture, u * own, (upper - top) * own, Math.max(0.5, (spread / parts) * own), (top - bottom) * own, left + (wide * part) / parts, line + (high - top) * k, wide / parts + (part < parts - 1 ? 0.7 : reach), (top - bottom) * k);
  };
  const slice = (sizes, a, low1, high1, part, parts) => lay(sizes, CROWN, a, Math.max(low1, least), high1, part, parts);
  /** The ragged edge of the light. Its foot lies at the height foot0 on the left and foot1 on the right, and the picture leans with it: so every leaf stays whole. */
  const edgeOfLight = (sizes, a, foot0, foot1 = foot0) => {
    if (!body || a <= 0.003 || Math.min(foot0, foot1) >= HIGH || Math.max(foot0, foot1) + BAND.high <= lowest) return;
    const lean = ((foot0 - foot1) * k) / wide;
    if (Math.abs(lean) > 3) { // two different shadows meet here
      const parts = Math.max(1, Math.round(wide / 6));
      for (let part = 0; part < parts; part++) { const foot = mix(foot0, foot1, (part + 0.5) / parts); lay(sizes, foot + BAND.high, a, foot, Math.min(HIGH, foot + BAND.high), part, parts); }
      return;
    }
    const [own, picture] = sizes[level];
    const u = ((start % TILE.wide) + TILE.wide) % TILE.wide;
    const [edge, ground] = [line + (high - HIGH) * k, line + (high - sunk) * k];
    ctx.save();
    if (Math.max(foot0, foot1) + BAND.high > HIGH || Math.min(foot0, foot1) < sunk) { ctx.beginPath(); ctx.rect(left - 50, edge, wide + 100, ground - edge); ctx.clip(); }
    ctx.globalAlpha = a;
    ctx.transform(1, lean, 0, 1, 0, -lean * left);
    ctx.drawImage(picture, u * own, 0, Math.max(0.5, spread * own), BAND.high * own, left, line + (high - foot0 - BAND.high) * k, wide + reach, BAND.high * k);
    ctx.restore();
  };
  const along = clamp((one + other) / 2 / wall.long);
  const [nx, nz] = wall.round ? wall.round[0].map((value, i) => mix(value, wall.round[1][i], along)) : [wall.nx, wall.nz];
  const fringes = [];
  for (const { mood, share, shade, dim, light, dimEdge, lightEdge, dimFringe, lightFringe } of sets) {
    if (share <= 0) continue;
    const sun = nx * mood.to[0] + nz * mood.to[1];
    const strong = lit * clamp(sun * 1.7);
    const [weak, full] = [s2(strong / 0.3), s2((strong - 0.24) / 0.5)];
    const [dark0, dark1] = weak > 0.003 ? [one, other].map((metres) => HIGH - freeAt(wall, metres, mood.to) * (low ?? mood.low)) : [HIGH + 9, HIGH + 9]; // up to here it lies in the shadow of the next hedge
    const highest1 = Math.max(dark0, dark1);
    slice(shade, share, 0, weak * share > 0.995 ? Math.min(CROWN, highest1 + BAND.sure + 0.03) : CROWN);
    const lifted = rim > 0 && sun < 0.35 ? clamp(1.7 * rim * (0.6 - sun)) : 0; // light along the upper edge of a wall that lies in the shade
    if (lifted > 0) {
      edgeOfLight(dimEdge, share * lifted, HIGH - 0.44);
      edgeOfLight(lightEdge, share * lifted, HIGH - 0.24);
      fringes.push([lightFringe, share * lifted, 0, 1]);
    }
    if (Math.min(dark0, dark1) > HIGH + 0.2) continue;
    const parts = highest1 + BAND.sure + 0.3 < lowest ? 1 : clamp(Math.ceil((Math.abs(dark1 - dark0) * k) / 6), 1, Math.max(1, Math.floor(wide / 3)));
    const darkAt = (part) => mix(dark0, dark1, (part + 0.5) / parts);
    for (let part = 0; part < parts; part++) slice(dim, share * weak, darkAt(part) + BAND.sure, HIGH, part, parts);
    edgeOfLight(dimEdge, share * weak, dark0, dark1);
    for (let part = 0; part < parts; part++) slice(light, share * full, darkAt(part) + 0.28 + BAND.sure, HIGH, part, parts);
    edgeOfLight(lightEdge, share * full, dark0 + 0.28, dark1 + 0.28);
    for (let part = 0; part < parts; part++) fringes.push([dimFringe, share * weak * s2((HIGH + 0.2 - darkAt(part)) / 0.5), part, parts], [lightFringe, share * full * s2((HIGH - 0.28 - darkAt(part)) / 0.5), part, parts]);
  }
  if (body) { // what does not look towards the open sky is darker, and far walls stand in the air
    const shut = 0.36 * (0.5 - 0.5 * (nx * main.to[0] + nz * main.to[1]));
    const thick = haze * 0.62 * (1 - Math.exp(-deep / 60));
    const both = 1 - (1 - shut) * (1 - thick);
    const [top, foot] = [line + (high - HIGH) * k, line + (high - sunk) * k];
    const tone = mixHex('#060822', air, Math.round((40 * thick) / both) / 40);
    ctx.globalAlpha = both;
    if (wall.round && k > 40) { // softly towards the upper edge, there it is open sky
      const soft = ctx.createLinearGradient(0, top, 0, top + 0.5 * k);
      soft.addColorStop(0, rgba(tone, 0.12));
      soft.addColorStop(1, tone);
      ctx.fillStyle = soft;
    } else ctx.fillStyle = tone;
    const [first, last] = [Math.round(left), Math.round(right)]; // whole pixels and no overlap, even at a corner: this layer is clear, twice would be a dark line
    ctx.fillRect(first, Math.max(-20, top), last - first, Math.min(H + 20, foot) - Math.max(-20, top));
  }
  if (crown) for (const [sizes, a, part, parts] of fringes) lay(sizes, CROWN, a, HIGH - FRINGE.under, CROWN, part, parts);
}

/** The hedges between two depths, their walls and then their tops. From above, the leaves that stand upright along an edge are drawn last, because they stand in front of the clipped top. When they sink, their leaves turn into paint on the ground. */
function hedges(ctx, see, lines, { near = 0.1, far = 1e6, moods, plans, ...options }) {
  const sets = moods.map(([mood, share]) => ({
    mood, share, ...Object.fromEntries(['shade', 'dim', 'light'].map((name) => [name, wallSizes(mood, name)])),
    dimEdge: bandSizes(mood, 'dim'), lightEdge: bandSizes(mood, 'light'), dimFringe: fringeSizes(mood, 'dim'), lightFringe: fringeSizes(mood, 'light'),
  }));
  const above = see.at[1] > HIGH + 0.02;
  const walls = (more, least = 0) => {
    const given = { ...options, sets, main: moods[0][0], air: mixTone(moods, 'haze'), ...more };
    for (const [n, [sx, wide, hits]] of lines.entries()) {
      for (const { deep, wall } of hits) {
        if (deep < near || deep >= far || see.f / deep <= least) continue;
        const count = columnsOf(see, sx, wide, wall);
        const drawn = lines[n + 1]?.[2].some((hit) => hit.wall === wall && hit.deep >= far); // behind you or the flowers this wall is finished already, a leaf reaching over it would stay there as a bright line
        for (let i = 0; i < count; i++) piece(ctx, see, sx + (i * wide) / count, sx + ((i + 1) * wide) / count, wall, given, drawn && i === count - 1 ? 0 : 0.7);
      }
    }
    ctx.globalAlpha = 1;
  };
  walls({ crown: !above });
  if (!above) return;
  const paint = s2((options.sunk / HIGH - 0.4) / 0.58); // 0 = leaves, 1 = paint
  for (const [mood, share] of moods) {
    if (share <= 0) continue;
    for (const { from, to, k, near: own = 0.05, far: until = 1e6 } of plans) {
      const lay = (quiet, a) => {
        if (a <= 0.003) return;
        ctx.globalAlpha = share * a;
        const fine = !quiet || options.sunk > 0 || (k > 34 && see.at[1] > 9); // or the tufts would have the teeth of a comb
        layFlat(ctx, see, tops(mood, from, to, k, quiet), { x0: from[0], z1: to[1], k, y: HIGH, near: Math.max(near, own), far: Math.min(far, until), strip: fine ? 1 : 2 });
      };
      if (mood.quiet || paint > 0) lay(true, 1);
      if (!mood.quiet) lay(false, 1 - paint); // over the paint, so that the ground never shines through
    }
    ctx.globalAlpha = 1;
  }
  const upright = moods[0][0].quiet ? 1 : (1 - s2((see.at[1] - HIGH) / 0.9)) * (1 - paint); // from higher up the tufts of the tops hide the edge, and the dark leaves of the wall would draw a seam along them
  if (upright > 0) walls({ body: false, clear: upright }, 40);
}

// ── the lawn ──
const PLOT = { x0: -66, x1: 66, z0: -32, z1: 64, k: 16 };
/** Where the hedges keep the sun away: every outline, pushed along with the light */
function shadowPlan(c, k, x0, z1, [dx, dz]) {
  c.beginPath();
  onPlan(c, k, x0, z1);
  c.fill('evenodd');
  c.beginPath();
  for (const { points } of RINGS) {
    points.forEach(([ax, az], i) => {
      const [bx, bz] = points[(i + 1) % points.length];
      const quad = [[ax, az], [bx, bz], [bx + dx, bz + dz], [ax + dx, az + dz]];
      if (area(quad) > 0) quad.reverse();
      quad.forEach(([x, z], j) => c[j ? 'lineTo' : 'moveTo']((x - x0) * k, (z1 - z) * k));
      c.closePath();
    });
  }
  c.fill();
}
const lawnPicture = (mood) => art(`lawn ${mood.name}`, (PLOT.x1 - PLOT.x0) * PLOT.k, (PLOT.z1 - PLOT.z0) * PLOT.k, (c) => {
  const { x0, x1, z0, z1, k } = PLOT;
  c.scale(k, k);
  c.translate(-x0, z1);
  c.fillStyle = mood.sunlit;
  c.fillRect(x0, -z1, x1 - x0, z1 - z0);
  for (let x = x0, i = 0; x < x1; x += 1.9, i++) { // mown in stripes
    c.fillStyle = i % 2 ? rgba(mood.lawn, 0.3) : rgba(mood.dots, 0.1);
    c.fillRect(x, -z1, 1.9, z1 - z0);
  }
  c.fillStyle = mood.path; // the gravel path through the O
  c.beginPath();
  c.rect(-1.25, -(HEAD - THICK + 0.6), 2.5, 2 * (HEAD - THICK + 0.6));
  c.fill();
});
/** What lies on the ground in and in front of the O, only to be seen from close by: blades of grass [x, z, height, lean, tone] and the pebbles of the path [x, z, size, tone], in metres */
const carpet = () => memo('garden blades and pebbles', () => {
  const random = prng(4012);
  const [blades, pebbles] = [[], []];
  for (let i = 0; i < 26000; i++) {
    const [x, z, big, lean, chance] = [mix(-7.4, 7.4, random()), mix(-12.4, 9, random()), random(), random() - 0.5, random()];
    if (inHedge(x, z)) continue;
    const onPath = Math.abs(x) < 1.25 + 0.12 * lean && Math.abs(z) < HEAD - THICK + 0.6;
    if (!onPath) blades.push([x, z, 0.045 + 0.075 * big, 0.06 * lean, chance < 0.45 ? 0 : chance < 0.86 ? 1 : 2]);
    else if (chance < 0.75) pebbles.push([x, z, 0.012 + 0.022 * big, chance < 0.4 ? 0 : 1]);
  }
  return { blades, pebbles };
});
function grass(ctx, see, mood, share, sun, sunk = 0) {
  const line = horizonOf(see);
  const [x0, over, z0] = [see.at[0], see.at[1] - sunk, see.at[2]];
  const { blades, pebbles } = carpet();
  const inPicture = (x, z) => {
    const deep = z - z0;
    if (deep < 0.5 || deep > 15) return null;
    const k = see.f / deep;
    const [sx, sy] = [W / 2 + (x - x0) * k, line + over * k];
    return sx < -30 || sx > W + 30 || sy > H + 60 ? null : [sx, sy, k, deep < 6 ? 0 : deep < 10 ? 1 : 2];
  };
  const fading = [1, 0.72, 0.4];
  const paint = (tone, a, list) => {
    ctx.globalAlpha = share * a;
    ctx.fillStyle = tone;
    ctx.beginPath();
    list();
    ctx.fill();
  };
  const stones = pebbles.map(([x, z, big, tone]) => [inPicture(x, z), big, tone]).filter(([place]) => place);
  const tufts = blades.map(([x, z, high, lean, tone]) => [inPicture(x, z), high, lean, tone]).filter(([place]) => place);
  fading.forEach((a, far) => {
    [mixHex(mood.path, '#ffffff', 0.28), mixHex(mood.path, mood.lawnDark, 0.5)].forEach((colour, tone) => paint(colour, a * 0.75, () => {
      for (const [[sx, sy, k, own], big, which] of stones) if (own === far && which === tone) { ctx.moveTo(sx + big * k, sy); ctx.ellipse(sx, sy, big * k, Math.max(0.6, big * k * clamp((over * k) / see.f, 0.2, 0.7)), 0, 0, 7); }
    }));
    [mood.lawnDark, mixHex(mood.lawn, mood.dots, 0.5 + 0.2 * sun), mixHex(mood.dots, mood.light[3], 0.25 + 0.3 * sun)].forEach((colour, tone) => paint(colour, a * [0.75, 0.8, 0.85][tone], () => {
      for (const [[sx, sy, k, own], high, lean, which] of tufts) {
        if (own !== far || which !== tone) continue;
        const wide = Math.max(0.7, 0.0065 * k);
        ctx.moveTo(sx - wide, sy + 1);
        ctx.quadraticCurveTo(sx - wide * 0.4 + lean * k * 0.2, sy - high * k * 0.6, sx + lean * k, sy - high * k);
        ctx.quadraticCurveTo(sx + wide * 0.8 + lean * k * 0.2, sy - high * k * 0.5, sx + wide, sy + 1);
      }
    }));
  });
  ctx.globalAlpha = 1;
}
/** Paints the lawn with the shadows of the hedges, from above */
function paintLawn(c, mood, { sun, low, sunk }) {
  const { x0, x1, z0, z1, k } = PLOT;
  const [w, h] = [(x1 - x0) * k, (z1 - z0) * k];
  c.drawImage(lawnPicture(mood), 0, 0);
  if (sun < 1) { c.globalAlpha = 0.94 * (1 - sun); c.fillStyle = mood.lawn; c.fillRect(0, 0, w, h); }
  const [dark, d] = memo('garden shadow page', () => canvas(w, h));
  d.reset();
  d.fillStyle = mood.shadow;
  const long = Math.max(0, HIGH - sunk) / (low ?? mood.low);
  shadowPlan(d, k, x0, z1, [-mood.to[0] * long, -mood.to[1] * long]);
  c.globalAlpha = 0.84 * mix(0.5, 1, sun);
  c.drawImage(dark, 0, 0);
  c.globalAlpha = 1;
}
/** The lawn on the screen. sun = 0..1, how much light reaches the ground outside of the shadows, low = height of the sun, moves = the light on it changes right now */
function lawn(ctx, see, mood, { sun = 1, low = null, share = 1, moves = false, sunk = 0 }) {
  const { x0, x1, z0, z1, k } = PLOT;
  const [w, h] = [(x1 - x0) * k, (z1 - z0) * k];
  let page;
  if (moves) {
    const [own, c] = memo('garden lawn page', () => canvas(w, h));
    c.reset();
    paintLawn(c, mood, { sun, low, sunk });
    page = freeze(own);
  } else page = art(`garden lawn ${mood.name} ${sun} ${low}`, w, h, (c) => paintLawn(c, mood, { sun, low, sunk }));
  ctx.save();
  ctx.globalAlpha *= share;
  layFlat(ctx, see, page, { x0, z1, k, y: sunk, strip: see.at[1] - sunk > 9 ? 1 : 2 }); // from high above the long shadows show every step
  ctx.restore();
}

// ── far away: more hedges up to the horizon, and trees ──
const BEYOND = (() => {
  const random = prng(4015);
  const list = [];
  for (let z = 70; z < 900; z *= 1.2) {
    const reach = 60 + 1.25 * z;
    for (let x = -reach + 9 * random(); x < reach;) {
      const long = (0.16 + 0.3 * random()) * z;
      list.push({ z, x0: x, x1: x + long, deep: 0.04 * z });
      x += long + (0.04 + 0.07 * random()) * z;
    }
  }
  for (let i = 0; i < 74; i++) {
    const z = 66 * 8 ** (random() ** 1.5);
    const side = (random() - 0.5) * 2;
    list.push({ z: z + 1, tree: random() < 0.68 ? 'cypress' : 'round', x: Math.sign(side) * (10 + Math.abs(side) ** 0.8 * (46 + 1.1 * z)), high: 7 + 6 * random(), seed: Math.floor(random() * 3) });
  }
  return list.sort((one, other) => other.z - one.z);
})();
/** A tree as a picture, 600 px high, foot at the middle of the lower edge */
const treePicture = (mood, kind, seed) => art(`garden tree ${mood.name} ${kind} ${seed}`, 460, 640, (c) => {
  const random = prng(4020 + seed * 3 + (kind === 'round'));
  const round = kind === 'round';
  const inside = round ? (u, v) => Math.hypot(u / 0.98, (v - 0.62) / 0.36) : (u, v) => Math.abs(u) / (0.42 * Math.sin(Math.PI * clamp(v * 0.93 + 0.07) ** 0.62) ** 0.85 + 0.02); // < 1 = inside the crown, u −1 … 1, v 0 foot … 1 top
  form(c, (q) => q.rect(222, 470, 16, 150), mood.shade[0]);
  const side = Math.sign(mood.to[0]);
  for (const [layer, count] of [[0, 1500], [1, 1500], [2, 1300]]) {
    for (let i = 0; i < count; i++) {
      const [u, v, chance, lie] = [2 * random() - 1, random(), random(), random()];
      const out = inside(u, v);
      if (out > 1 || (!round && v < 0.04)) continue;
      const light = layer * 0.7 + 1.8 * clamp(u * side * (round ? 1.2 : 2.6)) * out + 0.5 * (v - 0.5) + 1.3 * (chance - 0.5);
      c.fillStyle = [...mood.shade.slice(0, 3), mood.dim[3], mood.light[3]][Math.round(clamp(light, 0, 4))];
      c.beginPath();
      leaf(c, 230 + u * 210, 620 - v * 590, 26 + 14 * lie, 9, -Math.PI / 2 + (lie - 0.5) * (round ? 3 : 1.1));
      c.fill();
    }
  }
});
/** sunk = how deep the hedges and the nearer trees already stand in the ground. far 1 … 0 = how much of the trees at the horizon still stands */
function distance(ctx, see, moods, sunk = 0, far = 1) {
  const [x, , z] = see.at;
  const high = see.at[1] - sunk;
  const [tall, left] = [HIGH - sunk, 1 - sunk / HIGH];
  const line = horizonOf(see);
  const tone = (pick) => (moods.length < 2 ? pick(moods[0][0]) : mixHex(pick(moods[0][0]), pick(moods[1][0]), moods[1][1]));
  const [front, top, air] = [tone((mood) => mood.shade[1]), tone((mood) => mood.top[1]), mixTone(moods, 'haze')];
  for (const thing of BEYOND) {
    const deep = thing.z - z;
    const k = see.f / deep;
    const thick = 0.8 * (1 - Math.exp(-deep / 210));
    if (thing.tree) {
      const [sx, size] = [W / 2 + (thing.x - x) * k, (thing.high * k) / 590];
      const stays = thing.z > 280 ? far : left;
      if (stays <= 0 || sx < -590 * size || sx > W + 590 * size || line + (high - thing.high) * k > H || line + high * k < 0) continue;
      const shown = stays < 1 ? 30 + 590 * stays : 640;
      for (const [mood, share] of moods) {
        if (share <= 0) continue;
        ctx.globalAlpha = share;
        ctx.drawImage(treePicture(mood, thing.tree, thing.seed), 0, 0, 460, shown, sx - 230 * size, line + high * k - (stays < 1 ? shown : 620) * size, 460 * size, shown * size);
      }
      ctx.globalAlpha = 1;
      continue;
    }
    if (left <= 0) continue;
    const [l, r] = [W / 2 + (thing.x0 - x) * k, W / 2 + (thing.x1 - x) * k];
    if (r < -20 || l > W + 20) continue;
    const [edge, foot] = [line + (high - tall) * k, line + high * k];
    ctx.fillStyle = mixHex(front, air, thick);
    ctx.fillRect(l, edge, r - l, foot - edge);
    if (high > tall) {
      const back = see.f / (deep + thing.deep);
      const [bl, br, by] = [W / 2 + (thing.x0 - x) * back, W / 2 + (thing.x1 - x) * back, line + (high - tall) * back];
      form(ctx, [[l, edge], [r, edge], [br, by - 1], [bl, by - 1]], mixHex(top, air, thick * 0.6));
    } else {
      ctx.fillStyle = mixHex(top, air, thick * 0.6);
      ctx.fillRect(l, edge - 1, r - l, Math.max(1.2, 0.12 * k));
    }
  }
}

// ── the sky ──
const SKY = 1500;
const skies = {
  evening: [[0, '#120f46'], [0.24, '#271a68'], [0.46, '#552c84'], [0.64, '#a4488c'], [0.8, '#f27a6c'], [0.92, '#ffb06e'], [1, '#ffdc9a']],
  dawn: [[0, '#0d1448'], [0.35, '#232d7c'], [0.6, '#5a4d9e'], [0.8, '#bd7499'], [0.93, '#ff9f86'], [1, '#ffcf96']],
  sunrise: [[0, '#2c3a92'], [0.3, '#5e59b2'], [0.52, '#b273ae'], [0.7, '#ff9583'], [0.86, '#ffb868'], [1, '#ffd88c']],
};
/** stretch = how far the glow reaches up, for a camera that has zoomed in, tall = height of the picture */
const skyPicture = (name, sunAt, stretch = 1, tall = SKY) => memo(`garden sky ${name} ${stretch}`, () => plate(W + 240, tall, (x, y) => {
  const up = (tall - y) / 1000 / stretch;
  const side = Math.abs(x - sunAt) / 1500 / stretch ** 0.5;
  return clamp(1 - (up * (1.0 + 0.55 * side)) ** 0.66 - 0.1 * side);
}, skies[name], { grain: 0.32, seed: 401 }));
const NEAR_SKY = 2.3;
const TALL_SKY = 2300;
/** Long flat clouds that catch the light from below */
const cloudPicture = (name, [tone, lit]) => art(`garden clouds ${name}`, 2600, 700, (c) => {
  const random = prng(4030);
  for (let i = 0; i < 9; i++) {
    const [x, y, long] = [random() * 2600, 60 + 560 * random(), 260 + 420 * random()];
    const high = long * (0.05 + 0.03 * random());
    const upper = Array.from({ length: 7 }, (_, n) => [x + (n / 6) * long, y - high * (0.3 + 0.9 * Math.sin((Math.PI * (n + 0.4)) / 7) * (0.7 + 0.5 * random()))]);
    form(c, (q) => blob(q, [[x - 0.18 * long, y, 1], ...upper, [x + 1.2 * long, y + 2, 1], [x + 0.6 * long, y + high * 0.34], [x + 0.2 * long, y + high * 0.3]]), rgba(tone, 0.62), sh(0, y + high * 0.45, 0, y - high * 0.8, lit, 0.95));
  }
});
const CLOUDS = { evening: ['#4a2a80', '#ff9a78'], dawn: ['#3a3a8a', '#e58a9c'], sunrise: ['#a06ab0', '#ffe0a0'] };
/** sun = how far the middle of the sun stands above the horizon, in px (null = not to be seen), sunAt = where along the horizon, clouds = [to the right, down] in px, zoom 1 … 2.3 = how far the camera has zoomed in on the sky */
export function gardenSky(ctx, line, t, moods, { sunAt = 960, sun = null, wide = 1, clouds = [0, 0], zoom = 1 } = {}) {
  const closer = clamp(Math.log(zoom) / Math.log(NEAR_SKY));
  for (const [mood, share] of moods) {
    if (share <= 0) continue;
    const from = mood.name === 'evening' ? 80 : 1500;
    ctx.globalAlpha = share;
    ctx.fillStyle = skies[mood.name][0][1];
    ctx.fillRect(-60, -60, W + 120, H + 120);
    if (closer < 1) ctx.drawImage(skyPicture(mood.name, from), -120, line - SKY + 4);
    ctx.globalAlpha = share * closer;
    if (closer > 0) ctx.drawImage(skyPicture(mood.name, from, NEAR_SKY, TALL_SKY), -120, line - TALL_SKY + 4);
    ctx.globalAlpha = 0.8 * share;
    ctx.drawImage(cloudPicture(mood.name, CLOUDS[mood.name]), W / 2 + (-1300 - 5 * (t % 60) + clouds[0]) * zoom, line + (-760 + clouds[1]) * zoom, 2600 * zoom, 700 * zoom);
  }
  ctx.globalAlpha = 1;
  if (sun !== null) {
    halo(ctx, sunAt, line - sun, 560 * wide, '#ff9a50', 0.7, { grain: 0.5 });
    halo(ctx, sunAt, line - sun, 190 * wide, '#ffc870', 0.55, { grain: 0.2 });
    form(ctx, (c) => c.arc(sunAt, line - sun, 58, 0, 7), '#fffbe6', sh(sunAt, line - sun + 60, sunAt, line - sun - 10, '#ffdf8e', 0.9));
  }
}

export const PLANS = [{ from: [-66, 18], to: [66, 58], k: 14 }, { from: [-60, -14], to: [57, 19.5], k: 24 }, { from: [-28, -10.5], to: [24, 10.5], k: 40 }];
/**
 * The whole garden for a camera from eye.mjs that looks straight ahead. moods = [[mood, 1], [mood, share]], among = [[z, draw(ctx, see)], …] what stands between the hedges
 * lit = sun on the walls, sun = on the lawn, low = height of the sun, rim = light along the upper edges, plans = which pictures of the tops lie where, moves = the light on the lawn changes
 * sunk 0 … HIGH = the hedges sink into the ground until only their golden tops lie on it. The ground then has the height `sunk`, the camera must stand higher by as much. floor(ctx) paints on the ground, under all hedges, bare = it hides the whole lawn
 * trees 1 … 0 = the trees at the horizon sink as well
 */
export function garden(ctx, see, t, { moods = [[EVENING, 1]], lit = 1, rim = 0, sun = 1, low = null, haze = 1, plans = PLANS, among = [], sky = {}, moves = false, sunk = 0, floor = null, bare = false, trees = 1 } = {}) {
  const line = horizonOf(see);
  gardenSky(ctx, line, t, moods, sky);
  form(ctx, (c) => c.rect(-60, line, W + 120, H + 80 - line), mixHex(mixTone(moods, 'lawn'), mixTone(moods, 'sunlit'), 0.86 * sun), sh(0, line - 10, 0, line + 190, mixTone(moods, 'haze'), 0.8));
  floor?.(ctx);
  distance(ctx, see, moods, sunk, trees);
  const over = see.at[1] - sunk;
  if (!bare) for (const [mood, share] of moods) if (share > 0) { lawn(ctx, see, mood, { sun, low, share, moves, sunk }); if (over < 9) grass(ctx, see, mood, share * clamp((9 - over) / 3), sun, sunk); }
  if (floor && !bare) { // once more over the lawn itself, which was laid on it
    ctx.save();
    ctx.beginPath();
    ctx.rect(-60, line + (over * see.f) / (PLOT.z1 - see.at[2]), W + 120, H + 200);
    ctx.clip();
    floor(ctx);
    ctx.restore();
  }
  let far = 1e6;
  const lines = sunk < HIGH ? sightLines(see) : [];
  const options = { moods, lit, low, rim, haze, plans, sunk };
  for (const [z, draw] of among.toSorted(([one], [other]) => other - one)) {
    const deep = z - see.at[2];
    hedges(ctx, see, lines, { near: Math.max(0.1, deep), far, ...options });
    if (deep > 0.3) draw(ctx, see);
    far = deep;
  }
  hedges(ctx, see, lines, { near: 0.1, far, ...options });
}
