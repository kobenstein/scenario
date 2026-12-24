// Outlines for the hands: what a few balls in space look like in the picture, melted into one soft shape, and what lies in front of what.
// A ball is [x, y, z, radius] as eye().ball returns it: x, y in the picture, z towards us.
import { clamp } from './base.mjs';
import { unit } from './light.mjs';

const rings = new Map();
/** Points on a circle, just as many as its size on the screen needs */
function ring(radius) {
  const count = 8 * Math.ceil(clamp(1.1 * Math.sqrt(radius * unit()), 3, 14));
  if (!rings.has(count)) rings.set(count, Array.from({ length: count }, (_, i) => [Math.cos((2 * i * Math.PI) / count), Math.sin((2 * i * Math.PI) / count)]));
  return rings.get(count);
}

/** The tight outline round some balls, always turning the same way */
export const wrap = (...balls) => hull(balls.flatMap(([x, y, , r]) => ring(r).map(([cos, sin]) => [x + r * cos, y + r * sin])));
/** The tight outline round a cloud of points */
export function hull(points) {
  const cloud = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const half = (list) => {
    const chain = [];
    for (const p of list) {
      while (chain.length > 1) {
        const [a, b] = [chain.at(-2), chain.at(-1)];
        if ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) > 0) break;
        chain.pop();
      }
      chain.push(p);
    }
    chain.pop();
    return chain;
  };
  return [...half(cloud), ...half(cloud.reverse())];
}

/** The outline of a round bar through balls that lie almost in line: it may swell and narrow on the way. Seen from its end it is just a ball. */
export function bar(balls) {
  const [first, last] = [balls[0], balls.at(-1)];
  if (Math.hypot(last[0] - first[0], last[1] - first[1]) < 0.7 * Math.max(first[3], last[3])) return wrap(...balls);
  const point = (i) => balls[clamp(i, 0, balls.length - 1)];
  const smooth = balls.slice(1).flatMap((_, i) => [0, 1 / 3, 2 / 3].map((u) => {
    const [a, b, c, d] = [point(i - 1), point(i), point(i + 1), point(i + 2)];
    return b.map((value, k) => 0.5 * (2 * value + (c[k] - a[k]) * u + (2 * a[k] - 5 * value + 4 * c[k] - d[k]) * u ** 2 + (3 * value - a[k] - 3 * c[k] + d[k]) * u ** 3));
  }));
  smooth.push(last);
  const [left, right] = [[], []];
  const slope = smooth.map((ball, i) => {
    const [before, after] = [smooth[Math.max(0, i - 1)], smooth[Math.min(smooth.length - 1, i + 1)]];
    const length = Math.hypot(after[0] - before[0], after[1] - before[1]) || 1;
    return { angle: Math.atan2(after[1] - before[1], after[0] - before[0]), lean: Math.asin(clamp((before[3] - after[3]) / length, -0.9, 0.9)) };
  });
  const on = ([x, y, , r], angle) => [x + r * Math.cos(angle), y + r * Math.sin(angle)];
  smooth.forEach((ball, i) => {
    const { angle, lean } = slope[i];
    left.push(on(ball, angle - Math.PI / 2 + lean));
    right.push(on(ball, angle + Math.PI / 2 - lean));
  });
  const cap = (ball, from, to) => {
    const steps = Math.ceil(ring(ball[3]).length / 2);
    return Array.from({ length: steps - 1 }, (_, i) => on(ball, from + ((to - from) * (i + 1)) / steps));
  };
  const [start, end] = [slope[0], slope.at(-1)];
  return [
    ...left, ...cap(last, end.angle - Math.PI / 2 + end.lean, end.angle + Math.PI / 2 - end.lean),
    ...right.reverse(), ...cap(first, start.angle + Math.PI / 2 - start.lean, start.angle + 1.5 * Math.PI + start.lean),
  ];
}

/** Distance of (x, y) to the edge of a bar, that is two balls and everything between them. Negative = inside */
function distanceTo([[ax, ay, , ra], [bx, by, , rb]]) {
  const [dx, dy] = [bx - ax, by - ay];
  const length = Math.hypot(dx, dy);
  if (length <= Math.abs(ra - rb) + 0.01) {
    const [cx, cy, r] = ra > rb ? [ax, ay, ra] : [bx, by, rb];
    return (x, y) => Math.hypot(x - cx, y - cy) - r;
  }
  const [ux, uy] = [dx / length, dy / length];
  const sin = (ra - rb) / length;
  const cos = Math.sqrt(1 - sin * sin);
  return (x, y) => {
    const along = (x - ax) * ux + (y - ay) * uy;
    const aside = Math.abs((x - ax) * uy - (y - ay) * ux);
    const k = cos * along - sin * aside;
    if (k < 0) return Math.hypot(aside, along) - ra;
    if (k > cos * length) return Math.hypot(aside, along - length) - rb;
    return cos * aside + sin * along - ra;
  };
}

/** Which edges of a grid cell the outline crosses, by the corners that lie inside (1 top left, 2 top right, 4 bottom right, 8 bottom left). Edges: 0 top, 1 right, 2 bottom, 3 left */
const CROSSINGS = [[], [[3, 0]], [[0, 1]], [[3, 1]], [[1, 2]], [[3, 0], [1, 2]], [[0, 2]], [[3, 2]], [[2, 3]], [[2, 0]], [[0, 1], [2, 3]], [[2, 1]], [[1, 3]], [[1, 0]], [[0, 3]], []];

/**
 * Bars [ball, ball] melted into one soft outline: where two of them meet, the skin spans the corner like a web. soft = how far it reaches. Returns closed loops.
 * With levels = [0, −10] it returns one such list per level: the outline and the line 10 units further in.
 */
export function melt(bars, soft = 46, cell = 15, levels = null) {
  const balls = bars.flat();
  const [left, top] = [0, 1].map((axis) => Math.min(...balls.map((ball) => ball[axis] - ball[3])) - 2 * cell);
  const [right, bottom] = [0, 1].map((axis) => Math.max(...balls.map((ball) => ball[axis] + ball[3])) + 2 * cell);
  const columns = Math.ceil((right - left) / cell) + 1;
  const rows = Math.ceil((bottom - top) / cell) + 1;
  const measures = bars.map(distanceTo);
  const field = new Float32Array(columns * rows);
  for (let row = 0, i = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++, i++) {
      let nearest = 1e4;
      for (const measure of measures) {
        const d = measure(left + column * cell, top + row * cell);
        const meet = Math.max(0, soft - Math.abs(d - nearest)) / soft;
        nearest = Math.min(d, nearest) - meet * meet * soft * 0.25;
      }
      field[i] = nearest;
    }
  }
  if (levels) return levels.map((level) => follow(field.map((value) => value - level), { left, top, columns, rows, cell }));
  return follow(field, { left, top, columns, rows, cell });
}

/** The lines where the field crosses zero */
function follow(field, { left, top, columns, rows, cell }) {
  // Every crossed grid edge leads to the next one. Edge number = 2 × node, + 1 for the edge that runs down.
  const next = new Map();
  for (let row = 0; row < rows - 1; row++) {
    for (let column = 0; column < columns - 1; column++) {
      const node = row * columns + column;
      const corners = (field[node] < 0) + 2 * (field[node + 1] < 0) + 4 * (field[node + columns + 1] < 0) + 8 * (field[node + columns] < 0);
      if (corners === 0 || corners === 15) continue;
      const edges = [2 * node, 2 * (node + 1) + 1, 2 * (node + columns), 2 * node + 1];
      for (const [from, to] of CROSSINGS[corners]) next.set(edges[from], edges[to]);
    }
  }
  const place = (edge) => {
    const node = edge >> 1;
    const [x, y] = [left + (node % columns) * cell, top + Math.floor(node / columns) * cell];
    const down = edge & 1;
    const [a, b] = [field[node], field[node + (down ? columns : 1)]];
    const share = clamp(a / (a - b)) * cell;
    return down ? [x, y + share] : [x + share, y];
  };
  const loops = [];
  while (next.size) {
    const loop = [];
    let edge = next.keys().next().value;
    while (next.has(edge)) {
      loop.push(place(edge));
      const following = next.get(edge);
      next.delete(edge);
      edge = following;
    }
    if (loop.length > 5) loops.push(loop);
  }
  return loops;
}

/** A soft closed line that runs along the points, inside a path function */
export function along(ctx, points) {
  const middle = (i) => {
    const [a, b] = [points[i % points.length], points[(i + 1) % points.length]];
    return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  };
  ctx.moveTo(...middle(points.length - 1));
  points.forEach((point, i) => ctx.quadraticCurveTo(...point, ...middle(i)));
  ctx.closePath();
}

/** Where two bars come closest in the picture: { gap between their edges, over = how much nearer to us the first one is there } */
export function meeting([a, b], [c, d]) {
  const nearestOn = (p, [from, to]) => {
    const [dx, dy] = [to[0] - from[0], to[1] - from[1]];
    return clamp(((p[0] - from[0]) * dx + (p[1] - from[1]) * dy) / (dx * dx + dy * dy || 1));
  };
  const at = ([from, to], u) => from.map((value, i) => value + (to[i] - value) * u);
  let best = null;
  const first = [a, b];
  const second = [c, d];
  const test = (u, v) => {
    const [p, q] = [at(first, u), at(second, v)];
    const gap = Math.hypot(p[0] - q[0], p[1] - q[1]) - p[3] - q[3];
    if (!best || gap < best.gap) best = { gap, over: p[2] - q[2] };
  };
  for (const u of [0, 0.33, 0.67, 1]) test(u, nearestOn(at(first, u), second));
  for (const v of [0, 0.33, 0.67, 1]) test(nearestOn(at(second, v), first), v);
  return best;
}

/** Sorts parts from back to front. over(p, q) > 0 = p lies in front of q, 0 = they do not touch. Parts need a z for everything else */
export function backToFront(parts, over) {
  const waiting = [...parts].sort((p, q) => p.z - q.z);
  const ready = [];
  while (waiting.length) {
    const free = waiting.findIndex((p) => waiting.every((q) => q === p || over(p, q) <= 0));
    ready.push(...waiting.splice(Math.max(0, free), 1));
  }
  return ready;
}

/** A round closed line through some points, as many points as you want */
export function closed(points, count = 72) {
  const steps = Math.max(2, Math.round(count / points.length));
  const at = (i) => points[(i + points.length) % points.length];
  return points.flatMap((_, i) => Array.from({ length: steps }, (_, k) => {
    const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    const u = k / steps;
    return [0, 1].map((n) => 0.5 * (2 * b[n] + (c[n] - a[n]) * u + (2 * a[n] - 5 * b[n] + 4 * c[n] - d[n]) * u ** 2 + (3 * b[n] - a[n] - 3 * c[n] + d[n]) * u ** 3));
  }));
}
