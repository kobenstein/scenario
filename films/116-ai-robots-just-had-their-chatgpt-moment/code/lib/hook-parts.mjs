// Small helpers of the hook: looking through one picture into the next, shadows of hands, rods and discs that lie on something.
import { canvas, clamp, form, freeze, H, memo, mix, rgba, scaled, W } from '../../../../bausatz/index.mjs';
import { handS, handT } from './hands.mjs';
import { capsule, flatMatter, oval, part } from './matter.mjs';

// ── one picture inside another ──
/** From one such look to another on the shortest way: one spot of the picture stays where it is while everything grows or shrinks round it. share 0..1 */
export function glideTo(from, to, share) {
  const s = Math.exp(mix(Math.log(from.s), Math.log(to.s), share));
  const change = to.s - from.s;
  const axis = (a, b, half) => {
    const [start, end] = [half - a * from.s, half - b * to.s]; // where the corner of the picture lies on the screen
    return Math.abs(change) < 1e-4 ? mix(a, b, share) : (half - (start + ((s - from.s) * (end - start)) / change)) / s;
  };
  return { s, x: axis(from.x, to.x, W / 2), y: axis(from.y, to.y, H / 2) };
}
/** Draws a picture so that its point x, y stands in the middle of the frame, s times as large and turned by rot */
export const through = (ctx, { x, y, s, rot = 0 }, draw) => scaled(ctx, W / 2, H / 2, s, (c) => { c.translate(-x, -y); draw(c); }, rot);
/**
 * Picture B holds a small copy of picture A: cell = { x, y, w, rot } = where its middle lies in B, how wide it is there, how it is turned.
 * v = 0: A fills the frame exactly. v = 1: B fills the frame exactly. window(c, v) = the outline (path in units of B) through which A is seen, show = how much of A is there
 */
export function nested(ctx, v, { cell, outer, inner, window = null, show = 1, turned = v }) {
  const { x, y, w, rot = 0 } = cell;
  const view = glideTo({ s: W / w, x, y }, { s: 1, x: W / 2, y: H / 2 }, v);
  through(ctx, { ...view, rot: -rot * (1 - turned) }, (c) => {
    outer(c);
    if (show <= 0) return;
    c.save();
    c.beginPath();
    if (window) window(c, v);
    else c.rect(x - w, y - w, 2 * w, 2 * w);
    c.clip();
    c.globalAlpha *= show;
    scaled(c, x, y, w / W, (q) => { q.translate(-W / 2, -H / 2); inner(q); }, rot);
    c.restore();
  });
}

// ── hands and their shadows ──
const FLAT = { shell: flatMatter('#050820'), joint: flatMatter('#050820'), skin: null };
/** The shadow of a hand from above (or from the side with view = handS) as one flat shape. Same x, y, size, angle, mirror as the hand, pose = a name */
export function handShade(ctx, x, y, size, { pose = 'rest', angle = 0, mirror = false, arm = 420, armR = [33, 60], alpha = 0.5, side = false } = {}) {
  if (alpha <= 0) return;
  const [w, h] = [arm + 300, 420];
  const picture = memo(`hand shade ${pose} ${mirror} ${arm} ${armR} ${side}`, () => {
    const [made, c] = canvas(w * 1.6, h * 1.6);
    c.scale(1.6, 1.6);
    if (side) handS(c, arm + 20, h / 2, 1, { who: FLAT, pose, arm, armR, flip: false });
    else handT(c, arm + 20, h / 2, 1, { who: FLAT, pose, arm, armR, mirror });
    return freeze(made);
  });
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(size, size);
  ctx.drawImage(picture, -arm - 20, -h / 2, w, h);
  ctx.restore();
}

// ── things that lie on something, with their shadow. at = lamp ──
const SHADE = rgba('#070a26', 0.5);
export const rod = (c, a, b, ra, rb, light, at, options) => {
  form(c, capsule([a[0] + 5, a[1] + 7], [b[0] + 5, b[1] + 7], ra, rb), SHADE);
  part(c, capsule(a, b, ra, rb), light, at, options);
};
export const disc = (c, x, y, r, light, at, options) => {
  form(c, oval([x + r * 0.09, y + r * 0.13], r), SHADE);
  part(c, oval([x, y], r, r, 0, 60), light, at, { edge: 0.05, wrap: 0.36, ...options });
};
export const slab = (c, outline, light, at, options) => {
  form(c, outline.map(([x, y, k]) => [x + 6, y + 9, k]), SHADE);
  part(c, outline, light, at, options);
};
