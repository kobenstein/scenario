// Light and grain: what makes the look. A body is one flat colour, and every shadow and every lit edge on it breaks up into stipple.
//
// Three rules that keep long renders alive and the grain honest:
//   · A cached picture is painted once, then frozen, and never touched again. plate, soft, art and pixels do this for you.
//   · Scale things with scaled(), layer() or stage.on(), not with a bare ctx.scale: only then the grain stays 1:1 on the screen.
//   · Do not fade a drawing made of several parts with globalAlpha, its inside shows through. Let it grow, or lay darkness over it.
import { canvas, clamp, mix, P, prng, rgb } from './base.mjs';

// ── caches ──
const PICTURE_BUDGET = 160e6; // pixels of all pictures that memo() keeps. A pixel costs about 9 bytes, because the library holds each picture twice.
const kept = new Map(); // what was used last stands at the end
let keptPixels = 0;
const pixelsOf = (value) => (value?.width * value?.height) || 0;
/** Computes a value once per key and keeps it. When the pictures among them get too many, the one that nobody has used for the longest time goes and is made again if it comes back. */
export function memo(key, make) {
  if (kept.has(key)) {
    const value = kept.get(key);
    if (pixelsOf(value)) {
      kept.delete(key); // back in at the young end
      kept.set(key, value);
    }
    return value;
  }
  const value = make();
  kept.set(key, value);
  keptPixels += pixelsOf(value);
  for (const [oldKey, old] of kept) {
    if (keptPixels <= PICTURE_BUDGET) break;
    if (!pixelsOf(old) || old === value) continue;
    kept.delete(oldKey);
    keptPixels -= pixelsOf(old);
  }
  return value;
}

// Grain sprites depend on the colour. A colour that changes over time makes new ones on every frame, so the oldest have to go.
const SPRITE_BUDGET = 100e6; // pixels
const sprites = new Map();
let spritePixels = 0;
function sprite(key, make) {
  let found = sprites.get(key);
  if (found) {
    sprites.delete(key); // back in at the young end
  } else {
    found = make();
    spritePixels += found.width * found.height;
    for (const [oldKey, old] of sprites) {
      if (spritePixels <= SPRITE_BUDGET) break;
      sprites.delete(oldKey);
      spritePixels -= old.width * old.height;
    }
  }
  sprites.set(key, found);
  return found;
}

/** Call once after painting a canvas that will be drawn many times. Without it, every drawImage copies all its pixels and memory runs full. */
export function freeze(picture) {
  picture.encodeSync('jpeg', 1); // forces the library to take its one snapshot now
  return picture;
}

/** A finished drawing as a picture of its own. A canvas holds on to everything that was ever drawn on it: without this, a drawing with grain keeps all its sprites in memory. */
function detached(picture) {
  const { width, height } = picture;
  const [copy, ctx] = canvas(width, height);
  ctx.putImageData(picture.getContext('2d').getImageData(0, 0, width, height), 0, 0);
  return freeze(copy);
}

// ── noise ──
const SIDE = 1024;
const WRAP = SIDE - 1;
const fine = new Uint8Array(SIDE * SIDE);
const stipple = new Uint8Array(SIDE * SIDE); // 2 × 2 px dots with more contrast: the visible grain
{
  const random = prng(4711);
  for (let i = 0; i < fine.length; i++) fine[i] = random() * 256;
  for (let y = 0; y < SIDE; y++) {
    const row = y * SIDE;
    const below = ((y + 1) & WRAP) * SIDE;
    for (let x = 0; x < SIDE; x++) {
      const right = (x + 1) & WRAP;
      const mean = (fine[row + x] + fine[row + right] + fine[below + x] + fine[below + right]) / 1020;
      stipple[row + x] = 255 * clamp((mean - 0.5) * 1.75 + 0.5);
    }
  }
}
const read = (table, x, y) => table[(y & WRAP) * SIDE + (x & WRAP)] / 255;

/** Paints a frozen picture pixel by pixel. fill(x, y, bytes, i) writes red, green, blue, alpha to bytes[i … i + 3]. */
function paint(width, height, fill) {
  const [picture, ctx] = canvas(width, height);
  const image = ctx.createImageData(width, height);
  for (let y = 0, i = 0; y < height; y++) {
    for (let x = 0; x < width; x++, i += 4) fill(x, y, image.data, i);
  }
  ctx.putImageData(image, 0, 0);
  return freeze(picture);
}

/** Same as paint, for one colour whose alpha (0..1) changes from pixel to pixel */
function paintAlpha(width, height, colour, alpha) {
  const [red, green, blue] = rgb(colour);
  return paint(width, height, (x, y, bytes, i) => {
    bytes[i] = red;
    bytes[i + 1] = green;
    bytes[i + 2] = blue;
    bytes[i + 3] = 255 * alpha(x, y);
  });
}

// ── big graded pictures ──
const SHADES = 1024;
/** Colour table from stops [[position, '#hex', alpha = 1], …] */
function shades(stops) {
  const table = new Uint8ClampedArray(SHADES * 4);
  for (let i = 0; i < SHADES; i++) {
    const position = i / (SHADES - 1);
    let upper = 1;
    while (upper < stops.length - 1 && position > stops[upper][0]) upper++;
    const [start, from, fromAlpha = 1] = stops[upper - 1];
    const [end, to, toAlpha = 1] = stops[upper];
    const share = clamp((position - start) / (end - start || 1));
    const target = rgb(to);
    table.set(rgb(from).map((channel, k) => mix(channel, target[k], share)), i * 4);
    table[i * 4 + 3] = 255 * mix(fromAlpha, toAlpha, share);
  }
  return table;
}

/**
 * A large graded picture (wall, sky, floor) as a frozen canvas: value(x, y) → 0..1 in px, coloured by stops [[position, '#hex', alpha = 1], …].
 * Grain sits only where the value is changing colour. Expensive: build it once, inside memo().
 */
export function plate(width, height, value, stops, { grain = 0.15, step = 6, seed = 0, coarse = true } = {}) {
  const w = Math.round(width);
  const h = Math.round(height);
  const table = shades(stops);
  const noise = coarse ? stipple : fine;
  // The value is smooth, so it is computed on a grid of `step` px and interpolated in between
  const columns = Math.ceil(w / step) + 2;
  const rows = Math.ceil(h / step) + 2;
  const grid = new Float32Array(columns * rows);
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) grid[row * columns + column] = clamp(value(column * step, row * step));
  }
  return paint(w, h, (x, y, bytes, i) => {
    const column = Math.floor(x / step);
    const row = Math.floor(y / step);
    const across = x / step - column;
    const down = y / step - row;
    const cell = row * columns + column;
    const top = grid[cell] * (1 - across) + grid[cell + 1] * across;
    const bottom = grid[cell + columns] * (1 - across) + grid[cell + columns + 1] * across;
    const level = top * (1 - down) + bottom * down;
    const jitter = (read(noise, x + seed * 57, y + seed * 131) - 0.5) * grain * Math.min(1, 6 * level * (1 - level) + 0.12);
    const shade = Math.floor(clamp(level + jitter) * (SHADES - 1)) * 4;
    for (let k = 0; k < 4; k++) bytes[i + k] = table[shade + k];
  });
}

/** A sprite painted pixel by pixel, only for cached art: fill(x, y, noise −.5…+.5) → [red, green, blue, alpha 0..1] or null */
export const pixels = (key, width, height, fill) => memo(`pixels ${key}`, () => paint(width, height, (x, y, bytes, i) => {
  const colour = fill(x, y, read(stipple, x, y) - 0.5);
  if (!colour) return;
  for (let k = 0; k < 3; k++) bytes[i + k] = colour[k];
  bytes[i + 3] = 255 * colour[3];
}));

// ── scale: how many screen pixels one drawing unit covers right now ──
let pxPerUnit = 1;
export const unit = () => pxPerUnit;
/** Runs draw() as if everything were `factor` times larger. For camera functions; films use scaled(), layer() and stage.on(). */
export function withUnit(factor, draw) {
  const before = pxPerUnit;
  pxPerUnit *= factor;
  try {
    return draw();
  } finally {
    pxPerUnit = before;
  }
}
/** Draws a thing at (x, y) in its own units, `size` screen pixels per unit. flip mirrors it left to right. */
export function scaled(ctx, x, y, size, draw, rotation = 0, flip = false) {
  withUnit(Math.abs(size), () => {
    ctx.save();
    ctx.translate(x, y);
    if (rotation) ctx.rotate(rotation);
    ctx.scale(flip ? -size : size, size);
    draw(ctx);
    ctx.restore();
  });
}
/** Cached pictures are always painted at the same scale. Otherwise their grain would depend on which frame a render machine draws first. */
const atUnitOne = (draw) => withUnit(1 / pxPerUnit, draw);

// ── shading steps: give them to form(), which clips them to the shape ──
const RAMP_LENGTHS = [48, 96, 192, 384, 768, 1400];
const [, brush] = canvas(1, 1);
/** One colour, dense at the left edge, breaking up into stipple towards the right. A pattern that repeats downwards without a seam. */
const ramp = (colour, length, hardness) => sprite(`ramp ${colour} ${length} ${hardness}`, () => {
  const picture = paintAlpha(length, SIDE, colour, (x, y) => {
    const rest = 1 - x / (length - 1);
    const density = rest ** 1.25 * 1.12 - 0.06;
    return clamp(0.5 + (density - read(stipple, x + length * 3, y)) * hardness) * clamp(rest * 6);
  });
  return { width: length, height: SIDE, pattern: brush.createPattern(picture, 'repeat-y') };
});

const REACH = 8000; // screen px to both sides and backwards, enough for any close-up
/** Straight shading: full colour at (x0, y0) and everything behind it, gone in grain at (x1, y1). For lit edges and for the shadow side. */
export const sh = (x0, y0, x1, y1, colour, alpha = 1, hardness = 2.2) => (ctx) => {
  if (alpha <= 0) return;
  const px = pxPerUnit;
  const length = Math.hypot(x1 - x0, y1 - y0) || 1;
  const { width, pattern } = ramp(colour, RAMP_LENGTHS.find((candidate) => candidate >= length * px * 0.8) || 1400, hardness);
  const overlap = 0.6 * alpha ** 3; // solid and stippled part meet in one line: a gap would show through, and where both cover it a half clear colour gets darker
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.translate(x0, y0);
  ctx.rotate(Math.atan2(y1 - y0, x1 - x0));
  ctx.scale(1 / px, 1 / px);
  ctx.fillStyle = colour;
  ctx.fillRect(-REACH, -REACH, REACH + overlap, 2 * REACH);
  ctx.scale((length * px) / width, 1);
  ctx.fillStyle = pattern;
  ctx.fillRect(0, -REACH, width, 2 * REACH);
  ctx.restore();
};

const DISC_SIZES = [128, 256, 512, 1024];
/** Round grain sprite: dense in the middle, or dense at the rim */
const roundGrain = (colour, size, atRim, power) => sprite(`round ${colour} ${size} ${atRim} ${power}`, () => paintAlpha(size, size, colour, (x, y) => {
  const radius = size / 2;
  const distance = Math.hypot(x + 0.5 - radius, y + 0.5 - radius) / radius;
  const density = clamp(1 - (atRim ? clamp(1 - distance) : distance)) ** power * 1.1 - 0.05;
  const dots = clamp(0.5 + (density - read(stipple, x + size, y + 77)) * 2);
  return dots * (atRim ? 1 : clamp((1 - distance) * 8)) * clamp(density * 5);
}));
const discSize = (radius) => DISC_SIZES.find((size) => size >= radius * pxPerUnit * 1.5) || 1024;

const roundStep = (atRim) => (x, y, radius, colour, alpha = 1, power = 1.6) => (ctx) => {
  if (alpha <= 0 || radius <= 0) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.drawImage(roundGrain(colour, discSize(radius), atRim, power), x - radius, y - radius, 2 * radius, 2 * radius);
  ctx.restore();
};
/** Round shading: full colour in the middle, gone in grain at the radius. orb(x, y, radius, colour, alpha) */
export const orb = roundStep(false);
/** Round shading the other way round: dark rim, clear middle */
export const orbIn = roundStep(true);

// ── light on everything behind it ──
const GLOW = 256;
const glow = (colour) => sprite(`glow ${colour}`, () => paintAlpha(GLOW, GLOW, colour, (x, y) => {
  const near = clamp(1 - Math.hypot(x + 0.5 - GLOW / 2, y + 0.5 - GLOW / 2) / (GLOW / 2));
  const dither = near > 0 ? (fine[(y * 7 + x * 3) % fine.length] / 255 - 0.5) * 2 : 0; // against banding
  return near * near * (3 - 2 * near) * (0.35 + 0.65 * near) + dither / 255;
}));
/** A lamp, a window, a lit floor: smooth core and grain at the edge. flat < 1 squashes it into a pool of light on the ground. */
export function halo(ctx, x, y, radius, colour = P.g2, alpha = 1, { flat = 1, grain = 0.35, op = 'screen', rot = 0 } = {}) {
  if (alpha <= 0 || radius <= 0) return;
  ctx.save();
  ctx.globalCompositeOperation = op;
  ctx.globalAlpha *= alpha;
  ctx.translate(x, y);
  if (rot) ctx.rotate(rot);
  ctx.scale(1, flat);
  ctx.drawImage(glow(colour), -radius, -radius, 2 * radius, 2 * radius);
  if (grain) {
    ctx.globalAlpha *= grain;
    ctx.drawImage(roundGrain(colour, discSize(radius), false, 1.6), -radius, -radius, 2 * radius, 2 * radius);
  }
  ctx.restore();
}

// ── cached drawings ──
/** Any expensive drawing that does not change, as a frozen sprite: art(key, width, height, draw(ctx), density) */
export const art = (key, width, height, draw, density = 1) => memo(`art ${key}`, () => atUnitOne(() => {
  const [picture, ctx] = canvas(Math.ceil(width * density), Math.ceil(height * density));
  ctx.scale(density, density);
  draw(ctx);
  return detached(picture);
}));

/** An out-of-focus layer, for things close to the lens or far away. Painted small and blurred once: draw it with drawImage at any size. */
export const soft = (key, width, height, draw, blur = 12, shrink = 3) => memo(`soft ${key}`, () => atUnitOne(() => {
  const size = [Math.ceil(width / shrink), Math.ceil(height / shrink)];
  const [sharp, sharpCtx] = canvas(...size);
  const [blurred, ctx] = canvas(...size);
  sharpCtx.scale(1 / shrink, 1 / shrink);
  draw(sharpCtx);
  ctx.filter = `blur(${blur / shrink}px)`;
  ctx.drawImage(sharp, 0, 0);
  return freeze(blurred);
}));
