// Station E: the hand that holds the camera. One slow way through the whole station, laid over every picture and every transition alike, so nothing that fits together gets out of step. After c_camera.mjs of station C.
import { lin, memo, mix, soft, W, H } from '../../../../bausatz/index.mjs';
import { faded, shot } from './e_kit.mjs';

/**
 * Where the camera stands: [row, seconds after its start, x, y, size]. (x, y) = px the page has moved, size = how much closer than the page.
 * 0, 0, 1 where a neighbour takes over a drawing (5.24, 6.13 to 6.15) or a real clip opens (6.12).
 */
const WAY = [
  ['5.24', 0, 0, 0, 1], ['5.24', 0.6, 0, 0, 1], ['5.25', 0.4, -30, 10, 1.045], ['5.26', -0.2, 26, -14, 1.07], ['5.26', 2.3, -40, 8, 1.03], ['5.27', -0.3, 34, 10, 1.05], ['5.27', 1, -44, 0, 1.045],
  ['5.28', -0.2, 34, 14, 1.075], ['5.28', 1.6, 34, 0, 1.03], ['5.29', 0.1, 30, 10, 1.045], ['5.31', -0.5, 66, -12, 1.05], ['5.31', 0.8, -36, 10, 1.04], ['5.32', -0.3, 34, 12, 1.06], ['5.32', 1.2, -20, 0, 1.03], ['5.32', 3.8, 24, -10, 1.055],
  ['5.33', 0.7, -34, 12, 1.045], ['5.35', 0.4, 40, -14, 1.085], ['5.36', 0.9, -44, 10, 1.045], ['5.37', -0.4, 30, 22, 1.055], ['5.37', 0.7, 26, 16, 1.025], ['5.37', 6, 62, 0, 1.06], ['5.37', 12, 30, 16, 1.03],
  ['5.38', 1, -40, 0, 1.045], ['5.39', 4, 26, -16, 1.07], ['5.40', -0.4, -24, 10, 1.05], ['5.40', 2, 10, 0, 1.03], ['5.42', -0.3, 44, -14, 1.07], ['5.42', 0.9, -20, 0, 1.035], ['5.43', 0.7, 34, -8, 1.05],
  ['5.44', 0.8, 10, -14, 1.02], ['5.45', -0.4, 30, -20, 1.035], ['5.45', 1.1, -34, 8, 1.035], ['5.46', -0.3, 24, -26, 1.065], ['5.46', 1, -30, -22, 1.045], ['5.47', -0.2, 32, -10, 1.075], ['5.47', 1.2, -34, 6, 1.045], ['5.48', -0.2, 28, -10, 1.06],
  ['5.48', 1, 6, 6, 1.015], ['5.49', -0.5, 2, -6, 1.012], ['5.49', 0.5, -34, 10, 1.045], ['5.50', -0.4, 28, -12, 1.075], ['5.50', 1.1, 0, 8, 1.03], ['6.01', 0, 14, 10, 1.055], ['6.01', 1.9, -40, -6, 1.035],
  ['6.02', 0.9, 6, 0, 1.015], ['6.02', 3.2, 34, 10, 1.055], ['6.03', -0.3, 0, 0, 1.01], ['6.03', 1.7, -26, -12, 1.055], ['6.04', 0.2, 22, 8, 1.04], ['6.05', 0.5, -28, -8, 1.065], ['6.06', 0.6, 28, 8, 1.04], ['6.07', -0.1, -24, -4, 1.06], ['6.07', 0.9, 18, 14, 1.03], ['6.08', 0, -24, 8, 1.045], ['6.09', -0.5, 26, 14, 1.055],
  ['6.09', 0.8, -24, 0, 1.03], ['6.11', -0.2, 24, 8, 1.05], ['6.11', 1, -34, -6, 1.045], ['6.11', 3.5, 20, 6, 1.03], ['6.12', -0.45, 0, 0, 1], ['6.16', 0, 0, 0, 1],
];
/**
 * The dark, so that the one light of a picture counts: [row, seconds after its start, strength, x, y, reach]. It lies outside of (x, y) and deepens what is dark already, white stays white and lettering crisp.
 * strength 0.25 = at the edge everything counts 1 / (1 - 0.25) times as far from white
 */
const DARK = [
  ['5.24', 0.6, 0, 960, 420, 1100], ['5.24', 1.6, 0.2, 1100, 420, 1100], ['5.26', 0, 0.2, 1200, 460, 1100], ['5.26', 2.5, 0.2, 1400, 560, 1100], ['5.27', 0.4, 0.27, 960, 520, 1100], ['5.28', 0.6, 0.18, 1200, 560, 1100], ['5.29', 0.4, 0.25, 1300, 520, 1100], ['5.31', 0.6, 0.18, 1240, 600, 1100],
  ['5.32', 0.6, 0.22, 1500, 640, 1100], ['5.32', 4.5, 0.22, 500, 640, 1100], ['5.33', 0.6, 0.16, 1236, 420, 1100], ['5.36', 0.6, 0.27, 1236, 420, 1000], ['5.37', 0.6, 0.25, 1440, 420, 1000], ['5.38', 0.6, 0.18, 1372, 400, 1100], ['5.42', -0.4, 0.18, 1200, 420, 1000], ['5.42', 0.5, 0.25, 1200, 460, 1000], ['5.43', 0.6, 0.27, 900, 460, 1000],
  ['5.44', 0.8, 0.27, 960, 430, 1000], ['5.45', 0.6, 0.3, 1000, 460, 1000], ['5.46', 0.4, 0.18, 960, 420, 1000], ['5.47', 0.6, 0.25, 960, 460, 1000], ['5.48', 0.6, 0.3, 1100, 460, 1000], ['5.49', 0.4, 0.25, 900, 640, 1000], ['5.50', 1, 0.24, 960, 420, 1000], ['6.01', 0, 0.24, 960, 420, 1000], ['6.02', 0.8, 0.22, 960, 420, 1000],
  ['6.03', 0.6, 0.25, 960, 500, 1000], ['6.04', 0.6, 0.18, 1180, 470, 1000], ['6.06', 0.6, 0.24, 1100, 480, 1000], ['6.07', 0.8, 0.26, 1010, 480, 900], ['6.09', 0.5, 0.24, 1400, 420, 1000], ['6.11', 0.6, 0.18, 1300, 620, 1000], ['6.12', -0.5, 0.14, 960, 540, 1100], ['6.12', 0.2, 0, 960, 540, 1100], ['6.16', 0, 0, 960, 540, 1100],
];

const keysOf = (list, s) => list.map(([row, after, ...values]) => [s.r(row) + after, ...values]);
/** Smooth through all keys, without stopping at them unless the way turns round there */
function along(keys, t) {
  if (t <= keys[0][0]) return keys[0].slice(1);
  if (t >= keys.at(-1)[0]) return keys.at(-1).slice(1);
  const i = keys.findIndex(([at]) => at > t) - 1;
  const slope = (k, j) => {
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
const wayAt = (t, s) => along(memo('e way', () => ({ keys: keysOf(WAY, s) })).keys, t);
const cameraAt = (t, s) => {
  const [x, y, size] = wayAt(t, s);
  return { s: size, x: (W / 2) * (1 - size) + x, y: (H / 2) * (1 - size) + y };
};

let held = false; // a transition paints both pictures: then the camera is laid over all of it once
const under = (ctx, t, s, draw) => {
  if (held) return draw(ctx);
  held = true;
  try { shot(ctx, cameraAt(t, s), draw); dark(ctx, t, s); } finally { held = false; }
  return undefined;
};
function dark(ctx, t, s) {
  const [strength, x, y, reach] = along(memo('e dark', () => ({ keys: keysOf(DARK, s) })).keys, t);
  if (strength < 0.004) return;
  const shade = ctx.createRadialGradient(x, y, 0, x, y, reach);
  for (let i = 0; i <= 10; i++) { const grey = Math.round(255 * (1 - strength * (0.42 + 0.58 * Math.sin((Math.PI / 2) * (i / 10)) ** 1.5))); shade.addColorStop(i / 10, `rgb(${grey},${grey},${Math.min(255, Math.round(grey * 1.02))})`); }
  ctx.save();
  ctx.globalCompositeOperation = 'color-burn';
  ctx.fillStyle = shade;
  ctx.fillRect(-W, -H, 3 * W, 3 * H);
  ctx.restore();
}
/** The pictures of a scene file with the camera laid over them */
export const filmed = (pictures) => pictures.map(({ draw, out, ...rest }) => ({
  ...rest, draw: (ctx, t, s) => under(ctx, t, s, (c) => draw(c, t, s)),
  ...(out && { out: { ...out, fn: (ctx, u, before, after, t, s) => under(ctx, t, s, (c) => out.fn(c, u, before, after, t, s)) } }),
}));

/** Something dark right in front of the lens, out of focus: it goes past `times` faster than the picture behind it. draw(c) paints it on w × h px, (x, y) = its left upper corner on the page */
export function lens(ctx, t, s, key, [x, y, w, h], draw, { times = 2.4, blur = 14, alpha = 1 } = {}) {
  const [dx, dy, size] = wayAt(t, s);
  const more = 1 + (size - 1) * (times - 1);
  const [cx, cy] = [W / 2 + (x + w / 2 - W / 2) * more + dx * (times - 1), H / 2 + (y + h / 2 - H / 2) * more + dy * (times - 1)];
  faded(ctx, alpha, (c) => c.drawImage(soft(`e lens ${key}`, w, h, draw, blur), cx - (w * more) / 2, cy - (h * more) / 2, w * more, h * more));
}
