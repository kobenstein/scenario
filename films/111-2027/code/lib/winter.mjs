// Snow, the fir wreath with its golden bow, and the gift tag.
import { art, blob, circlePts, form, limb, mix, mixHex, orb, P, prng, rgba, scaled, sh, W, H } from '../../../../bausatz/index.mjs';

/** Falling snow over the whole frame. amount 0..1 = how much of it falls, wind = px per second to the side,
 *  gust = px that a gust has carried it on top of that (it has to grow with time, so give it the way, not the speed), seed = another sky */
export function snow(ctx, t, { amount = 1, wind = -26, gust = 0, seed = 1, count = 150, near = true, a = 0.9, top = -40, bottom = H + 40 } = {}) {
  const random = prng(700 + seed);
  const high = bottom - top;
  const whole = a * ctx.globalAlpha;
  ctx.save();
  for (let i = 0; i < count; i++) {
    const [x0, y0, size, phase] = [random() * (W + 300), random() * high, random() ** 2.4, random() * 7];
    if (i / count > amount) continue;
    const speed = 46 + 210 * size;
    const y = top + ((y0 + t * speed) % high);
    const x = (((x0 + (t * wind + gust) * (0.5 + 1.6 * size) + 24 * Math.sin(t * 0.9 + phase)) % (W + 300)) + W + 300) % (W + 300) - 150;
    const r = 1.6 + 6.4 * size;
    if (!near && size > 0.55) continue;
    ctx.globalAlpha = whole * (0.45 + 0.5 * size);
    ctx.fillStyle = size > 0.35 ? P.cream : P.c0;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, 7);
    ctx.fill();
  }
  ctx.restore();
}

const GREENS = ['#0f3f3d', '#17594a', '#23735a', '#3c9672', '#8fd3a4'];
/** Where the bow sits: on the needles at four o'clock, in units of the wreath (500 = its radius) */
export const KNOT = [373, 166];

/** One needle from (x, y): pointed at both ends, a little curved */
function needle(c, x, y, way, long, wide) {
  const [cos, sin] = [Math.cos(way), Math.sin(way)];
  const on = (along, across) => [x + along * cos - across * sin, y + along * sin + across * cos];
  c.moveTo(x, y);
  c.quadraticCurveTo(...on(long * 0.4, wide), ...on(long, 0));
  c.quadraticCurveTo(...on(long * 0.45, -wide * 0.7), x, y);
}
/** A fir twig: a bent stem with needles on both sides, all of them pointing forwards */
function twig(c, x, y, way, long, { bend = 0, colour, stem, size = 1 }, random) {
  const steps = Math.round(long / (6.4 * size));
  const place = (i) => {
    const share = i / steps;
    const turned = way + bend * share;
    return [x + long * share * Math.cos(way + bend * share * 0.5), y + long * share * Math.sin(way + bend * share * 0.5), turned, share];
  };
  form(c, limb([place(0), place(steps / 2), place(steps)].map(([px, py]) => [px, py]), [2.6 * size, 1.8 * size, 0.8]), stem);
  c.fillStyle = colour;
  c.beginPath();
  for (let i = 0; i <= steps; i++) {
    const [px, py, turned, share] = place(i);
    const reach = size * (44 - 20 * share ** 2) * (0.85 + 0.3 * random());
    for (const side of [-1, 1]) needle(c, px, py, turned + side * mix(0.82, 0.42, share) + 0.16 * (random() - 0.5), reach, 3.9 * size);
  }
  needle(c, ...place(steps).slice(0, 3), 22 * size, 2.8 * size);
  c.fill();
}

/** Where the snow lies: [angle in turns from the top clockwise, how far along, how high]. On the upper half it lies outside, on the lower one inside, never where it is steep. */
const SNOWED = [[-0.12, 0.075, 30], [-0.03, 0.1, 38], [0.075, 0.08, 32], [0.15, 0.045, 22], [0.448, 0.026, 19], [0.507, 0.062, 27], [0.563, 0.03, 18]];
/** A few round lumps in a row, all in one shape: lit from above, blue below */
function snowOn(c, [turn, wide, high], random) {
  const upper = Math.cos(turn * 2 * Math.PI) > 0;
  const count = Math.max(3, Math.round(wide / 0.009));
  const lumps = Array.from({ length: count }, (_, i) => {
    const share = i / (count - 1);
    const angle = (turn + wide * (share - 0.5) - 0.25) * 2 * Math.PI;
    const size = high * mix(0.66, 1, Math.sin(Math.PI * share)) * (0.78 + 0.44 * random());
    const radius = (upper ? 448 : 374) + (upper ? 0.3 : -0.3) * size;
    return { x: radius * Math.cos(angle), y: radius * Math.sin(angle), size, way: angle + Math.PI / 2 };
  });
  const top = Math.min(...lumps.map(({ y, size }) => y - size * 0.8));
  const low = Math.max(...lumps.map(({ y, size }) => y + size * 0.8));
  form(c, (q) => lumps.forEach(({ x, y, size, way }) => {
    q.moveTo(x + size * 1.08 * Math.cos(way), y + size * 1.08 * Math.sin(way));
    q.ellipse(x, y, size * 1.08, size * 0.84, way, 0, 7);
  }), '#eef3ff', sh(0, low + 2, 0, mix(low, top, 0.75), '#7f9be0', 0.85));
}

/** The wreath without its bow, 1080 units wide, radius 500 = to the tips of the needles. The machine inside it lights its inner needles, the night has left snow on it. */
export const wreathPicture = () => art('fir wreath', 1080, 1080, (c) => {
  c.translate(540, 540);
  const random = prng(21);
  const light = -2.3; // the moon stands at the upper left
  form(c, (q) => { // the dark inside of the wreath: no hole between the twigs
    q.arc(0, 0, 458, 0, 7);
    q.closePath();
    q.moveTo(362, 0);
    q.arc(0, 0, 362, 0, 2 * Math.PI, true);
    q.closePath();
  }, '#0a2c31');
  // every row lies on the one before it: outer twigs, inner twigs, then the back of the wreath, always lighter
  const rows = [
    { count: 34, radius: 440, way: 0.62, long: 118, shade: 0, size: 1.1 }, { count: 30, radius: 384, way: -0.62, long: 104, shade: 0, size: 1.05 },
    { count: 32, radius: 428, way: 0.5, long: 122, shade: 1, size: 1.05 }, { count: 28, radius: 392, way: -0.5, long: 106, shade: 1, size: 1 },
    { count: 30, radius: 418, way: 0.34, long: 126, shade: 2, size: 1 }, { count: 26, radius: 396, way: -0.3, long: 112, shade: 2, size: 0.95 },
    { count: 24, radius: 410, way: 0.1, long: 122, shade: 3, size: 0.92 },
  ];
  for (const { count, radius, way, long, shade, size } of rows) {
    for (let i = 0; i < count; i++) {
      const angle = ((i + 0.7 * random()) / count) * 2 * Math.PI;
      const facing = 0.5 + 0.5 * Math.cos(angle - light);
      const from = radius + 12 * (random() - 0.5);
      const colour = mixHex(GREENS[Math.max(0, shade - 1)], GREENS[Math.min(4, shade + (random() < 0.3 ? 1 : 0))], 0.25 + 0.75 * facing);
      twig(c, from * Math.cos(angle), from * Math.sin(angle), angle + Math.PI / 2 - way + 0.24 * (random() - 0.5), long * (0.85 + 0.3 * random()), { bend: 0.34, colour, stem: '#5a3a2a', size }, random);
    }
  }
  c.save(); // only on the needles, not on the air between them
  c.globalCompositeOperation = 'source-atop';
  orb(0, 0, 424, P.c1, 0.6, 0.55)(c);
  orb(0, 0, 372, P.c0, 0.7, 0.5)(c);
  c.restore();
  const balls = [[0.03, P.c2, P.c4], [1.02, P.c2, P.c4], [1.62, P.g2, P.g4], [2.3, P.c1, P.c3], [2.95, P.g2, P.g4], [3.65, P.c2, P.c4], [4.25, P.g2, P.g4], [4.9, P.c1, P.c3], [5.6, P.g1, P.g3]];
  balls.forEach(([angle, base, dark], i) => {
    const [x, y, r] = [(388 + 22 * (i % 2)) * Math.cos(angle), (388 + 22 * (i % 2)) * Math.sin(angle), 27 + 5 * (i % 3)];
    form(c, circlePts(x + 7, y + 9, r, 40), 'rgba(4,18,26,.5)');
    form(c, circlePts(x, y, r, 40), base, sh(x + r * Math.cos(angle), y + r * Math.sin(angle), x - r * 0.3 * Math.cos(angle), y - r * 0.3 * Math.sin(angle), dark, 0.9), orb(x - r * 0.35, y - r * 0.4, r * 0.7, '#ffffff', 0.9));
    if (i % 3 !== 1) { // a cap of snow on it
      form(c, (q) => blob(q, [[x - r * 0.86, y - r * 0.5], [x - r * 0.5, y - r * 1.12], [x + r * 0.12, y - r * 1.24], [x + r * 0.7, y - r * 0.98], [x + r * 0.92, y - r * 0.4], [x + r * 0.42, y - r * 0.66], [x + r * 0.02, y - r * 0.46], [x - r * 0.42, y - r * 0.7]]), '#eef3ff', sh(x, y - r * 0.3, x, y - r * 0.95, '#7f9be0', 0.75));
    }
  });
  for (const patch of SNOWED) snowOn(c, patch, random);
}, 2);

/** A satin bow, origin in its knot, 100 units = half its width */
export function bow(ctx, x, y, size, { sway = 0 } = {}) {
  scaled(ctx, x, y, size / 100, (c) => {
    for (const side of [-1, 1]) {
      form(c, (q) => blob(q, [[side * 6, 6], [side * (30 + sway * 5), 52], [side * (46 + sway * 12), 128, 1], [side * (30 + sway * 11), 112, 1], [side * (14 + sway * 10), 132, 1], [side * (6 + sway * 4), 58]]), P.g3,
        sh(side * 60, 90, side * 8, 40, P.g4, 0.7), sh(0, 0, side * 26, 90, P.g1, 0.55));
    }
    for (const side of [-1, 1]) {
      form(c, (q) => blob(q, [[0, -4], [side * 44, -48], [side * 92, -44], [side * 102, -4], [side * 88, 34], [side * 42, 30], [0, 6]]), P.g2,
        sh(side * 100, 40, side * 30, -8, P.g4, 0.65), sh(side * 20, -60, side * 60, 10, P.g0, 0.9));
      form(c, (q) => blob(q, [[side * 14, -4], [side * 44, -22], [side * 74, -20], [side * 78, -2], [side * 62, 12], [side * 40, 10]]), P.g4, sh(side * 82, -10, side * 36, 0, P.g5, 0.8));
    }
    form(c, (q) => blob(q, [[-17, -16], [0, -21], [17, -16], [20, 0], [17, 17], [0, 21], [-17, 17], [-20, 0]]), P.g2, sh(20, 18, -8, -8, P.g4, 0.8), sh(-14, -20, 4, 6, P.g0, 0.9));
  });
}

/** Wreath, (x, y) = its middle, r = radius in px. from, to = only this sector, in turns from the top clockwise */
export function wreath(ctx, x, y, r, { from = 0, to = 1, withBow = 1, sway = 0 } = {}) {
  if (to <= from) return;
  scaled(ctx, x, y, r / 500, (c) => {
    c.save();
    if (to - from < 1) needleEnds(c, from, to);
    c.drawImage(wreathPicture(), -540, -540, 1080, 1080);
    c.restore();
    if (withBow > 0) bow(c, ...KNOT, 118 * withBow, { sway });
  });
}

/** Clips to a part of the wreath, in turns from the top clockwise. Its two ends are needles, not a cut. */
function needleEnds(c, from, to) {
  const random = prng(5);
  const end = (turn, side) => Array.from({ length: 52 }, (_, i) => {
    const radius = 300 + i * 5;
    const angle = (turn - 0.25) * 2 * Math.PI + (i % 2 ? (side * (14 + 52 * random())) / radius : 0);
    return [radius * Math.cos(angle), radius * Math.sin(angle)];
  });
  c.beginPath();
  for (const [x, y] of end(from, -1)) c.lineTo(x, y);
  c.arc(0, 0, 800, (from - 0.25) * 2 * Math.PI, (to - 0.25) * 2 * Math.PI);
  for (const [x, y] of end(to, 1).reverse()) c.lineTo(x, y);
  c.arc(0, 0, 290, (to - 0.25) * 2 * Math.PI, (from - 0.25) * 2 * Math.PI, true);
  c.closePath();
  c.clip();
}

/** The gift tag. (x, y) = the hole at its top, size = its width in px, swing = rotation */
export function giftTag(ctx, x, y, size, swing, write) {
  scaled(ctx, x, y, size / 300, (c) => {
    c.save();
    c.translate(8, 10);
    form(c, (q) => blob(q, [[-34, -18, 1], [34, -18, 1], [150, 34, 1], [150, 184, 1], [-150, 184, 1], [-150, 34, 1]]), 'rgba(4,12,32,.45)');
    c.restore();
    form(c, (q) => blob(q, [[-34, -18, 1], [34, -18, 1], [150, 34, 1], [150, 184, 1], [-150, 184, 1], [-150, 34, 1]]), P.cream, sh(160, 190, -60, 30, '#b7a9cf', 0.75), sh(-150, -10, 40, 90, '#ffffff', 0.8));
    c.strokeStyle = P.g3;
    c.lineWidth = 4;
    c.strokeRect(-136, 50, 272, 120);
    form(c, circlePts(0, 8, 13, 24), P.g3);
    form(c, circlePts(0, 8, 7, 20), '#12305a');
    write(c);
  }, swing);
}
