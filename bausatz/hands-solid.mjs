// Round and flat bodies in space, for the things that a film puts into a hand: turned on every axis, lit like the hands.
// A thing has its own space: x along it, y down in the picture, z to us, 1000 units = one hand (190 mm).
import { clamp } from './base.mjs';
import { dot, unitOf } from './hands-bones.mjs';
import { barLight } from './hands-human.mjs';
import { fall, flat, lampsFrom } from './hands-light.mjs';
import { hull } from './hands-shape.mjs';
import { scaled } from './light.mjs';
import { form, trace } from './shapes.mjs';

const D = Math.PI / 180;

/** Lamps as the turned thing sees them */
export function turnedLamps({ lamps, key, bright }, degrees) {
  const [cos, sin] = [Math.cos(degrees * D), Math.sin(degrees * D)];
  const back = ([x, y, z]) => [x * cos + y * sin, y * cos - x * sin, z];
  const turned = back(key);
  return { lamps: lamps.map(({ to, strength }) => ({ to: back(to), strength })), key: turned, side: flat(turned), bright };
}
/** at(x, y, z) → [x, y, z, scale] in the picture. tilt = degrees the far end (+x) comes towards us, turn = degrees round the x axis: 0 = z looks at us, 90 = we see its edge, 180 = its back */
export function space({ tilt = 0, turn = 0, lens = 5 }) {
  const [ct, st, cr, sr] = [tilt, turn].flatMap((v) => [Math.cos(v * D), Math.sin(v * D)]);
  const way = ([x, y, z]) => {
    const [py, pz] = [y * cr + z * sr, z * cr - y * sr];
    return [x * ct - pz * st, py, x * st + pz * ct];
  };
  const at = (x, y = 0, z = 0) => {
    const [px, py, pz] = way([x, y, z]);
    const near = 1 / (1 - clamp(pz, -4000, 2600) / (lens * 1000));
    return [px * near, py * near, pz, near];
  };
  return { at, way };
}
/** Points of a ring round the x axis, `from` and `to` in degrees, 0 = facing us at turn 0 */
export const ring = ({ at }, x, r, count = 40, from = 0, to = 360) => Array.from({ length: count + (to - from < 360 ? 1 : 0) }, (_, i) => {
  const angle = (from + ((to - from) * i) / count) * D;
  return at(x, r * Math.sin(angle), r * Math.cos(angle));
});

/** A body turned on the x axis: rings = [[x, radius], …]. Paints it and returns its outline. colours = [base, lit, shadow], steps = more light on top */
export function turnedBody(c, view, rings, { colours, light, shade, strength = 1, end = null, flatColour = null }, ...steps) {
  const discs = rings.map(([x, r]) => ring(view, x, r));
  const pieces = discs.slice(1).map((disc, i) => hull([...discs[i], ...disc]));
  const path = (q) => pieces.forEach((piece) => trace(q, piece));
  const wide = Math.max(...rings.map(([, r]) => r));
  const ball = ([x]) => {
    const [px, py, pz, near] = view.at(x);
    return [px, py, pz, wide * near];
  };
  const [a, b] = [ball(rings[0]), ball(rings.at(-1))];
  form(c, path, flatColour ?? colours[0], ...(flatColour ? [] : [...barLight(a, b, view.way([1, 0, 0]), light, colours, shade, strength, { reach: 2600, lift: 0.9 }), ...steps]));
  if (end && !flatColour) { // the end that looks at us
    const [near, far] = view.way([1, 0, 0])[2] >= 0 ? [rings.length - 1, 0] : [0, rings.length - 1];
    const disc = discs[near];
    if (Math.abs(view.way([1, 0, 0])[2]) > 0.02 && disc) form(c, disc, end[0], ...plateLight(disc, light, end, shade));
    return hull([...discs[near], ...discs[far], ...discs.flat()]);
  }
  return hull(discs.flat());
}

/** Light on a flat face: lit from the edge at the lamp inwards, dark from the other edge */
export function plateLight(outline, light, [, lit, dark], shade, { deep = 0.6, most = 1e4, litTo = 1 } = {}) {
  const reach = (d) => outline.reduce(([low, high], [x, y]) => {
    const value = x * d[0] + y * d[1];
    return [Math.min(low, value), Math.max(high, value)];
  }, [1e5, -1e5]);
  const [sx, sy] = light.side;
  const [low, high] = reach(light.side);
  const inwards = Math.min(most, deep * (high - low));
  const steps = [fall(sx * (low - 20), sy * (low - 20), sx * (low + 1.2 * inwards), sy * (low + 1.2 * inwards), dark, shade, 2600)];
  for (const { to, strength } of light.lamps) {
    if (strength <= 0.2) continue;
    const d = flat(to);
    const edge = reach(d)[1];
    steps.push(fall(d[0] * (edge + 12), d[1] * (edge + 12), d[0] * (edge - inwards), d[1] * (edge - inwards), lit, 1.1 * (strength - 0.2) * litTo, 2600));
  }
  return steps;
}

/** A board with rounded corners: long x, wide y, thick z, its middle in the origin. face(q) paints on its front in its own units. Returns its outline */
export function board(c, view, [long, wide, thick], { corner = 0, colours, back = colours, edge = colours, light, shade, face = null, behind = null, flatColour = null }) {
  const { at, way } = view;
  const steps = corner ? 6 : 1;
  const line = [];
  for (const [sx, sy, from] of [[1, 1, 0], [-1, 1, 90], [-1, -1, 180], [1, -1, 270]]) {
    for (let i = 0; i < steps; i++) {
      const angle = (from + (corner ? (90 * i) / (steps - 1) : 45)) * D;
      line.push([sx * (long / 2 - corner) + corner * Math.cos(angle), sy * (wide / 2 - corner) + corner * Math.sin(angle)]);
    }
  }
  const side = (z) => line.map(([x, y]) => at(x, y, z));
  const [front, rear] = [side(thick / 2), side(-thick / 2)];
  const outline = hull([...front, ...rear]);
  if (flatColour) {
    form(c, outline, flatColour);
    return outline;
  }
  const facing = way([0, 0, 1]);
  const seen = facing[2] >= 0;
  if (thick > 0) form(c, outline, edge[0], ...plateLight(outline, light, edge, shade));
  const top = seen ? front : rear;
  const look = seen ? colours : back;
  const normal = seen ? facing : facing.map((v) => -v);
  const bright = clamp(0.35 + 0.8 * dot(unitOf(normal), light.key), 0, 1);
  form(c, top, look[0], ...plateLight(top, light, look, shade * (1 - 0.6 * bright), { litTo: 0.35 + 0.65 * bright }));
  const paint = seen ? face : behind;
  if (paint) onFace(c, view, seen ? thick / 2 : -thick / 2, top, paint, !seen);
  return outline;
}
/** Paints on the front of a flat thing: q has its origin in the middle of the face, x along the thing, y across. Clipped to `line` */
export function onFace(c, { at }, z, line, paint, flip = false) {
  const [o, ax, ay] = [at(0, 0, z), at(200, 0, z), at(0, 200, z)];
  c.save();
  if (line) {
    c.beginPath();
    trace(c, line);
    c.clip();
  }
  const sign = flip ? -1 : 1;
  c.transform((ax[0] - o[0]) / 200, (ax[1] - o[1]) / 200, (sign * (ay[0] - o[0])) / 200, (sign * (ay[1] - o[1])) / 200, o[0], o[1]);
  paint(c);
  c.restore();
}

/**
 * Makes a thing out of its painter. paint(c, options) draws in its own space, options carry light, shade, tilt, turn, angle (degrees its x axis is turned in the picture). long = its length,
 * hold = [x, y] where a hand grips it, middle = [x, y] of its middle, upright = its x axis points up when it stands alone.
 *   thing(ctx, x, y, size, { roll, tilt, turn, l, r, top, under, shade, flat, … })   stands alone: size = its length in px, x, y = its middle, flat = one colour, no light
 *   holds: thing.held({ … })                                                         in a hand: true size, lit like the hand, turned by the hand
 */
export function makeThing({ long, hold = [0, 0], middle = [0, 0], upright = false }, paint) {
  const draw = (ctx, x, y, size, { roll = 0, l = 0.2, r = 1, top = 0, under = 0, shade = 0.75, ...options } = {}) => {
    const angle = roll - (upright ? 90 : 0);
    scaled(ctx, x, y, size / long, (c) => {
      const { tilt = 0, turn = 0 } = options;
      const [mx, my] = space({ tilt, turn }).at(...middle);
      c.translate(-mx, -my);
      paint(c, { ...options, tilt, turn, angle, shade, light: turnedLamps(lampsFrom({ l, r, top, under }), angle) });
    }, angle * D);
  };
  draw.held = ({ at = hold, ...options } = {}) => (c, { tilt, turn, angle, light, shade = 0.75 }) => {
    const [x, y] = space({ tilt, turn }).at(...at);
    c.save();
    c.translate(-x, -y);
    const outline = paint(c, { tilt, turn, angle: angle / D, shade, light: turnedLamps(light, angle / D), ...options });
    c.restore();
    return outline?.map(([px, py]) => [px - x, py - y]);
  };
  return draw;
}
