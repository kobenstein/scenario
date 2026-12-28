// 9.14: hall behind hall behind hall, with a snowy yard under the open sky between any two of them. The low sun comes from the left through every yard, one hall after the other wakes up, and in each a robot takes up the same torn carton.
import { art, clamp, form, H, lin, mix, mixHex, prng, q4, rgba, s2, sh, W, withUnit } from '../../../../bausatz/index.mjs';
import { came, glowLines, KRAFT, within } from './s9.mjs';
import { tornBox } from './s9-torn.mjs';
import { between, oval, plank, robotS, SHELL } from './signs.mjs';

const [DEEP, YARD, OPEN_W, OPEN_H, SIDE, ROOF, FRONT] = [12.4, 6, 7.2, 4.05, 5.6, 5.4, 4.5]; // in metres: from one front to the next, the yard in it, the gate, half the width of a hall, its height inside, its height outside
const WIDE = 8.6; // half the width of a front: it goes on to both sides of the gate through which we see it
const LENS = 2050;
const HALLS = 9;
const LAST = 3; // we leave through the back gate of this hall. More of them in the same second would make the bright yards flash
const EYE = 1.9;
const frontOf = (n) => 3.5 + DEEP * n;
const backOf = (n) => frontOf(n + 1) - YARD;
const NIGHT = { sky: '#121a52', snow: '#33449c', cap: '#5567b8', front: '#1b2664', shade: '#0b1240', floor: '#0f184a', deep: '#080e34', wall: '#151e58', back: '#121a50', roof: '#0a1038', board: '#2c3a86', jamb: '#3a4a9c', side: '#0d1440', glow: '#2c3f98', drift: '#24327e', track: '#24317c', fir: '#0c1444' };
const DAWN = { glow: '#fff0c0', drift: '#e2b9c6', track: '#c9a3c4', fir: '#4a5a8c', sky: '#f6b28c', snow: '#fff0cc', cap: '#fff6e0', front: '#a88cba', shade: '#7a62a2', floor: '#8a5c84', deep: '#54407c', wall: '#7c5a8a', back: '#6a4c86', roof: '#4e3c78', board: '#e0a082', jamb: '#ffe2a8', side: '#4a3872' };
const [BOX_NIGHT, BOX_DAWN] = [['#4a4680', '#5a4a80', '#3a4486'], ['#d49a72', '#e8b98a', '#bd8478']];

/** What stands on the shelves of one side: cartons of many sizes with gaps between them. z counts from the front of the hall */
const STOCK = Array.from({ length: 6 }, (_, one) => {
  const random = prng(9140 + one);
  return [0.24, 1.44, 2.64].flatMap((y) => {
    const row = [];
    for (let z = 0.35 + 0.3 * random(); ; ) {
      const long = 0.55 + 0.65 * random();
      if (z + long > DEEP - YARD - 1) break;
      const tall = 0.42 + 0.5 * random() ** 0.8;
      if (random() > 0.16) row.push({ y, z, long, tall, tint: Math.floor(3 * random()), in: 0.16 * random(), label: random() > 0.55 });
      z += long + 0.08 + 0.3 * random() ** 2;
    }
    return row.reverse();
  });
});

/** One hall and the yard behind it, from the back to the front. day 0..1 = how much morning is in it, ahead() = draws what lies behind its back gate, over the yard */
function hallAndYard(ctx, C, n, day, robot, ahead) {
  const light = Math.round(day * 16) / 16;
  const mist = Math.round(8 * C.mist) / 8;
  const tone = (name) => mixHex(mixHex(NIGHT[name], DAWN[name], light), '#a583b0', mist);
  const [z0, zb, z1] = [frontOf(n), backOf(n), frontOf(n + 1)];
  const near = Math.max(z0, C.z + 1.6);
  if (z1 < C.z + 1.7) return;
  const at = (x, y, z) => { const k = LENS / Math.max(0.8, z - C.z); return [960 + (x - C.x) * k, C.yh + (C.h - y) * k]; };
  const fine = z0 - C.z < 42; // nobody sees the grain at the far end
  const quad = (points, colour, ...steps) => form(ctx, points.map((p) => at(...p)), colour, ...(fine ? steps : []));
  const both = (x0, y0, x1, y1, name, a) => [sh(x0, y0, x1, y1, NIGHT[name], a * (1 - light) * (1 - mist)), sh(x0, y0, x1, y1, DAWN[name], a * light * (1 - mist))]; // two fixed colours instead of one that changes: their grain is made only once

  // ── the yard: open sky, the front of the next hall with snow on its edge, snow on the ground ──
  {
    const k = LENS / (z1 - C.z);
    const [a, b] = [at(-WIDE, FRONT, z1), at(WIDE, 0, z1)];
    const [g, f] = [at(-OPEN_W / 2, OPEN_H, z1), at(OPEN_W / 2, 0, z1)];
    form(ctx, plank(a[0], a[1] - 3 * k, b[0] - a[0], 3.2 * k), tone('sky'), ...(n < 2 ? both(960, a[1] - 0.1 * k, 960, a[1] - 1.7 * k, 'glow', 0.9) : []));
    within(ctx, (c) => { c.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]); c.rect(g[0], g[1], f[0] - g[0], f[1] - g[1]); }, () => {
      form(ctx, plank(a[0], a[1], b[0] - a[0], b[1] - a[1]), tone('front'), ...(fine ? both(b[0], 0, mix(b[0], a[0], 0.8), 0, 'shade', 0.6) : []));
    }, 'evenodd');
    // snow on the edge of its roof, thicker here and thinner there
    const lip = Array.from({ length: 35 }, (_, i) => at(WIDE - (i * WIDE) / 17, FRONT - 0.13 - 0.07 * Math.sin(i * 1.7 + n) - 0.04 * Math.sin(i * 0.6 + 2 * n), z1));
    form(ctx, [at(-WIDE, FRONT + 0.16, z1), at(WIDE, FRONT + 0.16, z1), ...lip], tone('cap'));
    // the sun lies on the left edge of the gate's frame, the right one shows its bright inner side
    form(ctx, plank(g[0] - 0.12 * k, g[1] - 0.12 * k, f[0] - g[0] + 0.32 * k, 0.12 * k), tone('jamb'));
    form(ctx, plank(f[0], g[1], 0.2 * k, f[1] - g[1]), tone('jamb'));
    form(ctx, plank(g[0] - 0.12 * k, g[1], 0.12 * k, f[1] - g[1]), tone('jamb'));
    const from = Math.max(zb, C.z + 1.6);
    const [s0, s1] = [at(0, 0, from), at(0, 0, z1)];
    quad([[-WIDE, 0, from], [WIDE, 0, from], [WIDE, 0, z1], [-WIDE, 0, z1]], tone('snow'), ...(n < 2 ? both(960, s0[1], 960, mix(s0[1], s1[1], 0.8), 'drift', 0.7) : []));
    if (from < z1 - 0.5) {
      // the tracks of the carts run from gate to gate
      for (const x of [-0.95, -0.72, 0.5, 0.73]) quad([[x, 0.01, from], [x + 0.13, 0.01, from], [x + 0.13, 0.01, z1], [x, 0.01, z1]], tone('track'));
      if (n < 5) for (const [x, z, tall] of [[-4.75, 0.46, 3.4], [4.6, 0.66, 2.7], [-5.9, 0.8, 2.6]]) fir(mix(zb, z1, z), x, tall);
    }
    if (light < 1) glowLines(ctx, [[at(-OPEN_W / 2, OPEN_H + 0.2, z1), at(OPEN_W / 2, OPEN_H + 0.2, z1)]], { on: 0.7 * (1 - light), w: Math.min(7, 0.05 * k), wide: 4 });
  }
  ahead?.();

  // ── the hall ──
  if (zb > C.z + 1.7) {
    const k = LENS / (zb - C.z);
    const [a, b] = [at(-SIDE, ROOF, zb), at(SIDE, 0, zb)];
    const [g, f] = [at(-OPEN_W / 2, OPEN_H, zb), at(OPEN_W / 2, 0, zb)];
    within(ctx, (c) => { c.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]); c.rect(g[0], g[1], f[0] - g[0], f[1] - g[1]); }, () => form(ctx, plank(a[0], a[1], b[0] - a[0], b[1] - a[1]), tone('back'), ...(fine ? both(a[0], a[1], a[0], a[1] + 1.4 * k, 'deep', 0.7) : [])), 'evenodd');
    form(ctx, plank(f[0], g[1] - 0.1 * k, 0.24 * k, f[1] - g[1] + 0.1 * k), tone('jamb'));
    form(ctx, plank(g[0], g[1] - 0.1 * k, f[0] - g[0], 0.1 * k), tone('board'));
  }
  if (zb <= near) return;
  const [m0, m1] = [at(0, 0, near), at(0, 0, zb)];
  quad([[-SIDE, 0, near], [SIDE, 0, near], [SIDE, 0, zb], [-SIDE, 0, zb]], tone('floor'), ...both(960, m0[1], 960, mix(m0[1], m1[1], 0.85), 'deep', 0.85));
  quad([[-SIDE, ROOF, near], [SIDE, ROOF, near], [SIDE, ROOF, zb], [-SIDE, ROOF, zb]], tone('roof'));
  // the sun falls through the gate and lies slanted on the floor
  if (light > 0) {
    const long = 3.3 * s2(light);
    const reach = Math.max(near, zb - long);
    const share = (zb - reach) / long;
    const [p, q] = [at(0, 0, zb), at(0, 0, reach)];
    quad([[-OPEN_W / 2, 0.01, zb], [OPEN_W / 2, 0.01, zb], [Math.min(SIDE - 1.1, OPEN_W / 2 + 1.9 * share), 0.01, reach], [-OPEN_W / 2 + 1.9 * share, 0.01, reach]], rgba('#ffdf9e', 0.72 * light * (1 - mist)), sh(960, p[1], 960, q[1] + 30, '#fff3cf', 0.55 * light * (1 - mist)));
  }
  const face = SIDE - 1.1;
  const stop = zb - 0.9;
  for (const side of [-1, 1]) {
    const edge = [at(side * face, 2, near)[0], at(side * face, 2, stop)[0]];
    quad([[side * SIDE, 0, near], [side * SIDE, 0, zb], [side * SIDE, ROOF, zb], [side * SIDE, ROOF, near]], tone('wall'), ...both(edge[0], 0, mix(edge[0], edge[1], 0.9), 0, 'side', 0.85));
    if (stop <= near) continue;
    quad([[side * (face + 0.7), 0, near], [side * (face + 0.7), 0, stop], [side * (face + 0.7), 3.9, stop], [side * (face + 0.7), 3.9, near]], tone('side'));
    quad([[side * face, 0, stop], [side * SIDE, 0, stop], [side * SIDE, 3.9, stop], [side * face, 3.9, stop]], tone('side'));
    if (n < 5) for (const box of STOCK[(2 * n + (side > 0 ? 1 : 0)) % STOCK.length]) carton(box, side);
    for (const y of [0.12, 1.32, 2.52, 3.8]) quad([[side * face, y, near], [side * face, y, stop], [side * face, y + 0.11, stop], [side * face, y + 0.11, near]], tone('board'));
    for (const z of [near, mix(z0, stop, 0.5), stop]) if (z >= near) quad([[side * face, 0, z], [side * face, 3.91, z], [side * face, 3.91, z + 0.09], [side * face, 0, z + 0.09]], tone('board'));
  }
  /** A young fir in the yard, with snow on its left where the sun is */
  function fir(z, x, tall) {
    if (z < C.z + 2.2) return;
    const spot = (px, py) => at(x + px * tall, py * tall, z);
    if (light > 0) quad([[x - 0.1, 0.01, z], [x + 0.1, 0.01, z], [x + 2.3, 0.01, z - 1.6], [x + 0.7, 0.01, z - 1.9]], rgba('#a98cc0', 0.55 * light));
    for (const [low, high, wide] of [[0.1, 0.56, 0.3], [0.34, 0.8, 0.23], [0.58, 1, 0.16]]) {
      form(ctx, [spot(-wide, low), spot(wide, low), spot(0, high)], tone('fir'));
      form(ctx, [spot(-wide, low), spot(-wide * 0.35, low + 0.05), spot(0.02, high - 0.08), spot(0, high)], tone('cap'));
    }
  }
  /** One carton on the shelf: the side that looks at the aisle with tape and label, and the end that looks at us */
  function carton({ y, z, long, tall, tint, in: inside, label }, side) {
    const [from, to] = [Math.max(near + 0.02, z0 + z), z0 + z + long];
    if (to <= from + 0.05) return;
    const colour = mixHex(BOX_NIGHT[tint], BOX_DAWN[tint], light);
    const x = side * (face + 0.05 + inside);
    if (from > near + 0.03) quad([[x, y, from], [side * SIDE, y, from], [side * SIDE, y + tall, from], [x, y + tall, from]], mixHex(colour, tone('side'), 0.62));
    const [p, q] = [at(x, y, from), at(x, y + tall, to)];
    const low = z0 - C.z < 14;
    quad([[x, y, from], [x, y, to], [x, y + tall, to], [x, y + tall, from]], colour, ...(low ? [sh(p[0], 0, mix(p[0], q[0], 0.9), 0, side > 0 ? '#5c4680' : '#4c3c7c', 0.5)] : []));
    if (z0 - C.z > 40) return; // too far away for tape and labels
    const middle = (from + to) / 2;
    const half = 0.07;
    quad([[x, y + tall * 0.62, middle - half], [x, y + tall * 0.62, middle + half], [x, y + tall, middle + half], [x, y + tall, middle - half]], mixHex(colour, light > 0.5 ? '#fff0c8' : '#a9a4dc', 0.5));
    if (label) quad([[x, y + tall * 0.16, from + long * 0.12], [x, y + tall * 0.16, from + long * 0.4], [x, y + tall * 0.42, from + long * 0.4], [x, y + tall * 0.42, from + long * 0.12]], mixHex(colour, '#fff6e6', 0.6));
  }
  if (light < 1) glowLines(ctx, [-1, 1].filter(() => stop > near).map((side) => [at(side * (face - 0.02), 0.05, near), at(side * (face - 0.02), 0.05, stop)]), { on: 1 - light, w: Math.min(9, 0.03 * (LENS / (stop - C.z))), wide: 4 });
  if (robot) stands(ctx, C, at, z0, robot, light);
}
/** The robot of a hall with his shadow */
function stands(ctx, C, at, z0, robot, light) {
  const z = z0 + robot.back;
  if (z < C.z + 2.2) return;
  const h = (1.78 * LENS) / (z - C.z);
  const [x, y] = at(robot.x, 0, z);
  if (x < -h || x > W + h || h < 4) return;
  form(ctx, oval([x, y], 0.24 * h, 0.03 * h), rgba('#0a0f36', 0.5));
  if (light > 0 && z - 2.4 > C.z + 1.2) form(ctx, [[robot.x - 0.24, z], [robot.x + 0.24, z], [robot.x + 1.62, z - 2.2], [robot.x + 1.02, z - 2.35]].map(([px, pz]) => at(px, 0.01, pz)), rgba('#3c2c68', 0.5 * light)); // away from the sun
  const way = robot.x > 0 ? -1 : 1;
  if (h > 520) return worker(ctx, x, y, h, way, robot.lift, robot.on, light);
  // the ones further back are painted once for each step of their movement
  const steps = h > 160 ? 20 : h > 90 ? 10 : 5;
  const [lift, on, day] = [Math.round(robot.lift * steps) / steps, Math.round(robot.on * 2), Math.round(light * 4)];
  const picture = art(`s9 hall robot ${way} ${lift.toFixed(3)} ${on} ${day}`, 500, 340, (c) => worker(c, 250, 325, 280, way, lift, on / 2, day / 4), 1.3);
  const m = h / 280;
  ctx.drawImage(picture, x - 250 * m, y - 325 * m, 500 * m, 340 * m);
}
/** A robot with a torn carton in his arms. x, y = the middle between his feet, h = his height, way 1 = he looks right, lift 0..1 = he straightens up with it */
function worker(ctx, x, y, h, way, lift, on, day) {
  const step = Math.round(day * 12) / 12;
  const who = { shell: between(SHELL.moon.shell, SHELL.day.shell, step), joint: between(SHELL.moon.joint, SHELL.day.joint, step) };
  const lamp = [x - 700, y - 1000];
  const hands = -300 - 270 * lift;
  const down = 1 - lift;
  const paper = Object.fromEntries(Object.keys(KRAFT.night).map((name) => [name, mixHex(KRAFT.night[name], KRAFT.dawn[name], step)]));
  const size = h / 1000;
  robotS(ctx, x, y, h, { who, lamp, flip: way < 0, mind: on, eye: 1, ph: 0.05, amp: 0.4, crouch: 0.62 * down, bow: 0.42 * down, nod: 0.3 * down + 0.1,
    near: { to: [242, hands + 22], bend: 1, pose: 'flat', angle: 0.05 }, far: { to: [262, hands], bend: 1, pose: 'flat', angle: 0.05 },
    dressed: (c) => tornBox(c, 340, hands + 12 + 26 * down, 300, { light: paper, lamp: [(way * (lamp[0] - x)) / size, (lamp[1] - y) / size] }) }); // the carton lies between his two arms
}
const ROBOTS = [{ x: 1.75, back: 4.6 }, { x: -1.75, back: 4.4 }, { x: 1.55, back: 4.8 }, { x: -1.5, back: 4.4 }, { x: 1.5, back: 4.6 }, { x: -1.45, back: 4.4 }, { x: 1.4, back: 4.6 }];
const cameraAt = (t, s) => ({ x: -0.32 + 0.3 * s2(lin(s.a, s.b, t)), h: EYE, z: -0.4 + 2.3 * lin(s.a - 0.4, s.b + 0.6, t), yh: 505, mist: 0 }); // mist 0..1 = how much the light of yards and halls is evened out
/** from = the last hall that is drawn, beyond() = what lies behind the gate through which we leave */
function gates(ctx, t, s, C, { from = HALLS, beyond = null } = {}) {
  const first = s.w('morning');
  const [robot, brain, knows] = [s.w('robot'), s.w('brain'), s.w('knows')];
  form(ctx, plank(-120, -120, W + 240, H + 240), mixHex(NIGHT.sky, DAWN.sky, Math.round(16 * lin(first + 3.6, first + 5, t)) / 16));
  for (let n = from; n >= 0; n--) {
    const day = s2(lin(first + 0.1 + 0.36 * n, first + 1.3 + 0.36 * n, t));
    const mine = n === LAST - 1 ? { x: 3.8, back: 4 } : ROBOTS[n % ROBOTS.length]; // nobody stands in the gate through which we leave
    const start = mix(robot - 0.4, brain, clamp(n / 5));
    const lift = s2(lin(start, start + 0.75, t)) * 0.62 + 0.38 * s2(lin(knows - 0.1, knows + 0.3, t));
    hallAndYard(ctx, C, n, day, { ...mine, lift, on: came(t, start - 0.35, 0.35) }, n === LAST - 1 ? beyond : null);
  }
}
export const morning = (ctx, t, s) => gates(ctx, t, s, cameraAt(t, s));
/** We fly on through all halls and yards; the last gate is the frame of the next picture */
export const throughGates = () => ({ k: 'fn', lead: 0.84, dur: 1.1, fn(ctx, u, before, after, t, s) {
  if (u >= 1) return after(ctx);
  if (u <= 0) return before(ctx);
  const go = q4(u) * 0.5 + s2(u) * 0.5;
  const from = cameraAt(t, s);
  const k = W / OPEN_W; // in the end its opening is as large as the frame
  const exit = backOf(LAST - 1);
  const to = { x: 0, z: exit - LENS / k, yh: H - EYE * k };
  const C = { x: mix(from.x, to.x, go), h: EYE, yh: mix(from.yh, to.yh, go), z: mix(from.z, to.z, go), mist: 0.5 * s2(lin(0.04, 0.42, u)) }; // so that bright yards and dark halls do not flash as we fly through them
  const open = s2(lin(0, 0.2, u)); // it opens while it is still as small as a stamp
  gates(ctx, t, s, C, { from: open < 1 ? HALLS : LAST - 1, beyond() {
    if (open <= 0) return;
    const scale = LENS / (exit - C.z);
    const wide = OPEN_W * scale;
    const [x, y] = [960 - (OPEN_W / 2 + C.x) * scale, C.yh + (C.h - OPEN_H) * scale];
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y + OPEN_H * scale * (1 - open), wide, OPEN_H * scale * open);
    ctx.clip();
    ctx.translate(x, y);
    withUnit(wide / W, () => {
      ctx.scale(wide / W, wide / W);
      after(ctx);
    });
    ctx.restore();
  } });
  return null;
} });
