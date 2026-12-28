// What the pictures of part 4b (4.25 to 4.55) share: the fine line of gold, pictures bent onto any four corners, the gloom away from the lamp. The things live in one file per place, lib/s4b_*.mjs.
// The camera that may stand anywhere, sheets, arms and shadows come from part 4a: metres, X right, Y up, Z towards us.
import {
  clamp, form, H, halo, limb, lin, mix, mixHex, s2, sh, trace, W,
} from '../../../../bausatz/index.mjs';
import { hand } from '../../../../bausatz/hands.mjs';
import { sheet, way as plainWay } from './s4a_parts.mjs';
import { GOLD } from './look.mjs';
import { stone } from './path.mjs';
import { spotAt, spotPts } from './scan.mjs';

export {
  ALL, arm, between, block, box, camera, contact, dim, hull, laid, mid, shadowOn, sheet, turnBy,
} from './s4a_parts.mjs';
const SEAM = 0.07; // share of a way at its beginning and its end
/** way() of part 4a with soft seams: the first frames grow out of exactly the old picture, the last ones settle into exactly the new one, so nothing jumps where a thing changes hands */
export function way(lead, dur, draw) { // a function, because s4b_ear.mjs calls it while this file is still being read
  return plainWay(lead, dur, (ctx, u, parts) => {
    if (u <= 0) return parts.before(ctx);
    if (u >= 1) return parts.after(ctx);
    draw(ctx, u, parts);
    const [old, fresh] = [1 - s2(lin(0, SEAM, u)), s2(lin(1 - SEAM, 1, u))];
    if (old > 0 || fresh > 0) {
      ctx.save();
      ctx.globalAlpha *= Math.max(old, fresh);
      ctx.drawImage(sheet(2, old > 0 ? parts.before : parts.after), 0, 0);
      ctx.restore();
    }
    return null;
  });
}
/** The stage for the clip in row 4.44: audio/clip_stage.mjs looks for it here */
export { stageC8 } from './s4b_ear.mjs';
/** Place one, cut in stone like its slab */
export const numbers = { 1: (ctx, x, y, h) => stone(ctx, '1', x, y, h) };

/** How much larger than the spot the fine line runs, the same as in lib/scan.mjs */
export const ROUND = 1.75;
/** A hair of gold along any closed outline. u 0..1 = how much of it is drawn, wide = its core in px, glow 0..1 = its shine on what lies below */
export function hair(ctx, ring, u, { wide = 5, glow = 1, colour = GOLD.light } = {}) {
  if (u <= 0) return;
  const count = ring.length;
  const tip = clamp(u) * count;
  const there = Array.from({ length: Math.floor(tip) + 1 }, (_, i) => ring[i % count]);
  const [a, b] = [ring[Math.floor(tip) % count], ring[(Math.floor(tip) + 1) % count]];
  there.push([mix(a[0], b[0], tip % 1), mix(a[1], b[1], tip % 1)]);
  const xs = ring.map(([x]) => x);
  const ys = ring.map(([, y]) => y);
  const [cx, cy] = [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2];
  halo(ctx, cx, cy, (Math.max(...xs) - Math.min(...xs)) * 1.15, GOLD.base, 0.34 * glow * u, { grain: 0.12 });
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (const [size, tone, alpha] of [[4.4, GOLD.base, 0.12], [2.5, GOLD.base, 0.2], [1, colour, 1]]) {
    ctx.save();
    ctx.globalAlpha *= alpha * Math.min(1, u * 12);
    ctx.lineWidth = wide * size;
    ctx.strokeStyle = tone;
    ctx.beginPath();
    trace(ctx, there, false);
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}
/** That line round the spot of the scan whose middle is (x, y), w px wide */
export const fineLine = (ctx, x, y, w, u, options) => hair(ctx, spotPts(x, y, w, ROUND, 96), u, options);
/** Middle of a scan w px wide whose spot lies at the screen point (sx, sy) */
export const scanAt = ([sx, sy], w) => { const [dx, dy] = spotAt(0, 0, w); return [sx - dx, sy - dy]; };

/** What maps the unit square onto four screen points a b c d (upper left, upper right, lower right, lower left) as a flat thing in the room would lie there */
export function quadMap([a, b, c, d]) {
  const sx = a[0] - b[0] + c[0] - d[0];
  const sy = a[1] - b[1] + c[1] - d[1];
  const [dx1, dx2, dy1, dy2] = [b[0] - c[0], d[0] - c[0], b[1] - c[1], d[1] - c[1]];
  const det = dx1 * dy2 - dx2 * dy1 || 1e-9;
  const g = (sx * dy2 - dx2 * sy) / det;
  const h = (dx1 * sy - sx * dy1) / det;
  return (u, v) => {
    const w = g * u + h * v + 1;
    return [((b[0] - a[0] + g * b[0]) * u + (d[0] - a[0] + h * d[0]) * v + a[0]) / w, ((b[1] - a[1] + g * b[1]) * u + (d[1] - a[1] + h * d[1]) * v + a[1]) / w];
  };
}
/** Bends a picture onto four screen points. nu, nv = cells, more where the perspective is strong. crop = [x, y, w, h] of the picture in its own px */
/** over = how many px every cell reaches beyond its edge, more where the picture is steeply bent */
export function onQuad(ctx, picture, corners, { nu = 12, nv = 8, over = 0.7, crop = [0, 0, picture.width, picture.height] } = {}) {
  const place = quadMap(corners);
  const [left, top, wide, high] = crop;
  for (let j = 0; j < nv; j++) {
    for (let i = 0; i < nu; i++) {
      const [a, b, c, d] = [place(i / nu, j / nv), place((i + 1) / nu, j / nv), place((i + 1) / nu, (j + 1) / nv), place(i / nu, (j + 1) / nv)];
      const xs = [a[0], b[0], c[0], d[0]];
      const ys = [a[1], b[1], c[1], d[1]];
      if (Math.max(...xs) < -40 || Math.min(...xs) > W + 40 || Math.max(...ys) < -40 || Math.min(...ys) > H + 40) continue;
      const [sw, shigh] = [wide / nu, high / nv];
      const ax = [(b[0] - a[0] + c[0] - d[0]) / 2, (b[1] - a[1] + c[1] - d[1]) / 2];
      const ay = [(d[0] - a[0] + c[0] - b[0]) / 2, (d[1] - a[1] + c[1] - b[1]) / 2];
      const [mx, my] = [(xs[0] + xs[1] + xs[2] + xs[3]) / 4, (ys[0] + ys[1] + ys[2] + ys[3]) / 4];
      ctx.save();
      ctx.transform(ax[0] / sw, ax[1] / sw, ay[0] / shigh, ay[1] / shigh, mx - (ax[0] + ay[0]) / 2, my - (ax[1] + ay[1]) / 2);
      const [px, py] = [over * (sw / (Math.hypot(...ax) || 1)), over * (shigh / (Math.hypot(...ay) || 1))]; // a hair wider than its cell, or the seams show
      const [x0, y0, x1, y1] = [Math.max(0, i * sw - px), Math.max(0, j * shigh - py), Math.min(wide, (i + 1) * sw + px), Math.min(high, (j + 1) * shigh + py)];
      ctx.drawImage(picture, left + x0, top + y0, x1 - x0, y1 - y0, x0 - i * sw, y0 - j * shigh, x1 - x0, y1 - y0);
      ctx.restore();
    }
  }
}

/** onQuad() for an upright surface that runs steeply into the depth, a wall or the side of a train: upright strips, all `step` px wide on the screen, so neither seams nor teeth show */
export function onWallQuad(ctx, picture, corners, { step = 7, nv = 3, over = 1.6, crop = [0, 0, picture.width, picture.height] } = {}) {
  const place = quadMap(corners);
  const [left, top, wide, high] = crop;
  const [p, r, q] = [0, 0.5, 1].map((u) => place(u, 0.5)[0]);
  const g = Math.abs(r - q) < 1e-6 ? 0 : (p + q - 2 * r) / (r - q);
  const share = (x) => clamp((p - x) / (x * g - (q * (1 + g) - p) || 1e-9)); // which part of the wall lies at x
  const [from, to] = [clamp(Math.min(p, q), -80, W + 80), clamp(Math.max(p, q), -80, W + 80)];
  const count = Math.max(1, Math.ceil((to - from) / step));
  for (let i = 0; i < count; i++) {
    const [ua, ub] = [share(mix(from, to, i / count)), share(mix(from, to, (i + 1) / count))].sort((a, b) => a - b);
    if (ub - ua < 1e-7) continue;
    for (let j = 0; j < nv; j++) {
      const [va, vb] = [j / nv, (j + 1) / nv];
      const [a, b, c, d] = [place(ua, va), place(ub, va), place(ub, vb), place(ua, vb)];
      const [sw, shigh] = [(ub - ua) * wide, (vb - va) * high];
      const ax = [(b[0] - a[0] + c[0] - d[0]) / 2, (b[1] - a[1] + c[1] - d[1]) / 2];
      const ay = [(d[0] - a[0] + c[0] - b[0]) / 2, (d[1] - a[1] + c[1] - b[1]) / 2];
      const [mx, my] = [(a[0] + b[0] + c[0] + d[0]) / 4, (a[1] + b[1] + c[1] + d[1]) / 4];
      const [px, py] = [over * (sw / (Math.hypot(...ax) || 1)), over * (shigh / (Math.hypot(...ay) || 1))];
      const [x0, y0, x1, y1] = [Math.max(0, ua * wide - px), Math.max(0, va * high - py), Math.min(wide, ub * wide + px), Math.min(high, vb * high + py)];
      ctx.save();
      ctx.transform(ax[0] / sw, ax[1] / sw, ay[0] / shigh, ay[1] / shigh, mx - (ax[0] + ay[0]) / 2, my - (ax[1] + ay[1]) / 2);
      ctx.drawImage(picture, left + x0, top + y0, x1 - x0, y1 - y0, x0 - ua * wide, y0 - va * high, x1 - x0, y1 - y0);
      ctx.restore();
    }
  }
}

/** Runs draw inside an outline: list of points or a function that draws the path */
export function inside(ctx, path, draw) {
  ctx.save();
  ctx.beginPath();
  if (typeof path === 'function') path(ctx);
  else trace(ctx, path);
  ctx.clip();
  draw(ctx);
  ctx.restore();
}
/** Draws a picture through something that opens: `picture` is a finished sheet, so no bright hairline stays at the edge */
export const through = (ctx, path, picture, alpha = 1) => inside(ctx, path, (c) => {
  c.globalAlpha *= alpha;
  c.drawImage(picture, 0, 0);
});

/** Everything far from the lamp at (x, y) sinks into shadow. near, far = px where it begins and where it is deepest, a = how deep, tone = the colour of the dark */
export function gloom(ctx, x, y, { near = 260, far = 1250, a = 0.6, tone = '#2b2f66' } = {}) {
  if (a <= 0) return;
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.globalCompositeOperation = 'multiply';
  const dark = ctx.createRadialGradient(x, y, near, x, y, far);
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(tone.slice(i, i + 2), 16));
  for (const [at, deep] of [[0, 0], [0.25, 0.28], [0.55, 0.72], [1, 1]]) dark.addColorStop(at, `rgb(${[r, g, b].map((v) => Math.round(mix(255, v, deep))).join(',')})`);
  ctx.fillStyle = dark;
  ctx.fillRect(-W, -H, 3 * W, 3 * H);
  ctx.restore();
}
/** A look for arm(): its light edge is pulled towards the colour of the coat. An arm is narrow, and pale light over all of it looks like a hole in the sleeve */
export const calm = (look, share = 0.42) => ({ ...look, coat: [look.coat[0], mixHex(look.coat[0], look.coat[1], share), look.coat[2]] });
/**
 * An arm close to us that ends in a real hand, in one piece: shoulder, elbow and palm are places on the picture, wide = half of its width at the shoulder, size = length of the hand.
 * The upper arm lies over the end of the forearm, so the elbow is round. holding(ctx) paints what the hand holds, between its fingers and its thumb. Everything else as in hand()
 */
export function handArm(ctx, look, [sx, sy], elbow, [x, y], wide, size, { holding = null, ...options } = {}) {
  const [coat, light, dark] = look.coat;
  const all = { look, elbow, l: 1, r: 0.15, shade: 0.8, sleeve: 40, ...options };
  if (holding) {
    hand(ctx, x, y, size, { ...all, only: 'behind' });
    holding(ctx);
    hand(ctx, x, y, size, { ...all, only: 'before' });
  } else hand(ctx, x, y, size, all);
  const side = all.l >= all.r ? -1 : 1;
  const edge = (side < 0 ? Math.min : Math.max)(sx, elbow[0]) + side * wide;
  form(ctx, limb([[sx, sy], [mix(sx, elbow[0], 0.5), mix(sy, elbow[1], 0.5)], elbow], [wide, wide * 0.94, wide * 0.8]), coat,
    sh(sx - side * wide * 1.4, mix(sy, elbow[1], 0.8), sx + side * wide * 0.2, sy, dark, all.shade), sh(edge, elbow[1], edge - side * wide * 0.9, mix(sy, elbow[1], 0.6), light, 0.5));
}
/** 0 → 1 → 0: comes between a and b, goes between c and d */
export const during = (t, a, b, c, d) => { const u = Math.min(lin(a, b, t), 1 - lin(c, d, t)); return u * u * (3 - 2 * u); };
/** A blade of grass bends to one side: a tapered stroke from its foot */
export const blade = (c, x, y, long, bend, wide, colour) => form(c, (q) => {
  q.moveTo(x - wide, y);
  q.quadraticCurveTo(x - wide * 0.4 + bend * 0.2, y - long * 0.6, x + bend, y - long);
  q.quadraticCurveTo(x + wide * 0.8 + bend * 0.25, y - long * 0.5, x + wide, y);
  q.closePath();
}, colour);

/** How far it is from c in the direction (dx, dy) to the edge of a closed outline that lies round c */
function ray(points, [cx, cy], dx, dy) {
  let far = 1;
  for (let i = 0; i < points.length; i++) {
    const [ax, ay] = points[i];
    const [bx, by] = points[(i + 1) % points.length];
    const [ex, ey] = [bx - ax, by - ay];
    const det = dx * -ey + ex * dy;
    if (Math.abs(det) < 1e-9) continue;
    const r = ((ax - cx) * -ey + ex * (ay - cy)) / det;
    const s = (dx * (ay - cy) - dy * (ax - cx)) / det;
    if (r > far && s >= -0.001 && s <= 1.001) far = r;
  }
  return far;
}
/** The outline of a thing that swells and keeps its shape until the whole picture lies inside, e 0..1. at = [x, y] it swells from, else its middle */
export function swelling(points, e, at = [0, 1].map((k) => points.reduce((sum, p) => sum + p[k], 0) / points.length)) {
  const inner = Math.min(...Array.from({ length: 24 }, (_, i) => ray(points, at, Math.cos((i / 24) * 2 * Math.PI), Math.sin((i / 24) * 2 * Math.PI))));
  const far = Math.max(...[[0, 0], [W, 0], [W, H], [0, H]].map(([x, y]) => Math.hypot(x - at[0], y - at[1])));
  const k = Math.exp(Math.log(Math.max(1, (far + 60) / inner)) * e);
  return points.map(([x, y]) => [at[0] + (x - at[0]) * k, at[1] + (y - at[1]) * k]);
}
const EDGE = [[-60, -60], [W + 60, -60], [W + 60, H + 60], [-60, H + 60]];
/** The outline of a thing that widens until it holds the whole picture, e 0..1: the new world spreads out of that thing */
export function spreading(points, e, count = 120) {
  const xs = points.map(([x]) => x);
  const ys = points.map(([, y]) => y);
  const c = [clamp((Math.min(...xs) + Math.max(...xs)) / 2, 0, W), clamp((Math.min(...ys) + Math.max(...ys)) / 2, 0, H)];
  return Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * 2 * Math.PI;
    const [dx, dy] = [Math.cos(angle), Math.sin(angle)];
    const r = mix(ray(points, c, dx, dy), ray(EDGE, c, dx, dy), e);
    return [c[0] + dx * r, c[1] + dy * r];
  });
}
