// Station F (6.16 to S.38), what several of its pictures use: painted rooms, a cone of light, small print, people with a voice of their own, an arm that goes where it is told.
import { art, canvas, clamp, dress, form, H, halo, lin, limb, memo, mix, mixHex, P, q4, s2, type, W, widthOf } from '../../../../bausatz/index.mjs';
import { faded } from './e_kit.mjs';
import { lay, on, shot } from './g_kit.mjs';
import { body, fade } from './signs.mjs';

export { between, blendOf, blot, boxPts, carry, chance, change, clipTo, cloud, cord, crownTree, dive, faded, frameOf, hills, holed, HOME, inAndOut, lay, lineOf, motes, near, on, paged, seamless, shot, shrink, smooth, softly, step, suitcase, TAU, through, tone, upTo, way } from './g_kit.mjs';
export { lamplight } from './e_kit.mjs';
export { shotOf } from './d_kit.mjs';

/** A ground for the whole page with 120 px to spare, painted once. draw works in px of the page */
export const page = (ctx, key, draw) => ctx.drawImage(art(`f ${key}`, W + 240, H + 240, (c) => { c.translate(120, 120); draw(c); }, 1), -120, -120);
/** Ground of a page() with its light at (x, y) */
/** The far half of every sky and wall is deeper than its stops say, so that the light has something to stand out from */
const deeper = (stops) => stops.map(([at, colour]) => [at, at < 0.88 ? mixHex(colour, '#15103a', 0.6 * (1 - at / 0.88)) : colour]);
export const dusk = (c, x, y, reach, stops, options = {}) => lay(c, x, y, reach * 0.86, deeper(stops), { seed: 301, ...options });
/** When a phrase is said, seen from any shot: at(s, 'S.21', 'nursing') */
export const at = (s, row, phrase, nth = 0) => s.T.G(phrase, nth, s.r(row) - 0.3);

/** A cone of light from (x, y0) down to a pool at (cx, y1), as stipple */
export function cone(ctx, x, y0, cx, y1, wide, { colour = '#ffd98f', amount = 0.5, top = 30 } = {}) {
  faded(ctx, amount, (c) => form(c, [[x - top, y0], [x + top, y0], [cx + wide, y1], [cx - wide, y1]], null, fade(x, y0 - 80, cx, y1 + (y1 - y0) * 0.35, colour, 0.8, 1.2)));
}
/** A source or a place in spaced capitals, held by a dark plate so that it can be read on any ground. (x, y) = left end of its line */
export function tag(ctx, text, x, y, a = 1, { size = 27, align = 'left' } = {}) {
  if (a <= 0) return;
  const style = { size, font: 'sans', weight: 600, sp: size * 0.14 };
  const wide = widthOf(ctx, text, style);
  const left = align === 'left' ? x : align === 'right' ? x - wide : x - wide / 2;
  faded(ctx, a, (c) => {
    form(c, (q) => q.roundRect(left - 20, y - size * 1.2, wide + 40, size * 1.85, 8), 'rgba(22,16,58,.72)');
    type(c, text, left, y, { ...style, color: '#fbeed6' });
  });
}
/** A big word or number of the station: grows in on its word */
export function big(ctx, text, x, y, size, a, { color = '#ffd98a', align = 'center', dy = 26, font = 'serif' } = {}) {
  if (a <= 0) return;
  type(ctx, text, x, y + dy * (1 - a), { size, align, color, font, a: clamp(a) });
}

// ── people: none of them yellow or orange ──
const HAIR = { black: '#120f30', brown: '#2c1828', grey: '#7f7c96', silver: '#c9c5d8', white: '#ece6e2' };
export const LOOKS = {
  teal: dress(['#2c7580', '#a5e6d8', '#163a58'], 'deep', { hair: HAIR.black }),
  rose: dress(['#b06a86', '#ffd2c0', '#4e2a5a'], 'light', { hair: HAIR.brown }),
  slate: dress('slate', 'tan', { hair: HAIR.black }),
  plum: dress('plum', 'brown', { hair: HAIR.brown }),
  moss: dress(['#4f7a5c', '#e0f0b0', '#23405a'], 'tan', { hair: HAIR.brown }),
  sand: dress(['#b99a78', '#fff0cc', '#5c4668'], 'brown', { hair: HAIR.black }),
  sky: dress(['#5a7fc0', '#dcebff', '#26397a'], 'light', { hair: HAIR.grey }),
  indigo: dress('indigo', 'deep', { hair: HAIR.black }),
  white: dress(['#d8cdbb', '#fffaf0', '#6d6488'], 'brown', { hair: HAIR.black }),
  nurse: dress(['#3f73b8', '#d2e6ff', '#1c2f70'], 'light', { hair: HAIR.black }),
};
/** The same coat on somebody old */
export const aged = (name, hair = 'silver') => ({ ...LOOKS[name], hair: HAIR[hair] });
export const CROWD = ['slate', 'teal', 'rose', 'plum', 'moss', 'sky', 'sand', 'indigo'];
export const CUTS = ['short', 'bob', 'bun', 'curl', 'short', 'bob', 'curl', 'short'];

/** An arm of a person in its own units: shoulder → hand, the elbow falls to the side `bend`. look as for persons, w = thickness at the shoulder */
export function reachArm(c, shoulder, hand, look, { w = 46, first = 150, second = 150, bend = 1, l = 0.5, r = 0.5, far = false, palm = true } = {}) {
  const [dx, dy] = [hand[0] - shoulder[0], hand[1] - shoulder[1]];
  const long = Math.min(Math.hypot(dx, dy) || 1, first + second - 2);
  const [ux, uy] = [dx / (Math.hypot(dx, dy) || 1), dy / (Math.hypot(dx, dy) || 1)];
  const along = (first ** 2 - second ** 2 + long ** 2) / (2 * long);
  const off = Math.sqrt(Math.max(0, first ** 2 - along ** 2)) * bend;
  const elbow = [shoulder[0] + ux * along - uy * off, shoulder[1] + uy * along + ux * off];
  const end = [shoulder[0] + ux * long, shoulder[1] + uy * long];
  const wrist = [mix(elbow[0], end[0], 0.86), mix(elbow[1], end[1], 0.86)];
  const [coat, lit, dark] = look.coat;
  const [skin, skinLit] = look.skin;
  if (palm) form(c, (q) => q.ellipse(end[0], end[1], w * 0.62, w * 0.5, Math.atan2(end[1] - elbow[1], end[0] - elbow[0]), 0, 7), far ? mixHex(skin, dark, 0.4) : skin, fade(end[0] - w * (r > l ? -0.6 : 0.6), end[1] - w * 0.5, end[0], end[1] + w * 0.2, skinLit, 0.7));
  const sleeve = limb([shoulder, elbow, wrist], [w, w * 0.88, w * 0.62]);
  const [x0, x1] = [Math.min(shoulder[0], elbow[0], wrist[0]) - w * 0.7, Math.max(shoulder[0], elbow[0], wrist[0]) + w * 0.7];
  body(c, sleeve, far ? mixHex(coat, dark, 0.55) : coat, fade(shoulder[0], elbow[1] + w * 1.2, shoulder[0], elbow[1] - w * 0.4, dark, 0.7), l > 0 && fade(x0, 0, x0 + w * 1.1, 0, lit, 0.8 * l), r > 0 && fade(x1, 0, x1 - w * 1.1, 0, lit, 0.8 * r));
  return end;
}
/** A round lamp glow with a hot core */
export const lampLight = (ctx, x, y, r, a = 1, colour = '#e8953c') => { halo(ctx, x, y, r, colour, 0.75 * a, { grain: 0.4 }); halo(ctx, x, y, r * 0.42, P.g1, 0.8 * a, { grain: 0.3 }); };
/** A picture that goes under in one tone, so that the next one can come up without two pictures lying over each other */
export const sunk = (draw, amount, colour) => (c) => { draw(c); if (amount <= 0) return; c.save(); c.globalAlpha *= amount; c.fillStyle = colour; c.fillRect(-6000, -6000, 14000, 13000); c.restore(); };
/**
 * A picture that is only seen through an opening with a soft edge, so that it can take the place of the old one without a double exposure and without an empty page between them.
 * way 'round' = a pool of light around (x, y) · 'tall' = a strip that opens to both sides of x · 'flat' = one that opens above and below y. r = how far it reaches, soft = share of r that fades
 */
export function opened(ctx, draw, { x, y, r, way = 'round', soft = 0.4 }) {
  if (r <= 1) return;
  const [picture, c] = memo('f opened', () => ({ pair: canvas() })).pair;
  c.reset();
  c.setTransform(ctx.getTransform());
  c.save();
  draw(c);
  c.restore();
  const image = way === 'round' ? c.createRadialGradient(x, y, 0, x, y, r) : way === 'tall' ? c.createLinearGradient(x - r, 0, x + r, 0) : c.createLinearGradient(0, y - r, 0, y + r);
  for (let i = 0; i <= 8; i++) {
    const a = `rgba(0,0,0,${s2(i / 8)})`; // from the edge inwards
    const at = (soft * i) / 8;
    if (way === 'round') image.addColorStop(1 - at, a);
    else { image.addColorStop(at / 2, a); image.addColorStop(1 - at / 2, a); }
  }
  c.globalCompositeOperation = 'destination-in';
  c.fillStyle = image;
  c.fillRect(-3000, -3000, 8000, 8000);
  ctx.save();
  ctx.resetTransform();
  ctx.drawImage(picture, 0, 0);
  ctx.restore();
}
const REACH = { round: 2300, tall: 2300, flat: 1500 };
/**
 * One thing goes from its place in the old picture to its place in the new one and brings the new picture with it: around it the new one opens while the old one lies in half light.
 * from, to = [x, y, size] · draw(ctx, x, y, size, u) · way as in opened() · open = [from, to] in u · dim = how dark the old one gets · keep = how much less than the thing the pictures grow
 */
export function bring(ctx, u, before, after, { from, to, draw, way = 'round', open = [0.1, 0.84], dim = 0.5, colour = '#1c1748', keep = 0.35, land = [0.1, 0.9], ease = q4 }) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const e = ease(u);
  const size = Math.exp(mix(Math.log(from[2]), Math.log(to[2]), e));
  const [x, y] = [mix(from[0], to[0], e), mix(from[1], to[1], e)];
  const grown = (own) => Math.exp(Math.log(size / own) * (1 - keep));
  const wide = lin(...open, u);
  if (wide < 1) sunk((c) => shot(c, on(from[0], from[1], Math.max(grown(from[2]), coverOf(from, x, y)), x, y), before), dim * s2(lin(0, 0.4, u)), colour)(ctx);
  const r = REACH[way] * wide ** 1.9;
  const s = Math.max(size / to[2], coverOf(to, x, y, way === 'flat' ? W : r, way === 'tall' ? H : r)); // the thing in the new picture lies exactly under the one that travels
  const next = (c) => shot(c, on(to[0], to[1], s, x, y), after);
  if (wide >= 1) next(ctx);
  else opened(ctx, next, { x, y, r, way, soft: 0.45 });
  faded(ctx, (land[0] ? s2(lin(0, land[0], u)) : 1) * (1 - s2(lin(land[1], 1, u))), (c) => draw(c, x, y, mix(size, s * to[2], s2(lin(0, 0.3, u))), u));
  return undefined;
}
/** The smallest size at which a picture hung at (x, y) by its point still covers the page, or as much of it as lies within rx and ry of that point, with the 118 px that every page() has to spare */
const coverOf = ([px, py], x, y, rx = W, ry = H) => Math.max(Math.min(x, rx) / (px + 118), Math.min(y, ry) / (py + 118), Math.min(W - x, rx) / (W + 118 - px), Math.min(H - y, ry) / (H + 118 - py));
export const pop = (from, dur, t) => s2(lin(from, from + dur, t));
