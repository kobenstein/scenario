// Glass pipes with brass fittings and something that flows in them (5.02, 5.03, 5.08). The light comes from the upper left, like on the letter wheels.
import { circlePts, clamp, form, mix, mixHex, rgba, scaled, sh } from '../../../../bausatz/index.mjs';
import { BRASS } from './s5_teile.mjs';

export const GOLD = ['#eda73e', '#fff3bd', '#a55f27'];
export const VIOLET = ['#8a49e6', '#e0b9ff', '#43209a'];

/** The way of a pipe: straight pieces with round bends. at(s) = [x, y, angle] after s units, points = the line, long = its length, bends = [[from, to, x, y] …] along it */
export function track(corners, round = 46) {
  const points = [corners[0]];
  const bends = [];
  const add = (p) => points.push(p);
  for (let i = 1; i < corners.length - 1; i++) {
    const [[ax, ay], [bx, by], [cx, cy]] = [corners[i - 1], corners[i], corners[i + 1]];
    const [la, lc] = [Math.hypot(ax - bx, ay - by), Math.hypot(cx - bx, cy - by)];
    const r = Math.min(round, la / 2, lc / 2);
    const from = [bx + ((ax - bx) / la) * r, by + ((ay - by) / la) * r];
    const to = [bx + ((cx - bx) / lc) * r, by + ((cy - by) / lc) * r];
    bends.push([points.length, points.length + 10]);
    for (let k = 0; k <= 10; k++) { // a quarter of a circle, near enough
      const u = k / 10;
      const w = 0.7071;
      const [p, q, z] = [(1 - u) ** 2, 2 * u * (1 - u) * w, u * u];
      add([(p * from[0] + q * bx + z * to[0]) / (p + q + z), (p * from[1] + q * by + z * to[1]) / (p + q + z)]);
    }
  }
  add(corners.at(-1));
  const way = [0];
  for (let i = 1; i < points.length; i++) way.push(way[i - 1] + Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]));
  const long = way.at(-1);
  const at = (s) => {
    const goal = clamp(s, 0, long);
    let i = 1;
    while (i < points.length - 1 && way[i] < goal) i++;
    const share = (goal - way[i - 1]) / (way[i] - way[i - 1] || 1);
    const [[ax, ay], [bx, by]] = [points[i - 1], points[i]];
    return [mix(ax, bx, share), mix(ay, by, share), Math.atan2(by - ay, bx - ax)];
  };
  return { points, way, long, at, bends: bends.map(([a, b]) => [way[a], way[b]]) };
}
/** The piece of a track between two lengths, as a line of points */
export function piece(way, from, to) {
  const [a, b] = [clamp(from, 0, way.long), clamp(to, 0, way.long)];
  if (b - a < 0.01) return [];
  const inside = way.points.filter((_, i) => way.way[i] > a + 0.01 && way.way[i] < b - 0.01);
  return [way.at(a).slice(0, 2), ...inside, way.at(b).slice(0, 2)];
}
/** The outline of a pipe r thick on both sides of a line. blunt = false: its ends are round */
export function tube(line, r, blunt = true) {
  if (line.length < 2) return [];
  const normal = (i) => {
    const [[ax, ay], [bx, by]] = [line[Math.max(0, i - 1)], line[Math.min(line.length - 1, i + 1)]];
    const long = Math.hypot(bx - ax, by - ay) || 1;
    return [-(by - ay) / long, (bx - ax) / long];
  };
  const side = (s) => line.map(([x, y], i) => { const [nx, ny] = normal(i); return [x + s * r * nx, y + s * r * ny]; });
  if (blunt) return [...side(1), ...side(-1).reverse()];
  const cap = (i, first) => { const [nx, ny] = normal(i); const a = Math.atan2(ny, nx); return Array.from({ length: 7 }, (_, k) => { const angle = a + (first ? Math.PI : 0) - (Math.PI * (k + 1)) / 8; return [line[i][0] + r * Math.cos(angle), line[i][1] + r * Math.sin(angle)]; }); };
  return [...side(1), ...cap(line.length - 1, false), ...side(-1).reverse(), ...cap(0, true)];
}
const moved = (line, d) => line.map(([x, y]) => [x + d, y + d]);

/** The empty pipe: its shadow on the wall and the dark glass. Everything that flows comes on top, then pipeFront() */
export function pipeBack(c, way, r, { from = 0, to = way.long, glass = '#1d2a80', shadow = 0.55, drop = 0.75 } = {}) {
  const line = piece(way, from, to);
  if (!line.length) return;
  if (shadow > 0) form(c, tube(moved(line, drop * r), r * 1.05), rgba('#04061f', shadow));
  form(c, tube(line, r), glass);
  form(c, tube(line, r * 0.8), mixHex(glass, '#060a34', 0.62));
}
/** What is in it between two lengths */
export function flow(c, way, r, from, to, tones, { a = 1, blunt = false } = {}) {
  const line = piece(way, from, to);
  if (!line.length || a <= 0) return;
  c.save();
  c.globalAlpha *= a;
  form(c, tube(line, r * 0.76, blunt), tones[0], (q) => {
    form(q, tube(moved(line, 0.46 * r), r * 0.42), rgba(tones[2], 0.8));
    form(q, tube(moved(line, -0.3 * r), r * 0.2), rgba(tones[1], 0.85));
  });
  c.restore();
}
/** Light that runs along with the water: `count` streaks between two lengths, run = how far they have come */
export function streaks(c, way, r, from, to, run, tones, { count = 6, long = 70, a = 0.9 } = {}) {
  const span = to - from;
  if (span <= long || a <= 0) return;
  for (let i = 0; i < count; i++) {
    const place = (((i / count) * span + run) % span + span) % span;
    const soft = clamp(Math.min(place, span - place - long) / 40);
    if (soft <= 0) continue;
    const line = piece(way, from + place, from + place + long * (0.6 + 0.4 * ((i * 0.618) % 1)));
    if (line.length) form(c, tube(moved(line, (i % 2 ? 0.16 : -0.02) * r), r * 0.13, false), rgba(tones[1], a * soft));
  }
}
/** The shine on the glass */
export function pipeFront(c, way, r, { from = 0, to = way.long, a = 1 } = {}) {
  const line = piece(way, from, to);
  if (!line.length) return;
  form(c, tube(moved(line, -0.5 * r), r * 0.1, false), rgba('#e9f1ff', 0.75 * a));
  form(c, tube(moved(line, 0.62 * r), r * 0.07, false), rgba('#8fa4ff', 0.5 * a));
}
/** A ring of brass round a pipe: wide = along the pipe, r = its half height */
export function collar(c, x, y, angle, wide, r, { tones = BRASS, bolts = false } = {}) {
  const [base, lit, dark, deep] = tones;
  const local = Math.PI / 4 - angle; // where the shadow side lies in the measures of the ring
  const side = Math.sin(local) >= 0 ? 1 : -1;
  scaled(c, x, y, 1, (q) => {
    form(q, (z) => z.roundRect(-wide / 2, -r, wide, 2 * r, Math.min(wide, r) * 0.24), base, sh(0, side * r, 0, side * -0.1 * r, dark, 1), sh(0, side * r * 1.05, 0, side * 0.55 * r, deep, 0.8), sh(0, -side * r, 0, -side * 0.1 * r, lit, 0.95));
    form(q, (z) => z.rect(-0.5 * wide, -side * 0.62 * r - 0.06 * r, wide, 0.12 * r), rgba('#fffbe6', 0.7));
    if (bolts) for (const s of [-1, 1]) form(q, circlePts(0, s * 0.72 * r, 0.11 * r, 14), deep);
  }, angle);
}
/** All bends of a pipe as elbows of brass, with a collar at each end */
export function elbows(c, way, r, tones = BRASS) {
  const [base, lit, dark, deep] = tones;
  for (const [a, b] of way.bends) {
    const line = piece(way, a - 4, b + 4);
    form(c, tube(line, r * 1.12), base, (q) => {
      form(q, tube(moved(line, 0.62 * r), r * 0.62), rgba(dark, 0.95));
      form(q, tube(moved(line, 0.95 * r), r * 0.4), rgba(deep, 0.85));
      form(q, tube(moved(line, -0.42 * r), r * 0.24), rgba(lit, 0.9));
    });
    for (const s of [a - 6, b + 6]) { const [x, y, angle] = way.at(s); collar(c, x, y, angle, 0.62 * r, 1.36 * r, { tones }); }
  }
}
/** Something with corners in brass, with the light of the wheels */
export const brassOver = (x0, y0, x1, y1, tones = BRASS) => [sh(x1, y1, mix(x1, x0, 0.62), mix(y1, y0, 0.62), tones[2], 0.95), sh(x0, y0, mix(x0, x1, 0.45), mix(y0, y1, 0.45), tones[1], 0.9)];
