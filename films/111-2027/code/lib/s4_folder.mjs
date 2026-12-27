// 4.06, 4.11 to 4.14 and 4.19 to 4.21 · A folder with papers in it: it lies on a pile, it slides over a table, or it flies like a plane.
import { circlePts, clamp, form, limb, mix, mixHex, rgba, sh, withUnit } from '../../../../bausatz/index.mjs';
import { outline } from './eye.mjs';

/** [shadow, colour, light] */
export const FOLDER = { sand: ['#6b3a66', '#e59a78', '#ffd8b0'], you: ['#a35a1c', '#f3b62c', '#fff1ab'], blue: ['#191d63', '#5563c8', '#b4c4ff'] };
/** Half its height (towards the tab), half its width, half its thickness, in metres before `size` of place() */
export const COVER = { long: 0.5, wide: 0.37, thick: 0.028 };
/** `thick` of the twenty that wait for an answer */
export const STUFFED = 1.45;

const minus = (a, b) => a.map((value, i) => value - b[i]);
const dot = (a, b) => a.reduce((sum, value, i) => sum + value * b[i], 0);
const unit = (a) => { const long = Math.hypot(...a) || 1; return a.map((value) => value / long); };
/** Draws in cm round one point of the cover, tilted as the cover is just there. to(up, right) → the screen */
export function onCover(ctx, to, up, right, draw) {
  const STEP = 0.04;
  const [m, a, b, c, d] = [to(up, right), to(up, right + STEP), to(up, right - STEP), to(up - STEP, right), to(up + STEP, right)];
  const [ax, ay, bx, by] = [a[0] - b[0], a[1] - b[1], c[0] - d[0], c[1] - d[1]].map((value) => value / (200 * STEP));
  withUnit(Math.max(Math.hypot(ax, ay), Math.hypot(bx, by)), () => {
    ctx.save();
    ctx.transform(ax, ay, bx, by, m[0], m[1]);
    draw(ctx);
    ctx.restore();
  });
}
/** Like place() from eye.mjs, but by two directions: `ahead` = where its tab points, `out` = where its front cover looks (needs not be exactly at right angles) */
export function laid(at, ahead, out, size = 1) {
  const [ax, ay, az] = unit(ahead);
  const up = unit(minus(out, [ax, ay, az].map((value) => value * dot(out, [ax, ay, az]))));
  const right = [up[1] * az - up[2] * ay, up[2] * ax - up[0] * az, up[0] * ay - up[1] * ax];
  return {
    size,
    put: ([a, u, r]) => at.map((value, i) => value + size * (a * [ax, ay, az][i] + u * up[i] + r * right[i])),
    local: (point) => [[ax, ay, az], up, right].map((axis) => dot(axis, minus(point, at)) / size),
  };
}

/**
 * where = place({ at, heading, bank, climb, size }) from eye.mjs: ahead = towards its upper edge with the tab, up = out of its front cover.
 * light = where the light comes from, dim 0..1 = how dark it is there, thick = how many papers it holds (1 = normal)
 * write(c) = draws on the front cover in cm, x to the right, y down, (0, 0) = its middle. Or a list [[[up, right], draw], …]: each drawing with its own middle, in metres from the middle of the cover, so it fits the cover in a strong perspective too
 * lies = it lies on something, so nobody sees its lower side
 */
export function folder(ctx, see, where, { tone = 'sand', light = [-0.35, 0.75, -0.55], dim = 0, thick = 1, write = null, lies = false } = {}) {
  const { long, wide } = COVER;
  const deep = COVER.thick * thick;
  const to = (a, u, r) => see(where.put([a, u, r]));
  const middle = to(0, 0, 0);
  if (middle[3] < 0.3) return;
  const lens = where.local(see.at);
  const side = lens[1] > 0 ? 1 : -1; // do we see the front cover or the back
  const bright = (axis) => clamp(0.42 + 0.62 * dot(minus(where.put(axis), where.put([0, 0, 0])).map((value) => value / where.size), light)) * (1 - dim);
  const [dark, base, lit] = FOLDER[tone];
  const shine = bright([0, side, 0]);
  const cover = mixHex(dark, base, clamp(0.25 + 1.1 * shine));
  const quad = (a, r, u) => [to(a, u, -r), to(a, u, r), to(-a, u, r), to(-a, u, -r)];
  const under = lies && side < 0;
  const body = under ? [to(-long, deep, -wide), to(-long, deep, wide), to(-long, -deep, wide), to(-long, -deep, -wide)] : outline([...quad(long, wide, deep), ...quad(long, wide, -deep)]);
  form(ctx, body, mixHex(dark, base, (under ? 0.8 : 0.45) * (1 - dim))); // the two covers from their edges
  if (under && Math.abs(lens[2]) > wide) { // and the side that we see besides
    const beside = Math.sign(lens[2]) * wide;
    form(ctx, [to(-long, deep, beside), to(long, deep, beside), to(long, -deep, beside), to(-long, -deep, beside)], mixHex(dark, base, 0.4 * (1 - dim)));
  }
  const tab = [to(long, 0, wide * 0.3), to(long + 0.075, 0, wide * 0.38), to(long + 0.075, 0, wide * 0.88), to(long, 0, wide * 0.96)];
  if (!under) form(ctx, tab, mixHex(cover, lit, 0.35 * shine));
  const [low, high, inner] = [-0.62 * deep, 0.62 * deep, 0.02];
  const papers = (glow) => mixHex(mixHex(dark, '#f4efe6', 0.3), '#fbf4e4', clamp(0.3 + glow));
  if (lens[0] < -long) form(ctx, [to(-long, high, -wide + inner), to(-long, high, wide - inner), to(-long, low, wide - inner), to(-long, low, -wide + inner)], papers(bright([-1, 0, 0]))); // the papers at its lower edge
  if (lens[0] > long) form(ctx, [to(long, high, -wide + inner), to(long, high, wide * 0.28), to(long, low, wide * 0.28), to(long, low, -wide + inner)], papers(bright([1, 0, 0])));
  if (lens[2] > wide) form(ctx, [to(long - inner, high, wide), to(-long + inner, high, wide), to(-long + inner, low, wide), to(long - inner, low, wide)], papers(bright([0, 0, 1])));
  if (under) return;
  const face = quad(long, wide, side * deep);
  const [ul, ur, lr, ll] = face;
  form(ctx, face, cover, sh(lr[0], lr[1], mix(lr[0], ul[0], 0.75), mix(lr[1], ul[1], 0.75), dark, 0.45 * (1 - 0.5 * shine)), sh(ul[0], ul[1], mix(ul[0], lr[0], 0.5), mix(ul[1], lr[1], 0.5), lit, 0.75 * shine));
  if (side < 0) return;
  const small = middle[2] * where.size; // px per metre of the folder
  const open = Math.abs((ur[0] - ul[0]) * (ll[1] - ul[1]) - (ur[1] - ul[1]) * (ll[0] - ul[0])) / (small * small); // how much of the cover we see
  if (small < 34 || open < 0.04) return;
  if (write) {
    for (const [[up, right], draw] of Array.isArray(write) ? write : [[[0, 0], write]]) onCover(ctx, (a, r) => to(a, deep, r), up, right, draw);
    return;
  }
  const label = [to(0.3, deep, -0.2), to(0.3, deep, 0.2), to(0.1, deep, 0.2), to(0.1, deep, -0.2)];
  form(ctx, label, mixHex(mixHex(dark, '#fff4e2', 0.4), '#fff4e2', clamp(0.2 + shine)));
  for (const [a, r0, r1] of [[0.24, -0.15, 0.12], [0.17, -0.15, 0.02]]) form(ctx, limb([to(a, deep, r0).slice(0, 2), to(a, deep, r1).slice(0, 2)], [0.011 * small, 0.011 * small], 2), rgba('#3a2f80', 0.8));
  if (small < 90) return;
  const seal = circlePts(0, 0, 0.05, 20).map(([px, py]) => to(-0.24 + py, deep, 0.16 + px)); // a stamp, unreadable
  form(ctx, seal, rgba('#8a5fc0', 0.75));
}
