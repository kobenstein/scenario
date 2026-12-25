// What the ways from one picture into the next have in common.
import { lin, mix, withUnit } from '../../../../bausatz/index.mjs';

/** Starts and stops very softly between two moments. Never above 1, so that (1 - smooth(…)) ** 2.2 stays a number. */
export const smooth = (from, to, t) => {
  const x = lin(from, to, t);
  return Math.min(1, x * x * x * (x * (6 * x - 15) + 10));
};

/** One zoom. from, to = { x, y, r }: a circle on the screen, in px. The size grows evenly for the eye, and the middle follows it on a straight line. */
export function zoomBetween(from, to, share) {
  const r = Math.exp(mix(Math.log(from.r), Math.log(to.r), share));
  const along = Math.abs(to.r - from.r) < 1e-6 ? share : (r - from.r) / (to.r - from.r);
  return { r, x: mix(from.x, to.x, along), y: mix(from.y, to.y, along) };
}

/** The times of another picture, from row `id` to row `end`. A passage gets the times of the picture it leaves, but it also has to draw the one it goes to. */
export function timesOf(s, id, end) {
  const start = s.r(id);
  return { ...s, id, a: start, b: s.r(end), w: (phrase, nth = 0) => s.T.G(phrase, nth, start - 1.5), we: (phrase, nth = 0) => s.T.GE(phrase, nth, start - 1.5) };
}

/** Draws `picture` as if the camera had moved so that the circle `seen` now fills the circle `now` */
export function through(ctx, seen, now, picture) {
  const size = now.r / seen.r;
  ctx.save();
  ctx.translate(now.x, now.y);
  ctx.scale(size, size);
  ctx.translate(-seen.x, -seen.y);
  withUnit(size, () => picture(ctx)); // the grain keeps its size on the screen
  ctx.restore();
}
