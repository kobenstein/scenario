// Place 17, rows 2.24 to 2.27: the germ, hard as marbles. A truckload of sand, one golden grain, a sleeping mouse, and a dish that says who has had it so far.
import {
  art, blob, flatLook, form, H, halo, limb, lin, memo, mix, orb, osc, personF, prng, q4, ring, s2, scaled, sh, W, words, xo,
} from '../../../../bausatz/index.mjs';
import { line, lit } from './line.mjs';
import { AMBER, GOLD, LINE, WHO } from './look.mjs';
import { ALL, box, contact, eye, litPlate, sheet } from './s2a_parts.mjs';
import { pill } from './s2a_mirror.mjs';
import { coil } from './s2a_tape.mjs';
import { footUp, gloveAt, palmAt, reelAt, twoHands } from './s2a_ward.mjs';

// ── things ──
const VIOLET = ['#6a4cae', '#e6d3ff', '#22124e'];
const marbleArt = (dead) => memo(`2a marble ${dead}`, () => art(`2a marble ${dead}`, 340, 340, (c) => {
  c.scale(1.7, 1.7);
  if (dead) {
    form(c, (q) => { q.arc(100, 100, 84, 0, 7); }, '#2a3a5c', sh(100, 200, 100, 90, '#54688e', 0.5));
    form(c, (q) => { q.arc(100, 100, 66, 0, 7); }, '#1a2747');
    return;
  }
  form(c, (q) => q.arc(100, 100, 94, 0, 7), VIOLET[0], sh(150, 196, 96, 80, VIOLET[2], 0.95), sh(30, 10, 90, 92, VIOLET[1], 0.75));
  form(c, (q) => q.ellipse(68, 58, 23, 14, -0.7, 0, 7), '#ffffff');
}));
/** One ball of the germ */
export const marble = (ctx, x, y, r, dead = false) => ctx.drawImage(marbleArt(dead), x - r * 1.064, y - r * 1.064, r * 2.128, r * 2.128);

/** The cluster: places of its balls [x, y, z] in radii of a ball, from the back to the front */
const GRAPE = (() => {
  const random = prng(151);
  const list = [];
  for (let tries = 0; tries < 6000 && list.length < 46; tries++) {
    const [a, b, far] = [random() * 6.283, Math.acos(2 * random() - 1), 3.5 * random() ** 0.4];
    const p = [far * Math.sin(b) * Math.cos(a) * 1.22, far * Math.cos(b) * 0.94, far * Math.sin(b) * Math.sin(a) * 0.8];
    if (list.every((q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) > 1.44)) list.push(p);
  }
  return list.sort((a, b) => a[2] - b[2]);
})();

// ── 2.24 · nothing gets through ──
const FLOOR = 884;
const CLUSTER = { x: 1440, y: 418, r: 130, foot: 930 }; // so big that it leaves the picture at the top and on the right
const under = () => memo('2a under the lens', () => art('2a under the lens', W + 120, H + 120, (c) => {
  c.drawImage(litPlate('under the lens', W + 120, H + 120, [900, 460], 760, [[0, '#0d2446'], [0.4, '#1f5a72'], [0.75, '#5fae9f'], [1, '#b9ecd0']], { low: 0.05, high: 0.93, seed: 152 }), 0, 0);
  // the floor runs towards us, the light of the wall lies on it
  c.drawImage(litPlate('under the lens floor', W + 120, 460, [900, 20], 860, [[0, '#0a1c3c'], [0.4, '#1a4866'], [0.75, '#4f9c94'], [1, '#a9e2c6']], { flat: 0.34, low: 0.06, high: 0.95, power: 1.2, seed: 161 }), 0, 780);
  form(c, box(0, 774, W + 120, 10), '#123a5a', sh(300, 0, 960, 0, '#8fd4bc', 0.7));
}));
const COLOURS = [['#efe6cf', '#e0a45c'], ['#efe6cf', '#5fc39a'], ['#d9e4ee', '#5f86b8'], ['#efe6cf', '#c98a9c']];
const SHOTS = 40;
const LONG = 128;
/** Where capsule n comes to lie: a heap at the foot of the germ, filled row by row but not in order */
const LIES = (() => {
  const random = prng(153);
  const list = [];
  for (let row = 0; list.length < SHOTS; row++) {
    const count = 12 - 2 * row; // 12 + 10 + 8 + 6 + 4
    const places = Array.from({ length: count }, (_, i) => [random(), [800 + (i - (count - 1) / 2) * 76 + 26 * (random() - 0.5), 972 - row * 38 + 10 * random(), (random() - 0.5) * 1.1]]);
    list.push(...places.sort((a, b) => a[0] - b[0]).map(([, one]) => one));
  }
  return list.slice(0, SHOTS);
})();
const MOUTH = [440, 764]; // of the pill bottle
const AIR = [0.34, 0.6]; // seconds a capsule needs up to the germ and back down to the floor
const when = (n, w) => mix(w.first, w.last, (n / (SHOTS - 1)) ** 0.9);
/** One capsule after the other flies out of the bottle, springs off the germ and falls on the heap before its foot */
const capsules = (ctx, t, w) => {
  const random = prng(154);
  for (let n = 0; n < SHOTS; n++) {
    const hit = when(n, w);
    const [a, colours, spin] = [(random() - 0.45) * 1.7, COLOURS[Math.floor(random() * 4)], 5 + 4 * random()];
    const point = [CLUSTER.x - Math.cos(a) * CLUSTER.r * 4.5, CLUSTER.y + Math.sin(a) * CLUSTER.r * 3];
    if (t < hit - AIR[0]) continue;
    if (t < hit) {
      const u = lin(hit - AIR[0], hit, t);
      const bow = 4 * u * (1 - u) * 90;
      pill(ctx, mix(MOUTH[0], point[0], u), mix(MOUTH[1], point[1], u) - bow, LONG, mix(-0.5, 0.5 + a, u), colours);
      continue;
    }
    const [lx, ly, angle] = LIES[n];
    const u = lin(hit, hit + AIR[1], t);
    const x = mix(point[0], lx, 1 - (1 - u) ** 1.4) - 120 * Math.sin(Math.PI * u) * (1 - u);
    const y = mix(point[1], ly, u * u) - 90 * Math.sin(Math.PI * u) * (1 - u) - 16 * Math.sin(Math.PI * lin(hit + AIR[1], hit + AIR[1] + 0.16, t));
    pill(ctx, x, y, LONG, angle - (1 - u) * spin, colours);
    const flash = lin(hit, hit + 0.16, t); // short strokes where it sprang off
    if (flash < 1) for (const b of [-0.9, 0, 0.9]) {
      const way = Math.PI + b - a * 0.4;
      const reach = (far) => [point[0] + Math.cos(way) * far, point[1] + Math.sin(way) * far];
      form(ctx, limb([reach(30 + 60 * flash), reach(62 + 90 * flash)], [5 * (1 - flash), 2 * (1 - flash)]), '#fff6e6');
    }
  }
};
/** The pill bottle has fallen over in front of us, half out of the picture. kick 0..1 = the recoil, full 1..0 = how many are still in it */
function vial(ctx, t, kick, full) {
  const angle = -0.42 - 0.03 * kick;
  const at = [MOUTH[0] - 330 * Math.cos(angle) - 16 * kick, MOUTH[1] - 330 * Math.sin(angle) + 10 * kick];
  contact(ctx, 190, 1050, 420, '#061028', 0.8, 0.16);
  scaled(ctx, ...at, 1, (c) => {
    form(c, (q) => { q.roundRect(-620, -186, 860, 372, 70); }, '#2f6f9c', sh(0, -210, 0, 10, '#cdeefa', 0.8), sh(0, 210, 0, 20, '#0d2148', 0.85));
    form(c, (q) => { q.roundRect(-600, -160, 820, 320, 56); }, '#153a66', (q) => { // looking through its wall: what is still in it
      const random = prng(162);
      for (let n = 0; n < 26; n++) {
        const [px, py, turn, colours] = [-420 + 600 * random(), 126 - 150 * random() * random() * 2, (random() - 0.5) * 2, COLOURS[Math.floor(random() * 4)]];
        const left = s2(lin(0, 1.6, n - 26 * full + 1.6)); // it slides out through the neck
        if (left < 1) pill(q, mix(px, 420, left) + 14 * kick * Math.sin(n), mix(py, 0, left) - 12 * kick * Math.abs(Math.cos(n * 2)), LONG, mix(turn, 0, left), colours);
      }
    }, sh(0, -180, 0, -60, '#9fd6ec', 0.55), sh(0, 180, 0, 110, '#0d2148', 0.6));
    form(c, (q) => q.roundRect(-600, -148, 780, 24, 12), '#d9f6ff', (q) => { q.globalAlpha *= 0.4; });
    form(c, (q) => q.roundRect(-560, -90, 440, 200, 12), '#f0eadb', sh(0, -100, 0, 0, '#ffffff', 0.7), sh(0, 130, 0, 0, '#7f86a8', 0.7)); // the label
    for (const [y, long] of [[-44, 300], [0, 360], [44, 240]]) form(c, (q) => q.roundRect(-520, y - 8, long, 16, 8), '#8d9cb8');
    form(c, (q) => q.roundRect(226, -128, 96, 256, 18), '#3f86b0', sh(0, -140, 0, 0, '#d9f6ff', 0.85), sh(0, 140, 0, 20, '#0d2148', 0.8)); // neck
    for (const x of [246, 276]) form(c, box(x, -128, 7, 256), '#22567f');
    form(c, (q) => q.ellipse(324, 0, 26, 122, 0, 0, 7), '#0c2348', sh(300, -130, 330, 0, '#bfe9f6', 0.7));
  }, angle);
}
const hits = (s) => ({ first: s.w('germ') + 0.5, last: s.w('work') + 0.08 });
export function hardGerm(ctx, t, s, { grown = 1, heap: withHeap = true } = {}) {
  const w = hits(s);
  const name = s.w('MRSA');
  form(ctx, ALL, '#0d2446');
  ctx.drawImage(under(), -60 + 10 * osc(t), -60);
  halo(ctx, CLUSTER.x - 100, CLUSTER.y, 760, '#a98af0', 0.42 * grown, { grain: 0.2 });
  contact(ctx, CLUSTER.x, CLUSTER.foot + 6, 720, '#081430', 0.85 * grown, 0.12);
  // it sits there like a rock: whatever hits it, not one ball moves
  const near = 1 + 0.05 * lin(s.a, s.b, t);
  GRAPE.forEach(([x, y, z], i) => {
    const own = s2(lin(0.5 * (i / GRAPE.length), 0.5 + 0.5 * (i / GRAPE.length), grown));
    marble(ctx, CLUSTER.x + x * CLUSTER.r * near, CLUSTER.foot + (CLUSTER.y - CLUSTER.foot + y * CLUSTER.r) * near, CLUSTER.r * near * (0.94 + 0.05 * z) * own);
  });
  words(ctx, t, [{ w: 'MRSA', t: name - 0.05 }], 84, 262, { size: 190, color: '#f0e6ff' });
  if (!withHeap) return;
  capsules(ctx, t, w);
  shoots(ctx, t, w);
}
/** The bottle at time t, with the recoil of every shot */
function shoots(ctx, t, w) {
  let kick = 0;
  for (let n = 0; n < SHOTS; n++) kick = Math.max(kick, t < when(n, w) - AIR[0] ? 0 : 1 - lin(0, 0.12, t - when(n, w) + AIR[0]));
  vial(ctx, t, kick, 1 - 0.75 * lin(w.first, w.last, t));
}
/** 2.23 → 2.24: the glove comes at us, and from its rim to its fingertips it becomes a window: in it sits the germ */
export function intoTheGlove(ctx, u, { t, s }, next) {
  const [px, py] = palmAt(t, s);
  const share = u ** 2.2 * 0.4 + 0.6 * s2(u);
  const k = 1 + 13 * share ** 1.5;
  const [x, y] = [mix(px, 900, share), mix(py, 540, share)];
  const old = sheet(0, (c) => twoHands(c, t, s));
  scaled(ctx, x - px * k, y - py * k, k, (c) => c.drawImage(old, 0, 0));
  const runs = s2(lin(0.12, 0.72, u));
  if (runs <= 0) return;
  const fresh = sheet(1, (c) => hardGerm(c, t, next, { grown: s2(lin(0.2, 0.95, u)) }));
  if (runs >= 1 && k > 12) { ctx.drawImage(fresh, 0, 0); return; }
  const { palm, size, way, path } = gloveAt(t, s, [x, y], k);
  // the window ends in a bow round the hand, like the rim before it
  const edge = mix(-0.75, 0.75, runs) * size;
  const bow = (more) => Array.from({ length: 25 }, (_, i) => i / 12 - 1).map((v) => {
    const [a, b] = [edge + more - 0.1 * size * (1 - v * v), v * size];
    return [palm[0] + way[0] * a - way[1] * b, palm[1] + way[1] * a + way[0] * b];
  });
  const behind = [[palm[0] - way[0] * 4 * size + way[1] * 4 * size, palm[1] - way[1] * 4 * size - way[0] * 4 * size], [palm[0] - way[0] * 4 * size - way[1] * 4 * size, palm[1] - way[1] * 4 * size + way[0] * 4 * size]];
  form(ctx, path, null, (c) => {
    form(c, [...bow(0.03 * size), behind[1], behind[0]], '#e6fff2');
    form(c, [...bow(0), behind[1], behind[0]], null, (q) => q.drawImage(fresh, 0, 0));
  });
}

// ── 2.25 · forty-six billion grains ──
const SAND = ['#94593a', '#ffd38c', '#331a30'];
const LEDGE = 352; // the edge the truck stands on, high above us
const [TOP, FOOT] = [830, 842]; // the hill: x of its top, y of its foot. We stand at the bottom of it and look up
const TRUCK = { k: 0.68, x: 34 };
const LAMPS = [TRUCK.x + TRUCK.k * 196, LEDGE - TRUCK.k * 426]; // the two work lights above its cab, all the light there is
const yard = () => memo('2a yard', () => art('2a yard', W + 120, H + 120, (c) => {
  c.drawImage(litPlate('yard sky', W + 120, H + 120, [LAMPS[0] + 180, LAMPS[1] + 160], 1000, [[0, '#17112c'], [0.3, '#3a2140'], [0.62, '#874a3e'], [1, '#f0ac68']], { low: 0.1, high: 0.96, power: 1.1, seed: 155 }), 0, 0);
  c.translate(60, 60);
  // other hills far behind, the lamps only touch their edges
  for (const [x, y, w, tone] of [[1640, 640, 520, '#2c1a33'], [1230, 716, 420, '#3a2036']]) form(c, [[x - w, FOOT], [x - w * 0.42, y + 66], [x - 30, y], [x + 40, y + 6], [x + w * 0.5, y + 84], [x + w, FOOT]], tone, sh(x - w * 0.55, y - 20, x - w * 0.36, y + 60, '#c97f54', 0.6));
  c.drawImage(litPlate('yard ground', W + 120, 320, [1420, 60], 880, [[0, '#1f1230'], [0.35, '#5a3038'], [0.7, '#b56c44'], [1, '#f0b26c']], { flat: 0.32, low: 0.1, high: 1.02, power: 1.3, seed: 191 }), -60, FOOT - 14);
  const random = prng(192);
  for (let i = 0; i < 90; i++) { // stones and wheel tracks
    const [x, d, r] = [-60 + 2040 * random(), random(), random()];
    const y = FOOT + 210 * d * d + 14;
    const size = (3 + 9 * r) * (0.5 + d);
    form(c, limb([[x + size * 0.6, y + size * 0.3], [x + size * 4, y + size * 1.7]], [size * 0.7, size * 0.3]), '#2a1630');
    form(c, (q) => q.ellipse(x, y, size, size * 0.62, 0.2, 0, 7), '#5e3638', sh(x - size, y - size, x + size * 0.2, y + size * 0.2, '#ffc583', 0.85));
  }
  // the edge the truck stands on: concrete, seen from below, so nearly all of it lies in the dark
  form(c, [[-60, LEDGE], [430, LEDGE], [404, FOOT + 6], [-60, FOOT + 60]], '#291831', sh(470, 0, 330, 0, '#8a4d42', 0.55), sh(0, FOOT + 60, 0, 520, '#120b20', 0.85));
  for (let i = 1; i < 5; i++) form(c, box(-60, LEDGE + i * 92, 480, 4), '#170e24');
  form(c, box(-60, LEDGE - 4, 512, 26), '#5e3640', sh(0, LEDGE - 10, 0, LEDGE + 8, '#ffcf92', 0.85));
}));
/** The hill at growth g: its outline from the left foot over the top to the right foot, and back in a bow that comes down close to us */
const hill = (g) => {
  const [high, left, right] = [70 + 432 * g, 260 + 610 * g, 260 + 580 * g];
  const at = (u) => TOP + u * (u < 0 ? left : right);
  const over = Array.from({ length: 49 }, (_, i) => {
    const u = i / 24 - 1;
    const slope = Math.max(0, 1 - Math.abs(u) ** 1.2) ** 1.1;
    return [at(u), FOOT - high * slope * (1 + 0.012 * Math.sin(i * 0.9) + 0.006 * Math.sin(i * 2.3))];
  });
  const front = Array.from({ length: 35 }, (_, i) => { const u = 1 - (i + 1) / 18; return [at(u), FOOT + (24 + 190 * g) * (1 - u * u) ** 1.7 + 4 * Math.sin(i * 1.7) * (1 - u * u)]; });
  return [...over, ...front];
};
const grains = () => memo('2a grains', () => art('2a grains', 1800, 760, (c) => {
  const random = prng(156);
  form(c, box(0, 0, 1800, 760), SAND[0]);
  for (let i = 0; i < 9000; i++) {
    c.fillStyle = ['#ffeec4', '#b98a5c', '#8f6248', '#f3d29a'][i % 4];
    const r = 1 + 1.8 * random();
    c.fillRect(random() * 1800, random() * 760, r, r);
  }
}));
function truck(ctx, t, x, y, tip, shake) {
  const wheel = (wx) => {
    form(ctx, (c) => c.arc(wx, y - 48, 50, 0, 7), '#141a30', sh(wx, y - 100, wx, y - 50, '#5a688c', 0.5));
    form(ctx, (c) => c.arc(wx, y - 48, 23, 0, 7), '#9fb0bc', orb(wx - 8, y - 58, 18, '#ffffff', 0.7));
  };
  contact(ctx, x + 180, y + 4, 330, '#1a1a2c', 0.8, 0.1);
  form(ctx, box(x - 20, y - 104, 440, 30), '#24304c', sh(0, y - 108, 0, y - 80, '#8fa0b8', 0.5));
  ctx.save(); // the body tips backwards over its rear axle
  ctx.translate(x + 410, y - 104);
  ctx.rotate(0.72 * tip + shake);
  form(ctx, [[-290, 0], [-330, -176], [30, -176], [46, -30], [16, 0]], '#2f8f78', sh(0, -190, 0, -90, '#c9ffe4', 0.75), sh(0, 10, 0, -90, '#0d4a4a', 0.75));
  for (let i = 0; i < 5; i++) form(ctx, box(-268 + i * 64, -166, 12, 160), '#1f6a5c', sh(-272 + i * 64, 0, -262 + i * 64, 0, '#a7ecca', 0.6));
  form(ctx, (c) => blob(c, [[-320, -174], [-230, -216 + 30 * tip], [-120, -230 + 46 * tip], [0, -206 + 26 * tip], [30, -174]]), SAND[0], sh(0, -240, 0, -180, SAND[1], 0.8));
  ctx.restore();
  form(ctx, limb([[x + 170, y - 100], [x + 190 + 40 * tip, y - 100 - 160 * tip]], [13, 9]), '#9fb0bc', sh(x + 190, 0, x + 170, 0, '#f4fbff', 0.7));
  form(ctx, (c) => c.roundRect(x - 170, y - 268, 172, 200, [44, 14, 8, 8]), '#2f8f78', sh(0, y - 280, 0, y - 180, '#c9ffe4', 0.8), sh(0, y - 50, 0, y - 150, '#0d4a4a', 0.7));
  form(ctx, (c) => c.roundRect(x - 150, y - 244, 96, 82, [30, 8, 8, 8]), '#14365a', sh(x - 160, y - 250, x - 90, y - 180, '#d8f6ee', 0.6));
  halo(ctx, x - 172, y - 104, 70, AMBER.light, 0.8, { grain: 0.1 });
  for (const wx of [x - 96, x + 230, x + 346]) wheel(wx);
}
/** The truck, small and high above us, with two work lights over its cab. Returns where the sand leaves it */
function truckAbove(ctx, t, tip, shake) {
  const { k, x } = TRUCK;
  scaled(ctx, x, LEDGE, k, (c) => {
    form(c, box(190, -440, 13, 300), '#241630', sh(206, 0, 194, 0, '#ffc583', 0.6));
    truck(c, t, 170, 0, tip, shake);
    form(c, box(142, -444, 108, 12), '#241630');
    for (const lx of [164, 228]) { form(c, (q) => q.arc(lx, -426, 27, 0, 7), '#241630'); form(c, (q) => q.arc(lx + 3, -424, 20, 0, 7), '#fff6d8'); }
  });
  const [a, out] = [0.72 * tip, [40, -44]];
  return [x + k * (580 + out[0] * Math.cos(a) - out[1] * Math.sin(a)), LEDGE + k * (-104 + out[0] * Math.sin(a) + out[1] * Math.cos(a))];
}
const sandWhen = (s) => ({ forty: s.w('forty-six'), billion: s.w('billion'), program: s.w('a program'), picked: s.w('picked'), one: s.w('one') });
/** The grain at the tip of the line at the end of 2.25 */
const HELD = [1010, 214];
/** How much of the sand has been poured, and how far the hill has grown */
const poured = (t, w) => {
  const pours = lin(w.forty - 0.7, w.program - 0.3, t);
  return [pours, s2(pours) * 0.5 + pours * 0.5];
};
/** Sand that shoots out of the truck at `from` and falls onto the top of the hill. head, tail 0..1: how far the first of it has come, and the last */
function pouring(ctx, t, from, to, head, tail) {
  const via = [mix(from[0], to[0], 0.62), from[1] + 0.1 * (to[1] - from[1])];
  const at = (u) => [(1 - u) ** 2 * from[0] + 2 * u * (1 - u) * via[0] + u * u * to[0], (1 - u) ** 2 * from[1] + 2 * u * (1 - u) * via[1] + u * u * to[1]];
  const way = Array.from({ length: 9 }, (_, i) => at(mix(tail, head, i / 8)));
  form(ctx, limb(way, way.map((_, i) => (1 - tail) * mix(15, 44, mix(tail, head, i / 8)) + 2 * Math.sin(t * 31 + i * 2))), SAND[0], (c) => {
    for (let n = -1; n < 3; n++) c.drawImage(grains(), 0, ((t * 1300) % 700) - 760 + n * 700);
  }, sh(from[0] - 20, from[1] - 60, from[0] + 170, from[1] + 90, SAND[1], 0.95), sh(to[0] - 90, 0, to[0] + 30, 0, SAND[1], 0.6)); // the lamps shine through it from the left
  // loose grains beside it
  const random = prng(163);
  for (let i = 0; i < 60; i++) {
    const [u, off, r] = [(t * 1.7 + random()) % 1, (random() - 0.5) * 2, 2 + 2.6 * random()];
    if (u > head || u < tail) continue;
    const [x, y] = at(u);
    form(ctx, (c) => c.arc(x + off * (34 + 60 * u), y - off * 24, r, 0, 7), SAND[i % 2]);
  }
}
/** The light of the two lamps in the dust: it runs over the hill and past you, down to us */
function dusty(ctx, t, thick) {
  const [x, y] = LAMPS;
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (const [a, b, strong] of [[0.1, 0.72, 0.16], [0.24, 0.56, 0.16]]) {
    const far = (angle) => [x + 2400 * Math.cos(angle), y + 2400 * Math.sin(angle)];
    ctx.save();
    ctx.globalAlpha *= strong * thick;
    form(ctx, [[x, y - 12], far(a), far(b), [x, y + 12]], null, sh(x + 60, y + 30, x + 1300, y + 640, '#ffc583', 1, 1.2));
    ctx.restore();
  }
  ctx.restore();
  for (let i = 0; i < 5; i++) halo(ctx, 420 + i * 190 + 30 * osc(t, 1, i), 330 + 60 * (i % 2) + 24 * osc(t, 1, i + 4), 300 + 40 * i, '#e39a5e', 0.2 * thick, { flat: 0.6, grain: 0.5 }); // dust that hangs in it
  halo(ctx, x, y, 420, '#ffd594', 0.8, { grain: 0.2 });
  halo(ctx, x, y, 150, '#fff6d8', 1, { grain: 0 });
  for (const side of [-1, 1]) { halo(ctx, x + side * 22, y, 60, '#ffffff', 1, { grain: 0 }); form(ctx, (c) => c.arc(x + side * 22, y, 14, 0, 7), '#ffffff'); }
}
/** You with your back to us, and the shadow that the lamps throw from your feet down to us */
function smallYou(ctx, t, nod) {
  const [x, y, h] = [1500, 912, 372];
  const [dx, dy] = [450, 262];
  const pose = { t, hair: WHO.you.hair, back: 1, away: 0.5, arms: 'down', nod };
  ctx.save();
  ctx.transform(h / 1000, 0.03, -dx / 1000, -dy / 1000, x, y);
  ctx.globalAlpha *= 0.8;
  personF(ctx, 0, 0, 1000, { ...pose, look: flatLook('#1a0f28') });
  ctx.restore();
  contact(ctx, x + 12, y + 2, 90, '#120a1c', 0.8, 0.16);
  personF(ctx, x, y, h, { ...pose, look: WHO.you.look, l: 1, r: 0.05 });
}
/** Close to us: a shovel stuck in the ground. That is what you would have to search with */
function shovel(ctx) {
  const [x, y] = [1846, 1010];
  const top = [1770, 300];
  form(ctx, limb([[x + 20, y + 60], [x + 200, y + 150]], [60, 20]), '#1a0f28');
  form(ctx, limb([[x, y - 160], [mix(x, top[0], 0.5), mix(y - 160, top[1], 0.5)], top], [17, 15, 15]), '#6b3a34', sh(x - 90, 700, x - 22, 700, '#ffc583', 0.95), sh(x + 20, 640, x - 30, 640, '#24122a', 0.7));
  form(ctx, limb([[top[0] - 74, top[1] + 8], [top[0] + 72, top[1] - 10]], [19, 19]), '#6b3a34', sh(0, top[1] - 24, 0, top[1] + 8, '#ffd9a0', 0.9), sh(0, top[1] + 30, 0, top[1], '#24122a', 0.7));
  form(ctx, (c) => blob(c, [[x - 92, y - 176, 1], [x - 20, y - 196], [x + 78, y - 190, 1], [x + 112, y + 20], [x + 60, y + 150], [x - 60, y + 130], [x - 110, y - 10]]), '#4c4356', sh(x - 130, y - 80, x + 10, y - 40, '#ffd9a8', 0.85), sh(x + 140, y + 60, x + 10, y - 20, '#171022', 0.85));
  form(ctx, limb([[x - 4, y - 190], [x + 8, y - 60], [x + 10, y + 40]], [20, 13, 3]), '#6f5f6c', sh(x - 26, 0, x + 6, 0, '#ffe3b8', 0.8));
}
export function sandHill(ctx, t, s, { grain = true, heap = true } = {}) {
  const w = sandWhen(s);
  form(ctx, ALL, '#1a1028');
  ctx.drawImage(yard(), -60, -60);
  const [pours, g] = poured(t, w);
  const running = pours > 0 && t < w.program - 0.1;
  const tip = s2(lin(w.forty - 1.1, w.forty - 0.4, t)) * (1 - 0.3 * s2(lin(w.program - 0.3, w.program + 0.5, t)));
  const mouth = truckAbove(ctx, t, tip, running ? 0.006 * Math.sin(t * 50) : 0);
  if (g > 0.001) contact(ctx, TOP + 60, FOOT + 40 + 100 * g, 330 + 700 * g, '#170d22', 0.75, 0.16);
  const buried = s2(lin(w.billion, w.billion + 0.5, t)); // the capsules lie where they fell, until the sand has pushed them under
  const pressed = 1 - 0.55 * buried; // they give way towards the middle of the hill, so the sand covers the last one before they are gone
  if (heap && buried < 1) scaled(ctx, (TOP + 20) * (1 - pressed), 950 * (1 - pressed), pressed, (c) => capsules(c, 1e6, { first: 0, last: 1 }));
  const shape = hill(g);
  const top = [TOP, shape[24][1]];
  const [dip, out] = [s2(lin(w.program - 0.1, w.picked - 0.28, t)), s2(lin(w.picked - 0.12, w.one - 0.02, t))];
  // the first of the sand is in the air for a moment, the last too
  const [head, tail] = [lin(w.forty - 0.7, w.forty - 0.4, t) ** 1.5, lin(w.program - 0.45, w.program - 0.1, t) ** 1.5];
  if (running) pouring(ctx, t, mouth, [top[0], top[1] + 70], head, tail); // its end is lost behind the top of the hill
  // the lamps are on the left behind it: the slope towards them is bright, the one towards us goes dark
  if (g > 0.001) form(ctx, shape, SAND[0], (c) => { c.drawImage(grains(), 0, H - 760); c.drawImage(grains(), 60, H - 1420); }, (c) => {
    const [size, low] = [0.3 + 0.7 * g, FOOT + 24 + 190 * g];
    // a ridge comes down from the top towards us, on its right begins the shade
    const ridge = Array.from({ length: 41 }, (_, i) => { const u = i / 40; return [TOP + size * (190 * u ** 1.3 + (40 * Math.sin(u * 8.5) + 13 * Math.sin(u * 23) + 5 * Math.sin(u * 61)) * u ** 0.7), mix(top[1] - 6, low + 20, u)]; });
    form(c, [...ridge, [W + 100, low + 20], [W + 100, top[1] - 80], [TOP, top[1] - 80]], 'rgba(95,49,56,0.86)', sh(TOP + 620 * size, 0, TOP + 40, 0, SAND[2], 0.95), sh(0, low + 30, 0, FOOT - 120 * size, SAND[2], 0.6));
    form(c, [...ridge, [TOP - 100, low + 40], [-100, low + 40], [-100, top[1] - 80], [TOP, top[1] - 80]], null, sh(TOP - 560 * size, top[1] + 60 * size, TOP + 60 * size, low - 40, SAND[1], 0.95), sh(0, low + 10, 0, low - 170 * size, '#5f3138', 0.7));
  });
  if (running) {
    // what jumps off where it lands
    const random = prng(157);
    for (let i = 0; i < 70; i++) {
      const age = (t * 1.5 + random()) % 1;
      const way = (random() - 0.5) * 2;
      const [up, r] = [random(), 2 + 3 * random()];
      if (head >= 1 && tail <= 0) form(ctx, (c) => c.arc(top[0] + way * 360 * age, top[1] - 90 * Math.sin(Math.PI * age * 0.9) * up + 260 * age * age, r, 0, 7), i % 2 ? SAND[1] : SAND[0]);
    }
  }
  smallYou(ctx, t, 0.6 * s2(lin(w.forty, w.billion + 0.5, t)));
  dusty(ctx, t, 0.6 + 0.4 * s2(lin(w.forty - 0.5, w.billion, t)));
  shovel(ctx);
  words(ctx, t, [{ w: '46', t: w.forty - 0.04 }, { w: 'BILLION', t: w.billion - 0.04 }], 1360, 224 - 340 * s2(lin(w.program - 0.35, w.program + 0.05, t)), { size: 200, align: 'center', color: '#fff6dc' });

  // the line goes in like a needle and comes out with one grain
  if (t > w.program - 0.42) {
    const from = [1330, -120];
    const goal = [850, 560];
    const deep = dip * (1 - out);
    const tipAt = [mix(mix(from[0], goal[0], dip), HELD[0], out), mix(mix(from[1], goal[1], dip), HELD[1], out)];
    const start = [mix(from[0], 1180, out), -120];
    const spine = Array.from({ length: 30 }, (_, i) => { const u = i / 29; return [mix(start[0], tipAt[0], u) + 26 * Math.sin(Math.PI * u) * (1 - deep), mix(start[1], tipAt[1], u)]; });
    ctx.save(); // everywhere but on the hill: what is in the sand cannot be seen
    ctx.beginPath();
    ctx.rect(-60, -200, W + 120, H + 460);
    shape.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)));
    ctx.closePath();
    ctx.clip('evenodd');
    lit(ctx, spine[10], spine.at(-1), { reach: 220, strength: 0.4 });
    line(ctx, spine, { t, w: 9, alive: 0.6, shiver: 0.8 * deep });
    ctx.restore();
    if (deep > 0.4) halo(ctx, tipAt[0], tipAt[1], 200, LINE.base, 0.5 * deep, { grain: 0.4 });
    if (out > 0.02) {
      const random = prng(158); // sand trickles off
      for (let i = 0; i < 26; i++) { const age = lin(w.picked - 0.05 + 0.02 * i, w.picked + 0.7 + 0.02 * i, t); if (age > 0 && age < 1) form(ctx, (c) => c.arc(goal[0] + 50 + (random() - 0.5) * 170, mix(400, 640, age * age) - 180 * out * (1 - age), 2.4 + 2 * random(), 0, 7), SAND[1]); }
      if (grain) goldGrain(ctx, tipAt[0], tipAt[1] + 18, 30 * s2(lin(0.12, 0.5, out)), t);
    }
  }
}
/** The one grain: a small crystal */
export function goldGrain(ctx, x, y, r, t) {
  if (r < 1) return;
  halo(ctx, x, y, r * 5.4, GOLD.base, 0.62, { grain: 0.2 });
  const a = 0.5 * Math.sin(t * 1.6);
  const p = Array.from({ length: 7 }, (_, i) => { const b = a + (i / 7) * 6.283; const far = r * [1, 0.86, 1.04, 0.92, 1.02, 0.84, 0.96][i]; return [x + Math.cos(b) * far, y + Math.sin(b) * far]; });
  form(ctx, p, GOLD.base, sh(x + r, y + r, x - r * 0.2, y - r * 0.2, GOLD.deep, 0.8), sh(x - r, y - r, x, y, GOLD.core, 0.9));
  form(ctx, [p[4], p[5], [x + r * 0.1, y - r * 0.05]], GOLD.light);
  form(ctx, [p[3], p[4], [x + r * 0.1, y - r * 0.05]], GOLD.core);
}
/** 2.24 → 2.25: the heap of capsules stays where it lies, the yard comes in behind it */
export function heapStays(ctx, u, { t, s }, next) {
  const share = q4(u);
  const x = -(W + 40) * share;
  const [old, fresh] = [sheet(0, (c) => hardGerm(c, t, s, { heap: false })), sheet(1, (c) => sandHill(c, t, next, { heap: false }))];
  ctx.drawImage(old, x, 0);
  ctx.drawImage(fresh, x + W + 40, 0);
  form(ctx, box(x + W - 10, -60, 60, H + 120), '#0d2446', sh(x + W - 12, 0, x + W + 30, 0, '#9fdcc4', 0.5));
  const [pours, g] = poured(t, sandWhen(next));
  ctx.save();
  if (pours > 0) { // where the hill has come in already, it lies in front of the heap
    ctx.beginPath();
    ctx.rect(-60, -60, W + 120, H + 120);
    hill(g).forEach(([px, py], i) => (i ? ctx.lineTo(px + x + W + 40, py) : ctx.moveTo(px + x + W + 40, py)));
    ctx.closePath();
    ctx.clip('evenodd');
  }
  capsules(ctx, t, hits(s));
  ctx.translate(x, 0); // the bottle in front of it leaves with its picture
  shoots(ctx, t, hits(s));
  ctx.restore();
}
// ── 2.26 and 2.27 · the mouse ──
/** The germs lie on the floor in front of the mouse, ten times ten, the front row close to us. see([X, Y, Z]) as in eye(), 1 = from ball to ball */
const FIELD = eye({ at: [0, 0, 0], px: [930, 760], k: 84, up: 19, far: 16 });
const HIT = [5, 6];
const LEFT = [7, 7];
const BALL = 0.42; // radius of one of them
/** Middle of ball i, j on the screen and its radius: [x, y, r] */
const place = (i, j) => { const [x, y, k] = FIELD.see([i - 4.5, BALL, j - 4.5]); return [x, y, BALL * k]; };
const BENCH = 560; // where the floor begins
const night = () => memo('2a mouse night', () => art('2a mouse night', W + 120, H + 120, (c) => {
  c.drawImage(litPlate('mouse night', W + 120, BENCH + 80, [1080, 330], 660, [[0, '#0f1f44'], [0.4, '#28487a'], [0.75, '#7a8fb4'], [1, '#f3d8b4']], { low: 0.1, high: 0.9, seed: 159 }), 0, 0);
  c.drawImage(litPlate('mouse floor', W + 120, H + 60 - BENCH, [1020, 90], 900, [[0, '#0c1a3c'], [0.4, '#26406e'], [0.75, '#7f86a8'], [1, '#ecc9a4']], { flat: 0.62, low: 0.08, high: 0.95, power: 1.2, seed: 164 }), 0, BENCH + 60);
  form(c, box(0, BENCH + 54, W + 120, 8), '#1b2f58', sh(400, 0, 1000, 0, '#f0d2b4', 0.7));
}));
const shadowArt = () => memo('2a ball shadow', () => art('2a ball shadow', 240, 90, (c) => contact(c, 120, 45, 110, '#0a1430', 0.85, 0.36)));
/** A mouse asleep on cotton wool, a tiny bandage round its back. (x, y) = the middle of the cotton's foot, k = size */
function mouse(ctx, t, x, y, k) {
  scaled(ctx, x, y, k, (c) => {
    const breath = 1 + 0.022 * Math.sin(t * 2.1);
    contact(c, 0, 6, 420, '#0a1430', 0.7, 0.12);
    form(c, (q) => blob(q, [[-390, -10], [-400, -90], [-330, -150], [-240, -140], [-150, -186], [-30, -168], [80, -190], [200, -160], [300, -170], [386, -110], [396, -30], [330, 10], [100, 18], [-160, 16]]), '#d9dbe6', sh(-300, -240, 0, -60, '#fffaf0', 0.9), sh(0, 60, 0, -70, '#6c7ba4', 0.75));
    form(c, limb([[214, -196], [330, -150], [360, -84], [280, -50], [170, -66]], [14, 11, 9, 7, 4]), '#c79aa4', sh(0, -210, 0, -110, '#ffe2dc', 0.6));
    // body, curled up
    const top = (py) => -140 + (py + 140) * breath;
    form(c, (q) => blob(q, [[-190, -146], [-196, -240], [-120, -330], [10, -372], [140, -340], [226, -256], [236, -170], [160, -132], [-40, -124]].map(([px, py]) => [px, top(py)])), '#b9b2bd', sh(-160, -400, 0, -240, '#fff6ea', 0.85), sh(200, -90, 60, -230, '#584f74', 0.8));
    form(c, (q) => blob(q, [[-20, -376], [70, -366], [112, -262], [116, -140], [30, -126], [14, -250]].map(([px, py]) => [px, top(py)])), '#efe6d6', sh(0, -390, 40, -260, '#ffffff', 0.7), sh(120, -120, 60, -240, '#8c80a0', 0.6));
    for (const at of [0.33, 0.66]) form(c, limb([[mix(-20, 70, at), top(-374)], [mix(16, 114, at), top(-250)], [mix(30, 116, at), top(-134)]], [1.4, 2.6, 1.4]), '#a99cb0');
    // head, laid on its paws
    form(c, (q) => blob(q, [[-350, -162], [-316, -214], [-240, -262], [-160, -256], [-124, -190], [-150, -134], [-250, -124], [-326, -136]]), '#c4bdc6', sh(-300, -290, -230, -180, '#fff6ea', 0.85), sh(-160, -100, -220, -170, '#6a5f84', 0.6));
    for (const [ex, ey, er] of [[-150, -278, 46], [-214, -286, 42]]) { form(c, (q) => q.ellipse(ex, ey, er, er * 1.08, 0.2, 0, 7), '#b9b2bd', sh(ex - er, ey - er, ex, ey, '#fff6ea', 0.7)); form(c, (q) => q.ellipse(ex + 3, ey + 4, er * 0.62, er * 0.7, 0.2, 0, 7), '#d9a0a8', sh(ex, ey + er, ex, ey - er * 0.3, '#8a5a74', 0.6)); }
    form(c, limb([[-268, -194], [-250, -184], [-230, -190]], [2, 3.4, 2]), '#453a58');
    form(c, (q) => q.ellipse(-350, -166, 12, 9, 0, 0, 7), '#c9808c');
    for (const [a, b] of [[-10, -30], [4, -6], [16, 16]]) form(c, limb([[-330, -160 + a * 0.4], [-400, -164 + b]], [1.4, 0.8]), '#efe6ee');
    form(c, (q) => blob(q, [[-300, -126], [-250, -144], [-206, -132], [-216, -112], [-290, -108]]), '#d9a8ac', sh(0, -150, 0, -120, '#ffe2dc', 0.6));
  });
}
const mouseWhen = (s) => ({ infected: s.w('infected'), left: s.w('it left'), hundred: s.w('a hundred'), fewer: s.w('fewer'), person: s.w('no person'), yet: s.w('it yet') });
/** The grain from the moment it falls into the field: [x, y, r] */
export function asleep(ctx, t, s, { grain = true } = {}) {
  const w = mouseWhen(s);
  const lands = w.left - 0.42;
  const bowl = s2(lin(w.person - 0.62, w.person + 0.1, t));
  form(ctx, ALL, '#0f1f44');
  const near = 1 + 0.04 * lin(s.a, w.person, t);
  scaled(ctx, 960 * (1 - near), 540 * (1 - near), near, (c) => {
    c.drawImage(night(), -60, -60);
    halo(c, 1080, 270, 560, AMBER.light, 0.34, { grain: 0.2 });
    mouse(c, t, 1200, 650, 1.36);
    // ten times ten, the rear row first
    for (let j = 0; j < 10; j++) for (let i = 0; i < 10; i++) {
      const comes = xo(lin(w.infected - 0.62 + 0.026 * (i + j), w.infected - 0.3 + 0.026 * (i + j), t));
      if (comes <= 0) continue;
      const [x, y, full] = place(i, j);
      const one = i === LEFT[0] && j === LEFT[1];
      const far = Math.hypot(i - HIT[0], j - HIT[1]) / 9;
      const dies = one ? 0 : s2(lin(lands + 0.08 + far, lands + 0.32 + far, t));
      const hop = 0.8 * full * Math.sin(Math.PI * lin(lands + far, lands + 0.34 + far, t)); // the wave runs through under it
      const gone = 1 - bowl;
      const r = full * comes;
      const alive = one ? (bowl > 0 ? 0 : 1) : (1 - dies) * gone;
      if (dies > 0 && gone > 0.02) c.drawImage(marbleArt(true), x - r * 0.9 * dies * gone, y + r - r * 0.3 * dies * gone, r * 1.8 * dies * gone, r * 0.6 * dies * gone); // a dull spot stays
      if (alive > 0.03) {
        c.drawImage(shadowArt(), x - r * 1.5 * alive, y + r - r * 0.56 * alive, r * 3 * alive, r * 1.12 * alive);
        marble(c, x, y + r * (1 - alive) - hop, r * alive);
      }
    }
    words(c, t, [{ w: '100×', t: w.hundred - 0.04 }], 84, 262 - 420 * bowl, { size: 210, color: '#fff3cf' });
    words(c, t, [{ w: 'FEWER', t: w.fewer - 0.04 }], 92, 400 - 420 * bowl, { size: 120, color: '#fff3cf' });
    // the grain has fallen in between them
    if (grain && t > lands - 0.02 && bowl <= 0) goldGrain(c, GRAIN[0], GRAIN[1] - 30 * Math.abs(ring(t - lands, 2.4, 6)), GRAIN[2], t);
  });
  if (bowl > 0) dish(ctx, t, bowl, w);
}
/** Where the grain lies between the germs: [x, y, r] */
const GRAIN = (() => { const [x, y, k] = FIELD.see([HIT[0] - 4, BALL, HIT[1] - 4]); return [x, y, 0.36 * k]; })();
/** The dish comes from below and catches the last ball and the grain */
export const RIM = { x: 1160, y: 500, rx: 620, ry: 120 };
function dish(ctx, t, bowl, w) {
  const { x, rx, ry } = RIM;
  const y = RIM.y + 760 * (1 - bowl);
  contact(ctx, x, 968 + 500 * (1 - bowl), 640, '#0a1430', 0.7 * bowl, 0.1);
  const wall = (c) => { c.moveTo(x - rx, y); c.bezierCurveTo(x - rx + 24, y + 260, x - rx * 0.66, y + 440, x - rx * 0.44, y + 452); c.lineTo(x + rx * 0.44, y + 452); c.bezierCurveTo(x + rx * 0.66, y + 440, x + rx - 24, y + 260, x + rx, y); };
  form(ctx, wall, '#c3cad8', sh(x - rx, y, x - rx * 0.1, y + 160, '#fffdf4', 0.75), sh(x + rx, y + 380, x - rx * 0.2, y + 120, '#46568a', 0.8));
  form(ctx, (c) => c.ellipse(x, y, rx, ry, 0, 0, 7), '#eef0ee', sh(x - rx, 0, x + rx, 0, '#ffffff', 0.8));
  form(ctx, (c) => c.ellipse(x, y + 8, rx - 26, ry - 16, 0, 0, 7), '#8fa0c0', sh(x + rx, y, x - rx * 0.2, y, '#f4f6f4', 0.8), sh(x, y - ry, x, y, '#4a5a88', 0.75));
  // both in the dish, from where they were
  const near = ([px, py]) => [960 + (px - 960) * 1.04, 540 + (py - 540) * 1.04]; // the picture behind has come this much closer
  const last = place(...LEFT);
  const [[bx, by], [gx, gy]] = [near(last), near(GRAIN)];
  const bob = 5 * osc(t, 1, 1);
  marble(ctx, mix(bx, x + 150, bowl), mix(by, y - 2, bowl) - 320 * Math.sin(Math.PI * bowl) + bob * 0.4, mix(last[2] * 1.04, 62, bowl));
  goldGrain(ctx, mix(gx, x - 130, bowl), mix(gy, y + 26, bowl) - 360 * Math.sin(Math.PI * bowl), mix(GRAIN[2] * 1.04, 36, bowl), t);
  form(ctx, wall, null, (c) => {
    words(c, t, [{ w: 'TESTED', t: w.person - 0.02 }, { w: 'IN', t: w.person + 0.1 }, { w: 'MICE.', t: w.person + 0.2 }], x, y + 250, { size: 118, align: 'center', color: '#1f2c58' });
    words(c, t, [{ w: 'NOT', t: w.yet - 0.5 }, { w: 'IN', t: w.yet - 0.4 }, { w: 'PEOPLE.', t: w.yet - 0.3 }], x, y + 372, { size: 118, align: 'center', color: '#1f2c58' });
  });
}
/** 2.25 → 2.26: the grain slips off the line and falls, and we fall with it */
export function grainFalls(ctx, u, { t, s }, next) {
  const share = q4(u);
  const y = -(H + 40) * share;
  const [old, fresh] = [sheet(0, (c) => sandHill(c, t, s, { grain: false })), sheet(1, (c) => asleep(c, t, next, { grain: false }))];
  ctx.drawImage(fresh, 0, y + H + 40);
  ctx.drawImage(old, 0, y);
  form(ctx, box(-60, y + H - 6, W + 120, 54), '#1a1a2c', sh(0, y + H - 8, 0, y + H + 18, '#d9c48c', 0.6));
  fallingGrain(ctx, t, next, share);
}
/** Until it lands it hangs in the air in front of the picture, slower and slower */
function fallingGrain(ctx, t, next, share) {
  const w = mouseWhen(next);
  const lands = w.left - 0.42;
  const near = 1 + 0.04 * lin(next.a, w.person, lands); // so close the picture has come when it lands
  const v = lin(next.a - 0.1, lands, t);
  goldGrain(ctx, mix(HELD[0], 960 + (GRAIN[0] - 960) * near, s2(v)), mix(mix(HELD[1] + 18, 150, share), 540 + (GRAIN[1] - 540) * near, v ** 3), mix(30, GRAIN[2] * near, s2(v)), t);
}
export function mouseNight(ctx, t, s) {
  asleep(ctx, t, s);
  if (t < mouseWhen(s).left - 0.42) fallingGrain(ctx, t, s, 1);
}

/** 2.27 → 2.28: we look into the dish from above, its rim is the roll of the tape, and it rolls away over the floor */
export function rimToRoll(ctx, u, { t, s }, next) {
  const half = 0.5;
  const [tx, ty, tr] = reelAt(t, next);
  if (u < half) {
    const v = s2(u / half);
    ctx.drawImage(sheet(0, (c) => mouseNight(c, t, s)), 0, 0);
    const [rx, ry] = [mix(RIM.rx, 1160, v), mix(RIM.ry, 1160, v)];
    const [x, y] = [mix(RIM.x, 960, v), mix(RIM.y, 540, v)];
    // the coil grows inwards from the rim
    const ringWide = s2(lin(0, 0.7, u / half));
    ctx.save();
    ctx.translate(x, y);
    ctx.transform(1, 0, 0, ry / rx, 0, 0);
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, 7);
    if (ringWide < 1) { ctx.moveTo(rx * (1 - ringWide), 0); ctx.arc(0, 0, rx * (1 - ringWide), 0, 7); }
    ctx.clip('evenodd');
    coil(ctx, 0, 0, rx, u * 3, { light: [-1, -1] });
    ctx.restore();
    return;
  }
  const v = s2((u - half) / (1 - half)); // the reel lets the new room in little by little
  footUp(ctx, t, next);
  if (v < 1) coil(ctx, mix(960, tx, v), mix(540, ty, v), mix(1160, tr, v), 1.5 + 3 * v, { light: [mix(-1, 1, v), -1] });
}
