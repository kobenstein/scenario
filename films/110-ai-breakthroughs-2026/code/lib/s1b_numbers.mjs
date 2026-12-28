// The place numbers of part 1b in the stuff of their place, and its keepsake. Used again in 2.45 and S.02.
//   numbers[24](ctx, x, y, h)            x, y = the middle of the foot, h = height in px, 60 to 700
//   keepsakes.slide(ctx, x, y, h)        the same: the slide with the lens of the telescope's picture stands on (x, y)
// 24 folds in a pillow · 23 light on a slide · 22 air bubbles in a glass · 21 brass digits from the porch
import { art, blob, circlePts, form, limb, prng, sh, type } from '../../../../bausatz/index.mjs';
import { foldedNumber } from './s1b_bed.mjs';
import { slide } from './s1b_hubble.mjs';
import { DIGITS21 } from './s1b_jersey.mjs';

/** Paints a thing once small and once large, then only copies it. draw(c) has its foot at 0, 0 and is 1000 units high, wide = its width */
const copied = (key, wide, draw) => (ctx, x, y, h) => {
  const high = h > 260 ? 720 : 280;
  const picture = art(`1b number ${key} ${high}`, ((wide + 160) * high) / 1000, (1160 * high) / 1000, (c) => {
    c.scale(high / 1000, high / 1000);
    c.translate((wide + 160) / 2, 1080);
    draw(c);
  }, 1.1);
  const k = h / 1000;
  ctx.drawImage(picture, x - ((wide + 160) / 2) * k, y - 1080 * k, (wide + 160) * k, 1160 * k);
};
const pillow = (c) => {
  const shape = (q) => blob(q, [[-690, -20], [-740, -480], [-700, -960], [-300, -985], [300, -975], [700, -960], [735, -500], [690, -25], [280, -6], [-300, -4]]);
  c.save(); c.translate(26, 34); form(c, shape, 'rgba(24,20,70,0.4)'); c.restore();
  form(c, shape, '#b9b4ec', sh(-740, -1000, 200, -300, '#ffffff', 0.8), sh(760, 60, 200, -420, '#5a52a4', 0.65));
  for (const [a, b] of [[[-700, -950], [-540, -800]], [[700, -950], [560, -790]], [[-690, -30], [-560, -170]], [[690, -30], [560, -180]]]) form(c, limb([a, b], [10, 2], 8), '#7f78c4');
  c.save(); c.beginPath(); shape(c); c.clip(); c.translate(26, -500); c.scale(2.62, 2.62); foldedNumber(c, 1); c.restore();
};
const framed = (c) => { slide(c, 0, -500, 1000, 7, { big: true }); type(c, '23', 0, -262, { size: 690, align: 'center', color: '#fff6dc' }); };
const bubbles = (c) => {
  type(c, '22', 0, -10, { size: 1390, align: 'center', color: '#7fc4d8', a: 0.55 }); // foam between them, so that it can be read when it is small
  const probe = art('1b probe 22', 240, 200, (q) => type(q, '22', 120, 190, { size: 264, align: 'center', color: '#ffffff' }), 1);
  const data = probe.getContext('2d').getImageData(0, 0, probe.width, probe.height);
  const zoom = probe.width / 240;
  const random = prng(2222);
  const list = [];
  for (let i = 0; i < 9000 && list.length < 240; i++) {
    const [px, py] = [240 * random(), 200 * random()];
    if (data.data[(Math.floor(py * zoom) * probe.width + Math.floor(px * zoom)) * 4 + 3] < 128) continue;
    const [x, y, r] = [(px - 120) * 5.26, (py - 190) * 5.26, 12 + 26 * random() ** 2];
    if (list.some(([a, b, s]) => Math.hypot(a - x, b - y) < 0.86 * (r + s))) continue;
    list.push([x, y, r]);
  }
  for (const [x, y, r] of list) {
    form(c, circlePts(x, y, r, 24), '#2f86a6', sh(x + r, y + r, x - r * 0.4, y - r * 0.4, '#e6fbff', 0.8));
    form(c, circlePts(x - r * 0.36, y - r * 0.4, r * 0.24, 12), '#ffffff');
  }
};
const brass = (c) => DIGITS21(c, 1400);

export const numbers = {
  24: copied(24, 1500, pillow),
  23: copied(23, 1020, framed),
  22: copied(22, 1240, bubbles),
  21: copied(21, 1200, brass),
};
export const keepsakes = {
  /** One of the slides, on its edge */
  slide: copied('slide', 1020, (c) => slide(c, 0, -500, 1000, 2, { big: true })),
};
