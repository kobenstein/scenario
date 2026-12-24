// Shapes: large flat forms without outlines. form() fills one and lets the light fall on it.
import { mix } from './base.mjs';
import { s2 } from './time.mjs';

/** Draws straight lines through the points */
export function trace(ctx, points, close = true) {
  points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  if (close) ctx.closePath();
}

/**
 * The basic stroke of the kit: form(ctx, path, colour, ...steps).
 * path = list of points, fn(ctx) that draws the path, or Path2D. colour null = only shading. steps = sh, orb, orbIn or any fn(ctx), clipped to the shape.
 */
export function form(ctx, path, colour, ...steps) {
  ctx.save();
  const ready = [];
  if (Array.isArray(path)) {
    ctx.beginPath();
    trace(ctx, path);
  } else if (typeof path === 'function') {
    ctx.beginPath();
    path(ctx);
  } else if (path) {
    ready.push(path);
  }
  if (colour) {
    ctx.fillStyle = colour;
    ctx.fill(...ready);
  }
  if (steps.length) {
    ctx.clip(...ready);
    for (const step of steps) if (step) step(ctx);
  }
  ctx.restore();
}

/** Bézier handles for the stretch between points i and i + 1 of a smooth curve. A point [x, y, 1] is a hard corner. */
function handles(points, i, close, roundness) {
  const last = points.length - 1;
  const point = (k) => (close ? points[(k + points.length) % points.length] : points[Math.min(last, Math.max(0, k))]);
  const [before, from, to, after] = [point(i - 1), point(i), point(i + 1), point(i + 2)];
  const leave = from[2] ? 0 : roundness / 3;
  const arrive = to[2] ? 0 : roundness / 3;
  return {
    from,
    out: [from[0] + (to[0] - before[0]) * leave, from[1] + (to[1] - before[1]) * leave],
    into: [to[0] - (after[0] - from[0]) * arrive, to[1] - (after[1] - from[1]) * arrive],
    to,
  };
}

/** A smooth closed (or open) curve through the points, inside a path function. [x, y, 1] is a hard corner. */
export function blob(ctx, points, { close = true, k = 0.5, move = true } = {}) {
  if (move) ctx.moveTo(points[0][0], points[0][1]);
  const stretches = close ? points.length : points.length - 1;
  for (let i = 0; i < stretches; i++) {
    const { out, into, to } = handles(points, i, close, k);
    ctx.bezierCurveTo(out[0], out[1], into[0], into[1], to[0], to[1]);
  }
  if (close) ctx.closePath();
}

/** Catmull-Rom value between b and c, u = 0..1 */
const between = (a, b, c, d, u) => 0.5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u ** 2 + (3 * b - a - 3 * c + d) * u ** 3);
/** count + 1 points along a smooth open curve through the given points */
export function spline(points, count = 24) {
  const stretches = points.length - 1;
  return Array.from({ length: count + 1 }, (_, i) => {
    const position = (i / count) * stretches;
    const k = Math.min(stretches - 1, Math.floor(position));
    const four = [Math.max(0, k - 1), k, k + 1, Math.min(stretches, k + 2)].map((index) => points[index]);
    return [0, 1].map((axis) => between(...four.map((point) => point[axis]), position - k));
  });
}

const BEND = 0.2; // radians between two points on the outside of a bend, at most
/** Outline of a tapered, bent limb with round ends: arm, leg, tail, rope with a body. radii are spread evenly along the curve. */
export function limb(points, radii, count = 56) {
  const centres = spline(points, count).map(([x, y], i, { length }) => {
    const position = (i / (length - 1)) * (radii.length - 1);
    const k = Math.min(radii.length - 2, Math.floor(position));
    return { x, y, radius: mix(radii[k], radii[k + 1], s2(position - k)) };
  });
  // Walk along the limb and back again with one hand on its edge: both ends are a turn by half a circle
  const walk = [...centres, ...centres.slice(1, -1).reverse()];
  const outline = walk.flatMap((centre, i) => {
    const [before, after] = [walk.at(i - 1), walk[(i + 1) % walk.length]];
    const direction = Math.atan2(centre.y - before.y, centre.x - before.x);
    const change = Math.atan2(after.y - centre.y, after.x - centre.x) - direction;
    const wrapped = Math.atan2(Math.sin(change), Math.cos(change));
    const turn = wrapped < 0.01 - Math.PI ? wrapped + 2 * Math.PI : wrapped;
    const parts = Math.max(1, Math.ceil(turn / BEND));
    return Array.from({ length: parts + 1 }, (_, part) => {
      const angle = direction + (turn * part) / parts - Math.PI / 2;
      return [centre.x + Math.cos(angle) * centre.radius, centre.y + Math.sin(angle) * centre.radius];
    });
  });
  // On the inside of a bend the edge would cross itself and leave a hole, so what lies inside the limb goes
  return outline.filter(([px, py]) => !centres.some(({ x, y, radius }) => (px - x) ** 2 + (py - y) ** 2 < (0.99 * radius) ** 2));
}

// ── one outline into another ──
/** The closed outline as `count` points at equal distances, starting at its first point */
export function resample(points, count = 160) {
  const ring = [...points, points[0]];
  const travelled = [0];
  for (let i = 1; i < ring.length; i++) travelled.push(travelled[i - 1] + Math.hypot(ring[i][0] - ring[i - 1][0], ring[i][1] - ring[i - 1][1]));
  let k = 0;
  return Array.from({ length: count }, (_, i) => {
    const target = (travelled.at(-1) * i) / count;
    while (travelled[k + 1] < target) k++;
    const share = (target - travelled[k]) / (travelled[k + 1] - travelled[k] || 1);
    return [mix(ring[k][0], ring[k + 1][0], share), mix(ring[k][1], ring[k + 1][1], share)];
  });
}
/** Outline A turning into outline B: both need the same number of points and the same turning direction, even() takes care of that */
export const morph = (from, to, share) => from.map(([x, y], i) => [mix(x, to[i][0], share), mix(y, to[i][1], share)]);

const CURVE_STEPS = 8;
/** The curve that blob() draws, as `count` even points that start at the top and run clockwise: two such outlines always morph() cleanly */
export function even(points, count = 120, k = 0.5) {
  const outline = points.flatMap((_, i) => {
    const { from, out, into, to } = handles(points, i, true, k);
    return Array.from({ length: CURVE_STEPS }, (__, step) => {
      const u = step / CURVE_STEPS;
      const v = 1 - u;
      return [0, 1].map((axis) => v ** 3 * from[axis] + 3 * v * v * u * out[axis] + 3 * v * u * u * into[axis] + u ** 3 * to[axis]);
    });
  });
  const area = outline.reduce((sum, [x, y], i) => {
    const [nextX, nextY] = outline[(i + 1) % outline.length];
    return sum + x * nextY - nextX * y;
  }, 0);
  if (area < 0) outline.reverse();
  let top = 0;
  outline.forEach(([, y], i) => {
    if (y < outline[top][1] - 1e-6) top = i;
  });
  return resample([...outline.slice(top), ...outline.slice(0, top)], count);
}

export const circlePts = (x, y, radius, count = 160, start = -Math.PI / 2) => Array.from({ length: count }, (_, i) => {
  const angle = start + (i / count) * 2 * Math.PI;
  return [x + radius * Math.cos(angle), y + radius * Math.sin(angle)];
});

/** Rounded rectangle as an outline for morph(), starting at the middle of its top edge */
export function rrPts(x, y, width, height, radius, count = 160) {
  const corners = [[x + width - radius, y + radius], [x + width - radius, y + height - radius], [x + radius, y + height - radius], [x + radius, y + radius]];
  const outline = corners.flatMap(([cx, cy], quarter) => Array.from({ length: 11 }, (_, i) => {
    const angle = (quarter - 1 + i / 10) * (Math.PI / 2);
    return [cx + radius * Math.cos(angle), cy + radius * Math.sin(angle)];
  }));
  return resample([[x + width / 2, y], ...outline], count);
}
