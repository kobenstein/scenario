// Round bodies. A head or a coat is a stack of slices [height, half width, middle, half depth], seen from above with its front towards +depth.
// How wide a slice looks follows from the angle we see it from. So one description gives the front, the profile, the back and everything between them,
// and a person can turn all the way round without a jump.
import { clamp, mix } from './base.mjs';

export const DEGREE = Math.PI / 180;
const QUARTER = Math.PI / 2;

/** Cuts the corners of an open line, twice */
export const soften = (line) => [1, 2].reduce((points) => [
  points[0],
  ...points.slice(1).flatMap((to, i) => [0.25, 0.75].map((share) => to.map((value, k) => mix(points[i][k], value, share)))),
  points.at(-1),
], line);

/** The slice of a stack at any height, first to last */
export function sliceAt(stack, y) {
  const next = stack.findIndex(([height]) => height > y);
  if (next < 1) return next ? stack.at(-1) : stack[0];
  const [above, below] = [stack[next - 1], stack[next]];
  return above.map((value, i) => mix(value, below[i], (y - above[0]) / (below[0] - above[0])));
}

/** A closed line without points that lie on top of each other */
export const distinct = (ring) => ring.filter(([x, y], i) => {
  const [nextX, nextY] = ring[(i + 1) % ring.length];
  return Math.hypot(nextX - x, nextY - y) > 1e-6;
});

/** How we see a body whose front points `angle` away from us (0 to us, π/2 to the right, π away from us) and that is tipped back by `tilt` */
export function seenFrom(angle, tilt = 0) {
  const [toUs, toSide] = [Math.cos(angle), Math.sin(angle)];
  const sink = Math.sin(tilt * toUs);
  const project = (x, y, z) => [x * toUs + z * toSide, y - (z * toUs - x * toSide) * sink];
  /** A point on a slice, `round` = angle round the body, 0 at the front */
  const on = ([y, wide, middle, deep], round) => project(wide * Math.sin(round), y, middle + deep * Math.cos(round));
  /** The point where a slice ends for us, on the left (−1) or on the right (1) */
  const edge = (slice, side) => on(slice, Math.atan2(side * slice[1] * toUs, side * slice[3] * toSide));
  /** Where on our side of the body a point lies: 0 in the middle, ±π/2 on the edge, beyond that out of sight */
  const facing = (round) => Math.atan2(Math.sin(round + angle), Math.cos(round + angle));
  /** The outline of a stack: down its right side and up its left side. A slice without width is a single point. */
  const outline = (stack) => distinct([...stack.map((slice) => edge(slice, 1)), ...stack.toReversed().map((slice) => edge(slice, -1))]);
  /**
   * A piece of cloth that lies on a stack, less than half way round it: points [degrees from the front, height, corner].
   * What has gone out of sight stays on the edge. Nothing left to see: an empty list.
   */
  const patch = (stack, points) => {
    const turned = points.map(([degrees]) => degrees * DEGREE + angle);
    const [first, last] = [Math.min(...turned), Math.max(...turned)];
    const whole = 2 * Math.PI * Math.round((first + last) / (4 * Math.PI));
    if (first - whole > QUARTER - 0.03 || last - whole < 0.03 - QUARTER) return [];
    return points.map(([, y, corner = 0], i) => [...on(sliceAt(stack, y), clamp(turned[i] - whole, -QUARTER, QUARTER) - angle), corner]);
  };
  /** 0 seen from the front or from behind … 1 seen from the side */
  const sideways = 1 - Math.abs(1 - Math.abs(facing(0)) / QUARTER);
  return { angle, toUs, toSide, sideways, project, on, edge, facing, outline, patch };
}
