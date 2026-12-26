// 5.01 · A room of the clinic from exactly above. The only light is a round lamp over the crib, and in it lies a bundle that is no larger than the hands beside it.
// The first picture rhymes with the last one of station 4 (4.51): the shadow of the baby lay at the same place, and his finger was just about to touch the tiny hand.
// Everything is drawn in the pixels of the first frame, then the camera sinks towards the bundle.
import { art, blob, circlePts, clamp, form, halo, limb, lin, mix, mixHex, orb, orbIn, P, prng, rgba, s2, scaled, sh, spoken, withUnit, words } from '../../../../bausatz/index.mjs';
import { aim, hand, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { smooth } from './passage.mjs';
import { CAST } from './people.mjs';
import { bodyAbove, onAbove } from './s5_above.mjs';
import { longArm } from './s5_arm.mjs';
import { MOM, WHITES } from './s5_teile.mjs';

/** Where the lamp hangs, and the round light it throws */
export const POOL = { x: 955, y: 538, r: 392 };

export function cribPlan(s) {
  const w = (phrase) => s.T.G(phrase, 0, s.r('5.01') - 0.2);
  return { a: s.r('5.01') - 1.4, grips: s.r('5.01') - 0.42, name: w('KJ'), days: w('days'), doctors: w('doctors'), city: w('Philadelphia'), found: w('found out'), end: s.r('5.02') };
}
/** size = px on the screen per px of the first frame, (x, y) = where the middle of the light is on the screen. It moves from the very first frame on */
export function cribCamera(t, p) {
  const since = t - p.a;
  const gone = clamp(since / 4.6);
  return { size: Math.exp(0.021 * since + 0.06 * s2(lin(p.found - 0.4, p.end + 0.9, t))), x: POOL.x + 128 * (1 - (1 - gone) ** 2), y: POOL.y + 56 * (1 - (1 - gone) ** 2) };
}
/** From the pixels of the first frame to the screen */
export const cribPoint = ([x, y], { size, x: cx, y: cy }) => [cx + (x - POOL.x) * size, cy + (y - POOL.y) * size];

// ── the room ──
const ROOM = { x: -160, y: -120, w: 2240, h: 1320 };
const floor = () => art('floor round the crib', ROOM.w, ROOM.h, (c) => {
  c.translate(-ROOM.x, -ROOM.y);
  form(c, (q) => q.rect(ROOM.x, ROOM.y, ROOM.w, ROOM.h), '#0a1144');
  const random = prng(5011);
  for (let i = -1; i < 14; i++) for (let k = -1; k < 9; k++) { // large tiles, each a little different
    const [tone, bright] = [mixHex('#0e1552', '#19247a', random()), random()];
    form(c, (q) => q.roundRect(-155 + i * 168, -118 + k * 168, 164, 164, 5), tone, sh(-155 + i * 168, -118 + k * 168, -80 + i * 168, -40 + k * 168, '#3a4cb4', 0.14 + 0.32 * bright));
  }
  halo(c, POOL.x, POOL.y, 1.75 * POOL.r, '#a4485a', 0.55, { grain: 0.5 });
  form(c, circlePts(POOL.x, POOL.y, POOL.r, 120), '#e2a160', orbIn(POOL.x, POOL.y, POOL.r, '#b4604c', 0.75), orb(POOL.x, POOL.y, POOL.r * 1.02, '#ffd68e', 0.95, 1.1), orb(POOL.x, POOL.y, POOL.r * 0.85, '#fff3cc', 0.95, 1.2),
    (q) => { // the joints of the tiles run on through the light
      for (let i = 0; i < 14; i++) form(q, (z) => z.rect(-159 + i * 168, 100, 4, 900), rgba('#a05a3c', 0.42));
      for (let k = 0; k < 9; k++) form(q, (z) => z.rect(400, -122 + k * 168, 1100, 4), rgba('#a05a3c', 0.42));
    });
}, 1.5);

/** The crib: a clear tub on a frame with four wheels */
const TUB = { x: 948, y: 541, w: 412, h: 262 };
const tub = () => art('crib from above', 660, 480, (c) => {
  c.translate(330 - TUB.x, 240 - TUB.y);
  const box = (more, r) => (q) => q.roundRect(TUB.x - TUB.w / 2 - more, TUB.y - TUB.h / 2 - more, TUB.w + 2 * more, TUB.h + 2 * more, r);
  halo(c, TUB.x, TUB.y + 6, 330, '#7a3a34', 0.95, { flat: 0.74, op: 'multiply', grain: 0 });
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) { // its wheels
    const [x, y] = [TUB.x + sx * 194, TUB.y + sy * 126];
    form(c, circlePts(x + sx * 6, y + sy * 8, 21, 30), rgba('#5a2a40', 0.6));
    form(c, circlePts(x, y, 20, 30), '#4a54b0', sh(x + sx * 20, y + sy * 20, x, y, '#141a58', 0.95));
    form(c, circlePts(x, y, 8, 20), '#9aa6ec');
  }
  form(c, box(0, 60), '#8f9ce6', sh(TUB.x - 240, 0, TUB.x - 160, 0, '#4a56b4', 0.9), sh(TUB.x + 240, 0, TUB.x + 160, 0, '#4a56b4', 0.9), orb(TUB.x, TUB.y, 236, '#fff4d8', 0.95, 0.9));
  form(c, box(-7, 54), '#4b55b8', sh(0, TUB.y + 130, 0, TUB.y + 70, '#a9b2f2', 0.9), sh(TUB.x - 210, 0, TUB.x - 160, 0, '#7f8ae0', 0.7), sh(TUB.x + 210, 0, TUB.x + 160, 0, '#7f8ae0', 0.7), sh(0, TUB.y - 130, 0, TUB.y - 88, '#252b80', 0.95));
  // the sheet: a quiet lilac, so that the bundle is the brightest thing in the whole room
  form(c, box(-32, 36), '#8d8fd8', orb(TUB.x + 10, TUB.y - 4, 215, '#d9d2f4', 0.95, 1.2), sh(0, TUB.y - 104, 0, TUB.y - 62, '#4d50ac', 0.85), sh(TUB.x - 180, 0, TUB.x - 120, 0, '#5a5cb8', 0.8));
  for (const [x0, y0, x1, y1] of [[790, 478, 838, 520], [800, 622, 862, 600], [1100, 466, 1076, 500], [1108, 616, 1064, 604], [858, 456, 902, 474], [960, 628, 1030, 622]]) {
    form(c, limb([[x0, y0], [mix(x0, x1, 0.5) + 4, mix(y0, y1, 0.5) - 6], [x1, y1]], [0.6, 2.6, 0.5], 14), rgba('#5355b0', 0.75));
    form(c, limb([[x0 + 2, y0 + 4], [mix(x0, x1, 0.5) + 6, mix(y0, y1, 0.5) - 2], [x1 + 1, y1 + 4]], [0.4, 1.4, 0.4], 14), rgba('#f4ecff', 0.7));
  }
}, 1.7);

// ── the bundle ──
const CREAM = { base: '#f6e7c8', lit: '#fffdf0', dark: '#cf9a72', deep: '#9a6260', mint: '#4fae98', blue: '#7f9fe0' };
export const HEAD = { x: 1031, y: 543, r: 35 };
/** The blanket: its outline from the feet over the upper side to the shoulders and back */
export const BODY = [[850, 552], [856, 524], [880, 505], [922, 490], [966, 482], [1000, 490], [1014, 516], [1016, 552], [1006, 584], [972, 602], [926, 598], [882, 588], [856, 574]];
/** The edges of the three layers that are wrapped over each other, from the lowest to the topmost. Later they become pipes */
export const FOLDS = [
  [[1012, 505], [968, 536], [924, 574], [896, 596]],
  [[1016, 566], [976, 552], [932, 524], [900, 492]],
  [[884, 500], [908, 528], [910, 562], [890, 592]],
];
const LAYERS = [[[1040, 470], [860, 470], [840, 620]], [[1040, 620], [840, 620], [840, 470]], [[840, 620], [840, 470]]]; // the corners that close each of them, outside the blanket
function bundle(c, t) {
  form(c, (q) => blob(q, BODY.map(([x, y]) => [x + 6, y + 15])), rgba('#3c3a90', 0.75));
  form(c, circlePts(HEAD.x + 7, HEAD.y + 14, HEAD.r + 2, 50), rgba('#3c3a90', 0.7));
  // the head is turned to the side: an ear and a little of the cheek, the rest is a cap
  form(c, circlePts(HEAD.x, HEAD.y, HEAD.r, 60), '#efb993', sh(HEAD.x - 30, HEAD.y - 44, HEAD.x - 4, HEAD.y, '#ffe7cc', 0.95), sh(HEAD.x - 6, HEAD.y + 40, HEAD.x - 2, HEAD.y + 6, '#b46c5c', 0.85));
  const cap = [[1023, 503], [1044, 502], [1064, 514], [1075, 534], [1075, 556], [1062, 574], [1040, 584], [1020, 583], [1029, 564], [1032, 543], [1030, 522]];
  form(c, circlePts(1081, 544, 8, 24), CREAM.mint, sh(1088, 552, 1078, 542, '#1f6a68', 0.9), sh(1072, 536, 1082, 545, '#c9ffe9', 0.8)); // its little knot
  form(c, (q) => blob(q, cap), CREAM.base, sh(1084, 580, 1040, 544, CREAM.dark, 0.95), sh(1010, 496, 1048, 536, CREAM.lit, 0.95), (q) => {
    for (const [at, tone, wide] of [[0.22, CREAM.mint, 3.6], [0.5, CREAM.blue, 3], [0.72, CREAM.mint, 2.4]]) form(q, limb([[mix(1023, 1080, at), 543 - mix(46, 16, at)], [mix(1034, 1082, at), 543], [mix(1021, 1080, at), 543 + mix(46, 16, at)]], [wide, wide, wide], 22), tone);
  });
  form(c, (q) => blob(q, [[1024, 502], [1031, 503], [1038, 543], [1028, 584], [1018, 584], [1027, 543]]), CREAM.lit, sh(0, 592, 0, 552, CREAM.dark, 0.9)); // the brim
  form(c, (q) => q.ellipse(1014, 541, 7, 9.5, 0.25, 0, 7), '#efb993', sh(1006, 530, 1014, 542, '#ffe7cc', 0.95));
  form(c, limb([[1011, 536], [1016, 535], [1018, 541], [1013, 546]], [0.8, 1.5, 1.3, 0.6], 14), rgba('#b46c5c', 0.9));
  // the blanket breathes
  c.save();
  c.translate(936, 548);
  c.scale(1, 1 + 0.014 * Math.sin(t * 2.6));
  c.translate(-936, -548);
  form(c, (q) => blob(q, BODY), CREAM.base, sh(0, 618, 0, 556, CREAM.dark, 0.95), sh(0, 474, 0, 526, CREAM.lit, 0.95), sh(840, 0, 884, 0, CREAM.dark, 0.6), (q) => {
    FOLDS.forEach((fold, n) => {
      const flap = [...fold, ...LAYERS[n].map((at) => [...at, 1])];
      const moved = (dx, dy) => (z) => blob(z, flap.map(([x, y, hard]) => (hard ? [x, y, 1] : [x + dx, y + dy])), { k: 0.42 });
      const [[ax, ay], [bx, by]] = [fold[0], fold.at(-1)];
      const long = Math.hypot(bx - ax, by - ay);
      const inner = n === 0 ? [-(by - ay) / long, (bx - ax) / long] : n === 1 ? [(by - ay) / long, -(bx - ax) / long] : [(by - ay) / long, -(bx - ax) / long]; // away from the layer, onto the one below
      const out = n === 0 ? [-inner[0], -inner[1]] : n === 1 ? [-inner[0], -inner[1]] : inner;
      form(q, moved(out[0] * 7, out[1] * 7 + 3), rgba(CREAM.deep, 0.42));
      form(q, moved(0, 0), CREAM.base, sh(0, 620, 0, 562, CREAM.dark, 0.8), sh(0, 470, 0, 520, CREAM.lit, 0.9), sh(fold[1][0] + 4 * out[0], fold[1][1] + 4 * out[1], fold[1][0] - 26 * out[0], fold[1][1] - 26 * out[1], CREAM.lit, 0.9));
      for (const [off, tone, wide] of [[7, CREAM.mint, 1.7], [13, CREAM.blue, 1.3]]) form(q, limb(fold.map(([x, y]) => [x - off * out[0], y - off * out[1]]), [wide, wide], 26), tone);
    });
  });
  c.restore();
}

// ── his and her hands ──
const KYLE = { x: 548, y: 902, k: 1.95, way: -0.76 };
const MOTHER = { x: 1398, y: 912, k: 1.68, way: -2.46 };
/** His finger and the tiny hand that closes round it. From then on the two move together. apart 0..1: both big hands draw back, for the way into 5.02 */
function meeting(t, p, apart = 0) {
  const closed = s2(lin(p.grips - 0.14, p.grips + 0.42, t)) * (1 - s2(lin(0, 0.3, apart)));
  const near = s2(lin(p.a - 0.2, p.grips, t));
  const pull = closed * (0.5 + 0.5 * Math.sin((t - p.grips) * 2.3)) * (0.6 + 0.4 * Math.sin(t * 0.9));
  return { closed, near, pull, apart, meet: [mix(938, 948, near) - 6 * pull, mix(475, 481, near) + 6 * pull] };
}
const BABY = { ...CAST.kyle, skin: ['#f3c29c', '#fff0d8', '#b0705e'], coat: [CREAM.base, CREAM.lit, CREAM.dark] };
function tinyArm(ctx, t, { closed, pull, meet: [x, y] }) {
  const palm = [x + 9, y + 15];
  const sleeve = (more) => limb([[palm[0] + 6, palm[1] + 13], [palm[0] + 12, palm[1] + 29], [palm[0] + 12, palm[1] + 50]], [11 + more, 16 + more, 19 + more], 24);
  form(ctx, sleeve(5), rgba(CREAM.deep, 0.42));
  hand(ctx, ...palm, 62, { look: BABY, side: 'right', pose: mixPose(POSE.spread, POSE.fist, 0.62 * closed), yaw: -28, roll: -30 + 9 * pull, elbow: [palm[0] + 14, palm[1] + 36], l: 0.9, r: 0.3, top: 0.9, girth: 1.4, sleeve: false, lines: 0, plain: true, t: t * 1.4 });
  form(ctx, sleeve(0), CREAM.base, sh(palm[0] - 12, palm[1] + 10, palm[0] + 14, palm[1] + 26, CREAM.lit, 0.95), sh(palm[0] + 38, palm[1] + 26, palm[0] + 12, palm[1] + 26, CREAM.dark, 0.9),
    (c) => form(c, limb([[palm[0] - 8, palm[1] + 15], [palm[0] + 6, palm[1] + 12], [palm[0] + 20, palm[1] + 8]], [2.4, 2.4], 10), CREAM.mint)); // the cuff
}
function tinyFingers(ctx, { closed, meet: [x, y] }) {
  if (closed <= 0) return;
  for (let i = 0; i < 4; i++) {
    const at = [x - 15 + i * 6.8, y + i * 2.6];
    const long = mix(1, 11.5 - Math.abs(i - 1.4) * 1.1, closed);
    form(ctx, limb([[at[0] + 5, at[1] + 9], [at[0] + 2.5, at[1] + 9 - long * 0.7], [at[0] - 1.5, at[1] + 8 - long * 1.35]], [4.1, 4.1, 3.4], 12), BABY.skin[0], sh(at[0] - 6, at[1] - 12, at[0] + 3, at[1] + 2, BABY.skin[1], 0.95), sh(at[0] + 9, at[1] + 14, at[0] + 2, at[1] + 3, BABY.skin[2], 0.75));
  }
}
const SUN = { shine: 0.95, shade: 0.75 };
function hisArm(ctx, t, { near, meet, apart }) {
  const how = { side: 'left', pose: mixPose(POSE.point, POSE.press, 0.22), yaw: 188, pitch: 4, roll: 66 - 14 * apart, l: 0.1, r: 1, top: 0.7, t };
  const palm = aim([meet[0] - mix(16, 2, near) - 215 * apart, meet[1] + 2 + 92 * apart], 'index', 206, { look: CAST.kyle, ...how, sleeve: false });
  const shoulder = onAbove(KYLE.x, KYLE.y, KYLE.k, KYLE.way)([-6, -84]);
  const elbow = [548 + 5 * Math.sin(t * 1.1) - 116 * apart, 628 + 4 * Math.sin(t * 1.1 + 1) + 12 * apart];
  form(ctx, limb([[shoulder[0] - 10, shoulder[1] + 24], [elbow[0] + 4, elbow[1] + 34], [palm[0] - 60, palm[1] + 46], [palm[0] + 40, palm[1] + 30]], [60, 54, 34, 20], 40), rgba('#5a2240', 0.5));
  longArm(ctx, CAST.kyle, shoulder, palm, how, { elbow, size: 206, wide: [74, 60, 42], sun: [0.85, -0.5], ...SUN });
}
/** Hers lies on the rim of the crib. When the doctors know, it moves to the bundle */
function herArm(ctx, t, p, apart) {
  const goes = smooth(p.found - 0.05, p.found + 1, t);
  const stroke = goes * 6 * Math.sin((t - p.found) * 2.6);
  const how = { side: 'right', pose: mixPose(POSE.rest, POSE.pat, goes), yaw: 168, pitch: -6, roll: -74 - 7 * goes + 12 * apart, l: 1, r: 0.1, top: 0.7, t };
  const palm = aim([mix(1094, 1000, goes) + stroke + 236 * apart, mix(606, 584, goes) + 74 * apart], 'middle', 188, { look: MOM, ...how, sleeve: false });
  const shoulder = onAbove(MOTHER.x, MOTHER.y, MOTHER.k, MOTHER.way)([-6, 84]);
  const elbow = [mix(1402, 1368, goes) + 124 * apart, mix(694, 676, goes) + 3 * Math.sin(t) + 14 * apart];
  form(ctx, limb([[shoulder[0] + 10, shoulder[1] + 24], [elbow[0], elbow[1] + 32], [palm[0] + 60, palm[1] + 42], [palm[0] - 30, palm[1] + 28]], [52, 46, 30, 18], 40), rgba('#5a2240', 0.5));
  longArm(ctx, MOM, shoulder, palm, how, { elbow, size: 188, wide: [62, 51, 36], sun: [-0.85, -0.5], ...SUN });
}

// ── everybody round it ──
const whiteCoat = (skin, hair) => ({ ...CAST.weber, coat: WHITES, hair, skin });
/** arms: 'paper' = both hands hold a sheet, 'crossed' = in front of the chest, 'behind' = clasped behind the back. For each arm [palm, elbow, roll of the hand] in units of the body, left first */
const ARMS = {
  paper: [[[102, -40], [48, -100], -14], [[102, 40], [48, 100], 14]],
  crossed: [[[56, 40], [60, -86], 78], [[53, -47], [66, 84], -96]],
  behind: [[[-66, -4], [-34, -114], 96], [[-60, 10], [-34, 114], -96]],
};
const DOCTORS = [
  { x: 1112, y: 98, k: 1.7, look: CAST.rebecca, hair: 'bun', late: 0, arms: 'paper', name: 'doctor' },
  { x: 1470, y: 204, k: 1.76, look: whiteCoat(['#865843', '#ffd598', '#402829'], '#1c1626'), hair: 'short', late: 0.24, arms: 'crossed', name: 'second doctor' },
  { x: 1668, y: 532, k: 1.72, look: whiteCoat(CAST.weber.skin, '#a8957f'), hair: 'thin', late: 0.5, arms: 'behind', name: 'third doctor' },
];
/** The dark behind somebody, away from the lamp */
function shadeBehind(ctx, x, y, way, half, far, a) {
  const at = (out, side) => [x - Math.cos(way) * out - Math.sin(way) * side, y - Math.sin(way) * out + Math.cos(way) * side];
  form(ctx, (c) => blob(c, [at(-20, -0.8 * half), at(60, -half), at(0.5 * far, -1.3 * half), at(far, -1.4 * half), at(1.1 * far, 0), at(far, 1.4 * half), at(0.5 * far, 1.3 * half), at(60, half), at(-20, 0.8 * half)]), null, sh(...at(0, 0), ...at(far, 0), '#04061f', a, 1.4));
}
/** They step up to the edge of the light with what they have found out */
function sheetOfPaper(ctx, [x, y], k, own) {
  scaled(ctx, x, y, k, (c) => {
    form(c, [[-24, -34], [44, -32], [45, 33], [-23, 35]], rgba('#04061f', 0.45));
    form(c, [[-28, -36], [40, -34], [41, 32], [-27, 34]], P.cream, sh(60, 0, 4, 0, '#ffffff', 0.9), sh(-40, 0, -4, 0, '#a99ac8', 0.8));
    for (let i = 0; i < 6; i++) form(c, (q) => q.rect(-18 + i * 9, -26, 2.6, [50, 42, 47, 30, 49, 22][i]), i === 3 ? P.g3 : '#5a5ca8');
  }, own);
}
function doctors(ctx, t, p) {
  for (const { x, y, k, look, hair, late, arms, name } of DOCTORS) {
    const start = p.doctors - 0.5 + late;
    const come = s2(lin(start, start + 1.2, t));
    if (come <= 0) continue;
    const way = Math.atan2(POOL.y - y, POOL.x - x);
    const waddle = 7 * Math.sin((t - start) * 9.5) * (1 - come) * Math.min(1, 6 * come);
    const lean = 16 * smooth(p.found - 0.15, p.found + 0.7, t);
    const away = 430 * (1 - come) - lean;
    const [px, py] = [x - Math.cos(way) * away - Math.sin(way) * waddle, y - Math.sin(way) * away + Math.cos(way) * waddle];
    const own = way + 0.03 * Math.sin(t * 1.3 + late * 9);
    const on = onAbove(px, py, k, own);
    shadeBehind(ctx, px, py, way, 180, 640, 0.95);
    const sun = [Math.cos(way), Math.sin(way)];
    const nod = smooth(p.found - 0.1, p.found + 0.6, t);
    const nudge = 3 * Math.sin(t * 1.4 + late * 5);
    if (arms === 'paper') sheetOfPaper(ctx, on([112 + nudge, 0]), k, own);
    const body = () => bodyAbove(ctx, px, py, k, own, look, { light: way, back: 44, hair, name, coat: arms === 'paper' ? 'gown' : 'jacket', head: { ahead: mix(24, 40, nod), aside: 0, turn: 0.12 * Math.sin(t * 0.9 + late * 7) } });
    if (arms === 'behind') body();
    ARMS[arms].forEach(([palm, elbow, roll], n) => {
      const how = { side: n ? 'right' : 'left', pose: arms === 'paper' ? POSE.pinch3 : POSE.rest, yaw: 180, pitch: 6, roll: (own * 180) / Math.PI + 90 + roll, l: sun[0] < 0 ? 1 : 0.2, r: sun[0] > 0 ? 1 : 0.2, top: 0.2, under: 0.7 };
      longArm(ctx, look, on([-4, n ? 82 : -82]), on([palm[0] + nudge, palm[1]]), how, { elbow: on(elbow), size: 138, wide: [58, 48, 32], sun, ...SUN });
    });
    if (arms !== 'behind') body();
  }
}
/** His mother and his father, bent over him */
function parents(ctx, t, p, meet) {
  const looks = smooth(p.doctors + 0.1, p.doctors + 0.8, t) * (1 - smooth(p.found + 0.1, p.found + 0.7, t)); // she looks up when they come
  shadeBehind(ctx, KYLE.x, KYLE.y, KYLE.way, 250, 640, 0.9);
  shadeBehind(ctx, MOTHER.x, MOTHER.y, MOTHER.way, 215, 620, 0.9);
  herArm(ctx, t, p, meet.apart);
  hisArm(ctx, t, meet);
  bodyAbove(ctx, KYLE.x + 2 * Math.sin(t * 1.3), KYLE.y + 2 * Math.cos(t * 1.3), KYLE.k, KYLE.way, CAST.kyle, { back: 240, hair: 'short', name: 'kyle', head: { ahead: 40 + 3 * Math.sin(t * 1.2), aside: -4, turn: 0.1 + 0.07 * Math.sin(t * 0.8) } });
  bodyAbove(ctx, MOTHER.x + 2 * Math.sin(t * 1.2 + 2), MOTHER.y, MOTHER.k, MOTHER.way, MOM, { back: 230, hair: 'bun', name: 'mother', head: { ahead: 40, aside: 2, turn: mix(-0.05, 0.62, looks) + 0.05 * Math.sin(t * 0.7) } });
}

/** Everything in the room, in the pixels of the first frame */
export function cribRoom(ctx, t, p, apart = 0) {
  const meet = meeting(t, p, apart);
  ctx.drawImage(floor(), ROOM.x, ROOM.y, ROOM.w, ROOM.h);
  doctors(ctx, t, p);
  ctx.drawImage(tub(), TUB.x - 330, TUB.y - 240, 660, 480);
  bundle(ctx, t);
  tinyArm(ctx, t, meet);
  parents(ctx, t, p, meet);
  tinyFingers(ctx, meet);
}
/** The words beside it, they stand on the screen */
export function cribWords(ctx, t, s, a = 1) {
  if (a <= 0) return;
  ctx.save();
  ctx.globalAlpha *= a;
  const from = s.r('5.01') - 0.3;
  words(ctx, t, spoken(s.T, 'KJ', 'Muldoon', from), 106, 206, { size: 118 });
  words(ctx, t, spoken(s.T, 'days', 'old', from), 111, 272, { size: 42, font: 'sans', weight: 600, sp: 5, color: P.g2 });
  words(ctx, t, spoken(s.T, 'Philadelphia', 'Philadelphia', from), 111, 326, { size: 34, font: 'sans', weight: 600, sp: 4, color: '#c3c9ff' });
  ctx.restore();
}
/** draw() as the camera of this picture sees it */
export function fromTheLamp(ctx, view, draw) {
  ctx.save();
  ctx.translate(view.x, view.y);
  ctx.scale(view.size, view.size);
  ctx.translate(-POOL.x, -POOL.y);
  withUnit(view.size, () => draw(ctx));
  ctx.restore();
}

export function crib(ctx, t, s) {
  const p = cribPlan(s);
  const view = cribCamera(t, p);
  fromTheLamp(ctx, view, (c) => cribRoom(c, t, p));
  cribWords(ctx, t, s);
}
