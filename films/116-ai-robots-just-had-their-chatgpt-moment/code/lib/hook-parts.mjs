// Small helpers of the hook: looking through one picture into the next, shadows of hands, rods and discs that lie on something.
import { canvas, form, freeze, H, limb, memo, mix, rgba, scaled, spline, W } from '../../../../bausatz/index.mjs';
import { handS, handT } from './hands.mjs';
import { capsule, elbow, flatMatter, oval, part, towards } from './matter.mjs';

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

/**
 * A way that paints the two pictures itself, without a jump at its ends: for the first and the last moment (in seconds) the finished picture still lies over it and clears. For light and shade that differ a little, not for things in another place
 */
export const settled = (way, { first = 0.034, last = 0.034 } = {}) => ({ ...way, fn(ctx, u, before, after, ...rest) {
  way.fn(ctx, u, before, after, ...rest);
  for (const [picture, there] of [[before, 1 - (u * way.dur) / first], [after, 1 - ((1 - u) * way.dur) / last]]) {
    if (!(there > 0)) continue;
    ctx.save();
    ctx.globalAlpha *= there;
    picture(ctx);
    ctx.restore();
  }
} });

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

/**
 * The arm of a person who is large in the picture: a sleeve from shoulder to wrist and a hand from the side. who = YOURS or palmOf(…), wide = half widths of the sleeve at shoulder and wrist in px, size = px per unit of the hand (handS)
 * bend 1 | −1 = to which side the elbow points · long = length of both halves · turn = the hand bent against the forearm · flip = the thumb side turned over · hand(ctx, x, y, angle) = draw another hand there. Returns the angle of the forearm
 */
export function sleeve(ctx, shoulder, wrist, { who, wide = [46, 30], size = 0.8, bend = 1, long = null, pose = 'rest', turn = 0, flip = false, lamp, light, inside = null, hand = null }) {
  const reach = Math.hypot(wrist[0] - shoulder[0], wrist[1] - shoulder[1]);
  const [upper, fore] = long ?? [reach * 0.54, reach * 0.52];
  const joint = elbow(shoulder, wrist, upper, fore, bend);
  const way = Math.atan2(wrist[1] - joint[1], wrist[0] - joint[0]);
  const cuff = towards(wrist, way, -14 * size);
  part(ctx, limb(spline([shoulder, joint, cuff], 30), [wide[0], mix(...wide, 0.45), wide[1]], 80), who.sleeve, lamp, { edge: 0.07, wrap: 0.44, ...light });
  form(ctx, oval(cuff, wide[1] * 0.24, wide[1] * 0.98, way), who.sleeve.dark);
  if (hand) hand(ctx, ...wrist, way);
  else handS(ctx, ...wrist, size, { who, pose, angle: flip ? way + turn - Math.PI : way + turn, flip, lamp, arm: 0, light, inside });
  return way;
}

/** What a hand of handS() holds, drawn in the picture instead of in the hand: handS(ctx, x, y, size, { angle, flip, inside: inHand(x, y, size, angle, flip, (c) => …) }) */
export const inHand = (x, y, size, angle, flip, draw) => (c) => {
  c.save();
  if (flip) c.scale(-1, 1);
  c.rotate(-angle);
  c.scale(1 / size, 1 / size);
  c.translate(-x, -y);
  draw(c);
  c.restore();
};
