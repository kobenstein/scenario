// Row H.13: it starts right under your feet. The camera dives to your heels, you put your foot down, a fine crack runs from there through the 3 of the 30, and on "thirty" we go down through it,
// layer after layer, until the crack meets a seam that lies level across the whole picture. scenes/hook.mjs says when what happens.
//   toYourFeet(ctx, u, t, { path, ground })     H.12 ⇒ H.13, one ride
//   underYourFeet(ctx, t, when)                 the row
//   SEAM                                        where the seam lies in the last frame, for the shot that takes over: row 1.01
import { art, c3i, circlePts, clamp, form, H, lin, memo, mix, mixHex, orb, plate, prng, q4, rgba, ring, s2, scaled, sh, spline, trace, W } from '../../../../bausatz/index.mjs';
import { between, eye, VIEW } from './hook_night.mjs';
import { zoomed } from './hook_parts.mjs';
import { planetNow, valley, walkingUp, you } from './hook_path.mjs';
import { broken, crackLine, gape, onStone } from './path.mjs';

const S = eye(VIEW.feet);
const DARK = '#0e1036';

// ── on the slab ──
const RUN = 0.8; // seconds the crack needs to run through the slab
const OPEN = 0.065;
/** Pebbles beside the crack, in millimetres on the slab. They hop when it passes them */
const PEBBLES = memo('ground pebbles', () => {
  const random = prng(91);
  const line = crackLine();
  return Array.from({ length: 34 }, (_, i) => {
    const at = Math.floor(mix(4, line.length - 8, (i + random()) / 34));
    const side = random() < 0.5 ? -1 : 1;
    const r = mix(5, 17, random() ** 1.8);
    const corners = circlePts(0, 0, 1, 7, random() * 7).map(([x, y]) => [x * mix(0.8, 1.15, random()), y * mix(0.62, 0.86, random())]);
    return { x: line[at][0] + side * mix(24, 210, random() ** 1.4), y: line[at][1] + mix(-50, 50, random()), r, corners, after: (at / line.length) * RUN * 0.8, high: mix(45, 170, random()) * (1 - r / 40), aside: side * mix(8, 60, random()), turn: mix(-5, 5, random()) };
  }).sort((a, b) => a.y - b.y);
});
/** since = seconds since your foot came down */
function pebbles(ctx, view, since) {
  for (const { x, y, r, corners, after, high, aside, turn } of PEBBLES) {
    const air = 0.2 + high / 520;
    const [first, second] = [lin(after, after + air, since), lin(after + air, after + air * 1.55, since)];
    const up = high * 4 * first * (1 - first) + high * 0.24 * 4 * second * (1 - second);
    const gone = 0.75 * first + 0.25 * second;
    const [px, py] = onStone(view, x + aside * gone, y);
    const k = onStone(view, x + 1, y)[0] - onStone(view, x, y)[0];
    if (r * k < 0.7) continue;
    form(ctx, (c) => c.ellipse(px - 0.25 * r * k, py + 0.28 * r * k, r * k * 1.15, r * k * 0.36, 0, 0, 7), rgba(DARK, 0.5 * (1 - clamp(up / 260))));
    scaled(ctx, px, py - (up + 0.45 * r) * k, r * k, (c) => form(c, corners, '#77759f', sh(0, 0.9, 0, -0.1, '#34335f', 0.85), sh(0, -0.9, 0, -0.1, '#e3e6fb', 0.75)), turn * gone);
  }
}
/** Dust that the crack throws up */
function dust(ctx, view, since) {
  const line = crackLine();
  for (let i = 0; i < 9; i++) {
    const at = Math.floor(((i + 0.5) / 9) * (line.length - 1));
    const life = lin(0, 0.95, since - (at / line.length) * RUN * 0.8);
    if (life <= 0 || life >= 1) continue;
    const [x, y] = onStone(view, line[at][0] + 12 * Math.sin(i * 5), line[at][1]);
    const k = onStone(view, 1, line[at][1])[0] - onStone(view, 0, line[at][1])[0];
    orb(x, y - 70 * k * life, k * mix(30, 120, life ** 0.6), '#c5c6e8', Math.round(12 * 0.42 * (1 - life) * Math.min(1, life * 8)) / 12, 1.3)(ctx);
  }
}
/** when = { step, dive }: your foot comes down, the way through the crack begins */
function stoneAt(ctx, view, t, { step }, planet = {}) {
  const since = t - step;
  const lifted = s2(lin(-0.52, -0.2, since)) * (1 - c3i(lin(-0.2, 0, since)));
  valley(ctx, view, t, {
    ...planet, step: lifted, crack: since <= 0 ? 0 : 1 - (1 - lin(0, RUN, since)) ** 1.5, open: OPEN,
    onTheSlab: (c) => {
      pebbles(c, view, since);
      dust(c, view, since);
    },
  });
}

// ── under the slab ──
const DEEP = { w: 2100, h: 2720, seam: 2140, gap: 13 };
const LEFT = (DEEP.w - W) / 2;
const END = DEEP.seam - 560; // how far down the camera goes
/** In the last frame the seam runs from edge to edge: y = its middle on the screen, half = half its height, x = where the crack comes down into it */
export const SEAM = { y: DEEP.seam - END, half: DEEP.gap, x: 960 };
/** From the slab down: [upper edge, colour, its lit edge, its shaded foot, what is in it] */
const LAYERS = [
  [0, '#5f5d95', '#c9cbea', '#2e2d5e', 'stone'], [120, '#2a2350', '#54478a', '#15112f', 'roots'], [440, '#57457a', '#8d76ad', '#352a55', 'plain'], [700, '#3a2f5c', '#6d5a92', '#231b40', 'gravel'],
  [900, '#9a7f93', '#e5c9c0', '#634c70', 'sand'], [1150, '#40335c', '#7b6594', '#281f42', 'slate'], [1400, '#75606f', '#bd9f9c', '#4a3b56', 'shells'], [1640, '#4b3e60', '#8b7690', '#2b2344', 'slate'],
  [1880, '#67556b', '#a78f96', '#3f3350', 'plate'], [DEEP.seam + 170, '#453a58', '#80708a', '#2a223f', 'slate'], [2520, '#6d596a', '#a38a92', '#43364f', 'sand'],
];
const edgeAt = (i, x) => (i === 0 ? 0 : 13 * Math.sin(x * 0.0043 + i * 1.7) + 7 * Math.sin(x * 0.011 + i * 2.9) + (i < 8 ? 2.5 * Math.sin(x * 0.047 + i) : 0));
const across = (count, fn) => Array.from({ length: count + 1 }, (_, i) => fn((i / count) * DEEP.w));
const FILLING = {
  stone(c, random, top, bottom) {
    for (let i = 0; i < 60; i++) orb(random() * DEEP.w, mix(top, bottom, random()), mix(10, 60, random()), random() < 0.5 ? '#4c4a80' : '#a9a9d4', 0.35, 1)(c);
  },
  roots(c, random, top) {
    for (let i = 0; i < 26; i++) {
      let [x, y, turn] = [random() * DEEP.w, top - 4, 1.57 + 0.5 * (random() - 0.5)];
      const points = [[x, y]];
      const steps = 4 + Math.floor(random() * 5);
      for (let k = 0; k < steps; k++) {
        turn += 0.9 * (random() - 0.5);
        points.push([(x += 42 * Math.cos(turn)), (y += 42 * Math.sin(turn))]);
      }
      const way = spline(points, 40);
      const wide = mix(3, 9, random());
      form(c, [...way.map(([px, py], k) => [px - wide * (1 - k / way.length), py]), ...way.toReversed().map(([px, py], k) => [px + wide * (k / way.length), py])], '#8573a8', sh(0, top + 200, 0, top, '#4a3d74', 0.7));
    }
    FILLING.gravel(c, random, top + 60, top + 320, 26);
  },
  plain() {},
  gravel(c, random, top, bottom, count = 90) {
    for (let i = 0; i < count; i++) {
      const [x, y, r] = [random() * DEEP.w, mix(top + 22, bottom - 22, random()), mix(7, 34, random() ** 2)];
      const shape = circlePts(0, 0, r, 8, random() * 7).map(([px, py]) => [x + px * mix(0.9, 1.4, random()), y + py * mix(0.6, 0.9, random())]);
      form(c, shape, random() < 0.5 ? '#6f5f93' : '#8a7597', sh(x, y + r, x, y - 0.2 * r, '#2c2349', 0.85), sh(x, y - r, x, y, '#d9c5cf', 0.6));
    }
  },
  sand(c, random, top, bottom) {
    for (let i = 0; i < 7; i++) {
      const [y, wave, a] = [mix(top + 24, bottom - 24, (i + random() * 0.6) / 7), random() * 7, mix(0.25, 0.6, random())];
      c.lineWidth = mix(1.5, 4, random());
      c.strokeStyle = rgba(i % 2 ? '#6b5270' : '#f0dccf', a);
      c.beginPath();
      trace(c, across(90, (x) => [x, y + 9 * Math.sin(x * 0.006 + wave) + 4 * Math.sin(x * 0.017 + wave)]), false);
      c.stroke();
    }
  },
  slate(c, random, top, bottom) {
    const count = Math.round((bottom - top) / 21);
    for (let i = 1; i < count; i++) {
      const [y, wave, high] = [mix(top, bottom, i / count), random() * 7, mix(2, 9, random())];
      const from = random() * DEEP.w * 0.7;
      const long = mix(400, 1700, random());
      const line = Array.from({ length: 41 }, (_, k) => from + (k / 40) * long).map((x, k) => [x, y + 8 * Math.sin(x * 0.0045 + wave), high * Math.sin((k / 40) * Math.PI)]);
      form(c, [...line.map(([x, py, h]) => [x, py - h]), ...line.toReversed().map(([x, py]) => [x, py])], i % 3 ? rgba('#1b1534', 0.5) : rgba('#b9a2bb', 0.42));
    }
  },
  shells(c, random, top, bottom) { // what lived here once
    FILLING.sand(c, random, top, bottom);
    for (const [x, y, r, turn] of [[330, 0.55, 58, 0.4], [1490, 0.42, 74, 2.2], [1830, 0.7, 34, 4], [760, 0.72, 30, 1]]) {
      const [cx, cy] = [x, mix(top, bottom, y)];
      const spiral = Array.from({ length: 90 }, (_, i) => i / 89).map((u) => [cx + r * u ** 0.8 * Math.cos(turn + 15.5 * u), cy + 0.9 * r * u ** 0.8 * Math.sin(turn + 15.5 * u)]);
      form(c, circlePts(cx + 3, cy + 5, r * 1.02, 60), '#4a3b56');
      form(c, circlePts(cx, cy, r, 60), '#c9b0ab', sh(cx + r, cy + r, cx - 0.4 * r, cy - 0.4 * r, '#6b566c', 0.8), (q) => {
        q.lineCap = 'round';
        q.strokeStyle = '#5a475f';
        for (let i = 1; i < spiral.length; i++) {
          q.lineWidth = mix(1.5, r * 0.09, i / spiral.length);
          q.beginPath();
          trace(q, [spiral[i - 1], spiral[i]], false);
          q.stroke();
        }
        q.lineWidth = 1.6;
        for (let i = 40; i < 89; i += 2) {
          q.beginPath();
          trace(q, [spiral[i], [mix(cx, spiral[i][0], 0.7), mix(cy, spiral[i][1], 0.7)]], false);
          q.stroke();
        }
      });
    }
  },
  plate(c, random, top, bottom) { // the thick, calm bed that the seam cuts in two
    for (const [y, a] of [[0.2, 0.35], [0.36, 0.2], [0.72, 0.3], [0.88, 0.22]]) {
      c.lineWidth = 5;
      c.strokeStyle = rgba('#3a2e4b', a * 1.6);
      c.beginPath();
      trace(c, across(60, (x) => [x, mix(top, bottom, y) + 10 * Math.sin(x * 0.0035 + y * 9)]), false);
      c.stroke();
    }
    for (let i = 0; i < 70; i++) orb(random() * DEEP.w, mix(top, bottom, random()), mix(14, 90, random() ** 2), random() < 0.5 ? '#4a3c58' : '#a48d95', 0.3, 1)(c);
  },
};
/** All layers, for one side of the crack: the right one has slipped by `slip` px */
function layers(c, slip) {
  c.save();
  c.translate(0, slip);
  LAYERS.forEach(([top, colour, lit, shade, kind], i) => {
    const bottom = LAYERS[i + 1]?.[0] ?? DEEP.h + 40;
    const upper = across(120, (x) => [x, top + edgeAt(i, x) - (i ? 0 : 40)]);
    form(c, [...upper, [DEEP.w, DEEP.h + 40], [0, DEEP.h + 40]], colour, sh(0, bottom + 16, 0, mix(bottom, top, 0.6), shade, 0.85), sh(0, top - 14, 0, top + Math.min(70, 0.4 * (bottom - top)), lit, 0.7), (q) => FILLING[kind](q, prng(i * 37 + 5), top, bottom));
  });
  c.restore();
}
const FISSURE = memo('ground fissure', () => broken([[1050, -40], [1086, 160], [1022, 420], [1078, 700], [1034, 960], [1090, 1230], [1030, 1480], [1072, 1760], [1036, 1960], [1050, DEEP.seam]], 0.34, prng(44)));
const SEAM_LINE = memo('ground seam', () => broken([[-20, DEEP.seam + 4], [420, DEEP.seam - 5], [800, DEEP.seam + 5], [1050, DEEP.seam], [1380, DEEP.seam - 5], [1760, DEEP.seam + 6], [2120, DEEP.seam - 2]], 0.05, prng(8)));
/** The earth below slab 30, cut open: DEEP.w × DEEP.h px */
const earth = () => art('ground earth', DEEP.w, DEEP.h, (c) => {
  layers(c, 0);
  form(c, [...FISSURE.map(([x, y]) => [x, y]), [DEEP.w + 20, DEEP.seam], [DEEP.w + 20, -40]], null, (q) => layers(q, 26));
  // light falls down the crack and spreads over the seam
  c.drawImage(memo('ground light', () => plate(DEEP.w, DEEP.h, (x, y) => {
    const beside = Math.abs(x - 1050);
    return 0.62 * Math.exp(-beside / 330) * mix(1, 0.62, y / DEEP.h) + 0.5 * Math.exp(-(((y - DEEP.seam - 40) / 90) ** 2)) * Math.exp(-beside / 900);
  }, [[0, '#cdd2ff', 0], [0.35, '#d9d3f2', 0.16], [1, '#fff0dc', 0.6]], { grain: 0.3, seed: 31 })), 0, 0);
  c.drawImage(memo('ground dusk', () => plate(DEEP.w, DEEP.h, (x) => clamp((Math.abs(x - 1050) - 380) / 760), [[0, '#0d0a26', 0], [1, '#0d0a26', 0.62]], { grain: 0.3, seed: 32 })), 0, 0);
  const cut = (points, half, dx, dy, colour) => form(c, gape(points, 1, half).map(([x, y]) => [x + dx, y + dy]), colour);
  const open = [...FISSURE, ...FISSURE.slice(-1)]; // gape() tapers towards its last points
  cut(open, 17, 6, 3, rgba('#fff0dc', 0.75));
  cut(open, 17, 0, 0, '#0c0a22');
  const lip = (dy, wave) => SEAM_LINE.map(([x, y, a, b]) => [x, y + dy + 5 * (wave ? a : b)]);
  form(c, [...lip(DEEP.gap - 2, true), ...lip(DEEP.gap + 6, true).toReversed()], '#ffeeda');
  form(c, [...lip(-DEEP.gap, false), ...lip(DEEP.gap - 1, true).toReversed()], '#0c0a22');
});

// ── the way down ──
const DIVE = { zoom: 1.04, sink: 1.66 }; // seconds: until the crack is wider than the frame, until we are at the seam
const TARGET = [-392, 300]; // the point of the crack we go through, millimetres on the slab
/** Pebbles fall ahead of us and come to rest in the seam: [x beside the crack, seconds late, r] */
const FALLING = [[-9, 0.02, 9], [12, 0.12, 6], [-3, 0.2, 12], [16, 0.3, 7], [-14, 0.36, 5]];
function falling(ctx, t, dive) {
  const line = FISSURE;
  FALLING.forEach(([aside, late, r], i) => {
    const u = lin(dive + 0.42 + late, dive + 1.42 + late, t);
    if (u <= 0 || u >= 1.0001) return;
    const depth = mix(-60, DEEP.seam - 4, u ** 1.35);
    const { d, k } = sinkAt(t, dive);
    const at = line[Math.round(clamp((depth + 40) / (DEEP.seam + 40)) * (line.length - 1))][0];
    const [x, y] = [W / 2 + (at + aside * 0.5 - LEFT - W / 2) * k, H / 2 + (depth - d - H / 2) * k];
    scaled(ctx, x, y - r * 0.4, r, (c) => form(c, PEBBLES[i * 3].corners, '#a99cc2', sh(0, 0.9, 0, -0.1, '#3a3054', 0.85), sh(0, -0.9, 0, -0.1, '#fff0dc', 0.7)), 9 * u + i);
  });
}
/** How deep the camera is, and px of the screen per px of the earth */
const sinkAt = (t, dive) => {
  const u = lin(dive + 0.3, dive + DIVE.sink, t);
  return { d: mix(-130, END, q4(u) * 0.5 + s2(u) * 0.5), k: mix(0.72, 1, s2(lin(dive, dive + 1.1, t))) };
};
function below(ctx, t, dive) {
  const { d, k } = sinkAt(t, dive);
  ctx.drawImage(earth(), W / 2 - (LEFT + W / 2) * k, H / 2 - (d + H / 2) * k, DEEP.w * k, DEEP.h * k);
  falling(ctx, t, dive);
}
/** Down through the crack, from second `dive` on */
function goDown(ctx, t, when) {
  const { dive } = when;
  const u = lin(dive, dive + DIVE.zoom, t);
  if (u >= 1) {
    below(ctx, t, dive);
    return;
  }
  const zoom = Math.exp(Math.log(5.2) * u ** 1.9);
  const from = onStone(S, ...TARGET);
  const to = [mix(from[0], W / 2, s2(u)), mix(from[1], H / 2, s2(u))];
  if (u <= 0) {
    stoneAt(ctx, S, t, when);
    return;
  }
  // the pebbles have come to rest: the slab is a picture now, twice as fine as the screen. The crack covers it before the zoom goes further
  const slabStill = art('ground slab at the dive', W, H, (c) => stoneAt(c, S, dive, when, { body: false }), 2);
  zoomed(ctx, zoom, from, to, (c) => c.drawImage(slabStill, 0, 0, W, H));
  // the crack opens: both its edges keep their shape and move apart
  const wide = 2 + 640 * u ** 2.3;
  const line = crackLine();
  const onScreen = (x, y) => onStone(S, x, y).map((v, axis) => to[axis] + (v - from[axis]) * zoom);
  const edge = (side, share) => line.map(([x, y], i) => onScreen(x + side * wide * share * clamp((i - 6) / 44), y));
  const gap = (share, dy = 0) => [...edge(-1, share), ...edge(1, share).toReversed()].map(([x, y]) => [x, y + dy]);
  form(ctx, gap(1.03, 3), rgba('#dfe1f7', 0.85));
  form(ctx, gap(1), '#2a295a', sh(0, 0, 0, H, DARK, 0.6)); // the broken face of the slab
  form(ctx, gap(0.9, 16 * u * zoom ** 0.5), DARK, (c) => {
    below(c, t, dive);
    c.fillStyle = rgba(DARK, 1 - s2(lin(0.3, 0.86, u)));
    c.fillRect(0, 0, W, H);
  });
  zoomed(ctx, zoom, from, to, (c) => you(c, S, t)); // you stand at the edge, not under it
}

/** when = { step, dive } in seconds: your foot comes down, the way through the crack begins */
export function underYourFeet(ctx, t, when) {
  ctx.save();
  ctx.translate(0, 5 * ring(t - when.step, 7, 9)); // the slab takes your weight
  if (t < when.dive) stoneAt(ctx, S, t, when);
  else goDown(ctx, t, when);
  ctx.restore();
}

/** path, ground = the seconds of the two rows */
export function toYourFeet(ctx, u, t, { path, ground }) {
  const planet = planetNow(t, path);
  stoneAt(ctx, eye(between(walkingUp(t, path), VIEW.feet, s2(u))), t, ground, { ...planet, label: planet.label * (1 - lin(0, 0.25, u)) });
}
