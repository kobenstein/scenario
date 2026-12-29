// A painted relief: a surface given as heights, lit by one lamp that grazes over it. That is how folds, muscles, skin fields and hills get their light, still as flat grain.
import { clamp, memo, plate, unit } from '../../../../../bausatz/index.mjs';

const SHARPNESS = [0.25, 0.4, 0.6, 0.85, 1.2, 1.7];
/** The painted size that fits the present scale, so the grain stays 1:1 on the screen without a new picture for every zoom step */
export const sharpness = (most = 1.7) => Math.min(most, SHARPNESS.find((step) => step >= unit() * 0.92) ?? SHARPNESS.at(-1));

/** A smooth bump: 1 in the middle, 0 at the rim of the ellipse */
export const bump = (x, y, cx, cy, rx, ry, rot = 0) => {
  const dx = x - cx;
  const dy = y - cy;
  const cos = Math.cos(rot);
  const sin = Math.sin(rot);
  const d = ((dx * cos + dy * sin) / rx) ** 2 + ((dy * cos - dx * sin) / ry) ** 2;
  return d >= 1 ? 0 : (1 - d) ** 1.5;
};
/** A ridge (or groove) along a line from a to b, `wide` to each side, thinning out at the ends */
export const ridge = (x, y, [ax, ay], [bx, by], wide, sag = 0) => {
  const dx = bx - ax;
  const dy = by - ay;
  const along = ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy);
  if (along < -0.12 || along > 1.12) return 0;
  const u = clamp(along);
  const off = ((x - ax) * dy - (y - ay) * dx) / Math.hypot(dx, dy) + sag * 4 * u * (1 - u);
  const across = 1 - (off / wide) ** 2;
  return across <= 0 ? 0 : across ** 1.5 * clamp((along + 0.12) / 0.3) * clamp((1.12 - along) / 0.3);
};

/**
 * relief(ctx, key, box, height, lamp, stops, options): paints the light that `lamp` throws on the surface, only the light: where none falls the picture is clear.
 * box = [x, y, width, height] in drawing units · height(x, y) in the same units, up is towards us · lamp = { x, y, z, reach, wrap } with z in units above the surface 0
 * stops = [[brightness, '#hex', alpha], …] · alpha of the whole layer · tone(value, x, y) = last change to the brightness · soft = px at the rim of the box over which the light runs out
 */
export function relief(ctx, key, [left, top, width, high], height, lamp, stops, { alpha = 1, grain = 0.34, seed = 0, tone = null, soft = 90, most = 1.7 } = {}) {
  if (alpha <= 0.004) return;
  const density = sharpness(most);
  const picture = memo(`relief ${key} ${density}`, () => plate(width * density, high * density, (px, py) => {
    const x = left + px / density;
    const y = top + py / density;
    const e = 3;
    const level = height(x, y);
    const nx = (height(x - e, y) - height(x + e, y)) / (2 * e);
    const ny = (height(x, y - e) - height(x, y + e)) / (2 * e);
    const lx = lamp.x - x;
    const ly = lamp.y - y;
    const lz = lamp.z - level;
    const far = Math.hypot(lx, ly, lz) || 1;
    const facing = ((nx * lx + ny * ly + lz) / far + (lamp.wrap ?? 0)) / (Math.hypot(nx, ny, 1) * (1 + (lamp.wrap ?? 0)));
    const rim = soft ? clamp(Math.min(x - left, left + width - x, y - top, top + high - y) / soft) : 1;
    const value = (rim * Math.max(0, facing)) / (1 + (far / (lamp.reach ?? 300)) ** 2);
    return tone ? tone(value, x, y) : value;
  }, stops, { grain, step: Math.max(2, Math.round(5 * Math.min(1, density))), seed }));
  ctx.save();
  ctx.globalAlpha *= clamp(alpha);
  ctx.drawImage(picture, left, top, width, high);
  ctx.restore();
}
