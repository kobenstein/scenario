// S.07 and S.08: your two open hands as a bowl. First you sit in them, tiny. After the cut your mirror lies in the same bowl, and a river presses its banks behind it.
import { blob, form, halo, mix, prng, s2, soft, spline, W } from '../../../../bausatz/index.mjs';
import { blot, cloud, dusk, hills, lineOf, on, page, shot } from './f_kit.mjs';
import { palms } from './f_hold.mjs';
import { body, fade, mirror, rim, you } from './signs.mjs';

/** The bowl of both pictures: the same middle and the same width, so that the hard cut lands on it */
export const BOWL = [960, 520, 900];
const bowl = (ctx, t, light = {}) => palms(ctx, BOWL[0], BOWL[1] - 30, BOWL[2], { t, close: 0.36, l: 0.55, r: 0.9, top: 0.6, shade: 0.7, ...light });
const mist = () => soft('f morning mist', W + 400, 420, (c) => { const random = prng(77); for (let i = 0; i < 26; i++) form(c, (q) => q.ellipse(random() * (W + 400), 210 + 110 * random(), 180 + 220 * random(), 24 + 30 * random(), 0, 0, 7), i % 2 ? '#e8b8b0' : '#b89ac8'); }, 40);

/** near = 1 close to the fingers … 0 the whole of it */
export function handsInLight(ctx, t, { near, rise = 0 }) {
  const cam = on(mix(960, 1010, near), mix(540, 340, near), 1 + 0.95 * near, mix(960, 960, near), 540);
  shot(ctx, on(960, 620, 1 + 0.32 * near, 960, 620 + 40 * near), (c) => { // the land is far away, it hardly grows
    page(c, 'palms dawn', (q) => {
      dusk(q, 1220, 560, 900, [[0, '#2a2566'], [0.28, '#5a4490'], [0.52, '#b0738f'], [0.76, '#f2ab86'], [1, '#fff0c0']], { flat: 0.68, base: 0.06 });
      for (const [x, y, w, seed] of [[330, 250, 420, 1], [1560, 190, 520, 3], [760, 150, 260, 5], [120, 520, 380, 4]]) cloud(q, x, y, w, { base: '#d798a4', lit: '#ffe6c0', dark: '#7a5a9c', side: x < 1220 ? 1 : -1, seed });
      hills(q, [[720, 690, 706, '#8a6a9e', '#ffcf9c'], [800, 770, 760, '#6a5290', '#f0b094'], [880, 860, 850, '#4a3c7c', '#c98a90']], [1220, 600]);
      const random = prng(78);
      for (let i = 0; i < 46; i++) { const [x, y] = [random() * W, 800 + 200 * random()]; const h = 9 + 12 * random(); form(q, [[x - h * 0.3, y], [x, y - h * 1.6], [x + h * 0.3, y]], '#33296a'); }
    });
    halo(c, 1220, 590, 420, '#ffe2a0', 0.7, { grain: 0.4 });
  });
  shot(ctx, cam, (c) => {
    c.translate(0, 660 * rise);
    bowl(c, t);
    if (near < 0.98) { // you, sitting where the two palms meet
      const [x, y] = [1108, 664];
      blot(c, x - 8, y + 2, 46, 9, '#4a2434', 0.75);
      you(c, x, y, 138, { t, yaw: -0.55, age: 60, sit: 1, stoop: 0.12, look: -0.5, nod: 0.3, arms: 'knee', l: 0.4, r: 1, top: 1, shade: 0.5 });
    }
  });
  ctx.save();
  ctx.globalAlpha *= 0.62 * (1 - near) * (1 - rise);
  ctx.drawImage(mist(), -200 + 26 * Math.sin(t * 0.3), 800, W + 400, 380);
  ctx.restore();
}

// ── S.08 ──
/** The two banks of the river in the shadow, from the head down into both shoulders. push = px they are pressed apart */
export function banks(push = 0) {
  const middle = [[1010, -80], [980, 90], [1060, 240], [930, 420], [1010, 640], [890, 860], [960, 1180]];
  const wide = [92, 104, 118, 128, 150, 176, 210];
  const side = (s) => spline(middle.map(([x, y], i) => [x + s * (wide[i] + push * (0.6 + 0.4 * Math.sin(i * 1.9))), y]), 90);
  return [side(-1), side(1)];
}
/** What the mirror shows: you from the front. fog 0..1 = it mists over, only the collar stays clear */
function reflection(t, fog) {
  return (c, w, h) => {
    you(c, 0, h * 1.72, h * 2.12, { t, yaw: 0, age: 60, arms: 'down', l: 0.5, r: 1, top: 0.6, shade: 0.55 });
    if (fog <= 0) return;
    const veil = soft('f mirror fog', 700, 900, (q) => { const random = prng(80); q.fillStyle = '#c9b2cc'; q.fillRect(0, 0, 700, 900); for (let i = 0; i < 34; i++) form(q, (p) => p.ellipse(random() * 700, random() * 900, 60 + 90 * random(), 40 + 60 * random(), 0, 0, 7), ['#e2cdd8', '#ad97c0', '#d6bccc'][i % 3]); }, 30);
    c.save();
    c.beginPath();
    c.rect(-w, -h, 2 * w, 2 * h);
    c.ellipse(0, h * 0.3, w * 0.4 * mix(1.9, 1, s2(fog)), h * 0.13 * mix(2.6, 1, s2(fog)), 0, 0, 7); // the collar
    c.clip('evenodd');
    c.globalAlpha *= 0.95 * s2(fog);
    c.drawImage(veil, -w * 0.62, -h * 0.62, w * 1.24, h * 1.24);
    c.restore();
  };
}
/** Where the shadow stands: it moves out from behind the hands when they sink. away 0..1 */
export const shadowAt = (away) => [300 * away, 190 * away];
/** fog 0..1 · away 0..1 = the hands sink to the left and give way to the shadow · river 0..1 = the shadow behind you fills · beat = the pulse 0..1 · shade 0..1 = the shadow is seen */
export function mirrorInHands(ctx, t, { fog, river, beat, shade, away = 0 }) {
  page(ctx, 'mirror dusk', (c) => dusk(c, 980, 430, 1050, [[0, '#1d1a4e'], [0.3, '#453274'], [0.58, '#8f5a88'], [0.82, '#e09a84'], [1, '#ffd9a0']], { flat: 0.8, base: 0.06 }));
  // the huge shadow of a head and shoulders behind the hands
  ctx.save();
  ctx.translate(...shadowAt(away));
  ctx.save();
  ctx.globalAlpha *= shade;
  const giant = (c) => blob(c, [[960, -190], [1230, -90], [1290, 130], [1200, 330], [1180, 400], [1560, 520], [1830, 760], [1900, 1300, 1], [20, 1300, 1], [90, 760], [360, 520], [740, 400], [720, 330], [630, 130], [690, -90]]);
  body(ctx, giant, '#2d2362', rim(giant, '#6a4584', 60, 0.6), fade(960, 1200, 960, 300, '#191546', 0.7));
  ctx.restore();
  if (river > 0) riverIn(ctx, t, river, beat);
  ctx.restore();
  shot(ctx, on(960, 520, 1 - 0.36 * away, 960 - 480 * away, 520 + 250 * away), (c) => inHands(c, t, fog));
}
function inHands(ctx, t, fog) {
  halo(ctx, 960, 560, 620, '#e8a05a', 0.45, { grain: 0.4 });
  bowl(ctx, t);
  blot(ctx, 990, 640, 380, 300, '#3a1c34', 0.5);
  mirror(ctx, 960, 478, 560, { t, inside: reflection(t, fog), lit: 1, glow: 0.7, shine: 0.5, rot: 0.03 });
}
/** The amber river, it presses against its banks with every beat */
export function riverIn(ctx, t, share, beat) {
  const [left, right] = banks(34 * beat);
  const shape = (cut) => { const n = Math.max(2, Math.ceil(cut * left.length)); return [...left.slice(0, n), ...right.slice(0, n).reverse()]; };
  const water = shape(share);
  halo(ctx, 960, 420, 760, '#c86a2c', (0.35 + 0.3 * beat) * share, { flat: 1.3, grain: 0.4 });
  body(ctx, water, '#c8702c', fade(1160, 200, 900, 520, '#ffcf7a', 0.75), rim(water, '#7a3440', 26, 0.7));
  ctx.save();
  ctx.beginPath();
  water.forEach((p) => ctx.lineTo(...p));
  ctx.clip();
  for (let i = 0; i < 9; i++) { // currents
    const k = (i + 0.5) / 9;
    const line = left.map(([x, y], n) => [mix(x, right[n][0], k) + 9 * Math.sin(n * 0.32 - t * 6 + i * 2), y]);
    lineOf(ctx, line, [[i % 2 ? 9 : 5, i % 3 ? '#ffd98a' : '#8f4636', 0.55]]);
  }
  ctx.restore();
  const n = Math.max(2, Math.ceil(share * left.length));
  for (const bank of [left, right]) lineOf(ctx, bank.slice(0, n), [[17 + 7 * beat, '#4a2450'], [9, '#ffe0a0']]);
}
