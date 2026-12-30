// Station C: the hand that holds the camera. One way through the whole station, laid over every picture and every transition alike, so nothing that fits together gets out of step.
import { memo, mix, W, H } from '../../../../bausatz/index.mjs';
import { shot } from './c_kit.mjs';

/**
 * Where the camera stands: [row, seconds after its start, x, y, size]. (x, y) = px the page has moved, size = how much closer than the page.
 * It never stops within a picture; 0, 0, 1 where a real clip closes into the picture or a neighbour takes over a drawing.
 */
const WAY = [
  ['3.28', -1, 0, 0, 1], ['3.28', 0.5, 0, 0, 1], ['3.29', 0.3, -36, 10, 1.045], ['3.30', 0.5, 14, 22, 1], ['3.30', 4.6, -10, -22, 1.02], ['3.30', 7.1, -4, -10, 1.015], ['3.31', 0.4, -46, 0, 1.05], ['3.32', 0, 22, 8, 1.05], ['3.33', 0, 24, -6, 1.035],
  ['3.34', 0, -40, 10, 1.05], ['3.35', 0.4, 50, -14, 1.06], ['3.36', 0, -56, 22, 1.07], ['3.37', 0.4, 16, -14, 1.05], ['3.37', 5.4, 62, 18, 1.05], ['3.38', 0.8, -34, 24, 1.06], ['3.39', 0.2, 44, -26, 1.065], ['3.40', -0.5, 0, 0, 1],
  ['3.41', 0.7, 0, 0, 1], ['3.42', 0.2, -48, 16, 1.05], ['3.43', 0, 34, 24, 1.06], ['3.44', 0.4, -4, -22, 1.02], ['3.44', 6, -20, 8, 1.025], ['3.45', 1.4, -40, 16, 1.055], ['3.46', 0, 30, -10, 1.045], ['3.47', 0, 0, 6, 1.04], ['3.48', 0, -44, -12, 1.05],
  ['3.49', 0.5, 0, 0, 1], ['3.49', 4.9, 0, 0, 1], ['3.50', 1.6, -28, 12, 1.045], ['3.51', 0, 14, 20, 1.045], ['3.51', 2.6, 26, 4, 1.045], ['3.52', 1.2, -44, -10, 1.055], ['4.01', 0, 46, 16, 1.06], ['4.02', 0, -48, -16, 1.06], ['4.03', 0, 44, 26, 1.07], ['4.04', 0, -30, -10, 1.05],
  ['4.04', 5, -46, 12, 1.05], ['4.05', 0, 8, 18, 1.05], ['4.05', 4.6, -50, 0, 1.06], ['4.06', 0, 36, -10, 1.05], ['4.07', 0.5, -8, -34, 1.045], ['4.08', 0.3, -52, -20, 1.045], ['4.09', 0, 34, -10, 1.06], ['4.10', 0, -44, 14, 1.06], ['4.11', 0, 44, -20, 1.05], ['4.11', 4, -36, -34, 1.05],
  ['4.12', 0, 44, -24, 1.045], ['4.12', 3.8, -36, -34, 1.045], ['4.13', 0, 36, -26, 1.05], ['4.14', 0, -34, 18, 1.06], ['4.15', 0, 36, -6, 1.065], ['4.16', 0, -34, 14, 1.06], ['4.17', 0, 46, -10, 1.06], ['4.18', 0, -40, 10, 1.055], ['4.19', 0, 20, 0, 1.05],
  ['4.20', 0.6, -34, -12, 1.045], ['4.20', 3.8, 36, 10, 1.06], ['4.21', -0.4, 0, 0, 1], ['4.22', 4, 0, 0, 1],
];
/**
 * More light than painted: [row, seconds after its start, strength, x, y, reach]. It lies around (x, y), multiplies what is there and leaves black black, so it is a lamp and no veil.
 * strength 0.3 = at (x, y) 1 / (1 - 0.3) times as bright
 */
const LIGHT = [
  ['3.28', 0, 0, 928, 430, 1300], ['3.29', 0.5, 0, 960, 500, 1300], ['3.30', 0.5, 0.22, 960, 430, 1300], ['3.30', 6.5, 0.22, 960, 430, 1300], ['3.31', 0.5, 0, 1100, 430, 1300], ['3.34', 0.5, 0, 960, 500, 1300], ['3.35', 0.6, 0.2, 900, 520, 1400], ['3.36', -1, 0.12, 900, 520, 1400], ['3.36', 0.6, 0.12, 1330, 480, 1400],
  ['3.37', 0.6, 0.16, 1300, 460, 1300], ['3.38', 0.3, 0.43, 960, 420, 1500], ['3.39', 0.5, 0.17, 960, 640, 1300], ['3.39', 3.4, 0.17, 960, 640, 1300], ['3.40', -0.46, 0, 960, 420, 1300], ['3.41', 0.5, 0, 900, 460, 1300], ['3.41', 1.3, 0.12, 900, 460, 1300], ['3.42', 0.4, 0.36, 960, 460, 1300], ['3.43', 4, 0.36, 960, 460, 1300],
  ['3.44', 0.5, 0.36, 1050, 560, 1400], ['3.45', 0.4, 0.3, 960, 500, 1400], ['3.46', 1, 0.3, 960, 480, 1400], ['3.47', 0, 0.3, 960, 460, 1400], ['3.48', 0.4, 0.05, 960, 500, 1400], ['3.49', 0.5, 0, 700, 540, 1400], ['3.49', 5, 0, 700, 540, 1400], ['3.50', 0.4, 0.4, 960, 540, 1400], ['3.51', 0.4, 0.42, 960, 480, 1400], ['3.52', 1, 0.4, 960, 480, 1400],
  ['4.01', 0.5, 0.32, 860, 460, 1400], ['4.02', 0.5, 0.34, 960, 460, 1500], ['4.02', 3.6, 0.3, 960, 460, 1500], ['4.03', 0.5, 0.3, 960, 460, 1500], ['4.04', 0.8, 0, 960, 500, 1400], ['4.05', 0, 0, 960, 500, 1400], ['4.06', 0, 0.06, 960, 500, 1400], ['4.08', 0.4, 0.1, 500, 700, 1300], ['4.09', 1, 0.16, 500, 760, 1400], ['4.10', 0.5, 0.12, 900, 460, 1400], ['4.11', 0.5, 0.12, 800, 480, 1400],
  ['4.12', 0.5, 0.1, 960, 800, 1200], ['4.12', 7, 0.1, 960, 800, 1200], ['4.13', 0.3, 0.42, 960, 560, 1400], ['4.16', 1, 0.42, 960, 560, 1400], ['4.17', 0.5, 0.26, 1350, 500, 1300], ['4.18', 0.5, 0.1, 1100, 560, 1400], ['4.19', 1, 0.2, 900, 700, 1400], ['4.20', 0.6, 0.36, 960, 540, 1400], ['4.21', 0.6, 0.36, 960, 540, 1400], ['4.22', 0.9, 0, 960, 540, 1400],
];

const keysOf = (list, s) => list.map(([row, after, ...values]) => [s.r(row) + after, ...values]);
/** Smooth through all keys, without stopping at them */
function along(keys, t) {
  if (t <= keys[0][0]) return keys[0].slice(1);
  if (t >= keys.at(-1)[0]) return keys.at(-1).slice(1);
  const i = keys.findIndex(([at]) => at > t) - 1;
  const slope = (k, j) => { // tangent: between the two neighbours, flat at the ends and at stops
    const [a, b, c] = [keys[k - 1], keys[k], keys[k + 1]];
    if (!a || !c) return 0;
    const [one, two] = [(b[j] - a[j]) / (b[0] - a[0]), (c[j] - b[j]) / (c[0] - b[0])];
    return one * two <= 0 ? 0 : (2 * one * two) / (one + two);
  };
  const [a, b] = [keys[i], keys[i + 1]];
  const long = b[0] - a[0];
  const u = (t - a[0]) / long;
  const [h, k] = [u * u * (3 - 2 * u), u * (1 - u)];
  return a.slice(1).map((value, n) => mix(value, b[n + 1], h) + long * k * ((1 - u) * slope(i, n + 1) - u * slope(i + 1, n + 1)));
}
const cameraAt = (t, s) => {
  const [x, y, size] = along(memo('c way', () => ({ keys: keysOf(WAY, s) })).keys, t);
  return { s: size, x: (W / 2) * (1 - size) + x, y: (H / 2) * (1 - size) + y };
};

let held = false; // a transition paints both pictures: then the camera is laid over all of it once
const under = (ctx, t, s, draw) => {
  if (held) return draw(ctx);
  held = true;
  try { shot(ctx, cameraAt(t, s), draw); light(ctx, t, s); } finally { held = false; }
  return undefined;
};
function light(ctx, t, s) {
  const [strength, x, y, reach] = along(memo('c light', () => ({ keys: keysOf(LIGHT, s) })).keys, t);
  if (strength < 0.004) return;
  const glow = ctx.createRadialGradient(x, y, 0, x, y, reach);
  for (let i = 0; i <= 10; i++) { const grey = Math.round(255 * strength * Math.cos((Math.PI / 2) * (i / 10)) ** 1.4); glow.addColorStop(i / 10, `rgb(${grey},${grey},${Math.round(grey * 0.94)})`); }
  ctx.save();
  ctx.globalCompositeOperation = 'color-dodge';
  ctx.fillStyle = glow;
  ctx.fillRect(-W, -H, 3 * W, 3 * H);
  ctx.restore();
}
/** The pictures of a scene file with the camera laid over them */
export const filmed = (pictures) => pictures.map(({ draw, out, ...rest }) => ({
  ...rest, draw: (ctx, t, s) => under(ctx, t, s, (c) => draw(c, t, s)),
  ...(out && { out: { ...out, fn: (ctx, u, before, after, t, s) => under(ctx, t, s, (c) => out.fn(c, u, before, after, t, s)) } }),
}));
