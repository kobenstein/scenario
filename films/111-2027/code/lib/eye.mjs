// A camera that may look anywhere, also straight up or down, and the outlines of solid things in front of it.
import { clamp, H, trace, W } from '../../../../bausatz/index.mjs';

/**
 * at = [x, y, z] of the lens in metres (y up, z away from us), pitch up, yaw to the right, roll in radians, f in px, near = shortest distance it can draw.
 * Returns see([x, y, z]) → [screen x, screen y, px per metre, metres in front of the lens]. see.at, see.yaw, see.pitch, see.roll, see.f and see.near are the values from above.
 */
export function eye({ at = [0, 1.7, -30], pitch = 0, yaw = 0, roll = 0, f = 1500, cx = W / 2, cy = H / 2, near = 0.05 } = {}) {
  const [cp, sp, cw, sw, cr, sr] = [Math.cos(pitch), Math.sin(pitch), Math.cos(yaw), Math.sin(yaw), Math.cos(roll), Math.sin(roll)];
  const see = ([x, y, z]) => {
    const [dx, dy, dz] = [x - at[0], y - at[1], z - at[2]];
    const ahead = dx * sw + dz * cw;
    const deep = dy * sp + ahead * cp;
    const k = f / Math.max(near, deep);
    const [px, py] = [(dx * cw - dz * sw) * k, -(dy * cp - ahead * sp) * k];
    return [cx + px * cr - py * sr, cy + px * sr + py * cr, k, deep];
  };
  return Object.assign(see, { at, yaw, pitch, roll, f, near });
}

/** The camera at `from` that looks at `to` */
export function lookAt(from, to, options = {}) {
  const [dx, dy, dz] = to.map((value, i) => value - from[i]);
  return eye({ at: from, yaw: Math.atan2(dx, dz), pitch: Math.atan2(dy, Math.hypot(dx, dz)), ...options });
}

/** A small world inside the large one: what lies at [0, 0, 0] there stands at `at` here, one metre there is `size` metres here */
export function inside(see, at, size) {
  const own = (point) => {
    const [x, y, k, deep] = see(point.map((value, i) => at[i] + value * size));
    return [x, y, k * size, deep / size];
  };
  return Object.assign(own, { at: see.at.map((value, i) => (value - at[i]) / size), yaw: see.yaw, pitch: see.pitch, roll: see.roll, f: see.f, near: see.near / size });
}

/** The tightest outline around points on the screen, always in the same direction, so that several of them in one path melt into one shape */
export function outline(points) {
  const sorted = points.filter((point) => !(point[3] < 0.02)).sort((one, other) => one[0] - other[0] || one[1] - other[1]);
  if (sorted.length < 3) return sorted;
  const left = ([ax, ay], [bx, by], [px, py]) => (bx - ax) * (py - ay) - (by - ay) * (px - ax);
  const half = (list) => {
    const line = [];
    for (const point of list) {
      while (line.length > 1 && left(line.at(-2), line.at(-1), point) <= 0) line.pop();
      line.push(point);
    }
    return line.slice(0, -1);
  };
  return [...half(sorted), ...half(sorted.toReversed())];
}

/** Several outlines as one path for form() */
export const together = (outlines) => (c) => {
  for (const points of outlines) if (points.length > 2) trace(c, points);
};

/**
 * Stands or flies something in the world: at = its middle, heading = the way it looks (0 = to the right on the screen, a quarter turn = away from us),
 * bank = how far its right side hangs down, climb = nose up, size = world units per metre of the thing.
 * put([ahead, up, right]) → a point of the world, local(a point of the world) → [ahead, up, right]
 */
export function place({ at = [0, 0, 0], heading = 0, bank = 0, climb = 0, size = 1 } = {}) {
  const [ch, shh, cc, sc, cb, sb] = [Math.cos(heading), Math.sin(heading), Math.cos(climb), Math.sin(climb), Math.cos(bank), Math.sin(bank)];
  const ahead = [ch * cc, sc, shh * cc];
  const level = { right: [shh, 0, -ch], up: [-ch * sc, cc, -shh * sc] };
  const right = level.right.map((value, i) => value * cb - level.up[i] * sb);
  const up = level.up.map((value, i) => value * cb + level.right[i] * sb);
  return {
    size,
    put: ([a, u, r]) => at.map((value, i) => value + size * (a * ahead[i] + u * up[i] + r * right[i])),
    local: (point) => [ahead, up, right].map((axis) => axis.reduce((sum, value, i) => sum + value * (point[i] - at[i]), 0) / size),
  };
}

/** Which part of a lying tube the camera sees. from = the camera in the directions of the tube [ahead, up, right], radius of the tube. Angles around it: 0 = right side, a quarter turn = top. */
export function facing([, up, right], radius) {
  const away = Math.hypot(up, right);
  const half = Math.acos(clamp(radius / Math.max(away, 1e-6)));
  const middle = Math.atan2(up, right);
  return {
    half, middle,
    /** The visible piece of the stretch from one angle to the other, or null */
    part(from, to) {
      for (const turn of [0, -1, 1]) {
        const [low, high] = [Math.max(from + turn * 2 * Math.PI, middle - half), Math.min(to + turn * 2 * Math.PI, middle + half)];
        if (high - low > 0.01) return [low, high];
      }
      return null;
    },
  };
}

/** true if nothing within `reach` px of (x, y) can be seen, whatever the drawing is moved or scaled by. Saves the work for things beside the picture. */
export function outOfPicture(ctx, x, y, reach) {
  const { a, b, c, d, e, f } = ctx.getTransform();
  const [left, top] = [a * x + c * y + e, b * x + d * y + f];
  const far = reach * Math.max(Math.hypot(a, b), Math.hypot(c, d));
  return left + far < 0 || top + far < 0 || left - far > ctx.canvas.width || top - far > ctx.canvas.height;
}
