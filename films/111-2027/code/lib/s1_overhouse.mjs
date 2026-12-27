// 1.17 and 1.18 · The last loop of the pencil is the hedge round your garden, from above, at night. Six shadows of planes run over roof, snow and paddling pool, and you sleep under the skylight.
// Then the camera rises to the horizon, and there stands a whole chain of lights.
import {
  art, blob, circlePts, clamp, form, H, halo, limb, lin, memo, mix, mixHex, orb, P, plate, prng, rgba, s2, sh, type, W, widthOf, withUnit, xo,
} from '../../../../bausatz/index.mjs';
import { handShape } from '../../../../bausatz/person-parts.mjs';
import { POOL, roomAbove } from './bed.mjs';
import { eye, outline, together } from './eye.mjs';
import { farHouse } from './home.mjs';
import { layOn } from './mill.mjs';
import { smooth, timesOf, zoomBetween } from './passage.mjs';
import { kitchenPlan, LAST, page, pageCamera } from './s1_kitchen.mjs';
import { step } from './s1_teile.mjs';
import { firTree } from './trees.mjs';

const TURN = 2 * Math.PI;
export const housePlan = (s) => {
  const w = (phrase, nth = 0, from = '1.17') => s.T.G(phrase, nth, s.r(from) - 0.1);
  return { six: s.r('1.17'), passed: w('passed over'), house: w('house'), slept: w('slept right'), them: w('them', 0), more: s.r('1.18'), way: w('way', 0, '1.18'), over: s.r('1.19') };
};

// ── the world: metres, x to the right, z up in the picture, y towards us. The moon stands at the upper left ──
const MOON = [0.8, -0.66]; // so far a shadow falls for every metre of height
const HEDGE = { rx: 15.2, rz: 8.75 };
const SNOW = { lit: '#b9c6fa', base: '#7686dc', shade: '#4756b8', deep: '#222c80', far: '#5a68c8' };

/** The hedge: the loop of the pencil, stretched, and closed. i = the same points as LAST.line */
const hedgeLine = memo.bind(null, 'line of the hedge', () => {
  const [ax, ay] = LAST.at;
  const n = LAST.line.length;
  const turns = (TURN + 0.55) / TURN;
  return LAST.line.map(([x, y], i) => {
    const share = Math.min(1, (i / (n - 1)) * turns); // the end that crosses the beginning creeps back
    const a = -2.2 + 1.2 + share * TURN;
    const r = 1 + 0.016 * Math.sin(3 * a + 3) + 0.01 * Math.sin(7 * a);
    void x; void y; void ax; void ay;
    return [HEDGE.rx * r * Math.cos(a), -HEDGE.rz * r * Math.sin(a)];
  });
});

// ── trees as lists of branches in metres, so that they throw real shadows and rise when the camera tilts ──
const branches = (seed, high) => memo(`branches ${seed} ${high}`, () => {
  const random = prng(1700 + seed);
  const list = [];
  const grow = (from, dir, long, r, level) => {
    const bend = [0, 1, 2].map(() => (random() - 0.5) * 0.35);
    const to = from.map((v, i) => v + long * (dir[i] + 0.5 * bend[i]));
    const middle = from.map((v, i) => mix(v, to[i], 0.5) + 0.09 * long * bend[(i + 1) % 3]);
    list.push({ points: [from, middle, to], r: [r, r * 0.8, r * 0.62], level });
    if (level === 0) return;
    const many = level > 3 ? 4 : level > 1 ? 3 : 2;
    const spin = random() * TURN;
    for (let i = 0; i < many; i++) {
      const a = spin + (i / many) * TURN + 0.5 * (random() - 0.5);
      const out = level > 3 ? 0.95 : 0.8;
      const side = [Math.cos(a), 0.25 + 0.3 * random(), Math.sin(a)];
      const next = dir.map((v, k) => v * (1 - out * 0.55) + side[k] * out);
      const size = Math.hypot(...next);
      grow(to, next.map((v) => v / size), long * (0.66 + 0.16 * random()), r * 0.6, level - 1);
    }
  };
  grow([0, 0, 0], [0.03, 1, 0.02], high * 0.27, high * 0.026, 4);
  return list;
});
const TREES = [[-12.1, 5.2, 7.6, 1], [12.9, 5.9, 6.4, 2], [-3.4, 7.9, 5.4, 3], [-21.5, 1.5, 8.5, 5], [19.5, -8.2, 7.5, 6]];
const FIRS = [[-19.5, 10.6, 3.1], [-15.8, 12.4, 2.5], [20.4, 10.4, 3.2], [16.4, 12.6, 2.4], [-20.8, -9.6, 3], [21.8, -3.4, 2.7], [-17.4, -11.9, 2.4], [10.4, 12.4, 2.6], [2.5, 13.4, 2.1], [-8.5, 13.2, 2.3], [23, 4, 2.6]];

function tree(ctx, see, [x0, z0, high, seed]) {
  const list = branches(seed, high);
  const [, , k, deep] = see([x0, high * 0.6, z0]);
  if (deep < 1.5) return;
  void k;
  for (const { points, r } of list) {
    const on = points.map(([x, y, z]) => see([x0 + x, y, z0 + z]));
    if (on.some((p) => p[3] < 0.8)) continue;
    const radii = r.map((v, i) => Math.max(0.6, v * on[i][2]));
    form(ctx, limb(on.map(([x, y]) => [x, y]), radii, 8), '#2a2f7c');
    if (radii[0] > 1.1) form(ctx, limb(on.map(([x, y], i) => [x - 0.35 * radii[i], y - 0.45 * radii[i]]), radii.map((v) => v * 0.72), 8), '#dfe7ff');
  }
}
/** A fir: jagged discs one over the other, from above a star, from the side a tree */
function fir(ctx, see, [x0, z0, wide], seed) {
  const floors = 6;
  const random = prng(2600 + seed);
  const high = wide * 2.9;
  const [ax, ay, ak, deep] = see([x0, 0.5 * high, z0]);
  if (deep < 2 || ax < -3 * wide * ak || ax > W + 3 * wide * ak || ay < -3 * wide * ak || ay > H + 3 * wide * ak) return;
  for (let i = 0; i < floors; i++) {
    const share = i / floors;
    const r = wide * (1 - share) ** 0.9;
    const y = high * (0.1 + 0.86 * share);
    const count = 11 - i;
    const spin = random() * TURN;
    const ring = [];
    for (let j = 0; j < 2 * count; j++) {
      const a = spin + (j / (2 * count)) * TURN;
      const out = j % 2 ? 0.62 : 1 - 0.16 * random();
      ring.push(see([x0 + r * out * Math.cos(a), y - (j % 2 ? 0 : 0.12 * r), z0 + r * out * Math.sin(a)]));
    }
    const top = see([x0, y + high * 0.2, z0]);
    if (top[3] < 1 || ring.some((p) => p[3] < 0.8)) return;
    const [left, right] = [Math.min(...ring.map(([x]) => x)), Math.max(...ring.map(([x]) => x))];
    const flat = Math.max(...ring.map(([, y1]) => y1)) - Math.min(...ring.map(([, y1]) => y1));
    const [mx, my] = [top[0], top[1]];
    const radius = 0.5 * (right - left);
    const shapes = [ring.map(([x, y1]) => [x, y1])];
    if (flat < 1.5 * (right - left)) { // from above only the star, from the side the star and its tip
      const low = ring.reduce((best, q) => (q[0] < best[0] ? q : best));
      const high1 = ring.reduce((best, q) => (q[0] > best[0] ? q : best));
      shapes.push([[low[0], low[1]], [mx, my], [high1[0], high1[1]]]);
    }
    form(ctx, together(shapes.map(oneWay)), mixHex('#253084', '#3c49a6', share), sh(mx - radius, my - radius, mx + 0.3 * radius, my + 0.3 * radius, '#e2e9ff', 0.95), sh(mx + radius, my + radius, mx, my, '#141a55', 0.7));
  }
}
/** Outlines that melt into each other have to run the same way round */
const oneWay = (points) => (points.reduce((sum, [a, b], i) => { const [a1, b1] = points[(i + 1) % points.length]; return sum + a * b1 - a1 * b; }, 0) > 0 ? points : points.toReversed());

// ── the ground, painted from above once ──
const LAND = { left: -26, top: 17, wide: 52, high: 33, px: 48 };
const POND = { x: -8.1, z: 4.3, r: 2.15 };
const ground = () => art('garden from above', LAND.wide * LAND.px, LAND.high * LAND.px, (c) => {
  const [w, h] = [LAND.wide * LAND.px, LAND.high * LAND.px];
  c.drawImage(plate(w, h, (x, y) => {
    const [mx, mz] = [x / LAND.px + LAND.left, LAND.top - y / LAND.px];
    const inside = clamp(1.25 - Math.hypot(mx / 15.5, mz / 9.2));
    const soft = 0.05 * Math.sin(mx * 0.9 + 1.7 * Math.sin(mz * 0.7)) + 0.04 * Math.sin(mz * 1.3 + 2);
    return 0.44 + 0.62 * clamp(inside * 1.6) * (0.92 - 0.012 * mx) + soft;
  }, [[0, SNOW.deep], [0.3, SNOW.shade], [0.62, SNOW.base], [1, SNOW.lit]], { grain: 0.32, seed: 170 }), 0, 0);
  c.scale(LAND.px, LAND.px);
  c.translate(-LAND.left, LAND.top);
  c.scale(1, -1); // from here on metres, z upwards
  const at = (x, y, z) => [x + y * MOON[0], z + y * MOON[1]];
  const dark = rgba(SNOW.deep, 0.75);
  // the street outside the garden, with tracks
  form(c, [[-26, -10.9], [26, -9.9], [26, -14.8], [-26, -15.4]], '#5c6ac4', sh(0, -10, 0, -11.2, '#d5defc', 0.8), sh(0, -15.6, 0, -13, SNOW.deep, 0.6));
  for (const off of [0, 0.28, 1.5, 1.78]) form(c, limb([[-26, -13.9 + off], [-5, -13.4 + off], [26, -13 + off]], [0.07, 0.07, 0.07], 30), rgba('#39459c', 0.8));
  // shadows of everything that stands
  for (const [x, z, high, seed] of TREES) for (const { points, r } of branches(seed, high)) form(c, limb(points.map(([px, py, pz]) => at(x + px, py, z + pz)), r.map((v) => Math.max(0.03, v)), 8), dark);
  FIRS.forEach(([x, z, wide]) => form(c, (q) => blob(q, [[x - wide * 0.7, z + wide * 0.4], [x + wide * 0.5, z + wide * 0.8], [...at(x, wide * 2.9, z), 1], [x - wide * 0.5, z - wide * 0.9]], { k: 0.3 }), rgba(SNOW.deep, 0.7)));
  const corners = [];
  for (const u of [-HOUSE.long, HOUSE.long]) for (const [v, y] of [[-HOUSE.wide, HOUSE.eaves], [HOUSE.wide, HOUSE.eaves], [0, HOUSE.ridge], [-HOUSE.wide + 0.4, 0], [HOUSE.wide - 0.4, 0]]) { const [x, , z] = onHouse(u, v, y); corners.push(at(x, y, z)); }
  form(c, outline(corners.map(([x, z]) => [x, z])), rgba(SNOW.deep, 0.8));
  // footprints: from the gate to the door, one after the other
  const way = [[11.9, 5.6], [10.6, 3.2], [11.2, 0.2], [10.8, -3.2], [8.4, -5.8]];
  for (let i = 0; i < 26; i++) {
    const u = (i / 25) * (way.length - 1);
    const n = Math.min(way.length - 2, Math.floor(u));
    const [x, z] = [mix(way[n][0], way[n + 1][0], u - n), mix(way[n][1], way[n + 1][1], u - n)];
    const a = Math.atan2(way[n + 1][1] - way[n][1], way[n + 1][0] - way[n][0]);
    const side = i % 2 ? 0.2 : -0.2;
    c.save();
    c.translate(x - side * Math.sin(a), z + side * Math.cos(a));
    c.rotate(a);
    form(c, (q) => q.ellipse(0.03, -0.03, 0.25, 0.13, 0, 0, 7), '#f4f7ff');
    form(c, (q) => q.ellipse(0, 0, 0.24, 0.12, 0, 0, 7), '#5161bb');
    c.restore();
  }
  // the hedge: shadow, leaves, snow on it. A gate where the pencil line crossed itself
  const line = hedgeLine();
  const count = 150;
  const random = prng(77);
  const gate = (i) => i > 5 && i < 12;
  for (const [dx, dz, size, tone] of [[0.75, -0.62, 1.02, rgba(SNOW.deep, 0.55)], [0, 0, 1, '#28337f'], [-0.1, 0.1, 0.74, '#dbe4ff']]) {
    const r = prng(31);
    for (let i = 0; i < count; i++) {
      if (gate(i)) { r(); r(); continue; }
      const [x, z] = line[Math.floor((i / count) * (line.length - 1) / 1.0876)];
      const wide = (0.62 + 0.2 * r()) * size;
      form(c, circlePts(x + dx + 0.12 * (r() - 0.5), z + dz, wide, 18), tone, tone === '#dbe4ff' && sh(x + wide, z - wide, x - 0.2, z + 0.2, '#7f8fdc', 0.8));
    }
  }
  void random;
  // the paddling pool: frozen, somebody forgot the duck in it
  const { x, z, r } = POND;
  form(c, circlePts(x + 0.5, z - 0.42, r * 1.06, 60), dark);
  form(c, circlePts(x, z, r * 1.06, 80), '#3f9fc4', sh(x - r, z + r, x + 0.2 * r, z - 0.2 * r, '#d6f6ff', 0.95), sh(x + r, z - r, x, z, '#1e4f8e', 0.8));
  for (let i = 0; i < 12; i += 2) form(c, (q) => { q.arc(x, z, r * 1.06, (i / 12) * TURN, ((i + 0.9) / 12) * TURN); q.arc(x, z, r * 0.88, ((i + 0.9) / 12) * TURN, (i / 12) * TURN, true); q.closePath(); }, rgba('#f0f6ff', 0.8));
  form(c, circlePts(x, z, r * 0.86, 80), '#8fd0ea', sh(x + r, z - r, x - 0.4 * r, z + 0.4 * r, '#4a86c8', 0.8), orb(x - 0.5, z + 0.6, 1.2, '#e9fbff', 0.8));
  for (const crack of [[[-1.5, 0.4], [-0.4, 0.1], [0.3, 0.6], [1.6, 0.2]], [[0.3, 0.6], [0.5, 1.5]], [[-0.4, 0.1], [-0.9, -1.2]]]) form(c, limb(crack.map(([px, pz]) => [x + px, z + pz]), crack.map(() => 0.025), 10), '#f4fcff');
  form(c, (q) => blob(q, [[x - 1.75, z - 0.5], [x - 1.2, z - 1.35], [x - 0.2, z - 1.75], [x + 0.6, z - 1.55], [x - 0.3, z - 1.1], [x - 1.1, z - 0.4]]), '#eef3ff', sh(x, z - 1.8, x - 0.8, z - 0.6, '#9fb0ee', 0.7));
  duck(c, x + 0.62, z - 0.15);
  // its edge melts into the land around it
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.globalCompositeOperation = 'destination-in';
  for (const [x0, y0, x1, y1] of [[0, 0, 0, 120], [0, h, 0, h - 120], [0, 0, 120, 0], [w, 0, w - 120, 0]]) {
    const fade = c.createLinearGradient(x0, y0, x1, y1);
    fade.addColorStop(0, 'rgba(0,0,0,0)');
    fade.addColorStop(1, 'rgba(0,0,0,1)');
    c.fillStyle = fade;
    c.fillRect(0, 0, w, h);
  }
}, 1);
function duck(c, x, z) {
  form(c, (q) => q.ellipse(x + 0.12, z - 0.1, 0.5, 0.38, 0.3, 0, 7), rgba('#2c5aa0', 0.6));
  form(c, (q) => blob(q, [[x - 0.55, z + 0.16, 1], [x - 0.2, z + 0.34], [x + 0.28, z + 0.28], [x + 0.42, z], [x + 0.2, z - 0.3], [x - 0.24, z - 0.3]]), '#f0b23c', sh(x + 0.4, z - 0.4, x - 0.1, z + 0.05, '#a86a2c', 0.8), sh(x - 0.5, z + 0.5, x, z + 0.05, '#fff0b8', 0.9));
  form(c, circlePts(x + 0.3, z + 0.02, 0.23, 24), '#f6c24e', sh(x + 0.1, z + 0.25, x + 0.35, z, '#fff6d0', 0.9), sh(x + 0.5, z - 0.2, x + 0.3, z, '#b87830', 0.6));
  form(c, (q) => q.ellipse(x + 0.56, z + 0.02, 0.13, 0.08, 0, 0, 7), '#e07a2c');
}

/** The neighbours: x, z, half length, half depth, quarter turned?, a light still on? */
const NEXT = [
  [-41, 34, 5.6, 4.3, 0.06, 0], [-13, 33, 6, 4.4, -0.05, 0], [15.5, 34.5, 5.4, 4.6, 0.09, 1], [43, 33, 6, 4.2, -0.08, 0],
  [-55, 61, 5.8, 4.4, -0.06, 1], [-27, 60, 5.6, 4.6, 0.08, 0], [1.5, 62, 6, 4.3, 0.02, 0], [30, 60, 5.6, 4.4, -0.07, 0], [58, 62, 6, 4.4, 0.05, 1],
].map(([x, z, long, wide, turn, lit], i) => ({ x, z, long, wide, turn, lit, seed: i, eaves: 2.8, ridge: 6.6 }));
const PINES = (() => {
  const random = prng(4711);
  const list = [];
  for (const { x, z } of NEXT) for (const side of [-1, 1]) list.push([x + side * (9.6 + 2 * random()), z + (random() - 0.6) * 9, 1.5 + 1.5 * random()]);
  for (let i = 0; i < 12; i++) list.push([(i - 5.5) * 11 + 5 * random(), 74 + 9 * random(), 2.2 + random()]);
  return list;
})();
const FAR = { left: -96, top: 126, wide: 192, high: 142, px: 12 };
/** The land behind the garden: the streets, the gardens of the others, everything asleep */
const village = () => art('village from above', FAR.wide * FAR.px, FAR.high * FAR.px, (c) => {
  const [w, h] = [FAR.wide * FAR.px, FAR.high * FAR.px];
  c.drawImage(plate(w, h, (x, y) => {
    const [mx, mz] = [x / FAR.px + FAR.left, FAR.top - y / FAR.px];
    return 0.42 + 0.1 * Math.sin(mx * 0.12 + 1.9 * Math.sin(mz * 0.09)) + 0.08 * Math.sin(mz * 0.21 + 0.05 * mx) + 0.1 * Math.exp(-(((mx - 4) / 60) ** 2) - ((mz - 48) / 34) ** 2);
  }, [[0, SNOW.deep], [0.3, SNOW.shade], [0.62, SNOW.base], [1, SNOW.lit]], { grain: 0.34, seed: 171 }), 0, 0);
  c.scale(FAR.px, FAR.px);
  c.translate(-FAR.left, FAR.top);
  c.scale(1, -1);
  const road = (points, wide) => {
    form(c, limb(points, points.map(() => wide), 40), '#5561bd', sh(0, points[0][1] + wide, 0, points[0][1], '#dbe3ff', 0.35));
    for (const off of [-0.46, -0.34, 0.34, 0.46]) form(c, limb(points.map(([x, z]) => [x + off * wide * (points[0][0] === points[1][0] ? 1 : 0), z + off * wide * (points[0][0] === points[1][0] ? 0 : 1)]), points.map(() => 0.11), 40), rgba('#36429a', 0.85));
  };
  road([[-100, 20.5], [-30, 21.2], [30, 20.6], [100, 21.4]], 2.5);
  road([[-100, 47.5], [-30, 47], [30, 48], [100, 47.2]], 2.5);
  road([[-28, 18], [-28, 80], [-28, 130]], 2.2);
  road([[29, 18], [29, 60], [29, 130]], 2.2);
  const shade = rgba(SNOW.deep, 0.72);
  const random = prng(88);
  for (const { x, z, long, wide, turn, eaves, ridge } of NEXT) {
    // garden and hedge, a path to the street, the shadow of the house
    const [gx, gz] = [11.4, 9.6];
    const line = [];
    for (let i = 0; i < 84; i++) {
      const a = (i / 84) * TURN;
      const box = 1 / (Math.abs(Math.cos(a)) ** 6 + Math.abs(Math.sin(a)) ** 6) ** (1 / 6);
      line.push([x + gx * box * Math.cos(a) * 0.96, z - 0.6 + gz * box * Math.sin(a)]);
    }
    form(c, (q) => q.roundRect(x - gx, z - 0.6 - gz, 2 * gx, 2 * gz, 3), rgba('#a9b7f6', 0.5));
    for (const [dx, dz, size, tone] of [[0.7, -0.6, 0.95, rgba(SNOW.deep, 0.55)], [0, 0, 0.95, '#28337f'], [-0.12, 0.14, 0.68, '#dbe4ff']]) line.forEach(([px, pz], i) => { if (Math.abs(i - 62) > 2) form(c, circlePts(px + dx, pz + dz, size * (0.85 + 0.25 * Math.sin(i * 2.4)), 12), tone); });
    form(c, limb([[x + 1, z - wide], [x + 1.6, z - 8], [x - 0.4, z - 12.4]], [0.6, 0.6, 0.6], 20), rgba('#5b69c2', 0.9));
    const [cos, sin] = [Math.cos(turn), Math.sin(turn)];
    const corners = [];
    for (const u of [-long, long]) for (const [v, y] of [[-wide, 0], [wide, 0], [-wide, eaves], [wide, eaves], [0, ridge]]) corners.push([x + u * cos - v * sin + y * MOON[0], z + u * sin + v * cos + y * MOON[1]]);
    form(c, outline(corners), shade);
    void random;
  }
  for (const [x, z, wide] of PINES) form(c, (q) => blob(q, [[x - wide * 0.7, z + wide * 0.4], [x + wide * 0.5, z + wide * 0.8], [x + wide * 2.9 * MOON[0], z + wide * 2.9 * MOON[1], 1], [x - wide * 0.5, z - wide * 0.9]], { k: 0.3 }), shade);
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.globalCompositeOperation = 'destination-in';
  const fade = c.createLinearGradient(0, 0, 0, 46 * FAR.px);
  fade.addColorStop(0, 'rgba(0,0,0,0)');
  fade.addColorStop(1, 'rgba(0,0,0,1)');
  c.fillStyle = fade;
  c.fillRect(0, 0, w, h);
}, 1);
/** One of the houses of the others, a real body under the camera */
function neighbour(ctx, see, { x, z, long, wide, turn, lit, eaves, ridge, seed }) {
  const [cos, sin] = [Math.cos(turn), Math.sin(turn)];
  const at = (u, v, y) => see([x + u * cos - v * sin, y, z + u * sin + v * cos]);
  const foot = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => at(u * long, v * wide, 0));
  if (foot.some((q) => q[3] < 5) || foot.every((q) => q[0] < -200) || foot.every((q) => q[0] > W + 200) || foot.every((q) => q[1] > H + 260) || foot.every((q) => q[1] < -160)) return;
  const quad = (points, tone, ...light) => form(ctx, points.map((q) => at(...q)), tone, ...light);
  const k = foot[0][2];
  const [mx, my] = [foot[0][0], foot[0][1]];
  quad([[-long, -wide, 0], [long, -wide, 0], [long, -wide, eaves], [-long, -wide, eaves]], '#2d3586', sh(mx, my, mx, my - 3 * k, '#161c5c', 0.7));
  const side = x > see.at[0] ? -1 : 1; // the gable that is turned to us
  quad([[side * long, -wide, 0], [side * long, wide, 0], [side * long, wide, eaves], [side * long, 0, ridge], [side * long, -wide, eaves]], side < 0 ? '#3d479f' : '#232a74');
  for (let i = 0; i < 4; i++) {
    const u = -long + 1.4 + i * ((2 * long - 2.8) / 3);
    const on = lit && i === 2;
    quad([[u - 0.55, -wide, 0.9], [u + 0.55, -wide, 0.9], [u + 0.55, -wide, 2.1], [u - 0.55, -wide, 2.1]], on ? '#ffdc92' : i === 1 && seed % 2 ? '#1a2064' : '#161b58');
    if (on) { const [lx, ly] = at(u, -wide - 0.2, 1.4); halo(ctx, lx, ly, 6 * k, P.amber, 0.7, { grain: 0.3 }); }
  }
  const o = 0.5;
  const [r0, r1, e0, e1] = [at(-long - o, 0, ridge), at(long + o, 0, ridge), at(-long - o, -wide - o, eaves - 0.4), at(long + o, -wide - o, eaves - 0.4)];
  const back = [at(long + o, wide + o, eaves - 0.4), at(-long - o, wide + o, eaves - 0.4)];
  form(ctx, [r0, r1, ...back], '#aebcf6', sh(back[0][0], back[0][1], mix(r0[0], r1[0], 0.3), mix(r0[1], r1[1], 0.3), '#7c8bdc', 0.7));
  form(ctx, [r0, r1, e1, e0], '#6472cd', sh(e1[0], e1[1], r0[0], r0[1], '#3a46a6', 0.8), sh(r0[0], r0[1], mix(r0[0], e0[0], 0.35), mix(r0[1], e0[1], 0.35), '#e4ebff', 0.5));
  const stack = [[-0.45, -0.4], [0.45, -0.4], [0.45, 0.4], [-0.45, 0.4]].map(([a, b]) => [0.5 * long + a, 0.25 * wide + b]);
  form(ctx, outline([...stack.map(([a, b]) => at(a, b, ridge - 1.6)), ...stack.map(([a, b]) => at(a, b, ridge + 1.1))]), '#4d4590');
  form(ctx, stack.map(([a, b]) => at(a, b, ridge + 1.1)), '#eef2ff');
}

/** Lays a picture of the ground under the camera, line by line. The camera must not be rolled or turned to the side */
function layGround(ctx, see, picture, land) {
  const { at, pitch, f } = see;
  const { left, top, px } = land;
  if (pitch < -1.5607) {
    const [x, y, k] = see([left, 0, top]);
    ctx.drawImage(picture, x, y, (picture.width / px) * k, (picture.height / px) * k);
    return;
  }
  const place = (row) => { // which line of the ground lies on this line of the screen
    const a = pitch + Math.atan((H / 2 - row) / f);
    if (a > -0.006) return null;
    return { z: at[2] - at[1] / Math.tan(a), k: f / ((at[1] / Math.sin(-a)) * Math.cos(a - pitch)) };
  };
  const strip = 4;
  for (let row = -80; row < H + 80; row += strip) {
    const [far, near, mid] = [place(row), place(row + strip + 0.8), place(row + strip / 2)];
    if (!far || !near) continue;
    const [y0, y1] = [(top - far.z) * px, (top - near.z) * px];
    if (y1 <= 0 || y0 >= picture.height) continue;
    const [x] = [W / 2 + (left - at[0]) * mid.k];
    ctx.drawImage(picture, 0, y0, picture.width, y1 - y0, x, row, (picture.width / px) * mid.k, strip + 0.8);
  }
}

// ── the house ──
const HOUSE = { x: 4.5, z: -0.35, turn: 0.2, long: 6.7, wide: 5.1, eaves: 2.7, ridge: 7 };
/** A point of the house: u along the ridge, v across it (up in the picture), y = height */
function onHouse(u, v, y) {
  const [cos, sin] = [Math.cos(HOUSE.turn), Math.sin(HOUSE.turn)];
  return [HOUSE.x + u * cos - v * sin, y, HOUSE.z + u * sin + v * cos];
}
/** On the slope of the roof: side −1 = the lower half in the picture, 1 = the upper one. share 0 = ridge … 1 = eaves */
const onRoof = (side, u, share) => onHouse(u, side * HOUSE.wide * share, mix(HOUSE.ridge, HOUSE.eaves, share));
const LIGHT = { u0: -3.35, u1: 3.05, s0: 0.17, s1: 0.86 }; // the skylight
const ROOF = { px: 74, w: 2 * HOUSE.long, h: 6.7 };
const roof = (side) => art(`snowy roof ${side}`, ROOF.w * ROOF.px, ROOF.h * ROOF.px, (c) => {
  const [w, h] = [ROOF.w * ROOF.px, ROOF.h * ROOF.px];
  const lit = side > 0;
  // tiles, and the snow on them. y = 0 is the ridge
  form(c, (q) => q.rect(0, 0, w, h), '#2c3482');
  const snowy = [[0, -8, 1], [w, -8, 1], [w, h - 22, 1]];
  const random = prng(170 + side);
  for (let i = 14; i >= 0; i--) snowy.push([(w * i) / 14, h - 14 - 26 * random()]);
  form(c, (q) => blob(q, snowy, { k: 0.3 }), lit ? '#aebcf6' : '#5b69c6', lit ? sh(w, h, w * 0.4, h * 0.2, '#7685d8', 0.8) : sh(w, h, w * 0.2, 0, '#333d9a', 0.9), sh(0, 0, 0, 34, '#ffffff', lit ? 0.9 : 0.35), sh(0, h, 0, h - 60, lit ? '#5f6ec8' : '#2a3488', 0.8));
  for (let row = 1; row < 9; row++) { // the rows of tiles press through
    const y = (h * row) / 9;
    form(c, limb(Array.from({ length: 12 }, (_, i) => [(w * i) / 11, y + 5 * Math.sin(i * 1.7 + row)]), Array.from({ length: 12 }, (_, i) => 0.6 + 1.4 * Math.abs(Math.sin(i * 2.3 + row * 1.9))), 60), rgba(lit ? '#6f7fd6' : '#3b48a8', 0.6));
  }
  if (lit) { // shadow of the chimney
    form(c, [[w * 0.2, h * 0.3], [w * 0.29, h * 0.3], [w * 0.38, 0], [w * 0.3, 0]], rgba('#3a469f', 0.7));
    return;
  }
  // round the skylight the warmth has eaten the snow
  const [x0, x1, y0, y1] = [((LIGHT.u0 + HOUSE.long) / (2 * HOUSE.long)) * w, ((LIGHT.u1 + HOUSE.long) / (2 * HOUSE.long)) * w, LIGHT.s0 * h, LIGHT.s1 * h];
  const melted = [];
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * TURN;
    const [cx, cy, rx, ry] = [(x0 + x1) / 2, (y0 + y1) / 2, (x1 - x0) / 2 + 42, (y1 - y0) / 2 + 34];
    const box = 1 / Math.max(Math.abs(Math.cos(a)) ** 5 + Math.abs(Math.sin(a)) ** 5, 0.01) ** 0.2;
    melted.push([cx + rx * box * Math.cos(a) * (1 + 0.05 * random()), cy + ry * box * Math.sin(a) * (1 + 0.1 * random())]);
  }
  form(c, (q) => blob(q, melted), '#3a2c66', sh((x0 + x1) / 2, y1 + 60, (x0 + x1) / 2, y1 - 60, '#262c74', 0.7));
  for (let row = 0; row < 7; row++) form(c, limb([[x0 - 34, y0 - 20 + row * 60], [x1 + 34, y0 - 20 + row * 60]], [2, 2]), rgba('#1f2468', 0.7));
  halo(c, (x0 + x1) / 2, (y0 + y1) / 2, 0.72 * (x1 - x0), P.amber, 0.75, { grain: 0.4 });
}, 1);

/** The room under the skylight: the bed from the hook, seen from above, and one hand hangs out of it */
const ROOM = { x: 884, y: 452, m: 0.0062, deep: 2.6 }; // this point of the picture lies under the middle of the window, metres per px, height of the bed
function sleeper(c, t) {
  roomAbove(c, t, true);
  // the arm over the edge of the bed, its shadow on the boards
  const swing = 5 * Math.sin(t * 1.9 - 1.2);
  const look = { coat: ['#eba324', '#ffeaa4', '#944f13'], skin: ['#b67d57', '#ffd9a0', '#6a3a2a'] };
  const line = [[985, 636], [1062, 664], [1110, 690 + 0.3 * swing]];
  c.save();
  c.translate(-22, 34);
  form(c, limb([...line, [1160, 716 + swing]], [32, 34, 25, 17]), rgba('#4a230d', 0.6));
  c.restore();
  handShape(c, look, 1142, 708 + 0.8 * swing, 0.5 + 0.02 * swing, 1, 1.35, 1);
  form(c, limb(line, [33, 35, 26]), look.coat[0], sh(1070, 610, 1060, 672, look.coat[1], 0.95), sh(1040, 730, 1052, 668, look.coat[2], 0.8));
  form(c, limb([[1100, 660 + 0.3 * swing], [1088, 714 + 0.3 * swing]], [4, 4]), look.coat[2]);
  // the lamp he forgot to switch off
  halo(c, POOL.x, POOL.y, 330, '#fff0b8', 0.8, { grain: 0.3 });
  form(c, circlePts(POOL.x, POOL.y, 100, 60), '#e08a34', orb(POOL.x, POOL.y, 96, '#fff0b8', 0.95), sh(POOL.x + 100, POOL.y + 90, POOL.x + 20, POOL.y + 10, '#a8501c', 0.6));
  form(c, circlePts(POOL.x, POOL.y, 42, 40), '#fff8e0');
}
function skylight(ctx, see, t) {
  const corner = (u, share) => see(onRoof(-1, u, share));
  const frame = [corner(LIGHT.u0, LIGHT.s0), corner(LIGHT.u1, LIGHT.s0), corner(LIGHT.u1, LIGHT.s1), corner(LIGHT.u0, LIGHT.s1)];
  if (frame.some((p) => p[3] < 1)) return;
  const middle = [(LIGHT.u0 + LIGHT.u1) / 2, (LIGHT.s0 + LIGHT.s1) / 2];
  const inRoom = (px, py) => { // a point of the picture of the room, in the world
    const v = -HOUSE.wide * middle[1] - (py - ROOM.y) * ROOM.m;
    return onHouse(middle[0] + (px - ROOM.x) * ROOM.m, v, ROOM.deep);
  };
  const [o, a, b] = [see(inRoom(ROOM.x, ROOM.y)), see(inRoom(ROOM.x + 400, ROOM.y)), see(inRoom(ROOM.x, ROOM.y + 400))];
  const path = (c, points) => { c.beginPath(); points.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); };
  ctx.save();
  path(ctx, frame);
  ctx.clip();
  ctx.fillStyle = '#5a3018';
  ctx.fillRect(-200, -200, W + 400, H + 400);
  ctx.save();
  ctx.transform((a[0] - o[0]) / 400, (a[1] - o[1]) / 400, (b[0] - o[0]) / 400, (b[1] - o[1]) / 400, o[0], o[1]);
  ctx.translate(-ROOM.x, -ROOM.y);
  withUnit(Math.hypot(a[0] - o[0], a[1] - o[1]) / 400, () => sleeper(ctx, t));
  ctx.restore();
  // a glint of the night on the glass
  const g = (u, s1) => corner(mix(LIGHT.u0, LIGHT.u1, u), mix(LIGHT.s0, LIGHT.s1, s1));
  form(ctx, [g(0.02, 0), g(0.13, 0), g(0.02, 0.5), g(0, 0.5), g(0, 0)], rgba('#dfe8ff', 0.16));
  form(ctx, [g(0.17, 0), g(0.2, 0), g(0, 0.86), g(0, 0.72)], rgba('#dfe8ff', 0.16));
  ctx.restore();
  // its frame and the bars
  const k = frame[0][2];
  const bar = (p, q, wide, tone = '#3a2f70') => form(ctx, limb([p, q].map(([x, y]) => [x, y]), [wide * k, wide * k], 4), tone, sh(p[0], p[1] + 3 * wide * k, p[0], p[1] - wide * k, '#1a1a52', 0.5));
  bar(g(1 / 3, 0), g(1 / 3, 1), 0.045);
  bar(g(2 / 3, 0), g(2 / 3, 1), 0.045);
  frame.forEach((p, i) => bar(p, frame[(i + 1) % 4], 0.12));
  frame.forEach(([x, y]) => form(ctx, circlePts(x, y, 0.12 * k, 14), '#3a2f70'));
  halo(ctx, (frame[0][0] + frame[2][0]) / 2, (frame[0][1] + frame[2][1]) / 2, 5.6 * k, P.amber, 0.35, { grain: 0.45 });
}
function house(ctx, see, t) {
  if (see(onHouse(0, 0, 3))[3] < 6) return;
  // walls: only when the camera no longer looks straight down
  if (see.pitch > -1.5) {
    const wall = (u0, v0, u1, v1, tone) => {
      const q = [[u0, v0, HOUSE.eaves + 0.3], [u1, v1, HOUSE.eaves + 0.3], [u1, v1, 0], [u0, v0, 0]].map(([u, v, y]) => see(onHouse(u, v, y)));
      if (q.every((p) => p[3] > 1)) form(ctx, q, tone, sh(q[3][0], q[3][1], q[0][0], q[0][1], '#141a55', 0.7));
    };
    const [l, b] = [HOUSE.long - 0.5, HOUSE.wide - 0.5];
    wall(-l, b, l, b, '#2c3482');
    wall(l, -b, l, b, '#262d78');
    wall(-l, -b, -l, b, '#39429a');
    wall(-l, -b, l, -b, '#323b92');
    for (const u of [-l, l]) { const g = [[u, -b, HOUSE.eaves], [u, 0, HOUSE.ridge - 0.3], [u, b, HOUSE.eaves]].map((p) => see(onHouse(...p))); if (g.every((p) => p[3] > 1)) form(ctx, g, u < 0 ? '#39429a' : '#262d78'); }
  }
  for (const side of [1, -1]) layOn(ctx, roof(side), (u, v) => see(onRoof(side, mix(-HOUSE.long, HOUSE.long, u), v)), 12, 6);
  skylight(ctx, see, t);
  chimney(ctx, see, t);
}
function chimney(ctx, see, t) {
  const at = (u, v, y) => see(onHouse(-4.1 + u, 1.15 + v, y));
  const low = [[-0.55, -0.45], [0.55, -0.45], [0.55, 0.45], [-0.55, 0.45]];
  const [foot, top] = [low.map(([u, v]) => at(u, v, 5.6)), low.map(([u, v]) => at(u, v, 8.5))];
  if (top.some((p) => p[3] < 1)) return;
  form(ctx, outline([...foot, ...top]), '#5a4a92', sh(top[1][0] + 30, 0, top[0][0], 0, '#262d78', 0.7));
  form(ctx, top, '#eef2ff', sh(top[1][0], top[1][1], top[3][0], top[3][1], '#9fb0ee', 0.8));
  form(ctx, low.map(([u, v]) => at(u * 0.55, v * 0.55, 8.5)), '#1a1a52');
  // smoke, it drifts with the wind over the roof: one shape out of many puffs
  const [mx, , mz] = onHouse(-4.1, 1.15, 0);
  const puffs = [];
  for (let i = 0; i < 26; i++) {
    const rise = (t * 0.1 + i / 26) % 1;
    const [x, y, k, deep] = see([mx - 6.2 * rise ** 1.15 + 0.35 * Math.sin(t * 0.8 + i * 2), 8.5 + 3 * rise, mz + 4.4 * rise + 0.3 * Math.sin(t * 0.6 + i)]);
    const r = k * (0.32 + 0.8 * rise + 0.14 * Math.sin(i * 2.4)) * lin(0, 0.1, rise) * (1 - lin(0.35, 1, rise) ** 1.3);
    if (deep > 1 && r > 0.5) puffs.push([x, y, r]);
  }
  if (!puffs.length) return;
  const [[x0, y0], [x1, y1]] = [top[3], see([mx - 5, 11, mz + 4])];
  form(ctx, (c) => { for (const [x, y, r] of puffs) { c.moveTo(x + r, y); c.arc(x, y, r, 0, TURN); } }, rgba('#e9eeff', 0.5), sh(x1, y1, mix(x0, x1, 0.2), mix(y0, y1, 0.2), '#aebbf4', 0.5));
}

// ── the years: six planes nobody hears, only their shadows on the snow ──
const WAY = { a: 0.44, x: -6.6, z: -2.2, speed: 45, size: 0.345 };
/** An airliner from above in metres [ahead, to the right] */
const SHADOW = (() => {
  const half = [[20.4, 0], [19.3, 1.2], [16.5, 2], [6.4, 2.2], [-4.6, 17.6], [-5.6, 19.4], [-8, 19.4], [-3.6, 2.2], [-13.6, 1.7], [-18.4, 7.2], [-20.2, 7.4], [-19.4, 0.8], [-21, 0]];
  return [...half, ...half.slice(1, -1).toReversed().map(([a, r]) => [a, -r])];
})();
const ENGINES = [-1, 1].map((side) => [[5.6, side * 6.1], [5.9, side * 7], [5.6, side * 7.9], [0.6, side * 7.7], [0.6, side * 6.3]]);
const PARTS = [SHADOW, ...ENGINES].map(oneWay);
export const crossing = (i, p) => p.six + 0.84 + 0.47 * i;
function years(ctx, see, t, p, only = 0) {
  for (let i = 0; i < 6; i++) {
    const gone = (t - crossing(i, p)) * WAY.speed;
    if (gone < -34 || gone > 52) continue;
    const a = WAY.a + 0.03 * Math.sin(i * 2.1);
    const lane = 0.9 * Math.sin(i * 4.7);
    const [cos, sin] = [Math.cos(a), Math.sin(a)];
    const world = ([ahead, right], y = 0) => {
      const s1 = gone + ahead * WAY.size;
      const r = right * WAY.size - lane;
      const [x, z] = [WAY.x + s1 * cos + r * sin, WAY.z + s1 * sin - r * cos];
      return [x - y * MOON[0], y, z - y * MOON[1]]; // the same ray meets higher ground earlier
    };
    if (only >= 0) {
      const on = PARTS.map((shape) => shape.map((point) => see(world(point))));
      if (on.flat().every((q) => q[3] > 1)) form(ctx, together(on), rgba('#131b66', 0.6));
    }
    if (only <= 0) for (const side of [1, -1]) { // on the roof
      const plane = [onRoof(side, -HOUSE.long, 0), onRoof(side, HOUSE.long, 0), onRoof(side, HOUSE.long, 1), onRoof(side, -HOUSE.long, 1)].map(see);
      if (plane.some((q) => q[3] < 1)) continue;
      const glass = [[LIGHT.u0, LIGHT.s0], [LIGHT.u0, LIGHT.s1], [LIGHT.u1, LIGHT.s1], [LIGHT.u1, LIGHT.s0]].map(([u, share]) => see(onRoof(-1, u, share)));
      ctx.save();
      ctx.beginPath();
      for (const area of side < 0 ? [plane, glass] : [plane]) { area.forEach(([x, y], j) => (j ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); }
      ctx.clip('evenodd'); // not on the glass: there the lamp of the room is stronger than the moon
      const [ch, shh] = [Math.cos(HOUSE.turn), Math.sin(HOUSE.turn)];
      const on = PARTS.map((shape) => shape.map((point) => {
        let y = 5;
        for (let n = 0; n < 3; n++) { const [x, , z] = world(point, y); const v = -(x - HOUSE.x) * shh + (z - HOUSE.z) * ch; y = HOUSE.ridge - ((HOUSE.ridge - HOUSE.eaves) * Math.abs(v)) / HOUSE.wide; }
        return see(world(point, y));
      }));
      form(ctx, together(on), rgba('#131b66', 0.6));
      ctx.restore();
    }
  }
}

/** A number trodden into the snow */
const PRESSED = { x: -12, z: 0.75, w: 9.4, h: 6.3, px: 96 };
const WORD = { size: 196, font: 'serif', sp: 12 }; // YEAR under it, and later the S
const pressed = (what) => art(`pressed ${what}`, PRESSED.w * PRESSED.px, PRESSED.h * PRESSED.px, (c) => {
  const [w, h] = [PRESSED.w * PRESSED.px, PRESSED.h * PRESSED.px];
  const begins = w / 2 - (widthOf(c, 'YEARS', WORD) - WORD.sp) / 2 + (what === 'S' ? widthOf(c, 'YEAR', WORD) : 0);
  const write = (q, dx, dy, colour) => (/\d/.test(what)
    ? type(q, what, w / 2 + dx, h * 0.665 + dy, { size: 510, font: 'serif', align: 'center', color: colour })
    : type(q, what, begins + dx, h * 0.945 + dy, { ...WORD, color: colour }));
  write(c, 0, 0, '#151d68');
  c.save();
  c.globalCompositeOperation = 'source-atop';
  write(c, 9, 10, '#2f3c9e');
  c.restore();
  c.save();
  c.globalCompositeOperation = 'destination-over';
  write(c, 6, 7, '#eef2ff');
  c.restore();
}, 1);
function number(ctx, see, t, p) {
  const lay = (what, a, aside = 0) => {
    if (a <= 0) return;
    ctx.save();
    ctx.globalAlpha *= a;
    const { z, w, h } = PRESSED;
    const x = PRESSED.x + aside;
    if (see.pitch < -1.5607) { const [px, py, k] = see([x, 0, z]); ctx.drawImage(pressed(what), px, py, w * k, h * k); }
    else if (see([x, 0, z - h])[3] > 2) layOn(ctx, pressed(what), (u, v) => see([x + w * u, 0, z - h * v]), 6, 8);
    ctx.restore();
  };
  // it changes in the shadow: the old number fills with snow, then the new one sinks in. The word only gets its S
  const fills = (i) => s2(lin(crossing(i, p) - 0.14, crossing(i, p), t));
  const sinks = (i) => s2(lin(crossing(i, p) - 0.02, crossing(i, p) + 0.12, t));
  for (let i = 0; i < 6; i++) lay(String(i + 1), sinks(i) * (i < 5 ? 1 - fills(i + 1) : 1));
  const aside = ((1 - sinks(1)) * widthOf(ctx, 'S', WORD)) / 2 / PRESSED.px;
  lay('YEAR', sinks(0), aside);
  lay('S', sinks(1), aside);
}

// ── far out: hills, a village, and the chain of lights ──
const night = () => memo('night over the village', () => plate(W + 80, 1300, (x, y) => 0.02 + 0.98 * clamp(y / 1240) ** 2.3 + 0.1 * Math.exp(-(((x - 1250) / 560) ** 2) - ((y - 1230) / 260) ** 2), [[0, '#0a0c3c'], [0.35, '#1b2068'], [0.68, '#4a3f9c'], [0.88, '#8f6fc4'], [1, '#d6a4cf']], { grain: 0.3, seed: 118 }));
const SPRITES = (() => {
  const random = prng(1181);
  const list = [];
  for (let i = 0; i < 130; i++) {
    const z = 80 + 900 * random() ** 1.7;
    const x = (random() - 0.5) * z * 1.6;
    const fir = random() < 0.62;
    if (!fir && z > 520) continue;
    list.push({ x, z, fir, kind: Math.floor(random() * 3), seed: Math.floor(random() * 5), size: 0.85 + 0.5 * random() });
  }
  list.push({ x: 62, z: 235, fir: false, kind: 3, seed: 0, size: 1.15 });
  return list.sort((a, b) => b.z - a.z);
})();
/** Where the lights stand: u 0 = at the horizon … 1 = nearly over us */
const HEADS = { x: 1330, dx: -1130, high: 500 };
export const lightAt = (u, horizon) => ({ x: HEADS.x + HEADS.dx * u ** 1.25, y: horizon - 6 - HEADS.high * u ** 1.35, r: 2.4 + 21 * u ** 2.1 });
const MANY = 13;
export const FRONT = 0.93;
/** How near plane i of the chain is, 0 = the first */
export const nearness = (i, t, p) => ((MANY - i) / MANY) * FRONT + 0.012 * (t - p.way) * ((MANY - i) / MANY);
function chain(ctx, t, p, horizon, a = 1) {
  for (let i = MANY - 1; i >= 0; i--) {
    const comes = s2(lin(p.more + 0.55 + 0.05 * (MANY - i), p.more + 0.95 + 0.05 * (MANY - i), t)) * a;
    const { x, y, r } = lightAt(nearness(i, t, p), horizon);
    if (comes <= 0 || y < -200) continue;
    beacon(ctx, x, y, r, t + i, comes);
  }
}
/** One plane in the approach: two landing lights, close together, and a pale outline when it is near */
export function beacon(ctx, x, y, r, t, a) {
  halo(ctx, x, y, r * 13, '#9fe8ff', 0.6 * a, { grain: 0.3 });
  if (r > 7) { // wings and body against the sky
    const k = r / 9;
    ctx.save();
    ctx.globalAlpha *= a * lin(7, 13, r);
    form(ctx, limb([[x - 74 * k, y - 9 * k], [x, y + 2 * k], [x + 74 * k, y - 9 * k]], [1 * k, 4.5 * k, 1 * k], 20), '#11144a');
    form(ctx, limb([[x, y - 28 * k], [x, y]], [1.4 * k, 2.6 * k]), '#11144a');
    form(ctx, circlePts(x, y - 1 * k, 9 * k, 24), '#1a1f66');
    ctx.restore();
  }
  for (const side of [-1, 1]) {
    ctx.fillStyle = rgba('#ffffff', a);
    ctx.beginPath();
    ctx.arc(x + side * r * (r > 7 ? 1.9 : 0.9), y + 0.3 * r, r * 0.72, 0, 7);
    ctx.fill();
    if (r > 5) halo(ctx, x + side * r * 1.9, y + 0.3 * r, r * 3.4, '#e6fbff', 0.9 * a, { grain: 0.2 });
  }
  void t;
}
function faraway(ctx, see, t, p, lights = 1) {
  const horizon = H / 2 + Math.tan(see.pitch) * see.f;
  if (horizon < -230) return horizon; // its haze reaches 210 px down
  ctx.drawImage(night(), -40, horizon - 1240, W + 80, 1300);
  const random = prng(909);
  for (let i = 0; i < 150; i++) {
    const [x, up, size, phase] = [random() * W, 60 + 1000 * random() ** 0.8, 0.8 + 1.5 * random() ** 2, random() * 7];
    ctx.fillStyle = rgba('#e6ecff', clamp(up / 420) * (0.45 + 0.4 * Math.sin(t * 1.7 + phase)));
    ctx.beginPath();
    ctx.arc(x, horizon - up, size, 0, 7);
    ctx.fill();
  }
  if (lights > 0) chain(ctx, t, p, horizon, lights);
  for (const [seed, high, base, tone, lit] of [[4, 92, 6, '#5a55ac', '#9f8fd8'], [9, 54, 12, '#464a9e', '#8c86d4']]) {
    const r = prng(seed);
    form(ctx, (c) => blob(c, [[-120, horizon + 60, 1], ...Array.from({ length: 9 }, (_, i) => [-120 + 270 * i, horizon + base - high * (0.25 + 0.75 * r())]), [W + 200, horizon + 60, 1]]), tone, sh(0, horizon - high, 0, horizon + 10, lit, 0.6));
  }
  form(ctx, (c) => c.rect(-80, horizon + 4, W + 160, H + 400), SNOW.far, sh(0, horizon, 0, horizon + 210, '#5d62ba', 0.9), sh(0, H + 60, 0, H - 300, '#c5d0fb', 0.5));
  return horizon;
}
/** The village far out: small pictures that stand on the snow */
function beyond(ctx, see) {
  for (const { x, z, fir: isFir, kind, seed, size } of SPRITES) {
    const [sx, sy, k, deep] = see([x, 0, z]);
    if (deep < 40 || sx < -300 || sx > W + 300 || sy < -6 || sy > H + 260) continue; // they come into the picture with their feet first
    if (isFir) firTree(ctx, sx, sy, 15 * size * k, { seed: seed + 1, tone: step('#26307e', '#5a5cb0', lin(150, 900, z), 5), lit: '#7f8fdc', snowy: 1 });
    else { halo(ctx, sx, sy - 3 * k, 11 * k, P.amber, 0.25, { grain: 0.3 }); farHouse(ctx, sx, sy, k * size, kind); }
  }
}

// ── the camera ──
export function above(t, p) {
  const push = smooth(p.slept - 0.75, p.them + 0.25, t);
  const tilts = smooth(p.more - 0.12, p.more + 1.56, t);
  const slow = t - p.six;
  const high = Math.exp(mix(Math.log(26.4), Math.log(20.4), push)) - 0.09 * slow;
  const see = eye({ at: [mix(0, -0.1, push), mix(high, 31, tilts), mix(-0.25, -1.55, push) - 12 * tilts], pitch: mix(-Math.PI / 2, 0.066, tilts), f: 1500, near: 0.4 });
  return { see, roll: (0.045 - 0.016 * slow) * (1 - smooth(p.more - 0.5, p.more + 0.5, t)), tilts };
}
/** Your house from above and the way up to the horizon */
export function overYourHouse(ctx, t, s, { view = null, lights = 1 } = {}) {
  const p = housePlan(s);
  const { see, roll } = view ?? above(t, p);
  ctx.save();
  ctx.translate(W / 2, H / 2);
  ctx.rotate(roll);
  ctx.translate(-W / 2, -H / 2);
  ctx.fillStyle = SNOW.far;
  ctx.fillRect(-300, -300, W + 600, H + 600);
  faraway(ctx, see, t, p, lights);
  if (see.pitch > -1.5) { layGround(ctx, see, village(), FAR); beyond(ctx, see); }
  layGround(ctx, see, ground(), LAND);
  number(ctx, see, t, p);
  years(ctx, see, t, p, 1);
  const others = see.pitch > -1.4 ? [...NEXT.map((n) => ({ z: n.z, draw: () => neighbour(ctx, see, n) })), ...PINES.map((f, i) => ({ z: f[1], draw: () => fir(ctx, see, f, 20 + i) }))] : [];
  const near = [...others, ...FIRS.map((f, i) => ({ z: f[1], draw: () => fir(ctx, see, f, i) })), ...TREES.map((f) => ({ z: f[1], draw: () => tree(ctx, see, f) })), { z: HOUSE.z, draw: () => { house(ctx, see, t); years(ctx, see, t, p, -1); } }].sort((a, b) => b.z - a.z);
  for (const { draw } of near) draw();
  flakes(ctx, see, t);
  ctx.restore();
}
/** A few flakes between us and the roof: they show how high we are */
function flakes(ctx, see, t) {
  const random = prng(1717);
  for (let i = 0; i < 70; i++) {
    const [x0, z0, y0, phase] = [(random() - 0.5) * 34, (random() - 0.5) * 20, random() * 16, 7 * random()];
    const y = 16 - ((y0 + t * 1.1) % 16);
    const [x, py, k, deep] = see([x0 + see.at[0] + 0.5 * Math.sin(t + phase), y + (see.at[1] - 24), z0 + see.at[2] + 0.4 * Math.cos(t * 0.8 + phase)]);
    if (deep < 2) continue;
    ctx.fillStyle = rgba('#ffffff', 0.75 * lin(0, 2, y));
    ctx.beginPath();
    ctx.arc(x, py, 0.028 * k + 0.6, 0, 7);
    ctx.fill();
  }
}

// ── the way in: out of the coffee a night opens, and the line of the pencil is your hedge ──
export const loopToHedge = {
  k: 'fn', lead: 0.34, dur: 1.26, // the second "same" has stood for half a second when we leave
  fn(ctx, u, before, after, t, s) {
    if (u <= 0.001) { page(ctx, t, s); return; }
    const next = timesOf(s, '1.17', '1.19');
    const p = housePlan(next);
    const old = kitchenPlan(s);
    const size = pageCamera(t, old);
    const onPage = ([x, y]) => [W / 2 + (x - W / 2) * size, H / 2 + (y - H / 2) * size];
    const [lx, ly] = onPage(LAST.at);
    const view = above(t, p);
    const k = 1500 / view.see.at[1];
    const goes = smooth(0, 1, u);
    const now = zoomBetween({ x: lx, y: ly, r: LAST.r * size }, { x: W / 2, y: H / 2, r: HEDGE.rx * k }, goes);
    const zoom = now.r / (LAST.r * size);
    ctx.save();
    ctx.translate(now.x, now.y);
    ctx.scale(zoom, zoom);
    ctx.translate(-lx, -ly);
    withUnit(zoom, () => page(ctx, t, s));
    ctx.restore();
    // the loop on its way to the hedge
    const [cos, sin] = [Math.cos(view.roll), Math.sin(view.roll)];
    const hedge = hedgeLine().map(([x, z]) => { const [sx, sy] = view.see([x, 0, z]); return [W / 2 + (sx - W / 2) * cos - (sy - H / 2) * sin, H / 2 + (sx - W / 2) * sin + (sy - H / 2) * cos]; });
    const stretch = smooth(0.12, 1, u);
    const line = LAST.line.map((point, i) => {
      const [x, y] = onPage(point);
      return [mix(now.x + (x - lx) * zoom, hedge[i][0], stretch), mix(now.y + (y - ly) * zoom, hedge[i][1], stretch)];
    });
    // the night opens out of the coffee and fills the loop, later it runs over the edge of it
    const opens = smooth(0.02, 0.42, u);
    const spills = smooth(0.4, 0.92, u);
    const [mx, my] = [mix(lx, W / 2, stretch), mix(ly, H / 2, stretch)].map((v, i) => (i ? mix(now.y, H / 2, stretch) : mix(now.x, W / 2, stretch)) + 0 * v);
    const cup = [now.x, now.y + (24 - 20) * zoom * size]; // where the coffee is
    const hole = line.map(([x, y], i) => {
      const a = (i / line.length) * TURN;
      const [ex, ey] = [cup[0] + 27 * zoom * size * Math.cos(a - 1), cup[1] + 7 * zoom * size * Math.sin(a - 1)];
      const out = 1 + 0.9 * spills;
      return [mix(ex, mx + (x - mx) * out, opens), mix(ey, my + (y - my) * out, opens)];
    });
    ctx.save();
    ctx.beginPath();
    hole.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
    ctx.clip();
    // the garden is as large as the loop at any time
    const small = [mix(now.r / (HEDGE.rx * k), 1, stretch), mix((now.r * 1.05) / (HEDGE.rz * k), 1, stretch)];
    ctx.translate(mix(now.x, W / 2, stretch), mix(now.y, H / 2, stretch));
    ctx.scale(...small);
    ctx.translate(-W / 2, -H / 2);
    withUnit(small[0], () => overYourHouse(ctx, t, next));
    ctx.restore();
    const thin = 1 - smooth(0.72, 1, u);
    if (thin > 0) { // the line of the pencil gets as wide as the hedge and goes into it
      const wide = mix(5 * size * Math.min(zoom, 3), 0.62 * k, smooth(0.3, 0.92, u)); // a pencil line first, so that it does not run over the word below it
      ctx.save();
      ctx.globalAlpha *= clamp(thin * 1.6);
      form(ctx, limb(line, line.map((_, i) => wide * (1 + 0.16 * Math.sin(i * 0.7))), line.length), step('#3b23a8', '#28337f', stretch));
      ctx.restore();
    }
  },
};
void xo;
