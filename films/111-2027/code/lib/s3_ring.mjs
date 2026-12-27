// The furnace of station 3: a steel ring as high as a house, built of ten sections. Between them ten slits, and through these the light of the star inside gets out.
import { art, form, mix, orb, P, rgba, scaled, sh, trace } from '../../../../bausatz/index.mjs';
import { hoop } from './ring.mjs';
import { band } from './s3_teile.mjs';

const TURN = 2 * Math.PI;
/** So many pieces the ring has, and as many slits between them: one for every second */
export const SECTIONS = 10;
/** Direction of slit i, clockwise from the top. 0 and 5 are the joints of the two halves */
export const slitAngle = (i) => -Math.PI / 2 + (i * TURN) / SECTIONS;
const polar = (radius, angle, aside = 0) => [radius * Math.cos(angle) - aside * Math.sin(angle), radius * Math.sin(angle) + aside * Math.cos(angle)];
/** Radii of the ring, 1000 = its outer edge without the magnet boxes */
export const OPENING = 600;
const STEEL = { base: '#4653a8', lit: '#b9c6ff', dark: '#141a55', deep: '#0b0f3a', edge: '#8591e0' };

const many = (count, make) => Array.from({ length: count }, (_, i) => make(i));
const paths = (list) => (c) => list.forEach((points) => trace(c, points));
const dots = (list, r) => (c) => list.forEach(([x, y]) => {
  c.moveTo(x + r, y);
  c.arc(x, y, r, 0, 7);
});
/** A piece of the ring between two radii that keeps `gap` units away from both slits next to it */
const piece = (i, outer, inner, gap) => {
  const [a, b] = [slitAngle(i), slitAngle(i + 1)];
  const arc = (radius, from, to) => many(17, (k) => {
    const cut = Math.asin(gap / radius);
    return polar(radius, mix(from + cut, to - cut, k / 16));
  });
  return [...arc(outer, a, b), ...arc(inner, a, b).reverse()];
};
const everySection = (make) => many(SECTIONS, make);
/** Path round section i of a ring at (x, y) with radius r, from its middle outwards. others: everything but that section */
export const sector = (c, x, y, r, i, others = false) => {
  const [a, b] = [slitAngle(i), slitAngle(i + 1)];
  c.moveTo(x, y);
  c.arc(x, y, 1.6 * r, others ? b : a, others ? a + TURN : b);
  c.closePath();
};
/** Outline of section i with the box of its magnet, in units of the ring */
export const sectionOutline = (i) => {
  const angle = slitAngle(i + 0.5);
  const arc = (radius, from, to, count) => many(count, (k) => polar(radius, mix(from, to, k / (count - 1))));
  const half = Math.asin(196 / 980);
  return [
    ...arc(1000, slitAngle(i), angle - half, 5),
    ...[[1058, -196], [1092, -162], [1092, 162], [1058, 196]].map(([radius, aside]) => polar(radius, angle, aside)),
    ...arc(1000, angle + half, slitAngle(i + 1), 5),
    ...arc(OPENING, slitAngle(i + 1), slitAngle(i), 13),
  ];
};

const ROOM = 1130; // so far the boxes of the magnets reach
/** The steel alone, in units of the ring, origin in its middle */
function steel(c, { moon, plain }) {
  const cold = (alpha) => sh(-760, -860, 60, 80, STEEL.lit, alpha * moon);
  const night = (alpha) => sh(780, 860, -160, -200, STEEL.deep, alpha);
  // the boxes of the ten magnets stick out over the edge
  const box = (outer, low, wide, chamfer) => everySection((i) => {
    const angle = slitAngle(i + 0.5);
    return [[low, -wide], [outer - chamfer, -wide], [outer, -wide + chamfer], [outer, wide - chamfer], [outer - chamfer, wide], [low, wide]].map(([radius, aside]) => polar(radius, angle, aside));
  });
  form(c, paths(box(1092, 900, 196, 34)), '#2f3a88', night(0.95), cold(0.75));
  form(c, paths(box(1066, 960, 150, 22)), '#3d4a9e', night(0.8), cold(0.9));
  if (!plain) form(c, dots(everySection((i) => [-112, 112].map((aside) => polar(1030, slitAngle(i + 0.5), aside))).flat(), 13), '#1a2064');
  // the body: what lies in the slits is seen between its sections
  form(c, hoop(0, 0, 1000, OPENING), STEEL.deep);
  form(c, paths(everySection((i) => piece(i, 1000, 916, 16))), '#5c69bd', night(0.9), cold(0.85));
  form(c, paths(everySection((i) => piece(i, 922, 912, 16))), STEEL.deep);
  form(c, paths(everySection((i) => piece(i, 912, 692, 17))), STEEL.base, night(0.92), cold(0.62));
  form(c, paths(everySection((i) => piece(i, 884, 846, 62))), '#26307c', night(0.6), sh(700, 800, 200, 260, STEEL.edge, 0.35));
  if (!plain) {
    form(c, paths(everySection((i) => piece(i, 822, 716, 74))), '#38449a', night(0.75), cold(0.4));
    form(c, paths(everySection((i) => piece(i, 822, 812, 74))), '#1c2468');
    form(c, dots(many(60, (i) => polar(958, slitAngle(0) + ((i + 0.5) / 60) * TURN)), 11), '#2a3483');
    form(c, dots(many(60, (i) => polar(958, slitAngle(0) + ((i + 0.5) / 60) * TURN).map((v) => v - 3)), 8), '#7683dd', night(0.95), cold(0.9));
    form(c, dots(everySection((i) => [0.24, 0.76].flatMap((share) => [796, 742].map((radius) => polar(radius, slitAngle(i + share))))).flat(), 9), '#7a87de', night(0.9), cold(0.8));
  }
  // one pipe goes all the way round, held by clamps
  form(c, hoop(0, 0, 882, 850), '#7f8be0', night(0.95), cold(0.95));
  form(c, hoop(0, 0, 862, 850), rgba(STEEL.deep, 0.6));
  if (!plain) form(c, paths(everySection((i) => [0.2, 0.5, 0.8].map((share) => { // clamps
    const angle = slitAngle(i + share);
    return [[894, -20], [894, 20], [838, 20], [838, -20]].map(([radius, aside]) => polar(radius, angle, aside));
  })).flat()), '#8f9be8', night(0.95), cold(0.8));
  // the inner flange
  form(c, paths(everySection((i) => piece(i, 696, OPENING, 12))), '#6b78cc', night(0.95), cold(0.8));
  form(c, paths(everySection((i) => piece(i, 696, 686, 12))), STEEL.deep);
  form(c, hoop(0, 0, OPENING + 16, OPENING), '#a5b1f6', night(0.95));
  if (!plain) form(c, dots(many(50, (i) => polar(652, slitAngle(0) + ((i + 0.5) / 50) * TURN)), 9), '#232c78');
}
/** The light that gets out, in the same units */
function starlight(c, { lit, inner }) {
  for (let i = 0; i < SECTIONS; i++) {
    const level = lit(i);
    if (level <= 0) continue;
    const angle = slitAngle(i);
    for (const side of [-1, 1]) { // it falls on the plates at both sides of the slit
      const reach = angle + side * 0.3;
      const from = polar(800, angle, side * 10);
      const to = polar(800, angle, side * 176);
      form(c, band(0, 0, 1000, OPENING, Math.min(angle, reach), Math.max(angle, reach), 10), null, sh(...from, ...to, P.g3, 0.75 * level), sh(...from, ...polar(800, angle, side * 74), P.g1, level));
    }
    const slit = (wide) => [[1004, -wide], [1004, wide], [OPENING - 4, wide], [OPENING - 4, -wide]].map(([radius, aside]) => polar(radius, angle, aside));
    form(c, slit(17), rgba(P.g2, level));
    form(c, slit(11), rgba('#fffdf0', level));
  }
  if (inner > 0) {
    form(c, hoop(0, 0, 700, OPENING), null, orb(0, 0, 706, P.g1, 0.95 * inner, 0.7));
    form(c, hoop(0, 0, OPENING + 16, OPENING), rgba(P.g0, inner));
  }
}

/**
 * The ring from the front, (x, y) = its middle, r = its radius in px. Behind the opening you see whatever was drawn before.
 * lit(i) → 0..1 = how much light comes through slit i, i = 0 at the top, clockwise. inner 0..1 = light on the inner flange
 * half −1 | 1 = only the left or the right half (cut at the slits 0 and 5), 0 = all of it · without = number of a section that is not there yet, only = nothing but this section
 * moon 0..1 = cold light from the upper left. plain = without rivets and clamps, for a ring that is far away
 * still = a name for the steel at this size: then it is painted once and kept. Only for a ring that keeps its size
 */
export function furnace(ctx, x, y, r, { lit = () => 0, inner = 0, half = 0, without = null, only = null, moon = 1, plain = false, still = null } = {}) {
  ctx.save();
  if ((without ?? only) !== null) {
    ctx.beginPath();
    sector(ctx, x, y, r, without ?? only, only === null);
    ctx.clip();
  }
  if (half) {
    ctx.beginPath();
    ctx.rect(half < 0 ? x - 1.3 * r : x, y - 1.3 * r, 1.3 * r, 2.6 * r);
    ctx.clip();
  }
  if (still) {
    const side = Math.ceil((ROOM / 1000) * r);
    ctx.drawImage(art(`furnace ${still}`, 2 * side, 2 * side, (c) => scaled(c, side, side, r / 1000, (q) => steel(q, { moon, plain }))), x - side, y - side);
  } else {
    scaled(ctx, x, y, r / 1000, (c) => steel(c, { moon, plain }));
  }
  scaled(ctx, x, y, r / 1000, (c) => starlight(c, { lit, inner }));
  ctx.restore();
}

/** The shafts of light that the slits throw into the dust of the hall. reach in units of the ring, see furnace() */
export function shafts(ctx, x, y, r, { lit = () => 0, reach = 2700, strength = 0.6, wide = 0.075 } = {}) {
  scaled(ctx, x, y, r / 1000, (c) => {
    c.save();
    c.globalCompositeOperation = 'screen';
    for (let i = 0; i < SECTIONS; i++) {
      const level = lit(i);
      if (level <= 0) continue;
      const angle = slitAngle(i);
      const fade = c.createRadialGradient(0, 0, 990, 0, 0, reach);
      [[0, 0.75], [0.25, 0.42], [0.6, 0.14], [1, 0]].forEach(([stop, alpha]) => fade.addColorStop(stop, rgba(P.g2, alpha * strength * level)));
      for (const [spread, grainy] of [[wide, 0.3], [wide * 0.42, 0.55]]) {
        const shaft = [polar(990, angle, -17), polar(990, angle, 17), polar(reach, angle + spread), polar(reach, angle - spread)];
        form(c, shaft, fade, orb(0, 0, reach, P.g2, strength * grainy * level, 1.15));
      }
    }
    c.restore();
  });
}
