// Station F (6.16 to S.38), what several of its pictures use: painted rooms, a cone of light, small print, people with a voice of their own, an arm that goes where it is told.
import { art, clamp, dress, form, H, halo, lin, limb, mix, mixHex, P, s2, type, W, widthOf } from '../../../../bausatz/index.mjs';
import { faded } from './e_kit.mjs';
import { lay } from './g_kit.mjs';
import { body, fade } from './signs.mjs';

export { between, blendOf, blot, boxPts, carry, chance, change, clipTo, cloud, cord, crownTree, dive, faded, frameOf, hills, holed, HOME, inAndOut, lay, lineOf, motes, near, on, paged, seamless, shot, shrink, smooth, softly, step, suitcase, TAU, through, tone, upTo, way } from './g_kit.mjs';
export { lamplight } from './e_kit.mjs';
export { shotOf } from './d_kit.mjs';

/** A ground for the whole page with 120 px to spare, painted once. draw works in px of the page */
export const page = (ctx, key, draw) => ctx.drawImage(art(`f ${key}`, W + 240, H + 240, (c) => { c.translate(120, 120); draw(c); }, 1), -120, -120);
/** Ground of a page() with its light at (x, y) */
export const dusk = (c, x, y, reach, stops, options = {}) => lay(c, x, y, reach, stops, { seed: 301, ...options });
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
export const pop = (from, dur, t) => s2(lin(from, from + dur, t));
