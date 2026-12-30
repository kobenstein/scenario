// 5.42, 5.43: a morning in the late 2030s, seen from the window of the practice of 2.15, and the chandelier on the hook that was empty then.
import { art, form, halo, H, memo, personT, plate, prng, scaled, type, W } from '../../../../bausatz/index.mjs';
import { DOCTOR, emptyHook, officeRoom, WINDOW } from './a_places.mjs';
import { chandelier } from './chandelier.mjs';
import { faded, lineOf, near, smooth } from './e_kit.mjs';
import { body, fade, rim, you } from './signs.mjs';

// ── the city, W × 1473 px, the part from y 196 to 1276 is seen when it fills the page ──
const TALLCITY = 1473;
export const SUNUP = [1210, 700]; // in the city
const roofTree = (c, x, y, r) => { form(c, [[x - r * 0.1, y], [x + r * 0.1, y], [x + r * 0.07, y - r], [x - r * 0.07, y - r]], '#5a3a5c'); for (const [dx, dy, s] of [[-0.45, -1.1, 0.6], [0.42, -1.05, 0.62], [0, -1.55, 0.7]]) body(c, (q) => q.arc(x + dx * r, y + dy * r, s * r, 0, 7), '#4f8a86', fade(x + (dx + s) * r, y + (dy - s) * r, x + (dx - 0.3) * r, y + dy * r, '#ffe0a0', 0.85)); };
const cityArt = () => art('e city', W, TALLCITY, (c) => {
  c.drawImage(plate(W, TALLCITY, (x, y) => 0.1 + 0.9 * near(x, y, SUNUP[0], SUNUP[1], 980, 0.75, 1.2), [[0, '#3a3280'], [0.3, '#75549c'], [0.58, '#cc7c8c'], [0.82, '#f6b080'], [1, '#ffe2a8']], { grain: 0.28, seed: 81 }), 0, 0);
  const random = prng(44);
  const rows = [[830, 92, '#9a6a9c', 0.5], [950, 130, '#74538e', 0.62], [1120, 190, '#523e80', 0.75], [1330, 270, '#322a68', 0.85]];
  rows.forEach(([base, wide, tone, strong], row) => {
    for (let x = -60 - row * 30; x < W + 60; x += wide * (1.02 + 0.25 * random())) {
      const w = wide * (0.8 + 0.3 * random());
      const h = wide * (0.9 + 1.5 * random() ** 1.6) * (Math.abs(x - SUNUP[0]) < 260 ? 0.62 : 1);
      const top = base - h;
      const block = [[x, TALLCITY + 40], [x, top], [x + w, top], [x + w, TALLCITY + 40]];
      const right = x < SUNUP[0];
      body(c, block, tone, right ? fade(x + w, top, x + w * 0.2, top + h * 0.5, '#ffd9a0', strong) : fade(x, top, x + w * 0.8, top + h * 0.5, '#ffd9a0', strong));
      form(c, [[x - 4, top], [x + w + 4, top], [x + w + 4, top + wide * 0.06], [x - 4, top + wide * 0.06]], '#ffe6bc');
      const cell = wide * 0.2;
      for (let wx = x + cell * 0.6; wx < x + w - cell * 0.7; wx += cell) for (let wy = top + cell * 1.1; wy < base + 260; wy += cell * 1.35) if (random() < 0.55) form(c, [[wx, wy], [wx + cell * 0.5, wy], [wx + cell * 0.5, wy + cell * 0.75], [wx, wy + cell * 0.75]], random() < 0.35 ? '#ffe9b4' : ['#84609a', '#5f4786', '#3f3276', '#251f58'][row]);
      const trees = Math.max(1, Math.floor(w / (wide * 0.42)));
      for (let k = 0; k < trees; k++) roofTree(c, x + (w * (k + 0.5)) / trees, top + 1, wide * (0.13 + 0.07 * random()));
    }
  });
}, 1);
/** The city in its own frame. label 0..1 */
function cityMorning(c, t, label) {
  c.drawImage(cityArt(), 0, 0, W, TALLCITY);
  const [x, y] = SUNUP;
  halo(c, x, y, 420, '#fff0b8', 0.75, { grain: 0.3 });
  form(c, (q) => q.arc(x, y, 70, 0, 7), '#fff8dc');
  for (let i = 0; i < 6; i++) { const bx = 300 + i * 62 + t * 42 % 900; const by = 470 + 38 * Math.sin(i * 2.1) + 8 * Math.sin(t + i); const f = 8 * Math.sin(t * 9 + i * 1.7); lineOf(c, [[bx - 20, by - 5 - f], [bx - 8, by - 7], [bx, by], [bx + 8, by - 7], [bx + 20, by - 5 - f]], [[4.6, '#5f478c']]); }
  for (let i = 0; i < 3; i++) { const cx = [180, 900, 1560][i] + (t * (6 + i * 2)) % 200; faded(c, 0.7, (q) => form(q, smooth([[cx - 190, 380 + i * 70], [cx - 60, 350 + i * 70], [cx + 80, 362 + i * 70], [cx + 220, 382 + i * 70], [cx + 40, 396 + i * 70]]), '#fff0dc')); }
  if (label > 0) {
    const rise = 24 * (1 - label);
    type(c, 'LATE 2030s', 132, 640 + rise, { size: 190, color: '#fff0cf', a: label });
  }
}
/** Scale of the page when the window fills it */
export const THROUGH = W / WINDOW.w;
export const LEFTSIDE = { x: 620, y: 520, r: 330 };
/** Ages of the eleven candles on the chandelier: the last one, the immune system, is nine years lower */
export const AGES = (i) => (i === 10 ? 57 : 48);
const couchLight = () => memo('e practice light', () => plate(W + 240, H + 240, (x, y) => near(x - 120, y - 120, 1300, 520, 1100, 0.75, 1.1), [[0, '#2c2668', 0.82], [0.35, '#6e477e', 0.82], [0.7, '#c97a70', 0.82], [1, '#f7bd84', 0.8]], { grain: 0.3, seed: 83 }));
/** The practice in the morning. burn(i) 0..1 = flame of arm i */
export function practice(ctx, t, { burn, label = 1 }) {
  const { x, y, w, h } = WINDOW;
  ctx.save();
  ctx.beginPath();
  ctx.rect(x - 4, y - 4, w + 8, h + 8);
  ctx.clip();
  scaled(ctx, x, y, 1 / THROUGH, (c) => cityMorning(c, t, label));
  ctx.restore();
  officeRoom(ctx, 1);
  // the morning comes in through the window and warms the room
  ctx.save();
  ctx.beginPath();
  ctx.rect(-200, -200, W + 400, H + 400);
  ctx.rect(x, y, w, h);
  ctx.clip('evenodd');
  ctx.drawImage(couchLight(), -120, -120);
  form(ctx, [[1090, 834], [1770, 834], [1240, 1120], [260, 1120]], null, fade(1500, 834, 700, 1120, '#ffe2a8', 0.75));
  ctx.restore();
  const lit = Array.from({ length: 11 }, (_, i) => burn(i));
  const all = lit.reduce((sum, one) => sum + one, 0) / 11;
  halo(ctx, LEFTSIDE.x, LEFTSIDE.y - 80, 620, '#ffc25c', 0.55 * all, { grain: 0.35 });
  emptyHook(ctx, 620, 40, 120, 0.02 * Math.sin(t * 1.3));
  chandelier(ctx, LEFTSIDE.x, LEFTSIDE.y, LEFTSIDE.r, { t, ages: AGES, lit: lit, blood: 0.9, bloodLit: 0.6 * all, hang: 0.1, sway: 0.025 * Math.sin(t * 1.3), glow: all });
  body(ctx, (c) => c.roundRect(96, 240, 190, 270, 8), '#fbe8c8', fade(290, 240, 120, 420, '#fffaf0', 0.8), rim((c) => c.roundRect(96, 240, 190, 270, 8), '#8a5a78', 5, 0.7, { fall: 1 }));
  [['E', 82], ['F P', 50], ['T O Z', 34]].forEach(([line, size], i) => type(ctx, line, 191, 330 + i * 64, { size, font: 'sans', weight: 800, color: '#4a3278', align: 'center' }));
  // the couch with its paper sheet
  for (const px of [1130, 1730]) form(ctx, [[px, 880], [px + 22, 880], [px + 22, 1000], [px, 1000]], '#5a4482', fade(px + 24, 0, px, 0, '#ffd9a4', 0.7));
  body(ctx, (c) => c.roundRect(1080, 836, 720, 62, 24), '#7a66b4', fade(1500, 830, 1400, 900, '#ffd8a0', 0.8));
  body(ctx, (c) => c.roundRect(1070, 824, 560, 24, 10), '#f4e4c8', fade(1500, 820, 1200, 850, '#fffaf0', 0.8));
  body(ctx, (c) => c.roundRect(1660, 780, 140, 62, 26), '#f4e4c8', fade(1700, 780, 1760, 850, '#fffaf0', 0.8));
  // you on the couch beneath the window, the doctor beside you
  you(ctx, 1300, 1000, 640, { t, age: 60, yaw: -0.55, sit: 1, nod: 0.45, look: -0.25, arms: 'knee', l: 1, r: 0.55, top: 0.8, shade: 0.55 });
  personT(ctx, 1640, 985, 690, { t, u: 0.42, side: -1, look: DOCTOR, hair: 'bun', nod: 0.35, l: 1, r: 0.6, shade: 0.55 });
}
