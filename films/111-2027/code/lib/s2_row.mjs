// Dr. Weber's row, the world of 2.10 and 2.15 to 2.18: the golden side of the runway, lamp behind lamp to the horizon, seen from the grass beside it. Its light follows the height of the sun.
// Metres: x to the right, z away from us to the place where the sun goes down, y up. His row stands at x = 0, the runway lies to the left of it, the grass to the right.
import { art, blob, circlePts, clamp, form, H, halo, limb, mix, mixHex, P, prng, rgba, sh, W } from '../../../../bausatz/index.mjs';
import { BULB, bulb, glowOf, LAMP, post } from './s2_bulb.mjs';
import { smooth } from './passage.mjs';
import { firm } from './s3_teile.mjs';
import { tower } from './tower.mjs';

const TURN = 2 * Math.PI;
/** Number of the last lamp of the row */
export const FAR = 62;

/** Height of the sun in degrees, then the sky from top to horizon and the ground from our feet to the horizon */
const LIGHTS = [
  [40, '#3f78d6', '#93bcee', '#f3ead2', '#2b5a55', '#7da769', '#dfe0ac'],
  [11, '#5c79cf', '#e6b09c', '#ffd084', '#2a2358', '#80546a', '#ffb062'],
  [4, '#45469f', '#df8a7a', '#ffb45a', '#231c50', '#6b4164', '#f8955a'],
  [-1, '#2a2879', '#a95f8f', '#ff9a5c', '#191544', '#432c6a', '#b8618a'],
  [-7, '#10154a', '#352e7a', '#94568c', '#0f123e', '#22225f', '#4b3f88'],
  [-14, '#080c30', '#101850', '#2b3078', '#090c32', '#151a52', '#2a3076'],
];
/** Between which two of these lights we are, and how far on the way to the second */
function lightAt(height) {
  let i = LIGHTS.findIndex(([at]) => height > at) - 1;
  if (i === -1) return [0, 0];
  if (i < -1) return [LIGHTS.length - 1, 0];
  i = Math.min(i, LIGHTS.length - 2);
  return [i, (LIGHTS[i][0] - height) / (LIGHTS[i][0] - LIGHTS[i + 1][0])];
}
/** One colour of the light at a height of the sun: which = 0 top, 1 middle, 2 horizon of the sky, 3 near, 4 middle, 5 far of the ground */
export function toneAt(height, which) {
  const [i, share] = lightAt(height);
  return mixHex(LIGHTS[i][which + 1], LIGHTS[Math.min(i + 1, LIGHTS.length - 1)][which + 1], Math.round(share * 12) / 12);
}
/** Draws `picture(i)` for the light we are in, and the next one over it as far as it has come */
function faded(ctx, height, picture) {
  const [i, share] = lightAt(height);
  picture(i);
  if (share < 0.01) return;
  ctx.save();
  ctx.globalAlpha *= share;
  picture(i + 1);
  ctx.restore();
}

// ── what stands still: painted once for every light ──
const WIDE = W + 160;
const skyPlate = (i) => art(`sky of the row ${i}`, WIDE, 900, (c) => {
  const [, top, middle, low] = LIGHTS[i];
  form(c, (q) => q.rect(0, 0, WIDE, 900), top, sh(0, 910, 0, 120, middle, 1, 1.7), sh(0, 930, 0, 470, low, 1, 1.9));
});
const groundPlate = (i, snow) => art(`ground of the row ${i} ${snow}`, WIDE, 700, (c) => {
  const [, , , , near, middle, far] = LIGHTS[i];
  const white = (hex, base) => (snow ? mixHex(hex, base, 0.72) : hex);
  form(c, (q) => q.rect(0, 0, WIDE, 700), white(near, '#6470cc'), sh(0, 0, 0, 430, white(middle, '#8d98e4'), 1, 1.8), sh(0, -6, 0, 150, white(far, '#c3caf8'), 1, 1.8));
});
const CLOUDS = [['#e9f0fb', '#9fb8e4'], ['#ffd9a6', '#a77fa4'], ['#ff9f74', '#7a5597'], ['#e8738a', '#54408c'], ['#7a5fae', '#262a72'], ['#39429a', '#161c58']];
const cloud = (n, i) => art(`streak of the row ${n} ${i}`, 1500, 150, (c) => {
  const random = prng(310 + 17 * n);
  const [lit, dark] = CLOUDS[i];
  for (let k = 0; k < 7; k++) {
    const [x, y, long, thick] = [220 + 1060 * random(), 45 + 62 * random(), 170 + 330 * random(), 8 + 15 * random()];
    const from = Math.max(20, x - long);
    const to = Math.min(1480, x + long);
    form(c, limb([[from, y + 6], [mix(from, to, 0.35), y - 3], [mix(from, to, 0.7), y + 2], [to, y + 5]], [1, thick, thick * 0.8, 1], 40), dark, sh(0, y + thick + 4, 0, y - thick * 0.6, lit, 0.95, 1.6));
  }
});
const STREAKS = [[-0.62, 0.3, 1.05, 0], [0.05, 0.38, 0.9, 1], [0.5, 0.235, 1.1, 2], [-0.3, 0.145, 0.8, 1], [0.34, 0.1, 0.62, 0], [-0.75, 0.085, 0.6, 2], [0.86, 0.33, 0.8, 0]];

/** A clump of grass, 300 wide and 260 high, its foot at (150, 256). kind: 0 day, 1 evening, 2 sunset, 3 night, 4 dead stalks in the snow, 5 at night in the light of the whole row */
const BLADES = [['#1f4a46', '#a9c96c', '#5e8f58'], ['#241d4e', '#ffc27a', '#7a4a62'], ['#1b1746', '#f08c6a', '#5a3868'], ['#0b0f38', '#4b57b4', '#1a2160'], ['#3f3f86', '#aab4f4', '#565aa6'], ['#4a2a58', '#ffe2a0', '#d98f58']];
const tuft = (n, kind) => art(`tuft of the row ${n} ${kind}`, 300, 260, (c) => {
  const random = prng(900 + 31 * n);
  const [dark, tip, body] = BLADES[kind];
  const many = kind === 4 ? 7 : 26;
  for (let k = 0; k < many; k++) {
    const [out, high, bend, thick, seed, pick] = [random() * 2 - 1, 0.45 + 0.55 * random(), random() - 0.4, 3.2 + 3.4 * random(), random(), random()];
    const foot = 150 + 34 * out;
    const top = [150 + 118 * out + 46 * bend, 252 - 236 * high * (1 - 0.35 * Math.abs(out))];
    const line = limb([[foot, 260], [mix(foot, top[0], 0.36), mix(258, top[1], 0.55)], top], [thick, thick * 0.8, 0.6], 16);
    const back = k < many * 0.45;
    form(c, line, back ? dark : body, sh(0, 262, 0, 150, dark, 0.95), sh(top[0], top[1] - 6, mix(top[0], foot, 0.55), mix(top[1], 256, 0.55), tip, back ? 0.5 : 0.95, 1.6));
    if (seed > 0.8 && pick > 0.3) form(c, limb([[top[0], top[1] + 16], [top[0] + 3 * bend, top[1] - 10]], [2.4, 5, 1], 10), tip);
  }
  if (kind === 4) form(c, (q) => blob(q, [[96, 262, 1], [112, 240], [150, 226], [190, 238], [206, 262, 1]]), '#c3caf8', sh(0, 262, 0, 236, '#5f6cd0', 0.8));
  else { // its foot melts into the meadow, because the lens also looks down on it
    const soil = c.createLinearGradient(0, 260, 0, 196);
    for (const [at, a] of [[0, 0], [0.35, 0.2], [1, 1]]) soil.addColorStop(at, `rgba(0,0,0,${a})`);
    c.globalCompositeOperation = 'destination-in';
    c.fillStyle = soil;
    c.fillRect(0, 0, 300, 260);
  }
});
const KIND = [0, 1, 1, 2, 3, 3];
/** A long strip of meadow, blade beside blade, its foot at the lower edge */
const [LONG, TALL] = [1800, 210];
const meadow = (n, kind) => art(`meadow of the row ${n} ${kind}`, LONG, TALL, (c) => {
  const random = prng(500 + 41 * n);
  const [dark, tip, body] = BLADES[kind];
  const many = kind === 4 ? 70 : 360;
  for (let k = 0; k < many; k++) {
    const [at, high, bend, thick, pick] = [random(), random(), random() - 0.42, random(), random()];
    const foot = 30 + (LONG - 60) * at;
    const tall = (k < many * 0.4 ? 60 : 84) + (k < many * 0.4 ? 132 : 92) * high ** 1.7;
    const top = [foot + 62 * bend, TALL - tall];
    const wide = 2.6 + 3 * thick;
    form(c, limb([[foot, TALL + 4], [mix(foot, top[0], 0.3), mix(TALL, top[1], 0.55)], top], [wide, wide * 0.8, 0.5], 12), k < many * 0.4 ? dark : mixHex(body, dark, 0.5 * pick), sh(0, TALL + 8, 0, TALL - 52, dark, 0.8), sh(0, top[1] - 4, 0, top[1] + 46, tip, k < many * 0.4 ? 0.55 : 0.9, 1.7));
  }
  if (kind === 4) form(c, (q) => blob(q, [[0, TALL + 6, 1], ...Array.from({ length: 15 }, (_, i) => [LONG * ((i + 0.5) / 15), TALL - 26 - 16 * Math.sin(2.3 * i + n)]), [LONG, TALL + 6, 1]]), '#c3caf8', sh(0, TALL, 0, TALL - 46, '#7480da', 0.85));
  const soil = c.createLinearGradient(0, TALL, 0, TALL - 58); // the feet melt into the ground: from above nobody sees where a strip ends
  for (const [at, a] of [[0, 0], [0.3, 0.12], [0.7, 0.7], [1, 1]]) soil.addColorStop(at, `rgba(0,0,0,${a})`);
  c.globalCompositeOperation = 'destination-in';
  c.fillStyle = soil;
  c.fillRect(0, 0, LONG, TALL);
});

/** The same strip in the light of the lamps, which reaches it from its left end and fades out to the right */
const gilded = (n) => art(`meadow by lamplight ${n}`, LONG, TALL, (c) => {
  c.drawImage(meadow(n, 1), 0, 0, LONG, TALL);
  const fade = c.createLinearGradient(0, 0, LONG, 0);
  for (const [at, a] of [[0, 1], [0.34, 1], [0.55, 0.62], [0.75, 0.22], [0.96, 0]]) fade.addColorStop(at, `rgba(0,0,0,${a})`);
  c.globalCompositeOperation = 'destination-in';
  c.fillStyle = fade;
  c.fillRect(0, 0, LONG, TALL);
  const foot = c.createLinearGradient(0, TALL, 0, TALL - 110); // the feet of the blades stay in the dark
  for (const [at, a] of [[0, 0.1], [0.3, 0.3], [1, 1]]) foot.addColorStop(at, `rgba(0,0,0,${a})`);
  c.fillStyle = foot;
  c.fillRect(0, 0, LONG, TALL);
});

/** How far the light of the whole row reaches out over the grass, x = metres to the right of it */
const reaches = (x) => 0.82 * (1 - smooth(-0.6, 8.2, x));
/** The strip number j beside the row (0, 1, 2) in that light. When one lamp after the other goes on, it runs along the meadow with them. */
const golden = (n, j) => art(`meadow beside the lit row ${n} ${j}`, LONG, TALL, (c) => {
  c.drawImage(meadow(n, 5), 0, 0, LONG, TALL);
  c.globalCompositeOperation = 'destination-in';
  const fade = c.createLinearGradient(0, 0, LONG, 0);
  for (let i = 0; i <= 8; i++) fade.addColorStop(i / 8, `rgba(0,0,0,${reaches(-1.3 + 2.9 * (j + i / 8)).toFixed(3)})`);
  c.fillStyle = fade;
  c.fillRect(0, 0, LONG, TALL);
  const foot = c.createLinearGradient(0, TALL, 0, TALL - 120);
  for (const [at, a] of [[0, 0.25], [0.4, 0.6], [1, 1]]) foot.addColorStop(at, `rgba(0,0,0,${a})`);
  c.fillStyle = foot;
  c.fillRect(0, 0, LONG, TALL);
});

/** The rows of the meadow: distance from the first lamp in metres (negative = nearer to us), height, which strip, phase of the wind, and whether it is only needed when the lens stands higher and looks into the gaps */
const ROWS = [30, 24, 19, 15, 11.7, 8.9, 6.6, 4.8, 3.3, 2.05, 1.03, 0.2, -0.49, -1.05, -1.51, -1.89, -2.2, -2.45, 7.7, 5.6, 4, 2.65, 1.5, 0.6, -3, -3.7, -4.4, -5.2, -6, -6.9, -7.8, -8.7, -9.6, -10.5, -11.3, -12, -12.7, -13.3, -13.9, -14.4, -14.9, -15.3, -15.7, -16,
  27, 21.4, 16.9, 13.3, 10.2, -0.15, -0.78, -1.28, -3.35, -4.05, -4.8, -5.6, -6.45, -7.35, -8.25, -9.15, -10.05, -10.9, -11.65, -12.35, -13]
  .map((z, i) => [z, (0.36 + 0.05 * Math.sin(3.7 * i)) * (z < 0.3 ? 0.86 : 1), i % 3, 1.9 * i, (i > 17 && i < 24) || i > 43]);
/** Single clumps that stand higher: [x, z, size in metres, which, phase] from the back to the front */
const TUFTS = (() => {
  const random = prng(77);
  const list = [];
  for (let i = 0; i < 34; i++) {
    const [u, v, big, which, phase] = [random(), random(), random(), Math.floor(random() * 4), random() * 7];
    const z = 0.5 + 14 * u ** 1.5;
    list.push([-0.9 + (6 + 0.6 * z) * v, z, 0.5 + 0.2 * big, which, phase]);
  }
  return list.sort((one, other) => other[1] - one[1]);
})();

/** The height of the horizon on the screen for a camera without roll */
export const horizon = (see) => see([see.at[0] + 9000 * Math.sin(see.yaw), see.at[1], see.at[2] + 9000 * Math.cos(see.yaw)])[1];
/** A direction in the sky: az to the right of the row, up, both in radians */
export const inTheSky = (see, az, up) => see([see.at[0] + 9000 * Math.sin(az) * Math.cos(up), see.at[1] + 9000 * Math.sin(up), see.at[2] + 9000 * Math.cos(az) * Math.cos(up)]);

/** The sky down to the horizon. height = of the sun in degrees (it colours everything), drift = px the clouds have moved, cloudy 0..1 = how many there are, below 0..1 = light of the lamps on them, more = other streaks of cloud, [az, up, size, which] */
export function skyOver(ctx, see, t, { height, drift = 0, cloudy = 1, below = 0, more = [] }) {
  const line = horizon(see);
  form(ctx, (c) => c.rect(-80, -80, W + 160, line + 84), toneAt(height, 0));
  faded(ctx, height, (i) => ctx.drawImage(skyPlate(i), -80, line - 898, WIDE, 900));
  const night = smooth(4, 11, -height);
  if (night > 0) {
    const random = prng(19);
    for (let i = 0; i < 420; i++) { // they stand in the sky, not on the screen
      const [az, up, size, phase] = [-1.6 + 4.4 * random(), 0.05 + 0.75 * random(), 1.1 + 1.7 * random() ** 3, random() * 7];
      if (Math.abs(az - see.yaw) > 0.95) continue;
      const [x, y] = inTheSky(see, az, up);
      if (x < -10 || x > W + 10 || y < -10) continue;
      form(ctx, circlePts(x, y, size, 10), rgba('#dfe6ff', night * (0.45 + 0.35 * Math.sin(1.7 * t + phase))));
    }
  }
  if (cloudy > 0) {
    ctx.save();
    ctx.globalAlpha *= cloudy;
    const k = see.f / 1500;
    for (const [az, up, size, n] of [...STREAKS, ...more]) {
      const [x, y] = inTheSky(see, az, up);
      const [w, h] = [1500 * size * k, 150 * size * k];
      if (x + drift + w / 2 < -80 || x + drift - w / 2 > W + 80) continue;
      const at = [x + drift * (0.7 + 0.6 * size) - w / 2, y - h / 2, w, h];
      faded(ctx, height, (i) => ctx.drawImage(cloud(n, i), ...at));
      if (below > 0) {
        ctx.save();
        ctx.globalAlpha *= below;
        ctx.drawImage(cloud(n, 2), ...at);
        ctx.restore();
      }
    }
    ctx.restore();
  }
}

/** The disc of the sun at (x, y) with its light. r = px, power 0..1, low 0..1 = how red it is */
export function sunDisc(ctx, x, y, r, power = 1, low = 0) {
  if (power <= 0) return;
  halo(ctx, x, y, 15 * r, '#e8805a', 0.62 * power, { grain: 0.3 });
  halo(ctx, x, y, 6 * r, '#ffb350', 0.8 * power, { grain: 0.25 });
  halo(ctx, x, y, 2.6 * r, '#ffe2a0', 0.75 * power, { grain: 0 });
  form(ctx, circlePts(x, y, r, 90), rgba(mixHex('#fff3cc', '#ffdf9a', Math.round(low * 8) / 8), power), low > 0 && sh(x, y + r, x, y - 0.5 * r, '#ffb05a', 0.85 * low));
}

/** Low hills along the horizon and the small tower far on the right. The place where the sun goes down stays free. gold 0..1 = the light of the whole row reaches the tower */
function farAway(ctx, see, t, height, snow, gold = 0) {
  farHills(ctx, see, height, snow);
  tower(ctx, see, t, { at: [212, 640], people: 0, lit: clamp((8 - height) / 10), light: [mixHex(mixHex('#e79a86', '#5f6cd0', clamp(-height / 12)), '#ffb27a', Math.round(12 * gold) / 12), -1] });
}
/** Only the hills. height = of the sun in degrees */
export function farHills(ctx, see, height, snow = 0) {
  const line = horizon(see);
  const k = see.f / 1500;
  const base = mixHex(toneAt(height, 1), '#1c1a58', 0.62);
  const lit = toneAt(height, 2);
  for (const [seed, high, tone] of [[1.3, 34, 0.34], [4.1, 21, 0.6]]) {
    const points = Array.from({ length: 61 }, (_, i) => {
      const az = see.yaw - 0.78 + (1.56 * i) / 60;
      const [x] = inTheSky(see, az, 0);
      const free = smooth(0.03, 0.34, Math.abs(az - 0.0));
      return [x, line + 3 - k * free * high * (0.62 + 0.38 * Math.sin(5.3 * az + seed) + 0.2 * Math.sin(13 * az + 2 * seed))];
    });
    form(ctx, [...points, [W + 700, line + 8], [-700, line + 8]], mixHex(snow ? '#7f8ad8' : base, lit, 1 - tone - 0.25), sh(0, line + 4, 0, line - 26 * k, lit, 0.4));
  }
}

/** A flat strip along the row, x from a to b, z from … to. Its points lie closer together near the lens. */
const strip = (see, a, b, from, to) => {
  const lens = see.at[2];
  const close = Math.max(from - lens, 0.55);
  const far = to - lens;
  if (close >= far) return null;
  const edge = (x) => Array.from({ length: 9 }, (_, i) => see([x, 0, lens + close * (far / close) ** (i / 8)]).slice(0, 2));
  return firm([...edge(a), ...edge(b).reverse()]);
};

/** The ground: grass, the runway at the left with its middle line and the lamps of the machines on its far side. cyan 0..1 = their light, shining = how many metres of his row are lit: their light lies on the asphalt and on the meadow */
export function groundOf(ctx, see, t, { height, snow = 0, cyan = 1, shining = 0 }) {
  const line = horizon(see);
  form(ctx, (c) => c.rect(-80, line, W + 160, H + 160 - line), snow ? '#6470cc' : toneAt(height, 3));
  faded(ctx, height, (i) => ctx.drawImage(groundPlate(i, snow ? 1 : 0), -80, line, WIDE, 700));
  farAway(ctx, see, t, height, snow, smooth(60, 136, shining));
  const asphalt = strip(see, -47, -3.4, -40, 900);
  if (asphalt) form(ctx, asphalt, rgba(snow ? '#3a45a8' : '#11154c', snow ? 0.5 : 0.46), sh(0, line + 1, 0, line + 70, toneAt(height, 5), 0.5));
  const paint = rgba(mixHex(P.cream, toneAt(height, 1), 0.35), 0.62);
  for (const [a, b, from, to] of [[-4.6, -4.1, -40, 700], ...Array.from({ length: 12 }, (_, i) => [-25.4, -24.6, 6 + 40 * i, 28 + 40 * i])]) {
    const points = strip(see, a, b, from, to);
    if (points) form(ctx, points, paint);
  }
  if (shining > 0) {
    ctx.save();
    ctx.globalCompositeOperation = 'screen'; // light on dark asphalt: the blue under it stays
    for (let j = 0; j < 18; j++) { // many thin layers, each wider than the one before and not reaching as far: so the light has no edge, and its front is round
      const wide = 1 + 0.36 * j ** 1.36;
      const [from, to] = [0.6 - 0.42 * j, shining + 1 - 0.5 * (wide - 1)];
      for (const [a, b, light] of [[-wide, 0, 0.05], [0, 0.4 * wide, 0.022]]) {
        const points = strip(see, a, b, from, to);
        if (points) form(ctx, points, rgba('#ff9a56', light));
      }
    }
    ctx.restore();
  }
  for (let i = 44; i >= 0; i--) {
    const [x, y, k, deep] = see([-50, 0.8, 8 + 18 * i]);
    if (deep < 4 || x < -60) continue;
    const r = Math.max(1.6, 0.3 * k);
    halo(ctx, x, y, 7 * r + 8, P.c2, 0.6 * cyan, { grain: 0 });
    form(ctx, circlePts(x, y, r, 12), mixHex('#3a4aa0', P.c0, Math.round(8 * cyan) / 8));
  }
}

/** The meadow between two distances: only what stands at from ≤ z < to is drawn, so that people can stand in it. grown = how much higher it is than in the first summer, gust = wind, lamp(x, z) → 0..1 = golden light of one lamp on it, along(z) → 0..1 = the light of the whole row at this distance */
export function grass(ctx, see, t, { height, from = -99, to = 99, snow = 0, grown = 0, gust = 1, lamp = null, along = null }) {
  const [now, share] = lightAt(height);
  const [kind, next] = [KIND[now], KIND[Math.min(now + 1, KIND.length - 1)]];
  const blades = (x, z, picture, w, h, phase, gilt = picture(1), lights = lamp ? lamp(x + w / 2, z) : 0, more = null) => {
    const [sx, sy, k, deep] = see([x, 0, z]);
    if (deep < 0.7) return;
    const [wide, high] = [w * k, h * k];
    if (sx + wide < -90 || sx > W + 90 || sy - high > H + 60) return;
    ctx.save();
    ctx.globalAlpha *= clamp((deep - 0.7) / 0.35);
    ctx.transform(1, 0, -0.08 * gust * Math.sin(1.5 * t + 0.35 * x + phase) - 0.05 * gust, 1, sx, sy + 0.03 * k);
    const at = [0, -high, wide, high * 1.02];
    const there = ctx.globalAlpha;
    const lay = (what, a) => {
      if (a < 0.02) return;
      ctx.globalAlpha = there * a;
      ctx.drawImage(what, ...at);
    };
    lay(picture(snow ? 4 : kind), 1);
    if (!snow && next !== kind) lay(picture(next), share);
    if (more) lay(...more);
    lay(gilt, lights);
    ctx.restore();
  };
  const row = ([z, size, which, phase, extra]) => {
    const h = size * (1 + 0.8 * grown) * (snow ? 0.8 : 1);
    const w = (size * LONG) / TALL;
    const deep = z - see.at[2];
    const there = extra ? smooth(0.8, 0.95, see.at[1]) : 1;
    if (deep < 0.7 || there <= 0) return;
    const reach = see.at[0] + deep * Math.tan(see.yaw + Math.atan(1060 / see.f)) + 0.5; // as far as the picture goes on the right
    ctx.save();
    ctx.globalAlpha *= there;
    let j = 0;
    for (let x = -1.3 + 0.25 * Math.sin(phase); x < reach; x += w * 0.93) {
      const off = Math.min(0.13 * deep, 1.2) * Math.sin(12.9 * j + 2 * phase); // no straight rows
      blades(x, z + off, (light) => meadow(which, light), w, h, phase + j, gilded(which), j === 0 && lamp ? lamp(0.2, z) : 0, along && j < 3 ? [golden(which, j), along(z)] : null);
      j++;
    }
    ctx.restore();
  };
  const clump = ([x, z, size, which, phase]) => blades(x - size * 0.55, z, (light) => tuft(which, light), (size * 300) / 260, size * (1 + grown) * (snow ? 0.62 : 1), phase, tuft(which, 1), lamp ? lamp(x, z) : 0, along ? [tuft(which, 5), along(z) * reaches(x)] : null);
  const all = [...ROWS.map((one) => [one[0], row, one]), ...TUFTS.map((one) => [one[1] - 0.01, clump, one])].filter(([z]) => z >= from && z < to).sort(([one], [other]) => other - one);
  for (const [, draw, one] of all) draw(one);
}

/** A little low grass at the foot of something that stands at [x, z] in the meadow and is `wide` metres wide. The rest as for grass(). */
export function grassAtItsFoot(ctx, see, [x, z], wide, { height, snow = 0, grown = 0, lamp = null }) {
  const [sx, sy, k] = see([x - wide / 2, 0, z]);
  const [w, h] = [wide * k, 0.15 * (1 + 0.9 * grown) * k];
  const strip = (picture) => ctx.drawImage(picture, 120, 0, (w * TALL) / h, TALL, sx, sy - h * 0.72, w, h);
  if (snow) { strip(meadow(1, 4)); return; }
  faded(ctx, height, (i) => strip(meadow(1, KIND[i])));
  const gold = lamp ? lamp(x, z) : 0;
  if (gold < 0.02) return;
  ctx.save();
  ctx.globalAlpha *= gold;
  strip(meadow(1, 1));
  ctx.restore();
}

/** Where the shadow of a point `high` metres up falls for a low sun: the middle of the shadow of something at [x, z] on the screen. sun = [az, height in degrees] */
export function shadowTip(see, [x, z], high, [az, height]) {
  const long = high / Math.tan((Math.max(5, height) * Math.PI) / 180);
  const step = Math.min(0.8, (z - see.at[2]) * 0.3);
  const [one, two] = [see([x, 0, z]), see([x - step * Math.sin(az), 0, z - step * Math.cos(az)])];
  const share = Math.min(long, 9) / step;
  return [one[0] + (two[0] - one[0]) * share, one[1] + (two[1] - one[1]) * share];
}

/**
 * The lamps from number `to` (far) down to `from` (near). holds(i) → null = no bulb yet, else 0 (screwed in) … 1 (stands on the thread) · lit(i) 0..1 · turned(i) radians
 * sun = [az, height in degrees], side = where the light comes from on the screen (−1 left … 1 right), snow 0..1 = caps on the glass
 */
export function lamps(ctx, see, { from = 0, to = FAR, holds = () => 0, lit = () => 0, turned = (i) => 1.7 * i, sun = [0, 5], side = -1, height = 5, snow = 0, shadows = 1, glowing = 1 }) {
  const day = clamp((height + 3) / 9);
  const noon = Math.round(8 * smooth(12, 34, height)) / 8;
  const tone = mixHex(mixHex('#7c88e4', '#ffd092', Math.round(day * 8) / 8), '#fff6e2', noon);
  const sky = mixHex('#5a66c8', '#d5d0f6', Math.round(clamp((height + 8) / 14) * 8) / 8);
  const metal = height < -4 ? { base: '#2c2f7e', lit: '#7c88e4', dark: '#12154c' } : { base: mixHex('#48428c', '#6f74c0', noon), lit: mixHex('#ffbe86', '#fff0d8', noon), dark: mixHex('#221d5a', '#31387f', noon) };
  for (let i = to; i >= from; i--) {
    const z = i * LAMP.step;
    const [x, y, k, deep] = see([0, LAMP.high, z]);
    if (deep < 0.35) continue;
    const [fx, fy] = see([0, 0, z]);
    if (x < -2.2 * k || x > W + 2.2 * k) continue;
    const on = clamp(lit(i));
    const bulbIn = holds(i);
    const there = clamp((deep - 0.35) / 0.4);
    ctx.save();
    ctx.globalAlpha *= there;
    if (shadows * day > 0.03 && k > 14) {
      const [tx, ty] = shadowTip(see, [0, z], 1.3, sun);
      form(ctx, limb([[fx, fy], [mix(fx, tx, 0.8), mix(fy, ty, 0.8)]], [0.045 * k, 0.06 * k], 6), rgba('#120d3e', 0.5 * shadows * day));
    }
    const middle = y - (0.158 - (bulbIn ?? 0) * 0.07) * k;
    if (on > 0 && glowing > 0) {
      const alone = clamp(k / 110, 0.16, 1); // far away their lights lie one upon the other
      const flat = clamp(0.09 + 0.55 * (see.at[1] / deep), 0.1, 0.5);
      halo(ctx, fx, fy, 2.7 * k, '#e8805a', 0.62 * on * glowing * alone, { flat, grain: 0.3 });
      halo(ctx, fx, fy, 1.3 * k, '#ffb350', 0.6 * on * glowing * alone, { flat, grain: 0.2 });
      glowOf(ctx, x, middle, Math.max(0.1 * k, 1.6), on * glowing * mix(0.5, 1, alone), k > 60 ? 0.62 : 0.8);
    }
    if (k < 36) {
      form(ctx, limb([[x, y], [fx, fy]], [0.05 * k + 0.4, 0.045 * k + 0.4], 4), metal.base, sh(x - 0.06 * k, 0, x + 0.02 * k, 0, metal.lit, 0.5 * day));
      if (bulbIn !== null) {
        form(ctx, circlePts(x, middle, Math.max(0.1 * k, 1.3), 18), on > 0.5 ? '#fff3cf' : mixHex(sky, '#ffe0a8', 0.25));
        if (on < 0.5 && day > 0) form(ctx, circlePts(x, middle, 0.045 * k, 10), rgba('#fff6dc', 0.9 * day));
      }
    } else {
      const dip = clamp((see.at[1] - LAMP.high) / deep, -0.6, 0.8);
      const light = { sun: [side, 0.35 + 0.65 * day], tone, dip: Math.abs(dip) };
      post(ctx, x, y, k, { ...light, part: 'back' });
      if (bulbIn !== null) bulb(ctx, x, y + ((BULB.thread - 64 * bulbIn) * k) / 1000, k, { ...light, turn: turned(i), lit: on, sky });
      post(ctx, x, y, k, { ...light, down: fy - y, warm: on, metal });
      if (snow > 0 && bulbIn !== null) form(ctx, (c) => blob(c, [[x - 0.078 * k, y - 0.208 * k], [x - 0.06 * k, y - 0.26 * k], [x, y - (0.275 + 0.03 * snow) * k], [x + 0.06 * k, y - 0.26 * k], [x + 0.078 * k, y - 0.208 * k], [x, y - 0.232 * k]]), '#d3d9fb', sh(x, y - 0.2 * k, x, y - 0.27 * k, '#6a77d6', 0.8));
    }
    ctx.restore();
  }
}
