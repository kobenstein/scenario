// The line: how the machine looks in film 110. A thin line of cyan light that wanders over things and lights them a little. No eyes, no rings, no body.
//   line(ctx, [[200, 300], [900, 300]], { t })                       straight
//   line(ctx, bow([200, 300], [900, 300], 80), { t })                sagging, on its way down, leaning
//   line(ctx, letters, { t, from: 0, to: write })                    any path as an array of points: it writes itself while `to` runs from 0 to 1
//   lit(ctx, [200, 300], [900, 300], { reach: 240, behind: 1 })      its light on the thing below. Draw it first, inside the clip of that thing
// It wanders, stops, and only then something turns gold. Always in this order, and the gold lies behind it, never ahead.
import { canvas, clamp, freeze, lin, memo, mix, mixHex, prng } from '../../../../bausatz/index.mjs';
import { LINE } from './look.mjs';

/** Points on a curve from a to b that hangs `sag` px to its right-hand side (negative: to the left) */
export const bow = (a, b, sag, count = 40) => {
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const side = [-(b[1] - a[1]) / length, (b[0] - a[0]) / length];
  return Array.from({ length: count + 1 }, (_, i) => {
    const u = i / count;
    const deep = 4 * u * (1 - u) * sag;
    return [mix(a[0], b[0], u) + side[0] * deep, mix(a[1], b[1], u) + side[1] * deep];
  });
};

/** The part of a path between two shares of its length */
export function part(points, from, to) {
  const steps = points.slice(1).map(([x, y], i) => Math.hypot(x - points[i][0], y - points[i][1]));
  const length = steps.reduce((sum, step) => sum + step, 0);
  const [start, end] = [clamp(from) * length, clamp(to) * length];
  const cut = [];
  let walked = 0;
  steps.forEach((step, i) => {
    const [a, b] = [points[i], points[i + 1]];
    const on = (distance) => [mix(a[0], b[0], distance / step), mix(a[1], b[1], distance / step)];
    if (step && walked + step >= start && walked <= end) {
      if (!cut.length) cut.push(on(Math.max(0, start - walked)));
      cut.push(on(Math.min(step, end - walked)));
    }
    walked += step;
  });
  return cut;
}

/** The shine is many faint strokes inside each other, from the outermost to the line itself (share 0 → 1). Single steps cannot be seen. */
const STROKES = Array.from({ length: 18 }, (_, i) => {
  const share = i / 17;
  return { share, colour: mixHex(LINE.deep, LINE.base, share ** 0.8), strength: mix(0.018, 0.17, share ** 2.2) };
});
const lengthOf = (points) => points.slice(1).reduce((sum, [x, y], i) => sum + Math.hypot(x - points[i][0], y - points[i][1]), 0);

/**
 * points  its path, two or more [x, y]
 * w       thickness of the core in px, 2 to 8
 * a       0..1 how much of it is there · glow 0..1 the shine around it
 * from, to  0..1 the part of the path that is drawn, for a line that writes or grows
 * alive   0..1 a brighter stretch runs along it as if it were reading. 0 = it has stopped
 * shiver  px it trembles
 */
export function line(ctx, points, { t = 0, w = 4, a = 1, glow = 1, from = 0, to = 1, alive = 1, shiver = 0 } = {}) {
  if (a <= 0 || to <= from) return;
  const cut = from > 0 || to < 1 ? part(points, from, to) : points;
  const length = lengthOf(cut);
  if (length < 1) return;
  const path = shiver ? part(cut, 0, 1).map(([x, y], i) => [x + shiver * Math.sin(t * 47 + i * 2.1), y + shiver * Math.sin(t * 53 + i * 1.7)]) : cut;
  const stroke = (piece, width, colour) => {
    ctx.lineWidth = width;
    ctx.strokeStyle = colour;
    ctx.beginPath();
    piece.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.stroke();
  };
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const alpha = ctx.globalAlpha * glow;
  for (const { share, colour, strength } of STROKES) {
    const wide = (60 + 9 * w) ** (1 - share) * (1.5 * w) ** share;
    const short = Math.min(0.46, (0.4 * wide) / length); // a little shorter than the line: the shine closes round its ends
    ctx.globalAlpha = alpha * strength;
    stroke(part(path, short, 1 - short), wide, colour);
  }
  ctx.restore();

  stroke(path, w, LINE.light);
  // the core: white hot where it reads, thinner than the line, so that its edge stays cyan
  const tip = Math.min(0.3, (3 * w) / length);
  const run = 0.5 + 0.42 * Math.sin(t * 2.3);
  for (const [start, end, width, strength] of [[tip, 1 - tip, 0.55, mix(0.95, 0.5, alive)], [run - 0.16, run + 0.16, 0.7, 0.45 * alive], [run - 0.08, run + 0.08, 0.85, 0.6 * alive]]) {
    if (strength <= 0) continue;
    ctx.save();
    ctx.globalAlpha *= strength;
    stroke(part(path, Math.max(tip, start), Math.min(1 - tip, end)), w * width, LINE.core);
    ctx.restore();
  }
  ctx.restore();
}

/** Cyan light that falls off from left to right and breaks up into stipple, 256 × 512 */
const beam = () => memo('light of the line', () => {
  const [picture, ctx] = canvas(256, 512);
  const image = ctx.createImageData(256, 512);
  const random = prng(230);
  for (let y = 0, i = 0; y < 512; y++) {
    for (let x = 0; x < 256; x++, i += 4) {
      const near = 1 - x / 255;
      const end = Math.min(y, 511 - y) / 511;
      const density = near ** 1.7 * clamp(0.35 + 26 * end);
      image.data.set([0x5a, 0xd6, 0xf4, 255 * clamp(density * 0.55 + (random() < density * 0.9 ? density * 0.45 : 0))], i);
    }
  }
  ctx.putImageData(image, 0, 0);
  return freeze(picture);
});

/**
 * The light of a straight line on whatever lies below it, on both sides. Clip to that thing before, then draw the line on top.
 * reach   px it shines · a 0..1 how strong
 * behind  −1..1: where it comes from. 1 = the side on the right hand of a → b was just read and stays lit longer, −1 = the left hand, 0 = the line stands still
 */
export function lit(ctx, a, b, { reach = 220, strength = 0.7, behind = 0 } = {}) {
  if (strength <= 0) return;
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.translate(...a);
  ctx.rotate(Math.atan2(b[1] - a[1], b[0] - a[0]));
  for (const side of [1, -1]) {
    const far = reach * mix(0.55, 1.5, lin(-1, 1, side * behind));
    ctx.save();
    ctx.globalAlpha *= strength * mix(0.6, 1, lin(-1, 1, side * behind));
    ctx.rotate(side * Math.PI / 2);
    ctx.drawImage(beam(), 0, side > 0 ? -length : 0, far, length);
    ctx.restore();
  }
  ctx.restore();
}
