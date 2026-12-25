// The year as a ring: gold = our year, cyan = a year of the machines.
// It stands like a gate (yearRing), or it lies flat in the sky and lights circle on it (skyRing, circling, holding).
import { art, circlePts, clamp, form, halo, mix, mixHex, P, prng, rgba, scaled, sh, soft, trace, type, H } from '../../../../bausatz/index.mjs';
import { eye } from './eye.mjs';

export const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const TURN = 2 * Math.PI;

/** A ring as a path: outer radius, inner radius */
export const hoop = (x, y, outer, inner) => (c) => {
  c.moveTo(x + outer, y);
  c.arc(x, y, outer, 0, TURN);
  c.closePath();
  c.moveTo(x + inner, y);
  c.arc(x, y, inner, 0, TURN, true);
  c.closePath();
};

// ── the standing ring, in its own units: outer radius 500 ──
const SIZE = 1040;
const MID = SIZE / 2;
const INNER = 424; // where the gold ends
const LAYER = { first: 414, step: 15.6, width: 9.4 }; // the ten cyan years inside it

const goldBand = () => art('year ring band', SIZE, SIZE, (c) => {
  form(c, hoop(MID, MID, 500, INNER), P.g3,
    sh(MID + 400, MID + 380, MID + 30, MID + 10, P.g4, 0.95),
    sh(MID - 380, MID - 420, MID + 90, MID + 110, P.g2, 0.95));
  // the outer edge is a bevel, lit from above
  form(c, hoop(MID, MID, 500, 487), P.g3, sh(MID + 330, MID + 340, MID - 60, MID - 60, P.g5, 0.9), sh(MID - 330, MID - 400, MID + 260, MID + 240, P.g0, 1));
  // the inner edge catches the light that comes out of the ring
  form(c, hoop(MID, MID, INNER + 11, INNER), P.g1, sh(MID, MID - 430, MID, MID + 200, P.g3, 0.55), sh(MID, MID + 440, MID, MID + 60, P.g0, 0.9));
}, 2);

const monthMarks = () => art('year ring months', SIZE, SIZE, (c) => {
  c.translate(MID, MID);
  MONTHS.forEach((month, i) => {
    c.save();
    c.rotate((i / 12) * TURN);
    form(c, [[-4.5, -487], [4.5, -487], [4.5, -INNER - 11], [-4.5, -INNER - 11]], P.g5);
    form(c, [[4.5, -487], [8, -487], [8, -INNER - 11], [4.5, -INNER - 11]], rgba(P.g0, 0.75));
    c.rotate(TURN / 24);
    const below = i > 2 && i < 9; // the lower half is read from outside, or it would stand on its head
    c.translate(0, -461);
    if (below) c.rotate(Math.PI);
    type(c, month, 0, 13, { size: 37, font: 'sans', weight: 700, sp: 3.5, align: 'center', color: '#3a2412' });
    c.restore();
  });
}, 2);

const ringGlow = (colour) => soft(`year ring glow ${colour}`, 1500, 1500, (c) => {
  c.strokeStyle = colour;
  c.lineWidth = 96;
  c.beginPath();
  c.arc(750, 750, 462, 0, TURN);
  c.stroke();
}, 84, 5);

/** The colour of year number i (0 … 9) of the machines: the outermost is the lightest */
export const yearColour = (i) => mixHex(P.c1, P.c2, i / 9);

/** The golden light round a ring */
export function ringLight(ctx, x, y, r, strength) {
  if (strength <= 0) return;
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.globalAlpha *= strength;
  ctx.drawImage(ringGlow(P.g2), x - 1.5 * r, y - 1.5 * r, 3 * r, 3 * r);
  ctx.restore();
}

/** Clips to a sector round the origin, in turns from January (the top) clockwise */
export function sector(c, from, to) {
  if (to - from >= 1) return;
  c.beginPath();
  c.moveTo(0, 0);
  c.arc(0, 0, 800, (from - 0.25) * TURN, (to - 0.25) * TURN);
  c.closePath();
  c.clip();
}

/** The cyan years inside the ring (its radius = 500 units), count = how many of them are there */
export function yearsInside(c, count, fresh = () => 0) {
  for (let i = 0; i < Math.ceil(count); i++) yearLine(c, LAYER.first - i * LAYER.step - LAYER.width / 2, LAYER.width, i, { alpha: clamp(count - i), fresh: fresh(i) });
}

/**
 * The ring that stands like a gate. (x, y) = its middle, r = its outer radius in px.
 * gold 0..1 = how much of the band is there, from a glowing line (0) to the whole band (1) · marks 0..1 = strokes and month names
 * years = how many cyan years are already inside, fresh(i) 0..1 = how much the i-th still glows from landing
 * glow 0..1 = light around it · squash = 1 seen from the front … 0 from the edge · lean = rotation
 */
export function yearRing(ctx, x, y, r, { gold = 1, marks = 1, years = 0, fresh = () => 0, glow = 0.6, squash = 1, lean = 0 } = {}) {
  scaled(ctx, x, y, r / 500, (c) => {
    if (squash !== 1) c.scale(1, squash);
    ringLight(c, 0, 0, 500, glow);
    yearsInside(c, years, fresh);
    if (gold < 1) {
      // still only a line of light: it lies where the outer edge will be and grows inwards
      const wide = mix(13, 500 - INNER, gold);
      form(c, hoop(0, 0, 500, 500 - wide), mixHex(P.g1, P.g2, gold));
    }
    if (gold > 0) {
      c.save();
      c.beginPath();
      hoop(0, 0, 501, 500 - mix(13, 500 - INNER, gold) - 1)(c);
      c.clip();
      c.globalAlpha *= clamp(gold * 1.6);
      c.drawImage(goldBand(), -MID, -MID, SIZE, SIZE);
      c.globalAlpha *= marks;
      if (marks > 0) c.drawImage(monthMarks(), -MID, -MID, SIZE, SIZE);
      c.restore();
    }
  }, lean);
}

/** One year of the machines, a thin bright hoop around the origin */
export function yearLine(c, radius, width, i, { alpha = 1, fresh = 0 } = {}) {
  if (alpha <= 0) return;
  c.save();
  c.globalAlpha *= alpha;
  c.lineWidth = width;
  c.strokeStyle = mixHex(yearColour(i), P.c0, Math.round(fresh * 12) / 12);
  c.beginPath();
  c.arc(0, 0, radius, 0, TURN);
  c.stroke();
  // each hoop is round: a lighter line on its upper side, a darker one below. Both run out softly, or ten ends side by side make a line right across the ring
  c.lineWidth = width * 0.34;
  for (const [tone, strength, shift, towards] of [[P.c0, 0.8, 0.2, 1.4], [P.c4, 0.75, 0.26, 0.425]]) {
    const [x, y] = [radius * Math.cos(Math.PI * towards), radius * Math.sin(Math.PI * towards)];
    const fades = c.createLinearGradient(x, y, 0.06 * x, 0.06 * y);
    fades.addColorStop(0, rgba(tone, strength));
    fades.addColorStop(0.45, rgba(tone, 0.72 * strength));
    fades.addColorStop(1, rgba(tone, 0));
    c.strokeStyle = fades;
    c.beginPath();
    c.arc(0, 0, radius + width * shift, Math.PI * (towards - 0.5), Math.PI * (towards + 0.5));
    c.stroke();
  }
  c.restore();
}
/** Radius of year i inside a ring of outer radius r */
export const yearRadius = (i, r) => ((LAYER.first - LAYER.width / 2 - i * LAYER.step) / 500) * r;
export const yearWidth = (r) => (LAYER.width / 500) * r;

// ── rings that lie in the sky ──
/** Point on a flat ring: middle [x, y, z], radius, angle (0 = right, then away from us) */
const onRing = ([x, y, z], radius, angle) => [x + radius * Math.cos(angle), y, z + radius * Math.sin(angle)];

/** The piece of a flat ring between two angles as an outline on the screen. What lies behind the lens is left out. */
function slab(see, at, outer, inner, from, to, count = 96) {
  const parts = Math.max(4, Math.ceil((count * Math.abs(to - from)) / TURN));
  const line = (radius) => Array.from({ length: parts + 1 }, (_, i) => see(onRing(at, radius, mix(from, to, i / parts)))).filter((point) => point[3] > Math.min(0.4, 1.5 * see.near));
  return [...line(outer), ...line(inner).reverse()];
}

/** The upright wall of a ring between two angles, from its lower edge up to its upper one */
function wall(see, [x, y, z], radius, tall, from, to) {
  const line = (height) => Array.from({ length: 49 }, (_, i) => see(onRing([x, height, z], radius, mix(from, to, i / 48)))).filter((point) => point[3] > Math.min(0.4, 1.5 * see.near));
  return [...line(y + tall / 2), ...line(y - tall / 2).reverse()];
}

/**
 * A ring that lies flat in the air and glows. at = its middle in metres, r = radius, w = width of its band, tall = height of its wall: a ring at the height of our eyes is a bar instead of nothing
 * part: 'all' | 'back' | 'front' = the half behind or in front of what stands in its middle
 * tone: 'cyan' | 'gold', lit 0..1
 */
export function skyRing(ctx, see, { at = [0, 10, 0], r = 8, w = 0.5, tall = 0, part = 'all', tone = 'cyan', lit = 1, a = 1 } = {}) {
  if (a <= 0) return;
  const [deep, base, light, glow] = tone === 'gold' ? [P.g4, P.g2, P.g0, P.g2] : [P.c3, P.c2, P.c0, P.c2];
  const [from, to] = { all: [0, TURN], back: [0, Math.PI], front: [Math.PI, TURN] }[part];
  const left = see(onRing(at, r, Math.PI));
  const right = see(onRing(at, r, 0));
  ctx.save();
  ctx.globalAlpha *= a;
  if (lit > 0) { // light around the band: many thin layers instead of a blur, which would cost too much
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    ctx.fillStyle = rgba(glow, 0.045 * lit);
    for (let more = 1; more <= 7; more++) {
      const reach = 0.32 * w * more;
      ctx.beginPath();
      trace(ctx, slab(see, at, r + reach, Math.max(0, r - w - reach), from, to, 64));
      ctx.fill();
    }
    ctx.restore();
  }
  const shading = [
    sh(right[0], right[1], mix(right[0], left[0], 0.75), left[1], deep, 0.75),
    sh(mix(left[0], right[0], -0.03), left[1], mix(left[0], right[0], 0.5), right[1], light, 0.35 + 0.6 * lit)];
  const fromBelow = see(onRing(at, r, TURN / 4))[1] > see(onRing(at, r, -TURN / 4))[1];
  const face = [at[0], at[1] + (fromBelow ? -0.5 : 0.5) * tall, at[2]]; // the side that looks at us
  if (tall > 0 && part !== 'front') form(ctx, wall(see, at, r - w, tall, 0, Math.PI), mixHex(deep, base, 0.6 * lit), ...shading);
  form(ctx, slab(see, face, r, r - w, from, to), mixHex(deep, base, lit), ...shading);
  // the inner edge is the brightest line
  form(ctx, slab(see, face, r - w * 0.82, r - w, from, to), mixHex(base, light, 0.4 + 0.6 * lit));
  if (tall > 0 && part !== 'back') form(ctx, wall(see, at, r, tall, Math.PI, TURN), mixHex(deep, base, lit), ...shading);
  ctx.restore();
}

/** A light that circles on a ring: a plane far away. It drags a short tail of light. angle in radians, way = direction */
export function circling(ctx, see, { at = [0, 10, 0], r = 8, w = 0.5, angle = 0, way = -1, size = 1, a = 1, tail = 0.55 } = {}) {
  if (a <= 0) return;
  const radius = r - w / 2;
  const [x, y, k, deep] = see(onRing(at, radius, angle));
  if (deep < 0.4) return;
  ctx.save();
  ctx.globalAlpha *= a;
  if (tail > 0) { // drawn as a wedge that gets thinner and paler behind the light
    const steps = 12;
    const point = (i, side) => see(onRing(at, radius + side * 0.3 * w * size * (1 - i / steps), angle - way * (i / steps) * tail));
    for (let i = 0; i < steps; i++) {
      const corners = [point(i, 1), point(i + 1, 1), point(i + 1, -1), point(i, -1)];
      if (corners.some((corner) => corner[3] < 0.4)) continue;
      ctx.fillStyle = rgba(P.g1, 0.85 * (1 - i / steps) ** 1.6);
      ctx.beginPath();
      trace(ctx, corners);
      ctx.fill();
    }
  }
  halo(ctx, x, y, Math.max(16, 3.4 * w * size * k), P.amber, 0.75);
  halo(ctx, x, y, Math.max(8, 1.35 * w * size * k), P.g0, 1, { grain: 0 });
  form(ctx, circlePts(x, y, Math.max(2.6, 0.34 * w * size * k), 20), P.g0);
  ctx.restore();
}

/** Where the light of level i stands at time t. Every level has its own speed and its own start, no two fly side by side. They all turn to the right, as planes do that have to wait. */
export const flightAngle = (i, t, speed = 0.42) => {
  const random = prng(90 + 17 * i);
  return random() * TURN - t * speed * (0.8 + 0.4 * random());
};

/** Height, radius and width of level i of the holding pattern over your house (metres) */
export const LEVELS = Array.from({ length: 10 }, (_, i) => ({ y: 9.3 + i * 2.55, r: 8.2, w: 0.8 }));
export const WALL = 0.34;
/** The same rings for somebody who stands under them (up 1): thinner, and the higher the smaller, so that all nine can be counted */
export const levelAt = (i, up = 0) => ({ y: LEVELS[i].y, r: LEVELS[i].r - 0.3 * up * Math.max(0, i - 1), w: mix(LEVELS[i].w, 0.3, up), tall: WALL * (1 - up) });

/** The camera of that picture. up 0 = we stand on the next hill and see the whole stack from the side … 1 = we stand under it and look straight up */
export function underTheStack(up, { drift = 0, f = 1500 } = {}) {
  const angle = up * (Math.PI / 2 - 0.03);
  const away = mix(66, 23.5, Math.sin(angle) ** 0.8);
  const middle = mix(18.2, 25.1, up); // from the side our eyes are between two rings, never level with one
  return eye({ at: [drift, Math.max(1.6, middle - away * Math.sin(angle)), -away * Math.cos(angle)], pitch: angle, f: mix(f, 660, up), cy: mix(470, H / 2, up) });
}

/**
 * The holding pattern: nine cyan rings one above the other, on every one circles a plane, far away a light.
 * levels = numbers of the rings, up = see levelAt, there(i) 0..1 = how much of ring i can be seen, moving(i) 0..1 = how much of its light, angle(i) = where it is
 */
export function holding(ctx, see, t, { x = 0, z = 0, up = 0, levels = [1, 2, 3, 4, 5, 6, 7, 8, 9], moving = () => 1, lit = () => 1, there = () => 1, angle = (i) => flightAngle(i, t), part = 'all', size = 1 } = {}) {
  // From below the highest ring lies farthest away, so it goes first
  const order = [...levels].sort((one, other) => other - one);
  for (const i of order) {
    const { y, r, w, tall } = levelAt(i, up);
    skyRing(ctx, see, { at: [x, y, z], r, w, tall, lit: lit(i), a: there(i), part });
  }
  for (const i of order) {
    const { y, r, w } = levelAt(i, up);
    circling(ctx, see, { at: [x, y, z], r, w, angle: angle(i), a: moving(i), size });
  }
}
