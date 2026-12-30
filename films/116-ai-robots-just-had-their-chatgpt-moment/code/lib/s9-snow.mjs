// 9.01: the warehouse alone in the snow night, and the way in which the popcorn of 8.33 becomes its snow. 9.20 comes back to this place.
import { blob, clamp, form, halo, lin, mix, orb, osc, prng, sh, soft, spline } from '../../../../bausatz/index.mjs';
import { creep } from './s8.mjs';
import { came, graded, kept, lay, lettersOn, NIGHT, popToSnow, SNOW, snowfall, WALLED, within } from './s9.mjs';
import { eye, lines, seen, solid, spots } from './s1.mjs';
import { flight } from './s6-fly.mjs';
import { oval, plank } from './matter.mjs';

// ── the place, in metres: a hall of 104 × 74 m, 12 m high ──
const S = eye({ at: [-52, -14], h: 27, yaw: 0.56, yh: 330, f: 1230 });
const [L, R, F, B, HIGH] = [-40, 64, 52, 126, 12]; // left, right, front, back, height
const GATES = [-31, -20, -9, 2, 13, 24, 35, 46, 57]; // left edges of the gates, each 7 m wide
const OPEN = 2; // the one that stands open
const face = (x0, x1, y0, y1, z = F) => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]];
const lying = (x0, x1, z0, z1, y = 0) => [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]];
const DOOR = seen(S, face(OPEN, OPEN + 7, 0, 5.6));
/** Middle and half width of the open gate on the screen: the way in */
export const WAY_IN = [mix(DOOR[0][0], DOOR[1][0], 0.5), (DOOR[0][1] + DOOR[2][1]) / 2, (DOOR[1][0] - DOOR[0][0]) / 2];
const from = (...at) => S.to(...at);

const curved = (points) => (c) => blob(c, points);
export function firs(c, list, ink, snow) {
  for (const [x, y, h, seed] of list) {
    const random = prng(seed);
    form(c, plank(x - h * 0.02, y - h * 0.14, h * 0.04, h * 0.16), ink);
    for (let i = 0; i < 7; i++) {
      const [top, low] = [y - h * (0.28 + 0.72 * ((i + 0.9) / 7)), y - h * (0.08 + 0.78 * (i / 7))];
      const w = h * (0.25 - 0.031 * i) * (0.92 + 0.16 * random());
      const sway = h * 0.02 * (random() - 0.5);
      form(c, curved([[x + sway, top, 1], [x + w * 0.42, (top + 1.7 * low) / 2.7], [x + w, low, 1], [x + w * 0.4, low - h * 0.004], [x, low + h * 0.014], [x - w * 0.45, low - h * 0.004], [x - w, low, 1], [x - w * 0.42, (top + 1.7 * low) / 2.7]]), ink, sh(x - w, top, x + w * 0.2, low, '#1d2a6c', 0.7));
      form(c, curved([[x + sway, top, 1], [x - w * 0.36, (top + 1.4 * low) / 2.4], [x - w * 0.96, low - h * 0.003, 1], [x - w * 0.5, low - h * 0.03], [x - w * 0.12, (top + low) / 2 + h * 0.02], [x + w * 0.34, (top + 1.4 * low) / 2.4]]), snow);
    }
  }
}

const POSTS = [[-46, 30], [-22, 32], [18, 34], [42, 36], [68, 38]]; // lamps along the road
function land(c) {
  graded(c, spots(0.13, [980, 400, 1200, 300, 0.42], [250, 380, 700, 160, 0.16]), NIGHT, { to: 480 });
  for (const [y, tall, tint, lit, phase] of [[352, 92, '#223078', '#5f74cc', 0.4], [380, 60, '#182361', '#4354aa', 2.7]]) {
    const ridge = Array.from({ length: 26 }, (_, i) => [-110 + i * 88, y - tall * (0.55 + 0.3 * Math.sin(i * 0.62 + phase) + 0.16 * Math.sin(i * 1.7 + phase * 3))]);
    form(c, [...spline(ridge, 120), [2100, 500], [-110, 500]], tint, sh(0, y - tall, 0, y + 30, lit, 0.55));
  }
  const random = prng(9011);
  for (let i = 0; i < 30; i++) { // the town far away
    orb(1290 + 640 * random() ** 1.2, 366 + 16 * random(), 2.2 + 2.6 * random(), random() < 0.7 ? '#ffd99a' : '#bfe9ff', 0.9, 0.8)(c);
  }
  const start = 372; // here the snow begins
  const value = spots(0.33, [900, 830, 1050, 190, 0.34], [1500, 700, 600, 130, 0.14], [300, 560, 900, 120, 0.12], [960, 1220, 1500, 160, -0.2]);
  graded(c, (x, y) => (value(x, y) + 0.05 * Math.sin(x * 0.004 + y * 0.018) * lin(400, 800, y)) * mix(0.3, 1, lin(start, start + 190, y)), SNOW, { from: start });
  // the road that was ploughed
  solid(c, S, lying(-90, 120, 33, 43), '#5565b4', sh(...from(-40, 0, 32), ...from(-40, 0, 40), '#34438f', 0.7));
  lines(c, S, [[[-90, 0.4, 33], [120, 0.4, 33]], [[-90, 0.4, 43.5], [120, 0.4, 43.5]]], 0.9, '#dfe6ff', 0.75);
}
function walls(c) {
  solid(c, S, lying(L - 3, R + 2, F - 3, F), '#2b3a86');
  solid(c, S, [[L, 0, B], [L, 0, F], [L, HIGH, F], [L, HIGH, B]], '#0d1546', sh(...from(L, HIGH, B), ...from(L, 0, F), '#31429a', 0.7));
  const wall = [from(L, 0, F), from(L, HIGH, F)];
  const front = solid(c, S, face(L, R, 0, HIGH), WALLED.ground, sh(...wall[1], wall[1][0] + 40, wall[1][1] + 110, '#121c56', 0.8), sh(...wall[0], wall[0][0] + 20, wall[0][1] - 150, '#7486d4', 0.6));
  within(c, (d) => front.forEach(([x, y], i) => d[i ? 'lineTo' : 'moveTo'](x, y)), () => lines(c, S, Array.from({ length: 70 }, (_, i) => [[L + i * 1.5, 0, F], [L + i * 1.5, HIGH, F]]), 0.13, '#0d1546', 0.42));
}
function roof(c) {
  const [x0, x1, z0] = [L - 0.6, R + 0.6, F - 0.8];
  const outline = solid(c, S, lying(x0, x1, z0, B, HIGH), '#9aa9e4', sh(...from(L, HIGH, B), ...from(L + 34, HIGH, F), '#5264b2', 0.75), sh(...from(R, HIGH, F + 30), ...from(R - 50, HIGH, F + 10), '#6476c0', 0.75), sh(...from(0, HIGH, F), ...from(0, HIGH, F + 24), '#e6ecff', 0.6));
  within(c, (d) => outline.forEach(([x, y], i) => d[i ? 'lineTo' : 'moveTo'](x, y)), () => {
    for (let i = 0; i < 8; i++) {
      const x = L + 7 + i * 12.4;
      halo(c, ...from(x + 2, HIGH, F + 24), 150, '#ffcf87', 0.4, { flat: 0.5 });
      solid(c, S, lying(x, x + 4.4, F + 6, B - 6, HIGH + 0.3), '#ffdf9f', sh(...from(x, HIGH, B), ...from(x, HIGH, F + 20), '#e2a070', 0.8), sh(...from(x, HIGH, F + 4), ...from(x, HIGH, F + 26), '#fff6d8', 0.85));
      lines(c, S, Array.from({ length: 9 }, (_, k) => [[x, HIGH + 0.4, F + 6 + k * 7], [x + 4.4, HIGH + 0.4, F + 6 + k * 7]]), 0.5, '#8a93d2', 0.8);
    }
  });
  const [near, far] = [from(L, HIGH, F), from(R, HIGH, F)];
  solid(c, S, face(x0, x1, HIGH - 0.9, HIGH, z0), '#e3e9ff', sh(near[0], 0, near[0] + 800, 0, '#ffffff', 0.4), sh(far[0], 0, far[0] - 500, 0, '#8c9bdc', 0.8));
  solid(c, S, [[x0, HIGH - 0.9, z0], [x0, HIGH, z0], [x0, HIGH, B], [x0, HIGH - 0.9, B]], '#8393d8');
}
function gates(c) {
  for (const x of GATES) {
    solid(c, S, face(x - 0.5, x + 7.5, 0, 6.2), '#0c1444');
    solid(c, S, face(x, x + 7, 0, 5.6), '#3a4a94', sh(...from(x, 5.6, F), ...from(x, 1, F), '#5f72c6', 0.6));
    lines(c, S, Array.from({ length: 6 }, (_, k) => [[x, 0.9 * k + 0.5, F], [x + 7, 0.9 * k + 0.5, F]]), 0.14, '#18225f', 0.8);
    if (x === OPEN) wayIn(c);
    solid(c, S, [[x - 1, 6.5, F - 1.8], [x + 8, 6.5, F - 1.8], [x + 8, 6.9, F], [x - 1, 6.9, F]], '#cfd8fb');
    solid(c, S, face(x - 1, x + 8, 6.1, 6.6, F - 1.8), '#eef2ff');
  }
}
/** Warm light falls out of the open one onto the snow */
function wayIn(c) {
  solid(c, S, [[OPEN, 0, F], [OPEN + 7, 0, F], [OPEN + 9, 0, F - 22], [OPEN - 8, 0, F - 22]], '#ffc77c', sh(...from(OPEN, 0, F - 22), ...from(OPEN, 0, F - 3), '#8f8ad0', 0.92), sh(...from(OPEN, 0, F), ...from(OPEN, 0, F - 13), '#fff0c4', 0.9));
  halo(c, WAY_IN[0], WAY_IN[1] + 50, 330, '#ffb869', 0.55, { flat: 0.6 });
  solid(c, S, face(OPEN, OPEN + 7, 0, 5.6), '#ffe3a6', sh(...from(OPEN, 5.6, F), ...from(OPEN, 2, F), '#fff6dc', 0.9));
  for (const [x0, x1, y0, y1, tint] of [[0, 1.6, 0, 3.6, '#c98e74'], [5.4, 7, 0, 3.6, '#c98e74'], [1.8, 2.6, 0.5, 2.5, '#dba27c'], [4.4, 5.2, 0.5, 2.5, '#dba27c']]) solid(c, S, face(OPEN + x0, OPEN + x1, y0, y1), tint, sh(...from(OPEN + x0, y1, F), ...from(OPEN + x0, y0, F), '#f0c08e', 0.6));
}
/** A trailer waits at a closed gate, snow lies on it */
function trailer(c) {
  const [x, x1, z] = [25.2, 29.8, F - 15];
  solid(c, S, lying(x - 1.5, x1 + 1, z - 1.5, F), '#2c3b88');
  solid(c, S, [[x, 0.9, F], [x, 0.9, z], [x, 4.7, z], [x, 4.7, F]], '#27357e', sh(...from(x, 4.7, z), ...from(x, 1, F - 6), '#6a7cd0', 0.75));
  solid(c, S, face(x, x1, 0.9, 4.7, z), '#4c5da6', sh(...from(x, 4.7, z), ...from(x1, 1, z), '#93a4ea', 0.7));
  solid(c, S, lying(x - 0.1, x1, z, F, 5), '#dfe6ff', sh(...from(x, 5, F), ...from(x, 5, z), '#96a6e2', 0.8));
  solid(c, S, face(x - 0.1, x1, 4.6, 5, z), '#ffffff');
  for (const at of [x + 0.4, x1 - 1.1]) solid(c, S, face(at, at + 0.7, 0, 1, z), '#0a1038');
  for (const at of [z + 2, z + 4, F - 4]) form(c, oval(from(x, 0.55, at), 0.55 * S.size(x, at)), '#0a1038');
}
function posts(c) {
  for (const [x, z] of POSTS) {
    const [px, py] = from(x, 0, z);
    const k = S.size(x, z);
    halo(c, px, py, 9.5 * k, '#ffe0b0', 0.42, { flat: 0.3 });
    form(c, plank(px - 0.13 * k, py - 7.4 * k, 0.26 * k, 7.4 * k), '#0d1546');
    form(c, plank(px - 0.13 * k, py - 7.4 * k, 1.5 * k, 0.24 * k), '#0d1546');
    form(c, plank(px + 0.5 * k, py - 7.25 * k, 1.1 * k, 0.26 * k), '#fff4d4');
    form(c, plank(px - 0.2 * k, py - 7.65 * k, 1.8 * k, 0.28 * k), '#e6ecff');
    halo(c, px + 1.05 * k, py - 7.1 * k, 3.4 * k, '#ffe0b0', 0.8);
  }
}
const place = () => kept('place', (c) => {
  land(c);
  walls(c);
  roof(c);
  gates(c);
  trailer(c);
  posts(c);
  firs(c, [[60, 560, 230, 1], [-26, 640, 330, 2], [196, 520, 150, 3], [1748, 560, 170, 4], [1840, 600, 260, 5], [1950, 640, 300, 6]], '#0e1744', '#93a3e2');
});
/** Two firs right in front of the lens */
const near = () => soft('s9 near firs', 1300, 1300, (c) => {
  firs(c, [[330, 1290, 1240, 11], [980, 1330, 940, 12]], '#070d30', '#5c6cb8');
}, 13, 3);

export const SIGN = 'SCENARIO · 2030s';
/** The place without its falling snow. t0 = when we came, on 0..1 = its letters */
export function snowPlace(ctx, t, t0, { on = 1 } = {}) {
  const stay = (amount, draw) => creep(amount, draw, WAY_IN)(ctx, t, { a: t0, b: t0 + 3.4 });
  stay(0.05, (c) => {
    lay(c, place());
    const flicker = on >= 1 ? 1 : clamp(on * 1.6 - 0.35 * Math.abs(Math.sin(on * 17)));
    lettersOn(c, S, SIGN, [L + 2.6, 7.75, F], 4.7, { a: flicker });
    halo(c, WAY_IN[0], WAY_IN[1], 210 + 6 * osc(t, 2), '#ffc27a', 0.3 + 0.03 * osc(t, 1.3));
  });
  stay(0.13, (c) => {
    c.drawImage(near(), -400, 130, 920, 1060);
    c.drawImage(near(), 1400, 330, 1000, 920);
  });
}

const signOn = (t) => came(t, 853.62, 0.45);
/** 8.33 → 9.01. The popcorn of 8.33 stands in the frame. It gets small and white and falls, and behind it is the night */
export const popcornToSnow = {
  k: 'fn', lead: 1.1, dur: 1.5,
  fn: (ctx, u, before, after, t) => popToSnow(ctx, u, t, t, (c) => snowPlace(c, t, 853.46, { on: signOn(t) })),
};

export const partSnow = [
  { id: '9.01',
    draw(ctx, t) {
      snowPlace(ctx, t, 853.46, { on: signOn(t) });
      snowfall(ctx, t);
    },
    out: (next) => ({ k: 'fn', lead: 0.52, dur: 1.28, fn: (ctx, u, before, after) => flight(ctx, u, before, after, {
      a: WAY_IN, b: next?.way ?? [960, 470, 620], m: [960, 540, 900],
      edge: (r) => plank(-r, -r * 0.8, 2 * r, 1.6 * r),
      carrier: (c, [x, y, r], v) => { // the bright air of the open gate: it comes towards us, and out of it the hall grows
        const a = lin(0.02, 0.24, v) * (1 - lin(0.5, 0.94, v));
        halo(c, x, y, mix(700, 2000, lin(0, 0.4, v)), '#e3b487', a, { op: 'source-over', grain: 0.2 });
        halo(c, x, y, Math.min(1000, r * 1.3), '#fff0cc', 0.8 * a, { op: 'source-over', grain: 0.2 });
      },
    }) }) },
];
