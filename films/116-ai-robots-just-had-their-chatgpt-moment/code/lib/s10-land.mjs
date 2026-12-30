// 10.13 to 10.16: the table shoots out of the house, over hills and a bridge to the horizon, and no place is laid like another. You put your lunch box at its start. Then the lid flies up: the mess of last week, and you pull it straight.
import { art, at, bk, clamp, even, form, H, lin, memo, mix, orb, osc, personS, rgba, ring, s2, sh, STRIDE, type, W } from '../../../../bausatz/index.mjs';
import { capsule, CAST, cloth, GOLD, lunchbox, matter, oval, part, plank, put, robotF, SHELL, tableOn, tomato, YOURS } from './signs.mjs';
import { eye } from './s1.mjs';
import { sleeve, through } from './hook-parts.mjs';
import { flight } from './s6-fly.mjs';
import { clockSpot } from './s10-checks.mjs';
import { cardFalls, come, EVENING, field, FULL, VELVET } from './s10.mjs';
import { knot, line } from './s10-rope.mjs';

// ── 10.13: the way of the table ──
/** Middle line of the table on the screen, from us to the horizon: [x, y, width in px]. A new list begins behind a crest */
const WAY = [
  [[900, 1300, 1500], [902, 1010, 960], [906, 850, 600], [922, 745, 360], [968, 676, 214], [1052, 634, 146], [1118, 612, 120]],
  [[1150, 598, 112], [1010, 590, 104], [850, 580, 96], [700, 566, 88], [596, 544, 78], [560, 520, 66], [590, 496, 56]],
  [[640, 480, 46], [800, 474, 42], [980, 462, 37], [1130, 446, 31], [1236, 426, 25], [1290, 408, 19]],
  [[1322, 398, 15], [1420, 390, 12], [1500, 380, 9], [1550, 368, 6]],
];
const WIDE = 0.34; // a table that runs across is seen this flat
const LINES = WAY.map((list) => {
  const dense = [];
  for (let i = 0; i < list.length - 1; i++) for (let k = 0; k < 24; k++) {
    const u = k / 24;
    const [a, b, c, d] = [list[Math.max(0, i - 1)], list[i], list[i + 1], list[Math.min(list.length - 1, i + 2)]];
    dense.push([0, 1, 2].map((axis) => 0.5 * (2 * b[axis] + (c[axis] - a[axis]) * u + (2 * a[axis] - 5 * b[axis] + 4 * c[axis] - d[axis]) * u * u + (3 * b[axis] - a[axis] - 3 * c[axis] + d[axis]) * u ** 3)));
  }
  dense.push(list[list.length - 1]);
  return dense;
});
/** Every step of the way with its length in table widths, so that places stand equally far apart */
const STEPS = (() => {
  let sum = 0;
  return LINES.map((points) => points.map(([x, y, w], i) => {
    if (i) { const [px, py] = points[i - 1]; sum += Math.hypot((x - px) / w, (y - py) / (w * WIDE)); }
    return [x, y, w, sum];
  }));
})();
const FAR = STEPS[3][STEPS[3].length - 1][3];
/** The edges of a piece of table: side −1 | 1, down = px lower as a share of its width */
const edgeOf = (points, side, down = 0) => points.map(([x, y, w], i) => {
  const [ax, ay] = points[Math.max(0, i - 1)];
  const [bx, by] = points[Math.min(points.length - 1, i + 1)];
  const [dx, dy] = [bx - ax, (by - ay) / WIDE];
  const long = Math.hypot(dx, dy) || 1;
  return [x + (side * -dy * w) / long / 2, y + (side * dx * w * WIDE) / long / 2 + down * w];
});
const near = (reach) => STEPS.map((points) => points.filter(([, , , s]) => s <= reach));
const CLOTH = matter('#8a62bd', '#ffd9b4', '#2f1c69', '#fff0d2');
const EVE = matter('#e0a4b4', '#ffe8bc', '#8a5aa8', '#fff6dc'); // far away it catches the evening light
function ribbon(ctx, points, lamp, light = CLOTH) {
  if (points.length < 3) return;
  const [left, right] = [edgeOf(points, -1), edgeOf(points, 1)];
  const low = [edgeOf(points, -1, 0.13), edgeOf(points, 1, 0.13)];
  form(ctx, [...low[0], ...low[1].slice().reverse()], '#2a1a62');
  form(ctx, [...left, ...low[0].slice().reverse()], '#3a2478');
  form(ctx, [...right, ...low[1].slice().reverse()], '#3a2478');
  part(ctx, [...left, ...right.reverse()], light, lamp, { edge: 0, wrap: 0.6, dark: 0.35 });
}
// every place is laid for other work
const [WOOD, IRONISH, CREAM, GREEN, PLUM, BLUE] = [matter('#a8603f', '#ffcf96', '#4a2348', '#ffecc8'), matter('#5a67b8', '#dfe4ff', '#1d2566', '#ffffff'), matter('#efe2cc', '#fffaf0', '#9a8abf', '#ffffff'), matter('#2f8f76', '#b2f0c8', '#12395a', '#f0fff4'), matter('#8f4a80', '#f4b4c2', '#371a52', '#ffe6f0'), matter('#3c57b4', '#b4c6ff', '#141d5c', '#ffffff')];
/** Things for one place each, about 100 wide, standing on y = 0 */
const THINGS = [
  (c, l) => { part(c, oval([0, -5], 50, 15), CREAM, l); part(c, oval([0, -8], 34, 9), CREAM, [0, 900]); part(c, capsule([-66, -2], [-60, -26], 3), IRONISH, l); part(c, capsule([66, -2], [60, -26], 3), IRONISH, l); },
  (c, l) => { part(c, plank(-44, -58, 88, 58, 10), IRONISH, l); part(c, oval([0, -58], 46, 10), IRONISH, l, { edge: 0.06 }); part(c, capsule([-62, -42], [-44, -42], 5), IRONISH, l); part(c, capsule([44, -42], [62, -42], 5), IRONISH, l); part(c, oval([0, -70], 8), GOLD, l); },
  (c, l) => { part(c, put(capsule([-50, -8], [34, -8], 9), [0, 0], -0.2), GOLD, l); part(c, oval([44, -20], 24, 15), GOLD, l); form(c, oval([56, -23], 12, 7), '#5a3a86'); },
  (c, l) => { part(c, plank(-46, -20, 92, 18, 3), PLUM, l); part(c, plank(-40, -38, 80, 18, 3), BLUE, l); part(c, plank(-44, -56, 84, 18, 3), GREEN, l); },
  (c, l) => { part(c, [[-30, 0], [30, 0], [38, -44], [-38, -44]], WOOD, l); for (const a of [-0.8, -0.3, 0.25, 0.75]) part(c, put(even([[0, 0, 1], [14, -34], [0, -70, 1], [-14, -34]], 30, 0.5), [0, -42], a), GREEN, l); },
  (c, l) => { part(c, even([[-20, -86, 1], [14, -86, 1], [16, -34], [52, -20], [54, -2, 1], [-22, -2, 1]], 60, 0.5), WOOD, l); part(c, plank(-24, -8, 80, 9, 3), BLUE, l); },
  (c, l) => { part(c, plank(-50, -36, 100, 36, 4), PLUM, l); part(c, plank(-50, -50, 100, 18, 6), CREAM, l); for (const x of [-28, 0, 28]) part(c, capsule([x, -50], [x, -68], 3), GOLD, l); },
  (c, l) => { part(c, plank(-50, -46, 100, 46, 5), GREEN, l); part(c, capsule([-18, -58], [18, -58], 5), IRONISH, l); form(c, plank(-50, -26, 100, 4), '#12395a'); part(c, plank(-9, -32, 18, 14, 2), GOLD, l); },
  (c, l) => { part(c, even([[-34, -4, 1], [-40, -40], [0, -72], [40, -40], [34, -4, 1]], 60, 0.5), CREAM, l); part(c, plank(-44, -10, 88, 10, 5), CREAM, l); part(c, oval([0, -74], 7), PLUM, l); },
  (c, l) => { part(c, capsule([-30, -3], [-30, -78], 4), IRONISH, l); part(c, [[-60, -58], [0, -58], [-14, -92], [-46, -92]], GOLD, l); part(c, oval([-30, -4], 24, 6), IRONISH, l); part(c, plank(8, -14, 48, 12, 2), CREAM, l); },
  (c, l) => { part(c, oval([-16, -26], 30, 26), BLUE, l); part(c, oval([28, -18], 22, 18), PLUM, l); part(c, capsule([-52, -52], [44, -4], 2.6), GOLD, l); part(c, capsule([48, -56], [-30, -6], 2.6), GOLD, l); },
  (c, l) => { part(c, plank(-52, -14, 104, 12, 3), WOOD, l); part(c, oval([-10, -30], 40, 20), WOOD, l, { edge: 0.07 }); for (const x of [-32, -12, 8]) form(c, put(plank(-2, -12, 4, 22, 2), [x, -34], 0.4), '#ffe1ae'); },
  (c, l) => { part(c, plank(-36, -70, 72, 68, 6), BLUE, l); form(c, plank(-28, -62, 56, 42, 3), '#cfe0ff'); part(c, plank(-50, -8, 100, 8, 3), IRONISH, l); },
];
const GAP = 0.74; // from one place to the next, in widths of the table
/** All places from the far end to us: { x, y, size, i, s } */
const PLACES = (() => {
  const list = [];
  let next = 1.42;
  STEPS.forEach((points) => points.forEach(([x, y, w, s]) => { if (s >= next) { list.push({ x, y, size: w * 0.42, i: list.length, s }); next = s + GAP; } }));
  return list.reverse();
})();
/** All places as far as the table has got. sun = where the light is, wave = how far (in widths of the table) a hop has run along it, or null */
function laid(ctx, reach, sun, wave) {
  for (const { x, y, size, i, s } of PLACES) {
    if (s > reach) continue;
    const pop = bk(lin(s, s + 1.6 + 0.4 * s / FAR, reach));
    if (size < 3.4) { form(ctx, oval([x, y - size * 0.1], size * 0.5, size * 0.2), i % 2 ? '#ffe6c0' : '#d9b8e6'); continue; }
    const hop = wave == null ? 0 : Math.sin(Math.PI * lin(0, 5, wave - s));
    ctx.save();
    ctx.translate(x, y);
    const k = (size / 100) * Math.max(0.05, pop);
    const aside = clamp((x - sun[0]) / 900, -1, 1); // the shadow turns away from the sun
    if (size > 14) form(ctx, oval([0.5 * size * aside, 0], size * (0.6 + 0.4 * Math.abs(aside)), size * 0.15), rgba('#1c0f4c', 0.5));
    ctx.translate(0, -0.42 * size * hop);
    ctx.rotate(0.24 * hop * (i % 2 ? 1 : -1));
    ctx.scale(k, k);
    THINGS[(i * 5 + 2) % THINGS.length](ctx, [(sun[0] - x) / k, -y / k]);
    ctx.restore();
  }
}
/** The robots of the shift: x, y of their feet, height, on which piece of the table they work. The first one walks beside it, the others stand behind it */
const SHIFT = [[806, 752, 216, 0], [968, 566, 140, 1], [764, 552, 126, 1], [760, 464, 66, 2], [1086, 440, 54, 2]];
/** Those of one piece of the table. start = when the first one comes, sun = where the light is */
function shift(ctx, t, start, piece, sun) {
  SHIFT.forEach(([x, y, h, place], i) => {
    if (place !== piece) return;
    const here = i ? s2(lin(start + 0.16 * i, start + 0.16 * i + 0.4, t)) : lin(start, start + 1.7, t);
    if (here <= 0) return;
    const work = Math.sin(3.4 * t + 1.7 * i) * (i ? 1 : lin(0.85, 1, here));
    const arm = (side) => ({ to: [side * 155, mix(-500, -760, 0.5 - 0.5 * side * work)], pose: 'rest', bend: -side });
    const options = { who: SHELL.hall, lamp: [sun[0], 0], eye: 1, mind: 0.8, turn: 0.6 * work, lean: 0.08 * work, left: arm(-1), right: arm(1) };
    ctx.save();
    if (i) { // it comes up behind the edge of the table
      ctx.beginPath();
      ctx.rect(x - h, y - 1.4 * h, 2 * h, 1.36 * h);
      ctx.clip();
      robotF(ctx, x, y + 0.46 * h + 0.7 * h * (1 - here), h, options);
    } else {
      const walks = x - 900 * (1 - here);
      form(ctx, oval([walks, y], 0.26 * h, 0.05 * h), rgba('#0e0b34', 0.6));
      robotF(ctx, walks, y, h, { ...options, ph: 5 * here, amp: 1 - lin(0.9, 1, here) });
    }
    ctx.restore();
  });
}
const SUN = [1560, 338]; // where it stands in the evening, when you measure your own job
/** The sun on its way over the land, day 0..1 = from the left edge over the top down to its place in the evening */
const sunAt = (day) => { const a = Math.PI * s2(day); return [730 - 830 * Math.cos(a), SUN[1] - 288 * Math.sin(a) ** 0.7]; };
const TREES = [[1676, 588, 200], [1752, 584, 262], [1846, 578, 216]]; // three poplars on the hill in front: x, y of the foot, height
const [POPLAR, TRUNK] = [matter('#3f3a86', '#ffc08a', '#1b1450', '#ffe6bc'), '#1b1450'];
/** Their shadows turn round them and get longer, that is how one sees the hours */
function poplars(ctx, t, sun) {
  const low = lin(60, SUN[1], sun[1]);
  for (const [x, y, h] of TREES) {
    const [aside, down] = [(x - sun[0]) * mix(0.16, 0.5, low), h * mix(0.35, 0.8, low)];
    form(ctx, even([[x - 6, y, 1], [x - 0.13 * h + 0.4 * aside, y + 0.4 * down], [x + aside, y + down], [x + 0.13 * h + 0.4 * aside, y + 0.4 * down], [x + 6, y, 1]], 40, 0.5), rgba('#120b3c', 0.62));
    form(ctx, plank(x - 4, y - 0.2 * h, 8, 0.2 * h + 2), TRUNK);
    const sway = osc(t, 0.02 * h, x, 2);
    part(ctx, even([[x, y - 0.12 * h, 1], [x - 0.13 * h, y - 0.36 * h], [x + sway, y - h, 1], [x + 0.13 * h, y - 0.36 * h]], 50, 0.5), POPLAR, sun, { edge: 0.06 });
  }
}
const LAND = [ // crest points, colour, light
  { crest: [[-160, 392], [180, 352], [460, 386], [800, 360], [1130, 392], [1420, 362], [1560, 372], [1800, 350], [2080, 384]], colour: '#a2648f', glow: '#ffc48e' },
  { crest: [[-160, 440], [240, 424], [620, 470], [960, 452], [1290, 404], [1560, 430], [2080, 418]], colour: '#74468c', glow: '#f3a084' },
  { crest: [[-160, 470], [260, 486], [580, 490], [800, 540], [1000, 612], [1240, 640], [1500, 560], [1800, 500], [2080, 480]], colour: '#54357f', glow: '#d98488' },
  { crest: [[-160, 610], [240, 640], [500, 676], [800, 668], [1060, 622], [1300, 604], [1600, 590], [2080, 560]], colour: '#38246c', glow: '#a8628a' },
];
const crestLine = ({ crest }) => { const dense = []; for (let i = 0; i < crest.length - 1; i++) for (let k = 0; k < 12; k++) { const u = k / 12; const v = (1 - Math.cos(Math.PI * u)) / 2; dense.push([mix(crest[i][0], crest[i + 1][0], u), mix(crest[i][1], crest[i + 1][1], v)]); } return [...dense, crest[crest.length - 1]]; };
const ground = memo('s10 crests', () => LAND.map((layer) => [...crestLine(layer), [2080, 1300], [-160, 1300]]));
/** The bridge that carries the table over the valley */
function bridge(ctx, reach) {
  const deck = near(reach)[1].filter(([x, y]) => y > 540 && x > 600);
  if (deck.length < 3) return;
  const under = edgeOf(deck, -1, 0.13);
  const low = under[under.length - 1][0];
  const STONE = matter('#8a5a86', '#ffc296', '#33205f', '#ffe6c0');
  form(ctx, [...under, ...under.map(([x, y]) => [x, y + 16]).reverse()], '#b27a94');
  for (let x = 1120; x > 640; x -= 96) {
    if (x < low + 20) break;
    const top = 616 - (1120 - x) * 0.07;
    part(ctx, [[x - 9, top], [x + 9, top], [x + 12, 780], [x - 12, 780]], STONE, [1600, 200], { edge: 0.2 });
    form(ctx, [...Array.from({ length: 13 }, (_, i) => [x - 48 + 40 * Math.cos((i / 12) * Math.PI), top + 44 - 34 * Math.sin((i / 12) * Math.PI)]), [x - 88, top - 4], [x - 8, top - 4]], STONE.ground, sh(x, 0, x - 90, 0, STONE.dark, 0.5));
  }
}
const SKY = [[0, '#2a1f63'], [0.3, '#5a3d8e'], [0.6, '#b56f92'], [0.82, '#ffb27c'], [1, '#fff0c0']];
const DISC = matter('#ffe2a0', '#fffbe6', '#ffb066', '#ffffff');
const CLOUDS = [[1330, 86, 440], [1710, 176, 300], [1130, 214, 260]]; // right of the words: x, y, length
/** Sky, clouds and the sun with its light */
function heaven(ctx, day, sun) {
  field(ctx, 'land day', SKY, 0.1, [960, SUN[1] + 40, 1700, 300, 0.56, 1.3]);
  form(ctx, FULL, null, orb(...sun, 1000, '#ffcf96', 0.82, 0.9));
  form(ctx, oval(sun, 62), DISC.ground, orb(sun[0], sun[1] - 40, 90, DISC.lit, 0.9));
  for (const [x, y, w] of CLOUDS) {
    const at = x + 150 * (day - 1);
    form(ctx, capsule([at - w / 2, y], [at + w / 2, y - 8], 9, 5), rgba('#ffc4a0', 0.4));
  }
}
const MARKS = edgeOf(STEPS[0], -1).map(([x, y], k) => [x, y, ...STEPS[0][k].slice(2)]).filter((_, k) => k % 3 === 0);
/** The measure on the edge of the table in front of us, ticks 0..1 = how far it has run */
function measure(ctx, ticks) {
  for (const [x, y, w, s] of MARKS) {
    const lit = clamp(ticks * 8 - s);
    if (lit <= 0) continue;
    const long = 0.1 * w * (Math.round(s * 10) % 2 ? 1 : 0.6);
    form(ctx, plank(x, y - 0.006 * w, long, 0.012 * w), rgba('#ffdf96', lit));
  }
}
const RIVER = even([[700, 700], [900, 672], [1200, 690], [1500, 668], [2080, 700], [2080, 760, 1], [600, 760, 1]], 60, 0.5);
/** The land with the table, reach = how far it has got, in widths of itself. day = where the sun is, crew = when the robots come, wave = the hop that runs along the places, ticks, glow = the measure and the light on the edge */
function landscape(ctx, t, reach, { day, ticks, glow, wave, crew }) {
  const sun = sunAt(day);
  heaven(ctx, day, sun);
  const pieces = near(reach);
  LAND.forEach((layer, i) => {
    const piece = 3 - i;
    form(ctx, ground[i], layer.colour, orb(sun[0], 400, 900, layer.glow, 0.7, 0.7), sh(0, 1000, 0, layer.crest[3][1], '#1a114a', piece ? 0.45 : 0.8));
    if (piece === 1) { form(ctx, RIVER, '#6f82d6', orb(sun[0], 690, 700, '#ffcf9a', 0.8, 0.7)); bridge(ctx, reach); }
    if (piece === 0) poplars(ctx, t, sun);
    shift(ctx, t, crew, piece, sun);
    ribbon(ctx, pieces[piece], [sun[0], -200], piece > 1 ? EVE : CLOTH);
    if (piece === 0) measure(ctx, ticks);
  });
  laid(ctx, reach, sun, wave);
  if (glow <= 0) return;
  ctx.save();
  ctx.globalAlpha *= glow;
  for (const points of pieces) if (points.length > 3) form(ctx, [...edgeOf(points, 0.94), ...edgeOf(points, 1).reverse()], '#ffe09a');
  ctx.restore();
}
const DARK = matter('#2a1f5e', '#d98a78', '#0e0b34', '#ffc99a');
/** The end of the house: the wide door through which the table leaves it */
function doorway(ctx, out) {
  through(ctx, { x: 940, y: 560, s: 1.02 + 0.9 * out }, (c) => {
    for (const [x, flip] of [[-500, 1], [1652, -1]]) {
      part(c, plank(x, -500, 780, 2200), DARK, [960, 400], { edge: 0, dark: 0.7 });
      form(c, plank(flip > 0 ? 262 : 1640, -500, 30, 2200), '#c88a86', sh(0, 1200, 0, 200, '#4a2c70', 0.8));
    }
    part(c, plank(-500, -700, 2920, 770), DARK, [960, 900], { edge: 0, dark: 0.7 });
    form(c, plank(262, 56, 1408, 26), '#c88a86', sh(262, 0, 1500, 0, '#4a2c70', 0.6));
  });
}
const START = [540, 930, 190]; // the tomato clock stays where it lay: x, y, width
const BOXED = [884, 1006, 316]; // your lunch box
/** You step in from the right with the box in your hand. land = when it stands on the table, down 0..1 = it goes there, back 0..1 = you let go and straighten up */
function measuring(ctx, t, land) {
  const step = 1 - s2(lin(land - 1.0, land - 0.3, t));
  const down = s2(lin(land - 0.55, land, t));
  const back = s2(lin(land + 0.3, land + 0.9, t));
  const [px, feet, h] = [1356 + 1200 * step, 1500, 1240];
  const lamp = [1500, -200];
  personS(ctx, px, feet, h, { ...CAST.you, t, flip: true, arms: 'none', bow: 0.02 + 0.15 * down * (1 - 0.7 * back), nod: mix(0, -0.35, down) + 0.4 * back, ph: 1.4 * step, amp: 0.7 * clamp(4 * step), l: 1, r: 0.2, front: 0.2 });
  const [bx, by, w] = [mix(px - 400, BOXED[0], down), mix(960, BOXED[1], down ** 2) - 60 * Math.sin(Math.PI * down), BOXED[2]];
  form(ctx, oval([mix(bx, BOXED[0] + 14, down), BOXED[1] + 3], w * 0.6, w * 0.09), rgba('#1c0f4c', 0.6 * down));
  lunchbox(ctx, bx, by, w, { lamp, shadow: 0, squash: 0.4 * ring(t - land, 4, 8) });
  const hand = [mix(bx + 34, px - 210, back), mix(by - w * 1.04, 960, back)];
  sleeve(ctx, [px - 6 - 60 * down * (1 - back), feet - 0.745 * h + 20 * down], hand, { who: YOURS, wide: [74, 46], long: [260, 250], size: 0.98, bend: -1, pose: back > 0.4 ? 'rest' : 'closed', flip: true, lamp });
}
/** We go back while the day passes, and a little nearer again when you measure */
const throughLand = (t, s) => { const go = s2(lin(s.a, s.r('10.14') + 0.2, t)); return { x: mix(972, 960, go), y: mix(556, 540, go), s: 1.13 - 0.105 * go + 0.03 * lin(s.r('10.14'), s.b, t) }; };
function hours(ctx, t, s) {
  const shoot = lin(s.w('hours') - 0.35, s.w('shifts') + 0.1, t);
  const reach = 0.9 + (FAR + 3) * mix(s2(shoot), 1 - (1 - shoot) ** 2, 0.5);
  const out = s2(lin(s.a + 0.3, s.w('hours') + 0.9, t));
  const day = lin(s.w('hours') - 0.1, s.w('twice') + 0.9, t); // the sun goes over the whole sky while it works
  const twice = lin(s.w('never') - 0.1, s.w('twice') + 0.75, t);
  through(ctx, throughLand(t, s), (c) => {
    landscape(c, t, reach, { day, crew: s.w('robots'), wave: twice > 0 && twice < 1 ? twice * (FAR + 6) : null, ticks: lin(s.w('measure') - 0.2, s.w('number'), t), glow: 0.9 * come(t, s.w('number') - 0.25, 0.4) });
    form(c, oval([START[0] + 0.05 * (START[0] - sunAt(day)[0]), START[1] + 2], 112, 21), rgba('#1c0f4c', 0.55));
    tomato(c, ...START, { turn: 7 + 188 * s2(day), lamp: [mix(sunAt(day)[0], 1500, 0.4), -200] }); // more than three times round
    if (out < 1) doorway(c, out);
    if (t > s.r('10.14') - 0.4) measuring(c, t, s.w('own') - 0.12);
  });
  inTheSky(ctx, 'HOURS', 330, 300 + 6 * lin(s.a, s.b, t), come(t, s.w('hours') - 0.06, 0.22) * (1 - come(t, s.w('measure') - 0.2, 0.3)));
  const own = come(t, s.w('own') - 0.06, 0.22);
  inTheSky(ctx, 'YOUR', 270, 236, own);
  inTheSky(ctx, 'JOB', 474, 236, own);
}
/** A word on the left of the sky. Its shade keeps it readable while the sun goes by behind it */
function inTheSky(ctx, text, y, size, a) {
  if (a <= 0) return;
  type(ctx, text, 96 + 0.022 * size, y + 0.026 * size, { size, color: '#3a1f66', a: 0.85 * a });
  type(ctx, text, 96, y, { size, color: '#fff3d8', a });
}
/** 10.12 to 10.13: the clock stays, we rise over it and the table runs out of the house */
export const ontoTheLand = (next) => ({
  k: 'fn', lead: 0.4, dur: 1.15,
  fn(ctx, u, before, after, t, s) {
    const spot = clockSpot(t, s);
    const view = throughLand(t, next.s);
    const goal = [W / 2 + (START[0] - view.x) * view.s, H / 2 + (START[1] - 0.42 * START[2] - view.y) * view.s, 0.5 * START[2] * view.s];
    flight(ctx, u, before, after, { a: spot, b: goal, m: [820, 600, 330], carrier: (c, [x, y, r], v) => {
      if (v < 0.04 || v > 0.96) return;
      tomato(c, x, y + 0.84 * r, 2 * r, { turn: 7, lamp: [x + mix(400, 900, v), y - 900] });
    } });
  },
});

// ── 10.15: the mess in the box ──
const CHEST = [1130, 918, 470];
const HEAP = [1090, 404];
function messy(ctx, t, s, { heap = true } = {}) {
  const go = lin(s.a, s.b, t);
  const swell = Math.max(s.w('messiest') - 0.28, s.r('10.15') - UP.lead + UP.dur); // not before we are there
  const big = clamp(at(t, swell, 0.75, (x) => bk(x, 1.2)) * 0.82 + 0.18 * s2(lin(s.w('problem'), s.w('last'), t)), 0, 1.1);
  through(ctx, { x: 960, y: 540, s: 1.015 + 0.02 * go }, (c) => {
    field(c, 'mess', EVENING, 0.1, [1000, 380, 900, 620, 0.85]);
    form(c, plank(-120, 552, 2160, 12), '#1d1450');
    if (big > 0) form(c, oval([HEAP[0] + 190 * big, mix(560, HEAP[1] + 40, big)], 470 * big, 430 * big), rgba('#1d1450', 0.5)); // its shadow on the wall
    const S = eye({ at: [0.3, -2.3], h: 1.5, yaw: 0, yh: 330, f: 1300 });
    const T = tableOn(S, { at: [-6, 0.1], length: 14, width: 1.3, lamp: [0.8, 3, -1] });
    form(c, plank(-120, 560, 2160, 700), '#1c1450', sh(0, 1100, 0, 560, '#0c0a32', 0.6));
    cloth(c, T, { light: VELVET, sway: t, legs: null, hem: 0.5 });
    c.save();
    c.translate(CHEST[0], 868);
    c.scale(1, 0.2);
    form(c, oval([0, 0], 760), null, orb(0, 0, 760, '#ffc48a', 0.9, 0.9));
    c.restore();
    const lamp = [800, -300];
    // you step back from it
    const shy = s2(lin(swell, swell + 0.5, t));
    const look = come(t, s.w('sorted') - 0.1, 0.5);
    form(c, oval([392 - 70 * shy, 902], 120, 15), rgba('#0b0a2c', 0.6));
    personS(c, 400 - 70 * shy, 900, 590, { ...CAST.you, t, arms: 'carry', hold: 0.85 * look, lean: 0.55 * shy * (1 - 0.6 * look), nod: 0.35 * shy, l: 0.15, r: 1, front: 0.5 });
    lunchbox(c, CHEST[0], CHEST[1], CHEST[2], { open: clamp(1.25 * lin(swell - 0.16, swell + 0.16, t)), lamp, squash: 0.35 * ring(t - swell, 5, 5), inside: (q) => {
      if (big <= 0 || !heap) return;
      q.save(); // the neck of the heap comes out between the back and the front of the box
      q.scale(100 / CHEST[2], 100 / CHEST[2]);
      const mouth = CHEST[1] - 0.6 * CHEST[2]; // y = 0 in here
      const nearLamp = [lamp[0] - CHEST[0], lamp[1] - mouth];
      knot(q, 0, -30 * big, 160 * big, 17, nearLamp, { stir: t + 3, squeeze: 1.05 });
      knot(q, HEAP[0] - CHEST[0], mix(0, HEAP[1] - mouth, big), 372 * big, 24, nearLamp, { stir: t });
      q.restore();
    } });
  });
}
const UP = { lead: 0.66, dur: 1 };
/** 10.14 to 10.15: up to the box, then its lid flies open. Both pictures rest while we fly */
const upToTheBox = (next) => ({
  k: 'fn', ...UP,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0 || u >= 1) { (u <= 0 ? before : after)(ctx); return; }
    const [leave, arrive] = [next.a - UP.lead, next.a - UP.lead + UP.dur];
    const land = art('s10 land rests', W, H, (c) => hours(c, leave, s), 1.2);
    const box = art('s10 box rests', W, H, (c) => messy(c, arrive, next.s), 1.2);
    const view = throughLand(leave, s);
    const a = [W / 2 + (BOXED[0] - view.x) * view.s, H / 2 + (BOXED[1] - 0.45 * BOXED[2] - view.y) * view.s, 0.5 * BOXED[2] * view.s];
    const b = [960 + (CHEST[0] - 960) * 1.015, 540 + (CHEST[1] - 0.45 * CHEST[2] - 540) * 1.015, 0.5 * CHEST[2] * 1.015];
    flight(ctx, u, (c) => c.drawImage(land, 0, 0, W, H), (c) => c.drawImage(box, 0, 0, W, H), { a, b, m: [960, 600, 420], edge: (r) => plank(-r, -0.9 * r, 2 * r, 1.8 * r, 0.2 * r) });
  },
});

// ── 10.16: pulled straight ──
const BENCH = { at: [4.7, -2.05], h: 1.62, yaw: -0.68, yh: 290, f: 1200 };
const LONG = { from: 0.62, to: 4.1 }; // where the knot lies and where the end is pulled to
const [ODD_AT, FIXED_AT] = [1.62, LONG.to - 0.3]; // where the two cards stand: the first one behind the rope, so that the knot stays in sight
const [ODD, FIXED] = [1.02, 0.66]; // width of the two cards in metres
const straightEye = (t, s) => eye({ ...BENCH, at: [BENCH.at[0] + 0.1 * lin(s.a, s.b, t), BENCH.at[1]] });
const straightTable = (S) => tableOn(S, { at: [-3, 0], length: 12, width: 1.0, lamp: [1.2, 3.4, -0.8] });
/** The card at its end, for the way on: [x, y of its middle, half width] */
export function fixedCard(t, s) {
  const T = straightTable(straightEye(t, s));
  const [x, y] = T.spot(3 + FIXED_AT, -0.42);
  const w = FIXED * T.k(3 + FIXED_AT, -0.42);
  return [x, y - 0.28 * w, w / 2];
}
/** How far the end is pulled, in metres */
const pullTo = (t, s) => mix(LONG.from + 0.5, LONG.to, s2(lin(s.w('long') - 0.45, s.w('fixed') - 0.06, t)));
/** Where the knot lies on the table: [x, y, r]. It gets smaller while its rope is pulled out */
function knotAt(t, s) {
  const T = straightTable(straightEye(t, s));
  const u = 3 + LONG.from;
  const left = 1 - 0.9 * lin(LONG.from + 0.5, LONG.to, pullTo(t, s));
  const r = 0.33 * T.k(u) * left ** 0.6;
  const [x, y] = T.spot(u, -0.1);
  return [x, y - 0.8 * r, r];
}
function straight(ctx, t, s, { ball = true } = {}) {
  const S = straightEye(t, s);
  const T = straightTable(S);
  field(ctx, 'straight', EVENING, 0.12, [760, 330, 1000, 420, 0.72]);
  // shelves of a shed in the dark behind
  for (const [x, y, w] of [[1080, 196, 620], [1240, 330, 760]]) { form(ctx, plank(x, y, w, 12), rgba('#1d1550', 0.8)); for (let i = 0; i < 6; i++) form(ctx, plank(x + 30 + i * 100, y - 40 - 24 * (i % 3), 62, 40 + 24 * (i % 3), 8), rgba('#1d1550', 0.5)); }
  form(ctx, plank(-120, 560, 2160, 700), '#1c1450', sh(0, 1100, 0, 560, '#0c0a32', 0.6), orb(700, 700, 800, '#7c4a7c', 0.5));
  const end = pullTo(t, s);
  // you walk behind the table with the end of it in your hand
  const [px, py] = S.to(end + 0.3, 0, 0.86);
  const h = 1.68 * S.size(end + 0.3, 0.86);
  const walking = s2(lin(s.w('long') - 0.5, s.w('long') - 0.2, t)) * (1 - s2(lin(s.w('fixed') - 0.35, s.w('fixed'), t)));
  const done = come(t, s.w('fixed') + 0.02, 0.35);
  const lamp = [500, -300];
  personS(ctx, px, py, h, { ...CAST.you, t, arms: 'none', lean: -0.25 * walking, ph: end / (STRIDE * 1.68), amp: 0.8 * walking, turn: 1 - 0.7 * done, nod: 0.1 + 0.2 * done, l: 1, r: 0.4 });
  cloth(ctx, T, { light: VELVET, sway: t, legs: '#130f3c', hem: 0.42 });
  ctx.save();
  ctx.beginPath();
  [[T.from, -0.5], [T.to, -0.5], [T.to, 0.5], [T.from, 0.5]].map((at) => T.spot(...at)).forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.clip();
  ctx.translate(...T.spot(3 + 2.4, 0));
  ctx.scale(1, 0.42);
  form(ctx, oval([0, 0], 1300), null, orb(0, 0, 1300, '#ffc48a', 0.9, 0.9));
  ctx.restore();
  const wave = 0.06 * walking;
  const hand = [px - 0.21 * h, py - 0.544 * h]; // his arm is stretched out behind him, he pulls with all of his weight
  const hangs = mix(Math.atan2(0.19, 0.2), 0.05, done); // and at the end it just hangs
  const out = end - LONG.from;
  line(ctx, (m) => {
    const u = 3 + end - m;
    const [x, y] = T.spot(u, -0.1 + wave * Math.sin(u * 7 - 3 * t) * (1 - m / Math.max(out, 1)), 0.02);
    const up = s2(lin(0.5, 0, m)) * (1 - done); // its last bit hangs from your hand
    return [mix(x, hand[0], up), mix(y, hand[1], up), T.k(u, -0.1)];
  }, out, lamp, { thick: 0.03, each: 0.86 });
  sleeve(ctx, [px - 0.01 * h, py - 0.745 * h], [px - 0.01 * h - Math.sin(hangs) * 0.29 * h, py - 0.745 * h + Math.cos(hangs) * 0.29 * h], { who: YOURS, wide: [0.056 * h, 0.036 * h], long: [0.15 * h, 0.15 * h], size: 0.00074 * h, bend: 1, pose: 'closed', lamp });
  if (ball) { const [kx, ky, kr] = knotAt(t, s); knot(ctx, kx, ky, kr, 0.024 * T.k(3.6), lamp, { stir: 3 * t }); }
  // the two cards: how it began, how it ended
  cardFalls(ctx, T, 3 + ODD_AT, 0.38, t, s.w('that') + 0.06, { size: ODD, text: '“THAT’S ODD”' });
  cardFalls(ctx, T, 3 + FIXED_AT, -0.42, t, s.w('fixed') + 0.04, { size: FIXED, text: '“FIXED”' });
}
/** 10.15 to 10.16: the heap falls onto the table */
const heapFalls = (next) => ({
  k: 'fn', lead: 0.45, dur: 1,
  fn(ctx, u, before, after, t, s) {
    const alone = u > 0.05 && u < 0.95;
    flight(ctx, u, alone ? (c) => messy(c, t, s, { heap: false }) : before, alone ? (c) => straight(c, t, next.s, { ball: false }) : after, { a: [960 + (HEAP[0] - 960) * 1.03, 540 + (HEAP[1] - 540) * 1.03, 372], b: knotAt(t, next.s), m: [960, 520, 470], edge: (r) => oval([0, 0], r, 0.88 * r, 0, 60),
      carrier: (c, [x, y, r], v) => { if (alone) knot(c, x, y, r, r * mix(0.064, 0.074, v), [x - 200, y - 700], { stir: mix(t, 3 * t, v) }); } });
  },
});

export default (T, ontoTheSoup) => [
  { id: '10.13', draw: hours, out: upToTheBox },
  { id: '10.15', draw: messy, out: heapFalls },
  { id: '10.16', draw: straight, out: ontoTheSoup },
];
