// Solid boxes in front of any camera, and type or drawings on their faces.
import { form, withUnit } from '../../../../bausatz/index.mjs';

/** Corners of each face, always in the same order: [out, up, right] with 0 = low, 1 = high. The first corner is its upper left, seen from outside. */
const FACES = {
  out: [[1, 1, 0], [1, 1, 1], [1, 0, 1], [1, 0, 0]],
  back: [[0, 1, 1], [0, 1, 0], [0, 0, 0], [0, 0, 1]],
  right: [[1, 1, 1], [0, 1, 1], [0, 0, 1], [1, 0, 1]],
  left: [[0, 1, 0], [1, 1, 0], [1, 0, 0], [0, 0, 0]],
  top: [[0, 1, 0], [0, 1, 1], [1, 1, 1], [1, 1, 0]],
  bottom: [[1, 0, 0], [1, 0, 1], [0, 0, 1], [0, 0, 0]],
};

/**
 * Draws the visible faces of a box. to([out, up, right]) → the screen, from = the lens in the same measures, size = [[out], [up], [right]] each from low to high
 * tones = { out, right, left, top, back, bottom }: a colour, or [colour, (corners) => step, …] with the four corners on the screen
 */
export function box(ctx, to, from, size, tones) {
  const seen = { out: from[0] > size[0][1], back: from[0] < size[0][0], top: from[1] > size[1][1], bottom: from[1] < size[1][0], right: from[2] > size[2][1], left: from[2] < size[2][0] };
  for (const [name, corners] of Object.entries(FACES)) {
    if (!seen[name] || !tones[name]) continue;
    const points = corners.map((corner) => to(corner.map((end, axis) => size[axis][end])));
    if (points.some((point) => point[3] < 0.05)) continue;
    const [colour, ...steps] = [tones[name]].flat();
    form(ctx, points, colour, ...steps.map((step) => typeof step === 'function' && step(points)));
  }
}

/** Draws on a face, in centimetres: x to the right, y down, from the point [out, up, right] on. down = which way y goes: [0, -1, 0] on a wall, [1, 0, 0] on a table we look down on */
export function onFace(ctx, to, origin, draw, down = [0, -1, 0]) {
  const [o, u, v] = [to(origin), to([origin[0], origin[1], origin[2] + 0.5]), to(origin.map((value, i) => value + 0.5 * down[i]))];
  if (Math.min(o[3], u[3], v[3]) < 0.02) return;
  const [a, b, c, d] = [(u[0] - o[0]) / 50, (u[1] - o[1]) / 50, (v[0] - o[0]) / 50, (v[1] - o[1]) / 50];
  withUnit(Math.max(Math.hypot(a, b), Math.hypot(c, d)), () => {
    ctx.save();
    ctx.transform(a, b, c, d, o[0], o[1]);
    draw(ctx);
    ctx.restore();
  });
}
