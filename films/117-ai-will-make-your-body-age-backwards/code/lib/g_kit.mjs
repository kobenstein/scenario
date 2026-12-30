// Station G (S.39 to the end), what several of its pictures use: painted grounds, windows, tables, shadows, food and small transitions.
import { art, blob, clamp, form, H, lin, memo, mixHex, plate, prng, s2, W } from '../../../../bausatz/index.mjs';
import { near } from './c_kit.mjs';
import { lineOf } from './e_kit.mjs';
import { body, fade, rim } from './signs.mjs';

export { boxPts, carry, clipTo, dive, faded, ground, HOME, near, on, shot, shrink, through, paged } from './c_kit.mjs';
export { between, blendOf, change, inAndOut, lineOf, smooth, suitcase, way } from './e_kit.mjs';
export { seamless } from './a_seam.mjs';

export const TAU = 2 * Math.PI;
/** A changing colour or strength in few steps, so that the grain cache stays small */
export const step = (value, parts = 12) => Math.round(clamp(value) * parts) / parts;
/** Colour between two, in twelve steps */
export const tone = (from, to, share) => mixHex(from, to, step(share));
/** Scattered numbers 0..1 that stay the same */
export const chance = (seed, count) => memo(`g chance ${seed} ${count}`, () => { const random = prng(seed); return Array.from({ length: count }, random); });
/**
 * A picture for the whole page with 120 px to spare on every side, painted once. draw works in px of the page.
 * evening = [x, y, reach, close, far] lies over it as a warm to indigo glaze, `close` strong 0..1 at the light (x, y), `far` strong at `reach`, so that the figures stand out. Holes stay open
 */
export function scenery(ctx, key, draw, evening = null) {
  const page = (name, paint) => art(`g ${name}`, W + 240, H + 240, (c) => { c.translate(120, 120); paint(c); }, 1);
  const day = () => page(key, draw);
  ctx.drawImage(!evening ? day() : page(`${key} evening`, (c) => {
    const [x, y, reach, close, far] = evening;
    const glaze = c.createRadialGradient(x, y, reach * 0.12, x, y, reach);
    glaze.addColorStop(0, mixHex('#ffffff', '#6a2a4c', close));
    glaze.addColorStop(0.5, mixHex('#ffffff', '#4a2470', (close + far) / 2));
    glaze.addColorStop(1, mixHex('#ffffff', '#1c1668', far));
    c.drawImage(day(), -120, -120);
    c.globalCompositeOperation = 'multiply';
    c.fillStyle = glaze;
    c.fillRect(-140, -140, W + 280, H + 280);
    c.globalCompositeOperation = 'destination-in';
    c.drawImage(day(), -120, -120);
  }), -120, -120);
}
/** Ground of a scenery(): light around (x, y) that falls off over `reach` */
export const lay = (c, x, y, reach, stops, { base = 0.08, flat = 0.75, grain = 0.3, seed = 201 } = {}) => c.drawImage(plate(W + 240, H + 240, (px, py) => base + (1 - base) * near(px - 120, py - 120, x, y, reach, flat, 1.25), stops, { grain, seed, step: 8 }), -120, -120);

/** The shadow of something on the floor: a soft, flat blot that leans away from the light */
export function blot(ctx, x, y, wide, high, colour = '#3a2468', strength = 0.55) {
  const spot = art(`g blot ${colour}`, 400, 100, (c) => {
    const image = c.createRadialGradient(200, 50, 0, 200, 50, 200);
    image.addColorStop(0, colour);
    image.addColorStop(0.45, colour);
    image.addColorStop(1, `${colour}00`);
    c.save();
    c.translate(0, 50);
    c.scale(1, 0.25);
    c.translate(0, -50);
    c.fillStyle = image;
    c.fillRect(0, -200, 400, 500);
    c.restore();
  });
  ctx.save();
  ctx.globalAlpha *= strength;
  ctx.drawImage(spot, x - wide, y - high, wide * 2, high * 2);
  ctx.restore();
}
/** Rolling hills one behind the other. rows = [[height at the left, middle, right, colour, lit edge], …], far to near, light from (x, y) */
export function hills(c, rows, [x, y]) {
  for (const [i, [left, middle, right, colour, lit]] of rows.entries()) {
    const line = [[-160, left], [W * 0.22, (left + middle) / 2 - 26 * Math.sin(i * 2 + 1)], [W * 0.5, middle], [W * 0.78, (middle + right) / 2 + 24 * Math.sin(i * 3)], [W + 160, right]];
    const land = (q) => blob(q, [[...line[0], 1], ...line.slice(1, -1), [...line.at(-1), 1], [W + 160, H + 200, 1], [-160, H + 200, 1]]);
    body(c, land, colour, fade(x, Math.min(y, middle - 60), x + (W / 2 - x) * 0.3, middle + 330, lit, 0.7), rim((q) => blob(q, line, { close: false }), lit, 44, 0.55, { open: true }));
  }
}
/** A round tree crown on a trunk, (x, y) = its foot, h = height. sway in px */
export function crownTree(c, x, y, h, { tones = ['#5a8a7a', '#ffe3a0', '#33406e'], side = 1, sway = 0 } = {}) {
  const top = [x + sway, y - h * 0.62];
  form(c, [[x - h * 0.035, y], [x - h * 0.02 + sway * 0.6, y - h * 0.5], [x + h * 0.02 + sway * 0.6, y - h * 0.5], [x + h * 0.035, y]], '#5a3a62');
  const crown = (q) => blob(q, Array.from({ length: 11 }, (_, i) => { const a = (i / 11) * TAU; const r = h * (0.3 + 0.045 * Math.sin(i * 2.4 + h)); return [top[0] + r * 0.95 * Math.cos(a), top[1] + r * 1.12 * Math.sin(a)]; }));
  body(c, crown, tones[0], fade(top[0] + side * h * 0.34, top[1] - h * 0.3, top[0] - side * h * 0.16, top[1] + h * 0.12, tones[1], 0.8), fade(top[0] - side * h * 0.3, top[1] + h * 0.34, top[0] + side * h * 0.05, top[1], tones[2], 0.7));
}
/** The frame of a window around an opening, light from outside. bars = [across, down] as shares */
export function frameOf(c, { x, y, w, h }, { wood = '#7a5a9c', lit = '#ffe2b0', thick = 26, across = [0.5], down = [], sill = 40 } = {}) {
  const bars = [[x - thick, y - thick, w + 2 * thick, thick], [x - thick, y, thick, h], [x + w, y, thick, h], ...across.map((s) => [x + s * w - thick * 0.32, y, thick * 0.64, h]), ...down.map((s) => [x, y + s * h - thick * 0.28, w, thick * 0.56])];
  for (const [a, b, d, e] of bars) form(c, (q) => q.rect(a, b, d, e), wood, d > e ? fade(0, b + e, 0, b - e * 0.4, lit, 0.7) : fade(a < x + w / 2 ? a + d : a, 0, a < x + w / 2 ? a - d * 0.3 : a + d * 1.3, 0, lit, 0.75));
  if (sill) form(c, (q) => q.rect(x - thick * 2.2, y + h, w + thick * 4.4, sill), wood, fade(0, y + h, 0, y + h + sill * 1.2, lit, 0.95));
}
/** The wall of a room around windows: the same picture as lay(), but with holes */
export function holed(c, holes, draw) {
  c.save();
  c.beginPath();
  c.rect(-140, -140, W + 280, H + 280);
  for (const { x, y, w, h } of holes) c.rect(x, y, w, h);
  c.clip('evenodd');
  draw(c);
  c.restore();
}
/** A thick cord along points with twisted strands, gold by default */
export function cord(c, points, width, { base = '#c98a34', lit = '#ffe3a0', dark = '#7a4430', slide = 0 } = {}) {
  lineOf(c, points, [[width, dark], [width * 0.8, base]], { curved: points.length > 2 });
  let long = 0;
  const gap = width * 0.85;
  c.save();
  c.lineCap = 'round';
  c.strokeStyle = lit;
  c.lineWidth = width * 0.2;
  c.beginPath();
  points.slice(1).forEach(([bx, by], i) => {
    const [ax, ay] = points[i];
    const size = Math.hypot(bx - ax, by - ay) || 1;
    const [dx, dy] = [(bx - ax) / size, (by - ay) / size];
    for (let at = gap - ((long + slide) % gap + gap) % gap; at < size; at += gap) {
      const [px, py] = [ax + dx * at, ay + dy * at];
      c.moveTo(px - dy * width * 0.34 - dx * width * 0.3, py + dx * width * 0.34 - dy * width * 0.3);
      c.lineTo(px + dy * width * 0.34 + dx * width * 0.3, py - dx * width * 0.34 + dy * width * 0.3);
    }
    long += size;
  });
  c.stroke();
  c.restore();
}
/** An apple, r = radius */
export function apple(c, x, y, r, { rot = 0, tones = ['#d0663a', '#ffd890', '#6a2a50'] } = {}) {
  c.save();
  c.translate(x, y);
  c.rotate(rot);
  form(c, [[-r * 0.06, -r * 0.7], [r * 0.12, -r * 1.35], [r * 0.24, -r * 1.3], [r * 0.08, -r * 0.7]], '#4a2a4c');
  const shape = (q) => blob(q, [[0, -r * 0.82], [r * 0.55, -r * 0.98], [r, -r * 0.3], [r * 0.72, r * 0.68], [r * 0.2, r * 0.98], [-r * 0.2, r * 0.98], [-r * 0.72, r * 0.68], [-r, -r * 0.3], [-r * 0.55, -r * 0.98]]);
  body(c, shape, tones[0]);
  c.rotate(-rot);
  c.save();
  c.beginPath();
  c.arc(0, 0, r * 0.98, 0, 7);
  c.clip();
  fade(r, -r, -r * 0.3, r * 0.3, tones[1], 0.75)(c);
  fade(-r, r, r * 0.2, -r * 0.2, tones[2], 0.75)(c);
  c.restore();
  c.restore();
}
/** Dust that dances in a beam of light: count specks in the box */
export function motes(c, t, { x, y, w, h }, count, colour = '#fff3cc', size = 1) {
  const spots = chance(count * 7, count * 3);
  c.save();
  c.fillStyle = colour;
  const alpha = c.globalAlpha;
  for (let i = 0; i < count; i++) {
    const [a, b, d] = [spots[i * 3], spots[i * 3 + 1], spots[i * 3 + 2]];
    c.globalAlpha = alpha * (0.35 + 0.5 * (0.5 + 0.5 * Math.sin(t * (0.8 + d) + i)));
    c.beginPath();
    c.arc(x + ((a + t * 0.012 * (0.5 + d)) % 1) * w, y + ((((b - t * 0.02 * (0.4 + d)) % 1) + 1) % 1) * h, size * (1.2 + 2.6 * d), 0, 7);
    c.fill();
  }
  c.restore();
}
/** Clouds as soft lumps. (x, y) = middle of the flat lower edge, w = width */
export function cloud(c, x, y, w, { base = '#f6c8b0', lit = '#fff6dc', dark = '#a888c0', side = 1, seed = 1 } = {}) {
  const lumps = Array.from({ length: 6 }, (_, i) => [x + w * (-0.42 + i * 0.17), y - w * (0.07 + 0.13 * Math.sin(((i + 0.6) / 6.2) * Math.PI) * (1 + 0.35 * Math.sin(i * 2.7 + seed)))]);
  const shape = (q) => blob(q, [[x - w * 0.52, y, 1], [x - w * 0.54, y - w * 0.05], ...lumps, [x + w * 0.54, y - w * 0.05], [x + w * 0.52, y, 1]]);
  body(c, shape, base, fade(x + side * w * 0.3, y - w * 0.24, x - side * w * 0.05, y - w * 0.02, lit, 0.9), fade(x, y + w * 0.02, x, y - w * 0.1, dark, 0.5));
}
/** A ring of light rays or marks of chalk is drawn stroke by stroke: points up to `share` of their length */
export function upTo(points, share) {
  const long = points.slice(1).map(([x, y], i) => Math.hypot(x - points[i][0], y - points[i][1]));
  let left = clamp(share) * long.reduce((a, b) => a + b, 0);
  const seen = [points[0]];
  for (let i = 0; i < long.length && left > 0; i++) {
    const part = Math.min(1, left / (long[i] || 1));
    seen.push([points[i][0] + (points[i + 1][0] - points[i][0]) * part, points[i][1] + (points[i + 1][1] - points[i][1]) * part]);
    left -= long[i];
  }
  return seen;
}
export const softly = (from, to, t) => s2(lin(from, to, t));
/** When a phrase is said in a row, for pictures that stand over several rows: said(s, 'S.41') → fn(phrase, nth) */
export const said = (s, row) => (phrase, nth = 0) => s.T.G(phrase, nth, s.r(row) - 0.3);
/** Middle joint of an arm or a leg in space, bent towards `pole`, the same way as in you() */
export function kneeOf(from, to, first, second, pole) {
  const line = to.map((value, i) => value - from[i]);
  const long = Math.hypot(...line) || 1;
  const reach = Math.min(long, first + second - 0.5);
  const along = line.map((value) => value / long);
  const onLine = (first ** 2 - second ** 2 + reach ** 2) / (2 * reach);
  const off = Math.sqrt(Math.max(0, first ** 2 - onLine ** 2));
  const dot = pole.reduce((sum, value, i) => sum + value * along[i], 0);
  const out = pole.map((value, i) => value - dot * along[i]);
  const size = Math.hypot(...out) || 1;
  return from.map((value, i) => value + along[i] * onLine + (out[i] / size) * off);
}
