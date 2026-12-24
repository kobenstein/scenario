// Time curves. Everything in a film is a pure function of t (seconds): no Math.random, no Date, no state between frames, or parallel rendering breaks.
import { clamp, lin, mix } from './base.mjs';

// ── eases, 0..1 in, 0..1 out ──
/** Camera moves (quart in-out) */
export function q4(x) {
  const u = clamp(x);
  return u < 0.5 ? 8 * u ** 4 : 1 - 8 * (1 - u) ** 4;
}
/** Soft in-out */
export function s2(x) {
  const u = clamp(x);
  return u * u * (3 - 2 * u);
}
/** Landings (expo out): things arrive fast and settle */
export const xo = (x) => (x >= 1 ? 1 : 1 - 2 ** (-10 * clamp(x)));
/** Exits (expo in) */
export const xi = (x) => (x <= 0 ? 0 : 2 ** (10 * clamp(x) - 10));
export const c3o = (x) => 1 - (1 - clamp(x)) ** 3;
export const c3i = (x) => clamp(x) ** 3;
/** Small overshoot for things that lock: levers, lids, stamps */
export function bk(x, overshoot = 1.5) {
  const v = clamp(x) - 1;
  return 1 + (overshoot + 1) * v ** 3 + overshoot * v ** 2;
}

// ── physics, t = seconds since the trigger ──
/** Swings into place: 0 → 1 with overshoot */
export const spring = (t, frequency = 2.4, damping = 5) => (t <= 0 ? 0 : 1 - Math.exp(-damping * t) * Math.cos(2 * Math.PI * frequency * t));
/** A knock that dies away: 0 → wobble → 0 */
export const ring = (t, frequency = 3, damping = 4) => (t <= 0 ? 0 : Math.exp(-damping * t) * Math.sin(2 * Math.PI * frequency * t));

/** Progress of a move that starts at `start` and takes `duration` seconds */
export const at = (t, start, duration = 0.6, ease = xo) => ease(lin(start, start + duration, t));

/** Never quite still: three slow waves for everything that holds */
export function osc(t, amount = 1, phase = 0, speed = 1) {
  const wave = (rate, shift) => Math.sin(t * rate * speed + phase * shift);
  return amount * (wave(0.53, 1) * 0.6 + wave(1.17, 1.7) * 0.28 + wave(2.1, 2.3) * 0.12);
}

const between = (from, to, share) => (Array.isArray(from) ? from.map((value, i) => mix(value, to[i], share)) : mix(from, to, share));

/** Keyframes: kf(t, [[time, value], [time, value, ease = q4], …]). Values are numbers or arrays; each stretch has its own ease. */
export function kf(t, keys) {
  if (t <= keys[0][0]) return keys[0][1];
  const next = keys.findIndex(([time]) => t < time);
  if (next < 0) return keys.at(-1)[1];
  const [start, from] = keys[next - 1];
  const [end, to, ease = q4] = keys[next];
  return between(from, to, ease(lin(start, end, t)));
}

/** One unbroken camera path through all keys: monotone cubic, so it neither stops at a key nor overshoots. glide(t, [[time, value], …]) */
export function glide(t, keys) {
  if (Array.isArray(keys[0][1])) return keys[0][1].map((_, axis) => glide(t, keys.map(([time, value]) => [time, value[axis]])));
  const last = keys.length - 1;
  if (t <= keys[0][0]) return keys[0][1];
  if (t >= keys[last][0]) return keys[last][1];
  const span = (i) => keys[i + 1][0] - keys[i][0];
  const slope = (i) => (keys[i + 1][1] - keys[i][1]) / span(i);
  // Speed at a key: harmonic mean of the slopes on both sides (Fritsch-Carlson), zero at turning points and at both ends
  const speed = (i) => {
    if (i === 0 || i === last || slope(i - 1) * slope(i) <= 0) return 0;
    const before = span(i - 1);
    const after = span(i);
    return (3 * (before + after)) / ((2 * after + before) / slope(i - 1) + (after + 2 * before) / slope(i));
  };
  let i = 0;
  while (t > keys[i + 1][0]) i++;
  const u = (t - keys[i][0]) / span(i);
  const back = (1 + 2 * u) * (1 - u) ** 2;
  return keys[i][1] * back + keys[i + 1][1] * (1 - back) + span(i) * (speed(i) * u * (1 - u) ** 2 - speed(i + 1) * u ** 2 * (1 - u));
}
