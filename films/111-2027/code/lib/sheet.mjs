// A sheet of its own for a part of the picture: what is on it can be tinted or lit without touching what lies behind it.
import { canvas, memo } from '../../../../bausatz/index.mjs';

/** Draws `draw` on a transparent sheet with the pixels of ctx, then lays the sheet down. key = one sheet per use, it is wiped every time */
export function onSheet(ctx, key, draw) {
  const { width, height } = ctx.canvas;
  const [sheet, c] = memo(`sheet ${key} ${width}x${height}`, () => canvas(width, height));
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.clearRect(0, 0, width, height);
  c.save();
  c.setTransform(ctx.getTransform());
  draw(c);
  c.restore();
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.drawImage(sheet, 0, 0);
  ctx.restore();
}

/** Lays a colour over everything that is already on the sheet */
export function tint(c, colour, alpha) {
  if (alpha <= 0) return;
  c.save();
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.globalCompositeOperation = 'source-atop';
  c.globalAlpha = alpha;
  c.fillStyle = colour;
  c.fillRect(0, 0, c.canvas.width, c.canvas.height);
  c.restore();
}
