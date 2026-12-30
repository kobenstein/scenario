// The candle clock: a thick candle beside a band of ages. The flame stands at the age, it burns down or the wax climbs back up on the very same path.
import { blob, clamp, form, halo, limb, mix, mixHex, P, prng, s2, scaled, type } from '../../../../../bausatz/index.mjs';
import { body, fade, rim } from './grain.mjs';

const WAX = '#e9c98c';
const WAX_LIT = '#fff3cf';
const WAX_DARK = '#4a3350';
const GLOW = '#d08a2c';
const smooth = (points) => (ctx) => blob(ctx, points);
const open = (points) => (ctx) => blob(ctx, points, { close: false });

/**
 * flame(ctx, x, y, h, options): a candle flame, (x, y) = where the wick leaves the wax, h = px from there to its tip.
 * t makes it flicker · lit 0 = out … 1 · lean = px the tip leans to the side · glow = radius of the light around it in flame heights, 0 = none · smoke 0..1 = a thread of smoke above it, suck 0..1 = the smoke runs back down into the wick · wick = false for a flame that floats
 */
export function flame(ctx, x, y, h, { t = 0, lit = 1, lean = 0, glow = 3, smoke = 0, suck = 0, wick = true } = {}) {
  const on = clamp(lit);
  const flicker = Math.sin(t * 9.1) * 0.5 + Math.sin(t * 5.3 + 1) * 0.5;
  if (glow > 0 && on > 0) {
    halo(ctx, x, y - h * 0.5, h * glow, GLOW, (0.5 + 0.03 * flicker) * on, { grain: 0.4 });
    halo(ctx, x, y - h * 0.5, h * 1.15, P.g1, 0.5 * on, { grain: 0.3 });
  }
  scaled(ctx, x, y, h / 100, (c) => {
    if (wick) form(c, limb([[0, 6], [1 + lean * 0.02, -10], [4 + lean * 0.05, -24]], [2.6, 2.2, 1.8]), '#1a0f1c');
    const tip = lean * 100 / h;
    if (on > 0.02) {
      const tall = 100 * (0.35 + 0.65 * on) * (1 + 0.035 * flicker);
      const wide = 21 * (0.5 + 0.5 * on);
      const shape = (size, up) => [[0, -4 * up], [wide * size * 0.86, -tall * 0.2], [wide * size, -tall * 0.36], [wide * size * 0.52 + tip * 0.5 + 2 * flicker, -tall * 0.68 * size], [tip + 3 * flicker, -tall * size, 1], [-wide * size * 0.44 + tip * 0.45 + 2 * flicker, -tall * 0.68 * size], [-wide * size, -tall * 0.36], [-wide * size * 0.86, -tall * 0.2]];
      form(c, smooth(shape(1, 1)), P.g2, fade(0, -tall, 0, -tall * 0.45, P.g3, 0.9), fade(0, 0, 0, -tall * 0.25, P.blue, 0.75));
      form(c, smooth(shape(0.66, 1.5)), P.g0, fade(0, 0, 0, -tall * 0.24, P.g3, 0.8));
    }
    if (smoke > 0.01) {
      const start = -26 - 66 * on;
      const tall = 300 * (1 - 0.8 * suck);
      const line = Array.from({ length: 13 }, (_, i) => {
        const v = i / 12;
        return [tip * (0.4 + v) + Math.sin(v * 7 - t * (2.4 - 5 * suck)) * 15 * v * (1 - 0.7 * suck), start - v * tall];
      });
      const thread = limb(line, line.map((_, i) => 1.4 + 4.6 * (i / 12) * (1 - suck * 0.6)), 30);
      c.save();
      c.globalAlpha *= smoke;
      form(c, thread, null, fade(0, start + 20, 0, start - tall * 1.02, P.mist, 0.95, 1.2)); // it thins out into dust
      c.restore();
    }
  });
}

// ── the candle ──
/** Runs of wax on the wall: [place across −1..1, thickness, full length, start] */
const RUNS = (() => {
  const random = prng(61);
  return Array.from({ length: 9 }, (_, i) => [-0.92 + (i / 8) * 1.84 + (random() - 0.5) * 0.1, 0.6 + random() * 0.7, 0.35 + random() * 0.65, random() * 0.3]);
})();
const PROFILE = { round: () => 1, slim: () => 0.72, square: () => 1, twist: (v) => 1 + 0.05 * Math.sin(v * 20) };

/** Height of an age on the band, 0 = foot … 1 = top. 20 stands at the top, 80 just above the foot */
export const ageAt = (age) => clamp(1 - ((age - 20) / 60) * 0.86, 0, 1.2);
/**
 * candle(ctx, x, y, h, options): the candle clock, (x, y) = middle of its foot, h = px from the foot to the mark of 20 years. Returns [x, y] of the wick, that is where the flame stands.
 *
 * age     20 … 80, stepless = how far it has burnt down. Lower age = taller candle
 * wide    thickness in shares of h · lit 0..1 the flame · t flicker
 * run     0..1 = wax running over the edge: rising numbers let drops run down, falling numbers pull them back up · puddle 0..1 = wax around the foot
 * band    0..1 = the band of ages beside it, side 1 right, −1 left, gap in shares of h · marks 0..1 = how many of the numbers are written (from 20 on) · shift = the band slides up or down by that many years · mark = age with the bright line
 * tone    0 cold and dark … 1 lit by its own flame · build 'round' | 'slim' | 'square' | 'twist'
 * view    1 = we look down on its pool … 0 at eye level … −1 up to it from below, then the rim hides the foot of the flame · taper 0..0.5 = how much narrower it gets towards the top, for a tower
 * drops   thickness of the running wax, 1 = normal
 */
export function candle(ctx, x, y, h, {
  t = 0, age = 50, wide = 0.3, lit = 1, run = 0.5, puddle = 1, band = 0, side = 1, gap = 0.34, marks = 1, shift = 0, mark = null, tone = 1, build = 'round', view = 1, taper = 0, drops = 1, flameSize = 0.2, glow = 3.2, lean = 0, smoke = 0, suck = 0,
} = {}) {
  const share = ageAt(age);
  const top = -share * h;
  const half = (wide * h) / 2;
  const shape = (v) => PROFILE[build](v) * (1 - taper * v);
  const warm = clamp(tone);
  const step = Math.round(warm * 12) / 12;
  const flat = 0.2 * clamp(view, -1, 1); // how round the rim looks from here
  if (band > 0) ageBand(ctx, x + side * (half + gap * h), y, h, { side, amount: band, marks, shift, mark, tone: 0.35 + 0.65 * warm });
  if (lit > 0) halo(ctx, x, y + top, h * 0.95, GLOW, 0.26 * lit, { grain: 0.4 });
  const wick = [x, y + top + half * shape(share) * 0.05];
  const burn = () => flame(ctx, ...wick, h * flameSize, { t, lit, lean, glow, smoke, suck });
  if (view <= 0) burn();

  ctx.save();
  ctx.translate(x, y);
  const base = mixHex('#5a4a78', WAX, step);
  const dark = mixHex('#171a45', WAX_DARK, step);
  const bright = mixHex('#8b84b8', WAX_LIT, step);
  if (puddle > 0) {
    const r = half * (1.25 + 0.3 * puddle);
    form(ctx, (c) => blob(c, [[-r * 1.06, 2], [-r * 0.6, -half * 0.13], [0, -half * 0.1], [r * 0.55, -half * 0.15], [r * 1.1, 1], [r * 0.7, half * 0.2], [0, half * 0.24], [-r * 0.65, half * 0.2]]), dark, fade(0, -half * 0.2, 0, half * 0.12, base, 0.9 * puddle));
  }
  const steps = 16;
  const wall = (s) => Array.from({ length: steps + 1 }, (_, i) => {
    const v = i / steps;
    return [s * half * shape((v * -top) / h) * (1 + 0.03 * Math.sin(v * 9 + s) + 0.09 * clamp(1 - v / 0.06)), top * v];
  });
  const left = wall(-1);
  const right = wall(1);
  const rimAt = half * shape(share);
  const lip = Array.from({ length: 7 }, (_, i) => { // the upper edge, soft and uneven
    const a = (Math.PI * (i + 1)) / 8;
    return [-Math.cos(a) * rimAt, top + Math.sin(a) * rimAt * flat * 0.9 + 3 * Math.sin(i * 2.4)];
  });
  const side3 = [[0, half * Math.abs(flat) * 0.7]];
  const outline = [...left, ...right.toReversed(), ...side3];
  const depth = Math.max(h * 0.34, half * 1.4);
  body(ctx, (c) => blob(c, outline, { k: 0.4 }), base,
    fade(0, 0, 0, Math.min(top + depth, -h * 0.04), dark, 0.95), // it glows only near the flame
    fade(half * 1.05, 0, -half * 0.35, 0, dark, 0.75),
    rim(open(left), bright, half * 0.3, 0.7 * (0.3 + 0.7 * warm), { open: true }),
    fade(0, top - half * 0.2, 0, top + depth * 0.7, bright, 0.95 * lit),
    build === 'square' ? (c) => { c.fillStyle = dark; c.globalAlpha *= 0.55; c.fillRect(half * 0.22, top - 10, half, h * 2); } : null,
    build === 'twist' ? (c) => {
      for (let i = -3; i < 16; i++) {
        const v = top + i * half * 0.7;
        rim(open([[-half * 1.1, v + half * 0.7], [0, v + half * 0.2], [half * 1.1, v - half * 0.5]]), dark, half * 0.2, 0.75, { open: true, fall: 1 })(c);
      }
    } : null);

  // wax that runs over the edge
  RUNS.forEach(([place, thick, long, start], i) => {
    const go = clamp((run - start) / 0.7) * long;
    if (go <= 0.01) return;
    const r = half * 0.082 * thick * drops;
    const from = top + Math.sqrt(Math.max(0, 1 - place * place)) * rimAt * flat * 0.8 + (view <= 0 ? r * 1.5 : -4);
    const length = go * Math.min(-top * 0.82, h * 0.44);
    const sway = (v) => place * 0.97 * half * shape(-(from + v * length) / h) + Math.sin(v * 5 + i * 2) * r * 0.35;
    const px = sway(0);
    const drop = limb([[sway(0), from], [sway(0.4), from + length * 0.4], [sway(0.85), from + length * 0.85], [sway(1), from + length]], [r * 1.5, r * 0.8, r * 0.85, r * 1.28], 14);
    form(ctx, smooth(drop), mixHex(base, bright, 0.35), fade(px + r * 1.6, 0, px - r * 0.6, 0, dark, 0.7), fade(0, from + length + r, 0, from + length - r * 2.5, bright, 0.7 * warm), fade(0, from + h * 0.42, 0, from + h * 0.06, dark, 0.7));
  });

  // the pool around the wick
  if (view <= 0) rim(open(lip), bright, half * 0.16, 0.95 * warm, { open: true, fall: 1.2 })(ctx);
  else form(ctx, (c) => c.ellipse(0, top, rimAt, rimAt * flat, 0, 0, 7), mixHex(base, bright, 0.6), fade(0, top + rimAt * flat, 0, top, bright, 0.9 * warm));
  if (view > 0) form(ctx, (c) => c.ellipse(0, top + rimAt * 0.02, rimAt * 0.8, rimAt * flat * 0.72, 0, 0, 7), mixHex(dark, P.g3, 0.35 + 0.65 * lit), fade(-rimAt * 0.8, 0, rimAt * 0.2, 0, P.g0, 0.9 * lit));
  ctx.restore();
  if (view > 0) burn();
  return wick;
}

/** The band of ages alone: x = its edge at the candle, y = foot, h as for candle(). 20 at the top … 80 at the bottom, options as described there */
export function ageBand(ctx, x, y, h, { side = 1, amount = 1, marks = 1, shift = 0, mark = null, tone = 1 } = {}) {
  const w = h * 0.2;
  const left = side > 0 ? x : x - w;
  const size = h * 0.085;
  ctx.save();
  ctx.globalAlpha *= amount;
  const strip = (c) => c.roundRect(left, y - h * 1.09, w, h * 1.12, h * 0.02);
  form(ctx, strip, mixHex('#1a2358', '#2b2a5e', tone), fade(left + (side > 0 ? 0 : w), 0, left + (side > 0 ? w * 0.9 : w * 0.1), 0, P.g4, 0.85 * tone));
  body(ctx, strip, null, rim(strip, mixHex(P.lilac, P.g2, tone), h * 0.007, 0.9));
  ctx.beginPath();
  strip(ctx);
  ctx.clip();
  for (let age = 10; age <= 95; age++) {
    const at = y - ageAt(age + shift) * h;
    if (age + shift < 16 || age + shift > 84) continue;
    const written = clamp((marks * 62 + 20 - (age + shift)) / 3);
    if (written <= 0) continue;
    const ten = age % 10 === 0;
    const long = w * (ten ? 0.3 : age % 5 === 0 ? 0.2 : 0.11);
    const hot = mark !== null && Math.abs(age - mark) < 0.5;
    ctx.save();
    ctx.globalAlpha *= written * (ten ? 1 : 0.6);
    ctx.fillStyle = hot ? P.g0 : mixHex(P.mist, P.g2, tone);
    ctx.fillRect(side > 0 ? left : left + w - long, at - h * 0.002, long, h * (ten ? 0.0055 : 0.0035));
    if (ten) type(ctx, String(age), left + w * (side > 0 ? 0.62 : 0.38), at + size * 0.33, { size, color: hot ? P.g0 : mixHex(P.mist, P.g1, tone), align: 'center' });
    ctx.restore();
  }
  if (mark !== null) {
    const at = y - ageAt(mark + shift) * h;
    halo(ctx, left + (side > 0 ? 0 : w), at, h * 0.16, P.g1, 0.8, { grain: 0.3 });
    ctx.fillStyle = P.g0;
    ctx.fillRect(side > 0 ? left : left + w * 0.66, at - h * 0.004, w * 0.34, h * 0.008);
  }
  ctx.restore();
}
