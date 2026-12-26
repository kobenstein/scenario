// The ways from one picture of the ending into the next.
import { halo, lin, mix, s2, withUnit } from '../../../../bausatz/index.mjs';
import { smooth } from './passage.mjs';
import { lightOver, ringOfLight } from './s2_light.mjs';
import { drawingInKitchen } from './s6_kitchen.mjs';

// ── transforms as [a, b, c, d, e, f], like ctx.transform ──
export const joined = (m, n) => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
export const reversed = ([a, b, c, d, e, f]) => {
  const det = a * d - b * c;
  return [d / det, -b / det, -c / det, a / det, (c * f - d * e) / det, (b * e - a * f) / det];
};
export const through2 = (m, [x, y]) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
export const sizeOf = ([a, b, c, d]) => Math.sqrt(Math.abs(a * d - b * c));
/** From one transform to another as one zoom: the size grows evenly for the eye, the point `on` travels with it on a straight line */
export function between(from, to, share, on) {
  const [s0, s1] = [sizeOf(from), sizeOf(to)];
  const size = Math.exp(mix(Math.log(s0), Math.log(s1), share));
  const along = Math.abs(s1 - s0) < 1e-6 ? share : (size - s0) / (s1 - s0);
  const turn = [0, 1, 2, 3].map((i) => size * mix(from[i] / s0, to[i] / s1, share));
  const [p0, p1] = [through2(from, on), through2(to, on)];
  const [x, y] = [mix(p0[0], p1[0], along), mix(p0[1], p1[1], along)];
  return [...turn, x - turn[0] * on[0] - turn[2] * on[1], y - turn[1] * on[0] - turn[3] * on[1]];
}
/** Draws under a transform, the grain keeps its size */
export function under(ctx, m, draw) {
  ctx.save();
  ctx.transform(...m);
  withUnit(sizeOf(m), () => draw(ctx));
  ctx.restore();
}

/** S.02 → S.03 · Down to the drawing that lies on the table. In the light of its door the real bus appears, at the same place */
export function intoTheDrawing(ctx, u, before, after, t, s) {
  if (u === 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const lies = drawingInKitchen(t, s);
  const share = smooth(0, 1, u);
  const door = [1331, 480];
  const now = between(lies, [1, 0, 0, 1, 0, 0], share, door);
  under(ctx, joined(now, reversed(lies)), before);
  const open = lin(0.44, 1, u);
  if (open <= 0) return;
  const [x, y] = through2(now, door);
  const r = 60 * s2(lin(0, 0.2, open)) + 2050 * open ** 2.4;
  lightOver(ctx, 'the real bus', (c) => under(c, now, after), ringOfLight(x, y, 0, r, 30 + 0.22 * r));
  halo(ctx, x, y, 1.25 * r + 60, '#ffd488', 0.7 * Math.sin(Math.PI * Math.min(1, 1.25 * open)), { grain: 0.4 });
}
