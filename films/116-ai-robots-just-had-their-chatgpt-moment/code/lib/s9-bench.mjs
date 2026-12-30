// 9.10 and 9.11: the man who frees a gripper from parcel tape. His bench lies on the forks of his old forklift, and he sits on its seat.
import { clamp, form, halo, limb, lin, mix, osc, personS, q4, rgba, s2, sh, spline, trace, W } from '../../../../bausatz/index.mjs';
import { came, cone, graded, kept, lay, STEELS } from './s9.mjs';
import { armTo } from './s6.mjs';
import { blend, CAST, coil, coilOut, handS, matter, oval, part, plank, put, SHELL, towards } from './signs.mjs';

const BENCH = 668; // height of the board
const GRIP = [1150, BENCH - 128]; // where the gripper's wrist is held
const LIGHT = [1130, 220];
const PAINT = matter('#96604c', '#ffcf8c', '#3a2450', '#fff0c8');
const RUBBER = matter('#1b1d48', '#6a6396', '#090a28', '#ffd9a8');
const KNOB = matter('#c98a5a', '#ffe0a0', '#5c3450');

// ── the forklift from the side: it looks to the left, its forks reach under the board ──
function forklift(c) {
  form(c, oval([1590, 944], 360, 20), rgba('#080c30', 0.6));
  // the mast with its chain, the carriage, the forks
  part(c, plank(1352, 150, 26, 780, 4), PAINT, LIGHT, { edge: 0.2 });
  part(c, plank(1392, 176, 20, 754, 4), PAINT, LIGHT, { edge: 0.12 });
  for (let y = 176; y < 610; y += 22) form(c, plank(1380, y, 10, 14, 4), '#8a7ab0', sh(1378, y, 1392, y, '#ffe0b0', 0.6));
  part(c, plank(1344, 150, 76, 26, 6), PAINT, LIGHT, { edge: 0.1 });
  part(c, plank(1326, BENCH - 74, 28, 170, 5), STEELS, LIGHT, { edge: 0.2 });
  for (const y of [BENCH - 60, BENCH + 58]) part(c, plank(1334, y, 74, 26, 5), STEELS, LIGHT, { edge: 0.12 });
  part(c, [[1336, BENCH + 26], [1336, BENCH + 54], [900, BENCH + 44], [900, BENCH + 34]], STEELS, LIGHT, { edge: 0.18 });
  // the guard over the driver's place
  part(c, limb([[1462, 742], [1500, 352]], [10, 10]), PAINT, LIGHT, { edge: 0.12 });
  part(c, limb([[1812, 640], [1778, 352]], [10, 10]), PAINT, LIGHT, { edge: 0.12 });
  part(c, plank(1470, 326, 340, 30, 12), PAINT, LIGHT, { edge: 0.2 });
  for (let i = 0; i < 6; i++) form(c, plank(1496 + i * 52, 333, 26, 14, 5), '#2a1f50');
  // its body: the low step in the middle, the heavy counterweight behind
  const body = [[1408, 900], [1408, 772], [1440, 736], [1512, 730], [1530, 812], [1588, 812], [1606, 668], [1626, 648], [1818, 640], [1872, 664], [1892, 720], [1894, 880], [1876, 904]];
  part(c, body, PAINT, LIGHT, { edge: 0.05 });
  form(c, plank(1640, 700, 200, 10, 4), rgba('#2a1f50', 0.7));
  for (let i = 0; i < 4; i++) form(c, plank(1690 + i * 38, 740, 20, 70, 8), rgba('#2a1f50', 0.7));
  // here the seat was: a clean patch and four bolts
  form(c, [[1636, 648], [1776, 642], [1776, 652], [1636, 658]], '#ffe2a8');
  for (const x of [1648, 1686, 1728, 1764]) part(c, plank(x - 6, 626, 12, 24, 3), STEELS, LIGHT, { edge: 0.2 });
  // the wheel he turned for years
  part(c, limb([[1492, 736], [1552, 610]], [9, 8]), STEELS, LIGHT, { edge: 0.2 });
  c.save();
  c.lineCap = 'round';
  for (const [w, tint] of [[20, '#141440'], [11, '#8a78ac']]) {
    c.lineWidth = w;
    c.strokeStyle = tint;
    c.beginPath();
    c.ellipse(1560, 600, 74, 20, 0.44, 0, 7);
    c.stroke();
  }
  c.restore();
  part(c, limb([[1580, 604], [1572, 570]], [5, 5]), STEELS, LIGHT);
  part(c, oval([1571, 564], 11), KNOB, LIGHT, { edge: 0.2 });
  for (const [x, r] of [[1476, 66], [1806, 58]]) {
    part(c, oval([x, 936 - r], r), RUBBER, LIGHT, { edge: 0.1 });
    part(c, oval([x, 936 - r], r * 0.46), PAINT, LIGHT, { edge: 0.12 });
  }
}
const corner = () => kept('workshop', (c) => {
  graded(c, (x, y) => 0.12 + 0.66 * Math.exp(-((Math.hypot((x - 1130) / 1.25, y - 440) / 520) ** 1.7)), [[0, '#0b1038'], [0.35, '#2a2560'], [0.65, '#7a4a66'], [0.88, '#d8946a'], [1, '#ffd79a']]);
  graded(c, (x, y) => 0.1 + 0.55 * Math.exp(-(((x - 1080) / 620) ** 2) - ((y - 980) / 90) ** 2), [[0, '#080c30'], [0.5, '#4a3260'], [1, '#d8946a']], { from: 936 });
  form(c, plank(-100, 926, W + 200, 14), '#1a1a4a');
  // three more grippers wait on the wall for their turn
  part(c, plank(70, 236, 470, 26, 5), PAINT, LIGHT, { edge: 0.12 });
  [['rest', 0.04], ['cup', -0.05], ['closed', 0.02]].forEach(([pose, lean], i) => {
    const x = 148 + i * 156;
    part(c, limb([[x, 252], [x, 296]], [6, 6]), STEELS, LIGHT);
    form(c, put(plank(-22, 0, 60, 230, 26), [x + 14, 322], lean), rgba('#0b1038', 0.35));
    handS(c, x, 356, 0.94, { who: SHELL.hall, pose, angle: Math.PI / 2 + lean, lamp: LIGHT, arm: 56, armR: [30, 32], light: { shade: 1.1 } });
  });
  forklift(c);
  form(c, plank(880, BENCH + 24, 450, 14), rgba('#0b0d30', 0.6));
  part(c, plank(872, BENCH, 462, 27, 4), matter('#9a6248', '#ffd293', '#44264c', '#fff0c4'), LIGHT, { edge: 0.12 });
  for (const [x, w, h, tint] of [[1252, 40, 58, '#8a5a86'], [1298, 30, 80, '#4a4a8c']]) part(c, plank(x, BENCH - h, w, h, 5), matter(tint, '#ffe0a8', '#241c52', '#fff4d0'), LIGHT);
  part(c, plank(GRIP[0] - 62, BENCH - 74, 124, 74, 8), STEELS, LIGHT, { edge: 0.12 });
  part(c, plank(GRIP[0] - 78, BENCH - 46, 156, 22, 8), STEELS, LIGHT, { edge: 0.12 });
  // the lamp, clamped to the mast
  part(c, limb([[1360, 196], [1330, 96], [1230, 40], [1140, 96]], [9, 9]), STEELS, [1130, 700]);
  part(c, [[1096, 92], [1184, 92], [1236, 178], [1044, 178]], matter('#3a4a94', '#8fa0f0', '#131a4c', '#ffe9b8'), [900, -200], { edge: 0.1 });
  form(c, oval([1140, 178], 95, 13), '#fff6d8');
  cone(c, [1140, 182, 92], [1130, BENCH, 270], { colour: '#ffdf9c', a: 0.42 });
});
/** The driver's seat of the forklift, bolted to the floor on its spring. Its middle is x */
function driverSeat(ctx, x) {
  form(ctx, oval([x, 940], 170, 15), rgba('#080c30', 0.6));
  part(ctx, plank(x - 96, 912, 200, 24, 6), STEELS, LIGHT, { edge: 0.12 });
  coil(ctx, [x + 4, 910], [x + 4, 806], 46, { turns: 4, wire: 13, light: STEELS, lamp: LIGHT });
  part(ctx, plank(x - 90, 790, 190, 22, 6), PAINT, LIGHT);
  part(ctx, put(plank(-118, -30, 236, 60, 26), [x + 4, 768], -0.03), RUBBER, LIGHT, { edge: 0.12 });
  part(ctx, limb([[x - 104, 760], [x - 142, 640], [x - 156, 500]], [30, 38, 30]), RUBBER, LIGHT, { edge: 0.12 });
  for (let i = 0; i < 3; i++) form(ctx, limb([[x - 100 - i * 13 + 8, 716 - i * 74], [x - 150 - i * 11, 724 - i * 74]], [2.5, 2.5]), '#6a6396');
  part(ctx, limb([[x - 96, 668], [x - 20, 656], [x + 16, 664]], [12, 12]), PAINT, LIGHT); // arm rest with the hydraulic levers
  for (let i = 0; i < 3; i++) {
    part(ctx, limb([[x - 26 + i * 18, 656], [x - 20 + i * 18, 612]], [3.5, 3.5]), STEELS, LIGHT);
    part(ctx, oval([x - 20 + i * 18, 606], 9), KNOB, LIGHT, { edge: 0.2 });
  }
}

// ── the gripper and its tape ──
const MAN = [798, 948, 800];
const freedAt = (s) => s.w('jammed') + 0.06;
/** The gripper in its vice. open 0..1 */
function gripper(ctx, open, jolt = 0) {
  handS(ctx, GRIP[0] + 3 * jolt, GRIP[1], 1.06, { who: SHELL.hall, pose: blend('closed', 'reach', open), angle: -Math.PI / 2 + 0.05 * jolt, lamp: LIGHT, arm: 70, armR: [34, 36], light: { shade: 0.8 } });
}
const FILM = '#c4823e'; // brown parcel tape: one can see through it, and it shines
/** One piece of tape along a line of points. wide = half its width at both ends and in the middle, torn = its last end is torn off */
function tape(ctx, points, wide, { a = 0.8, torn = false } = {}) {
  const line = spline(points, 30);
  const n = line.length - 1;
  const across = line.map((p, i) => {
    const [q, r] = [line[Math.max(0, i - 1)], line[Math.min(n, i + 1)]];
    const long = Math.hypot(r[0] - q[0], r[1] - q[1]) || 1;
    const u = i / n;
    const w = mix(mix(wide[0], wide[1], s2(Math.min(1, 2 * u))), wide[2], s2(Math.max(0, 2 * u - 1)));
    return [(-(r[1] - q[1]) / long) * w, ((r[0] - q[0]) / long) * w];
  });
  const edge = (side) => line.map(([x, y], i) => [x + side * across[i][0], y + side * across[i][1]]);
  const [one, other] = [edge(1), edge(-1)];
  const end = torn ? Array.from({ length: 7 }, (_, i) => { const u = (i + 0.5) / 7; const p = [mix(one[n][0], other[n][0], u), mix(one[n][1], other[n][1], u)]; return towards(p, Math.atan2(line[n][1] - line[n - 1][1], line[n][0] - line[n - 1][0]), i % 2 ? 7 : -3); }) : [];
  const outline = [...one, ...end, ...other.reverse()];
  form(ctx, outline, rgba(FILM, a), sh(...line[0], ...line[n], '#ffe0a0', 0.35));
  ctx.save();
  ctx.lineCap = 'round';
  for (const [side, w, tint] of [[1, 2, '#6a3c3a'], [-1, 2, '#ffeec0'], [-0.35, 4.5, '#fff3cf']]) { // both edges and the streak of light on it
    ctx.strokeStyle = rgba(tint, side === -0.35 ? 0.6 : 0.8);
    ctx.lineWidth = w;
    ctx.beginPath();
    trace(ctx, line.map(([x, y], i) => [x + side * across[i][0], y + side * across[i][1]]), false);
    ctx.stroke();
  }
  ctx.restore();
}
/** The turns of tape round the closed fingers: height over the wrist and slant, the last one comes off first */
const TURNS = [[-66, 0.16], [-94, -0.2], [-120, 0.12]];
const [LEFT, RIGHT] = [-46, 62]; // how far the closed fingers reach to both sides of the wrist
const turnAt = (i, u) => [GRIP[0] + mix(LEFT, RIGHT, u), GRIP[1] + TURNS[i][0] + TURNS[i][1] * 108 * (u - 0.5) + 12 * Math.sin(Math.PI * u)];
/** Where the tape leaves the fingers while `held` of it (1..0) still sticks. It goes to and fro, so every turn begins where the last one has ended */
const leaves = (held) => {
  const i = clamp(Math.ceil(held * 3) - 1, 0, 2);
  const share = clamp(held * 3 - i);
  return turnAt(i, i % 2 ? share : 1 - share);
};
function tapeRound(ctx, held) {
  TURNS.forEach((_, i) => {
    const share = clamp(held * 3 - i);
    if (share < 0.04) return;
    const [from, to] = i % 2 ? [0, share] : [1 - share, 1];
    tape(ctx, [0, 0.33, 0.66, 1].map((u) => turnAt(i, mix(from, to, u))), [13, 14, 13]);
  });
}

function workshop(ctx, t, s) {
  const free = freedAt(s);
  const drive = s.w('drive');
  const back = q4(lin(drive - 0.55, drive + 1.0, t));
  const zoom = mix(1.92, 1.0, back) * (1 + 0.025 * lin(s.a - 0.6, drive - 0.4, t) * (1 - back));
  const focus = [mix(1085, 960, back), mix(520, 540, back)];
  ctx.save();
  ctx.translate(960, 540);
  ctx.scale(zoom, zoom);
  ctx.translate(-focus[0], -focus[1]);
  lay(ctx, corner());
  halo(ctx, 1140, 190, 210 + 5 * osc(t, 2), '#ffe2a4', 0.5);
  // he pulls three times, every pull takes off one turn, then it is free
  const start = s.w('fixes') - 0.35;
  const pull = lin(start, free, t);
  const tug = pull < 1 ? 0.5 - 0.5 * Math.cos(2 * Math.PI * pull * 3) : 0;
  const held = pull < 1 ? 1 - Math.floor(pull * 3) / 3 - (1 / 3) * s2(lin(0.3, 1, (pull * 3) % 1)) : 0;
  const off = came(t, free, 0.35);
  const open = clamp(0.06 * tug + (t > free ? coilOut(t, free, { freq: 2.4, damp: 5 }) : 0));
  const grip = [mix(GRIP[0] - 118 - 62 * tug - 34 * pull, GRIP[0] - 176, off), mix(GRIP[1] - 128 - 30 * tug, GRIP[1] + 22, off) + 4 * osc(t, 1)];
  const lean = 0.05 + 0.05 * tug - 0.09 * off;
  const man = { ...CAST.benchMan, t, sit: 1, arms: 'none', bow: 0.16 - lean, nod: mix(-0.35, -0.12, off), turn: 1, l: 0.2, r: 1, shade: 0.7, front: 0.6 };
  driverSeat(ctx, MAN[0] - 24);
  armTo(ctx, MAN, CAST.benchMan, [GRIP[0] - 70, GRIP[1] + 34], { from: [16, -524], bend: -1, pose: 'cup', lamp: LIGHT, dim: 0.35 });
  personS(ctx, ...MAN, man);
  gripper(ctx, open, t > free ? Math.exp(-5 * (t - free)) * Math.sin(22 * (t - free)) : 0.7 * tug);
  // the spring that belongs into it can only move when it is free
  if (t > free) coil(ctx, [GRIP[0] + 2, GRIP[1] - 30], [GRIP[0] + 4, GRIP[1] - 46 - 52 * open], 23, { turns: 4, wire: 8, lamp: LIGHT });
  else coil(ctx, [GRIP[0] + 2, GRIP[1] - 28], [GRIP[0] + 2, GRIP[1] - 48], 23, { turns: 4, wire: 6, lamp: LIGHT });
  tapeRound(ctx, held);
  // the tape between the gripper and his hand: it is stretched thin, and then it hangs from his hand
  const pinched = [grip[0] + mix(mix(48, 20, tug), 26, off), grip[1] + mix(mix(-38, -54, tug), 6, off)]; // between thumb and finger
  const root = leaves(held);
  const loose = [grip[0] - 4 + 26 * osc(t, 1, 0, 3), grip[1] + 178];
  const end = [mix(root[0], loose[0], off), mix(root[1], loose[1], off)];
  const slack = mix(16 * (1 - tug), 0, off);
  const curl = 44 * off * Math.sin(3 * (t - free));
  const middle = (u) => [mix(pinched[0], end[0], u) + curl * Math.sin(Math.PI * u) + 20 * off * Math.sin(2 * Math.PI * u), mix(pinched[1], end[1], u) + slack * Math.sin(Math.PI * u)];
  tape(ctx, [pinched,middle(0.33), middle(0.66), end], [12, mix(12 - 6 * tug, 13, off), 14], { a: 0.88, torn: t > free });
  armTo(ctx, MAN, CAST.benchMan, grip, { from: [-12, -524], bend: -1, pose: 'pinch', lamp: LIGHT });
  ctx.restore();
}
/** The open gripper at the end of 9.11, as a circle in the frame */
const OPENED = [GRIP[0], GRIP[1] - 92, 120];
/** Its spring when 9.10 begins to be seen, as a circle in the frame */
export const BENCH_SPRING = [960 + (GRIP[0] + 2 - 1085) * 1.92, 540 + (GRIP[1] - 60 - 520) * 1.92, 120];
/** way(circle) = how the open gripper leads on to the next picture */
export const bench = (way) => ({ id: '9.10', draw: workshop, out: way(OPENED) });
