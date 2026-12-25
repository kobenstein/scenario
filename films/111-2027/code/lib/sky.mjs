// The night in which the whole film begins: stars, the first light along the horizon, and a sea of clouds below the planes.
import { art, clamp, form, H, memo, mix, orb, P, plate, prng, rgba, sh, trace, W } from '../../../../bausatz/index.mjs';

const HIGH = 2300;
/** Night above, and the first light along the horizon. Its lower edge is the horizon. */
const beforeSunrise = () => memo('sky before sunrise', () => plate(2120, HIGH, (x, y) => {
  const up = (HIGH - y) / 1000; // 0 = horizon
  const side = Math.abs(x - 1060) / 1500;
  return clamp(1 - (up * (1.12 + 0.9 * side)) ** 0.62);
}, [[0, '#070a26'], [0.22, '#0d1445'], [0.42, '#1f2b78'], [0.62, '#5c4a9c'], [0.8, '#c2708c'], [0.92, '#ffab6e'], [1, '#ffd58e']], { grain: 0.3, seed: 41 }));

/** Stars far away, in all directions above the horizon */
const stars = () => memo('stars over the house', () => {
  const random = prng(42);
  return Array.from({ length: 420 }, () => {
    const [round, height, size] = [random() * 2 * Math.PI, Math.asin(0.12 + 0.88 * random()), random() ** 3];
    return { to: [9000 * Math.cos(height) * Math.sin(round), 9000 * Math.sin(height), 9000 * Math.cos(height) * Math.cos(round)], size, phase: random() * 7, low: height < 0.35 };
  });
});

/** Sky and stars for any camera. Returns the height of the horizon on the screen, H + 1500 if it lies far below the picture. */
export function dusk(ctx, see, t) {
  const horizon = see([1e5 * Math.sin(see.yaw), 16, 1e5 * Math.cos(see.yaw)]);
  const line = horizon[3] > 1 ? Math.min(horizon[1], H + 1500) : H + 1500;
  ctx.fillStyle = '#070a26';
  ctx.fillRect(-60, -60, W + 120, H + 120);
  ctx.drawImage(beforeSunrise(), -100, line - HIGH + 30);
  if (line < H + 30) form(ctx, (c) => c.rect(-60, line + 28, W + 120, H + 60 - line), '#ffcf8a', sh(0, line + 380, 0, line + 40, '#7a4a96', 0.95)); // between the clouds the light goes on below the horizon
  for (const { to, size, phase, low } of stars()) {
    const [x, y, , deep] = see(to);
    if (deep < 1 || x < -10 || x > W + 10 || y < -10 || y > H + 10) continue;
    const shine = (low ? 0.35 : 0.8) * (0.55 + 0.45 * Math.sin(t * (1.2 + size) + phase));
    ctx.fillStyle = rgba(P.c0, Math.round(shine * 20) / 20);
    ctx.beginPath();
    ctx.arc(x, y, 1.2 + 2.6 * size, 0, 7);
    ctx.fill();
  }
  return line;
}

// drop = how far below the horizon its clouds stand (px), lit = the light along their upper edges, count and size of the clouds, speed in px per second
const BANKS = [
  { drop: 14, tone: '#8a62ac', lit: '#ffc08e', shade: '#5b479c', count: 34, size: 27, speed: 5 },
  { drop: 58, tone: '#6a58b2', lit: '#ffab98', shade: '#413a94', count: 19, size: 50, speed: 12 },
  { drop: 160, tone: '#5052b2', lit: '#d3a4d4', shade: '#2c328c', count: 11, size: 98, speed: 30 },
  { drop: 400, tone: '#3a43a6', lit: '#9a9cf0', shade: '#1b2270', count: 6, size: 205, speed: 78 },
];
const LONG = 3200; // px, one bank is a strip that repeats
const PAGE = { high: 1200, foot: 460 }; // and on it the clouds stand at this height
/** One bank of clouds as a strip. Every cloud is one heap of round crowns with one edge of light, because the light comes from behind it. */
const bank = (n) => art(`cloud bank ${n}`, LONG, PAGE.high, (c) => {
  const { tone, lit, shade, count, size } = BANKS[n];
  const random = prng(480 + n);
  const heaps = Array.from({ length: count }, (_, i) => {
    const middle = ((i + 0.7 * random()) / count) * LONG;
    const [tall, wide, foot] = [0.5 + 0.9 * random(), 1.7 + 0.9 * random(), PAGE.foot + size * 0.9 * random()];
    const crowns = Array.from({ length: 7 }, (_, j) => {
      const out = (j - 3) / 3 + 0.12 * (random() - 0.5);
      return [middle + out * wide * size, foot - size * tall * Math.max(0, 1 - out * out) + 0.2 * size * random(), size * (0.98 - 0.42 * Math.abs(out)) * (0.75 + 0.4 * random())];
    });
    return { crowns, foot, middle, half: wide * size, top: Math.min(...crowns.map(([, y, r]) => y - r)) };
  }).sort((one, other) => one.foot - other.foot);
  for (const { crowns, foot, middle, half, top } of heaps) {
    for (const shift of [-LONG, 0, LONG]) {
      if (middle + shift < -2 * half || middle + shift > LONG + 2 * half) continue;
      const heap = (dx, dy) => (q) => {
        for (const [x, y, r] of crowns) { q.moveTo(x + shift + dx + r, y + dy); q.arc(x + shift + dx, y + dy, r, 0, 7); }
        q.rect(middle + shift + dx - 1.15 * half, foot + dy, 2.3 * half, PAGE.high - foot);
        trace(q, [[crowns[0][0], PAGE.high], ...crowns, [crowns[6][0], PAGE.high]].map(([x, y]) => [x + shift + dx, y + dy])); // no holes between the crowns
      };
      form(c, heap(0, 0), lit, (q) => form(q, heap(0.03 * size, Math.min(0.1 * size, 11)), tone,
        sh(0, top, 0, top + 1.5 * size, lit, 0.62), sh(0, foot + 1.9 * size, 0, foot - 0.5 * size, shade, 1)));
    }
  }
}, 1);

/** A sea of clouds up to the horizon. line = height of the horizon (from dusk), high = how far we fly above it, 0..1, f = focal length of the camera */
export function cloudSea(ctx, see, t, line, { high = 0.5, speed = 1, a = 1 } = {}) {
  if (line > H + 700 || a <= 0) return;
  const zoom = see.f / 1400;
  ctx.save();
  ctx.globalAlpha *= a;
  BANKS.forEach((own, n) => {
    const turn = see.yaw * 1400 + t * speed * own.speed;
    const x = -(((turn % LONG) + LONG) % LONG);
    const y = line + (own.drop * mix(0.6, 1.5, high) - PAGE.foot) * zoom;
    for (let i = 0; i < 3; i++) if (x * zoom + i * LONG * zoom < W + 60) ctx.drawImage(bank(n), (x + i * LONG) * zoom - 60, y, LONG * zoom + 1, PAGE.high * zoom);
    if (y + PAGE.high * zoom < H + 60) form(ctx, (c) => c.rect(-60, y + PAGE.high * zoom - 1, W + 120, H), own.shade);
  });
  ctx.restore();
}
