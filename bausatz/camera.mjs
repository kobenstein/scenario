// Cameras. stage() is a real camera in a world of metres with a floor, layer() slides flat planes past each other, cameraFloat() is the breath over the whole film.
import { H, mix, W } from './base.mjs';
import { scaled, withUnit } from './light.mjs';

const NEAREST = 0.05; // metres in front of the lens

/**
 * A camera that stands at (x, h) metres, d metres in front of the plane Z = 0, and looks straight ahead. World: X right, Y up, Z away from us.
 * yh = height of the horizon on screen (move it to tilt without falling lines), f = focal length in px.
 * rot + pivot [X, Z]: the camera has walked around the pivot. Then place everything that lies on the ground with fl(X, Z).
 *
 * Returns k(Z) px per metre · X(x, Z) and Y(y, Z) on screen · pt(x, y, Z) both · fl(x, Z) floor point after the turn ·
 * on(ctx, x, Z, draw, y) runs draw with its origin at that spot and one unit = one metre.
 */
export function stage({ x = 0, h = 1.5, d = 16, yh = 620, f = 1700, cx = W / 2, rot = 0, pivot = [0, 0] } = {}) {
  const k = (Z = 0) => f / Math.max(NEAREST, Z + d);
  const X = (worldX, Z = 0) => cx + (worldX - x) * k(Z);
  const Y = (worldY, Z = 0) => yh + (h - worldY) * k(Z);
  const turn = (worldX, Z) => {
    const across = worldX - pivot[0];
    const away = Z - pivot[1];
    return [pivot[0] + across * Math.cos(rot) - away * Math.sin(rot), pivot[1] + across * Math.sin(rot) + away * Math.cos(rot)];
  };
  return {
    x, h, d, yh, f, rot, k, X, Y, turn,
    pt: (worldX, worldY, Z) => [X(worldX, Z), Y(worldY, Z)],
    fl(worldX, Z) {
      const [turnedX, turnedZ] = turn(worldX, Z);
      const visibleZ = Math.max(0.35 - d, turnedZ); // never behind the lens
      return [X(turnedX, visibleZ), Y(0, visibleZ)];
    },
    on: (ctx, worldX, Z, draw, worldY = 0) => scaled(ctx, X(worldX, Z), Y(worldY, Z), k(Z), (c) => draw(c, k(Z))),
  };
}

/**
 * The same camera, given by what you want to see: the floor spot `at` [X, Z] sits at screen point `px`, with k px per metre.
 * tilt = how steeply we look down (.15 eye level … 1 almost from above). All values can be animated, for k interpolate its logarithm.
 */
export function orbitStage({ at = [0, 0], px = [960, 800], k = 200, tilt = 0.2, rot = 0, f = 1700 } = {}) {
  const distance = f / k;
  return stage({ x: at[0] - (px[0] - W / 2) / k, h: tilt * distance, d: distance - at[1], yh: px[1] - tilt * f, f, rot, pivot: at });
}

/**
 * Parallax for pictures without a floor. cam = { x, y in px, z zoom, r roll }. depth 1 moves with the camera, .3 is far away, 1.6 is close to the lens.
 */
export function layer(ctx, cam, depth, draw) {
  const zoom = 1 + ((cam.z ?? 1) - 1) * (0.35 + 0.65 * depth);
  withUnit(zoom, () => {
    ctx.save();
    ctx.translate(W / 2, H / 2);
    if (cam.r) ctx.rotate(cam.r);
    ctx.scale(zoom, zoom);
    ctx.translate(-W / 2 - (cam.x || 0) * depth, -H / 2 - (cam.y || 0) * depth);
    draw(ctx);
    ctx.restore();
  });
}

/** One clean zoom between two framings { s, x, y } (s = size, x and y = screen position of the origin), about the one point that both share */
export function zoomTo(from, to, share) {
  const s = Math.exp(mix(Math.log(from.s), Math.log(to.s), share));
  const change = from.s - to.s;
  if (Math.abs(change) < 1e-4 * from.s) return { s: from.s, x: mix(from.x, to.x, share), y: mix(from.y, to.y, share) };
  const axis = (a, b) => a + ((from.s - s) * (b - a)) / change;
  return { s, x: axis(from.x, to.x), y: axis(from.y, to.y) };
}

/** The breath of the camera over the whole film, so that no picture ever freezes */
export const cameraFloat = (t) => ({
  z: 1.03 + 0.008 * Math.sin(t * 0.31 + 0.7) + 0.003 * Math.sin(t * 0.83),
  x: 12 * Math.cos(t * 0.43 + 0.4 * Math.sin(t * 0.17)),
  y: 7 * Math.sin(t * 0.37),
  r: 0.0018 * Math.sin(t * 0.27 + 2),
});
