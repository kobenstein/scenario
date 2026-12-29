// Station B, 3.04: you, laid out of round cells like a mosaic of pebbles, and in every one of them lies the same small book.
import { art, blob, canvas, clamp, form, H, halo, memo, osc, P, prng, W } from '../../../../bausatz/index.mjs';
import { ground, near, shot } from './b_kit.mjs';
import { body, fade, rim, you } from './signs.mjs';

const STEP = 27; // px from cell to cell
const FIGURE = { x: 1120, y: 1010, h: 900 };
/** The cells: places inside your outline with the colour that you have there */
const CELLS = () => memo('b mosaic cells', () => {
  const c = canvas(W, H)[1];
  you(c, FIGURE.x, FIGURE.y, FIGURE.h, { t: 0, age: 60, yaw: 0.12, stoop: 0.1, arms: { l: 'up', r: 'down' }, raise: 0.35, l: 0.4, r: 0.6, top: 0.6 });
  const { data } = c.getImageData(0, 0, W, H);
  const random = prng(15);
  const all = [];
  for (let row = 0; row * STEP * 0.87 < H + 40; row++) for (let i = 0; i < 52; i++) {
    const [x, y] = [470 + (i + (row % 2) / 2) * STEP + (random() - 0.5) * 4, 4 + row * STEP * 0.87 + (random() - 0.5) * 4];
    let [n, red, green, blue] = [0, 0, 0, 0];
    for (let k = 0; k < 13; k++) {
      const [px, py] = [Math.round(x + (k ? 9 * Math.cos(k) : 0)), Math.round(y + (k ? 9 * Math.sin(k) : 0))];
      const at = (py * W + px) * 4;
      if (px < 0 || px >= W || py < 0 || py >= H || data[at + 3] < 128) continue;
      n++;
      red += data[at]; green += data[at + 1]; blue += data[at + 2];
    }
    if (n < 7) continue;
    all.push({ x, y, tone: nearest([red / n, green / n, blue / n]), r: STEP * (0.49 + random() * 0.05), rot: random() * 6, seed: random() * 9 });
  }
  return all;
});
const TONES = ['#f0b02c', '#d08a24', '#cdd5ef', '#9aa4d0', '#f0b890', '#c98468', '#34408c', '#232a66'];
const nearest = (rgb) => {
  let best = [1e9, 0];
  TONES.forEach((tone, i) => {
    const d = [1, 3, 5].reduce((sum, k, j) => sum + (parseInt(tone.slice(k, k + 2), 16) - rgb[j]) ** 2, 0);
    if (d < best[0]) best = [d, i];
  });
  return best[1];
};
/** One cell, 100 units across, with its book. on 0..1 = the book is lit */
export function cellWithBook(ctx, x, y, r, { tone = 0, rot = 0, on = 1, sharp = 1 } = {}) {
  const colour = TONES[tone];
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(r / 50, r / 50);
  const skin = art(`b cell ${tone} ${sharp}`, 110, 110, (c) => {
    c.translate(55, 55);
    const path = (q) => blob(q, [[-49, -4], [-38, -34], [-2, -50], [36, -36], [50, 2], [36, 37], [2, 49], [-35, 37]]);
    body(c, path, colour, fade(44, 48, -20, -20, '#3a1c50', 0.5), rim(path, '#fff4d0', 8, 0.75));
    form(c, (q) => q.ellipse(-24, -29, 13, 6, -0.7, 0, 7), 'rgba(255,255,255,.55)');
    form(c, (q) => q.arc(0, 2, 32, 0, 7), 'rgba(42,20,72,.5)', fade(20, 34, -10, -10, '#2a1448', 0.6));
  }, sharp);
  ctx.save();
  ctx.rotate(rot);
  ctx.drawImage(skin, -55, -55, 110, 110);
  ctx.restore();
  if (on > 0) halo(ctx, 0, 0, 46, P.g2, 0.85 * on, { grain: 0.3 });
  ctx.drawImage(art(`b little book ${on > 0.5} ${sharp}`, 60, 50, (c) => {
    c.translate(30, 27);
    const lit = on > 0.5;
    const cover = [[-25, -11], [0, -7], [25, -11], [25, 15], [0, 19], [-25, 15]];
    form(c, cover, lit ? '#23306e' : '#2a2050');
    for (const s of [-1, 1]) {
      form(c, (q) => { q.moveTo(0, -9); q.quadraticCurveTo(s * 10, -18, s * 23, -14); q.lineTo(s * 23, 11); q.quadraticCurveTo(s * 10, 7, 0, 16); q.closePath(); }, lit ? '#fff3cc' : '#7a6a94', fade(0, 0, s * 14, 0, lit ? '#e8a848' : '#4a3a70', 0.7));
      for (let i = 0; i < 4; i++) form(c, [[s * 5, -6 + i * 5], [s * 19, -9.5 + i * 5], [s * 19, -8.3 + i * 5], [s * 5, -4.8 + i * 5]], lit ? '#c98a34' : '#5a4a80');
    }
  }, sharp), -30, -27, 60, 50);
  ctx.restore();
}
/** The cell on which the picture begins, and the one from which the big book comes */
const closest = (px, py) => CELLS().reduce((a, b) => (Math.hypot(a.x - px, a.y - py) < Math.hypot(b.x - px, b.y - py) ? a : b));
export const firstCell = () => closest(1130, 470);
export const bookCell = () => closest(1070, 560);

/** cam · spread = px around the first cell in which the books are lit */
export function mosaic(ctx, t, { cam, spread }) {
  shot(ctx, cam, (c) => {
    ground(c, 'b mosaic', (x, y) => clamp(0.16 + 0.6 * near(x, y, 1120, 480, 640) + 0.3 * near(x, y, 300, 900, 600)), [[0, '#2c1f5c'], [0.4, '#5a3a86'], [0.7, '#a0609a'], [1, '#e8a08c']]);
    const [w, h] = [W / cam.s, H / cam.s];
    const [left, top] = [-cam.x / cam.s, -cam.y / cam.s];
    const from = firstCell();
    const sharp = cam.s > 6 ? 9 : cam.s > 2.2 ? 4 : 1.5;
    const drift = prng(2);
    for (let i = 0; i < 26; i++) { // loose ones float around you
      const [x, y, r] = [drift() * 1900, drift() * 1060, 5 + drift() * 11];
      if (Math.abs(x - 1120) < 330) continue;
      form(c, (q) => q.arc(x + osc(t, 9, i), y + osc(t, 12, i + 4), r, 0, 7), ['#8a5aa0', '#c07a96', '#6a4a96'][i % 3], fade(x + r, y + r, x - r, y - r, '#f0b0a0', 0.6));
    }
    for (const { x, y, r, tone, rot, seed } of CELLS()) {
      if (x + r < left || x - r > left + w || y + r < top || y - r > top + h) continue;
      const far = Math.hypot(x - from.x, y - from.y);
      cellWithBook(c, x + osc(t, 0.8, seed), y + osc(t, 0.8, seed + 2), r * (1 + 0.012 * osc(t, 1, seed + 5)), { tone, rot, sharp, on: clamp((spread - far) / 60) });
    }
  });
}
