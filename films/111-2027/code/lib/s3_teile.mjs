// What several pictures of station 3 share: type that glides, the furnace crew, arms that end where a thing is, long shadows on any ground, and boards with words on them.
import { art, blob, circlePts, clamp, dress, flatLook, form, limb, mix, mixHex, orb, P, rgba, scaled, sh, trace, type as levelType } from '../../../../bausatz/index.mjs';
import { handShape, joint } from '../../../../bausatz/person-parts.mjs';

// ── type that glides ──
/** The least slant that the drawing library takes for one */
const SLANT = 0.0006;
/**
 * type() of the kit, for words on things that drift or grow slowly. The drawing library puts the foot of a level line on whole pixels, so the words tick up and down on their sign (measured in 3.53: a whole pixel in one frame, three times in three seconds).
 * With a slant that nobody sees, less than a pixel on the width of a line, it lets them glide.
 */
export function type(ctx, text, x, y, style) {
  const { b, d } = ctx.getTransform();
  if (Math.abs(b) > SLANT) return levelType(ctx, text, x, y, style); // it is not level anyway
  const slant = (b < 0 ? -SLANT : SLANT) / (d || 1);
  ctx.save();
  ctx.transform(1, slant, 0, 1, 0, -slant * x);
  levelType(ctx, text, x, y, style);
  ctx.restore();
}

// ── who works at the furnace ──
/** The green suits and blue gloves are the ones of the real crew in clip C4 */
export const CREW = dress(['#35594c', '#d6efb0', '#132b2c'], 'light', { hair: '#2a1c18' });
/** The same for somebody else of the crew */
export const CREW_BROWN = dress(['#2f4f4b', '#cfe8b4', '#102628'], 'brown', { hair: '#140f22' });
/** The blue of their gloves: [base, lit, dark] */
export const GLOVE = ['#3f86d8', '#d3efff', '#173f86'];
/** Somebody in the crew's suit and gloves */
export const GLOVED = { ...CREW, skin: GLOVE };

/** A white safety helmet, origin in the middle of the head, 100 units = half the width of a head of person-parts. turn −1 … 1 as in headF, back 1 = from behind, lamp 0..1 = its light */
export function helmet(ctx, x, y, size, { turn = 0, back = 0, lamp = 0, tilt = 0, l = 1, r = 1 } = {}) {
  scaled(ctx, x, y, size / 100, (c) => {
    const m = 34 * Math.sin((turn * Math.PI) / 2) * (back ? -1 : 1);
    const shell = [[-108, -4, 1], [-104, -58], [-66, -112], [m * 0.3, -132], [66, -112], [104, -58], [108, -4, 1], [m + 58, 8], [m, 12], [m - 58, 8]];
    form(c, (q) => blob(q, shell), '#dfe6fb', sh(0, 30, 0, -70, '#7d8bd0', 0.85), sh(-116, -50, -30, -40, '#ffffff', 0.95 * l), sh(118, -40, 44, -40, '#ffffff', 0.6 * r));
    for (const side of [-1, 0, 1]) form(c, limb([[m * 0.6 + side * 44, -14], [m * 0.8 + side * 36, -78], [m * 0.5 + side * 18, -122]], [4.5, 5, 3]), rgba('#7d8bd0', 0.55), sh(m + side * 44 - 7, 0, m + side * 44 + 1, 0, '#ffffff', 0.8));
    form(c, (q) => blob(q, [[-126, 2], [-104, -16], [m, -6], [104, -16], [126, 2], [100, 20], [m * 1.2, back ? 14 : 30], [-100, 20]]), '#f3f6ff', sh(0, 34, 0, 2, '#8b98da', 0.9), sh(-130, 0, -70, 4, '#ffffff', l));
    if (!back) {
      form(c, (q) => q.roundRect(m - 34, -74, 68, 52, 14), '#2a336f', sh(m + 40, 0, m - 10, -40, '#0f1440', 0.9), sh(m - 38, -60, m - 14, -50, '#8f9ae0', 0.7));
      form(c, circlePts(m, -48, 21, 40), mixHex('#8f7a5a', P.g1, Math.round(lamp * 12) / 12), orb(m - 4, -52, 20, '#ffffff', 0.35 + 0.65 * lamp));
    }
  }, tilt);
}

// ── arms that end where a thing is ──
/**
 * One arm in the units of the body (1000 = height, feet at 0): from the shoulder to the point where the hand has to be. bend: 1 or −1 = to which side the elbow goes
 * look: whose coat and hand · palm = rotation of the hand · side = −1 | 1 where the light on it comes from · part: 'all' | 'sleeve' | 'hand'
 */
export function armTo(c, look, shoulder, hand, { bend = 1, palm = null, l = 0.4, r = 1, shade = 0.55, thumb = -1, upper = 156, fore = 150, wide = [47, 44, 31], part = 'all', back = null } = {}) {
  const elbow = joint(shoulder, hand, upper, fore, bend);
  const way = Math.atan2(hand[1] - elbow[1], hand[0] - elbow[0]);
  const wrist = [hand[0] - 25 * Math.cos(way), hand[1] - 25 * Math.sin(way)];
  const [coat, lit, dark] = look.coat;
  const steps = look.flat ? [] : [
    sh(mix(shoulder[0], elbow[0], 0.5) + 60, mix(shoulder[1], elbow[1], 0.5) + 60, mix(shoulder[0], elbow[0], 0.5) - 10, mix(shoulder[1], elbow[1], 0.5) - 14, dark, shade),
    r > 0 && sh(Math.max(shoulder[0], elbow[0], wrist[0]) + 50, 0, Math.max(shoulder[0], elbow[0], wrist[0]) - 12, 0, lit, r),
    l > 0 && sh(Math.min(shoulder[0], elbow[0], wrist[0]) - 50, 0, Math.min(shoulder[0], elbow[0], wrist[0]) + 6, 0, lit, l)];
  if (part !== 'hand') form(c, limb([shoulder, elbow, wrist], wide), back ?? coat, ...steps);
  if (part !== 'sleeve') handShape(c, look, hand[0], hand[1], palm ?? way, r >= l ? 1 : -1, 1.05, thumb);
}

// ── long shadows on any ground ──
/** The shadow of somebody on the ground: feet at [x, y], the shadow of the head ends at [tx, ty], h = height of the person in px. draw(c, look) draws the figure 1000 units high with its feet at 0 */
export function longShadow(ctx, [x, y], [tx, ty], h, draw, { colour = '#0b0e34', a = 0.8, wide = 1 } = {}) {
  if (a <= 0) return;
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.transform((h / 1000) * wide, 0, -(tx - x) / 1000, -(ty - y) / 1000, x, y);
  draw(ctx, flatLook(colour));
  ctx.restore();
}

// ── shapes in perspective ──
/** Corners closer than half a pixel to the one before become one. Without this the drawing library loses a very slender shape in some frames, such as a road that runs to its vanishing point. */
export const firm = (points) => points.filter(([x, y], i) => {
  const [px, py] = points[(i + points.length - 1) % points.length];
  return Math.hypot(x - px, y - py) >= 0.5;
});

// ── open lines ──
/** An open line as `count` points at equal distances, both ends among them. until 0..1 = only so much of the way (resample() of the kit closes its line) */
export function evenly(points, count, until = 1) {
  const way = [0];
  for (let i = 1; i < points.length; i++) way.push(way[i - 1] + Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]));
  let k = 0;
  return Array.from({ length: count }, (_, i) => {
    const target = (way.at(-1) * until * i) / (count - 1);
    while (k < points.length - 2 && way[k + 1] < target) k++;
    const share = clamp((target - way[k]) / (way[k + 1] - way[k] || 1));
    return [mix(points[k][0], points[k + 1][0], share), mix(points[k][1], points[k + 1][1], share)];
  });
}

// ── people so small that nobody sees them breathe ──
const TINY = 120; // px, so high they are painted
/**
 * Somebody far away, painted once per `key` and then only placed: feet at (x, y), h = height in px, up to about 150. draw(c, x, y, h) paints the figure.
 * sway = radians, a little of it keeps them alive
 */
export function tiny(ctx, key, x, y, h, draw, { sway = 0, flip = false } = {}) {
  const [w, high] = [2.2 * TINY, 1.5 * TINY];
  const picture = art(`tiny ${key}`, w, high, (c) => draw(c, w / 2, high - 12, TINY));
  const size = h / TINY;
  ctx.save();
  ctx.translate(x, y);
  if (sway) ctx.rotate(sway);
  ctx.scale(flip ? -size : size, size);
  ctx.drawImage(picture, -w / 2, 12 - high);
  ctx.restore();
}

// ── smaller things ──
/** A painted board on two legs. (x, y) = middle of its face, from −1 | 1 = the light comes from the left or from the right. write(c) draws on it, origin in its middle */
export function sign(ctx, x, y, wide, high, { face = P.cream, edge = '#7c6a94', leg = '#3a2a5c', legs = 120, tilt = 0, from = -1, light = '#fffaf0', shade = '#8d7fbe', write } = {}) {
  scaled(ctx, x, y, 1, (c) => {
    for (const side of [-1, 1]) if (legs) form(c, (q) => q.rect(side * wide * 0.32 - 9, high / 2 - 8, 18, legs + 8), leg, sh(side * wide * 0.32 + from * 12, 0, side * wide * 0.32 - from * 4, 0, light, 0.6));
    form(c, (q) => q.roundRect(-wide / 2 - from * 9, -high / 2 + 10, wide, high, 12), '#2b2458'); // the board is as thick as a door
    form(c, (q) => q.roundRect(-wide / 2, -high / 2, wide, high, 12), edge, sh(0, -high / 2 - 3, 0, -high / 2 + 7, light, 0.8));
    form(c, (q) => q.roundRect(-wide / 2 + 7, -high / 2 + 7, wide - 14, high - 14, 8), face, sh(-from * wide * 0.62, high * 0.4, -from * wide * 0.08, -high * 0.1, shade, 0.75), sh(from * wide * 0.52, -high * 0.3, from * wide * 0.1, 0, light, 0.9));
    write?.(c);
  }, tilt);
}

/** A strip between two arcs round one middle: outer and inner radius, from and to in radians */
export const band = (x, y, outer, inner, from, to, count = 60) => {
  const arc = (radius, a, b) => Array.from({ length: count + 1 }, (_, i) => {
    const angle = mix(a, b, i / count);
    return [x + radius * Math.cos(angle), y + radius * Math.sin(angle)];
  });
  return [...arc(outer, from, to), ...arc(inner, to, from)];
};

/** Runs once through a list of moments: how far the i-th is, each takes `dur`, the next one starts `every` later */
export const turnOf = (t, start, i, every, dur, ease = (x) => x) => ease(clamp((t - start - i * every) / dur));

/** Clips to a path while draw runs */
export function clipped(ctx, path, draw) {
  ctx.save();
  ctx.beginPath();
  if (Array.isArray(path)) trace(ctx, path);
  else path(ctx);
  ctx.clip();
  draw(ctx);
  ctx.restore();
}
export { art };
