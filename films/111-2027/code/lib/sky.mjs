// The night in which the whole film begins: stars, the first light along the horizon, and a sea of clouds below the planes.
import { art, clamp, form, H, memo, mix, orb, P, plate, prng, rgba, sh, W } from '../../../../bausatz/index.mjs';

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

// [height of the bank on its page, colour, light on its crowns, shade below, how many crowns, their size]
const BANKS = [
  { tone: '#7a5aa8', lit: '#ffb98c', shade: '#4a3d94', count: 46, size: 34 },
  { tone: '#5f55b0', lit: '#f0a3a0', shade: '#38358c', count: 34, size: 58 },
  { tone: '#4a4cae', lit: '#b79be0', shade: '#262d84', count: 24, size: 96 },
  { tone: '#353d9c', lit: '#8a90ea', shade: '#161c62', count: 15, size: 168 },
];
const LONG = 3200; // px, one bank is a strip that repeats
/** One bank of clouds as a strip: round crowns in groups, lit from behind along their upper edge */
const bank = (n) => art(`cloud bank ${n}`, LONG, 700, (c) => {
  const { tone, lit, shade, count, size } = BANKS[n];
  const random = prng(480 + n);
  const crowns = Array.from({ length: count }, (_, i) => {
    const x = ((i + 0.7 * random()) / count) * LONG;
    const hill = 0.5 + 0.5 * Math.sin((x / LONG) * 2 * Math.PI * 3 + n * 1.9) * Math.sin((x / LONG) * 2 * Math.PI * 5 + n);
    return { x, r: size * (0.6 + 0.8 * random()) * (0.65 + 0.6 * hill), y: 230 - size * 0.9 * hill };
  });
  const all = crowns.flatMap((crown) => [crown, { ...crown, x: crown.x + LONG }, { ...crown, x: crown.x - LONG }]).filter(({ x, r }) => x > -r - 20 && x < LONG + r + 20);
  const under = (q) => { for (const { x, y, r } of all) { q.moveTo(x + r, y); q.arc(x, y, r, 0, 7); q.rect(x - r, y, 2 * r, 700 - y); } };
  form(c, under, tone, sh(0, 700, 0, 260, shade, 0.95));
  for (const { x, y, r } of all) form(c, (q) => q.arc(x, y, r, 0, 7), null, orb(x, y - r * 0.72, r * 0.95, lit, 0.7));
  form(c, under, null, sh(0, 470, 0, 215, tone, 0.9), sh(0, 700, 0, 330, shade, 0.9));
}, 1);

/** A sea of clouds up to the horizon. line = height of the horizon (from dusk), high = how far we fly above it, 0..1, f = focal length of the camera */
export function cloudSea(ctx, see, t, line, { high = 0.5, speed = 1, a = 1 } = {}) {
  if (line > H + 700 || a <= 0) return;
  const zoom = see.f / 1400;
  ctx.save();
  ctx.globalAlpha *= a;
  BANKS.forEach((_, n) => {
    const drop = [4, 26, 96, 265][n] * mix(0.6, 1.5, high);
    const turn = see.yaw * 1400 + t * speed * [5, 12, 30, 78][n];
    const x = -(((turn % LONG) + LONG) % LONG);
    const y = line + (drop - 150) * zoom;
    for (let i = 0; i < 3; i++) if (x * zoom + i * LONG * zoom < W + 60) ctx.drawImage(bank(n), (x + i * LONG) * zoom - 60, y, LONG * zoom + 1, 700 * zoom);
  });
  ctx.restore();
}
