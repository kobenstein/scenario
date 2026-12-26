// A new world that spreads like light from a thing that stays: from the rim of the machine, from a bulb. The old world stands until the new one has reached it.
import { canvas, H, memo, W } from '../../../../bausatz/index.mjs';

const MORE = 60; // px on every side, for pictures that are drawn a little beyond their edge

/** Paints picture(c) into ctx, but only as strongly as the gradient of mask(c) says: black = there, transparent = not yet. name = the sheet it is drawn on, one for every passage */
export function lightOver(ctx, name, picture, mask) {
  const [sheet, c] = memo(`sheet for ${name}`, () => canvas(W + 2 * MORE, H + 2 * MORE));
  c.reset();
  c.translate(MORE, MORE);
  c.save();
  picture(c);
  c.restore();
  c.globalCompositeOperation = 'destination-in';
  c.fillStyle = mask(c);
  c.fillRect(-MORE, -MORE, W + 2 * MORE, H + 2 * MORE);
  ctx.drawImage(sheet, -MORE, -MORE);
}

/** A ring of light round (x, y): all there between the radii `inner` and `outer`, and `soft` px further on both sides it has gone. inner = 0: a whole disc */
export const ringOfLight = (x, y, inner, outer, soft) => (c) => {
  const [from, to] = [Math.max(0, inner - soft), outer + soft];
  const mask = c.createRadialGradient(x, y, 0, x, y, to);
  const stop = (r, a) => mask.addColorStop(Math.min(1, Math.max(0, r / to)), `rgba(0,0,0,${a})`);
  if (inner > 0) for (const [share, a] of [[0, 0], [0.25, 0.1], [0.5, 0.5], [0.75, 0.9], [1, 1]]) stop(from + (inner - from) * share, a);
  else stop(0, 1);
  for (const [share, a] of [[0, 1], [0.25, 0.9], [0.5, 0.5], [0.75, 0.1], [1, 0]]) stop(outer + soft * share, a);
  return mask;
};
