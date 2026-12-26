// lib/kit/time.mjs · how things move: eases, keyframes, one path through all keys, life in a hold. Only numbers, nothing is drawn here.
import { clamp, lin, mix } from '../../engine.mjs';

// An ease turns progress 0..1 into 0..1 and holds its ends, whatever number it is given.
const ease = (curve) => (x, shape) => curve(clamp(x), shape);
export const s2 = ease((u) => u ** 2 * (3 - 2 * u));                                    // soft at both ends
export const q4 = ease((u) => (u < .5 ? (2 * u) ** 4 : 2 - (2 - 2 * u) ** 4) / 2);      // the camera: slow off, fast through the middle, slow in
export const xo = ease((u) => (u === 1 ? 1 : 1 - 2 ** (-10 * u)));                      // a landing: fast at once, then settled
export const xi = ease((u) => (u === 0 ? 0 : 2 ** (10 * u - 10)));                      // an exit: the landing played backwards
export const c3o = ease((u) => 1 + (u - 1) ** 3);
export const c3i = ease((u) => u ** 3);
export const bk = ease((u, over = 1.5) => { const r = u - 1; return 1 + r * r * (r * (over + 1) + over); });      // shoots a little past the end: locks, levers, stamps
export const at = (t, start, seconds = .6, curve = xo) => curve(lin(start, start + seconds, t));                 // progress of a move that begins at `start`

// Both count seconds from a trigger and rest before it: spring() swings into 1, ring() is a knock that dies away to 0.
export const spring = (t, hz = 2.4, fade = 5) => (t > 0 ? 1 - Math.exp(-fade * t) * Math.cos(2 * Math.PI * hz * t) : 0);
export const ring = (t, hz = 3, fade = 4) => (t > 0 ? Math.exp(-fade * t) * Math.sin(2 * Math.PI * hz * t) : 0);

// Three slow waves that never line up, so that a held picture keeps breathing. ph shifts one thing against its neighbour.
const WAVES = [{ speed: .53, shift: 1, share: .6 }, { speed: 1.17, shift: 1.7, share: .28 }, { speed: 2.1, shift: 2.3, share: .12 }];
export const osc = (t, size = 1, ph = 0, f = 1) => size * WAVES.reduce((sum, w) => sum + w.share * Math.sin(t * f * w.speed + ph * w.shift), 0);

// kf(t, [[time, value], [time, value, ease = q4], …]): a value (number or list) that rests on every key; the ease belongs to the way INTO its key
const blend = (from, to, u) => (Array.isArray(from) ? from.map((v, i) => blend(v, to[i], u)) : mix(from, to, u));
export function kf(t, keys) {
  const next = keys.findIndex((key) => t < key[0]);
  if (next === 0) return keys[0][1];
  if (next < 0) return keys[keys.length - 1][1];
  const [start, from] = keys[next - 1], [end, to, curve = q4] = keys[next];
  return blend(from, to, curve(lin(start, end, t)));
}

// glide(t, [[time, value], …]): one unbroken path through all keys (monotone cubic). It does not stop at a key and never runs past one, so a camera on it feels hand-held, not switched.
export function glide(t, keys) {
  if (Array.isArray(keys[0][1])) return keys[0][1].map((_, axis) => glide(t, keys.map(([time, v]) => [time, v[axis]])));
  const last = keys.length - 1;
  if (t <= keys[0][0]) return keys[0][1];
  if (t >= keys[last][0]) return keys[last][1];
  const span = (i) => keys[i + 1][0] - keys[i][0], slope = (i) => (keys[i + 1][1] - keys[i][1]) / span(i);
  const speed = (i) => {                                       // at a key: weighted harmonic mean of the slopes on both sides, zero where the path ends or turns round
    if (i === 0 || i === last) return 0;
    const before = slope(i - 1), after = slope(i), p = span(i - 1), q = span(i);
    return before * after > 0 ? 3 * (p + q) / ((2 * q + p) / before + (q + 2 * p) / after) : 0;
  };
  const i = keys.findIndex((key, n) => n > 0 && t <= key[0]) - 1, u = (t - keys[i][0]) / span(i), v = 1 - u;
  return v * v * (keys[i][1] * (1 + 2 * u) + span(i) * u * speed(i)) + u * u * (keys[i + 1][1] * (3 - 2 * u) - span(i) * v * speed(i + 1));
}
