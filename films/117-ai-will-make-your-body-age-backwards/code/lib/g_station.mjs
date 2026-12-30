// S.70 to the end: the stairs of a train station in the morning, the hand on the handle, the suitcase that goes up, and the quiet end picture.
import { clamp, dress, form, halo, LOOK, mix, personS, s2, scaled, STRIDE } from '../../../../bausatz/index.mjs';
import { aim, hand, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { hanging } from '../../../../bausatz/person-arms.mjs';
import { climber } from './g_climb.mjs';
import { giantSide, palmOf } from './g_side.mjs';
import { blendOf, blot, cloud, hills, lay, lineOf, motes, scenery, step, suitcase, TAU } from './g_kit.mjs';
import { body, fade, giantFront, rim, you } from './signs.mjs';

export const STAIRS = { x: 800, y: 900, tread: 106, rise: 58, count: 6 }; // the first edge, the floor, the steps up to the landing
const TALL = 440;
const CASE = 150; // height of the suitcase
/** Place of a foot on step n, 0 = the floor before the stairs */
const tread = (n, dx = 0) => [STAIRS.x + STAIRS.tread * (n - 0.42) + dx, STAIRS.y - STAIRS.rise * n];
const LANDING = STAIRS.y - STAIRS.rise * STAIRS.count;
const ARCH = { x: 1546, w: 290, top: 70 }; // the bright way out at the top
const COMMUTER = dress('indigo', 'tan', { hair: '#2a1a3c' });

/** The sky and the hills behind the station, warm 0..1 = the sun gets stronger */
function morning(ctx, t, warm) {
  scenery(ctx, 'station sky', (c) => {
    lay(c, 1660, 420, 1250, [[0, '#5f78c4'], [0.3, '#8f9ad8'], [0.55, '#dcb0c4'], [0.78, '#ffcf9c'], [1, '#fff4cc']], { base: 0.14, seed: 301, flat: 0.8 });
    hills(c, [[760, 772, 740, '#a892c8', '#ffe4bc'], [822, 806, 800, '#7f86b8', '#ffe0ac'], [866, 858, 850, '#5f7aa0', '#ffe6a8']], [1660, 560]);
  }, [1660, 420, 1500, 0.08, 0.62]);
  for (const [x, y, w, speed, seed] of [[60, 98, 330, 5, 1], [1010, 210, 330, 4, 5]]) cloud(ctx, ((x + 260 + speed * (t - 1020)) % 2300) - 260, y, w, { base: '#dcb4cc', dark: '#9a94cc', side: 1, seed });
  halo(ctx, 1660, 400, 760, '#fff0b8', 0.35 + 0.4 * warm, { grain: 0.35 });
}
/** A far train that crosses the land behind the platform, u 0..1 */
function train(ctx, u) {
  if (u <= 0 || u >= 1) return;
  const x = mix(-900, 1500, u);
  for (let i = 0; i < 5; i++) {
    const [a, y] = [x + i * 168, 836];
    body(ctx, (q) => q.roundRect(a, y, 160, 66, i === 4 ? [6, 26, 8, 6] : 6), '#d0703a', fade(a + 80, y - 4, a + 80, y + 40, '#ffe6b0', 0.8));
    for (let k = 0; k < 5; k++) form(ctx, (q) => q.roundRect(a + 12 + k * 28, y + 14, 20, 22, 3), '#4a5aa8', fade(a + 30 + k * 28, y + 8, a + 12 + k * 28, y + 25, '#fff4cc', 0.8));
  }
}
/** Stairs, landing and the wall of the station with its bright archway */
function stone(ctx) {
  const { x, y, tread: wide, rise, count } = STAIRS;
  scenery(ctx, 'station stone', (c) => {
    // the wall on the landing with the archway
    const wall = [[1474, LANDING], [1474, -140], [2060, -140], [2060, LANDING]];
    const arch = (q) => { q.moveTo(ARCH.x, LANDING); q.lineTo(ARCH.x, ARCH.top + ARCH.w / 2); q.arc(ARCH.x + ARCH.w / 2, ARCH.top + ARCH.w / 2, ARCH.w / 2, Math.PI, 0); q.lineTo(ARCH.x + ARCH.w, LANDING); q.closePath(); };
    body(c, wall, '#8a72b4', fade(ARCH.x + ARCH.w / 2, 330, 1450, 200, '#ffd8a8', 0.85), fade(1460, 560, 1640, 300, '#5a4a98', 0.35));
    for (let py = -110; py < LANDING; py += 74) lineOf(c, [[1474, py], [2060, py]], [[3, '#6a559c', 0.45]]);
    form(c, (q) => { arch(q); }, '#6a4f9c');
    c.save();
    c.translate(ARCH.x + ARCH.w / 2, LANDING);
    c.scale(0.86, 0.93);
    c.translate(-ARCH.x - ARCH.w / 2, -LANDING);
    form(c, arch, '#fff2c4', fade(ARCH.x + 60, LANDING, ARCH.x + 120, 120, '#ffc97c', 0.7));
    c.restore();
    lineOf(c, [[1474, -140], [1474, LANDING]], [[9, '#ffe6c0', 0.8]], { cap: 'butt' });
    // floor of the platform and the stairs
    form(c, [[-140, y], [2060, y], [2060, 1210], [-140, 1210]], '#8f7ab8', fade(1300, y, 700, 1160, '#ffdcae', 0.85), fade(-140, 1210, 300, 940, '#4f4696', 0.7));
    for (const px of [-300, 0, 300, 600, 900, 1200, 1500]) lineOf(c, [[960 + (px - 960) * 0.8, y], [960 + (px - 960) * 1.5, 1210]], [[4, '#6a559c', 0.5]]);
    lineOf(c, [[-140, 962], [2060, 962]], [[12, '#ffc24e', 0.85], [3, '#fff4c8', 0.9]]);
    for (let i = count - 1; i >= 0; i--) {
      const [a, top] = [x + i * wide, y - (i + 1) * rise];
      form(c, [[a, top], [2060, top], [2060, y + 2], [a, y + 2]], ['#7d68ae', '#8570b4'][i % 2], fade(a, top, a + 420, y, '#c49ac0', 0.5), fade(1500, y + 20, 1200, top, '#4a4090', 0.75));
      form(c, [[a, top], [a + 18, top], [a + 18, y + 2], [a, y + 2]], '#5a4a9a', fade(a, top, a, y, '#8a72b4', 0.5));
      form(c, [[a - 8, top], [i === count - 1 ? 2060 : a + wide, top], [i === count - 1 ? 2060 : a + wide, top + 13], [a - 8, top + 13]], '#f0c8a8', fade(a + wide, top - 6, a - 40, top + 14, '#fff8dc', 0.9));
    }
  }, [1560, 500, 1500, 0.1, 0.55]);
}
// ── how you go up ── you carry the suitcase at your side and take one step after the other, upright and at an even pace
const START = 690;
const K = TALL / 1000; // px of a body unit
const [PACE, STRIDES] = [0.47, 10]; // seconds of a step, steps until you stand in the light
/** Where step n puts its foot: −1 and 0 on the platform, 1 to 6 on the stairs, then on the landing */
const footOf = (n) => (n < 1 ? [START + (n < 0 ? -6 : 18), STAIRS.y] : n <= STAIRS.count ? tread(n) : n < STRIDES ? [tread(STAIRS.count)[0] + (n - STAIRS.count) * 86, LANDING] : [footOf(STRIDES - 1)[0] - 20, LANDING]);
const hipOver = (n) => (footOf(n)[0] + footOf(n - 1)[0]) / 2;
/** The height you have gained when q steps are taken, soft at both ends: you rise evenly, nothing bounces */
const gained = (q) => { const at = (v) => clamp(v - 1, 0, STAIRS.count); return STAIRS.rise * (at(q - 0.4) + 2 * at(q) + at(q + 0.4)) / 4; };
/** You while q 0 … STRIDES steps are taken, as options for climber(). free 0..1 = the suitcase is off the ground */
function walking(q, free) {
  const n = Math.min(STRIDES - 1, Math.floor(q));
  const u = q - n; // the foot of step n − 1 goes on to step n + 1, the one of step n stands
  const [from, to] = [footOf(n - 1), footOf(n + 1)];
  const go = clamp((u - 0.04) / 0.9);
  const rise = to[1] < from[1] ? s2(clamp(go / 0.72)) : go;
  const swing = [mix(from[0], to[0], s2(clamp((go - 0.06) / 0.94))), mix(from[1], to[1], rise) - 24 * Math.sin(Math.PI * go), (n > 0 ? 0.42 : 0.1) * (1 - s2(clamp(u / 0.5)))];
  const stand = [...footOf(n), 0.42 * s2(clamp((u - 0.7) / 0.3)) * (n + 1 < STRIDES ? 1 : 0)];
  const amp = s2(clamp(q)) * s2(clamp((STRIDES - q) / 1.4));
  const hip = [mix(hipOver(n), hipOver(n + 1), u) + 7 * amp, STAIRS.y - gained(q) - (490 - 16 * amp + 7 * amp * Math.cos(TAU * q)) * K];
  const sway = Math.sin(Math.PI * (q - 0.3));
  return { hip, near: n % 2 ? stand : swing, far: n % 2 ? swing : stand, stoop: 0.05, lean: 8 * amp, nod: 0.3, hand: [34 + 10 * amp * sway, mix(-90, -4, free) + 8 * amp * Math.cos(TAU * q)], other: [18 - 78 * amp * sway, 6 + 22 * amp * Math.abs(sway)], rot: 0.05 * amp * Math.cos(Math.PI * (q - 0.2)) };
}
export const CASEDOWN = STAIRS.y - CASE / 2; // its middle while it stands on the platform
/** The middle of the suitcase in your hand at t */
export const caseAt = (t, go) => { const { hip, hand: [f, u] } = walking(stepsAt(t, go), 1); return [hip[0] + f * K, hip[1] - u * K + CASE / 2]; };
export const topAt = (go) => go + STRIDES * PACE; // when you stand in the light
/** How many steps you have taken at t */
export const stepsAt = (t, go) => { const q = clamp((t - go) / PACE, 0, STRIDES); return q < 1 ? q ** 1.3 : q; };
const GRIPPED = { stoop: 0.3, lean: 30, nod: -0.35, hand: [150, -112], other: [-30, 10] };
const between = (a, b, u) => Object.fromEntries(Object.keys(b).map((key) => [key, Array.isArray(b[key]) ? b[key].map((value, i) => mix(a[key]?.[i] ?? value, value, u)) : mix(a[key] ?? b[key], b[key], u)]));
const END = { x: footOf(STRIDES - 1)[0] - 10, set: 0.55 }; // where you stop, seconds until the suitcase stands
/** The giant behind the stairs: rise 0..1 = from bent to upright, burn 0..1 = its key */
const BEHIND = { x: 1110, low: 1530, high: 1236, h: 1100 };
export function risen(ctx, t, share, burn) {
  const rise = mix(0.24, 1, share); // even bent its head and the dark key are above the steps
  const y = mix(BEHIND.low, BEHIND.high, rise);
  const lift = y - mix(784, 850, rise);
  if (burn > 0) halo(ctx, BEHIND.x, lift, 720, '#ffd878', 0.62 * burn, { grain: 0.35 });
  giantFront(ctx, BEHIND.x, y + 3 * Math.sin(t * 0.9), BEHIND.h, { t, pose: 'stand', up: rise, key: burn * (0.94 + 0.06 * Math.sin(t * 1.7)), veins: 0, aura: 0.5 });
}
/**
 * The station. go = when you take the first step, bend 0..1 = you reach for the handle, waiter 0..1 = the other person has come up behind you, follow 0..1 = they have moved up to the foot of the stairs, warm 0..1, far = the train,
 * rise, burn 0..1 = the giant · dust = size of the motes · bare = without the giant and without you, between = drawn behind the stairs instead of the giant
 */
export function station(ctx, t, { go, bend, waiter, follow, warm, far, rise, burn, dust = 1, bare = false }) {
  behindStairs(ctx, t, { warm, far });
  if (!bare) risen(ctx, t, rise, burn);
  stairsIn(ctx, t, { warm });
  // the other one, with a briefcase, waits
  if (waiter > 0) {
    const h = 452;
    const x = mix(-90, 440, 1 - (1 - waiter) ** 1.7) + 338 * s2(follow);
    const amp = clamp(4 * (1 - waiter)) + Math.sin(Math.PI * clamp(follow)) ** 0.5;
    blot(ctx, x - 40, STAIRS.y + 4, 170, 16, '#4a3f90', 0.55);
    personS(ctx, x, STAIRS.y + 2, h, { t, look: COMMUTER, hair: 'curl', ph: x / (STRIDE * h), amp: Math.min(1, amp), l: 0.3, r: 1, shade: 0.6, nod: 0.05 + 0.3 * follow });
    // the briefcase hangs in the near hand, which swings as in personS()
    const cycle = (TAU * x) / (STRIDE * h);
    const [px, py] = hanging([-10, -762], -0.46 * Math.min(1, amp) * Math.cos(cycle - 0.3)).palm;
    briefcase(ctx, x + (px / 1000) * h, STAIRS.y + 2 + ((py + 8 + Math.min(1, amp) * (6 - 13 * Math.abs(Math.sin(cycle)))) / 1000) * h, 96);
  }
  if (bare) return;
  if (t < go - 0.55) { // you at the foot of the stairs
    blot(ctx, START - 30, STAIRS.y + 4, 180, 16, '#4a3f90', 0.6);
    suitcase(ctx, START + 66, STAIRS.y, CASE, { handle: 0, lit: 0.7 });
    you(ctx, START, STAIRS.y, TALL, { t, yaw: 1, age: 60, stoop: mix(0.1, 0.3, bend), lean: 30 * bend, nod: mix(0.4, -0.35, bend), arms: { r: ['down', [150, -60, 388], bend], l: 'down' }, wind: 0.05, l: 0.3, r: 1, top: 0.7, shade: 0.55 });
    return;
  }
  const top = topAt(go);
  const q = stepsAt(t, go);
  let state = walking(q, s2(clamp((t - go + 0.5) / 0.5)));
  if (t < go) state = between({ ...state, ...GRIPPED }, state, s2(clamp((t - go + 0.55) / 0.55)));
  const put = clamp((t - top - 0.1) / END.set);
  const low = Math.max(state.near[1], state.far[1]);
  blot(ctx, (state.near[0] + state.far[0]) / 2 - 8, low + 3, 130, 12, '#4a3f90', 0.5);
  if (put >= 1) { // it stands beside you, you let go and look round
    const rest = between(state, { ...state, ...DOWN }, 1);
    const [x, y] = [rest.hip[0] + rest.hand[0] * K, LANDING];
    const loose = s2(clamp((t - top - 0.1 - END.set) / 0.7));
    const about = s2(clamp((t - top - 1.3) / 1.3));
    you(ctx, END.x, LANDING, TALL, { t, yaw: mix(1, 0.3, about), age: 60, stoop: mix(DOWN.stoop, 0.02, loose), lean: DOWN.lean * (1 - loose), nod: mix(DOWN.nod, 0.3, loose), arms: { r: [[DOWN.hand[0], -84, 500 + DOWN.hand[1]], 'down', loose], l: 'down' }, wind: 0.05, l: 0.3, r: 1, top: 0.7, shade: 0.55 });
    suitcase(ctx, x, y, CASE, { handle: 0, lit: 0.8 });
  } else {
    if (put > 0) state = between(state, { ...state, ...DOWN }, s2(put));
    climber(ctx, t, { h: TALL, ...state, carry: { rot: state.rot, h: CASE }, front: 1 });
  }
  motes(ctx, t, { x: 760, y: 60, w: 1100, h: 780 }, 44, '#fff6cc', 1.4 * dust);
}
const DOWN = { stoop: 0.2, lean: 22, nod: -0.2, hand: [120, -148], rot: 0 };
/** Sky, hills and the train: what lies behind the giant */
export function behindStairs(ctx, t, { warm, far }) {
  morning(ctx, t, warm);
  train(ctx, far);
}
/** The stairs and the light of the archway: what stands before the giant */
export function stairsIn(ctx, t, { warm }) {
  stone(ctx);
  halo(ctx, ARCH.x + ARCH.w / 2, 330, 520, '#fff2c0', 0.5 + 0.3 * warm, { grain: 0.35 });
}
/**
 * S.69 → S.70, the figures: your giant sits down behind the stairs and you step from its hand onto the platform. u 0..1,
 * cam = the framing of the station, from = the giant in the old picture { x, y, h, tall, lift, nod } in px of the page (tall, youNod = your height and nod), front(c) = the stairs, drawn between the two, last(c) = the suitcase, you come down behind it
 */
export function stepDown(ctx, t, u, { cam, from, front, last }) {
  const e = s2(clamp((u - 0.05) / 0.75));
  const at = ([x, y]) => [cam.s * x + cam.x, cam.s * y + cam.y];
  const goal = at([BEHIND.x + 60, 985]);
  const [x, y, h] = [mix(from.x, goal[0], e), mix(from.y, goal[1], e), Math.exp(mix(Math.log(from.h), Math.log(cam.s * 500), e))];
  const stance = { t, up: 1 - e, lift: from.lift * (1 - e), flip: true };
  const palm = palmOf(x, y, h, stance);
  // first its key goes out, then it turns into the bent giant together with the picture, before the stairs could cut its hand off
  blendOf(ctx, s2(clamp((u - 0.18) / 0.28)), (c) => giantSide(c, x, y, h, { ...stance, pose: 'sit', key: 0.95 * (1 - s2(clamp((u - 0.01) / 0.17))), arm: 'offer', nod: mix(from.nod, 0.6, e), aura: 0.8 - 0.3 * e }), (c) => scaled(c, cam.x, cam.y, cam.s, (q) => risen(q, t, 0, 0)));
  front(ctx);
  // you slide from the hand: first with it, then in a small arc to the platform
  const go = s2(clamp((u - 0.12) / 0.7));
  const foot = at([START, STAIRS.y]);
  const tall = mix(from.tall, cam.s * TALL, go);
  const seat = [palm[0] - 8 * (from.tall / 330), palm[1] + 0.262 * from.tall];
  you(ctx, mix(seat[0], foot[0], go), mix(seat[1], foot[1], go) - 70 * Math.sin(Math.PI * go), tall, {
    t, yaw: mix(-0.92, 1, s2(clamp((go - 0.1) / 0.8))), age: 60, sit: 1 - s2(clamp(go * 1.5)), stoop: mix(0.04, 0.1, go), nod: mix(from.youNod, 0.4, go), arms: { l: ['knee', 'down', s2(clamp(go * 1.6))], r: ['knee', 'down', s2(clamp(go * 1.6))] }, wind: 0.05 * go, l: mix(0.8, 0.3, go), r: mix(0.9, 1, go), top: mix(0.6, 0.7, go), shade: 0.55,
  });
  last(ctx);
}
/** Your suitcase at the foot of the stairs, as in the first picture of the station */
export const yourCase = (ctx) => suitcase(ctx, START + 66, STAIRS.y, CASE, { handle: 0, lit: 0.7 });
/** A briefcase, (x, y) = its grip */
function briefcase(c, x, y, w) {
  scaled(c, x, y, w / 100, (q) => {
    lineOf(q, [[-16, 14], [-12, 0], [12, 0], [16, 14]], [[7, '#4a2a4c']], { curved: true });
    const shell = (p) => p.roundRect(-50, 12, 100, 68, 8);
    body(q, shell, '#a8623c', fade(54, 10, -10, 50, '#ffe0a8', 0.8), rim(shell, '#5a2f4c', 7, 0.5));
    lineOf(q, [[-49, 38], [49, 38]], [[4, '#5a2f4c', 0.7]]);
    form(q, (p) => p.roundRect(-8, 32, 16, 13, 2), '#ffd070');
  });
}

// ── S.72 ──
export const GRIP = { x: 1010, y: 470 }; // the middle of the handle in the picture
const REACH = { yaw: 214, pitch: 10, roll: 184, look: LOOK.yellow, l: 0.3, r: 1, top: 0.5, shade: 0.7, sleeve: 50 };
/** Your hand closes around the handle: come 0..1 = it comes down, close 0..1 = the fingers go round, lift = px it rises */
export function gripShot(ctx, t, { come, close, lift }) {
  scenery(ctx, 'grip ground', (c) => {
    lay(c, 1560, 260, 1150, [[0, '#6a6abc'], [0.3, '#a48fd0'], [0.55, '#e8b0b8'], [0.78, '#ffd09c'], [1, '#fff6d0']], { base: 0.16, seed: 305 });
    // the stairs behind, very large and out of focus
    for (let i = 0; i < 6; i++) form(c, [[1180 + i * 190, 900 - i * 120], [2060, 900 - i * 120], [2060, 1210], [1180 + i * 190, 1210]], ['#a88cc4', '#b89ac8'][i % 2], fade(1180 + i * 190, 900 - i * 120, 1300 + i * 190, 1100 - i * 120, '#ffe0b8', 0.75));
    form(c, [[-140, 1010], [2060, 1010], [2060, 1210], [-140, 1210]], '#8f7ab8');
  }, [1560, 260, 1500, 0.12, 0.6]);
  motes(ctx, t, { x: 100, y: 60, w: 1700, h: 700 }, 26, '#fff6cc', 2.2);
  const dy = -lift;
  const size = 640;
  const pose_ = mixPose(POSE.reach, POSE.hook, s2(close));
  const options = { ...REACH, pose: pose_, t, grip: { ...POSE.hook.grip } };
  const at = [GRIP.x - 160 * (1 - s2(come)), GRIP.y + dy - 330 * (1 - s2(come))];
  const place = aim(at, 'grip', size, options);
  const elbow = [at[0] - 520, at[1] - 1300];
  // the shell of the suitcase from close up
  const shell = (q) => q.roundRect(GRIP.x - 500, GRIP.y + 118 + dy, 1000, 1200, 130);
  body(ctx, shell, '#2a4fb0', fade(GRIP.x + 560, GRIP.y, GRIP.x - 200, GRIP.y + 640, '#ffcf9a', 0.75), fade(GRIP.x - 540, GRIP.y + 900, GRIP.x, GRIP.y + 300, '#121c58', 0.8), rim(shell, '#ffd7a0', 34, 0.8, { fall: 1 }));
  for (const px of [-300, -100, 100, 300]) form(ctx, (q) => q.roundRect(GRIP.x + px - 38, GRIP.y + 230 + dy, 76, 1000, 38), '#1b3482', fade(GRIP.x + px + 44, 0, GRIP.x + px - 40, 0, '#ffc890', 0.7));
  for (const px of [-300, 300]) { form(ctx, (q) => q.roundRect(GRIP.x + px - 62, GRIP.y + 98 + dy, 124, 52, 16), '#c98a34', fade(GRIP.x + px + 60, GRIP.y + 90, GRIP.x + px - 30, GRIP.y + 150, '#ffe6a0', 0.9)); }
  hand(ctx, ...place, size, { ...options, elbow, only: 'behind' });
  const w = 300;
  for (const [wide, colour, shift] of [[78, '#0f1748', 0], [58, '#2b3f9c', -5]]) lineOf(ctx, [[GRIP.x - w, GRIP.y + 128 + dy], [GRIP.x - w * 0.86, GRIP.y + 30 + dy + shift], [GRIP.x - w * 0.5, GRIP.y + dy + shift], [GRIP.x + w * 0.5, GRIP.y + dy + shift], [GRIP.x + w * 0.86, GRIP.y + 30 + dy + shift], [GRIP.x + w, GRIP.y + 128 + dy]], [[wide, colour]], { curved: true });
  lineOf(ctx, [[GRIP.x - w * 0.7, GRIP.y - 8 + dy], [GRIP.x - w * 0.4, GRIP.y - 20 + dy], [GRIP.x + w * 0.5, GRIP.y - 20 + dy], [GRIP.x + w * 0.86, GRIP.y + 8 + dy]], [[12, '#ffd8a0', 0.9]], { curved: true });
  hand(ctx, ...place, size, { ...options, elbow, only: 'before' });
}
