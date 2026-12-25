// Snow, the fir wreath with its golden bow, and the gift tag.
import { art, blob, circlePts, form, mix, mixHex, orb, P, prng, rgba, scaled, sh, W, H } from '../../../../bausatz/index.mjs';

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

/** The wreath without its bow, radius 500 = to the tips of the needles */
const wreathPicture = () => art('fir wreath', 1080, 1080, (c) => {
  c.translate(540, 540);
  const random = prng(21);
  const light = -2.3; // the light comes from the upper left
  const layers = [[330, 470, 0, 520], [350, 455, 1, 460], [365, 440, 2, 420], [380, 430, 3, 260], [385, 425, 4, 90]];
  for (const [inner, outer, shade, count] of layers) {
    for (let i = 0; i < count; i++) {
      const angle = random() * 2 * Math.PI;
      const radius = mix(inner, outer, random());
      const facing = 0.5 + 0.5 * Math.cos(angle - light);
      if (shade > 2 && random() > facing * 1.2) continue;
      const outward = (radius - 400) / 70;
      const way = angle + Math.PI / 2 - outward * 0.95 + (random() - 0.5) * 0.8;
      const long = 46 + 34 * random();
      const [x, y] = [radius * Math.cos(angle), radius * Math.sin(angle)];
      const tip = [x + long * Math.cos(way), y + long * Math.sin(way)];
      const across = [6.5 * Math.cos(way + Math.PI / 2), 6.5 * Math.sin(way + Math.PI / 2)];
      c.fillStyle = mixHex(GREENS[shade], GREENS[Math.max(0, shade - 1)], 1 - facing);
      c.beginPath();
      c.moveTo(x + across[0], y + across[1]);
      c.lineTo(...tip);
      c.lineTo(x - across[0], y - across[1]);
      c.closePath();
      c.fill();
    }
  }
  const balls = [[0.35, P.g2, P.g4], [1.02, P.c2, P.c4], [2.3, P.g2, P.g4], [2.95, P.c1, P.c3], [3.65, P.g2, P.g4], [4.25, P.c2, P.c4], [4.9, P.g1, P.g3], [5.6, P.c1, P.c3]];
  balls.forEach(([angle, base, dark], i) => {
    const [x, y, r] = [(388 + 22 * (i % 2)) * Math.cos(angle), (388 + 22 * (i % 2)) * Math.sin(angle), 27 + 5 * (i % 3)];
    form(c, circlePts(x + 7, y + 9, r, 30), 'rgba(4,18,26,.5)');
    form(c, circlePts(x, y, r, 30), base, sh(x + r, y + r, x - r * 0.3, y - r * 0.2, dark, 0.9), orb(x - r * 0.35, y - r * 0.4, r * 0.7, '#ffffff', 0.9));
  });
}, 1.4);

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

/** Wreath, (x, y) = its middle, r = radius in px. squash = seen from the side · from, to = only this sector, in turns from the top clockwise */
export function wreath(ctx, x, y, r, { squash = 1, from = 0, to = 1, withBow = 1, sway = 0, snowy = 0 } = {}) {
  if (to <= from) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale((squash * r) / 500, r / 500);
  ctx.save();
  if (to - from < 1) {
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, 640, (from - 0.25) * 2 * Math.PI, (to - 0.25) * 2 * Math.PI);
    ctx.closePath();
    ctx.clip();
  }
  ctx.drawImage(wreathPicture(), -540, -540, 1080, 1080);
  if (snowy) {
    const random = prng(5);
    ctx.globalAlpha *= snowy;
    for (let i = 0; i < 46; i++) {
      const angle = -Math.PI * (0.08 + 0.84 * random());
      const radius = 402 + 44 * random();
      form(ctx, circlePts(radius * Math.cos(angle), radius * Math.sin(angle) - 16, 9 + 15 * random(), 14), P.cream);
    }
  }
  ctx.restore();
  if (withBow > 0) bow(ctx, 0, 408, 128 * withBow, { sway });
  ctx.restore();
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
