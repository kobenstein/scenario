// The airfield at night, just after rain: the place of 5.09 to 5.16. Sky, wet concrete that mirrors every light, the two rows of lamps, and the switch of the FDA beside them.
// Metres, y up, z away from us. The runway lies along z, left the cyan row, right the golden one. The switch stands at [0, 0] and looks at the runway.
import { circlePts, clamp, form, H, halo, lin, mix, mixHex, orb, P, prng, rgba, sh, spline, trace, W } from '../../../../bausatz/index.mjs';
import { eye } from './eye.mjs';
import { CYAN, GOLD } from './runway.mjs';
import { night } from './s2_outside.mjs';
import { once } from './s5_teile.mjs';
import { HINGE, leverAt } from './switch.mjs';

const TURN = 2 * Math.PI;
/** How far the board of the switch looks to our left */
export const TURNED = 1.2;
export const SWITCH = leverAt([0, 0], TURNED);
/** The hinge of the blade. All rings of 5.09 stand round the line through it */
export const HEART = SWITCH.put([0.2, HINGE, -0.72]);
/** The yaw of a camera that sees the way of the blade as a circle */
export const SIDEWAYS = TURNED - Math.PI / 2;
export const F = 1500;
/** The middle of the runway, how far its lamps stand from there, from lamp to lamp, the first one */
export const RUNWAY = { x: -14, half: 9, step: 9, from: -58, count: 74 };

/** A camera that always looks at the hinge: yaw, pitch, metres away from it, and where on the screen the hinge lies */
export function onTheHinge({ yaw, pitch = 0, away, x, y, f = F }) {
  const ahead = [Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch)];
  return eye({ at: HEART.map((value, i) => value - away * ahead[i]), yaw, pitch, f, cx: x, cy: y, near: 0.15 });
}

/** A line on the ground as a strip `wide` metres across, cut off in front of the lens. null = nothing to see */
function strip(see, [x0, z0], [x1, z1], wide) {
  const near = 0.5;
  const deep = (x, z) => see([x, 0, z])[3];
  let [a, b] = [[x0, z0], [x1, z1]];
  let [da, db] = [deep(...a), deep(...b)];
  if (da < near && db < near) return null;
  if (da > db) { [a, b] = [b, a]; [da, db] = [db, da]; }
  if (da < near) { const u = (near - da) / (db - da); a = [mix(a[0], b[0], u), mix(a[1], b[1], u)]; }
  const long = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const [nx, nz] = [(-(b[1] - a[1]) / long) * wide / 2, ((b[0] - a[0]) / long) * wide / 2];
  return [see([a[0] + nx, 0, a[1] + nz]), see([b[0] + nx, 0, b[1] + nz]), see([b[0] - nx, 0, b[1] - nz]), see([a[0] - nx, 0, a[1] - nz])];
}

const puddles = () => once('puddles', () => {
  const random = prng(5090);
  return Array.from({ length: 120 }, () => {
    const [x, z, r] = [mix(-62, 46, random()), mix(-62, 120, random()), 0.7 + 2.6 * random() ** 2];
    const ring = Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * TURN; const own = r * (0.72 + 0.5 * random()); return [x + 1.5 * own * Math.cos(a), z + 0.9 * own * Math.sin(a)]; });
    return { x, z, r, ring };
  });
});
/** The outlines of the puddles on the screen, with their distance */
export function puddlesSeen(see) {
  return puddles().flatMap(({ x, z, r, ring }) => {
    const [sx, sy, k, deep] = see([x, 0, z]);
    if (deep < r * 1.7 + 0.8 || deep > 110 || sx < -2 * r * k || sx > W + 2 * r * k || sy > H + r * k) return [];
    return [{ deep, points: ring.map(([px, pz]) => see([px, 0, pz]).slice(0, 2)) }];
  });
}

/**
 * Sky and wet ground. Returns the height of the horizon on the screen.
 * stars 0..1 · warm 0..1 = how much golden light lies on the ground
 */
export function field(ctx, see, t, { stars = 1, warm = 0 } = {}) {
  const line = night(ctx, see, t, { stars });
  const ground = (c) => c.rect(-60, line, W + 120, H + 120 - line);
  if (line > H + 60) return line;
  form(ctx, ground, '#1a1f6a', sh(0, line - 6, 0, line + 260, '#a4709f', 0.9), sh(0, line + 720, 0, line + 170, '#0a0d38', 0.95));
  ctx.fillStyle = rgba('#a4709f', 0.9); // the horizon lies between two pixels: without this the dark ground shows as a hair
  ctx.fillRect(-60, line - 0.5, W + 120, 2);
  // the concrete is laid in large plates
  const [cx, , cz] = see.at;
  const joints = { near: [], far: [] };
  const size = 6.5;
  for (let i = -13; i <= 13; i++) {
    const [x, z] = [(Math.round(cx / size) + i) * size, (Math.round(cz / size) + i) * size];
    for (const points of [strip(see, [x, cz - 84], [x, cz + 84], 0.09), strip(see, [cx - 84, z], [cx + 84, z], 0.09)]) {
      if (points) joints[Math.abs(i) < 4 ? 'near' : 'far'].push(points);
    }
  }
  form(ctx, (c) => joints.far.forEach((points) => trace(c, points)), rgba('#0a0d3a', 0.45));
  form(ctx, (c) => joints.near.forEach((points) => trace(c, points)), rgba('#080b34', 0.7));
  // puddles: here the sky lies on the ground
  const wet = puddlesSeen(see);
  for (const [from, to, colour] of [[34, 110, '#7f5da2'], [14, 34, '#4f479a'], [0, 14, '#2f3587']]) form(ctx, (c) => wet.forEach(({ deep, points }) => { if (deep > from && deep <= to) trace(c, points); }), rgba(colour, 0.62));
  if (warm > 0) halo(ctx, W / 2, line + 330, 1300, '#ff9a4a', 0.2 * warm, { flat: 0.32, grain: 0.35 });
  return line;
}

/** A light above the wet ground, mirrored in it: a streak that runs towards us. [x, y, z] = the light, r = its size in metres */
export function streak(ctx, see, [x, y, z], r, colour, a, { long = 2.4 } = {}) {
  if (a <= 0) return;
  const [mx, my, k, deep] = see([x, -y, z]);
  if (deep < 0.8 || my > H + 500 || mx < -300 || mx > W + 300) return;
  const foot = see([x, 0, z])[1];
  const size = Math.max(3, r * k);
  halo(ctx, mx, my + 0.35 * long * size, long * size + 0.5 * (my - foot), colour, a, { flat: Math.min(1, (0.8 * size) / (long * size + 0.5 * (my - foot))), rot: Math.PI / 2, grain: size > 14 ? 0.35 : 0 });
}

/** One lamp beside the runway: a short post with a glass dome. Far away only its light is left */
export function runwayLamp(ctx, see, [x, z], lit, [tone, glow]) {
  const [bx, by, k, deep] = see([x, 0, z]);
  const beside = Math.max(-bx, bx - W); // so many px it stands outside of the picture
  if (deep < 1.1 || beside > 1900) return;
  const [hx, hy] = see([x, 0.85, z]);
  const away = lin(0.9, 3.2, deep) * lin(1900, 500, beside); // it goes out before it passes the lens, and far beside the picture too, or its glow would come in at once
  if (lit > 0) {
    streak(ctx, see, [x, 0.85, z], 0.55, glow, 0.62 * lit * away);
    halo(ctx, bx, by, 3.4 * k, glow, 0.42 * lit * away, { flat: 0.2, grain: k > 40 ? 0.3 : 0 });
    halo(ctx, hx, hy, Math.max(6, 2.1 * k), glow, 0.9 * lit * away, { grain: k > 60 ? 0.2 : 0 });
  }
  if (beside > 700) return;
  const r = 0.27 * k;
  const off = '#454b9c';
  const colour = mixHex(off, mixHex(tone, '#ffffff', 0.5), Math.round(lit * 10) / 10);
  if (r < 3) { form(ctx, circlePts(hx, hy, Math.max(1.2, r * (1 + 0.8 * lit)), 10), colour); return; }
  form(ctx, (c) => c.rect(bx - 0.06 * k, hy, 0.12 * k, by - hy), '#262c7c');
  form(ctx, (c) => c.ellipse(bx, by, 0.24 * k, 0.07 * k, 0, 0, 7), '#262c7c');
  form(ctx, (c) => c.roundRect(hx - 0.3 * k, hy - 0.05 * k, 0.6 * k, 0.17 * k, 0.05 * k), '#7c84d8', sh(hx - 0.3 * k, hy, hx + 0.2 * k, hy, '#3b41a4', 0.8));
  form(ctx, (c) => { c.moveTo(hx - 0.25 * k, hy); c.arc(hx, hy, 0.25 * k, Math.PI, 0); c.closePath(); }, colour, lit > 0 && orb(hx, hy - 0.08 * k, 0.24 * k, '#ffffff', 0.95 * lit), lit < 0.5 && sh(hx - 0.25 * k, hy - 0.2 * k, hx, hy, '#aab0f2', 0.7));
}
/** Where lamp i of a row stands: side −1 = cyan, 1 = gold */
export const lampAt = (side, i) => [RUNWAY.x + side * RUNWAY.half, RUNWAY.from + i * RUNWAY.step];
/** Both rows. cyan(z), gold(z) 0..1 = their light at a place along the runway · among = [[z, draw(ctx)], …] things between the lamps */
export function lampRows(ctx, see, { cyan = () => 0, gold = () => 0, paint = 1, among = [] } = {}) {
  const waiting = among.toSorted(([one], [other]) => other - one);
  if (paint > 0) {
    const marks = [];
    for (let z = RUNWAY.from; z < 330; z += 15) { const points = strip(see, [RUNWAY.x, z], [RUNWAY.x, z + 8.5], 0.5); if (points) marks.push(points); }
    for (const side of [-1, 1]) { const points = strip(see, [RUNWAY.x + side * (RUNWAY.half - 1.6), RUNWAY.from - 60], [RUNWAY.x + side * (RUNWAY.half - 1.6), 640], 0.35); if (points) marks.push(points); }
    form(ctx, (c) => marks.forEach((points) => trace(c, points)), rgba('#cfd0f6', 0.75 * paint));
  }
  for (let i = RUNWAY.count - 1; i >= 0; i--) {
    while (waiting.length && waiting[0][0] > lampAt(1, i)[1]) waiting.shift()[1](ctx);
    for (const [side, light, tones] of [[-1, cyan, CYAN], [1, gold, GOLD]]) {
      const place = lampAt(side, i);
      runwayLamp(ctx, see, place, clamp(light(place[1])), tones);
    }
  }
  for (const [, draw] of waiting) draw(ctx);
}

/** Both rows seen from far away, two strings of pearls. cyan(z), gold(z) 0..1 = their light, goldSize = how much larger the golden ones are, white = how pale the lamps are. An unlit lamp is a small dull dot */
export function pearls(ctx, see, { cyan = () => 1, gold = () => 1, size = 1, goldSize = 1, white = 0.6 } = {}) {
  for (const [side, [tone, glow], light, more] of [[1, GOLD, gold, goldSize], [-1, CYAN, cyan, 1]]) {
    const lamps = Array.from({ length: RUNWAY.count }, (_, i) => { const [x, z] = lampAt(side, i); const [sx, sy, k, deep] = see([x, 1, z]); return { x: sx, y: sy, k: k * size * more, deep, lit: Math.round(8 * clamp(light(z))) / 8 }; })
      .filter(({ x, y, deep }) => deep > 1 && x > -40 && x < W + 40 && y < H + 40);
    const dots = (list, more = 1) => (c) => { for (const { x, y, k } of list) { const r = more * Math.max(1.8, 0.55 * k); c.moveTo(x + r, y); c.arc(x, y, r, 0, TURN); } };
    form(ctx, dots(lamps.filter(({ lit }) => lit < 1), 0.9), side > 0 ? '#6f5c8e' : '#4b62a8');
    for (const { x, y, k, lit } of lamps) if (lit > 0) halo(ctx, x, y, 4.4 * k, glow, 0.85 * lit, { grain: 0 });
    form(ctx, dots(lamps.filter(({ lit }) => lit >= 0.5)), mixHex(tone, '#ffffff', white));
  }
}

/** Woods or hills far behind everything, always as far away from the camera, and in front of them dark ground, so that lamps and towers stand on something. rows = [[metres away, lowest top, how much more the highest, how many tops], …], the farthest first */
export function farWood(ctx, see, rows, { tones = ['#4a3d8e', '#272a72'], ground = 0.92, deep = 210 } = {}) {
  const { at, yaw } = see;
  const there = (far, aside, up) => see([at[0] + far * Math.sin(yaw) + aside * Math.cos(yaw), up, at[2] + far * Math.cos(yaw) - aside * Math.sin(yaw)]);
  const line = there(1e6, 0, at[1])[1];
  if (line > H + 60) return;
  for (const [n, [far, low, more, count = 150]] of rows.entries()) {
    const tops = once(`far wood ${far} ${low} ${more}`, () => {
      const random = prng(5161 + 7 * n);
      return Array.from({ length: count }, (_, i) => [(i / (count - 1) - 0.5) * 2.1 * far, low + more * random() * (0.55 + 0.45 * Math.sin((i * 46) / count + far))]);
    }).map(([aside, up]) => there(far, aside, up).slice(0, 2));
    const foot = Math.max(line + 2, there(far, 0, 0)[1]);
    form(ctx, [...spline(tops, 2), [W + 900, foot], [-900, foot]], tones[n], sh(0, foot, 0, foot - 40, mixHex(tones[n], '#8a5fa6', 0.3), 0.6));
  }
  const g = ctx.createLinearGradient(0, line + 1, 0, line + deep);
  for (const [share, a] of [[0, 1], [0.35, 0.65], [1, 0]]) g.addColorStop(share, rgba('#1f216c', ground * a));
  ctx.fillStyle = g;
  ctx.fillRect(-60, line + 1, W + 120, deep);
}

/** Draws something once more upside down in the wet ground: line = the height on the screen where it touches the ground, a = how clearly the ground mirrors it */
export function mirrored(ctx, line, a, draw, { from = line } = {}) {
  if (a <= 0 || from > H + 60) return;
  ctx.save();
  ctx.beginPath();
  ctx.rect(-60, from, W + 120, H + 120 - from);
  ctx.clip();
  ctx.globalAlpha *= a;
  ctx.translate(0, 2 * line);
  ctx.scale(1, -1);
  draw(ctx);
  ctx.restore();
}
