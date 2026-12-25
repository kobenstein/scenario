// A round flat front that is turned away from us: the machine with its wreath, seen from close by and at an angle.
import { mix, W } from '../../../../bausatz/index.mjs';

const DEEP = 1700; // how far away we stand, in units of the front
const COLUMN = 4; // px. The picture is laid on in upright strips, each with its own size
const OVERLAP = 0.8; // px, or the camera's breath would open gaps between them

/**
 * (x, y) = its middle on the screen, r = px for 500 units there. yaw 0 = we stand before it, and the larger it is, the farther its right side turns away from us (radians)
 * Returns to(u, v, back) → [x, y, px per unit] for a place on the front, or `back` units behind it.
 * to.lay(ctx, picture, half): a picture that shows everything from −half to half lies on the front
 */
export function frontAt({ x, y, r, yaw = 0 }) {
  const [cos, sin, k] = [Math.cos(yaw), Math.sin(yaw), r / 500];
  const to = (u, v, back = 0) => {
    const near = k / (1 + (u * sin + back * cos) / DEEP);
    return [x + (u * cos - back * sin) * near, y + v * near, near];
  };
  to.lay = (ctx, picture, half) => {
    if (yaw < 1e-3) {
      ctx.drawImage(picture, x - half * k, y - half * k, 2 * half * k, 2 * half * k);
      return;
    }
    const unitAt = (sx) => { // the way back: which part of the picture lies under this column of the screen
      const across = (sx - x) / k;
      return across / (cos - (across * sin) / DEEP);
    };
    const [left, right] = [Math.max(-60, Math.floor(to(-half, 0)[0])), Math.min(W + 60, to(half, 0)[0])];
    const perUnit = picture.width / (2 * half);
    for (let sx = left; sx < right; sx += COLUMN) {
      const [from, until] = [Math.max(-half, unitAt(sx)), Math.min(half, unitAt(sx + COLUMN + OVERLAP))];
      if (until <= from) continue;
      const high = 2 * half * to(mix(from, until, 0.5), 0)[2];
      ctx.drawImage(picture, (from + half) * perUnit, 0, (until - from) * perUnit, picture.height, sx, y - high / 2, COLUMN + OVERLAP, high);
    }
  };
  return to;
}
