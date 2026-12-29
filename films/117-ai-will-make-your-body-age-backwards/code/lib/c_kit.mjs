// Station C, what every picture of it uses: painted grounds, framings of the camera and the ways from one picture into the next.
import { canvas, clamp, H, lin, memo, mix, morph, plate, q4, resample, s2, scaled, trace, W, zoomTo } from '../../../../bausatz/index.mjs';

/** The whole page with a margin for the camera, as points for a clip or form(): 160 points that start at the middle of the top edge */
const PAGE = resample([[W / 2, -140], [W + 200, -140], [W + 200, H + 140], [-200, H + 140], [-200, -140]], 160);
export const box = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
/** Outline of a box for morphs, starts at the middle of its top edge like circlePts and PAGE */
export const boxPts = (x, y, w, h) => resample([[x + w / 2, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]], 160);
export const clipTo = (ctx, points) => {
  ctx.beginPath();
  if (typeof points === 'function') points(ctx);
  else trace(ctx, points);
  ctx.clip();
};
/** Something with its own transparency, only for flat things of one piece */
export const faded = (ctx, alpha, draw) => {
  if (alpha <= 0.003) return;
  ctx.save();
  ctx.globalAlpha *= clamp(alpha);
  draw(ctx);
  ctx.restore();
};

/** A whole picture painted on a page of its own and put down in one stroke, for transitions that need a picture in another state than before() and after() give it */
export function paged(ctx, draw) {
  const [page, c] = memo('c page', () => ({ pair: canvas() })).pair;
  c.reset();
  c.setTransform(ctx.getTransform());
  draw(c);
  ctx.save();
  ctx.resetTransform();
  ctx.drawImage(page, 0, 0);
  ctx.restore();
}

/** A graded ground for the whole page with 120 px to spare on every side. value(x, y) in px of the page → 0..1 */
export function ground(ctx, key, value, stops, { grain = 0.3, seed = 3, alpha = 1, step = 8 } = {}) {
  const picture = memo(`c ground ${key}`, () => plate(W + 240, H + 240, (x, y) => value(x - 120, y - 120), stops, { grain, seed, step }));
  faded(ctx, alpha, (c) => c.drawImage(picture, -120, -120));
}
/** Light that falls off around a point, for ground(): 1 in the middle, 0.37 at `reach` */
export const near = (x, y, cx, cy, reach, flat = 1, power = 1.3) => Math.exp(-((Math.hypot(x - cx, (y - cy) / flat) / reach) ** power));

// ── framings: { s, x, y }, a point p of the picture lies at s * p + (x, y) ──
export const HOME = { s: 1, x: 0, y: 0 };
/** The framing in which the point (px, py) lies at (sx, sy), s times as large */
export const on = (px, py, s, sx = W / 2, sy = H / 2) => ({ s, x: sx - s * px, y: sy - s * py });
export const through = (cam, [x, y]) => [cam.s * x + cam.x, cam.s * y + cam.y];
/** The slow way of the camera towards (x, y) through a picture of the seconds a to b. It starts after the transition before, so that the picture begins as it is drawn */
export const push = (t, { a, b }, amount, x = W / 2, y = H / 2) => on(x, y, 1 + amount * lin(a + 0.8, b + 0.7, t), x, y);
export const shot = (ctx, cam, draw) => (Math.abs(cam.s - 1) < 1e-5 && Math.hypot(cam.x, cam.y) < 0.02 ? draw(ctx) : scaled(ctx, cam.x, cam.y, cam.s, draw));

/**
 * One picture lies inside a thing of the other: the camera goes in until it fills the page. Turned round (u from 1 to 0, pictures swapped) a picture shrinks into a thing.
 * shape = outline of the thing in the outer picture, 160 points from its top on · a = [x, y, width] what of the outer picture lies on b = [x, y, width] of the inner one, (x, y) = middle
 * show = [from, to] in u, in which the inner picture appears in the thing · open = [from, to] in u, in which the outline of the thing gives way to the whole page
 * over(ctx, cam, u) draws on top, with the framing of the outer picture
 */
export function dive(ctx, u, outer, inner, { shape, a, b = [W / 2, H / 2, W], show = [0, 0.3], open = [0.45, 0.95], ease = q4, over = null }) {
  if (u <= 0) return outer(ctx);
  if (u >= 1) return inner(ctx);
  const size = b[2] / a[2];
  const cam = zoomTo(HOME, on(a[0], a[1], size, b[0], b[1]), ease(u));
  const wide = s2(lin(...open, u));
  const seen = s2(lin(...show, u));
  if (wide < 1 || seen < 1) shot(ctx, cam, outer);
  const outline = morph(shape.map((point) => through(cam, point)), PAGE, wide);
  ctx.save();
  clipTo(ctx, outline);
  ctx.globalAlpha *= seen;
  const inside = cam.s / size;
  shot(ctx, { s: inside, x: cam.s * a[0] + cam.x - inside * b[0], y: cam.s * a[1] + cam.y - inside * b[1] }, inner);
  ctx.restore();
  over?.(ctx, cam, u);
  return undefined;
}
/** The other way round: the old picture shrinks into a thing of the new one. All options as in dive(), a and shape belong to the new picture. */
export const shrink = (ctx, u, before, after, options) => dive(ctx, 1 - u, after, before, options);

/**
 * One thing stands in both pictures and carries the page from one to the other: it moves from its place in the old to its place in the new one, both pictures move with it,
 * and while it is alone in front the old one gives way. from, to = [x, y, size] · draw(ctx, x, y, size, u) paints the thing over both · fade = [from, to] in u
 * land = [come, leave] in u: until and from when the pictures show the thing themselves, 0 = the old picture does not have it
 */
export function carry(ctx, u, before, after, { from, to, draw, fade = [0.32, 0.68], ease = q4, bow = 0, keep = 0.35, land = [0.1, 0.9] }) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const e = ease(u);
  const size = Math.exp(mix(Math.log(from[2]), Math.log(to[2]), e));
  const [x, y] = [mix(from[0], to[0], e), mix(from[1], to[1], e) - bow * Math.sin(Math.PI * e)];
  const late = (target, own) => Math.exp(Math.log(size / own) * (1 - keep)) * target; // the pictures grow a little less than the thing
  const seen = s2(lin(...fade, u));
  if (seen < 1) shot(ctx, on(from[0], from[1], late(1, from[2]), x, y), before);
  if (seen > 0) faded(ctx, seen, (c) => shot(c, on(to[0], to[1], Math.max(late(1, to[2]), coverOf(to, x, y)), x, y), after));
  faded(ctx, (land[0] ? s2(lin(0, land[0], u)) : 1) * (1 - s2(lin(land[1], 1, u))), (c) => draw(c, x, y, size, u));
  return undefined;
}
/** The smallest size at which a picture hung at (x, y) by its point `to` still covers the page, with the 120 px margin of ground() */
const coverOf = ([px, py], x, y) => Math.max(x / (px + 118), y / (py + 118), (W - x) / (W + 118 - px), (H - y) / (H + 118 - py));
