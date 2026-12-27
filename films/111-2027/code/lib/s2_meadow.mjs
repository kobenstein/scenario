// 2.31 to 2.34 · A meadow, seen straight from above. In it a round bare spot: here a weed was pulled out. The machine hovers over the earth, sends its rings across it and finds nothing.
// Summer, snow, summer, snow pass over the spot, and the grass closes it. Then the camera sinks to the side, and there sits the woman in the white coat, who has watched it all the time. At last the light turns grey, and sheets of paper come down.
// Real space in metres: the spot lies round [0, 0, 0], x to the right, z away from us in the view from the side, which is up in the view from above. The sun stands on the right.
import { art, blob, canvas, clamp, form, glide, H, halo, limb, lin, memo, mix, mixHex, plate, prng, rgba, sh, soft, spline, trace, type, W, withUnit, words } from '../../../../bausatz/index.mjs';
import { eye } from './eye.mjs';
import { spin } from './machine.mjs';
import { smooth, timesOf } from './passage.mjs';
import { leaf } from './s1_teile.mjs';
import { letterAt, tape } from './s2_tape.mjs';
import { machineInTheSky, shiningMachine, tapeInTheSky, trailsPicture, trailsPlan, writtenInTheSky } from './s2_trails.mjs';
import { hills, crown } from './trees.mjs';
import { watcher } from './two_rings.mjs';

const TURN = 2 * Math.PI;
const F = 1500;
const HER = [2.34, 0.12]; // where she sits
const PASS = 0.62; // so long does a season need to cross the picture
const SINK = 1.15; // and so long the camera to come down

/** When what happens. fronts = when snow, summer, snow and summer begin to cross the picture */
export function meadowPlan(s) {
  const [ask, years, wait, not] = [['2.31', '2.32'], ['2.32', '2.33'], ['2.33', '2.34'], ['2.34', '2.35']].map(([from, end]) => timesOf(s, from, end));
  return {
    a: ask.a, work: ask.w('work'), out: ask.w('out'), whether: ask.w('whether'), cancer: ask.w('cancer'), will: ask.w('will'), come: ask.w('come'), back: ask.w('back'),
    fronts: [years.w('way') - 0.46, years.w('find') + 0.08, years.w('takes') - 0.18, years.w('two') + 0.32], two: years.w('two'), years: years.w('years'), sink: years.w('years') + 0.77,
    wait: wait.w('wait'), protects: wait.w('protects'), not: not.a, does: not.w('does'), b: not.b, spinFrom: trailsPlan(s).machine - 1,
  };
}

/** The camera: straight above the spot at first, then it sinks to the side and goes to the right until she is in the picture */
export function lensOver(t, q) {
  const sink = smooth(q.sink, q.sink + SINK, t);
  const over = smooth(q.sink + 0.36, q.sink + 1.62, t);
  const drift = lin(q.a - 0.6, q.sink, t);
  const up = mix(Math.PI / 2, 0.135, sink);
  const far = mix(mix(5.14, 4.8, drift), 4.5, sink) - 0.1 * lin(q.sink + 1, q.b, t);
  return eye({ at: [0, far * Math.sin(up), -far * Math.cos(up)], pitch: -up, roll: mix(0.07, -0.06, drift) * (1 - sink), f: F, cx: mix(1226, 630, over), cy: mix(548, 812, sink), near: 0.12 });
}
const horizonOf = (see, middle) => (see.pitch < -1.45 ? -1e4 : middle + F * Math.tan(see.pitch));

// ── the spot ──
/** The rim is not a perfect circle. Angle → share of the radius */
const rim = (angle) => 1 + 0.07 * Math.sin(3 * angle + 1) + 0.045 * Math.sin(5 * angle + 2.2) + 0.02 * Math.sin(11 * angle);
/** How wide the bare spot still is, in metres: it only closes while it is summer */
const spotAt = (t, q) => glide(t, [[q.fronts[1] + 0.1, 1], [q.fronts[1] + 1, 0.64], [q.fronts[3], 0.62], [q.fronts[3] + 1.3, 0.12], [q.b, 0.02]]);
const spotShape = (see, radius) => (c) => blob(c, Array.from({ length: 36 }, (_, i) => { const angle = (-i / 36) * TURN; const r = radius * rim(angle); return see([r * Math.cos(angle), 0, r * Math.sin(angle)]).slice(0, 2); }), { k: 0.5 });
const GROUND = 300; // px per metre of everything that is painted from above
/** Lays a picture that was painted from above, GROUND px for a metre, on the ground. [x, z] = the place of its point (0, 0), angle = turned to the left, stretch = [wide, high] */
function onTheGround(ctx, see, [x, z], angle, draw, stretch = [1, 1]) {
  const [sx, sy, , deep] = see([x, 0, z]);
  if (deep < 0.4) return;
  const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
  const [ax, ay] = see([x + 0.5 * stretch[0] * cos, 0, z + 0.5 * stretch[0] * sin]);
  const [bx, by] = see([x + 0.5 * stretch[1] * sin, 0, z - 0.5 * stretch[1] * cos]);
  const px = 0.5 * GROUND;
  ctx.save();
  ctx.transform((ax - sx) / px, (ay - sy) / px, (bx - sx) / px, (by - sy) / px, sx, sy);
  draw(ctx);
  ctx.restore();
}
const earth = () => art('bare earth where the weed was', 720, 720, (c) => {
  c.translate(360, 360);
  form(c, (q) => q.rect(-360, -360, 720, 720), '#3d2355', sh(300, -40, 40, 0, '#1b0f38', 0.95, 1.5), sh(-330, 60, -60, 0, '#7a4a78', 0.75, 1.5));
  const random = prng(2311);
  const clods = Array.from({ length: 150 }, () => { const out = Math.sqrt(random()); return { angle: random() * TURN, out: 330 * out, r: 4 + 21 * random() ** 2.6, seed: random() }; }).sort((one, two) => one.r - two.r);
  for (const { angle, out, r, seed } of clods) {
    const [x, y] = [out * Math.cos(angle), out * Math.sin(angle)];
    if (Math.hypot(x, y) < 66) continue;
    const lump = Array.from({ length: 7 }, (_, i) => { const a = (i / 7) * TURN; const own = r * (0.78 + 0.3 * Math.sin(17 * seed + 2.3 * i)); return [x + own * Math.cos(a), y + 0.86 * own * Math.sin(a)]; });
    c.fillStyle = rgba('#140a2c', 0.6);
    c.beginPath();
    blob(c, lump.map(([px, py]) => [px - 0.42 * r, py + 0.24 * r]), { k: 0.5 });
    c.fill();
    form(c, (q) => blob(q, lump, { k: 0.5 }), mixHex('#4d2e63', '#6b4272', seed), sh(x + r, y - 0.4 * r, x - 0.5 * r, y + 0.2 * r, '#b57a86', 0.75), sh(x - r, y + 0.5 * r, x, y, '#2a163f', 0.8));
  }
  // where the root came out the earth is heaped up and torn open
  const heap = Array.from({ length: 15 }, (_, i) => { const a = (i / 15) * TURN; const r = 112 + 20 * Math.sin(3 * a + 1) + 13 * Math.sin(7 * a + 2); return [r * Math.cos(a), 0.94 * r * Math.sin(a)]; });
  form(c, (q) => blob(q, heap.map(([x, y]) => [x - 13, y + 8]), { k: 0.5 }), rgba('#140a2c', 0.55));
  form(c, (q) => blob(q, heap, { k: 0.5 }), '#4a2a5e', sh(126, -44, 26, 0, '#b57a86', 0.75, 1.4), sh(-124, 50, -34, 6, '#1f1036', 0.85, 1.3));
  for (const [a, from, to, thick] of [[0.35, 40, 104, 7], [1.5, 40, 92, 5], [2.5, 44, 112, 8], [3.7, 42, 96, 5], [4.6, 40, 108, 7], [5.6, 42, 88, 5]]) { // cracks run out of the hole
    const at = (r, aside) => [r * Math.cos(a) - aside * Math.sin(a), 0.94 * r * Math.sin(a) + aside * Math.cos(a)];
    form(c, limb([at(from, 0), at(mix(from, to, 0.45), 9), at(mix(from, to, 0.7), -5), at(to, 3)], [thick, 0.6 * thick, 0.4 * thick, 0.6], 12), '#1c0e34');
  }
  const hole = [[-10, -62, 1], [16, -48], [48, -52, 1], [50, -18], [66, 6, 1], [40, 26], [34, 58, 1], [2, 46], [-34, 60, 1], [-44, 26], [-66, 10, 1], [-50, -18], [-48, -46, 1], [-26, -44]];
  form(c, (q) => blob(q, hole, { k: 0.4 }), '#0c0620', sh(-66, 14, -8, 2, '#7a4a72', 0.95, 1.2), (q) => { // fine roots have stayed in its wall
    for (const [x, y, dx, dy] of [[-54, -14, 38, 20], [-48, 26, 34, -8], [-20, 52, 14, -34], [-30, -46, 22, 26]]) form(q, limb([[x, y], [x + 0.5 * dx + 5, y + 0.5 * dy - 5], [x + dx, y + dy]], [3.4, 2.2, 0.7], 10), '#b98390');
  });
}, 1.3);
/** One leaf of the weed: way = points from its foot to its tip, wide = half its width, with thorns like a thistle's. The half that is turned to the sun is lighter */
function thornyLeaf(c, way, wide, [dark, body, lit]) {
  const spine = spline(way, 14);
  const side = (hand) => spine.slice(1, -1).map(([x, y], n) => {
    const [[ax, ay], [bx, by]] = [spine[n], spine[n + 2]];
    const long = Math.hypot(bx - ax, by - ay);
    const [u, thorn] = [(n + 1) / 14, n % 2 === 0];
    const out = hand * wide * Math.sin(Math.PI * u ** 0.7) ** 0.8 * (thorn ? 1 : 0.4);
    const ahead = thorn ? 0.42 * wide * (1 - 0.5 * u) : 0;
    return [x + (ahead * (bx - ax) - out * (by - ay)) / long, y + (ahead * (by - ay) + out * (bx - ax)) / long];
  });
  const [one, two] = [side(1), side(-1)];
  const low = (points) => points.reduce((sum, [, y]) => sum + y, 0);
  const sunny = low(one) > low(two) ? one : two;
  const [top, bottom] = [Math.min(...one.map(([, y]) => y), ...two.map(([, y]) => y)), Math.max(...one.map(([, y]) => y), ...two.map(([, y]) => y))];
  form(c, [spine[0], ...one, spine.at(-1), ...two.toReversed()], body, sh(0, top - 4, 0, mix(top, bottom, 0.7), dark, 0.9));
  form(c, [...spine, ...sunny.toReversed()], lit, sh(0, top - 4, 0, mix(top, bottom, 0.8), body, 0.85), sh(...spine[0], ...spine[5], dark, 0.6));
  form(c, limb(spine, [3.6, 2.6, 1.6, 0.6], 16), '#d3b0e4');
}
const THISTLE = [['#1f1148', '#3f2a80', '#6b4ab0'], ['#251551', '#4a3192', '#8a62c6']];
/** A thistle, pulled out with its root: the leaves already hang, and there is still earth on the root */
const weed = () => art('weed that was pulled out', 620, 420, (c) => { // its neck at (300, 210), the root to the left. On the meadow it is turned so that the sun stands below it here
  c.translate(300, 210);
  const random = prng(2312);
  const root = [[6, 0], [-70, 10], [-150, -8], [-214, 16], [-262, 4]];
  for (let i = 0; i < 9; i++) {
    const u = 0.2 + 0.09 * i;
    const [x, y] = [mix(0, -230, u), 6 * Math.sin(4 * u)];
    const way = i % 2 ? 1 : -1;
    form(c, limb([[x, y], [x - 26 - 20 * random(), y + way * (22 + 18 * random())], [x - 58 - 40 * random(), y + way * (30 + 34 * random())]], [4.4, 2.6, 0.8], 14), '#a87283');
  }
  form(c, limb(root, [24, 20, 12, 6, 1.6], 40), '#b98390', sh(0, -26, 0, 8, '#4f2a5c', 0.9), sh(0, 26, 0, 2, '#ffd2ac', 0.85));
  for (const x of [-34, -62, -96, -128, -164]) form(c, limb([[x + 5, -20 * (1 + x / 260)], [x - 3, 2], [x + 4, 20 * (1 + x / 260)]], [0.8, 2, 0.8], 10), rgba('#5b3264', 0.7)); // rings round the root
  for (let i = 0; i < 13; i++) { // clods of earth hang on it, on both sides
    const [x, r] = [mix(-6, -205, (i + random()) / 13), 6 + 9 * random()];
    const y = (i % 2 ? 1 : -1) * (15 * (1 + x / 330) + 0.3 * r);
    const lump = Array.from({ length: 7 }, (_, n) => { const a = (n / 7) * TURN; const own = r * (0.8 + 0.3 * random()); return [x + own * Math.cos(a), y + 0.85 * own * Math.sin(a)]; });
    form(c, (q) => blob(q, lump, { k: 0.45 }), '#4b2b5a', sh(x, y - r, x, y + 0.2 * r, '#1f1036', 0.9), sh(x, y + r, x, y, '#c08a8c', 0.75));
  }
  // the leaves at its foot have fallen to both sides, the ones on the stem hang
  thornyLeaf(c, [[2, -8], [34, -74], [26, -138], [-26, -186]], 39, THISTLE[0]);
  thornyLeaf(c, [[2, 8], [40, 76], [34, 142], [-12, 192]], 41, THISTLE[1]);
  thornyLeaf(c, [[10, -6], [72, -62], [118, -112], [186, -134]], 38, THISTLE[0]);
  thornyLeaf(c, [[10, 6], [82, 62], [136, 112], [204, 126]], 41, THISTLE[1]);
  form(c, limb([[-8, 0], [80, -10], [160, 8], [228, -6]], [14, 10, 8, 7], 30), '#6a4aa6', sh(0, -16, 0, 6, '#2a1758', 0.9), sh(0, 18, 0, 2, '#d3a8e0', 0.8));
  thornyLeaf(c, [[92, -10], [138, -46], [186, -56], [226, -84]], 24, THISTLE[0]);
  thornyLeaf(c, [[128, 4], [168, 44], [222, 50], [262, 80]], 25, THISTLE[1]);
  // its flower
  const fan = Array.from({ length: 34 }, (_, i) => ({ a: 1.5 * ((i * 0.618) % 1) - 0.75, long: 46 + 22 * random(), pick: random() }));
  for (const { a, long, pick } of fan) form(c, limb([[246 + 10 * Math.cos(a), -8 + 17 * Math.sin(a)], [246 + 0.6 * long * Math.cos(a), -8 + 0.62 * long * Math.sin(a)], [246 + long * Math.cos(0.86 * a), -8 + long * Math.sin(0.86 * a)]], [3.6, 3.2, 1.6], 8), pick < 0.3 ? '#8d3f9e' : pick < 0.72 ? '#cf62b4' : '#ffa6cf');
  form(c, (q) => blob(q, [[222, -30, 1], [250, -34], [268, -8], [250, 20], [222, 14, 1], [212, -8]], { k: 0.5 }), '#54379a', sh(0, -36, 0, 4, '#22124c', 0.9), sh(0, 24, 0, 0, '#b88ade', 0.8));
  for (const [x, y] of [[226, -22], [226, -6], [226, 8], [240, -16], [240, 0]]) form(c, limb([[x, y - 5], [x + 10, y], [x, y + 5]], [0.6, 1.8, 0.6], 8), rgba('#22124c', 0.7)); // its scales
}, 1.4);

// ── the grass ──
/** One blade: its root, how far its tip hangs over and where to, half its width, its tone 0 dark … 4 in the sun */
function blade(x, z, size, random) {
  const angle = 1.9 + 1.2 * Math.sin(0.9 * x + 0.5 * z) + 0.9 * Math.sin(1.3 * z - 0.6 * x + 2) + 1.1 * (random() - 0.5);
  const h = size * (0.2 + 0.2 * random());
  const lean = h * (0.38 + 0.6 * random());
  const [lx, lz] = [lean * Math.cos(angle), lean * Math.sin(angle)];
  const sunny = clamp(0.5 + (0.5 * (0.9 * lx + 0.45 * lz)) / lean) + 0.34 * smooth(0.4, 2.6, x) - 0.2 * (1 - smooth(-4, -1.6, x)); // the light comes from the right and does not reach the left
  return { x, z, h, lx, lz, w: (0.0085 + 0.0075 * random()) * size, tone: Math.min(4, Math.floor(5 * clamp(0.6 * sunny + 0.52 * random() - 0.05))), p: random(), d: Math.hypot(x, z), rim: rim(Math.atan2(z, x)) };
}
const blades = () => memo('blades of the meadow', () => {
  const random = prng(2310);
  const [near, far] = [[], []];
  for (let z = 58; z > 2.7; z /= 1.085) {
    const away = z + 4.5;
    far.push({ z, list: Array.from({ length: 285 }, () => blade(mix(-0.95, 1.05, random()) * away, z * (1 - 0.08 * random()), 1 + away / 34, random)) });
  }
  const deep = 0.17;
  for (let z = 2.7; z > -3.3; z -= deep) near.push({ z: z - deep, list: Array.from({ length: 385 }, () => blade(-6 + 10.5 * random(), z - deep * random(), 1, random)) });
  return { near, far };
});
const SUMMER = ['#122b58', '#1a4c66', '#277173', '#4f9f7a', '#c3d489'];
const FRESH = ['#1c4c66', '#2c7a74', '#4fa27a', '#86c886', '#e4e8a2'];
const WINTER = ['#39428f', '#4650a2', '#5e69b8', '#7f8bd2', '#b9c1f0'];
/** How high the grass still stands round her stool, 0.25 … 1: she has trodden it down there in two years. Only seen from the side, so that her feet are free */
const trodden = (x, z, share) => 1 - 0.75 * share * Math.exp(-(((x - HER[0] + 0.1) / 0.62) ** 4 + ((z - HER[1] + 0.55) / 0.85) ** 4));
/** All blades from the back to the front. radius = the bare spot, tones, tall and share = how high and how many of them stand out, among = [[z, draw], …] what stands between them, push = [x, z, strength] wind from the machine, lying = only their shadows on the snow */
function grass(ctx, see, t, radius, { tones = SUMMER, young = FRESH, tall = 1, share = 1, among = [], push = [0, 0, 0], lying = false } = {}) {
  const { near, far } = blades();
  const fromSide = smooth(-1.2, -0.5, see.pitch);
  const things = [...among].sort((one, two) => two[0] - one[0]);
  for (const { z, list } of see.pitch > -1.25 ? [...far, ...near] : near) {
    while (things.length && things[0][0] > z) things.shift()[1]();
    const deep = see([0, 0, z])[3];
    if (deep < 0.3) continue;
    const paths = Array.from({ length: 10 }, () => []);
    for (const b of list) {
      if (b.p > share) continue;
      const grown = (b.d > 1.4 ? 1 : smooth(radius * b.rim - 0.09, radius * b.rim + 0.08, b.d)) * (fromSide > 0 && b.x > 1.2 && b.x < 3.4 ? trodden(b.x, b.z, fromSide) : 1);
      if (grown < 0.04) continue;
      const [x0, y0, k] = see([b.x, 0, b.z]);
      const h = b.h * grown * tall;
      if (x0 < -190 || x0 > W + 190 || y0 < -190 || y0 - h * k > H + 70) continue;
      if (lying) {
        const [x2, y2] = see([b.x - 1.35 * h, 0, b.z - 0.3 * h]);
        const wide = b.w * k;
        paths[0].push([x0, y0 - wide, (x0 + x2) / 2, (y0 + y2) / 2 - wide, x2, y2, (x0 + x2) / 2, (y0 + y2) / 2 + wide, x0, y0 + wide]);
        continue;
      }
      const wind = 0.5 * Math.sin(1.15 * b.x + 0.6 * b.z - 2.4 * t) + 0.3 * Math.sin(2.3 * b.x - 1.1 * b.z - 3.1 * t + 1);
      const [px, pz] = [b.x - push[0], b.z - push[1]];
      const blown = push[2] > 0 ? (push[2] * Math.exp(-((px * px + pz * pz) / 0.42))) / (Math.hypot(px, pz) + 0.2) : 0;
      const lx = (b.lx + 0.2 * h * wind + blown * px * h) * grown;
      const lz = (b.lz + 0.12 * h * wind + blown * pz * h) * grown;
      const [x1, y1] = see([b.x + 0.3 * lx, 0.7 * h, b.z + 0.3 * lz]);
      const [x2, y2] = see([b.x + lx, h, b.z + lz]);
      const long = Math.hypot(x2 - x0, y2 - y0) || 1;
      const [nx, ny] = [(-(y2 - y0) / long) * b.w * k, ((x2 - x0) / long) * b.w * k];
      paths[b.tone + (b.d < 1.02 * b.rim ? 5 : 0)].push([x0 - nx, y0 - ny, x1 - 0.85 * nx, y1 - 0.85 * ny, x2, y2, x1 + 0.85 * nx, y1 + 0.85 * ny, x0 + nx, y0 + ny]);
    }
    const haze = 0.62 * clamp((deep - 5.6) / 40) ** 0.55;
    const dark = 0.62 * clamp((3.1 - deep) / 1.9);
    paths.forEach((path, i) => {
      if (!path.length) return;
      ctx.fillStyle = mixHex(mixHex((i > 4 ? young : tones)[i % 5], '#8fa4e2', haze), '#0b1a44', dark);
      ctx.beginPath();
      for (const [ax, ay, bx, by, cx, cy, dx, dy, ex, ey] of path) {
        ctx.moveTo(ax, ay);
        ctx.quadraticCurveTo(bx, by, cx, cy);
        ctx.quadraticCurveTo(dx, dy, ex, ey);
        ctx.closePath();
      }
      ctx.fill();
    });
  }
  for (const [, draw] of things) draw();
}
/** What lies under the blades as seen from above: older, darker grass */
const thatch = () => art('old grass under the blades', 9.6 * GROUND, 5.8 * GROUND, (c) => {
  form(c, (q) => q.rect(0, 0, 9.6 * GROUND, 5.8 * GROUND), '#0f2350');
  const random = prng(2313);
  for (let i = 0; i < 15000; i++) {
    const [x, y] = [random() * 9.6 * GROUND, random() * 5.8 * GROUND];
    const [mx, mz] = [x / GROUND - 4.9, 2.7 - y / GROUND];
    const angle = -(1.9 + 1.2 * Math.sin(0.9 * mx + 0.5 * mz) + 0.9 * Math.sin(1.3 * mz - 0.6 * mx + 2) + 1.3 * (random() - 0.5));
    const long = 26 + 44 * random();
    const wide = 2.2 + 2.2 * random();
    const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
    c.fillStyle = ['#0d1e49', '#12305c', '#174263', '#1c5368'][Math.floor(4 * random() ** 1.2)];
    c.beginPath();
    c.moveTo(x + sin * wide, y - cos * wide);
    c.quadraticCurveTo(x + 0.6 * long * cos + sin * wide, y + 0.6 * long * sin - cos * wide, x + long * cos - 8 * sin, y + long * sin + 8 * cos);
    c.quadraticCurveTo(x + 0.5 * long * cos - sin * wide, y + 0.5 * long * sin + cos * wide, x - sin * wide, y + cos * wide);
    c.fill();
  }
});
/** Snow that the wind has laid in long low waves, and in it the prints of somebody who has walked once round the spot */
const drifts = () => art('snow on the meadow', 9.6 * GROUND, 5.8 * GROUND, (c) => {
  const [wide, high] = [9.6 * GROUND, 5.8 * GROUND];
  form(c, (q) => q.rect(0, 0, wide, high), '#9aa3e6', sh(wide, 0, 0.35 * wide, 0.6 * high, '#d4daff', 0.7, 1.4));
  const random = prng(2314);
  for (let i = 0; i < 15; i++) {
    const y = (i + 0.2 + 0.5 * random()) * (high / 14);
    const [size, phase, way] = [16 + 26 * random(), random() * 7, 0.0016 + 0.0014 * random()];
    const ridge = Array.from({ length: 49 }, (_, n) => { const x = (n / 48) * wide; return [x, y - 0.13 * (x - wide / 2) + size * Math.sin(way * x + phase) + 0.4 * size * Math.sin(2.7 * way * x + 2 * phase)]; });
    form(c, [...ridge, ...ridge.toReversed().map(([x, py]) => [x - 20, py + 110])], null, (q) => { for (let n = 0; n < 48; n += 4) sh(ridge[n][0], ridge[n][1], ridge[n][0] - 14, ridge[n][1] + 100, '#6f7ac6', 0.12, 1.4)(q); });
  }
  c.translate(4.9 * GROUND, 2.7 * GROUND);
  const print = (x, y, angle, side) => {
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    const sole = (q) => blob(q, [[-39, -9], [-20, -15], [14, -17], [36, -13], [42, 2], [30, 15], [2, 11], [-24, 13], [-41, 6]].map(([px, py]) => [px, py * side]), { k: 0.5 });
    form(c, (q) => { q.translate(-7, 5); sole(q); }, '#eef1ff');
    form(c, sole, '#5f6abb', sh(40, -20, -20, 10, '#333d8e', 0.95));
    c.restore();
  };
  for (let i = 0; i < 25; i++) {
    const angle = -0.42 - (i / 25) * (TURN - 0.75);
    const r = (1.42 + (i % 2 ? 0.095 : -0.095)) * GROUND * rim(-angle);
    print(r * Math.cos(angle), r * Math.sin(angle), angle - Math.PI / 2 + 0.1 * (random() - 0.5), i % 2 ? 1 : -1);
  }
  for (let i = 0; i < 4; i++) print((1.62 + 0.3 * i) * GROUND, (-0.42 + 0.08 * i + (i % 2 ? 0.1 : -0.08)) * GROUND, Math.PI - 0.25, i % 2 ? 1 : -1);
});
const DAISIES = () => memo('daisies', () => { const random = prng(2315); return Array.from({ length: 46 }, () => ({ x: -4.4 + 8.2 * random(), z: -2.3 + 4.6 * random() ** 1.1, h: 0.24 + 0.16 * random(), r: 0.03 + 0.016 * random(), turn: random() * 3 })).filter(({ x, z }) => Math.hypot(x, z) > 1.25); });
function daisy(ctx, see, t, { x, z, h, r, turn }) {
  const sway = 0.03 * Math.sin(1.15 * x + 0.6 * z - 2.4 * t);
  const [sx, sy, k, deep] = see([x + sway, h, z]);
  if (deep < 0.8 || sx < -40 || sx > W + 40 || sy < -40 || sy > H + 40) return;
  ctx.save();
  ctx.translate(sx, sy);
  ctx.scale(k * r, k * r * Math.max(0.34, Math.abs(Math.sin(see.pitch))));
  ctx.rotate(turn);
  ctx.fillStyle = '#efeafc';
  ctx.beginPath();
  for (let i = 0; i < 8; i++) { const a = (i / 8) * TURN; ctx.moveTo(0, 0); ctx.ellipse(0.62 * Math.cos(a), 0.62 * Math.sin(a), 0.46, 0.22, a, 0, TURN); }
  ctx.fill();
  ctx.fillStyle = '#f2b84e';
  ctx.beginPath();
  ctx.arc(0, 0, 0.3, 0, TURN);
  ctx.fill();
  ctx.restore();
}

// ── one season ──
/** The ground as it looks in one season. n = 0 summer with the fresh spot, 1 snow, 2 summer, 3 snow, 4 summer */
function season(ctx, see, t, q, n, horizon, options = {}) {
  const radius = spotAt(t, q);
  const fromAbove = smooth(-1.05, -1.4, see.pitch);
  ctx.save();
  ctx.beginPath();
  ctx.rect(-60, Math.max(-60, horizon), W + 120, H + 120 - Math.max(-60, horizon));
  ctx.clip();
  ctx.fillStyle = '#102552';
  ctx.fillRect(-60, -60, W + 120, H + 120);
  if (horizon > -60) form(ctx, null, null, sh(0, horizon, 0, horizon + 170, '#7f97dc', 0.75));
  ctx.restore();
  if (fromAbove > 0) {
    ctx.save();
    ctx.globalAlpha *= fromAbove;
    onTheGround(ctx, see, [-4.9, 2.7], 0, (c) => c.drawImage(n % 2 ? drifts() : thatch(), 0, 0, 9.6 * GROUND, 5.8 * GROUND));
    ctx.restore();
  }
  const [x, y, k] = see([0, 0, 0]);
  const r = radius * k;
  if (radius > 0.06) {
    ctx.save();
    ctx.beginPath();
    spotShape(see, radius)(ctx);
    ctx.clip();
    if (n % 2) form(ctx, null, rgba('#8f99e0', 0.8), sh(x + 1.05 * r, y - 0.35 * r, x + 0.05 * r, y, '#3f4a98', 0.95, 1.3), sh(x - 1.02 * r, y + 0.35 * r, x - 0.5 * r, y + 0.1 * r, '#f3f5ff', 0.85));
    else {
      onTheGround(ctx, see, [0, 0], 0, (c) => c.drawImage(earth(), -360, -360, 720, 720));
      form(ctx, null, null, sh(x + 1.04 * r, y - 0.1 * r, x + 0.5 * r, y, '#100828', 0.95, 1.4));
    }
    ctx.restore();
  }
  if (n % 2) {
    grass(ctx, see, t, radius, { tones: ['#6b76c4'], young: ['#6b76c4'], tall: 0.5, share: 0.24, lying: true });
    grass(ctx, see, t, radius, { tones: WINTER, young: WINTER, tall: 0.5, share: 0.24 });
  } else {
    const low = see.pitch > -0.8; // from above the daisies lie on the grass, from the side they stand in it
    const flowers = DAISIES().map((one) => [one.z, () => daisy(ctx, see, t, one)]);
    grass(ctx, see, t, radius, low ? { ...options, among: [...(options.among ?? []), ...flowers] } : options);
    if (!low) for (const [, draw] of flowers) draw();
    if (n === 0) {
      onTheGround(ctx, see, [-1.36, -0.94], 2.42, (c) => { // its shadow and the weed itself
        c.globalAlpha *= 0.55;
        c.drawImage(weedShadow(), -300 + 8, -210 - 24, 620, 420); // away from the sun, like all the others
      });
      onTheGround(ctx, see, [-1.36, -0.94], 2.42, (c) => c.drawImage(weed(), -300, -210, 620, 420));
    }
  }
}
const weedShadow = () => soft('shadow of the weed', 620, 420, (c) => {
  c.drawImage(weed(), 0, 0, 620, 420);
  c.globalCompositeOperation = 'source-in';
  c.fillStyle = '#070d30';
  c.fillRect(0, 0, 620, 420);
}, 6, 2);

// ── who watches ──
/** She sits with her back to the sun, so the shadow shows her from behind: a bun, a head, shoulders, a stool */
const herShadow = () => soft('shadow of the watcher', 800, 1100, (c) => {
  c.fillStyle = '#0a1240';
  const fill = (draw) => { c.beginPath(); draw(c); c.fill(); };
  fill((q) => q.arc(404, 262, 44, 0, TURN));
  fill((q) => q.ellipse(400, 352, 68, 80, 0, 0, TURN));
  fill((q) => q.rect(372, 400, 56, 60));
  fill((q) => blob(q, [[372, 440], [428, 440], [520, 474], [566, 556], [590, 690], [582, 770], [548, 846], [400, 858], [252, 846], [218, 770], [210, 690], [234, 556], [280, 474]], { k: 0.5 }));
  fill((q) => q.roundRect(262, 838, 276, 36, 12)); // the seat
  for (const [from, to, wide] of [[286, 246, 17], [514, 554, 17], [352, 344, 46], [448, 456, 46]]) fill((q) => trace(q, [[from - wide / 2, 866], [from + wide / 2, 866], [to + wide / 2, 1074], [to - wide / 2, 1074]]));
  fill((q) => q.rect(262, 966, 276, 13));
}, 7, 3);
/** Her long shadow lies over the grass towards the spot. It is longer in the winter, and it swings like the hand of a clock */
function shadowOfHer(ctx, see, t, q, a) {
  const winter = q.fronts.reduce((sum, start, i) => sum + (i % 2 ? -1 : 1) * smooth(start, start + PASS, t), 0);
  const angle = Math.PI / 2 + glide(t, [[q.a, 0.02], [q.fronts[0], -0.1], [q.fronts[1], 0.3], [q.fronts[2], -0.24], [q.fronts[3], 0.24], [q.sink + 0.5, 0.02]]);
  const long = mix(1.24, 1.6, winter);
  ctx.save();
  ctx.globalAlpha *= a;
  onTheGround(ctx, see, HER, angle, (c) => c.drawImage(herShadow(), -400 * 0.516, -1070 * 0.516, 800 * 0.516, 1100 * 0.516), [1, long]);
  ctx.restore();
}

// ── the machine ──
/** Where the machine hovers: { x, y, r, turn, blur } on the screen, foot = the point of the ground below it, lit = how much it shines */
function machineOver(t, q, see) {
  const place = glide(t, [[q.a - 0.5, [0.5, 1.3, 0.62]], [q.a + 0.42, [0.36, 0.8, 0.42]], [q.out, [-0.4, 0.74, 0.16]], [q.whether + 0.12, [-0.12, 0.74, -0.42]], [q.cancer + 0.24, [0.36, 0.76, -0.08]], [q.back + 0.1, [0.1, 0.8, 0.06]], [q.fronts[0] + 0.2, [1.4, 0.6, -0.72]], [q.sink, [1.42, 0.5, -0.7]], [q.sink + 1.2, [1.16, 0.45, -0.5]]]);
  const [x, y, k] = see([place[0], place[1] + 0.025 * Math.sin(2.1 * t), place[2]]);
  const stop = q.back + 0.2;
  const rest = Math.max(0, t - stop);
  return {
    x, y, r: 0.36 * k, foot: [place[0] - 0.42 * place[1], place[2] - 0.12 * place[1]], up: place[1],
    turn: spin(Math.min(t, stop), q.spinFrom, 16, 0.6) + 1.7 * rest + 14.3 * 0.55 * (1 - Math.exp(-rest / 0.55)), blur: mix(0.4, 0.12, smooth(stop, stop + 1.4, t)), lit: mix(1, 0.42, smooth(stop, stop + 0.7, t)),
  };
}
/** It searches: rings of light run from it over the earth to the rim, and nothing answers */
function rings(ctx, see, t, q, foot) {
  for (const start of [q.work - 0.05, q.out + 0.28, q.whether + 0.28, q.cancer + 0.16]) {
    const u = (t - start) / 0.8;
    if (u <= 0 || u >= 1) continue;
    const r = mix(0.1, 1.05, 1 - (1 - u) ** 1.7);
    const a = smooth(0, 0.12, u) * (1 - smooth(0.6, 1, u));
    const hoop = (wide) => (c) => { for (const [size, way] of [[r + wide, 1], [Math.max(0.01, r - wide), -1]]) { for (let i = 0; i <= 60; i++) { const angle = way * (i / 60) * TURN; const [x, y] = see([foot[0] + size * Math.cos(angle), 0, foot[1] + size * Math.sin(angle)]); if (i) c.lineTo(x, y); else c.moveTo(x, y); } c.closePath(); } };
    const spot = spotShape(see, spotAt(t, q) * 1.03);
    for (const [bare, share] of [[true, 1], [false, 0.36]]) { // on the earth it is bright, and in the grass round it only a glimmer goes on
      ctx.save();
      ctx.beginPath();
      if (!bare) ctx.rect(-60, -60, W + 120, H + 120);
      spot(ctx);
      ctx.clip(bare ? 'nonzero' : 'evenodd');
      form(ctx, hoop(0.085), rgba('#37bde0', 0.2 * a * share));
      form(ctx, hoop(0.045), rgba('#5fd2ee', 0.34 * a * share));
      form(ctx, hoop(0.013), rgba('#dcfbff', 0.9 * a * share));
      ctx.restore();
    }
  }
}

// ── the snow in the air, seen from above: every flake falls away from us ──
function flakes(ctx, see, t, a) {
  if (a <= 0.01) return;
  const all = memo('flakes over the meadow', () => { const random = prng(2316); return Array.from({ length: 230 }, () => [-4.6 + 8.4 * random(), -2.5 + 5 * random(), random() * 4.2, 1.5 + 1.1 * random(), 0.009 + 0.009 * random(), random() * 7]); });
  ctx.fillStyle = '#f1f3ff';
  for (const [x, z, start, fall, size, phase] of all) {
    const y = 4.2 - ((start + fall * (t - 330)) % 4.2);
    const [sx, sy, k, deep] = see([x + 0.12 * Math.sin(1.7 * t + phase) + 0.1 * y, y, z + 0.05 * y]);
    if (deep < 0.5 || sx < -40 || sx > W + 40 || sy < -40 || sy > H + 40) continue;
    ctx.globalAlpha = a * 0.9 * smooth(4.2, 3.4, y) * smooth(0, 0.3, y);
    ctx.beginPath();
    ctx.arc(sx, sy, size * k, 0, TURN);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

// ── the sky, once the camera looks along the ground ──
const summerSky = () => memo('summer sky over the meadow', () => plate(W + 400, 900, (x, y) => clamp((y / 900) ** 1.25 + 0.05 * (x / W)), [[0, '#2743ae'], [0.3, '#3f62cc'], [0.6, '#7d93e8'], [0.85, '#c3bdf0'], [1, '#ffdcb8']], { grain: 0.22, seed: 2317 }));
const greySky = () => memo('grey sky over the meadow', () => plate(W + 400, 900, (x, y) => clamp((y / 900) ** 1.1), [[0, '#3b4274'], [0.4, '#555d92'], [0.75, '#7c82b0'], [1, '#a3a6c9']], { grain: 0.26, seed: 2318 }));
function cumulus(c, x, y, wide, high, [dark, body, lit], seed) {
  const random = prng(seed);
  const lumps = Array.from({ length: 11 }, (_, i) => { const u = i / 10; const r = high * (0.2 + 0.4 * Math.sin(Math.PI * u) ** 0.8) * (0.8 + 0.4 * random()); return [x + (u - 0.5) * (wide - 2 * r), y - r * 0.5 - high * 0.42 * Math.sin(Math.PI * clamp(u * 1.1 - 0.05)) * random(), r]; });
  c.save();
  c.beginPath();
  c.rect(x - wide, y - 3 * high, 2 * wide, 3 * high);
  c.clip();
  form(c, (q) => { for (const [px, py, r] of lumps) { q.moveTo(px + r, py); q.arc(px, py, r, 0, TURN); } }, body, sh(0, y + 4, 0, y - 0.55 * high, dark, 0.95));
  for (const [px, py, r] of lumps) form(c, (q) => q.arc(px, py, r, 0, TURN), null, sh(px + 0.9 * r, py - 0.8 * r, px - 0.1 * r, py + 0.2 * r, lit, 0.75));
  c.restore();
}
const clouds = () => art('summer clouds', 2600, 700, (c) => {
  cumulus(c, 1840, 500, 980, 250, ['#8e97e2', '#d5d6fa', '#fff7ea'], 5);
  cumulus(c, 640, 640, 620, 96, ['#8e97e2', '#cdd0f8', '#fff3e2'], 8);
  cumulus(c, 1330, 210, 420, 100, ['#7f8bde', '#b9c0f4', '#f6efff'], 12);
});
const distance = () => art('hills behind the meadow', 2700, 260, (c) => {
  hills(c, 238, 2700, [['#7f92dc', '#b5b6ee'], ['#4f6fb8', '#8ea6dd']], 21);
  const random = prng(2319);
  for (let i = 0; i < 26; i++) crown(c, 40 + 104 * i + 50 * random(), 228 - 14 * random(), 34 + 34 * random(), 24 + 26 * random(), ['#22417c', '#2c5788', '#3f7690', '#6ea096', '#c9c794'], { seed: i, count: 240, size: 6, light: -0.6 });
  form(c, (q) => q.rect(0, 232, 2700, 30), '#2c5788', sh(0, 226, 0, 262, '#6f94c8', 0.7));
});
function skyOver(ctx, t, q, horizon, grey, x) {
  if (horizon < -60) return;
  ctx.drawImage(summerSky(), -200, horizon - 900);
  if (horizon - 900 > -60) { ctx.fillStyle = '#2743ae'; ctx.fillRect(-60, -60, W + 120, horizon - 840); }
  ctx.drawImage(clouds(), -260 + 0.24 * (x - 630) - 9 * (t - q.sink), horizon - 690);
  if (grey > 0) {
    ctx.save();
    ctx.globalAlpha *= grey;
    ctx.drawImage(greySky(), -200, horizon - 900);
    ctx.restore();
  }
  ctx.drawImage(distance(), -330 + 0.4 * (x - 630), horizon - 236);
}

// ── the paper ──
const SHEETS = () => memo('sheets on the meadow', () => {
  const random = prng(2341);
  // the first one comes down alone, once the words have gone, and lands on the bare spot with “does”
  const first = [{ x: 0.02, z: -0.16, land: 0, last: 0.8, side: 1, phase: 0.4 }, { x: 1.02, z: 0.75, land: 0.48, last: 0.95, side: -1, phase: 2 }, { x: -0.92, z: -0.9, land: 0.74, last: 1.05, side: 1, phase: 4 }];
  const more = Array.from({ length: 15 }, (_, i) => ({ x: -1.7 + 5.4 * random(), z: -1.5 + 6.4 * random(), land: 0.86 + 0.1 * i + 0.1 * random(), last: 1.1 + 0.4 * random(), side: random() < 0.5 ? 1 : -1, phase: random() * 7 }));
  return [...first, ...more];
});
/** One sheet on its way down or in the grass */
function sheetInTheAir(ctx, see, t, q, { x, z, land, last, side, phase }) {
  const u = (t - (q.does - 0.06 + land - last)) / last;
  if (u <= 0) return;
  const left = 1 - clamp(u);
  const swing = Math.sin(6.4 * clamp(u) + phase);
  const [sx, sy, k, deep] = see([x + side * (0.5 * swing * Math.sqrt(left) + 0.9 * left), 0.2 + 2.9 * left ** 1.15, z]);
  if (deep < 0.7 || sx < -200 || sx > W + 200 || sy < -240) return;
  const calm = Math.sqrt(left);
  leaf(ctx, sx, sy, 0.48 * k, side * (0.12 + 0.55 * calm * Math.cos(6.4 * clamp(u) + phase)), 1.12 + 0.5 * calm * Math.sin(6.4 * clamp(u) + phase + 1), 0, { paper: '#e9e2d6', shade: '#8f8bb8', lit: '#ffffff' });
}

// ── what is written ──
function writing(ctx, t, q, a) {
  ctx.save();
  ctx.globalAlpha *= a;
  /** Lines over the meadow, with a shade below them. [list, y, size] each */
  const block = (lines, from, gone, x, y, wide) => {
    const there = smooth(from - 0.25, from + 0.1, t) * (1 - smooth(gone, gone + 0.3, t));
    if (there <= 0) return;
    ctx.save();
    ctx.globalAlpha *= there;
    halo(ctx, x, y, wide, '#0b1440', 0.82, { flat: 0.52, op: 'source-over', grain: 0.2 });
    for (const [list, base, size] of lines) words(ctx, t, list, 104, base, { size, lead: 0 });
    ctx.restore();
  };
  block([[[{ w: 'WILL', t: q.will - 0.04 }, { w: 'IT', t: q.will + 0.07 }], 300, 156], [[{ w: 'COME', t: q.come - 0.03 }, { w: 'BACK?', t: q.back - 0.03 }], 456, 156]], q.will, q.fronts[0] - 0.12, 420, 330, 720);
  block([[[{ w: '2', t: q.two - 0.04 }, { w: 'YEARS', t: q.years - 0.1 }], 404, 250]], q.two, q.sink + 0.1, 440, 330, 760);
  const gone = 1 - smooth(q.not + 0.02, q.not + 0.4, t);
  if (gone > 0 && t > q.wait - 0.2) {
    ctx.globalAlpha *= gone;
    words(ctx, t, [{ w: 'THIS', t: q.protects - 0.13 }, { w: 'WAIT', t: q.protects - 0.05 }], 104, 220, { size: 150, lead: 0 }); // the horizon has to be below them first
    words(ctx, t, [{ w: 'PROTECTS', t: q.protects + 0.03 }], 104, 372, { size: 150, lead: 0 });
  }
  ctx.restore();
}

/** 2.31 to 2.34. machine 0 = without the machine (the passage brings it), near 0..1 = how much of its wind and its shadow has reached the grass, word 0..1 = what is written */
export function meadowPicture(ctx, t, s, { machine = 1, near = 1, word = 1 } = {}) {
  const q = meadowPlan(s);
  const see = lensOver(t, q);
  const [spotX, spotY, spotK] = see([0, 0, 0]);
  const horizon = horizonOf(see, mix(548, 812, smooth(q.sink, q.sink + SINK, t)));
  const grey = smooth(q.not - 0.12, q.not + 0.75, t);
  const disc = machineOver(t, q, see);
  const pushed = [disc.foot[0] + 0.42 * disc.up, disc.foot[1] + 0.12 * disc.up, 1.5 * near * (1 - smooth(q.back + 0.2, q.back + 0.9, t))];
  const done = q.fronts.filter((start) => t >= start + PASS).length;
  const side = smooth(-1.1, -0.7, see.pitch);
  skyOver(ctx, t, q, horizon, grey, spotX);

  const among = [];
  const discWithLight = () => {
    const [fx, fy, fk] = see([disc.foot[0], 0, disc.foot[1]]);
    halo(ctx, fx, fy, 0.62 * fk, '#060a28', 0.6 * near, { flat: mix(1, 0.2, side), op: 'source-over', grain: 0.1 });
    if (machine > 0) shiningMachine(ctx, disc, disc.lit * (1 - 0.6 * grey));
  };
  if (side > 0) {
    const [hx, hy, hk] = see([HER[0], 0, HER[1]]);
    if (hx < W + 420) among.push([HER[1], () => watcher(ctx, hx, hy, 1.72 * hk * Math.cos(see.pitch), t, { flip: true, nod: 0.34 + 0.07 * Math.sin(0.9 * t), note: 0.5 + 0.5 * Math.sin(1.3 * t), l: mix(1, 0.45, Math.round(grey * 12) / 12), r: 0.25 })]);
    among.push([-0.5, discWithLight]);
    if (t > q.not - 0.4) for (const sheet of SHEETS()) if (t >= q.does - 0.06 + sheet.land) among.push([sheet.z, () => sheetInTheAir(ctx, see, t, q, sheet)]);
  }
  season(ctx, see, t, q, done, horizon, { push: pushed, among });
  const next = done < 4 ? clamp((t - q.fronts[done]) / PASS) : 0;
  if (next > 0) { // the next season comes over the meadow like the shadow of a cloud
    const [picture, c] = memo('the next season', () => canvas(W + 120, H + 120));
    c.reset();
    c.save();
    c.translate(60, 60);
    season(c, see, t, q, done + 1, horizon);
    c.restore();
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.globalCompositeOperation = 'destination-in';
    const [dx, dy] = [0.955, 0.296];
    const front = mix(-260, 2460, next);
    const fade = c.createLinearGradient((front - 190) * dx, (front - 190) * dy, (front + 190) * dx, (front + 190) * dy);
    fade.addColorStop(0, '#000');
    fade.addColorStop(0.35, 'rgba(0,0,0,0.86)');
    fade.addColorStop(0.65, 'rgba(0,0,0,0.2)');
    fade.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = fade;
    c.fillRect(0, 0, W + 120, H + 120);
    ctx.drawImage(picture, -60, -60);
    ctx.save();
    ctx.translate((front - 60) * dx - 60, (front - 60) * dy - 60);
    ctx.rotate(Math.atan2(dy, dx));
    ctx.fillStyle = memo('shade before the next season', () => { const g = ctx.createLinearGradient(-420, 0, 420, 0); g.addColorStop(0, 'rgba(9,14,52,0)'); g.addColorStop(0.5, 'rgba(9,14,52,0.5)'); g.addColorStop(1, 'rgba(9,14,52,0)'); return g; });
    ctx.fillRect(-420, -2600, 840, 5200);
    ctx.restore();
  }
  // light: the sun comes over the grass from the right, the left stays in the shade, and at last a warm light lies where the spot was
  const winter = clamp(q.fronts.reduce((sum, start, i) => sum + (i % 2 ? -1 : 1) * smooth(start, start + PASS, t), 0));
  const above = 1 - side;
  if (above > 0) {
    halo(ctx, 1500, 260, 1250, '#ffd48a', 0.62 * above * (1 - 0.75 * winter), { grain: 0, op: 'overlay' });
    halo(ctx, 160, 980, 1100, '#0a1240', 0.62 * above, { op: 'source-over', grain: 0.12 });
    halo(ctx, 130, 60, 900, '#0a1240', 0.5 * above, { op: 'source-over', grain: 0.12 });
  }
  const seenFromSide = smooth(q.sink + 0.6, q.sink + 1.5, t);
  if (seenFromSide > 0) {
    halo(ctx, spotX, spotY - 0.1 * spotK, 1.75 * spotK, '#e8903a', 0.5 * seenFromSide * (1 - grey), { flat: 0.3, grain: 0.3 });
    halo(ctx, spotX, spotY - 0.16 * spotK, 0.95 * spotK, '#ffc766', 0.55 * seenFromSide * (1 - grey), { flat: 0.32, grain: 0.3 });
  }
  if (side < 1) shadowOfHer(ctx, see, t, q, 0.62 * (1 - side));
  if (t < q.fronts[0]) rings(ctx, see, t, q, [disc.foot[0] + 0.42 * disc.up, disc.foot[1] + 0.12 * disc.up]);
  flakes(ctx, see, t, winter);
  const overTheGrass = 1 - smooth(-0.85, -0.4, see.pitch); // only when the camera is low do blades stand in front of it
  if (overTheGrass > 0) {
    ctx.save();
    ctx.globalAlpha *= overTheGrass;
    discWithLight();
    ctx.restore();
  }
  if (grey > 0) { // the colours go out of it
    ctx.save();
    ctx.globalCompositeOperation = 'saturation';
    ctx.fillStyle = rgba('#7a7a86', 0.62 * grey);
    ctx.fillRect(-60, -60, W + 120, H + 120);
    ctx.globalCompositeOperation = 'multiply';
    ctx.fillStyle = rgba('#8f95c4', 0.62 * grey);
    ctx.fillRect(-60, -60, W + 120, H + 120);
    ctx.restore();
  }
  if (t > q.not - 0.4) for (const sheet of SHEETS()) if (t < q.does - 0.06 + sheet.land) sheetInTheAir(ctx, see, t, q, sheet);
  if (word > 0) writing(ctx, t, q, word);
}

// ── from the sky to the meadow ──
/** Letters as large as a hand: drawn as type, not as a small picture made large */
function largeLetters(ctx, rows, pitch, tone) {
  for (let j = 1; j < rows.length; j++) {
    const [one, two] = [rows[j - 1], rows[j]];
    for (let i = Math.ceil(one.s / pitch - 0.5); (i + 0.5) * pitch <= two.s; i++) {
      if ((i + 0.5) * pitch <= one.s) continue;
      const u = ((i + 0.5) * pitch - one.s) / (two.s - one.s);
      const [ax, ay, bx, by] = [mix(one.a[0], two.a[0], u), mix(one.a[1], two.a[1], u), mix(one.b[0], two.b[0], u), mix(one.b[1], two.b[1], u)];
      const size = Math.hypot(bx - ax, by - ay) * 0.62;
      ctx.save();
      ctx.translate((ax + bx) / 2, (ay + by) / 2);
      ctx.rotate(Math.atan2(by - ay, bx - ax) - Math.PI / 2);
      type(ctx, letterAt(i), 0, 0.362 * size, { size, font: 'sans', weight: 800, color: tone, align: 'center' });
      ctx.restore();
    }
  }
}
/** 2.30 → 2.31: the written tape comes close, so close that we can read single letters. It flies off over our heads, and what it uncovers is a meadow far below. The machine lets it go and sinks down to the grass */
export const tapeFliesOff = {
  k: 'fn',
  lead: 0.52,
  dur: 1.42,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const q = meadowPlan(s);
    const { rows, pitch, lit, shade, fresh } = tapeInTheSky(t, s);
    const middle = rows.reduce((best, row) => (Math.abs((row.a[0] + row.b[0]) / 2 - 1010) + Math.abs((row.a[1] + row.b[1]) / 2 - 742) < Math.abs((best.a[0] + best.b[0]) / 2 - 1010) + Math.abs((best.a[1] + best.b[1]) / 2 - 742) ? row : best));
    const [mx, my] = [1010, 742];
    const come = clamp(u / 0.46);
    const go = clamp((u - 0.4) / 0.6);
    const size = Math.exp(Math.log(6.3) * come ** 1.35 - Math.log(3) * smooth(0.1, 1, go));
    const angle = 0.02 * smooth(0, 1, come) - 0.3 * go ** 1.5;
    const [cx, cy] = [mix(mix(1010, 960, come), 1500, go ** 1.6), mix(742, 838, smooth(0, 1, come)) - 1650 * go ** 1.9];
    const [cos, sin] = [Math.cos(angle) * size, Math.sin(angle) * size];
    const wave = 58 * smooth(0, 0.35, go) + 10 * come;
    const put = ([x, y], row) => {
      const flutter = (wave * Math.sin((row.s - middle.s) / 26 - 9 * u * 1.42)) / size;
      const [dx, dy] = [x - mx, y - my + flutter];
      return [cx + dx * cos - dy * sin, cy + dx * sin + dy * cos];
    };
    const finer = [];
    rows.forEach((row, i) => {
      const nextRow = rows[i + 1];
      if (!nextRow) return finer.push(row);
      for (let n = 0; n < 5; n++) { const v = n / 5; finer.push({ ...row, s: mix(row.s, nextRow.s, v), a: [mix(row.a[0], nextRow.a[0], v), mix(row.a[1], nextRow.a[1], v)], b: [mix(row.b[0], nextRow.b[0], v), mix(row.b[1], nextRow.b[1], v)] }); }
    });
    const flying = finer.map((row) => ({ ...row, a: put(row.a, row), b: put(row.b, row) }));
    trailsPicture(ctx, t, s, { band: 0, machine: 0, word: 0 });
    form(ctx, (c) => c.rect(-60, -60, W + 120, H + 120), rgba('#141c58', 0.4 * smooth(0, 0.4, u)));
    writtenInTheSky(ctx, t, s, 1 - smooth(0.26, 0.4, u), 1 - smooth(0, 0.16, u)); // YOUR MEDICINE stays in the sky until the tape lifts
    if (u > 0.36) { // below the lower edge of the tape lies the meadow
      const near = flying.filter((row) => row.b[0] > -700 && row.b[0] < W + 700 && Math.abs(row.s - middle.s) < 420);
      const on = ([x, y], way) => [x + way * 4000 * Math.cos(angle), y + way * 4000 * Math.sin(angle)]; // the edge goes on straight to both sides
      const under = [on(near[0].b, -1), ...near.map((row) => row.b), on(near.at(-1).b, 1), [W + 5000, H + 3000], [-5000, H + 3000]];
      ctx.save();
      ctx.beginPath();
      trace(ctx, under);
      ctx.clip();
      meadowPicture(ctx, t, s, { machine: 0, near: smooth(0.6, 0.98, u), word: 0 });
      const drop = 40 + 190 * go;
      for (let i = 0; i < 8; i++) { // the shadow of the tape runs over the grass
        ctx.fillStyle = rgba('#070d34', 0.1);
        ctx.beginPath();
        trace(ctx, [...near.map((row) => [row.a[0] - 0.5 * drop, row.a[1]]), ...near.toReversed().map((row) => [row.b[0] - 0.5 * drop, row.b[1] + drop * (0.55 + 0.1 * i)])]);
        ctx.fill();
      }
      ctx.restore();
    }
    const large = size > 2.2;
    tape(ctx, flying, { pitch, size: 0.62, lit: (i, at) => (large ? 0 : Math.max(lit(i, at), smooth(0, 0.16, u))), paper: '#fdf1e0' });
    if (u < 0.2) {
      ctx.save();
      ctx.globalAlpha *= 1 - smooth(0, 0.2, u);
      fresh(ctx, flying.filter((row, i) => i % 5 === 0));
      ctx.restore();
    }
    const old = 1 - smooth(0.12, 0.4, u);
    if (old > 0) { // the light that lay on it in the sky goes with it for a while
      ctx.save();
      ctx.globalAlpha *= old;
      ctx.translate(cx, cy);
      ctx.rotate(angle);
      ctx.scale(size, size);
      ctx.translate(-mx, -my);
      withUnit(size, () => shade(ctx));
      ctx.restore();
    }
    ctx.save();
    ctx.globalAlpha *= 1 - old;
    form(ctx, [...flying.map((row) => row.a), ...flying.toReversed().map((row) => row.b)], null, sh(0, cy + 0.56 * 106 * size, 0, cy + 0.1 * 106 * size, '#c08fb4', 0.75), sh(0, cy - 0.6 * 106 * size, 0, cy - 0.2 * 106 * size, '#ffffff', 0.8), sh(-80, 0, 700, 0, '#a184c4', 0.45));
    ctx.restore();
    if (large) largeLetters(ctx, flying.filter((row) => Math.max(row.a[0], row.b[0]) > -500 && Math.min(row.a[0], row.b[0]) < W + 500 && Math.abs(row.s - middle.s) < 900), pitch, '#1a1f66');
    const [from, to, sunk] = [machineInTheSky(t, s), machineOver(t, q, lensOver(t, q)), smooth(0.16, 0.96, u)];
    shiningMachine(ctx, { x: mix(from.x, to.x, sunk), y: mix(from.y, to.y, sunk) + 60 * Math.sin(Math.PI * sunk), r: mix(from.r, to.r, sunk) * (1 + 0.5 * Math.sin(Math.PI * sunk)), turn: to.turn, blur: mix(from.blur, to.blur, sunk) });
  },
};
