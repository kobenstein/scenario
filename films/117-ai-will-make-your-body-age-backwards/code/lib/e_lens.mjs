// Station E: what stands right in front of the lens, dark and out of focus. It goes past faster than the picture behind it and gives it depth.
import { blob, form, prng, sh } from '../../../../bausatz/index.mjs';
import { lens } from './e_camera.mjs';

const NIGHT = '#120f38';
/** Tall grass and two seed heads at the lower edge of the page */
const grass = (seed, lit) => (c) => {
  const random = prng(seed);
  form(c, (q) => blob(q, [[20, 540, 1], [130, 440], [330, 392], [560, 400], [780, 446], [880, 540, 1]]), NIGHT, sh(450, 380, 450, 470, lit, 0.35));
  for (let i = 0; i < 46; i++) {
    const x = 60 + 780 * random();
    const tall = (0.45 + 0.55 * Math.sin((Math.PI * x) / 900)) * (330 + 190 * random());
    const bow = 70 * (random() - 0.35);
    form(c, (q) => { q.moveTo(x - 13, 520); q.quadraticCurveTo(x - 7, 520 - tall * 0.6, x + bow, 520 - tall); q.quadraticCurveTo(x + 12, 520 - tall * 0.5, x + 15, 520); q.closePath(); }, i % 5 ? NIGHT : '#2a1f58', sh(x + 14, 0, x - 10, 0, lit, 0.3));
    if (i % 9 === 0) form(c, (q) => q.ellipse(x + bow, 520 - tall, 13, 34, 0.3, 0, 7), NIGHT, sh(x + bow + 14, 0, x + bow - 10, 0, lit, 0.5));
  }
};
/** Grass in front of us, (x) = left edge of it on the page, up 0..1 = it has come into the picture */
export const grassBefore = (ctx, t, s, x, { up = 1, seed = 5, lit = '#e8a07c', high = 520, wide = 900, times = 2.6 } = {}) => {
  if (up > 0) lens(ctx, t, s, `grass ${seed}`, [x + 10 * Math.sin(t * 0.9 + seed), 1130 - high * up, wide, high], (c) => { c.scale(wide / 900, high / 520); grass(seed, lit)(c); }, { times, blur: 6 });
};
/** A glass with two toothbrushes on the shelf before the mirror */
export const glassBefore = (ctx, t, s) => lens(ctx, t, s, 'glass', [330, 640, 330, 520], (c) => {
  for (const [a, b, tone] of [[120, 62, '#4a5ca8'], [190, 262, '#d9943c']]) {
    form(c, (q) => { q.lineCap = 'round'; q.moveTo(a - 9, 470); q.lineTo(b - 9, 70); q.lineTo(b + 9, 70); q.lineTo(a + 9, 470); q.closePath(); }, tone, sh(b + 12, 0, b - 12, 0, '#ffe0b0', 0.5));
    form(c, (q) => q.roundRect(b - 15, 28, 30, 82, 9), '#efdcd0', sh(b + 16, 0, b - 14, 0, '#fff6e4', 0.7));
  }
  form(c, (q) => { q.moveTo(66, 214); q.lineTo(252, 214); q.lineTo(236, 500); q.lineTo(82, 500); q.closePath(); }, '#3a2a68', sh(256, 0, 150, 0, '#ffbf94', 0.75), sh(60, 0, 130, 0, '#120f38', 0.7));
  form(c, (q) => q.ellipse(159, 214, 93, 15, 0, 0, 7), '#a8789c');
}, { times: 2.8, blur: 6 });
