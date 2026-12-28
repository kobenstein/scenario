// What stations 1 and 2 share: a camera that can stand and look anywhere, flat walls and floors in its world, evening light, and a hand that carries one round thing into the next picture.
import { clamp, form, H, lin, memo, mix, P, plate, s2, scaled, sh, stage, trace, type, unit, W } from '../../../../bausatz/index.mjs';
import { flight, ghost } from './s4.mjs';
import { matter, oval, part, plank } from './matter.mjs';

// ── a camera anywhere in the world ──
/**
 * A camera at the floor spot `at` [X, Z], h metres high, that looks along +Z. yaw > 0 turns it to the right (towards +X), in radians. yh = height of the horizon on the screen, f = focal length.
 * It has all functions of stage(), so tableOn() stands on it as well. depth(x, z) = metres in front of the lens
 */
export function eye({ at = [0, -6], h = 1.5, yaw = 0, yh = 500, f = 1300 } = {}) {
  const S = stage({ x: at[0], h, d: -at[1], yh, f, rot: yaw, pivot: at });
  return { ...S, depth: (x, z) => S.turn(x, z)[1] - at[1], to: (x, y, z) => S.pt(S.turn(x, z)[0], y, S.turn(x, z)[1]), size: (x, z) => S.k(S.turn(x, z)[1]) };
}
/** Half way between two such cameras (the numbers that eye() takes) */
export const eyeBetween = (a, b, u) => ({
  at: [mix(a.at[0], b.at[0], u), mix(a.at[1], b.at[1], u)], h: mix(a.h, b.h, u), yaw: mix(a.yaw ?? 0, b.yaw ?? 0, u), yh: mix(a.yh, b.yh, u), f: Math.exp(mix(Math.log(a.f), Math.log(b.f), u)),
});
const NEAR = 0.22;
/** Corners [x, y, z] of a flat piece of the world → its outline on the screen, cut off in front of the lens. Fewer than three points = we do not see it */
export function seen(S, corners) {
  const spots = corners.map(([x, y, z]) => { const [tx, tz] = S.turn(x, z); return [tx, y, tz]; });
  const limit = NEAR - S.d;
  const kept = spots.flatMap((a, i) => {
    const b = spots[(i + 1) % spots.length];
    const [inA, inB] = [a[2] >= limit, b[2] >= limit];
    const cut = () => { const u = (limit - a[2]) / (b[2] - a[2]); return [mix(a[0], b[0], u), mix(a[1], b[1], u), limit]; };
    return [...(inA ? [a] : []), ...(inA !== inB ? [cut()] : [])];
  });
  return kept.map(([x, y, z]) => S.pt(x, y, z));
}
/** A flat piece of the world in one colour with shading steps */
export function solid(ctx, S, corners, colour, ...steps) {
  const outline = seen(S, corners);
  if (outline.length > 2) form(ctx, outline, colour, ...steps);
  return outline;
}
/** The same in a material and in the light of a lamp of the picture */
export function solidIn(ctx, S, corners, material, lamp, light) {
  const outline = seen(S, corners);
  if (outline.length > 2) part(ctx, outline, material, lamp, light);
}
/** Many thin lines on a flat piece of the world, each [[x, y, z], [x, y, z]], w = their width in metres */
export function lines(ctx, S, list, w, colour, a = 1) {
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.strokeStyle = colour;
  for (const pair of list) {
    const [p, q] = seen(S, pair);
    if (!q) continue;
    const middle = pair[0].map((v, i) => (v + pair[1][i]) / 2);
    ctx.lineWidth = Math.max(0.6, w * S.size(middle[0], middle[2]));
    ctx.beginPath();
    trace(ctx, [p, q], false);
    ctx.stroke();
  }
  ctx.restore();
}

// ── evening light ──
export const DUSK = {
  wall: matter('#6b4a86', '#f0a468', '#2a2058', '#ffd9a0'),
  wood: matter('#7a4a58', '#ffb878', '#33204f', '#ffe6b8'),
  dark: matter('#2b2158', '#a4627a', '#120f36', '#ffc98a'),
  metal: matter('#4a4486', '#e8b49a', '#1b1846', '#fff0d0'),
};
/** Round spots of light as value function for plate() */
export const spots = (base, ...list) => (x, y) => clamp(base + list.reduce((sum, [cx, cy, rx, ry, strong, power = 1.6]) => sum + strong * Math.exp(-(Math.hypot((x - cx) / rx, (y - cy) / ry) ** power)), 0));
/** A graded picture that fills the frame and 100 px more on each side. value works in px of the frame */
export const ground = (key, value, stops, options = {}) => memo(`s12 ${key}`, () => plate(W + 200, H + 200, (x, y) => value(x - 100, y - 100), stops, { grain: 0.26, ...options }));
export const lay = (ctx, picture, dx = 0, dy = 0) => ctx.drawImage(picture, -100 + dx, -100 + dy);
export const everything = (ctx, colour, ...steps) => form(ctx, plank(-120, -120, W + 240, H + 240), colour, ...steps);

/** Words on something: fades in on its moment, `until` = when it goes again */
export const say = (ctx, t, text, x, y, start, { until = 1e6, size = 90, long = 0.3, ...style } = {}) => type(ctx, text, x, y, { size, a: s2(lin(start, start + long, t)) * (1 - s2(lin(until, until + 0.25, t))), ...style });

// ── a way for round things ──
/**
 * One round or oval thing is in both pictures. a(t, s), b(t, next.s) = [x, y, r, flat] in the old and in the new picture, flat = height against width. m = where it is largest.
 * draw(ctx, [x, y, r], flat, v) paints it on top while it changes. It comes and goes as one piece through ghost(), so between v = 0.2 and 0.8, where it is all there, draw may use ghost() itself.
 * light = true: draw paints only light, which adds to what is behind it. edge(r) = its outline if it is no ellipse
 */
export const roundJoin = (a, b, { m = [960, 520, 420], lead = 0.5, dur = 1.15, draw = null, edge = null, swap = 0.17, light = false } = {}) => (next) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t, s) {
    const [from, to] = [a(t, s), b(t, next.s)];
    const flatAt = (v) => (v < 0.5 ? mix(from[3] ?? 1, 1, s2(lin(0.05, 0.45, v))) : mix(1, to[3] ?? 1, s2(lin(0.55, 0.95, v))));
    flight(ctx, u, before, after, {
      a: from, b: to, m, swap, edge: edge ?? ((r) => oval([0, 0], r, r * mix(from[3] ?? 1, to[3] ?? 1, 0.5), 0, 90)),
      carrier: draw && ((c, spot, v) => {
        const a0 = lin(0.03, 0.2, v) * (1 - lin(0.8, 0.97, v));
        if (a0 <= 0) return;
        if (!light) { ghost(c, a0, (d) => draw(d, spot, flatAt(v), v)); return; }
        c.save();
        c.globalAlpha *= a0;
        draw(c, spot, flatAt(v), v);
        c.restore();
      }),
    });
  },
});
/**
 * A way that flies far into a picture, with the grain of no more than `most` times its size. Such a close-up is gone after three frames, and new grain for every size of it takes half a second a frame.
 * Up to `most` the grain simply grows with the picture, only from there on it is made once more, finer.
 * way = a finished way or, like roundJoin, a function (next, s) that makes one
 */
export function calm(way, most = 2) {
  if (typeof way === 'function') return (...of) => calm(way(...of), most);
  if (!way?.fn) return way;
  return { ...way, fn(ctx, u, before, after, ...rest) {
    const root = unit();
    const held = (draw) => (c) => {
      const near = unit() / root;
      if (near <= 1) { draw(c); return; }
      const back = near / (near < most ? 1 : most);
      scaled(c, 0, 0, 1 / back, (d) => { d.scale(back, back); draw(d); });
    };
    way.fn(ctx, u, held(before), held(after), ...rest);
  } };
}
/** A shot with its way out calmed. A way that is already calm(…, 1) stays like that */
export const calmed = (shot) => (shot.out ? { ...shot, out: calm(shot.out) } : shot);
/** Draws a thing of radius 100 at a spot of the picture, squashed to `flat` */
export const squashed = (ctx, [x, y, r], flat, draw) => scaled(ctx, x, y, r / 100, (c) => { c.scale(1, Math.max(0.03, flat)); draw(c); });
/** A soft dark edge under or beside something: form with one shading step */
export const shade = (ctx, outline, from, to, colour = '#0a0a2c', a = 0.7) => form(ctx, outline, null, sh(...from, ...to, colour, a));
export const INK = P.ink;
