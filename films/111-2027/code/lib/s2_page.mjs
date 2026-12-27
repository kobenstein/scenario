// The sheet of paper that nobody signs. It sails down on the meadow (2.34), lands on a lectern (2.35), lies on a desk in a pile (2.38), hangs over a ring of light (2.39) and at last lies before you (2.40).
import { art, clamp, form, limb, mix, rgba, sh, trace } from '../../../../bausatz/index.mjs';

export const PAGE = { w: 420, h: 560 }; // the units of the picture below
/** The printed page: a title, a few lines, two boxes, and at its foot an empty line with a cross in front of it. seed = which lines are how long */
export const pagePicture = (seed = 0) => art(`printed page ${seed}`, PAGE.w, PAGE.h, (c) => {
  form(c, (q) => q.rect(0, 0, PAGE.w, PAGE.h), '#fbf4e4', sh(0, PAGE.h, 0, 0.5 * PAGE.h, '#e3d5d6', 0.7), sh(PAGE.w, 0, 0.4 * PAGE.w, 0.3 * PAGE.h, '#ffffff', 0.7));
  const bar = (x, y, wide, high, tone) => form(c, (q) => q.roundRect(x, y, wide, high, high / 2), tone);
  bar(42, 46, 206 + 30 * (seed % 2), 19, '#3f3a86');
  bar(42, 78, 128, 9, '#9a93c4');
  form(c, (q) => { q.rect(316, 40, 62, 62); q.rect(374, 44, -54, 54); }, '#9a93c4'); // an empty box for a stamp
  const lengths = [328, 300, 322, 268, 316, 330, 214];
  lengths.forEach((long, i) => bar(42, 128 + 25 * i, long - ((17 * (seed + i * 3)) % 40), 8.5, '#8b84ba'));
  for (const [y, long] of [[326, 210], [358, 176]]) {
    form(c, (q) => { q.rect(42, y, 20, 20); q.rect(59, y + 3, -14, 14); }, '#5d56a0');
    bar(76, y + 6, long, 8.5, '#8b84ba');
  }
  form(c, limb([[150, 484], [378, 484]], [1.9, 1.9], 4), '#2a2470'); // here somebody has to sign
  form(c, limb([[112, 462], [134, 484]], [2.6, 2.6], 4), '#2a2470');
  form(c, limb([[134, 462], [112, 484]], [2.6, 2.6], 4), '#2a2470');
  bar(150, 498, 96, 7, '#a9a2cf');
}, 2);

/** The outline of the page, also for its shadow. steps = into how many parts its long sides are cut */
export const pageOutline = (point, steps = 10) => [...Array.from({ length: steps + 1 }, (_, i) => point(0, i / steps)), ...Array.from({ length: steps + 1 }, (_, i) => point(1, 1 - i / steps))];

/**
 * Lays the page on any surface: point(u, v) → [x, y] on the screen, u 0..1 across, v 0..1 from the top to the foot. It may bend from the top to the foot.
 * light(v) −1 … 1 = darker or brighter there, it runs softly from one to the next · steps = into how many strips it is cut
 */
export function pageOn(ctx, point, { seed = 0, light = null, steps = 30, a = 1 } = {}) {
  const picture = pagePicture(seed);
  const high = PAGE.h / steps;
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.beginPath();
  trace(ctx, pageOutline(point, steps));
  ctx.fillStyle = '#f7eedf';
  ctx.fill();
  ctx.clip(); // the strips are a little too wide, their steps end at the edge of the page
  for (let i = 0; i < steps; i++) {
    const [v0, v1] = [i / steps, (i + 1) / steps];
    const [left, right, top, foot] = [point(0, (v0 + v1) / 2), point(1, (v0 + v1) / 2), point(0.5, v0), point(0.5, v1)];
    const [ax, ay] = [((right[0] - left[0]) / PAGE.w) * 1.012, ((right[1] - left[1]) / PAGE.w) * 1.012];
    const [bx, by] = [(foot[0] - top[0]) / high, (foot[1] - top[1]) / high];
    const more = i < steps - 1 ? 1.2 : 0; // they overlap, so that no seam can be seen
    ctx.save();
    ctx.transform(ax, ay, bx, by, top[0] - (ax * PAGE.w) / 2, top[1] - (ay * PAGE.w) / 2);
    ctx.drawImage(picture, 0, 2 * i * high, 2 * PAGE.w, 2 * (high + more), 0, 0, PAGE.w, high + more);
    ctx.restore();
  }
  if (light) {
    const [[x0, y0], [x1, y1]] = [point(0.5, 0), point(0.5, 1)];
    const long = Math.max(1, (x1 - x0) ** 2 + (y1 - y0) ** 2);
    const shade = ctx.createLinearGradient(x0, y0, x1, y1);
    let last = 0;
    for (let i = 0; i <= 12; i++) {
      const [x, y] = point(0.5, i / 12);
      last = clamp(((x - x0) * (x1 - x0) + (y - y0) * (y1 - y0)) / long, last, 1);
      const value = light(i / 12);
      shade.addColorStop(last, rgba(value > 0 ? '#ffffff' : '#4d4390', Math.min(1, Math.abs(value))));
    }
    ctx.fillStyle = shade;
    ctx.beginPath();
    trace(ctx, pageOutline(point, steps));
    ctx.fill();
  }
  ctx.restore();
}

/**
 * The page in the air: x, y = its middle on the screen, wide = px, spin = turned on the screen, tilt = tipped backwards, roll = turned about its long side, bend −1 … 1 = how much it is curved (radians)
 * Returns point(u, v) for pageOn
 */
export function pageInTheAir({ x, y, wide, spin = 0, tilt = 0, roll = 0, bend = 0 }) {
  const [cs, ss, ct, st, cr, sr] = [Math.cos(spin), Math.sin(spin), Math.cos(tilt), Math.sin(tilt), Math.cos(roll), Math.sin(roll)];
  const high = (wide * PAGE.h) / PAGE.w;
  return (u, v) => {
    const px = (u - 0.5) * wide;
    const py = (v - 0.5) * high;
    const pz = bend * 0.16 * high * (1 - (2 * v - 1) ** 2);
    const [ax, az] = [px * cr + pz * sr, -px * sr + pz * cr];
    const [by, bz] = [py * ct - az * st, py * st + az * ct];
    const near = 1 / (1 + clamp(bz / (2.6 * wide), -0.6, 2));
    return [x + (ax * cs - by * ss) * near, y + (ax * ss + by * cs) * near];
  };
}
/** Something between two surfaces, for a page that lands: share 0 = the first, 1 = the second */
export const between = (one, two, share) => (u, v) => { const [a, b] = [one(u, v), two(u, v)]; return [mix(a[0], b[0], share), mix(a[1], b[1], share)]; };
