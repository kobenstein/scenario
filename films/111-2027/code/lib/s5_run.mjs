// People who run, from the waist down: under the plane (5.12 to 5.14) and in the egg race (5.15). One way of the foot for everybody, seen from the side or from the front.
// Units: 1000 = the height of the person, the ground at 0, the hip 480 above it. They run to the right.
import { blob, clamp, form, limb, mix, mixHex, scaled, sh } from '../../../../bausatz/index.mjs';
import { joint } from '../../../../bausatz/person-parts.mjs';

const TURN = 2 * Math.PI;
export const HIP = -480;
const [THIGH, SHIN] = [240, 234];
/** One round of one foot: [share of the round, ankle x before the hip, ankle y, how far the toe points down in degrees]. From 0 to .34 it stands */
const WAY = [
  [0, 150, -46, -9], [0.1, 71, -46, 0], [0.22, -25, -46, 0], [0.34, -120, -52, 20], [0.42, -196, -86, 46], [0.52, -262, -188, 84], [0.62, -205, -292, 96],
  [0.72, -44, -304, 70], [0.82, 118, -254, 30], [0.9, 212, -168, 2], [0.96, 204, -86, -12],
];
/** How far somebody of height 1000 comes in one round of a foot */
export const ROUND = 795;
const TABLE = (() => {
  const n = WAY.length;
  const at = (i) => { const [s, ...rest] = WAY[((i % n) + n) % n]; return [s + Math.floor(i / n), ...rest]; };
  const slope = (i, axis) => (at(i + 1)[axis] - at(i - 1)[axis]) / (at(i + 1)[0] - at(i - 1)[0]);
  return Array.from({ length: 240 }, (_, step) => {
    const s = step / 240;
    const i = WAY.findLastIndex(([from]) => from <= s);
    const [a, b] = [at(i), at(i + 1)];
    const long = b[0] - a[0];
    const u = (s - a[0]) / long;
    return [1, 2, 3].map((axis) => (2 * u ** 3 - 3 * u ** 2 + 1) * a[axis] + (u ** 3 - 2 * u ** 2 + u) * long * slope(i, axis) + (3 * u ** 2 - 2 * u ** 3) * b[axis] + (u ** 3 - u ** 2) * long * slope(i + 1, axis));
  });
})();
const cycle = (phase) => ((phase % 1) + 1) % 1;
/** Hip, knee, ankle and foot of one leg at a phase (1 = one round) */
export function stride(phase, hip = HIP) {
  const s = cycle(phase) * 240;
  const [one, two] = [TABLE[Math.floor(s) % 240], TABLE[(Math.floor(s) + 1) % 240]];
  const [x, y, pitch] = one.map((value, axis) => mix(value, two[axis], s % 1));
  const from = [0, hip];
  return { hip: from, knee: joint(from, [x, y], THIGH, SHIN, 1), ankle: [x, y], pitch: (pitch * Math.PI) / 180 };
}
/** The hip goes up and down twice in a round: lowest when a foot stands under it */
export const bounce = (phase, much = 17) => much * Math.cos(2 * TURN * (phase - 0.17));

// ── shoes from the side, origin in the ankle, sole at 46, toe to the right ──
const UPPER = [[-32, -18, 1], [-2, -24], [24, -18], [44, 2], [74, 14], [100, 26], [110, 40, 1], [-40, 40, 1], [-44, 14]];
const SOLE = [[-46, 26], [-30, 33], [30, 33], [84, 30], [112, 30], [118, 40], [108, 47], [-34, 47], [-46, 42]];
function sneaker(c, [tone, light, dark], shade) {
  form(c, (q) => blob(q, UPPER), tone, sh(108, 0, 30, 6, light, 0.8), sh(-46, 20, 10, 0, dark, 0.9));
  form(c, (q) => blob(q, [[-44, -2], [-22, -10], [-14, 26], [-42, 30]]), dark);
  form(c, (q) => blob(q, [[78, 14], [104, 26], [112, 38], [70, 38], [68, 26]]), mixHex(tone, '#ffffff', 0.5));
  for (const x of [22, 35, 48]) form(c, limb([[x - 9, -9 + (x - 22) * 0.55], [x + 8, -14 + (x - 22) * 0.72]], [3.4, 3.4], 6), '#f7f4ff');
  form(c, (q) => blob(q, SOLE), mixHex('#f4f1ff', '#8b86cf', shade), sh(-46, 40, 30, 30, '#8b86cf', 0.8));
}
function clog(c, [tone, light, dark], shade, sock) {
  form(c, limb([[-10, -20], [-16, 10], [-10, 30]], [22, 25, 24], 20), sock);
  form(c, (q) => blob(q, [[-6, 6, 1], [18, -20], [46, -12], [84, 6], [108, 26], [108, 41, 1], [-10, 41, 1]]), tone, sh(108, 0, 40, 10, light, 0.85), sh(-6, 40, 40, 20, dark, 0.8));
  form(c, limb([[8, 0], [-20, 6], [-43, 18]], [7, 6, 7], 16), dark);
  for (const [x, y] of [[40, 2], [56, 7], [72, 13], [48, 15], [64, 20]]) form(c, (q) => q.arc(x, y, 3.6, 0, 7), dark);
  form(c, (q) => blob(q, SOLE), mixHex(tone, '#1a1f66', 0.35 + 0.3 * shade), sh(112, 36, 40, 36, light, 0.5));
}
function leather(c, [tone, light, dark]) {
  form(c, (q) => blob(q, [[-34, -26, 1], [-2, -30], [26, -24], [42, -4], [74, 10], [102, 24], [110, 40, 1], [-40, 40, 1], [-42, 10]]), tone, sh(110, 0, 40, 6, light, 0.85), sh(-44, 20, 20, 0, dark, 0.9));
  form(c, (q) => blob(q, SOLE), dark);
}
const SHOES = { sneaker, clog, leather };

/**
 * What the runners wear. coat: 'long' = a white coat, 'short' = the shirt of the ward. legs, shoe = [tone, light, dark]
 */
export const RUNNERS = [
  { coat: 'long', legs: ['#2f3796', '#6f7fe0', '#141a56'], kind: 'sneaker', shoe: ['#37bde0', '#c8f6ff', '#0f6f94'], skin: '#d9a07c' },
  { coat: 'short', shirt: ['#5fb7d6', '#c4f1ff', '#2a6f9f'], legs: ['#4fa3cb', '#aee6fb', '#235f92'], kind: 'clog', shoe: ['#f1edff', '#ffffff', '#8b86cf'], skin: '#8a5a48' },
  { coat: 'long', legs: ['#4a3f93', '#9a8be0', '#221c58'], kind: 'leather', shoe: ['#2b2a72', '#8f8fe6', '#10123f'], skin: '#f0c4a4' },
  { coat: 'long', legs: ['#26708f', '#7fd3ea', '#0d3d5c'], kind: 'clog', shoe: ['#8f7fe0', '#dcd3ff', '#4d409e'], skin: '#d9a07c' },
  { coat: 'short', shirt: ['#7a6fd0', '#cfc6ff', '#3f3690'], legs: ['#6a5fc4', '#bfb4ff', '#352c80'], kind: 'sneaker', shoe: ['#f3efff', '#ffffff', '#9a92da'], skin: '#6f4638' },
  { coat: 'long', legs: ['#1f2a78', '#5f74da', '#0c123f'], kind: 'sneaker', shoe: ['#7468b4', '#c9befa', '#3b2f6e'], skin: '#f0c4a4' },
  { coat: 'long', legs: ['#5b73c8', '#b9c8ff', '#2a3a8c'], kind: 'clog', shoe: ['#1f8fb0', '#a8ecff', '#0a4a66'], skin: '#d9a07c' },
];
const FAR = '#1d1c5c';
const WARM = '#ffd9a0';

function leg(c, { hip, knee, ankle, pitch }, look, far, side) {
  const dim = (colour) => (far ? mixHex(colour, FAR, far) : colour);
  const [tone, light, dark] = look.legs.map((colour, i) => dim(i === 1 ? mixHex(colour, WARM, 0.35) : colour));
  const cloth = limb([hip, [mix(hip[0], knee[0], 0.55) + 4, mix(hip[1], knee[1], 0.55)], knee, [mix(knee[0], ankle[0], 0.4) - 9 * Math.cos(pitch), mix(knee[1], ankle[1], 0.4)], [mix(knee[0], ankle[0], 0.86), mix(knee[1], ankle[1], 0.86)]], [66, 58, 45, 43, 33], 44);
  const along = Math.atan2(ankle[1] - knee[1], ankle[0] - knee[0]);
  // the bare ankle between trousers and shoe
  form(c, limb([[mix(knee[0], ankle[0], 0.78), mix(knee[1], ankle[1], 0.78)], ankle], [19, 17], 10), dim(look.skin));
  scaled(c, ankle[0], ankle[1], 1.06, (q) => SHOES[look.kind](q, look.shoe.map(dim), far, dim(look.skin)), pitch);
  form(c, cloth, tone,
    sh(knee[0] + 62, knee[1] - 26, knee[0] - 16, knee[1] + 6, light, 0.85),
    sh(ankle[0] - 46 * Math.sin(along), ankle[1] + 46 * Math.cos(along), ankle[0] + 10 * Math.sin(along), ankle[1] - 10 * Math.cos(along), light, side * 0.25),
    sh(hip[0] - 74, hip[1] + 60, hip[0] + 24, hip[1] + 40, dark, 0.9),
    sh(knee[0] - 50, knee[1] + 90, knee[0] + 6, knee[1] + 60, dark, 0.7));
  // two folds where the knee bends
  if (!far) for (const [from, to] of [[-0.2, 0.32], [0.14, 0.1]]) form(c, limb([[knee[0] - 34, knee[1] + 40 * from], [knee[0] - 4, knee[1] + 30 * to]], [1, 4.6, 1], 10), dark);
}

/**
 * Somebody who runs, up to the waist. x = the hip, ground = the height of the ground, h = height of the person in px, phase = rounds of the near foot, look = one of RUNNERS
 * far 0..1 = how deep in the dark · top = how far up the coat is drawn (it vanishes in the belly of the plane) · under = how dark it is up there, cast = from where on
 */
export function runningLegs(ctx, x, ground, h, phase, look, { far = 0, top = -560, sway = 0, under = 0.8, cast = top } = {}) {
  scaled(ctx, x, ground, h / 1000, (c) => {
    const drop = bounce(phase);
    const hip = HIP + drop;
    const [near, other] = [stride(phase, hip), stride(phase + 0.5, hip)];
    const dim = (colour, more = 0) => (far + more > 0 ? mixHex(colour, FAR, clamp(far + more)) : colour);
    leg(c, { ...other, hip: [14, other.hip[1]] }, look, clamp(far + 0.42), 0);
    leg(c, { ...near, hip: [-6, near.hip[1]] }, look, far, 1);
    // the coat lies on the knee that is in front and flies behind
    const knee = near.knee[0] > other.knee[0] ? near.knee : other.knee;
    const flies = Math.sin(TURN * (2 * phase + 0.12)) + sway;
    const long = look.coat === 'long';
    const [tone, light, dark] = long ? ['#d8d6f6', '#fff3de', '#7f7acb'] : look.shirt;
    const front = long ? [Math.max(96, knee[0] + 50), Math.min(-236 + drop, knee[1] + 74)] : [Math.max(82, knee[0] * 0.45 + 42), -392 + drop - 0.1 * knee[0]];
    const back = long ? [-168 - 26 * flies, -262 + drop - 34 * flies] : [-98 - 9 * flies, -388 + drop - 6 * flies];
    const middle = long ? [-30, -238 + drop - 12 * flies] : [0, -380 + drop];
    const shape = [[72, top, 1], [84, -470 + drop], [mix(84, front[0], 0.75), mix(-470 + drop, front[1], 0.55)], [front[0], front[1], 1], [mix(front[0], middle[0], 0.5), mix(front[1], middle[1], 0.5) + 16], middle, [mix(middle[0], back[0], 0.55), mix(middle[1], back[1], 0.55) + 9], [back[0], back[1], 1], [mix(-84, back[0], 0.45), mix(-450 + drop, back[1], 0.5)], [-80, -480 + drop], [-74, top, 1]];
    form(c, (q) => blob(q, shape), dim(tone),
      sh(front[0] + 6, front[1], front[0] - 120, front[1] - 30, dim(light), 0.95),
      sh(back[0] - 6, back[1] + 10, 6, -390, dim(dark), 0.95),
      under > 0 && sh(0, cast + 60, 0, cast + 230, dim(dark, 0.15), under));
    if (!long || far > 0.3) return;
    form(c, limb([[30, -520 + drop], [38, -420 + drop], [mix(38, front[0], 0.45), mix(-420 + drop, front[1], 0.86)]], [1.5, 3, 2], 18), dim(dark)); // where the coat closes
    form(c, (q) => { q.moveTo(-52, -432 + drop); q.lineTo(-2, -436 + drop); q.lineTo(-4, -384 + drop); q.lineTo(-56 - 3 * flies, -378 + drop); q.closePath(); }, dim('#bdb9ec'), sh(-56, -432, 0, -400, dim(dark), 0.4));
  });
}

/** The same runner from the front, small and against the light: [x, y] = the ground under the hip, L = height of the hip in px, tones = [legs, coat, [shoe, sole], light from the lamps] */
export function runnerFromFront(ctx, x, y, L, phase, [legs, coat, shoes, edge]) {
  const drop = bounce(phase) / 480;
  for (const side of [1, -1]) {
    const { knee, ankle, pitch } = stride(phase + (side > 0 ? 0 : 0.5), HIP + bounce(phase));
    const [ky, ay] = [knee[1] / 480, ankle[1] / 480];
    const out = x + side * 0.115 * L;
    const way = side * 0.02 * L * clamp(-knee[0] / 200, -1, 1);
    const foot = [out - side * 0.02 * L, y + ay * L];
    form(ctx, limb([[out, y - (1 - drop) * L], [out + side * 0.012 * L + way, y + ky * L], foot], [0.105 * L, 0.088 * L, 0.055 * L], 20), legs, sh(out + side * 0.12 * L, 0, out, 0, edge, 0.6));
    const sole = clamp((pitch - 0.7) / 0.6); // the foot that comes up behind shows us only its tip
    const [wide, tall, low] = [mix(0.072, 0.064, sole) * L, mix(0.105, 0.075, sole) * L, foot[1] + mix(0.096, 0.05, sole) * L];
    const upper = [[foot[0] - 0.62 * wide, low - tall, 1], [foot[0] + 0.62 * wide, low - tall, 1], [foot[0] + wide, low - 0.32 * tall], [foot[0] + 0.98 * wide, low, 1], [foot[0] - 0.98 * wide, low, 1], [foot[0] - wide, low - 0.32 * tall]];
    form(ctx, (c) => blob(c, upper), shoes[0], sh(foot[0], low - tall, foot[0], low - 0.2 * tall, legs, 0.9));
    form(ctx, (c) => c.roundRect(foot[0] - 1.06 * wide, low - 0.2 * tall, 2.12 * wide, 0.26 * tall, 0.1 * tall), shoes[1]);
  }
  const wave = 0.03 * L * Math.sin(TURN * (phase + 0.1));
  form(ctx, (c) => blob(c, [[x - 0.2 * L, y - 1.1 * L, 1], [x + 0.2 * L, y - 1.1 * L, 1], [x + 0.29 * L + wave, y - (0.53 + 0.05 * Math.sin(TURN * phase)) * L, 1], [x + wave, y - 0.5 * L], [x - 0.29 * L + wave, y - (0.53 - 0.05 * Math.sin(TURN * phase)) * L, 1]]), coat, sh(x + 0.3 * L, 0, x + 0.1 * L, 0, edge, 0.7), sh(x - 0.3 * L, 0, x - 0.1 * L, 0, edge, 0.5));
}
