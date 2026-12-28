// The numbers of places 12 and 11 in the stuff of their place, as numbers[12](ctx, x, y, h): x = middle, y = foot, h = height in px, readable from 60 to 700.
import { form, scaled, sh, type } from '../../../../bausatz/index.mjs';

/** 12: pressed into a plate of the hospital ceiling, lit by the lamp beside it */
function twelve(ctx, x, y, h) {
  scaled(ctx, x, y, h / 100, (c) => {
    form(c, [[-66, -112], [66, -112], [66, 12], [-66, 12]], '#6761a2', sh(-70, -116, 30, -20, '#cbc7e4', 0.8), sh(70, 20, -20, -40, '#3a3672', 0.7));
    type(c, '12', -1, 1.4, { size: 134, align: 'center', color: '#1a173e' });
    type(c, '12', 0, 0, { size: 134, align: 'center', color: '#f7efdf' });
  });
}
/** 11: the two wet tracks of her chair on a dark floor. Each begins with the little hook where she turned in */
function eleven(ctx, x, y, h) {
  scaled(ctx, x, y, h / 100, (c) => {
    for (const side of [-1, 1]) {
      const at = side * 22;
      form(c, [[at - 6, 0], [at - 6, -80], [at - 19, -72], [at - 21, -80], [at - 2, -100], [at + 6, -100], [at + 6, 0]], '#8fb7c8', sh(at - 8, -100, at + 6, -20, '#eefcff', 0.8), sh(0, 6, 0, -40, '#3b6a80', 0.6));
    }
  });
}
export const numbers = { 12: twelve, 11: eleven };
