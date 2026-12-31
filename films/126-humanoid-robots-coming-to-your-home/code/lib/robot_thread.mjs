// The thread between the person and the machine: thin, amber, it always connects two things. Cut off, it hangs.
import { clamp, form, halo, mix, mixHex, P, rgba, trace, unit } from '../../../../bausatz/index.mjs';
import { PERSON } from './look.mjs';

const POINTS = 56;

/**
 * Where the thread runs, for things that slide along it: threadAt(from, to, u, options) → { x, y, angle }, u = 0..1 from one end to the other, options as in thread().
 */
export function threadAt(from, to, u, options = {}) {
  const [a, b] = [u - 0.004, u + 0.004].map((at) => spot(from, to, at, options));
  const [x, y] = spot(from, to, u, options);
  return { x, y, angle: Math.atan2(b[1] - a[1], b[0] - a[0]) };
}

function spot([x0, y0], to, u, { slack = 0.12, sway = 0, t = 0, length = 300 }) {
  if (!to) { // loose: it hangs down from its only end and swings like a rope, the free end last
    const bend = (0.1 * Math.sin(1.5 * t - 1.6 * u) + 0.03 * Math.sin(3.7 * t - 4 * u)) * u ** 1.4 * (1 + sway / 30);
    return [x0 + length * (bend + 0.05 * Math.sin(5 * u) * u), y0 + length * u * (1 - 0.3 * bend * bend)];
  }
  const [dx, dy] = [to[0] - x0, to[1] - y0];
  const long = Math.hypot(dx, dy) || 1;
  const swing = sway * (Math.sin(Math.PI * u) * Math.sin(2.3 * t) + 0.45 * Math.sin(2 * Math.PI * u) * Math.sin(3.9 * t + 1));
  return [x0 + dx * u - (dy / long) * swing, y0 + dy * u + (dx / long) * swing + 4 * u * (1 - u) * slack * long];
}

/**
 * thread(ctx, from, to, options): from, to = [x, y]. to = null: it was cut off and hangs loose from `from`, `length` long.
 * slack = how deep it hangs, as a share of the distance (0 = pulled tight) · sway = pixels it swings by, with t
 * pulse = place 0..1 of a light that runs along it, or several [0.2, 0.7] · glow 0..1 = how much it shines, 0 = the light is out
 * grown 0..1 = so much of it is already there, seen from `from` · width in pixels
 */
export function thread(ctx, from, to, { pulse = null, glow = 1, grown = 1, width = 2.6, ...more } = {}) {
  if (grown <= 0) return;
  const thin = width * Math.max(1, 0.75 / unit());
  const piece = (a, b, count) => Array.from({ length: count + 1 }, (_, i) => spot(from, to, mix(a, b, i / count), more));
  const stroke = (line, wide, colour) => {
    ctx.strokeStyle = colour;
    ctx.lineWidth = wide;
    ctx.beginPath();
    trace(ctx, line, false);
    ctx.stroke();
  };
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const line = piece(0, grown, POINTS);
  if (glow > 0) for (const [wide, alpha] of [[9, 0.07], [5.5, 0.12], [3, 0.24]]) stroke(line, wide * thin, rgba(PERSON.base, alpha * glow));
  stroke(line, thin, mixHex(P.g4, PERSON.base, glow));
  if (glow > 0) stroke(line, 0.4 * thin, rgba(PERSON.lit, 0.75 * glow));
  for (const at of pulse === null ? [] : [pulse].flat()) {
    if (at <= 0 || at >= grown) continue;
    const there = clamp(at / 0.07) * clamp((grown - at) / 0.05); // it swells out of one end and sinks into the other, never on or off in a single frame
    const tail = piece(clamp(at - 0.09), at, 14);
    const [x, y] = tail.at(-1);
    halo(ctx, x, y, 26 * thin * mix(0.4, 1, there), PERSON.base, 0.85 * there, { grain: 0.5 });
    tail.slice(1).forEach((point, i) => stroke([tail[i], point], thin * mix(0.8, 2.6, i / 13), rgba(PERSON.lit, mix(0.1, 1, i / 13) * there)));
    form(ctx, (c) => c.arc(x, y, 2.1 * thin * there, 0, 7), PERSON.lit);
  }
  ctx.restore();
}
