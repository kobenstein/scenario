// The star of the film: 29 golden lights on the edges of a five-pointed star. The thirtieth belongs in the middle, and until S.09 it is missing.
//   star(ctx, x, y, r, { t, gap: [140, 104] })         its middle at (x, y), r px to a tip. All lines run inwards and stop at the edge of the gap (half width, half height)
//   star(ctx, x, y, r, { t, on: (i) => 0..1 })         brightness of every single light, i = 0 to 28 clockwise from the top. middle: 0..1 = the thirtieth
//   star(ctx, x, y, r, { t, run: u })                  a glint runs along every line towards the middle and goes out at the gap, u = 0 to 1
//   starPts(x, y, r)                                   the 29 places as { x, y, size }, for lamps, windows, people, slabs that become the star
import { circlePts, clamp, form, halo, lin, memo, mix, osc, rgba, s2, trace } from '../../../../bausatz/index.mjs';
import { GOLD } from './look.mjs';

export const LIGHTS = 29;
const FAT = 0.47; // radius of the inner corners

/** The ten corners, tip and notch in turn, clockwise from the top, r = 1 */
const corner = (k) => {
  const angle = -Math.PI / 2 + (k * Math.PI) / 5;
  const r = k % 2 ? FAT : 1;
  return [r * Math.cos(angle), r * Math.sin(angle)];
};
/** Ten lights on the corners, two on every edge. Only the edge at the lower left has one, so there are 29. */
const PLACES = Array.from({ length: 10 }, (_, k) => k).flatMap((k) => {
  const [from, to] = [corner(k), corner(k + 1)];
  const between = k === 5 ? [0.5] : k % 2 ? [0.35, 0.66] : [0.34, 0.65];
  return [{ at: from, size: k % 2 ? 0.72 : 1 }, ...between.map((share, i) => ({ at: [mix(from[0], to[0], share), mix(from[1], to[1], share)], size: [0.44, 0.52, 0.4][(k + 2 * i) % 3] }))];
});

export const starPts = (x, y, r) => PLACES.map(({ at, size }) => ({ x: x + at[0] * r, y: y + at[1] * r, size }));

/** A light as a drawing: four long thin rays, r = 1 */
const RAYS = memo('star rays', () => Array.from({ length: 16 }, (_, i) => {
  const angle = (i / 16) * 2 * Math.PI;
  const r = i % 4 === 0 ? 1 : i % 2 === 0 ? 0.17 : 0.13;
  return [r * Math.cos(angle), r * Math.sin(angle)];
}));

/**
 * t       time, for the twinkling
 * on      0..1 for all, or (i) => 0..1 for every light, up to 2.5 while it flares up. A light that is off stays as a small blue point
 * middle  0..1 the thirtieth light · gap = [half width, half height] of what stands in its place, px
 * lines   0..1 how strong the fine lines are · run = 0..1 a glint on its way inwards, at .64 its head is at the gap · bold = how thick the glint is
 * power   0..1 the shine round the lights · size = size of the lights in relation to the star
 */
export function star(ctx, x, y, r, { t = 0, on = 1, middle = 0, gap = null, lines = 1, run = 0, bold = 1, power = 1, size = 1 } = {}) {
  const bright = typeof on === 'function' ? on : () => on;
  const places = starPts(x, y, r);
  const every = places.map((_, i) => Math.max(0, bright(i)));
  const lit = every.reduce((sum, value) => sum + clamp(value), 0) / LIGHTS;
  const w = Math.max(1, r * 0.0042);

  // ── lines ──
  const [gx, gy] = gap ?? [r * 0.05, r * 0.05];
  const spokes = Array.from({ length: 10 }, (_, k) => {
    const [cx, cy] = corner(k);
    const edge = 1 / Math.hypot((cx * r) / gx, (cy * r) / gy); // share of the way at which the gap begins
    return { from: [x + cx * r, y + cy * r], to: [x + cx * r * edge * 1.02, y + cy * r * edge * 1.02], tip: k % 2 === 0 };
  });
  ctx.save();
  ctx.lineCap = 'round';
  const stroke = (points, width, colour, close = false) => {
    ctx.lineWidth = width;
    ctx.strokeStyle = colour;
    ctx.beginPath();
    trace(ctx, points, close);
    ctx.stroke();
  };
  const outline = Array.from({ length: 10 }, (_, k) => [x + corner(k)[0] * r, y + corner(k)[1] * r]);
  const tone = mix(0.25, 1, lit) * lines;
  stroke(outline, w * 5, rgba(GOLD.base, 0.07 * tone), true);
  stroke(outline, w, rgba(GOLD.light, 0.62 * tone), true);
  for (const { from, to, tip } of spokes) {
    stroke([from, to], w * 0.85, rgba(GOLD.light, (tip ? 0.34 : 0.5) * tone));
    if (run > 0 && run < 1) {
      const head = s2(run) * 1.4;
      const [a, b] = [clamp(head - 0.4), clamp(head)];
      const point = (u) => [mix(from[0], to[0], u), mix(from[1], to[1], u)];
      const fade = s2(lin(0, 0.12, run)) * (1 - s2(lin(0.86, 1, run)));
      if (b > a) {
        stroke([point(a), point(b)], w * 4 * bold, rgba(GOLD.base, 0.28 * fade * lit));
        stroke([point(mix(a, b, 0.4)), point(b)], w * 1.7 * bold, rgba(GOLD.core, 0.9 * fade * lit));
      }
    }
  }
  ctx.restore();

  // ── lights ──
  places.forEach((place, i) => light(ctx, place.x, place.y, r * 0.085 * size * place.size * Math.max(1, every[i]), clamp(every[i]) * (1 + osc(t, 0.16, i * 2.4, 2.2)), power, osc(t, 0.09, i, 0.9)));
  if (middle > 0) light(ctx, x, y, r * 0.24 * size, middle * (1 + osc(t, 0.06, 7, 2)), power, 0);
}

/** One light: shine, rays, white core. r = length of its rays */
export function light(ctx, x, y, r, on = 1, power = 1, lean = 0) {
  if (on < 0.98) form(ctx, circlePts(x, y, Math.max(1.4, r * 0.13), 14), rgba('#5a72c4', 0.8 * (1 - clamp(on))));
  if (on <= 0.01) return;
  halo(ctx, x, y, r * 2.5, GOLD.base, 0.62 * clamp(on) * power, { grain: 0.3 });
  halo(ctx, x, y, r * 0.95, GOLD.light, 0.9 * clamp(on) * power, { grain: 0 });
  const reach = r * mix(0.3, 1, clamp(on)) * (0.9 + 0.1 * on);
  const [cos, sin] = [Math.cos(lean), Math.sin(lean)];
  form(ctx, RAYS.map(([px, py]) => [x + (px * cos - py * sin) * reach, y + (px * sin + py * cos) * reach]), rgba(GOLD.core, clamp(on * 1.2)));
  form(ctx, circlePts(x, y, r * 0.2 * clamp(on), 18), '#ffffff');
}
