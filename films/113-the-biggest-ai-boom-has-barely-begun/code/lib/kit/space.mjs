// lib/kit/space.mjs · where things stand: a camera over a floor measured in metres, and flat layers with parallax for pictures without a floor.
import { H, W } from '../../engine.mjs';
import { scaled, zoomed } from './grain.mjs';

// stage({x, h, d, yh, f, cx, rot, pivot}): the camera stands at x, h metres high, d metres in front of the plane Z = 0 and looks straight ahead. X = right, Y = up, Z = away from us.
//   yh = height of the horizon on the screen (move it to look up or down, lines stay upright) · f = focal length in px · cx = middle of the picture · rot = the camera has walked round pivot [X, Z]
// It returns k(Z) px per metre at that depth · X(x, Z), Y(y, Z), pt(x, y, Z) = a point on the screen · fl(x, Z) = a point of the floor and turn(x, Z) its place after the walk (for all that lies on the ground)
//   on(ctx, x, Z, draw, y): draw(c, px per metre) with the origin at that spot, in metres
export function stage({ x = 0, h = 1.5, d = 16, yh = 620, f = 1700, cx = W / 2, rot = 0, pivot: [px, pz] = [0, 0] } = {}) {
  const cos = Math.cos(rot), sin = Math.sin(rot), k = (Z = 0) => f / Math.max(.05, Z + d);
  const X = (side, Z = 0) => cx + (side - x) * k(Z), Y = (up, Z = 0) => yh + (h - up) * k(Z);
  const turn = (side, Z) => [px + cos * (side - px) - sin * (Z - pz), pz + sin * (side - px) + cos * (Z - pz)];
  return {
    x, h, d, yh, f, rot, k, X, Y, turn,
    pt: (side, up, Z) => [X(side, Z), Y(up, Z)],
    fl: (side, Z) => { const [a, b] = turn(side, Z), near = Math.max(.35 - d, b); return [X(a, near), Y(0, near)]; },
    on: (ctx, side, Z, draw, up = 0) => { const size = k(Z); scaled(ctx, X(side, Z), Y(up, Z), size, (c) => draw(c, size)); },
  };
}
// orbitStage: the same camera, told by what it should see. The floor spot `at` appears at `px` on the screen with k px per metre; tilt = how steeply we look down (.15 eye level … 1 almost from above).
// All of these blend well from one view to the next (blend the logarithm of k)
export function orbitStage({ at = [0, 0], px = [960, 800], k = 200, tilt = .2, rot = 0, f = 1700 } = {}) {
  const away = f / k;
  return stage({ x: at[0] - (px[0] - W / 2) / k, h: tilt * away, d: away - at[1], yh: px[1] - tilt * f, f, rot, pivot: at });
}
// layer(ctx, {x, y, z, r}, depth, draw): the camera is x, y px off the middle, zoomed z, rolled r. depth 1 moves with it, .3 is far away, 1.6 close to the lens
export function layer(ctx, { x = 0, y = 0, z = 1, r = 0 }, depth, draw) {
  const zoom = 1 + (z - 1) * (.35 + .65 * depth), [mx, my] = [W / 2, H / 2];
  zoomed(zoom, () => { ctx.save(); ctx.translate(mx, my); ctx.rotate(r); ctx.scale(zoom, zoom); ctx.translate(-mx - depth * x, -my - depth * y); draw(ctx); ctx.restore(); });
}
