// Station B, 2.19 to 2.22: a hill in the morning. First it lies behind an arch, then it is the whole picture: people, and on the back of each a small chandelier.
import { art, blob, clamp, dress, form, halo, lin, mix, osc, P, personF, personS, prng, s2, STRIDE, type, W } from '../../../../bausatz/index.mjs';
import { faded, ground, near, TAU } from './b_kit.mjs';
import { you } from './signs.mjs';

const ABOVE = 520; // px of sky above the page that are painted too, for the arch
const slope = (x) => 930 - 0.3 * (x - 100) - 0.00004 * (x - 100) ** 2; // the way up
const crest = (x) => 640 - 250 * s2(clamp((x + 100) / 2100)) - 26 * Math.sin(x / 210);
const poly = (f, from = -140, to = W + 140, step = 40) => Array.from({ length: Math.round((to - from) / step) + 1 }, (_, i) => [from + i * step, f(from + i * step)]);
const COATS = [['#4a3f96', '#e8a878', '#2a2260'], ['#8a4a7c', '#f0b088', '#4c2658'], ['#2c6a90', '#e8b890', '#163e62'], ['#6a50a8', '#f0b088', '#38286c'], ['#9a5f80', '#ffc89a', '#5a3258']];

/** The frame with five little candles that everyone carries, (x, y) = its foot between the shoulders, w = width. level 0..1 = how tall the wax still is */
export function pack(ctx, x, y, w, { t = 0, level = 0.5, seed = 0, live = true } = {}) {
  const step = Math.round(level * 10);
  ctx.drawImage(art(`b pack ${step}`, 120, 130, (c) => {
    c.translate(60, 122);
    form(c, [[-3, 2], [-2, -56], [2, -56], [3, 2]], '#8a5a36');
    form(c, (q) => { q.ellipse(0, -58, 48, 13, 0, 0, 7); q.ellipse(0, -58, 42, 8, 0, 7, 0, true); }, '#d99a4a');
    for (const [i, a] of [3.5, 5.9, 0.25, 1.57, 2.9].entries()) {
      const [px, py] = [46 * Math.cos(a), -58 + 11 * Math.sin(a)];
      const tall = 5 + step * 2.9;
      form(c, (q) => q.roundRect(px - 5, py - tall, 10, tall + 2, 3), i < 2 ? '#e0b87a' : '#fff0c8');
      form(c, [[px, py - tall - 17], [px + 5, py - tall - 6], [px, py - tall], [px - 5, py - tall - 6]], P.g1);
    }
  }, 2), x - w / 2, y - (w * 122) / 120, w, (w * 130) / 120);
  if (live) halo(ctx, x, y - w * 0.62 - level * w * 0.25, w * 0.95, P.amber, 0.5 + 0.35 * level + 0.05 * Math.sin(t * 7 + seed), { grain: 0.3 });
}
/** People seen from behind, for the crowd */
const back = (i) => art(`b hill back ${i}`, 90, 200, (c) => personF(c, 45, 196, 184, { look: dress(COATS[i % 5], ['tan', 'light', 'brown'][i % 3], { hair: ['#241a48', '#5a3a5c', '#cdd5ef'][i % 3] }), back: true, hair: i % 2 ? 'bob' : 'short', arms: 'down', l: 0.9, r: 0.2 }));
const CROWD = (() => {
  const random = prng(12);
  const all = [];
  for (let row = 0; row < 13; row++) {
    const v = row / 12;
    const size = mix(20, 126, v ** 1.5);
    const n = Math.round(1900 / (size * 0.92));
    for (let i = 0; i < n; i++) {
      const x = -60 + ((i + (row % 2) / 2 + (random() - 0.5) * 0.5) / n) * 2040;
      const y = mix(crest(x) + 8, slope(x) - 66, v ** 1.25);
      if (random() < 0.86) all.push({ x, y, size, kind: Math.floor(random() * 15), level: 0.18 + random() * 0.2, come: 0.12 + 0.8 * (1 - v) + random() * 0.1, seed: random() * 9 });
    }
  }
  return all.sort((a, b) => a.y - b.y);
})();

/** people 0..1 = how many of the crowd have come up · fit 0..1 = the flames of the movers and the eaters stand high · run = seconds since the runners came · table 0..1 = they eat · climb = your steps so far · label, small 0..1 = the two lines of type */
export function hill(ctx, t, { people = 0, fit = 0, run = 0, table = 0, climb = 0, label = 0, small = 0 }) {
  ground(ctx, 'b hill sky', (x, y) => clamp(0.3 + 0.5 * clamp(y / 620) + 0.5 * near(x, y, 430, 560, 560, 0.7)), [[0, '#2c3f92'], [0.35, '#5f64ac'], [0.62, '#d9928f'], [0.82, '#f8c987'], [1, '#fff0c0']], { grain: 0.22 });
  form(ctx, (c) => c.rect(-140, -ABOVE, W + 280, ABOVE - 118), '#1f3080', (c) => { // the sky goes on, for the arch
    const g = c.createLinearGradient(0, -118, 0, -ABOVE);
    g.addColorStop(0, '#585fa8');
    g.addColorStop(1, '#585fa800');
    c.fillStyle = g;
    c.fillRect(-140, -ABOVE, W + 280, ABOVE - 118);
  });
  halo(ctx, 430, 560, 700, '#ffd894', 0.75, { grain: 0.3 });
  form(ctx, (c) => c.arc(430, 556, 74, 0, 7), '#fff6d4');
  ctx.drawImage(art('b hill ground', W + 280, 1140, (c) => {
    c.translate(140, 0);
    const hills = (f, tone, light, deep) => form(c, (q) => { blob(q, poly(f), { close: false, k: 0.5 }); q.lineTo(W + 140, 1140); q.lineTo(-140, 1140); q.closePath(); }, tone, ...light, ...(deep ? [] : []));
    const lightFrom = (y0, y1, colour, a) => (q) => { const g = q.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, colour); g.addColorStop(1, `${colour}00`); q.globalAlpha *= a; q.fillStyle = g; q.fillRect(-140, 0, W + 280, 1140); };
    hills((x) => 590 - 90 * Math.sin(x / 420 + 1) - 34 * Math.sin(x / 170), '#8a7fb4', [lightFrom(480, 680, '#f6bfa0', 0.8)]);
    hills((x) => 650 - 110 * Math.sin(x / 600 + 2.6), '#64709f', [lightFrom(560, 760, '#e8a894', 0.7)]);
    hills(crest, '#3f8078', [lightFrom(380, 900, '#e9c37c', 0.75)]);
    const random = prng(3);
    for (let i = 0; i < 9; i++) { // folds, like wide steps
      const v = (i + 1) / 10;
      const line = poly((x) => mix(crest(x), slope(x) - 40, v) + 9 * Math.sin(x / 130 + i * 2), -140, W + 140, 60);
      form(c, [...line, ...line.toReversed().map(([x, y]) => [x, y + 6 + 26 * v])], i % 2 ? 'rgba(255,226,150,.2)' : 'rgba(24,70,84,.2)');
    }
    hills((x) => slope(x) + 24, '#2f6f70', [lightFrom(560, 1000, '#cdbb72', 0.62)]);
    // the way: stone steps
    for (let x = 60; x < 1960; x += 58) {
      const y = slope(x);
      form(c, [[x - 6, y - 4], [x + 60, y - 4], [x + 52, y + 13], [x - 16, y + 13]], '#f3d5a0');
      form(c, [[x - 16, y + 13], [x + 52, y + 13], [x + 52, y + 33], [x - 16, y + 33]], '#8a7a7c');
    }
    for (let i = 0; i < 420; i++) { // grass
      const x = random() * 2100 - 90;
      const y = slope(x) + 60 + random() ** 0.7 * 480;
      const h = 12 + ((y - 500) / 600) * 30;
      form(c, [[x, y], [x + 4, y], [x + 3 + 8 * (random() - 0.3), y - h]], ['#7fae74', '#1f5560', '#d9c37a'][Math.floor(random() * 3)]);
    }
  }), -140, 0, W + 280, 1140);

  for (const p of CROWD) {
    const u = s2(lin(p.come - 0.12, p.come, people));
    if (u <= 0) continue;
    const y = p.y + (1 - u) * p.size * 1.35 + 0.012 * p.size * osc(t, 1, p.seed);
    if (u < 1) { // they come up over a fold of the hill, never out of thin air
      ctx.save();
      ctx.beginPath();
      ctx.rect(p.x - p.size, p.y - 2 * p.size, 2 * p.size, 2 * p.size);
      ctx.clip();
    }
    ctx.drawImage(back(p.kind), p.x - p.size * 0.225, y - p.size, p.size * 0.45, p.size);
    pack(ctx, p.x, y - p.size * 0.7, p.size * 0.52, { t, level: p.level, seed: p.seed, live: p.size > 60 && u > 0.2 });
    if (u < 1) ctx.restore();
  }
  if (label > 0) faded(ctx, label, (c) => {
    type(c, '40,000+ PEOPLE', 96, 196 - 14 * (1 - label), { size: 124, color: '#fff8e0' });
    if (small > 0) type(c, 'AGING CELL 2025', 102, 256, { size: 28, font: 'sans', weight: 700, sp: 5, color: '#2a2064', a: small });
  });
  // the ones who run up
  const movers = [[-330, 'plum', 'brown', 'bun'], [-60, 'indigo', 'light', 'short'], [230, 'plum', 'tan', 'pony']];
  if (run > 0) movers.forEach(([from, coat, skin, hair], i) => {
    const x = from + run * 235;
    const y = slope(x) + 6;
    const h = 236;
    const hop = Math.abs(Math.sin((run * 235) / (0.6 * h) * Math.PI)) * 9;
    pack(ctx, x - 22, y - hop - h * 0.66, 96, { t, level: mix(0.35, 1, fit), seed: i });
    personS(ctx, x, y - hop, h, { t, look: dress(coat, skin, { hair: ['#2a1a40', '#6a3a3c', '#241a48'][i] }), hair, ph: x / (STRIDE * h * 1.25), amp: 1.15, short: 1, arms: 'carry', lean: 0.14, l: 1, r: 0.3 });
  });
  if (climb !== null) { // you
    const x = 700 + climb * 118;
    const y = slope(x) + 6;
    pack(ctx, x - 24, y - 150, 92, { t, level: mix(0.45, 0.9, fit), seed: 5 });
    you(ctx, x, y, 236, { t, age: 60, yaw: 1, ph: x / (STRIDE * 236), amp: 0.8, stoop: 0.25, lean: 0.06, l: 1, r: 0.2, top: 0.5 });
  }
  longTable(ctx, t, table, fit);
}
function longTable(ctx, t, come, fit) {
  const y0 = 884;
  form(ctx, (c) => c.ellipse(1440, y0 + 8, 500, 30, 0, 0, 7), 'rgba(16,48,64,.45)');
  [[1100, 'plum', 'light', 'bun'], [1262, 'indigo', 'brown', 'short'], [1428, 'slate', 'tan', 'bob'], [1600, 'plum', 'tan', 'short'], [1762, 'indigo', 'light', 'long']].forEach(([x, coat, skin, hair], i) => {
    const eats = come * clamp(1.6 * Math.sin(t * 2 + i * 1.7));
    pack(ctx, x, y0 - 236, 104, { t, level: mix(0.35, 1, fit), seed: i + 3 });
    personF(ctx, x, y0 + 90, 340, { t: t + i, look: dress(coat, skin, { hair: ['#cdd5ef', '#1d1238', '#6a3a3c', '#241a48', '#8a4a34'][i] }), hair, arms: 'hold', raise: 0.25 + 0.75 * eats, turn: [0.5, -0.4, 0.5, -0.5, -0.4][i], nod: 0.15 * eats, l: 1, r: 0.2 });
  });
  form(ctx, [[990, y0 - 108], [1880, y0 - 108], [1920, y0 - 68], [952, y0 - 68]], '#fff0cf');
  form(ctx, [[952, y0 - 68], [1920, y0 - 68], [1912, y0 - 14], [962, y0 - 14]], '#e2b98a');
  for (let i = 0; i < 9; i++) form(ctx, [[975 + i * 108, y0 - 68], [1000 + i * 108, y0 - 68], [996 + i * 108, y0 - 14], [980 + i * 108, y0 - 14]], 'rgba(140,80,90,.28)');
  for (const x of [1010, 1850]) form(ctx, (c) => c.rect(x, y0 - 14, 14, 24), '#6a4058');
  const random = prng(8);
  for (let i = 0; i < 8; i++) { // bowls full of greens and fruit
    const x = 1030 + i * 112;
    for (let k = 0; k < 6; k++) form(ctx, (c) => c.arc(x + (random() - 0.5) * 48, y0 - 104 - random() * 13, 9 + random() * 6, 0, TAU), ['#4f9a6c', '#e59a3c', '#7bbd7a', '#8a4a86', '#f3c95c'][Math.floor(random() * 5)]);
    form(ctx, (c) => { c.ellipse(x, y0 - 98, 36, 22, 0, 0, Math.PI); c.closePath(); }, i % 2 ? '#3f6f96' : '#7a5a9a');
  }
}
