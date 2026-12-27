// Place five, last picture, row 3.35: pages lie in heaps along the curb like raked leaves. Then the wind comes, and the words let go of the paper. They weigh nothing.
// World in metres, the street runs away from us along Z. The sun stands low at its far end, so every heap, every tree and the man with the rake throw their shadows at us.
import {
  art, blob, form, H, halo, lin, limb, memo, mix, osc, personS, plate, prng, s2, scaled, sh, type, W, widthOf,
} from '../../../../bausatz/index.mjs';
import { crowd } from './look.mjs';
import * as my from './s3_parts.mjs';
import { deskPicture, flyingSheet } from './s3_stack.mjs';

const LEMON = '#fff0ae';
const INK = '#16204e';
const when = (s) => memo('moments of the wind', () => ({ a: s.r('3.35'), piles: s.w('piles'), out: s.w('out there'), words: s.w('full of'), no: s.w('no one'), meant: s.w('meant'), b: s.e('3.35') }));

const cameraAt = (t, m) => {
  const go = s2(lin(m.a - 0.6, m.b + 1.2, t));
  return my.camera({ at: [mix(-1.62, -1.2, go), mix(0.6, 0.8, go), mix(-1.5, -0.75, go)], yaw: -0.17, pitch: 0.02 - 0.05 * s2(lin(m.words - 0.4, m.meant, t)), f: 1500 });
};
/** How strong the wind blows, 0..1 */
const gust = (t, m) => 0.16 + 0.2 * lin(m.piles, m.out, t) + 0.64 * s2(lin(m.words - 0.35, m.no, t));

// ── sky and street ──
const SKY = { w: 2700, h: 1300, x: 1300, y: 1000 };
const sky = () => memo('sky over the pages', () => plate(SKY.w, SKY.h, (x, y) => {
  const far = Math.hypot((x - SKY.x) / 1.7, y - SKY.y);
  const streak = 0.035 * Math.sin(y * 0.03 + 1.4 * Math.sin(x * 0.0022)) + 0.03 * Math.sin(y * 0.011 + x * 0.0016);
  return 1.02 - far / 930 + streak;
}, [[0, '#142a55'], [0.28, '#23447a'], [0.5, '#4f76a0'], [0.68, '#a9b89e'], [0.84, '#eedd9a'], [1, '#fff8d0']], { grain: 0.34, seed: 35 }));

/** A bare tree against the light, 600 × 900, its foot at (300, 880) */
const tree = (kind) => art(`tree at the curb ${kind}`, 600, 900, (c) => {
  const random = prng(350 + kind * 17);
  const branch = (x, y, angle, long, thick, depth) => {
    const [bend, split, extra] = [random(), random(), random()];
    const [ex, ey] = [x + Math.cos(angle) * long, y + Math.sin(angle) * long];
    const middle = [mix(x, ex, 0.5) + 14 * (bend - 0.5) * thick * 0.3, mix(y, ey, 0.5)];
    form(c, limb([[x, y], middle, [ex, ey]], [thick, thick * 0.8, thick * 0.6], 12), '#14264e', depth < 3 ? sh(x + thick, 0, x - thick * 0.2, 0, '#f3d98c', 0.7) : null);
    if (depth > 5 || long < 16) return;
    branch(ex, ey, angle - 0.3 - 0.4 * split, long * 0.76, thick * 0.6, depth + 1);
    branch(ex, ey, angle + 0.26 + 0.42 * (1 - split), long * 0.72, thick * 0.58, depth + 1);
    if (extra > 0.45) branch(middle[0], middle[1], angle + (extra > 0.7 ? 0.8 : -0.8), long * 0.5, thick * 0.4, depth + 2);
  };
  branch(300, 885, -Math.PI / 2 + 0.05, 230, 19, 0);
}, 1.3);
const TREES = [[-5.4, 4.6, 0], [5.6, 6.4, 1], [-5.4, 10.4, 2], [5.6, 12.6, 0], [-5.4, 17, 1], [5.6, 20, 2], [-5.4, 26, 0], [5.6, 30, 1]];

/** Houses on both sides as dark shapes, each with a gable */
function houses(ctx, cam) {
  for (const [side, z, deep, high] of [[-1, 32, 7, 4.6], [1, 34, 8, 5], [-1, 22, 7, 4.2], [1, 23, 8, 4.4], [-1, 12, 8, 4.8], [1, 13, 7, 4.2], [-1, 3, 7, 4.3]]) {
    const x = side * 9;
    const wall = [[x, 0, z], [x, 0, z + deep], [x, high * 0.62, z + deep], [x, high, z + deep / 2], [x, high * 0.62, z]];
    const [ex, ey] = cam.put([x, 0, z + deep]);
    const tone = lin(3, 36, z);
    cam.face(ctx, wall, ['#142850', '#1d3563', '#2b4a78', '#4a6a8c'][Math.floor(tone * 3.99)], sh(ex, 0, ex + side * 260, 0, '#d8c78e', 0.5), sh(0, ey + 10, 0, ey - 120, '#13244a', 0.5));
    cam.face(ctx, [[x, high * 0.62, z], [x, high, z + deep / 2], [x + side * 4, high, z + deep / 2], [x + side * 4, high * 0.62, z]], '#101f43');
    for (const at of [0.28, 0.72]) cam.face(ctx, [[x, 0.9, z + deep * at - 0.5], [x, 0.9, z + deep * at + 0.5], [x, 2, z + deep * at + 0.5], [x, 2, z + deep * at - 0.5]], '#0c1836');
  }
}
function street(ctx, cam) {
  const [vx, vy] = cam.put([0, 0, 4000]);
  ctx.drawImage(sky(), vx - SKY.x, vy - SKY.y);
  halo(ctx, vx, vy - 34, 760, '#fff3bd', 0.8, { grain: 0.25 });
  halo(ctx, vx, vy - 34, 150, '#fffef0', 1, { grain: 0 });
  houses(ctx, cam);
  const far = 90;
  const ground = (x0, x1, y, colour, ...steps) => cam.face(ctx, [[x0, y, -3], [x1, y, -3], [x1, y, far], [x0, y, far]], colour, ...steps);
  ground(-40, 40, 0.1, '#1b3055', sh(0, vy, 0, vy + 90, '#8f9a80', 0.8));
  ground(-3.3, 3.3, 0, '#27426c', sh(0, vy - 2, 0, vy + 170, '#ecd993', 0.95), sh(0, H + 60, 0, vy + 230, '#14254b', 0.85));
  // the wet strip in which the sun lies
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const track = ctx.createLinearGradient(0, vy, 0, H);
  track.addColorStop(0, 'rgba(255,238,170,.75)');
  track.addColorStop(0.5, 'rgba(240,206,130,.22)');
  track.addColorStop(1, 'rgba(240,206,130,0)');
  cam.face(ctx, [[-0.35, 0, 0.4], [0.9, 0, 0.4], [0.5, 0, far], [-0.2, 0, far]], track);
  ctx.restore();
  for (let z = 1; z < 70; z += 3.2) cam.face(ctx, [[-0.07, 0, z], [0.07, 0, z], [0.07, 0, z + 1.5], [-0.07, 0, z + 1.5]], 'rgba(246,232,186,.6)');
  for (const side of [-1, 1]) { // the curbs, their long side in the shade
    cam.face(ctx, [[side * 3.3, 0, -3], [side * 3.3, 0, far], [side * 3.3, 0.13, far], [side * 3.3, 0.13, -3]], '#101d40');
    cam.face(ctx, [[side * 3.3, 0.13, -3], [side * 3.3, 0.13, far], [side * 3.55, 0.13, far], [side * 3.55, 0.13, -3]], '#6f86a0', sh(0, vy, 0, vy + 200, '#fff0b8', 0.8));
  }
}
/** A long shadow towards us: from (x, z), wide at its foot and at its end */
const longShadow = (ctx, cam, x, z, wide, end, long, a = 0.6) => cam.face(ctx, [[x - wide, 0.012, z], [x + wide, 0.012, z], [x + end, 0.012, z - long], [x - end, 0.012, z - long]], `rgba(12,24,58,${a})`);

// ── the heaps ──
const HEAP = { w: 1150, h: 560, foot: 530 };
/** A heap of studies, all sheets edge on and crooked. PAGES = the sheets on its front that carry the words */
const PAGES = memo('pages with words', () => {
  const random = prng(3535);
  return Array.from({ length: 15 }, (_, i) => {
    const [a, b, c] = [random(), random(), random()];
    const row = Math.floor(i / 5);
    const x = 168 + ((i % 5) + 0.4 * (row % 2)) * 186 + 20 * (a - 0.5);
    return { x, y: 258 + row * 96 + 14 * (b - 0.5) + 0.00042 * (x - 575) ** 2, turn: (c - 0.5) * 0.5, w: 184, h: 112 };
  });
});
const tall = (x) => 400 * Math.max(0, 1 - ((x - HEAP.w / 2) / (HEAP.w / 2)) ** 2) ** 0.62;
const heap = (kind) => art(`heap of pages ${kind}`, HEAP.w, HEAP.h, (c) => {
  const random = prng(880 + kind * 29);
  const outline = Array.from({ length: 40 }, (_, i) => [(i / 39) * HEAP.w, HEAP.foot - tall((i / 39) * HEAP.w) * 0.9]);
  form(c, outline, '#1c3158');
  const page = (x, y, w, h, turn, tone, lines) => {
    c.save();
    c.translate(x, y);
    c.rotate(turn);
    form(c, my.box(-w / 2 + 4, -h / 2 + 7, w, h), 'rgba(12,24,58,.55)');
    form(c, my.box(-w / 2, -h / 2, w, h), ['#8ea2bf', '#7288ad', '#a5b2c2', '#5d759e'][tone], sh(0, -h * 0.75, 0, -h * 0.08, '#fff2bd', 0.95), sh(0, h * 0.75, 0, -h * 0.05, '#3c5587', 0.75));
    c.fillStyle = 'rgba(22,32,78,.42)';
    for (let k = 0; k < lines; k++) c.fillRect(-w * 0.38, -h * 0.26 + k * h * 0.15, w * (k % 3 === 2 ? 0.4 : 0.74), 4);
    c.restore();
  };
  for (let layer = 0; layer < 8; layer++) {
    for (let x = 86; x < HEAP.w - 86; x += 62 + 30 * random()) {
      const [a, b, d, e] = [random(), random(), random(), random()];
      const y = HEAP.foot - tall(x) * (1 - layer / 8) + 22 * (a - 0.5);
      if (y > HEAP.foot - 8) continue;
      page(x, y, 128, 92 * mix(0.55, 1, b), (d - 0.5) * 1.5, Math.floor(e * 4), 5);
    }
  }
  if (kind === 0) PAGES.forEach(({ x, y, turn, w, h }, i) => page(x, y, w, h, turn, i % 3 === 1 ? 2 : 0, 0));
  c.globalCompositeOperation = 'source-atop';
  sh(0, HEAP.foot + 30, 0, HEAP.foot - 230, '#0f1e45', 0.85)(c);
}, kind === 0 ? 1.4 : 0.6);
/** [x, z, kind, size]: the first one lies right in front of us */
const HEAPS = [[-2.75, 1.45, 0, 1], [3.1, 3.5, 1, 0.9], [-2.9, 6.3, 2, 0.95], [3.1, 8.4, 3, 1.05], [-2.95, 11.2, 1, 1], [3.1, 14, 2, 0.9], [-2.95, 17.5, 3, 1.1], [3.1, 21, 1, 1], [-2.95, 26, 2, 1], [3.1, 31, 3, 1]];
const heapSize = (k, size) => (k * 2.35 * size) / HEAP.w;

// ── the words ──
const EMPTY = ['NOVEL', 'ROBUST', 'MOREOVER', 'NOTABLY', 'PIVOTAL', 'IN CONCLUSION', 'PROMISING', 'TO DATE', 'THEREFORE', 'AS SHOWN', 'SIGNIFICANT', 'WIDELY', 'FURTHERMORE', 'REMARKABLE', 'OVERALL'];
/** Where a word is, u = seconds since it let go. It starts slowly, tumbles, and the wind takes it up and away into the light */
const flight = (u, i, k) => {
  const swing = Math.sin(u * 2.1 + i * 1.3);
  return {
    dx: k * (0.25 * u * u + 0.1 * u + 0.05 * u * swing), dy: -k * (0.34 * u ** 1.55 + 0.05 * u * Math.cos(u * 1.7 + i)),
    turn: 0.32 * swing * Math.min(1, u) - 0.12 * u, tumble: mix(1, 0.45 + 0.55 * Math.cos(u * 2.3 + i), Math.min(1, u * 1.2)), grow: 1 + (i % 3 === 0 ? 0.42 : 0.08) * u,
  };
};
function wordInAir(ctx, text, x, y, size, turn, tumble) {
  if (x > W + 500 || y < -200) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(turn);
  ctx.scale(Math.max(0.16, Math.abs(tumble)), 1);
  type(ctx, text, 0, size * 0.34, { size, align: 'center', color: INK });
  ctx.restore();
}
/** The words on the pages of the front heap: they lie there, tremble, and then leave one after the other */
function frontWords(ctx, cam, t, m) {
  const [hx, hz, , size] = HEAPS[0];
  const [x0, y0, k] = cam.put([hx, 0, hz]);
  const scale = heapSize(k, size);
  PAGES.forEach(({ x, y, turn, w }, i) => {
    const order = (i * 7) % 15;
    const leaves = m.words - 0.25 + 0.155 * order;
    const shake = lin(leaves - 0.9, leaves, t);
    const u = Math.max(0, t - leaves);
    const fit = Math.min(50,(w * 0.88) / widthOf(ctx, EMPTY[i], { size: 1 }));
    const { dx, dy, turn: more, tumble, grow } = flight(u, i, k);
    const [sx, sy] = [x0 + (x - HEAP.w / 2) * scale, y0 + (y - HEAP.foot) * scale];
    wordInAir(ctx, EMPTY[i], sx + dx, sy + dy - 5 * shake * (0.5 + 0.5 * Math.sin(t * 19 + i * 2)), fit * scale * grow, turn + more + 0.03 * shake * Math.sin(t * 23 + i), tumble);
  });
}
/** From the other heaps they rise as a swarm */
function farWords(ctx, cam, t, m) {
  HEAPS.slice(1, 7).forEach(([hx, hz, , size], n) => {
    const [x0, y0, k] = cam.put([hx, 0.62 * size, hz]);
    for (let i = 0; i < 11; i++) {
      const u = t - (m.words + 0.05 + 0.1 * n + 0.17 * i);
      if (u <= 0) continue;
      const { dx, dy, turn, tumble } = flight(u, i + n * 3, k);
      wordInAir(ctx, EMPTY[(i * 4 + n) % 15], x0 + (((i * 5) % 11) / 11 - 0.5) * 1.5 * k + dx, y0 + dy, Math.max(7, 0.13 * k) * lin(0, 0.3, u), turn, tumble);
    }
  });
}
/** Some of the empty sheets go with them */
function looseSheets(ctx, cam, t, m) {
  for (let i = 0; i < 9; i++) {
    const u = t - (m.words + 0.2 + 0.29 * i);
    if (u <= 0) continue;
    const [hx, hz] = HEAPS[[0, 2, 1, 0, 3, 2, 0, 1, 4][i]];
    const [x, y, k] = cam.put([hx + 0.5 * Math.sin(i * 2.4), 0.55, hz]);
    const { dx, dy, turn, tumble } = flight(u * 0.9, i + 4, k);
    ctx.save();
    ctx.translate(x + dx * 1.2, y + 0.55 * dy);
    ctx.rotate(turn * 1.6 + i);
    const size = (0.27 * k) / 300;
    ctx.scale(size * lin(0, 0.25, u), size * (0.35 + 0.65 * Math.abs(tumble)));
    ctx.drawImage(flyingSheet(3 + (i % 3)), -150, -200, 300, 400);
    ctx.restore();
  }
}

// ── the man with the rake ──
function raker(ctx, cam, t, m) {
  const blow = gust(t, m);
  const stops = s2(lin(m.words - 0.2, m.words + 0.4, t));
  const pull = Math.sin((t - m.a) * 2.6) * (1 - stops);
  const { look, hair } = crowd(3);
  const [x, z] = [-1.15, 5.6];
  longShadow(ctx, cam, x, z, 0.14, 0.24, 3.4, 0.6);
  const [px, py, k] = cam.put([x, 0, z]);
  scaled(ctx, px, py, (1.76 * k) / 1000, (c) => {
    const dark = my.inShade(look);
    const [top, tip] = [[236 + 20 * pull, -640], [470 + 60 * pull, -12]];
    c.save();
    c.scale(-1, 1);
    const pole = (u) => [mix(top[0], tip[0], u), mix(top[1], tip[1], u)];
    personS(c, 0, 0, 1000, { look: dark, hair, t, arms: 'none', bow: 0.2 * (1 - stops) + 0.03 * pull, turn: mix(1, 0.6, stops), nod: mix(-0.4, 0.75, stops), wind: 0.85 * blow, l: 0.4, r: 0.4, shade: 0.75 });
    const lean = 60 * (1 - stops);
    my.armTo(c, dark, [14 + lean, -764 + 0.3 * lean], pole(0.36), { far: true, bend: 1, rim: -1, lit: 0.6 });
    form(c, limb([pole(-0.12), pole(0.5), tip], [9, 9, 9], 10), '#3a3346', sh(top[0] - 20, 0, top[0] + 30, 0, LEMON, 0.8));
    for (let i = -4; i <= 4; i++) form(c, limb([tip, [tip[0] + 22 + i * 4, tip[1] + 2], [tip[0] + 34 + i * 13, 6]], [4, 3.4, 3], 8), '#26304f');
    my.armTo(c, dark, [-10 + lean, -762 + 0.3 * lean], pole(0.06), { bend: 1, rim: -1, lit: 0.8 });
    c.restore();
  });
}

export function sceneWind(ctx, t, s, { words: withWords = true } = {}) {
  const m = when(s);
  const cam = cameraAt(t, m);
  const blow = gust(t, m);
  street(ctx, cam);
  const things = [...TREES.map(([x, z, kind]) => ({ z, tree: kind, x })), ...HEAPS.map(([x, z, kind, size]) => ({ x, z, kind, size })), { z: 5.6, raker: true }].toSorted((a, b) => b.z - a.z);
  for (const { x, z, tree: kind } of things) if (kind !== undefined) longShadow(ctx, cam, x, z, 0.14, 0.34, 9, 0.5);
  for (const thing of things) {
    if (thing.raker) {
      raker(ctx, cam, t, m);
      continue;
    }
    const [x, y, k, depth] = cam.put([thing.x, 0, thing.z]);
    if (depth < 0.6) continue;
    if (thing.tree !== undefined) {
      const size = (5.4 * k) / 900;
      ctx.save();
      ctx.translate(x, y);
      ctx.transform(1, 0, -0.05 * blow - 0.018 * blow * Math.sin(t * 2.2 + thing.z), 1, 0, 0);
      ctx.scale(size, size);
      ctx.drawImage(tree(thing.tree), -300, -880, 600, 900);
      ctx.restore();
      continue;
    }
    longShadow(ctx, cam, thing.x, thing.z, 0.98 * thing.size, 0.72 * thing.size, 2.6, 0.62);
    const size = heapSize(k, thing.size);
    ctx.drawImage(heap(thing.kind), x - (HEAP.w / 2) * size, y - HEAP.foot * size, HEAP.w * size, HEAP.h * size);
  }
  if (withWords) {
    farWords(ctx, cam, t, m);
    looseSheets(ctx, cam, t, m);
    frontWords(ctx, cam, t, m);
  }
  const breeze = osc(t, 1);
  halo(ctx, 1240 + 20 * breeze, 500, 900, LEMON, 0.1, { grain: 0.2 });
}

/** 3.34 → 3.35: the stack loses its balance, and its sheets rush across the picture to the right. Behind them lies the street */
const RUSH = memo('sheets that rush past', () => {
  const random = prng(3435);
  return Array.from({ length: 120 }, (_, i) => {
    const [a, b, c, d, e] = Array.from({ length: 5 }, random);
    return { x: (a + b - 1) * 760, y: -80 + ((i % 10) + c) * 124, turn: (d - 0.5) * 2.2, size: mix(0.85, 1.25, e), i };
  });
});
export const tipsOver = () => ({
  k: 'fn',
  lead: 0.75,
  dur: 1.25,
  fn(ctx, u, before, after, t, s) {
    const edge = mix(-1130, W + 1130, mix(u, s2(u), 0.6)); // at both ends every sheet is outside the picture
    if (edge < W + 40) deskPicture(ctx, t, s, { tip: lin(0, 0.5, u) ** 2.2 });
    if (edge > -40) {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(-10, -10);
      ctx.lineTo(edge + 90, -10);
      ctx.lineTo(edge - 90, H + 10);
      ctx.lineTo(-10, H + 10);
      ctx.clip();
      ctx.drawImage(my.sheet(3, after), 0, 0);
      ctx.restore();
    }
    for (const { x, y, turn, size, i } of RUSH) {
      const px = edge + x;
      if (px < -300 || px > W + 300) continue;
      ctx.save();
      ctx.translate(px, y + 40 * Math.sin(u * 9 + i));
      ctx.rotate(turn + 1.8 * u * (i % 2 ? 1 : -0.6));
      ctx.scale(size, size * (0.6 + 0.4 * Math.cos(u * 6 + i)));
      ctx.drawImage(flyingSheet(px < edge - 60 + 200 * (i % 3) ? 3 + (i % 3) : i % 3), -150, -200, 300, 400);
      ctx.restore();
    }
  },
});

export const windShots = (out) => [{ id: '3.35', draw: sceneWind, out }];
