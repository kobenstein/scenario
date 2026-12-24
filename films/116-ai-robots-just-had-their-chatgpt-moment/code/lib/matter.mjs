// What the things of this film are made of. One lamp shapes everything: part() lays the dark side, the lit side and the hot edge of a body by where that lamp stands.
// Robots, hands and kitchen things all go through it, so they belong to one world.
import { canvas, clamp, form, freeze, limb, mix, mixHex, prng, rgb, sh, trace, unit } from '../../../../bausatz/index.mjs';

/** A material: [ground, lit side, shadow side, hot edge]. The ground is seen where neither light nor shadow reaches. */
export const matter = (ground, lit, dark, hot = lit) => ({ ground, lit, dark, hot });
/** One colour without any light, for silhouettes and shadows on the floor */
export const flatMatter = (colour) => ({ ...matter(colour, colour, colour), flat: true });

/** The same material in another light: share 0..1 of the way from one to the other, in 16 steps so that the grain can be kept */
export function between(from, to, share) {
  const step = Math.round(clamp(share) * 16) / 16;
  if (step === 0) return from;
  if (step === 1) return to;
  return Object.fromEntries(['ground', 'lit', 'dark', 'hot'].map((name) => [name, mixHex(from[name], to[name], step)]));
}

/** Moves points: turned by `angle` round their origin, `size` times as large, then set down at `spot` */
export function put(points, [x, y] = [0, 0], angle = 0, size = 1) {
  const [cos, sin] = [Math.cos(angle) * size, Math.sin(angle) * size];
  return points.map(([px, py, ...rest]) => [x + px * cos - py * sin, y + px * sin + py * cos, ...rest]);
}
export const along = ([ax, ay], [bx, by], share) => [mix(ax, bx, share), mix(ay, by, share)];
export const towards = ([x, y], angle, length) => [x + Math.cos(angle) * length, y + Math.sin(angle) * length];

/**
 * How the light runs over a body: the direction across it and how far the outline reaches both ways.
 * A long body is lit across its width, never along its length: the direction to the lamp counts against the square of the body's size, as on an ellipsoid.
 */
function facing(outline, lamp) {
  const count = outline.length;
  let [mx, my] = [0, 0];
  for (const [x, y] of outline) {
    mx += x / count;
    my += y / count;
  }
  let [xx, xy, yy] = [0, 0, 0];
  for (const [x, y] of outline) {
    xx += (x - mx) ** 2;
    xy += (x - mx) * (y - my);
    yy += (y - my) ** 2;
  }
  const axis = 0.5 * Math.atan2(2 * xy, xx - yy);
  const [cos, sin] = [Math.cos(axis), Math.sin(axis)];
  const long = xx * cos * cos + 2 * xy * cos * sin + yy * sin * sin;
  const wide = xx * sin * sin - 2 * xy * cos * sin + yy * cos * cos;
  const [toX, toY] = [lamp[0] - mx, lamp[1] - my];
  const [lengthwise, across] = [(toX * cos + toY * sin) / (long || 1), (toY * cos - toX * sin) / (wide || 1)];
  const angle = Math.atan2(lengthwise * sin + across * cos, lengthwise * cos - across * sin);
  const [nx, ny] = [Math.cos(angle), Math.sin(angle)];
  let [low, high, left, right] = [Infinity, -Infinity, Infinity, -Infinity];
  for (const [x, y] of outline) {
    const forward = (x - mx) * nx + (y - my) * ny;
    const sideways = (y - my) * nx - (x - mx) * ny;
    low = Math.min(low, forward);
    high = Math.max(high, forward);
    left = Math.min(left, sideways);
    right = Math.max(right, sideways);
  }
  return { angle, low, high, left, right, spot: (distance) => [mx + nx * distance, my + ny * distance] };
}

/**
 * The light on an outline as shading steps for form(), for the few cases where part() does not fit.
 * lamp = [x, y] in the same units (far away = parallel light) · s 0..1 = strength of the lamp · shade 0..1 = depth of the shadow side ·
 * wrap, dark, edge = how far round the body the light, the shadow and the hot edge reach, as shares of its width · deep = longest gradient in units, so that big bodies keep a calm middle
 */
export function lightOn(outline, material, lamp, { s = 1, shade = 1, wrap = 0.42, dark = 0.52, edge = 0.14, deep = Infinity } = {}) {
  if (material.flat) return [];
  const { low, high, spot } = facing(outline, lamp);
  const reach = (share) => Math.min((high - low) * share, deep);
  return [
    shade && sh(...spot(low), ...spot(low + reach(dark)), material.dark, 0.92 * shade),
    s && sh(...spot(high), ...spot(high - reach(wrap)), material.lit, 0.92 * s),
    s && edge && sh(...spot(high), ...spot(high - reach(edge)), material.hot, 0.95 * s),
  ].filter(Boolean);
}

// ── strips: all the light of one body in one picture, shadow side on the left, hot edge on the right ──
const TILE = 512; // the grain repeats downwards after so many px, without a seam
const MARGIN = 3;
const LENGTHS = [12, 18, 26, 38, 56, 80, 116, 168, 240, 350, 500, 720, 1040, 1500];
const stipple = new Float32Array(TILE * TILE); // 2 × 2 px dots, like the grain of the kit
{
  const random = prng(1161);
  const fine = Float32Array.from({ length: TILE * TILE }, () => random());
  const at = (x, y) => fine[((y + TILE) % TILE) * TILE + ((x + TILE) % TILE)];
  for (let y = 0; y < TILE; y++) {
    for (let x = 0; x < TILE; x++) stipple[y * TILE + x] = clamp(((at(x, y) + at(x + 1, y) + at(x, y + 1) + at(x + 1, y + 1)) / 4 - 0.5) * 1.75 + 0.5);
  }
}
const grain = (x, y) => stipple[(((y % TILE) + TILE) % TILE) * TILE + (((x % TILE) + TILE) % TILE)];
/** How much of a colour covers a dot: full at rest = 1, gone in grain at rest = 0 */
const cover = (rest, noise) => (rest <= 0 ? 0 : clamp(0.5 + (rest ** 1.25 * 1.12 - 0.06 - noise) * 2.2) * clamp(rest * 6));

function paintStrip(material, length, { s, shade, wrap, dark, edge }) {
  const [width, height] = [length + 2 * MARGIN, TILE + 2 * MARGIN];
  const [picture, ctx] = canvas(width, height);
  const image = ctx.createImageData(width, height);
  const layers = [
    { colour: rgb(material.dark), alpha: 0.92 * shade, reach: dark, from: 0, shift: 31 },
    { colour: rgb(material.lit), alpha: 0.92 * s, reach: wrap, from: 1, shift: 157 },
    { colour: rgb(material.hot), alpha: 0.95 * s, reach: edge, from: 1, shift: 293 },
  ].filter(({ alpha, reach }) => alpha > 0 && reach > 0);
  const ground = rgb(material.ground);
  for (let y = 0, i = 0; y < height; y++) {
    for (let x = 0; x < width; x++, i += 4) {
      const position = clamp((x - MARGIN) / length);
      let [red, green, blue] = ground;
      for (const { colour, alpha, reach, from, shift } of layers) {
        const amount = alpha * cover(1 - Math.abs(position - from) / reach, grain(x + shift, y + shift * 3));
        red += (colour[0] - red) * amount;
        green += (colour[1] - green) * amount;
        blue += (colour[2] - blue) * amount;
      }
      image.data[i] = red;
      image.data[i + 1] = green;
      image.data[i + 2] = blue;
      image.data[i + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);
  return { picture: freeze(picture), length, bytes: 4 * width * height };
}
const STRIP_BUDGET = 260e6; // bytes. Light that changes over time makes new strips, so the oldest have to go
const strips = new Map();
let stripBytes = 0;
const steps = (value, count) => Math.round(value * count) / count;
function strip(material, px, { s = 1, shade = 1, wrap = 0.42, dark = 0.52, edge = 0.14 }) {
  const length = LENGTHS.find((candidate) => candidate >= px * 0.85) ?? LENGTHS.at(-1);
  const settings = { s: steps(s, 16), shade: steps(shade, 16), wrap: steps(wrap, 40), dark: steps(dark, 40), edge: steps(edge, 50) };
  const key = `${material.ground}${material.lit}${material.dark}${material.hot} ${length} ${Object.values(settings).join()}`;
  let found = strips.get(key);
  if (found) strips.delete(key);
  else {
    found = paintStrip(material, length, settings);
    stripBytes += found.bytes;
    for (const [oldKey, old] of strips) {
      if (stripBytes <= STRIP_BUDGET) break;
      strips.delete(oldKey);
      stripBytes -= old.bytes;
    }
  }
  strips.set(key, found);
  return found;
}

/** Where a lamp of the picture stands in the units of a thing that is drawn with scaled(ctx, x, y, size, …, angle, flip) */
export function lampFor([lampX, lampY], x, y, size, angle = 0, flip = false) {
  const [dx, dy] = [(lampX - x) / size, (lampY - y) / size];
  const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
  const forward = dx * cos + dy * sin;
  return [flip ? -forward : forward, dy * cos - dx * sin];
}
/** The other way round: where a spot in the units of such a thing is in the picture */
export function spotOf([px, py], x, y, size, angle = 0, flip = false) {
  const [forward, side] = [(flip ? -px : px) * size, py * size];
  return [x + forward * Math.cos(angle) - side * Math.sin(angle), y + forward * Math.sin(angle) + side * Math.cos(angle)];
}

const FINE = [9, 22]; // screen px: below the first a body is one flat colour, above the second it has all its light
/**
 * A body: outline (points), material, lamp. The usual way to draw anything in this film; light = { s, shade, wrap, dark, edge, deep } as in lightOn. More steps (orb, sh …) go on top.
 * What is only a few px wide on the screen loses its shading little by little: nobody could see it, and a crowd stays fast.
 */
export function part(ctx, outline, material, lamp, light = {}, ...more) {
  if (material.flat) {
    form(ctx, outline, material.ground);
    return;
  }
  const { angle, low, high, left, right, spot } = facing(outline, lamp);
  const size = high - low;
  const px = unit();
  const detail = clamp((size * px - FINE[0]) / (FINE[1] - FINE[0]));
  const { s = 1, shade = 1, deep = Infinity } = light;
  if (detail === 0) {
    form(ctx, outline, mixHex(mixHex(material.ground, material.lit, steps(0.3 * s, 16)), material.dark, steps(0.14 * shade, 16)), ...more);
    return;
  }
  const short = (share) => Math.min(share, deep / size);
  const { picture, length } = strip(material, size * px, {
    s: s * detail, shade: shade * detail, wrap: short(light.wrap ?? 0.42), dark: short(light.dark ?? 0.52), edge: detail < 1 ? 0 : short(light.edge ?? 0.14),
  });
  ctx.save();
  ctx.beginPath();
  trace(ctx, outline);
  ctx.clip();
  ctx.save();
  ctx.translate(...spot(low));
  ctx.rotate(angle);
  ctx.scale(size / length, 1 / px);
  for (let y = Math.floor((left * px) / TILE) * TILE; y < right * px; y += TILE) ctx.drawImage(picture, -MARGIN, y - MARGIN);
  ctx.restore();
  for (const step of more) if (step) step(ctx);
  ctx.restore();
}

/** A capsule from a to b, ra and rb thick at its ends */
export const capsule = (a, b, ra, rb = ra) => limb([a, along(a, b, 0.5), b], [ra, (ra + rb) / 2, rb], 14);
/** An upright or turned ellipse as points */
export const oval = ([x, y], rx, ry = rx, angle = 0, count = 48) => put(Array.from({ length: count }, (_, i) => {
  const around = (i / count) * 2 * Math.PI;
  return [rx * Math.cos(around), ry * Math.sin(around)];
}), [x, y], angle);
/** A box with round corners as points. x, y = upper left corner */
export function plank(x, y, width, height, radius = 0, steps = 6) {
  if (!radius) return [[x, y], [x + width, y], [x + width, y + height], [x, y + height]];
  const r = Math.min(radius, width / 2, height / 2);
  return [[x + width - r, y + r, -90], [x + width - r, y + height - r, 0], [x + r, y + height - r, 90], [x + r, y + r, 180]].flatMap(([cx, cy, from]) => Array.from({ length: steps + 1 }, (_, i) => {
    const angle = ((from + (90 * i) / steps) * Math.PI) / 180;
    return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
  }));
}

/** The elbow or knee between a and b. bend 1 | −1 = to which side it points */
export function elbow([ax, ay], [bx, by], first, second, bend = 1) {
  const distance = clamp(Math.hypot(bx - ax, by - ay), Math.abs(first - second) + 1, first + second - 0.5);
  const direction = Math.atan2(by - ay, bx - ax);
  const angle = Math.acos(clamp((first ** 2 + distance ** 2 - second ** 2) / (2 * first * distance), -1, 1));
  return towards([ax, ay], direction - angle * bend, first);
}
