// Shared tools of station E (4.01 to 5.16): the cold colours of chapter 4, a camera that never rests, dusk, shadows on the ground, a jolt.
import { art, canvas, clamp, form, H, handShape, kf, limb, lin, mix, mixHex, orb, plate, q4, rgba, s2, sh, trace, type, W, withUnit } from '../../../../bausatz/index.mjs';

/** Cold blue-grey, dark to light, and the gold that is left */
export const COLD = { ink: '#0a1222', deep: '#142038', slate: '#263854', steel: '#445a7c', mist: '#7d93b2', fog: '#b4c4d6', white: '#e4ecf2' };
export const INK = '#2a2146';
export const rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
export const settle = (from, to, t) => s2(lin(from, to, t));

/** A plate of the whole picture (or w × h), painted once. value(x, y) → 0..1 */
export const ground = (key, value, stops, { w = W, h = H, grain = 0.26, seed = 1 } = {}) => art(`129e ${key}`, w, h, (c) => c.drawImage(plate(w, h, value, stops, { grain, seed }), 0, 0), 1);
/** 1 near x, y, falling to 0 round `reach` px, flat > 1 = a wide pool */
export const pool = (x, y, reach, flat = 1, power = 1.7) => (px, py) => Math.exp(-((Math.hypot((px - x) / flat, py - y) / reach) ** power));

/**
 * A camera over a picture that may be larger than the screen: cam(t, s) → { at: [x, y] of the picture, to: [x, y] on the screen, z }. filmed(cam, draw) is the shot,
 * its .on(outline) says where something of the picture is on the screen, for ways in and out. night = [x, y, reach, how dark] on the screen, number or fn(t, s)
 */
export function filmed(cam, draw, night = null) {
  const shot = (ctx, t, s) => {
    const { at, to = [W / 2, H / 2], z = 1, rot = 0 } = cam(t, s);
    withUnit(clamp(Math.round(z * 4) / 4, 0.5, 1.5), () => {
      ctx.save();
      ctx.translate(...to);
      if (rot) ctx.rotate(rot);
      ctx.scale(z, z);
      ctx.translate(-at[0], -at[1]);
      draw(ctx, t, s);
      ctx.restore();
    });
    if (night) nightfall(ctx, ...(typeof night === 'function' ? night(t, s) : night));
  };
  shot.on = (outline) => (t, s) => {
    const { at, to = [W / 2, H / 2], z = 1, rot = 0 } = cam(t, s);
    const [cos, sin] = [Math.cos(rot) * z, Math.sin(rot) * z];
    return (typeof outline === 'function' ? outline(t, s) : outline).map(([x, y]) => [to[0] + (x - at[0]) * cos - (y - at[1]) * sin, to[1] + (x - at[0]) * sin + (y - at[1]) * cos]);
  };
  shot.cam = cam;
  return shot;
}
/** A camera from keys [[second, x, y, z], …]: the point x, y of the picture stands in the middle of the screen. All keys glide into each other, and it already moves when the picture comes in. */
export const track = (keys, ease = undefined) => (t, s) => {
  const list = keys(s).map(([time, x, y, z], i) => (i && ease ? [time, [x, y, Math.log(z)], ease] : [time, [x, y, Math.log(z)]]));
  const [x, y, z] = kf(t, list);
  return { at: [x, y], z: Math.exp(z) };
};

/** Darkness that closes in round a pool of light on the screen */
export function nightfall(ctx, x, y, reach, a = 0.6, colour = '#0a1226') {
  if (a <= 0) return;
  const dark = ctx.createRadialGradient(x, y, reach * 0.12, x, y, reach);
  for (const [at, share] of [[0, 0], [0.25, 0.22], [0.6, 0.7], [1, 1]]) dark.addColorStop(at, rgba(colour, a * share));
  ctx.save();
  ctx.fillStyle = dark;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
}
/** The long shadow of somebody who stands at x, y (height h px) on level ground: dx, dy = where the head of the shadow falls, in body heights */
export function longShadow(ctx, x, y, h, dx, dy, colour = '#0a1226', a = 0.5) {
  const [tx, ty] = [x + dx * h, y + dy * h];
  const wide = 0.12 * h;
  form(ctx, (c) => { c.moveTo(x - wide * 0.8, y); c.lineTo(x + wide * 0.8, y); c.lineTo(tx + wide * 0.9, ty); c.quadraticCurveTo(tx + dx * wide * 0.6, ty + dy * wide * 2.4, tx - wide * 0.9, ty); c.closePath(); }, rgba(colour, a));
}
/** Clips to an outline while draw runs */
export function inside(ctx, outline, draw) {
  ctx.save();
  ctx.beginPath();
  if (typeof outline === 'function') outline(ctx); else trace(ctx, outline);
  ctx.clip();
  draw(ctx);
  ctx.restore();
}
const layers = [];
let inUse = 0;
/** Like inside, but draw paints on a sheet of its own that is cut afterwards. Several times faster when a lot is painted inside a round or ragged outline */
export function masked(ctx, outline, draw) {
  const { width, height } = ctx.canvas;
  const [picture, c] = (layers[inUse] ??= canvas(width, height));
  if (picture.width !== width || picture.height !== height) Object.assign(picture, { width, height });
  inUse++;
  c.reset();
  c.setTransform(ctx.getTransform());
  c.save();
  draw(c);
  c.restore();
  c.globalCompositeOperation = 'destination-in';
  c.beginPath();
  if (typeof outline === 'function') outline(c); else trace(c, outline);
  c.fill();
  inUse--;
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.drawImage(picture, 0, 0);
  ctx.restore();
}
/** A slab with a lit upper side */
export const slab = (ctx, points, base, lit, dark) => {
  const ys = points.map(([, y]) => y);
  const [top, bottom] = [Math.min(...ys), Math.max(...ys)];
  form(ctx, points, base, sh(0, top - 6, 0, top + (bottom - top) * 0.5, lit, 0.8), sh(0, bottom + 6, 0, top + (bottom - top) * 0.5, dark, 0.8));
};
/** The 16:9 rectangle [x, y, w] round an outline, `more` times as wide as it needs */
export const frameOf = (outline, more = 1.04) => {
  const [xs, ys] = [0, 1].map((axis) => outline.map((point) => point[axis]));
  const [l, r, a, b] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const w = Math.max(r - l, ((b - a) * W) / H) * more;
  return [(l + r) / 2 - w / 2, (a + b) / 2 - (w * H) / W / 2, w];
};
/** A fraction with a slanted line, the fonts have none. x = its left edge, y = baseline, size = of the capitals beside it. It is .82 size wide */
export function fraction(ctx, over, under, x, y, size, color) {
  type(ctx, over, x, y - 0.3 * size, { size: 0.62 * size, color });
  type(ctx, under, x + 0.47 * size, y + 0.02 * size, { size: 0.62 * size, color });
  form(ctx, [[x + 0.13 * size, y], [x + 0.19 * size, y], [x + 0.66 * size, y - 0.72 * size], [x + 0.6 * size, y - 0.72 * size]], color);
}
/** An arm that a film draws itself, for people with arms: 'none': shoulder, elbow, hand on the screen, h = height of the body, look = who. The hand is closed round what it holds */
export function sleeveArm(ctx, points, h, look, { lit = 0.8 } = {}) {
  const k = h / 1000;
  const [base, edge, dark] = look.coat;
  const [[, y0], , [hx, hy]] = points;
  const [skin, skinLit, skinDark] = look.skin;
  form(ctx, (c) => c.ellipse(hx, hy, 34 * k, 30 * k, 0, 0, 7), skin, orb(hx - 14 * k, hy - 14 * k, 34 * k, skinLit, 0.7), sh(hx + 30 * k, hy + 34 * k, hx, hy, skinDark, 0.7));
  form(ctx, limb([points[0], points[1], [mix(points[1][0], hx, 0.84), mix(points[1][1], hy, 0.84)]], [56 * k, 48 * k, 38 * k]), base, sh(points[1][0] - 70 * k, y0, points[1][0] + 20 * k, y0 + 30 * k, edge, lit), sh(points[1][0] + 90 * k, y0 + 60 * k, points[1][0], y0, dark, 0.8));
}
/** A slimmer arm for people with arms: 'none' whose hand closes round an edge or a stick: shoulder, elbow, palm on the screen. The bones are as long as those of personF when the elbow lies .15 h from the shoulder. way = where the fingers point (radians) */
export function gripArm(ctx, [shoulder, elbow, palm], h, look, { l = 0.4, r = 0.4, way = -Math.PI / 2, thumb = -1, size = 1 } = {}) {
  const k = h / 1000;
  const [base, edge, dark] = look.coat;
  const long = Math.hypot(palm[0] - elbow[0], palm[1] - elbow[1]) || 1;
  const wrist = [palm[0] - ((palm[0] - elbow[0]) / long) * 27 * k, palm[1] - ((palm[1] - elbow[1]) / long) * 27 * k];
  handShape(ctx, look, ...palm, way, palm[0] < shoulder[0] ? -1 : 1, 1.12 * k * size, thumb);
  const outline = limb([shoulder, elbow, wrist], [47 * k, 44 * k, 32 * k]);
  const xs = outline.map(([x]) => x);
  const [left, right] = [Math.min(...xs), Math.max(...xs)];
  form(ctx, outline, base, sh(left - 16 * k, 0, left + 48 * k, 0, edge, l), sh(right + 16 * k, 0, right - 48 * k, 0, edge, r), sh(...elbow.map((v) => v + 50 * k), ...elbow, dark, 0.5));
}
/** Where the elbow lies between shoulder and palm for a body of height h, side = −1 | 1 the way it points (outward) */
export function elbowOf([sx, sy], [px, py], h, side) {
  const [upper, fore] = [0.15 * h, 0.16 * h];
  const d = Math.min(Math.hypot(px - sx, py - sy) || 1, upper + fore - 0.001 * h);
  const along = (upper * upper - fore * fore + d * d) / (2 * d);
  const out = Math.sqrt(Math.max(0, upper * upper - along * along));
  const [ux, uy] = [(px - sx) / d, (py - sy) / d];
  const turn = -uy * side + 0.35 * ux >= 0 ? 1 : -1; // outward and rather down than up
  return [sx + ux * along - uy * out * turn, sy + uy * along + ux * out * turn];
}
/**
 * Upright bars of the old picture wander one place to the right and become thin shafts of the new one. Behind each of them lies the new picture already.
 * from, to = fn(t, s) → list of corners, four for each bar · gone = the draw function of the old shot, it leaves its bars out meanwhile
 */
export const barsWander = ({ from, to, gone, colours, lead = 0.6, dur = 1.3 }) => (next, s) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const boxes = (list) => Array.from({ length: list.length / 4 }, (_, i) => { const [a, , c] = list.slice(i * 4, i * 4 + 4); return { x: (a[0] + c[0]) / 2, w: c[0] - a[0], y0: a[1], y1: c[1] }; });
    const [old, fresh] = [boxes(from(t, s)), boxes(to(t, next.s))];
    const share = q4(u);
    const left = { ...old[0], x: -260 };
    const right = { ...fresh.at(-1), x: W + 160 };
    const starts = [left, ...old];
    const ends = [...fresh, right];
    const count = Math.min(starts.length, ends.length);
    const now = Array.from({ length: count }, (_, i) => Object.fromEntries(['x', 'w', 'y0', 'y1'].map((key) => [key, mix(starts[i][key], ends[i][key], share)])));
    if (u < 0.12) before(ctx);
    ctx.save();
    ctx.globalAlpha *= lin(0, 0.12, u); // the bars let go of the chain
    gone.gone = true;
    before(ctx);
    gone.gone = false;
    ctx.save();
    ctx.beginPath();
    now.forEach(({ x }, i) => { const start = i === 0 ? -400 : mix(old[i - 1].x, ends[i - 1].x, share); ctx.rect(start, 0, Math.max(0, x - start), H); });
    ctx.clip();
    after(ctx);
    ctx.restore();
    ctx.save();
    ctx.globalAlpha *= 1 - lin(0.86, 1, u);
    for (const { x, w, y0, y1 } of now) form(ctx, rect(x - w / 2, y0, w, y1 - y0), mixHex(...colours, share), sh(x - w / 2 - 4, 0, x, 0, '#9db2cc', 0.7));
    ctx.restore();
    ctx.restore();
    return undefined;
  },
});
/** A thing that travels on top of both pictures and is handed over: near the end the new picture shows its own one again and ours fades. way(flags) = the transition with these flags */
export const handOver = (way, flags) => { const [alone, together] = [way(flags), way([])]; return { ...alone, fn: (ctx, u, ...rest) => (u < 0.84 ? alone : together).fn(ctx, u, ...rest) }; };
/** How strongly such a thing is drawn */
export const carried = (u) => 1 - lin(0.86, 0.99, u);
