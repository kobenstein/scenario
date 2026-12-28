// 10.32 to the last frame: dawn in your street. The long table runs to the sun, everybody sits down, the robots serve. One place is free, its card says YOU and then SUBSCRIBE. The pepper mill gives a corner its light, stays with SOON, a note is pinned to the cloth, and the picture rests for fifteen seconds.
import { art, circlePts, clamp, dress, even, flatLook, form, H, halo, kf, lin, mix, orb, osc, P, personS, plate, prng, rgba, ring, s2, scaled, sh, stage, STRIDE, type, W, xo } from '../../../../bausatz/index.mjs';
import { capsule, card, CAST, cloth, cup, cutlery, dish, flatMatter, glass, GOLD, handS, LINEN, matter, other, oval, part, plank, robotF, ROBOT_STRIDE, SHELL, steam, tableOn, YOURS } from './signs.mjs';
import { falling, pepperMill } from './s4.mjs';
import { needle } from './s4-people.mjs';
import { flight } from './s6-fly.mjs';
import { chefHat } from './s8.mjs';
import { come, DAWN } from './s10.mjs';

// ── the street in metres: the table begins at Z = 0 and runs away from us ──
const WIDE = 1.3;
const CURB = 4.7; // the walls of the houses stand this far left and right
const LONG = 90;
const HOUSES = [
  { from: -4, to: 3.4, high: 7.4, colour: '#a07a9c', panes: 2 }, { from: 3.4, to: 9.4, high: 6.3, colour: '#bd8897', panes: 2 },
  { from: 9.4, to: 17, high: 7.9, colour: '#a87c9c', panes: 3 }, { from: 17, to: 30, high: 6.6, colour: '#c9959a', panes: 4 },
];
/** When things happen, in seconds of the film */
const beats = (s) => {
  const said = (id, word) => s.T.G(word, 0, s.r(id) - 0.25);
  return {
    dawn: s.r('10.32'), goal: said('10.32', 'goal'), will: s.r('10.33'), subscribe: said('10.34', 'subscribe'), learn: said('10.35', 'learn'), made: said('10.35', 'made'),
    share: said('10.36', 'share'), soon: said('10.36', 'soon'), list: said('10.37', 'waitlist'), pinned: said('10.37', 'pinned'), comment: said('10.37', 'comment'),
  };
};
const LAST = { h: 2.02, d: 3.62, yh: 400 }; // the camera of the last picture
const F = 1100;
/** Where the camera is: it rises, goes down to the free place, steps back, comes to the mill, looks at the note, and rests */
function cameraAt(t, b) {
  const path = [
    [b.dawn - 0.8, { h: 1.42, d: 3.5, yh: 476 }], [b.goal, { h: 2.1, d: 4.0, yh: 452 }], [b.will - 0.62, { h: 2.72, d: 4.5, yh: 430 }],
    [b.will + 0.42, { h: 1.07, d: 0.42, yh: 438 }], [b.learn - 0.55, { h: 1.06, d: 0.4, yh: 438 }],
    [b.learn + 0.25, LAST], [b.made + 0.55, LAST], [b.share + 0.3, { h: 1.24, d: 0.74, yh: 452 }], [b.list - 0.55, { h: 1.23, d: 0.72, yh: 452 }],
    [b.list + 0.05, { h: 1.0, d: 0.83, yh: -20 }], [b.comment + 0.95, { h: 1.0, d: 0.81, yh: -20 }], [b.comment + 2.5, LAST],
  ];
  const track = (of) => kf(t, path.map(([at, camera]) => [at, of(camera), s2]));
  // where the camera stands still the picture only comes nearer, so the houses can be kept as one picture. rest = that zoom, 0 = it moves
  const [made, last] = [t >= b.learn + 0.25 && t <= b.made + 0.55, t >= b.comment + 2.5];
  const rest = last ? 1 + 0.075 * lin(b.comment + 2.5, b.comment + 18, t) : made ? 1 : 0;
  return { ...stage({ h: track((c) => c.h), d: Math.exp(track((c) => Math.log(c.d))), yh: track((c) => c.yh), f: F * (rest || 1) }), rest };
}
/** The sun comes up behind the end of the table */
const sunAt = (t, b, S) => [960, S.yh + (26 - 166 * s2(lin(b.dawn - 0.5, b.will, t))) * (S.rest || 1), 78 * (S.rest || 1)];

// ── sky, houses, ground ──
const HORIZON = 900;
const sky = () => art('s10 street sky', W + 200, 1300, (c) => {
  c.drawImage(plate(W + 200, 1300, (x, y) => clamp(1.12 - Math.hypot((x - 1060) / 1250, (y - HORIZON - 20) / 900) ** 0.8), DAWN, { grain: 0.26 }), 0, 0);
  for (const [x, y, w, h] of [[700, 640, 380, 15], [980, 560, 460, 12], [1130, 716, 320, 13], [820, 772, 260, 9], [430, 480, 420, 16], [1380, 420, 520, 17]]) form(c, oval([x + w / 2, y], w / 2, h), rgba('#fff0cc', 0.4), sh(x, y + h, x + w * 0.4, y - h, '#f0a08a', 0.7));
}, 1);
const pavement = () => art('s10 pavement', W + 200, 1240, (c) => {
  form(c, plank(0, 0, W + 200, 1240), '#7a5f94', sh(0, 760, 0, 0, '#ffcf9c', 0.95, 1.5), sh(0, 500, 860, 500, '#4a3c7c', 0.7), sh(W + 200, 500, 1260, 500, '#4a3c7c', 0.7));
}, 1);
const ridge = (S, base, high, seed) => {
  const random = prng(seed);
  const points = Array.from({ length: 13 }, (_, i) => [600 + i * 60, S.yh - base - high * random()]);
  return even([[560, S.yh + 40, 1], [560, S.yh - base, 1], ...points, [1360, S.yh - base, 1], [1360, S.yh + 40, 1]], 90, 0.5);
};
/** One wall of houses. side −1 left, 1 right. Quiet on purpose: in the last picture other films lie on it */
function walls(ctx, S, side, sun, flat) {
  const nearest = 3.7 - S.d; // nearer than that a wall lies outside of the picture
  for (const [i, { from, to, high, colour, panes }] of [...HOUSES.entries()].reverse()) {
    const [a, b] = [Math.max(from, nearest), to];
    if (b <= a) continue;
    const X = side * CURB;
    const tall = high + (side > 0 ? 0.5 * Math.cos(i * 2.3) : 0);
    const quad = (z0, z1, y0, y1, out = 0) => [S.pt(X - side * out, y1, z0), S.pt(X - side * out, y1, z1), S.pt(X - side * out, y0, z1), S.pt(X - side * out, y0, z0)];
    const face = quad(a, b, 0, tall);
    const [far, near] = [S.X(X, b), S.X(X, a)];
    if (flat) form(ctx, face, ['#77758e', '#8a889e', '#7f7d96', '#92909f'][i]);
    else {
      form(ctx, face, colour, sh(near, 0, far, 0, '#ffd2a0', 0.9, 1.2), sh(0, S.Y(0, a), 0, S.Y(tall * 0.6, a), '#4f3d80', 0.5), sh(far, 0, near, 0, '#5a4688', 0.34));
      form(ctx, quad(a, b, tall - 0.28, tall, 0.1), '#c99aa4', sh(near, 0, far, 0, '#fff0cc', 0.8));
      form(ctx, quad(a, b, 0, 0.55, 0.02), rgba('#4a3a7c', 0.45));
    }
    const pitch = (to - from) / panes;
    for (let n = 0; n < panes; n++) for (const [low, up] of [[1.05, 2.5], [3.7, 5.2]]) {
      const [z0, z1] = [from + (n + 0.28) * pitch, from + (n + 0.72) * pitch];
      if (z0 < a + 0.1 || up > tall - 0.6) continue;
      if (flat) { form(ctx, quad(z0, z1, low, up, 0.05), '#5f5d78'); continue; }
      const lit = (n * 7 + i * 5 + (low > 2 ? 3 : 0) + (side > 0 ? 2 : 0)) % 9 === 0;
      form(ctx, quad(z0 - 0.07, z1 + 0.07, low - 0.08, up + 0.07, 0.05), '#b98fa4', sh(near, 0, far, 0, '#ffe2bc', 0.7));
      form(ctx, quad(z0, z1, low, up, 0.05), lit ? '#f5bd84' : '#7a6298', sh(S.X(X, z0), S.Y(low, z0), S.X(X, z1), S.Y(up, z1), lit ? '#ffe9b8' : '#d3a0a6', 0.7));
    }
  }
  if (!flat) halo(ctx, sun[0] + side * 230, S.yh - 40, 420, '#ffe0a8', 0.42, { grain: 0.4 });
}
/** Little flags on lines from house to house, they stir in the morning air */
function flags(ctx, S, z, high, t, seed) {
  if (z < 0.6 - S.d) return;
  const k = S.k(z);
  const at = (u) => S.pt(mix(-CURB, CURB, u), high - 1.15 * 4 * u * (1 - u) + 0.03 * Math.sin(t * 0.9 + seed), z);
  const line = Array.from({ length: 41 }, (_, i) => at(i / 40));
  const thin = Math.max(1, 0.012 * k);
  form(ctx, [...line, ...line.map(([x, y]) => [x, y + thin]).reverse()], '#6b4a80');
  for (let i = 1; i < 24; i++) {
    const [x, y] = at(i / 24);
    const swing = (0.07 * Math.sin(t * 1.9 - i * 0.7 + seed) + 0.03 * Math.sin(t * 3.1 + i * 1.3)) * k;
    const light = [CREAM, AMBER, PLUM][(i + seed) % 3];
    const sunward = x < 960 ? 0.09 : -0.09; // the half towards the sun is the lit one
    form(ctx, [[x - 0.09 * k, y], [x + 0.09 * k, y], [x + swing, y + 0.26 * k]], light.ground);
    form(ctx, [[x, y], [x + sunward * k, y], [x + swing, y + 0.26 * k]], light.lit);
  }
}
const CREAM = matter('#ecd9d0', '#fffaf0', '#a98ab4', '#ffffff');
const AMBER = matter('#e39a55', '#ffe3a4', '#8a4a66', '#fff6d8');
const PLUM = matter('#93567f', '#f0b0a8', '#4a2f6c', '#ffe0c8');

// ── the guests ──
const COATS = {
  chef: dress(['#efe2dc', '#fffdf4', '#9a86b8'], 'brown', { hair: '#120d28' }), helmet: dress(['#d9773a', '#ffd99a', '#6b2f52'], 'tan', { hair: '#241430' }),
  smock: dress(['#dfe4f2', '#ffffff', '#8a8cc4'], 'light', { hair: '#6d4a3c', jaw: 0.9 }), garden: dress(['#4f8a72', '#e2f0b0', '#234a62'], 'deep', { hair: '#0d0f2a' }),
};
const GREYS = ['#6b6a84', '#7c7a92', '#5f5d78', '#89879c'];
/** z = metres along the table, side −1 left, 1 right, late = seconds after the start of 10.32 when they reach their place (negative: they sit there already) */
const GUESTS = [
  { z: 1.12, side: -1, late: 8.9, who: { look: COATS.chef, hair: 'short' }, wear: 'chef' }, { z: 1.2, side: 1, late: 10.3, who: { look: COATS.helmet, hair: 'short' }, wear: 'helmet' },
  { z: 2.05, side: -1, late: 7.0, who: { look: COATS.garden, hair: 'curl' }, gloves: true }, { z: 2.15, side: 1, late: 6.2, who: { look: COATS.smock, hair: 'bun' } },
  { z: 3.0, side: -1, late: 5.2, who: other(1) }, { z: 3.1, side: 1, late: 4.4, who: other(4), wear: 'chef' },
  { z: 4.0, side: -1, late: 3.6, who: CAST.benchMan, wear: 'helmet' }, { z: 4.1, side: 1, late: 3.0, who: CAST.nightWoman },
  { z: 5.1, side: -1, late: 2.3, who: other(2) }, { z: 5.2, side: 1, late: 1.9, who: other(6) },
  ...[6.3, 7.6, 9.1, 10.8, 12.8, 15.2, 18, 21.5, 26].flatMap((z, i) => [{ z, side: -1, late: 1.2 - i, who: other(i + 3) }, { z: z + 0.15, side: 1, late: 0.9 - i, who: other(2 * i + 5) }]),
];
const TALL = 1.7;
const STOOL = matter('#8a5a62', '#ffd0a0', '#3f2a5a', '#fff0c8');
const HELMET = matter('#f0b43c', '#fff0a8', '#a05a3a', '#fffbe0');
/** Guest i on his stool as a kept picture: 600 px square, he is 400 px tall when he stands, his feet are at 300, 560 */
const seated = (i) => art(`s10 seated ${i}`, 600, 600, (c) => figure(c, 300, 560, 400, i, { sit: 1, sunny: [300 - GUESTS[i].side * 700, 60] }));
/** A guest: waits on the pavement, comes to the table, sits down */
function guest(ctx, S, t, b, { z, side, late }, i, flat) {
  const k = S.k(z);
  const here = b.dawn + late;
  if (z + S.d < 0.5) return;
  const far = z < 2.5 ? 4.2 : 1.25 + 0.4 * Math.sin(i * 2.4); // the nearest four come from outside of the picture
  const go = lin(here - (z < 2.5 ? 2.7 : 1.35), here, t);
  const way = far * (1 - s2(go));
  const [x, y] = S.pt(side * (0.9 + way), 0, z);
  const h = TALL * k * (1 + 0.05 * Math.sin(i * 2.7));
  const sit = s2(lin(here + 0.05, here + 0.6, t));
  if (x < -h || x > W + h) return;
  if (!flat && z > 4.4 && sit >= 1) { // far away and seated: it only breathes
    const breath = 1 + 0.006 * Math.sin(t * 1.6 + i * 1.9);
    const size = h / 400;
    ctx.drawImage(seated(i), x - 300 * size, y - 560 * size * breath, 600 * size, 600 * size * breath);
    return;
  }
  const sunny = [960, S.yh - 100];
  if (!flat && z < 8) form(ctx, [S.pt(side * 0.75, 0, z), S.pt(side * 1.2, 0, z), S.pt(side * 1.75, 0, z - 1.3), S.pt(side * 1.1, 0, z - 1.3)], null, sh(x, y, x + side * 0.5 * k, y + 0.7 * k, '#3a2f6e', 0.6 * (1 - lin(0, 0.7, way)))); // the long shadow comes towards us
  figure(ctx, x, y, h, i, { sit, t, away: (way * h) / TALL, walked: far - way, amp: Math.min(1, 5 * go * (1 - go)), sunny, flat });
}
/** The figure itself with its stool and hat. x, y = its feet, h = its height standing, away = px between it and its stool */
function figure(ctx, x, y, h, i, { sit, t = 0, away = 0, walked = 0, amp = 0, sunny, flat = false }) {
  const { side, who, wear } = GUESTS[i];
  const k = h / TALL;
  if (!flat) {
    const [sx, sy] = [x + side * (0.18 * k - away), y - 0.44 * k];
    for (const leg of [-0.13, 0.13]) part(ctx, capsule([sx + leg * k, sy], [sx + leg * 1.25 * k, y], 0.018 * k), STOOL, sunny);
    part(ctx, plank(sx - 0.19 * k, sy - 0.03 * k, 0.38 * k, 0.06 * k, 0.02 * k), STOOL, sunny, { edge: 0.12 });
  }
  const nod = 0.12 * Math.sin(t * 0.8 + i * 1.7) + 0.12;
  const chat = 0.5 + 0.5 * Math.sin(t * 0.37 + i * 2.1); // now and then they look at us instead of over the table
  personS(ctx, x, y, h, {
    ...who, ...(flat ? { look: flatLook(GREYS[i % 4]) } : {}), t: t + i, flip: side > 0, sit, ph: walked / (STRIDE * TALL), amp, nod, turn: mix(1, 0.62, chat * sit), arms: sit > 0.5 ? 'desk' : 'down', l: 0.12, r: 1, front: 0.4,
  });
  if (!wear) return;
  const top = [x + side * 0.004 * h, y - (0.95 - 0.21 * sit) * h];
  if (wear === 'chef') chefHat(ctx, top[0], top[1], 0.142 * h, { lamp: sunny });
  else scaled(ctx, ...top, (0.17 * h) / 100, (c) => {
    const at = [(sunny[0] - top[0]) / ((0.17 * h) / 100), -200];
    part(c, even([[-52, 6, 1], [-50, -22], [-30, -52], [0, -62], [30, -52], [50, -22], [52, 6, 1]], 50), flat ? flatMatter('#a5a3b4') : HELMET, at, { edge: 0.06 });
    part(c, plank(side < 0 ? -54 : -78, 0, 132, 11, 5), flat ? flatMatter('#a5a3b4') : HELMET, at, { edge: 0.12 });
    form(c, even([[-7, -60], [7, -60], [6, 0], [-6, 0]], 20), null, sh(-8, 0, 8, 0, '#a05a3a', 0.6));
  });
}
/** A robot on its round behind the guests: side, from and to in metres along the table, start and end in seconds. It carries a dish that steams */
function waiter(ctx, S, t, { side, x = 1.72, from, to, start, end, back = false, load = true }, flat) {
  const go = lin(start, end, t);
  const z = mix(from, to, go);
  if (z + S.d < 0.6) return;
  const k = S.k(z);
  const [px, py] = S.pt(side * x, 0, z);
  const h = 1.66 * k;
  const walking = go > 0 && go < 1 ? 1 : 0;
  const ph = Math.abs(from - to) * go / (ROBOT_STRIDE * 1.66);
  if (!flat) form(ctx, oval([px, py], 0.3 * k, 0.05 * k), rgba('#3a2f6e', 0.5));
  const bob = 5 * Math.sin(t * 1.4);
  const spots = robotF(ctx, px, py, h, {
    who: flat ? { shell: flatMatter('#a5a3b4'), joint: flatMatter('#565570') } : SHELL.flame, lamp: [960, S.yh - 260], back, ph, amp: walking, turn: back ? 0 : -side * (0.35 + 0.25 * Math.sin(t * 0.6)), nod: 6 + bob * 0.4, mind: flat ? 0 : 1, eye: flat ? 0 : 1, flow: flat ? 0 : 1, glow: flat ? 0 : 0.55,
    left: load ? { to: [-96, -560 + bob], bend: -1, pose: 'flat', angle: 0.5 } : null, right: load ? { to: [96, -560 + bob], bend: 1, pose: 'flat', angle: Math.PI - 0.5 } : null, light: { edge: 0.06 },
  });
  if (!load || flat) return;
  const [dx, dy] = [px, (spots.left[1] + spots.right[1]) / 2 - 0.02 * h];
  part(ctx, even([[-0.17, -0.02], [0.17, -0.02], [0.1, 0.035], [-0.1, 0.035]].map(([u, v]) => [dx + u * h, dy + v * h]), 50, 0.4), CREAM, [960, S.yh - 100], { edge: 0.08 });
  part(ctx, even([[-0.13, -0.02], [-0.1, -0.07], [-0.03, -0.09], [0.05, -0.085], [0.11, -0.06], [0.13, -0.02]].map(([u, v]) => [dx + u * h, dy + v * h]), 50, 0.5), LOAF, [960, S.yh - 100], { edge: 0.08 });
  steam(ctx, dx, dy - 0.09 * h, 0.3 * h, t, { strength: 0.6, colour: '#fff3dc' });
}
const LOAF = matter('#c9803f', '#ffe09a', '#7a3a4c', '#fff6d0');

// ── the table ──
const GLOVE = matter('#3f8f86', '#d9f4c8', '#234a62', '#ffffff');
const NEAR = { yours: 0.3, card: 0.66 };
/** Everything that stands on the cloth, from far to near */
function setTable(ctx, S, T, t, b) {
  for (const { z, side, late, gloves } of GUESTS) {
    if (!T.seen(z) || T.k(z) < 26) continue;
    if (gloves && t > b.dawn + late + 0.7) for (const i of [0, 1]) { // the gloves lie beside the plate now
      const [x, y] = T.spot(z - 0.36 - 0.09 * i, -side * (0.42 - 0.07 * i));
      const g = T.k(z) * 0.0016;
      part(ctx, even([[-60, 6], [-52, -14], [-10, -20], [16, -30], [30, -20], [20, -14], [54, -12], [60, 2], [40, 10], [-20, 12]], 50, 0.5).map(([u, w]) => [x + (u - 30 * i) * g, y + w * g]), GLOVE, T.lamp, { edge: 0.08 });
    }
    const v = -side * 0.4;
    const k = T.k(z, v);
    dish(ctx, T, z, v, { light: 'dawn', r: 0.125, shadow: k > 60 });
    if (k > 60) {
      cutlery(ctx, T, 'fork', z - 0.18, v, { angle: side > 0 ? 0 : Math.PI, light: 'dawn' });
      cutlery(ctx, T, 'knife', z + 0.18, v, { angle: side > 0 ? 0 : Math.PI, light: 'dawn' });
    }
    const [x, y] = T.spot(z, v);
    part(ctx, even([[-0.085, 0.004], [-0.06, -0.045], [0, -0.062], [0.065, -0.04], [0.088, 0.004]].map(([u, w]) => [x + u * k, y + w * k]), 40, 0.5), LOAF, T.lamp, { edge: 0.08 });
  }
  // in the middle: jugs, cups, a pan with a lid from which it steams
  for (const [z, kind] of [[16, 'cup'], [12, 'glass'], [9, 'cup'], [7, 'glass'], [5.6, 'cup'], [4.5, 'glass'], [3.5, 'cup'], [2.55, 'glass'], [1.65, 'cup']]) {
    if (!T.seen(z) || T.k(z) < 40) continue;
    const v = 0.1 * Math.sin(z * 5);
    const [x, y] = T.spot(z, v);
    if (kind === 'glass') glass(ctx, T, z, v, { tall: 0.17, r: 0.05, fill: 0.7 });
    else {
      cup(ctx, x, y, 0.13 * T.k(z), { lamp: T.lamp, coffee: 0.8 });
      steam(ctx, x, y - 0.12 * T.k(z), 0.42 * T.k(z), t + z, { strength: 0.55, colour: '#fff6e0' });
    }
  }
  // your own place at the near end, still free
  const own = come(t, b.dawn + 2.2, 0.4);
  if (own > 0) {
    const [x, y] = T.spot(NEAR.yours, 0);
    form(ctx, oval([x, y + 0.035 * T.k(NEAR.yours)], 0.155 * T.k(NEAR.yours), 0.05 * T.k(NEAR.yours) * clamp((S.h - 0.7) * 1.6)), rgba('#7a5480', 0.5 * own));
    dish(ctx, T, NEAR.yours, 0, { light: 'dawn', r: 0.145, lift: 0.3 * (1 - own) ** 2, shadow: false });
    cutlery(ctx, T, 'fork', NEAR.yours, 0.23, { angle: -Math.PI / 2, light: 'dawn', lift: 0.2 * (1 - own) ** 2 });
    cutlery(ctx, T, 'knife', NEAR.yours, -0.23, { angle: -Math.PI / 2, light: 'dawn', lift: 0.2 * (1 - own) ** 2 });
  }
}
/** Sky, sun, ground and houses */
function backdrop(ctx, S, t, b, flat) {
  const sun = sunAt(t, b, S);
  if (flat) form(ctx, plank(-100, -100, W + 200, H + 200), '#9c9aac');
  else {
    ctx.drawImage(sky(), -100, S.yh - HORIZON, W + 200, 1300);
    halo(ctx, sun[0], sun[1], 420, '#ffe9b0', 0.85, { grain: 0.35 });
    form(ctx, circlePts(sun[0], sun[1], sun[2], 80), '#ffe7a0', orb(sun[0], sun[1], sun[2], '#fffdf0', 1, 1.4));
    form(ctx, ridge(S, 16, 34, 4), '#a86f92', sh(0, S.yh + 20, 0, S.yh - 60, '#e8a08e', 0.7));
    form(ctx, ridge(S, 4, 22, 9), '#7d568c', sh(0, S.yh + 20, 0, S.yh - 40, '#c98390', 0.7));
  }
  // the street itself: warm in the middle where the sun lies on it
  if (flat) form(ctx, plank(-100, S.yh, W + 200, H), '#84829a');
  else ctx.drawImage(pavement(), -100, S.yh, W + 200, 1240);
  if (!flat) for (let z = 26; z > -3; z -= z > 8 ? 2.4 : 1.2) if (z + S.d > 0.5) form(ctx, [S.pt(-CURB, 0, z), S.pt(CURB, 0, z), S.pt(CURB, 0, z - 0.03), S.pt(-CURB, 0, z - 0.03)], rgba('#5a4684', 0.35));
  for (const side of [-1, 1]) walls(ctx, S, side, sun, flat);
}
/** The same as one kept picture on the camera of the last picture */
const keptBackdrop = (b) => art('s10 backdrop', W, H, (c) => backdrop(c, stage({ ...LAST, f: F }), b.comment, b, false), 1.1);
const MOTES = (() => { const random = prng(311); return Array.from({ length: 90 }, () => ({ x: random() * 2100, y: random() * 760, r: 2 + 4.5 * random(), slow: 14 + 30 * random(), phase: 7 * random() })); })();
/** Dust in the morning light, it drifts to the right and rises. a 0..1 = how much of it one sees */
function motes(ctx, t, a) {
  if (a <= 0) return;
  for (const { x, y, r, slow, phase } of MOTES) {
    const px = ((x + slow * t) % 2100) - 90;
    const py = 780 - ((y + 0.4 * slow * t) % 760) + 12 * Math.sin(0.8 * t + phase);
    const shine = Math.sin(Math.PI * clamp((790 - py) / 760)) * (0.55 + 0.45 * Math.sin(1.4 * t + phase));
    form(ctx, oval([px, py], r, undefined, 0, 14), rgba('#fff4cc', 0.75 * a * shine));
  }
}
/** The street with table and guests on camera S. flat = the same without any light, for the corner of 10.35 */
function street(ctx, S, t, b, flat = false) {
  if (S.rest && !flat) {
    const { rest, yh } = S;
    ctx.drawImage(keptBackdrop(b), 960 - 960 * rest, yh - yh * rest, W * rest, H * rest);
    const calm = lin(b.comment + 2.5, b.comment + 4.5, t);
    if (calm > 0) halo(ctx, 960, yh - 140 * rest, 620, '#fff0c0', (0.22 + 0.16 * Math.sin(t * 0.9)) * calm, { grain: 0.4 }); // the light breathes
    motes(ctx, t, calm);
  } else backdrop(ctx, S, t, b, flat);
  if (!flat) for (const [i, z] of [15, 9.4, 5.2].entries()) flags(ctx, S, z, 6.2 - 0.2 * i, t, i);
  const T = tableOn(S, { at: [0, 0], angle: Math.PI / 2, length: LONG, width: WIDE, lamp: [0.4, 5, 24] });
  const crowd = [
    ...GUESTS.map((one, i) => [one.z, () => guest(ctx, S, t, b, one, i, flat)]),
    [mix(9, 3.55, lin(b.dawn + 1.5, b.dawn + 8.6, t)) + 0.05, () => waiter(ctx, S, t, { side: 1, from: 9, to: 3.55, start: b.dawn + 1.5, end: b.dawn + 8.6 }, flat)],
    [mix(4.4, 22, lin(b.dawn + 7, b.comment + 17, t)) + 0.05, () => waiter(ctx, S, t, { side: -1, x: 1.95, from: 4.4, to: 22, start: b.dawn + 7, end: b.comment + 17, back: true, load: false }, flat)],
  ].sort((one, two) => two[0] - one[0]);
  for (const [, draw] of crowd) draw();
  cloth(ctx, T, { light: flat ? flatMatter('#c4c2cc') : LINEN.dawn, hem: 0.36, sway: t, legs: flat ? null : '#4a3a74', shade: flat ? 0 : 0.5, floor: '#3a2f6e' });
  if (!flat) { // the road of light on the cloth
    const strip = [T.spot(T.from, 0.2), T.spot(60, 0.1), T.spot(60, -0.1), T.spot(T.from, -0.2)];
    form(ctx, strip, null, sh(0, T.spot(T.from, 0)[1], 0, S.yh, '#fff3c4', 0.8, 1.2));
    const [[x0, y0], [x1]] = [T.spot(T.from, WIDE / 2 + 0.006), T.spot(T.from, -WIDE / 2 - 0.006)];
    form(ctx, plank(x0, y0 - 0.004 * T.k(T.from), x1 - x0, 0.016 * T.k(T.from)), '#e9cdd0', sh(x0, 0, 960, 0, '#fff3d8', 0.7)); // the edge where the cloth bends down
    setTable(ctx, S, T, t, b);
  } else for (const { z, side } of GUESTS) if (T.k(z) > 60) dish(ctx, T, z, -side * 0.4, { light: flatMatter('#e4e2e8'), r: 0.125, shadow: false });
  return T;
}

// ── your place: the card, the mill, the note ──
/** The card falls onto the free place, says YOU, turns round and says SUBSCRIBE */
function yourCard(ctx, T, t, b) {
  const land = b.will + 0.16;
  if (t < land - 0.5) return;
  const fall = 1 - lin(land - 0.5, land, t) ** 2;
  const [x, y] = T.spot(NEAR.card, 0);
  const k = T.k(NEAR.card);
  const flip = lin(b.subscribe - 0.16, b.subscribe + 0.2, t);
  const turn = flip < 0.5 ? Math.PI * flip : Math.PI * (flip - 1);
  const hop = 0.09 * Math.sin(Math.PI * flip);
  const wobble = 0.05 * ring(t - land, 5, 6) + 0.12 * ring(t - b.subscribe - 0.2, 4, 6);
  form(ctx, oval([x, y + 0.02 * k], 0.29 * k, 0.03 * k), rgba('#6a4a80', 0.5 * (1 - fall)));
  card(ctx, x, y - (0.9 * fall + hop) * k, 0.52 * k, { text: flip < 0.5 ? (c) => { type(c, 'YOU', 0, 15, { size: 42, align: 'center', color: '#23205c' }); } : 'SUBSCRIBE', turn: turn + wobble, lamp: [x - 0.4 * k, y - 1.2 * k] });
}
const MILL = { x: 0.375, z: 0.56, high: 0.46 };
const CORNER = [1010, 408, 910, 672]; // the piece of the picture without light
const SHAPE = [[1212, 408], [1920, 408], [1920, 1080], [1010, 1080]];
/** The flat corner as a picture. level 0..24 = how much of it the grain has already covered */
function flatCorner(b, level) {
  if (level > 0) return art(`s10 flat corner ${level}`, CORNER[2], CORNER[3], (c) => {
    const random = prng(99);
    c.beginPath();
    for (let y = 0; y < CORNER[3]; y += 3) for (let x = 0; x < CORNER[2]; x += 3) if (random() >= clamp((level / 24) * 1.7 - (0.7 * y) / CORNER[3]) ** 1.4) c.rect(x, y, 3, 3);
    c.clip();
    c.drawImage(flatCorner(b, 0), 0, 0, CORNER[2], CORNER[3]);
  }, 1);
  return art('s10 flat corner', CORNER[2], CORNER[3], (c) => {
    c.translate(-CORNER[0], -CORNER[1]);
    c.beginPath();
    c.moveTo(...SHAPE[0]);
    for (const point of SHAPE.slice(1)) c.lineTo(...point);
    c.closePath();
    c.clip();
    street(c, cameraAt(b.made, b), b.made, b, true);
    form(c, [SHAPE[0], [SHAPE[0][0] + 5, SHAPE[0][1]], [SHAPE[3][0] + 5, SHAPE[3][1]], SHAPE[3]], '#f3efe2');
    form(c, plank(SHAPE[0][0], SHAPE[0][1], 720, 5), '#f3efe2');
  }, 1);
}
function corner(ctx, T, t, b) {
  const grown = lin(b.learn + 0.42, b.made + 0.3, t);
  if (t < b.learn - 0.5 || grown >= 1) return;
  // while the camera is still stepping back the corner comes with it
  const [now, then] = [T, tableOn(cameraAt(b.made, b), { angle: Math.PI / 2, length: LONG, width: WIDE })];
  const zoom = now.k(1.2) / then.k(1.2);
  const [[x, y], [px, py]] = [now.spot(1.2), then.spot(1.2)];
  const enter = xo(lin(b.learn - 0.5, b.learn + 0.05, t)); // it is pushed in from the right
  ctx.save();
  ctx.translate(x + 940 * (1 - enter), y);
  ctx.scale(zoom, zoom);
  ctx.translate(-px, -py);
  ctx.drawImage(flatCorner(b, Math.round(grown * 24)), CORNER[0], CORNER[1], CORNER[2], CORNER[3]);
  ctx.restore();
}
/** The mill: it grinds over the corner, turns over and stays at your place with a tag */
function mill(ctx, T, t, b) {
  const enter = xo(lin(b.learn - 0.25, b.learn + 0.25, t));
  if (enter <= 0) return;
  const settle = s2(lin(b.made + 0.42, b.share + 0.3, t));
  const [tx, ty] = T.spot(MILL.z, -MILL.x);
  const k = T.k(MILL.z);
  const shaking = 1 - s2(lin(b.made + 0.3, b.made + 0.5, t));
  const air = [1500 + 210 * Math.sin((t - b.learn) * 3.2) * shaking, mix(-420, 262, enter) + osc(t, 4, 3) * shaking];
  const [x, y] = [mix(air[0], tx, settle), mix(air[1], ty, settle) - 200 * Math.sin(Math.PI * settle)];
  const h = mix(330, MILL.high * k, settle);
  if (settle > 0.6) form(ctx, oval([tx + 0.04 * k, ty + 0.01 * k], 0.13 * k, 0.022 * k), rgba('#6a4a80', 0.55 * lin(0.6, 1, settle)));
  const land = t - b.share - 0.3;
  const { mouth } = pepperMill(ctx, x, y, h, { angle: Math.PI * (1 + settle) + 0.12 * shaking * Math.cos((t - b.learn) * 3.2) + 0.02 * ring(land, 4, 6), turn: settle < 1 ? t * 11 : 0.5 + 0.1 * Math.sin(t * 0.7), lamp: settle > 0.5 ? [x - 0.4 * h, y - 1.6 * h] : [900, 700] });
  falling(ctx, mouth, 860, (px) => (px > 1040 ? 500 + 400 * ((px * 7.3) % 1) : null), t, { on: lin(b.learn + 0.25, b.learn + 0.5, t) * (1 - lin(b.made + 0.2, b.made + 0.42, t)), count: 420, size: 4.6, colours: ['#4a3a7c', '#fff3c8', '#e8a06a'] });
  if (settle < 1) return;
  // the tag hangs from its neck, blank until the word
  const size = (h / 100) * Math.max(0.02, s2(lin(0, 0.24, land)));
  const swing = 0.16 * ring(land, 1.3, 1.6) + 0.03 * Math.sin(t * 1.1);
  const [nx, ny] = [x + 0.14 * h, y - 0.58 * h];
  const turned = lin(b.soon - 0.14, b.soon + 0.12, t);
  scaled(ctx, nx, ny, size, (c) => {
    form(c, capsule([0, 0], [34, 13], 0.5, 0.5), '#6b4a80');
    c.translate(34, 13);
    c.scale(Math.max(0.04, Math.abs(Math.cos(Math.PI * turned))), 1);
    const tag = even([[-30, 0, 1], [-24, -7, 1], [44, -7, 1], [44, 25, 1], [-24, 25, 1], [-30, 18, 1]], 60, 0.1).map(([px, py]) => [px, py + 6]);
    form(c, tag.map(([px, py]) => [px + 2, py + 3]), rgba('#4a3474', 0.45));
    part(c, tag, matter('#f6e6c4', '#fffdf0', '#b98a9c', '#ffffff'), [-60, -90], { edge: 0.05 });
    part(c, oval([-23, 15], 2.4), GOLD, [-60, -90], { edge: 0.2 });
    if (turned > 0.5) type(c, 'SOON', 11, 24.5, { size: 26, align: 'center', color: '#23205c' });
  }, swing);
}
const SHEET = matter('#f0d9a8', '#fff8dc', '#a5789a', '#ffffff');
/** The note on the front of the cloth: it flies in, you push the pin through it */
function pinnedNote(ctx, S, t, b) {
  if (t < b.list - 0.42) return;
  const arrive = xo(lin(b.list - 0.42, b.list + 0.04, t));
  const fixed = b.pinned + 0.06;
  const [px, py] = S.pt(0, 0.7, -0.07);
  const size = (0.66 * S.k(-0.07)) / 1132;
  const swing = (t < fixed ? 0.03 * Math.sin(t * 5) : 0.028 * Math.exp(-1.2 * (t - fixed)) * Math.sin(7 * (t - fixed)) + 0.007 * Math.sin(t * 1.3)) - 0.025;
  scaled(ctx, px + 1500 * (1 - arrive), py - 200 * (1 - arrive), size, (c) => {
    const paper = even([[-560, -62, 1], [560, -62, 1], [566, 240], [548, 412, 1], [380, 424], [-300, 416], [-552, 422, 1], [-562, 200]], 140, 0.4);
    form(c, paper.map(([x, y]) => [x + 22, y + 30]), rgba('#3a2f6e', 0.45));
    part(c, paper, SHEET, [-700, -500], { edge: 0.02, wrap: 0.6, dark: 0.35 });
    const lift = 20 * Math.sin(t * 1.7) + 7 * Math.sin(t * 3.9);
    part(c, even([[566, 290 - lift * 0.6, 1], [548 - lift * 0.5, 412 - lift * 0.4, 1], [420 - lift, 422, 1], [486 - lift, 344 - lift]], 40, 0.4), matter('#c9a884', '#fff0cc', '#7a5a86', '#ffffff'), [900, 900], { edge: 0.1 });
    type(c, 'WAITLIST', 0, 236, { size: 246, align: 'center', color: '#1b1a4a', a: come(t, b.list - 0.04, 0.26) });
    type(c, 'PINNED COMMENT', 0, 348, { size: 78, font: 'sans', weight: 700, sp: 6, align: 'center', color: '#8a4b2a', a: come(t, b.pinned - 0.06, 0.26) });
  }, swing + 0.4 * (1 - arrive));
  const push = s2(lin(fixed - 0.5, fixed, t));
  const leaves = s2(lin(fixed + 0.25, fixed + 0.9, t));
  if (push <= 0) return;
  const deep = 46 * (1 - s2(lin(fixed - 0.16, fixed, t))) * size;
  needle(ctx, px + deep + 700 * (1 - push), py - deep * 0.9 - 300 * (1 - push), 34 * size); // your finger brings it along
  if (leaves < 1) handS(ctx, px + 156 * size + deep + 700 * (1 - push) + 760 * leaves, py - 62 * size - deep - 300 * (1 - push) - 420 * leaves, 1.3, { who: YOURS, pose: 'point', angle: 0.42, flip: true, lamp: [500, 0], arm: 700, armR: [34, 62] });
}

/** The one picture of this group */
function morning(ctx, t, s) {
  const b = beats(s);
  const S = cameraAt(t, b);
  const T = street(ctx, S, t, b);
  yourCard(ctx, T, t, b);
  corner(ctx, T, t, b);
  mill(ctx, T, t, b);
  pinnedNote(ctx, S, t, b);
}

/** 10.31 to 10.32: the light of his open hands runs together, that is the sun at the end of the street */
export const ontoTheStreet = (next) => ({
  k: 'fn', lead: 0.62, dur: 1.25,
  fn(ctx, u, before, after, t) {
    const b = beats(next.s);
    const sun = sunAt(t, b, cameraAt(t, b));
    const gather = s2(lin(0, 0.4, u));
    flight(ctx, u, (c) => {
      before(c);
      if (gather > 0) for (const side of [-1, 1]) {
        const [x, y] = [960 + side * mix(528, 0, gather), mix(550, 520, gather)];
        const bright = lin(0, 0.12, u);
        halo(c, x, y, 420, P.c1, bright, { grain: 0.4 });
        halo(c, x, y, 190, '#fffdf0', bright, { grain: 0.3 });
      }
    }, after, {
      a: [960, 520, 74], b: sun, m: [960, 500, 210],
      carrier: (c, [x, y, r], v) => {
        const on = lin(0.12, 0.42, v) * (1 - lin(0.8, 1, v));
        if (on <= 0) return;
        halo(c, x, y, r * 2.6, '#ffe9b0', on, { grain: 0.3 });
        form(c, oval([x, y], r * on), '#ffe7a0', orb(x, y, r * on, '#fffdf0', 1, 1.4));
      },
    });
  },
});

export default () => ['10.32', '10.33', '10.34', '10.35', '10.36', '10.37'].map((id) => ({ id, draw: morning })); // one take, no cut
