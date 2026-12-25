// lib/kit/shape.mjs · outlines: smooth curves through points, limbs, one shape that becomes another, and form(), which fills an outline and shades it.
// A point is [x, y]; [x, y, 1] is a hard corner in a smooth curve.
import { canvas, clamp, freeze, mix } from '../../engine.mjs';
import { fresh, memo } from './grain.mjs';
import { s2 } from './time.mjs';

// ── drawing an outline ──
export function trace(ctx, points, close = true) {
  points.forEach(([x, y], i) => { if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); });
  if (close) ctx.closePath();
}
// form(ctx, outline, colour, …steps): fills an outline, then runs the shading steps inside it. outline = a list of points or a function that draws the path · a step = sh(), orb(), orbIn() or any (ctx) => …, empty ones are skipped
export function form(ctx, outline, colour, ...steps) {
  ctx.save(); ctx.beginPath();
  if (typeof outline === 'function') outline(ctx); else trace(ctx, outline);
  if (colour) { ctx.fillStyle = colour; ctx.fill(); }
  const shading = steps.filter(Boolean);
  if (shading.length) { ctx.clip(); for (const step of shading) step(ctx); }
  ctx.restore();
}

// ── smooth curves ──
// the cubic pieces of a curve through all points, each one [start, handle, handle, end]
function pieces(points, closed, k) {
  const count = points.length, point = (i) => points[closed ? (i + count) % count : clamp(i, 0, count - 1)];
  const handle = (here, away, towards) => { const reach = here[2] ? 0 : k / 3; return [here[0] + reach * (towards[0] - away[0]), here[1] + reach * (towards[1] - away[1])]; };
  return Array.from({ length: closed ? count : count - 1 }, (_, i) => {
    const [before, start, end, after] = [i - 1, i, i + 1, i + 2].map(point);
    return [start, handle(start, before, end), handle(end, after, start), end];
  });
}
// blob: draws that curve. k = how round it is · move: false goes on from where the path already is
export function blob(ctx, points, { close = true, k = .5, move = true } = {}) {
  if (move) ctx.moveTo(points[0][0], points[0][1]);
  for (const [, first, second, end] of pieces(points, close, k)) ctx.bezierCurveTo(...first, ...second, end[0], end[1]);
  if (close) ctx.closePath();
}
// spline(points, n): n + 1 points along a smooth open curve
export function spline(points, n = 24) {
  const last = points.length - 1, through = (a, b, c, d, u) => b + u / 2 * (c - a + u * (2 * a - 5 * b + 4 * c - d + u * (3 * (b - c) + d - a)));
  return Array.from({ length: n + 1 }, (_, i) => {
    const way = last * i / n, k = Math.min(last - 1, Math.floor(way)), four = [k - 1, k, k + 1, k + 2].map((j) => points[clamp(j, 0, last)]);
    return [0, 1].map((axis) => through(...four.map((p) => p[axis]), way - k));
  });
}
// limb(points, radii): the outline of an arm, a leg, a rope with body. It bends through the points, its half width runs through the radii, both ends are round
export function limb(points, radii, n = 18) {
  const bone = spline(points, n), spans = radii.length - 1;
  const width = (i) => { const way = spans * i / n, k = Math.min(spans - 1, Math.floor(way)); return mix(radii[k], radii[k + 1], s2(way - k)); };
  const offsets = bone.map((_, i) => { const [ax, ay] = bone[Math.max(0, i - 1)], [bx, by] = bone[Math.min(n, i + 1)], k = width(i) / (Math.hypot(bx - ax, by - ay) || 1); return [(ay - by) * k, (bx - ax) * k]; });
  const left = bone.map(([x, y], i) => [x + offsets[i][0], y + offsets[i][1]]), right = bone.map(([x, y], i) => [x - offsets[i][0], y - offsets[i][1]]).reverse();
  const cap = ([cx, cy], [x, y]) => { const r = Math.hypot(x - cx, y - cy), start = Math.atan2(y - cy, x - cx); return Array.from({ length: 16 }, (_, i) => { const angle = start - Math.PI * (i + 1) / 17; return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)]; }); };
  return [...left, ...cap(bone[n], left[n]), ...right, ...cap(bone[0], right[n])];
}

// ── one shape becomes another ── morph(A, B, u) needs two outlines with the same number of points that turn the same way: take both from resample(), even(), circlePts() or rrPts()
export const morph = (a, b, u) => a.map(([x, y], i) => [mix(x, b[i][0], u), mix(y, b[i][1], u)]);
// resample: n points at equal distances along a closed outline
export function resample(points, n = 160) {
  const loop = [...points, points[0]], far = loop.map(() => 0);
  for (let i = 1; i < loop.length; i++) far[i] = far[i - 1] + Math.hypot(loop[i][0] - loop[i - 1][0], loop[i][1] - loop[i - 1][1]);
  let k = 0;
  return Array.from({ length: n }, (_, i) => {
    const goal = far[far.length - 1] * i / n; while (far[k + 1] < goal) k++;
    const u = (goal - far[k]) / (far[k + 1] - far[k] || 1), [from, to] = [loop[k], loop[k + 1]];
    return [mix(from[0], to[0], u), mix(from[1], to[1], u)];
  });
}
// even: the closed curve that blob() draws, as n even points that begin at the top and run clockwise, so any two of them morph cleanly
export function even(points, n = 120, k = .5) {
  const spot = ([a, b, c, d], u) => [0, 1].map((axis) => { const v = 1 - u; return v ** 3 * a[axis] + 3 * u * v * (v * b[axis] + u * c[axis]) + u ** 3 * d[axis]; });
  const curve = pieces(points, true, k).flatMap((piece) => Array.from({ length: 8 }, (_, j) => spot(piece, j / 8)));
  const area = curve.reduce((sum, [x, y], i) => { const next = curve[(i + 1) % curve.length]; return sum + x * next[1] - next[0] * y; }, 0);
  if (area < 0) curve.reverse();
  const top = curve.reduce((best, [, y], i) => (y < curve[best][1] - 1e-6 ? i : best), 0);
  return resample([...curve.slice(top), ...curve.slice(0, top)], n);
}
export const circlePts = (x, y, r, n = 160, start = -Math.PI / 2) => Array.from({ length: n }, (_, i) => { const angle = start + 2 * Math.PI * i / n; return [x + r * Math.cos(angle), y + r * Math.sin(angle)]; });
export function rrPts(x, y, w, h, r, n = 160) {
  const centres = [[x + w - r, y + r], [x + w - r, y + h - r], [x + r, y + h - r], [x + r, y + r]];
  const corner = ([cx, cy], quarter) => Array.from({ length: 11 }, (_, i) => { const angle = (quarter - 1 + i / 10) * Math.PI / 2; return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)]; });
  return resample([[x + w / 2, y], ...centres.flatMap(corner)], n);
}

// ── drawings that never change ── painted once, frozen, then only stamped
export const art = (key, w, h, draw, k = 1) => memo(`art ${key}`, () => { const [sheet, pen] = canvas(Math.ceil(k * w), Math.ceil(k * h)); pen.scale(k, k); fresh(k, () => draw(pen)); return freeze(sheet); });
// soft: the same out of focus, for a foreground or a far background. It is painted k times smaller, so stamp it at the size you need
export const soft = (key, w, h, draw, blur = 12, k = 3) => memo(`soft ${key}`, () => {
  const [sharp, pen] = canvas(Math.ceil(w / k), Math.ceil(h / k)), [sheet, out] = canvas(sharp.width, sharp.height);
  pen.scale(1 / k, 1 / k); fresh(1 / k, () => draw(pen)); out.filter = `blur(${blur / k}px)`; out.drawImage(sharp, 0, 0); return freeze(sheet);
});
