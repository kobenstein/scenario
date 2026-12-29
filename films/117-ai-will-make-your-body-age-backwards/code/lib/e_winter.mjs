// 5.49, 5.50: a winter in which the cold does not stay, and the small world of that whole future on a single candle.
import { art, circlePts, clamp, form, halo, H, lin, memo, mixHex, plate, prng, s2, scaled, W } from '../../../../bausatz/index.mjs';
import { faded, lineOf, near, smooth } from './e_kit.mjs';
import { brassRing } from './hook_parts.mjs';
import { body, candle, fade, flame, rim, you } from './signs.mjs';

export const PANE = { x: 620, y: 60, w: 860, h: 560 }; // the window of the bedroom
const CHEST = [866, 640, 92]; // the round glass in your chest
/** Falling snow in a box, three layers deep */
function snow(c, t, { x, y, w, h }, count, size = 1, gust = 1) {
  const flakes = memo(`e snow ${count}`, () => { const random = prng(count); return Array.from({ length: count }, () => [random(), random(), random()]); });
  c.fillStyle = '#f4f6ff';
  for (const [a, b, d] of flakes) {
    const speed = 0.12 + 0.2 * d;
    const px = x + ((((a - t * speed * 0.55 * gust) % 1) + 1) % 1) * w;
    const py = y + ((b + t * speed) % 1) * h;
    c.beginPath();
    c.arc(px + 9 * size * Math.sin(t * 1.4 + a * 30), py, (2 + 5.5 * d * d) * size, 0, 7);
    c.fill();
  }
}
const room = () => art('e winter room', W + 240, H + 240, (c) => {
  c.translate(120, 120);
  c.save();
  c.beginPath();
  c.rect(-120, -120, W + 240, H + 240);
  c.rect(PANE.x, PANE.y, PANE.w, PANE.h);
  c.clip('evenodd');
  c.drawImage(plate(W + 240, H + 240, (x, y) => 0.08 + 0.85 * near(x - 120, y - 120, CHEST[0], CHEST[1] - 40, 760, 0.75, 1.1), [[0, '#2f2a72'], [0.35, '#5a4a9a'], [0.65, '#b47fa4'], [1, '#ffcf98']], { grain: 0.32, seed: 111 }), -120, -120);
  c.restore();
  // window frame and sill
  const { x, y, w, h } = PANE;
  for (const [a, b, d, e] of [[x - 26, y - 26, w + 52, 26], [x - 26, y - 26, 26, h + 40], [x + w, y - 26, 26, h + 40], [x + w / 2 - 8, y, 16, h], [x, y + h * 0.46, w, 14]]) form(c, (q) => q.rect(a, b, d, e), '#3a3080', fade(CHEST[0], CHEST[1], CHEST[0], y - 60, '#f0a884', 0.75));
  form(c, (q) => q.rect(x - 60, y + h, w + 120, 30), '#5a4a9a', fade(CHEST[0], y + h + 30, CHEST[0] + 60, y + h, '#ffd9a4', 0.85));
  // curtains
  for (const [cx, way] of [[x - 150, 1], [x + w + 150, -1]]) { const cloth = smooth([[cx - 110, -60, 1], [cx + 110, -60, 1], [cx + 96 + 30 * way, 260], [cx + 60, 700, 1], [cx - 90, 700, 1], [cx - 96 + 30 * way, 260]]); body(c, cloth, '#6a4f9e', fade(cx + 120 * way, 400, cx - 90 * way, 200, '#f3ac90', 0.7), rim(cloth, '#2c2466', 22, 0.6)); for (const k of [-46, 0, 44]) lineOf(c, [[cx + k, -60], [cx + k * 0.8 + 10 * way, 300], [cx + k * 0.7, 690]], [[7, '#4a3a86', 0.8]], { curved: true }); }
  // a lamp that is off, a small table
  form(c, [[1640, 760], [1860, 760], [1860, 786], [1640, 786]], '#4a3a86', fade(1640, 760, 1800, 780, '#f0b08c', 0.8));
  form(c, [[1738, 786], [1762, 786], [1762, 1200], [1738, 1200]], '#3a2e78');
  form(c, [[1744, 640], [1756, 640], [1756, 760], [1744, 760]], '#3a2e78');
  body(c, [[1700, 560], [1800, 560], [1836, 660], [1664, 660]], '#8a6ab0', fade(1660, 660, 1760, 580, '#ffc89c', 0.7));
}, 1);
const outside = () => art('e winter outside', PANE.w, PANE.h, (c) => {
  c.drawImage(plate(PANE.w, PANE.h, (x, y) => 0.15 + 0.85 * clamp(y / PANE.h), [[0, '#2a3a8c'], [0.5, '#5a72c4'], [1, '#b9c9f4']], { grain: 0.28, seed: 113 }), 0, 0);
  for (const [x, h, tone] of [[90, 260, '#4a5cae'], [240, 330, '#3a4a9c'], [600, 280, '#4a5cae'], [760, 360, '#33428f']]) {
    for (let i = 0; i < 4; i++) { const [w, top] = [h * (0.12 + i * 0.075), 480 - h + i * h * 0.2]; body(c, [[x, top], [x + w, top + h * 0.34], [x - w, top + h * 0.34]], tone, fade(x - w, top, x + w * 0.4, top + h * 0.3, '#eaf0ff', 0.8)); }
  }
  form(c, smooth([[-20, 600, 1], [-20, 470], [220, 440], [520, 480], [880, 440, 1], [880, 600, 1]]), '#dfe6fb', fade(400, 440, 300, 600, '#8f9fdc', 0.7));
});
/** Night, snow, and you asleep. warm 0..1 = the light in the round glass · frost 0..1 on that glass, both as in 1.x · glass = false without the round glass */
export function winterRoom(ctx, t, { warm = 1, frost = 0, glass = 1 }) {
  const { x, y, w, h } = PANE;
  ctx.drawImage(outside(), x, y, w, h);
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  snow(ctx, t, PANE, 210, 1.2);
  ctx.restore();
  ctx.drawImage(room(), -120, -120);
  const breath = Math.sin(t * 1.7);
  // bed: headboard, mattress, pillow
  const board = (q) => q.roundRect(250, 520, 74, 520, 26);
  body(ctx, board, '#7a4a78', fade(330, 540, 250, 800, '#ffc890', 0.8));
  form(ctx, [[290, 806], [1660, 806], [1660, 1020], [290, 1020]], '#e6c9c0', fade(900, 800, 700, 1000, '#fff0d8', 0.8), fade(1660, 900, 1200, 860, '#8a6aa8', 0.6));
  body(ctx, (q) => q.roundRect(1630, 640, 60, 400, 22), '#7a4a78', fade(1630, 650, 1690, 800, '#ffc890', 0.7));
  const pillow = smooth([[330, 770], [350, 700], [470, 676], [590, 704], [610, 780], [480, 812], [350, 806]]);
  body(ctx, pillow, '#f0d9cc', fade(620, 680, 360, 790, '#fffaf0', 0.9), rim(pillow, '#a880a8', 14, 0.5));
  // you, on your back: the figure is laid down, the blanket hides everything below the shoulders
  ctx.save();
  ctx.translate(1420, 748);
  ctx.rotate(-Math.PI / 2);
  you(ctx, 0, 0, 940, { t, age: 60, yaw: 1, stoop: 0, nod: 0.1, arms: 'down', l: 0.9, r: 0.35, top: 0.2, shade: 0.5 });
  ctx.restore();
  const up = 6 * breath;
  const top = [[640, 806], [648, 716 - up * 0.5], [730, 664 - up], [880, 648 - up], [1060, 672 - up * 0.6], [1260, 690], [1450, 690], [1560, 660], [1620, 700]];
  const cover = smooth([[...top[0], 1], ...top.slice(1), [1650, 800], [1660, 1060, 1], [600, 1060, 1]]);
  body(ctx, cover, '#c9772f', (c) => { for (const k of [0, 1, 2, 3, 4]) lineOf(c, [[760 + k * 200, 560], [730 + k * 205, 760], [716 + k * 210, 1080]], [[54, '#f3dfb8', 0.8], [9, '#5a2a3c', 0.35]], { curved: true }); }, fade(CHEST[0], 620, CHEST[0] + 120, 960, '#ffe0a0', 0.75), fade(1660, 900, 1150, 760, '#4a2a5c', 0.75), rim(cover, '#5a2a3c', 18, 0.5));
  if (glass > 0) faded(ctx, glass, (c) => {
    const [gx, gy, r] = [CHEST[0], CHEST[1] + 116 - up * 0.6, CHEST[2]];
    halo(c, gx, gy, 520, '#ffc25c', 0.75 * warm, { grain: 0.35 });
    body(c, circlePts(gx, gy, r, 80), mixGlass(warm), fade(gx, gy + r, gx, gy - r * 0.6, '#ffdf9a', 0.8 * warm));
    flame(c, gx, gy + 48, 104, { t, lit: warm, glow: 1.2 });
    brassRing(c, gx, gy, r, { frost });
  });
}
/** Where the round glass lies in the picture: middle and radius of its opening */
export const GLASSAT = [CHEST[0], CHEST[1] + 116, CHEST[2]];
const mixGlass = (warm) => mixHex('#2b4798', '#c9682c', Math.round(s2(lin(0.4, 0.95, warm)) * 20) / 20);

// ── 5.50 ──
export const SPIKE = [960, 520]; // the wick: exactly the middle of the next picture, too
/** The candle of 5.50 and 6.01. tone and lit as in candle() */
export const theCandle = (ctx, t, options = {}) => candle(ctx, SPIKE[0], 1330, 1000, { t, age: 33.5, wide: 0.24, lit: 1, run: 0.4, band: 1, marks: 0.58, side: 1, gap: 0.05, flameSize: 0.13, glow: 3, ...options });
/** The small world of that future, r = radius: snow, the house, the practice, the city with its trees, seen from the side. (0, 0) = its middle */
export function smallWorld(ctx, x, y, r, t, { turn = 0 } = {}) {
  scaled(ctx, x, y, r / 300, (c) => {
    halo(c, 0, 0, 620, '#ffe2b0', 0.5, { grain: 0.35 });
    c.save();
    c.rotate(turn);
    const things = art('e small world', 900, 900, (q) => {
      q.translate(450, 450);
      const stand = (angle, draw) => { q.save(); q.rotate(angle); q.translate(0, -118); draw(); q.restore(); };
      for (const [i, high] of [120, 170, 140, 210, 150].entries()) stand(0.16 + i * 0.17, () => {
        const block = [[-24, 40], [-24, -high], [24, -high], [24, 40]];
        body(q, block, ['#6a4f9e', '#8462a8', '#5a4392', '#7a5aa2', '#6a4f9e'][i], fade(-26, -high, 20, 0, '#ffd9a4', 0.8));
        for (let k = 0; k < 6; k++) form(q, (p) => p.rect(-14 + (k % 2) * 16, -high + 16 + Math.floor(k / 2) * 30, 10, 14), k % 3 ? '#ffe6a8' : '#4a3a80');
        body(q, (p) => p.arc(0, -high - 18, 20, 0, 7), '#4f8a86', fade(-18, -high - 36, 10, -high, '#ffe0a0', 0.8));
      });
      stand(-0.42, () => { // the practice with its big window
        body(q, [[-54, 40], [-54, -92], [54, -92], [54, 40]], '#c98aa0', fade(56, -92, -40, 20, '#ffe2b8', 0.8));
        form(q, [[-60, -100], [60, -100], [60, -88], [-60, -88]], '#5a4392');
        form(q, [[-34, -70], [34, -70], [34, -18], [-34, -18]], '#ffc65c', fade(0, -70, 0, -18, '#fff3cc', 0.8));
        for (let k = -2; k <= 2; k++) form(q, (p) => p.rect(k * 11 - 1.5, -44, 3, 14), '#8a4a2c');
      });
      stand(-0.98, () => { // the house, snow on its roof
        body(q, [[-46, 40], [-46, -52], [46, -52], [46, 40]], '#5a4392', fade(48, -52, -30, 20, '#f0b08c', 0.7));
        body(q, [[-60, -50], [0, -112], [60, -50]], '#eef2ff', fade(60, -60, -30, -80, '#a9b8ec', 0.7));
        form(q, [[-14, -38], [18, -38], [18, -8], [-14, -8]], '#ffc65c', fade(0, -40, 0, -8, '#fff3cc', 0.8));
      });
      for (const [a, h] of [[-1.35, 92], [-1.55, 70], [1.12, 84], [1.3, 110], [1.52, 76]]) stand(a, () => { for (let k = 0; k < 3; k++) body(q, [[0, -h + k * h * 0.24], [h * (0.16 + k * 0.08), -h * 0.55 + k * h * 0.24], [-h * (0.16 + k * 0.08), -h * 0.55 + k * h * 0.24]], '#4a5cae', fade(-h * 0.2, -h, h * 0.1, 0, '#eef2ff', 0.75)); });
      const land = circlePts(0, 0, 128, 100);
      body(q, land, '#eef2ff', fade(-20, -130, 40, 110, '#ffffff', 0.6), fade(60, 130, -30, -40, '#7f86cc', 0.85), rim(land, '#5a5cae', 16, 0.4));
      for (const a of [-1.2, -0.4, 0.5, 1.2]) lineOf(q, Array.from({ length: 9 }, (_, i) => { const v = a - 0.25 + i * 0.06; const d = 96 - 8 * Math.sin(i); return [d * Math.sin(v), -d * Math.cos(v)]; }), [[4, '#b4bfee', 0.8]], { curved: true });
    }, 2.5);
    c.drawImage(things, -450, -450, 900, 900);
    c.restore();
    snow(c, t * 0.7, { x: -330, y: -380, w: 660, h: 500 }, 80, 0.8, 0.4);
  });
}
const quiet = () => memo('e quiet', () => plate(W + 240, H + 240, (x, y) => 0.06 + 0.94 * near(x - 120, y - 120, 960, 420, 860, 0.9, 1.1), [[0, '#3a3480'], [0.35, '#7a62ac'], [0.7, '#dc9ca0'], [1, '#ffe0ac']], { grain: 0.3, seed: 121 }));
const SIZE = 270;
const FOOTING = [SPIKE[0], SPIKE[1] - 44]; // where the world touches the flame
/** The lit window of the little house when the world is turned so that it stands on top: middle and width */
export const LITTLEWINDOW = [FOOTING[0] + 1.8, FOOTING[1] - (128 + 141) * (SIZE / 300), 32 * (SIZE / 300)];
/** The world on the candle. turn = as in smallWorld(), 0.98 = the house is on top · pulse 0..1 = the flame below it flares */
export function worldOnCandle(ctx, t, { turn = 0, pulse = 0, sway = 1 }) {
  ctx.drawImage(quiet(), -120, -120);
  theCandle(ctx, t, { flameSize: 0.05 + 0.012 * pulse, glow: 5 + 2 * pulse });
  halo(ctx, SPIKE[0], SPIKE[1] - 40, 420, '#ffd27a', 0.5 * pulse, { grain: 0.35 });
  ctx.save();
  ctx.translate(...FOOTING);
  ctx.rotate(sway * (0.055 * Math.sin(t * 2.1) + 0.018 * Math.sin(t * 3.7)));
  smallWorld(ctx, 0, -128 * (SIZE / 300), SIZE, t, { turn });
  ctx.restore();
}
