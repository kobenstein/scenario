// 9.12: a carton has torn open, and its table tennis balls run down the aisle into the dark while the robot stands there with open grippers. The torn box itself is used again in 9.13 and 9.14.
import { art, clamp, form, H, halo, lin, mix, orb, osc, P, prng, rgba, s2, scaled, sh, unit, W } from '../../../../bausatz/index.mjs';
import { came, crate, glowLines, kept, KRAFT, lay, shining, TAR, within } from './s9.mjs';
import { footLights, hallOf, thin } from './s9-hall.mjs';
import { eye } from './s1.mjs';
import { blend, matter, oval, part, plank, put, robotS, ROBOT_STRIDE, SHELL } from './signs.mjs';

// ── balls ──
const CELLULOID = matter('#d8dcf6', '#ffffff', '#6f78bc', '#ffffff');
/** One table tennis ball, painted once for the small ones and once for the large ones. The light comes from above */
const ballPicture = (r) => art(`s9 ball ${r}`, 2 * r + 4, 2 * r + 4, (c) => part(c, oval([r + 2, r + 2], r, r, 0, 90), CELLULOID, [r * 6, -r * 14], { edge: 0.1, wrap: 0.5, dark: 0.55 }));
export function ball(ctx, x, y, r) {
  const drawn = r * unit() > 34 ? 72 : 26;
  const half = (r * (drawn + 2)) / drawn;
  ctx.drawImage(ballPicture(drawn), x - half, y - half, 2 * half, 2 * half);
}

// ── the box ──
/** The torn side as a ragged hole, in units of its width */
export const RIP = [[-0.36, -0.7], [-0.2, -0.78], [-0.12, -0.66], [0.04, -0.72], [0.12, -0.56], [0.22, -0.5], [0.16, -0.36], [0.26, -0.2], [0.12, -0.12], [0.02, -0.02], [-0.14, -0.05], [-0.26, 0], [-0.3, -0.18], [-0.42, -0.3], [-0.34, -0.46]];
/** The balls that are still inside: a heap that slopes towards the hole */
const HEAP = (() => {
  const random = prng(9120);
  return Array.from({ length: 6 }, (_, row) => Array.from({ length: 8 }, (_, i) => [-0.44 + (i + (row % 2) / 2) * 0.092 + 0.022 * (random() - 0.5), -0.03 - (5 - row) * 0.078 * (1 - 0.075 * i) + 0.02 * (random() - 0.5)])).flat();
})();
/** A carton with a torn side. x, y = middle of its foot, w = its width in px, sunk = how far the heap in it has gone down, in widths */
export function tornBox(ctx, x, y, w, { light = KRAFT.night, lamp = [x + 500, y - 900], balls = true, angle = 0, sunk = 0 } = {}) {
  const h = w * 0.8;
  const spot = (px, py) => put([[px * w, py * w]], [x, y], angle)[0];
  crate(ctx, x, y, w, h, { light, lamp, angle, label: false });
  const hole = RIP.map(([px, py]) => spot(px, py));
  form(ctx, hole, '#0a0d30', sh(...spot(-0.3, -0.7), ...spot(0.1, -0.2), '#2a2358', 0.6));
  if (balls) within(ctx, (c) => hole.forEach(([hx, hy], i) => c[i ? 'lineTo' : 'moveTo'](hx, hy)), () => HEAP.forEach(([px, py]) => ball(ctx, ...spot(px, py + sunk), w * 0.052)));
  // flaps of cardboard that hang out of the tear
  const flap = (points, tint) => form(ctx, points.map(([px, py]) => spot(px, py)), tint, sh(...spot(points[0][0], points[0][1]), ...spot(points[2][0], points[2][1]), light.hot, 0.5));
  flap([[-0.36, -0.7], [-0.2, -0.78], [-0.3, -0.92], [-0.45, -0.82]], light.lit);
  flap([[0.12, -0.56], [0.22, -0.5], [0.36, -0.62], [0.24, -0.7]], light.ground);
  flap([[-0.3, -0.18], [-0.26, 0], [-0.46, 0.05], [-0.45, -0.1]], light.lit);
  flap([[0.12, -0.12], [0.02, -0.02], [0.18, 0.05], [0.28, -0.04]], light.ground);
}

// ── the place: we stand a little higher than he does, and the aisle leaves to the right ──
const A = eye({ at: [0.35, -5.6], h: 1.95, yaw: -0.2, yh: 300, f: 1400 });
const AISLE = [[33, 57], [0.4, 28]];
const FAR = A.to(0, 1.95, 60); // where the aisle ends in the dark
const aisle = () => kept('aisle', (c) => {
  hallOf(c, A, 'dark', { blocks: AISLE });
  form(c, plank(-100, 330, W + 200, H), null, orb(1210, 960, 900, '#3f7fc4', 0.42, 1.2), orb(640, 1010, 620, '#2f63a8', 0.4, 1.1));
  // the floor shines where the balls will run, and the end stays dark
  const lane = [[-1.5, -3.6], [1.5, -3.6], [1.5, 40], [-1.5, 40]].map(([x, z]) => A.to(x, 0, z));
  form(c, lane, null, sh(...A.to(0, 0, -1), ...A.to(0, 0, 17), '#4aa6d8', 0.36));
  halo(c, FAR[0], FAR[1] + 8, 150, '#050824', 0.9, { op: 'source-over' });
});
/** Foot and width of the torn box in the frame */
export const TORN = [800, 938, 440];
/** The hole in the box, as a circle for the way in */
export const HOLE = [TORN[0] - 0.08 * TORN[2], TORN[1] - 0.38 * TORN[2], 150];
const FRONT = -1.5; // metres: the balls drop out here, in front of the box

// They drop out of the hole, roll round the corner of the box and down the aisle until the dark has them
const BALLS = (() => {
  const random = prng(9121);
  return Array.from({ length: 120 }, (_, i) => ({
    late: 0.036 * i + 0.16 * random(), x0: -0.98 + 0.5 * random(), high: 0.32 + 0.5 * random(), x1: -0.05 + 1.35 * random() ** 0.9, out: 0.24 + 0.4 * random(), v: 1.5 + 2.3 * random(), hop: 0.16 + 0.34 * random(), beat: 4.6 + 1.6 * random(),
  }));
})();
function rolling(ctx, t, from, behind) {
  const all = BALLS.flatMap((one) => {
    const age = t - from - one.late;
    if (age <= 0) return [];
    const x = mix(one.x0, one.x1, s2(lin(0, 0.95, age)));
    const z = FRONT - one.out * Math.sin(Math.PI * clamp(age / 1.1)) + one.v * Math.max(0, age - 0.62) ** 1.3;
    if (z > 46 || behind !== (z > FRONT + 0.2)) return [];
    const y = age < 0.32 ? one.high * (1 - (age / 0.32) ** 2) : one.hop * Math.exp(-0.95 * age) * Math.abs(Math.sin(one.beat * (age - 0.32)));
    return [{ x, y: y + 0.066, z }];
  }).sort((a, b) => b.z - a.z);
  for (const { x, y, z } of all) {
    const k = A.size(x, z);
    const [px, floor] = A.to(x, 0, z);
    const r = 0.066 * k;
    if (px < -60 || px > W + 60) continue;
    const dim = 1 - 0.85 * lin(9, 42, z);
    ctx.save();
    ctx.globalAlpha *= dim;
    form(ctx, oval([px, floor], r * 1.15, r * 0.34, 0, 20), rgba('#04061c', 0.6 / (1 + 3 * Math.max(0, y - 0.066))));
    ball(ctx, px, A.to(x, y, z)[1], Math.max(1.6, r));
    ctx.restore();
  }
}
/** The clock under the roof: a dark board, its figures light up on their word */
function clock(ctx, t, on) {
  const x = 660;
  for (const dx of [-160, 150]) form(ctx, plank(x + dx, -110, 8, 190), '#0a1040');
  part(ctx, plank(x - 270, 78, 540, 176, 16), TAR, [x, 900], { edge: 0.05 });
  form(ctx, plank(x - 248, 100, 496, 132, 8), '#060a26');
  if (on > 0) halo(ctx, x, 166, 460, P.amber, 0.3 * on, { flat: 0.6 });
  shining(ctx, '2:00 AM', x, 212, { size: 134, a: on });
}
const HE = { x: 380, y: 946, h: 640 };
export function puzzled(ctx, t, s) {
  const slow = 1 + 0.05 * s2(lin(s.a - 0.5, s.b + 0.3, t));
  const from = s.a - 0.7;
  scaled(ctx, 900 * (1 - slow), 640 * (1 - slow), slow, (c) => {
    lay(c, aisle());
    glowLines(c, footLights(A, AISLE), { w: thin });
    clock(c, t, came(t, s.w('two') - 0.04, 0.22));
    const [meets, cannot] = [s.w('meets'), s.w("can't")];
    const walk = lin(s.a - 0.6, meets - 0.1, t);
    const x = mix(-420, HE.x, 1 - (1 - walk) ** 1.5);
    const stop = came(t, meets - 0.5, 0.5);
    const ask = came(t, meets - 0.05, 0.5);
    // one ball rolls against his foot, he looks at it, then after the others
    const [start, touch] = [meets + 0.25, cannot - 0.35];
    const down = came(t, touch, 0.3) * (1 - came(t, cannot + 0.3, 0.4));
    const after = came(t, cannot + 0.35, 0.5);
    rolling(c, t, from, true);
    tornBox(c, ...TORN, { light: KRAFT.night, lamp: [1500, 100], sunk: 0.13 * lin(from + 0.8, s.b, t) });
    halo(c, x + 40, HE.y - 4, 420, P.c2, 0.5, { flat: 0.3 });
    form(c, oval([x - 30, HE.y + 2], 170, 17), rgba('#04061c', 0.55));
    const hold = 12 * osc(t, 1, 0, 1.4);
    // his last step ends with one foot in front of the other
    robotS(c, x, HE.y, HE.h, { who: SHELL.moon, lamp: [900, 0], ph: (x - HE.x) / (ROBOT_STRIDE * HE.h) + 0.05, amp: mix(1, 0.42, stop), mind: 0.75 + 0.25 * osc(t, 1, 0, 3) * ask, bow: 0.13 * ask, nod: 0.12 * ask + 0.42 * down - 0.05 * after, look: mix(1, 0.72, after),
      near: { to: [mix(230, 352, ask) - 24 * down, mix(-560, -560, ask) + hold], bend: -1, pose: blend('rest', 'reach', ask), angle: 0.25 },
      far: { to: [mix(210, 392, ask) - 24 * down, mix(-540, -690, ask) - hold], bend: -1, pose: blend('rest', 'reach', ask), angle: 0.05 } });
    rolling(c, t, from, false);
    const roll = lin(start, touch, t);
    if (roll > 0) {
      const back = t > touch ? 22 * (1 - Math.exp(-4 * (t - touch))) : 0;
      const at = mix(TORN[0] - 90, HE.x + 158, 1 - (1 - roll) ** 1.4) + back;
      form(c, oval([at, 968], 26, 7), rgba('#04061c', 0.6));
      ball(c, at, 948, 23);
    }
  });
}
