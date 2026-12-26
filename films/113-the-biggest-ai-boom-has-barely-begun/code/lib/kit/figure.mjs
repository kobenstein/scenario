// lib/kit/figure.mjs · what every view of a person shares: clothes, pattern pieces, the head from all sides, hands. People have no faces here, only posture and light.
// A figure is 1000 units tall. Its feet stand on y = 0, the middle of its head is at y = −922.
import { clamp, mix } from '../../engine.mjs';
import { memo, mixHex, sh } from './grain.mjs';
import { blob, even, form, morph } from './shape.mjs';
import { s2 } from './time.mjs';

// ── looks ── coat, legs and skin are [colour, lit edge, shade]. A look may also have
//   short 0 … 1       a jacket that ends at the hip              arms [colour, lit, shade]   sleeves of their own
//   over(c, view, o)  worn on the body, view 'F' | 'B' | 'S'     hat(c, o)                   worn on the head (both: lib/props.mjs, WHO)
const NIGHT = { legs: ['#111842', '#c99a4a', '#090d28'], shoe: '#080b22' };
export const LOOK = {
  coat: { coat: ['#eba524', '#ffeaa2', '#8a4a12'], legs: ['#1a2352', '#5a78d0', '#0b1030'], shoe: '#0d1233', hair: '#121844', skin: ['#b9805a', '#f2c48e', '#6a4032'] },
  indigo: { ...NIGHT, coat: ['#1b2560', '#ffd97e', '#0c1238'], hair: '#0b1030', skin: ['#6a4536', '#ffd99a', '#38242c'] },
  plum: { ...NIGHT, coat: ['#3a2c66', '#ffd97e', '#1b1440'], legs: ['#141b48', '#c99a4a', '#0a0e2c'], hair: '#0d0f2e', skin: ['#7a5140', '#ffd99a', '#3c2730'] },
  slate: { ...NIGHT, coat: ['#2c4380', '#ffe0a0', '#131f4c'], hair: '#1a1230', skin: ['#8a5c45', '#ffd99a', '#43292c'] },
};
// a silhouette in one colour: for shadows, for crowds far away
export const flatLook = (hex) => memo(`flat ${hex}`, () => { const all = [hex, hex, hex]; return { coat: all, legs: all, skin: all, shoe: hex, hair: hex, flat: true }; });

// STRICT=1 (every render on the machines) stops at an option that a view does not know, so a typing mistake cannot quietly draw something else
export const onlyKnown = (view, rest) => { const odd = Object.keys(rest); if (odd.length && process.env.STRICT === '1') throw new Error(`${view} does not know ${odd.join(', ')}`); };
export const pick = (view, poses, name) => { if (!poses[name]) throw new Error(`${view} has no arms '${name}'`); return poses[name]; };

// ── painting ── painter(c, look, l, r): l and r = how much light falls on the left and the right edge of the figure
//   part(outline, colour, …steps)     straight outline or path · round(points, colour, …steps)     smooth outline. A flat look gets no steps, it is a bare silhouette
//   edge(side, lit, share, outer, inner, y, y2, middle)     the light on one edge, from `outer` inwards to `inner` · edges(lit, …)     the same on both
export function painter(c, look, l, r) {
  const light = (side) => (side < 0 ? l : r), part = (outline, colour, ...steps) => form(c, outline, colour, ...(look.flat ? [] : steps));
  const edge = (side, lit, share, outer, inner, y = 0, y2 = y, middle = 0) => sh(middle + side * outer, y, middle + side * inner, y2, lit, share * light(side));
  return { part, light, edge, round: (points, colour, ...steps) => part((p) => blob(p, points), colour, ...steps), edges: (...where) => [edge(-1, ...where), edge(1, ...where)] };
}
export const mirrored = (points, side) => points.map(([x, y, corner]) => [side * x, y, corner]);

// ── pattern pieces ── cut once, sewn into every view that shows them
export const CUT = {
  neckline: [[-94, -792], [-86, -846], [-40, -872], [40, -872], [86, -846], [94, -792], [0, -760]],                       // inside of the collar, behind the neck
  lapel: [[30, -850], [74, -838], [88, -796], [60, -762], [14, -756], [34, -800]],                                       // from the front, the right one
  collar: [[-34, -852], [34, -846], [58, -806], [40, -770], [-8, -764], [-52, -790]],                                    // from the side
  hoodBack: [[-92, -830], [0, -850], [92, -830], [84, -756], [36, -690], [0, -672], [-36, -690], [-84, -756]],            // a hood that hangs down, from behind …
  hoodSide: [[-30, -862], [-78, -850], [-98, -800], [-84, -742], [-40, -724], [0, -770]],                                // … and from the side
  shoe: [[-30, -44, 1], [20, -46], [44, -26], [78, -16], [84, 0], [70, 5, 1], [-34, 5, 1], [-38, -14]],                  // from the side, the ankle is at x = 0
};
export const toeCap = (x, y, k = 1) => [[-22, -48], [22, -48], [35, -16], [33, 0, 3], [0, 0, 7], [-33, 0, 3], [-35, -16]].map(([u, v, sole = 0]) => [x + u * k, y + v * k + sole]);      // a shoe from the front
export const neck = (part, look, [left, right, low, wide]) => part([[left, -880], [right, -880], [wide, -826], [low, -826]], look.skin[2]);
// the line down the middle of a coat and its two pockets. hem = height of the seam, drift = how far the hem swings to the side
export function seams(c, look, { hem, sit = 0, back = 0, short = 0, drift = 0, a = .8 }) {
  const low = hem + 40 * sit; c.save(); c.globalAlpha *= a; Object.assign(c, { strokeStyle: look.coat[2], lineWidth: 5, lineCap: 'round' });
  c.beginPath(); c.moveTo(4, back ? -640 : -800); c.quadraticCurveTo(10, -560, 6 + .3 * drift, hem + 4 - 40 * sit); c.stroke();
  if (!back && short < .5) for (const side of [-1, 1]) { c.beginPath(); c.moveTo(42 * side, low - 132); c.lineTo(98 * side + .2 * drift, low - 122); c.stroke(); }
  c.restore();
}

// ── the head ── one shape for all views: each outline from the front and from the side, blended while he turns. The origin is the middle of the head
const FACE = {
  front: [[0, -62], [36, -46], [45, -8], [41, 12], [31, 42], [0, 60], [-31, 42], [-41, 12], [-45, -8], [-36, -46]],
  side: [[8, -62], [44, -46], [47, -16], [60, 4], [49, 21], [41, 53], [6, 50], [-14, 28], [-20, -4], [-16, -46]],
};
const HAIR = {
  short: {
    front: [[-51, 16], [-60, -26], [-44, -66], [-6, -84], [36, -74], [59, -34], [52, 10], [45, -8], [30, -36], [4, -26], [-20, -34], [-40, -10]],
    side: [[-40, 36], [-68, -6], [-60, -56], [-16, -88], [34, -78], [57, -48], [51, -34], [40, -38], [24, -36], [7, -18], [2, 8], [-12, 18]],
  },
  bob: {
    front: [[-58, 44], [-68, -10], [-50, -64], [-6, -86], [42, -74], [66, -18], [58, 44], [42, 50], [40, -30], [2, -34], [-36, -32], [-40, 50]],
    side: [[-46, 62], [-80, 0], [-64, -58], [-14, -90], [36, -80], [58, -46], [52, -32], [40, -36], [22, -34], [8, -6], [10, 44], [-18, 60]],
  },
  curl: {
    front: [[-60, 6], [-76, -30], [-58, -72], [-22, -96], [24, -98], [62, -72], [78, -28], [60, 8], [46, -10], [16, -38], [-20, -40], [-42, -10]],
    side: [[-46, 30], [-82, -6], [-76, -60], [-30, -100], [26, -98], [60, -72], [64, -42], [50, -34], [26, -38], [8, -18], [2, 8], [-16, 18]],
  },
};
const NAPE = [[0, -88], [32, -83], [54, -60], [61, -22], [56, 8], [44, 30], [35, 62], [0, 68], [-35, 62], [-44, 30], [-56, 8], [-61, -22], [-54, -60], [-32, -83]];      // the hair from behind
const HOOD = { behind: [[62, -82], [82, -14], [74, 52], [42, 90]], around: [[64, -86], [86, -14], [76, 54], [44, 94]], opening: [[0, -66], [-34, -48], [-46, -4], [-36, 44], [0, 68], [36, 44], [46, -4], [34, -48]] };
const bothSides = (top, half) => [top, ...half, ...mirrored(half, -1).reverse()];

// head(c, look, hair, turn, nod, {l, r, hood, back}): turn −1 … 0 … 1 looks to the left, at us, to the right · nod −1 … 1 up, down · hair 'short' | 'bob' | 'curl' | 'bun'
//   back 0 … 1 turns away from us: the hair closes over the cheek, the ears come round · hood 0 | 1
export function head(c, look, hair, turn, nod, { l, r, hood = 0, back = 0 }) {
  const side = turn < 0 ? -1 : 1, q = Math.min(1, Math.abs(turn)), aside = q * side, [skin, skinLit, skinDark] = look.skin, [cloth, clothLit, clothDark] = look.coat;
  const lock = look.flat ? look.hair : mixHex(look.hair, clothLit, .6), under = mixHex(look.hair, '#000010', .5), top = Math.max(l, r), cut = HAIR[hair] ?? HAIR.short;
  const { part, round, edge, edges } = painter(c, look, l, r), between = ({ front, side: profile }, dip = 1) => front.map(([x, y], i) => [side * mix(x, profile[i][0], q), mix(y, profile[i][1], q) - 8 * nod * dip * (1 - q)]);
  const face = () => round(between(FACE), skin, sh(0, -66, 0, 34, skinDark, .8, 1.3), sh(8 * aside - 48, 0, -20, 0, skinLit, .9 * l), sh(14 * aside + 48, 0, 20, 0, skinLit, .9 * r));
  const ears = (x, width, ...shade) => { for (const s of [-1, 1]) part((p) => p.ellipse(s * x, 4, width, 17, .15 * s, 0, 7), skin, ...shade, edge(s, skinLit, 1, 68, 52)); };
  c.save(); c.rotate(-.16 * nod * aside);
  if (hood > 0) round(bothSides([-8 * aside, -104], HOOD.behind), clothDark, ...edges(clothLit, 1, 84, 40));
  if (!back) face();
  else if (back < 1) {
    const u = s2(back); if (u > .5) ears(mix(40, 57, u), 20 * u - 10);
    face(); part(morph(even(between(cut, .4)), even(NAPE), u), look.hair, sh(0, 74, 0, 10, under, .8 * u), ...edges(lock, 1, 65, 34), sh(0, -92, 0, -58, lock, .42 * top));
  } else {
    if (nod > 0) { c.translate(0, 11 * nod); c.scale(1 + .015 * nod, 1 - .07 * nod); }
    ears(57, 10, sh(0, 24, 0, -14, skinDark, .8)); round(NAPE, look.hair, sh(0, 74, 0, 10, under, .8), ...edges(lock, 1, 63, 34), sh(0, -92, 0, -56, lock, .35 * top));
  }
  if (hair === 'bun') { const x = -58 * aside; part((p) => p.ellipse(x, 26 * q - 98, 32, 28, 0, 0, 7), look.hair, sh(x - 34, -110, x, -96, lock, l), sh(x + 34, -110, x + 4, -96, lock, r)); }
  if (hood < 1 && !back) round(between(cut, .4), look.hair, ...edges(lock, 1, 68, 34, -10, 0), sh(0, -92, 0, -60, lock, .5 * top));
  if (hood > 0) part((p) => { blob(p, bothSides([-10 * aside, -110], HOOD.around)); if (!back) blob(p, HOOD.opening.map(([x, y]) => [x + 26 * aside, y])); }, cloth, sh(0, -110, 0, 110, clothDark, .45), ...edges(clothLit, 1, 88, 50));
  look.hat?.(c, { turn, q, sg: side, back, l, r, flat: look.flat });
  c.restore();
}

// hand(c, look, x, y, angle, s, size): a loose fist that points along `angle`. s = which hand (−1 left, 1 right on the screen): the thumb lies on the inner side of a hanging hand and on top of one that reaches out
const FIST = [[-21, -14], [0, -20], [20, -17], [29, -6], [27, 8], [16, 18], [-4, 20], [-21, 13]], THUMB = [[-14, 6], [-4, 19], [11, 24], [19, 19], [14, 10], [2, 5]];
export function hand(c, look, x, y, angle = 0, s = 1, size = 1) {
  const [skin, lit, dark] = look.skin, { round } = painter(c, look, 1, 1), up = clamp(s * Math.abs(Math.sin(angle)) - 1.7 * Math.cos(angle), -1, 1);
  c.save(); c.translate(x, y); c.rotate(angle); c.scale(size, size);
  round(FIST, skin, sh(-20 * s, 0, 20 * s, 0, lit, .7), sh(30, 0, 8, 0, dark, .55), sh(0, -22 * up, 0, 10 * up, dark, .35));
  round(THUMB.map(([u, v]) => [u, v * up]), skin, sh(0, 26 * up, 0, 8 * up, lit, .8), sh(20, 0, 4, 0, dark, .3));
  c.restore();
}
