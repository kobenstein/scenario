// Shared tools of station C (3.01 to 3.50): people that only this station has, daylight, trees, hills, small things seen from above.
import { art, blob, dress, form, orb, plate, rgba, sh } from '../../../../bausatz/index.mjs';
import { chances } from './signs.mjs';
import { nightfall } from './s4_parts.mjs';

export const INK = '#2a2146';
/** Printed black on the poster in Geneva */
export const BLACK = '#1c1836';
/** Your neighbour in the example (3.38 to 3.50): on her own with a child. Dove blue like her car */
export const MOTHER = { look: dress(['#54709f', '#ffe6bc', '#26335f'], 'brown', { hair: '#22162c' }), hair: 'bun' };
export const CHILD = { look: dress(['#8a5f86', '#ffe2c0', '#43305c'], 'brown', { hair: '#22162c', jaw: 0.86 }), hair: 'curl' };
/** The three children of 3.32 and 3.37 */
export const KIDS = [
  { look: dress(['#3f7f86', '#ffe6bc', '#1c4354'], 'deep', { hair: '#14102a' }), hair: 'short' },
  { look: dress(['#7a5c9a', '#ffe0bc', '#3a2a5c'], 'deep', { hair: '#1a1230' }), hair: 'bob' },
  { look: dress(['#8f6a4a', '#ffe6bc', '#4a3036'], 'deep', { hair: '#14102a' }), hair: 'curl' },
];

/** Daylight that falls off towards the corners: what is far from x, y sinks into blue shade. a = how deep */
export const shade = (ctx, x, y, reach, a = 0.6, colour = '#1b2258') => nightfall(ctx, x, y, reach, a, colour);
/** A sky as plate: colours from above to the horizon, a light at sun = [x, y, reach] */
export const skyPlate = (key, w, h, stops, sun = null, seed = 1) => art(`129c ${key}`, w, h, (c) => c.drawImage(plate(w, h, (x, y) => 0.04 + 0.86 * (y / h) ** 1.15 + (sun ? 0.5 * Math.exp(-((Math.hypot(x - sun[0], y - sun[1]) / sun[2]) ** 1.7)) : 0), stops, { grain: 0.22, seed }), 0, 0), 1);

/** A round leafy tree, foot at x, y, h px high. tones = [base, lit, dark], lit from the side `from` (−1 left, 1 right) */
export function tree(c, x, y, h, seed = 1, tones = ['#4d6f58', '#f1d58a', '#22384a'], from = -1) {
  const r = 0.3 * h;
  form(c, [[x - 0.035 * h, y], [x - 0.02 * h, y - 0.55 * h], [x + 0.02 * h, y - 0.55 * h], [x + 0.04 * h, y]], '#4a3550', sh(x + from * 0.05 * h, 0, x, 0, '#c98f6a', 0.7));
  const v = chances(seed, 14);
  const bumps = Array.from({ length: 7 }, (_, i) => { const a = Math.PI * (0.92 + 1.16 * (i / 6)); return [x + Math.cos(a) * r * (0.78 + 0.25 * v[i]), y - 0.64 * h + Math.sin(a) * r * (0.8 + 0.25 * v[i + 7]), r * (0.5 + 0.18 * v[i])]; });
  form(c, (q) => { q.arc(x, y - 0.64 * h, r * 0.92, 0, 7); bumps.forEach(([bx, by, br]) => { q.moveTo(bx + br, by); q.arc(bx, by, br, 0, 7); }); }, tones[0], sh(x + from * r * 1.5, y - h, x - from * r * 0.1, y - 0.6 * h, tones[1], 0.85), sh(x - from * r * 1.6, y - 0.3 * h, x + from * r * 0.1, y - 0.62 * h, tones[2], 0.85));
}
/** Hills or a ridge from edge to edge: points of the upper line, down to `bottom` */
export const ridge = (c, points, bottom, base, ...light) => form(c, (q) => { blob(q, points, { close: false }); q.lineTo(points.at(-1)[0], bottom); q.lineTo(points[0][0], bottom); q.closePath(); }, base, ...light);
/** The shadow of leaves, for a table or a wall by a window. Origin top left, w × h px */
export function leafShadow(c, w, h, seed, colour) {
  const v = chances(seed, 240);
  for (let i = 0; i < 60; i++) {
    const [x, y, a, l] = [v[4 * i] * w, v[4 * i + 1] * h, v[4 * i + 2] * 6.28, 90 + 110 * v[4 * i + 3]];
    const [dx, dy] = [Math.cos(a) * l, Math.sin(a) * l];
    form(c, (q) => { q.moveTo(x, y); q.quadraticCurveTo(x + dx * 0.5 - dy * 0.34, y + dy * 0.5 + dx * 0.34, x + dx, y + dy); q.quadraticCurveTo(x + dx * 0.5 + dy * 0.34, y + dy * 0.5 - dx * 0.34, x, y); }, colour);
  }
}
/** A car from above, 200 units long, nose to the right, origin in its middle */
export function carTop(c, [base, lit, dark] = ['#7f95d6', '#dfe6ff', '#2b3576']) {
  form(c, (q) => q.roundRect(-92, -38, 200, 92, 24), rgba('#141a44', 0.45));
  form(c, (q) => q.roundRect(-100, -46, 200, 92, 26), base, sh(0, -52, 0, 8, lit, 0.9), sh(0, 56, 0, 10, dark, 0.8));
  form(c, [[36, -36], [58, -30], [58, 30], [36, 36]], '#141a52', sh(30, -40, 62, 0, '#ffe2b4', 0.55));
  form(c, [[-66, -30], [-50, -35], [-50, 35], [-66, 30]], '#141a52');
  form(c, (q) => q.roundRect(-46, -36, 78, 72, 12), base, orb(-10, -20, 70, lit, 0.8));
  for (const y of [-32, 24]) form(c, (q) => q.roundRect(92, y, 9, 13, 4), '#fff3cf');
}
/** Rain on a window: streaks that run down, inside w × h px */
export function rainStreaks(ctx, w, h, t, seed, count = 46, colour = '#e3ecfb') {
  const v = chances(seed, 3 * count);
  for (let i = 0; i < count; i++) {
    const speed = 0.35 + 0.8 * v[i];
    const y = ((v[i + count] + t * speed) % 1.2) * h - 0.1 * h;
    const x = v[i + 2 * count] * w + 6 * Math.sin(y * 0.03 + i);
    const long = 18 + 46 * speed;
    form(ctx, [[x - 1.6, y - long], [x + 1.6, y - long], [x + 2.6, y], [x, y + 4], [x - 2.6, y]], rgba(colour, 0.32 + 0.3 * v[i]));
  }
}
/** Late light over a whole picture: nearly white round `light` = [x, y] on the screen (or fn(t, s)), violet far from it. Bright paper does not glare, and still one side of the picture is lit */
export const calm = (draw, light = [960, 460], { reach = 1300, veil = '#a49bd0' } = {}) => (ctx, t, s) => {
  draw(ctx, t, s);
  const [x, y] = typeof light === 'function' ? light(t, s) : light;
  const tint = ctx.createRadialGradient(x, y, reach * 0.08, x, y, reach);
  for (const [at, colour] of [[0, '#fdefe2'], [0.4, '#d7cbdf'], [1, veil]]) tint.addColorStop(at, colour);
  ctx.save();
  ctx.globalCompositeOperation = 'multiply';
  ctx.fillStyle = tint;
  ctx.fillRect(0, 0, 1920, 1080);
  ctx.restore();
};
