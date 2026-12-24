// The movements of the hands that come back, as pure functions of time. All pats in the film (2.15, 2.16, 2.17, 5.45) share one beat: pat().
import { bk, clamp, lin, mix, s2, xo } from '../../../../bausatz/index.mjs';
import { mixPose, POSE } from './hands_poses.mjs';

/** Two light pats. t = seconds since the hand starts to fall, first touch at 0.22 s, second at 0.80 s. high 0..1 = how far the hand is up, dent 0..1 = how deep the cloth gives, touch = [0.22, 0.80] */
export function pat(t) {
  const TOUCH = [0.22, 0.8];
  const fall = (from, to, u) => mix(from, to, u * u);
  const up = (from, to, u) => mix(from, to, 1 - (1 - u) ** 2);
  const high = t < 0 ? 1 : t < 0.22 ? fall(1, 0, t / 0.22) : t < 0.34 ? 0 : t < 0.6 ? up(0, 0.62, (t - 0.34) / 0.26) : t < 0.8 ? fall(0.62, 0, (t - 0.6) / 0.2) : t < 0.98 ? 0 : up(0, 1, clamp((t - 0.98) / 0.5));
  const press = (touch, deep) => {
    const s = t - touch;
    if (s < 0) return 0;
    return s < 0.09 ? deep * xo(s / 0.09) : s < 0.13 ? deep : deep * Math.exp(-(s - 0.13) * 5.2) * Math.cos((s - 0.13) * 11);
  };
  const dent = Math.max(press(TOUCH[0], 1), t > TOUCH[1] ? press(TOUCH[1], 0.8) : 0, t > TOUCH[1] ? 0 : -0.18);
  return { high, dent: t > TOUCH[1] ? press(TOUCH[1], 0.8) : dent, touch: TOUCH };
}
/** Waving: { pose, roll } on top of your own roll. speed = waves per second, from and to = seconds it starts and ends */
export function wave(t, { from = 0, to = 1e9, speed = 1.7, wide = 17 } = {}) {
  const on = s2(lin(from, from + 0.35, t)) * (1 - s2(lin(to - 0.4, to, t)));
  const phase = (t - from) * speed * 2 * Math.PI;
  return { roll: on * wide * Math.sin(phase), pose: mixPose(POSE.open, POSE.spread, clamp(on * (0.6 + 0.3 * Math.sin(phase - 0.9)))) };
}
/** Pressing a button. t = seconds, touch = when the finger meets it. { away 1..0 = distance still to go, push 0..1 = how deep the button is, pose } */
export function press(t, { touch = 0.35, hold = 0.22 } = {}) {
  const away = t < touch ? 1 - (clamp(t / touch) ** 2.4) : t < touch + hold ? 0 : xo(clamp((t - touch - hold) / 0.5));
  const push = t < touch ? 0 : t < touch + hold ? xo((t - touch) / 0.08) : 1 - xo(clamp((t - touch - hold) / 0.12));
  const bend = { ...POSE.press, index: [1, 30, 6, -14] }; // the soft tip gives way
  return { away, push, pose: mixPose(mixPose(POSE.press, POSE.point, 0.35 * away), bend, 0.8 * push) };
}
/** Snapping the fingers at `when`: the pose, and spark 1..0 right after the snap */
export function snap(t, when = 0.5) {
  const ready = s2(lin(when - 0.42, when - 0.12, t));
  const gone = bk(clamp((t - when) / 0.13));
  return { pose: mixPose(mixPose(POSE.relaxed, POSE.snap, ready), POSE.snapped, t < when ? 0 : gone), spark: t < when ? 0 : 1 - clamp((t - when) / 0.35) };
}
/** From one pose to the next, finger after finger: the little finger leads by `lag` seconds in all. For hands that open, close or let go */
export function roll(a, b, t, { from = 0, dur = 0.5, lag = 0.16, ease = s2, first = 'little' } = {}) {
  const order = first === 'little' ? ['little', 'ring', 'middle', 'index', 'thumb'] : ['index', 'middle', 'ring', 'little', 'thumb'];
  const all = mixPose(a, b, ease(clamp((t - from - lag / 2) / dur)));
  order.forEach((name, i) => {
    const u = ease(clamp((t - from - (lag * i) / 4) / dur));
    all[name] = a[name].map((v, k) => mix(v, b[name][k], u));
  });
  return all;
}
/** Something falls out of a hand: how far, in units of g·t²/2, with a little turn. g = px per s² */
export const drop = (t, { from = 0, g = 2600 } = {}) => (t < from ? 0 : 0.5 * g * (t - from) ** 2);
