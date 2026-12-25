// 1.39 and 1.40 · One flight without a cut: the camera tilts from the plane down to the people at the fence, rises over your shoulder, follows your eyes across the dark airfield, and climbs up the tower
// to its glass. The glass is frosted, a lamp burns behind it, and somebody sits there with a microphone and does not say the three words. Nine lights circle over the roof.
import {
  canvas, clamp, form, halo, limb, memo, mix, P, personS, prng, rgba, sh, trace,
} from '../../../../bausatz/index.mjs';
import { flatLook } from '../../../../bausatz/index.mjs';
import { outline, together } from './eye.mjs';
import { circling, skyRing } from './ring.mjs';

const TURN = 2 * Math.PI;

// ── the frosted glass of the cab ──
const GLASS = { low: 44, high: 55.4, r0: 20.2, r1: 25.4 }; // as in tower.mjs
/** [turn, share] → a point on the glass: turn = angle to the right of the middle we see, share 0 = sill … 1 = lintel */
function glassOf(see, [x, z]) {
  const [dx, dz] = [see.at[0] - x, see.at[2] - z];
  const towards = Math.atan2(dz, dx);
  const half = Math.acos(clamp(23 / Math.max(24, Math.hypot(dx, dz))));
  const at = (turn, share) => {
    const radius = mix(GLASS.r0, GLASS.r1, share);
    return see([x + radius * Math.cos(towards + turn), mix(GLASS.low, GLASS.high, share), z + radius * Math.sin(towards + turn)]);
  };
  return { at, half };
}
/** Somebody sits at a desk in front of the lamp, his shadow falls on the glass from inside. In metres, origin on the sill, y upwards negative. reach 0 … 1 = the hand goes to the button of the microphone, back 0 … 1 = he leans back again */
function shadow(c, t, { reach = 0, lean = 0 } = {}) {
  const dark = '#2c1a58';
  const look = flatLook(dark);
  const dip = 0.05 * Math.sin(t * 1.3);
  form(c, (q) => { q.rect(0.9, -2.35, 4.9, 0.34); q.rect(4.9, -2.2, 0.36, 2.6); q.roundRect(1.95, -2.62, 1.3, 0.3, 0.1); }, dark); // desk, and on it the foot of the microphone
  form(c, limb([[2.75, -2.5], [2.95, -3.7], [2.5, -4.75], [1.55, -5.0], [0.95, -4.62]], [0.09, 0.08, 0.08, 0.08, 0.08], 40), dark);
  form(c, (q) => q.ellipse(0.78, -4.42, 0.34, 0.2, 2.2, 0, TURN), dark);
  form(c, limb([[-3.0, 0.6], [-3.05, -1.4], [-3.3, -3.5]], [0.17, 0.2, 0.24], 20), dark); // the back of the chair
  const sway = -0.09 * lean;
  personS(c, -1.7, 1.9, 9.4, { t, look, sit: 1, arms: 'none', bow: 0.08 + sway + 0.025 * Math.sin(t * 0.7), nod: 0.05 + 0.25 * lean + 0.1 * Math.sin(t * 0.9), hair: 'short' });
  const shoulder = [-1.72 - 3 * -sway, -3.55 + dip];
  const hand = [mix(1.35, 2.35, reach), mix(-2.55, -2.8, reach) - 0.3 * Math.sin(Math.PI * reach)];
  const elbow = [mix(-0.75, -0.2, reach), mix(-2.1, -2.35, reach)];
  form(c, limb([shoulder, elbow, hand], [0.46, 0.38, 0.22], 30), dark);
  form(c, limb([hand, [hand[0] + 0.42, hand[1] + 0.04 + 0.05 * Math.sin(t * 2.3)]], [0.17, 0.09], 12), dark);
}
const SMALL = [560, 300]; // the shadow is painted small and blurred
/** lamp 0 … 1 = the light behind the glass · draw(c) = the shadow in metres, origin on the middle of the sill · at = where the shadow stands, angle to the right */
export function frosted(ctx, see, at, t, { lamp = 1, draw = null, where = 0 } = {}) {
  const glass = glassOf(see, at);
  const { half } = glass;
  const count = 44;
  const band = (low, high, from = -half, to = half) => [
    ...Array.from({ length: count + 1 }, (_, i) => glass.at(mix(from, to, i / count), high)),
    ...Array.from({ length: count + 1 }, (_, i) => glass.at(mix(to, from, i / count), low)),
  ];
  const [sill, lintel] = [glass.at(where, 0), glass.at(where, 1)];
  const k = sill[2];
  if (k < 2) return;
  const [left, right] = [glass.at(-half, 0.5), glass.at(half, 0.5)];
  const [mx, my] = [mix(sill[0], lintel[0], 0.35), mix(sill[1], lintel[1], 0.35)];
  const reach = 14 * k;
  form(ctx, (c) => trace(c, band(0.012, 1)), '#6f4a9e',
    sh(lintel[0], lintel[1], mix(lintel[0], sill[0], 0.55), mix(lintel[1], sill[1], 0.55), '#5a4199', 0.8),
    (c) => halo(c, mx, my, 1.5 * reach, '#ff8a34', 0.9 * lamp, { flat: 0.62, grain: 0.5 }),
    (c) => halo(c, mx + 0.6 * k, my, 0.9 * reach, '#ffcf72', 0.95 * lamp, { flat: 0.68, grain: 0.35 }),
    (c) => {
      if (!draw) return;
      const [small, q] = memo('shadow on the frosted glass', () => canvas(...SMALL));
      const [flat, f] = memo('shadow before it is blurred', () => canvas(...SMALL));
      const metre = 19; // px per metre on the small sheet
      f.setTransform(1, 0, 0, 1, 0, 0);
      f.clearRect(0, 0, ...SMALL);
      f.setTransform(metre, 0, 0, metre, SMALL[0] / 2, SMALL[1] - 60);
      draw(f);
      q.setTransform(1, 0, 0, 1, 0, 0);
      q.clearRect(0, 0, ...SMALL);
      q.filter = 'blur(4.5px)';
      q.drawImage(flat, 0, 0);
      q.filter = 'none';
      c.save();
      c.globalAlpha *= 0.86 * lamp;
      const size = (1.75 * k) / metre;
      c.drawImage(small, sill[0] - (SMALL[0] / 2) * size, sill[1] - (SMALL[1] - 60) * size, SMALL[0] * size, SMALL[1] * size);
      c.restore();
    },
    sh(left[0], left[1], mix(left[0], right[0], 0.24), mix(left[1], right[1], 0.24), '#3d2a86', 0.85),
    sh(right[0], right[1], mix(right[0], left[0], 0.24), mix(right[1], left[1], 0.24), '#3d2a86', 0.85));
  for (let i = -5; i <= 5; i++) { // the panes
    const turn = (i / 5.5) * half;
    const [low, high] = [glass.at(turn, 0.012), glass.at(turn, 1)];
    form(ctx, limb([low, high].map(([px, py]) => [px, py]), [0.17 * k, 0.21 * k], 4), '#4d3a92');
    form(ctx, limb([low, high].map(([px, py]) => [px - 0.12 * k, py]), [0.05 * k, 0.06 * k], 4), rgba('#fff0c8', 0.5));
  }
}

// ── the tower itself: the shape and the colours of tower.mjs, but round enough for a camera that climbs up along it ──
const STEM = [[0, 7.6], [5, 6.2], [14, 5.1], [26, 4.6], [34, 5], [39, 7.8], [42.8, 14.4], [44, 20.6]];
const ROOF = [[55.4, 27], [56.7, 27.4], [58.2, 26], [60, 17], [61.2, 7], [61.8, 2.6], [64.4, 2]];
/** The profile with soft curves instead of corners */
const softened = (points, parts = 5) => points.flatMap((point, i) => {
  if (i === points.length - 1) return [point];
  const [p0, p1, p2, p3] = [points[Math.max(0, i - 1)], point, points[i + 1], points[Math.min(points.length - 1, i + 2)]];
  return Array.from({ length: parts }, (_, n) => {
    const u = n / parts;
    return [0, 1].map((axis) => { // the slope at a corner is never steeper than its two neighbours allow
      const slope = (a, b, c) => { const [one, two] = [b[axis] - a[axis], c[axis] - b[axis]]; return one * two <= 0 ? 0 : (2 * one * two) / (one + two); };
      const [m1, m2] = [slope(p0, p1, p2), slope(p1, p2, p3)];
      const [u2, u3] = [u * u, u * u * u];
      return (2 * u3 - 3 * u2 + 1) * p1[axis] + (u3 - 2 * u2 + u) * m1 + (3 * u2 - 2 * u3) * p2[axis] + (u3 - u2) * m2;
    });
  });
});
const SOFT_STEM = softened(STEM);
/** Its stem, the ceiling under the cab, the roof and the mast. glow 0 … 1 = the lamp in the cab · between(ctx) is drawn after the roof and before the sill: the glass */
export function closeTower(ctx, see, [x, z], t, { glow = 1, glass = () => {} } = {}) {
  const foot = see([x, 0, z]);
  const top = see([x, 60, z]);
  const middle = see([x, 30, z]);
  const k = Math.max(top[2], 0.1);
  if (top[3] < 1) return;
  const count = k > 3 ? 72 : 28;
  const ring = ([height, radius]) => Array.from({ length: count }, (_, i) => see([x + radius * Math.cos((i / count) * TURN), height, z + radius * Math.sin((i / count) * TURN)])).filter((point) => point[3] > 0.5);
  const body = (profile) => {
    const rings = profile.map(ring).filter((one) => one.length > 3);
    return together(rings.slice(1).map((one, i) => outline([...rings[i], ...one])));
  };
  const at = (height, away) => { const [px, py, pk] = see([x, height, z]); return [px + away * pk, py]; }; // away = metres to the right on the screen
  const side = (from, to, height) => [...at(height, from), ...at(height, to)];
  const fromAbove = see.at[1] > 56.7;
  const roof = () => {
    form(ctx, body(softened(ROOF, 3)), '#5a60c2', sh(...side(27, 3, 56), '#1f2577', 0.95), sh(...side(-28, -8, 56), '#ef9a86', 0.9));
    const edge = outline([...ring([55.4, 27]), ...ring([56.7, 27.4])]);
    form(ctx, edge, '#8d93ea', sh(...side(25, -4, 56), '#2b3290', 0.95), sh(...side(-27, -14, 56), '#ffb7a0', 0.8));
    if (!fromAbove) { // the ceiling that juts out over the glass, lit from inside
      const lamp = at(55.4, 0);
      form(ctx, outline(ring([55.4, 26.4])), '#2b2a80', (c) => halo(c, lamp[0], lamp[1] + 3 * k, 25 * k, '#ffb06a', 0.9 * glow, { flat: 0.5, grain: 0.5 }), sh(...side(26, 8, 55), '#1f2170', 0.8));
    }
  };
  const mast = () => {
    const [low, tip] = [see([x, 60, z]), see([x, 70, z])];
    if (tip[3] < 1) return;
    form(ctx, limb([low, tip].map(([px, py]) => [px, py]), [0.42 * k, 0.12 * k], 6), '#8f95ea', sh(low[0] + 0.5 * k, 0, low[0] - 0.2 * k, 0, '#2f3694', 0.8));
    const beat = clamp(Math.sin(t * 3.1) * 2.2 - 0.7);
    halo(ctx, tip[0], tip[1], Math.max(10, 4.6 * k), P.amber, 0.35 + 0.65 * beat);
    form(ctx, (c) => c.arc(tip[0], tip[1], Math.max(1.6, 0.4 * k), 0, TURN), P.g0);
  };
  if (!fromAbove) { mast(); roof(); }
  const stem = body(SOFT_STEM.filter(([height]) => height <= 44));
  const here = clamp(see.at[1] + 14, 6, 40);
  form(ctx, stem, '#474cab',
    sh(...side(6.4, -0.8, here), '#171b5c', 0.95), sh(...side(-6.2, -1.5, here), '#e98f86', 0.85),
    foot[3] > 1 && sh(foot[0], foot[1], mix(foot[0], middle[0], 0.8), mix(foot[1], middle[1], 0.8), '#1b2068', 0.7));
  // light of the cab on the flare below it
  form(ctx, body(SOFT_STEM.filter(([height]) => height >= 34)), null, sh(...at(44, 0), ...at(35.5, 0), '#12164e', 0.7), sh(...side(-21, -7, 42), '#e98f86', 0.55));
  for (const [n, height] of [9, 17, 25, 33].entries()) { // the round windows of the staircase
    const towards = Math.atan2(see.at[2] - z, see.at[0] - x);
    const turn = towards + [0.35, 0.05, -0.28, 0.12][n];
    const radius = [5.6, 4.95, 4.62, 4.9][n];
    const [wx, wy, wk, deep] = see([x + radius * Math.cos(turn), height, z + radius * Math.sin(turn)]);
    if (wk < 1.5 || deep < 1) continue;
    const flat = clamp(Math.hypot(see.at[0] - x, see.at[2] - z) / Math.hypot(see.at[0] - x, see.at[1] - height, see.at[2] - z));
    halo(ctx, wx, wy, 2.6 * wk, '#ff9d4c', 0.5, { grain: 0.4 });
    form(ctx, (c) => c.ellipse(wx, wy, 0.86 * wk, 0.86 * wk * flat, 0, 0, TURN), '#1b1f66');
    form(ctx, (c) => c.ellipse(wx, wy, 0.66 * wk, 0.66 * wk * flat, 0, 0, TURN), P.g1, sh(wx, wy + 0.7 * wk, wx, wy - 0.3 * wk, P.g3, 0.8));
  }
  glass(ctx);
  const facing = Math.atan2(see.at[2] - z, see.at[0] - x);
  const wide = Math.acos(clamp(20.9 / Math.max(21, Math.hypot(see.at[0] - x, see.at[2] - z)))) + 0.02;
  const rim = (height) => Array.from({ length: 41 }, (_, i) => { const turn = facing + mix(-wide, wide, i / 40); return see([x + 20.9 * Math.cos(turn), height, z + 20.9 * Math.sin(turn)]); }).filter((point) => point[3] > 0.5);
  form(ctx, [...rim(44.2), ...rim(43.15).reverse()], '#8087e6', sh(...side(20, -3, 44), '#2f3694', 0.95), sh(...side(-21, -9, 44), '#ffb7a0', 0.85));
  if (fromAbove) { roof(); mast(); }
}

// ── the nine lights over the roof ──
/** near 0 … 1: from the far stack of wide rings to the rings round the tip of the tower · crown 0 … 1: they close in over the roof */
export const levelOver = (i, near = 1, crown = 0) => {
  const [y, r, w] = [mix(92 + 19 * i, 70 + 6 * i, near), mix(62, 36, near), mix(5, 1.1, near)];
  return { y: mix(y, 66 + 2.5 * i, crown), r: mix(r, 12.5, crown), w: mix(w, 0.4, crown) };
};
const angleOf = (i, t) => { const random = prng(700 + 13 * i); return random() * TURN - t * (0.36 + 0.16 * random()); };
/** They always lie above the roof, so they are drawn before the tower */
export function lights(ctx, see, t, [x, z], { near = 1, crown = 0, a = 1, size = 1 } = {}) {
  for (const part of ['back', 'front']) for (let i = 8; i >= 0; i--) {
    const { y, r, w } = levelOver(i, near, crown);
    skyRing(ctx, see, { at: [x, y, z], r, w, part, lit: 0.3, a: 0.5 * a });
  }
  for (let i = 8; i >= 0; i--) {
    const { y, r, w } = levelOver(i, near, crown);
    circling(ctx, see, { at: [x, y, z], r, w, angle: angleOf(i, t), size: size * mix(mix(1, 1.7, near), 2.6, crown), a, tail: 0.7 });
  }
}
export { shadow };
