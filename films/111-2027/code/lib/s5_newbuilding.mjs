// 5.32 to 5.35, the two buildings · The old clinic with its one warm window, and wall to wall with it the new one: steel that grows storey by storey, until the crane sets the cab of the tower on top of it.
// The hours run with it: it is still dark, then it gets light, noon, evening.
// Metres: x to the right, 0 = the corner of the old clinic · y up from the ground · z away from us, 0 = both fronts.
import { circlePts, clamp, form, glide, H, halo, limb, mix, P, prng, rgba, sh, spline, type, W } from '../../../../bausatz/index.mjs';
import { eye, inside, outline, together } from './eye.mjs';
import { smooth } from './passage.mjs';
import { frosted } from './s1_tower.mjs';
import { drawClouds, mate, someClouds, tone, warmAir } from './s5_steam.mjs';
import { beam, beams, crane } from './s5_steel.mjs';
import { once } from './s5_teile.mjs';

const TURN = 2 * Math.PI;
const F = 1500;
/** The floor of the room in which he lies, and the height of our eye */
export const FLOOR = 16;
export const EYE = FLOOR + 1.35;
const HOUSE = { left: -62, deep: 22, high: 33, floors: 8, storey: 4 };
export const WINDOW = { left: -1.25, sill: FLOOR + 0.8, top: FLOOR + 2.02, deep: 1.25, every: 2.4 };
export const STOREY = 4.215;
/** The steel: its left end, its first column, the columns after it, its three rows */
export const STEEL = { left: 1.1, right: 30.6, first: 2.75, bay: 5.55, bays: 5, rows: [0, 6.5, 13], thick: 0.3 };
const ALL = 26;
const CAB = { x: 15.85, z: 6.5, from: 63, above: 13 };

export function nextPlan(s) {
  const w = (phrase, id) => s.T.G(phrase, 0, s.r(id) - 0.1);
  const p = {
    a: s.r('5.32'), start: s.r('5.32') - 0.45, job: w('job', '5.32'), next: w('next', '5.32'), door: w('door', '5.32'), close: w('close', '5.32'), him: w('him', '5.32'),
    c: s.r('5.33'), hospitals: w('hospital\'s', '5.33'), fresh: w('new', '5.33'), building: w('building', '5.33'), up: w('up', '5.33'),
    count: w('Twenty-six', '5.34'), stories: w('stories', '5.34'), tower: w('tower', '5.35'), end: s.r('5.36'),
  };
  return { ...p, goes: p.him + 0.16 }; // the edge of the old roof has to be below the type before the hospital's name stands there
}
/** First close in front of the corner, then straight back, until both buildings stand in the picture from the ground to the top. The camera stays at the height of the two */
export function nextEye(t, p) {
  const deep = Math.exp(glide(t, [[p.start, Math.log(2.55)], [p.start + 1, Math.log(2.62)], [p.next - 0.15, Math.log(3.41)], [p.goes, Math.log(3.5)], [p.goes + 1.6, Math.log(100)], [p.stories - 0.1, Math.log(218)], [p.end + 0.6, Math.log(226)]]));
  const x = glide(t, [[p.start, 0.446], [p.start + 1, 0.46], [p.next - 0.15, 0.73], [p.next + 1, 0.73]]) - (24.93 * Math.max(0, deep - 3.41)) / 214.6;
  const cy = glide(t, [[p.start, 435], [p.start + 1, 442], [p.next - 0.15, 560], [p.goes, 562], [p.goes + 1.6, 850], [p.stories - 0.1, 915], [p.end + 0.6, 918]]);
  return eye({ at: [x, EYE, -deep], f: F, cx: W / 2, cy, near: 0.3 });
}
/** How many storeys stand, 4 … 26. Between two whole numbers one is just being built */
export const storeysAt = (t, p) => glide(t, [[p.goes + 0.5, 4], [p.fresh, 6.4], [p.up, 13], [p.count, 17], [p.stories - 0.06, ALL]]);
/** The light of the hour: night 1 → 0 (before the sun rises), evening 0 → 1, dusk = both, morning = the sun stands low on the right, late = low on the left */
export function hourAt(t, p) {
  const [night, evening] = [1 - smooth(p.c + 0.3, p.building + 0.7, t), smooth(p.stories - 0.35, p.tower + 0.1, t)];
  return { night, evening, dusk: Math.max(night, evening), morning: smooth(p.c + 0.2, p.c + 1.1, t) * (1 - smooth(p.up, p.up + 1, t)), late: smooth(p.count + 0.2, p.stories + 0.5, t) };
}
/** One of three colours: before the day, at noon, in the evening */
const hours = (h, before, noon, evening) => (h.evening > 0 ? tone(noon, evening, h.evening) : tone(noon, before, h.night));

// ── what lies behind them ──
const SKY = [[0, '#f2a07e', '#ffe9c4', '#ffc07c'], [0.06, '#cf6f8e', '#f3dccd', '#ff9f78'], [0.18, '#7b4a9e', '#c3cdf4', '#d4708c'], [0.42, '#3a3690', '#86aef0', '#6c4aa4'], [1, '#151b5e', '#4478dc', '#232678']];
const EARTH = [[0, '#7d4c8c', '#f1d3b0', '#c97a80'], [0.14, '#523c8e', '#cdaebf', '#8f5894'], [0.5, '#2f2f7e', '#9a90cc', '#554596'], [1, '#1a1f5c', '#6a6cbc', '#2c2c78']];
const fill = (ctx, stops, h, from, to, y0, y1) => {
  const g = ctx.createLinearGradient(0, from, 0, to);
  for (const [at, before, noon, evening] of stops) g.addColorStop(at, hours(h, before, noon, evening));
  ctx.fillStyle = g;
  ctx.fillRect(-60, y0, W + 120, y1 - y0);
};
const sunAt = (t, p, line) => (t < p.up + 0.4
  ? glide(t, [[p.c + 0.3, [1690, line + 60]], [p.c + 1.3, [1650, line - 400]], [p.up + 0.2, [1500, -160]]])
  : glide(t, [[p.count + 0.45, [360, -160]], [p.stories + 0.3, [262, 330]], [p.tower + 0.5, [330, line + 30]]]));
const hillsHere = () => once('hills behind the new building', () => [[5321, 38, 24], [5322, 16, 22]].map(([seed, low, more]) => { const random = prng(seed); return Array.from({ length: 24 }, (_, i) => [-160 + i * 98, -low - more * random() + 7 * Math.sin(i * 0.8 + seed)]); }));
/** Rows of trees, each tree = [x, height, radius] in metres */
const woods = () => once('trees behind the new building', () => [[5324, 240, 7.4, 90], [5325, 110, 5.6, 66], [5326, 46, 5, 74]].map(([seed, z, every, count]) => { const random = prng(seed); return { z, trees: Array.from({ length: count }, (_, i) => [(i - count / 2) * every + 3 * random(), 5.4 + 3.4 * random(), 2.7 + 1.5 * random()]) }; }));
export function around(ctx, see, t, p, h, line) {
  fill(ctx, SKY, h, line, line - 800, -80, line + 2);
  const [sx, sy] = sunAt(t, p, line);
  const sun = hours(h, '#ffb070', '#ffe2a4', '#ff9a5e');
  if (sy < line + 50) {
    warmAir(ctx, sx, Math.min(sy, line - 20), 760, sun, 0.9 * Math.max(h.morning, h.late), line);
  }
  if (h.night > 0) warmAir(ctx, 1360, line + 30, 700, '#ff9a6a', 0.75 * h.night, line);
  drawClouds(ctx, someClouds('over the new building', 5323, 10, [150, 700]), line, 3 * t + 60 * smooth(p.c, p.tower, t), h.dusk);
  if (sy < line + 50 && sy > -60) {
    form(ctx, circlePts(sx, sy, 46, 60), hours(h, '#ffd49a', '#fffbe8', '#ffd49a'));
    halo(ctx, sx, sy, 200, sun, 0.9, { flat: 0.25, grain: 0 });
  }
  for (const [n, tops] of hillsHere().entries()) form(ctx, [...spline(tops, 6).map(([x, y]) => [x, line + y]), [W + 200, line + 8], [-200, line + 8]], [hours(h, '#6a468f', '#bcb6e0', '#96588f'), hours(h, '#3d3380', '#9d9cd6', '#5f4590')][n], sh(0, line, 0, line - 60, hours(h, '#e8848a', '#ffe3bd', '#ffab84'), n ? 0.35 : 0.7));
  fill(ctx, EARTH, h, line, H + 40, line, H + 60);
  for (const [n, { z, trees }] of woods().entries()) {
    const seen = trees.map(([x, high, r]) => { const [tx, ty, k] = see([x, high, z]); return [tx, ty, r * k]; }).filter(([x, , r]) => x > -r - 60 && x < W + r + 60);
    if (!seen.length) continue;
    const [, foot, k] = see([0, 0, z]);
    form(ctx, (c) => { for (const [x, y, r] of seen) { c.moveTo(x + r, y); c.arc(x, y, r, 0, TURN); c.rect(x - 0.86 * r, y, 1.72 * r, foot - y); } }, [hours(h, '#4b3a86', '#aeaadb', '#7a4f90'), hours(h, '#352f7c', '#8f92d0', '#5a4590'), hours(h, '#252767', '#6f76c0', '#403a86')][n], sh(0, foot - 9.5 * k, 0, foot - 4 * k, hours(h, '#a85c86', '#dfe4ff', '#f0947f'), 0.7));
  }
}

// ── the old clinic ──
const onScreen = (see, x0, x1, y0, y1) => { // a rectangle on the front, cut off a little outside the picture
  const [[ax, ay], [bx, by]] = [see([x0, y1, 0]), see([x1, y0, 0])];
  const [left, right, top, low] = [Math.max(ax, -90), Math.min(bx, W + 90), Math.max(ay, -90), Math.min(by, H + 90)];
  return right <= left || low <= top ? null : [[left, top], [right, top], [right, low], [left, low]];
};
export function oldClinic(ctx, see, h) {
  const { left, deep, high, floors, storey } = HOUSE;
  const [base, dark] = [hours(h, '#262d80', '#7481d6', '#4c4a9c'), hours(h, '#141a58', '#4a57b2', '#2b2c74')];
  const [corner, , k] = see([0, 0, 0]);
  const panes = (rows, cols, at) => { const list = []; for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) { const one = at(i, j); if (one) list.push(one); } return list; };
  if (see.at[0] > 0.02) { // the wall of the alley, with the light from the other side on it
    const side = (z, y) => see([0, y, z]).slice(0, 2);
    const wall = [side(0, high), side(deep, high), side(deep, 0), side(0, 0)];
    form(ctx, wall, hours(h, '#38409a', '#a8b0ea', '#6a5fb0'), sh(side(deep, 0)[0] + 20, 0, corner, 0, '#8a5aa0', 0.55 * h.night));
    beams(ctx, panes(9, 8, (i, j) => { const [z, y] = [WINDOW.every * (j + 1), FLOOR + (i - 4) * storey]; const quad = [side(z, y + 2.02), side(z + 1.25, y + 2.02), side(z + 1.25, y + 0.8), side(z, y + 0.8)]; return quad[0][1] > H + 40 || quad[2][1] < -40 ? null : quad; }), hours(h, '#1d2470', '#5a70c4', '#2f327c'));
  }
  const front = onScreen(see, left, 0, 0, high);
  if (!front) return;
  form(ctx, front, base, sh(0, front[2][1] + 0.1 * k, 0, mix(front[2][1], front[0][1], 0.7), dark, 0.75), sh(corner + 2, 0, corner - Math.min(700, 9 * k), 0, hours(h, '#6a62bc', '#ffe6bd', '#6a62bc'), 0.7), h.late > 0 && sh(front[0][0], 0, mix(front[0][0], front[1][0], 0.7), 0, '#ffb08a', 0.75 * h.late));
  beams(ctx, panes(floors, 1, (i) => onScreen(see, left, 0, storey * i - 0.16, storey * i + 0.1)), dark);
  const [[, top], [, sill]] = [see([0, high, 0]), see([0, 0, 0])];
  beams(ctx, panes(floors, 25, (i, j) => (i === 4 && j === 0 ? null : onScreen(see, WINDOW.left - WINDOW.every * j, -0.1 - WINDOW.every * j, storey * i + 0.8, storey * i + 2.1))), hours(h, '#151b5e', '#3a4fa6', '#272b70'), sh(0, Math.max(-90, top), 0, Math.min(H + 90, sill), hours(h, '#4a56b8', '#d8e4ff', '#e8908a'), 0.6));
  if (k < 60) {
    beams(ctx, [onScreen(see, left - 0.5, 0.35, high - 0.2, high + 0.7)].filter(Boolean), hours(h, '#4a50ac', '#dfe4ff', '#9a78b8'));
    // the sign on its roof
    const [x, y] = see([-9.4, high + 0.7, 0]);
    if (y > -8 * k) {
      beams(ctx, [[[x - 1.6 * k, y - 1.4 * k], [x - 1.2 * k, y - 1.4 * k], [x - 1.2 * k, y], [x - 1.6 * k, y]], [[x + 1.2 * k, y - 1.4 * k], [x + 1.6 * k, y - 1.4 * k], [x + 1.6 * k, y], [x + 1.2 * k, y]]], dark);
      form(ctx, (c) => c.roundRect(x - 3.1 * k, y - 7.3 * k, 6.2 * k, 6.2 * k, 0.7 * k), '#2f86d0', sh(x - 3.4 * k, 0, x + k, 0, '#9fe0ff', 0.6), sh(0, y - 0.8 * k, 0, y - 4.6 * k, '#1b4a9c', 0.8));
      type(ctx, 'H', x, y - 2.35 * k, { size: 5.2 * k, font: 'sans', weight: 800, color: P.cream, align: 'center' });
    }
  }
}

// ── the new building ──
/** n = storeys that stand · front: the girder at the height of his window is there · clad = storeys that already have their wall */
export function newBuilding(ctx, see, t, p, h, { front = true } = {}) {
  const n = storeysAt(t, p);
  const { left, right, first, bay, bays, rows, thick } = STEEL;
  const clad = glide(t, [[p.goes + 1, 0], [p.up, 4], [p.count, 7], [p.stories, 15], [p.tower + 0.3, 19]]);
  const whole = Math.floor(n + 1e-6);
  const part = n - whole;
  const [k] = [see([left, 0, 0])[2]];
  const colours = [[hours(h, '#4a50ae', '#5c68c4', '#3f3a90'), hours(h, '#dfe6ff', '#ffe6b8', '#ffa87f')], [hours(h, '#3a3f98', '#8088d2', '#544a9e'), hours(h, '#8f97e0', '#ffeccb', '#e88a84')], [hours(h, '#2f3588', '#a2a6e0', '#6a5aa8'), hours(h, '#6a72c8', '#fff0d8', '#c8789a')]];
  for (let j = rows.length - 1; j >= 0; j--) {
    const z = rows[j];
    const [list, bright] = [[], []];
    for (let i = j ? 1 : 0; i <= bays; i++) { // behind the first column one looks through
      const x = first + bay * i;
      const top = whole * STOREY + STOREY * (whole < ALL ? Math.max(0.36, Math.min(1, part / 0.5)) : 0.1);
      list.push(beam(see, [x, 0, z], [x, top, z], thick));
      bright.push(beam(see, [x, 0, z], [x, top, z], thick, -0.38, 0.22));
    }
    for (let i = 1; i <= Math.min(ALL, whole + 1); i++) {
      const y = i * STOREY - 0.21;
      if (i === 4 && j === 0 && !front) continue;
      const share = i <= whole ? 1 : smooth(0.42, 1, part);
      if (share <= 0) continue;
      const from = j ? first + bay - 1.2 : left;
      list.push(beam(see, [mix(right, from, share), y, z], [right, y, z], 0.42));
      bright.push(beam(see, [mix(right, from, share), y, z], [right, y, z], 0.42, 0.42, 0.14));
    }
    if (j < rows.length - 1) { // the floors between the rows: from above their tops, from below their undersides
      const [near, far] = [j ? rows[1] : 2.2, rows[j + 1]];
      const [tops, under] = [[], []];
      for (let i = 1; i <= whole - (whole === ALL && t > p.stories + 0.3 ? 0 : 2); i++) (i * STOREY < EYE ? tops : under).push([[1.5, near], [right, near], [right, far], [1.5, far]].map(([x, depth]) => see([x, i * STOREY, depth]).slice(0, 2)));
      if (whole < 7) tops.push([[1.5, near], [right, near], [right, far], [1.5, far]].map(([x, depth]) => see([x, 4 * STOREY, depth]).slice(0, 2)));
      beams(ctx, under, hours(h, '#1c2168', '#6c74c0', '#352f80'));
      beams(ctx, tops, hours(h, '#4549a2', '#a7abe2', '#6b5cac'));
      if (!j && whole < 7) beams(ctx, [beam(see, [1.5, 4 * STOREY - 0.2, near], [right, 4 * STOREY - 0.2, near], 0.4)], hours(h, '#2c3288', '#6c74c0', '#453d92'));
    }
    beams(ctx, list, colours[j][0]);
    beams(ctx, bright, colours[j][1]);
  }
  if (clad > 0.02 && k < 60) wall(ctx, see, clad, h);
  // some of his mates on the upper floors
  if (k < 40 && k > 3) for (const [i, x, way] of [[0, 8.4, 1], [1, 19.6, -1], [3, 13.2, 1], [2, 26.4, -1]]) {
    const [mx, my] = see([x + 0.8 * Math.sin(0.9 * t + i), Math.max(1, Math.min(ALL, whole) - i) * STOREY, 0]);
    mate(ctx, [mx, my], k, hours(h, '#1b2060', '#39429a', '#1f1f62'), hours(h, '#aab4f4', '#ffffff', '#ffc9a8'), [0.45 * way, 0.1 + 0.2 * Math.sin(5 * t + 2 * i)]);
  }
}
/** The wall of the finished storeys in the violet of the tower, ten windows a storey */
function wall(ctx, see, clad, h) {
  const { left, right } = STEEL;
  const whole = Math.floor(clad);
  const from = left - 0.25;
  const pieces = [onScreen(see, from, right + 0.2, 0, whole * STOREY), onScreen(see, from, mix(from, right + 0.2, clad - whole), whole * STOREY - 0.01, (whole + 1) * STOREY)].filter(Boolean);
  if (!pieces.length) return;
  const [x0, x1] = [see([from, 0, 0])[0], see([right, 0, 0])[0]];
  const [ground, top] = [see([0, 0, 0])[1], see([0, whole * STOREY, 0])[1]];
  beams(ctx, pieces, hours(h, '#3d43a2', '#666fd4', '#544fae'), sh(0, ground, 0, mix(ground, top, 0.55), hours(h, '#1b2068', '#3f49aa', '#2b2a78'), 0.75), sh(x1 + 4, 0, mix(x1, x0, 0.4), 0, hours(h, '#6a72c8', '#fff0d0', '#3a3590'), 0.7), h.late > 0 && sh(x0 - 4, 0, mix(x0, x1, 0.55), 0, '#ff9f86', 0.85 * h.late));
  const [panes, lines] = [[], []];
  for (let i = 0; i <= whole; i++) {
    const share = i < whole ? 1 : clad - whole;
    const y = i * STOREY;
    if (i && i < whole + 1) lines.push(onScreen(see, from, i < whole ? right + 0.2 : mix(from, right, share), y - 0.14, y + 0.12));
    for (let n = 0; n < 10; n++) if ((n + 1) / 10 <= share) panes.push(onScreen(see, from + 0.7 + 2.93 * n, from + 2.75 + 2.93 * n, y + 0.95, y + 3.25));
  }
  beams(ctx, lines.filter(Boolean), hours(h, '#23297c', '#5f69c4', '#36348a'));
  beams(ctx, panes.filter(Boolean), hours(h, '#1a2066', '#4a62b4', '#2b2f78'), sh(0, top, 0, ground, hours(h, '#5a66c4', '#dcebff', '#ffb08f'), 0.75));
}

// ── the cab of the tower, on the ropes of the crane ──
const CONE = [[0, 9.4], [1.2, 10.2], [2.8, 13.6], [4.2, 20.2]]; // [metres above its foot, radius]: the same head as on the tower of the whole film
const ROOF = [[16.4, 27], [17.7, 27.4], [19.2, 26], [21, 17], [22.2, 7], [22.8, 2.6], [25.4, 2]];
/** Where it hangs: first on the right beside the steel, then over it, then it sits on the last storey */
export function cabAt(t, p) {
  const lands = p.tower - 0.08;
  const x = glide(t, [[p.stories - 0.1, CAB.from], [p.stories + 0.72, CAB.x + 0.3], [p.stories + 0.95, CAB.x]]);
  const after = Math.max(0, t - lands);
  return { x, y: ALL * STOREY + glide(t, [[p.stories + 0.5, CAB.above], [lands - 0.05, 0.9], [lands, 0]]) + 0.5 * Math.exp(-7 * after) * Math.abs(Math.sin(15 * after)), lands };
}
export function cabOnRopes(ctx, see, t, p, h) {
  if (see([0, 0, 0])[2] > 30) return;
  const { x, y, lands } = cabAt(t, p);
  const { z } = CAB;
  const at = (up, away) => { const [px, py, k] = see([x, y + up, z]); return [px + away * k, py]; };
  const ring = ([up, radius]) => Array.from({ length: 44 }, (_, i) => see([x + radius * Math.cos((i / 44) * TURN), y + up, z + radius * Math.sin((i / 44) * TURN)]));
  const body = (profile) => { const rings = profile.map(ring); return together(rings.slice(1).map((one, i) => outline([...rings[i], ...one]))); };
  const across = (from, to, up) => [...at(up, from), ...at(up, to)];
  const k = see([x, y, z])[2];
  if (at(26, 0)[1] > H || at(-1, 0)[1] < -40) return;
  const lit = smooth(lands + 0.04, lands + 0.12, t) * (1 - 0.5 * smooth(lands + 0.14, lands + 0.18, t) * (1 - smooth(lands + 0.2, lands + 0.26, t)));
  const swings = 0.05 * clamp((CAB.from - x) / 20) * smooth(p.stories, p.stories + 0.4, t) * (1 - smooth(p.stories + 0.6, p.stories + 0.95, t));
  const hook = at(62, 0);
  ctx.save();
  ctx.translate(...hook);
  ctx.rotate(swings);
  ctx.translate(-hook[0], -hook[1]);
  const [warm, dark] = [hours(h, '#8f97e0', '#fff0d0', '#ffb7a0'), hours(h, '#1f2577', '#4a55b4', '#1f2577')];
  const side = h.late > 0.5 ? -1 : 1; // the sun stands on the right in the morning, on the left in the evening
  // from below the near edge of a ring lies on top. So everything on the roof stands behind its edge, and the cone covers the back of the glass
  const away = smooth(lands + 0.28, lands + 0.7, t); // the ropes let go of it
  if (away < 1) {
    ctx.save();
    ctx.translate(0, -60 * k * away);
    form(ctx, (c) => { for (const s of [-19, -7, 7, 19]) c.moveTo(...at(19.5, s)), c.lineTo(...at(62, s * 0.03 + 0.12)), c.lineTo(...at(62, s * 0.03 - 0.12)), c.lineTo(...at(19.5, s - 0.24)), c.closePath(); }, hours(h, '#7f88dc', '#3f489c', '#2a2870'));
    ctx.restore();
  }
  const [low, tip] = [see([x, y + 21, z]), see([x, y + 38, z])];
  form(ctx, limb([low, tip].map(([px, py]) => [px, py]), [0.5 * k, 0.16 * k], 6), hours(h, '#8f95ea', '#6a74c8', '#a9a4f0'));
  form(ctx, body(ROOF), hours(h, '#5a60c2', '#8d96e4', '#5a60c2'), sh(...across(-27 * side, -3 * side, 18), dark, 0.9), sh(...across(28 * side, 8 * side, 18), warm, 0.9));
  form(ctx, outline([...ring(ROOF[0]), ...ring(ROOF[1])]), hours(h, '#8d93ea', '#c9d0ff', '#8d93ea'), sh(...across(-25 * side, 4 * side, 17), dark, 0.7), sh(...across(27 * side, 14 * side, 17), warm, 0.9));
  const lamp = at(16.4, 0);
  form(ctx, outline(ring([16.4, 26.2])), hours(h, '#2b2a80', '#525cb4', '#2b2a80'), lit > 0 && ((c) => halo(c, lamp[0], lamp[1], 25 * k, '#ffb06a', 0.9 * lit, { flat: 0.5, grain: 0.5 })));
  frosted(ctx, inside(see, [x, y + 5 - 44, z], 1), [0, 0], t, { lamp: lit });
  if (lit < 1) form(ctx, outline([...ring([5, 20.2]), ...ring([16.4, 25.4])]), rgba(hours(h, '#5c62c0', '#b9c6f6', '#6d5cb0'), 0.55 * (1 - lit)));
  form(ctx, outline([...ring([4.2, 20.9]), ...ring([5.4, 21.2])]), hours(h, '#8d93ea', '#d9deff', '#a39cf0'), sh(...across(-20 * side, 6 * side, 5), dark, 0.6), sh(...across(21 * side, 4 * side, 5), warm, 0.9));
  const [, rim] = at(4.2, 0);
  form(ctx, body(CONE), hours(h, '#3a3f9e', '#6670cc', '#3b3d98'), sh(0, rim - 7 * k, 0, rim + 2 * k, dark, 0.8), sh(...across(-20 * side, 2 * side, 3), dark, 0.9), sh(...across(20 * side, 10 * side, 3), warm, 0.75));
  if (lit > 0) {
    halo(ctx, ...at(11, 0), 46 * k, '#ffb45e', 0.75 * lit, { flat: 0.3, grain: 0.35 });
    halo(ctx, tip[0], tip[1], Math.max(12, 5 * k), P.amber, lit * (0.45 + 0.55 * clamp(Math.sin(t * 3.1) * 2.2 - 0.7)));
  }
  ctx.restore();
}
/** The mast of the crane, its arm is far above the picture */
export function craneMast(ctx, see, h) {
  const [x, y, k] = see([46, 0, 12]);
  if (k < 30 && x < W + 60) crane(ctx, x, y, k, hours(h, '#5058b4', '#6d78cc', '#4a3f94'), { high: 200, way: -1, turn: 1 });
}
