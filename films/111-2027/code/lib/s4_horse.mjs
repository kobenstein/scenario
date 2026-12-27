// The horses of the holding pattern (4.42 to 4.44). They are built in space out of round pieces, so they can be seen from any side while the carousel turns. Who rides on them: s4_rider.mjs.
// Everything is given in the frame of the horse, in metres: [forward, up, outward]. onRing() puts that frame onto the carousel.
import { circlePts, form, limb, mix, mixHex, orb, rgba, sh } from '../../../../bausatz/index.mjs';
import { outline, together } from './eye.mjs';

const { PI } = Math;
/** angle = place on the ring: 0 = next to us, there the horses run to the right, a quarter turn = on the right, there they run away from us. Returns at([forward, up, outward]) → world */
export function onRing(angle, radius, up = 0) {
  const [sin, cos] = [Math.sin(angle), Math.cos(angle)];
  return ([f, u, o]) => [radius * sin + f * cos + o * sin, up + u, -radius * cos + f * sin - o * cos];
}

// ── round pieces ──
const curve = (a, b, c, d, u) => 0.5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u ** 3);
/** A smooth line through points of any dimension */
const smoothLine = (points, parts = 3) => points.slice(1).flatMap((_, i) => {
  const four = [Math.max(0, i - 1), i, i + 1, Math.min(points.length - 1, i + 2)].map((n) => points[n]);
  return Array.from({ length: parts }, (__, n) => four[1].map((___, axis) => curve(...four.map((point) => point[axis]), n / parts)));
}).concat([points.at(-1)]);
/** The outlines of a round piece, points [forward, up, outward, radius]: for every two neighbours the tightest outline round both. Fill them with together() from eye.mjs */
export function tube(see, at, points, parts = 3) {
  const fine = see(at(points[0]))[2] > 260 ? 2 : 1; // near us it is made of more pieces
  const discs = smoothLine(points, parts * fine).map(([f, u, o, r]) => { const [x, y, k] = see(at([f, u, o])); return circlePts(x, y, Math.max(0.6, r * k), 18 * fine); });
  return discs.slice(1).map((disc, i) => outline([...discs[i], ...disc]));
}
const mirrored = (points) => points.map(([f, u, o, r]) => [f, u, -o, r]);

// ── the horse ──
const BODY = [[-0.6, 1.06, 0, 0.2], [-0.42, 1.09, 0, 0.245], [-0.12, 1.04, 0, 0.23], [0.16, 1.05, 0, 0.23], [0.36, 1.1, 0, 0.23], [0.46, 1.15, 0, 0.19]];
const NECK = [[0.33, 1.15, 0, 0.225], [0.49, 1.37, 0, 0.165], [0.59, 1.58, 0, 0.12], [0.645, 1.74, 0, 0.098]];
const HEAD = [[0.63, 1.76, 0, 0.09], [0.72, 1.7, 0, 0.102], [0.84, 1.58, 0, 0.076], [0.94, 1.475, 0, 0.058], [0.975, 1.44, 0, 0.05]];
const EAR = [[0.6, 1.83, 0.045, 0.03], [0.59, 1.9, 0.055, 0.022], [0.6, 1.965, 0.06, 0.005]];
const MANE = [[0.27, 1.36, 0, 0.045], [0.37, 1.53, 0, 0.07], [0.475, 1.71, 0, 0.075], [0.575, 1.86, 0, 0.055], [0.7, 1.84, 0, 0.03]];
const TAIL = [[-0.76, 1.17, 0, 0.055], [-0.93, 1.2, 0, 0.065], [-1.06, 1.02, 0, 0.085], [-1.09, 0.78, 0, 0.07], [-0.99, 0.56, 0, 0.012]];
/** Four legs in full gallop: [points without the hoof, hoof] */
const LEGS = [
  [[[0.36, 1, 0.12, 0.14], [0.5, 0.78, 0.13, 0.08], [0.6, 0.67, 0.13, 0.058], [0.49, 0.49, 0.13, 0.038], [0.45, 0.41, 0.13, 0.042]], [[0.455, 0.4, 0.13, 0.05], [0.49, 0.34, 0.13, 0.055]]],
  [[[0.34, 1, -0.12, 0.14], [0.6, 0.88, -0.13, 0.08], [0.77, 0.83, -0.13, 0.056], [0.72, 0.62, -0.13, 0.038], [0.68, 0.53, -0.13, 0.042]], [[0.685, 0.52, -0.13, 0.05], [0.725, 0.465, -0.13, 0.055]]],
  [[[-0.5, 1.02, 0.1, 0.17], [-0.49, 0.78, 0.13, 0.1], [-0.63, 0.61, 0.13, 0.058], [-0.75, 0.42, 0.13, 0.038], [-0.8, 0.34, 0.13, 0.042]], [[-0.8, 0.33, 0.13, 0.05], [-0.765, 0.27, 0.13, 0.055]]],
  [[[-0.46, 1.02, -0.1, 0.17], [-0.38, 0.76, -0.13, 0.1], [-0.51, 0.57, -0.13, 0.058], [-0.6, 0.36, -0.13, 0.038], [-0.64, 0.28, -0.13, 0.042]], [[-0.64, 0.27, -0.13, 0.05], [-0.605, 0.21, -0.13, 0.055]]],
];
export const IVORY = { base: '#e9dac3', lit: '#fff7e2', dark: '#80597f' };
/** Height of the saddle, and where the pole goes through the horse */
export const SADDLE = 1.3;
export const POLE = 0.24;

/** Which side of the horse we see: how much its left (−1) … right (1) outward side looks at us */
export const facesUs = (see, at) => {
  const [here, there] = [at([0, 1, 0]), at([0, 1, 1])];
  const to = [see.at[0] - here[0], see.at[2] - here[2]];
  return ((there[0] - here[0]) * to[0] + (there[2] - here[2]) * to[1]) / (Math.hypot(...to) || 1);
};
/**
 * One horse. at = onRing(…) · tone = its colours, saddle = [cloth, edge], mane · light = { l, r, top, deep } light on its left and right edge and from above, and depth of its shadows
 */
export function horse(ctx, see, at, { tone = IVORY, saddle = ['#5b3a86', '#f6cf62'], mane = '#5b3a7c', light = {} } = {}) {
  const { l = 0.6, r = 0.6, top = 0.7, deep = 0.8 } = light;
  const [cx, cy, k] = see(at([0, 1.06, 0]));
  const near = facesUs(see, at);
  const side = near > 0 ? 1 : -1;
  const own = [
    top > 0 && sh(cx, cy - 0.96 * k, cx, cy + 0.3 * k, tone.lit, Math.min(1, 1.3 * top)), // begins above the ears, otherwise a fine line would show on the neck
    sh(cx, cy + 0.95 * k, cx, cy + 0.02 * k, tone.dark, deep),
  ].filter(Boolean);
  const rims = (outlines, wide) => {
    const xs = outlines.flat().map(([x]) => x);
    const [from, to] = [Math.min(...xs) - 2, Math.max(...xs) + 2];
    return [l > 0 && sh(from, cy, from + wide * k, cy, tone.lit, l), r > 0 && sh(to, cy, to - wide * k, cy, tone.lit, r)].filter(Boolean);
  };
  const piece = (outlines, colour, ...steps) => form(ctx, together(outlines), colour, ...steps);
  const leg = ([bones, hoof], far) => {
    piece(tube(see, at, bones), tone.base, ...own, far && ((c) => { c.fillStyle = rgba(tone.dark, 0.62); c.fillRect(cx - 2 * k, cy - 2 * k, 4 * k, 4 * k); }));
    piece(tube(see, at, hoof, 1), far ? mixHex(saddle[1], '#5a3517', 0.6) : saddle[1], sh(cx, cy + 0.95 * k, cx, cy + 0.6 * k, '#5a3517', 0.5));
  };
  const ordered = LEGS.toSorted((a, b) => near * (a[0][1][2] - b[0][1][2]));
  for (const one of ordered.slice(0, 2)) leg(one, Math.abs(near) > 0.25);
  const tail = tube(see, at, TAIL);
  piece(tail, mane, ...rims(tail, 0.05), sh(cx, cy + 0.55 * k, cx, cy - 0.1 * k, '#241a48', 0.7));
  piece(tube(see, at, near > 0 ? mirrored(EAR) : EAR, 2), tone.base, sh(cx, cy - 1 * k, cx, cy - 0.5 * k, tone.dark, 0.7));
  const body = [...tube(see, at, BODY), ...tube(see, at, NECK), ...tube(see, at, HEAD)];
  const spot = (f, u, wide, a) => { const [x, y] = see(at([f, u, 0.2 * side])); return orb(x, y, wide * k, tone.dark, a * deep); };
  piece(body, tone.base, ...own, spot(-0.02, 0.88, 0.42, 0.55), spot(0.62, 1.3, 0.2, 0.7), spot(-0.74, 0.92, 0.26, 0.5), ...rims(body, 0.16));
  piece(tube(see, at, near > 0 ? EAR : mirrored(EAR), 2), tone.base, ...rims(body, 0.16));
  const hair = tube(see, at, MANE);
  piece(hair, mane, ...rims(hair, 0.06), sh(cx, cy - 0.98 * k, cx, cy - 0.55 * k, mixHex(mane, '#fff0cf', 0.45), 0.6 * top));
  // bridle and saddle
  const strap = (points, wide = 0.012) => piece(tube(see, at, points.map((point) => [...point, wide]), 2), saddle[1]);
  strap([[0.915, 1.528, 0.03 * side], [0.905, 1.5, 0.062 * side], [0.88, 1.446, 0.048 * side]]);
  strap([[0.9, 1.49, 0.064 * side], [0.77, 1.62, 0.096 * side], [0.63, 1.8, 0.085 * side]]);
  strap([[0.88, 1.47, 0.064 * side], [0.62, 1.42, 0.17 * side], [0.3, 1.36, 0.12 * side]], 0.009);
  strap([[0.13, 1.22, 0.2 * side], [0.36, 1.19, 0.22 * side], [0.54, 1.21, 0.12 * side], [0.6, 1.22, 0]], 0.013);
  strap([[-0.36, 1.2, 0.2 * side], [-0.6, 1.2, 0.16 * side], [-0.76, 1.18, 0.05 * side]], 0.012);
  if (Math.abs(near) > 0.3) { // a sleepy eye and a nostril
    const mark = (points, wide) => form(ctx, limb(points.map((point) => see(at(point)).slice(0, 2)), [wide * 0.4 * k, wide * k, wide * 0.4 * k], 12), '#3a2748');
    mark([[0.735, 1.7, 0.1 * side], [0.77, 1.672, 0.1 * side], [0.8, 1.675, 0.095 * side]], 0.008);
    mark([[0.957, 1.455, 0.05 * side], [0.965, 1.445, 0.05 * side], [0.972, 1.45, 0.05 * side]], 0.007);
  }
  const round = (f, degrees, wide) => see(at([f, 1.045 + wide * Math.cos((degrees * PI) / 180), side * wide * Math.sin((degrees * PI) / 180)])).slice(0, 2);
  const arc = (f, from, to, wide) => Array.from({ length: 9 }, (_, i) => round(f + 0.05 * Math.sin((i / 8) * PI), mix(from, to, i / 8), wide));
  const cloth = (more, wide) => [...arc(0.13 + more, 0, 100 + 90 * more, wide), ...arc(-0.36 - more, 100 + 90 * more, 0, wide)];
  form(ctx, cloth(0.035, 0.258), saddle[1], sh(cx, cy + 0.2 * k, cx, cy - 0.2 * k, '#8f5a26', 0.7));
  form(ctx, cloth(0, 0.262), saddle[0], sh(cx, cy + 0.2 * k, cx, cy - 0.22 * k, '#1c1440', 0.75), sh(cx, cy - 0.34 * k, cx, cy - 0.08 * k, mixHex(saddle[0], '#fff0cf', 0.5), 0.5 * top));
  for (const one of ordered.slice(2)) leg(one, false);
}
