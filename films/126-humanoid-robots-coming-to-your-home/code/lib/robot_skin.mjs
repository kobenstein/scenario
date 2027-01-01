// How the light falls on him: every part is one flat colour, the shadow side and the lit edges break up into grain. Same rules as the people of the kit.
import { clamp, form, lin, mix, mixHex, orbIn, rgba, s2, sh, trace, unit } from '../../../../bausatz/index.mjs';
import { fall as strip } from '../../../../bausatz/hands-light.mjs';
import { SHELL } from './look.mjs';
import { add, hull, mix3 } from './robot_solid.mjs';

/** Where the light at the left and at the right edge of the picture comes from: a little from above */
export const LEFT = [-0.88, -0.48];
export const RIGHT = [0.92, -0.39];

/** The colours of one picture. Beyond shade .5 his front falls into the shadow, at 1 he stands against the light. */
export function tones({ shell = SHELL, light = shell.lit, l = 1, r = 0.35, shade = 0.5, close = false, soft = 0 } = {}) {
  const night = Math.round(lin(0.5, 1, shade) * 16) / 16; // in steps: every new colour needs new grain
  return {
    l, r, shade, light, night, shell, close, soft,
    base: mixHex(mixHex(shell.base, shell.dark, night), shell.joint, 0.42 * night),
    dark: mixHex(shell.dark, shell.joint, 0.12 + 0.63 * night),
    joint: mixHex(shell.joint, shell.visor, 0.35 * night),
    jointLit: mixHex(shell.joint, light, 0.4),
  };
}

/** The box round an outline: middle and half its size */
export function boxOf(line) {
  let [left, top, right, bottom] = [Infinity, Infinity, -Infinity, -Infinity];
  for (const [x, y] of line) {
    if (x < left) left = x;
    if (x > right) right = x;
    if (y < top) top = y;
    if (y > bottom) bottom = y;
  }
  return { x: (left + right) / 2, y: (top + bottom) / 2, wide: (right - left) / 2, high: (bottom - top) / 2 };
}

// ── shading: large bodies stay calm, so half of every step is a plain gradient and the other half breaks up into the grain of the kit ──
// A step = { plain: ctx → gradient, grain: fn(ctx) }, for lit()
const PLAIN = 0.6;
const GRAIN = 0.6;
const EASE = [[0, 1], [0.18, 0.86], [0.4, 0.55], [0.62, 0.26], [0.82, 0.08], [1, 0]];

/** Grain as in sh(), from ready pictures as long as they are big enough: a third of the time. reach = how far the body goes to both sides, in units */
const stippled = (x0, y0, x1, y1, colour, alpha, reach) => (c) => (Math.hypot(x1 - x0, y1 - y0) * unit() < 900 && reach ? strip(x0, y0, x1, y1, colour, alpha, reach) : sh(x0, y0, x1, y1, colour, alpha))(c);

/** Straight shading from (x0, y0) to (x1, y1), like sh() of the kit, but calm. grain 0 = the plain gradient alone, for weak light */
export const fall = (x0, y0, x1, y1, colour, alpha, grain = 1, reach = 0) => ({
  plain(c) {
    const gradient = c.createLinearGradient(x0, y0, x1, y1);
    for (const [at, share] of EASE) gradient.addColorStop(at, rgba(colour, (grain ? PLAIN : 1) * alpha * share));
    return gradient;
  },
  grain: grain ? stippled(x0, y0, x1, y1, colour, GRAIN * alpha, reach) : null,
});
/** Straight light on an outline: full on its edge towards d, gone `deep` units further in */
export const side = (line, d, deep, colour, alpha, grain = 1) => {
  let far = -Infinity;
  for (const [x, y] of line) far = Math.max(far, x * d[0] + y * d[1]);
  const { x, y, wide, high } = boxOf(line);
  const shift = far - (x * d[0] + y * d[1]);
  return fall(x + d[0] * shift, y + d[1] * shift, x + d[0] * (shift - deep), y + d[1] * (shift - deep), colour, alpha, grain, 1.1 * Math.hypot(wide, high));
};
/** Light that lies round a full body like a crescent: full on the edge towards d. round = how far it reaches round the body, power = how fast it thins out */
export const wrap = (line, d, colour, alpha, round = 0.6, power = 5, grain = 1) => {
  const { x, y, wide, high } = boxOf(line);
  const size = Math.sqrt(wide * high);
  const [dx, dy, radius] = [-d[0] * round, -d[1] * round, 1 + round];
  return {
    plain(c) {
      const [cx, cy] = [x + dx * wide, y + dy * high];
      const gradient = c.createRadialGradient(cx, cy, 0, cx, cy, radius * size);
      for (const at of [0.2, 0.4, 0.55, 0.7, 0.8, 0.9, 1]) gradient.addColorStop(at, rgba(colour, (grain ? PLAIN : 1) * alpha * at ** power));
      return gradient;
    },
    // A round grain sprite is 1024 px at most. On a body that fills the picture the straight one stays sharp.
    grain: grain && radius * size * unit() > 700 ? side(line, d, (power < 3 ? 1.5 : 0.55) * size, colour, alpha).grain : grain ? (c) => {
      c.save();
      c.translate(x, y);
      c.scale(wide / size, high / size);
      orbIn(dx * size, dy * size, radius * size, colour, GRAIN * alpha, power)(c);
      c.restore();
    } : null,
  };
};

/** Fills an outline and lets the steps fall on it. colour null = only the steps. The path is laid once: that is what makes him fast. */
export function lit(c, line, colour, ...steps) {
  c.save();
  c.beginPath();
  trace(c, line);
  for (const style of [colour, ...steps.map(({ plain }) => plain?.(c))]) {
    if (!style) continue;
    c.fillStyle = style;
    c.fill();
  }
  c.clip();
  for (const { grain } of steps) grain?.(c);
  c.restore();
}

/** A crisp line of light on the edge that faces d, thin at both ends. It lies a hair outside: otherwise a dark seam stays against a bright wall. */
export function edge(c, line, d, width, colour, alpha = 1) {
  if (alpha <= 0.02) return;
  const hair = 0.45 / unit();
  const count = line.length;
  const ring = line.map(([x, y], i) => {
    const [ax, ay] = line[i ? i - 1 : count - 1];
    const [bx, by] = line[i + 1 < count ? i + 1 : 0];
    const length = Math.hypot(bx - ax, by - ay) || 1;
    const [nx, ny] = [(by - ay) / length, (ax - bx) / length];
    const share = Math.max(0, nx * d[0] + ny * d[1]);
    return [share, x + nx * hair, y + ny * hair, x - nx * width * share, y - ny * width * share];
  });
  const first = ring.findIndex(([share], i) => share > 0 && ring[i ? i - 1 : count - 1][0] === 0);
  if (first < 0) return;
  const arc = [...ring.slice(first), ...ring.slice(0, first)].filter(([share]) => share > 0);
  form(c, [...arc.map(([, x, y]) => [x, y]), ...arc.reverse().map(([, , , x, y]) => [x, y])], rgba(colour, alpha));
}

/**
 * One part of the shell.
 * along = [x, y] direction of a tube in the picture, its length counts: a tube that points at us is round. Without it the part is a round body.
 * girth = its half width, far 0..1 = lies on the side away from us, colour = instead of that of the shell, steps = further shading before the light
 */
export function shell(c, line, tone, { along = null, girth = 60, far = 0, colour = null, steps = [] } = {}) {
  const base = mixHex(colour ?? tone.base, tone.dark, Math.round(far * 8) / 8);
  const long = along ? Math.hypot(...along) : 0;
  const tube = along ? s2(lin(0.7 * girth, 1.8 * girth, long)) : 0;
  const lights = [[LEFT, tone.l], [RIGHT, tone.r]];
  const [weak] = tone.l < tone.r ? lights[0] : lights[1];
  const shadow = clamp(2.3 * tone.shade) * (1 - 0.3 * tone.night);
  const calm = 1 - 0.45 * tone.night;
  /** The direction square to the tube that faces the light, and how much of the light it gets */
  const facing = (d) => {
    const square = [-along[1] / long, along[0] / long];
    const share = square[0] * d[0] + square[1] * d[1];
    return [square.map((value) => value * Math.sign(share || 1)), s2(lin(0.05, 0.62, Math.abs(share)))];
  };
  const shading = [];
  const rims = [];
  if (tube > 0) {
    const [d, share] = facing(weak);
    shading.push(side(line, d, girth * 1.7, tone.dark, shadow * share * tube));
  }
  if (tube < 1) shading.push(wrap(line, weak, tone.dark, shadow * (1 - tube), 0.9, 1.9));
  shading.push(...steps);
  for (const [d, strength] of lights) {
    if (strength <= 0) continue;
    const crisp = strength * lin(0.35, 1, strength);
    const grain = strength > 0.4 ? 1 : 0;
    if (tube > 0) {
      const [square, share] = facing(d);
      shading.push(side(line, square, girth * 0.62, tone.light, strength * share * tube * calm, grain));
      rims.push([square, crisp * share * tube]);
    }
    if (tube < 1) {
      shading.push(wrap(line, d, tone.light, strength * (1 - tube) * calm, 0.62, 6 + 3 * tone.night, grain));
      rims.push([d, crisp * (1 - tube)]);
    }
  }
  lit(c, line, base, ...shading);
  for (const [d, strength] of rims) edge(c, line, d, 1.4 + 0.04 * girth, tone.light, strength);
}

/** The dark rubber between two parts */
export function rubber(c, line, tone) {
  form(c, line, tone.joint);
  edge(c, line, LEFT, 3, tone.jointLit, tone.l);
  edge(c, line, RIGHT, 3, tone.jointLit, tone.r);
}

/**
 * The short shadow where something stands on the floor, falling away from the light. spots = [{ from, to, radius, share }] in space, y does not matter: rounded footprints
 * l, r, shade as in giant(): the light says where it falls. cast = [x, z] says it directly, in units on the floor, z = towards us
 */
export function floorShade(c, see, spots, alpha, { l = 1, r = 0.35, shade = 0.5, cast = [96 * (l - r), mix(-26, 74, lin(0.4, 1, shade))] } = {}) {
  const ring = ([x, , z], radius) => Array.from({ length: 20 }, (_, i) => see([x + radius * Math.cos((i / 20) * 2 * Math.PI), 0, z + radius * Math.sin((i / 20) * 2 * Math.PI)]).slice(0, 2));
  for (const { from, to, radius, share } of spots) {
    if (share <= 0) continue;
    const sole = [...ring(from, radius), ...ring(to, radius)];
    const middle = mix3(from, to, 0.5);
    const [start, end] = [middle, add(middle, [1.2 * cast[0], 0, 1.2 * cast[1]])].map(see);
    const reach = Math.hypot(end[0] - start[0], end[1] - start[1]);
    const fallen = hull([...sole, ...sole.map(([x, y]) => [x + end[0] - start[0], y + end[1] - start[1]])]);
    form(c, hull(sole), rgba(SHELL.visor, 0.8 * alpha * share));
    const half = radius + 0.4 * Math.abs(to[0] - from[0]);
    const [ux, uy] = [(end[0] - start[0]) / (reach || 1), (end[1] - start[1]) / (reach || 1)];
    form(c, fallen, null, sh(start[0] + 0.3 * half * ux, start[1] + 0.3 * half * uy, end[0] + half * ux, end[1] + half * uy, SHELL.visor, 0.8 * alpha * share));
  }
}
