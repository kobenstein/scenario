// 8.12 to 8.18: LEARN A TRADE grows stitch by stitch, hangs over the sofa and in the workshop, you sew its last stitch, the thread carries a toolbox, and the magician's hat is empty.
import { art, even, form, H, halo, kf, limb, lin, mix, orb, osc, P, personF, personS, prng, q4, rgba, s2, scaled, sh, spline, W } from '../../../../bausatz/index.mjs';
import { blend, blendTop, BOX, capsule, CAST, handS, handT, lampFor, matter, other, oval, part, plank, put, YOURS } from './signs.mjs';
import { armTo, around, pageOf, STEEL } from './s6.mjs';
import { nested } from './hook-parts.mjs';
import { APRICOT, backWall, inside, lies, LINEN8, PLUM, SOOT, sunPatch, through8, TIMBER, TIMBER_DARK, TIN } from './s8.mjs';
import { CELL, CLOTH, clothNear, clothSpot, crossNear, HANDS, LAST, LETTERS, needle, onCloth, robotSquares, sampler, sewnAt, slack, SMALL, strand, woodenFrame, YARN } from './s8-stitch.mjs';

// ── where the cloth hangs. Close, a little lower, over the sofa, on your easel ──
const HUNG = { x: 960, y: 318, w: 760 };
const LAP = { x: 1130, y: 470, w: 820 };
const placeAt = (t, s) => {
  const [r13, r14, r16, r17] = ['8.13', '8.14', '8.16', '8.17'].map((id) => s.r(id));
  const w = Math.exp(kf(t, [[s.a, Math.log(2050)], [r13 - 0.45, Math.log(2020), s2], [r13 + 0.5, Math.log(1800), s2], [r14 - 0.5, Math.log(1775)], [r14 + 0.42, Math.log(HUNG.w), q4], [r16 - 0.4, Math.log(HUNG.w + 16)], [r16 + 0.35, Math.log(LAP.w), s2]]));
  return {
    x: kf(t, [[s.a, 980], [r13 - 0.45, 966, s2], [r14 - 0.5, 960], [r14 + 0.42, HUNG.x, q4], [r16 - 0.4, HUNG.x], [r16 + 0.35, LAP.x, s2]]),
    y: kf(t, [[s.a, 672], [r13 - 0.45, 660, s2], [r13 + 0.5, 590, s2], [r14 - 0.5, 582], [r14 + 0.42, HUNG.y, q4], [r16 - 0.4, HUNG.y], [r16 + 0.35, LAP.y, s2], [r17 - 0.42, LAP.y]]),
    w,
  };
};
/** How far the look has gone down through the floor into the room below, 0..1 */
const downAt = (t, s) => q4(lin(s.r('8.17') - 0.4, s.r('8.17') + 0.55, t));
const LAMP = [260, 120];

// ── the three rooms ──
const living = () => art('station 8 living room', W + 200, H + 200, (c) => {
  backWall(c,'station 8 living wall', (x, y) => 0.3 + 0.72 * around(420, 260, 900, 0.8, 1.5)(x, y), APRICOT);
  c.translate(100, 100);
  for (let i = -1; i < 26; i++) form(c, plank(i * 80, -120, 30, 960), rgba('#93456a', 0.12));
  sunPatch(c, [[180, 60], [520, 60], [760, 640], [420, 640]], 0.35);
  form(c, plank(-120, 838, W + 240, 400), '#51305a', sh(300, 838, 1500, 1180, '#b86f62', 0.7));
  form(c, plank(-120, 816, W + 240, 24), '#6d4052');
  // a lamp and a plant beside it
  part(c, capsule([1700, 860], [1700, 380], 7), SOOT, LAMP);
  part(c, even([[1610, 392, 1], [1652, 240, 1], [1748, 240, 1], [1790, 392, 1]], 80), LINEN8, LAMP, { edge: 0.05 });
  for (const [a, long] of [[-2.2, 190], [-1.8, 240], [-1.4, 250], [-1, 200], [-2.7, 130], [-0.5, 130]]) part(c, put(even([[0, 0], [long * 0.5, -26], [long, 0, 1], [long * 0.5, 20]], 60), [180, 700], a), YARN.leaf, LAMP, { edge: 0.05 });
  part(c, even([[118, 690, 1], [242, 690, 1], [222, 850, 1], [138, 850, 1]], 60), TIMBER, LAMP, { edge: 0.05 });
  // the sofa
  const cloth = matter('#8e5170', '#f0b48a', '#432a5e', '#ffe0b8');
  part(c, plank(390, 640, 1140, 240, 60), cloth, LAMP, { edge: 0.02, wrap: 0.36 });
  for (const x of [420, 800, 1170]) part(c, plank(x, 742, 350, 110, 30), { ...cloth, ground: '#a05f78' }, LAMP, { edge: 0.03 });
  for (const x of [320, 1480]) part(c, plank(x, 700, 130, 196, 46), cloth, LAMP, { edge: 0.05 });
}, 1);
const workshop = () => art('station 8 workshop', W + 200, H + 200, (c) => {
  backWall(c,'station 8 workshop wall', (x, y) => 0.14 + 0.8 * around(380, 240, 860, 0.8, 1.5)(x, y), PLUM);
  c.translate(100, 100);
  form(c, plank(-120, 500, W + 240, 400), '#5a3a68', sh(200, 500, 1300, 900, '#a8647a', 0.6));
  form(c, plank(-120, 496, W + 240, 8), '#e39a6c');
  form(c, plank(-120, 850, W + 240, 400), '#2d1c46', sh(300, 850, 1500, 1180, '#8e5170', 0.7));
  // tools on their hooks
  form(c, plank(90, 120, 380, 300, 6), '#6d4052');
  for (const [i, long] of [150, 190, 130, 170, 210].entries()) {
    part(c, capsule([136 + i * 72, 160], [136 + i * 72, 160 + long * 0.5], 9), TIMBER, LAMP);
    part(c, i % 2 ? plank(118 + i * 72, 160 + long * 0.5, 36, long * 0.5, 5) : capsule([136 + i * 72, 160 + long * 0.5], [136 + i * 72, 160 + long], 6, 13), TIN, LAMP, { edge: 0.1 });
  }
  for (let i = 0; i < 4; i++) { // the shelf of the pupils' work
    part(c, oval([1530 + i * 92, 236], 28, 48), TIMBER, LAMP, { edge: 0.06 });
    part(c, plank(1518 + i * 92, 180, 24, 30, 4), TIMBER, LAMP, { edge: 0.06 });
  }
  part(c, plank(1470, 284, 400, 18), TIMBER_DARK, LAMP);
  // the lathe
  const iron = matter('#4a5f7e', '#f0c8a0', '#1f2450', '#ffe8c4');
  part(c, plank(430, 846, 1060, 60, 8), iron, LAMP, { edge: 0.05 });
  for (const x of [500, 1280]) part(c, plank(x, 900, 150, 230), iron, LAMP, { edge: 0.04 });
  part(c, plank(450, 660, 250, 200, 18), iron, LAMP, { edge: 0.03 });
  part(c, plank(1290, 710, 170, 150, 16), iron, LAMP, { edge: 0.03 });
  part(c, plank(700, 700, 54, 116, 8), TIN, LAMP, { edge: 0.06 });
  part(c, [[1216, 752], [1292, 730], [1292, 788], [1216, 764]], TIN, LAMP);
}, 1);
const windowSeat = () => art('station 8 window seat', W + 200, H + 200, (c) => {
  backWall(c,'station 8 window wall', (x, y) => 0.16 + 0.8 * around(300, 300, 820, 0.9, 1.4)(x, y), PLUM);
  c.translate(100, 100);
  part(c, plank(70, 40, 470, 640, 8), TIMBER_DARK, [900, 200], { edge: 0.03 });
  form(c, plank(98, 68, 414, 584), '#ffc27e', orb(230, 330, 420, '#fff4cc', 1), sh(0, 68, 0, 400, '#c0708a', 0.5));
  form(c, [[98, 560], [210, 500], [330, 548], [440, 480], [512, 520], [512, 652], [98, 652]], '#6a3f66');
  for (const line of [plank(298, 68, 14, 584), plank(98, 330, 414, 14)]) form(c, line, '#6d4052');
  form(c, plank(-120, 876, W + 240, 400), '#432a5e', sh(300, 876, 1300, 1180, '#a8604e', 0.8));
  sunPatch(c, [[420, 890], [900, 890], [1300, 1100], [700, 1100]], 0.5);
}, 1);
const HOLE = clothSpot(LAP, LAST)[0]; // where the thread comes through the floor
/** The room below, where somebody sleeps */
const below = () => art('station 8 room below', W + 200, H + 200, (c) => {
  backWall(c,'station 8 wall below', (x, y) => 0.2 + 0.85 * around(560, 520, 860, 0.8, 1.4)(x, y), APRICOT);
  c.translate(100, 100);
  sunPatch(c, [[300, 170], [760, 170], [980, 760], [520, 760]], 0.4);
  form(c, plank(-120, 850, W + 240, 400), '#51305a', sh(300, 850, 1500, 1180, '#c37a62', 0.8));
  part(c, plank(-140, -20, W + 280, 74), TIMBER_DARK, [600, 900], { edge: 0.06 });
  for (let i = 0; i < 9; i++) part(c, plank(i * 236 - 60, 40, 66, 84, 4), TIMBER_DARK, [600, 500], { edge: 0.06 });
  // jars on a shelf, a broom in the corner
  part(c, plank(1330, 420, 470, 20, 4), TIMBER, LAMP, { edge: 0.08 });
  for (const [i, light] of [BOX.petrol, YARN.apricot, BOX.lilac, YARN.leaf].entries()) {
    part(c, plank(1356 + i * 108, 320, 84, 100, 16), light, LAMP, { edge: 0.06 });
    part(c, plank(1364 + i * 108, 302, 68, 22, 5), TIN, LAMP, { edge: 0.1 });
  }
  part(c, capsule([210, 850], [270, 300], 9), TIMBER, LAMP);
  part(c, even([[176, 760, 1], [250, 768, 1], [262, 880, 1], [140, 872, 1]], 60), YARN.gold, LAMP, { edge: 0.06 });
}, 1);
/** A cat that sleeps on a cushion. wakes 0..1 = one ear and its head come up */
function cat(ctx, x, y, t, wakes) {
  const fur = matter('#5a4a86', '#f0b890', '#241a4c', '#ffe6c0');
  const breath = 1 + 0.02 * Math.sin(t * 2.6);
  lies(ctx, oval([x + 30, y + 4], 260, 22), 0.45);
  part(ctx, even([[x - 230, y - 8], [x - 216, y - 52], [x, y - 66], [x + 216, y - 52], [x + 230, y - 8], [x, y + 4]], 90, 0.5), BOX.plum, LAMP, { edge: 0.05 });
  part(ctx, even([[x - 158, y - 56], [x - 150, y - 56 - 90 * breath], [x - 40, y - 56 - 142 * breath], [x + 90, y - 56 - 110 * breath], [x + 160, y - 70], [x + 80, y - 44], [x - 80, y - 44]], 120, 0.5), fur, LAMP, { edge: 0.04 });
  part(ctx, limb(spline([[x + 140, y - 84], [x + 190, y - 66], [x + 150, y - 40], [x + 20, y - 40], [x - 60, y - 48 - 26 * wakes * Math.max(0, Math.sin(t * 9))]], 30), [20, 17, 11], 60), fur, LAMP, { edge: 0.08 });
  const [hx, hy] = [x - 128, y - 86 - 44 * wakes];
  for (const [side, up] of [[-1, 0], [1, wakes]]) part(ctx, [[hx + side * 14, hy - 38], [hx + side * 48, hy - 70 - 14 * up], [hx + side * 52, hy - 18]], fur, LAMP);
  part(ctx, oval([hx, hy], 62, 50, -0.08), fur, LAMP, { edge: 0.05 });
  for (const side of [-1, 1]) {
    if (wakes > 0.4) form(ctx, oval([hx + side * 22, hy - 2], 9, 10 * wakes), '#ffe6a0');
    if (wakes > 0.4) form(ctx, oval([hx + side * 22, hy - 5], 3.4, 9 * wakes), '#1a1240');
    else form(ctx, limb(spline([[hx + side * 12, hy], [hx + side * 22, hy + 6], [hx + side * 32, hy]], 10), [1.8, 2.4, 1.8], 20), '#1a1240');
  }
}
/** apart = how far they still are to both sides of their places */
const parents = (ctx, t, apart = 0) => [[470, 6, 0.55, 0.1], [1446, 7, -0.55, 1.4]].forEach(([x, i, turn, late]) => personF(ctx, x + Math.sign(x - W / 2) * apart, 1330, 960 - 40 * (i - 6), { ...other(i), t: t + late, back: 1, turn, arms: 'down', nod: 0.12 * Math.max(0, osc(t, 1, late, 3)), l: 1, r: 0.15, shade: 0.75 }));
function roomWork(ctx, t) {
  ctx.drawImage(workshop(), -100, -100);
  // the turned piece of wood, and the chips that fly off it
  part(ctx, even([[754, 712, 1], [820, 712], [860, 736], [910, 716], [980, 706], [1050, 732], [1110, 724], [1216, 752, 1], [1216, 764, 1], [1110, 792], [1050, 784], [980, 810], [910, 800], [860, 780], [820, 804], [754, 804, 1]], 160, 0.5), TIMBER, LAMP, { edge: 0.05 });
  for (let i = 0; i < 5; i++) form(ctx, plank(770 + ((i * 97 + t * 30) % 420), 726 + 13 * ((i * 3 + t * 34) % 5), 34, 3, 1.5), rgba('#ffe0a8', 0.6));
  const random = prng(61);
  for (let i = 0; i < 14; i++) {
    const age = (t * 1.7 + random()) % 1;
    const [vx, up] = [60 + 200 * random(), 120 + 150 * random()];
    part(ctx, put(even([[-13, 0, 1], [0, -7], [13, 2, 1], [0, 1]], 24), [986 + vx * age, 716 - up * 2 * age + 420 * age * age], age * 9 + i), YARN.apricot, LAMP);
  }
}
const teacher = (ctx, t, s) => {
  const point = s2(lin(s.r('8.15') + 0.05, s.r('8.15') + 0.5, t));
  const [x, y, h] = [1420, 1300, 1000];
  const wrist = [mix(1300, 1330, point), mix(860, 456 + 5 * osc(t, 1, 0, 5), point)];
  personF(ctx, x, y, h, { ...other(5), t, back: 1, turn: -0.6, arms: 'none', l: 1, r: 0.15, shade: 0.75 });
  armTo(ctx, [x, y, h], other(5), wrist, { from: [-104, -752], bend: -1, pose: 'point', lamp: LAMP, thick: 1.1 });
  armTo(ctx, [x, y, h], other(5), [1552, 880], { from: [104, -752], bend: 1, pose: 'rest', lamp: LAMP, thick: 1.1 });
  for (const [px, i, top] of [[190, 3, 700], [560, 8, 760]]) personF(ctx, px, top + 760, 800, { ...other(i), t: t + i, back: 1, turn: 0.4, arms: 'down', l: 1, r: 0.1, shade: 0.8 }); // two pupils
};
const SEAT = { x: 560, y: 962, h: 900 };
function you(ctx, t, spot, pull) {
  const { x, y, h } = SEAT;
  lies(ctx, [[x - 160, 960], [x + 240, 960], [x + 700, 1060], [x + 200, 1060]], 0.45);
  part(ctx, plank(x - 190, y - 0.262 * h, 290, 26, 8), TIMBER, LAMP, { edge: 0.06 });
  for (const dx of [-168, 60]) part(ctx, plank(x + dx, y - 0.24 * h, 24, 0.24 * h, 4), TIMBER_DARK, LAMP);
  personS(ctx, x, y, h, { ...CAST.you, t, sit: 1, bow: 0.12, nod: -0.16, arms: 'none', l: 1, r: 0.25, shade: 0.6 });
  // the easel that holds the frame, then your hand with the needle
  const tip = [mix(spot[0], x + 330, pull), mix(spot[1], spot[1] - 210, pull)];
  const wrist = [tip[0] - 84, tip[1] + 34];
  strand(ctx, slack(spot, [tip[0] - 60, tip[1] + 22], 40 * (1 - pull) + 12), 5, YARN.plum, { shadow: 0.4 });
  needle(ctx, tip, -0.36, 74, { lamp: LAMP });
  armTo(ctx, [x + 40, y + 0.205 * h, h], CAST.you, wrist, { from: [24, -738], bend: -1, pose: 'pinch', turn: 0.1, lamp: LAMP, thick: 1.12, long: [185, 185] });
}
/** The feet of the easel that carries the frame at the window */
function easel(ctx, { x, y, w }) {
  const h = (w * CLOTH.h) / CLOTH.w;
  for (const side of [-1, 1]) part(ctx, capsule([x + side * w * 0.32, y - h * 0.4], [x + side * w * 0.44, y + h * 0.5 + 260], 15), TIMBER_DARK, LAMP, { edge: 0.1 });
  part(ctx, plank(x - w * 0.5, y + h * 0.5 + 26, w, 26, 5), TIMBER, LAMP, { edge: 0.08 });
}

// ── the toolbox on its thread ──
/** x, y = the thread's eye, w = its width in px */
export function toolbox(ctx, x, y, w, { angle = 0, lamp = LAMP, more = 1 } = {}) {
  const size = w / 100;
  const at = lampFor(lamp, x, y, size, angle);
  const iron = matter('#6b3f7a', '#f0b48a', '#2d1c4e', '#ffe6c0');
  scaled(ctx, x, y, size, (c) => {
    const wrench = put(even([[-4, 40, 1], [-4, 6], [-11, -2], [-11, -16, 1], [-4, -10], [4, -10], [11, -16, 1], [11, -2], [4, 6], [4, 40, 1]], 80, 0.3), [27, 6], 0.28);
    part(c, wrench, TIN, at, { edge: 0.12 });
    part(c, put(plank(-3, -4, 6, 44), [-28, 8], -0.24), TIMBER, at);
    part(c, put(plank(-12, -13, 26, 11, 2), [-28, 8], -0.24), SOOT, at, { edge: 0.14 });
    if (more > 0) scaled(c, 4, 6 - 90 * (1 - more), 1, (q) => { // one more hammer on top
      part(q, put(plank(-3.4, -10, 6.8, 50), [0, 0], 0.08), TIMBER, at);
      part(q, put(plank(-17, -24, 34, 15, 2.4), [0, 0], 0.08), STEEL, at, { edge: 0.14 });
    });
    part(c, limb(spline([[-22, 40], [-20, 6], [0, 0], [20, 6], [22, 40]], 24), [2.6, 2.6, 2.6], 50), SOOT, at, { edge: 0.2 });
    part(c, plank(-50, 36, 100, 50, 4), iron, at, { edge: 0.03 });
    part(c, plank(-52, 34, 104, 9, 2), iron, at, { edge: 0.1 });
    for (const px of [-32, 32]) part(c, plank(px - 5, 38, 10, 14, 2), TIN, at, { edge: 0.12 });
    form(c, plank(-46, 78, 92, 1.4), rgba('#ffe6c0', 0.4));
    for (const px of [-45, 45]) form(c, oval([px, 81], 1.6), '#ffe0b0');
  }, angle);
}
const BOXW = 430;
/** Where the box hangs in the room below: its eye, its angle, and how far one more hammer has come down on it 0..1 */
function hanging(t, s) {
  const hit = s.w('advice held') + 0.44;
  const since = t - hit;
  const long = 238 + (since > 0 ? 54 * Math.sin(since * 20) * Math.exp(-3.6 * since) + 16 * (1 - Math.exp(-8 * since)) : 0);
  const sway = 0.05 * Math.sin((t - s.r('8.17')) * 3.1) * (since > 0 ? 1.4 : 1);
  return { eye: [HOLE - Math.sin(sway) * long, 52 + Math.cos(sway) * long], sway, more: lin(hit - 0.3, hit, t) ** 1.8, hit };
}
function theRoomBelow(ctx, t, s, loaded) {
  ctx.drawImage(below(), -100, -100);
  const { eye, sway, more, hit } = hanging(t, s);
  const wakes = s2(lin(hit + 0.06, hit + 0.26, t));
  lies(ctx, oval([HOLE + 20, 862], 230 - 30 * more, 20), 0.5);
  cat(ctx, HOLE, 880, t, wakes);
  form(ctx, oval([HOLE, 52], 17, 6), '#1a1240');
  if (!loaded) return;
  strand(ctx, [[HOLE, 50], midway([HOLE, 50], eye, 0.5), eye], 8, YARN.plum, { shadow: 0.8 });
  toolbox(ctx, ...eye, BOXW, { angle: -sway, more });
}

const TEXT_SPEED = [0.12, 0.05]; // seconds before the first and after the last word
const ROOM = W + 72; // from one room to the next, with the post between them
const DOWN = 0.66; // how long before 8.18 the toolbox starts on its way into the hat
/** A post of the house, where one room ends and the next begins */
const post = (ctx, x) => part(ctx, plank(x - 38, -40, 76, H + 80), TIMBER_DARK, [x - 700, 100], { edge: 0.06 });
function theSampler(ctx, t, s) {
  const down = downAt(t, s);
  if (down < 1) {
    ctx.save();
    ctx.translate(0, -H * down);
    theHouse(ctx, t, s);
    ctx.restore();
  }
  if (down > 0) {
    ctx.save();
    ctx.translate(0, H * (1 - down));
    inside(ctx, (c) => c.rect(-10, -20, W + 20, H + 40), (c) => theRoomBelow(c, t, s, t < s.b - DOWN)); // on the way into the hat the way draws the box
    ctx.restore();
  }
}
function theHouse(ctx, t, s) {
  const place = placeAt(t, s);
  const [r13, r14, r16, r17] = ['8.13', '8.14', '8.16', '8.17'].map((id) => s.r(id));
  const roll = kf(t, [[s.r('8.15') - 0.32, 0], [s.r('8.15') + 0.2, 1, s2], [r16 - 0.36, 1], [r16 + 0.22, 2, s2]]);
  const framed = t > r13 - 0.4;
  if (framed) { // the room goes with the frame when the look draws back or comes near
    const zoom = t < r14 + 0.42 ? place.w / HUNG.w : 1;
    ctx.save();
    if (zoom !== 1) {
      ctx.translate(place.x - HUNG.x * zoom, place.y - HUNG.y * zoom);
      ctx.scale(zoom, zoom);
    }
    [(c) => c.drawImage(living(), -100, -100), roomWork, (c) => c.drawImage(windowSeat(), -100, -100)].forEach((room, i) => {
      if (Math.abs(i - roll) >= 1.05) return;
      ctx.save();
      ctx.translate((i - roll) * ROOM, 0);
      inside(ctx, (c) => c.rect(i ? 0 : -100, -100, W + (i ? 0 : 100) + (i > 1 ? 100 : 0), H + 200), (c) => room(c, t));
      ctx.restore();
    });
    for (const i of [1, 2]) post(ctx, (i - roll) * ROOM - 36);
    ctx.restore();
    if (roll > 1 && t > r16 + 0.1) easel(ctx, place);
    const h = (place.w * CLOTH.h) / CLOTH.w;
    lies(ctx, put(plank(-place.w * 0.53, -h * 0.53, place.w * 1.06, h * 1.08), [place.x + 26, place.y + 30]), 0.4);
  }
  const letters = lin(s.a - TEXT_SPEED[0], s.w('they said') + TEXT_SPEED[1], t);
  const robot = lin(r13 - 0.1, s.w('do what') + 0.1, t);
  const hands = lin(s.w('what your') - 0.05, s.w('hands do') + 0.6, t);
  const last = s.w('Maybe you did') + 0.62; // the last stitch is yours
  onCloth(ctx, place, (c) => {
    if (framed) woodenFrame(c);
    sampler(c, { letters, robot, hands: t < last ? Math.min(hands, 1 - 1.01 / HANDS.length) : 1 });
    // the needle runs ahead of the stitches
    const busy = [[LETTERS, letters], [robotSquares('small', SMALL).body, robot], [HANDS, hands]].find(([, share]) => share > 0 && share < 1);
    if (busy) {
      const spot = sewnAt(...busy);
      const beat = Math.abs(Math.sin(t * 24));
      const tip = [spot[0] + 34, spot[1] + 26 - 30 * beat];
      const eye = needle(c, tip, 2.5, 210, { lamp: [200, -600] });
      strand(c, slack(eye, [eye[0] + 420, eye[1] - 520], 90 + 30 * beat), 7, busy[0] === HANDS ? YARN.apricot : busy[0] === LETTERS ? YARN.plum : YARN.lilac);
      strand(c, slack(spot, eye, 60 + 20 * beat), 6, busy[0] === HANDS ? YARN.apricot : busy[0] === LETTERS ? YARN.plum : YARN.lilac);
    }
  });
  if (roll < 1) {
    ctx.save();
    const zoom = t < r14 + 0.42 ? place.w / HUNG.w : 1;
    ctx.translate(place.x - HUNG.x * zoom - roll * ROOM, place.y - HUNG.y * zoom);
    ctx.scale(zoom, zoom);
    if (t > r14 - 0.52) parents(ctx, t, 260 * (1 - s2(lin(r14 - 0.5, r14 + 0.3, t))));
    ctx.restore();
  }
  if (roll > 0 && roll < 2) {
    ctx.save();
    ctx.translate((1 - roll) * ROOM, 0);
    teacher(ctx, t, s);
    ctx.restore();
  }
  if (roll > 1) {
    const spot = clothSpot(LAP, LAST);
    ctx.save();
    ctx.translate((2 - roll) * ROOM, 0);
    you(ctx, t, spot, s2(lin(last, last + 0.4, t)) * (1 - s2(lin(r17 - 0.55, r17 - 0.2, t))));
    if (t > r17 - 0.5) { // the one thread goes on, through the floor
      const end = [spot[0], mix(spot[1] + 20, H + 30, lin(r17 - 0.5, r17 - 0.25, t))];
      strand(ctx, [spot, midway(spot, end, 0.5), end], 8, YARN.plum, { shadow: 0.8 });
    }
    ctx.restore();
  }
}
const midway = (a, b, share) => [mix(a[0], b[0], share), mix(a[1], b[1], share)];

// ── 8.18: gloves and a top hat ──
const HAT = { x: 1010, foot: 846, w: 470, tall: 380 }; // it stands upside down
const RIM = [HAT.x, HAT.foot - HAT.tall, HAT.w * 0.62, 52];
const stage = () => art('station 8 magic stage', W + 200, H + 200, (c) => {
  form(c, plank(0, 0, W + 200, H + 200), '#5c2f5e');
  c.translate(100, 100);
  for (let i = -2; i < 26; i++) { // a curtain in folds
    const x = i * 84 + 14 * Math.sin(i * 2.1);
    form(c, [[x, -120], [x + 84, -120], [x + 92, 760], [x - 6, 760]], '#6d3a68', sh(x + 84, 0, x + 20, 0, '#24143c', 0.75), sh(x, 0, x + 34, 0, '#d98f72', 0.5 * Math.exp(-(((x - 560) / 700) ** 2))));
  }
  halo(c, 700, 200, 760, P.amber, 0.35, { grain: 0.4 });
  const cloth = matter('#33245e', '#a8708a', '#120d30', '#ffcf94');
  part(c, plank(-140, 842, W + 280, 40, 8), cloth, [500, 200], { edge: 0.1 });
  form(c, plank(-140, 870, W + 280, 400), '#241a4c', sh(300, 870, 700, 1180, '#5a3a68', 0.6));
  for (let i = 0; i < 25; i++) part(c, oval([i * 84 - 20, 884], 42, 20), YARN.gold, [500, 200], { edge: 0.12 });
}, 1);
function magic(ctx, t, s) {
  const lamp = [420, 120];
  const k = 1 + 0.03 * lin(s.a - 0.7, s.b + 0.6, t);
  scaled(ctx, HAT.x * (1 - k), 480 * (1 - k), k, (c) => {
    c.drawImage(stage(), -100, -100);
    lies(c, [[HAT.x - 160, 850], [HAT.x + 190, 850], [HAT.x + 520, 872], [HAT.x + 130, 872]], 0.6);
    const felt = matter('#241c50', '#c78a78', '#0b0826', '#ffd9a0');
    // the gloves lie there and wave a finger
    for (const [x, y, flip, late] of [[330, 806, false, 0], [520, 828, false, 1]]) handS(c, x, y, 1.05, { who: { skin: LINEN8, sleeve: LINEN8 }, pose: blend('rest', 'flat', 0.5 + 0.4 * osc(t, 1, late, 6)), angle: -0.06 + 0.05 * late, flip, lamp, arm: 0 });
    part(c, put(plank(-190, -8, 380, 16, 7), [1530, 832], -0.05), SOOT, lamp, { edge: 0.16 });
    part(c, put(plank(130, -9, 60, 18, 7), [1530, 832], -0.05), LINEN8, lamp, { edge: 0.12 });
    const [rx, ry, rw, rh] = RIM;
    part(c, oval([rx, ry], rw, rh), felt, lamp, { edge: 0.03 });
    form(c, oval([rx, ry + 5], rw * 0.64, rh * 0.66), '#0a0820', orb(rx + 40, ry + 20, 160, '#1d1540', 0.8));
    reach(c, t, s, lamp);
    const wall3 = even([[rx - rw * 0.64, ry + 5, 1], [rx - HAT.w * 0.42, HAT.foot - 10], [rx - HAT.w * 0.38, HAT.foot, 1], [rx, HAT.foot + 12], [rx + HAT.w * 0.38, HAT.foot, 1], [rx + HAT.w * 0.42, HAT.foot - 10], [rx + rw * 0.64, ry + 5, 1], [rx + rw * 0.4, ry + 32], [rx, ry + 41], [rx - rw * 0.4, ry + 32]], 180, 0.4);
    part(c, wall3, felt, lamp, { edge: 0.03, wrap: 0.4 });
    form(c, even([[rx - rw * 0.62, ry + 66, 1], [rx, ry + 104], [rx + rw * 0.62, ry + 66, 1], [rx + rw * 0.6, ry + 128, 1], [rx, ry + 168], [rx - rw * 0.6, ry + 128, 1]], 120, 0.5), '#8e5170', sh(rx - rw * 0.6, 0, rx, 0, '#ffb98a', 0.7));
    // the front half of the brim
    part(c, even([[rx - rw, ry, 1], [rx - rw * 0.8, ry + 34], [rx, ry + rh + 3], [rx + rw * 0.8, ry + 34], [rx + rw, ry, 1], [rx + rw * 0.64, ry + 6, 1], [rx + rw * 0.4, ry + 32], [rx, ry + 41], [rx - rw * 0.4, ry + 32], [rx - rw * 0.64, ry + 6, 1]], 180, 0.4), felt, lamp, { edge: 0.05 });
  });
}
/** Your hand goes in, feels about, and comes out with nothing. A moth is all that lives there */
function reach(ctx, t, s, lamp) {
  const [rx, ry] = RIM;
  const [into, out] = [s.a + 0.7, s.w('magic') + 0.14];
  const deep = kf(t, [[into - 0.42, -2.2], [into, 1, s2], [out, 1], [out + 0.26, 0, s2]]);
  const show = s2(lin(out + 0.1, out + 0.4, t)); // the open palm: nothing in it
  const wrist = [rx + 50 + 60 * (1 - deep) + 130 * show, mix(ry - 260, ry - 20 + 9 * Math.sin(t * 26) * (deep > 0.95 ? 1 : 0), deep) + 40 * show];
  inside(ctx, (c) => c.rect(-200, -300, W + 400, ry + 332), (c) => {
    handT(c, ...wrist, 1.5, { who: YOURS, pose: blendTop('rest', 'open', show), palm: true, angle: Math.PI / 2 + 0.1 + (0.98 + 0.06 * Math.sin(t * 11)) * show, lamp, arm: 900, armR: [44, 74] });
  });
  const fly = t - out - 0.2;
  if (fly > 0) {
    const at = [rx - 60 - 250 * fly + 40 * Math.sin(fly * 9), ry - 120 - 210 * fly + 30 * Math.sin(fly * 13)];
    const beat = 0.35 + 0.65 * Math.abs(Math.sin(t * 19));
    for (const side of [-1, 1]) part(ctx, put(even([[0, 0, 1], [side * 40 * beat, -34], [side * 60 * beat, -10], [side * 34 * beat, 14], [side * 20 * beat, 30], [0, 8, 1]], 60), at, 0.2, 1.5), YARN.apricot, lamp, { edge: 0.08 });
    part(ctx, put(capsule([0, -10], [0, 20], 6, 4), at, 0.2, 1.5), TIMBER_DARK, lamp);
  }
}

// ── the ways between them ──
const FIRST = LETTERS[250]; // in the stem of the E
const SEWN = LETTERS.slice(0, 324); // the first two letters
const yarnLight = () => art('station 8 light on the yarn', W, H, (c) => form(c, plank(0, 0, W, H), null, sh(W, H, 500, 260, '#2d1c46', 0.5), sh(0, 0, 1100, 640, '#ffd694', 0.34)), 1);
/** The whole house is one stitch in the second letter: what one sees of it shrinks to two crossed strands, and they are yarn like all the others */
export const houseToStitch = (next) => ({
  k: 'fn', lead: 0.55, dur: 1.18,
  fn(ctx, u, before, after, t) {
    const house = s2(u) < 0.76 && pageOf(before); // painted at its full size and then made smaller, new grain for every size takes too long
    const place = placeAt(t, next.s);
    const w = (CELL * place.w) / CLOTH.w;
    const [x, y] = clothSpot(place, [FIRST.c * CELL + CELL / 2, FIRST.r * CELL + CELL / 2]);
    const v = s2(u);
    const near = 1 - lin(0.62, 0.74, v); // the last bit of the way the cloth itself is sharp enough
    const thick = 1250 * (221 / 1250) ** s2(lin(0.01, 0.3, v));
    nested(ctx, v, {
      cell: { x, y, w: (w * 16) / 9 }, show: v < 0.76 ? 1 : 0,
      outer: (c) => {
        if (near < 1) after(c); // until then nothing of it is to be seen
        if (near <= 0) return;
        c.save();
        c.globalAlpha *= near;
        onCloth(c, place, (q) => {
          clothNear(q, SEWN);
          form(q, plank(0, 0, CLOTH.w, CLOTH.h), rgba('#a3627a', 0.2));
        });
        c.restore();
      },
      inner: (c) => {
        const yarn = s2(lin(0.28, 0.46, v));
        c.globalAlpha *= 1 - lin(0.66, 0.76, v);
        inside(c, (q) => [1, -1].forEach((side) => capsule([W / 2 - 468, H / 2 - side * 468], [W / 2 + 468, H / 2 + side * 468], thick).forEach(([px, py], i) => (i ? q.lineTo(px, py) : q.moveTo(px, py)))), (q) => q.drawImage(house, 0, 0, W, H));
        c.globalAlpha *= yarn;
        crossNear(c, W / 2, H / 2, H, '#6d3972'); // as the others look in the light of the cloth
      },
      window: (c) => c.rect(x - w * 1.2, y - w * 1.2, w * 2.4, w * 2.4),
    });
    ctx.save(); // the low sun comes over the yarn from the left
    ctx.globalAlpha *= near * lin(0, 0.2, v);
    ctx.drawImage(yarnLight(), 0, 0, W, H);
    ctx.restore();
  },
});
/** The thread lets the toolbox down into the hat */
const boxToHat = (next) => ({
  k: 'fn', lead: DOWN, dur: 1.12,
  fn(ctx, u, before, after, t, s) {
    const go = s2(u);
    ctx.save();
    ctx.translate(0, -H * go);
    before(ctx);
    ctx.restore();
    const seam = H * (1 - go);
    inside(ctx, (c) => c.rect(0, seam, W, H), (c) => { c.translate(0, seam); after(c); });
    // the border of the stage hides the seam
    const fringe = seam + 170 * (1 - lin(0, 0.1, u)) - 190 * lin(0.85, 1, u);
    if (u > 0 && u < 1) {
      part(ctx, plank(-60, fringe - 34, W + 120, 54, 10), matter('#8e5170', '#ffb98a', '#3a1c4e', '#ffe6c0'), [500, fringe - 300], { edge: 0.08 });
      for (let i = 0; i < 29; i++) part(ctx, put(even([[-30, 0, 1], [30, 0, 1], [24, 46], [0, 66], [-24, 46]], 50), [i * 70 - 20, fringe + 16]), YARN.gold, [500, fringe - 300], { edge: 0.08 });
    }
    const spot = [HOLE, 50];
    const { eye, sway, more } = hanging(t, s);
    const down = kf(u, [[0, 0], [0.62, 0.62, s2], [0.96, 1, s2]]);
    const small = mix(BOXW, 190, s2(lin(0.1, 0.7, u)));
    const at = [mix(eye[0], RIM[0], s2(lin(0, 0.7, u))), kf(down, [[0, eye[1]], [0.62, RIM[1] - 280 + seam * 0.5], [1, RIM[1] + 60]])];
    inside(ctx, (c) => c.rect(-100, -100, W + 200, 100 + (u > 0.5 ? RIM[1] + seam + 30 : 2000)), (c) => {
      c.globalAlpha *= 1 - lin(0.84, 0.98, u); // the thread is in the hat too
      strand(c, [[spot[0], spot[1] - H * go], midway([spot[0], spot[1] - H * go], at, 0.5), at], mix(8, 5, go), YARN.plum, { shadow: 0.8 * (1 - lin(0, 0.3, u)) });
      toolbox(c, ...at, small, { angle: -sway, more });
    });
  },
});
/** Headlong into the black hat. Its dark is the dark cloth */
export const hatToCloth = through8((t, s) => { const k = 1 + 0.03 * lin(s.a - 0.7, s.b + 0.6, t); return [HAT.x, 480 + (RIM[1] + 5 - 480) * k, RIM[2] * 0.64 * k]; }, () => [960, 540, 1500], { m: [960, 520, 700], lead: 0.3, dur: 1.05, edge: (r) => oval([0, 0], r, r * 0.2, 0, 90) });

export default (T, onwards) => [
  { id: '8.12', draw: theSampler, out: boxToHat },
  { id: '8.18', draw: magic, out: onwards },
];
