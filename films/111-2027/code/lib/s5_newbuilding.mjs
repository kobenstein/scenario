// 5.32 to 5.35, the two buildings · The old clinic with its one warm window, and wall to wall with it the new one: steel that grows storey by storey. A tarpaulin unrolls on it and says what it is.
// The camera draws back from the window, then it rides up with the steel to the last storey, where the crane sets the cab of the tower down (s5_crown.mjs).
// The hours run with it: it is still dark, then it gets light, noon, late sun.
// Metres: x to the right, 0 = the corner of the old clinic · y up from the ground · z away from us, 0 = both fronts.
import { clamp, form, glide, H, halo, limb, lin, mix, P, prng, rgba, sh, type, W } from '../../../../bausatz/index.mjs';
import { smooth } from './passage.mjs';
import { lightOver } from './s2_light.mjs';
import { earth, hours, land, lens, lying, panel, piece, pieces, sky } from './s5_land.mjs';
import { mate } from './s5_steam.mjs';
import { beam, beams, crane } from './s5_steel.mjs';
import { cruise } from './s5_teile.mjs';

/** The floor of the room in which he lies, and the height of our eye */
export const FLOOR = 16;
export const EYE = FLOOR + 1.35;
const HOUSE = { left: -62, deep: 22, high: 33, floors: 8, storey: 4 };
export const WINDOW = { left: -1.25, sill: FLOOR + 0.8, top: FLOOR + 2.02, deep: 1.25, every: 2.4 };
export const STOREY = 4.215;
/** The steel: its left end, its first column, the columns after it, its three rows */
export const STEEL = { left: 1.1, right: 30.6, first: 2.75, bay: 5.55, bays: 5, rows: [0, 6.5, 13], thick: 0.3 };
export const ALL = 26;
/** The cab of the tower stands in the middle of the last floor, and the tip of its mast so many metres above that floor */
export const CAB = { x: 15.85, z: 6.5, mast: 35.4 };
/** Here ends the shadow of the mast, and here you stand */
export const YOU = lying([CAB.x, CAB.z], ALL * STOREY + CAB.mast);

export function nextPlan(s) {
  const w = (phrase, id) => s.T.G(phrase, 0, s.r(id) - 0.1);
  const p = {
    a: s.r('5.32'), start: s.r('5.32') - 0.45, job: w('job', '5.32'), next: w('next', '5.32'), door: w('door', '5.32'), close: w('close', '5.32'), him: w('him', '5.32'),
    c: s.r('5.33'), hospitals: w('hospital\'s', '5.33'), fresh: w('new', '5.33'), building: w('building', '5.33'), up: w('up', '5.33'),
    count: w('Twenty-six', '5.34'), stories: w('stories', '5.34'), tower: w('tower', '5.35'), end: s.r('5.36'),
    ground: w('ground', '5.36'), looking: w('looking', '5.36'), upwards: w('up', '5.36'),
    f: s.r('5.37'), what: w('what if', '5.37'), somethings: w('something\'s', '5.37'), waiting: w('waiting', '5.37'), you: w('you', '5.37'), too: w('too', '5.37'), cut: s.r('S.01') - 1.4,
  };
  const leaves = p.end - 0.27;
  return { ...p, goes: p.him + 0.3, up2: p.stories + 0.92, lands: p.tower - 0.08, leaves, seen: leaves + 0.82, tips: leaves + 1.36, above: leaves + 2.14, falls: p.ground + 0.12, there: p.ground + 2.34 };
}
/** The knock when the cab lands, in px: the whole picture gives a little */
const knock = (t, p) => { const after = t - p.lands; return after <= 0 || after > 1.2 ? 0 : 8 * Math.exp(-7.5 * after) * Math.sin(34 * after); };
/** How steeply it looks down, in radians. First only so far that both buildings and the beginning of their shadow stand in the picture, and there it nearly rests, for half a second. Then it tips over until it looks straight down on you, and comes up again while it falls */
const tipAt = (t, p) => glide(t, [[p.leaves + 0.06, 0], [p.seen, 0.435], [p.tips, 0.465], [p.above, 1.36], [p.falls - 0.08, Math.PI / 2], [p.falls + 0.05, Math.PI / 2], [p.there, 0.302], [p.cut - 1 / 30, 0.28274]]);
/** So many metres from you, always so that you stand on the axis of the lens */
function roundYou(t, p, tip) {
  const far = Math.exp(glide(t, [[p.leaves, Math.log(224)], [p.falls, Math.log(200)], [p.there, Math.log(9.95)], [p.cut - 1 / 30, Math.log(9.071)]]));
  return [YOU[0], far * Math.sin(tip), YOU[2] - far * Math.cos(tip)];
}
/**
 * One flight without a cut, and the camera always looks the same way. Close in front of the corner · straight back until both buildings stand there · up with the steel until the last storey lies a little above our eyes ·
 * back until the whole tower stands in its field with its shadow, a breath · over the edge until it looks straight down on you · and down, until it stands behind you
 */
export function nextEye(t, p) {
  const tip = tipAt(t, p);
  if (t >= p.above) return lens({ at: roundYou(t, p, tip), tip, cy: glide(t, [[p.above, 815], [p.falls, 815], [p.there, 800]]), near: 0.3 });
  const far = p.goes + 1.36;
  const deep = Math.exp(glide(t, [[p.start, Math.log(2.55)], [p.start + 1, Math.log(2.62)], [p.next - 0.15, Math.log(3.41)], [p.goes, Math.log(3.5)], [far, Math.log(62)], [p.up - 0.1, Math.log(64.5)], [p.up2, Math.log(82)], [p.leaves, Math.log(83.5)]]));
  const x = glide(t, [[p.start, 0.446], [p.start + 1, 0.46], [p.next - 0.15, 0.73], [p.next + 1, 0.73]]) + 13.27 * clamp((deep - 3.5) / 58.5) - glide(t, [[p.building + 0.35, 0], [p.up2, 11.1]]);
  const y = EYE + 86.65 * cruise(lin(p.building + 0.36, p.up2, t), 0.2, 0.35);
  const cy = glide(t, [[p.start, 435], [p.start + 1, 442], [p.next - 0.15, 560], [p.goes, 562], [far, 604], [p.up, 670], [p.up2, 770], [p.leaves, 772], [p.seen, 792], [p.tips, 794], [p.above, 815]]) + knock(t, p);
  const back = glide(t, [[p.leaves, 0], [p.seen, 0.49], [p.tips, 0.515], [p.above, 1]]);
  const over = roundYou(t, p, Math.max(tip, 1.1));
  return lens({ at: [x, y, -deep].map((value, axis) => mix(value, over[axis], back)), tip, cy });
}
/** How many storeys stand, 4 … 26. Between two whole numbers one is just being built. From "up" on they grow at an even pace, a little faster than the camera rides up */
export const storeysAt = (t, p) => glide(t, [[p.goes + 0.4, 4], [p.hospitals, 6.1], [p.fresh, 7.8], [p.up, 10.6], [p.count, 16.6], [p.count + 0.5, 21.4], [p.stories - 0.1, 25.2], [p.stories + 0.02, ALL]]);
/** The light of the hour: night 1 → 0 (before the sun rises), evening 0 → 1, dusk = both, morning = the sun stands low on the right, late = low on the left */
export function hourAt(t, p) {
  const [night, evening] = [1 - smooth(p.c + 0.3, p.building + 0.7, t), smooth(p.count + 0.15, p.tower - 0.05, t)];
  return { night, evening, last: 0, dusk: Math.max(night, 0.72 * evening), morning: smooth(p.c + 0.2, p.c + 1.1, t) * (1 - smooth(p.up - 0.5, p.up + 0.46, t)), late: smooth(p.count + 0.1, p.stories + 0.4, t) };
}
/** How deep the tones of this hour are, see deepen(). At night they are deep enough by themselves */
export const depthOf = (h) => (1 - h.night) * mix(0.86, 0.62, h.evening) * (1 - h.last);
/** The sun: [degrees to the right, degrees above the horizon]. When it changes from the morning to the afternoon, half a second after “up”, its light has to be gone, or the whole sky jumps */
export const sunAt = (t, p) => (t < p.up + 0.5
  ? glide(t, [[p.c + 0.3, [27, -3]], [p.c + 1.4, [25, 14]], [p.up + 0.4, [21, 31]]])
  : glide(t, [[p.count + 0.1, [-23, 42]], [p.stories + 0.35, [-23, 25]], [p.tower + 0.2, [-23, 19.5]], [p.end + 1.6, [-23, 18.4]]]));
/** Sky and land. comes = while it takes the place of the football field (5.31 → 5.32): { there 0..1 = how much of its sky one sees, lower = [far, middle, near] = so many px its rows of trees still lie too low } */
export function around(ctx, see, t, p, h, comes = null) {
  const over = (c) => sky(c, see, h, sunAt(t, p), 3 * t + 60 * smooth(p.c, p.tower, t));
  if (!comes) {
    over(ctx);
    land(ctx, see, t, h);
    return;
  }
  if (comes.there > 0) lightOver(ctx, 'the sky next door', (c) => { over(c); earth(c, see, h); }, () => `rgba(0, 0, 0, ${comes.there})`);
  land(ctx, see, t, h, comes.lower);
}
const boxOf = (points) => { const [xs, ys] = [points.map(([x]) => x), points.map(([, y]) => y)]; return { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) }; };

// ── the old clinic ──
/** Its wall in the alley, with the light from the other side on it. It lies behind the new building */
export function alley(ctx, see, h) {
  const { deep, high, storey } = HOUSE;
  if (see.at[0] < 0.02) return;
  const side = (z0, z1, y0, y1) => [[0, y1, z0], [0, y1, z1], [0, y0, z1], [0, y0, z0]];
  const wall = piece(see, side(0, deep, 0, high), 0.3);
  if (!wall) return;
  form(ctx, wall, hours(h, '#38409a', '#a8b0ea', '#5d5aac'), sh(boxOf(wall).x1 + 20, 0, see([0, 0, 0])[0], 0, '#8a5aa0', 0.55 * h.night));
  const panes = [];
  for (let i = 0; i < 9; i++) for (let j = 0; j < 8; j++) { const [z, y] = [WINDOW.every * (j + 1), FLOOR + (i - 4) * storey]; if (y > 0 && y < high) panes.push(side(z, z + 1.25, y + 0.8, y + 2.02)); }
  beams(ctx, pieces(see, panes, 0.3), hours(h, '#1d2470', '#5a70c4', '#2f327c'));
}
export function oldClinic(ctx, see, h) {
  const { left, deep, high, floors, storey } = HOUSE;
  const [base, dark] = [hours(h, '#262d80', '#7481d6', '#5a58a8'), hours(h, '#141a58', '#4a57b2', '#2b2c74')];
  const [corner, , k] = see([0, 0, 0]);
  if (see.at[1] > high) { // its flat roof
    const roof = piece(see, [[left, high, 0], [0, high, 0], [0, high, deep], [left, high, deep]]);
    if (roof) form(ctx, roof, hours(h, '#4a50ac', '#c3caf4', '#b98aae'), sh(corner, 0, corner - 40 * k, 0, dark, 0.4));
  }
  const front = piece(see, panel(left, 0, 0, high), 0.3);
  if (!front) return;
  const { x0, y0, y1 } = boxOf(front);
  form(ctx, front, base, sh(0, y1 + 0.1 * k, 0, mix(y1, y0, 0.7), dark, 0.75), sh(corner + 2, 0, corner - Math.min(700, 9 * k), 0, hours(h, '#6a62bc', '#ffe6bd', '#6a62bc'), 0.7), h.late > 0 && sh(x0, 0, mix(x0, corner, 0.7), 0, '#ffb08a', 0.75 * h.late));
  beams(ctx, pieces(see, Array.from({ length: floors }, (_, i) => panel(left, 0, storey * i - 0.16, storey * i + 0.1)), 0.3), dark);
  const [[, top], [, sill]] = [see([0, high, 0]), see([0, 0, 0])];
  const rows = [];
  for (let i = 0; i < floors; i++) for (let j = 0; j < 25; j++) if (i !== 4 || j) rows.push(panel(WINDOW.left - WINDOW.every * j, -0.1 - WINDOW.every * j, storey * i + 0.8, storey * i + 2.1));
  beams(ctx, pieces(see, rows, 0.3), hours(h, '#151b5e', '#3a4fa6', '#272b70'), sh(0, Math.max(-90, top), 0, Math.min(H + 90, sill), hours(h, '#4a56b8', '#d8e4ff', '#e8908a'), 0.6));
  if (k > 60) return;
  beams(ctx, pieces(see, [panel(left - 0.5, 0.35, high - 0.2, high + 0.7)]), hours(h, '#4a50ac', '#dfe4ff', '#c08aa8'));
  const [x, y, , away] = see([-9.4, high + 0.7, 0]); // the sign on its roof
  if (y < -8 * k || y > H + 8 * k || away < 1) return;
  beams(ctx, [[[x - 1.6 * k, y - 1.4 * k], [x - 1.2 * k, y - 1.4 * k], [x - 1.2 * k, y], [x - 1.6 * k, y]], [[x + 1.2 * k, y - 1.4 * k], [x + 1.6 * k, y - 1.4 * k], [x + 1.6 * k, y], [x + 1.2 * k, y]]], dark);
  form(ctx, (c) => c.roundRect(x - 3.1 * k, y - 7.3 * k, 6.2 * k, 6.2 * k, 0.7 * k), '#2f86d0', sh(x - 3.4 * k, 0, x + k, 0, '#9fe0ff', 0.6), sh(0, y - 0.8 * k, 0, y - 4.6 * k, '#1b4a9c', 0.8));
  type(ctx, 'H', x, y - 2.35 * k, { size: 5.2 * k, font: 'sans', weight: 800, color: P.cream, align: 'center' });
}

// ── the new building ──
/** Who works up there: [storey, x, way he looks]. He is there as soon as his floor has been laid */
const MATES = [[5, 19.6, -1], [7, 9.2, 1], [9, 24.4, -1], [12, 13.6, 1], [15, 21.5, -1], [19, 8.8, 1], [22, 24.2, -1], [24, 11.2, 1]];
/** How far the floor of storey i has been pushed in, 0..1. The last two come when everything else is done */
const laid = (i, n, t, p) => (i <= 4 ? 1 : smooth(i + 0.9, i + 1.8, n + 2 * smooth(p.stories - 0.1, p.stories + 0.45, t)));
/** front: the girder at the height of his window is there */
export function newBuilding(ctx, see, t, p, h, { front = true } = {}) {
  const n = storeysAt(t, p);
  const { left, right, first, bay, bays, rows, thick } = STEEL;
  const clad = glide(t, [[p.goes + 1, 0], [p.up, 4], [p.count, 7], [p.stories, 15], [p.tower + 0.3, 19]]);
  const whole = Math.floor(n + 1e-6);
  const part = n - whole;
  const [, foot, k] = see([left, 0, 0]);
  if (foot < -200) return; // the camera has tipped over, both buildings are above the picture
  const colours = [[hours(h, '#4a50ae', '#5c68c4', '#4a4298'), hours(h, '#dfe6ff', '#ffe6b8', '#ffc08a')], [hours(h, '#3a3f98', '#8088d2', '#5f52a4'), hours(h, '#8f97e0', '#ffeccb', '#f2a088')], [hours(h, '#2f3588', '#a2a6e0', '#7a64ae'), hours(h, '#6a72c8', '#fff0d8', '#d88c98')]];
  for (let j = rows.length - 1; j >= 0; j--) {
    const z = rows[j];
    const [list, bright] = [[], []];
    for (let i = j ? 1 : 0; i <= bays; i++) { // behind the first column one looks through
      const x = first + bay * i;
      const top = whole * STOREY + STOREY * (whole < ALL ? Math.max(0.36, Math.min(1, part / 0.5)) : 0.1);
      list.push(beam(see, [x, 0, z], [x, top, z], thick));
      bright.push(beam(see, [x, 0, z], [x, top, z], thick, (h.late > 0.5 ? 1 : -1) * 0.38, 0.22));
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
      for (let i = 1; i <= Math.min(ALL, whole); i++) {
        const share = laid(i, n, t, p);
        if (share <= 0) continue;
        const x0 = mix(right, 1.5, share);
        (i * STOREY < see.at[1] ? tops : under).push([[x0, i * STOREY, near], [right, i * STOREY, near], [right, i * STOREY, far], [x0, i * STOREY, far]]);
      }
      beams(ctx, pieces(see, under, 0.3), hours(h, '#1c2168', '#6c74c0', '#40388c'));
      beams(ctx, pieces(see, tops, 0.3), hours(h, '#4549a2', '#a7abe2', '#a878ac'));
      if (!j && whole < 7) beams(ctx, [beam(see, [1.5, 4 * STOREY - 0.2, near], [right, 4 * STOREY - 0.2, near], 0.4)], hours(h, '#2c3288', '#6c74c0', '#453d92'));
    }
    beams(ctx, list, colours[j][0]);
    beams(ctx, bright, colours[j][1]);
    if (j === 1 && h.evening > 0.05 && k > 3) for (const [x, i] of [[4.6, 23], [27, 24], [13, 22], [21.5, 25], [9.5, 25], [17, 23]]) { // lamps of the site on the upper floors
      const [lx, ly, lk] = see([x, i * STOREY - 0.75, z]);
      if (lx < -60 || lx > W + 60 || ly < -60 || ly > H + 60) continue;
      halo(ctx, lx, ly, 12 + 2.6 * lk, '#ffb45e', 0.95 * h.evening, { grain: 0.2 });
      form(ctx, (c) => c.ellipse(lx, ly, 1.2 + 0.24 * lk, 1 + 0.16 * lk, 0, 0, 7), rgba('#fff3cf', h.evening));
    }
  }
  if (clad > 0.02 && k < 60) wall(ctx, see, clad, h);
  if (k < 40 && k > 5) for (const [i, x, way] of MATES) {
    const there = smooth(i + 1, i + 2, n);
    if (there <= 0) continue;
    const [mx, my, mk] = see([x + 0.8 * Math.sin(0.9 * t + i), i * STOREY, 0]);
    if (my < -60 || my > H + 80) continue;
    ctx.save();
    ctx.globalAlpha *= there;
    mate(ctx, [mx, my], mk, hours(h, '#1b2060', '#39429a', '#1f1f62'), hours(h, '#aab4f4', '#ffffff', '#ffc9a8'), [0.45 * way, 0.1 + 0.2 * Math.sin(5 * t + 2 * i)]);
    ctx.restore();
  }
}
/** The wall of the finished storeys in the violet of the tower, ten windows a storey */
function wall(ctx, see, clad, h) {
  const { left, right, rows } = STEEL;
  const whole = Math.floor(clad);
  const from = left - 0.25;
  if (see.at[0] > right + 1) { // its narrow side
    const side = piece(see, [[right + 0.2, whole * STOREY, 0], [right + 0.2, whole * STOREY, rows[2]], [right + 0.2, 0, rows[2]], [right + 0.2, 0, 0]]);
    if (side) form(ctx, side, hours(h, '#2b3090', '#565fc4', '#39378c'));
  }
  const parts = pieces(see, [panel(from, right + 0.2, 0, whole * STOREY), panel(from, mix(from, right + 0.2, clad - whole), whole * STOREY - 0.01, (whole + 1) * STOREY)]);
  if (!parts.length) return;
  const [x0, x1] = [see([from, 0, 0])[0], see([right, 0, 0])[0]];
  const [ground, top] = [see([0, 0, 0])[1], see([0, Math.max(0.6, clad) * STOREY, 0])[1]]; // grows evenly, or the light on the panes jumps with every storey
  beams(ctx, parts, hours(h, '#3d43a2', '#666fd4', '#5d56b2'), sh(0, ground, 0, mix(ground, top, 0.55), hours(h, '#1b2068', '#3f49aa', '#2b2a78'), 0.75), sh(x1 + 4, 0, mix(x1, x0, 0.4), 0, hours(h, '#6a72c8', '#fff0d0', '#3a3590'), 0.7), h.late > 0 && sh(x0 - 4, 0, mix(x0, x1, 0.55), 0, '#ffae86', 0.85 * h.late));
  const [panes, lamps, lines] = [[], [], []];
  const random = prng(5329);
  for (let i = 0; i <= whole; i++) {
    const share = i < whole ? 1 : clad - whole;
    const y = i * STOREY;
    if (i && i < whole + 1) lines.push(panel(from, i < whole ? right + 0.2 : mix(from, right, share), y - 0.14, y + 0.12));
    for (let n = 0; n < 10; n++) { const own = random(); if ((n + 1) / 10 <= share) (h.evening > 0.6 && own < 0.24 ? lamps : panes).push(panel(from + 0.7 + 2.93 * n, from + 2.75 + 2.93 * n, y + 0.95, y + 3.25)); }
  }
  beams(ctx, pieces(see, lines), hours(h, '#23297c', '#5f69c4', '#36348a'));
  beams(ctx, pieces(see, panes), hours(h, '#1a2066', '#4a62b4', '#2b2f78'), sh(0, top, 0, ground, hours(h, '#5a66c4', '#dcebff', '#ffb08f'), 0.75));
  beams(ctx, pieces(see, lamps), '#ffd28a');
}

// ── the tarpaulin that says what is built here ──
const TARP = { x0: 2.2, x1: 29.8, top: 6 * STOREY - 0.55, long: 11.4 };
const LINES = [{ text: 'THE HOSPITAL’S', size: 4.45, foot: 4.85 }, { text: 'NEW BUILDING', size: 4.72, foot: 9.45 }];
/** It hangs from the sixth girder and unrolls with the words */
export function tarpaulin(ctx, see, t, p, h) {
  const long = glide(t, [[p.hospitals - 0.16, 0], [p.hospitals + 0.24, 5.3], [p.fresh - 0.06, 5.75], [p.fresh + 0.34, TARP.long]]);
  const start = smooth(p.hospitals - 0.42, p.hospitals - 0.16, t);
  const [, top, k] = see([0, TARP.top, 0]);
  if (start <= 0 || top > H + 40) return;
  const at = (x, down) => { const [px, py] = see([x, TARP.top - down, -0.35]); return [px, py]; };
  const waves = (down) => 0.12 * Math.sin(2.6 * t + 0.7 * down) * clamp(down / 6);
  const swell = (x) => 0.1 * Math.sin(1.9 * t + 0.42 * x);
  // the ropes at its upper edge
  const eyes = Array.from({ length: 7 }, (_, i) => mix(TARP.x0 + 0.4, TARP.x1 - 0.4, i / 6));
  const rope = hours(h, '#c9cdf0', '#f6f2e6', '#ffd9a8');
  beams(ctx, eyes.map((x) => limb([at(x, -0.75 * start), at(x, 0.2)], [Math.max(0.6, 0.05 * k), Math.max(0.6, 0.05 * k)], 2)), rope);
  if (long > 0.05) {
    const edge = (x, from, to) => Array.from({ length: 13 }, (_, i) => { const down = mix(from, to, i / 12); return at(x + waves(down), down); });
    const low = Array.from({ length: 21 }, (_, i) => { const x = mix(TARP.x1, TARP.x0, i / 20); return at(x + waves(long), long + swell(x)); });
    const cloth = [at(TARP.x0, 0), ...eyes.slice(1, -1).flatMap((x) => [at(x - 2.1, 0.12), at(x, 0)]), at(TARP.x1, 0), ...edge(TARP.x1, 0, long), ...low, ...edge(TARP.x0, long, 0)];
    const [paper, shade, light] = [hours(h, '#b9b3da', '#f4ead2', '#f1d3b4'), hours(h, '#5b559f', '#b59fc0', '#9a7ab0'), hours(h, '#ffd6a8', '#fffdf3', '#ffeccb')];
    const [left, right] = [at(TARP.x0, 0)[0], at(TARP.x1, 0)[0]];
    form(ctx, cloth, paper, sh(right + 4, 0, mix(right, left, 0.55), 0, light, 0.9), sh(left - 4, 0, mix(left, right, 0.3), 0, shade, 0.6), sh(0, at(0, long)[1] + 4, 0, at(0, long - 3.2)[1], shade, 0.7), (c) => {
      for (const [x, lean] of [[6.4, 0.5], [12.7, -0.4], [19.4, 0.5], [25.3, -0.5]]) form(c, limb([at(x, -0.2), at(x + lean + swell(x), 0.5 * long), at(x + 2.2 * lean, long)], [0.03 * k, 0.32 * k, 0.05 * k], 20), rgba(shade, 0.22));
      for (const { text, size, foot } of LINES) type(c, text, ...at(16 + 0.6 * waves(foot), foot), { size: size * k, color: '#232873', align: 'center' });
    });
    form(ctx, (c) => { for (const x of eyes) { const [px, py] = at(x, 0.36); c.moveTo(px + 0.16 * k, py); c.arc(px, py, 0.16 * k, 0, 7); } }, hours(h, '#6a63aa', '#b59fc0', '#9a7ab0'));
  }
  // what is still rolled up, in the end only the bar that holds it down
  const thick = mix(0.28, 1.05, 1 - long / TARP.long) * start;
  const roll = [at(TARP.x0 - 0.35, long + swell(TARP.x0)), at(TARP.x1 + 0.35, long + swell(TARP.x1))];
  form(ctx, limb(roll, [thick * k * 0.62, thick * k * 0.62], 4), hours(h, '#8d86c4', '#dccbb8', '#d9b39c'), sh(0, roll[0][1] - 0.6 * thick * k, 0, roll[0][1] + 0.1 * k, hours(h, '#ffd6a8', '#fffdf3', '#ffeccb'), 0.8), sh(0, roll[0][1] + 0.7 * thick * k, 0, roll[0][1], hours(h, '#454089', '#9a86ae', '#7a5a96'), 0.8));
}
/** The mast of the crane, its arm is far above the picture */
export function craneMast(ctx, see, h) {
  const [x, y, k] = see([46, 0, 12]);
  if (k < 30 && x < W + 60 && see.tip < 0.2) crane(ctx, x, y, k, hours(h, '#5058b4', '#6d78cc', '#5a4a9c'), { high: 200, way: -1, turn: 1 });
}
