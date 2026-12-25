// 1.19 to 1.22 · A July day at the sea. Small planes pull banners, every year a longer one: as long as a sandwich, a morning, a work week.
// Then the camera draws back over the whole beach, and overhead hangs one that reaches from horizon to horizon. Its shadow covers everything.
// The world is a panorama: metres, x to the right, y up, z out to the sea, the waterline at z = 60. What is straight there becomes an arch, up to half a circle all round.
import {
  art, at, blob, circlePts, clamp, form, H, halo, limb, lin, memo, mix, mixHex, orb, P, personF, plate, prng, rgba, s2, scaled, sh, type, W, widthOf, withUnit,
} from '../../../../bausatz/index.mjs';
import { handShape, headF } from '../../../../bausatz/person-parts.mjs';
import { turbine } from './machine.mjs';
import { CAST } from './people.mjs';
import { layOn } from './mill.mjs';
import { smooth } from './passage.mjs';
import { CLARK, onBody, reachS, step, worn } from './s1_teile.mjs';

const TURN = 2 * Math.PI;
export const beachPlan = (s) => {
  const w = (phrase, nth = 0, from = '1.19') => s.T.G(phrase, nth, s.r(from) - 0.1);
  return {
    from: s.r('1.19'), ago: w('ago'), machine: w('machine'), finish: w('finish'), job: w('programming'), person: w('person'), lunch: w('lunch'), stops: w('break'),
    since: s.r('1.20'), then: w('then', 0, '1.20'), jobs: w('jobs', 0, '1.20'), growing: w('growing', 0, '1.20'),
    if: s.r('1.21'), pace: w('pace', 0, '1.21'), holds: w('holds', 0, '1.21'), july: w('July', 0, '1.21'), good: w('good', 0, '1.21'), can: w('machine', 0, '1.21'), five: w('five', 0, '1.21'), weeks: w('weeks', 0, '1.21'),
    most: s.r('1.22'), dont: w("don't", 0, '1.22'), much: w('much', 0, '1.22'), vacation: w('vacation', 0, '1.22'), but: s.r('1.23'), it: s.r('1.25'), jack: w('Jack', 0, '1.25'),
  };
};

// ── the camera: at = where it stands, R = px per radian all round, yh = the horizon ──
export function panorama({ at: eye, R, cx = W / 2, yh }) {
  const see = ([x, y, z]) => {
    const [dx, dz] = [x - eye[0], z - eye[2]];
    const d = Math.max(0.4, Math.hypot(dx, dz));
    return [cx + Math.atan2(dx, dz) * R, yh - (R * (y - eye[1])) / d, R / d, d];
  };
  return Object.assign(see, { at: eye, R, cx, yh });
}
const SHORE = 60; // the waterline
const NEAR = { x: 0, y: 2.9, z: 62, R: 1500, yh: 690 }; // on the water, close to the pier
const ALL = { x: 1.6, y: 2.9, z: 4.6, R: 611, yh: 604 }; // half a circle of beach, seen from right behind the first row
const YOURS = { x: 2.35, y: 1.42, z: 8.1, R: 880, yh: 660 }; // beside your deck chair, low
export const PAN = 2300; // px to the hill on which the smoke begins
/** 0 = we look over the whole beach … 1 = we are down beside your chair */
const lowers = (t, p) => smooth(p.most - 0.55, p.most + 0.75, t);
export function beachCamera(t, p) {
  const back = smooth(p.if - 0.58, p.if + 0.4, t);
  const down = lowers(t, p);
  const tilt = smooth(p.but - 0.55, p.but + 0.4, t); // up into the sky
  const pan = smooth(p.it - 0.14, p.jack + 0.8, t); // along the smoke
  const near = { ...NEAR, R: NEAR.R * (1 + 0.004 * (t - p.from)) };
  const goes = (from, to, u, key) => (key === 'R' ? Math.exp(mix(Math.log(from.R), Math.log(to.R), u)) : mix(from[key], to[key], u));
  const [x, y, z, R, yh] = ['x', 'y', 'z', 'R', 'yh'].map((key) => { const first = goes(near, { ...ALL, R: ALL.R * (1 + 0.003 * (t - p.if)) }, back, key); return mix(first, YOURS[key], down); });
  const over = 3.4 * Math.sin(Math.PI * back) ** 2; // on its way back the camera flies over everybody's heads
  return { back, down, tilt, pan, see: panorama({ at: [x, y + over, z], R, yh: yh + 362 * tilt - 70 * pan, cx: W / 2 - PAN * pan }) };
}

// ── sky, clouds, sea ──
const sky = () => memo('July sky', () => plate(W + 80, 1300, (x, y) => clamp(y / 1240 + 0.03 * Math.sin(x * 0.004 + y * 0.006)), [[0, '#0d2f86'], [0.46, '#1a55b4'], [0.66, '#2f7fcf'], [0.82, '#66b4dd'], [0.93, '#b2dfe0'], [1, '#ffe2b4']], { grain: 0.26, seed: 119 }));
const cloudPicture = (seed) => art(`cloud ${seed}`, 900, 420, (c) => {
  const random = prng(900 + seed);
  const puffs = [];
  for (let i = 0; i < 15; i++) { const u = (i + 0.5) / 15; const high = Math.sin(Math.PI * u) ** 0.8; puffs.push([90 + 720 * u, 392 - (70 + 190 * random()) * high, 46 + 74 * high * (0.6 + 0.5 * random())]); }
  const shape = (q) => { q.rect(110, 330, 680, 64); for (const [x, y, r] of puffs) { q.moveTo(x + r, y); q.arc(x, y, r, 0, TURN); } };
  c.save();
  c.beginPath();
  c.rect(0, 0, 900, 394);
  c.clip();
  form(c, shape, '#d9ecf4', sh(0, 410, 0, 190, '#7fb0dc', 0.85));
  for (const [x, y, r] of puffs) form(c, circlePts(x, y, r, 40), null, sh(x + r, y - r, x + 0.1 * r, y - 0.1 * r, '#fff6e2', 0.85), sh(x - r, y + r, x - 0.2 * r, y + 0.2 * r, '#8dbbe2', 0.5));
  c.restore();
}, 1);
const CLOUDS = [[0.42, 0.012, 470, 1], [-0.1, 0.016, 260, 2], [-0.62, 0.01, 380, 3], [0.92, 0.02, 420, 4], [-1.15, 0.015, 460, 5], [1.35, 0.01, 380, 2]]; // [angle, height, width at R = 1500, picture]
function heaven(ctx, see, t) {
  ctx.drawImage(sky(), -40, see.yh - 1240, W + 80, 1300);
  const k = see.R / 1500;
  for (const [angle, up, wide, seed] of CLOUDS) {
    const x = see.cx + (angle + 0.0035 * (t % 600)) * see.R - 0.44 * see.R * 0;
    const w = wide * 1.5 * k;
    if (x + w < -20 || x - w > W + 20) continue;
    ctx.drawImage(cloudPicture(seed), x - w / 2, see.yh - up * see.R - w * 0.437, w, w * 0.467);
  }
}
/** The sun stands high over the sea, a little to the right. angle = where its path lies on the water */
const SUN = 0.27;
function sea(ctx, see, t, dark = 0) {
  const { yh, R } = see;
  const under = (z) => yh + (R * see.at[1]) / Math.max(0.4, z);
  form(ctx, (c) => c.rect(-60, yh, W + 120, H - yh + 80), '#1d86a8', sh(0, yh - 6, 0, yh + 110, '#a6e0dc', 0.9), sh(0, H + 120, 0, yh + 90, '#0f4d8c', 0.9));
  const random = prng(66);
  const bottom = H + 30;
  for (let i = 0; i < 26; i++) { // rows of waves, further and further out
    const d = 6.2 * 1.17 ** i;
    const y = under(d);
    const [seed, drift] = [random() * 7, 0.25 + 0.3 * random()];
    if (y > bottom) continue;
    const k = R / d;
    const long = 2.2 + 1.8 * random();
    const every = long * 2.6;
    const from = Math.floor((-W / 2 / k - 2) / every);
    for (let n = from; n * every * k < W / 2 + 200; n++) {
      const own = Math.sin(n * 12.9 + i * 78.2 + seed) * 43758.5;
      const chance = own - Math.floor(own);
      const x = see.cx + ((n + chance) * every + drift * t + 0.5 * Math.sin(t * 0.9 + n + i)) * k;
      const wide = long * k * (0.35 + 0.45 * chance);
      const swell = 0.6 + 0.4 * Math.sin(t * 1.7 + n * 2.1 + i);
      const thick = Math.min(7, 0.055 * k) * swell;
      if (thick < 0.35) continue;
      const glint = Math.exp(-((((x - see.cx) / R - SUN) / 0.16) ** 2));
      form(ctx, limb([[x - wide, y + thick], [x, y], [x + wide, y + thick]], [0.3, thick, 0.3], 8), chance < glint * 0.9 ? rgba('#fff3cc', 0.95) : chance > 0.55 ? rgba('#0f5c94', 0.55) : rgba('#9fe2e0', 0.6));
    }
  }
  if (dark > 0) form(ctx, (c) => c.rect(-60, yh, W + 120, H - yh + 80), rgba('#17306e', 0.3 * dark));
}

// ── an old biplane with the machine as its propeller, flying to the left. Its nose is at (0, 0), it is 205 px long ──
function smallPlane(c, t, seed = 0) {
  c.save();
  c.rotate(0.014 * Math.sin(t * 1.7 + seed));
  const [cream, teal, deep, lit] = ['#fff3da', '#1c8ea6', '#0d3f66', '#c9f6f4'];
  // fin and tail plane
  form(c, (q) => blob(q, [[160, -8, 1], [182, -46], [198, -56], [208, -50], [205, -2, 1]]), teal, sh(150, 6, 188, -26, deep, 0.75), sh(214, -54, 196, -44, lit, 0.9));
  // lower wing, struts, wheels
  form(c, limb([[40, 21], [80, 18], [122, 22]], [3, 6, 2.5], 14), deep);
  for (const x of [56, 106]) form(c, limb([[x, 18], [x + 5, -46]], [2, 2]), deep);
  for (const x of [58, 76]) form(c, limb([[x + 8, 20], [x + 1, 42]], [2.6, 2.2]), deep);
  form(c, circlePts(64, 46, 10.5, 24), '#20214f', sh(76, 40, 60, 46, '#8fa5d8', 0.7));
  form(c, circlePts(64, 46, 4, 14), cream);
  // body with an empty seat
  form(c, (q) => blob(q, [[4, -14], [22, -22], [60, -24], [82, -23, 1], [92, -14], [106, -15], [116, -25, 1], [136, -20], [206, -8], [208, 2], [150, 13], [92, 21], [30, 20], [6, 15]], { k: 0.5 }), cream, sh(0, 32, 0, -2, '#c08a78', 0.75), sh(0, -38, 0, -12, '#ffffff', 0.7));
  form(c, (q) => blob(q, [[9, 0], [60, -4], [140, -5], [207, -5], [207, -1], [140, 5], [60, 8], [9, 9]]), teal, sh(0, 14, 0, 0, deep, 0.5));
  form(c, limb([[84, -24], [90, -34]], [1.6, 1.6]), '#7fd4e2');
  // upper wing: we look at it from a little below
  form(c, (q) => blob(q, [[40, -46], [84, -54], [130, -47], [134, -42], [84, -44], [44, -41]]), teal, sh(0, -38, 0, -48, deep, 0.8), sh(0, -58, 0, -49, lit, 0.9));
  c.restore();
  turbine(c, -2, 0, 33, { turn: t * 9 + seed, blur: 0.6, squash: 0.36, glow: 0.35 });
}

// ── the banners ──
const BAND = 112; // height of the cloth in px
const INK = '#221c66';
const ROWS = [
  { year: '2024', words: 'A LUNCH BREAK', long: 620, y: 188 },
  { year: '2025', words: 'A MORNING', long: 1010, y: 330 },
  { year: '2026', words: 'A WORK WEEK', long: 1420, y: 472 },
];
const LEFT = 385; // where all of them begin, and the sandwich too
const NOSE = 116;
const ROLLED = 206; // so much cloth hangs out before the rest unrolls: the year
const cloth = (row) => art(`banner ${ROWS[row].year}`, ROWS[row].long, BAND, (c) => {
  const { year, words, long } = ROWS[row];
  form(c, [[0, 2], [long, 2], [long - 26, BAND / 2], [long, BAND - 2], [0, BAND - 2]], '#fff2d6', sh(0, BAND + 20, 0, BAND * 0.45, '#d9a982', 0.6), sh(0, -20, 0, 26, '#ffffff', 0.8));
  for (const y of [9, BAND - 14]) form(c, (q) => q.rect(0, y, long - 4 - Math.abs(y - BAND / 2) * 0, 5), '#1c8ea6');
  const look = { size: 90, font: 'serif', color: INK, sp: 1 };
  type(c, year, 24, 85, look);
  const start = 24 + widthOf(c, year, look) + 26;
  const plain = { size: row ? 58 : 42, font: 'sans', weight: 700, sp: row ? 1.5 : 0 };
  type(c, words, start, row ? 77 : 71, { ...plain, color: INK });
  // the rest of the cloth is the time itself: four hours in which the sun climbs, five days as strokes. The great banner counts its weeks in the same strokes
  const [from, to] = [start + widthOf(c, words, plain) + 52, long - 62];
  if (row === 1) for (let hour = 0; hour < 4; hour++) form(c, circlePts(mix(from + 16, to - 16, hour / 3), mix(76, 38, hour / 3), 15, 40), '#e8962e', sh(0, 100, 0, 30, '#c4682c', 0.5));
  if (row === 2) for (let day = 0; day < 5; day++) form(c, (q) => q.roundRect(mix(from, to - 15, day / 4), 27, 15, 58, 5), INK);
}, 2);
/** One banner: (x, y) = the upper corner at its pole. shows = px of cloth that have come off the roll */
function banner(c, row, t, shows) {
  const { long } = ROWS[row];
  const wave = (x) => (3 + 7 * (x / 700)) * Math.min(1, x / 120) * Math.sin(x * 0.0125 - t * 5.2 + row * 1.9) * (long > 700 ? 0.8 : 1);
  const columns = Math.max(4, Math.ceil(shows / 26));
  const picture = cloth(row);
  const cut = shows / long;
  c.save();
  // layOn lays the whole picture: here only the part that has unrolled
  const part = { width: picture.width * cut, height: picture.height };
  const step1 = shows / columns;
  for (let i = 0; i < columns; i++) {
    const [x0, x1] = [i * step1, (i + 1) * step1];
    const [y0, y1] = [wave(x0), wave(x1)];
    c.save();
    c.transform(1, (y1 - y0) / step1, 0, 1, x0, y0);
    const [sx, sw] = [(part.width * i) / columns, part.width / columns];
    const over = Math.min(1.5, long - x1);
    c.drawImage(picture, sx, 0, Math.min(sw + (over * picture.width) / long, picture.width - sx), picture.height, 0, 0, step1 + over, BAND);
    c.restore();
  }
  // light and shade of the folds
  for (let x = 60; x < shows - 20; x += 125) {
    const a = Math.cos((x + 18) * 0.0125 - t * 5.2 + row * 1.9);
    if (Math.abs(a) > 0.1) form(c, [[x - 40, wave(x - 40) + 3], [x + 44, wave(x + 44) + 3], [x + 44, wave(x + 44) + BAND - 3], [x - 40, wave(x - 40) + BAND - 3]], null, sh(x - 40, 0, x + 30, 0, a > 0 ? '#ffffff' : '#c98f86', 0.0));
  }
  const rest = long - shows;
  if (rest > 2) { // the roll
    const r = Math.min(34, 5 + Math.sqrt(rest) * 1.15);
    const y = wave(shows);
    form(c, (q) => q.roundRect(shows - 0.3 * r, y - 5, 1.7 * r, BAND + 10, 0.8 * r), '#f2d9b2', sh(shows + 1.5 * r, 0, shows + 0.5 * r, 0, '#b9806e', 0.8), sh(shows - 0.4 * r, 0, shows + 0.2 * r, 0, '#fffaf0', 0.8));
  }
  // pole and ropes
  form(c, limb([[0, -4], [0, BAND + 4]], [4, 4]), '#0d3f66');
  c.restore();
}
const bobs = (row, t) => 5 * Math.sin(t * 1.3 + row * 2);
/** Where the propeller of the first plane turns, and the horizon behind it, in px. The light of the night before lands here */
export const FIRST_PLANE = (t) => ({ x: NOSE - 2, y: ROWS[0].y + bobs(0, t), horizon: NEAR.yh });
/** One plane with its banner in the sky of the first camera. dx = how far it still is to the right */
function towed(ctx, row, t, dx, shows) {
  const { y } = ROWS[row];
  const bob = bobs(row, t);
  const [px, py] = [NOSE + dx, y + bob];
  const tail = [px + 206, py - 2];
  const knot = [LEFT + dx - 34, y + bob * 0.4];
  const top = y - BAND / 2;
  form(ctx, limb([tail, [mix(tail[0], knot[0], 0.5), mix(tail[1], knot[1], 0.5) + 3], knot], [1.3, 1.3, 1.3], 10), rgba('#fff3da', 0.9));
  for (const end of [top, top + BAND]) form(ctx, limb([knot, [LEFT + dx, end]], [1.2, 1.2]), rgba('#fff3da', 0.9));
  scaled(ctx, LEFT + dx, top, 1, (c) => banner(c, row, t, shows));
  scaled(ctx, px, py, 1, (c) => smallPlane(c, t, row * 2.1));
}
const shown = (row, t, p) => {
  const [from, long] = [[p.lunch - 0.32, 0.72], [p.since, 0.7], [p.jobs - 0.28, 0.86]][row];
  return mix(ROLLED, ROWS[row].long, smooth(from, from + long, t));
};
/** How far a plane still is to the right: it flies in from the edge and slows down, so that it never stands there all at once */
const arrives = (row, t, p) => (row === 0 ? 0 : 1900 * (1 - lin(p.since - 0.78 + 0.16 * row, p.since + 0.32 + 0.22 * row, t)) ** 2.5);

// ── on the pier: somebody eats a sandwich that is exactly as long as the first banner ──
const EATER = { x: 316, y: 1046, h: 640, deck: 898 };
const guest = { coat: ['#4b3aa8', '#ffe0b0', '#251a66'], skin: ['#a96f4c', '#ffd9a0', '#643a2e'], legs: ['#a96f4c', '#ffd9a0', '#643a2e'], shoe: '#8d5a3e', hair: '#141238', jaw: 1 };
const BREAD = { y: 668, long: 620 };
/** bitten 0 … 4: how far the teeth have come */
const wholeBread = (bitten) => art(`sandwich ${bitten}`, BREAD.long + 60, 130, (c) => { // from its end at (0, 0) to the right
  c.translate(20, 62);
  if (bitten) for (const [x, y, full] of [[-6, -30, 20], [1, -10, 18], [2, 10, 18], [-5, 30, 20]]) {
    const r = (full * bitten) / 4;
    c.beginPath();
    c.rect(-40, -80, BREAD.long + 120, 180);
    c.moveTo(x + r, y);
    c.arc(x, y, r, 0, TURN, true);
    c.clip('evenodd');
  }
  const L = BREAD.long;
  const sag = (x) => 10 * (x / L) ** 2;
  const line = (dy) => Array.from({ length: 11 }, (_, i) => [(L * i) / 10, sag((L * i) / 10) + dy]);
  form(c, limb(line(15), [12, 17, 18, 18, 18, 18, 18, 18, 18, 17, 10], 60), '#d98f45', sh(0, 44, 0, 8, '#8a4a2c', 0.8));
  const random = prng(20);
  for (let i = 0; i < 26; i++) form(c, (q) => q.ellipse(16 + i * 23.4, sag(i * 23.4) + 4 + 3 * random(), 15, 6 + 3 * random(), 0.3 * (random() - 0.5), 0, 7), ['#58b27c', '#f7e8b8', '#e58f9c'][i % 3]);
  form(c, limb(line(-10), [13, 19, 21, 21, 21, 21, 21, 21, 21, 19, 11], 60), '#f0b560', sh(0, -36, 0, -10, '#fff0c0', 0.9), sh(0, 14, 0, -8, '#b56a34', 0.6));
  for (let i = 0; i < 9; i++) form(c, limb([[52 + i * 62, sag(i * 62) - 24], [74 + i * 62, sag(i * 62) - 14]], [1, 3.6]), '#ffe6b0');
}, 2);
const sandwich = (c, bitten) => c.drawImage(wholeBread(bitten), -20, -62, BREAD.long + 60, 130);
/** A gull, its middle at (0, 0), seen from a little below. heading = where it looks, 0 = to the right, π/2 = away from us, π = to the left · bank = how far it leans into a turn · beat 0 … 1 = it glides … it beats its wings · stand 0 … 1 = it hangs in the air … it stands, its feet FEET below the middle · fold 0 … 1 = its wings lie on its back · peck 0 … 1 = the beak goes down to its feet */
const FEET = 37;
function gull(c, t, { heading, bank = 0, beat = 1, stand = 0, fold = 0, peck = 0 }) {
  const F = [Math.cos(heading), 0, -Math.sin(heading)];
  const [R0, U0] = [[-F[2], 0, F[0]], [0, 1, 0]];
  const [cb, sb] = [Math.cos(bank), Math.sin(bank)];
  const R = R0.map((v, i) => v * cb + U0[i] * sb);
  const U = U0.map((v, i) => v * cb - R0[i] * sb);
  const LOOK = 0.2 * (1 - stand);
  const at = (f, r, u) => { const [x, y, z] = [0, 1, 2].map((i) => F[i] * f + R[i] * r + U[i] * u); return [x, -(y * Math.cos(LOOK) + z * Math.sin(LOOK))]; };
  const lift = 0.5 * stand * (1 - fold); // when it brakes the wings go up
  const [inner, outer] = [lift + mix(0.16, 0.2 + 0.55 * Math.sin(t * 12), beat), lift + mix(-0.16, -0.05 + 0.85 * Math.sin(t * 12 - 0.7), beat)]; // the outer half of a wing follows the inner one
  const wing = (side) => {
    const spot = (f, r, lf, lu) => { // spread, and how it lies on the back
      const [a, b] = [Math.min(r, 58), Math.max(0, r - 58)];
      const open = at(f, side * (8 + a * Math.cos(inner) + b * Math.cos(outer)), 6 + a * Math.sin(inner) + b * Math.sin(outer));
      const shut = at(lf, side * 13, lu);
      return [mix(open[0], shut[0], fold), mix(open[1], shut[1], fold)];
    };
    const near = side * R[2] > 0; // the wing on our side: we see it from below
    const outline = [[30, 0, 20, 4], [38, 30, 14, 12], [36, 58, -8, 14], [18, 96, -40, 6], [-14, 146, -74, -3], [-22, 150, -80, -6], [-16, 112, -58, -6], [-8, 74, -34, -8], [-16, 40, -10, -8], [-20, 0, 12, -4]].map((v) => spot(...v));
    const shape = outline.map((v, i) => (i === 0 || i === 4 || i === 9 ? [...v, 1] : v));
    const tip = [[-60, 122, -58, -24], [60, 122, -54, 24], [60, 170, -110, 24], [-60, 170, -110, -24]].map((v) => spot(...v));
    const [root, end] = [spot(6, 0, 20, 6), spot(4, 130, -70, 0)];
    form(c, (q) => blob(q, shape, { k: 0.45 }), mixHex(near ? '#e9f1ff' : '#c4d6f4', '#b9c8e6', Math.round(6 * fold) / 6), sh(...root, mix(root[0], end[0], 0.55), mix(root[1], end[1], 0.55), '#7f9bd6', 0.6), sh(...spot(44, 60, 10, 30), ...spot(8, 50, -10, 2), '#fff6dc', 0.7));
    c.save();
    c.beginPath();
    blob(c, shape, { k: 0.45 });
    c.clip();
    form(c, tip, near ? '#2b2f74' : mixHex('#2b2f74', '#b3c5ec', Math.round(6 * smooth(0.75, 0.96, Math.abs(R[2]))) / 6)); // seen exactly from the side the far wing hides behind the near one
    c.restore();
  };
  const order = R[2] > 0 ? [-1, 1] : [1, -1];
  wing(order[0]);
  const way = (fly, stood) => { // a point of the body [ahead, up]; once it stands the head follows the beak down
    const [a, b] = [mix(fly[0], stood[0], stand), mix(fly[1], stood[1], stand)];
    if (!peck || stood[0] < 10) return at(a, 0, b);
    const [cp, sp] = [Math.cos(-1.5 * peck), Math.sin(-1.5 * peck)];
    const [dx, dy] = [a - 12, b - 2];
    return at(12 + dx * cp - dy * sp, 0, 2 + dx * sp + dy * cp);
  };
  if (stand > 0) for (const r of [-5, 5]) form(c, limb([at(0, r, -10), at(1, r, mix(-10, -FEET, stand)), at(9 * stand, r, mix(-10, -FEET, stand))], [2, 1.9, 1.6]), '#e39a3c');
  form(c, [[-40, -9, 3], [-66, -13, 4], [-66, 13, 4], [-40, 9, 3]].map(([f, r, u]) => at(mix(f, f * 1.02, stand), r, mix(u, -7, stand))), '#f4f8ff');
  const [lx, ly] = at(0, 0, 0);
  form(c, limb([way([-52, 3], [-52, -7]), way([-20, 1], [-22, -3]), way([14, 0], [9, 0]), way([40, 6], [25, 17]), way([54, 9], [32, 31])], [3, mix(14, 16, stand), mix(17, 18, stand), mix(12, 11, stand), mix(10, 11.5, stand)], 30), '#ffffff', sh(lx, ly + 24, lx, ly - 5, '#8fa9de', 0.8), sh(lx - 14, ly - 24, lx, ly - 4, '#fff6dc', 0.6));
  form(c, limb([way([60, 8], [40, 31]), way([78, 4], [59, 26])], [4.6, 1.2]), '#f0a73c');
  const eye = way([57, 13], [35, 35]);
  form(c, circlePts(eye[0], eye[1], 2.2, 10), '#20214f');
  wing(order[1]);
}
/** Long before it lands the gull circles over the sandwich, like everything else in this film that waits */
const CIRCLE = { x: 1150, y: 385, rx: 420, ry: 84, pace: 1.95 };
const lands0 = (p) => p.stops - 0.3; // it leaves the circle at its right end
function gullCircles(ctx, t, p) {
  const end = lands0(p);
  const comes = smooth(p.ago - 0.2, p.ago + 1.1, t);
  if (t >= end || comes <= 0) return;
  const angle = CIRCLE.pace * (t - end); // 0 = the right end, then towards us and to the left
  const deep = Math.sin(angle); // 1 = near us, and over our heads
  const [x, y] = [mix(2300, CIRCLE.x + CIRCLE.rx * Math.cos(angle), comes), mix(210, CIRCLE.y - CIRCLE.ry * deep, comes) + 6 * Math.sin(t * 3)];
  const size = mix(1.15, 1.18 + 0.3 * deep, comes);
  scaled(ctx, x, y, size, (c) => gull(c, t, { heading: mix(Math.PI * 1.04, -Math.PI / 2 - angle, comes), bank: -0.32 * comes, beat: s2(lin(0.5, -0.3, deep)) })); // near us it glides, far away it beats its wings
}
/** The pier, the one who eats, and his sandwich, in px of the first camera */
function pier(ctx, t, p) {
  const { x, y, h, deck } = EATER;
  const unit = h / 1000;
  const lifts = smooth(p.person - 0.42, p.person + 0.18, t);
  const bitten = Math.round(4 * lin(p.lunch - 0.06, p.lunch + 0.1, t));
  const bites = smooth(p.lunch - 0.24, p.lunch - 0.02, t) * (1 - smooth(p.lunch + 0.06, p.lunch + 0.34, t)); // the sandwich goes to his mouth and comes back shorter by a bite
  const chews = t > p.lunch + 0.1 ? 0.5 * Math.sin((t - p.lunch) * 11) * (1 - lin(p.since, p.since + 1, t)) : 0;
  gullCircles(ctx, t, p);
  // posts, their light on the water, the beam
  for (const [px, wide] of [[52, 20], [372, 22]]) {
    form(ctx, limb([[px, deck + 20], [px + 2, H + 60]], [wide, wide + 2]), '#241c58', sh(px + wide + 14, 0, px, 0, '#d99a72', 0.7), sh(px - wide - 6, 0, px - 4, 0, '#120f3a', 0.7));
  }
  form(ctx, [[-60, deck - 24], [424, deck - 24], [446, deck + 2], [-60, deck + 2]], '#8d6a86', sh(500, 0, 200, 0, '#ffd9a4', 0.7));
  for (let i = 0; i < 9; i++) form(ctx, limb([[-30 + i * 56, deck - 24], [-34 + i * 58.5, deck + 2]], [1.2, 1.6]), rgba('#2a1c55', 0.7));
  form(ctx, (c) => c.roundRect(-60, deck, 508, 42, 5), '#3a2a6c', sh(0, deck + 60, 0, deck + 6, '#17113f', 0.8), sh(470, 0, 380, 0, '#e8a878', 0.6));
  // lunch box beside him, open
  form(ctx, [[96, deck - 58], [196, deck - 58], [204, deck - 10], [90, deck - 10]], '#2aa5b0', sh(210, 0, 120, 0, '#d8fff6', 0.6), sh(80, deck, 130, deck - 40, '#0d4f7c', 0.8));
  form(ctx, [[96, deck - 58], [196, deck - 58], [184, deck - 98], [108, deck - 98]], '#1c7f98', sh(0, deck - 104, 0, deck - 70, '#bff3ee', 0.6));
  // he himself: barefoot, his legs hang over the water
  const pose = { t, sit: 1, look: guest, lean: -0.12 + 0.05 * chews, nod: mix(-0.35, 0.02, lifts) + 0.08 * chews - 0.12 * bites, l: 0.12, r: 0.95, shade: 0.7, front: 1, ph: 0, amp: 0 };
  const mouth = [LEFT, BREAD.y];
  const [bx, by] = [mouth[0] - 34 * bites, mix(deck - 104, mouth[1], lifts) + 2 * bites];
  const tilt = mix(0.03, -0.01, lifts) + 0.012 * chews;
  const hold = (d) => [bx + d * Math.cos(tilt), by + d * Math.sin(tilt) + 16];
  reachS(ctx, x, y, h, pose, {
    bare: true, far: { to: hold(150), bend: -1, palm: -0.2, size: 1.05 }, near: { to: hold(66), bend: -1, palm: -0.25, size: 1.15, thumb: 1 },
    held: (c) => {
      scaled(c, bx, by, 1, (q) => sandwich(q, bitten), tilt);
      if (t >= lands0(p)) { // out of its circle and down to the far end of the bread
        const lands = lin(lands0(p), p.stops + 0.52, t);
        const size = mix(1.18, 0.98, s2(lands));
        const [ex, ey] = [bx + (BREAD.long - 40) * Math.cos(tilt), by - 27 + (BREAD.long - 40) * Math.sin(tilt) - FEET * size];
        const [x0, y0] = [CIRCLE.x + CIRCLE.rx, CIRCLE.y + 6 * Math.sin(lands0(p) * 3)];
        const bend = [[x0, y0], [x0 - 6, y0 - 46], [ex + 74, ey - 58], [ex, ey]];
        const on = (k) => { const u = lands; const v = 1 - u; return v * v * v * bend[0][k] + 3 * v * v * u * bend[1][k] + 3 * v * u * u * bend[2][k] + u * u * u * bend[3][k]; };
        const done = lands >= 1 ? t - (p.stops + 0.52) : 0;
        const fold = smooth(0.06, 0.34, done);
        const peck = done > 0.7 ? Math.max(0, Math.sin((done - 0.7) * 4.6)) ** 3 : 0;
        scaled(c, on(0), on(1), size, (q) => gull(q, t, { heading: mix(-Math.PI / 2, -Math.PI, smooth(0, 0.55, lands)), bank: -0.32 * (1 - smooth(0.1, 0.6, lands)), beat: s2(lin(0.1, 0.4, lands)) * (1 - fold), stand: smooth(0.6, 1, lands), fold, peck }));
      }
    },
  });
  scaled(ctx, x, y, unit, (c) => worn(c, pose, { head: strawHat }));
}
function strawHat(c) {
  form(c, (q) => blob(q, [[-56, -52], [-46, -104], [0, -122], [44, -106], [54, -58]]), '#e8c988', sh(-60, -70, -10, -80, '#a87a4c', 0.7), sh(60, -110, 20, -80, '#fff6d8', 0.9));
  form(c, limb([[-57, -58], [0, -52], [56, -62]], [8, 8, 8], 10), '#3f2f8c');
  form(c, (q) => blob(q, [[-104, -40], [-60, -60], [0, -56], [58, -66], [112, -56], [70, -40], [0, -34], [-60, -34]]), '#f2d79a', sh(0, -24, 0, -52, '#a87a4c', 0.7), sh(110, -80, 40, -56, '#fffae4', 0.8));
}
/** Two plumb lines: as long as this */
function plumb(ctx, t, p) {
  const falls = smooth(p.stops - 0.12, p.stops + 0.2, t) * (1 - smooth(p.if - 0.85, p.if - 0.62, t));
  if (falls <= 0) return;
  for (const x of [LEFT, LEFT + BREAD.long - 6]) {
    const [y0, y1] = [ROWS[0].y + 74, BREAD.y - 46];
    for (let y = y0; y < mix(y0, y1, falls); y += 22) form(ctx, limb([[x, y], [x, Math.min(y + 11, mix(y0, y1, falls))]], [1.8, 1.8]), rgba('#fffaf0', 0.95));
  }
}

// ── the beach ──
/** The sand from the waterline to our feet, and at both sides up to the horizon */
function sand(ctx, see, t) {
  const line = (z, foam = 0) => Array.from({ length: 61 }, (_, i) => { // a line along the shore
    const x = (z - see.at[2]) * Math.tan(-1.5 + i * 0.05);
    return see([x, 0, Math.max(see.at[2] + 0.2, z + foam * (Math.sin(x * 0.09 + t * 0.6) + 0.6 * Math.sin(x * 0.23 - t * 0.9)))]).slice(0, 2);
  });
  const left = [-60, see.yh + 2];
  const right = [W + 60, see.yh + 2];
  const edge = (z, foam, ...fill) => {
    if (z < see.at[2] + 0.4) return; // it still lies behind us, there is only water in front
    form(ctx, [left, ...line(z, foam).filter(([x]) => x > -60 && x < W + 60), right, [W + 60, H + 60], [-60, H + 60]], ...fill);
  };
  edge(SHORE + 3.4, 0.8, rgba('#7fd8d2', 0.75)); // shallow water
  edge(SHORE + 1.1, 0.9, '#ffffff');
  edge(SHORE, 0.8, '#c98f6a');
  edge(SHORE - 3.4, 0.5, '#f6d295', sh(0, H + 40, 0, see.yh + 120, '#e8ad6c', 0.75), sh(0, see.yh, 0, see.yh + 90, '#fff0c8', 0.8));
}
/** Little hollows in the sand: they show how it goes into the distance. And your own footprints, from us to your chair */
function hollows(ctx, see, shade) {
  const random = prng(31);
  const flat = (d) => see.at[1] / d; // how low we look at the sand there
  for (let i = 0; i < 170; i++) {
    const [x, z] = [(random() - 0.5) * 110, 7.6 + 43 * random() ** 1.3];
    const wide = 0.2 + 0.4 * random();
    const [sx, sy, k, d] = see([x, 0, z]);
    if (z <= see.at[2] + 0.4 || sx < -160 || sx > W + 160 || sy > H + 20) continue;
    form(ctx, (c) => c.ellipse(sx, sy, wide * k, Math.max(0.8, 0.13 * k * flat(d)), 0, 0, 7), shade(x, z) > 0.5 ? rgba('#4a3088', 0.42) : rgba('#d9985f', 0.5));
  }
  for (let i = 0; i < 13; i++) {
    const u = i / 12;
    const [x, z] = [mix(0.5, YOU.x - 1.1, u) + 0.16 * Math.sin(u * 5) + (i % 2 ? 0.1 : -0.1), mix(7.2, YOU.z - 0.5, u)];
    if (z <= see.at[2] + 0.4) continue;
    const [sx, sy, k, d] = see([x, 0, z]);
    if (sy > H + 40) continue;
    const dark = shade(x, z) > 0.5;
    form(ctx, (c) => { c.ellipse(sx, sy, 0.052 * k, 0.1 * k * flat(d), 0.12, 0, 7); c.moveTo(sx, sy); c.ellipse(sx - 0.02 * k, sy + 0.15 * k * flat(d), 0.036 * k, 0.05 * k * flat(d), 0, 0, 7); }, dark ? rgba('#3f2a80', 0.62) : rgba('#b9713f', 0.72));
  }
}

// ── the guests: small pictures, 330 px for three metres, feet at the lower edge. When the shadow comes they look up ──
const CELL = 330;
const PERSON = [
  ['#7a4a38', '#ffd9a0', '#4a2a30', '#3c2f8e'], ['#c98f69', '#ffe3b4', '#8a5540', '#1c8ea6'], ['#a96f4c', '#ffd9a0', '#643a2e', '#e9dff5'], ['#8d5a3e', '#ffd9a0', '#50302e', '#d678a4'], ['#d9a27c', '#ffe9c4', '#94604a', '#2b5fb8'],
].map(([skin, light, deep, shirt]) => ({ coat: [shirt, mixHex(shirt, '#fff2cc', 0.7), mixHex(shirt, '#1a1450', 0.55)], skin: [skin, light, deep], legs: [skin, light, deep], shoe: skin, hair: '#17133f', jaw: 1 }));
const STEPS = 12; // so many pictures lead from a hanging arm to a raised hand
const FIRST_ROW = 10; // from this kind on they stand right in front of us
/** kind = who · raised 0 … STEPS = how far they have looked up · dark 1 = they stand in the shadow of the banner */
const guestPicture = (kind, raised, dark, fine) => art(`guest ${kind} ${raised} ${dark} ${fine}`, CELL, CELL, (c) => {
  c.translate(CELL / 2, CELL - 14);
  const k = 110;
  const up = raised / STEPS;
  const under = (x, wide, deep) => { // its own shadow falls towards us and to the left. In the shade there is only a dark spot where it touches the sand
    if (dark) form(c, (q) => q.ellipse(x, 1, 0.3 * wide, 3, 0, 0, 7), rgba('#1a0c4a', 0.55));
    else form(c, (q) => q.ellipse(x - 0.62 * wide, 3, wide, deep, 0, 0, 7), rgba('#6b3f86', 0.52));
  };
  const pose = (points) => ({ back: 1, away: 1, short: 1, nod: 0.9 * up, arms: points && raised ? 'reach' : 'down', raise: 0.95 * up, l: 0.3, r: 0.95 });
  const parasol = (x, tones, lean, inside, under1 = 1.05) => {
    under(x, under1 * k, 9);
    form(c, limb([[x, 0], [x - Math.sin(-lean) * 1.9 * k, -Math.cos(lean) * 1.9 * k]], [3, 3]), '#fff3da', sh(x + 8, 0, x, 0, '#a77a8c', 0.6));
    inside?.();
    c.save();
    c.translate(x, 0);
    c.rotate(lean);
    const [a, b] = tones;
    const top = -2.3 * k;
    const rib = 6;
    form(c, (q) => { q.moveTo(-1.15 * k, -1.72 * k); q.quadraticCurveTo(-0.9 * k, top, 0, top); q.quadraticCurveTo(0.9 * k, top, 1.15 * k, -1.72 * k); for (let i = 0; i < rib; i++) { const x1 = 1.15 * k - ((i + 1) * 2.3 * k) / rib; q.quadraticCurveTo(x1 + (1.15 * k) / rib, -1.83 * k, x1, -1.72 * k); } q.closePath(); }, a);
    for (const [x0, x1] of [[-1.15, -0.767], [-0.383, 0], [0.383, 0.767]]) form(c, (q) => { q.moveTo(x0 * k, -1.72 * k); q.quadraticCurveTo(x0 * 0.72 * k, top + 0.02 * k, 0, top); q.quadraticCurveTo(x1 * 0.72 * k, top + 0.02 * k, x1 * k, -1.72 * k); q.quadraticCurveTo(((x0 + x1) / 2) * k, -1.83 * k, x0 * k, -1.72 * k); q.closePath(); }, b);
    form(c, (q) => { q.moveTo(-1.15 * k, -1.72 * k); q.quadraticCurveTo(-0.9 * k, top, 0, top); q.quadraticCurveTo(0.9 * k, top, 1.15 * k, -1.72 * k); q.closePath(); }, null, sh(-1.3 * k, 0, -0.2 * k, 0, '#5a3a8c', 0.45), sh(1.1 * k, top, 0.4 * k, top + 0.3 * k, '#fffbe8', 0.8));
    form(c, limb([[0, top - 7], [0, top + 2]], [2, 3.4]), '#fff3da');
    c.restore();
  };
  /** Sitting on the sand, seen from behind: the crossed legs look out on both sides, the hands lie on the towel */
  const sits = (x, look, hair, points = 0, h = 1.72) => {
    const { skin } = PERSON[look];
    if (!dark) form(c, (q) => q.ellipse(x - 0.4 * k, 2, 0.6 * k, 8, 0, 0, 7), rgba('#6b3f86', 0.5));
    for (const side of [-1, 1]) form(c, limb([[x + side * 0.1 * k, -0.13 * k], [x + side * 0.41 * k, -0.12 * k], [x + side * 0.2 * k, -0.035 * k]], [0.1 * k, 0.085 * k, 0.045 * k]), skin[0], sh(0, 0.02 * k, 0, -0.13 * k, skin[2], 0.8), side > 0 ? sh(x + 0.52 * k, 0, x + 0.36 * k, 0, skin[1], 0.9) : sh(0, -0.24 * k, 0, -0.15 * k, skin[1], 0.4));
    c.save();
    c.beginPath();
    c.rect(x - 1.4 * k, -3 * k, 2.8 * k, 3 * k + 2);
    c.clip();
    personF(c, x, 0.42 * h * k, h * k, { ...pose(points), look: PERSON[look], hair });
    c.restore();
  };
  const stands = (x, look, hair, points = 0, h = 1.72) => { under(x, 0.6 * k, 6); personF(c, x, 0, h * k, { ...pose(points), look: PERSON[look], hair }); };
  const mat = (x, wide, deep, tone, stripe) => {
    form(c, [[x - 1.02 * wide * k, 0], [x + 0.95 * wide * k, 0], [x + 1.08 * wide * k, -deep * k], [x - 0.86 * wide * k, -deep * k]], tone);
    for (const u of [0.18, 0.5, 0.82]) form(c, [[x + mix(-1.02, 0.95, u) * wide * k, 0], [x + mix(-1.02, 0.95, u + 0.08) * wide * k, 0], [x + mix(-0.86, 1.08, u + 0.08) * wide * k, -deep * k], [x + mix(-0.86, 1.08, u) * wide * k, -deep * k]], stripe);
  };
  const lies = (x, tone, stripe, look) => {
    mat(x, 1, 0.3, tone, stripe);
    const { skin, coat, hair } = PERSON[look];
    form(c, limb([[x - 0.88 * k, -0.16 * k], [x - 0.2 * k, -0.2 * k]], [0.05 * k, 0.09 * k]), skin[0], sh(0, -0.3 * k, 0, -0.16 * k, skin[1], 0.9));
    form(c, limb([[x - 0.22 * k, -0.2 * k], [x + 0.42 * k, -0.22 * k]], [0.12 * k, 0.14 * k]), coat[0], sh(0, -0.38 * k, 0, -0.2 * k, coat[1], 0.8));
    form(c, circlePts(x + 0.7 * k, -mix(0.24, 0.36, up) * k, 0.12 * k, 24), hair);
  };
  if (kind === 0) parasol(0.1 * k, ['#1c8ea6', '#fff3da'], 0.06, () => sits(-0.35 * k, 0, 'short', 1));
  else if (kind === 1) parasol(0, ['#5a45b8', '#efe2fa'], -0.08, () => lies(-0.1 * k, '#fff3da', '#d678a4', 1));
  else if (kind === 2) parasol(-0.1 * k, ['#d678a4', '#fff3da'], 0.1, () => { sits(-0.5 * k, 2, 'bob'); sits(0.45 * k, 4, 'short', 1); });
  else if (kind === 3) parasol(0, ['#2b5fb8', '#d9f1ff'], 0.02, () => sits(0.3 * k, 3, 'bun'));
  else if (kind === 4) stands(0, 4, 'short', 1);
  else if (kind === 5) stands(0, 2, 'bob');
  else if (kind === 6) { stands(-0.42 * k, 1, 'curl', 0, 1.7); stands(0.32 * k, 0, 'bun', 1, 1.05); }
  else if (kind === 7) lies(0, '#1c8ea6', '#fff3da', 3);
  else if (kind === 8) lies(0, '#efe2fa', '#5a45b8', 0);
  else if (kind === 9) { stands(-0.2 * k, 3, 'short', 1, 1.0); form(c, [[0.18 * k, 0], [0.42 * k, 0], [0.46 * k, -0.24 * k], [0.14 * k, -0.24 * k]], '#1c8ea6'); form(c, (q) => blob(q, [[0.5 * k, 2], [0.72 * k, -0.34 * k], [1.0 * k, 2]]), '#e8ad6c', sh(1.05 * k, 0, 0.7 * k, 0, '#fff0c8', 0.7)); }
  else if (kind === FIRST_ROW) { // two under a big parasol, one of them shows it to the other
    parasol(-0.06 * k, ['#1c8ea6', '#fff3da'], -0.07, () => {
      mat(-0.02 * k, 0.98, 0.26, '#efe2fa', '#5a45b8');
      form(c, (q) => q.roundRect(0.86 * k, -0.42 * k, 0.4 * k, 0.4 * k, 8), '#d678a4', sh(1.34 * k, 0, 1.1 * k, 0, '#ffe3d6', 0.8), sh(0, 0, 0, -0.26 * k, '#7a3f8c', 0.6));
      form(c, limb([[0.94 * k, -0.42 * k], [1.06 * k, -0.6 * k], [1.18 * k, -0.42 * k]], [3, 3, 3], 14), '#fff3da');
      sits(-0.44 * k, 1, 'curl', 0, 1.78);
      sits(0.4 * k, 2, 'bun', 1, 1.66);
    }, 1.1);
  } else { // he holds on to his hat, the child beside him wears a swim ring and points
    const [tall, small] = [1.86, 1.12];
    under(0.34 * k, 0.62 * k, 8);
    scaled(c, 0.34 * k, 0, (tall * k) / 1000, (q) => {
      const { coat } = PERSON[0];
      const sleeve = (points, side) => form(q, limb(points, [47, 44, 29]), coat[0], sh(side * 40, -640, side * 160, -640, coat[2], 0.6), side > 0 ? sh(250, -760, 130, -740, coat[1], 0.95) : sh(-190, 0, -140, 0, coat[1], 0.3));
      sleeve([[-98, -768], [-140, -606], [-134, -470]], -1);
      handShape(q, PERSON[0], -134, -442, Math.PI / 2, -1, 1, 0);
      personF(q, 0, 0, 1000, { back: 1, away: 1, short: 1, nod: 0.9 * up, arms: 'none', look: PERSON[0], hair: 'short', l: 0.3, r: 0.95 });
      const drop = 14 * up; // the hat leans back with his head
      form(q, (g) => g.ellipse(0, -968 + drop, 126, 24 + 16 * up, 0, 0, 7), '#e8c988', sh(0, -930, 0, -985, '#a8763f', 0.7), sh(140, 0, 50, 0, '#fff6d8', 0.9));
      form(q, (g) => blob(g, [[-70, -966 + drop], [-60, -1040 + drop], [-20, -1066 + drop], [26, -1064 + drop], [62, -1036 + drop], [70, -966 + drop], [0, -950 + drop]]), '#f0d59a', sh(-90, -960, 0, -1000, '#a8763f', 0.6), sh(90, -1080, 24, -1010, '#fff8e0', 0.9));
      form(q, limb([[-69, -978 + drop], [0, -960 + drop], [69, -978 + drop]], [9, 9, 9], 12), '#3f2f8c');
      const [elbow, wrist] = [[mix(140, 214, up), mix(-606, -868, up)], [mix(134, 122, up), mix(-470, -962, up)]];
      sleeve([[98, -768], elbow, wrist], 1);
      handShape(q, PERSON[0], mix(134, 104, up), mix(-442, -978, up), mix(Math.PI / 2, Math.PI + 0.5, up), 1, 1, up > 0.5 ? -1 : 0);
    });
    const [cx, waist] = [-0.42 * k, -0.52 * k];
    const ring = (from, to, n) => { // a tube around the waist in pieces of two colours
      for (let i = 0; i < n; i++) {
        const points = Array.from({ length: 6 }, (_, j) => { const a = mix(from, to, (i + j / 5) / n); return [cx + 0.3 * k * Math.cos(a), waist + 0.095 * k * Math.sin(a)]; });
        form(c, limb(points, points.map(() => 0.082 * k), 14), i % 2 ? '#fff3da' : '#1c8ea6', sh(0, waist + 0.2 * k, 0, waist, '#4a2a72', 0.6), sh(cx + 0.44 * k, 0, cx + 0.26 * k, 0, '#fffbe8', 0.8));
      }
    };
    under(cx, 0.4 * k, 7);
    ring(Math.PI, 2 * Math.PI, 5);
    c.save();
    c.translate(cx, 0);
    c.scale(-1, 1); // it points with its left hand, and the light still comes from the right
    personF(c, 0, 0, small * k, { ...pose(1), l: 0.95, r: 0.3, look: PERSON[3], hair: 'bob' });
    c.restore();
    ring(Math.PI, 0, 5);
  }
  if (dark) { // in the shadow of the banner: violet, and only a thin edge of light from the sea
    c.globalCompositeOperation = 'source-atop';
    c.fillStyle = rgba('#38217e', 0.54);
    c.fillRect(-CELL, -CELL * 1.2, 2 * CELL, 2 * CELL);
  }
}, fine);
const YOU = { x: 3.5, z: 11.6, h: 1.74 }; // your feet
const NEAR_YOU = [[-7.2, 11.4, 2, false], [-2.6, 10.6, 7, true], [9.3, 13.2, 0, true], [-13.5, 13.5, 1, false], [13.4, 11, 8, false], [-0.6, 15.4, 3, false], [6.6, 17.2, 4, false], [1.9, 18.6, 6, false], [11.8, 19.5, 2, true], [-2.1, 6.05, FIRST_ROW, false], [5.1, 6.3, FIRST_ROW + 1, false]];
const GUESTS = (() => {
  const random = prng(2107);
  const list = NEAR_YOU.map(([x, z, kind, flip], i) => ({ x, z, kind, flip, size: 1, late: 0.05 * (i % 4) }));
  for (let n = 0; n < 2400 && list.length < 126; n++) {
    const z = 14 + 38.5 * random() ** 1.1;
    const x = (random() - 0.5) * (34 + 3.4 * z);
    if (Math.hypot(x - YOU.x, (z - YOU.z) * 0.9) < 4.6) continue; // there you lie
    if (list.some((g) => Math.hypot((g.x - x) * (16 / z), (g.z - z) * (16 / z)) < 2.3)) continue;
    list.push({ x, z, kind: Math.floor(random() * 10), flip: random() < 0.5, size: 0.94 + 0.12 * random(), late: (n % 7) * 0.05 });
  }
  return list.sort((a, b) => b.z - a.z);
})();
/** The ball lies in the sun in front of your chair. The wind under the great cloth takes it along */
const BALL = { x: 1.25, z: 8.75, r: 0.19 };
function beachBall(ctx, see, t, p) {
  if (BALL.z < see.at[2] + 0.05) return;
  const way = 2.7 * smooth(p.if + 0.1, p.if + 5.8, t);
  const [sx, sy, k] = see([BALL.x - way, 0, BALL.z]);
  const r = BALL.r * k;
  if (sx < -3 * r || sx > W + 3 * r || sy - 2 * r > H) return;
  const turn = -way / BALL.r;
  form(ctx, (c) => c.ellipse(sx - 0.95 * r, sy + 0.05 * r, 1.35 * r, 0.3 * r, 0, 0, 7), rgba('#6b3f86', 0.5));
  form(ctx, circlePts(sx, sy - r, r, 48), '#fff3da');
  ['#1c8ea6', '#d678a4', '#5a45b8'].forEach((tone, i) => form(ctx, (c) => { c.moveTo(sx, sy - r); c.arc(sx, sy - r, r, turn + (i * TURN) / 3, turn + (i * TURN) / 3 + TURN / 6); c.closePath(); }, tone));
  form(ctx, circlePts(sx, sy - r, r, 48), null, sh(sx - 1.1 * r, sy + 0.2 * r, sx + 0.1 * r, sy - 1.1 * r, '#5a2f80', 0.55), sh(sx + 1.1 * r, sy - 1.9 * r, sx + 0.2 * r, sy - 1.1 * r, '#fffbe8', 0.8));
}

// ── you: the deck chair, the towel, the way home. Metres from your feet, you look to the right ──
const BATHER = { ...CAST.you, legs: CAST.you.skin, shoe: CAST.you.skin[0] };
const LEAN = -0.6; // lying in the chair, the sitting figure is tilted back around its feet
const RAILS = { bar: [-0.36, 0.4], back: [-1.22, 0], top: [-1.18, 0.98], pivot: 0.17 }; // the short frame from the front bar to its back foot, the long one from its top through the pivot to its front foot
const seatPlan = (p) => ({ up: [p.most - 0.36, p.most + 0.34], folds: [p.most + 0.16, p.most + 0.62], shakes: p.dont + 0.02, over: [p.much + 0.16, p.vacation + 0.18], goes: p.vacation - 0.02 });
/** How far you have walked, in metres */
const walked = (t, q) => { const u = Math.max(0, t - q.goes); return 1.3 * (u < 0.4 ? (u * u) / 0.8 : u - 0.2); };
/** A striped cloth between two edges, each a list of screen points. bands = colours one after the other along it */
function striped(ctx, one, other, bands, ...steps) {
  const n = one.length - 1;
  form(ctx, [...one, ...[...other].reverse()], bands[0]);
  for (let i = 1; i < n; i += 2) form(ctx, [one[i], one[i + 1], other[i + 1], other[i]], bands[1]);
  form(ctx, [...one, ...[...other].reverse()], null, ...steps);
}
function you(ctx, see, t, p, dark) {
  const q = seatPlan(p);
  const [sx, sy, k] = see([YOU.x + walked(t, q), 0, YOU.z]);
  if (see.at[2] > YOU.z - 1 || sx < -400 || sx > W + 500) return;
  const h = YOU.h * k;
  const unit = h / 1000;
  const rise = smooth(q.up[0], q.up[1], t);
  const goes = smooth(q.goes, q.goes + 0.35, t);
  const way = walked(t, q);
  const sit = 1 - rise;
  const lean = LEAN * (1 - rise);
  const foot = mix(190, 0, rise) * unit;
  // body → screen: turned around the feet
  const [cos, sin] = [Math.cos(lean), Math.sin(lean)];
  const inside = ([x, y]) => { const [dx, dy] = [x - sx, y - sy]; return [dx * cos + dy * sin, -dx * sin + dy * cos]; };
  // where the near hand holds the front bar: at first under your knees, then beside you
  const lift = smooth(q.up[0] + 0.12, q.up[1] + 0.05, t);
  const stride = Math.sin(TURN * (way / (0.6 * YOU.h)));
  const bar = [mix(RAILS.bar[0], -0.2 - 0.05 * goes * stride, lift), mix(RAILS.bar[1], 0.75, lift) + 0.03 * Math.sin(Math.PI * lift)];
  // the chair in its own metres, side view; its back foot stays on the sand
  const short = Math.hypot(RAILS.back[0] - RAILS.bar[0], RAILS.bar[1]);
  const back = [bar[0] - Math.sqrt(Math.max(0.01, short * short - bar[1] * bar[1])), 0];
  const down = Math.atan2(back[1] - bar[1], back[0] - bar[0]);
  const pivot = [mix(bar[0], back[0], RAILS.pivot), mix(bar[1], back[1], RAILS.pivot)];
  const still = [mix(RAILS.bar[0], RAILS.back[0], RAILS.pivot), mix(RAILS.bar[1], 0, RAILS.pivot)];
  const opens = Math.atan2(RAILS.top[1] - still[1], RAILS.top[0] - still[0]) - Math.atan2(-RAILS.bar[1], RAILS.back[0] - RAILS.bar[0]);
  const open = opens - TURN * Math.round(opens / TURN); // the short way: the back rest falls down onto the short frame, it does not swing over the top
  const falls = lin(q.folds[0], q.folds[1], t);
  const shut = falls >= 1 ? 1 - 0.05 * Math.exp(-7 * (t - q.folds[1])) * Math.abs(Math.sin(17 * (t - q.folds[1]))) : falls ** 2.2;
  const angle = down + open * (1 - shut);
  const long = Math.hypot(RAILS.top[0] - still[0], RAILS.top[1] - still[1]);
  const top = [pivot[0] + long * Math.cos(angle), pivot[1] + long * Math.sin(angle)];
  const front = [pivot[0] - 0.47 * Math.cos(angle), pivot[1] - 0.47 * Math.sin(angle)];
  const at3 = ([x, y], side) => see([YOU.x + way + x, Math.max(0.02, y), YOU.z + side * 0.27]);
  const rail = (a, b, side, tone, ...steps) => { const [u, v] = [at3(a, side), at3(b, side)]; form(ctx, limb([u.slice(0, 2), v.slice(0, 2)], [0.021 * u[2], 0.021 * v[2]]), tone, ...steps); };
  const wood = ['#8a5a3c', '#5c3528'].map((colour) => step(colour, '#4a2c6e', dark * 0.5));
  const chord = Math.hypot(top[0] - bar[0], top[1] - bar[1]);
  const sag = 0.62 * Math.sqrt(Math.max(0, 1.34 ** 2 - chord ** 2)) * mix(1, 0.4, shut);
  const line = (side) => Array.from({ length: 13 }, (_, i) => { const u = i / 12; return at3([mix(top[0], bar[0], u), mix(top[1], bar[1], u) - sag * Math.sin(Math.PI * u ** 0.85)], side).slice(0, 2); });
  // in the shade nothing throws a shadow of its own: it is only darker where something touches the sand
  const touches = (x, wide, a = 0.6) => { const [gx, gy, gk] = see([YOU.x + x, 0, YOU.z]); form(ctx, (c) => c.ellipse(gx, gy + 0.012 * gk, wide * gk, 0.022 * gk, 0, 0, 7), rgba('#2a1760', a)); };
  touches(way + mix(0.02, 0.03, rise), 0.2, 0.6 * (1 - 0.5 * goes));
  touches(way + back[0], 0.09);
  if (shut < 0.2) touches(way + front[0], 0.09, 0.6 * (1 - shut * 5));
  if (way > 0) { // the chair draws a line in the sand
    const [a, b] = [see([YOU.x + RAILS.back[0], 0, YOU.z]), see([YOU.x + way + back[0], 0, YOU.z])];
    form(ctx, limb([a.slice(0, 2), b.slice(0, 2)], [2, 0.03 * k]), rgba('#3a2280', 0.7));
  }
  rail(top, front, 1, wood[1]);
  rail(bar, back, 1, wood[1]);
  rail([bar[0], bar[1]], [bar[0], bar[1]], 1, wood[1]);
  const tones = [step('#1c8ea6', '#2b4aa0', dark), step('#fff3da', '#b9a4e0', dark)];
  striped(ctx, line(-1), line(1), tones, sh(0, sy + 0.1 * k, 0, sy - 0.7 * k, '#1a1450', 0.45));
  { const [a, b] = [at3(top, -1), at3(top, 1)]; form(ctx, limb([a.slice(0, 2), b.slice(0, 2)], [0.022 * a[2], 0.022 * b[2]]), wood[0]); }
  // the towel: at first over the top of the chair, then in the far hand, then over your shoulder
  const whip = lin(q.shakes, q.shakes + 0.72, t);
  const hold = smooth(q.up[0] + 0.2, q.shakes, t); // the hand takes it along
  const sling = smooth(q.over[0], q.over[1], t);
  const beat = Math.sin(TURN * 2 * whip) * Math.sin(Math.PI * clamp(whip * 1.02)) ** 0.5;
  const [handX, handY] = [mix(mix(top[0] + 0.12, 0.44 + 0.05 * beat, hold), 0.16, sling), mix(mix(top[1] + 0.02, 1.3 + 0.17 * beat, hold), 1.33, sling) + 0.25 * Math.sin(Math.PI * hold) * (1 - hold)];
  const far = see([YOU.x + way + handX, handY, YOU.z + 0.12]);
  const towel = (u) => { // u 0 = in the hand … 1 = its loose end; metres from your feet
    const wave = whip > 0 && whip < 1.4 ? 0.23 * u * Math.sin(TURN * (2 * whip - 0.75 * u) + 1.2) * Math.sin(Math.PI * clamp(whip / 1.35)) : 0;
    const breeze = 0.03 * u * Math.sin(t * 4.2 - 4 * u);
    const free = [handX + 0.1 * u + wave + breeze, handY - 0.92 * u + 0.35 * Math.abs(wave) * u];
    const onChair = [mix(top[0] + 0.14, top[0] - 0.05, Math.min(1, u * 3)), top[1] + 0.03 - 0.6 * Math.max(0, u - 0.25) + 0.02 * Math.sin(t + u)];
    const over = u < 0.34 ? [mix(handX, -0.06, u / 0.34), handY + 0.13 * Math.sin((Math.PI / 2) * (u / 0.34))] : [-0.06 - 0.2 * Math.sin((Math.PI / 2) * clamp((u - 0.34) / 0.2)) - 0.03 * stride * goes * u, handY + 0.13 - 0.95 * (u - 0.34) ** 1.15];
    const carried = [mix(onChair[0], free[0], hold), mix(onChair[1], free[1], hold)];
    return [mix(carried[0], over[0], sling), mix(carried[1], over[1], sling)];
  };
  const drawTowel = () => {
    const edge = (side) => Array.from({ length: 15 }, (_, i) => { const u = i / 14; const [x, y] = towel(u); const spread = mix(0.3, 0.17, sling); return see([YOU.x + way + x + side * spread * mix(0.35, 0.75, hold) * (0.55 + 0.45 * u), y - side * 0.03, YOU.z + 0.16 + side * 0.2 * (1 - hold)]).slice(0, 2); });
    striped(ctx, edge(-1), edge(1), [step('#e58fb4', '#a862b4', dark * 0.7), step('#fff3da', '#d3bfee', dark * 0.7)], sh(far[0] + 0.5 * k, 0, far[0] - 0.1 * k, 0, '#fff0c8', 0.35), sh(far[0] - 0.6 * k, 0, far[0], 0, '#4a2c8a', 0.4));
  };
  drawTowel();
  // sand flies out of it
  const random = prng(77);
  for (let i = 0; i < 64; i++) {
    const [when, vx, vy, from, size] = [q.shakes + (i % 2 ? 0.18 : 0.5) + 0.12 * random(), 0.5 + 2.6 * random(), 0.4 + 2.1 * random(), 0.3 + 0.6 * random(), 0.6 + random()];
    const age = t - when;
    if (age <= 0 || age > 0.95) continue;
    const y = 1.25 - 0.8 * from + vy * age - 4.4 * age * age;
    if (y < 0.02) continue;
    const [gx1, gy1] = see([YOU.x + 0.5 + vx * age, y, YOU.z + 0.1]);
    form(ctx, (c) => c.ellipse(gx1, gy1, 0.011 * k * size, 0.009 * k * size, 0, 0, 7), rgba('#ffe2a0', 0.95 * (1 - s2(lin(0.6, 0.95, age)))));
  }
  const stroll = { ph: way / (0.6 * YOU.h), amp: goes };
  const looks = smooth(p.if + 0.1, p.if + 0.7, t) * (1 - smooth(q.up[0], q.up[1], t));
  ctx.save();
  ctx.translate(sx, sy);
  ctx.rotate(lean);
  const hand = inside(see([YOU.x + way + bar[0], bar[1], YOU.z - 0.27]).slice(0, 2));
  const farHand = inside(far.slice(0, 2));
  const [skinLit, coatLit] = [step(BATHER.skin[1], '#c39be0', dark * 0.8), step(BATHER.coat[1], '#fff0b8', dark * 0.4)];
  const look = { ...BATHER, coat: [step(BATHER.coat[0], '#d99a3a', dark * 0.45), coatLit, step(BATHER.coat[2], '#7a3f6a', dark * 0.7)], skin: [step(BATHER.skin[0], '#9a6278', dark * 0.5), skinLit, step(BATHER.skin[2], '#4a2a6a', dark * 0.6)] };
  look.legs = look.skin;
  look.shoe = look.skin[0];
  reachS(ctx, -foot, 0, h, { t, sit, look, hair: 'short', l: 0.5, r: 0.75, shade: 0.75, ...stroll, lean: 0.4 * goes * 0.2, nod: -0.55 * looks + 0.22 * goes, turn: 1 }, {
    bare: true,
    far: { to: farHand, there: Math.max(0.0001, hold), bend: mix(-1, 1, 0) , palm: 1.3 * (1 - sling) },
    near: { to: hand, bend: -1, palm: mix(1.1, 1.6, lift), thumb: 1 },
  });
  ctx.restore();
  rail(bar, back, -1, wood[0], sh(0, sy - 0.8 * k, 0, sy, '#d99a72', 0.5));
  rail(top, front, -1, wood[0], sh(0, sy - 1.1 * k, 0, sy - 0.2 * k, '#d99a72', 0.5));
  { const [a, b] = [at3(bar, -1), at3(bar, 1)]; form(ctx, limb([a.slice(0, 2), b.slice(0, 2)], [0.022 * a[2], 0.022 * b[2]]), wood[0]); }
}
function guests(ctx, see, t, p, shade) {
  const others = [[YOU.z, () => you(ctx, see, t, p, shade(YOU.x, YOU.z))], [BALL.z, () => beachBall(ctx, see, t, p)]]; // what stands between the guests
  const upTo = (z) => { while (others.length && z < others[0][0]) others.shift()[1](); };
  for (const guest of GUESTS) {
    const { x, z, kind, flip, size, late } = guest;
    upTo(z);
    if (z < see.at[2] + 0.05) continue; // whoever we fly past goes out of the picture at the side
    const [sx, sy, k] = see([x, 0, z]);
    const w = 3 * k * size;
    if (sx < -0.6 * w || sx > W + 0.6 * w || sy - w > H) continue;
    guest.when ??= arrival(x, p) + late;
    const since = t - guest.when; // since the beginning of the cloth has gone over them
    const big = w > 420;
    const look = s2(lin(0, 0.44, since)) * STEPS;
    const raised = big ? Math.round(look) : 2 * Math.round(look / 2);
    const dark = shade(x, z);
    const gust = since > 0 ? 0.05 * Math.exp(-2.2 * since) * Math.sin(13 * since) : 0; // the wind under the cloth shakes the parasols
    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(0.007 * Math.sin(1.1 * t + 3 * x) + gust * (kind < 4 || kind === FIRST_ROW ? 1 : 0.25));
    if (flip) ctx.scale(-1, 1);
    const draw = (night) => ctx.drawImage(guestPicture(kind, raised, night, big ? 3 : 1), -w / 2, -w + (14 / CELL) * w, w, w);
    if (dark < 1) draw(0);
    if (dark > 0) {
      ctx.globalAlpha *= dark;
      draw(1);
    }
    ctx.restore();
  }
  upTo(-Infinity);
}

// ── the banner of five weeks. Metres along the cloth, its beginning at 0 ──
const BIG = { px: 24, high: 12, low: 17.6 };
const letters = memo.bind(null, 'words on the great banner', () => {
  const [, c] = [0, art('ruler for the great banner', 4, 4, () => {}).getContext('2d')];
  const plain = { size: 7.6, font: 'sans', weight: 700, sp: 0.35 };
  const wide = (text, look) => widthOf(c, text, { ...look, size: look.size * 10, sp: (look.sp ?? 0) * 10 }) / 10;
  const list = [];
  let x = 6;
  const middle = {};
  for (const [name, text] of [['pace', 'IF THAT PACE HOLDS'], ['july', 'BY JULY'], ['good', 'ON A GOOD DAY']]) {
    const w = wide(text, plain);
    list.push({ text, x, look: plain, y: 8.75 });
    middle[name] = x + w / 2;
    x += w + 5;
    list.push({ dot: true, x });
    x += 5.6;
  }
  const weeks = [];
  for (let n = 1; n <= 4; n++) { // the weeks go by, seven strokes each
    list.push({ text: String(n), x, look: { size: 9.4, font: 'serif' }, y: 9.2 });
    weeks.push(x + 2);
    x += 5.2;
    for (let day = 0; day < 7; day++) { list.push({ day, x }); x += 1.75; }
    x += 2.2;
  }
  x += 2;
  const great = { size: 11, font: 'serif', sp: 0.35 };
  const w = wide('5 WEEKS', great);
  list.push({ text: '5 WEEKS', x, look: great, y: 9.85 });
  middle.weeks = x + w / 2;
  x += w;
  return { list, middle, weeks, long: Math.ceil(x + 58) };
});
const greatCloth = () => art('great banner', letters().long * BIG.px, BIG.high * BIG.px, (c) => {
  const { long } = letters();
  c.scale(BIG.px, BIG.px);
  const h = BIG.high;
  form(c, (q) => q.rect(0, 0, long, h), '#ffeecb', sh(0, h + 2, 0, h * 0.45, '#e0a679', 0.65), sh(0, -1, 0, h * 0.2, '#ffffff', 0.8));
  for (const x of folds()) {
    form(c, [[x - 2.6, 0], [x, 0], [x + 0.6, h], [x - 2, h]], null, sh(x + 0.2, 0, x - 2.4, 0, '#dca67e', 0.42));
    form(c, [[x, 0], [x + 1.6, 0], [x + 2.2, h], [x + 0.6, h]], null, sh(x, 0, x + 1.6, 0, '#ffffff', 0.7));
  }
}, 1);
/** The metres along the cloth where it has a fold */
const folds = memo.bind(null, 'folds of the great banner', () => {
  const random = prng(12);
  const list = [];
  for (let x = 5; x < letters().long; x += 6 + 5 * random()) list.push(x);
  return list;
});
const greatWords = () => art('words of the great banner', letters().long * BIG.px, BIG.high * BIG.px, (c) => {
  c.scale(BIG.px, BIG.px);
  for (const { text, x, y, look, dot, day } of letters().list) {
    if (dot) form(c, circlePts(x + 0.9, BIG.high / 2, 1.05, 40), '#1c8ea6');
    else if (day !== undefined) form(c, (q) => q.roundRect(x, day > 4 ? 5.4 : 3.1, 0.62, day > 4 ? 2.6 : 6, 0.2), day > 4 ? '#8d86ac' : INK);
    else type(c, text, x, y, { ...look, color: INK });
  }
}, 1);
/** Which metre of the cloth is just in front of us, straight ahead: it goes past in time with the voice */
const clothAt = (t, p) => {
  const { middle, weeks, long } = letters();
  const keys = [
    [p.if - 0.9, -190], [p.if - 0.1, -78], [p.if + 0.2, -34], [p.pace + 0.1, 4], [p.holds + 0.16, middle.pace - 16], [p.holds + 0.52, middle.pace + 8], [p.july + 0.12, middle.july - 22], [p.good - 0.34, middle.july + 12], [p.good + 0.24, middle.good - 15],
    [p.good + 0.7, middle.good + 9], [p.can + 0.3, weeks[0] - 4], [p.five - 0.72, weeks[2]], [p.five - 0.2, middle.weeks - 19], [p.five + 0.14, middle.weeks - 5], [p.weeks + 0.02, middle.weeks - 0.6], [p.most + 0.2, middle.weeks + 4], [p.vacation, middle.weeks + 15], [p.vacation + 0.5, middle.weeks + 31], [p.but - 0.12, long - 1], [p.but + 0.4, long + 62],
  ];
  return along(keys, t);
};
/** A value that only grows, smooth through all its keys [[time, value], …] (monotone cubic) */
const along = (keys, t) => {
  if (t <= keys[0][0]) return keys[0][1] + ((keys[1][1] - keys[0][1]) / (keys[1][0] - keys[0][0])) * (t - keys[0][0]);
  const last = keys.length - 1;
  if (t >= keys[last][0]) return keys[last][1] + ((keys[last][1] - keys[last - 1][1]) / (keys[last][0] - keys[last - 1][0])) * (t - keys[last][0]);
  const slope = (i) => (keys[i + 1][1] - keys[i][1]) / (keys[i + 1][0] - keys[i][0]);
  const tangent = (i) => { if (i === 0) return slope(0); if (i === last) return slope(last - 1); const [a, b] = [slope(i - 1), slope(i)]; return a * b <= 0 ? 0 : (2 * a * b) / (a + b); };
  let i = 0;
  while (t > keys[i + 1][0]) i++;
  const [[t0, v0], [t1, v1]] = [keys[i], keys[i + 1]];
  const [long, u] = [t1 - t0, (t - t0) / (t1 - t0)];
  const [u2, u3] = [u * u, u * u * u];
  return (2 * u3 - 3 * u2 + 1) * v0 + (u3 - 2 * u2 + u) * long * tangent(i) + (3 * u2 - 2 * u3) * v1 + (u3 - u2) * long * tangent(i + 1);
};
/** How far out over the sea it hangs, in metres: it drifts towards us and is largest at FIVE WEEKS */
const away = (t, p) => mix(mix(mix(49.6, 44.6, lin(p.if, p.good, t)), 31.1, smooth(p.can - 0.3, p.five + 0.1, t)), 50, lowers(t, p));
/** How high its lower edge hangs: down beside your chair we look up to it more steeply */
const lowAt = (t, p) => mix(BIG.low - 3.7, BIG.low, lowers(t, p));
/** Where the end of the cloth is on the screen: [x, y of its middle] */
export function clothEnd(see, t, p) {
  const [x, y] = see([letters().long - clothAt(t, p) + see.at[0], lowAt(t, p) + BIG.high / 2, away(t, p)]);
  return [x, y];
}
/** The line in the sky along which the cloth has flown: y at the screen place x */
export const wayOfCloth = (see, x, t, p) => see.yh - (see.R * (lowAt(t, p) + BIG.high / 2 - see.at[1]) * Math.cos(clamp((x - see.cx) / see.R, -1.4, 1.4))) / (away(t, p) - see.at[2]);
function greatBanner(ctx, see, t, p) {
  const goes = clothAt(t, p);
  const [z, low] = [away(t, p), lowAt(t, p)];
  const { long } = letters();
  if (z - see.at[2] < 0.5) return;
  const point = (b, up) => see([b - goes + see.at[0], low + up + (0.45 * Math.sin(b * 0.085 - t * 2.6) + 0.22 * Math.sin(b * 0.21 + t * 1.9)) * Math.min(1, b / 14), z]);
  const reach = 9 * (z - see.at[2]); // what lies further out is thinner than a hair
  const [from, to] = [Math.max(0, goes - reach), Math.min(long, goes + reach)];
  if (to <= from) return;
  // the towing plane and its rope
  if (goes < 130) {
    const nose = see([-26 - goes + see.at[0], low + 6.5, z]);
    if (nose[0] > -300 && nose[0] < W + 300 && nose[1] > -260) {
      const [tail, a, b] = [see([-17.8 - goes + see.at[0], low + 6.4, z]), point(0, 0), point(0, BIG.high)];
      const knot = see([-6 - goes + see.at[0], low + 6, z]);
      for (const [q, r] of [[tail, knot], [knot, a], [knot, b]]) form(ctx, limb([q.slice(0, 2), r.slice(0, 2)], [1.3, 1.3]), rgba('#fff3da', 0.9));
      scaled(ctx, nose[0], nose[1], (nose[2] * 8.2) / 205, (c) => smallPlane(c, t, 5));
    }
  }
  // columns of equal width on the screen, so that the edges stay smooth
  const dz = z - see.at[2];
  const steps = [];
  for (let angle = -1.46; angle <= 1.46; angle += 0.0095) { const b = goes + dz * Math.tan(angle); if (b > from && b < to) steps.push(b); }
  if (steps.length < 2) return;
  if (steps[0] - from < 6) steps.unshift(from);
  if (to - steps[steps.length - 1] < 6) steps.push(to);
  const ends = steps[steps.length - 1] >= long - 0.01; // cut out like a swallow's tail
  const edge = (up) => steps.map((b) => point(b, up).slice(0, 2));
  const outline = [...edge(BIG.high), ...(ends ? [point(long - 5, BIG.high / 2).slice(0, 2)] : []), ...edge(0).reverse()];
  form(ctx, outline, '#ffeecb');
  // Its hundreds of columns lie outside of the clip, under it they would cost half of the picture's time. Only the last metres with the notch need it
  const notch = ends ? Math.max(0, steps.findLastIndex((b) => b <= long - 5.2)) : steps.length - 1;
  const [whole, tail] = [steps.slice(0, notch + 1), steps.slice(notch)];
  layPart(ctx, greatCloth(), whole, point);
  ctx.save();
  ctx.beginPath();
  outline.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
  ctx.clip();
  layPart(ctx, greatCloth(), tail, point);
  halo(ctx, see.cx + SUN * see.R * 0.7, point(goes + 6, 0.55 * BIG.high)[1], 0.9 * see.R, '#fff3c4', 0.55, { grain: 0.35 }); // the sun stands behind it and comes through
  form(ctx, (c) => c.rect(-20, -20, W + 40, see.yh + 20), null, sh(-20, 0, 300, 0, '#a5d8ea', 0.7), sh(W + 20, 0, W - 300, 0, '#a5d8ea', 0.7)); // towards the horizon it gets paler
  ctx.restore();
  layPart(ctx, greatWords(), steps, point);
  const k = see.R / dz;
  for (const up of [0.95, BIG.high - 0.95]) form(ctx, limb(edge(up), steps.map((b) => Math.max(0.5, 0.26 * k * Math.cos(Math.atan((b - goes) / dz)))), steps.length), '#1c8ea6');
  if (goes > 0 && steps[0] === from) form(ctx, limb([point(0, -0.6).slice(0, 2), point(0, BIG.high + 0.6).slice(0, 2)], [3, 3]), '#0d3f66');
}
/** Lays a long picture on the cloth: steps = the metres along it where the columns begin, point(b, up) = a point of the cloth on the screen */
function layPart(ctx, picture, steps, point) {
  const h = picture.height;
  for (let i = 0; i < steps.length - 1; i++) {
    const [b0, b1] = [steps[i], steps[i + 1]];
    const [a, b, c, d] = [point(b0, BIG.high), point(b1, BIG.high), point(b0, 0), point(b1, 0)];
    if (Math.max(a[0], b[0]) < -30 || Math.min(a[0], b[0]) > W + 30 || Math.max(c[1], d[1]) < -20) continue;
    const w = (b1 - b0) * BIG.px;
    const [ux, uy, vx, vy] = [(b[0] - a[0] + d[0] - c[0]) / 2 / w, (b[1] - a[1] + d[1] - c[1]) / 2 / w, (c[0] - a[0] + d[0] - b[0]) / 2 / h, (c[1] - a[1] + d[1] - b[1]) / 2 / h];
    const [mx, my] = [(a[0] + b[0] + c[0] + d[0]) / 4, (a[1] + b[1] + c[1] + d[1]) / 4];
    const over = 0.6 / Math.max(0.05, Math.hypot(ux, uy));
    const [sx, ex] = [Math.max(0, b0 * BIG.px - over), Math.min(picture.width, b1 * BIG.px + over)];
    if (ex <= sx) continue;
    ctx.save();
    ctx.transform(ux, uy, vx, vy, mx, my);
    ctx.drawImage(picture, sx, 0, ex - sx, h, sx - (b0 * BIG.px + w / 2), -h / 2, ex - sx, h);
    ctx.restore();
  }
}
// ── its shadow on the sand: cut like the cloth, a broad band with the same waves. In front of it and behind it the sun lies on the beach ──
// v = 0 is the lower edge of the cloth, its shadow lies far from us, v = 1 the upper edge. The sun stands over the sea and a little to the right
const SHADE = { far: 27.5, near: 9.4 };
const lag = (v) => 5 + 3.4 * v;
const flutter = (b, v, t) => (0.6 * Math.sin(b * 0.085 - t * 2.6) + 0.34 * Math.sin(b * 0.21 + t * 1.9) + 0.17 * Math.sin(b * 0.62 - t * 3.1)) * clamp(b / 14) * mix(2.4, 1, v);
/** The place on the sand that the point (b metres along the cloth, v) keeps dark: [x, z] */
const falls = (b, v, t, p) => [b - clothAt(t, p) - lag(v), mix(SHADE.far, SHADE.near, v) + flutter(b, v, t)];
/** When the beginning of the shadow reaches the place x */
const arrival = (x, p) => {
  let [a, b] = [p.if - 1, p.if + 2];
  for (let i = 0; i < 24; i++) {
    const m = (a + b) / 2;
    if (-clothAt(m, p) - 7 > x) a = m;
    else b = m;
  }
  return b;
};
/** Its beginning sweeps in at 70 metres a second. So many metres of it are smeared, as our eyes would see it */
const smear = (t, p) => { const goes = clothAt(t, p); return goes > 80 ? 0 : clamp((clothAt(t + 1 / 60, p) - clothAt(t - 1 / 60, p)) * 2.6, 0, 9); };
/** How dark it is at the place (x, z) on the sand, 0 … 1 */
function shadeAt(x, z, t, p) {
  const v = clamp((SHADE.far - z) / (SHADE.far - SHADE.near));
  const b = x + clothAt(t, p) + lag(v);
  const { long } = letters();
  if (b < -2 || b > long + 2) return 0;
  const [far, near] = [SHADE.far + flutter(b, 0, t), SHADE.near + flutter(b, 1, t)];
  return s2(lin(-1.2, 1.2 + smear(t, p), b)) * s2(lin(-1.2, 1.2, long - 5 * (1 - Math.abs(2 * v - 1)) - b)) * s2(lin(-0.5, 0.5, z - near)) * s2(lin(-1.2, 1.2, far - z));
}
function shadow(ctx, see, t, p) {
  if (see.at[2] > SHADE.far - 1.5) return;
  const goes = clothAt(t, p);
  const { long } = letters();
  const spot = (b, v) => { const [x, z] = falls(b, v, t, p); return see([x, 0, Math.max(z, see.at[2] + 0.3)]).slice(0, 2); };
  const edge = (v, from, to) => { // along the band at equal angles, so that it stays smooth out to the horizon
    const deep = Math.max(0.3, mix(SHADE.far, SHADE.near, v) - see.at[2]);
    const list = [from];
    for (let angle = -1.545; angle <= 1.546; angle += 0.03) { const b = see.at[0] + deep * Math.tan(angle) + goes + lag(v); if (b > from && b < to) list.push(b); }
    return [...list, to];
  };
  const across = (b, cut = 0) => Array.from({ length: 13 }, (_, i) => { const v = 1 - (1 - i / 12) ** 1.6; return spot(b - cut * (1 - Math.abs(2 * v - 1)), v); }); // from the far edge to the near one
  const band = (from, to, cut = 0) => [...edge(1, from, to).map((b) => spot(b, 1)), ...across(to, cut).reverse(), ...edge(0, from, to).reverse().map((b) => spot(b, 0)), ...across(from)];
  const violet = [rgba('#6242a8', 0.7), sh(0, H + 40, 0, see.yh + 60, '#3a2280', 0.42)];
  const soft = smear(t, p);
  form(ctx, band(soft, long, 5), ...violet);
  if (soft > 0.2) for (let i = 0; i < 6; i++) {
    ctx.save();
    ctx.globalAlpha *= (i + 0.5) / 6;
    form(ctx, band((soft * i) / 6, (soft * (i + 1)) / 6), ...violet);
    ctx.restore();
  }
  // the cloth is thin: where it is doubled, at its hems and in its folds, the shadow is darker
  const thick = ([x, z], metres) => { const d = Math.max(0.4, Math.hypot(x - see.at[0], z - see.at[2])); return Math.max(0.4, (0.5 * metres * see.R * see.at[1]) / d ** 2); };
  for (const [v, metres] of [[0.045, 0.7], [0.965, 0.26]]) {
    const line = edge(v, soft + 0.4, long - 0.4);
    form(ctx, limb(line.map((b) => spot(b, v)), line.map((b) => thick(falls(b, v, t, p), metres)), line.length), rgba('#33207a', 0.4));
  }
  for (const b of folds()) {
    const [x] = falls(b, 0.6, t, p);
    if (Math.abs(x - see.at[0]) > 75 || b > long - 6 || b < soft + 2) continue;
    form(ctx, [...across(b - 1.5), ...across(b + 0.2).reverse()], rgba('#33207a', 0.12));
  }
}

/** 1.19 to 1.24 on the beach. camera = beachCamera(t, p) · behind() is drawn right after the sky */
export function beach(ctx, t, p, { see, back }, behind = null) {
  heaven(ctx, see, t);
  behind?.();
  sea(ctx, see, t);
  const shade = (x, z) => shadeAt(x, z, t, p);
  // what the first camera saw becomes small and stands out on the water
  const first = see([-30.8, 0, 122])[2] / (NEAR.R / 67.4);
  const anchor = (x, y, z0) => { const [sx, sy, k, d] = see([x, y, z0]); return { sx, sy, k, d }; };
  if (back < 1 || first > 0.05) {
    const [ax, ay] = [250, NEAR.yh];
    const sx = anchor(-30.8, 0, 122).sx + 1.4;
    ctx.save();
    const on = Math.max(0, t - p.most - 0.2);
    ctx.translate(sx - 190 * on * on, see.yh);
    ctx.scale(first, first);
    ctx.translate(-ax, -ay);
    withUnit(first, () => {
      plumb(ctx, t, p);
      for (const row of [2, 1, 0]) if (row === 0 || t > p.since - 0.7) towed(ctx, row, t, arrives(row, t, p), shown(row, t, p));
    });
    ctx.restore();
  }
  sand(ctx, see, t);
  shadow(ctx, see, t, p);
  hollows(ctx, see, shade);
  pierAt(ctx, see, t, p);
  guests(ctx, see, t, p, shade);
  if (t > p.if - 0.6) greatBanner(ctx, see, t, p);
}
/** The pier stands in the water in front of the first camera */
function pierAt(ctx, see, t, p) {
  const [ax, ay] = [330, 898]; // this point of its picture stands at x −1.73, y 2.31, z 65.87
  const [sx, sy, k] = see([-1.73, 2.31, 65.87]);
  const size = k / (NEAR.R / 4.24);
  if (size < 0.02) return;
  ctx.save();
  ctx.translate(sx, sy);
  ctx.scale(size, size);
  ctx.translate(-ax, -ay);
  withUnit(size, () => pier(ctx, t, p));
  ctx.restore();
}
void [at, clamp, orb, P, headF, layOn, CLARK, onBody, step];
