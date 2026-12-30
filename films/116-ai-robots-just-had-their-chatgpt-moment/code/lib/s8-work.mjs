// 8.24 to 8.27: the plan falls into strips and you are the one behind it, you lead the robot's needle through the knot, the rattle under the car, the cookie without a year, and Levine's hand over the lid.
import { art, clamp, even, form, H, halo, kf, limb, lin, mix, orb, osc, P, personF, personS, prng, q4, rgba, s2, scaled, sh, soft, spline, STRIDE, type, W } from '../../../../bausatz/index.mjs';
import { between } from './matter.mjs';
import { blend, blendTop, BOX, capsule, CAST, handS, handT, kernel, matter, other, oval, part, plank, put, robotF, robotS, SHELL, skillet, steam, YOURS } from './signs.mjs';
import { armsOf, armTo, around, nameTag, pageOf, puffs } from './s6.mjs';
import { screw } from './s7.mjs';
import { flight } from './s6-fly.mjs';
import { APRICOT, backWall, creep, creptTo, inside, lies, LINEN8, SOOT, sunPatch, through8, TIMBER_DARK, TIN } from './s8.mjs';
import { needle, strand, YARN } from './s8-stitch.mjs';
import { ROW, smoothColour } from './s8-jungle.mjs';

const LAMP = [340, 120];

// ── 8.24: the plan ──
const PLAN = { x: 210, y: 54, w: 1500, strip: 4 * ROW, count: 8 };
const BARS = [[], [[0.02, 0.3, 'plum'], [0.36, 0.2, 'apricot']], [[0.2, 0.32, 'petrol']], [[0.3, 0.16, 'apricot'], [0.52, 0.3, 'indigo']], [[0.44, 0.24, 'plum']], [[0.1, 0.22, 'lilac'], [0.56, 0.26, 'petrol']], [[0.62, 0.22, 'apricot']], [[0.78, 0.2, 'plum']]];
/** The whole plan as it hangs there; the strips are cut out of this one picture */
const plan = () => art('station 8 plan', PLAN.w, PLAN.strip * PLAN.count, (c) => {
  const h = PLAN.strip * PLAN.count;
  form(c, plank(0, 0, PLAN.w, h), '#f0dfc6', sh(0, 0, PLAN.w, h, '#c99a92', 0.55), sh(500, 200, 0, 0, '#fffaf0', 0.6));
  form(c, plank(0, 0, PLAN.w, PLAN.strip), '#5f2f70', sh(PLAN.w, 0, 200, 0, '#341a4c', 0.7));
  type(c, 'THE PLAN', 46, 84, { size: 88, color: '#fff0d4' });
  for (let i = 0; i < 5; i++) {
    form(c, plank(560 + i * 184, PLAN.strip, 3, h), rgba('#93566f', 0.35));
    type(c, ['MON', 'TUE', 'WED', 'THU', 'FRI'][i], 584 + i * 184, 78, { size: 44, font: 'sans', weight: 600, sp: 2, color: '#f0c4d8' });
  }
  BARS.forEach((bars, row) => {
    const y = row * PLAN.strip;
    if (row) form(c, plank(0, y, PLAN.w, 3), rgba('#93566f', 0.35));
    if (row) for (const [dx, long] of [[46, 250], [46, 160 + ((row * 67) % 130)]]) form(c, plank(dx, y + (long === 250 ? 34 : 62), long, 13, 6), rgba('#6d4052', 0.55));
    for (const [from, long, colour] of bars) part(c, plank(560 + from * 900, y + 26, long * 900, 58, 12), YARN[colour], [300, -900], { edge: 0.05 });
  });
}, 1);
const PLACE_TO_BE = { x: 960, from: 868, to: 1210 };
const officeHall = () => art('station 8 hall behind the plan', W + 200, H + 200, (c) => {
  backWall(c,'station 8 hall wall', (x, y) => 0.12 + 0.98 * around(960, 420, 640, 1, 1.4)(x, y), APRICOT);
  c.translate(100, 100);
  form(c, [[560, 120], [1360, 120], [1360, 800], [560, 800]], '#ffe2ab', orb(960, 420, 520, '#fff8dc', 0.9), sh(960, 800, 960, 560, '#e29a6b', 0.6)); // the open gate
  form(c, [[560, 660], [760, 610], [900, 640], [1130, 590], [1360, 640], [1360, 800], [560, 800]], '#c37a62');
  for (const x of [530, 1360]) part(c, plank(x, 90, 34, 720, 4), TIMBER_DARK, [960, 400], { edge: 0.08 });
  part(c, plank(500, 70, 920, 50, 4), TIMBER_DARK, [960, 400], { edge: 0.08 });
  form(c, plank(-120, 800, W + 240, 400), '#5c3363', orb(960, 800, 760, '#ffcf94', 0.75));
}, 1);
function strips(ctx, t, s) {
  const falls = s.w('falls') - 0.05;
  for (let i = PLAN.count - 1; i >= 0; i--) {
    const at = falls + [0.34, 0.12, 0.44, 0, 0.26, 0.5, 0.18, 0.38][i];
    const since = Math.max(0, t - at);
    const shiver = 5 * Math.sin(t * 31 + i) * lin(falls - 0.3, falls, t) * (since > 0 ? 0 : 1);
    const side = i % 2 ? 1 : -1;
    const drop = 1500 * since * since;
    if (drop > 1500) continue;
    const swing = side * Math.min(1.1, 1.9 * since) * (since < 0.16 ? 1 : 0.8);
    const y = PLAN.y + i * PLAN.strip;
    ctx.save();
    ctx.translate(PLAN.x + (side > 0 ? 0 : PLAN.w) + shiver, y + drop); // first it hangs on by one corner, then it goes
    ctx.rotate(swing * 0.55);
    ctx.translate(side > 0 ? 0 : -PLAN.w, 0);
    if (since > 0) lies(ctx, plank(12, 16, PLAN.w, PLAN.strip), 0.3);
    ctx.drawImage(plan(), 0, i * PLAN.strip, PLAN.w, PLAN.strip, 0, 0, PLAN.w, PLAN.strip + 0.6);
    ctx.restore();
  }
}
const CREW = [[330, 0, 940, 0.5], [690, 8, 900, 0.3], [1250, 1, 880, -0.3], [1600, 'robot', 960, -0.5]];
/** The crew has looked at the plan. Then it falls, and they make room. below = how far they still are from their places, 1 = out of the picture */
function theCrew(ctx, t, s, below = 0) {
  const falls = s.w('falls');
  CREW.forEach(([x, who, h2, turn], i) => {
    const away = s2(lin(falls + 0.55 + 0.08 * i, falls + 1.35 + 0.08 * i, t));
    const start = 0.5 + 0.5 * Math.sin(Math.PI * lin(falls, falls + 0.4, t));
    const come = clamp(below * 1.3 - 0.1 * i);
    const px = x + Math.sign(x - 960) * ((i === 1 || i === 2 ? 250 : 190) * away + 160 * come);
    const y = 1290 - 14 * (start - 0.5) + 960 * come;
    const walking = { ph: away * 0.8, amp: Math.sin(Math.PI * away) * 0.6 };
    if (who === 'robot') robotF(ctx, px, y, h2, { back: true, who: SHELL.hall, lamp: [960, 300], turn: mix(-0.1, turn, away), ...walking });
    else personF(ctx, px, y, h2, { ...other(who), t: t + i, back: 1, turn: mix(0.1 * Math.sin(i), turn, away), arms: 'down', l: x < 960 ? 0.3 : 1, r: x < 960 ? 1 : 0.3, shade: 0.8, ...walking });
  });
}
function thePlan(ctx, t, s, crew = true) {
  ctx.drawImage(officeHall(), -100, -100);
  const falls = s.w('falls');
  const walk = lin(falls + 0.55, s.w('show the') + 0.35, t);
  const near = s2(walk) * 0.7 + walk * 0.3;
  // you stand behind it all the time
  const [foot, h] = [mix(PLACE_TO_BE.from, PLACE_TO_BE.to, near), mix(560, 1010, near)];
  lies(ctx, oval([960, foot + 6], 0.2 * h, 0.028 * h), 0.5);
  if (t > falls - 0.3) {
    personF(ctx, 960, foot, h, { ...CAST.you, t, arms: 'none', ph: walk * 2.6, amp: walk > 0 && walk < 1 ? 0.8 : 0, l: 0.7, r: 0.7, shade: 0.4 });
    const ball = ballAt(t, s);
    ravel(ctx, ...ball, 0.25 * t);
    for (const side of [-1, 1]) armTo(ctx, [960, foot, h], CAST.you, [ball[0] + side * ball[2] * 0.98, ball[1] + ball[2] * 0.3], { from: [side * 104, -748], bend: side, pose: 'cup', flip: side > 0, turn: side > 0 ? Math.PI : 0, lamp: LAMP, thick: 1.05, long: [0.17 * h, 0.15 * h] });
  }
  part(ctx, capsule([PLAN.x - 60, PLAN.y - 20], [PLAN.x + PLAN.w + 60, PLAN.y - 20], 13), TIMBER_DARK, LAMP, { edge: 0.1 });
  strips(ctx, t, s);
  if (crew) theCrew(ctx, t, s);
}
/** The knot you carry: [x, y, radius] */
function ballAt(t, s) {
  const walk = lin(s.w('falls') + 0.55, s.w('show the') + 0.35, t);
  const near = s2(walk) * 0.7 + walk * 0.3;
  const [foot, h] = [mix(PLACE_TO_BE.from, PLACE_TO_BE.to, near), mix(560, 1010, near)];
  return [960, foot - 0.55 * h, 0.105 * h];
}
/** A hopeless knot of yarn. front = only the loops that lie over the needle */
function ravel(ctx, x, y, r, turn = 0, front = false) {
  const lamp = [x - 700, y - 600];
  if (!front) part(ctx, oval([x, y], r, r * 0.94), YARN.plum, lamp, { edge: 0.05 });
  const random = prng(77);
  for (let i = 0; i < 17; i++) {
    const [a, bend, wide] = [random() * Math.PI + turn, (random() - 0.5) * 1.5, 0.8 + 0.3 * random()];
    if (front && i < 9) continue;
    const curve = [-1, -0.6, 0, 0.6, 1].map((u) => [u * r * wide, bend * r * (1 - u * u)]);
    strand(ctx, put(spline(curve, 30), [x, y], a), r * 0.17, YARN[['plum', 'plum', 'lilac', 'petrol', 'plum', 'apricot'][i % 6]], { shadow: 0.35 });
  }
}
const bench = () => art('station 8 bench top', W + 200, H + 200, (c) => {
  backWall(c,'station 8 bench light', (x, y) => 0.2 + 0.75 * around(620, 380, 900, 0.8, 1.4)(x, y), [[0, '#2d1c46'], [0.4, '#6d4052'], [0.75, '#b87a5e'], [1, '#f0b888']]);
  c.translate(100, 100);
  for (let i = 0; i < 6; i++) form(c, plank(-120, 110 + i * 196, W + 240, 5), rgba('#2d1c46', 0.5));
  const random = prng(18);
  for (let i = 0; i < 40; i++) form(c, plank(random() * W, random() * H, 80 + 260 * random(), 2, 1), rgba('#2d1c46', 0.22));
}, 1);
const KNOT = [800, 560, 250];
/** Where the point of the golden needle is, and its length */
const needleAt = (t, s) => [kf(t, [[s.w('show the') - 0.2, 1090], [s.w('machine what') + 0.1, 1000, s2], [s.w('next time') - 0.35, 920, s2], [s.w('next time') + 0.3, 440, s2], [s.b + 0.6, 410]]), 566, 650];
function lesson(ctx, t, s) {
  ctx.drawImage(bench(), -100, -100);
  const lamp = [360, -200];
  const [x, y, r] = KNOT;
  const [tip, line, long] = needleAt(t, s);
  lies(ctx, oval([x + 60, y + 70], r * 1.08, r), 0.5);
  strand(ctx, spline([[x - 180, y + 120], [x - 420, y + 260], [x - 640, y + 200], [-60, y + 330]], 60), 42, YARN.plum);
  strand(ctx, spline([[x + 100, y - 190], [x + 60, y - 380], [x + 260, y - 480], [x + 300, -60]], 60), 42, YARN.petrol);
  ravel(ctx, x, y, r);
  const angle = Math.PI - 0.05;
  const eye = [tip + long * 0.92, line + 0.046 * long];
  strand(ctx, spline([eye, [eye[0] + 120, eye[1] + 90], [eye[0] + 330, eye[1] + 250], [W + 60, 1010]], 60), 17, YARN.gold, { shadow: 1 });
  lies(ctx, put(plank(0, -8, long, 18, 6), [tip + 20, line + 34], 0.05), 0.4);
  needle(ctx, [tip, line], angle, long, { lamp, light: YARN.gold });
  ravel(ctx, x, y, r, 0, true);
  if (tip < x - r * 0.9) halo(ctx, tip, line, 130, P.g1, 0.7);
  // the hand of the machine holds it, yours lies on top and leads
  const wrist = [tip + long * 0.88 + 158, line - 40];
  handS(ctx, ...wrist, 1.7, { who: SHELL.day, pose: 'pinch', angle: -0.16, flip: true, lamp, arm: 900, armR: [40, 68] });
  const lead = [wrist[0] + 206, wrist[1] - 124 + 4 * osc(t, 1, 0, 3)]; // on its wrist, so that one sees its fingers work
  handS(ctx, ...lead, 1.5, { who: YOURS, pose: 'cup', angle: -0.5, flip: true, lamp, arm: 900, armR: [42, 70] });
}
function planAndLesson(ctx, t, s) {
  const cut = s.w('show the') + 0.42;
  const u = lin(cut - 0.5, cut + 0.5, t);
  const [first, second] = [(c) => thePlan(c, t, s), (c) => lesson(c, t, s)];
  if (u <= 0) return first(ctx);
  if (u >= 1) return second(ctx);
  // the knot in your hands comes so near that it is the picture
  flight(ctx, u, first, second, {
    a: ballAt(t, s), b: KNOT, m: [900, 540, 420],
    carrier: (c, [x, y, r], v) => { const a = lin(0.06, 0.2, v) * (1 - lin(0.72, 0.9, v)); if (a > 0) { c.save(); c.globalAlpha *= a; ravel(c, x, y, r, mix(0.25 * t, 0, s2(lin(0.2, 0.7, v)))); c.restore(); } },
  });
}

// ── 8.25: the rattle ──
const CAR = { x: 960, belly: 500 };
const BODY = matter('#2f6d7c', '#f6d8a8', '#143350', '#fff6dc');
const AXLES = [CAR.x - 330, CAR.x + 330];
const garage = () => art('station 8 garage', W + 200, H + 200, (c) => {
  backWall(c,'station 8 garage wall', (x, y) => 0.16 + 0.85 * around(330, 380, 940, 0.8, 1.4)(x, y), APRICOT);
  c.translate(100, 100);
  part(c, plank(60, 130, 330, 300, 6), TIMBER_DARK, [900, 200], { edge: 0.04 });
  form(c, plank(82, 152, 286, 256), '#ffe2ab', orb(200, 260, 240, '#fff8dc', 0.8));
  for (const line of [plank(220, 152, 10, 256), plank(82, 274, 286, 10)]) form(c, line, '#6d4052');
  form(c, plank(-120, 900, W + 240, 400), '#51305a', sh(100, 900, 1200, 1180, '#c37a62', 0.75));
  for (const [x, y] of [[1790, 300], [1790, 420], [1700, 420]]) { part(c, oval([x, y], 56), SOOT, LAMP, { edge: 0.06 }); part(c, oval([x, y], 28), TIN, LAMP, { edge: 0.1 }); } // tyres on the wall
  part(c, plank(40, 680, 250, 224, 8), BOX.plum, LAMP, { edge: 0.04 });
  for (let i = 0; i < 3; i++) { form(c, plank(50, 744 + i * 52, 230, 5), '#352252'); part(c, plank(138, 716 + i * 52, 54, 10, 4), TIN, LAMP); }
}, 1);
/** china 0..1 = how far it has become a plate */
function wheel(ctx, x, y, r, turn = 0, lamp = LAMP, china = 0) {
  part(ctx, oval([x, y], r, r, 0, 60), between(SOOT, LINEN8, china), lamp, { edge: mix(0.06, 0.025, china) });
  part(ctx, oval([x, y], r * mix(0.64, 0.72, china)), between(TIN, { ...LINEN8, ground: '#e4d0c4' }, china), lamp, { edge: mix(0.07, 0.02, china) });
  const inner = 0.695 * r * lin(0.5, 1, china); // the ivory of the plate grows out of the hub
  if (inner > 1) form(ctx, oval([x, y], inner, inner, 0, 90), '#eee0d0', sh(x + r, y + r, x - r * 0.3, y - r * 0.2, '#a98bb0', 0.45));
  const left = 1 - 2 * china; // the spokes draw back into it
  if (left <= 0.03) return;
  for (let i = 0; i < 5; i++) part(ctx, put(even([[r * 0.1, -r * 0.1], [r * 0.52, -r * 0.15, 1], [r * 0.52, r * 0.15, 1], [r * 0.1, r * 0.1]], 30), [x, y], turn + i * 1.2566, left), { ...TIN, ground: '#6b5c8c', lit: '#c9b6cc' }, lamp);
  form(ctx, oval([x, y], r * 0.12 * left), '#3a2c62');
}
/** The car without wheels on the arms of the lift, seen from its left side */
function liftedCar(ctx, shake) {
  const { x, belly } = CAR;
  const y = belly + shake;
  for (const px of [x - 190, x + 190]) { // the lift behind it
    part(ctx, plank(px - 26, 60, 52, 850, 6), BOX.apricot, LAMP, { edge: 0.07 });
    part(ctx, plank(px - 48, 888, 96, 26, 4), SOOT, LAMP);
  }
  part(ctx, plank(x - 420, belly + 8, 840, 22, 4), BOX.apricot, LAMP, { edge: 0.12 });
  const glass = even([[x - 210, y - 156, 1], [x - 116, y - 246], [x - 70, y - 262], [x + 150, y - 262], [x + 196, y - 246], [x + 292, y - 156, 1]], 120, 0.3);
  const body = even([[x - 500, y - 26], [x - 508, y - 96], [x - 470, y - 134], [x - 250, y - 162], [x - 136, y - 266], [x - 70, y - 288], [x + 160, y - 288], [x + 226, y - 266], [x + 330, y - 164], [x + 470, y - 140], [x + 506, y - 100], [x + 500, y - 20], [x + 440, y, 1], [x - 440, y, 1]], 220, 0.45);
  part(ctx, body, BODY, LAMP, { edge: 0.03, wrap: 0.4 });
  part(ctx, glass, matter('#4a4a8a', '#ffe6c0', '#232458', '#fffaf0'), LAMP, { edge: 0.02 });
  form(ctx, plank(x + 34, y - 262, 14, 108), BODY.ground);
  form(ctx, plank(x + 36, y - 150, 4, 120), rgba('#143350', 0.6));
  part(ctx, plank(x - 40, y - 122, 50, 11, 5), TIN, LAMP);
  for (const px of AXLES) {
    form(ctx, oval([px, y - 14], 112), '#110d30');
    part(ctx, oval([px, y - 6], 30), TIN, LAMP, { edge: 0.12 });
  }
  part(ctx, oval([x - 494, y - 104], 17, 24), YARN.gold, LAMP);
  part(ctx, plank(x - 450, y - 8, 900, 18, 5), matter('#4a3a6c', '#c78a78', '#1d1540', '#ffd9a0'), LAMP, { edge: 0.1 }); // the floor pan
}
const RATTLE = [CAR.x + 80, CAR.belly + 28];
const TIRE = 92;
const SWAP = { h: 480, foot: 930, stand: 560, low: [424, 616], apex: [112, 304] }; // the two robots: how tall, where they stand, where they hold a wheel, how high the two wheels fly
/** Off, over the roof, on. Three calm turns: the last throw is on "rotates", and the wheels sit again on "tires". u = how far in a turn, since = seconds since the wheels came on, over = the last turn is done */
function swapAt(t, s) {
  const thrown = s.w('whoever rotates');
  const it = (s.w('the tires') + 0.05 - thrown) / 0.7; // seconds for one turn, the throw is at u = 0.3
  const at = (t - thrown) / it + 0.3;
  const turn = Math.min(1, Math.floor(at));
  return { u: turn === 1 ? 0 : at - turn, since: (at - turn) * it, over: turn === 1 };
}
/** The wheel that starts on side −1 or 1 of the car, u 0..1: [x, y, turned] */
function wheelAt(side, u) {
  const [near, far] = [side, -side].map((k) => ({ axle: [CAR.x + k * 330, CAR.belly - 8], low: [CAR.x + k * SWAP.low[0], SWAP.low[1]] }));
  if (u < 0.3) { const off = s2(lin(0.05, 0.26, u)); return [mix(near.axle[0], near.low[0], off), mix(near.axle[1], near.low[1], off) + 14 * Math.sin(Math.PI * lin(0.22, 0.32, u)), 0]; }
  if (u < 0.71) {
    const fly = lin(0.3, 0.71, u);
    const top = SWAP.apex[side < 0 ? 0 : 1];
    return [mix(near.low[0], far.low[0], fly), SWAP.low[1] - 4 * (SWAP.low[1] - top) * fly * (1 - fly), -side * 3 * 1.2566 * fly];
  }
  const on = s2(lin(0.77, 1, u));
  return [mix(far.low[0], far.axle[0], on), mix(far.low[1], far.axle[1], on) + 22 * Math.sin(Math.PI * lin(0.71, 0.81, u)), 0];
}
/** One of the two robots at the car. Both do exactly the same, the other way round. done 0..1 = they have finished and let go */
function swapper(ctx, side, u, wheels, done) {
  const { h, foot, stand } = SWAP;
  const [x, face] = [CAR.x + side * stand, -side];
  const holds = (1 - s2(lin(0.31, 0.4, u)) + s2(lin(0.58, 0.7, u))) * (1 - done);
  const [wx, wy] = u < 0.52 ? wheels[side] : wheels[-side]; // the one that leaves, then the one that comes
  const crouch = 0.2 * Math.sin(Math.PI * lin(0.12, 0.36, u)) + 0.2 * Math.sin(Math.PI * lin(0.66, 0.92, u));
  const grip = ([dx, dy], free) => {
    const at = [(face * (wx - dx * face * (TIRE + 24) - x) * 1000) / h, ((wy + dy * (TIRE + 24) - foot) * 1000) / h];
    const to = [mix(free[0], at[0], holds), mix(free[1], at[1], holds)];
    const [sx, sy] = [to[0] + 10, to[1] + 738];
    const k = Math.min(1, 345 / Math.hypot(sx, sy)); // no longer than his arm
    return { to: [sx * k - 10 + 30 * crouch, sy * k - 738 - 128 * crouch], pose: blend('reach', 'cup', holds) };
  };
  const follow = -0.42 * Math.sin(Math.PI * lin(0.2, 0.86, u));
  lies(ctx, oval([x, foot + 6], 100, 11), 0.5);
  robotS(ctx, x, foot, h, {
    who: SHELL.day, lamp: LAMP, flip: face < 0, crouch, nod: follow, mind: 0.7,
    far: { ...grip([0.5, -0.86], [mix(170, 90, done), mix(-960, -480, done)]), bend: -1, angle: mix(mix(-1.1, 1.2, done), 0.5, holds) },
    near: { ...grip([0.62, 0.78], [mix(210, 60, done), mix(-900, -440, done)]), bend: 1, angle: mix(mix(-0.9, 1.4, done), -0.3, holds) },
  });
}
function carShop(ctx, t, s) {
  ctx.drawImage(garage(), -100, -100);
  const lamp = LAMP;
  const found = s.w('rattle');
  const noise = 0.35 + 0.65 * lin(found - 0.3, found, t);
  const { u, since, over } = swapAt(t, s);
  const landed = 6 * Math.sin(since * 42) * Math.exp(-9 * since); // both wheels are on again, and the car jumps
  const shake = 1.4 * Math.sin(t * 61) * noise + landed;
  const wheels = { [-1]: wheelAt(-1, u), 1: wheelAt(1, u) };
  liftedCar(ctx, shake);
  for (const side of [1, -1]) if (!(side > 0 && t > s.b - 0.5)) wheel(ctx, wheels[side][0], wheels[side][1] + (u < 0.06 ? shake : 0), TIRE, wheels[side][2]); // the last one rolls off as the plate
  for (const side of [-1, 1]) swapper(ctx, side, u, wheels, over ? s2(lin(0, 0.3, since)) : 0);
  // you go after the noise with your ear on the pan
  const walk = kf(t, [[s.r('8.25') - 0.7, 0], [s.w('whoever chases') - 0.1, 0.2, s2], [s.w('chases down') + 0.2, 0.62, s2], [found, 1, s2]]);
  const [from, yh] = [CAR.x - 190, 416];
  const px = mix(from, RATTLE[0] - 74, walk);
  const speed = Math.sin(Math.PI * clamp(walk)) * (t < found ? 1 : 0);
  lies(ctx, oval([px + 40, 926], 130, 14), 0.5);
  personS(ctx, px, 922, yh, { ...CAST.you, t, ph: (px - from) / (STRIDE * yh), amp: 0.7 * speed, lean: -0.1, bow: 0.05, nod: 0.3, arms: 'none', l: 1, r: 0.3, shade: 0.55 });
  armTo(ctx, [px, 922, yh], CAST.you, [px + 104, CAR.belly + 92 + 4 * Math.sin(t * 7)], { from: [6, -750], bend: -1, pose: 'reach', lamp, thick: 1.05 });
  // the golden screw that has come loose
  const loud = noise * (0.7 + 0.3 * Math.sin(t * 9));
  const wobble = 0.16 * Math.sin(t * 47) * noise;
  halo(ctx, RATTLE[0], RATTLE[1] + 10, 150, P.g1, 0.55 * loud);
  scaled(ctx, RATTLE[0], RATTLE[1] + 34 + 5 * Math.abs(Math.sin(t * 38)) * noise, 1, (c) => screw(c, 0, 0, 104, { angle: -Math.PI / 2 + wobble, lamp: [-400, -300] }));
  for (const [k, r] of [[1, 62], [2, 88], [3, 114]]) for (const side of [-1, 1]) {
    const a = clamp(loud - 0.16 * k) * (0.6 + 0.4 * Math.sin(t * 22 - k * 1.6));
    if (a <= 0) continue;
    ctx.save();
    ctx.globalAlpha *= a;
    form(ctx, limb(Array.from({ length: 9 }, (_, i) => { const w = (side < 0 ? Math.PI : 0) + (i / 8 - 0.5) * 0.9 + side * 0.5; return [RATTLE[0] + Math.cos(w) * r, RATTLE[1] + 26 + Math.sin(w) * r]; }), [2, 5, 2], 30), P.g1);
    ctx.restore();
  }
}

// ── 8.26: a cookie without a year ──
const DISH = [960, 560, 420];
const tableTop = () => art('station 8 tea table', W + 200, H + 200, (c) => {
  backWall(c,'station 8 tea light', (x, y) => 0.24 + 0.8 * around(520, 300, 900, 0.8, 1.4)(x, y), [[0, '#51305a'], [0.4, '#a05f78'], [0.75, '#e0a078'], [1, '#ffe0b0']]);
  c.translate(100, 100);
  for (let i = 0; i < 12; i++) form(c, plank(-120 + i * 184, -120, 60, H + 240), rgba('#7a3f66', 0.13));
  for (let i = 0; i < 7; i++) form(c, plank(-120, -80 + i * 184, W + 240, 60), rgba('#7a3f66', 0.13));
  sunPatch(c, [[-100, 200], [500, -100], [900, -100], [-100, 640]], 0.35);
  // a pot of tea and a small cup
  lies(c, oval([1700, 210], 150, 138), 0.4);
  part(c, oval([1670, 170], 140), BOX.petrol, LAMP, { edge: 0.05 });
  part(c, even([[1560, 220], [1500, 300], [1476, 290], [1530, 200]], 40), BOX.petrol, LAMP, { edge: 0.06 });
  part(c, oval([1670, 170], 76), BOX.petrol, LAMP, { edge: 0.1 });
  part(c, oval([1670, 170], 20), YARN.gold, LAMP, { edge: 0.14 });
  lies(c, oval([250, 830], 96, 88), 0.4);
  part(c, oval([228, 806], 90), LINEN8, LAMP, { edge: 0.08 });
  form(c, oval([228, 806], 72), '#b0683c', orb(200, 780, 60, '#ffcf94', 0.6));
}, 1);
function dish(ctx, x, y, r, a = 1) {
  lies(ctx, oval([x + r * 0.07, y + r * 0.1], r * 1.02, r), 0.42 * a);
  part(ctx, oval([x, y], r, r, 0, 90), LINEN8, [x - 700, y - 800], { edge: 0.025 });
  part(ctx, oval([x, y], r * 0.72, r * 0.72, 0, 90), { ...LINEN8, ground: '#e4d0c4' }, [x + 700, y + 800], { edge: 0.02 });
  form(ctx, oval([x, y], r * 0.695, r * 0.695, 0, 90), '#eee0d0', sh(x + r, y + r, x - r * 0.3, y - r * 0.2, '#a98bb0', 0.45));
}
const CRUST = matter('#d99a52', '#ffe6a4', '#8a4f3c', '#fffbe0');
const HALF = even([[0, -92, 1], [-60, -98], [-150, -58], [-196, 12], [-176, 76], [-120, 84], [-84, 40], [-44, 26], [-8, 40, 1], [6, 10], [-10, -20], [8, -52]], 130, 0.45);
const FOLD = even([[-20, -74], [-92, -62], [-140, -14], [-150, 34], [-112, 20], [-70, -16], [-26, -26]], 80, 0.5);
const WHOLE = even([[0, -90], [-60, -98], [-150, -58], [-196, 12], [-176, 76], [-120, 84], [-84, 40], [-44, 26], [0, 24], [44, 26], [84, 40], [120, 84], [176, 76], [196, 12], [150, -58], [60, -98]], 200, 0.45);
/** The slip of paper round the origin with the date as far as it is written; rules = how far each of its two empty places is drawn */
function slip(ctx, wide, wrote, rules, shadow = 0.3) {
  const paper = [...Array.from({ length: 21 }, (_, i) => [(i / 20 - 0.5) * wide, -66 + 7 * Math.sin(i * 0.5 + 0.6)]), ...Array.from({ length: 21 }, (_, i) => [(0.5 - i / 20) * wide, 66 + 7 * Math.sin((20 - i) * 0.5 + 0.6)])];
  lies(ctx, put(paper, [8, 14]), shadow);
  form(ctx, paper, '#fff6e6', sh(wide / 2, 60, -wide / 4, -60, '#d9b9b4', 0.7));
  if (wrote <= 0) return;
  type(ctx, '20', -30, 46, { size: 142, color: '#5f2f70', align: 'right', a: wrote });
  rules.forEach((share, i) => form(ctx, plank(4 + i * 86, 44, 68 * share, 7, 3), '#5f2f70'));
}
const SLIP = [DISH[0], DISH[1] - 20];
/** The shadow of a branch in front of the window */
const branch = () => soft('station 8 branch', 1300, 900, (c) => {
  const twig = spline([[0, 60], [340, 190], [700, 270], [1080, 480]], 60);
  form(c, limb(twig, [16, 10, 5], 60), '#4b2c5e');
  for (let i = 0; i < 13; i++) {
    const [x, y] = twig[6 + i * 4];
    form(c, put(even([[0, 0, 1], [70, -44], [170, -36], [240, 0, 1], [170, 40], [70, 44]], 40), [x, y], (i % 2 ? 1 : -0.6) + 0.12 * (i % 5), 0.8 + 0.07 * (i % 4)), '#4b2c5e');
  }
}, 12, 3);
/** The table by the window: the branch sways over it, and the tea is hot */
function teaTable(ctx, t) {
  ctx.drawImage(tableTop(), -100, -100);
  ctx.save();
  ctx.globalAlpha *= 0.3;
  ctx.translate(-160, 40);
  ctx.rotate(-0.1 + 0.05 * Math.sin(t * 1.3) + 0.02 * Math.sin(t * 3.1));
  ctx.drawImage(branch(), 0, -60, 1300, 900);
  ctx.restore();
  steam(ctx, 236, 800, 330, t, { strength: 0.9, colour: '#fff0d8' });
}
function cookie(ctx, t, s) {
  teaTable(ctx, t);
  dish(ctx, ...DISH);
  const come = 1 - q4(lin(s.a - 0.06, s.a + 0.6, t)); // you bring the cookie with you
  scaled(ctx, 0, 860 * come, 1, (c) => halves(c, t, s));
}
/** What lies on the plate: the crumbs, the slip, and the two halves in your hands. leave 0..1 = the hands go and let the slip fly */
function halves(ctx, t, s, leave = 0) {
  const crack = s.w('honest') + 0.04;
  const open = kf(t, [[crack, 0], [crack + 0.09, 0.2], [crack + 0.6, 1, s2]]);
  const [x, y] = SLIP;
  const strain = lin(s.w('nobody') - 0.3, crack, t) * (t < crack ? 1 : 0); // the thumbs press, and it bends before it breaks
  const tremble = 3 * Math.sin(t * 40) * strain;
  const lamp = [300, -300];
  const apart = 300 * open + 1300 * leave;
  const random = prng(33);
  for (let i = 0; i < 22; i++) { // crumbs
    const [a, far, w] = [random() * 7, 120 + 170 * random(), 5 + 9 * random()];
    const go = (1 - Math.exp(-6 * Math.max(0, t - crack))) * (1 + 5 * leave);
    if (go > 0) part(ctx, put(even([[-1, 0, 1], [0, -0.8], [1, 0.1, 1], [0.1, 0.8]], 12), [x + Math.cos(a) * far * go, y + 40 + Math.sin(a) * far * 0.8 * go + 1400 * leave ** 2], a * 3 * go, w), CRUST, lamp);
  }
  // the slip unrolls between the halves
  const wide = 600 * s2(lin(crack + 0.1, crack + 0.66, t));
  if (wide > 14) {
    const year = s.w('a year');
    const [fx, fy] = [x + 620 * leave, y - 900 * leave + 60 * Math.sin(leave * 9)]; // it flies off and tumbles
    ctx.save();
    ctx.translate(fx, fy);
    ctx.rotate(0.9 * Math.sin(leave * 5));
    ctx.scale(1, Math.cos(leave * 8) * 0.45 + 0.55);
    slip(ctx, wide, s2(lin(year - 0.12, year + 0.2, t)), [0, 1].map((i) => s2(lin(year + 0.1 * i, year + 0.24 + 0.1 * i, t))), 0.3 * (1 - lin(0, 0.3, leave)));
    ctx.restore();
  }
  const whole = t < crack;
  const sides = [-1, 1].map((side) => ({ side, at: [x + side * (apart + 2) + tremble, y + 20 * open - 10 * strain], turn: side * (0.34 * open - 0.05 * strain), half: (points) => points.map(([px, py]) => [side < 0 ? px : -px, py]) }));
  if (whole) lies(ctx, put(WHOLE, [x + 16, y + 22]), 0.4);
  for (const { side, at, turn, half } of sides) {
    if (!whole) lies(ctx, put(half(HALF), [at[0] + 16, at[1] + 22], turn), 0.4);
    // your fingers hold it from below
    const wrist = [at[0] + side * 372, at[1] + 142];
    handT(ctx, ...wrist, 1.5, { who: YOURS, pose: { ...blendTop('rest', 'pinch', 0.5), th: [0.25, 0.2] }, mirror: side > 0, angle: side < 0 ? -0.42 : Math.PI + 0.42, lamp, arm: 700, armR: [42, 66] });
  }
  if (whole) part(ctx, WHOLE.map(([px, py]) => [x + tremble + px, y - 10 * strain + py + 0.0006 * strain * px * px]), CRUST, lamp, { edge: 0.05, wrap: 0.46 });
  for (const { side, at, turn, half } of sides) {
    if (!whole) part(ctx, put(half(HALF), at, turn), CRUST, lamp, { edge: 0.05, wrap: 0.46 });
    part(ctx, put(half(FOLD), at, turn), { ...CRUST, ground: '#e8b26a' }, lamp, { edge: 0.05 });
    // and your thumb lies on top
    const end = put([[side * (164 - 10 * strain), 4]], at, turn)[0];
    const root = [at[0] + side * 296, at[1] + 98]; // it grows out of the hand, which does not turn with the cookie
    const thumb = [root, [mix(root[0], end[0], 0.52) + side * 4, mix(root[1], end[1], 0.52) - 14], end];
    lies(ctx, limb(spline(thumb.map(([px, py]) => [px + 6, py + 12]), 20), [30, 24, 19], 40), 0.35);
    part(ctx, limb(spline(thumb, 20), [32, 25, 19], 50), YOURS.skin, lamp, { edge: 0.08 });
    const [tip, knuckle] = [thumb[2], thumb[1]];
    form(ctx, oval([mix(knuckle[0], tip[0], 1.03), mix(knuckle[1], tip[1], 1.03)], 15, 11, Math.atan2(tip[1] - knuckle[1], tip[0] - knuckle[0])), YOURS.skin.lit, sh(tip[0], tip[1], knuckle[0], knuckle[1], '#fff0d8', 0.5));
  }
  if (whole && strain > 0.35) { // the first crack runs down from its rim
    const run = lin(0.35, 1, strain);
    form(ctx, limb([[2, -90], [-7, -62], [9, -38], [-6, -12], [5, 12]].slice(0, 2 + Math.floor(run * 3.01)).map(([px, py]) => [x + tremble + px, y - 10 * strain + py]), [4, 3, 0.8], 30), '#6d3a34');
  }
}

// ── 8.27: he feels how warm it is ──
const HOB = { x: 1230, y: 800, w: 640 };
const LIDTOP = [HOB.x, HOB.y - 0.29 * HOB.w, HOB.w * 0.5];
const WARM = [HOB.x - 200, HOB.y - 260]; // what the shot goes towards
const hisKitchen = () => art('station 8 his kitchen', W + 200, H + 200, (c) => {
  backWall(c,'station 8 his wall', (x, y) => 0.14 + 0.86 * around(360, 330, 980, 0.8, 1.4)(x, y), APRICOT);
  c.translate(100, 100);
  for (let i = 0; i < 9; i++) for (let k = 0; k < 4; k++) form(c, plank(900 + i * 130, 470 + k * 86, 122, 78, 5), rgba('#6d3a68', 0.18));
  form(c, plank(1180, -120, 560, 250, 8), '#6d4052', sh(1180, 0, 1500, 0, '#e29a6b', 0.5));
  form(c, [[1180, 130], [1740, 130], [1810, 214], [1110, 214]], '#5a3a58', sh(1110, 0, 1500, 0, '#d98f62', 0.5));
}, 1);
/** The same wall in the light of a stove that has become hot */
const warmWall = () => art('station 8 his warm kitchen', W + 200, H + 200, (c) => {
  backWall(c, 'station 8 his warm wall', (x, y) => 0.12 + 0.94 * around(1180, 640, 900, 0.9, 1.3)(x, y), [[0, '#6a2f58'], [0.36, '#b8605c'], [0.7, '#f3a660'], [1, '#ffe9a6']]);
  c.translate(100, 100);
  for (let i = 0; i < 9; i++) for (let k = 0; k < 4; k++) form(c, plank(900 + i * 130, 470 + k * 86, 122, 78, 5), rgba('#8a3a5c', 0.18));
  form(c, plank(1180, -120, 560, 250, 8), '#8a4a55', sh(1400, 260, 1400, -60, '#ffb970', 0.7));
  form(c, [[1180, 130], [1740, 130], [1810, 214], [1110, 214]], '#7a4458', sh(1400, 260, 1400, 100, '#ffc27a', 0.8));
}, 1);
const hisStove = () => art('station 8 his stove', W + 200, 420, (c) => {
  c.translate(100, 40);
  part(c, plank(-120, 0, W + 240, 40, 6), matter('#a8647a', '#ffd9a8', '#432a5e', '#fff0c8'), [400, -500], { edge: 0.06 });
  form(c, plank(-120, 40, W + 240, 400), '#5c3363', sh(200, 40, 1500, 380, '#a8604e', 0.6));
  for (let i = 0; i < 5; i++) { part(c, oval([920 + i * 150, 110], 30), TIN, [400, -500], { edge: 0.12 }); form(c, plank(918 + i * 150, 84, 5, 24, 2), '#432a5e'); }
}, 1);
function hisHand(ctx, t, s) {
  ctx.drawImage(hisKitchen(), -100, -100);
  const lamp = [360, 160];
  const heat = lin(s.a + 0.2, s.w('has a sense') + 0.5, t); // the stove is getting hot all the time
  const jumps = [[s.w('built'), 11, 0.45], [s.w('pi one'), 16, 0.62], [s.w('has a sense') + 0.12, 13, 1], [s.w('feel') - 0.1, 7, 0.7], [s.w('feel') + 0.35, 19, 0.85]]; // single grains that hit the glass: when, which, how hard
  const hit = jumps.reduce((sum, [at, , hard]) => sum + (t > at + 0.1 ? hard * Math.exp(-7 * (t - at - 0.1)) : 0), 0);
  const start = jumps.slice(1).reduce((sum, [at, , hard]) => { const d = t - at - 0.12; return sum + (d > 0 ? hard * (1 - Math.exp(-26 * d)) * Math.exp(-4.2 * d) : 0); }, 0); // and his hand springs up
  ctx.save();
  ctx.globalAlpha *= 0.92 * s2(heat) * (0.95 + 0.05 * Math.sin(t * 11));
  ctx.drawImage(warmWall(), -100, -100);
  ctx.restore();
  const [px, foot, h] = [1570, 1330 - 8 * start, 1130];
  personF(ctx, px, foot, h, { ...CAST.levine, t, arms: 'none', turn: -0.55 + 0.12 * start, nod: -0.1 - 0.2 * s2(heat) + 0.14 * start, l: 1, r: 0.2, shade: 0.6 - 0.15 * heat });
  armTo(ctx, [px, foot, h], CAST.levine, [1830, 850], { from: [104, -752], bend: -1, pose: 'rest', lamp, thick: 1.05 });
  ctx.drawImage(hisStove(), -100, HOB.y - 34);
  const tall = mix(0.7, 1.35, heat);
  for (let i = -5; i < 6; i++) part(ctx, even([[-13, 0, 1], [-10, -22 * tall], [0, (-44 - 9 * Math.sin(t * 13 + i * 2)) * tall], [10, -22 * tall], [13, 0, 1]], 40).map(([x, y]) => [HOB.x + i * 46 + x * (1 + 0.3 * heat), HOB.y + 6 + y]), matter(P.c3, P.c1, P.c5, '#ffffff'), [HOB.x, HOB.y + 60]);
  halo(ctx, HOB.x, HOB.y - 80, 520, P.amber, 0.25 + 0.5 * heat, { flat: 0.6 });
  const random = prng(27);
  const lid = [0, -1.5 * hit, 0.006 * Math.sin(t * 17) * heat + 0.022 * hit * Math.sin(t * 46)];
  skillet(ctx, HOB.x, HOB.y - 20, HOB.w, { flip: true, lamp: [HOB.x - 900, 100], hot: 0.4 + 0.6 * heat, lid, over: (c) => {
    for (let i = 0; i < 26; i++) {
      const x = -42 + i * 3.4;
      const leap = jumps.reduce((most, [at, which, hard]) => (i === which && t > at && t < at + 0.36 ? Math.max(most, hard * (t < at + 0.1 ? 1 - (1 - (t - at) / 0.1) ** 2 : 1 - ((t - at - 0.1) / 0.26) ** 2)) : most), 0);
      const restless = 2.4 * heat * heat * Math.abs(Math.sin(t * (9 + (i % 5)) + i)) * ((i % 3) / 2);
      kernel(c, x, -21.4 - 2 * random() - restless - (13.4 - 0.005 * x * x) * leap, 6.4, { angle: i * 1.3 + 5 * leap, lamp: [-300, -300], heat: 0.2 + 0.5 * heat });
    }
  } });
  if (hit > 0.05) halo(ctx, HOB.x, LIDTOP[1] + 30, 210, P.g1, 0.5 * hit, { flat: 0.5 });
  // the flat hand over the glass, and the warmth that rises to it and round it
  const hover = [HOB.x - 46 + 16 * start, LIDTOP[1] - mix(290, 158, s2(lin(0.05, 0.95, heat))) - 105 * start + 5 * osc(t, 1, 0, 2.4)];
  for (let i = 0; i < 11; i++) {
    const rise = (t * (0.42 + 0.03 * (i % 4)) + i * 0.37) % 1;
    const far = (i - 5) / 5;
    const x = HOB.x + 240 * far + 70 * far * rise;
    const y = LIDTOP[1] + 40 * far * far + 6 - 210 * rise;
    const bend = 13 * Math.sin(t * 3 + i);
    ctx.save();
    ctx.globalAlpha *= 0.75 * s2(heat) * Math.sin(Math.PI * rise);
    form(ctx, limb(spline([[x, y], [x + bend, y - 26], [x - bend, y - 56], [x + 0.6 * bend, y - 88]], 20), [2, 7, 2], 40), '#ffdf9c');
    ctx.restore();
  }
  armTo(ctx, [px, foot, h], CAST.levine, hover, { from: [-104, -752], bend: -1, long: [160, 150], hand: (c, x, y) => handS(c, x, y, 0.92, { who: armsOf(CAST.levine), pose: 'hover', angle: 0.02, flip: true, lamp, arm: 0 }), lamp, thick: 1.05 });
  steam(ctx, HOB.x + 250, LIDTOP[1] + 30, 260, t, { strength: 0.8 * heat, colour: '#ffe6cc' });
  const shown = s2(lin(s.w('Sergey') - 0.1, s.w('Sergey') + 0.25, t)) * (1 - lin(s.b - 0.5, s.b - 0.3, t));
  nameTag(ctx, 130, 300, 'SERGEY LEVINE', ['CO-FOUNDER, PHYSICAL INTELLIGENCE · 2026'], shown, { size: 104, color: '#2d1c46', bar: '#6a3578' });
}

// ── the ways between them ──
/** Four smooth threads each are woven into one strip of the plan. The plan slides in front of the wild rest and of you; both are still there behind it, as one sees when it falls */
export const threadsToPlan = (next) => ({
  k: 'fn', lead: 0.55, dur: 1.25,
  fn(ctx, u, before, after, t) {
    const reach = (i) => { const late = 0.02 + 0.075 * (5.5 - Math.abs(i - 4.5)); return mix(-150, W, s2(lin(late, late + 0.46, u))); }; // how far strip i has come across, the ones over you last
    if (reach(4) < W) before(ctx);
    const plan = pageOf((c) => thePlan(c, t, next.s, false)); // painted once and cut into strips, cutting while painting takes three times as long
    for (let i = -1; i < 11; i++) {
      const [top, long] = [Math.max(0, PLAN.y + i * PLAN.strip), reach(i)];
      const high = Math.min(H, PLAN.y + (i + 1) * PLAN.strip + 1) - top;
      const x = i % 2 ? 0 : W - long;
      if (long > 0 && high > 0) ctx.drawImage(plan, x, top, long, high, x, top, long, high);
    }
    for (let i = -1; i < 11; i++) { // the loose ends run ahead of the paper
      const long = reach(i);
      if (long <= -150 || long >= W) continue;
      const x = i % 2 ? long : W - long;
      for (let k = 0; k < 4; k++) { const y = PLAN.y + i * PLAN.strip + (k + 0.5) * ROW; strand(ctx, spline([[x, y], [x + (i % 2 ? 60 : -60), y], [x + (i % 2 ? 130 : -130), y + 12 * Math.sin(t * 20 + k)]], 12), 23, YARN[smoothColour(i * 4 + k + 2)]); }
    }
    theCrew(ctx, t, next.s, 1 - s2(lin(0.36, 1, u)));
  },
});
const ROD = (w) => even([[-0.5 * w, 0, 1], [-0.2 * w, -0.034 * w], [0.44 * w, -0.04 * w], [0.5 * w, 0], [0.44 * w, 0.04 * w], [-0.2 * w, 0.034 * w]], 80, 0.3);
/** The golden needle is the golden screw in the floor of the car */
const needleToScrew = through8((t, s) => { const [tip, y, long] = needleAt(t, s); return [tip + long / 2, y + 12, long / 2]; }, creptTo(0.05, [RATTLE[0], RATTLE[1] + 34, 52]), {
  m: [960, 540, 270], lead: 0.5, dur: 1.15,
  draw: (c, [x, y, r], v) => {
    const a = lin(0.02, 0.1, v) * (1 - lin(0.6, 0.68, v));
    if (a <= 0) return;
    c.save();
    c.globalAlpha *= a;
    const share = s2(lin(0.06, 0.4, v));
    halo(c, x, y, r * 1.5, P.g1, 0.45 * lin(0.4, 1, share));
    const turn = mix(-0.05, Math.PI / 2, share);
    const thick = mix(0.16, 1, s2(lin(0.12, 0.8, share))); // the thin needle swells into the screw
    if (share < 0.24) part(c, put(ROD(2 * r), [x, y], turn), YARN.gold, [x - 600, y - 800], { edge: 0.1 });
    c.globalAlpha *= lin(0.04, 0.2, share);
    c.translate(x, y);
    c.rotate(turn - Math.PI);
    c.scale(1, thick);
    screw(c, 0, 0, 2 * r, { turn: 2 * Math.PI * share, lamp: [600, 800] });
    c.restore();
  },
});
const roundOf = (r) => oval([0, 0], r, r, 0, 90);
/** A wheel rolls off, lies down and is a plate */
const wheelToDish = through8(creptTo(0.05, [AXLES[1], CAR.belly - 8, 92]), creptTo(0.05, DISH, DISH), {
  m: [1000, 550, 460], lead: 0.5, dur: 1.15, beyond: true, edge: roundOf,
  draw: (c, [x, y, r], v) => {
    if (v > 0.6) return; // from here on it is the plate of the new picture
    c.save();
    const wobble = Math.sin(Math.PI * lin(0.03, 0.36, v)); // once, while it lies down
    c.translate(x, y);
    c.rotate(0.4 * wobble);
    c.scale(1, 1 - 0.4 * wobble);
    const china = s2(lin(0.24, 0.5, v));
    if (china < 1) wheel(c, 0, 0, r, 6 * v, [LAMP[0] - AXLES[1], LAMP[1] - CAR.belly], china);
    else dish(c, 0, 0, r, 0);
    c.restore();
  },
});
/** The plate is the lid of the pan. The slip flies off in the steam */
const dishToLid = (next) => ({
  k: 'fn', lead: 0.5, dur: 1.2,
  fn(ctx, u, before, after, t, s) {
    const tilt = s2(lin(0.05, 0.72, u));
    const plate = creptTo(0.05, DISH, DISH)(t, s);
    const lid = creptTo(0.04, [LIDTOP[0], LIDTOP[1] + 36, LIDTOP[2]], WARM)(t, next.s);
    const at = [mix(plate[0], lid[0], tilt), mix(plate[1], lid[1], tilt)];
    const [rx, ry] = [mix(plate[2], lid[2], tilt), mix(plate[2], 50, tilt)];
    const open = s2(lin(0.06, 0.66, u));
    const leave = lin(0, 0.86, u) ** 1.5;
    const near = (draw) => { const k = plate[2] / DISH[2]; scaled(ctx, DISH[0] * (1 - k), DISH[1] * (1 - k), k, draw); };
    near((c) => { c.translate(0, -90 * open); teaTable(c, t); });
    if (open > 0) inside(ctx, (c) => { // the look goes down: the kitchen comes up from below the edge of the table
      const edge = mix(H + 160, -200, open);
      c.moveTo(-60, H + 460);
      c.lineTo(-60, edge + 60);
      c.quadraticCurveTo(at[0], edge - 160, W + 60, edge + 60);
      c.lineTo(W + 60, H + 460);
      c.closePath();
    }, (c) => after(c));
    const a = 1 - lin(0.72, 0.94, u);
    if (a > 0) {
      ctx.save();
      ctx.globalAlpha *= a;
      ctx.translate(...at);
      ctx.scale(1, ry / rx);
      dish(ctx, 0, 0, rx, 1 - tilt);
      ctx.restore();
    }
    if (leave < 1) near((c) => halves(c, t, s, leave));
    puffs(ctx, LIDTOP[0], LIDTOP[1], 260, (u - 0.4) * 1.2, { colour: '#ffe6cc', a: 0.5, long: 0.7, seed: 5 });
  },
});
/** The round glass of the lid turns towards us and is the window of the clip */
const lidToClip = {
  k: 'fn', lead: 0.5, dur: 1.1,
  fn(ctx, u, before, clip, t, s) {
    before(ctx);
    const go = q4(lin(0, 0.92, u));
    const lid = creptTo(0.04, [LIDTOP[0], LIDTOP[1] + 20, LIDTOP[2]], WARM)(t, s);
    const [x, y] = [mix(lid[0], W / 2, go), mix(lid[1], H / 2, go)];
    const rx = mix(lid[2], 1180, go);
    const ry = mix(52, 1180, s2(lin(0, 0.85, u)));
    const rim = 16 * (1 - lin(0.7, 1, u));
    const shown = lin(0, 0.16, u);
    ctx.save();
    ctx.globalAlpha *= shown;
    part(ctx, oval([x, y], rx + rim, ry + rim, 0, 90), TIN, [x - 900, y - 700], { edge: 0.02 });
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, 7);
    ctx.clip();
    const k = Math.max(Math.min(rx, Math.max(x, W - x)) / (W / 2), Math.min(ry, Math.max(y, H - y)) / (H / 2)); // it always fills the glass
    ctx.translate(x - (W / 2) * k, y - (H / 2) * k);
    ctx.scale(k, k);
    clip(ctx);
    ctx.restore();
  },
};

export default () => [
  { id: '8.24', draw: planAndLesson, out: needleToScrew },
  { id: '8.25', draw: creep(0.05, carShop), out: wheelToDish },
  { id: '8.26', draw: creep(0.05, cookie, DISH), out: dishToLid },
  { id: '8.27', draw: creep(0.04, hisHand, WARM), out: lidToClip },
];
