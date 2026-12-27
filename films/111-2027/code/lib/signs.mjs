// Numbers and measures that are drawn into a picture.
import { form, rgba, type, widthOf } from '../../../../bausatz/index.mjs';

/**
 * A number that rolls like a mileage counter. value may lie between two whole numbers. (x, y) = left end of the base line.
 * All other options go to type(). Returns nothing, the counter is as wide as its widest number.
 */
export function rolling(ctx, value, x, y, { size = 200, ...style } = {}) {
  const below = Math.floor(value + 1e-6);
  const share = Math.max(0, value - below);
  if (share < 1e-3) return type(ctx, String(below), x, y, { size, ...style });
  const wide = Math.max(widthOf(ctx, String(below), { size, ...style }), widthOf(ctx, String(below + 1), { size, ...style }));
  ctx.save();
  ctx.beginPath();
  ctx.rect(x - wide * 1.1, y - size * 0.78, wide * 2.2, size * 0.84);
  ctx.clip();
  type(ctx, String(below), x, y - share * size * 0.86, { size, ...style });
  type(ctx, String(below + 1), x, y + (1 - share) * size * 0.86, { size, ...style });
  ctx.restore();
}

/** A measure like on a drawing: a thin line from y0 to y1 with an end stroke on both sides and a small one at every y in `ticks` */
export function measure(ctx, x, y0, y1, { ticks = [], colour = '#8fe6ff', wide = 3, stroke = 26, a = 1 } = {}) {
  if (Math.abs(y1 - y0) < 1 || a <= 0) return;
  const [top, bottom] = [Math.min(y0, y1), Math.max(y0, y1)];
  form(ctx, (c) => {
    c.rect(x - wide / 2, top, wide, bottom - top);
    c.rect(x - stroke / 2, top - wide / 2, stroke, wide);
    c.rect(x - stroke / 2, bottom - wide / 2, stroke, wide);
    for (const y of ticks) if (y > top + 4 && y < bottom - 4) c.rect(x - stroke * 0.28, y - wide / 2, stroke * 0.56, wide);
  }, rgba(colour, a));
}
