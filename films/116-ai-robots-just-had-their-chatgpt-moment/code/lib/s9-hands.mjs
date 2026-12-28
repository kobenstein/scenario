// The work that is left: 9.09 the surprises on her screen, 9.10 and 9.11 the man who frees a gripper on what was his forklift, 9.12 the torn box, 9.13 two pairs of hands and one golden line.
import { clamp, form, H, halo, kf, limb, lin, mix, orb, osc, P, personF, personS, prng, q4, rgba, s2, scaled, sh, soft, spline, W } from '../../../../bausatz/index.mjs';
import { came, cone, crate, EMBER, glowLines, graded, kept, KRAFT, lay, shining, STEELS, TAR, within } from './s9.mjs';
import { footLights, hallOf, thin } from './s9-hall.mjs';
import { eye } from './s1.mjs';
import { flight } from './s6-fly.mjs';
import { armsOf, armTo } from './s6.mjs';
import { along, blend, CAST, coil, coilOut, handS, handT, matter, oval, part, plank, put, robotS, ROBOT_STRIDE, SHELL, trail } from './signs.mjs';

const HERS = armsOf(CAST.nightWoman);

// ── 9.09 ──
const PLAN = { x: 96, y: 62, w: 1728, h: 860 };
/** Her screen in the frame, for the way that leads to it */
export const HER_SCREEN = [W / 2, 500, 700];
const COLS = Array.from({ length: 9 }, (_, i) => 246 + i * 178);
const LEVELS = [[150, 214], [420, 214], [690, 160]];
const plan = () => kept('plan', (c) => {
  graded(c, (x, y) => 0.12 + 0.3 * Math.exp(-(((x - 960) / 900) ** 2) - ((y - 1120) / 260) ** 2), EMBER);
  part(c, plank(PLAN.x - 34, PLAN.y - 34, PLAN.w + 68, PLAN.h + 68, 34), matter('#171c4e', '#5a68b8', '#070a26', '#ffd9a8'), [400, -500], { edge: 0.02, wrap: 0.1 });
  within(c, (d) => d.roundRect(PLAN.x, PLAN.y, PLAN.w, PLAN.h, 12), () => {
    graded(c, (x, y) => 0.2 + 0.5 * Math.exp(-(((x - 900) / 900) ** 2) - ((y - 480) / 420) ** 2), [[0, '#04142e'], [0.5, '#0a2f52'], [1, '#125a7c']]);
    for (const x of COLS) {
      for (const [y, h] of LEVELS) {
        form(c, plank(x - 44, y, 88, h, 6), rgba('#0a3f60', 0.9), sh(x - 44, y, x + 30, y + h, '#1f86a4', 0.4));
        c.strokeStyle = rgba('#8fe6ff', 0.75);
        c.lineWidth = 2.5;
        c.strokeRect(x - 44, y, 88, h);
        for (let i = 1; i < h / 27; i++) form(c, plank(x - 40, y + i * 27, 80, 1.5), rgba('#8fe6ff', 0.28));
      }
    }
    for (const x of COLS) form(c, plank(x - 26, 896, 52, 5), rgba('#8fe6ff', 0.6)); // the gates
  });
});
const DOTS = [[157, 230, 1, 70], [335, 700, -1, 60], [513, 480, 1, 64], [691, 260, -1, 66], [869, 800, -1, 58], [1047, 340, 1, 70], [1225, 620, -1, 60], [1403, 200, 1, 62], [1581, 560, -1, 66], [1759, 400, 1, 60]];
const SURPRISE = [[691, 384], [1225, 656], [1047, 390]]; // the third one stays
const jumps = (s) => [s.w('whole') + 0.12, s.w('job') + 0.06, s.w('surprises') + 0.02];
const presses = (s) => [s.w('job') + 0.28, s.w('surprises') + 0.3];
/** The spring that is still standing at the end, as a circle */
const leftOver = [SURPRISE[2][0], SURPRISE[2][1] - 74, 86];
const tipOf = ([x, y], angle, size) => put([[-206, 42]], [x, y], angle, size)[0]; // wrist → finger tip, seen from the tip
function herScreen(ctx, t, s) {
  lay(ctx, plan());
  const [up, down] = [jumps(s), presses(s)];
  for (const [x, y, way, v] of DOTS) {
    const at = 120 + ((((y - 120 + way * v * (t - s.a)) % 760) + 760) % 760);
    halo(ctx, x, at, 34, P.c2, 0.9);
    form(ctx, oval([x, at], 8.5), P.c0);
  }
  SURPRISE.forEach(([x, y], i) => {
    const out = coilOut(t, up[i], { freq: 2.2, damp: 4 });
    const pressed = down[i] ? s2(lin(down[i] - 0.05, down[i] + 0.13, t)) : 0;
    const ring = lin(up[i], up[i] + 0.9, t);
    if (ring > 0 && ring < 1) glowRing(ctx, x, y, 20 + 150 * ring, (1 - ring) * 0.9, P.g2);
    if (out <= 0 || pressed >= 1) return;
    halo(ctx, x, y - 30, 190, P.g3, 0.6 * (1 - pressed) * clamp(out));
    form(ctx, oval([x, y + 4], 58, 19), rgba('#04142e', 0.7));
    coil(ctx, [x, y], [x + 3 * osc(t, 1, i), y - mix(10, 142, Math.max(0.03, out) * (1 - pressed))], 46, { turns: 4.5, wire: 15, lamp: [400, -300] });
  });
  down.forEach((at, i) => { // it is settled: a calm ring in the light of the machines
    const ring = lin(at + 0.1, at + 0.9, t);
    if (ring > 0 && ring < 1) glowRing(ctx, ...SURPRISE[i], 30 + 120 * ring, (1 - ring) * 0.9, P.c1);
  });
  // her finger
  const above = ([x, y]) => [x + 26, y - 150];
  const on = ([x, y]) => [x + 4, y - 14];
  const spots = [[s.a, [1180, 1180]], [up[0] + 0.05, [1000, 900]], [down[0] - 0.12, above(SURPRISE[0])], [down[0] + 0.12, on(SURPRISE[0])], [down[0] + 0.24, on(SURPRISE[0])], [down[1] - 0.14, above(SURPRISE[1])], [down[1] + 0.12, on(SURPRISE[1])], [down[1] + 0.22, on(SURPRISE[1])], [down[1] + 0.75, [1260, 560]]];
  const tip = [0, 1].map((k) => kf(t, spots.map(([time, at]) => [time, at[k], s2])));
  const angle = -2.02 + 0.0002 * (tip[0] - 900);
  const size = 2.1;
  const wrist = tipOf(tip, angle, size);
  form(ctx, limb([[tip[0] + 26, tip[1] + 40], [wrist[0] + 60, wrist[1] + 90], [wrist[0] + 420, wrist[1] + 800]], [26, 90, 130]), rgba('#04142e', 0.42));
  handT(ctx, ...wrist, size, { who: HERS, pose: 'point', angle, lamp: [500, -200], arm: 700, armR: [38, 74] });
  // her head from behind, close to us
  ctx.drawImage(herHead(), -190 + 4 * osc(t, 1), 560 + 5 * osc(t, 1, 1, 1.3), 900, 900);
}
const herHead = () => soft('s9 her head', 900, 900, (c) => {
  personF(c, 330, 1880, 1800, { ...CAST.nightWoman, back: 1, turn: 0.4, l: 0, r: 1, shade: 1 });
}, 9, 3);
function glowRing(ctx, x, y, r, a, colour) {
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.strokeStyle = colour;
  for (const [w, alpha] of [[16, 0.12], [8, 0.22], [3.5, 0.9]]) {
    ctx.globalAlpha = a * alpha;
    ctx.lineWidth = w;
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * 0.62, 0, 0, 7);
    ctx.stroke();
  }
  ctx.restore();
}

// ── 9.10 and 9.11: one place, first from close by ──
const BENCH = 668; // height of the board
const GRIP = [1150, BENCH - 128]; // where the gripper's wrist is held
const LIGHT = [1130, 220];
const PAINT = matter('#96604c', '#ffcf8c', '#3a2450', '#fff0c8');
const RUBBER = matter('#1b1d48', '#6a6396', '#090a28', '#ffd9a8');
const corner = () => kept('workshop', (c) => {
  graded(c, (x, y) => 0.12 + 0.66 * Math.exp(-((Math.hypot((x - 1130) / 1.25, y - 440) / 520) ** 1.7)), [[0, '#0b1038'], [0.35, '#2a2560'], [0.65, '#7a4a66'], [0.88, '#d8946a'], [1, '#ffd79a']]);
  graded(c, (x, y) => 0.1 + 0.55 * Math.exp(-(((x - 1080) / 620) ** 2) - ((y - 980) / 90) ** 2), [[0, '#080c30'], [0.5, '#4a3260'], [1, '#d8946a']], { from: 936 });
  form(c, plank(-100, 926, W + 200, 14), '#1a1a4a');
  // what the walls keep: the roof cage, the steering wheel
  for (const [a, b] of [[[60, 936], [128, 250]], [[330, 936], [364, 250]], [[128, 250], [364, 250]], [[110, 420], [356, 420]]]) part(c, limb([a, b], [13, 13]), PAINT, LIGHT, { edge: 0.12 });
  for (let i = 1; i < 6; i++) part(c, limb([[128 + i * 40, 250], [122 + i * 40, 420]], [6, 6]), PAINT, LIGHT);
  form(c, plank(545, 214, 20, 46, 6), '#1a1a4a');
  c.lineCap = 'round';
  for (const [w, tint] of [[24, '#141440'], [15, '#6a5a94']]) {
    c.lineWidth = w;
    c.strokeStyle = tint;
    c.beginPath();
    c.arc(555, 330, 84, 0, 7);
    for (const a of [-0.5, 1.6, 3.65]) { c.moveTo(555, 330); c.lineTo(555 + 80 * Math.cos(a), 330 + 80 * Math.sin(a)); }
    c.stroke();
  }
  part(c, oval([555, 330], 24), PAINT, LIGHT);
  part(c, oval([600, 262], 12), matter('#c98a5a', '#ffe0a0', '#5c3450'), LIGHT, { edge: 0.2 });
  // the mast with its chains, it still stands and still carries
  for (const x of [1560, 1690]) part(c, plank(x, -110, 46, 1060, 4), PAINT, LIGHT, { edge: 0.12 });
  for (const x of [1606, 1668]) for (let y = -100; y < 610; y += 26) form(c, plank(x, y, 12, 17, 4), '#8a7ab0', sh(x, y, x + 14, y, '#ffe0b0', 0.6));
  for (const y of [30, 300]) part(c, plank(1550, y, 196, 34, 6), PAINT, LIGHT);
  part(c, plank(1540, BENCH - 90, 216, 40, 6), STEELS, LIGHT, { edge: 0.1 });
  part(c, plank(1540, BENCH + 50, 216, 40, 6), STEELS, LIGHT, { edge: 0.1 });
  part(c, plank(1520, BENCH - 100, 38, 210, 6), STEELS, LIGHT, { edge: 0.2 });
  // its body on the right, half dismantled
  part(c, [[1760, 946], [1760, 600], [1830, 520], [2030, 520], [2030, 946]], PAINT, LIGHT, { edge: 0.05 });
  form(c, plank(1800, 640, 200, 130, 14), '#191846');
  part(c, oval([1846, 906], 84), RUBBER, LIGHT, { edge: 0.08 });
  part(c, oval([1846, 906], 38), PAINT, LIGHT, { edge: 0.1 });
  // the forks and on them the board
  part(c, [[1530, BENCH + 22], [1530, BENCH + 52], [900, BENCH + 44], [900, BENCH + 32]], STEELS, LIGHT, { edge: 0.18 });
  form(c, plank(880, BENCH + 24, 660, 14), rgba('#0b0d30', 0.6));
  part(c, plank(872, BENCH, 676, 27, 4), matter('#9a6248', '#ffd293', '#44264c', '#fff0c4'), LIGHT, { edge: 0.12 });
  for (const [x, w, h, tint] of [[1330, 66, 84, '#5a78b4'], [1406, 46, 62, '#8a5a86'], [1466, 54, 96, '#4a4a8c']]) part(c, plank(x, BENCH - h, w, h, 5), matter(tint, '#ffe0a8', '#241c52', '#fff4d0'), LIGHT);
  part(c, plank(GRIP[0] - 62, BENCH - 74, 124, 74, 8), STEELS, LIGHT, { edge: 0.12 });
  part(c, plank(GRIP[0] - 78, BENCH - 46, 156, 22, 8), STEELS, LIGHT, { edge: 0.12 });
  // the lamp, clamped to the mast
  part(c, limb([[1560, 130], [1400, 96], [1230, 40], [1140, 96]], [9, 9]), STEELS, [1130, 700]);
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
    part(ctx, oval([x - 20 + i * 18, 606], 9), matter('#c98a5a', '#ffe0a0', '#5c3450'), LIGHT, { edge: 0.2 });
  }
}
const MAN = [798, 948, 800];
const freedAt = (s) => s.w('jammed') + 0.06;
/** The gripper in its vice. open 0..1, taped 0..1 = how much of the tape still holds it */
function gripper(ctx, t, open, jolt = 0) {
  handS(ctx, GRIP[0] + 3 * jolt, GRIP[1], 1.06, { who: SHELL.hall, pose: blend('closed', 'reach', open), angle: -Math.PI / 2 + 0.05 * jolt, lamp: LIGHT, arm: 70, armR: [34, 36], light: { shade: 0.8 } });
}
const TAPE = matter('#b98a5c', '#ffe2ae', '#6a4256', '#fff6da');
function tapeRound(ctx, held) { // three turns of parcel tape round the fingers
  [[-122, 0.1], [-96, -0.08], [-146, 0.02]].forEach(([dy, lean], i) => {
    const share = clamp(held * 3 - i);
    if (share <= 0) return;
    const w = 128 * share;
    part(ctx, put(plank(-62, -14, w, 28, 3), [GRIP[0] + 6, GRIP[1] + dy], lean), TAPE, LIGHT, { edge: 0.12 });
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
  // he pulls three times, then it comes off
  const start = s.w('fixes') - 0.35;
  const pull = lin(start, free, t);
  const tug = pull < 1 ? 0.5 - 0.5 * Math.cos(2 * Math.PI * pull * 3) : 0;
  const held = pull < 1 ? 1 - Math.floor(pull * 3) / 3 - (1 / 3) * s2(lin(0.5, 1, (pull * 3) % 1)) : 0;
  const off = came(t, free, 0.35);
  const open = clamp(0.06 * tug + (t > free ? coilOut(t, free, { freq: 2.4, damp: 5 }) : 0));
  const grip = [mix(GRIP[0] - 74 - 60 * tug - 40 * pull, GRIP[0] - 176, off), mix(GRIP[1] - 104 - 26 * tug, GRIP[1] + 22, off) + 4 * osc(t, 1)];
  const lean = 0.05 + 0.05 * tug - 0.09 * off;
  const man = { ...CAST.benchMan, t, sit: 1, arms: 'none', bow: 0.16 - lean, nod: mix(-0.35, -0.12, off), turn: 1, l: 0.2, r: 1, shade: 0.7, front: 0.6 };
  driverSeat(ctx, MAN[0] - 24);
  armTo(ctx, MAN, CAST.benchMan, [GRIP[0] - 70, GRIP[1] + 34], { from: [16, -524], bend: -1, pose: 'cup', lamp: LIGHT, dim: 0.35 });
  personS(ctx, ...MAN, man);
  gripper(ctx, t, open, t > free ? Math.exp(-5 * (t - free)) * Math.sin(22 * (t - free)) : 0.7 * tug);
  tapeRound(ctx, held);
  if (t > free) { // the spring that belongs into it can move again
    coil(ctx, [GRIP[0] + 2, GRIP[1] - 58], [GRIP[0] + 4, GRIP[1] - 58 - 52 * open], 23, { turns: 4, wire: 8, lamp: LIGHT });
  } else coil(ctx, [GRIP[0] + 2, GRIP[1] - 58], [GRIP[0] + 2, GRIP[1] - 80], 23, { turns: 4, wire: 6, lamp: LIGHT });
  // the tape between the gripper and his hand, and then it hangs from his hand
  const root = [GRIP[0] - 52, GRIP[1] - 96 - 26 * held];
  const loose = [grip[0] - 30 + 22 * osc(t, 1, 0, 3), grip[1] + 190];
  const end = [mix(root[0], loose[0], off), mix(root[1], loose[1], off)];
  const bow = mix(18 * (1 - tug), 60, off);
  const strip = spline([[grip[0] + 6, grip[1] + 6], [mix(grip[0], end[0], 0.5) + bow * 0.4, mix(grip[1], end[1], 0.5) + bow * (1 - off)], end], 24);
  part(ctx, limb(strip, [11, 12, 11], 40), TAPE, LIGHT, { edge: 0.16 });
  armTo(ctx, MAN, CAST.benchMan, grip, { from: [-12, -524], bend: -1, pose: 'pinch', lamp: LIGHT });
  ctx.restore();
}
/** The open gripper at the end of 9.11, as a circle in the frame */
const OPENED = [GRIP[0], GRIP[1] - 92, 120];

// ── 9.12 ──
const A = eye({ at: [0, -4.4], h: 1.2, yh: 452, f: 1650 });
const AISLE = [[33, 57], [0.4, 28]];
const aisle = () => kept('aisle', (c) => {
  hallOf(c, A, 'dark', { blocks: AISLE });
  graded2(c);
});
const graded2 = (c) => form(c, plank(-100, 560, W + 200, 640), null, orb(760, 960, 760, '#2f63a8', 0.34, 1.1));
const TORN = [702, 958, 470]; // foot and width of the box
/** The torn side as a ragged hole, in units of its width */
const RIP = [[-0.36, -0.7], [-0.2, -0.78], [-0.12, -0.66], [0.04, -0.72], [0.12, -0.56], [0.22, -0.5], [0.16, -0.36], [0.26, -0.2], [0.12, -0.12], [0.02, -0.02], [-0.14, -0.05], [-0.26, 0], [-0.3, -0.18], [-0.42, -0.3], [-0.34, -0.46]];
export function tornBox(ctx, x, y, w, { light = KRAFT.night, lamp = [x + 500, y - 900], balls = true, angle = 0 } = {}) {
  const h = w * 0.8;
  const spot = (px, py) => put([[px * w, py * w]], [x, y], angle)[0];
  crate(ctx, x, y, w, h, { light, lamp, angle, label: false });
  const hole = RIP.map(([px, py]) => spot(px, py));
  form(ctx, hole, '#0a0d30', sh(...spot(-0.3, -0.7), ...spot(0.1, -0.2), '#2a2358', 0.6));
  if (balls) {
    within(ctx, (c) => hole.forEach(([hx, hy], i) => c[i ? 'lineTo' : 'moveTo'](hx, hy)), () => {
      const random = prng(9120);
      for (let i = 0; i < 26; i++) ball(ctx, ...spot(-0.4 + 0.64 * random(), -0.02 - 0.36 * random()), w * 0.052, lamp);
    });
  }
  // flaps of cardboard that hang out of the tear
  const flap = (points, tint) => form(ctx, points.map(([px, py]) => spot(px, py)), tint, sh(...spot(points[0][0], points[0][1]), ...spot(points[2][0], points[2][1]), light.hot, 0.5));
  flap([[-0.36, -0.7], [-0.2, -0.78], [-0.3, -0.92], [-0.45, -0.82]], light.lit);
  flap([[0.12, -0.56], [0.22, -0.5], [0.36, -0.62], [0.24, -0.7]], light.ground);
  flap([[-0.3, -0.18], [-0.26, 0], [-0.46, 0.05], [-0.45, -0.1]], light.lit);
  flap([[0.12, -0.12], [0.02, -0.02], [0.18, 0.05], [0.28, -0.04]], light.ground);
}
const CELLULOID = matter('#d8dcf6', '#ffffff', '#6f78bc', '#ffffff');
export function ball(ctx, x, y, r, lamp = [960, -400]) {
  part(ctx, oval([x, y], r, r, 0, r > 40 ? 80 : 40), CELLULOID, lamp, { edge: 0.1, wrap: 0.5, dark: 0.55 });
}
// Most of them roll down the aisle into the dark, a few hop towards us
const BALLS = (() => {
  const random = prng(9121);
  return Array.from({ length: 62 }, (_, i) => {
    const away = i % 7 !== 3;
    return { away, late: 0.075 * i + 0.2 * random(), x0: -0.6 + 0.34 * random(), x1: -0.25 + 0.75 * random(), v: away ? 1.7 + 2.4 * random() : 0.6 + 0.4 * random(), hop: 0.2 + 0.34 * random() };
  });
})();
function rolling(ctx, t, from, near) {
  const all = BALLS.flatMap((one) => {
    const age = t - from - one.late;
    if (age <= 0) return [];
    const turned = s2(lin(0.15, 0.9, age));
    const z = one.away ? -0.32 + one.v * Math.max(0, age - 0.3) ** 1.25 : -0.3 - one.v * age;
    if (z < -3.6) return [];
    const bounce = one.hop * Math.exp(-(one.away ? 1.1 : 0.35) * age) * Math.abs(Math.cos(5.2 * age)) + 0.055;
    return [{ x: mix(one.x0, one.away ? one.x1 : one.x0 + 1.1 * (one.x1 - 0.1), turned), z, y: bounce }];
  }).sort((a, b) => b.z - a.z);
  for (const { x, y, z } of all) {
    if (near !== (z < 0.1)) continue;
    const k = A.size(x, z);
    const [px, floor] = A.to(x, 0, z);
    const r = 0.055 * k;
    if (px < -200 || px > W + 200) continue;
    form(ctx, oval([px + r * 0.3, floor], r * 1.1, r * 0.24), rgba('#04061c', 0.5));
    ball(ctx, px, A.to(x, y, z)[1], r, [1200, 200]);
  }
}
/** The clock under the roof: a dark board, its figures light up on their word */
function clock(ctx, t, on) {
  const x = 720;
  for (const dx of [-160, 150]) form(ctx, plank(x + dx, -110, 8, 190), '#0a1040');
  part(ctx, plank(x - 270, 78, 540, 176, 16), TAR, [x, 900], { edge: 0.05 });
  form(ctx, plank(x - 248, 100, 496, 132, 8), '#060a26');
  if (on > 0) halo(ctx, x, 166, 460, P.amber, 0.3 * on, { flat: 0.6 });
  shining(ctx, '2:00 AM', x, 212, { size: 134, a: on });
}
function puzzled(ctx, t, s) {
  const slow = 1 + 0.045 * s2(lin(s.a - 0.5, s.b + 0.3, t));
  scaled(ctx, 900 * (1 - slow), 700 * (1 - slow), slow, (c) => {
    lay(c, aisle());
    glowLines(c, footLights(A, AISLE), { w: thin });
    clock(c, t, came(t, s.w('two') - 0.04, 0.22));
    const meets = s.w('meets');
    const walk = lin(s.a - 0.9, meets - 0.1, t);
    const x = mix(1980, 1246, 1 - (1 - walk) ** 1.5);
    const stop = came(t, meets - 0.45, 0.5);
    const cannot = s.w("can't");
    const wonder = s2(lin(cannot - 0.35, cannot + 0.1, t)) - s2(lin(cannot + 0.75, cannot + 1.1, t));
    const ask = came(t, meets + 0.1, 0.5);
    rolling(c, t, s.a - 0.55, false);
    tornBox(c, ...TORN, { light: KRAFT.night, lamp: [1500, 100] });
    halo(c, x, 960, 420, P.c2, 0.45, { flat: 0.3 });
    form(c, oval([x, 962], 200, 20), rgba('#04061c', 0.5));
    const hold = 14 * osc(t, 1, 0, 1.4);
    robotS(c, x, 962, 780, { who: SHELL.moon, lamp: [900, 0], flip: true, ph: -x / (ROBOT_STRIDE * 780), amp: 1 - stop, mind: 0.75 + 0.25 * osc(t, 1, 0, 3) * ask, bow: 0.2 * ask, nod: 0.34 * ask + 0.2 * wonder, look: mix(1, 0.62, wonder),
      near: { to: [mix(230, 330, ask) + 26 * wonder, mix(-560, -500, ask) + hold - 40 * wonder], bend: 1, pose: blend('rest', 'reach', ask), angle: 0.5 - 0.3 * wonder },
      far: { to: [mix(210, 320, ask) - 40 * wonder, mix(-540, -620, ask) - hold], bend: 1, pose: blend('rest', 'reach', ask), angle: 0.3 } });
    rolling(c, t, s.a - 0.55, true);
  });
}
/** His open gripper when 9.12 begins to be seen: there he is still on his way, so the way in looks at the hole in the box */
const HOLE = [TORN[0] - 0.08 * TORN[2], TORN[1] - 0.38 * TORN[2], 150];

// ── 9.13 ──
const SLAB = [486, 104]; // the floor between them: upper edge, thickness
const LOWER = 560; // the same place, one storey down
const PATH = [[356, 366], [470, 404], [610, 426], [760, 420], [880, 372], [980, 292], [1090, 214], [1230, 178], [1380, 196], [1500, 240]];
const section = () => kept('section', (c) => {
  // above: her warm cabin
  within(c, (d) => d.rect(-100, -100, W + 200, SLAB[0] + 100), () => {
    graded(c, (x, y) => 0.2 + 0.62 * Math.exp(-((Math.hypot((x - 960) / 1.7, y - 120) / 420) ** 1.8)), EMBER, { to: SLAB[0] + 10 });
    for (const x of [90, 520, 1400, 1830]) form(c, plank(x - 5, -100, 10, 600), rgba('#2a1c48', 0.55));
    for (let i = 0; i < 26; i++) { const random = prng(913 + i * 7); random(); const [x, y] = [random() * 1900, random() * 300]; orb(x, y, 5, P.c1, 0.16)(c); }
    part(c, plank(250, SLAB[0] - 30, 1420, 32, 8), matter('#7a4a5c', '#ffc890', '#331c48', '#fff0c8'), [960, -300], { edge: 0.1 });
    form(c, plank(420, SLAB[0] - 42, 1080, 12, 4), P.c2, sh(420, 0, 700, 0, P.c0, 0.5));
    halo(c, 960, SLAB[0] - 40, 760, P.c2, 0.5, { flat: 0.4 });
  });
  // below: the dark hall
  within(c, (d) => d.rect(-100, SLAB[0] + 40, W + 200, 800), () => {
    graded(c, (x, y) => 0.14 + 0.5 * Math.exp(-((Math.hypot((x - 960) / 1.6, y - 830) / 330) ** 1.8)), [[0, '#060a28'], [0.4, '#132060'], [0.8, '#2c56a0'], [1, '#5a9ad0']], { from: SLAB[0] });
    for (const [x, w] of [[-100, 280], [1740, 300]]) {
      form(c, plank(x, 560, w, 560), '#070b2c');
      for (let i = 0; i < 3; i++) for (let k = 0; k < 3; k++) crate(c, x + 50 + k * 96, 720 + i * 150, 84, 90 + ((i * 31 + k * 17) % 30), { light: matter('#1c2258', '#3f4a94', '#0a0f34', '#6d7cd0'), label: false });
    }
    part(c, plank(-100, 984, W + 200, 26, 6), STEELS, [960, 500], { edge: 0.12 }); // the rollers on which the box stands
    for (let i = 0; i < 26; i++) part(c, oval([-60 + i * 80, 1034], 27), STEELS, [960, 500], { edge: 0.1 });
    form(c, plank(-100, 1066, W + 200, 120), '#0a1038', sh(0, 1066, 0, 1092, '#37bde0', 0.5));
  });
  part(c, plank(-120, SLAB[0], W + 240, SLAB[1]), matter('#28306e', '#6f7ccc', '#0c1240', '#ffd7a0'), [960, -500], { edge: 0.08, wrap: 0.3 });
  for (let i = 0; i < 12; i++) if (i < 4 || i > 6) form(c, plank(40 + i * 170, SLAB[0] + SLAB[1] - 12, 90, 5, 2), '#8fe6ff');
});
/** The box as the machine sees it: only lines of light */
function lightBox(ctx, x, y, w, a) {
  const corners = plank(x - w / 2, y - w * 0.8, w, w * 0.8);
  const hole = RIP.map(([px, py]) => [x + px * w, y + py * w]);
  const ring = (points) => points.map((p, i) => [p, points[(i + 1) % points.length]]);
  form(ctx, corners, rgba('#37bde0', 0.12 * a));
  glowLines(ctx, [...ring(corners), ...ring(hole)], { w: 3.5, on: a, wide: 4 });
}
const guideAt = (t, s) => s2(lin(s.w('guides') - 0.25, s.w('once') + 0.15, t));
function together(ctx, t, s) {
  lay(ctx, section());
  const takes = came(t, s.w('takes') - 0.35, 0.6);
  const go = guideAt(t, s);
  const lift = came(t, s.w('once') + 0.12, 0.5);
  const box = [960, 420, 400];
  const up = -26 * lift;
  const line = (dy) => PATH.map(([x, y]) => [x, y + dy]);
  const at = (share) => { // a spot on the golden line
    const points = spline(PATH, 60);
    const p = clamp(share) * 60;
    const i = Math.min(59, Math.floor(p));
    return along(points[i], points[i + 1], p - i);
  };
  // one hand comes from the left and goes under the tear, the other from the right and goes over it
  const under = at(mix(0.02, 0.36, go));
  const over = at(mix(0.98, 0.62, go));
  const breathing = 3 * osc(t, 1);
  // what is touched: above only light, below the thing itself
  lightBox(ctx, box[0], box[1] + up, box[2], 0.55 + 0.45 * takes);
  tornBox(ctx, box[0], box[1] + LOWER + up, box[2], { light: KRAFT.warm, lamp: [960, 300], angle: 0 });
  // balls that still fell until the hand was there
  const caught = s.w('through');
  const random = prng(9131);
  for (let i = 0; i < 9; i++) {
    const born = s.a - 0.8 + i * 0.32 + 0.1 * random();
    const v = 150 + 190 * random();
    const age = t - born;
    if (age < 0 || born > caught) continue;
    const y = Math.min(964, 884 + 700 * age * age);
    const x = 806 - 60 * age - v * Math.max(0, age - 0.2);
    if (x > -40) ball(ctx, x, y - (y >= 963 ? 60 * Math.abs(Math.sin(7 * (age - 0.34))) * Math.exp(-2.6 * (age - 0.34)) : 0), 20, [960, 300]);
  }
  const hands = (dy, who, warm) => {
    const lamp = [960, dy ? 340 : -200];
    const size = 1.62;
    const pose = (a, b) => blend(a, b, go);
    trail(ctx, line(dy + up), { from: 0, to: 0.02 + 0.42 * go, w: 18 });
    trail(ctx, line(dy + up), { from: 0.98 - 0.4 * go, to: 1, w: 18 });
    if (lift > 0) trail(ctx, line(dy + up), { from: 0.43 - 0.02 * lift, to: 0.43 + 0.16 * lift, w: 18 }); // both ends meet
    handS(ctx, under[0] - 236, under[1] + dy + 62 + up + breathing, size, { who, pose: pose('rest', 'flat'), angle: mix(0.12, -0.1, go), lamp, arm: 620, armR: [36, warm ? 74 : 44] });
    handS(ctx, over[0] + 226, over[1] + dy - 72 + up - breathing, size, { who, pose: pose('reach', 'cup'), angle: Math.PI - mix(0.1, 0.36, go), flip: false, lamp, arm: 620, armR: [36, warm ? 74 : 44] });
  };
  within(ctx, (c) => c.rect(-120, -120, W + 240, SLAB[0] + 124), () => hands(0, HERS, true));
  within(ctx, (c) => c.rect(-120, SLAB[0] + SLAB[1], W + 240, 700), () => hands(LOWER, SHELL.moon, false));
  const said = came(t, s.w('once') - 0.03, 0.2);
  shining(ctx, 'ONCE', 972, SLAB[0] + 84, { size: 104, a: said, sp: 26 });
}

// ── ways ──
/** The disc on the manual in her arms opens, and inside it lies the plan on her screen. DISC = [x, y, r] */
export const bookToScreen = (DISC) => () => ({ k: 'fn', lead: 0.5, dur: 1.2, fn(ctx, u, before, after) {
  flight(ctx, u, before, after, { a: DISC, b: [HER_SCREEN[0], HER_SCREEN[1], 420], m: [960, 520, 400],
    carrier: (c, [x, y, r], v) => {
      const a = lin(0.16, 0.42, v) * (1 - lin(0.5, 0.8, v));
      halo(c, x, y, r * 1.5, P.c2, 0.7 * a, { grain: 0.2 });
      if (a > 0) form(c, oval([x, y], r * 0.98, r * 0.98, 0, 90), rgba('#0b3d5e', 0.9 * a), orb(x, y, Math.min(780, r), P.c2, 0.5 * a));
    } });
} });
const springToSpring = () => ({ k: 'fn', lead: 0.42, dur: 1.1, fn(ctx, u, before, after) {
  const b = [960 + (GRIP[0] + 2 - 1085) * 1.92, 540 + (GRIP[1] - 90 - 520) * 1.92, 120];
  flight(ctx, u, before, after, { a: leftOver, b, m: [960, 540, 400],
    carrier: (c, [x, y, r], v) => {
      const a = lin(0.02, 0.12, v) * (1 - lin(0.72, 0.95, v));
      if (a <= 0) return;
      halo(c, x, y, r * 2, P.g3, 0.7 * a);
      c.save();
      c.globalAlpha *= a;
      const long = mix(1, 0.45, s2(lin(0.5, 0.95, v)));
      coil(c, [x, y + r * 0.86 * long], [x, y - r * 0.8 * long], r * 0.53, { turns: 4.5, wire: r * 0.17, lamp: [x - 500, y - 700] });
      c.restore();
    } });
} });
const gripToBox = () => ({ k: 'fn', lead: 0.42, dur: 1.15, fn(ctx, u, before, after) {
  flight(ctx, u, before, after, { a: OPENED, b: HOLE, m: [940, 560, 520] });
} });
/** We sink with the box: his storey becomes the lower half of the picture, hers comes in above it */
const storeyDown = () => ({ k: 'fn', lead: 0.45, dur: 1.2, fn(ctx, u, before, after) {
  const from = [TORN[0], TORN[1] - 188, 235];
  flight(ctx, u, before, after, { a: from, b: [960, 420 + LOWER - 160, 200], m: [900, 640, 420], beyond: true, edge: (r) => plank(-r, -r * 0.8, 2 * r, 1.6 * r) });
} });
/** The golden line runs on to both sides, and where it lies the morning opens */
const lineToMorning = () => ({ k: 'fn', lead: 0.32, dur: 1.2, fn(ctx, u, before, after) {
  const long = s2(lin(0, 0.4, u));
  const open = q4(lin(0.3, 1, u));
  const y = mix(SLAB[0] + SLAB[1] / 2 + 6, H / 2, open);
  before(ctx);
  const half = open * (H / 2 + 60);
  if (half > 0.5) within(ctx, (c) => c.rect(-120, y - half, W + 240, 2 * half), () => after(ctx));
  const [x0, x1] = [mix(700, -140, long), mix(1220, W + 140, long)];
  const a = lin(0, 0.1, u) * (1 - lin(0.8, 1, u));
  for (const side of half > 0.5 ? [-1, 1] : [1]) glowLines(ctx, [[[x0, y + side * half], [x1, y + side * half]]], { w: 9, colour: P.g0, glow: P.g2, on: a, wide: 9 });
} });

export const partHands = [
  { id: '9.09', draw: herScreen, out: springToSpring },
  { id: '9.10', draw: workshop, out: gripToBox },
  { id: '9.12', draw: puzzled, out: storeyDown },
  { id: '9.13', draw: together, out: lineToMorning },
];