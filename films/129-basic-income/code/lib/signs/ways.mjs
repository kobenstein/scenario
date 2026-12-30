// Ways from one picture into the next, ready for `out:` of a shot. In each of them a thing of the old picture becomes the new one, or the other way round.
import { clamp, H, lin, mix, q4, resample, s2, trace, W, withUnit, zoomTo } from './kit.mjs';

const FINEST = 1.6; // a picture that is flown into does not need finer grain than this
/** Draws a whole picture moved and enlarged. Its grain grows with it, up to FINEST. */
const framed = (ctx, { s, x, y }, draw) => withUnit(clamp(s, 0.25, FINEST), () => {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  draw(ctx);
  ctx.restore();
});
const HOME = { s: 1, x: 0, y: 0 };
/** Outline A on its way to outline B, both lists of points that run clockwise from their upper left corner. The points of B closest in direction meet those of A. */
export const between = (from, to, share, count = 120) => {
  const [a, b] = [resample(from, count), resample(to, count)];
  const centre = (points) => [0, 1].map((axis) => points.reduce((sum, point) => sum + point[axis], 0) / count);
  const [ca, cb] = [centre(a), centre(b)];
  const turn = (points, [cx, cy]) => points.map(([x, y]) => Math.atan2(y - cy, x - cx));
  const [ta, tb] = [turn(a, ca), turn(b, cb)];
  let [best, first] = [Infinity, 0];
  for (let shift = 0; shift < count; shift += 2) {
    let off = 0;
    for (let i = 0; i < count; i += 6) off += 1 - Math.cos(ta[i] - tb[(i + shift) % count]);
    if (off < best) [best, first] = [off, shift];
  }
  return a.map(([x, y], i) => { const [bx, by] = b[(i + first) % count]; return [mix(x, bx, share), mix(y, by, share)]; });
};
const around = (points, [cx, cy], by) => points.map(([x, y]) => [cx + (x - cx) * by, cy + (y - cy) * by]);

/**
 * Into a thing: the camera flies into `shape` of the old picture, and in it lies the new one.
 * shape = outline [[x, y], …] in the old picture, or fn(t, s) that returns it · rect = [x, y, w]: the 16:9 rectangle in the old picture that the new one starts in, best a little larger than the shape
 * On the way the shape opens to that rectangle · fade = [from, to] share of the way in which the new picture appears in the shape · edge(ctx, outline, share) draws a rim along it · lead, dur as in every `out`
 */
export const dive = ({ shape, rect, fade = [0.04, 0.34], edge = null, lead = 0.8, dur = 1.2, ease = q4 }) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t, s) { through(ctx, ease(u), before, after, { outline: typeof shape === 'function' ? shape(t, s) : shape, rect: typeof rect === 'function' ? rect(t, s) : rect, fade, edge }); },
});
/** Out of a thing: the old picture shrinks into `shape` of the new one. Same options as dive(), shape and rect lie in the new picture, fade counts from the end */
export const comeOut = ({ shape, rect, fade = [0.04, 0.34], edge = null, lead = 0.8, dur = 1.2, ease = q4 }) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t, s) { through(ctx, 1 - ease(u), after, before, { outline: typeof shape === 'function' ? shape(t, s) : shape, rect: typeof rect === 'function' ? rect(t, s) : rect, fade, edge }); },
});

/** share 0 = only the outer picture, 1 = only the inner one */
function through(ctx, share, outer, inner, { outline, rect: [rx, ry, rw], fade, edge }) {
  if (share <= 0) return outer(ctx);
  if (share >= 1) return inner(ctx);
  const small = { s: rw / W, x: rx, y: ry };
  const close = { s: 1 / small.s, x: -rx / small.s, y: -ry / small.s };
  const cam = zoomTo(HOME, close, share);
  framed(ctx, cam, outer);
  const middle = [rx + rw / 2, ry + (rw * H) / W / 2];
  const page = [[rx, ry], [rx + rw, ry], [rx + rw, ry + (rw * H) / W], [rx, ry + (rw * H) / W]];
  const open = s2(lin(0.3, 0.92, share));
  const opened = around(between(outline, page, open), middle, 1 + 0.12 * open).map(([x, y]) => [cam.x + x * cam.s, cam.y + y * cam.s]);
  ctx.save();
  ctx.beginPath();
  trace(ctx, opened);
  ctx.clip();
  ctx.globalAlpha *= s2(lin(fade[0], fade[1], share));
  framed(ctx, { s: cam.s * small.s, x: cam.x + rx * cam.s, y: cam.y + ry * cam.s }, (c) => {
    c.beginPath();
    c.rect(0, 0, W, H);
    c.clip();
    inner(c);
  });
  ctx.restore();
  edge?.(ctx, opened, share);
  return undefined;
}

/**
 * The camera travels from one picture to the next as if they were one place: to = 'down' | 'up' | 'left' | 'right' is where the new one lies.
 * over(ctx, u, place) draws what is carried along on top: place.before and place.after = [dx, dy] of the two pictures right now · seam(ctx, at) covers the line where they meet
 */
export const pan = ({ to = 'down', over = null, seam = null, lead = 0.7, dur = 1.2, ease = q4 } = {}) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t, s) {
    const share = ease(u);
    const [dx, dy] = { down: [0, H], up: [0, -H], right: [W, 0], left: [-W, 0] }[to];
    const place = { before: [-dx * share, -dy * share], after: [dx * (1 - share), dy * (1 - share)] };
    for (const [draw, [x, y]] of [[before, place.before], [after, place.after]]) {
      if (Math.abs(x) >= W || Math.abs(y) >= H) continue;
      ctx.save();
      ctx.beginPath();
      ctx.rect(Math.max(0, x), Math.max(0, y), W - Math.abs(x), H - Math.abs(y));
      ctx.clip();
      ctx.translate(x, y);
      draw(ctx);
      ctx.restore();
    }
    if (share > 0 && share < 1) seam?.(ctx, dy > 0 ? place.after[1] : dy < 0 ? place.before[1] : dx > 0 ? place.after[0] : place.before[0], u);
    over?.(ctx, u, place, t, s);
  },
});

/** How large a picture with push() is at t: 1 until the way into it is over, then slowly more */
const pushAt = (more, t, s) => 1 + more * lin(s.a + 0.7, s.b + 0.6, t) ** 1.15;
/** A picture whose camera moves slowly towards `at` while it stands, so it never freezes: { id, draw: push(draw, 0.05, [960, 420]) }. It begins at its normal size, so ways into it still fit. */
export const push = (draw, more, at) => (ctx, t, s) => {
  const size = pushAt(more, t, s);
  ctx.save();
  ctx.translate(at[0] * (1 - size), at[1] * (1 - size));
  ctx.scale(size, size);
  draw(ctx, t, s);
  ctx.restore();
};
/** Where an outline of such a picture is on the screen at t, for a way out of it */
export const pushed = (outline, more, at, t, s) => outline.map(([x, y]) => at.map((middle, axis) => middle + ([x, y][axis] - middle) * pushAt(more, t, s)));
