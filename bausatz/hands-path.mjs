// Collects the outline of a drawing instead of painting it: hand() draws into a recorder, and all it fills becomes one path.
import { mix } from './base.mjs';
import { trace } from './shapes.mjs';

/** The few methods of a canvas that a flat drawing uses. loops = everything it filled, in the space outside */
function recorder() {
  const loops = [];
  const stack = [];
  let [now, path] = [[1, 0, 0, 1, 0, 0], []];
  const put = (x, y) => [now[0] * x + now[2] * y + now[4], now[1] * x + now[3] * y + now[5]];
  const transform = (a, b, c, d, e, f) => {
    now = [now[0] * a + now[2] * b, now[1] * a + now[3] * b, now[0] * c + now[2] * d, now[1] * c + now[3] * d, ...put(e, f)];
  };
  return {
    loops, transform,
    save: () => stack.push(now),
    restore: () => { now = stack.pop(); },
    translate: (x, y) => transform(1, 0, 0, 1, x, y),
    scale: (x, y) => transform(x, 0, 0, y, 0, 0),
    rotate: (angle) => transform(Math.cos(angle), Math.sin(angle), -Math.sin(angle), Math.cos(angle), 0, 0),
    beginPath: () => { path = []; },
    moveTo: (x, y) => path.push([put(x, y)]),
    lineTo: (x, y) => path.at(-1).push(put(x, y)),
    quadraticCurveTo: (cx, cy, x, y) => {
      const [from, over, to] = [path.at(-1).at(-1), put(cx, cy), put(x, y)];
      path.at(-1).push(from.map((v, i) => mix(mix(v, over[i], 0.5), mix(over[i], to[i], 0.5), 0.5)), to);
    },
    closePath: () => {},
    clip: () => {},
    fill: () => loops.push(...path),
  };
}

const turns = (points) => points.reduce((sum, [x, y], i) => {
  const [nx, ny] = points[(i + 1) % points.length];
  return sum + x * ny - nx * y;
}, 0);

/** One path function round everything that draw(c) fills. All loops turn the same way, so where they overlap there is no hole and no darker patch */
export function outlineOf(draw) {
  const rec = recorder();
  draw(rec);
  const loops = rec.loops.map((loop) => (turns(loop) < 0 ? [...loop].reverse() : loop));
  return (ctx) => loops.forEach((loop) => trace(ctx, loop));
}
