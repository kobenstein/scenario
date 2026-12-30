// The ways between the pictures of chapter 2.
import { clamp, H, lin, mix, q4, s2, trace, W, withUnit } from '../../../../bausatz/index.mjs';

const boxOf = (points) => { const [xs, ys] = [points.map(([x]) => x), points.map(([, y]) => y)]; return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]; };
/** Draws a whole picture so that its point `at` stands at `to`, `size` times as large */
export const moved = (ctx, size, at, to, draw) => withUnit(clamp(size, 0.25, 1.6), () => {
  ctx.save();
  ctx.translate(...to);
  ctx.scale(size, size);
  ctx.translate(-at[0], -at[1]);
  draw(ctx);
  ctx.restore();
});
/** Does the convex outline hold all four corners of the screen? */
const covers = (points) => [[0, 0], [W, 0], [W, H], [0, H]].every(([x, y]) => {
  const sides = points.map(([ax, ay], i) => { const [bx, by] = points[(i + 1) % points.length]; return (bx - ax) * (y - ay) - (by - ay) * (x - ax); });
  return sides.every((side) => side >= 0) || sides.every((side) => side <= 0);
});
const grown = (points, [cx, cy], size, [tx, ty]) => points.map(([x, y]) => [tx + (x - cx) * size, ty + (y - cy) * size]);

/**
 * Through an opening of the old picture: the camera flies at `shape` (convex outline, or fn(t, s) that returns it) until it is past its rim. The new picture stands behind it all the time, so no frame of it is ever seen.
 * fade = share of the way in which the new picture appears in the opening · from = how much larger it is at the beginning · meet = [x, y]: this point of the new picture stands in the middle of the opening when it begins · rim(ctx, outline, share)
 */
export const through = (shape, { lead = 0.5, dur = 1.15, fade = [0.02, 0.3], from = 1.22, meet = null, rim = null, ease = q4 } = {}) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t, s) { fly(ctx, ease(u), before, after, typeof shape === 'function' ? shape(t, s) : shape, { fade, from, meet, rim }); },
});
/** The other way round: the old picture shrinks into an opening of the new one */
export const outOf = (shape, { lead = 0.5, dur = 1.15, fade = [0.02, 0.3], from = 1.22, meet = null, rim = null, ease = q4 } = {}) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t, s) { fly(ctx, 1 - ease(u), after, before, typeof shape === 'function' ? shape(t, s) : shape, { fade, from, meet, rim }); },
});
function fly(ctx, share, outer, inner, outline, { fade, from, meet, rim }) {
  if (share <= 0) return outer(ctx);
  if (share >= 1) return inner(ctx);
  const [x0, y0, x1, y1] = boxOf(outline);
  const middle = [(x0 + x1) / 2, (y0 + y1) / 2];
  let last = Math.max(W / (x1 - x0), H / (y1 - y0));
  while (last < 400 && !covers(grown(outline, middle, last, [W / 2, H / 2]))) last *= 1.06;
  const size = last ** share;
  // the opening travels to the middle of the screen as fast as it grows
  const way = (size - 1) / (last - 1);
  const pull = mix(share, way, 0.35);
  const to = [mix(middle[0], W / 2, pull), mix(middle[1], H / 2, pull)];
  moved(ctx, size, middle, to, outer);
  const open = grown(outline, middle, size, to);
  ctx.save();
  ctx.beginPath();
  trace(ctx, open);
  ctx.clip();
  ctx.globalAlpha *= s2(lin(fade[0], fade[1], share));
  const at = meet ?? [W / 2, H / 2];
  moved(ctx, mix(from, 1, share), at, meet ? [mix(to[0], at[0], share), mix(to[1], at[1], share)] : at, inner);
  ctx.restore();
  rim?.(ctx, open, share);
  return undefined;
}
