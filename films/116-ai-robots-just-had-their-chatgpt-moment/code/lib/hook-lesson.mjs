// The robot in front of the old television: he watches people make coffee. The golden bow of a hand runs out of the screen into his arm.
import { art, clamp, even, form, H, halo, limb, lin, memo, mix, orb, P, pixels, plate, prng, rgba, sh, spline, W } from '../../../../bausatz/index.mjs';
import { flame } from './hook-stove.mjs';
import { palmOf, handS, SHELL } from './hands.mjs';
import { CHINA, cup, GOLD, IRON, steam, tv, TV_SCREEN } from './kitchen.mjs';
import { capsule, elbow, matter, oval, part, plank, put } from './matter.mjs';
import { FOREARM, robotS, UPPER_ARM } from './robot.mjs';
import { trail } from './things.mjs';

/** Places in the room: the television, the middle of its screen and how wide a 16:9 picture is on it, the cup, the table, the robot */
export const LESSON = { tv: [560, 806, 820], screen: { x: 478, y: 400, w: 744 }, cup: [1062, 748], table: [846, 1262, 748], robot: [1338, 962, 700], floor: 930 };
const UNIT = LESSON.tv[2] / 100;
/**
 * The golden line that runs into his arm. tail 0..1 = how far its end has come on the way to the shoulder, to 0..1 = how far its tip has come to the hand, both at an even pace.
 * We look at it from very near, where the many strokes of trail() show as rings, so its glow is made of grainy lights
 */
function armLight(ctx, points, tail, to) {
  const line = spline(points, 160);
  const far = [0];
  for (let i = 1; i < line.length; i++) far.push(far[i - 1] + Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]));
  const shoulder = points.at(-3);
  const near = line.map(([x, y]) => Math.hypot(x - shoulder[0], y - shoulder[1]));
  const from = (tail * far[near.indexOf(Math.min(...near))]) / far.at(-1);
  if (to <= from) return;
  const at = (share) => { const way = clamp(share) * far.at(-1); const i = Math.max(1, far.findIndex((f) => f >= way)); const rest = (way - far[i - 1]) / (far[i] - far[i - 1] || 1); return [mix(line[i - 1][0], line[i][0], rest), mix(line[i - 1][1], line[i][1], rest)]; };
  const piece = Array.from({ length: 49 }, (_, i) => at(mix(from, to, i / 48)));
  const lights = Math.max(2, Math.round(40 * (to - from)));
  for (let i = 0; i <= lights; i++) halo(ctx, ...at(mix(from, to, i / lights)), 62, P.g3, 0.3, { grain: 0.5 });
  form(ctx, limb(piece, [2, 6, 7.5, 7.5, 6.3], 90), P.g1);
}
/** A place on the screen (62 × 47) in the picture */
export const onScreen = ([x, y]) => [LESSON.tv[0] + (TV_SCREEN.x + x) * UNIT, LESSON.tv[1] + (TV_SCREEN.y + y) * UNIT];
const GLOW = [820, 420];
const PLUSH = matter('#5a3f7a', '#ffc58c', '#1d1850', '#ffe6b0');
const WOOD = matter('#6a4367', '#ffc987', '#281d50', '#ffe9bd');
const room = () => art('lesson room', W + 300, H + 300, (c) => {
  c.translate(150, 150);
  c.drawImage(plate(W + 300, H + 300, (x, y) => clamp(1.02 - Math.hypot((x - 150 - 620) / 1500, (y - 150 - 420) / 900)), [[0, '#070b2c'], [0.35, '#141a54'], [0.65, '#33297a'], [0.88, '#7a4a7c'], [1, '#c07a6a']], { grain: 0.26 }), -150, -150);
  for (let x = -120; x < 2100; x += 92) form(c, plank(x, -150, 34, LESSON.floor + 110), rgba('#0a0e38', 0.2)); // striped wallpaper
  part(c, plank(-150, 868, 2300, 34), WOOD, GLOW, { s: 0.5, edge: 0.1 });
  form(c, plank(-150, 900, 2300, 400), '#12143f', sh(700, 890, 700, 1130, '#6a4270', 0.6));
  // a window with the night on the right
  part(c, plank(1580, 96, 260, 380, 4), WOOD, GLOW, { s: 0.6, edge: 0.05 });
  form(c, plank(1600, 116, 220, 340), '#0a1040', orb(1780, 170, 200, '#2c3f96', 0.6));
  form(c, oval([1760, 190], 30), '#dfe6ff');
  form(c, plank(1704, 116, 12, 340), '#3a2a5c');
  form(c, plank(1600, 280, 220, 12), '#3a2a5c');
  // a low cabinet for the television
  form(c, [[60, 940], [1050, 940], [1180, 972], [20, 972]], rgba('#050822', 0.55));
  part(c, plank(90, 806, 940, 126, 6), WOOD, [560, 500], { edge: 0.05 });
  for (const x of [330, 640]) form(c, plank(x, 822, 4, 96), '#281d50');
  for (const x of [210, 480, 860]) part(c, oval([x, 862], 9), GOLD, GLOW);
});
const CHAIR = [1400, 954];
const chairBack = (c) => {
  const [x, y] = CHAIR;
  form(c, [[x - 190, y], [x + 190, y], [x + 420, y + 34], [x - 60, y + 34]], rgba('#050822', 0.6));
  part(c, even([[x + 40, y - 40, 1], [x + 50, y - 330], [x + 84, y - 480], [x + 150, y - 496], [x + 196, y - 440], [x + 190, y - 200], [x + 170, y - 30, 1]], 90), PLUSH, GLOW, { edge: 0.06 });
  part(c, plank(x - 190, y - 236, 330, 90, 30), PLUSH, GLOW, { edge: 0.06 });
};
const chairFront = (c) => {
  const [x, y] = CHAIR;
  part(c, plank(x - 186, y - 168, 356, 138, 16), PLUSH, GLOW, { edge: 0.05, wrap: 0.36 });
  part(c, plank(x - 96, y - 262, 262, 54, 27), PLUSH, GLOW, { edge: 0.14 });
  part(c, plank(x - 60, y - 216, 214, 130, 10), { ...PLUSH, ground: '#4c356c' }, GLOW, { edge: 0.03 });
  for (const dx of [-160, 130]) part(c, plank(x + dx, y - 32, 22, 34, 3), IRON, GLOW);
};
const TIN = matter('#b9a6c8', '#fff0cf', '#4a3f7c', '#ffffff');
/** The coffee pot with its long spout to the left. x, y = the middle of its handle, w = width of its body in px, tip = tilted in radians (−.7 pours). Returns where the coffee leaves the spout */
export function pot(ctx, x, y, w, { tip = 0, lamp = GLOW, light = TIN } = {}) {
  const k = w / 100;
  const at = (points) => put(points.map(([px, py]) => [(px - 74) * k, (py + 4) * k]), [x, y], tip);
  part(ctx, at(limb(spline([[-34, 26], [-62, 12], [-78, -26], [-98, -40]], 20), [13, 9, 6.5, 6], 40)), light, lamp, { edge: 0.14 });
  part(ctx, at(limb(spline([[42, -30], [74, -30], [80, 6], [44, 26]], 20), [7, 7, 7, 7], 40)), IRON, lamp, { edge: 0.14 });
  part(ctx, at(even([[-36, -42, 1], [36, -42, 1], [48, 46, 1], [-48, 46, 1]], 60)), light, lamp, { edge: 0.06 });
  part(ctx, at(even([[-38, -42, 1], [-20, -56], [20, -56], [38, -42, 1]], 40)), light, lamp, { edge: 0.1 });
  part(ctx, at(oval([0, -62], 8)), GOLD, lamp);
  return at([[-99, -42]])[0];
}
const COFFEE = '#6a3a2c';
/** Coffee falls from one spot to another height, a little bow at the top */
const stream = (ctx, [x, y], bottom, w, on, side = -1) => {
  if (on <= 0) return x;
  const end = [x + side * w * 2.2, mix(y, bottom, clamp(on))];
  form(ctx, limb(spline([[x, y], [x + side * w * 1.7, y + w * 1.6], [end[0], mix(y, end[1], 0.5)], end], 24), [w * 0.42, w * 0.5, w * 0.42, w * 0.4], 40), COFFEE, sh(x + w, 0, x - w, 0, '#e0a060', 0.7));
  return end[0];
};

// ── what is on: every programme in units of the screen, 62 × 47 ──
const DEEP = palmOf('#865843', '#ffd598', '#402829', matter('#2f7a80', '#ffe2b0', '#123048', '#fff0cf'));
const FAIR = palmOf('#d9a67e', '#ffe6c4', '#7a4a48', matter('#8a4f8a', '#ffd9c0', '#3a2058', '#fff0e0'));
const TAN = palmOf('#b67d57', '#f8ca97', '#68402f', matter('#4a5a8e', '#e4ecff', '#222c5c', '#ffffff'));
const SPOT = [54, -16];
const stageOf = (c, from, to) => {
  form(c, plank(-4, -4, 72, 56), from, orb(34, 14, 40, to, 0.9));
  part(c, plank(-4, 40, 72, 14), WOOD, SPOT, { edge: 0.12 });
};
const PROGRAMMES = {
  filter(c, t) {
    stageOf(c, '#7a4a7c', '#ffcf94');
    part(c, even([[20, 41, 1], [18, 32], [24, 26, 1], [36, 26, 1], [42, 32], [40, 41, 1]], 50), matter('#b9c6ee', '#ffffff', '#6a6ab4', '#ffffff'), SPOT, { edge: 0.08 });
    form(c, even([[20.6, 40.6, 1], [19.4, 35, 1], [40.6, 35, 1], [39.4, 40.6, 1]], 30), COFFEE);
    part(c, [[17, 14], [43, 14], [33, 26], [27, 26]], CHINA, SPOT, { edge: 0.08 });
    stream(c, [30, 26], 36, 1, 1, 0);
    const sway = 1.6 * Math.sin(t * 3);
    const tip = pot(c, 54 + sway, 5, 15, { tip: -0.16, lamp: SPOT });
    stream(c, tip, 15, 1.1, 1);
    handS(c, 64 + sway, 3, 0.115, { who: DEEP, pose: 'closed', flip: true, angle: 0.1, lamp: SPOT, arm: 120 });
  },
  moka(c, t) {
    stageOf(c, '#3a4a9c', '#d9c0e8');
    flame(c, 27, 40, 14, 5, t);
    const at = (points) => put(points, [27, 24], 0.02 * Math.sin(t * 20));
    part(c, at([[-8, 0], [8, 0], [11, 14], [-11, 14]]), TIN, SPOT, { edge: 0.1 });
    part(c, at([[-8, 0], [-11, -15], [-14, -15], [11, -15], [8, 0]]), TIN, SPOT, { edge: 0.1 });
    part(c, at(plank(-9, -1.4, 18, 2.8, 1)), IRON, SPOT);
    part(c, at([[-12, -15], [0, -20], [11, -15]]), TIN, SPOT);
    part(c, at(limb([[10, -12], [20, -12], [20, 2]], [1.8, 1.8, 1.8], 20)), IRON, SPOT);
    steam(c, 14, 8, 15, t, { colour: '#ffffff' });
    handS(c, 61, 17, 0.12, { who: FAIR, pose: 'closed', flip: true, angle: 0.12, lamp: SPOT, arm: 120 });
  },
  spoon(c, t) {
    stageOf(c, '#2f6a72', '#ffe0a8');
    const turn = t * 5;
    form(c, plank(20, 12, 22, 29, 2), rgba('#e8f0ff', 0.35));
    part(c, plank(21.5, 19, 19, 20.5, 1.5), matter('#7a4636', '#d99a62', '#3a1f30', '#ffe0b0'), SPOT, { edge: 0.06 });
    form(c, oval([31, 19], 9.5, 1.7), '#c98a58');
    const [x, y] = [31 + 6 * Math.cos(turn), 34 + 1.2 * Math.sin(turn)];
    part(c, capsule([x, y], [38 + 1.6 * Math.cos(turn), 6], 0.7, 0.9), GOLD, SPOT, { edge: 0.2 });
    part(c, oval([x, y], 2, 3), GOLD, SPOT);
    form(c, plank(23, 14, 2, 24, 1), rgba('#ffffff', 0.5));
    handS(c, 49 + 1.6 * Math.cos(turn), 1.5, 0.12, { who: TAN, pose: 'pinch', flip: true, angle: -0.5, lamp: SPOT, arm: 120 });
  },
};
/** The bow the hand draws in the last programme: lift, over, pour. share 0..1 → place of the hand on the screen */
const BOW = spline([[56, 32], [55, 18], [49, 8], [41, 11]], 40);
const alongBow = (share) => { const at = clamp(share) * (BOW.length - 1); const i = Math.min(BOW.length - 2, Math.floor(at)); return [0, 1].map((k) => mix(BOW[i][k], BOW[i + 1][k], at - i)); };
function pouring(c, t, [share, golden = 1]) {
  stageOf(c, '#6a4a7c', '#ffd9a0');
  cup(c, 16, 41, 15, { lamp: SPOT, coffee: 0.86 });
  steam(c, 16, 27, 14, t, { strength: 0.6 * clamp(share * 3 - 2) });
  const [x, y] = alongBow(share);
  const tip = pot(c, x, y, 14, { tip: -0.5 * clamp(share * 3 - 2), lamp: SPOT });
  stream(c, tip, 30, 1.2, clamp(share * 8 - 7));
  trail(c, BOW, { from: 0, to: share, w: 1.6, alpha: 0.9 * golden });
  handS(c, x + 10, y - 1.5, 0.12, { who: DEEP, pose: 'closed', flip: true, angle: 0.1, lamp: SPOT, arm: 120 });
}
/** Snow in coarse flakes, so that it is still snow when the whole room is in the picture. Always equally bright */
const flakes = (frame) => {
  const values = memo(`lesson snow values ${frame}`, () => { const random = prng(7919 * (frame + 3)); return Array.from({ length: 93 * 70 }, random); });
  return pixels(`lesson snow ${frame}`, 93, 70, (x, y) => {
    const value = values[Math.min(69, Math.floor(y)) * 93 + Math.min(92, Math.floor(x))];
    const bright = value > 0.72 ? 190 : value > 0.4 ? 104 : 40;
    return [bright * 0.86, bright * 0.88, bright * 1.1 + 14, 1];
  });
};
function flurry(c, t, strong) {
  if (strong <= 0) return;
  c.save();
  c.globalAlpha *= strong;
  c.imageSmoothingEnabled = false;
  const step = Math.floor(t * 3); // one snow melts into the next, so that it does not flicker
  c.drawImage(flakes(step % 6), -2, -2, 66, 51);
  c.globalAlpha *= t * 3 - step;
  c.drawImage(flakes((step + 1) % 6), -2, -2, 66, 51);
  c.restore();
  form(c, plank(-4, ((t * 21) % 70) - 12, 72, 9), rgba('#0a0d30', 0.45 * strong));
}
/**
 * The whole room. programme = [a, b, share]: b rolls in over a (names: filter | moka | spoon, or a function(ctx in units of the screen)) · bow null | [share 0..1 of its bow, how golden] = the last programme instead: the hand pours
 * snow 0..1 · on 0..1 = the screen is lit · line [tail, to] = the golden line between the screen and his arm: tail 0..1 = its end, 1 = at the shoulder, to 0..1 = its tip, 1 = at the hand · reach 0..1 = his hand on the bow with the pot, tip 0..1 = he tilts it, flow 0..1 = coffee falls
 * miss = px he is off to the left of the cup · spilt 0..1 = the puddle · full 0..1 = coffee in the cup · nod = his head · who
 */
export function lesson(ctx, t, { programme = null, bow = null, snow = 0, on = 1, line = null, reach = 0, tip = 0, flow = 0, miss = 0, spilt = 0, full = 0, nod = 0, eye = 1, who = SHELL.flame } = {}) {
  ctx.drawImage(room(), -150, -150);
  halo(ctx, 640, 420, 760, P.g3, 0.34 * on * (1 - 0.25 * snow), { grain: 0.4 });
  const show = (name) => (c) => { if (typeof name === 'function') name(c); else PROGRAMMES[name](c, t); };
  tv(ctx, ...LESSON.tv, {
    on, lamp: [1000, 100], screen: (c) => {
      if (snow > 0.98) { flurry(c, t, 1); return; }
      if (bow !== null) pouring(c, t, bow);
      flurry(c, t, snow);
      if (bow !== null || !programme) return;
      const [a, b, share] = programme;
      if (share < 1) { c.save(); c.translate(0, -50 * share); show(a)(c); c.restore(); }
      if (share > 0) { c.save(); c.translate(0, 50 * (1 - share)); show(b)(c); c.restore(); }
      if (share > 0 && share < 1) form(c, plank(-4, 50 * (1 - share) - 2, 72, 4), '#0a0d30');
      flurry(c, t, snow);
    },
  });
  chairBack(ctx);
  // the little table with the cup
  const [left, right, top] = LESSON.table;
  for (const x of [left + 40, right - 62]) part(ctx, plank(x, top, 16, 200, 3), IRON, GLOW);
  const [cx, cy] = LESSON.cup;
  const [X, Y, h] = LESSON.robot;
  const size = h / 1000;
  // the hand goes along the same bow as the hand on the screen, four times as large
  const [bx, by] = alongBow(reach);
  const aim = reach * (1 - miss / 96); // done right, the spout stands over the middle of the cup
  const hand = [cx + 130 + (bx - 41) * 4.8 - miss + 74 * aim, 604 + (by - 11) * 4.6 - 46 * aim - 0.42 * miss];
  const back = tip * -0.5;
  // the light of the coffee and the pot behind his fingers
  part(ctx, plank(left, top, right - left, 18, 5), WOOD, GLOW, { edge: 0.24 });
  if (spilt > 0) {
    const x = cx - 158; // where the stream lands, well beside the cup
    form(ctx, oval([x, top + 3], 57 * spilt ** 0.5, 9), COFFEE, sh(x - 55, 0, x + 55, 0, '#c98a58', 0.6));
    const runs = lin(0.3, 0.46, spilt); // over the edge of the table, drop by drop longer
    for (const [dx, long, w] of [[-28, 120, 7], [-42, 70, 5]]) if (runs > 0) form(ctx, limb([[x + dx, top + 4], [x + dx - 2, top + 5 + 15 * runs + long * (spilt - 0.3)], [x + dx, top + 6 + 28 * runs + long * 1.3 * (spilt - 0.3)]], [w * 0.8, w * 0.6, w * (0.6 + 0.4 * runs)], 20), COFFEE);
  }
  cup(ctx, cx, cy + 1, 86, { lamp: GLOW, coffee: full, eye: 0.24 });
  steam(ctx, cx, cy - 74, 120, t, { strength: 0.8 * clamp(full * 3 - 1.4), colour: '#ffe9c8' });
  const spout = pot(ctx, ...hand, 104, { tip: back });
  if (flow > 0) {
    const wet = stream(ctx, spout, miss > 40 ? top + 3 : cy - 66, 9, flow);
    if (flow >= 1 && miss > 40) for (let i = 0; i < 7; i++) { const life = (t * 2.6 + i * 0.37) % 1; form(ctx, oval([wet + (i - 3) * 13 * life, top - 60 * life * (1 - life) * 2], 3.4 * (1 - life)), COFFEE); }
  }
  const spots = robotS(ctx, X, Y, h, {
    who, flip: true, sit: 1, lamp: GLOW, nod: 0.06 + nod, eye,
    near: { to: [(X - hand[0] - 26) / size, (hand[1] - 2 - Y) / size - 178], pose: 'closed', bend: -1, angle: -0.06 },
    far: { to: [196, -500], pose: 'rest', bend: -1 },
  });
  chairFront(ctx);
  if (line) {
    const [sx, sy] = onScreen(alongBow(1));
    const path = [...BOW.filter((_, i) => i % 5 === 0).map(onScreen), [sx, sy], [sx + 160, sy - 130], [900, 290], [1090, 400], [spots.shoulder[0] - 40, spots.shoulder[1] - 24], spots.shoulder, elbow(spots.shoulder, [hand[0] + 26, hand[1] - 2], UPPER_ARM * size, FOREARM * size), spots.hand]; // under his chin into the shoulder and down the arm
    armLight(ctx, path, ...line);
  }
  return { ...spots, hand, spout };
}
