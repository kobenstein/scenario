// 2.19, 2.20 · You kick a pebble against the foot of the tower. It bounces off, and up there nobody stirs. The pebble rolls on along the cyan row, which has been burning for ten years: high grass stands between its lamps, and a bird has built its nest on one of them.
// Metres: x to the right, z away from us, y up. The lens starts just above the concrete at [0, 0.17, 0]. The tower stands on the right, the cyan row runs to the left at z = ROW. 2.21 and 2.22 (s2_watchers) happen in the same place, behind the grass.
import { art, blob, circlePts, clamp, form, glide, H, halo, limb, lin, memo, mix, mixHex, P, prng, rgba, s2, sh, W, xo } from '../../../../bausatz/index.mjs';
import { eye, outline, together } from './eye.mjs';
import { smooth, timesOf } from './passage.mjs';
import { CAST } from './people.mjs';
import { juneFirst, lensAtTheLever } from './s2_bulbs.mjs';
import { horizon, skyOver } from './s2_row.mjs';
import { firm } from './s3_teile.mjs';

const TURN = 2 * Math.PI;
/** Where the cyan lamps stand (z), and x of lamp number i */
export const ROW = 2.6;
export const lampX = (i) => -1.75 - 1.65 * i;
/** x where the high grass parts */
const PARTS = -4.35;

/** When what happens in 2.19 to 2.23 */
export function pebblePlan(s) {
  const [angry, ten, all, look, nine] = [timesOf(s, '2.19', '2.20'), timesOf(s, '2.20', '2.21'), timesOf(s, '2.21', '2.22'), timesOf(s, '2.22', '2.23'), timesOf(s, '2.23', '2.24')];
  const kick = angry.w('angry') - 0.03;
  const hit = kick + 0.34;
  return {
    a: angry.a, kick, hit, roll: hit + 0.72, stop: ten.b - 0.12, part: ten.w('part'), ten: ten.w('ten'), years: ten.w('years'), rowEnd: ten.b,
    crowd: all.a, waiting: all.w('waiting'), well: look.a, turn: look.w('this'),
    nine: nine.a, days: nine.w('days'), after: nine.w('after'), came: nine.w('came'), trial: nine.w('the trial'), stopped: nine.w('stopped'), end: nine.b,
  };
}

// ── the camera of 2.19 to 2.23 ──
/** Where the closed runway lies, seen from the place where the camera ends (radians to the right) */
export const CLOSED = 1.2;
/** First it looks up along the tower, then it follows the pebble past your legs, then it rises above the grass, and at last it turns with all heads to the right. The keys: x, y, z, yaw, pitch, height of the optical middle on the screen, focal length */
export function lensOfPebble(t, p) {
  const [x, y, z, yaw, pitch, cy, f] = glide(t, [
    [p.a - 1.2, [-0.05, 0.6, -0.3, 0, 0.4, 372, 1000]], [p.a - 0.3, [-0.05, 0.6, -0.3, 0, 0.4, 372, 1000]], [p.a + 0.42, [0, 0.17, 0, 0, 0.419, 370, 1000]], [p.hit + 0.3, [0.05, 0.175, 0, 0, 0.415, 372, 1000]],
    [p.roll + 0.72, [-1.3, 0.28, -0.24, -0.16, 0.16, 470, 1000]], [p.part + 0.2, [-1.95, 0.28, 0.3, -0.14, 0.11, 560, 1000]], [p.stop - 0.15, [-3.42, 0.33, 0.42, -0.12, 0.08, 570, 1000]],
    [p.stop + 0.95, [-4.2, 1.42, -0.42, -0.05, 0, 530, 1180]], [p.turn + 0.02, [-4.24, 1.5, -0.34, 0.01, 0, 530, 1225]],
    [p.turn + 1.75, [-3.42, 1.24, 0.74, 0.94, 0.1, 590, 1100]], [p.trial, [-3.4, 1.14, 0.76, 0.945, 0.112, 594, 1100]], [p.stopped + 0.35, [-3.3, 0.94, 0.84, 0.95, 0.142, 600, 1100]], [p.end + 1.5, [-3.22, 0.92, 0.88, 0.95, 0.145, 600, 1115]],
  ]);
  return eye({ at: [x, y, z], yaw, pitch, f, cy });
}

// ── the pebble ──
const R = 0.04; // its radius in metres
const LIES = [-0.24, 0.84];
const TOWER = { at: [3.95, 8.1], size: 0.098 };
const STRUCK = [2.62, 0.52, 6.2]; // where it hits the wall
const HOPS = [[[1.7, 4.75], 0.29, 0.5], [[0.98, 3.55], 0.25, 0.24], [[0.5, 2.75], 0.18, 0.08]]; // where it touches the ground, how long it is in the air, how high
const STOPS = [-3.62, 1.72];
const FLASK = [-3.8, 1.86];

/** Where the pebble is: at = [x, y, z], turn = how far it has rolled (radians), fast 0..1 */
export function pebbleAt(t, p) {
  if (t <= p.kick) return { at: [LIES[0], R, LIES[1]], turn: 0.4, fast: 0 };
  if (t < p.hit) {
    const u = lin(p.kick, p.hit, t);
    const share = 1 - (1 - u) ** 1.15;
    return { at: [mix(LIES[0], STRUCK[0], share), mix(R, STRUCK[1], share) + 0.62 * share * (1 - share), mix(LIES[1], STRUCK[2], share)], turn: 0.4 + 9 * share, fast: 1 };
  }
  let [from, start, high] = [[STRUCK[0], STRUCK[2]], p.hit, STRUCK[1]];
  let turn = 9.4;
  for (const [to, dur, up] of HOPS) {
    const u = (t - start) / dur;
    if (u < 1) return { at: [mix(from[0], to[0], u), R + high * (1 - u) + (high ? 0.1 : 4 * up) * u * (1 - u), mix(from[1], to[1], u)], turn: turn - 6 * u, fast: 0.6 };
    [from, start, high] = [to, start + dur, 0];
    turn -= 6;
  }
  const u = 1 - (1 - lin(start, p.stop, t)) ** 1.55;
  const bend = [-0.9, 1.5];
  const at = [0, 1].map((i) => (1 - u) ** 2 * from[i] + 2 * u * (1 - u) * bend[i] + u * u * STOPS[i]);
  return { at: [at[0], R, at[1]], turn: turn - 34 * u, fast: 0.3 * (1 - u) };
}
/** Its outline: longer than high, with corners, so that one sees it tumble. And the white vein that runs through it */
const STONE = [[-1.08, 0.1], [-0.86, -0.46], [-0.3, -0.72], [0.34, -0.62], [0.92, -0.34, 1], [1.12, 0.16], [0.7, 0.6], [0.02, 0.7, 1], [-0.72, 0.56]];
const VEIN = [[-0.52, -0.6], [-0.3, -0.1], [0.12, 0.2], [0.3, 0.64]];
/** The pebble with its shadow. cyan 0..1 = light of the lamps on it */
function pebble(ctx, see, { at, turn }, cyan = 0) {
  const [x, y, k] = see(at);
  const r = Math.max(6, R * k);
  const near = clamp(1 - (at[1] - R) / 0.5);
  const [gx, gy] = see([at[0], 0, at[2]]);
  const [tx, ty] = see([at[0] + 0.05 * (1 - cyan), 0, at[2] - 0.13 * cyan - 0.01]); // beside the lamps its shadow falls towards us
  form(ctx, limb([[gx, gy + 0.05 * r], [tx, ty + 0.05 * r]], [r * 0.3, r * (0.34 + 0.2 * cyan)], 8).map(([px, py]) => [gx + (px - gx) * 2.4, py]), rgba('#0b0c38', 0.35 + 0.4 * near));
  const [c, s] = [Math.cos(turn), Math.sin(turn)];
  const put = ([a, b, hard = 0]) => [x + r * (a * c - b * s), y + r * (a * s + b * c), hard];
  form(ctx, (q) => blob(q, STONE.map(put), { k: 0.42 }), '#8f86bd',
    r > 12 && ((q) => form(q, limb(VEIN.map((point) => put(point).slice(0, 2)), [0.05 * r, 0.12 * r, 0.09 * r, 0.05 * r], 16), '#e9e0f4')),
    sh(x + 0.1 * r, y + r, x - 0.1 * r, y - 0.3 * r, '#2b2769', 0.95), sh(x + 0.8 * r, y - 0.9 * r, x - 0.1 * r, y + 0.1 * r, mixHex('#ffcfae', P.c1, Math.round(cyan * 8) / 8), 0.95));
}

// ── the grass and the lamps ──
const [GW, GH] = [900, 640];
const TONES = { back: ['#1b1d62', '#3b3f96', '#a78fd0'], cyan: ['#0c2c62', '#1c6b9e', '#b4f4ff'], front: ['#090c34', '#141a55', '#4a57bd'] };
/** High grass, 900 wide and 640 high for one metre and a quarter, blade beside blade with ears. n = which, kind: back (evening light), cyan (beside a lamp), front (dark in front of the light) */
const tallGrass = (n, kind) => art(`tall grass ${n} ${kind}`, GW, GH, (c) => {
  const random = prng(700 + 53 * n);
  const [dark, body, tip] = TONES[kind];
  const many = kind === 'front' ? 34 : 84;
  for (let i = 0; i < many; i++) {
    const [at, high, bend, thick, ear, pick] = [random(), random(), random() - 0.45, random(), random(), random()];
    const behind = i < many * 0.45;
    const foot = 60 + (GW - 120) * at;
    const middle = 1 - Math.abs(2 * at - 1) ** 3; // lower at both ends, so that one clump grows into the next
    const tall = ((behind ? 330 : 230) + (behind ? 270 : 250) * high) * mix(0.55, 1, middle);
    const lean = 190 * bend * (tall / 560);
    const top = [foot + lean, GH - tall];
    const wide = 6 + 5 * thick;
    const line = limb([[foot, GH + 6], [foot + 0.12 * lean, GH - 0.42 * tall], [foot + 0.45 * lean, GH - 0.78 * tall], top], [wide * 0.8, wide, wide * 0.62, 0.8], 26);
    form(c, line, behind ? mixHex(body, dark, 0.55) : mixHex(body, dark, 0.35 * pick), sh(0, GH, 0, GH - 250, dark, 0.92), sh(top[0], top[1] - 10, foot + 0.4 * lean, GH - 0.6 * tall, tip, behind ? 0.6 : 0.85, 1.5));
    if (ear > 0.76) form(c, limb([[top[0] - 0.05 * lean, top[1] + 46], [top[0], top[1] + 6], [top[0] + 0.12 * lean, top[1] - 34]], [3, 9, 1], 12), mixHex(body, tip, 0.5), sh(top[0] + 12, 0, top[0] - 6, 0, tip, 0.7));
  }
}, 1);
/** One clump of it at [x, y, z] (y = height of the ground), size = metres from the root to the highest tips, flip = the other way round, lean = how far it is pushed aside (radians) */
export function clump(ctx, see, t, [x, y, z], size, n, kind, { flip = false, gust = 1, a = 1, lean = 0 } = {}) {
  const [sx, sy, k, deep] = see([x, y, z]);
  const h = size * k;
  const w = (h * GW) / GH;
  const there = a * clamp((deep - 0.3) / 0.4);
  if (there <= 0 || sx + w + h < -80 || sx - w - h > W + 80 || sy - h > H + 40) return;
  ctx.save();
  ctx.globalAlpha *= there;
  ctx.translate(sx, sy + 0.02 * k);
  if (lean) ctx.transform(1, 0, -Math.sin(lean), Math.cos(lean), 0, 0); // every blade goes down round its own foot, and all the feet stay where they are
  ctx.transform(flip ? -1 : 1, 0, 0.05 * gust * Math.sin(1.6 * t + 0.9 * x + z) + 0.03 * gust * Math.sin(3.7 * t + 2 * x), 1, 0, 0);
  ctx.drawImage(tallGrass(n, kind), -w / 2, -h, w, h * 1.01);
  ctx.restore();
}

const LW = 420;
/** A lamp of the cyan row from close by, 700 px for a metre, its foot at (210, 640). grown: 0 bare, 1 bindweed climbs up on it, 2 a bird has built its nest on it */
const edgeLamp = (grown) => art(`old lamp of the machines ${grown}`, LW, 660, (c) => {
  c.translate(LW / 2, 640);
  const metal = (left, top, wide, high, r, base = '#3a3f9a') => form(c, (q) => q.roundRect(left, top, wide, high, r), base, sh(left - 6, 0, left + 0.7 * wide, 0, '#10134c', 0.9), sh(left + wide + 4, 0, left + 0.6 * wide, 0, '#a5e9ff', 0.55), sh(0, top - 6, 0, top + 0.6 * high, P.c1, 0.75));
  metal(-92, -34, 184, 40, 12);
  metal(-46, -176, 92, 152, 10);
  metal(-84, -212, 168, 44, 14);
  // the glass: a tall dome with ribs, the light sits in its middle
  const dome = (q) => { q.moveTo(-78, -210); q.lineTo(-78, -330); q.bezierCurveTo(-78, -446, 78, -446, 78, -330); q.lineTo(78, -210); q.closePath(); };
  halo(c, 0, -310, 190, P.c1, 0.7, { grain: 0.2 });
  form(c, dome, P.c1, sh(-84, 0, -8, 0, P.c3, 0.75), sh(84, 0, 20, 0, P.c2, 0.6), sh(0, -206, 0, -262, P.c3, 0.6), (q) => {
    halo(q, 0, -318, 112, '#ffffff', 1, { grain: 0.1 });
    for (let i = 0; i < 6; i++) form(q, limb([[-80, -232 - 28 * i], [0, -222 - 28 * i], [80, -232 - 28 * i]], [2.6, 3.4, 2.6], 14), rgba('#ffffff', 0.55));
  });
  for (const x of [-46, 46]) form(c, limb([[x, -210], [x * 1.02, -330], [x * 0.62, -404], [0, -424]], [5, 5, 5, 5], 20), '#262b7e', sh(x - 6, 0, x + 6, 0, '#0f1246', 0.8));
  metal(-26, -440, 52, 26, 10);
  if (grown === 1) { // bindweed
    const vine = Array.from({ length: 40 }, (_, i) => {
      const a = i * 0.42;
      const up = -8 - 10.2 * i;
      const r = up > -176 ? 52 : up > -212 ? 88 : 84 * Math.sqrt(Math.max(0.1, 1 - Math.max(0, (-up - 330) / 110) ** 2));
      return [r * Math.sin(a), up, Math.cos(a)];
    });
    for (let i = 0; i < vine.length - 1; i++) if (vine[i][2] > -0.25) form(c, limb([vine[i].slice(0, 2), vine[i + 1].slice(0, 2)], [4.2, 4.2], 4), '#2f8f86', sh(0, vine[i][1] + 8, 0, vine[i][1] - 8, '#0f3f5a', 0.7));
    vine.forEach(([x, y, front], i) => {
      if (i % 3 || front < -0.1) return;
      const side = i % 2 ? 1 : -1;
      form(c, (q) => blob(q, [[x, y, 1], [x + side * 16, y - 20], [x + side * 44, y - 16, 1], [x + side * 22, y + 8]], { k: 0.5 }), '#3fae96', sh(x, y, x + side * 34, y - 10, '#155a66', 0.75), sh(x + side * 44, y - 24, x + side * 14, y - 6, '#c9fff0', 0.7));
    });
    for (const [x, y] of [[-70, -150], [66, -262]]) form(c, (q) => blob(q, [[x, y + 20, 1], [x - 11, y - 6], [x, y - 32, 1], [x + 11, y - 6]], { k: 0.5 }), '#e9e2ff', sh(x - 12, 0, x + 6, 0, '#7f78cc', 0.8)); // two flowers, closed for the night
  }
  if (grown === 2) { // the nest, and the bird asleep in it
    form(c, (q) => blob(q, [[-62, -500], [-26, -548], [28, -556], [70, -520], [104, -506, 1], [72, -482], [40, -458], [-40, -458]], { k: 0.5 }), '#6a5fb0', sh(-70, -470, 10, -500, '#1f1c5e', 0.85), sh(40, -560, 10, -500, '#ffc7a4', 0.8), sh(0, -444, 0, -486, P.c1, 0.75));
    form(c, (q) => blob(q, [[-58, -506, 1], [-104, -526, 1], [-96, -508], [-108, -500, 1], [-52, -480, 1]], { k: 0.3 }), '#3d3a8c');
    form(c, limb([[-34, -512], [6, -494], [44, -500]], [3, 9, 2], 14), rgba('#24256c', 0.9)); // its wing
    form(c, limb([[60, -520], [68, -516], [76, -519]], [1.6, 2.2, 1.6], 8), '#171650'); // its closed eye
    const random = prng(41);
    for (let i = 0; i < 46; i++) {
      const [a, b, bend] = [random(), random(), random() - 0.5];
      const [x, y] = [-96 + 192 * a, -470 + 36 * b - 14 * (2 * a - 1) ** 2];
      form(c, limb([[x - 34, y + 16 * bend], [x, y + 5], [x + 34, y - 16 * bend]], [1.4, 4.4, 1.2], 8), i % 3 ? '#7a567a' : '#3a2a68', sh(0, y + 14, 0, y - 6, P.c1, 0.6 * b), sh(0, y - 12, 0, y + 4, '#ffc79a', i % 4 ? 0.2 : 0.8));
    }
  }
}, 1);
const GROWN = [1, 0, 2, 1, 0, 1, 0, 1];

/** Moths around a lamp: [x, y, k] of its foot on the screen */
function moths(ctx, t, x, y, k, seed) {
  for (let j = 0; j < 4; j++) {
    const phase = 1.9 * seed + 1.7 * j;
    const at = (time) => [x + k * (0.24 + 0.09 * j) * Math.sin(1.3 * time + phase + 0.8 * Math.sin(0.9 * time + j)), y - k * (0.5 + 0.2 * Math.cos(1.05 * time + 2 * phase) + 0.05 * Math.sin(4.1 * time + phase))];
    const [mx, my] = at(t);
    const size = 0.016 * k;
    const flap = 0.35 + 0.65 * Math.abs(Math.sin(9 * t + phase));
    for (const side of [-1, 1]) form(ctx, (c) => blob(c, [[mx, my + 0.3 * size, 1], [mx + side * size * 1.5 * flap, my - size, 1], [mx + side * size * 1.25 * flap, my + 0.5 * size]], { k: 0.5 }), rgba('#e4fbff', 0.92));
  }
}

/** The lamps number `from` … `to` with the light around them. front(i) draws what stands in front of lamp i */
export function cyanLamps(ctx, see, t, { from = 0, to = 8, lit = 1, front = null } = {}) {
  for (let i = to; i >= from; i--) {
    const [x, y, k, deep] = see([lampX(i), 0, ROW]);
    if (deep < 0.4 || x < -1.6 * k || x > W + 1.6 * k) continue;
    const beat = lit * (1 + 0.03 * Math.sin(2.1 * t + i));
    halo(ctx, x, y + 0.02 * k, 1.5 * k, P.c2, 0.5 * beat, { flat: clamp(see.at[1] / deep, 0.14, 0.6), grain: 0.3 }); // on the ground
    halo(ctx, x, y - 0.42 * k, 1.05 * k, P.c2, 0.62 * beat, { grain: 0.3 });
    const s = k / 700;
    ctx.drawImage(edgeLamp(GROWN[i % GROWN.length]), x - (LW / 2) * s, y - 640 * s, LW * s, 660 * s);
    halo(ctx, x, y - 0.44 * k, 0.42 * k, '#c9f6ff', 0.55 * beat, { grain: 0.1 });
    front?.(i);
    moths(ctx, t, x, y, k, i);
  }
}

/** The concrete down to our feet, with its joints and the worn white line along the row */
export function concrete(ctx, see) {
  const line = horizon(see);
  form(ctx, (c) => c.rect(-60, line, W + 120, H + 60 - line), '#2b2a78', sh(0, line - 2, 0, line + 60, '#a0679c', 0.85), sh(0, line, 0, line + 330, '#4c4294', 0.75), sh(0, H + 60, 0, line + 160, '#12134e', 0.9));
  const seam = (a, b, wide) => {
    const [p, q] = [see(a), see(b)];
    if (p[3] < 0.2 || q[3] < 0.2) return;
    form(ctx, limb([p.slice(0, 2), q.slice(0, 2)], [Math.max(0.7, wide * p[2]), Math.max(0.7, wide * q[2])], 4), rgba('#12134e', 0.75));
  };
  for (const z of [1.18, 2.1, 3.3, 5, 7.6, 12]) seam([-0.9, 0, z], [14, 0, z], 0.006);
  for (const x of [-0.45, 0.95, 2.35, 3.75, 5.15]) seam([x, 0, 0.4], [x, 0, 16], 0.006);
  if (see.at[0] < -0.4) for (let i = 0; i < 12; i++) { // old paint
    const [x0, x1] = [-1 - 1.1 * i, -1.98 - 1.1 * i];
    const strip = [[x0, 1.96], [x1, 1.96], [x1 + 0.05 * Math.sin(5 * i), 2.06], [x0 - 0.04 * Math.sin(3 * i), 2.06]].map(([x, z]) => see([x, 0, z]));
    if (strip.every((point) => point[3] > 0.2)) form(ctx, strip.map((point) => point.slice(0, 2)), rgba('#cfd9ff', 0.34));
  }
}

/** Everything that grows left of the concrete, from the back to the front, with the lamps in it. open 0..1 = the high grass parts and lies down to both sides, people(ctx, see) is drawn behind it */
export function meadowOfLamps(ctx, see, t, { people = null, open = 0 } = {}) {
  const line = horizon(see);
  const near = [-26, -16, -10, -6, -3, -1.7].map((x) => see([x, 0.02, 2.05]));
  const bank = firm([...near, see([-1.2, 0.02, 2.2]), see([-2.6, 0.05, 14]), see([-60, 0.05, 60])].filter((point) => point[3] > 0.1).map((point) => point.slice(0, 2)));
  if (bank.length > 3) form(ctx, bank, '#17195a', sh(0, line, 0, line + 90, '#4a3f8c', 0.7));
  people?.(ctx, see);
  const aside = (x) => {
    const share = s2(clamp(1.7 * open - Math.abs(x - PARTS) / 4.2));
    return { lean: (x < PARTS ? -1 : 1) * 1.02 * share, low: 1 - 0.5 * share };
  };
  const row = (z, step, size, kind, from, to, seed) => {
    const count = Math.ceil((from - to) / step);
    for (let i = 0; i < count; i++) {
      const x = from - step * (i + 0.3 * Math.sin(12.9 * i + seed));
      const { lean, low } = kind === 'front' ? { lean: 0, low: 1 } : aside(x); // only the high grass has to make room
      clump(ctx, see, t, [x, 0, z + 0.12 * Math.sin(7.1 * i + seed)], size * low * (0.9 + 0.16 * Math.sin(5.3 * i + 2 * seed)), Math.abs(i + seed) % 4, kind, { flip: (i + seed) % 2 === 0, lean });
    }
  };
  row(3.5, 0.72, 1.12, 'back', -1.35, -11, 2);
  row(2.98, 0.56, 1, 'back', -1.25, -10, 4);
  cyanLamps(ctx, see, t, {
    to: 7,
    front: (i) => {
      const x = lampX(i);
      const { lean, low } = aside(x);
      const small = mix(1, 0.6, 2 * (1 - low));
      clump(ctx, see, t, [x - 0.46, 0, ROW - 0.02], 0.78 * small, i % 4, 'cyan', { flip: i % 2 === 0, lean: 0.4 * lean });
      clump(ctx, see, t, [x + 0.48, 0, ROW + 0.02], 0.72 * small, (i + 2) % 4, 'cyan', { flip: i % 2 === 1, lean: 0.4 * lean });
      clump(ctx, see, t, [x + 0.82, 0, ROW + 0.08], 0.66 * small, (i + 3) % 4, 'cyan', { lean: 0.4 * lean });
      clump(ctx, see, t, [x + 0.05, 0, ROW - 0.14], 0.3, (i + 1) % 4, 'front', { flip: i % 2 === 0 });
    },
  });
  row(2.22, 0.34, 0.24, 'front', -1.1, -10, 6);
}

/** A thermos flask and its cup, somebody has put them down beside the row. [x, z] of its foot */
function flask(ctx, see, t, [x, z]) {
  const [sx, sy, k, deep] = see([x, 0, z]);
  if (deep < 0.3 || sx < -300 || sx > W + 300) return;
  const u = k / 1000;
  ctx.save();
  ctx.translate(sx, sy);
  ctx.scale(u, u);
  const cup = -150;
  form(ctx, (c) => blob(c, [[-62, 4, 1], [68, 4, 1], [76, 60], [90, 150], [-90, 150], [-74, 60]], { k: 0.4 }), rgba('#0b0c38', 0.6));
  form(ctx, (c) => c.ellipse(cup, 16, 60, 14, 0, 0, TURN), rgba('#0b0c38', 0.6));
  form(ctx, (c) => c.roundRect(-58, -300, 116, 304, 20), '#7a6cc0', sh(-64, 0, 20, 0, '#2d2870', 0.9), sh(64, 0, 22, 0, P.c1, 0.9), sh(0, 8, 0, -120, '#2d2870', 0.6));
  form(ctx, (c) => c.rect(-58, -96, 116, 16), '#d9d3f4', sh(-58, 0, 10, 0, '#4a4494', 0.9));
  form(ctx, (c) => c.roundRect(-48, -346, 96, 56, [16, 16, 4, 4]), '#c9c4ec', sh(-52, 0, 20, 0, '#4a4494', 0.95), sh(52, 0, 22, 0, P.c0, 0.9));
  form(ctx, (c) => { c.moveTo(cup - 46, -78); c.lineTo(cup + 46, -78); c.lineTo(cup + 36, 2); c.quadraticCurveTo(cup, 12, cup - 36, 2); c.closePath(); }, '#c9c4ec', sh(cup - 50, 0, cup + 20, 0, '#4a4494', 0.95), sh(cup + 50, 0, cup + 18, 0, P.c0, 0.9));
  form(ctx, (c) => c.ellipse(cup, -78, 46, 9, 0, 0, TURN), '#5a3a5c', sh(cup - 40, 0, cup + 40, 0, '#ffb98a', 0.4));
  for (let i = 0; i < 2; i++) { // steam
    const up = (0.35 * t + 0.5 * i) % 1;
    const line = Array.from({ length: 7 }, (_, n) => [cup - 10 + 20 * i + (10 + 26 * (n / 6)) * Math.sin(2.2 * t + n * 0.9 + 2 * i), -86 - (n / 6) * 210 * (0.6 + 0.4 * up)]);
    form(ctx, limb(line, line.map((_, n) => 3 + 9 * (n / 6)), 24), rgba('#e9e4ff', 0.3));
  }
  ctx.restore();
}

// ── the tower, looked at from its foot ──
/** The tower of the film stands here in a small world of its own: its foot is widened as a short lens would show it from close by. aside = metres it has moved to the right */
function fromItsFoot(see, aside = 0) {
  const { at: [home, z], size } = TOWER;
  const x = home + aside;
  const wide = (up) => mix(2.75, 1, smooth(0, 40, up)) + 0.25 * smooth(0, 6, 6 - up);
  const own = ([a, up, b]) => {
    const [sx, sy, k, deep] = see([x + a * size * wide(up), up * size, z + b * size * wide(up)]);
    return [sx, sy, k * size, deep / size];
  };
  return Object.assign(own, { at: [(see.at[0] - x) / size, see.at[1] / size, (see.at[2] - z) / size], wide });
}
const STEM = [[0, 7.6], [5, 6.2], [14, 5.1], [26, 4.6], [34, 5], [39, 7.8], [42.8, 14.4], [44, 20.6]];
const GLASS = [[44, 20.2], [55.4, 25.4]];
const ROOF = [[55.4, 27], [56.7, 27.4], [58.2, 26], [60, 17], [61.2, 7], [61.8, 2.6]];
/** Radius of the stem at a height */
const stemAt = (height) => { const n = Math.max(0, STEM.findIndex(([h]) => h >= height) - 1); const [[h0, r0], [h1, r1]] = [STEM[n], STEM[n + 1]]; return mix(r0, r1, clamp((height - h0) / (h1 - h0))); };
/** knock = seconds since the pebble hit it (below 0: not yet): the blow climbs up the concrete as a line of light and dies half way. gone 0..1 = how far it has left the picture on the right: it goes a little faster than the camera makes it go, so that it is out before the grass rises */
function towerAbove(ctx, see, t, knock, gone = 0) {
  const own = fromItsFoot(see, 3.1 * gone);
  const towards = Math.atan2(own.at[2], own.at[0]);
  const ring = ([height, radius], count = 44) => Array.from({ length: count }, (_, i) => own([radius * Math.cos((i / count) * TURN), height, radius * Math.sin((i / count) * TURN)]));
  const body = (profile) => { const rings = profile.map((one) => ring(one)); return together(rings.slice(1).map((one, i) => outline([...rings[i], ...one]))); };
  const bow = ([height, radius], half = 1.45, count = 26) => Array.from({ length: count + 1 }, (_, i) => { const a = towards - half + (2 * half * i) / count; return own([radius * Math.cos(a), height, radius * Math.sin(a)]).slice(0, 2); });
  const side = (height, radius) => { const line = bow([height, radius], 1.5, 2); return line[0][0] < line[2][0] ? [line[0], line[2]] : [line[2], line[0]]; };
  const [footL, footR] = side(0, 7.6);
  const [neckL, neckR] = side(26, 4.6);
  const [left, right] = side(50, 23);
  const [floor, ceiling] = [own([0, 44, 0])[1], own([0, 55.4, 0])[1]];
  form(ctx, outline([own([-7, 0, -5]), own([7, 0, -5]), own([12, 0, -46]), own([-9, 0, -46])]), rgba('#0d0f42', 0.6)); // its shadow on the concrete, towards us
  // from below the roof stands behind the glass
  form(ctx, body(ROOF), '#4a4eb0', sh(left[0] - 20, 0, mix(left[0], right[0], 0.35), 0, '#f0a294', 0.85), sh(right[0] + 20, 0, mix(left[0], right[0], 0.4), 0, '#14174f', 0.95));
  // the stem: one light from the left, where the sky glows
  form(ctx, body(STEM), '#4d52b4',
    sh(footR[0] + 10, 0, mix(footL[0], footR[0], 0.28), 0, '#14174f', 1, 1.6),
    sh(footL[0] - 6, 0, mix(footL[0], footR[0], 0.3), 0, '#f0a294', 0.95, 1.9),
    sh(neckL[0] - 2, 0, mix(neckL[0], neckR[0], 0.5), 0, '#f0a294', 0.4),
    sh(0, footL[1] + 6, 0, mix(footL[1], neckL[1], 0.4), '#1b1e63', 0.75));
  for (let i = 1; i < 12; i++) { // the joints of the concrete
    const height = i * 3.1;
    const line = bow([height, stemAt(height)]);
    form(ctx, limb(line, line.map(() => 1.6), 30), rgba('#171a58', 0.55));
    const glow = knock < 0 || i < 3 ? 0 : clamp(1 - Math.abs(4 + knock * 30 - height) / 4.2) * clamp(1.15 - height / 25);
    if (glow > 0) form(ctx, limb(line, line.map(() => 2 + 3.5 * glow), 30), rgba('#ffe7c2', 0.85 * glow));
  }
  form(ctx, body(STEM.slice(4)), null, sh(0, floor - 60, 0, floor + 110, '#10134a', 0.9));
  // the cabin: warm light, and people who have not heard anything
  form(ctx, body(GLASS), '#3a2a76', sh(0, floor + 70, 0, ceiling - 10, '#ff9e4e', 0.95), sh(0, floor + 60, 0, mix(floor, ceiling, 0.55), '#ffdf9c', 0.8), sh(right[0], 0, mix(left[0], right[0], 0.4), 0, '#2a1f66', 0.7), (c) => {
    for (const [turn, high, flip] of [[-0.62, 1, 1], [-0.16, 1.05, -1], [0.3, 0.97, 1], [0.78, 1.02, -1]]) { // four of them, dark in front of their lamps
      const a = towards - turn * 1.2;
      const [px, py, pk] = own([21 * Math.cos(a), 45.4, 21 * Math.sin(a)]);
      const h = 8 * pk * high;
      const tone = '#221a5c';
      form(c, (q) => q.ellipse(px, py - 0.86 * h, 0.125 * h, 0.155 * h, 0, 0, TURN), tone);
      form(c, (q) => blob(q, [[px - 0.3 * h, py + 6, 1], [px - 0.27 * h, py - 0.5 * h], [px - 0.1 * h, py - 0.7 * h], [px + 0.1 * h, py - 0.7 * h], [px + 0.27 * h, py - 0.5 * h], [px + 0.3 * h, py + 6, 1]], { k: 0.5 }), tone, sh(px + flip * 0.32 * h, 0, px + flip * 0.1 * h, 0, '#ffcf8c', 0.7));
    }
  });
  halo(ctx, mix(left[0], right[0], 0.5), mix(floor, ceiling, 0.5), 0.95 * (right[0] - left[0]), '#ff9a4c', 0.4 * (1 - gone), { flat: 0.55, grain: 0.3 });
  for (let i = -5; i <= 5; i++) {
    const a = towards + i * 0.29;
    const [low, high] = [own([20.2 * Math.cos(a), 44, 20.2 * Math.sin(a)]), own([25.4 * Math.cos(a), 55.4, 25.4 * Math.sin(a)])];
    form(ctx, limb([low.slice(0, 2), high.slice(0, 2)], [2.6, 3.2], 4), '#3c3a94');
  }
  const rim = bow([44.2, 20.9], 1.5, 30);
  form(ctx, limb(rim, rim.map(() => 5.5), 40), '#7f7fd8', sh(left[0], 0, mix(left[0], right[0], 0.4), 0, '#ffc4a8', 0.95), sh(right[0], 0, mix(left[0], right[0], 0.5), 0, '#1a1c60', 0.8));
}

/** The dust and the ring of light where the pebble hit the wall. since = seconds after it */
function struck(ctx, see, since) {
  const u = since / 0.55;
  if (u <= 0 || u >= 1) return;
  const [x, y, k] = see(STRUCK);
  halo(ctx, x, y, 0.5 * k * (0.3 + u), '#fff1d2', 0.95 * (1 - u) ** 1.5, { grain: 0.1 });
  const random = prng(12);
  for (let i = 0; i < 12; i++) {
    const [a, far, size] = [random() * TURN, 0.12 + 0.3 * random(), 1.6 + 3.4 * random()];
    const out = xo(u) * far * k;
    form(ctx, circlePts(x + Math.cos(a) * out - 0.1 * out, y + Math.sin(a) * out * 0.8 + 60 * u * u, size * (1 - 0.6 * u), 8), rgba('#ded5f6', 0.9 * (1 - u)));
  }
}

// ── your legs, in px of the picture of 2.19 ──
const LEG = { hip: [214, -150], thigh: 560, shin: 545 };
const TROUSERS = ['#27317f', '#8c96ec', '#0f1348'];
/** The foot that kicks: ankle x, ankle y, how far the toe points up (radians). It swings back, strikes, follows through with a straight leg and comes down again */
const footOf = (t, p) => glide(t, [
  [p.kick - 0.9, [330, 930, 0]], [p.kick - 0.55, [330, 930, 0]], [p.kick - 0.17, [20, 770, -0.95]], [p.kick - 0.02, [470, 922, -0.12]], [p.kick + 0.06, [610, 884, 0.14]], [p.kick + 0.3, [842, 762, 0.56]], [p.kick + 0.42, [846, 758, 0.55]], [p.kick + 0.86, [430, 932, 0]], [p.kick + 3, [430, 932, 0]],
]);
/** The knee between hip and ankle, always bent forward */
function kneeOf([hx, hy], [ax, ay], a, b) {
  const [dx, dy] = [ax - hx, ay - hy];
  const long = Math.min(Math.hypot(dx, dy), (a + b) * 0.9995);
  const along = (a * a - b * b + long * long) / (2 * long);
  const out = Math.sqrt(Math.max(0, a * a - along * along));
  return [hx + (dx * along + dy * out) / long, hy + (dy * along - dx * out) / long];
}
/** A boot from the side, its ankle at (0, 0), its sole at y = 98, its toe on the right. dark 0..1 = in the shadow of the other leg */
function boot(c, dark = 0) {
  const tone = (hex) => mixHex(hex, '#0c0f3e', dark);
  const upper = (q) => blob(q, [[-66, -78, 1], [62, -84, 1], [70, -20], [112, 6], [196, 26], [238, 58], [240, 80, 1], [-86, 80, 1], [-92, 40], [-72, 4]], { k: 0.5 });
  form(c, (q) => blob(q, [[-92, 74, 1], [246, 74, 1], [252, 88], [236, 100], [56, 98, 1], [44, 92, 1], [10, 92, 1], [2, 100, 1], [-78, 100], [-96, 92]], { k: 0.4 }), tone('#e6d3c2'), sh(0, 106, 0, 80, tone('#5a4a88'), 0.9), sh(260, 0, 120, 0, tone('#fff4dc'), 0.7));
  form(c, upper, tone('#5a3f78'), sh(-100, 0, 60, 0, tone('#231a52'), 0.95), sh(0, 90, 0, 10, tone('#2a1f5c'), 0.7), sh(244, 6, 120, 70, tone('#ffb496'), 0.95), sh(78, -90, 10, -40, tone('#ffb496'), 0.55));
  form(c, limb([[-88, 46], [-40, 40], [-20, 78]], [2.4, 2.4, 2.4], 16), rgba('#1b1446', 0.8));
  form(c, limb([[150, 14], [140, 46], [152, 78]], [2.4, 2.4, 2.4], 16), rgba('#1b1446', 0.7));
  for (let i = 0; i < 4; i++) { // laces
    const [x, y] = [58 + 22 * i, -52 + 20 * i - (i === 3 ? 6 : 0)];
    form(c, limb([[x - 26, y + 15], [x + 12, y - 3]], [5.4, 5.4], 6), tone('#ffe9cb'), sh(x - 30, 0, x + 10, 0, tone('#8f7fc0'), 0.6));
  }
}
/** Trouser leg from the hip to the ankle */
function trouser(ctx, hip, knee, ankle, dark) {
  const tone = (hex) => mixHex(hex, '#0c0f3e', dark);
  const line = limb([hip, knee, [mix(knee[0], ankle[0], 0.96), mix(knee[1], ankle[1], 0.96)]], [128, 98, 82], 40);
  form(ctx, line, tone(TROUSERS[0]), sh(knee[0] - 150, knee[1], knee[0] + 20, knee[1], tone(TROUSERS[2]), 1), sh(knee[0] + 116, knee[1] - 40, knee[0] + 24, knee[1] + 10, tone('#e39ba6'), 0.9),
    sh(ankle[0], ankle[1] + 10, ankle[0], ankle[1] - 170, tone(TROUSERS[2]), 0.55), dark > 0 && sh(ankle[0] - 150, ankle[1] - 60, ankle[0] - 10, ankle[1] - 130, P.c2, 0.5));
}
/** Both legs and the lower half of the yellow coat. The coat goes on far above the picture, because the camera sees more of it when it follows the pebble */
function yourLegs(ctx, t, p) {
  const [ax, ay, up] = footOf(t, p);
  const swing = clamp((ax - 330) / 480, -0.7, 1);
  const hip = [LEG.hip[0] + 26 * swing, LEG.hip[1]];
  const knee = kneeOf(hip, [ax, ay], LEG.thigh, LEG.shin);
  const stand = [118, 918];
  const place = (x, y, angle, draw) => { ctx.save(); ctx.translate(x, y); ctx.rotate(-angle); draw(ctx); ctx.restore(); };
  for (const [x, y, a] of [[stand[0], 1014, 1], [ax, 1030, clamp(1 - (930 - ay) / 320)]]) { // shadows on the ground, towards us
    const wide = 250 * (0.75 + 0.25 * a);
    form(ctx, (c) => blob(c, [[x - 0.45 * wide, y - 8], [x + 0.95 * wide, y - 10], [x + 1.05 * wide, y + 16], [x + 0.7 * wide, y + 60], [x - 0.5 * wide, y + 60]], { k: 0.5 }), rgba('#0a0c38', 0.65 * a));
  }
  const other = [hip[0] - 80, hip[1]];
  trouser(ctx, other, kneeOf(other, stand, LEG.thigh, LEG.shin), stand, 0.45);
  place(...stand, 0, (c) => boot(c, 0.4));
  trouser(ctx, hip, knee, [ax, ay], 0);
  place(ax, ay, up, boot);
  // the yellow coat lies over the thigh: its front edge runs a finger's breadth ahead of the trouser leg, so the knee pushes it forward. The hem behind it follows a moment later
  const [coat, lit, dark] = CAST.you.coat;
  const ahead = clamp((footOf(t - 0.05, p)[0] - 330) / 516, -0.7, 1);
  const late = ahead > 0 ? ahead : 0.5 * ahead;
  const [dx, dy] = [(knee[0] - hip[0]) / LEG.thigh, (knee[1] - hip[1]) / LEG.thigh];
  const over = (share, more) => [mix(hip[0], knee[0], share) + dy * (mix(128, 98, share) + more), mix(hip[1], knee[1], share) - dx * (mix(128, 98, share) + more)];
  const front = over(1, 24);
  const corner = [front[0] + 4 + 10 * Math.max(0, swing), front[1] + 46, 1];
  const middle = [80 + 30 * late, 410 - 12 * late];
  const hem = [[-214, 372 - 10 * late, 1], [-60, 398 - 14 * late], middle, [mix(middle[0], corner[0], 0.52), mix(middle[1], corner[1], 0.52) + 6 + 20 * Math.max(0, late)], corner];
  form(ctx, (c) => blob(c, [[-128, -420, 1], [322 + 26 * swing, -420, 1], [338 + 26 * swing, -230], over(0.25, 22), over(0.62, 30), front, ...hem.toReversed(), [-196, 150], [-150, -80]], { k: 0.5 }), coat,
    sh(-220, 0, 130, 0, dark, 0.95), sh(60 * late, 420, 20 * late, 190, dark, 0.6), sh(front[0] + 20, 96, front[0] - 176 - 40 * late, 168, lit, 0.95));
  for (const [x, wide] of [[0.34, 0.75 * late], [0.62, 0.5 * late]]) if (wide > 0.05) { // folds run from the hip to where the knee pushes
    form(ctx, limb([[mix(-40, 350, x) + 40 * late, -150], [mix(-30, 400, x) + 150 * late * x, 110], [mix(-20, 450, x) + 290 * late * x, 330 - 34 * late]], [1, 7 * wide + 1, 1.4], 24), rgba(dark, 0.55 * Math.min(1, 1.6 * wide)));
  }
  form(ctx, limb([[196 + 26 * late, -420], [210 + 62 * late, -80], [214 + 118 * late, 150], [204 + 176 * late, 394 - 30 * late]], [2.6, 2.6, 2.6, 2.6], 28), rgba(dark, 0.75));
  form(ctx, limb(hem.map(([x, y]) => [x, y - 17]), hem.map(() => 2.2), 30), rgba(dark, 0.5));
}
/** Your legs stay where you stand when the camera goes on with the pebble */
function youStand(ctx, t, p, see) {
  const [x0, y0, k0] = lensOfPebble(p.hit, p)([LIES[0], 0, LIES[1]]);
  const [x, y, k, deep] = see([LIES[0], 0, LIES[1]]);
  if (deep < 0.2 || x > W + 900) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(k / k0, k / k0);
  ctx.translate(-x0, -y0);
  yourLegs(ctx, t, p);
  ctx.restore();
}

/** Streaks of cloud on the other side of the sky, as in skyOver(): [az, up, size, which] */
const MORE_CLOUDS = [[1.02, 0.42, 0.9, 1], [1.5, 0.3, 1.1, 2], [1.86, 0.44, 0.8, 0], [1.3, 0.12, 0.8, 2], [1.78, 0.1, 0.7, 1]];
/** Sky, ground, tower, lamps, pebble, your legs, as they are at time t. people, open as in meadowOfLamps() · height = of the sun in degrees · below 0..1 = light from the ground on the clouds · far(ctx, see) is drawn on the concrete behind the meadow */
export function placeOfPebble(ctx, t, s, { people = null, open = 0, height = -8.2, below = 0, far = null, see = lensOfPebble(t, pebblePlan(s)) } = {}) {
  const p = pebblePlan(s);
  skyOver(ctx, see, t, { height, drift: 40 + 12 * (t - p.a), cloudy: 0.9, below, more: MORE_CLOUDS });
  concrete(ctx, see);
  if (t < p.stop) towerAbove(ctx, see, t, t - p.hit, smooth(p.roll + 0.3, p.stop - 0.08, t));
  far?.(ctx, see);
  meadowOfLamps(ctx, see, t, { people, open });
  struck(ctx, see, t - p.hit);
  if (t > p.rowEnd + 0.9) return; // the pebble, the flask and your legs are below us now
  const stone = pebbleAt(t, p);
  if (stone.fast > 0.9) { // the line it draws through the air
    const line = Array.from({ length: 8 }, (_, i) => see(pebbleAt(Math.max(p.kick, t - 0.012 * (7 - i)), p).at));
    for (const [wide, a] of [[0.62, 0.16], [0.34, 0.2], [0.14, 0.35]]) form(ctx, limb(line.map((point) => point.slice(0, 2)), line.map((point, i) => Math.max(0.5, (wide * R * point[2] * i) / 7)), 24), rgba('#fff0d6', a));
  }
  const cyan = clamp((0.4 - see.at[0]) / 1.4);
  if (t > p.roll) flask(ctx, see, t, FLASK);
  pebble(ctx, see, stone, cyan);
  if (t < p.part) youStand(ctx, t, p, see);
  if (t > p.kick && t < p.kick + 0.3) { // grit from the ground
    const u = lin(p.kick, p.kick + 0.3, t);
    const random = prng(7);
    const [gx, gy] = see([LIES[0], 0, LIES[1]]);
    for (let i = 0; i < 16; i++) {
      const [a, far, size] = [random(), random(), 3 + 7 * random()];
      form(ctx, circlePts(gx + (60 + 300 * a) * xo(u), gy - 130 * far * Math.sin(Math.PI * Math.min(1, 0.2 + u)), size * (1 - 0.7 * u), 8), rgba('#cfc4ee', 0.8 * (1 - u)));
    }
  }
}

/** The high grass right in front of the lens, row behind row and blade beside blade, so dense that for a moment nothing else is there. Far rows first. z = metres we have to go to the row, step = metres from blade to blade */
const ROWS = [{ z: 2.3, step: 0.034 }, { z: 1.85, step: 0.036 }, { z: 1.45, step: 0.05 }, { z: 1.1, step: 0.085 }, { z: 0.8, step: 0.13 }, { z: 0.55, step: 0.17 }];
const HIGH = 2.05; // metres, as high as the blades are on the average
const BLADES = () => memo('high grass at the lens', () => {
  const random = prng(2191);
  return ROWS.flatMap(({ z, step }) => {
    const many = Math.ceil((2 * (0.95 * z + 0.25)) / step);
    return Array.from({ length: many }, (_, i) => ({
      x: (i - (many - 1) / 2) * step + 0.5 * step * (random() - 0.5), z: z + 0.16 * (random() - 0.5), high: HIGH + 0.7 * (random() - 0.5),
      wide: 0.021 + 0.011 * random(), lean: 0.55 * (random() - 0.5), light: random(), ear: random() > 0.84, phase: 7 * random(),
    })).sort((one, two) => two.z - one.z);
  });
});
const ALONG_IT = [[-0.35, 1], [0, 1], [0.22, 1], [0.44, 0.93], [0.64, 0.76], [0.82, 0.47], [0.94, 0.2], [1, 0.02]]; // share of its height, share of its width
/** The colour of a blade by its distance: near ones are dark, behind them hangs the light of the evening. far 0..1 */
const bladeTone = (far) => (far < 0.5 ? mixHex('#1c2270', '#474ab0', 2 * far) : mixHex('#474ab0', '#8a62b4', 2 * far - 1));
/** We sink into this grass and push it aside. eyes = metres over the ground, way = metres we have gone forward, line = height of the horizon in the picture */
function throughTheGrass(ctx, t, eyes, way, line) {
  for (const { z, x, high, wide, lean, light, ear, phase } of BLADES()) {
    const deep = z - way;
    if (deep < 0.12) continue; // by then it has been pushed out of the picture
    const k = 1100 / deep;
    const [tips, foot] = [0.95 * (1 - smooth(0.2, 1.3, deep)), 0.4 * (1 - smooth(0.12, 0.62, deep))]; // what stands in our way is bent to the side: first its tip, then all of it
    const sway = lean + 0.03 * Math.sin(2.1 * t + phase);
    const at = (share) => [W / 2 + k * (x + Math.sign(x) * (foot + tips * Math.max(0, share) ** 1.15) + sway * Math.max(0, share) ** 2.1), line + k * (eyes - high * share)];
    if (at(1)[1] > H + 60) continue;
    const half = k * wide * (ear ? 0.55 : 1);
    const spine = ALONG_IT.map(([share]) => at(share));
    const [low, high2] = [Math.min(...spine.map(([px]) => px)), Math.max(...spine.map(([px]) => px))];
    if (low > W + 60 + half || high2 < -60 - half) continue;
    const edge = (side) => spine.map(([px, py], i) => {
      const [[ax, ay], [bx, by]] = [spine[Math.max(0, i - 1)], spine[Math.min(spine.length - 1, i + 1)]];
      const long = Math.hypot(bx - ax, by - ay) || 1;
      const w = side * half * ALONG_IT[i][1];
      return [px - (w * (by - ay)) / long, py + (w * (bx - ax)) / long];
    });
    const far = Math.round(8 * lin(0.35, 2, deep)) / 8;
    const [[lx, ly], [mx, my]] = [at(0.2), at(0.46)]; // the piece of it that stands in the middle of the picture while the grass is closed
    const [, top] = at(1);
    const [, root] = at(-0.1);
    const [ax, ay] = [(half * (ly - my)) / Math.hypot(lx - mx, ly - my), (half * (mx - lx)) / Math.hypot(lx - mx, ly - my)]; // across the blade
    form(ctx, (c) => blob(c, [...edge(-1), ...edge(1).toReversed()], { k: 0.5 }), bladeTone(far),
      sh(mx + 1.1 * ax, my + 1.1 * ay, mx - 0.3 * ax, my - 0.3 * ay, '#0d1147', 0.75), light > 0.25 && sh(mx - 1.1 * ax, my - 1.1 * ay, mx - 0.02 * ax, my - 0.02 * ay, light > 0.6 ? '#ffb3a4' : '#8f97f0', 0.4 + 0.55 * light),
      sh(0, root, 0, mix(root, top, 0.42), '#10154f', 0.85), sh(0, top, 0, mix(top, root, 0.5), '#f09aa0', 0.45 * far));
    if (!ear) continue;
    const [[ex, ey], [tx, ty]] = [at(0.8), at(1.03)];
    form(ctx, limb([[ex, ey], [mix(ex, tx, 0.5), mix(ey, ty, 0.5)], [tx, ty]], [0.7 * half, 2.1 * half, 0.4 * half], 20), mixHex('#37266e', '#8a5aa6', far), sh(ex - 2 * half, mix(ey, ty, 0.5), ex + half, mix(ey, ty, 0.5), '#ffbda6', 0.85));
  }
}
const COVERED = 0.44; // now there is nothing but grass, and the place behind it is another one
/** 2.18 → 2.19: beside the lever the camera sinks to the ground, and the grass that has grown there closes in front of it. We push it aside with both hands, and behind it a pebble lies in front of your foot */
export const downToThePebble = {
  k: 'fn',
  lead: 0.3,
  dur: 1.08,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const eyes = mix(3.4, 0.36, s2(lin(0, 0.48, u)));
    const way = 2.62 * s2(lin(0.12, 0.98, u));
    const line = mix(620, 700, smooth(0.2, 0.6, u));
    if (u < COVERED) {
      const from = lensAtTheLever(t, s);
      const down = smooth(0, 0.62, u);
      juneFirst(ctx, t, s, { see: eye({ at: [from.at[0] + 0.1 * down, mix(from.at[1], 0.42, down), from.at[2] + 0.35 * down], yaw: from.yaw + 0.04 * down, pitch: from.pitch + 0.05 * down, f: from.f }), word: 1 - smooth(0.16, 0.36, u) }); // “no” is the last word, it stays until the grass comes up to it
      const inside = line + (1100 / (ROWS[0].z + 0.1 - way)) * (eyes - 0.5 * HIGH); // up to here one cannot look between the blades of the last row
      if (inside < H) form(ctx, (c) => c.rect(-60, inside, W + 120, H + 60 - inside), '#23256f', sh(0, H, 0, inside, '#0d1148', 0.9));
    } else after(ctx);
    throughTheGrass(ctx, t, eyes, way, line);
    return undefined;
  },
};
