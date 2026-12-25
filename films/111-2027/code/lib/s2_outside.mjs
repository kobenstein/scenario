// The night over the runway, for every camera: from straight below (2.39: stars, two rings) up to high above the land, where the runway runs to the horizon between the two rings.
// In metres, y up, z away from us, the ground is y = 0.
import { clamp, form, H, halo, limb, memo, mix, mixHex, P, prng, rgba, sh, spline, trace, W } from '../../../../bausatz/index.mjs';
import { eye } from './eye.mjs';
import { smooth } from './passage.mjs';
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
const STARS = () => memo('stars over the runway', () => {
  const random = prng(2390);
  return Array.from({ length: 560 }, () => {
    const [round, up] = [random() * TURN, Math.asin(0.02 + 0.98 * random())];
    return { to: [9000 * Math.cos(up) * Math.sin(round), 9000 * Math.sin(up), 9000 * Math.cos(up) * Math.cos(round)], size: 1 + 2.1 * random() ** 4, phase: random() * 7, soft: smooth(0.04, 0.3, up) };
  });
});
/** Where the stars stand on the screen, as [x, y, size]. Stars that are not in the picture are left out */
export const starsSeen = (see) => STARS().flatMap(({ to, size, phase, soft }) => {
  const [x, y, , deep] = see(to.map((value, i) => value + see.at[i]));
  return deep > 1 && x > -20 && x < W + 20 && y > -20 && y < H + 20 ? [[x, y, size, phase, soft]] : [];
});
/** The height of the horizon on the screen, far below the picture if we look up */
export const horizonOf = (see) => (see.pitch > 1.2 ? H + 6000 : H / 2 + see.f * Math.tan(see.pitch));

/** The sky for any camera. stars 0..1 = how bright they are. Returns the height of the horizon */
export function night(ctx, see, t, { stars = 1 } = {}) {
  const g = ctx.createLinearGradient(0, -60, 0, H + 60);
  for (let i = 0; i <= 24; i++) {
    const up = see.pitch + Math.atan((H / 2 - mix(-60, H + 60, i / 24)) / see.f);
    g.addColorStop(i / 24, skyAt(up > Math.PI / 2 ? Math.PI - up : up));
  }
  ctx.fillStyle = g;
  ctx.fillRect(-60, -60, W + 120, H + 120);
  if (stars > 0) for (const [x, y, size, phase, soft] of starsSeen(see)) {
    ctx.fillStyle = rgba('#eef6ff', stars * soft * (0.62 + 0.38 * Math.sin(1.3 * t + phase)));
    ctx.beginPath();
    ctx.arc(x, y, size, 0, TURN);
    ctx.fill();
  }
  return horizonOf(see);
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
  return { fields, towns, ridges: [ridge(9000, 160, 420), ridge(6200, 60, 240)] };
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
  for (const { x0, x1, z0, trees } of fields) if (trees && z0 < 1900) { // rows of trees between the fields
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
