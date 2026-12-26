// The ways from one picture of the ending into the next.
import { form, H, halo, lin, mix, mixHex, rgba, s2, scaled, sh, W, withUnit } from '../../../../bausatz/index.mjs';
import { smooth, timesOf } from './passage.mjs';
import { lightOver, ringOfLight } from './s2_light.mjs';
import { doorAt } from './s6_bus.mjs';
import { STRUT } from './s6_cab.mjs';
import { eveningAt, father, receiverAt } from './s6_father.mjs';
import { drawingInKitchen } from './s6_kitchen.mjs';
import { LYING, palm, receiverAlone } from './s6_palm.mjs';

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

/** S.03 → S.04 · The door of the bus closes, the evening lies in its panes, and it is the window in your father's living room */
export function doorIsWindow(ctx, u, before, after, t, s) {
  if (u === 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const door = doorAt(t, s);
  const { box } = eveningAt(t, s);
  const middle = ([x0, x1, y0, y1]) => [(x0 + x1) / 2, (y0 + y1) / 2];
  const [from, to] = [middle(door), middle(box)];
  const share = smooth(0.14, 0.92, u);
  const size = mix((door[3] - door[2]) / (box[3] - box[2]), 1, share);
  const [cx, cy] = [mix(from[0], to[0], share), mix(from[1], to[1], share)];
  under(ctx, [1, 0, 0, 1, cx - from[0], cy - from[1]], before);
  const wide = mix(door[1] - door[0], (box[1] - box[0]) * size, s2(lin(0.16, 0.5, u)));
  const high = (box[3] - box[2]) * size;
  const [x0, x1, y0, y1] = [cx - wide / 2, cx + wide / 2, cy - high / 2, cy + high / 2];
  const closed = s2(lin(0, 0.3, u));
  const halves = [[x0, mix(x0 + 24, mix(x0, x1, mix(0.5, 0.279, share)), closed)], [mix(x1 - 24, mix(x0, x1, mix(0.5, 0.279, share)), closed), x1]];
  const glass = 0.5 * closed;
  for (const [a, b] of halves) form(ctx, (q) => q.rect(a, y0, b - a, high), rgba('#2a2f86', glass), sh(0, y1, 0, y0 + 0.4 * high, '#e98f74', 0.55 * closed));
  const open = lin(0.2, 1, u);
  if (open > 0) {
    const r = 470 * s2(lin(0, 0.42, open)) + 1650 * lin(0.36, 1, open) ** 1.9;
    lightOver(ctx, 'the evening behind the door', (c) => under(c, [size, 0, 0, size, cx - to[0] * size, cy - to[1] * size], after), ringOfLight(cx, cy, 0, r, 40 + 0.16 * r));
  }
  const still = 1 - s2(lin(0.62, 0.86, u)); // the frame of the door goes over into the frame of the window, which is at the same place by then
  if (still <= 0) return;
  ctx.save();
  ctx.globalAlpha *= still;
  const tone = mixHex('#2a1a44', '#4d4296', share);
  const f = mix(20, 26 * size, share);
  form(ctx, (q) => {
    for (const [a, b] of halves) {
      q.rect(a - 1, y0, 0.55 * f, high);
      q.rect(b - 0.55 * f + 1, y0, 0.55 * f, high);
      q.rect(a, y0 + 0.262 * high, b - a, 0.62 * f);
      q.rect(a, y0, b - a, 0.55 * f);
      q.rect(a, y1 - 0.55 * f, b - a, 0.55 * f);
    }
    q.rect(x0 - f, y0 - f, wide + 2 * f, f);
    q.rect(x0 - f, y1, wide + 2 * f, f);
    q.rect(x0 - f, y0, f, high);
    q.rect(x1, y0, f, high);
  }, tone, sh(x0 - 40, 0, x0 + 0.5 * wide, 0, '#c98a5c', 0.7 * (1 - share)));
  ctx.restore();
}

/** S.05 → S.06 · The receiver leaves her telephone and comes to you. Round it your world opens, and it lies in your hand */
export function receiverToHand(ctx, u, before, after, t, s) {
  if (u === 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const next = timesOf(s, 'S.06', 'S.07');
  const from = receiverAt(t, s);
  const share = smooth(0.04, 0.96, u);
  const size = Math.exp(mix(Math.log(from[2]), Math.log(LYING.size), share));
  const lies = LYING.at(t, next);
  const [x, y] = [mix(from[0], lies[0], share), mix(from[1], lies[1], share) - 150 * Math.sin(Math.PI * share)];
  father(ctx, t, s, { lifted: true });
  const open = lin(0.26, 1, u);
  if (open > 0) {
    const r = 130 * s2(lin(0, 0.24, open)) + 1700 * open ** 2.1;
    lightOver(ctx, 'your hand under the receiver', (c) => palm(c, t, next, { lying: false }), ringOfLight(x, y + 30 * size, 0, r, 40 + 0.2 * r));
    halo(ctx, x, y + 30 * size, r + 90, '#ffd9a0', 0.55 * Math.sin(Math.PI * Math.min(1, 1.2 * open)), { grain: 0.4 });
  }
  scaled(ctx, x, y, size, receiverAlone, 0.34 * Math.sin(Math.PI * share));
}

/** S.06 → S.07 · A copper bar of the great lever passes right before us. Behind it is the cab of the tower, and the bar stays as the strut of its window */
export function barIsStrut(ctx, u, before, after) {
  if (u === 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const share = smooth(0, 1, u);
  // its two edges, at the top and at the bottom of the picture
  const edge = (top, side) => {
    const [x, half] = top ? [STRUT.top[0], STRUT.wide[0]] : [STRUT.bottom[0], STRUT.wide[1]];
    const goal = [x + (side < 0 ? -half : 0) - (top ? 0 : 40), x + (side < 0 ? -half : 0)][top ? 1 : 0];
    const start = W + (side < 0 ? 60 : 560) + (top ? 120 : 0);
    const early = side < 0 ? smooth(0, 0.9, u) : share;
    return mix(start, goal, early);
  };
  const bar = [[edge(true, -1), -40], [edge(true, 1), -40], [edge(false, 1), H + 40], [edge(false, -1), H + 40]];
  const middle = (bar[0][0] + bar[1][0] + bar[2][0] + bar[3][0]) / 4;
  scaled(ctx, 0, 0, 1, (c) => { c.translate(-0.28 * (W - middle) * share, 0); before(c); });
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(bar[1][0] - 2, -40);
  ctx.lineTo(W + 700, -40);
  ctx.lineTo(W + 700, H + 40);
  ctx.lineTo(bar[2][0] - 2, H + 40);
  ctx.closePath();
  ctx.clip();
  scaled(ctx, 0, 0, 1, (c) => { c.translate(0.12 * Math.max(0, middle - STRUT.top[0]), 0); after(c); });
  ctx.restore();
  const copper = 1 - s2(lin(0.5, 0.96, u));
  const tone = (a, b) => mixHex(b, a, copper);
  const [left, right] = [Math.min(bar[0][0], bar[3][0]), Math.max(bar[1][0], bar[2][0])];
  form(ctx, bar.map(([x, y]) => [x, y, 1]), tone('#c56f3c', '#1d1140'), sh(left - 10, 0, mix(left, right, 0.55), 0, tone('#4a1f28', '#0f0a2c'), 0.9), sh(right + 6, 0, mix(right, left, 0.4), 0, tone('#ffd9a0', '#e89a62'), 0.8));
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
