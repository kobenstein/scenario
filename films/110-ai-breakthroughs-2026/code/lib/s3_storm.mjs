// Place eight, rows 3.13 and 3.14: the sea from very high above, a storm that is drawn on it a week early, and the storm that then fits the drawing.
// A map in px: the origin is where the storm will form, north is up. 1° of longitude = LON px, 1° of latitude = LAT px.
import {
  art, bk, blob, c3i, c3o, clamp, form, H, halo, kf, limb, lin, memo, mix, orb, orbIn, pixels, plate, prng, q4, rgba, ring, s2, scaled, sh, soft, type, W,
} from '../../../../bausatz/index.mjs';
import { line, part } from './line.mjs';
import { GOLD, LINE } from './look.mjs';
import * as my from './s3_parts.mjs';

const [LON, LAT] = [186, 211];
const LANDFALL = [420, -1560]; // the coast near Destin, Florida, seen from where the storm forms
const TURN = 2 * Math.PI;

// ── the sea ──
const sea = () => memo('sea from above', () => plate(W + 120, H + 120, (x, y) => {
  const near = 1 - Math.hypot((x - 470) / 1720, (y - 120) / 1080);
  const swell = 0.018 * Math.sin(x * 0.021 + y * 0.034 + 2 * Math.sin(x * 0.004)) + 0.014 * Math.sin(x * 0.047 - y * 0.071);
  return clamp(near + swell * (0.6 + near));
}, [[0, '#0b2163'], [0.28, '#143a8a'], [0.55, '#2a69ba'], [0.74, '#68a4da'], [0.87, '#cfe0e6'], [0.95, '#ffe9bd'], [1, '#fffaea']], { grain: 0.3 }));
const TILE = 1200;
/** Long waves as faint strokes, a tile that repeats in both directions */
const waves = () => art('waves from above', TILE, TILE, (c) => {
  const random = prng(12);
  c.lineCap = 'round';
  for (let i = 0; i < 260; i++) {
    const [x, y, long] = [random() * TILE, random() * TILE, mix(40, 170, random())];
    c.lineWidth = mix(1.4, 3.4, random());
    c.strokeStyle = rgba(random() < 0.6 ? '#bfe0f6' : '#0d2a70', mix(0.12, 0.34, random()));
    for (const dx of [-TILE, 0, TILE]) for (const dy of [-TILE, 0, TILE]) {
      if (x + dx < -200 || x + dx > TILE + 200 || y + dy < -60 || y + dy > TILE + 60) continue;
      c.beginPath();
      c.moveTo(x + dx - long / 2, y + dy + 7);
      c.quadraticCurveTo(x + dx, y + dy - 9, x + dx + long / 2, y + dy - 2);
      c.stroke();
    }
  }
});

// ── clouds, all of the same puffs ──
const PUFF = 220;
/** One heap of cloud from above, the sun stands in the upper left. kind 0 to 5 */
const puff = (kind) => art(`puff ${kind}`, PUFF, PUFF, (c) => {
  const random = prng(300 + kind);
  const lumps = [[110, 112, 62], ...Array.from({ length: 9 }, (_, i) => {
    const angle = (i / 9) * TURN + random();
    return [110 + 52 * Math.cos(angle), 110 + 50 * Math.sin(angle), mix(24, 42, random())];
  })];
  const shape = (q) => lumps.forEach(([x, y, r]) => {
    q.moveTo(x + r, y);
    q.arc(x, y, r, 0, 7);
  });
  form(c, shape, '#dfe5f3', sh(28, 34, 150, 150, '#fffdf3', 1), sh(204, 206, 96, 104, '#7286c6', 0.95), ...lumps.slice(1, 6).map(([x, y, r]) => orb(x - 0.3 * r, y - 0.3 * r, 0.9 * r, '#ffffff', 0.5)), orbIn(110, 110, 104, '#8f9fd2', 0.25));
}, 1.3);
const puffShade = () => soft('shade of a puff', PUFF, PUFF, (c) => form(c, (q) => q.arc(110, 110, 74, 0, 7), '#0a1a56'), 26, 3);
const drawPuff = (ctx, kind, x, y, size) => ctx.drawImage(puff(kind), x - size / 2, y - size / 2, size, size);
const drawShade = (ctx, x, y, size) => ctx.drawImage(puffShade(), x - 0.62 * size, y - 0.62 * size, 1.24 * size, 1.24 * size);

/** Small clouds of a fine day: [x, y, size, kind] on the map */
const FAIR = [
  [-760, -420, 150, 0], [-700, -388, 110, 3], [-640, -430, 86, 1], [-820, 300, 120, 2], [-758, 330, 90, 4], [760, -470, 170, 5], [840, -440, 120, 0], [905, -480, 90, 2], [930, 330, 130, 1], [990, 372, 96, 3], [440, 520, 110, 4], [505, 540, 80, 5], [-420, 560, 130, 3], [-350, 590, 88, 1], [230, -545, 96, 2], [1090, -90, 90, 4],
  [-300, -880, 170, 1], [-220, -840, 120, 2], [520, -960, 150, 3], [600, -930, 100, 5], [1200, -760, 160, 0], [60, -1180, 110, 4], [-560, -1240, 140, 1], [900, -1190, 90, 2],
];

// ── the forecast: an 8 and a spiral, one dashed stroke ──
const ARM = { turns: 1.86, from: 172, to: 438 };
/** Middle of the storm's arm at share 0..1 from the inside to the end: [x, y, radius]. Beyond 1 it goes on */
const armAt = (share) => {
  const angle = -Math.PI / 2 + share * ARM.turns * TURN;
  const radius = ARM.from * (ARM.to / ARM.from) ** share;
  return [radius * Math.cos(angle), radius * Math.sin(angle), radius];
};
/** The 8 as one stroke, from its top round and back to its top: two circles that touch */
const EIGHT = memo('stroke of the eight', () => {
  const arc = (cy, r, from, to) => Array.from({ length: 41 }, (_, i) => {
    const angle = mix(from, to, i / 40) * Math.PI;
    return [r * Math.cos(angle), cy + r * Math.sin(angle)];
  });
  return [...arc(-72, 60, -0.5, 0.5), ...arc(68, 80, -0.5, -2.5).slice(1), ...arc(-72, 60, 0.5, 1.5).slice(1)];
});
const ARM_LINE = Array.from({ length: 261 }, (_, i) => armAt(i / 260).slice(0, 2));
/** A path cut into dashes of `on` px with gaps of `off` px: [{ points, end }], end = its share of the path */
function dashes(points, on, off) {
  const total = points.slice(1).reduce((sum, [x, y], i) => sum + Math.hypot(x - points[i][0], y - points[i][1]), 0);
  const count = Math.round(total / (on + off));
  const step = 1 / count;
  const share = on / (on + off);
  return Array.from({ length: count }, (_, i) => ({ points: part(points, i * step, (i + share) * step), end: (i + share) * step }));
}
const EIGHT_DASHES = dashes(EIGHT, 42, 20);
const ARM_DASHES = dashes(ARM_LINE, 46, 27);
/**
 * The forecast on the water, origin in its middle. eight, arm 0..1 = how much of it is drawn. gold 0..1 = it has come true. head: the line is still drawing
 */
export function forecast(ctx, { t = 0, eight = 1, arm = 1, gold = 0, head = false } = {}) {
  const warm = Math.round(gold * 12) / 12;
  ctx.save();
  ctx.lineCap = 'butt';
  ctx.lineJoin = 'round';
  for (const [list, share, wide] of [[ARM_DASHES, arm, 13], [EIGHT_DASHES, eight, 22]]) {
    for (const [dx, colour, a] of [[4, '#06184f', 0.45], [0, warm > 0 ? GOLD.light : '#d5f6ff', 0.96]]) {
      ctx.strokeStyle = rgba(colour, a);
      ctx.lineWidth = wide;
      ctx.beginPath();
      for (const { points, end } of list) {
        if (end > share) break;
        points.forEach(([x, y], i) => ctx[i ? 'lineTo' : 'moveTo'](x + dx, y + 1.4 * dx));
      }
      ctx.stroke();
    }
  }
  ctx.restore();
  if (!head) return;
  const [path, share] = arm > 0 ? [ARM_LINE, arm] : [EIGHT, eight];
  if (share > 0 && share < 1) line(ctx, part(path, share - (arm > 0 ? 0.075 : 0.2), share), { t, w: 7, alive: 1 });
}

// ── the storm ──
const BODY = 1180; // px of the painted storm, its eye in the middle
/** Smooth noise 0..1 on a grid of random numbers */
const field = memo('grid of noise', () => {
  const random = prng(77);
  const grid = Float32Array.from({ length: 4096 }, () => random());
  return (x, y) => {
    const [i, j] = [Math.floor(x), Math.floor(y)];
    const [u, v] = [s2(x - i), s2(y - j)];
    const at = (a, b) => grid[((a & 63) << 6) | (b & 63)];
    return mix(mix(at(i, j), at(i + 1, j), u), mix(at(i, j + 1), at(i + 1, j + 1), u), v);
  };
});
const WOUND = (ARM.turns * TURN) / Math.log(ARM.to / ARM.from);
const heap = (x, y, size, seed) => 0.55 * field(x / size + seed, y / size + 60) + 0.29 * field((2.2 * x) / size + 90, (2.2 * y) / size + seed) + 0.16 * field((4.6 * x) / size + seed, (4.6 * y) / size + 70);
/** How high the cloud stands at a spot of the storm, 0 = clear air. Its main arm runs exactly along the forecast */
function cloudHeight(x, y) {
  const r = Math.hypot(x, y) + 1e-3;
  const off = Math.atan2(y, x) + Math.PI / 2 - WOUND * Math.log(r / ARM.from); // 0 = on the arm, π = between two of its turns
  const swirl = 3.1 * Math.log(r / ARM.from); // drawn out along the turn
  const [cos, sin] = [Math.cos(swirl), Math.sin(swirl)];
  const streaks = heap(x * cos + y * sin, y * cos - x * sin, 84, 9);
  const heaps = heap(x, y, 40, 30);
  const inner = clamp((236 - r) / 120);
  const cover = clamp(0.5 + 0.72 * Math.cos(off) + 1.5 * inner + 2.1 * (streaks - 0.5) + 0.8 * (heaps - 0.5)) * (1 - s2(lin(395, 575, r - 46 * Math.cos(off) + 260 * (0.5 - streaks))));
  const wall = Math.exp(-(((r - 92) / 34) ** 2)); // the ring round the eye stands highest
  return clamp(cover * (0.3 + 0.62 * heaps + 0.3 * streaks) + 0.2 * wall) * s2(lin(42, 84, r));
}
/** The finished hurricane, painted once: cream where its heaps face the sun in the upper left, lilac where they turn away */
const hurricane = () => pixels('hurricane', BODY, BODY, (px, py, noise) => {
  const [x, y] = [px - BODY / 2, py - BODY / 2];
  if (Math.hypot(x, y) > BODY / 2 - 2) return null;
  const high = cloudHeight(x, y);
  const there = clamp((high - 0.15) * 7 + noise * 0.6);
  if (there <= 0) return null;
  const slope = cloudHeight(x + 6, y + 7) - high;
  const tone = clamp(0.52 + 2.5 * slope + 0.5 * (high - 0.55) + 0.24 * noise);
  const [from, to, u] = tone < 0.4 ? [[88, 108, 176], [164, 178, 224], tone / 0.4] : [[164, 178, 224], [255, 251, 240], s2(clamp((tone - 0.4) / 0.36))];
  return [...from.map((value, i) => mix(value, to[i], u)), there];
});
/** What the storm throws on the sea */
const stormShade = () => soft('shade of the storm', BODY, BODY, (c) => {
  c.fillStyle = '#0a1a56';
  c.beginPath();
  for (let i = 0; i <= 90; i++) c.lineTo(...armAt(1.1 * (i / 90)).slice(0, 2).map((value, axis) => BODY / 2 + value * (axis ? 1 : 1)));
  c.lineWidth = 150;
  c.lineCap = 'round';
  c.strokeStyle = '#0a1a56';
  c.stroke();
}, 26, 4);
/** Clouds that shoot in from everywhere: where on the arm they land, size, moment 0..1 */
const ARRIVALS = memo('arrivals', () => {
  const random = prng(2610);
  return Array.from({ length: 130 }, (_, i) => {
    const share = random() ** 0.7;
    const [x, y, radius] = armAt(share);
    const k = 1 + 0.26 * (random() - 0.5);
    return { x: x * k, y: y * k, size: 0.22 * radius + mix(50, 90, random()), kind: i % 6, when: 0.75 * share + 0.25 * random() };
  });
});
/** The hurricane, origin in its eye. born 0..1 = its clouds shoot into the drawing, turn = how far it has turned (radians). over(ctx) is painted on its back */
function storm(ctx, { born, turn, over = null }) {
  const grown = lin(0.2, 1, born);
  const body = my.sheet(3, (c) => {
    c.translate(W / 2, H / 2);
    c.rotate(turn);
    c.drawImage(hurricane(), -BODY / 2, -BODY / 2);
    if (grown < 1) { // it fills up along the arm, from the eye outwards
      c.globalCompositeOperation = 'destination-in';
      c.lineCap = 'round';
      c.beginPath();
      const last = mix(-0.6, 1.65, grown);
      for (let share = -0.6; share <= last; share += 0.01) {
        const [x, y, r] = armAt(share);
        const wide = (0.44 * r + 26) * s2(clamp((last - share) / 0.35)); // its front is a point, so that nothing pops up
        c.moveTo(x + wide, y);
        c.arc(x, y, wide, 0, 7);
      }
      c.fill();
    }
  });
  ctx.save();
  ctx.globalAlpha *= 0.5 * grown;
  ctx.translate(64, 78);
  ctx.rotate(turn);
  ctx.drawImage(stormShade(), -BODY / 2, -BODY / 2, BODY, BODY);
  ctx.restore();
  if (grown > 0) ctx.drawImage(body, -W / 2, -H / 2);
  over?.(ctx);
  if (born >= 1) return;
  for (const { x, y, size, kind, when } of ARRIVALS) {
    const u = lin(0.62 * when, 0.62 * when + 0.38, born);
    if (u <= 0 || u >= 1) continue;
    const away = (1 - u) ** 1.6;
    const wind = 1 + 1.9 * away; // they come in along the turn, from outside
    const wide = size * Math.min(1, 5 * u) * (1 - 0.75 * lin(0.75, 1, u));
    const [px, py] = [x * wind + 1.1 * y * away, y * wind - 1.1 * x * away];
    drawShadeSoft(ctx, px + 58, py + 72, wide);
    drawPuff(ctx, kind, px, py, wide);
  }
}

// ── the coast, as degrees of longitude and latitude ──
const GULF_COAST = [
  [-93.6, 29.7], [-92.3, 29.55], [-91.4, 29.4], [-90.9, 29.1], [-90.2, 29.1], [-89.4, 28.95], [-89.1, 29.1], [-89.5, 29.6], [-89.5, 30.1], [-88.9, 30.38], [-88.3, 30.36], [-88.05, 30.62], [-87.9, 30.3],
];
const PANHANDLE = [
  [-87.5, 30.29], [-87.1, 30.36], [-86.5, 30.39], [-85.95, 30.23], [-85.62, 30.05], [-85.38, 29.68], [-84.95, 29.62], [-84.4, 29.93], [-84.1, 30.09], [-83.65, 29.85], [-83.3, 29.45], [-83.05, 29.13],
];
const PENINSULA = [
  [-82.75, 28.95], [-82.65, 28.5], [-82.82, 28.1], [-82.72, 27.75], [-82.45, 27.88], [-82.55, 27.55], [-82.62, 27.35], [-82.4, 26.98], [-82.2, 26.6], [-81.95, 26.45], [-81.8, 26.1], [-81.68, 25.88], [-81.25, 25.72], [-81.12, 25.25], [-80.85, 25.16], [-80.4, 25.22],
  [-80.18, 25.75], [-80.06, 26.3], [-80.04, 26.85], [-80.3, 27.45], [-80.56, 28.05], [-80.53, 28.46], [-80.75, 28.8], [-81.02, 29.25], [-81.28, 29.85], [-81.42, 30.35], [-81.45, 30.71],
];
const NORTH_COAST = [[-81.35, 31.2], [-80.9, 31.95], [-80.3, 32.5], [-79.5, 33], [-78.7, 33.8], [-78, 34.6]];
const STATE_LINE = [[-82.05, 30.36], [-82.2, 30.57], [-83.4, 30.64], [-84.86, 30.71], [-85, 31], [-86.3, 31], [-87.6, 31], [-87.45, 30.6]];
const LAND = { west: -93.6, east: -78, north: 34.6, south: 24.2 };
const chart = ([lon, lat]) => [(lon - LAND.west) * LON, (LAND.north - lat) * LAT];
/** The land around the Gulf, Florida in the sun: a picture with its upper left corner at LAND.west, LAND.north */
const land = () => art('land', (LAND.east - LAND.west) * LON, (LAND.north - LAND.south) * LAT, (c) => {
  const coast = [...GULF_COAST, ...PANHANDLE, ...PENINSULA, ...NORTH_COAST].map(chart);
  const [right, below] = [(LAND.east - LAND.west) * LON, (LAND.north - LAND.south) * LAT];
  const whole = (q) => {
    blob(q, coast, { close: false, k: 0.34 });
    q.lineTo(right + 90, -60);
    q.lineTo(-90, -60);
    q.lineTo(-90, coast[0][1]);
    q.closePath();
  };
  const florida = (q) => {
    blob(q, [...PANHANDLE, ...PENINSULA].map(chart), { close: false, k: 0.34 });
    for (const point of STATE_LINE) q.lineTo(...chart(point));
    q.closePath();
  };
  c.lineJoin = 'round';
  for (const [wide, colour] of [[150, 'rgba(120,214,226,.13)'], [104, 'rgba(120,214,226,.17)'], [62, 'rgba(150,228,232,.24)'], [28, 'rgba(196,242,238,.5)']]) { // shallow water
    c.lineWidth = wide;
    c.strokeStyle = colour;
    c.beginPath();
    blob(c, coast, { close: false, k: 0.34 });
    c.stroke();
  }
  const random = prng(5);
  const woods = Array.from({ length: 60 }, () => orb(random() * right, random() * below, mix(60, 190, random()), random() < 0.5 ? '#2a5a5c' : '#7fa27c', 0.4));
  form(c, whole, '#41707a', sh(0, 0, right, below, '#6b9a92', 0.6), ...woods);
  form(c, florida, '#e6cf9c', sh(...chart([-84.9, 31]), ...chart([-79.6, 26.6]), '#fff2cd', 0.95), sh(...chart([-79.4, 25]), ...chart([-82.4, 27.4]), '#a98f94', 0.75), ...woods.slice(0, 18).map((_, i) => orb(...chart([-86 + 0.31 * i, 30.3 - 0.27 * i * (i % 3 ? 1 : 0.4)]), 90 + 30 * (i % 3), '#8fae8a', 0.45)), (q) => form(q, (z) => blob(z, [[-81.1, 27.18], [-80.85, 27.22], [-80.66, 27.05], [-80.66, 26.78], [-80.9, 26.68], [-81.12, 26.86]].map(chart)), '#3f86c8'));
  c.strokeStyle = 'rgba(255,248,226,.95)';
  c.lineWidth = 7;
  c.beginPath();
  blob(c, coast, { close: false, k: 0.34 });
  c.stroke();
  c.setLineDash([16, 12]);
  c.lineWidth = 4;
  c.strokeStyle = 'rgba(255,248,226,.7)';
  c.beginPath();
  STATE_LINE.slice(1, -1).forEach((point, i) => c[i ? 'lineTo' : 'moveTo'](...chart(point)));
  c.stroke();
  c.setLineDash([]);
}, 0.85);
/** Place on the map of a point on earth */
const onMap = ([lon, lat]) => [LANDFALL[0] + (lon + 86.5) * LON, LANDFALL[1] + (30.39 - lat) * LAT];

// ── the ship that knows nothing ──
/** A small freighter from above, 100 units long, it sails along +x */
function ship(ctx, x, y, size, heading, t) {
  scaled(ctx, x, y, size / 100, (c) => {
    for (const side of [-1, 1]) form(c, [[30, side * 14], [-50, side * 30], [-190, side * 62], [-176, side * 46], [-48, side * 17]], 'rgba(226,244,252,.26)');
    for (let i = 0; i < 9; i++) form(c, (q) => q.ellipse(-60 - i * 17, 4 * Math.sin(i * 2.4 + t * 5), 11 - 0.5 * i, 8 + 0.8 * i, 0, 0, 7), `rgba(240,250,255,${0.55 * (1 - i / 9)})`);
    form(c, (q) => blob(q, [[-48, 0, 1], [-44, 34], [30, 38], [76, 20], [40, 0, 1]]), 'rgba(5,18,70,.45)');
    form(c, (q) => blob(q, [[-52, -20, 1], [22, -21], [64, 0, 1], [22, 21], [-52, 20, 1]], { k: 0.42 }), '#f6ecd6', sh(-50, -24, 10, 10, '#ffffff', 0.9), sh(10, 30, -6, 4, '#7f86b8', 0.85));
    form(c, (q) => blob(q, [[-46, -14, 1], [20, -15], [50, 0, 1], [20, 15], [-46, 14, 1]], { k: 0.42 }), '#38508f');
    for (const [i, colour] of ['#8fb4e6', '#e9d9b4', '#5f9d95', '#c7b3e0', '#e9d9b4', '#8fb4e6'].entries()) {
      const [px, py] = [-18 + 17 * Math.floor(i / 2), i % 2 ? 1 : -12];
      form(c, [[px, py], [px + 15, py], [px + 15, py + 11], [px, py + 11]], colour, sh(px - 2, py - 2, px + 9, py + 8, '#ffffff', 0.5));
    }
    form(c, [[-42, -16], [-24, -16], [-24, 16], [-42, 16]], '#fffaf0', sh(-26, 18, -42, -2, '#a7a5c6', 0.8));
    form(c, (q) => q.arc(-34, 0, 5, 0, 7), '#26356e');
    for (let k = 0; k < 4; k++) {
      const u = (t * 0.9 + k / 4) % 1;
      form(c, (q) => q.arc(-36 - 74 * u, -4 - 40 * u + 4 * Math.sin(9 * u + k), 5 + 14 * u, 0, 7), rgba('#eef2fb', 0.8 * (1 - u)));
    }
  }, heading);
}

// ── rows 3.13 and 3.14 ──
/** Moments of the storm */
const moments = (s) => ({ born: s.w('Then the storm') + 0.12, fits: s.w('formed') + 0.3, hits: s.w('hit') + 0.06 });
/** Where the storm stands on the map, what the camera looks at and its zoom */
function overTheSea(t, s) {
  const { fits, hits } = moments(s);
  const go = q4(lin(fits + 0.02, hits, t));
  const after = Math.max(0, t - hits);
  const place = [mix(0, LANDFALL[0], go) + 9 * after, mix(0, LANDFALL[1], go) - 14 * after];
  const follow = q4(lin(fits - 0.06, hits + 0.3, t));
  const zoom = mix(mix(1.05, 1, s2(lin(s.a, s.a + 5, t))), 0.88, follow);
  const shake = 9 * ring(t - hits, 7, 6);
  const look = [mix(158, LANDFALL[0] + 372, follow) + 9 * after * follow, mix(40, LANDFALL[1] + 214, follow) + shake];
  return { place, look, zoom, at: ([x, y]) => [W / 2 + (x - look[0]) * zoom, H / 2 + (y - look[1]) * zoom] };
}
function sceneSea(ctx, t, s) {
  const m = moments(s);
  const v = overTheSea(t, s);
  ctx.drawImage(sea(), -60, -60);
  ctx.save();
  ctx.globalAlpha *= 0.75;
  const [ox, oy] = v.at([0, 0]);
  const size = TILE * v.zoom;
  for (let x = ((ox % size) + size) % size - size; x < W; x += size) for (let y = ((oy % size) + size) % size - size; y < H; y += size) ctx.drawImage(waves(), x, y, size + 1, size + 1);
  ctx.restore();
  const [lx, ly] = v.at(onMap([LAND.west, LAND.north]));
  const [lw, lh] = [(LAND.east - LAND.west) * LON * v.zoom, (LAND.north - LAND.south) * LAT * v.zoom];
  if (ly + lh > 0 && lx < W) ctx.drawImage(land(), lx, ly, lw, lh);

  ctx.save();
  ctx.translate(W / 2, H / 2);
  ctx.scale(v.zoom, v.zoom);
  ctx.translate(-v.look[0], -v.look[1]);
  // the drawing on the water
  const eight = s2(lin(s.w('eight') - 0.16, s.w('eight') + 0.62, t));
  const arm = lin(s.w('eight') + 0.62, s.w('hurricane') + 0.3, t);
  const born = lin(m.born, m.fits + 0.12, t);
  if (born < 1) forecast(ctx, { t, eight, arm: arm ** 1.25, head: true });
  // a week, and it runs down while nothing happens
  const seven = lin(s.w('week') - 0.12, s.w('week') + 0.3, t);
  if (seven > 0 && t < m.born + 0.62) {
    // the digits roll over like those of a counter, each one stays readable for a moment
    const counted = 4 * lin(m.born - 0.62, m.born + 0.3, t);
    const left = 7 - Math.floor(counted);
    const over = left > 3 ? s2(lin(0.35, 1, counted % 1)) : 0;
    const gone = c3i(lin(m.born + 0.2, m.born + 0.62, t));
    const lines = lin(s.w('week') + 0.12, s.w('week') + 0.5, t);
    const later = lin(s.w('before') - 0.1, s.w('before') + 0.3, t);
    ctx.save();
    ctx.globalAlpha *= 1 - gone;
    ctx.translate(520 - 180 * gone, 40 - 260 * gone);
    ctx.rotate(-0.5 * gone);
    for (const [d, colour, a] of [[5, '#06184f', 0.5], [0, '#fff6df', 1]]) {
      const digit = (value, up, shown) => type(ctx, `${value}`, 86 + d, 128 + 60 * (1 - bk(seven, 1.6)) + d + up, { size: 330, align: 'center', color: colour, a: a * shown * clamp(2.5 * seven) });
      digit(left, -90 * over, 1 - over);
      if (over > 0) digit(left - 1, 90 * (1 - over), over);
      type(ctx, 'DAYS', 186 + d + 40 * (1 - c3o(lines)), 6 + d, { size: 74, font: 'sans', weight: 600, sp: 9, color: colour, a: a * lines });
      type(ctx, 'BEFORE', 186 + d + 40 * (1 - c3o(later)), 104 + d, { size: 74, font: 'sans', weight: 600, sp: 9, color: colour, a: a * later });
    }
    ctx.restore();
  }
  const sail = t - s.a;
  if (t < m.fits + 0.4) ship(ctx, -560 + 128 * sail, 330 - 34 * sail, 92, -0.26 + 0.03 * Math.sin(t * 2.1), t);
  // clouds of a fine day, higher than the drawing: we look down past them
  for (const [x, y, wide, kind] of FAIR) {
    const drift = 13 * (t - s.a);
    const swept = c3i(lin(m.born - 0.1, m.fits, t)); // the storm draws them in
    if (Math.abs(y) < 700 && swept >= 1) continue;
    const k = Math.abs(y) < 700 ? 1 - swept : 1;
    drawShadeSoft(ctx, x * mix(1, k, 0.5) + drift + 58, y * mix(1, k, 0.5) + 74, wide * k);
    drawPuff(ctx, kind, x * mix(1, k, 0.5) + drift, y * mix(1, k, 0.5), wide * k);
  }
  if (born > 0) {
    ctx.save();
    ctx.translate(...v.place);
    const turn = -0.62 * Math.max(0, t - m.fits + 0.25) ** 1.15;
    const fade = lin(m.hits - 0.1, m.hits + 0.45, t);
    storm(ctx, { born, turn, over: (c) => {
      if (fade >= 1) return;
      c.save();
      c.rotate(turn);
      c.globalAlpha *= lin(0.42, 0.6, born) * (1 - fade);
      forecast(c, { t, eight: 0, gold: lin(0.45, 0.8, born) });
      c.restore();
    } });
    ctx.restore();
  }
  // the name on the land
  const named = t - (s.w('Florida') - 0.12);
  if (named > 0) {
    const u = lin(0, 0.34, named);
    const [fx, fy] = onMap([-81.62, 27.95]);
    ctx.save();
    ctx.translate(fx, fy - 70 * (1 - bk(u, 1.3)));
    type(ctx, 'FLORIDA', 0, 0, { size: 116, align: 'center', color: '#12276b', a: clamp(2.4 * u) });
    ctx.restore();
  }
  ctx.restore();
}
function drawShadeSoft(ctx, x, y, size) {
  ctx.save();
  ctx.globalAlpha *= 0.4;
  drawShade(ctx, x, y, size);
  ctx.restore();
}

// ── 3.12 → 3.13: the roof drops away under us, the sky goes by, and when we have turned over the sea lies there ──
const SKY = 1150;
const passingSky = () => memo('sky on the way', () => plate(W + 80, SKY + 700, (x, y) => clamp(1 - y / (SKY + 700) + 0.02 * Math.sin(x * 0.003 + 1)), [[0, '#3b3280'], [0.24, '#4a4397'], [0.5, '#33509f'], [0.74, '#3f6fb4'], [0.9, '#6f9cc8'], [1, '#93b6d2']], { grain: 0.4 }));
/** Thin streaks of cloud, quiet enough not to flash when they go by */
const wisps = () => soft('wisps on the way', 2200, 1000, (c) => {
  for (const [x, y, w] of [[420, 180, 620], [1650, 300, 760], [760, 520, 900], [1900, 640, 520], [300, 800, 700], [1320, 860, 820]]) form(c, limb([[x - w / 2, y + 16], [x - 0.1 * w, y - 10], [x + w / 2, y + 6]], [6, 52, 5], 30), '#6f79c0', sh(x, y - 40, x, y + 30, '#b9a6cf', 0.8));
}, 12, 3);
/** A bank of cloud right across the picture, 2300 × 420, lit warm (evening) or white (day) */
const bank = (evening) => soft(`bank ${evening}`, 2300, 420, (c) => {
  const random = prng(evening ? 71 : 72);
  for (let i = 0; i < 84; i++) {
    const [x, y, r] = [((i * 37) % 84) * 27.7, 210 + 120 * (random() - 0.5), mix(46, 122, random() ** 1.6)];
    form(c, (q) => q.arc(x, y, r, 0, 7), evening ? '#5f4f9c' : '#8fb0d6', sh(x - r, y - r, x + 0.4 * r, y + 0.4 * r, evening ? '#cf9596' : '#eaf2fa', 0.8), sh(x + r, y + r, x, y, evening ? '#3b3280' : '#4c78b4', 0.8));
  }
}, 10, 3);
export const roofToSea = {
  k: 'fn',
  lead: 0.42,
  dur: 1.45,
  /** Only one evening bank and one day bank go by: a third one made the whole picture flash */
  fn(ctx, u, before, after) {
    const way = (SKY + H) * s2(u);
    ctx.drawImage(passingSky(), -40, way - SKY - 350);
    if (way < H) ctx.drawImage(my.sheet(0, before), 0, way);
    const shore = way - SKY; // height at which the sea ends
    ctx.drawImage(bank(1), -190 - 90 * u, 1.16 * way - 330, 2300, 420);
    ctx.drawImage(wisps(), -120 + 80 * u, shore + 60, 2200, 1000);
    if (shore > -430) {
      const left = H - shore; // px that the edge still has to sink
      if (shore > 0) {
        const sea = my.sheet(1, after);
        if (left < 160 && left > 0) { // right at the end the water simply goes on below its edge
          ctx.save();
          ctx.globalAlpha *= 1 - s2(lin(70, 160, left));
          ctx.translate(0, 2 * shore);
          ctx.scale(1, -1);
          ctx.drawImage(sea, 0, H - 170, W, 170, 0, shore - 170, W, 170);
          ctx.restore();
        }
        ctx.drawImage(sea, 0, shore - H);
      }
      // The haze at the edge of the world lies on both sides of it, thickest on the edge itself. It sinks out of the picture together with the edge
      const thick = s2(lin(0, 460, left));
      const strength = s2(lin(0, 150, left));
      for (const reach of [-620 * thick, 430]) {
        if (Math.abs(reach) < 1) continue;
        const haze = ctx.createLinearGradient(0, shore, 0, shore + reach);
        for (const [at, a] of [[0, 1], [0.18, 0.9], [0.45, 0.5], [0.75, 0.13], [1, 0]]) haze.addColorStop(at, rgba('#a9c6e2', a * strength));
        ctx.fillStyle = haze;
        ctx.fillRect(0, Math.min(shore, shore + reach), W, Math.abs(reach));
      }
    }
    ctx.drawImage(bank(0), -160 + 120 * u, shore - 250 + 330 * lin(0.62, 1, shore / H) ** 2, 2300, 420); // the day bank rides on the edge and is gone just before it
  },
};

/** The way out of the storm: its rim comes at us until it stands there as a wall. u 0..1, wall = [x, y] where the rim ends up on screen */
export function intoTheRim(ctx, u, t, s, wall) {
  const v = overTheSea(t, s);
  const [px, py] = v.at([v.place[0] + 392, v.place[1] + 70]);
  const zoom = Math.exp(Math.log(6.5) * u);
  ctx.save();
  ctx.translate(mix(px, wall[0], s2(u)), mix(py, wall[1], s2(u)));
  ctx.scale(zoom, zoom);
  ctx.translate(-px, -py);
  sceneSea(ctx, t, s);
  ctx.restore();
}

export const stormShots = (out) => [{ id: '3.13', draw: sceneSea, out }];
