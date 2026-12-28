// What the pictures of part 5 (S.01 to the end picture) share: pages for whole pictures, ways from one picture to the next, all thirty place numbers, a cone, the dark away from the lamp.
// The things themselves live in one file per place, lib/s5_*.mjs. The camera that may stand anywhere comes from part 4a: metres, X right, Y up, Z towards us.
import fs from 'node:fs';
import {
  canvas, circlePts, clamp, form, freeze, H, halo, lin, memo, mix, prng, s2, sh, trace, type, W,
} from '../../../../bausatz/index.mjs';
import { GOLD } from './look.mjs';

export { arm, between, block, box, camera, contact, dim, hull, laid, mid, shadowOn, turnBy } from './s4a_parts.mjs';

export const ALL = [[-80, -80], [W + 80, -80], [W + 80, H + 80], [-80, H + 80]];

// ── pages ──
const PAGES = Array.from({ length: 4 }, () => canvas());
/** A whole picture that is cut, moved or zoomed is painted on one of these first. Valid until the same number is used again. Page 3 belongs to way() */
export function still(i, draw, { cut = false } = {}) {
  const [picture, ctx] = PAGES[i];
  ctx.reset();
  draw(ctx);
  return cut ? freeze(picture) : picture;
}

const SEAM = 0.06; // share of a way at both ends in which it settles into exactly the old or the new picture
/**
 * A way into the next shot, for out: draw(ctx, u, { before, after, t, s, next }). s belongs to the shot that ends, next to the one that begins.
 * seams = [in, out]: false where draw() itself ends in exactly that picture
 */
export const way = (lead, dur, draw, seams = [true, true]) => (next) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    draw(ctx, u, { before, after, t, s, next: next.s });
    const [old, fresh] = [seams[0] ? 1 - s2(lin(0, SEAM, u)) : 0, seams[1] ? s2(lin(1 - SEAM, 1, u)) : 0];
    if (old <= 0 && fresh <= 0) return null;
    ctx.save();
    ctx.globalAlpha *= Math.max(old, fresh);
    ctx.drawImage(still(3, old > 0 ? before : after), 0, 0);
    ctx.restore();
    return null;
  },
});
/** The second a phrase begins, looked for from the beginning of a row on */
export const heard = (s) => (phrase, row, nth = 0) => s.T.G(phrase, nth, s.r(row) - 0.05);

/** Runs draw inside an outline: a list of points or a function that draws the path */
export function inside(ctx, path, draw) {
  ctx.save();
  ctx.beginPath();
  if (typeof path === 'function') path(ctx);
  else trace(ctx, path);
  ctx.clip();
  draw(ctx);
  ctx.restore();
}
/** A finished page, zoomed about one point of it that lies at `to` on the screen */
export const zoomPage = (ctx, page, k, [fx, fy], [tx, ty] = [fx, fy]) => ctx.drawImage(page, tx - fx * k, ty - fy * k, W * k, H * k);

/** Everything far from the lamp at (x, y) sinks into shadow. near, far = px where it begins and where it is deepest, a = how deep, tone = the colour of the dark */
export function gloom(ctx, x, y, { near = 260, far = 1250, a = 0.6, tone = '#2b2f66' } = {}) {
  if (a <= 0) return;
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.globalCompositeOperation = 'multiply';
  const dark = ctx.createRadialGradient(x, y, near, x, y, far);
  const channels = [1, 3, 5].map((i) => parseInt(tone.slice(i, i + 2), 16));
  for (const [at, deep] of [[0, 0], [0.25, 0.28], [0.55, 0.72], [1, 1]]) dark.addColorStop(at, `rgb(${channels.map((v) => Math.round(mix(255, v, deep))).join(',')})`);
  ctx.fillStyle = dark;
  ctx.fillRect(-W, -H, 3 * W, 3 * H);
  ctx.restore();
}
/** 0 → 1 → 0: comes between a and b, goes between c and d */
export const during = (t, a, b, c, d) => s2(Math.min(lin(a, b, t), 1 - lin(c, d, t)));

/** A blade of grass, a tapered stroke from its foot that bends to one side. Adds itself to the path, so that many of one colour are filled together */
export function blade(c, x, y, long, bend, wide) {
  c.moveTo(x - wide, y);
  c.quadraticCurveTo(x - wide * 0.4 + bend * 0.2, y - long * 0.6, x + bend, y - long);
  c.quadraticCurveTo(x + wide * 0.8 + bend * 0.25, y - long * 0.5, x + wide, y);
  c.closePath();
}
/** Many small shapes in heaps of 24 to one path: list.forEach adds one shape each, a single huge path would take seconds */
export function heaps(ctx, list, colour, add) {
  ctx.fillStyle = colour;
  for (let i = 0; i < list.length; i += 24) {
    ctx.beginPath();
    for (const one of list.slice(i, i + 24)) add(ctx, one);
    ctx.fill();
  }
}
/** Stars, always the same for one seed. a = how strong, low = y under which there are none */
export function stars(ctx, seed, count, low, a = 1, t = 0) {
  const places = memo(`5 stars ${seed} ${count}`, () => {
    const random = prng(seed);
    return Array.from({ length: count }, () => ({ x: random() * (W + 160) - 80, v: random(), r: mix(0.9, 2.5, random() ** 3), a: mix(0.25, 0.95, random()), p: random() * 6.28 }));
  });
  if (a <= 0) return;
  ctx.save();
  ctx.fillStyle = '#e9eeff';
  const all = ctx.globalAlpha;
  for (const { x, v, r, a: own, p } of places) {
    ctx.globalAlpha = all * a * own * (1 - v * 0.7) * (0.85 + 0.15 * Math.sin(t * 1.3 + p));
    ctx.beginPath();
    ctx.arc(x, v * low, r, 0, 7);
    ctx.fill();
  }
  ctx.restore();
}

// ── the thirty place numbers, each in the stuff of its place ──
/** What a part hands on as `numbers`. Parts 2b and 2c may still be missing: then their numbers are plain ones, and the film goes on */
async function numbersOf(name) {
  if (!fs.existsSync(new URL(`./${name}.mjs`, import.meta.url))) return {};
  try {
    return (await import(`./${name}.mjs`)).numbers ?? {};
  } catch (error) {
    console.warn(`[film] the numbers of lib/${name}.mjs cannot be read (${error.message}), S.02 draws plain ones`);
    return {};
  }
}
const SOURCES = ['hook_parts', 's1a_numbers', 's1b_parts', 's2a_numbers', 's2b_parts', 's2c_parts', 's3_numbers', 's4a_numbers', 's4b_parts'];
const MADE = Object.assign({}, ...(await Promise.all(SOURCES.map(numbersOf))));
const plain = (n) => (ctx, x, y, h) => {
  type(ctx, String(n), x + h * 0.03, y + h * 0.02, { size: h * 1.42, align: 'center', color: '#20244f' });
  type(ctx, String(n), x, y, { size: h * 1.42, align: 'center', color: '#b9b4d8' });
};
/** One number as a frozen sprite with the edges of what is really drawn: { picture, gold, foot: [x, y], heart: [x, y], left, right, top, h } in px of the sprite. gold = the same shape as light */
export const numberSprite = (n, h) => memo(`5 number ${n} ${h}`, () => {
  const [w, high] = [Math.ceil(h * 3.6), Math.ceil(h * 1.4)];
  const foot = [w / 2, h * 1.2];
  const [picture, ctx] = canvas(w, high);
  ctx.save();
  (MADE[n] ?? plain(n))(ctx, ...foot, h);
  ctx.restore();
  const { data } = ctx.getImageData(0, 0, w, high);
  let [left, right, top] = [w, 0, high];
  for (let y = 0; y < high; y += 2) {
    for (let x = 0; x < w; x += 2) {
      if (data[(y * w + x) * 4 + 3] < 90) continue;
      left = Math.min(left, x);
      right = Math.max(right, x);
      top = Math.min(top, y);
    }
  }
  let [heart, near] = [[w / 2, foot[1] - h / 2], 1e9]; // the painted spot closest to its middle: there the small light sits
  const deep = Math.round(h * 0.028);
  for (let y = Math.round(top); y < foot[1]; y += 3) {
    for (let x = left; x < right; x += 3) {
      const away = Math.hypot(x - w / 2, (y - (foot[1] - 0.46 * h)) * 1.2);
      const solid = (dx, dy) => data[((y + dy) * w + x + dx) * 4 + 3] > 200;
      if (away < near && solid(0, 0) && solid(deep, 0) && solid(-deep, 0) && solid(0, deep) && solid(0, -deep)) [heart, near] = [[x, y], away];
    }
  }
  const [gold, light] = canvas(w, high);
  light.drawImage(picture, 0, 0);
  light.globalCompositeOperation = 'source-atop';
  const shine = light.createLinearGradient(0, foot[1], 0, foot[1] - h);
  [[0, GOLD.light], [0.45, GOLD.base], [1, GOLD.deep]].forEach(([at, colour]) => shine.addColorStop(at, colour));
  light.globalAlpha = 0.85;
  light.fillStyle = shine;
  light.fillRect(0, 0, w, high);
  return { picture: freeze(picture), gold: freeze(gold), foot, heart, left, right, top, h };
});
/** That number with its foot at (x, y), h px high. lit 0..1 = the small light inside it. Returns where that light sits */
export function placeNumber(ctx, n, x, y, h, lit = 0) {
  const { picture, gold, foot, heart, h: own } = numberSprite(n, h > 330 ? 660 : h > 150 ? 320 : 160);
  const k = h / own;
  const put = (what) => ctx.drawImage(what, x - foot[0] * k, y - foot[1] * k, what.width * k, what.height * k);
  put(picture);
  const inner = [x + (heart[0] - foot[0]) * k, y + (heart[1] - foot[1]) * k];
  if (lit <= 0) return inner;
  ctx.save();
  ctx.globalAlpha *= 0.5 * lit;
  put(gold);
  ctx.restore();
  return inner;
}

// ── a cone: megaphones, flowers ──
/** Outline of an ellipse, lean in radians */
export const oval = (x, y, rx, ry, lean = 0, count = 64) => circlePts(0, 0, 1, count).map(([px, py]) => [x + px * rx * Math.cos(lean) - py * ry * Math.sin(lean), y + px * rx * Math.sin(lean) + py * ry * Math.cos(lean)]);
/** A small golden light: shine, core. r = px of the core */
export function spark(ctx, x, y, r, a = 1) {
  if (a <= 0) return;
  halo(ctx, x, y, r * 11, GOLD.base, 0.55 * a, { grain: 0.25 });
  halo(ctx, x, y, r * 4, GOLD.light, 0.9 * a, { grain: 0 });
  form(ctx, circlePts(x, y, r * clamp(a), 20), GOLD.core);
}
/** Light and dark on a ball-like thing with the lamp at angle `from` */
export const rounded = (x, y, r, from, lit, dark, a = 0.8) => [
  sh(x - Math.cos(from) * r, y - Math.sin(from) * r, x + Math.cos(from) * r * 0.35, y + Math.sin(from) * r * 0.35, dark, a),
  sh(x + Math.cos(from) * r * 1.05, y + Math.sin(from) * r * 1.05, x + Math.cos(from) * r * 0.3, y + Math.sin(from) * r * 0.3, lit, a),
];
