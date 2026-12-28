// 10.32 to the last frame: dawn in your street. The long table runs to the sun, everybody sits down, the robots serve. One place is free, its card says YOU and then SUBSCRIBE. The pepper mill gives a corner its light, stays with SOON, a note is pinned to the cloth, and the picture rests for fifteen seconds.
import { art, circlePts, clamp, dress, even, flatLook, form, H, halo, kf, lin, mix, mixHex, orb, osc, P, personS, plate, prng, rgba, ring, s2, scaled, sh, stage, STRIDE, type, W, xo } from '../../../../bausatz/index.mjs';
import { capsule, card, CAST, cloth, cup, cutlery, dish, flatMatter, glass, GOLD, handS, LINEN, matter, other, oval, part, plank, robotF, ROBOT_STRIDE, SHELL, steam, tableOn, YOURS } from './signs.mjs';
import { falling, pepperMill } from './s4.mjs';
import { needle } from './s4-people.mjs';
import { flight } from './s6-fly.mjs';
import { chefHat } from './s8.mjs';
import { come, DAWN } from './s10.mjs';
import { openHands, palmSpot } from './s10-giant.mjs';

// ── the street in metres: the table begins at Z = 0 and runs away from us ──
const WIDE = 1.3;
const CURB = 4.7; // the walls of the houses stand this far left and right
const LONG = 90;
const HOUSES = [
  { from: -4, to: 3.4, high: 7.4, colour: '#5b4088', panes: 2 }, { from: 3.4, to: 9.4, high: 6.3, colour: '#764a80', panes: 2 },
  { from: 9.4, to: 17, high: 7.9, colour: '#654282', panes: 3 }, { from: 17, to: 30, high: 6.6, colour: '#8a5a80', panes: 4 },
];
const START = { h: 1.42, d: -6.4, yh: 486 }; // the first look, over the far half of the table
const WHOLE = { h: 2.62, d: 3.9, yh: 392 }; // everybody is in the picture
/** When things happen, in seconds of the film */
const beats = (s) => {
  const said = (id, word) => s.T.G(word, 0, s.r(id) - 0.25);
  return {
    dawn: s.r('10.32'), kitchen: said('10.32', 'kitchen'), job: said('10.32', 'job'), will: s.r('10.33'), subscribe: said('10.34', 'subscribe'), learn: said('10.35', 'learn'), made: said('10.35', 'made'),
    share: said('10.36', 'share'), soon: said('10.36', 'soon'), list: said('10.37', 'waitlist'), pinned: said('10.37', 'pinned'), comment: said('10.37', 'comment'),
  };
};
const MADE = { h: 2.02, d: 3.62, yh: 340 }; // the camera while the mill gives the corner its light
const LAST = { h: 2.16, d: 4.36, yh: 340 }; // the camera of the last picture. So far back that table, note and SOON stay between x 770 and 1150: left and right of it YouTube lays its films
const RESTS = 1.85; // seconds after the word “comment” at which the last picture stands still
const F = 1100;
/** 0..1 of the long way back along the table: it begins when the picture has arrived, and at “kitchen” all of the table is there */
const back = (t, b) => { const u = lin(b.dawn + 1.1, b.kitchen + 0.2, t); return 0.4 * u + 0.6 * s2(u); };
/** Where the camera is: back over the table past everybody, down to the free place, a step back, to the mill, to the note, and it rests */
function cameraAt(t, b) {
  if (t < b.will - 0.62) {
    const [u, rise] = [back(t, b), lin(b.kitchen, b.will - 0.62, t)];
    return { ...stage({ h: mix(START.h, WHOLE.h, u ** 1.6) + 0.12 * rise, d: mix(START.d, WHOLE.d, u) + 0.2 * rise, yh: mix(START.yh, WHOLE.yh, s2(u)), f: F }), rest: 0 };
  }
  const path = [
    [b.will - 0.62, { h: WHOLE.h + 0.12, d: WHOLE.d + 0.2, yh: WHOLE.yh }], [b.will + 0.42, { h: 1.34, d: 0.8, yh: 372 }], [b.learn - 0.55, { h: 1.32, d: 0.76, yh: 372 }],
    [b.learn + 0.25, MADE], [b.made + 0.55, MADE], [b.share + 0.3, { h: 1.3, d: 0.86, yh: 392 }], [b.list - 0.55, { h: 1.29, d: 0.83, yh: 392 }],
    [b.list + 0.05, { h: 1.0, d: 1.05, yh: -20 }], [b.comment + 0.55, { h: 1.0, d: 1.02, yh: -20 }], [b.comment + RESTS, LAST],
  ];
  const track = (of) => kf(t, path.map(([at, camera]) => [at, of(camera), s2]));
  // where the camera stands still the picture only comes nearer, so the houses can be kept as one picture. rest = that zoom, 0 = it moves
  const [made, last] = [t >= b.learn + 0.25 && t <= b.made + 0.55, t >= b.comment + RESTS];
  const rest = last ? 1 + 0.03 * lin(b.comment + RESTS, b.comment + 18, t) : made ? 1 : 0;
  return { ...stage({ h: track((c) => c.h), d: Math.exp(track((c) => Math.log(c.d))), yh: track((c) => c.yh), f: F * (rest || 1) }), rest, stands: last ? LAST : MADE };
}
/** When the camera on its way back is `near` metres in front of the place z */
function passes(z, near, b) {
  let [low, high] = [b.dawn + 1.1, b.kitchen + 0.2];
  for (let i = 0; i < 24; i++) { const t = (low + high) / 2; if (mix(START.d, WHOLE.d, back(t, b)) + z < near) low = t; else high = t; }
  return low;
}
/** The sun comes up behind the end of the table */
const sunAt = (t, b, S) => [960, S.yh + (6 - 146 * s2(lin(b.dawn - 0.5, b.will, t))) * (S.rest || 1), 78 * (S.rest || 1)];

// ── sky, houses, ground ──
const HORIZON = 900;
const sky = () => art('s10 street sky', W + 200, 1300, (c) => {
  c.drawImage(plate(W + 200, 1300, (x, y) => clamp(1.12 - Math.hypot((x - 1060) / 1250, (y - HORIZON - 20) / 900) ** 0.8), DAWN, { grain: 0.26 }), 0, 0);
  for (const [x, y, w, h] of [[700, 640, 380, 15], [980, 560, 460, 12], [1130, 716, 320, 13], [820, 772, 260, 9], [430, 480, 420, 16], [1380, 420, 520, 17]]) form(c, oval([x + w / 2, y], w / 2, h), rgba('#fff0cc', 0.4), sh(x, y + h, x + w * 0.4, y - h, '#f0a08a', 0.7));
}, 1);
const pavement = () => art('s10 pavement', W + 200, 1240, (c) => {
  form(c, plank(0, 0, W + 200, 1240), '#5b4484', sh(0, 700, 0, 0, '#ffbf86', 0.95, 1.5), sh(0, 500, 860, 500, '#2c2462', 0.8), sh(W + 200, 500, 1260, 500, '#2c2462', 0.8));
}, 1);
const ridge = (S, base, high, seed) => {
  const random = prng(seed);
  const points = Array.from({ length: 13 }, (_, i) => [600 + i * 60, S.yh - base - high * random()]);
  return even([[560, S.yh + 40, 1], [560, S.yh - base, 1], ...points, [1360, S.yh - base, 1], [1360, S.yh + 40, 1]], 90, 0.5);
};
/** A plain gradient as a colour: for the many windows, whose grain nobody would see */
function fade(ctx, [x0, y0], [x1, y1], from, to) {
  const colour = ctx.createLinearGradient(x0, y0, x1, y1);
  colour.addColorStop(0, from);
  colour.addColorStop(1, to);
  return colour;
}
/** One wall of houses. side −1 left, 1 right. Quiet on purpose: in the last picture other films lie on it */
function walls(ctx, S, side, sun, flat, kitchens) {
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
      form(ctx, face, fade(ctx, [0, S.Y(0, a)], [0, S.Y(tall * 0.8, a)], mixHex(colour, '#2a2160', 0.62), colour), sh(near, 0, far, 0, '#ffb27c', 0.8, 1.5));
      form(ctx, quad(a, b, tall - 0.28, tall, 0.1), fade(ctx, [near, 0], [far, 0], '#a06c8c', '#f3cda6'));
      form(ctx, quad(a, b, 0, 0.55, 0.02), rgba('#2c2462', 0.5));
    }
    const pitch = (to - from) / panes;
    for (let n = 0; n < panes; n++) for (const [low, up] of [[1.05, 2.5], [3.7, 5.2]]) {
      const [z0, z1] = [from + (n + 0.28) * pitch, from + (n + 0.72) * pitch];
      if (z0 < a + 0.1 || up > tall - 0.6) continue;
      if (flat) { form(ctx, quad(z0, z1, low, up, 0.05), '#5f5d78'); continue; }
      const early = (n * 7 + i * 5 + (low > 2 ? 3 : 0) + (side > 0 ? 2 : 0)) % 9 === 0;
      const lit = early ? 1 : low > 2 ? 0 : s2(clamp(kitchens * 5 - 0.32 * z0 - (side > 0 ? 0.2 : 0))); // at “kitchen” they go on, one after the other down the street
      form(ctx, quad(z0 - 0.07, z1 + 0.07, low - 0.08, up + 0.07, 0.05), '#8f6590');
      form(ctx, quad(z0, z1, low, up, 0.05), fade(ctx, [S.X(X, z0), 0], [S.X(X, z1), 0], '#94649a', '#3f3176'));
      if (lit <= 0) continue;
      ctx.save();
      ctx.globalAlpha *= lit;
      const [mid, k] = [(z0 + z1) / 2, S.k((z0 + z1) / 2)];
      form(ctx, quad(z0, z1, low, up, 0.05), '#ffb765', orb(S.X(X, mid), S.Y(up - 0.3, mid), 0.9 * k, '#fff1bd', 0.9));
      if (low < 2) kitchen(ctx, S, (u, y) => S.pt(X - side * 0.05, y, mix(z0, z1, u)), (i * 2 + n + (side > 0 ? 1 : 0)) % 4, quad(z0, z1, low, up, 0.05));
      ctx.restore();
    }
  }
  if (!flat) halo(ctx, sun[0] + side * 230, S.yh - 40, 420, '#ffd08c', 0.42, { grain: 0.4 });
}
/** What one sees through a window: at(u, y) = a spot of it, u 0..1 across, y in metres. A lamp, the counter with a pot, and in every second one somebody bent over it */
function kitchen(ctx, S, at, kind, frame) {
  const DARK = '#6d3a5c';
  ctx.save();
  ctx.beginPath();
  frame.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.clip();
  const shape = (points) => form(ctx, points.map(([u, y, corner]) => [...at(u, y), corner]), DARK);
  const mirror = kind % 2 ? (u) => 1 - u : (u) => u;
  if (kind < 3) shape(even([[0.02, 1.28], [0.06, 1.62], [0.16, 1.8], [0.2, 1.88], [0.17, 2.02], [0.24, 2.17], [0.36, 2.18], [0.44, 2.06], [0.43, 1.92], [0.38, 1.86], [0.42, 1.74], [0.54, 1.56], [0.72, 1.45], [0.71, 1.38], [0.5, 1.4], [0.46, 1.28]], 60, 0.5).map(([u, y]) => [mirror(u), y])); // head, back, and an arm that stirs
  shape([[mirror(0.6), 1.26], [mirror(0.6), 1.42], [mirror(0.94), 1.42], [mirror(0.94), 1.26]]); // the pot
  shape([[0, 1], [0, 1.28], [1, 1.28], [1, 1]]); // the counter
  shape([[mirror(0.7), 2.5], [mirror(0.72), 2.5], [mirror(0.72), 2.3], [mirror(0.86), 2.18], [mirror(0.56), 2.18], [mirror(0.7), 2.3]]); // the lamp over it
  ctx.restore();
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
  chef: dress(['#efe2dc', '#fffdf4', '#9a86b8'], 'brown', { hair: '#120d28' }), helmet: dress(['#35719a', '#c9efe6', '#17305f'], 'tan', { hair: '#241430' }),
  smock: dress(['#dfe4f2', '#ffffff', '#8a8cc4'], 'light', { hair: '#6d4a3c', jaw: 0.9 }), garden: dress(['#4f8a72', '#e2f0b0', '#234a62'], 'deep', { hair: '#0d0f2a' }),
};
const GREYS = ['#6b6a84', '#7c7a92', '#5f5d78', '#89879c'];
/** z = metres along the table, side −1 left, 1 right. They sit down when the camera has come past them; the two with last = true come at “every job” */
const GUESTS = [
  { z: 1.9, side: -1, last: 0, who: { look: COATS.chef, hair: 'short' }, wear: 'chef' }, { z: 2.0, side: 1, last: 0.35, who: { look: COATS.helmet, hair: 'short' }, wear: 'helmet' },
  { z: 2.75, side: -1, who: { look: COATS.garden, hair: 'curl' }, gloves: true }, { z: 2.85, side: 1, who: { look: COATS.smock, hair: 'bun' } },
  { z: 3.6, side: -1, who: other(1) }, { z: 3.7, side: 1, who: other(4) },
  { z: 4.45, side: -1, who: CAST.benchMan, wear: 'helmet' }, { z: 4.55, side: 1, who: CAST.nightWoman },
  { z: 5.3, side: -1, who: other(2) }, { z: 5.4, side: 1, who: other(6) },
  ...[6.4, 7.7, 9.1, 10.8, 12.8, 15.2, 18, 21.5, 26].flatMap((z, i) => [{ z, side: -1, who: other(i + 3) }, { z: z + 0.15, side: 1, who: other(2 * i + 5) }]),
];
/** When guest i reaches the place */
const seatedAt = ({ z, last }, i, b) => (last !== undefined ? b.job - 0.55 + last : z > 7 ? b.dawn - 5 : passes(z, 2.15 + 0.35 * Math.sin(i * 2.1), b));
const TALL = 1.7;
const STOOL = matter('#8a5a62', '#ffd0a0', '#3f2a5a', '#fff0c8');
const HELMET = matter('#7fc3d0', '#e6fff8', '#3a6aa4', '#ffffff'); // the one of station 6
const KEPT = 4.5; // whoever sits farther along the table is a kept picture as soon as he sits
/** Guest i on his stool as a kept picture: a square of 1.5 KEEP, he is KEEP px tall when he stands, his feet are at 0.75, 1.4. As large as in the moment in which we pass him, or the grain gets coarse and lies on the faces like freckles */
const KEEP = 800;
const seated = (i) => art(`s10 seated ${i}`, 1.5 * KEEP, 1.5 * KEEP, (c) => figure(c, 0.75 * KEEP, 1.4 * KEEP, KEEP, i, { sit: 1, sunny: [(0.75 - 1.75 * GUESTS[i].side) * KEEP, 0.15 * KEEP] }), GUESTS[i].z < 11 ? 1.1 : 0.6);
/** A guest: waits on the pavement, comes to the table, sits down */
function guest(ctx, S, t, b, one, i, flat) {
  const { z, side } = one;
  if (z + S.d < 0.7) return;
  const k = S.k(z);
  const here = seatedAt(one, i, b);
  const far = one.last !== undefined ? 4.2 : 1.25 + 0.4 * Math.sin(i * 2.4); // the last two come from outside of the picture
  const go = lin(here - (one.last !== undefined ? 2.3 : 1.35), here, t);
  const way = far * (1 - s2(go));
  const [x, y] = S.pt(side * (0.9 + way), 0, z);
  const h = TALL * k * (1 + 0.05 * Math.sin(i * 2.7));
  const sit = s2(lin(here + 0.05, here + 0.6, t));
  if (x < -h || x > W + h) return;
  if (!flat && z > KEPT && sit >= 1) { // seated: it only breathes
    const breath = 1 + 0.006 * Math.sin(t * 1.6 + i * 1.9);
    ctx.drawImage(seated(i), x - 0.75 * h, y - 1.4 * h * breath, 1.5 * h, 1.5 * h * breath);
    return;
  }
  const sunny = [960, S.yh - 100];
  if (!flat && z < 8) form(ctx, [S.pt(side * 0.75, 0, z), S.pt(side * 1.2, 0, z), S.pt(side * 1.75, 0, z - 1.3), S.pt(side * 1.1, 0, z - 1.3)], fade(ctx, [x, y], [x + side * 0.5 * k, y + 0.7 * k], rgba('#1d174c', 0.6 * (1 - lin(0, 0.7, way))), rgba('#1d174c', 0))); // the long shadow comes towards us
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
  const live = GUESTS[i].z > KEPT ? 0 : t; // so that nothing jumps when he becomes a kept picture
  const nod = 0.12 * Math.sin(live * 0.8 + i * 1.7) + 0.12;
  const chat = 0.5 + 0.5 * Math.sin(live * 0.37 + i * 2.1); // now and then they look at us instead of over the table
  personS(ctx, x, y, h, {
    ...who, ...(flat ? { look: flatLook(GREYS[i % 4]) } : {}), t: live + i, flip: side > 0, sit, ph: walked / (STRIDE * TALL), amp, nod, turn: mix(1, 0.62, chat * sit), arms: 'carry', hold: sit, l: 0.12, r: 1, front: 0.4,
  });
  if (!wear) return;
  const top = [x + side * 0.004 * h, y - (0.95 - 0.21 * sit) * h];
  if (wear === 'chef') chefHat(ctx, top[0], top[1], 0.142 * h, { lamp: sunny });
  else scaled(ctx, ...top, (0.17 * h) / 100, (c) => {
    const at = [(sunny[0] - top[0]) / ((0.17 * h) / 100), -200];
    part(c, even([[-52, 6, 1], [-50, -22], [-30, -52], [0, -62], [30, -52], [50, -22], [52, 6, 1]], 50), flat ? flatMatter('#a5a3b4') : HELMET, at, { edge: 0.06 });
    part(c, plank(side < 0 ? -54 : -78, 0, 132, 11, 5), flat ? flatMatter('#a5a3b4') : HELMET, at, { edge: 0.12 });
    form(c, even([[-7, -60], [7, -60], [6, 0], [-6, 0]], 20), null, sh(-8, 0, 8, 0, HELMET.dark, 0.6));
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
  for (const [n, one] of GUESTS.entries()) {
    const { z, side, gloves } = one;
    if (!T.seen(z) || T.k(z) < 26) continue;
    if (gloves && t > seatedAt(one, n, b) + 0.7) for (const i of [0, 1]) { // the gloves lie beside the plate now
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
  if (S.d + NEAR.yours <= 0.5) return;
  const [x, y] = T.spot(NEAR.yours, 0);
  const k = T.k(NEAR.yours);
  form(ctx, oval([x, y + 0.035 * k], 0.155 * k, 0.05 * k * clamp((S.h - 0.7) * 1.6)), rgba('#7a5480', 0.5));
  dish(ctx, T, NEAR.yours, 0, { light: 'dawn', r: 0.145, shadow: false });
  cutlery(ctx, T, 'fork', NEAR.yours, 0.23, { angle: -Math.PI / 2, light: 'dawn' });
  cutlery(ctx, T, 'knife', NEAR.yours, -0.23, { angle: -Math.PI / 2, light: 'dawn' });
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
  for (const side of [-1, 1]) walls(ctx, S, side, sun, flat, lin(b.kitchen - 0.35, b.kitchen + 1.3, t));
}
/** The same as one kept picture on one of the two cameras that stand still, MADE or LAST */
const keptBackdrop = (b, camera) => art(`s10 backdrop ${camera.d}`, W, H, (c) => backdrop(c, stage({ ...camera, f: F }), b.comment, b, false), 1.1);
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
    const { rest, yh, stands } = S;
    ctx.drawImage(keptBackdrop(b, stands), 960 - 960 * rest, yh - yh * rest, W * rest, H * rest);
    const calm = lin(b.comment + RESTS, b.comment + RESTS + 2, t);
    if (calm > 0) halo(ctx, 960, yh - 140 * rest, 620, '#fff0c0', (0.22 + 0.16 * Math.sin(t * 0.9)) * calm, { grain: 0.4 }); // the light breathes
    motes(ctx, t, calm);
  } else backdrop(ctx, S, t, b, flat);
  if (!flat) for (const [i, z] of [15, 9.4, 5.2].entries()) flags(ctx, S, z, 6.2 - 0.2 * i, t, i);
  const T = tableOn(S, { at: [0, 0], angle: Math.PI / 2, length: LONG, width: WIDE, lamp: [0.4, 5, 24] });
  // while the note hides him he goes far back, so that in the last picture he comes along beside the table and not where the next film stands
  const round = t < b.comment + 0.5 ? { from: 10.6, to: 3.9, start: b.dawn + 1.1, end: b.dawn + 8.6 } : { x: 1.95, from: 13, to: 10.2, start: b.comment + 0.5, end: b.comment + 17 };
  const crowd = [
    ...GUESTS.map((one, i) => [one.z, () => guest(ctx, S, t, b, one, i, flat)]),
    [mix(round.from, round.to, lin(round.start, round.end, t)) + 0.05, () => waiter(ctx, S, t, { side: 1, ...round }, flat)],
    [mix(4.7, 22, lin(b.kitchen - 0.5, b.comment + 17, t)) + 0.05, () => waiter(ctx, S, t, { side: -1, x: 1.95, from: 4.7, to: 22, start: b.kitchen - 0.5, end: b.comment + 17, back: true, load: false }, flat)],
  ].sort((one, two) => two[0] - one[0]);
  for (const [, draw] of crowd) draw();
  cloth(ctx, T, { light: flat ? flatMatter('#c4c2cc') : LINEN.dawn, hem: 0.5, sway: t, legs: flat ? null : '#33295f', shade: flat ? 0 : 0.5, floor: '#221b54' });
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
  card(ctx, x, y - (0.9 * fall + hop) * k, 0.6 * k, { text: flip < 0.5 ? (c) => { type(c, 'YOU', 0, 15, { size: 42, align: 'center', color: '#23205c' }); } : 'SUBSCRIBE', turn: turn + wobble, lamp: [x - 0.4 * k, y - 1.2 * k] });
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
/** The mill: it grinds over the corner, comes down and stays at your place with a tag */
function mill(ctx, T, t, b) {
  const enter = xo(lin(b.learn - 0.25, b.learn + 0.25, t));
  if (enter <= 0) return;
  const settle = s2(lin(b.made + 0.42, b.share + 0.3, t));
  const [tx, ty] = T.spot(MILL.z, -MILL.x);
  const k = T.k(MILL.z);
  const shaking = 1 - s2(lin(b.made + 0.3, b.made + 0.5, t));
  const air = [1500 + 210 * Math.sin((t - b.learn) * 3.2) * shaking, mix(-60, 384, enter) + osc(t, 4, 3) * shaking];
  const [x, y] = [mix(air[0], tx, settle), mix(air[1], ty, settle) - 90 * Math.sin(Math.PI * settle)];
  const h = mix(330, MILL.high * k, settle);
  if (settle > 0.6) form(ctx, oval([tx + 0.04 * k, ty + 0.01 * k], 0.13 * k, 0.022 * k), rgba('#6a4a80', 0.55 * lin(0.6, 1, settle)));
  const land = t - b.share - 0.3;
  const { mouth } = pepperMill(ctx, x, y, h, { angle: 0.12 * shaking * Math.cos((t - b.learn) * 3.2) + 0.02 * ring(land, 4, 6), turn: settle < 1 ? t * 11 : 0.5 + 0.1 * Math.sin(t * 0.7), lamp: settle > 0.5 ? [x - 0.4 * h, y - 1.6 * h] : [900, 700] });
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
  const [px, foot] = S.pt(0, 0.7, -0.07);
  const size = (1.2 * S.k(-0.07)) / 1132;
  const py = foot - 14 * size;
  const swing = (t < fixed ? 0.03 * Math.sin(t * 5) : 0.028 * Math.exp(-1.2 * (t - fixed)) * Math.sin(7 * (t - fixed)) + 0.007 * Math.sin(t * 1.3)) - 0.025;
  scaled(ctx, px + 1500 * (1 - arrive), py - 200 * (1 - arrive), size, (c) => {
    const paper = even([[-560, -58, 1], [560, -58, 1], [566, 160], [550, 334, 1], [380, 344], [-300, 338], [-552, 342, 1], [-562, 150]], 140, 0.4);
    form(c, paper.map(([x, y]) => [x + 20, y + 24]), rgba('#1d174c', 0.5));
    part(c, paper, SHEET, [-700, -500], { edge: 0.02, wrap: 0.6, dark: 0.35 });
    const lift = 16 * Math.sin(t * 1.7) + 6 * Math.sin(t * 3.9);
    part(c, even([[566, 236 - lift * 0.6, 1], [550 - lift * 0.5, 334 - lift * 0.4, 1], [448 - lift, 342, 1], [500 - lift, 280 - lift]], 40, 0.4), matter('#c9a884', '#fff0cc', '#7a5a86', '#ffffff'), [900, 900], { edge: 0.1 });
    type(c, 'WAITLIST', 0, 196, { size: 206, align: 'center', color: '#1b1a4a' }); // it is written on it from the beginning
    type(c, 'PINNED COMMENT', 0, 300, { size: 100, font: 'sans', weight: 700, sp: 2, align: 'center', color: '#8a4b2a', a: come(t, b.pinned - 0.06, 0.26) });
  }, swing + 0.4 * (1 - arrive));
  const push = s2(lin(fixed - 0.5, fixed, t));
  const leaves = s2(lin(fixed + 0.25, fixed + 0.9, t));
  if (push <= 0) return;
  const deep = 46 * (1 - s2(lin(fixed - 0.16, fixed, t))) * size;
  const pin = py - 16 * size;
  needle(ctx, px + deep + 700 * (1 - push), pin - deep * 0.9 - 300 * (1 - push), 30 * size); // your finger brings it along
  if (leaves < 1) handS(ctx, px + 156 * size + deep + 700 * (1 - push) + 760 * leaves, pin - 62 * size - deep - 300 * (1 - push) - 420 * leaves, 1.3, { who: YOURS, pose: 'point', angle: 0.42, flip: true, lamp: [500, 0], arm: 700, armR: [34, 62] });
}

const FEATHERS = matter('#7a4f5e', '#ffcf9a', '#3a2458', '#fff0cc');
const BELLY = matter('#e6c9b8', '#fff6e2', '#9a7a9c', '#ffffff');
/** A sparrow on the table. x, y = its feet, w = its length in px, peck 0..1 = its beak is on the cloth, look −1 | 1 = where it looks */
function sparrow(ctx, x, y, w, { peck = 0, look = 1, up = 0, lamp, shade = true }) {
  if (shade) form(ctx, oval([x, y], 0.34 * w, 0.06 * w), rgba('#6a4a80', 0.5 * (1 - up)));
  scaled(ctx, x, y - 0.35 * w * up, w / 100, (c) => {
    const at = [((lamp[0] - x) * 100) / w * look, ((lamp[1] - y) * 100) / w];
    for (const fx of [-4, 7]) form(c, capsule([fx, 0], [fx - 1, -16], 1.3), '#a8653a');
    c.translate(0, -18);
    c.rotate(0.62 * peck);
    part(c, even([[-62, -22, 1], [-30, -24], [-24, -8], [-56, -10, 1]], 30, 0.4), FEATHERS, at, { edge: 0.06 });
    part(c, even([[-34, -14], [-20, -34], [6, -40], [30, -30], [32, -8], [12, 6], [-16, 4]], 50), BELLY, at, { edge: 0.05 });
    part(c, even([[-38, -16], [-20, -36], [6, -40], [12, -22], [-6, -8]], 40), FEATHERS, at, { edge: 0.08 });
    form(c, [[44, -52], [59, -46], [44, -41]], '#e39a35');
    part(c, oval([30, -46], 18, 17), FEATHERS, at, { edge: 0.08 });
    form(c, oval([36, -50], 2.8), '#1b1a4a');
  }, 0, look < 0);
}
/** While the last picture rests, two sparrows come down: one hops beside your plate and pecks crumbs, one sits on the card and looks about */
function sparrows(ctx, T, t, b) {
  const start = b.comment + 3.6;
  const down = (late) => { const u = lin(start + late - 1, start + late, t); return 1 - (1 - u) ** 2; };
  const [one, two] = [down(0), down(2.4)];
  if (one > 0) {
    const beat = Math.max(0, t - start) / 1.2;
    const [n, share] = [Math.floor(beat), beat % 1];
    const place = (k) => [0.42 + 0.13 * Math.sin(k * 2.3), 0.46 + 0.07 * Math.sin(k * 1.7)]; // where it sits between two hops
    const [a, c] = [place(n), place(n + 1)];
    const hop = one < 1 ? 0 : lin(0.78, 1, share);
    const [x, y] = T.spot(mix(a[0], c[0], hop), mix(a[1], c[1], hop));
    const peck = one < 1 || share > 0.74 ? 0 : Math.max(0, Math.sin(share * 4.05 * Math.PI));
    sparrow(ctx, x - 300 * (1 - one), y - 260 * (1 - one), 0.21 * T.k(0.42), { peck, look: c[1] > a[1] ? -1 : 1, up: 0.8 * Math.sin(Math.PI * hop), lamp: T.lamp });
  }
  if (two > 0) {
    const [x, y] = T.spot(NEAR.card, 0.16);
    const k = T.k(NEAR.card);
    const turns = Math.floor((t - start) / 1.7) % 3 === 1 ? -1 : 1;
    sparrow(ctx, x + 340 * (1 - two), y - 0.335 * k - 300 * (1 - two), 0.21 * k, { peck: 0.16 * Math.max(0, Math.sin(t * 2.6)), look: two < 1 ? -1 : turns, lamp: T.lamp, shade: false });
  }
}

/** The one picture of this group */
function morning(ctx, t, s) {
  const b = beats(s);
  const S = cameraAt(t, b);
  const T = street(ctx, S, t, b);
  yourCard(ctx, T, t, b);
  sparrows(ctx, T, t, b);
  corner(ctx, T, t, b);
  mill(ctx, T, t, b);
  pinnedNote(ctx, S, t, b);
}

const ONTO = 1.1; // seconds
/** 10.31 to 10.32: the light of his open hands runs together, that is the sun at the end of the street */
export const ontoTheStreet = (next) => ({
  k: 'fn', lead: 0, dur: ONTO,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0 || u >= 1) { (u <= 0 ? before : after)(ctx); return; }
    // both pictures rest while we fly: the giant as he stands, the street as it is when we arrive
    const there = next.a + ONTO;
    const street = art('s10 street first', W, H, (c) => morning(c, there, next.s), 1.15);
    const hands = openHands(s);
    const b = beats(next.s);
    const sun = sunAt(there, b, cameraAt(there, b));
    const gather = s2(lin(0, 0.4, u));
    flight(ctx, u, (c) => {
      c.drawImage(hands, 0, 0, W, H);
      if (gather > 0) for (const side of [-1, 1]) {
        const [from, y0] = palmSpot(side);
        const [x, y] = [mix(from, 960, gather), mix(y0, 520, gather)];
        const bright = lin(0, 0.12, u);
        halo(c, x, y, 420, P.c1, bright, { grain: 0.4 });
        halo(c, x, y, 190, '#fffdf0', bright, { grain: 0.3 });
      }
    }, (c) => c.drawImage(street, 0, 0, W, H), {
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
