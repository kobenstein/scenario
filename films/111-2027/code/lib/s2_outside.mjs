// The night over the runway, for every camera: from straight below (2.39: stars, two rings) up to high above the land, where the runway runs to the horizon between the two rings.
// In metres, y up, z away from us, the ground is y = 0.
import { art, canvas, clamp, form, H, halo, memo, mix, mixHex, P, prng, rgba, sh, soft, spline, trace, W } from '../../../../bausatz/index.mjs';
import { eye, place } from './eye.mjs';
import { smooth } from './passage.mjs';
import { plane } from './plane.mjs';
import { runway } from './runway.mjs';
import { yourHouse } from './s2_road.mjs';

const TURN = 2 * Math.PI;
export const DARK = '#0d0f42'; // the night straight above us
const SKY = [[-0.7, '#12154e'], [-0.02, '#4a3a92'], [0, '#b06f9c'], [0.035, '#8f5ea6'], [0.12, '#5b469c'], [0.28, '#332f86'], [0.6, '#191b60'], [1.6, DARK]];
/** Colour of the sky at an angle above the horizon (radians) */
const skyAt = (up) => {
  const next = clamp(SKY.findIndex(([at]) => at >= up), 1, SKY.length - 1);
  const [[a, one], [b, other]] = [SKY[next - 1], SKY[next]];
  return mixHex(one, other, clamp((up - a) / (b - a)));
};
const starAt = (round, up, size, phase) => ({ to: [9000 * Math.cos(up) * Math.sin(round), 9000 * Math.sin(up), 9000 * Math.cos(up) * Math.cos(round)], size, phase, up });
const STARS = () => memo('stars over the runway', () => {
  const random = prng(2390);
  return Array.from({ length: 560 }, () => starAt(random() * TURN, Math.asin(0.02 + 0.98 * random()), 1 + 2.1 * random() ** 4, random() * 7));
});
/** The small ones low over the land. We only see them through a long lens, as from your window */
const LOW_STARS = () => memo('low stars over the runway', () => {
  const random = prng(2407);
  return Array.from({ length: 150 }, () => starAt(-0.55 + 1.1 * random(), 0.02 + 0.14 * random(), 0.9 + 2 * random() ** 3, random() * 7));
});
/** Where the stars stand on the screen, as [x, y, size, phase, brightness]. Stars that are not in the picture are left out. steep: see night() */
export const starsSeen = (see, steep = 1) => (steep > 1 ? [...STARS(), ...LOW_STARS()] : STARS()).flatMap(({ to, size, phase, up }, n) => {
  const [x, y, , deep] = see(to.map((value, i) => value + see.at[i]));
  return deep > 1 && x > -20 && x < W + 20 && y > -20 && y < H + 20 ? [[x, y, size, phase, smooth(0.04, 0.3, up * steep) * (n < STARS().length ? 1 : clamp((steep - 1) / 3))]] : [];
});
/** The height of the horizon on the screen, far below the picture if we look up */
export const horizonOf = (see) => (see.pitch > 1.2 ? H + 6000 : see([see.at[0] + 1e7 * Math.sin(see.yaw), see.at[1], see.at[2] + 1e7 * Math.cos(see.yaw)])[1]);

/** The sky for any camera. stars 0..1 = how bright they are, steep = how much faster than in nature it gets dark above the horizon (for a long lens). Returns the height of the horizon */
export function night(ctx, see, t, { stars = 1, steep = 1 } = {}) {
  const line = horizonOf(see);
  const middle = see.pitch > 1.2 ? H / 2 : line - see.f * Math.tan(see.pitch);
  const g = ctx.createLinearGradient(0, -60, 0, H + 60);
  for (let i = 0; i <= 24; i++) {
    const up = see.pitch + Math.atan((middle - mix(-60, H + 60, i / 24)) / see.f);
    g.addColorStop(i / 24, skyAt((up > Math.PI / 2 ? Math.PI - up : up) * steep));
  }
  ctx.fillStyle = g;
  ctx.fillRect(-60, -60, W + 120, H + 120);
  if (stars > 0) for (const [x, y, size, phase, soft] of starsSeen(see, steep)) {
    ctx.fillStyle = rgba('#eef6ff', stars * soft * (0.62 + 0.38 * Math.sin(1.3 * t + phase)));
    ctx.beginPath();
    ctx.arc(x, y, size, 0, TURN);
    ctx.fill();
  }
  return line;
}

// ── the land from high above ──
const LAND = () => memo('land below the rings', () => {
  const random = prng(2392);
  const fields = [];
  for (let row = 0; row < 15; row++) {
    const [z0, z1] = [130 * 1.22 ** row, 130 * 1.22 ** (row + 1)];
    let x = -2.4 * z1 - 300;
    while (x < 2.4 * z1 + 300) {
      const wide = (0.3 + 0.5 * random()) * z0 + 30;
      fields.push({ x0: x, x1: x + wide, z0, z1, tone: random(), lean: 0.12 * (random() - 0.5) * z0, trees: random() < 0.55 });
      x += wide;
    }
  }
  const towns = [[-1010, 1250, 26], [1010, 1500, 20], [-1450, 2300, 30], [2100, 2500, 34], [330, 2700, 22], [-520, 3300, 24]].map(([x, z, count]) => Array.from({ length: count }, () => [x + 0.16 * z * (random() - 0.5) * (0.4 + random()), 6, z + 0.2 * z * (random() - 0.5), 0.5 + 0.5 * random()]));
  const ridge = (z, low, more) => Array.from({ length: 61 }, (_, i) => [mix(-1.6, 1.6, i / 60) * z, low + more * (0.5 + 0.5 * Math.sin(i * 0.61 + z)) * (0.6 + 0.4 * Math.sin(i * 0.23 + 2)), z]);
  return { fields, towns, ridges: [ridge(9000, 160, 420), ridge(6200, 60, 240)], lowRidges: [ridge(9000, 40, 170), ridge(6200, 10, 90)] };
});
const RIVER = spline([[1500, 5200], [1050, 3600], [1500, 2500], [820, 1700], [920, 1150], [480, 760], [500, 520], [330, 330], [400, 190]], 46);
/**
 * The dark land with fields, a river, lights of small towns, the runway that runs away from us and your house beside it.
 * see = a camera high above it · lamps(i, side) 0..1 = light of the runway · runwayAt = [x, z] of its threshold
 */
export function landBelow(ctx, see, t, { lamps = () => 1, runwayAt = [0, 196] } = {}) {
  const line = horizonOf(see);
  if (line > H + 60) return;
  const { fields, towns, ridges } = LAND();
  const at = (x, z, y = 0) => see([x, y, z]);
  for (const [i, points] of ridges.entries()) form(ctx, [...points.map((point) => see(point)), [W + 900, line + 40], [-900, line + 40]], ['#6a4f9e', '#473d92'][i], sh(0, line + 6, 0, line - 60, ['#a86c9e', '#6a4f9e'][i], 0.7));
  form(ctx, (c) => c.rect(-60, line, W + 120, H + 120 - line), '#1a1d62', sh(0, line - 4, 0, line + 150, '#5b4894', 0.95), sh(0, H + 60, 0, line + 260, '#0c0e3e', 0.9));
  for (const { x0, x1, z0, z1, tone, lean } of fields) {
    const quad = [at(x0 + lean, z1), at(x1 + lean, z1), at(x1, z0), at(x0, z0)];
    if (quad.some((point) => point[3] < 5) || Math.max(quad[1][0], quad[2][0]) < -60 || Math.min(quad[0][0], quad[3][0]) > W + 60 || quad[0][1] > H + 60) continue;
    form(ctx, quad, rgba(['#2c3a8c', '#1f1a5c', '#2e2d78', '#1b2a6a'][Math.floor(4 * tone)], 0.1 + 0.4 * clamp(1 - (z0 - 260) / 2300) * smooth(110, 260, z0)));
  }
  // the river has the last light of the sky in it
  const bank = (side) => RIVER.map(([x, z]) => at(x + side * (9 + 0.004 * z), z));
  const water = [...bank(-1), ...bank(1).toReversed()];
  form(ctx, water, '#6a5db4', sh(0, line, 0, line + 420, '#c58bb0', 0.85));
  for (const { x0, x1, z0, trees } of fields) if (trees && z0 > 230 && z0 < 1900) { // rows of trees between the fields
    const count = Math.max(2, Math.round((x1 - x0) / 9));
    for (let i = 0; i < count; i++) {
      const [x, y, k, deep] = at(mix(x0, x1, (i + 0.5) / count), z0 + 5 * Math.sin(i * 3.7), 3);
      if (deep < 5 || x < -40 || x > W + 40 || y > H + 40 || Math.abs(x0 + (i / count) * (x1 - x0)) < 70) continue;
      const r = k * (3.7 + 1.5 * Math.sin(i * 2.4 + z0));
      ctx.fillStyle = '#10154e';
      ctx.beginPath();
      ctx.ellipse(x, y, 1.15 * r, r, 0, 0, TURN);
      ctx.fill();
      ctx.fillStyle = rgba('#3d3f98', 0.55);
      ctx.beginPath();
      ctx.ellipse(x - 0.3 * r, y - 0.36 * r, 0.62 * r, 0.42 * r, -0.4, 0, TURN);
      ctx.fill();
    }
  }
  for (const [n, town] of towns.entries()) {
    const [x, y, k] = at(...[0, 2].map((axis) => town.reduce((sum, house) => sum + house[axis], 0) / town.length));
    halo(ctx, x, y, 190 * k, '#d9683a', 0.5, { flat: 0.3, op: 'source-over', grain: 0.1 });
    for (const [i, house] of town.entries()) {
      const [hx, hy, hk] = see(house.slice(0, 3));
      ctx.fillStyle = rgba('#ffd28a', house[3] * (0.8 + 0.2 * Math.sin(1.1 * t + i + n)));
      ctx.beginPath();
      ctx.arc(hx, hy, Math.max(1.1, 1.5 * hk), 0, TURN);
      ctx.fill();
    }
  }
  runway(ctx, see, t, { at: runwayAt, left: (i) => lamps(i, -1), right: (i) => lamps(i, 1), reach: 1080 });
  const [hx, hy, hk] = at(-62, runwayAt[1] + 96); // you live there
  halo(ctx, hx, hy - 5 * hk, 26 * hk, '#ff9c3c', 0.8, { flat: 0.6, op: 'source-over', grain: 0.1 });
  ctx.drawImage(yourHouse(), hx - 8.4 * hk, hy - 16 * hk, 17 * hk, 17 * hk);
}
/** The camera high above the land that looks the same way as another one, `high` metres up */
export const above = (see, high = 112) => eye({ at: [see.at[0], high + see.at[1], see.at[2]], pitch: see.pitch, yaw: see.yaw, f: see.f, near: 1 });

// ── what we see from your window: the runway from the side ──
/** The runway lies across, z = its middle · DOWN = x of the place where the planes touch it · HIGH = your window above the ground */
export const RUNWAY = { z: 900, half: 22, lamps: 25, step: 18, long: 620 };
export const DOWN = -150;
export const HIGH = 73;
const lampGlow = (tone) => soft(`glow of a lamp beside the runway ${tone}`, 80, 80, (c) => {
  const g = c.createRadialGradient(40, 40, 0, 40, 40, 38);
  g.addColorStop(0, rgba(tone, 0.95));
  g.addColorStop(0.35, rgba(tone, 0.36));
  g.addColorStop(1, rgba(tone, 0));
  c.fillStyle = g;
  c.fillRect(0, 0, 80, 80);
}, 1, 1);
/**
 * The land with the runway across it. see = a camera that looks along z · lamps(x) 0..1 = light of the lamps at this place · puffs = [[x, seconds since a plane touched the ground there], …]
 * planes(ctx) draws what stands and rolls on the runway · strip = false leaves the runway out: for a camera so high above it that it lies below the picture, where its corners come to lie behind the lens
 */
export function landBeside(ctx, see, t, { lamps = () => 0.6, puffs = [], planes = () => {}, strip: withStrip = true } = {}) {
  const line = horizonOf(see);
  if (line > H + 60) return;
  const { lowRidges } = LAND();
  for (const [i, points] of Math.abs(see.yaw) < 0.9 ? lowRidges.entries() : []) { // they lie straight ahead. Beside the last plane its body hides them, and a part of them is behind the lens
    const seen = points.map((point) => see(point)).filter((point) => point[3] > 400);
    form(ctx, [...seen, [W + 4000, line + 60], [-4000, line + 60]], ['#5f479a', '#40388c'][i], sh(0, line + 6, 0, line - 60, ['#a86c9e', '#6a4f9e'][i], 0.7));
  }
  form(ctx, (c) => c.rect(-60, line, W + 120, H + 120 - line), '#1b1f68', sh(0, line - 4, 0, line + 130, '#5b4894', 0.95), sh(0, line + 520, 0, line + 200, '#0e1145', 0.9));
  const at = (x, z, y = 0) => see([x, y, z]);
  for (const [n, [x, z, wide]] of [[-1500, 5200, 700], [420, 4200, 520], [1750, 5600, 800], [-520, 3000, 260]].entries()) {
    const [hx, hy, k] = at(x, z);
    halo(ctx, hx, hy, wide * 0.8 * k, '#d9683a', 0.55, { flat: 0.1, op: 'source-over', grain: 0.1 });
    for (let i = 0; i < 26; i++) {
      const [px, py, pk] = at(x + wide * Math.sin(i * 12.9 + n) * 0.7, z + 220 * Math.sin(i * 7.3 + n), 8);
      ctx.fillStyle = rgba('#ffd28a', 0.6 + 0.35 * Math.sin(1.2 * t + i * 2 + n));
      ctx.beginPath();
      ctx.arc(px, py, Math.max(1.2, 3 * pk), 0, TURN);
      ctx.fill();
    }
  }
  for (const [z, high, tone, seed] of [[1750, 20, '#242a7c', 3], [1290, 15, '#181d62', 8]]) { // rows of trees behind it
    const row = Array.from({ length: 111 }, (_, i) => {
      const x = mix(-900, 900, i / 110) * (z / 1000);
      return [at(x, z, high * (0.62 + 0.24 * Math.sin(i * 1.31 + seed) + 0.2 * Math.sin(i * 0.47 + 2 * seed))), at(x, z)];
    }).filter(([top, foot]) => Math.min(top[3], foot[3]) > 60); // what is left of the row before the lens: beside the last plane we look along it
    if (row.length < 2) continue;
    const [, foot] = row[Math.floor(row.length / 2)];
    form(ctx, [...row.map(([top]) => top), ...row.map(([, low]) => low).toReversed()], tone, sh(0, foot[1] - high * foot[2] - 6, 0, foot[1], '#5a4aa0', 0.5));
  }
  const { z, half, long } = RUNWAY;
  if (!withStrip || at(0, z + half + 9)[1] > H + 260 || at(0, z - half - 9)[3] < 60) return; // far below us and behind the lens
  const strip = (z0, z1, x0 = -long, x1 = long) => [at(x0, z1), at(x1, z1), at(x1, z0), at(x0, z0)];
  form(ctx, strip(z - half - 9, z + half + 9), '#4b4fae', sh(...at(0, z + half + 9).slice(0, 2), ...at(0, z - half - 9).slice(0, 2), '#8f7fd0', 0.6));
  form(ctx, strip(z - half, z + half), '#1c2163');
  for (let x = -long; x < long; x += 40) form(ctx, strip(z - 0.9, z + 0.9, x, x + 24), rgba(P.cream, 0.75));
  const row = (side, tone) => {
    for (let x = -long; x <= long; x += RUNWAY.step) {
      const lit = clamp(lamps(x));
      const [px, py, k, deep] = at(x, z + side * RUNWAY.lamps, 1);
      if (deep < 4 || px < -80 || px > W + 80 || lit <= 0) continue;
      const r = Math.max(9, 5.2 * k) * (0.7 + 0.6 * lit);
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      ctx.globalAlpha *= 0.4 + 0.6 * lit;
      ctx.drawImage(lampGlow(tone), px - r, py - r, 2 * r, 2 * r);
      ctx.restore();
      ctx.fillStyle = mixHex(tone, '#ffffff', 0.6);
      ctx.beginPath();
      ctx.arc(px, py, Math.max(1.5, 0.5 * k), 0, TURN);
      ctx.fill();
    }
  };
  row(1, '#37bde0');
  planes(ctx);
  for (const [x, since] of puffs) if (since > 0 && since < 0.9) { // the wheels touch the ground
    const [px, py, k] = at(x, z - 3, 2);
    const u = since / 0.9;
    for (const [dx, r] of [[-9, 1], [2, 1.25], [12, 0.8]]) halo(ctx, px + (dx + 26 * u) * k, py - 5 * u * k, (4 + 13 * u) * r * k, '#d9cdf0', 0.8 * (1 - u) ** 1.4, { flat: 0.62, op: 'source-over', grain: 0.12 });
  }
  row(-1, '#ffae4a');
}
/** A plane that flies to the right, seen exactly from the side, with light in all its windows. 60 × 26 metres, its wheels stand at the lower edge minus 3 metres */
const besideUs = () => art('plane beside the runway', 180, 78, (c) => {
  const lens = eye({ at: [0, 9, -900], pitch: -0.01, f: 2700, cx: 90, cy: 42 });
  form(c, (q) => { q.rect(112, 56, 2.4, 11); q.rect(80, 56, 2.4, 11); q.rect(85, 56, 2.4, 11); }, '#3b43a8');
  form(c, (q) => { q.arc(113, 67, 2.8, 0, TURN); q.moveTo(84.6, 67); q.arc(81.4, 67, 3.2, 0, TURN); q.moveTo(89.6, 67); q.arc(86.4, 67, 3.2, 0, TURN); }, '#0d1040');
  plane(c, lens, place({ at: [0, 0, 0], heading: 0 }), { t: 0.6, who: () => 'nobody', bright: 0.12 });
}, 3);
/** Draws it at x, `up` metres above the runway, turned by `climb` (radians), on the lane `aside` metres nearer to us */
export function rolls(ctx, see, x, up, climb, { a = 1, aside = 0 } = {}) {
  const [px, py, k] = see([x, up, RUNWAY.z - aside]);
  if (px < -200 || px > W + 200 || a <= 0) return;
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.translate(px, py);
  ctx.rotate(-climb);
  ctx.drawImage(besideUs(), -30 * k, -23.4 * k, 60 * k, 26 * k);
  ctx.restore();
  if (up > 0.5) halo(ctx, px + 21 * k * Math.cos(climb), py - (7 + 21 * Math.sin(climb)) * k, 13 * k, '#fff0c4', 0.9 * a, { grain: 0.05 }); // its landing light
}

// ── the one that cannot come down ──
/** Its ring: middle, radius, width and height of the band */
export const LAST = { at: [165, 126, 1000], r: 95, w: 5.5, tall: 2.6 };
const SMALLER = 6; // the light round the ring is painted this much smaller and out of focus
const glowSheet = () => memo('light round the last ring', () => canvas(Math.ceil((W + 480) / SMALLER), Math.ceil((H + 480) / SMALLER)));
/**
 * Its ring as a solid hoop, for a camera that comes up to it and may be below, beside or above it, but always outside. We see exactly the sides of it that look at us.
 * wake = the angle at which its plane is: the band is brightest just behind it · a 0..1 = how much of it is there
 */
export function greatRing(ctx, see, { at, r, w, tall }, { wake, a = 1 } = {}) {
  if (a <= 0) return;
  const inner = r - w;
  const line = (radius, height, from, end) => Array.from({ length: 145 }, (_, i) => {
    const angle = mix(from, end, i / 144);
    return see([at[0] + radius * Math.cos(angle), at[1] + height, at[2] + radius * Math.sin(angle)]);
  }).filter((point) => point[3] > 0.4);
  const flat = (one, other, height, from = 0, end = TURN) => [...line(one, height, from, end), ...line(other, height, from, end).reverse()];
  const wall = (radius, from, end) => [...line(radius, tall / 2, from, end), ...line(radius, -tall / 2, from, end).reverse()];
  const [dx, up, dz] = see.at.map((value, i) => value - at[i]);
  const [away, towards] = [Math.hypot(dx, dz), Math.atan2(dz, dx)];
  const [left, right] = [Math.PI, 0].map((angle) => see([at[0] + r * Math.cos(angle), at[1], at[2] + r * Math.sin(angle)]));
  const nearest = see([at[0] + r * Math.cos(towards), at[1], at[2] + r * Math.sin(towards)]);
  ctx.save();
  ctx.globalAlpha *= a;
  const [picture, c] = glowSheet();
  const size = w * Math.sqrt(nearest[2] * see(at)[2]); // its width in px, somewhere between its near and its far side
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (const [reach, strength] of [[0.4, 0.75], [1.5, 0.9]]) {
    c.reset();
    c.filter = `blur(${clamp((reach * size) / SMALLER, 1.2, 40)}px)`;
    c.setTransform(1 / SMALLER, 0, 0, 1 / SMALLER, 240 / SMALLER, 240 / SMALLER);
    c.fillStyle = '#1fa3d6';
    c.beginPath();
    trace(c, flat(r + 0.1 * w, inner - 0.1 * w, 0));
    c.fill();
    ctx.save();
    ctx.globalAlpha *= strength;
    ctx.drawImage(picture, -240, -240, picture.width * SMALLER, picture.height * SMALLER);
    ctx.restore();
  }
  ctx.restore();
  const shading = [
    sh(right[0], right[1], mix(right[0], left[0], 0.75), left[1], P.c3, 0.75),
    sh(mix(left[0], right[0], -0.16), left[1], mix(left[0], right[0], 0.5), right[1], P.c0, 0.9)]; // the light starts well outside the band: where it starts there is a hairline
  const hidden = Math.acos(clamp(inner / away));
  form(ctx, wall(inner, towards + hidden, towards + TURN - hidden), mixHex(P.c3, P.c2, 0.45), sh(right[0], right[1], left[0], left[1], P.c4, 0.4)); // its inside, on the far half
  if (Math.abs(up) > tall / 2) {
    const face = (Math.sign(up) * tall) / 2;
    form(ctx, flat(r, inner, face), P.c2, ...shading);
    if (wake !== undefined) { // many thin layers, so that it has no edges
      ctx.fillStyle = rgba('#f2feff', 0.045);
      for (let i = 0; i < 24; i++) {
        ctx.beginPath();
        trace(ctx, flat(r - 0.06 * w, inner + 0.2 * w, face, wake + 0.34 * (i / 24), wake + 0.36 + 1.5 * (1 - i / 24) ** 1.5));
        ctx.fill();
      }
    }
    form(ctx, flat(inner + 0.17 * w, inner, face), P.c0); // the inner edge is the brightest line
    form(ctx, flat(r, r - 0.05 * w, face), rgba(mixHex(P.c2, P.c0, 0.8), 0.85));
  }
  const half = Math.acos(clamp(r / away));
  form(ctx, wall(r, towards - half, towards + half), mixHex(P.c2, P.c3, 0.35), ...shading);
  ctx.restore();
}
/** Where it flies: round and round. noon = when it is on the side that is nearest to us, there it flies to the left and shows us its left side */
export function lastPlane(t, noon) {
  const angle = -Math.PI / 2 - 0.42 * (t - noon);
  const radius = LAST.r - LAST.w / 2;
  return { angle, where: place({ at: [LAST.at[0] + radius * Math.cos(angle), LAST.at[1] + 4.6, LAST.at[2] + radius * Math.sin(angle)], heading: angle - Math.PI / 2, bank: -0.1 }) };
}
