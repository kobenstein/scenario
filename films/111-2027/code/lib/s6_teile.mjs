// What several pictures of the ending share: transforms, type on any surface, a cone of light, planes in a small world, a page that opens round a thing.
import { canvas, clamp, form, halo, memo, mix, mixHex, rgba, sh, type, widthOf, withUnit } from '../../../../bausatz/index.mjs';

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

const BEFORE = { left: 0, center: 0.5, right: 1 };
/**
 * Type on any surface, letter by letter: place(s, v) → [x, y] on the screen, s = how far along the base line, v = how far above it, both in the measure of `size`.
 * sp = space between the letters in em · there(i, share of the way) 0..1 = how much of letter i can be seen · rise = so many em it comes up from below · everything else as in type()
 * Returns the length of the line in the measure of `size`
 */
export function typeOn(ctx, place, text, { size = 1, font = 'serif', weight = 600, sp = 0, align = 'center', color = '#f3efe2', a = 1, there = null, rise = 0 } = {}) {
  const style = { size: 100, font, weight };
  const one = size / 100;
  const letters = [...text];
  const wide = letters.map((letter) => (letter === ' ' ? 26 : widthOf(ctx, letter, style)) + 100 * sp);
  const all = wide.reduce((sum, value) => sum + value, 0) - 100 * sp;
  let gone = -all * (BEFORE[align] ?? 0);
  letters.forEach((letter, i) => {
    const middle = (gone + (wide[i] - 100 * sp) / 2) * one;
    gone += wide[i];
    if (letter === ' ') return;
    const share = there ? clamp(there(i, i / Math.max(1, letters.length - 1))) : 1;
    if (share <= 0) return;
    const low = -rise * size * (1 - share);
    const e = 0.2 * size;
    const [left, right, foot, top] = [place(middle - e, low), place(middle + e, low), place(middle, low), place(middle, low + e)];
    const [ax, ay] = [((right[0] - left[0]) / (2 * e)) * one, ((right[1] - left[1]) / (2 * e)) * one];
    const [bx, by] = [((foot[0] - top[0]) / e) * one, ((foot[1] - top[1]) / e) * one];
    if (![ax, ay, bx, by].every(Number.isFinite)) return;
    withUnit(Math.max(1e-3, Math.hypot(ax, ay)), () => {
      ctx.save();
      ctx.transform(ax, ay, bx, by, foot[0], foot[1]);
      type(ctx, letter, 0, 0, { ...style, align: 'center', color, a: a * share });
      ctx.restore();
    });
  });
  return all * one;
}
/**
 * Type whose letters travel, each on its own: way(i, [x, y], share) → { x, y, size, turn, a } or null = not there. [x, y] = the place of the letter in the finished line (middle, base line), size = 1 there.
 * at = { x, y, size, font, weight, sp (em), align, color } of the finished line
 */
export function flyingType(ctx, text, { x, y, size, font = 'serif', weight = 600, sp = 0, align = 'center', color = '#f3efe2' }, way) {
  const style = { size, font, weight };
  const letters = [...text];
  const wide = letters.map((letter) => (letter === ' ' ? 0.27 * size : widthOf(ctx, letter, style)) + sp * size);
  const all = wide.reduce((sum, value) => sum + value, 0) - sp * size;
  let gone = x - all * (BEFORE[align] ?? 0);
  letters.forEach((letter, i) => {
    const middle = gone + (wide[i] - sp * size) / 2;
    gone += wide[i];
    if (letter === ' ') return;
    const now = way(i, [middle, y], i / Math.max(1, letters.length - 1));
    if (!now || !(now.a > 0) || !(now.size > 0)) return;
    withUnit(now.size, () => {
      ctx.save();
      ctx.translate(now.x, now.y);
      ctx.rotate(now.turn ?? 0);
      ctx.scale(now.size, now.size);
      type(ctx, letter, 0, 0, { ...style, align: 'center', color: now.color ?? color, a: now.a });
      ctx.restore();
    });
  });
}
/** A line of points on the screen as place() for typeOn(): s in px along it, v in px to its left side (up, when it runs to the right) */
export function wayOf(points) {
  const far = [0];
  for (let i = 1; i < points.length; i++) far.push(far[i - 1] + Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]));
  const place = (s, v = 0) => {
    let i = 1;
    while (i < points.length - 1 && far[i] < s) i++;
    const [[x0, y0], [x1, y1]] = [points[i - 1], points[i]];
    const long = far[i] - far[i - 1] || 1;
    const u = (s - far[i - 1]) / long;
    const [nx, ny] = [(y1 - y0) / long, -(x1 - x0) / long];
    return [mix(x0, x1, u) + nx * v, mix(y0, y1, u) + ny * v];
  };
  return Object.assign(place, { long: far.at(-1) });
}

/** Light that one can see in the air: from the short edge a–b (at the lamp) to the wide edge c–d. Strong at the lamp, gone in grain at `reach` of the way */
export function coneOfLight(ctx, [a, b], [c, d], colour, alpha, { reach = 1.05, hardness = 1.3 } = {}) {
  if (alpha <= 0) return;
  const [from, to] = [[mix(a[0], b[0], 0.5), mix(a[1], b[1], 0.5)], [mix(c[0], d[0], 0.5), mix(c[1], d[1], 0.5)]];
  const smooth = ctx.createLinearGradient(...from, ...to);
  smooth.addColorStop(0, rgba(colour, 0.62 * alpha));
  smooth.addColorStop(0.35, rgba(colour, 0.3 * alpha));
  smooth.addColorStop(1, rgba(colour, 0.05 * alpha));
  form(ctx, [a, b, c, d], null, (q) => { q.fillStyle = smooth; q.fillRect(-4000, -4000, 9000, 9000); }, sh(...from, mix(from[0], to[0], reach), mix(from[1], to[1], reach), colour, 0.42 * alpha, hardness));
}

/** A soft dark spot that ties a thing to the ground */
export const underneath = (ctx, x, y, r, colour = '#0a0a2a', alpha = 0.6, flat = 0.24) => halo(ctx, x, y, r, colour, alpha, { flat, op: 'source-over', grain: 0.2 });

/** A page as large as the picture, wiped and ready: for a picture that is needed twice in one frame. key = one per use */
export function page(ctx, key, draw) {
  const { width, height } = ctx.canvas;
  const [sheet, c] = memo(`page of the ending ${key} ${width}`, () => canvas(width, height));
  c.reset();
  c.setTransform(ctx.getTransform());
  draw(c);
  return sheet;
}
/** Lays a page() down pixel by pixel */
export function layDown(ctx, sheet, a = 1) {
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha *= a;
  ctx.drawImage(sheet, 0, 0);
  ctx.restore();
}

/** A colour that changes in steps, so that the pictures of the grain are used again */
export const inSteps = (from, to, share, steps = 12) => mixHex(from, to, Math.round(clamp(share) * steps) / steps);

/** Draws with grain of one scale: `fixed` = px per unit as the grain shall see it, `now` = as it is. When a slow camera passes a step of the kit, the pattern of a whole surface else changes in a single frame */
export const evenGrain = (fixed, now, draw) => withUnit(fixed / now, draw);

/** The head of somebody we see from behind, for personF: it turns to the side, −1 | 1, and shows us the more of a cheek the further it turns. With away: 1 alone the turn has no effect */
export const glance = (turn) => ({ turn, away: 1 - 0.62 * Math.abs(turn) });
