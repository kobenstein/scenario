// 2.78, 2.79 and A.01 are one place. A dark garden from long ago: Kyra rolls back along her own two tracks. On the low wall lies what it might have been, a pair of roller skates, a jacket, a glass of lemonade.
// Before each she stops and turns it round. Then the morning runs along the tracks: skates are only skates. She lays her hands in her lap.
// And the camera goes back and back: behind the garden stands a house with a hundred windows. On every sill lies a dark phone, and behind every one somebody waits.
// Everything is laid out in px of a world of its own: the ground is at y = 0, up is negative, x runs to the right. The camera is { x, y, z } = the point in the middle of the picture and the zoom.
import {
  art, blob, circlePts, form, glide, H, halo, kf, limb, lin, mix, mixHex, orb, osc, personF, plate, prng, q4, rgba, s2, sh, soft, W,
} from '../../../../bausatz/index.mjs';
import { kyraS, LAP, WHEEL } from './kyra.mjs';
import { reading, sitting } from './s2c_letters.mjs';
import { crowd, GOLD, WHO } from './look.mjs';
import { blade, box, dusk, graded, inside, sheet, way } from './s2c_parts.mjs';

const TALL = 860; // Kyra, standing height in px
const THINGS = [-470, -1080, -1690]; // skates, jacket, glass
const WALL = -262; // upper edge of the low garden wall
const [CELL_W, CELL_H, FLOORS, BASE] = [470, 560, 5, -300]; // the house: one window each, the lowest floor begins at BASE
const ROOF = BASE - FLOORS * CELL_H - 60;
const SUN = [-620, ROOF + 40];

const stopAt = (i) => THINGS[i] - 186;
/** Where she is: three ways back, three stops. reach 0..1 = her hand is at thing number at, turned = how far each has been turned round */
function wayOf(t, s) {
  const [a, b, c] = [s.w('can') + 0.42, s.w('start') - 0.12, s.w('did') + 0.3];
  const keys = [[s.a - 0.2, -60], [a - 0.05, stopAt(0)], [a + 0.46, stopAt(0) - 6, s2], [b - 0.02, stopAt(1), s2], [b + 0.46, stopAt(1) - 6, s2], [c, stopAt(2), s2]];
  const x = kf(t, keys.map(([time, value]) => [time, value, s2]));
  const reaches = [[a, a + 0.42], [b, b + 0.4], [c, c + 0.62]].map(([from, to]) => s2(lin(from - 0.26, from + 0.04, t)) * (1 - s2(lin(to, to + 0.26, t))));
  const reach = Math.max(...reaches);
  const turned = [a, b, c].map((from, i) => s2(lin(from + 0.02, from + [0.4, 0.38, 0.56][i], t)));
  return { x, reach, turned, at: reaches.indexOf(reach) };
}
const FEET = 146; // the ground under her wheels
/** Where her hand has to be on each thing: half the width it turns through and the height, in her own units */
const GRIPS = [[88, -535], [92, -520], [44, -560]];
function herHold(t, s) {
  const { x, reach, turned, at } = wayOf(t, s);
  const calm = q4(lin(s.r('2.79') + 0.75, s.r('2.79') + 1.6, t));
  const moving = (1 - reach) * (1 - s2(lin(s.w('wrong') + 0.5, s.w('wrong') + 1.0, t)));
  const [half, high] = GRIPS[at];
  return {
    roll: ((x - 60) / TALL) * 1000, drive: Math.min(moving, 1 - calm), nod: mix(-0.35, 0.06, calm) - 0.2 * reach, lean: mix(-0.16, 0.12, calm) - 0.12 * reach,
    near: reach > 0.02 ? [mix(120, 206 - half * Math.cos(Math.PI * turned[at]), reach), mix(-380, high, reach)] : null, // the hand goes round with the thing
  };
}
const eyeAt = (t, s) => {
  const [still, house] = [s.r('2.79'), s.r('A.01')];
  return glide(t, [
    [s.a - 0.7, [-120, -322, 1.02]],
    [s.w('start') - 0.2, [stopAt(1) + 220, -322, 0.98]],
    [still - 0.25, [stopAt(2) + 170, -322, 0.96]],
    [still + 1.5, [stopAt(2) + 560, -400, 0.76]],
    [house + 0.1, [-1240, -640, 0.6]],
    [house + 1.75, [-960, -1790, 0.25]],
    [s.b + 0.6, [-940, -1930, 0.234]],
  ]);
};

// ── the house ──
/** One window with somebody behind it, 470 × 560. Everybody holds themselves a little differently */
const windowOf = (i) => art(`2c window ${i}`, CELL_W, CELL_H, (c) => {
  const [x, y, w, h] = [96, 84, 278, 356];
  form(c, box(x - 26, y - 26, w + 52, h + 44), '#9ea7bd', sh(x + w + 40, 100, x - 20, 200, '#f3e6dd', 0.55), sh(x - 40, 400, x + 80, 330, '#59658a', 0.6));
  form(c, box(x, y, w, h), '#26335c', sh(x + w, y, x + 60, y + 220, '#6476a4', 0.75));
  c.save();
  c.beginPath();
  c.rect(x, y, w, h);
  c.clip();
  if (i % 3 === 0) form(c, [[x, y], [x + 86, y], [x + 40, y + h], [x, y + h]], '#4b5680', sh(x + 90, y, x, y, '#8c98bd', 0.6));
  if (i % 3 === 1) form(c, [[x + w, y], [x + w - 80, y], [x + w - 50, y + h], [x + w, y + h]], '#3c4771', sh(x + w - 80, y, x + w, y, '#8c98bd', 0.6));
  const who = i === 9 ? WHO.withStick : crowd(i * 3 + 1);
  const px = x + w * [0.5, 0.58, 0.4, 0.52, 0.45, 0.6, 0.5, 0.42, 0.55, 0.48][i];
  personF(c, px, y + h + [330, 300, 360, 320, 345, 310, 350, 330, 300, 355][i], 640, { ...who, t: i, turn: [0.2, -0.5, 0.6, -0.2, 0.4, -0.6, 0, 0.5, -0.4, 0.3][i], nod: [-0.7, -0.5, -0.8, 0.2, -0.6, -0.4, -0.9, -0.3, -0.7, -0.5][i], lean: [0, 12, -10, 4, -6, 8, 0, -12, 6, 0][i], arms: 'none', l: 0.15, r: 0.6, shade: 0.85 });
  form(c, [[x + 20, y], [x + 120, y], [x + 10, y + h], [x, y + h], [x, y + 60]], rgba('#aebada', 0.2));
  c.restore();
  form(c, box(x + w / 2 - 7, y, 14, h * 0.42), '#9ea7bd');
  form(c, box(x, y + h * 0.42, w, 13), '#9ea7bd');
  form(c, [[x - 40, y + h + 8], [x + w + 40, y + h + 8], [x + w + 54, y + h + 40], [x - 54, y + h + 40]], '#c9c6cf', sh(x + w, y + h, x + 40, y + h + 40, '#fff0dc', 0.7));
  form(c, box(x - 54, y + h + 40, w + 108, 14), '#5d688c');
  // the phone, its screen down
  const p = x + w * [0.62, 0.3, 0.7, 0.34, 0.66, 0.28, 0.64, 0.68, 0.32, 0.7][i];
  form(c, [[p - 52, y + h + 26], [p + 40, y + h + 26], [p + 54, y + h + 36], [p - 62, y + h + 36]], rgba('#2c3557', 0.7));
  form(c, (q) => q.roundRect(p - 48, y + h + 7, 96, 22, 9), '#121a42', sh(p + 50, y + h, p - 20, y + h + 16, '#92a4e2', 0.85));
}, 1);
const brick = () => art('2c house wall', CELL_W * 2, CELL_H, (c) => {
  form(c, box(0, 0, CELL_W * 2, CELL_H), '#6f7a9e');
  const random = prng(401);
  for (let row = 0; row < 20; row++) for (let i = -1; i < 14; i++) form(c, box(i * 72 + (row % 2) * 36, row * 28, 69, 25.6), mixHex('#6a7498', '#8089a8', random()));
  form(c, box(0, CELL_H - 20, CELL_W * 2, 20), '#8d96b2', sh(0, CELL_H - 24, 0, CELL_H - 6, '#d6cfd2', 0.6));
});
function house(ctx, seen) {
  const cols = [Math.floor(seen.x0 / CELL_W) - 1, Math.ceil(seen.x1 / CELL_W)];
  const floors = [Math.max(0, Math.floor((BASE - seen.y1) / CELL_H) - 1), Math.min(FLOORS - 1, Math.floor((BASE - seen.y0) / CELL_H))];
  for (let floor = floors[0]; floor <= floors[1]; floor++) {
    const y = BASE - (floor + 1) * CELL_H;
    for (let i = cols[0] - (Math.abs(cols[0]) % 2); i <= cols[1]; i += 2) ctx.drawImage(brick(), i * CELL_W - 0.5, y - 0.5, CELL_W * 2 + 1, CELL_H + 1);
    for (let i = cols[0]; i <= cols[1]; i++) ctx.drawImage(windowOf((((i * 7 + floor * 3) % 10) + 10) % 10), i * CELL_W, y, CELL_W, CELL_H);
  }
  if (seen.y0 > ROOF + 80) return;
  form(ctx, box(seen.x0 - 60, ROOF + 6, seen.x1 - seen.x0 + 120, 60), '#59648a', sh(0, ROOF, 0, ROOF + 50, '#ffcf96', 0.85));
  form(ctx, box(seen.x0 - 60, ROOF - 12, seen.x1 - seen.x0 + 120, 24), '#ffd9a0');
  for (const x of [-3300, -2350, -1500, 160, 1000, 1900]) {
    form(ctx, box(x, ROOF - 210, 130, 210), '#4d5880', sh(x > SUN[0] ? x - 20 : x + 150, 0, x + 65, 0, '#ffc88a', 0.8));
    form(ctx, box(x - 14, ROOF - 226, 158, 26), '#6a7498');
  }
}
const dawnSky = () => art('2c garden sky', W, 700, (c) => c.drawImage(plate(W, 700, (x, y) => 0.25 + 0.75 * (y / 700) ** 1.2 * mix(0.7, 1, Math.exp(-(((x - 1000) / 700) ** 2))), [[0, '#7d92c4'], [0.4, '#c3b2c8'], [0.72, '#f9c795'], [1, '#ffeab2']], { grain: 0.2, seed: 79 }), 0, 0));

// ── the garden ──
/** The low wall with the hedge behind it, 1200 px that repeat */
const hedge = () => art('2c garden hedge', 1200, 620, (c) => { // 0 = 620 px above the ground
  const random = prng(782);
  for (let i = -1; i < 9; i++) {
    const [x, y, r] = [i * 150 + 40 * random(), 250 + 70 * random(), 120 + 50 * random()];
    for (const dx of [0, 1200, -1200]) form(c, circlePts(x + dx, y, r, 26), i % 2 ? '#3f6a55' : '#4d7a58', orb(x + dx + 50, y - 60, r, '#f0cf96', 0.75), sh(x + dx - r, y + r, x + dx, y, '#1f3d45', 0.7));
  }
  form(c, box(0, 300, 1200, 320), '#2f5148');
  for (let row = 0; row < 4; row++) for (let i = -1; i < 9; i++) {
    const [x, y] = [i * 150 + (row % 2) * 70, 366 + row * 62];
    const tone = mixHex('#8d8794', '#a89d9f', ((i * 37 + row * 13) % 10) / 10);
    form(c, (q) => q.roundRect(x + 2, y + 2, 146, 58, 12), tone, sh(x + 160, y - 10, x + 40, y + 40, '#ffe0b2', 0.55), sh(x - 10, y + 70, x + 40, y + 20, '#565a74', 0.6));
  }
  form(c, box(0, 336, 1200, 32), '#c0b4b0', sh(0, 330, 0, 366, '#fff0d2', 0.8));
}, 0.8);
const path = () => art('2c garden path', 1200, 520, (c) => { // 0 = 14 px above the ground line of the wall
  form(c, box(0, 0, 1200, 520), '#8f9a72', sh(0, 0, 0, 90, '#50664f', 0.8));
  form(c, box(0, 78, 1200, 190), '#cdb89c', sh(0, 60, 0, 170, '#8f8074', 0.55));
  const random = prng(783);
  for (let i = 0; i < 90; i++) { const [x, y] = [1200 * random(), 88 + 170 * random()]; form(c, (q) => q.ellipse(x, y, 5 + 9 * random(), 3 + 3 * random(), 0, 0, 7), i % 2 ? '#e8d6b8' : '#a3907e'); }
  for (let i = 0; i < 70; i++) blade(c, 1200 * random(), 300 + 190 * random(), 26 + 30 * random(), 20 * (random() - 0.5), 4, i % 3 ? '#6f8458' : '#a9b07c');
}, 0.8);
const reeds = () => soft('2c garden reeds', 1500, 520, (c) => {
  const random = prng(784);
  for (let i = 0; i < 44; i++) blade(c, 1500 * random(), 520, 180 + 300 * random() ** 1.6, 150 * (random() - 0.5), 9 + 8 * random(), i % 2 ? '#12262f' : '#1b3438');
  for (const [x, y] of [[230, 190], [1080, 220]]) for (let k = 0; k < 6; k++) form(c, (q) => q.ellipse(x + 8 * Math.sin(k), y + k * 16, 11, 9, 0, 0, 7), '#33505a');
}, 4);

// ── what it might have been. Each stands on the wall, origin at the middle of its foot ──
const skates = () => art('2c skates', 300, 220, (c) => {
  for (const [x, y] of [[36, -14], [96, 0]]) {
    c.save();
    c.translate(x, 196 + y);
    form(c, (q) => blob(q, [[10, -150, 1], [84, -156, 1], [88, -104], [150, -74], [166, -44, 1], [164, -28, 1], [8, -28, 1], [6, -90]]), '#e6e4ee', sh(180, -160, 60, -60, '#fffdf4', 0.9), sh(-10, -20, 60, -80, '#8a90b8', 0.7));
    form(c, box(4, -32, 164, 13), '#3f6fa8');
    form(c, [[10, -150], [84, -156], [86, -134], [10, -128]], '#3f6fa8');
    for (const k of [0, 1, 2]) form(c, limb([[84, -112 + k * 15], [102, -108 + k * 14], [116, -96 + k * 11]], [3, 3, 3]), '#3f6fa8');
    for (const wx of [30, 72, 136]) { form(c, circlePts(wx, -10, 15, 20), '#2c3560', orb(wx + 5, -15, 13, '#9fb0ea', 0.9)); form(c, circlePts(wx, -10, 5, 12), '#e9c987'); }
    c.restore();
  }
}, 1.2);
const jacket = () => art('2c jacket', 380, 330, (c) => { // on its peg and forgotten: the shoulders slope, both sleeves hang straight down
  form(c, limb([[118, 78], [82, 164], [78, 290]], [32, 30, 25]), '#4b3f8a', sh(100, 60, 60, 150, '#9a8bd6', 0.5), sh(50, 310, 90, 190, '#251c50', 0.6));
  form(c, limb([[262, 78], [300, 164], [304, 294]], [32, 30, 25]), '#6a58b0', sh(344, 140, 290, 180, '#f6d8d0', 0.9));
  for (const x of [53, 279]) form(c, (q) => q.roundRect(x, x < 100 ? 282 : 286, 50, 24, 8), '#d9cfe6', sh(x + 56, 270, x + 10, 300, '#fff4e0', 0.8));
  form(c, (q) => blob(q, [[122, 54, 1], [160, 24], [190, 20], [220, 24], [258, 54, 1], [272, 180], [284, 300, 1], [236, 306], [190, 298], [140, 308], [98, 300, 1], [110, 180]]), '#6a58b0', sh(320, 20, 190, 170, '#f0c8d8', 0.8), sh(70, 330, 170, 200, '#2e2560', 0.7));
  form(c, limb([[98, 300], [140, 308], [190, 298], [236, 306], [284, 300]], [9, 9, 9, 9, 9]), '#d9cfe6', sh(300, 280, 180, 310, '#fff4e0', 0.7));
  for (const [x0, x1] of [[150, 138], [232, 244]]) form(c, limb([[x0, 120], [mix(x0, x1, 0.6), 200], [x1, 286]], [2, 7, 3]), '#40347e'); // folds
  form(c, (q) => blob(q, [[152, 26, 1], [190, 18], [228, 26, 1], [218, 66], [190, 92], [162, 66]]), '#2e2560');
  form(c, (q) => blob(q, [[148, 22, 1], [166, 18, 1], [188, 92, 1], [168, 100, 1]]), '#8471c6');
  form(c, (q) => blob(q, [[232, 22, 1], [214, 18, 1], [192, 92, 1], [212, 100, 1]]), '#8471c6', sh(250, 20, 200, 80, '#f6d8d0', 0.7));
  form(c, limb([[190, 94], [189, 200], [191, 294]], [3.4, 3.4, 3.4]), '#2e2560');
  for (const y of [130, 178, 226, 268]) form(c, circlePts(202, y, 7, 14), '#f2cf8e');
}, 1.1);
const glass = () => art('2c lemonade', 200, 300, (c) => {
  form(c, limb([[128, 170], [146, 60], [160, 6]], [7, 7, 7]), '#e8e4ee', sh(170, 0, 130, 100, '#ffffff', 0.9));
  form(c, [[40, 60], [156, 60], [138, 286], [58, 286]], rgba('#e6f0ec', 0.55));
  form(c, [[45, 112], [151, 112], [138, 280], [59, 280]], '#f0c95a', sh(170, 110, 90, 200, '#fff5bc', 0.9), sh(40, 290, 90, 210, '#c08a34', 0.6));
  form(c, (q) => q.ellipse(98, 112, 53, 11, 0, 0, 7), '#fbe9a0');
  form(c, circlePts(48, 74, 34, 26), '#f6d25c', orb(56, 66, 26, '#fff8c8', 0.9));
  for (let k = 0; k < 6; k++) form(c, limb([[48, 74], [48 + 13 * Math.cos(k * 1.05), 74 + 13 * Math.sin(k * 1.05)], [48 + 25 * Math.cos(k * 1.05), 74 + 25 * Math.sin(k * 1.05)]], [1.5, 2, 2]), '#fffbe0');
  form(c, limb([[58, 90], [66, 180], [72, 270]], [4, 5, 3]), rgba('#ffffff', 0.85));
}, 1.2);
/** A post of the wall with a peg: there the jacket hangs */
const post = () => art('2c garden post', 160, 420, (c) => {
  form(c, box(46, 40, 60, 372), '#6b5a62', sh(120, 100, 60, 120, '#e8c8a4', 0.75), sh(40, 380, 80, 220, '#3a3450', 0.7));
  form(c, [[38, 42], [76, 10], [114, 42]], '#87727a', sh(120, 10, 60, 50, '#ffe0b8', 0.8));
});
const STUFF = [[skates, 220, 161, 8], [jacket, 316, 274, 162], [glass, 122, 183, 8]]; // width, height, how far each reaches below the edge of the wall
function thing(ctx, i, turned) {
  const [make, w, h, low] = STUFF[i];
  const angle = Math.PI * turned;
  const narrow = Math.max(0.1, Math.abs(Math.cos(angle)));
  if (i === 1) {
    form(ctx, box(THINGS[1] - 62, WALL + 6, 46, 262), rgba('#2a3350', 0.4)); // the shadow of the post on the wall
    ctx.drawImage(post(), THINGS[1] - 76, WALL - 152, 160, 420);
  } else form(ctx, (q) => q.ellipse(THINGS[i] - 34, WALL + 8, w * 0.52, 11, 0, 0, 7), rgba('#2a3350', 0.5));
  ctx.save();
  ctx.translate(THINGS[i], WALL + low);
  ctx.scale(Math.cos(angle) < 0 ? -narrow : narrow, 1);
  ctx.drawImage(make(), -w / 2, -h, w, h);
  ctx.restore();
}

/** Night over the garden, multiplied: the moon still finds her at (x, y). front = x on the screen up to which it still is night */
function night(ctx, front, x, y) {
  if (front <= -300) return;
  const picture = sheet(3, (c) => {
    const dark = c.createRadialGradient(x, y, 120, x, y, 1150);
    for (const [at, colour] of [[0, '#b9c6f2'], [0.3, '#8494d0'], [0.65, '#42549a'], [1, '#26346e']]) dark.addColorStop(at, colour);
    c.fillStyle = dark;
    c.fillRect(0, 0, W, H);
    if (front > W + 320) return;
    c.globalCompositeOperation = 'destination-out';
    const gone = c.createLinearGradient(front - 320, 0, front + 320, 0);
    gone.addColorStop(0, 'rgba(0,0,0,0)');
    gone.addColorStop(1, 'rgba(0,0,0,1)');
    c.fillStyle = gone;
    c.fillRect(0, 0, W, H);
  });
  ctx.save();
  ctx.globalCompositeOperation = 'multiply';
  ctx.drawImage(picture, 0, 0);
  ctx.restore();
}

const HOUR = { x: 860, y: 420, r: 1300, near: '#f8f4f2', far: '#8a80a4' };
export const garden = graded(longWay, HOUR);
/** The house, the garden and Kyra in the same light, cut out: no sky and no twig. Uses the sheets 1 and 2 */
export function houseAlone(t, s) {
  const bare = sheet(1, (c) => longWay(c, t, s, { sky: false }));
  return sheet(2, (c) => { c.drawImage(bare, 0, 0); dusk(c, { ...HOUR, cut: bare }); });
}
/** her = { x, y, h, pose } on the screen while she is still on her way in, right = px the camera then still looks further to the right */
function longWay(ctx, t, s, { her = null, right = 0, sky = true } = {}) {
  const [x0, cy, z] = eyeAt(t, s);
  const cx = x0 + right / z;
  const seen = { x0: cx - 960 / z, x1: cx + 960 / z, y0: cy - 540 / z, y1: cy + 540 / z };
  const way = wayOf(t, s);
  const dawn = lin(s.r('2.79') - 0.12, s.r('2.79') + 1.35, t);
  const toScreen = (x) => 960 + (x - cx) * z;
  const front = mix(W + 500, -420, s2(dawn));
  const wide = lin(0.72, 0.3, z);
  if (sky && seen.y0 < ROOF) {
    const y = 540 + (ROOF - cy) * z;
    ctx.drawImage(dawnSky(), 0, y - 560, W, 700);
    halo(ctx, toScreen(SUN[0]), y + 6, 760, '#fff0c0', 0.9);
    form(ctx, circlePts(toScreen(SUN[0]), y + 26, 92, 48), '#fff6d2');
  } else if (sky) form(ctx, box(0, 0, W, H), '#6f7a9e');
  ctx.save();
  ctx.translate(960, 540);
  ctx.scale(z, z);
  ctx.translate(-cx, -cy);
  house(ctx, seen);
  // the wall of the house lies in the shade, darker towards the garden
  form(ctx, box(seen.x0 - 20, BASE - 420, seen.x1 - seen.x0 + 40, 420), null, sh(0, BASE + 60, 0, BASE - 420, '#1f2e52', 0.75));
  for (let i = Math.floor(seen.x0 / 1200); i <= seen.x1 / 1200; i++) {
    ctx.drawImage(path(), i * 1200, -26, 1201, 520);
    ctx.drawImage(hedge(), i * 1200, -620, 1201, 620);
  }
  if (seen.y1 > 480) form(ctx, box(seen.x0 - 20, 480, seen.x1 - seen.x0 + 40, seen.y1 - 460), '#7f8e68', sh(0, 470, 0, 1100, '#4a624f', 0.7));
  THINGS.forEach((_, i) => thing(ctx, i, way.turned[i]));
  // her two tracks through the garden
  const glimmer = 0.55 + 0.1 * Math.sin(t * 1.6);
  for (const [y, w] of [[112, 11], [178, 15]]) form(ctx, box(seen.x0 - 20, y, seen.x1 - seen.x0 + 40, w), '#8f7d70');
  const [x, foot, tall] = her ? [cx + (her.x - 960) / z, cy + (her.y - 540) / z, her.h / z] : [way.x, FEET, TALL];
  const shape = { t, ...(her?.pose ?? herHold(t, s)) };
  ctx.save(); // shadow: away from the morning
  ctx.globalAlpha *= 0.5;
  ctx.transform(1, 0, 0.9, -0.12, x, foot);
  kyraS(ctx, 0, 0, tall, { ...shape, flat: '#33405a' });
  ctx.restore();
  kyraS(ctx, x, foot, tall, { ...shape, r: 1, l: 0.1, shade: 0.72, rim: '#ffe2ac' });
  ctx.restore();

  night(ctx, front, toScreen(x) + 60, 540 + (-330 - cy) * z);
  // the tracks glimmer in the dark, and in the morning the light runs along them
  const line = (y, w, from, to, colour, a) => {
    if (to <= from || a <= 0) return;
    ctx.save();
    ctx.globalAlpha *= a;
    const behind = y < foot ? [toScreen(x - 0.17 * tall), toScreen(x + 0.24 * tall)] : [0, 0]; // the far track goes on behind her wheels
    for (const [a0, b0] of [[from, Math.min(to, behind[0])], [Math.max(from, behind[1]), to]]) if (b0 > a0) form(ctx, box(a0, 540 + (y - cy) * z, b0 - a0, Math.max(1.5, w * z)), colour);
    ctx.restore();
  };
  for (const [y, w] of [[112, 11], [178, 15]]) {
    line(y, w, 0, Math.min(W, front), '#a9c4ff', glimmer);
    line(y, w, Math.max(0, front), W, GOLD.light, 0.85 * (1 - 0.75 * wide));
  }
  if (dawn > 0 && dawn < 1) halo(ctx, front, 540 + (146 - cy) * z, 620, '#ffd890', 0.5 * Math.sin(Math.PI * dawn), { flat: 0.42 });
  // grass in front, close to us
  const low = mix(0, 620, q4(lin(0.72, 0.5, z)));
  if (low < 600) for (let i = -1; i < 3; i++) {
    const shift = (((-cx * z * 1.35) % 1500) + 1500) % 1500;
    ctx.drawImage(reeds(), i * 1500 + shift - 1500 + 4 * osc(t, 1), 740 + low, 1500, 520);
  }
  if (sky && wide > 0) branch(ctx, t, wide);
}
/** A twig comes into the picture while we go back */
const twig = () => soft('2c garden twig', 900, 620, (c) => {
  form(c, limb([[-20, 40], [320, 120], [700, 90], [880, 180]], [20, 14, 9, 4]), '#26304e');
  for (let i = 0; i < 26; i++) { const u = i / 26; const [x, y] = [60 + 800 * u, 60 + 90 * Math.sin(u * 3) + 60 * Math.sin(i * 2.4)]; form(c, (q) => q.ellipse(x, y, 46, 20, i * 1.3, 0, 7), i % 3 ? '#2c4354' : '#3d5a5c', sh(x + 50, y - 20, x - 10, y, '#ffcf96', 0.55)); }
}, 7);
const branch = (ctx, t, a) => ctx.drawImage(twig(), mix(-900, -110, q4(a)) + 5 * osc(t, 1, 2), -90 + 4 * osc(t, 1, 5), 900, 620);

/** 2.77 → 2.78: she takes the rims and rolls backwards out of her room, past the curtain, into the garden. She stays in the picture, the places change behind her */
export const outOfTheRoom = way(0.04, 1.08, (ctx, u, { t, s, next }) => {
  const e = q4(lin(0.06, 1, u));
  const [cx, cy, z] = eyeAt(t, next);
  const [old, there] = [sitting(t, s), { x: 960 + (wayOf(t, next).x - cx) * z, y: 540 + (FEET - cy) * z, h: TALL * z, pose: herHold(t, next) }];
  const off = s2(lin(0, 0.3, u)); // her hands leave the file
  const down = (hand, lap) => (off < 1 ? hand.map((v, i) => mix(v, lap[i], off)) : null);
  const turnOf = 2 * Math.PI * 1000 * WHEEL; // two whole turns of the wheels more than in the garden, so that nothing jumps at the end
  const her = {
    x: mix(old.x, there.x, e), y: mix(old.y, there.y, e), h: mix(old.h, there.h, e),
    pose: {
      ...there.pose, roll: there.pose.roll + 2 * turnOf * (1 - e), nod: mix(old.pose.nod, there.pose.nod, e), lean: mix(old.pose.lean, there.pose.lean, e) + 0.12 * Math.sin(Math.PI * e),
      near: down(old.pose.near, LAP.side[1]), far: down(old.pose.far, LAP.side[0]), drive: there.pose.drive * s2(lin(0.3, 0.5, u)),
    },
  };
  garden(ctx, t, next, { her, right: 900 * (1 - e) });
  const gone = (W + 160) * e;
  const room = sheet(1, (c) => reading(c, t, s, { her, gone }));
  inside(ctx, box(gone - 84, -20, W + 200, H + 40), (c) => c.drawImage(room, 0, 0));
});
