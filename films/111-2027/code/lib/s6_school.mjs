// S.33 and S.34 · One of those nine years has come down and is the sun. Under it stands a school, and KJ walks into it with his book bag, over ten chalk fields. The camera goes behind him until his father comes past us and stays at the fence.
// Metres before a camera of eye.mjs: x to the right, y up, z away from us. The fence stands at z = 8, the school at z = 42.
import {
  art, blob, circlePts, clamp, form, glide, H, halo, limb, lin, mix, orb, personF, plate, prng, rgba, s2, scaled, sh, trace, W,
} from '../../../../bausatz/index.mjs';
import { handAt, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { eye } from './eye.mjs';
import { smooth } from './passage.mjs';
import { CAST } from './people.mjs';
import { fullArm, helmet } from './s3_teile.mjs';
import { kid, KID_OUTLINE, PUPILS } from './s6_kid.mjs';
import { evenGrain, glance } from './s6_teile.mjs';
import { crown } from './trees.mjs';

const TURN = 2 * Math.PI;
const [F, LINE] = [1300, 560]; // the horizon
const [FENCE, SCHOOL] = [8, 48];

export function schoolPlan(s) {
  const w = (phrase, id) => s.T.G(phrase, 0, s.r(id) - 0.1);
  return { a: s.r('S.33'), school: w('school', 'S.33'), bag: w('book bag', 'S.33'), b: s.r('S.34'), dad: w('his dad', 'S.34'), day: w('day off', 'S.34'), end: s.r('S.35') };
}

// ── the camera, the sun and the boy ──
export function schoolEye(t, p) {
  const at = glide(t, [[p.a - 0.7, [0.3, 1.05, -0.7]], [p.school, [0.44, 1.1, 2.3]], [p.b, [1.02, 1.28, 4.0]], [p.dad + 1.2, [1.95, 1.5, 5.2]], [p.end + 0.5, [2.15, 1.55, 5.5]]]);
  const yaw = glide(t, [[p.school + 0.3, 0], [p.dad + 1.1, 0.14], [p.end + 0.5, 0.15]]);
  return eye({ at, yaw, f: F, cy: LINE, near: 0.3 });
}
/** The sun: the light comes from this direction, a little from the right */
const HOME = { x: 1275, y: 245 }; // where it stands while the camera looks straight ahead
const [ASIDE, UP] = [Math.atan((HOME.x - W / 2) / F), (LINE - HOME.y) / F];
export const SUN = 205; // px
export const sunAt = (see) => [W / 2 + F * Math.tan(ASIDE - see.yaw), HOME.y, SUN];
/** The middle of the way: through the gate to the door */
const way = (z) => 1 + 0.2 * (z - FENCE);
const DOOR = way(SCHOOL);
const HOP = 0.52; // s in the air
/** Where he is, his steps, and his jump on “book bag” */
function boyAt(t, p) {
  const z = 3.5 + 1.22 * (t - p.a);
  const since = t - p.bag - 0.02;
  const u = clamp(since / HOP);
  const air = Math.sin(Math.PI * u);
  const after = Math.max(0, since - HOP);
  return {
    z, x: way(z) - 0.02 - 0.62 * smooth(FENCE - 0.4, FENCE + 4, z), air: s2(clamp(2.4 * Math.min(u, 1 - u))), high: 190 * 4 * u * (1 - u),
    bagUp: since < 0 ? 0 : u < 1 ? 1.25 * Math.sin(Math.PI * clamp(1.15 * u - 0.1)) : -0.9 * Math.exp(-7 * after) * Math.cos(16 * after),
    ph: (1.22 * (t - p.a)) / 1.06, jump: air,
  };
}

// ── far away ──
/** Sky and ground hang on the sun, so both sheets reach `MORE` px beyond the frame */
const MORE = 320;
const morning = () => art('morning over the school', W + 2 * MORE, LINE + 40, (c) => {
  const [sx, sy] = [HOME.x + MORE, HOME.y + 60];
  c.drawImage(plate(W + 2 * MORE, LINE + 40, (x, y) => 0.03 + 0.58 * (y / LINE) ** 1.35 + 0.5 * Math.exp(-((Math.hypot(0.8 * (x - sx), 1.1 * (y - sy)) / 430) ** 1.3)),
    [[0, '#1b1f70'], [0.17, '#363291'], [0.33, '#6d4a98'], [0.48, '#ad5e90'], [0.62, '#e27f72'], [0.77, '#ffae70'], [0.9, '#ffd796'], [1, '#fff0c4']], { grain: 0.26, seed: 331 }), 0, 0);
  // thin clouds, lit from below
  for (const [x, y, wide, high, a] of [[430, 150, 620, 21, 0.9], [760, 184, 360, 12, 0.8], [1080, 92, 340, 11, 0.7], [2110, 186, 520, 18, 0.9], [1960, 226, 280, 9, 0.8], [250, 282, 420, 14, 0.8], [2330, 320, 460, 13, 0.7], [860, 326, 300, 8, 0.7], [1990, 88, 260, 8, 0.6]]) {
    form(c, (q) => blob(q, [[x - wide / 2, y, 1], [x - 0.2 * wide, y - high], [x + 0.18 * wide, y - 0.7 * high], [x + wide / 2, y, 1], [x + 0.12 * wide, y + 0.5 * high], [x - 0.24 * wide, y + 0.42 * high]]), rgba('#7a4f9e', a), sh(x < sx ? x + wide / 2 : x - wide / 2, y + high, x, y - 0.6 * high, '#ffc48a', 0.95 * a));
  }
}, 1);
const lawn = () => art('ground before the school', W + 2 * MORE, H - LINE + 20, (c) => {
  const sx = HOME.x + MORE;
  c.drawImage(plate(W + 2 * MORE, H - LINE + 20, (x, y) => {
    const lane = Math.exp(-((Math.abs(x - sx + 0.62 * y) / (400 + 1.05 * y)) ** 1.9));
    return 0.18 + 0.8 * lane * (0.44 + 0.56 * Math.exp(-y / 360)) + 0.2 * Math.exp(-y / 30);
  }, [[0, '#201a56'], [0.25, '#3f2c78'], [0.45, '#7c4a86'], [0.62, '#c4707c'], [0.78, '#f0a06c'], [1, '#ffd08a']], { grain: 0.32, seed: 332 }), 0, 0);
}, 1);
/** The sun with the bright edge of the ring it has been. full 0..1 = how much light is in it already, edge = strength of its rim */
export function sunDisc(ctx, [x, y, r], { full = 1, glow = 1 } = {}) {
  halo(ctx, x, y, 3.4 * r, '#ff9a4c', 0.5 * glow, { grain: 0.35 });
  halo(ctx, x, y, 1.9 * r, '#ffd08a', 0.6 * glow, { grain: 0.25 });
  if (full > 0) {
    ctx.save();
    ctx.globalAlpha *= full;
    form(ctx, circlePts(x, y, 0.985 * r, 90), '#ffdf98', orb(x - 0.1 * r, y - 0.12 * r, 0.98 * r, '#fffaf0', 0.95), sh(x, y + 1.25 * r, x, y + 0.2 * r, '#ffb35c', 0.7));
    ctx.restore();
  }
  form(ctx, (q) => { q.arc(x, y, r, 0, TURN); q.closePath(); q.moveTo(x + 0.93 * r, y); q.arc(x, y, 0.93 * r, 0, TURN, true); q.closePath(); }, '#fff3c8', sh(x - r, y - r, x + 0.2 * r, y, '#ffffff', 0.8));
}

const M = 40; // px per metre on the sheet of the school
const WALL = ['#4d3678', '#ffc98e', '#241a54'];
const schoolSheet = () => art('school before the sun', 36 * M, 20 * M, (c) => {
  c.translate(18 * M, 19 * M);
  c.scale(M, M);
  const [wall, lit, dark] = WALL;
  // the long roof, the wings, the bay in the middle, the tower. Its opening is a real hole: the sun stands behind it
  form(c, [[-15.8, -7.3], [15.8, -7.3], [12.6, -10.1], [-12.6, -10.1]], '#33276c', sh(0, -10.4, 0, -9.2, '#d98a72', 0.75), sh(0, -7, 0, -8.6, '#1b1750', 0.8));
  for (let i = 1; i < 8; i++) form(c, (q) => q.rect(-15.6 + 0.44 * i, -7.3 - 0.36 * i, 31.2 - 0.88 * i, 0.05), rgba('#17134a', 0.55));
  form(c, (q) => q.rect(-15, -7.4, 30, 7.4), wall, sh(0, 0.6, 0, -4.6, dark, 0.9));
  const tower = (q) => {
    q.rect(-1.7, -14.4, 3.4, 6.4);
    q.moveTo(0.98, -10.9); q.lineTo(0.98, -12.7); q.arc(0, -12.7, 0.98, 0, Math.PI, true); q.lineTo(-0.98, -10.9); q.closePath();
  };
  form(c, tower, '#3d2b6e', sh(1.9, 0, 0.9, 0, lit, 0.95), sh(-1.9, 0, -1.2, 0, lit, 0.6), sh(0, -8, 0, -10.6, dark, 0.9));
  form(c, (q) => q.rect(-2.05, -14.7, 4.1, 0.42), '#5a3f86', sh(2.2, 0, 0.4, 0, lit, 0.95), sh(0, -14.8, 0, -14.4, lit, 0.7));
  form(c, [[-1.95, -14.7], [1.95, -14.7], [0.1, -17.7], [-0.1, -17.7]], '#33276c', sh(1.8, -15.5, 0.2, -16, lit, 0.95), sh(-2, -15, -0.6, -15.6, '#c98a86', 0.6));
  form(c, (q) => q.rect(-3.5, -8.7, 7, 8.7), '#553d82', sh(0, 0.6, 0, -4.6, dark, 0.85), sh(3.8, 0, 2.4, 0, lit, 0.7), sh(-3.8, 0, -2.8, 0, lit, 0.35));
  form(c, [[-4, -8.6], [4, -8.6], [0, -11]], '#3a2b70', sh(4.2, -8.6, 0.4, -9.8, lit, 0.9), sh(-4.2, -8.8, -1, -9.4, '#c98a86', 0.55));
  form(c, [[-3, -8.75], [3, -8.75], [0, -10.45]], '#4a3678', sh(0, -8.6, 0, -9.8, dark, 0.7));
  form(c, circlePts(0, -9.35, 0.42, 26), '#ffcf8a', sh(0.5, -8.9, -0.1, -9.5, '#d9774c', 0.7));
  form(c, (q) => { q.rect(-15.3, -7.62, 30.6, 0.34); q.rect(-15.1, -4.02, 30.2, 0.14); }, '#6a4a92', sh(0, -7.7, 0, -7.3, lit, 0.75));
  // its windows. In four of them somebody has already switched on the light
  const pane = (x, y, wide, high, on) => {
    form(c, (q) => q.rect(x - wide / 2 - 0.13, y - high - 0.13, wide + 0.26, high + 0.26), '#6f5098', sh(x + 0.8, 0, x - 0.2, 0, '#e8a688', 0.5));
    form(c, (q) => q.rect(x - wide / 2, y - high, wide, high), on ? '#ffbe6c' : '#251f5c', on ? sh(0, y - high - 0.2, 0, y - 0.5 * high, '#fff0c4', 0.8) : sh(x - wide, y - high, x + 0.3 * wide, y - 0.3 * high, '#7a5aa8', 0.75));
    form(c, (q) => { q.rect(x - 0.035, y - high, 0.07, high); q.rect(x - wide / 2, y - 0.5 * high - 0.035, wide, 0.07); }, '#6f5098');
  };
  for (const side of [-1, 1]) for (let i = 0; i < 5; i++) {
    const x = side * (4.95 + 2.24 * i);
    pane(x, -0.95, 1.42, 2.35, (side < 0 && i === 1) || (side < 0 && i === 2) || (side > 0 && i === 1));
    pane(x, -4.75, 1.42, 1.95, side > 0 && i === 3);
  }
  for (const x of [-1.95, 0, 1.95]) pane(x, -5.1, 1.15, 2.2, false);
  // the door stands open, inside it is warm
  form(c, (q) => { q.moveTo(-1.62, 0); q.lineTo(-1.62, -2.6); q.arc(0, -2.6, 1.62, Math.PI, TURN); q.lineTo(1.62, 0); q.closePath(); }, '#7a589e', sh(1.8, 0, 0.6, 0, '#ffd09a', 0.7));
  form(c, (q) => { q.moveTo(-1.28, 0); q.lineTo(-1.28, -2.6); q.arc(0, -2.6, 1.28, Math.PI, TURN); q.lineTo(1.28, 0); q.closePath(); }, '#ffb765', orb(0, -1.7, 1.9, '#fff3cc', 0.95), sh(0, 0.2, 0, -0.9, '#e07c48', 0.7));
  for (const side of [-1, 1]) form(c, [[side * 1.3, 0], [side * 2.15, 0.12], [side * 2.15, -2.7], [side * 1.3, -2.62]], '#4b2f68', sh(side * 1.2, 0, side * 1.9, 0, '#ffb878', 0.85));
  for (const [half, y, tone] of [[2.5, -0.02, '#7a5a96'], [2.9, 0.16, '#8f6a9c'], [3.35, 0.34, '#a87a9c']]) form(c, (q) => q.rect(-half, y - 0.19, 2 * half, 0.2), tone, sh(half, 0, 0.4, 0, '#ffcf98', 0.6));
  // hedges at its foot
  const random = prng(334);
  for (const side of [-1, 1]) form(c, (q) => blob(q, [[side * 3.7, 0.4, 1], ...Array.from({ length: 10 }, (_, i) => [side * mix(3.8, 15.6, i / 9), -0.55 - 0.35 * random()]), [side * 16, 0.4, 1]]), '#2b2158', sh(0, -1.1, 0, -0.3, '#c9786e', 0.55));
}, 1.15);
/** The wind vane on the tip of the tower. a 0..1 = the sun outshines it when we fly into it */
function windVane(ctx, x, y, k, a) {
  if (a <= 0) return;
  scaled(ctx, x, y, k, (c) => {
    c.globalAlpha *= a;
    form(c, limb([[0, -17.6], [0, -18.9]], [0.06, 0.045], 6), '#33276c');
    form(c, (q) => { q.arc(0, -18.05, 0.16, 0, TURN); }, '#ffd68e');
    form(c, [[-0.75, -18.72], [0.35, -18.72], [0.35, -18.9], [0.8, -18.62], [0.35, -18.34], [0.35, -18.52], [-0.75, -18.52]], '#33276c');
  });
}
/** The bell hangs in the opening of the tower, turn in radians */
function bell(ctx, x, y, k, turn) {
  scaled(ctx, x, y - 13.42 * k, k, (c) => {
    form(c, (q) => q.rect(-0.95, -0.05, 1.9, 0.12), '#33276c');
    c.rotate(turn);
    form(c, (q) => { q.moveTo(-0.56, 1.24); q.bezierCurveTo(-0.38, 1.02, -0.44, 0.24, -0.16, 0.14); q.lineTo(0.16, 0.14); q.bezierCurveTo(0.44, 0.24, 0.38, 1.02, 0.56, 1.24); q.closePath(); }, '#3a235c', sh(0.62, 0.8, 0.1, 0.7, '#ffcf8a', 0.95), sh(-0.6, 0.9, -0.2, 0.8, '#c97f6a', 0.7));
    c.rotate(-0.55 * turn);
    form(c, circlePts(0, 1.3, 0.13, 18), '#3a235c');
  });
}
/** The pigeons on the roof fly up when it rings: [where they sit in metres, where they fly to in px, late] */
const PIGEONS = [[[-2.6, 10.2], [-520, -250], 0], [[-3.4, 9.95], [-640, -170], 0.07], [[3.1, 9.95], [470, -300], 0.04], [[-4.4, 10.1], [-760, -290], 0.12], [[2.4, 10.25], [330, -330], 0.1], [[4.6, 10.1], [620, -230], 0.16], [[-5.2, 10.1], [-880, -200], 0.2]];
function pigeons(ctx, t, p, [x0, y0, k]) {
  for (const [i, [[right, up], [dx, dy], late]] of PIGEONS.entries()) {
    const since = t - p.school - 0.16 - late;
    const u = Math.max(0, since) / 2.6;
    if (u >= 1) continue;
    const far = 1 - (1 - u) ** 1.7;
    const [x, y] = [x0 + right * k + dx * far + 26 * Math.sin(3 * u + i), y0 - up * k + dy * (0.55 * far + 0.45 * far * far)];
    const size = mix(13, 21, far);
    const beat = since <= 0 ? -0.9 : Math.sin(TURN * 4.6 * since + i);
    const lift = since <= 0 ? 0.1 : 0.75 * beat;
    ctx.save();
    ctx.globalAlpha *= 1 - s2(lin(0.72, 1, u));
    scaled(ctx, x, y, size, (c) => {
      const wing = since <= 0 ? 0.42 : 1;
      for (const s of [-1, 1]) form(c, [[0, -0.12], [s * 0.55 * wing, -0.2 - 0.55 * lift], [s * 1.08 * wing, -0.05 - 0.85 * lift], [s * 0.5 * wing, 0.1 - 0.4 * lift], [0, 0.18]], '#2c1c56');
      form(c, (q) => blob(q, [[-0.5, 0.12], [-0.1, -0.16], [0.42, -0.2], [0.6, -0.08], [0.2, 0.2]]), '#2c1c56');
    }, 0, dx < 0);
    ctx.restore();
  }
}

const TONES = [['#251a50', '#46286a', '#8a3f63', '#e58658', '#ffd694'], ['#221a52', '#3b2a70', '#6e3f78', '#cf7a6c', '#ffce98']];
const treeSheet = (i) => art(`tree before the school ${i}`, 760, 860, (c) => {
  form(c, limb([[380, 850], [372, 640], [392, 430]], [30, 20, 12], 30), '#241848', sh(424, 0, 378, 0, '#e08a5c', 0.8));
  for (const [x, y] of [[250, 400], [520, 360]]) form(c, limb([[380, 620], [mix(380, x, 0.6), 500], [x, y]], [13, 9, 5], 20), '#241848', sh(x + 40, 0, x - 6, 0, '#e08a5c', 0.6));
  crown(c, 380, 330, 330, 290, TONES[i % 2], { seed: 3 + i, count: 2700, size: 13, light: -0.35 });
}, 1);
/** A tree with its foot at [x, z], so many metres high */
function tree(ctx, see, [x, z], high, i, t) {
  const [sx, sy, k, deep] = see([x, 0, z]);
  if (deep < 2) return;
  const size = (high * k) / 850;
  scaled(ctx, sx, sy, size, (c) => c.drawImage(treeSheet(i), -380, -850, 760, 860), 0.006 * Math.sin(0.9 * t + i));
}

// ── the ground ──
/** The end of a shadow on the ground: what is `up` metres high at [x, z] throws it to there. Never behind the lens */
const thrown = (see, x, z, up) => {
  const long = Math.min((up / UP) * 0.98, (z - see.at[2] - 0.75) / Math.cos(ASIDE));
  return see([x - long * Math.sin(ASIDE), 0, z - long * Math.cos(ASIDE)]);
};
const DARK = '#2c1e60';
function ground(ctx, see, t, p, boy, dad) {
  const [sun] = sunAt(see);
  ctx.drawImage(lawn(), sun - HOME.x - MORE, LINE - 12);
  const near = see.at[2] + 0.8;
  // the way: light concrete, its joints come towards us
  const edge = (side) => Array.from({ length: 24 }, (_, i) => { const z = near + (SCHOOL - 0.6 - near) * (i / 23) ** 2.2; return see([way(z) + side * mix(1.62, 1.45, lin(8, 42, z)), 0, z]); });
  const [left, right] = [edge(-1), edge(1)];
  form(ctx, [...left, ...right.toReversed()], rgba('#ffcf98', 0.42), sh(0, LINE, 0, LINE + 330, '#ffe2ae', 0.55), sh(0, H + 60, 0, 760, '#6a4488', 0.5));
  form(ctx, (q) => {
    for (let z = Math.ceil(near / 1.55) * 1.55; z < 30; z += 1.55) trace(q, [[-1.6, 0], [1.6, 0], [1.6, 0.05], [-1.6, 0.05]].map(([x, dz]) => see([way(z) + x, 0, z + dz])));
    for (const side of [-1, 1]) { const line = (off) => Array.from({ length: 16 }, (_, i) => { const z = near + (30 - near) * (i / 15) ** 2; return see([way(z) + side * off, 0, z]); }); trace(q, [...line(1.62), ...line(1.7).reverse()]); }
  }, rgba('#7a4678', 0.62));
  chalk(ctx, see, near);
  // shadows: of the fence, the posts, the trees, the scaffold, and of the two
  ctx.save();
  ctx.globalAlpha *= 0.78;
  form(ctx, (q) => {
    const bar = (x, half, up) => { const [a, b, d, e] = [see([x - half, 0, FENCE]), see([x + half, 0, FENCE]), thrown(see, x + half, FENCE, up), thrown(see, x - half, FENCE, up)]; if (a[3] > 0.5) trace(q, [a, b, d, e]); };
    for (const x of BARS) bar(x, 0.022, 1.14);
    for (const x of POSTS) bar(x, 0.27, 1.42);
    for (const [x, z, high] of TREES.slice(0, 2)) { const at = (dx, up) => thrown(see, x + dx, z, up); trace(q, [at(-0.3, 0.02), at(0.3, 0.02), at(0.24, 6), at(-0.24, 6)]); }
    const wall = [[4.9, 10.2, 0.02], [4.9, 10.2, 5.2], [16, 10.2, 5.2], [16, 10.2, 0.02]].map(([x, z, up]) => thrown(see, x, z, up));
    trace(q, wall);
  }, DARK);
  ctx.restore();
  const figure = (x, z, tall, outline, a) => {
    ctx.save();
    ctx.globalAlpha *= a;
    form(ctx, (q) => { for (const part of outline) trace(q, part.map(([aside, up]) => thrown(see, x + aside * tall, z, Math.max(0.005, Math.abs(up)) * tall))); }, DARK);
    ctx.restore();
  };
  figure(boy.x, boy.z - (1.2 * boy.high) / 1000 / UP, 1.2, KID_OUTLINE, 0.82); // while he is in the air it lies apart from him
  if (dad) figure(dad.x, dad.z, 1.85, MAN_OUTLINE, 0.82);
}
const MAN_OUTLINE = [[[-0.07, 0], [0.07, 0], [0.1, 0.5], [-0.1, 0.5]], [[-0.11, 0.48], [0.11, 0.48], [0.13, 0.78], [-0.13, 0.78]], circlePts(0, 0.92, 0.055, 14)];

/** Ten chalk fields on the way: [from the first one, in fields, aside, number] */
const FIELDS = [[0, 0, 1], [1, 0, 2], [2, 0, 3], [3, -0.5, 4], [3, 0.5, 5], [4, 0, 6], [5, -0.5, 7], [5, 0.5, 8], [6, 0, 9], [7, 0, 10]];
const FIELD = 0.56;
const DIGIT = {
  0: [[[0.5, 0], [0.1, 0.25], [0.1, 0.75], [0.5, 1], [0.9, 0.75], [0.9, 0.25], [0.5, 0]]], 1: [[[0.2, 0.75], [0.55, 1], [0.55, 0]]], 2: [[[0.1, 0.8], [0.45, 1], [0.85, 0.8], [0.7, 0.45], [0.1, 0], [0.9, 0]]],
  3: [[[0.1, 0.9], [0.55, 1], [0.85, 0.78], [0.4, 0.53], [0.9, 0.28], [0.5, 0], [0.08, 0.1]]], 4: [[[0.7, 0], [0.7, 1], [0.1, 0.32], [0.95, 0.32]]], 5: [[[0.85, 1], [0.2, 1], [0.15, 0.56], [0.6, 0.62], [0.9, 0.3], [0.5, 0], [0.1, 0.08]]],
  6: [[[0.8, 0.95], [0.3, 0.7], [0.12, 0.3], [0.5, 0], [0.88, 0.28], [0.5, 0.52], [0.16, 0.36]]], 7: [[[0.1, 1], [0.9, 1], [0.4, 0]]], 8: [[[0.5, 0.54], [0.16, 0.76], [0.5, 1], [0.84, 0.76], [0.5, 0.54], [0.1, 0.26], [0.5, 0], [0.9, 0.26], [0.5, 0.54]]], 9: [[[0.86, 0.66], [0.5, 0.48], [0.14, 0.74], [0.5, 1], [0.88, 0.72], [0.7, 0.2], [0.4, 0]]],
};
const CHALK = { z: 2.55 };
/** Lines of chalk as one path: every line a thin strip on the ground, a little uneven */
function chalk(ctx, see, near) {
  const random = prng(335);
  const strips = [];
  const line = (points, half) => {
    const seen = points.map(([x, z]) => [x, z + (random() - 0.5) * 0.012]);
    for (let i = 1; i < seen.length; i++) {
      const [[x0, z0], [x1, z1]] = [seen[i - 1], seen[i]];
      const long = Math.hypot(x1 - x0, z1 - z0) || 1;
      const [nx, nz] = [(-(z1 - z0) / long) * half, ((x1 - x0) / long) * half];
      if (Math.min(z0, z1) - half < near) continue;
      strips.push([[x0 - nx, z0 - nz], [x1 - nx, z1 - nz], [x1 + nx, z1 + nz], [x0 + nx, z0 + nz]].map(([x, z]) => see([x, 0, z])));
    }
  };
  for (const [row, aside, number] of FIELDS) {
    const z = CHALK.z + row * FIELD;
    const x = way(z) + aside * FIELD * 1.16;
    const [a, b] = [0.58 * FIELD, FIELD];
    line([[x - a, z], [x + a, z], [x + a, z + b], [x - a, z + b], [x - a, z]], 0.017);
    const digits = [...String(number)];
    digits.forEach((digit, i) => {
      const wide = 0.2;
      const x0 = x + (i - digits.length / 2) * (wide + 0.05) + 0.025;
      for (const stroke of DIGIT[digit]) line(stroke.map(([u, v]) => [x0 + u * wide, z + 0.12 + v * 0.32]), 0.02);
    });
  }
  if (strips.length) form(ctx, (q) => { for (const one of strips) trace(q, one); }, rgba('#fff6e2', 0.9));
}

// ── fence, gate, scaffold ──
const POSTS = [-0.72, 2.72];
const BARS = [...Array.from({ length: 36 }, (_, i) => -1.16 - 0.22 * i), ...Array.from({ length: 26 }, (_, i) => 3.16 + 0.22 * i)];
const IRON = '#251a50';
function fence(ctx, see) {
  const at = (x, up, z = FENCE) => see([x, up, z]);
  // the two wings of the gate stand open into the yard
  for (const [side, x] of [[-1, -0.42], [1, 2.42]]) {
    const wing = (share, up) => at(x - side * 0.36 * share, up, FENCE + 1.42 * share);
    form(ctx, (q) => {
      for (let i = 0; i <= 8; i++) { const [a, b, d, e] = [wing(i / 8, 0.12), wing(i / 8 + 0.03, 0.12), wing(i / 8 + 0.03, 1.18 + 0.18 * (i / 8)), wing(i / 8, 1.18 + 0.18 * (i / 8))]; trace(q, [a, b, d, e]); }
      for (const up of [0.16, 1.04]) trace(q, [wing(0, up), wing(1.02, up), wing(1.02, up + 0.07), wing(0, up + 0.07)]);
    }, IRON, sh(side < 0 ? wing(1, 1)[0] + 20 : wing(0, 1)[0] + 20, 0, side < 0 ? wing(0, 1)[0] : wing(1, 1)[0], 0, '#e8925e', 0.6));
  }
  form(ctx, (q) => {
    const up = (x) => { const [a, b, d, e, tip] = [at(x - 0.02, 0.1), at(x + 0.02, 0.1), at(x + 0.02, 1.14), at(x - 0.02, 1.14), at(x, 1.25)]; if (a[0] < W + 40 && b[0] > -40) trace(q, [a, b, d, tip, e]); };
    BARS.forEach(up);
    for (const [from, to] of [[-9, -0.95], [2.95, 9]]) for (const high of [0.18, 1.0]) trace(q, [at(from, high), at(to, high), at(to, high + 0.055), at(from, high + 0.055)]);
  }, IRON, sh(0, at(0, 1.27)[1], 0, at(0, 0.7)[1], '#ffc27c', 0.85));
  for (const x of POSTS) {
    const [l, r, k] = [at(x - 0.25, 0)[0], at(x + 0.25, 0)[0], at(x, 0)[2]];
    const foot = at(x, 0)[1];
    const [top, cap] = [at(x, 1.22)[1], at(x, 1.34)[1]];
    form(ctx, (q) => q.rect(l, top, r - l, foot - top + 2), '#4a2f66', sh(r + 0.03 * k, 0, mix(r, l, 0.5), 0, '#ffb877', 0.9), sh(0, foot + 4, 0, mix(foot, top, 0.6), '#211648', 0.85), (q) => {
      for (let i = 0; i < 9; i++) { // bricks
        const y = mix(top, foot, i / 9);
        form(q, (z) => { z.rect(l, y, r - l, 0.012 * k); for (let j = 0; j < 3; j++) z.rect(mix(l, r, (j + (i % 2 ? 0.5 : 0.98)) / 3), y, 0.012 * k, (foot - top) / 9); }, rgba('#1c1240', 0.6));
      }
    });
    form(ctx, (q) => q.rect(l - 0.05 * k, cap, r - l + 0.1 * k, top - cap), '#7a5490', sh(r + 0.1 * k, 0, l, 0, '#ffd99c', 0.95));
    form(ctx, circlePts(at(x, 0)[0], cap - 0.13 * k, 0.15 * k, 34), '#5f4080', sh(at(x, 0)[0] + 0.2 * k, cap - 0.24 * k, at(x, 0)[0] - 0.05 * k, cap - 0.1 * k, '#ffe0a4', 0.95), sh(0, cap + 0.02 * k, 0, cap - 0.16 * k, '#2a1c54', 0.7));
  }
}

/** The house next to the school is still being built: a wall that is not finished, and the scaffold he works on */
const RAIL = { up: 1.78, z: 7.72, from: 3.5 };
const [HOOK, BELT, POLE] = [3.74, 4.06, 4.29]; // what is on it, from left to right
function building(ctx, see) {
  const at = (x, up, z) => see([x, up, z]);
  const top = [[4.95, 5.2], [6.3, 5.2], [6.3, 4.9], [8.2, 4.9], [8.2, 5.5], [11, 5.5], [11, 5.9], [17, 5.9]];
  const face = [at(4.95, 0, 10.2), ...top.map(([x, up]) => at(x, up, 10.2)), at(17, 0, 10.2)];
  const [x0, x1] = [face[0][0], at(11, 0, 10.2)[0]];
  const k = at(5, 0, 10.2)[2];
  form(ctx, face, '#33246a', sh(x0 - 6, 0, mix(x0, x1, 0.14), 0, '#e89062', 0.75), sh(0, face[0][1], 0, face[0][1] - 3.4 * k, '#1a1348', 0.9));
  form(ctx, (q) => { // rows of bricks
    for (let i = 0; i < 26; i++) { const [a, b, d, e] = [at(4.95, 0.2 * i, 10.2), at(17, 0.2 * i, 10.2), at(17, 0.2 * i + 0.018, 10.2), at(4.95, 0.2 * i + 0.018, 10.2)]; if (a[1] > -20) trace(q, [a, b, d, e]); }
  }, rgba('#140e3c', 0.5));
  for (const [x, up] of [[7.1, 1.1], [7.1, 3.7]]) form(ctx, [at(x, up, 10.2), at(x + 1.3, up, 10.2), at(x + 1.3, up + 1.5, 10.2), at(x, up + 1.5, 10.2)], '#171142', sh(at(x, up, 10.2)[0], 0, at(x + 0.6, up, 10.2)[0], 0, '#6a4a86', 0.6));
}
/** One tube from a to b in the world, 5 cm thick, lit from the left where the sun stands */
function tube(ctx, see, a, b, lit = 1) {
  const [p, q] = [see(a), see(b)];
  if (Math.min(p[3], q[3]) < 0.6) return;
  const flat = Math.abs(p[1] - q[1]) < Math.abs(p[0] - q[0]);
  const [r0, r1] = [Math.max(1, 0.027 * p[2]), Math.max(1, 0.027 * q[2])];
  form(ctx, limb([p.slice(0, 2), q.slice(0, 2)], [r0, r1], 8), '#40307c', flat ? sh(0, Math.min(p[1], q[1]) - 1.6 * r0, 0, Math.max(p[1], q[1]) + 0.2 * r0, '#ffcf92', 0.9 * lit) : sh(Math.min(p[0], q[0]) - 1.7 * r0, 0, Math.max(p[0], q[0]) + 0.1 * r0, 0, '#ffcf92', 0.95 * lit));
}
function scaffold(ctx, see, front) {
  if (!front) {
    for (const x of [POLE, 6.3, 8.4]) tube(ctx, see, [x, 0, 9.1], [x, 7.4, 9.1], 0.6);
    for (const up of [1.9, 3.9, 5.9]) tube(ctx, see, [POLE - 0.3, up, 9.1], [12, up, 9.1], 0.6);
    tube(ctx, see, [POLE, 0.1, 9.1], [6.3, 3.9, 9.1], 0.5);
    for (const up of [3.72, 5.72]) { // the planks
      const [a, b, d, e] = [see([POLE - 0.35, up, RAIL.z]), see([12, up, RAIL.z]), see([12, up, 9.1]), see([POLE - 0.35, up, 9.1])];
      form(ctx, [a, b, d, e], '#241850', sh(a[0] - 10, 0, a[0] + 150, 0, '#a85e64', 0.5));
      const low = see([POLE - 0.35, up - 0.05, RAIL.z]);
      const end = see([12, up - 0.05, RAIL.z]);
      form(ctx, [a, b, end, low], '#4a3278', sh(a[0] - 10, 0, a[0] + 220, 0, '#ffcf92', 0.8));
    }
    return;
  }
  for (const x of [POLE, 6.3]) tube(ctx, see, [x, 0, RAIL.z], [x, 7.4, RAIL.z]);
  for (const [up, from] of [[RAIL.up, RAIL.from], [4.75, POLE - 0.4]]) tube(ctx, see, [from, up, RAIL.z], [11, up, RAIL.z]);
  for (const up of [RAIL.up, 4.75]) { const [x, y, k] = see([POLE, up, RAIL.z]); form(ctx, (q) => q.roundRect(x - 0.055 * k, y - 0.05 * k, 0.11 * k, 0.1 * k, 0.02 * k), '#6a4a86', sh(x - 0.07 * k, 0, x + 0.02 * k, 0, '#ffd99c', 0.9)); }
}
/** His belt with the tools, hung over the tube: (x, y) = where it hangs, k = px per metre */
function belt(ctx, x, y, k, t) {
  scaled(ctx, x, y, k / 100, (c) => {
    const [leather, lit, dark] = ['#8a5038', '#ffd9a0', '#3a1c38'];
    const loop = (outer, inner, low) => (q) => { // a long loop that hangs over the tube
      const line = (half, foot) => [[-0.4 * half, -3], [-half, 9], [-half, foot - 12], [-0.5 * half, foot], [0.5 * half, foot], [half, foot - 12], [half, 9], [0.4 * half, -3]];
      blob(q, line(outer, low), { k: 0.4 });
      blob(q, line(inner, low - 4).toReversed(), { k: 0.4 });
    };
    form(c, loop(10, 6, 66), leather, sh(-13, 0, -2, 0, lit, 0.95), sh(0, 72, 0, 40, dark, 0.7));
    form(c, (q) => q.roundRect(-13, 26, 9, 10, 2), '#f6cf62', sh(-3, 38, -11, 27, '#8f6126', 0.8));
    // the pouch, and a wrench that looks out of it
    form(c, limb([[7, 22], [9, 46]], [1.8, 1.8], 8), '#aab4ec', sh(4, 0, 9, 0, '#fff3d0', 0.9));
    form(c, (q) => { q.arc(6.6, 18, 4.6, -1.1, 4.3); q.lineTo(5.2, 18.6); q.closePath(); }, '#aab4ec', sh(1, 13, 8, 19, '#fff3d0', 0.9));
    form(c, (q) => blob(q, [[-2, 42, 1], [19, 42, 1], [18.4, 64], [9, 70], [-1.4, 64]], { k: 0.3 }), leather, sh(-6, 44, 8, 50, lit, 0.85), sh(0, 74, 0, 54, dark, 0.8));
    form(c, (q) => blob(q, [[-3, 41, 1], [20, 41, 1], [19, 50], [8, 53], [-2, 50]], { k: 0.3 }), '#a5633f', sh(-6, 40, 8, 46, lit, 0.8), sh(0, 56, 0, 47, dark, 0.6));
  }, 0.03 * Math.sin(1.4 * t));
}

// ── Kyle ──
const DAD = 1.85;
/** He comes past us on the right and stays at the fence */
function dadAt(t, p) {
  if (t < p.b - 0.55) return null;
  const keys = [[p.b - 0.4, [1.92, 4.15]], [p.b + 0.02, [2.34, 5.2]], [p.dad + 1.1, [3.17, 7.56]]];
  const [x, z] = glide(t, keys);
  const [x1, z1] = glide(t - 0.03, keys);
  const speed = Math.hypot(x - x1, z - z1) / 0.03;
  return { x, z, amp: clamp(speed / 1.6), ph: Math.hypot(x - 1.92, z - 4.15) / 1.5 };
}
const KYLE = { ...CAST.kyle, coat: ['#c9622c', '#ffd08c', '#5f2440'] };
/** His right arm, lit from the upper right. When the forearm swings past the direction of the light, its lit side changes over in one frame: for that moment light and shadow on it go out */
function swingingArm(c, shoulder, joint, palm, how, { size, shine, rim, shade }) {
  const sun = [0.8, -0.4];
  const loose = handAt(...palm, size, { ...how, sleeve: false }).wrist;
  const wrist = handAt(...palm, size, { ...how, sleeve: false, elbow: [mix(loose[0], joint[0], 0.62), mix(loose[1], joint[1], 0.62)] }).wrist;
  const [dx, dy] = [wrist[0] - joint[0], wrist[1] - joint[1]];
  const lit = smooth(0.03, 0.42, Math.abs(dx * sun[1] - dy * sun[0]) / (Math.hypot(dx, dy) || 1));
  fullArm(c, KYLE, shoulder, palm, how, { elbow: joint, sun, size, shine, rim, shade, part: 'upper' });
  fullArm(c, KYLE, shoulder, palm, how, { elbow: joint, sun, size, shine: shine * lit, rim: rim * lit, shade: shade * lit, part: 'below' });
}
function father(ctx, see, t, p, dad) {
  const [x, feet, k] = see([dad.x, 0, dad.z]);
  const h = DAD * k;
  const [hx, hy, hk] = see([HOOK, RAIL.up - 0.03, RAIL.z]); // the hook for his helmet
  const own = ([px, py]) => [((px - x) / h) * 1000, ((py - feet) / h) * 1000];
  const lifts = s2(lin(p.day - 0.62, p.day - 0.06, t));
  const lets = p.day + 0.08; // from this moment on it hangs on its own
  const sinks = s2(lin(p.day + 0.16, p.day + 0.82, t)); // then his forearm swings up over the elbow to the other side and lies down on the fence like the left one
  const swings = t < lets ? 0 : 0.36 * Math.exp(-1.3 * (t - lets)) * Math.sin(7.2 * (t - lets));
  const arrived = smooth(p.dad + 0.7, p.dad + 1.5, t);
  const step = dad.amp * Math.sin(TURN * dad.ph);
  const lean = 6 * step + 12 * lifts * (1 - sinks);
  const sees = mix(-0.72 * arrived, 0.5, lifts * (1 - sinks)); // he looks at his son, for a moment at the hook
  const light = { shine: 0.95, rim: 0.35, shade: 0.85, size: 122 };
  const hang = [150 + 8 * step, -452 - 10 * step];
  const hook = own([hx, hy]);
  const HOLDS = 62; // so far below the hook his hand holds the strap
  const carried = glide(lifts, [[0, hang], [0.5, [262, -610]], [1, [hook[0], hook[1] + HOLDS]]]);
  const palm = glide(sinks, [[0, carried], [0.32, [246, -700]], [0.64, [150, -712]], [1, [92, -604]]]);
  const roll = glide(sinks, [[0, mix(176, 14, lifts)], [0.32, 24], [0.64, -32], [1, -96]]);
  const joint = [mix(172, 206, Math.max(lifts, sinks)) + 6 * step, mix(mix(-606, -590, lifts), -604, sinks)];
  const hanging = (draw) => { // on his hand, later on the hook
    const [mx, my] = t >= lets ? [hx, hy] : [x + (carried[0] * h) / 1000, feet + ((carried[1] - HOLDS) * h) / 1000];
    scaled(ctx, mx, my, 1, (c) => { c.rotate(swings); draw(c); });
  };
  const rightArm = (c) => swingingArm(c, [98 + lean, -756], joint, palm, { pose: mixPose(POSE.hook, POSE.relaxed, sinks), side: 'right', yaw: 168, pitch: 0.6, roll }, light);
  scaled(ctx, x, feet, h / 1000, (c) => { // his left elbow on the fence, the forearm lies on it in front of him
    fullArm(c, KYLE, [-98 + lean, -756], [mix(-148, -64, arrived) + 8 * step, mix(-462, -618, arrived)], { pose: POSE.relaxed, side: 'left', yaw: 192, pitch: 0.6, roll: mix(184, 96, arrived) }, { bend: 1, elbow: [mix(-168, -206, arrived) + 6 * step, mix(-606, -604, arrived)], sun: [-0.8, -0.3], ...light });
    if (sinks > 0) rightArm(c);
  });
  personF(ctx, x, feet, h, { t: t + 0.7, ph: dad.ph, amp: 0.8 * dad.amp, back: 1, short: 1, look: KYLE, hair: 'short', arms: 'none', lean, ...glance(sees), nod: 0.12 * lifts * (1 - sinks), l: 1, r: 0.35, shade: 0.9 });
  // his fingers go round the strap, the helmet hangs before his arm: nothing changes places when he lets go
  hanging((c) => form(c, limb([[-0.09 * hk, 0.2 * hk], [0, 0.005 * hk], [0.09 * hk, 0.2 * hk]], [0.008 * hk, 0.009 * hk, 0.008 * hk], 20), '#4a2f5e', sh(-0.1 * hk, 0, 0.02 * hk, 0, '#ffcf92', 0.8)));
  const before = 1 - s2(lin(0.12, 0.42, sinks)); // while the hand is far out at his side it goes over to the other side of his jacket
  if (before > 0) scaled(ctx, x, feet, h / 1000, (c) => { c.globalAlpha *= before; rightArm(c); });
  hanging((c) => helmet(c, 0, 0.3 * hk, 0.125 * hk, { back: 1, turn: -0.2, tilt: 0.05, l: 1, r: 0.25 }));
}
const AT_THE_FENCE = 1120; // px, a little more than he ever measures there
/** Kyle: on his way the grain follows his size, at the fence it keeps its scale although the camera still comes nearer */
function kyle(ctx, see, t, p, dad) {
  const [, , k, deep] = see([dad.x, 0, dad.z]);
  if (deep < 0.35) return;
  evenGrain(Math.max(AT_THE_FENCE, DAD * k), DAD * k, () => father(ctx, see, t, p, dad));
}

// ── the picture ──
const TREES = [[-5.4, 13.5, 8.6, 0], [-9.4, 19, 9.4, 1], [-12.6, 27, 9, 2], [-7.4, 33, 7.4, 3], [21, 30, 8.4, 1]];
/** Leaves that the wind takes off the trees, before everything */
function leaves(ctx, t, see) {
  const random = prng(336);
  const drift = 60 * see.at[0] + 520 * see.yaw;
  for (let i = 0; i < 26; i++) {
    const [x0, y0, near, phase, tone] = [random(), random(), 0.4 + 1.5 * random() ** 2, 7 * random(), random()];
    const y = ((y0 * 1200 + t * 62 * near) % 1200) - 60;
    const x = ((((x0 * 2300 - t * 38 * near - drift * near + 40 * near * Math.sin(1.2 * t + phase)) % 2300) + 2300) % 2300) - 190;
    const turn = Math.sin(2.1 * t + phase);
    form(ctx, (q) => q.ellipse(x, y, 9 * near + 2, (9 * near + 2) * (0.2 + 0.36 * Math.abs(turn)), phase + turn, 0, TURN), ['#ffd08a', '#f0935c', '#c4607a'][Math.floor(3 * tone)]);
  }
}
/** S.33 and S.34. sun: [x, y, r] = where the sun is drawn on its way in, null = at its place · vane 0..1 = how much of the wind vane can be seen */
export function school(ctx, t, s, { sun = null, disc = {}, vane = 1 } = {}) {
  const p = schoolPlan(s);
  const see = schoolEye(t, p);
  const place = sunAt(see);
  const boy = boyAt(t, p);
  const dad = dadAt(t, p);
  if (sun) { // on the way in the picture stands a little lower: above it the sky goes on
    ctx.save();
    ctx.scale(1, -1);
    ctx.drawImage(morning(), place[0] - HOME.x - MORE, 0);
    ctx.restore();
  }
  ctx.drawImage(morning(), place[0] - HOME.x - MORE, 0);
  sunDisc(ctx, sun ?? place, disc);
  // hills
  const shift = place[0] - HOME.x - 14 * see.at[0];
  form(ctx, (q) => blob(q, [[-420, LINE + 30, 1], [-420, 520], [-60, 492], [260, 512], [620, 488], [980, 516], [1420, 498], [1840, 484], [2300, 506], [2700, 498], [2700, LINE + 30, 1]].map(([x, y, ...rest]) => [x + shift, y, ...rest])), '#6a4590', sh(0, 470, 0, 560, '#f0956e', 0.6));
  for (const [x, z, high, i] of TREES.slice(4)) tree(ctx, see, [x, z], high, i, t);
  const [sx, sy, k] = see([DOOR, 0, SCHOOL]);
  const since = t - p.school + 0.03;
  bell(ctx, sx, sy, k, since < 0 ? 0 : 0.62 * Math.sin(8.2 * since) * Math.min(1, since / 0.08) * Math.exp(-0.62 * since));
  ctx.drawImage(schoolSheet(), sx - 18 * k, sy - 19 * k, 36 * k, 20 * k);
  windVane(ctx, sx, sy, k, vane);
  pigeons(ctx, t, p, [sx, sy, k]);
  ground(ctx, see, t, p, boy, dad);
  halo(ctx, place[0] - 60, LINE + 30, 520, '#ffb062', 0.5, { flat: 0.32, grain: 0.5 }); // light in the air over the yard
  for (const [x, z, high, i] of TREES.slice(0, 4).toReversed()) tree(ctx, see, [x, z], high, i, t);
  // the others are already on their way to the door
  for (const [i, [aside, z0, tall, speed]] of [[-0.95, 25, 1.3, 1], [0.6, 20.5, 1.24, 1.05], [-0.5, 15.6, 1.18, 1.1]].entries()) {
    const z = z0 + speed * (t - p.a);
    const [px, py, pk] = see([way(z) + aside, 0, z]);
    halo(ctx, px - 0.2 * pk, py, 0.5 * pk, DARK, 0.7, { flat: 0.24, op: 'source-over', grain: 0.2 });
    kid(ctx, px, py, tall * pk, { look: PUPILS[i], t: t + i, ph: (speed * (t - p.a)) / 1.1 + 0.3 * i, amp: 1, l: 0.7, r: 1 });
  }
  building(ctx, see);
  scaffold(ctx, see, false);
  const him = () => {
    const [bx, by, bk] = see([boy.x, 0, boy.z]);
    const stands = 1 - smooth(0, 110, boy.high); // the dark under his shoes stays behind when he jumps
    if (stands > 0) halo(ctx, bx, by, 0.42 * bk, '#1c1248', 0.75 * stands, { flat: 0.2, op: 'source-over', grain: 0.2 });
    const waves = smooth(p.day + 0.28, p.day + 0.62, t);
    kid(ctx, bx, by, 1.2 * bk, { t, ph: boy.ph, amp: 1 - 0.25 * waves, air: boy.air, high: boy.high, bagUp: boy.bagUp, wave: waves, waving: 0.42 * waves * Math.sin(10.5 * (t - p.day)), l: 0.6, r: 1, top: 0.7 });
  };
  if (boy.z > FENCE) { him(); fence(ctx, see); } else { fence(ctx, see); him(); }
  scaffold(ctx, see, true);
  const [gx, gy, gk] = see([BELT, RAIL.up, RAIL.z]);
  if (gk < 2000) belt(ctx, gx, gy, gk, t);
  if (dad) kyle(ctx, see, t, p, dad);
  leaves(ctx, t, see);
}
