// The land of 7.01: a morning out of torn paper, with a road that climbs through it. 6.30 already looks into it over the edge of its table.
import { art, form, H, halo, lin, prng, s2, sh, W } from '../../../../bausatz/index.mjs';
import { capsule, matter, oval, part } from './signs.mjs';
import { wall } from './s6.mjs';

const SUN = [430, 250];
const LAMP = [430, -200];
const DAWN = [[0, '#8fa0e2'], [0.4, '#b9b7e8'], [0.7, '#ecd0d6'], [1, '#ffe9c8']];
const LEFT = 220; // how far every layer reaches beyond the picture on the left
const WIDTH = W + 900;

// ── the road ──
export const THICK = 146;
/** Level at first, then steeper and steeper */
export const roadY = (x) => 740 - 560 * Math.max(0, (x - 880) / 1040) ** 2.1;

/** A torn edge along y(x): two uneven lines, the upper one is the white core of the paper */
function torn(seed, y, rim) {
  const next = prng(seed);
  const [core, face] = [[], []];
  for (let x = 0; x <= WIDTH; x += 13) {
    const at = y(x - LEFT);
    core.push([x, at - rim * (0.55 + 0.75 * next())]);
    face.push([x, at + rim * 0.35 * (next() - 0.5)]);
  }
  return [core, face].map((line) => line.concat([[WIDTH, 1500], [0, 1500]]));
}
function tree(c, x, y, size, light) {
  part(c, capsule([x, y + 6], [x, y - 60 * size], 5 * size, 4 * size), matter('#7a5a86', '#e8b99a', '#43306a', '#ffe0c0'), LAMP);
  for (const [dx, dy, r] of [[-20, -76, 27], [22, -80, 25], [0, -108, 32]]) part(c, oval([x + dx * size, y + dy * size], r * size), light, LAMP, { edge: 0.06, wrap: 0.4 });
}
const LAYERS = [
  { y: (x) => 560 - 120 * Math.sin(x / 330 + 0.4) - 60 * Math.sin(x / 141), light: matter('#a7a3da', '#f3cfd2', '#7d7cc4', '#ffe9d4'), slow: 0.12, trees: [] },
  { y: (x) => 640 - 78 * Math.sin(x / 260 + 2.2) - 26 * Math.sin(x / 97), light: matter('#7fa6bd', '#e6d9c4', '#5a72ae', '#fff0d4'), slow: 0.28, trees: [[250, 0.62], [310, 0.5], [820, 0.66], [1130, 0.5], [1560, 0.6]] },
  { y: (x) => 716 - 40 * Math.sin(x / 210 + 0.9), light: matter('#63a096', '#d9e3b4', '#3d6f8c', '#fbf6d2'), slow: 0.5, trees: [[90, 0.9], [560, 1.05], [660, 0.8], [1010, 0.95]] },
];
const layer = (i) => art(`torn hill ${i}`, WIDTH, H + 240, (c) => {
  const { y, light, trees } = LAYERS[i];
  const [core, face] = torn(40 + i, y, 15);
  for (const [x, size] of trees) tree(c, x + LEFT, y(x) + 8, size, light);
  form(c, core, '#fbf2ee');
  part(c, face, light, [LAMP[0] + LEFT, -300], { edge: 0, wrap: 0.75, dark: 0.55 });
});
/** The slope that carries the road, and the meadow in front of it */
const slope = () => art('slope under the road', WIDTH, H + 240, (c) => {
  const [core, face] = torn(51, (x) => roadY(x) + THICK - 16, 0);
  form(c, core, '#4f8795');
  part(c, face, matter('#5a95a0', '#bcd9b8', '#35588a', '#f3f4d0'), [900, 200], { edge: 0, wrap: 0.6, dark: 0.6 });
  const [rim, meadow] = torn(52, (x) => 1010 - 46 * Math.sin(x / 300 + 0.8) - 0.09 * x, 13);
  form(c, rim, '#fbf2ee');
  part(c, meadow, matter('#3f6d92', '#9cc7b4', '#2a3f7c', '#e8f2cc'), [500, 500], { edge: 0, wrap: 0.5, dark: 0.5 });
});
const cloud = (seed) => art(`torn cloud ${seed}`, 460, 170, (c) => {
  const next = prng(seed);
  const blob = (grow) => Array.from({ length: 60 }, (_, i) => {
    const a = (i / 60) * 2 * Math.PI;
    const r = 1 + 0.13 * Math.sin(3 * a + seed) + 0.09 * Math.sin(5 * a) + 0.03 * next();
    return [230 + (170 + grow) * r * Math.cos(a), 88 + (42 + grow) * r * Math.sin(a) * (Math.sin(a) > 0 ? 0.6 : 1.2)];
  });
  form(c, blob(9), '#ffffff');
  form(c, blob(0), '#fbe9e6', sh(0, 150, 0, 40, '#d6cdec', 0.7));
});

/** drift = how far the ride has gone, in px · fall 0..1 = the land sinks out of the picture and only the wall of the shelf stays */
export function land(ctx, t, { drift = 0, fall = 0 } = {}) {
  wall(ctx, 'dawn over the road', (x, y) => 0.1 + 0.62 * (y / 700) + 0.34 * Math.exp(-((Math.hypot(x - SUN[0], y - SUN[1]) / 620) ** 1.6)), DAWN, { grain: 0.2 });
  const gone = s2(lin(0.1, 0.75, fall));
  if (gone < 1) {
    halo(ctx, SUN[0], SUN[1] + 700 * gone, 420, '#fff0cc', 0.8);
    part(ctx, oval([SUN[0], SUN[1] + 900 * gone], 96), matter('#fff3d2', '#ffffff', '#f6cfa6', '#ffffff'), [300, -200], { edge: 0.03 });
    for (const [i, x, y, pace] of [[1, 760, 96, 9], [2, 1290, 60, 14], [3, 60, 40, 6]]) ctx.drawImage(cloud(i), x - 0.06 * drift - pace * (t % 100) * 0.4 + 60, y - 500 * gone, 460, 170);
  }
  if (fall > 0) shelfWall(ctx, s2(lin(0.12, 0.7, fall)));
  if (gone < 1) {
    LAYERS.forEach(({ slow }, i) => ctx.drawImage(layer(i), -LEFT - slow * drift, 760 * gone * (1 + 0.25 * i)));
    ctx.drawImage(slope(), -LEFT, 1000 * gone);
  }
}
/** Behind the shelf: striped wallpaper in the light of the same morning */
export function shelfWall(ctx, a = 1) {
  if (a <= 0) return;
  ctx.save();
  ctx.globalAlpha *= a;
  wall(ctx, 'behind the shelf', (x, y) => 0.26 + 0.6 * Math.exp(-((Math.hypot(x - 700, y - 180) / 1150) ** 1.7)), [[0, '#8a8fd0'], [0.45, '#a9b3e4'], [0.8, '#ccd0f0'], [1, '#e8e2f0']], { grain: 0.16 });
  for (let x = 28; x < W; x += 156) form(ctx, [[x, -20], [x + 62, -20], [x + 62, H + 20], [x, H + 20]], 'rgba(255,250,244,.2)');
  ctx.restore();
}
