// S.18 to S.20 · How films like this are made: the whole night was a sheet with a round hole in it, and the light in Clark's window is fresh gold paint on a drawing.
// With the same can your hand writes SOON on the garden fence, and a little further along hangs the note. One ride along the fence.
import {
  art, blob, canvas, circlePts, form, freeze, glide, H, halo, limb, lin, memo, mix, orb, prng, rgba, s2, sh, spline, trace, W,
} from '../../../../bausatz/index.mjs';
import { hand, handAt, POSE } from '../../../../bausatz/hands.mjs';
import { smooth, timesOf } from './passage.mjs';
import { CAST } from './people.mjs';
import { pinnedNote } from './pinned_note.mjs';
import { wandInHand } from './s3_wand.mjs';
import { clarksNight, clarksWindow } from './s6_clarks.mjs';
import { atTheEdge } from './s6_walk.mjs';

export function stencilPlan(s) {
  const [a, made, fence, soon, pinned] = [s.r('S.18'), s.w('made'), s.r('S.19'), s.w('soon'), s.w('pinned')];
  return {
    a, made, soon, pinned, end: s.r('S.21'),
    puff: [a, a + 0.32], lift: [a + 0.3, a + 1.34], tilt: [made + 0.14, fence + 0.04], write: [fence - 0.26, soon + 0.1], over: [soon + 0.3, soon + 1.24], on: [pinned + 0.76, pinned + 2.34],
  };
}
/** Where Clark's round window was when the sheet was lifted: { x, y, r, frame } */
export const windowThen = (s) => clarksWindow(stencilPlan(s).lift[0], timesOf(s, 'S.17', 'S.18'));

// ── the hand with the can ──
const PAINT = ['#eab13a', '#fff0b4', '#8a5418'];
const SIZE = 0.64;
const REACH = [-386, 111]; // from the grip to where the paint falls, when the can is not turned
const NOZZLE = [-275, 43];
const turned = ([x, y], a) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];

// ── the word ──
const HIGH = 214;
const WORD = { x: 622, y: 652 }; // upper left corner of the S, on the fence
const LETTERS = (() => {
  const letter = (points, wide) => points.map(([x, y]) => [x * wide, y * HIGH]);
  const oval = Array.from({ length: 13 }, (_, i) => { const angle = -1.75 - (i / 12) * 2 * Math.PI; return [0.5 + 0.5 * Math.cos(angle), 0.5 + 0.5 * Math.sin(angle)]; });
  const S = spline(letter([[0.96, 0.17], [0.74, 0.02], [0.36, 0], [0.06, 0.13], [0.07, 0.34], [0.36, 0.46], [0.7, 0.55], [0.97, 0.7], [0.9, 0.92], [0.56, 1.01], [0.22, 0.98], [0.0, 0.82]], 134), 70);
  const O = spline(letter(oval, 156), 80);
  const straight = [[0, 1], [0, 0], [1, 1], [1, 0]].map(([x, y]) => [x * 138, y * HIGH]);
  const N = straight.slice(1).flatMap((to, i) => Array.from({ length: 24 }, (_, k) => [mix(straight[i][0], to[0], (k + 1) / 24), mix(straight[i][1], to[1], (k + 1) / 24)]));
  let x = 0;
  return [[S, 134], [O, 156], [O, 156], [[straight[0], ...N], 138]].map(([line, wide]) => {
    const points = line.map(([px, py]) => [px + x + WORD.x, py + WORD.y]);
    x += wide + 66;
    const far = [0];
    for (let i = 1; i < points.length; i++) far.push(far[i - 1] + Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]));
    return { points, far, long: far.at(-1) };
  });
})();
const alongLetter = ({ points, far, long }, share) => {
  const to = share * long;
  let i = 1;
  while (i < points.length - 1 && far[i] < to) i++;
  const u = (to - far[i - 1]) / (far[i] - far[i - 1] || 1);
  return [0, 1].map((axis) => mix(points[i - 1][axis], points[i][axis], Math.min(1, u)));
};
/** What is written at time t: shares = how much of every letter, at = where the paint falls (on the fence), on 0..1 = whether it comes out */
function writing(t, [from, to]) {
  const GAP = 0.1; // from the end of one letter to the beginning of the next
  const all = LETTERS.reduce((sum, { long }) => sum + long, 0);
  const each = LETTERS.map(({ long }) => ((to - from - GAP * (LETTERS.length - 1)) * long) / all);
  let begins = from;
  const shares = [];
  let at = null;
  let on = 0;
  LETTERS.forEach((letter, i) => {
    const share = lin(begins, begins + each[i], t);
    shares.push(share);
    if (share > 0 || i === 0) { at = alongLetter(letter, share); on = share > 0 && share < 1 ? Math.min(1, (12 * each[i] * Math.min(share, 1 - share)) / 0.4) : 0; }
    const pause = lin(begins + each[i], begins + each[i] + GAP, t);
    if (pause > 0 && pause < 1 && LETTERS[i + 1]) { const next = LETTERS[i + 1].points[0]; at = [mix(at[0], next[0], s2(pause)), mix(at[1], next[1], s2(pause))]; }
    begins += each[i] + GAP;
  });
  return { shares, at, on };
}

const PITCH = 140;
const TOP = 566;
const RESTS = 516; // px the fence has gone to the left when the ride stops for the note: the word and the note then have the same air to the left and to the right
const RISES = 150; // px the drawing goes up when we look down to the fence: its gold stays whole below the upper edge
/** How the ride goes: far = the drawing [x, y], near = the fence [x, y] on the screen */
export function rideAt(t, p) {
  const down = glide(t, [[p.tilt[0], 0], [p.tilt[1], 1]]);
  const over = glide(t, [[p.over[0], 0], [p.over[1], 1]]);
  const [t0, t1] = p.on;
  const ease = 0.42; // starts and stops softly, in between it goes evenly
  const u = Math.max(0, Math.min(t1 - t0, t - t0));
  const all = t1 - t0;
  const path = (v) => (v < ease ? v ** 2 / (2 * ease) : v > all - ease ? all - ease - (all - v) ** 2 / (2 * ease) : v - ease / 2);
  const on = path(u) / (all - ease);
  return { down, over, on, far: [120 * down - 200 * over - 560 * on, -RISES * down], near: [-RESTS * over - (LAMPS.pan - RESTS) * on, 440 * (1 - down)] };
}
/** From this plank on the fence becomes the lamps of the runway: its middle is then at `first` on the screen */
export const LAMPS = { from: 18, count: 12, first: 190, pitch: PITCH, pan: 18 * PITCH + 61 - 190 };

/** The can with your hand. It comes at the end of S.17, gives the window its gold, waits, writes, and goes */
export function canHand(ctx, t, s) {
  const p = stencilPlan(s);
  const at = windowThen(s);
  const pen = writing(t, p.write);
  const REST = [1210, 700];
  const first = LETTERS[0].points[0];
  const out = [2320, 1240];
  if (t < p.a - 0.5 || t > p.over[0] + 0.72) return;
  let aim;
  let turn;
  if (t < p.write[0]) {
    aim = glide(t, [[p.a - 0.48, out], [p.a - 0.06, [at.x + 30, at.y + 6]], [p.puff[1], [at.x - 20, at.y + 14]], [p.lift[0] + 0.5, REST], [p.tilt[0] + 0.08, [REST[0], REST[1] - 8]], [p.write[0], first]]);
    turn = glide(t, [[p.a - 0.48, 0.5], [p.a - 0.06, 0], [p.puff[1], -0.02], [p.lift[0] + 0.5, 0.12], [p.tilt[0] + 0.08, 0.12], [p.write[0], 0.58 - ((first[1] - WORD.y) / HIGH - 0.5) * 0.36]]);
  } else {
    const gone = smooth(p.write[1] + 0.06, p.over[0] + 0.66, t);
    aim = [mix(pen.at[0], out[0], gone), mix(pen.at[1], out[1], gone)];
    turn = 0.58 - ((pen.at[1] - WORD.y) / HIGH - 0.5) * 0.36;
  }
  const fence = rideAt(t, p).near[1] * glide(t, [[p.tilt[0] + 0.08, 0], [p.write[0], 1]]); // the fence is still coming up when you reach it: from the first letter on your hand goes with it
  const reach = turned(REACH, turn);
  const nozzle = turned(NOZZLE, turn);
  const grip = [aim[0] - reach[0], aim[1] - reach[1] + fence];
  const puff = s2(lin(p.puff[0] - 0.02, p.puff[0] + 0.07, t)) * (1 - s2(lin(p.puff[1] - 0.06, p.puff[1] + 0.02, t)));
  const spray = Math.max(puff, pen.on);
  if (spray > 0) {
    const [nx, ny] = [grip[0] + nozzle[0], grip[1] + nozzle[1]];
    const [dx, dy] = [aim[0] - nx, aim[1] + fence - ny];
    const long = Math.hypot(dx, dy);
    const angle = Math.atan2(dy, dx);
    const wide = mix(120, 300, puff) + 8 * Math.sin(t * 47);
    halo(ctx, nx + dx * 0.55, ny + dy * 0.55, long * 0.98, '#ffd35e', 0.85 * spray, { op: 'source-over', grain: 0.8, flat: 0.36, rot: angle });
    halo(ctx, nx + dx, ny + dy, wide, '#ffcf55', 0.8 * spray, { op: 'source-over', grain: 0.9 });
  }
  wandInHand(ctx, grip[0], grip[1], SIZE, { can: 1, tube: 0, paint: PAINT, warm: 1, thumb: 1, push: spray, l: 0.9, r: 0.8, t, turn });
}

// ── the paint in the window ──
/** Round the hole the paint also fell on the sheet: share 0..1 */
function besideTheHole(c, { x, y, r }, share) {
  if (share <= 0) return;
  halo(c, x, y, 2.5 * r, '#f2b440', 0.95 * share, { op: 'source-over', grain: 0.95 });
  halo(c, x, y, 1.7 * r, '#ffd467', 0.6 * share, { op: 'source-over', grain: 0.9 });
}
/** The gold itself, flat and round. a = how much of it has come */
function goldDisc(c, { x, y, r }, a = 1) {
  if (a <= 0) return;
  c.save();
  c.globalAlpha *= a;
  form(c, circlePts(x, y, r, 90), '#f5bd42', orb(x - 0.36 * r, y - 0.42 * r, 1.25 * r, '#fff1ba', 0.95), sh(x + r, y + 1.05 * r, x - 0.1 * r, y - 0.2 * r, '#d17a24', 0.8));
  c.restore();
}
const DRIPS = [[-0.5, 70, 0.0], [-0.02, 142, 0.12], [0.3, 46, 0.3], [0.56, 96, 0.5]];
/** It is still wet: slow drops run down from it. since = seconds since it was sprayed */
function wetDrops(c, { x, y, r }, since, much = 1) {
  DRIPS.forEach(([side, long, later], i) => {
    const run = much * (1 - Math.exp(-Math.max(0, since - later) / 1.5));
    if (run <= 0.01) return;
    const [px, edge] = [x + side * r, y + Math.sqrt(1 - side ** 2) * r];
    const end = edge + long * run;
    const thick = [8, 10, 7, 8][i];
    form(c, limb([[px, edge - 26], [px, edge + 6], [px, mix(edge, end, 0.6)], [px, end]], [thick * 1.9, thick * 0.9, thick * 0.55, thick * 0.8], 40), '#eeb037', sh(px + thick, 0, px - thick, 0, '#c9731f', 0.55));
    form(c, (q) => q.ellipse(px, end, thick, thick * 1.3, 0, 0, 7), '#f7c550', orb(px - 0.4 * thick, end - 0.4 * thick, thick * 1.2, '#fff6d4', 0.9));
  });
}

// ── the drawing under the night ──
const LINE = '#d5c6f4';
function pencil(c, points, { wide = 1.7, a = 0.85, over = 0, colour = LINE } = {}) {
  const line = points.map((point) => [...point]);
  if (over) {
    const push = (one, other) => { const long = Math.hypot(one[0] - other[0], one[1] - other[1]) || 1; one[0] += ((one[0] - other[0]) / long) * over; one[1] += ((one[1] - other[1]) / long) * over; };
    push(line[0], points[1]);
    push(line.at(-1), points.at(-2));
  }
  form(c, limb(line, line.map((_, i) => wide * (1 - 0.3 * ((i * 7) % 3) / 2)), Math.max(8, 14 * line.length)), rgba(colour, a));
}
const round = (c, x, y, r, how, from = 0, to = 1) => pencil(c, Array.from({ length: 41 }, (_, i) => { const angle = mix(from, to, i / 40) * 2 * Math.PI; return [x + r * Math.cos(angle), y + r * Math.sin(angle)]; }), how);
const dashes = (c, [x0, y0], [x1, y1], how, long = 26, gap = 14) => {
  const all = Math.hypot(x1 - x0, y1 - y0);
  for (let at = 0; at < all; at += long + gap) pencil(c, [[mix(x0, x1, at / all), mix(y0, y1, at / all)], [mix(x0, x1, Math.min(1, (at + long) / all)), mix(y0, y1, Math.min(1, (at + long) / all))]], how);
};
const SHEET = { x: -190, y: -30, wide: 3030, high: 1330 };
const drawing = (at) => art('the drawing under the night', SHEET.wide, SHEET.high, (c) => {
  c.translate(-SHEET.x, -SHEET.y);
  const k = at.r / 1.15;
  const [x0, y0] = [at.x, at.y + 5.55 * k];
  const P = (mx, my) => [x0 + mx * k, y0 + my * k];
  form(c, (q) => q.rect(SHEET.x, SHEET.y, SHEET.wide, SHEET.high), '#3f2769', orb(at.x, at.y, 1150, '#7a4570', 0.85, 1.3), sh(0, 1300, 0, 520, '#24163f', 0.75), sh(2400, 0, 1300, 0, '#2c1b57', 0.7));
  const random = prng(1818);
  for (let i = 0; i < 90; i++) { const [x, y, long] = [mix(SHEET.x, 2800, random()), mix(SHEET.y, 1290, random()), 30 + 90 * random()]; pencil(c, [[x, y], [x + long, y - 0.02 * long]], { wide: 0.8, a: 0.1 }); } // fibres of the paper
  // what is painted already: the left half of the front, one tree, the moon
  form(c, (q) => blob(q, [[...P(-4.1, -4.35), 1], [...P(-0.16, -9.5), 1], P(-0.05, -8.2), P(-0.3, -7), P(-0.02, -5.8), P(-0.34, -4.6), P(-0.06, -3.3), P(-0.4, -2), P(-0.12, -0.8), [...P(-0.3, 0.6), 1], [...P(-4.1, 0.6), 1]]), '#5b4aa6', sh(...P(-4.4, -3), ...P(-0.6, -3.4), '#8576d2', 0.8), sh(...P(-2, 1), ...P(-2, -3.6), '#2f2468', 0.85), orb(at.x, at.y, 3.1 * k, '#d9838a', 0.75));
  form(c, (q) => { for (const [mx, my, r] of [[-7.0, -3.9, 0.95], [-7.9, -3.1, 0.9], [-6.2, -3.0, 0.9], [-7.2, -2.5, 1.05], [-8.3, -2.2, 0.7], [-6.0, -2.1, 0.72]]) { const [x, y] = P(mx, my); q.moveTo(x + r * k, y); q.arc(x, y, r * k, 0, 7); } }, '#4d409c', sh(...P(-8.6, -5), ...P(-6.4, -2.6), '#8b7fd8', 0.9), sh(...P(-7, -0.9), ...P(-7, -3), '#2f2468', 0.9));
  const [mx, my] = [1590, 196];
  form(c, circlePts(mx, my, 46, 50), '#e9def2', sh(mx + 60, my + 30, mx - 20, my - 12, '#a48fd0', 0.85));
  // hills and ground
  pencil(c, spline([[-60, 742], [160, 722], [330, 748], [420, 742]], 40), { wide: 1.5, a: 0.6 });
  pencil(c, spline([[1270, 742], [1480, 716], [1720, 744], [1980, 718], [2300, 746], [2620, 724], [2840, 738]], 80), { wide: 1.5, a: 0.6 });
  pencil(c, [P(-9, 0), P(13, 0)], { wide: 2, a: 0.8 });
  // the axes of the round window go over the whole sheet
  dashes(c, [at.x, -30], [at.x, 1290], { wide: 1.1, a: 0.6 }, 44, 12);
  dashes(c, [-60, at.y], [2840, at.y], { wide: 1.1, a: 0.6 }, 44, 12);
  for (const [r, wide, a] of [[at.r * 1.03, 1.8, 0.95], [at.frame, 1.8, 0.95], [at.r * 1.92, 1, 0.5], [at.r * 2.7, 1, 0.4]]) round(c, at.x, at.y, r, { wide, a });
  for (let i = 0; i < 48; i++) { const angle = (i / 48) * 2 * Math.PI; const long = i % 4 ? 10 : 24; pencil(c, [[at.x + (at.frame + 8) * Math.cos(angle), at.y + (at.frame + 8) * Math.sin(angle)], [at.x + (at.frame + 8 + long) * Math.cos(angle), at.y + (at.frame + 8 + long) * Math.sin(angle)]], { wide: 1.2, a: 0.75 }); }
  // the house: roof, walls, boards, door, windows, wing, chimney
  const how = { wide: 2.1, a: 0.92, over: 26 };
  for (const [a, b] of [[[-4.98, -3.74], [0, -10.3]], [[0, -10.3], [4.98, -3.74]], [[-4.98, -3.2], [0, -9.76]], [[0, -9.76], [4.98, -3.2]], [[-4.1, -4.4], [-4.1, 0.3]], [[4.1, -4.4], [4.1, 0.3]], [[3.5, -4.86], [8.9, -2.96]], [[3.5, -4.42], [8.9, -2.56]], [[8.3, -2.75], [8.3, 0.3]], [[2.1, -9.6], [2.1, -7.3]], [[3.0, -9.6], [3.0, -6.1]], [[1.9, -9.78], [3.2, -9.78]]]) pencil(c, [P(...a), P(...b)], how);
  for (const side of [-1, 1]) pencil(c, [P(side * 4.98, -3.74), P(side * 4.98, -3.2)], { wide: 2 });
  for (let bx = 0.39; bx < 4; bx += 0.39) pencil(c, [P(bx, -9.4 + 1.31 * bx), P(bx, 0)], { wide: 0.9, a: 0.4 });
  const frame = (x, y, w, h, style = { wide: 1.8, a: 0.9, over: 12 }) => { for (const [a, b] of [[[x, y], [x + w, y]], [[x, y + h], [x + w, y + h]], [[x, y], [x, y + h]], [[x + w, y], [x + w, y + h]]]) pencil(c, [P(...a), P(...b)], style); };
  frame(-2.86, -2.7, 1.42, 2.7);
  frame(-2.6, -2.44, 0.4, 0.86, { wide: 1.1, a: 0.7 });
  frame(-2.1, -2.44, 0.4, 0.86, { wide: 1.1, a: 0.7 });
  for (const [a, b] of [[[-3.35, -2.8], [-2.15, -3.72]], [[-2.15, -3.72], [-0.95, -2.8]], [[-3.35, -2.8], [-0.95, -2.8]]]) pencil(c, [P(...a), P(...b)], { wide: 1.9, a: 0.92, over: 10 });
  frame(0.72, -2.75, 2.5, 1.5);
  pencil(c, [P(1.96, -2.75), P(1.96, -1.25)], { wide: 1.4 });
  pencil(c, [P(0.72, -2.02), P(3.22, -2.02)], { wide: 1.4 });
  frame(5.2, -2.15, 1.5, 1.05);
  // how far, how high: lines with a stroke at each end
  for (const [a, b] of [[[9.7, -4.42], [9.7, 0]], [[-5.7, -10.3], [-5.7, -3.74]], [[-4.1, 0.55], [4.1, 0.55]]]) {
    pencil(c, [P(...a), P(...b)], { wide: 1.1, a: 0.7 });
    for (const [ex, ey] of [a, b]) pencil(c, [P(ex - 0.13, ey + 0.13), P(ex + 0.13, ey - 0.13)], { wide: 1.8, a: 0.9 });
  }
  // the other tree and the clouds of its crown, only circles so far; the moon with its light
  for (const [tx, ty, r] of [[11.4, -3.9, 1.15], [12.5, -3.1, 1.0], [10.6, -2.9, 0.9], [11.7, -2.4, 1.2], [15.6, -4.6, 1.4], [16.9, -3.7, 1.2], [14.6, -3.5, 1.1], [15.9, -2.8, 1.4]]) round(c, ...P(tx, ty), r * k, { wide: 1.4, a: 0.7 });
  for (const [tx, foot] of [[11.6, -1.3], [15.8, -1.5]]) for (const side of [-0.1, 0.1]) pencil(c, [P(tx + side, foot), P(tx + side * 1.4, 0)], { wide: 1.4, a: 0.7 });
  for (const r of [46, 118, 190]) round(c, mx, my, r, { wide: r > 46 ? 1 : 1.6, a: r > 46 ? 0.5 : 0.9 });
  dashes(c, [mx - 230, my], [mx + 230, my], { wide: 1, a: 0.5 });
  dashes(c, [mx, my - 216], [mx, my + 216], { wide: 1, a: 0.5 });
  for (let i = 0; i < 44; i++) { const [x, y, r] = [mix(-40, 2780, random()), mix(10, 640, random() ** 1.3), 4 + 5 * random()]; const beside = Math.hypot(x - at.x, (y - at.y) * 0.8) > 660 || x > 1330; if (beside) { pencil(c, [[x - r, y], [x + r, y]], { wide: 1.2, a: 0.7 }); pencil(c, [[x, y - r], [x, y + r]], { wide: 1.2, a: 0.7 }); } }
}, 1);

// ── the fence ──
const planks = (kind) => art(`plank of the fence ${kind}`, 176, 640, (c) => {
  c.translate(22, 14);
  const random = prng(40 + kind);
  const tip = [0, 14, -8, 6][kind];
  const outline = [[2, 66 + tip], [61, tip], [120, 66 + tip], [122, 640], [0, 640]].map(([x, y]) => [x, y, 1]);
  form(c, outline.map(([x, y]) => [x + 15, y + 14, 1]), rgba('#170c33', 0.5));
  form(c, outline, ['#40358e', '#4a3e9c', '#392f82', '#443a95'][kind], sh(128, 0, 70, 0, '#9d8fe6', 0.75), sh(-6, 0, 40, 0, '#231b5c', 0.75), sh(0, 640, 0, 250, '#1d164c', 0.8), sh(61, tip - 16, 61, tip + 120, '#c58fb0', 0.55));
  for (let i = 0; i < 4; i++) { const x = 16 + 26 * i + 10 * random(); form(c, limb([[x, 120 + 60 * random()], [x + 7 * (random() - 0.5), 330], [x + 5 * (random() - 0.5), 640]], [0.6, 2, 0.8], 30), rgba('#211a58', 0.55)); }
  const [kx, ky] = [34 + 50 * random(), 300 + 160 * random()];
  form(c, (q) => q.ellipse(kx, ky, 7, 12, 0.2, 0, 7), rgba('#1f1852', 0.7));
  for (const y of [186, 460]) for (const x of [44, 78]) form(c, circlePts(x, y, 5, 14), '#c9bdf0', sh(x + 6, y + 6, x - 2, y - 2, '#3a2f7c', 0.9));
}, 1);
/** One plank of the fence with its left edge at x: down = px it stands lower */
export const plank = (ctx, i, x, down = 0) => ctx.drawImage(planks(((i * 7) % 4 + 4) % 4), x - 22, TOP - 14 + down);
const plankPath = (q, x, y = 0) => { q.moveTo(x + 2, y + TOP + 66); q.lineTo(x + 61, y + TOP); q.lineTo(x + 120, y + TOP + 66); q.lineTo(x + 122, y + H); q.lineTo(x, y + H); q.closePath(); };
/** A plank on its way to the post of a lamp: mid = its middle, m 0..1, [y, high] of the lamp it will be */
export function slat(ctx, i, mid, m, [y, high]) {
  const wide = mix(122, 13, m);
  const [top, foot] = [mix(TOP, y - high + 34, m), mix(H + 60, y, m)];
  const [w, h] = [(176 * wide) / 122, ((foot - top) * 640) / 626];
  ctx.save();
  ctx.globalAlpha *= 1 - s2(lin(0.8, 1, m));
  ctx.drawImage(planks(((i * 7) % 4 + 4) % 4), mid - wide / 2 - (22 * wide) / 122, top - (14 * h) / 640, w, h);
  ctx.restore();
}
/** The bars behind the planks */
export function bars(ctx, from, to, down = 0) {
  if (to <= from) return;
  for (const y of [168, 440]) form(ctx, (q) => q.rect(from, TOP + y + down, to - from, 52), '#2c2466', sh(0, TOP + y + 60 + down, 0, TOP + y + 8 + down, '#160f3c', 0.8));
}
const BOX = { x: 540, y: 560, wide: 940, high: 520 };
/** The finished word on its planks */
const word = () => memo('SOON on the fence, dry', () => { // composite with a path fails under a moved origin, so everything here is counted from the corner of the box
  const [sheet, c] = canvas(BOX.wide, BOX.high);
  const lines = LETTERS.map(({ points }) => points.map(([x, y]) => [x - BOX.x, y - BOX.y]));
  const [paint, q] = canvas(BOX.wide, BOX.high); // the letters alone, lit from above
  q.lineWidth = 50;
  q.lineCap = 'round';
  q.lineJoin = 'round';
  q.strokeStyle = '#f6bf46';
  for (const line of lines) {
    q.beginPath();
    line.forEach((point, i) => (i ? q.lineTo(...point) : q.moveTo(...point)));
    q.stroke();
  }
  for (let i = 0; i < 9; i++) for (const [y, r, colour, alpha] of [[70, 190, '#fff3c0', 0.75], [345, 170, '#d57f26', 0.7]]) halo(q, 40 + 110 * i, y, r, colour, alpha, { op: 'source-atop', grain: 1, flat: 0.8 });
  for (const line of lines) for (let i = 0; i < line.length; i += 6) halo(c, ...line[i], 58, '#e9a63a', 0.26, { op: 'source-over', grain: 0.95 }); // what goes beside
  c.drawImage(paint, 0, 0);
  const [mask, m] = canvas(BOX.wide, BOX.high);
  m.fillStyle = '#ffffff';
  m.beginPath();
  for (let i = 3; i < 12; i++) plankPath(m, i * PITCH - BOX.x, -BOX.y);
  m.fill();
  c.globalCompositeOperation = 'destination-in';
  c.drawImage(mask, 0, 0);
  c.globalCompositeOperation = 'source-over';
  return freeze(sheet);
});
/** As much of it as the can has written */
function painted(ctx, shares, x, y) {
  if (shares[0] <= 0) return;
  if (shares.every((share) => share >= 1)) { ctx.drawImage(word(), BOX.x + x, BOX.y + y); return; }
  const [sheet, c] = memo('SOON on the fence, wet', () => canvas(BOX.wide, BOX.high));
  c.reset();
  const here = ([px, py]) => [px - BOX.x, py - BOX.y];
  c.lineCap = 'round';
  c.lineJoin = 'round';
  c.strokeStyle = '#ffffff';
  LETTERS.forEach((letter, i) => {
    if (shares[i] <= 0) return;
    const across = letter.points.map(([px]) => px - BOX.x);
    const [left, right] = [Math.min(...across), Math.max(...across)];
    c.save();
    c.lineWidth = 104 * smooth(-40, 150, shares[i] * letter.long); // the paint needs a moment before it comes out in full
    c.beginPath();
    c.rect(left - 33, 0, right - left + 66, BOX.high); // it does not reach over to its neighbours
    c.clip();
    c.beginPath();
    letter.points.forEach((point, n) => { if (n === 0) c.moveTo(...here(point)); else if (letter.far[n] <= shares[i] * letter.long) c.lineTo(...here(point)); });
    c.lineTo(...here(alongLetter(letter, shares[i])));
    c.stroke();
    c.restore();
  });
  c.globalCompositeOperation = 'source-in';
  c.drawImage(word(), 0, 0);
  ctx.drawImage(sheet, BOX.x + x, BOX.y + y);
}
const RUNS = [[0, 0.8, 52], [1, 0.42, 64], [2, 0.5, 92], [3, 0.003, 44]]; // letter, where on it, how far the drop runs
function wetWord(ctx, t, p, shares, x, y) {
  RUNS.forEach(([i, share, long]) => {
    if (shares[i] < 1) return;
    const [px, py] = alongLetter(LETTERS[i], share);
    const run = 1 - Math.exp(-Math.max(0, t - p.write[0] - 0.36 * (i + 1)) / 1.1);
    const at = [px + x, py + y + 10];
    const inside = (((px % PITCH) + PITCH) % PITCH) < 116;
    if (!inside) return;
    form(ctx, limb([[at[0], at[1]], [at[0], at[1] + 18], [at[0], at[1] + 18 + long * run]], [12, 6, 5], 24), '#f3bb45');
    form(ctx, (q) => q.ellipse(at[0], at[1] + 18 + long * run, 7, 9, 0, 0, 7), '#ffd973');
  });
}
/** The note: where its middle is on the fence */
export const NOTE = { x: 1922, y: 668, size: 0.98, tilt: 0.045 };
/** The whole fence at its place in the ride. gone 0..1 = its last plank has sunk into the snow, with which the year begins · lamps() draws what stands behind the fence in the same row · rail 1..0 = the bars go back to that last plank */
export function fence(ctx, t, s, { gone = 0, lamps = null, rail = 1 } = {}) {
  const p = stencilPlan(s);
  const [x, y] = rideAt(t, p).near;
  const last = LAMPS.from - 1;
  const seen = (i) => i * PITCH + x > -190 && i * PITCH + x < W + 30;
  bars(ctx, -20, Math.min(W + 20, mix((last + 1 - gone) * PITCH + x - 18, W + 20, rail)), y);
  if (seen(last)) plank(ctx, last, last * PITCH + x, y + 560 * gone);
  if (lamps) lamps();
  else for (let i = last + 1; seen(i); i++) slat(ctx, i, i * PITCH + 61 + x, 0, [0, 0]);
  atTheEdge(ctx, x + LAMPS.pan);
  for (let i = 0; i < last; i++) if (seen(i)) plank(ctx, i, i * PITCH + x, y);
  const { shares } = writing(t, p.write);
  if (BOX.x + BOX.wide + x > 0) { painted(ctx, shares, x, y); wetWord(ctx, t, p, shares, x, y); }
  if (t < p.over[0] - 0.1 || NOTE.x + x + 520 < 0) return;
  const come = 1 - smooth(p.over[0] - 0.1, p.over[1] - 0.06, t); // the wind brings it
  const pin = lin(p.pinned - 0.2, p.pinned, t);
  const after = t - p.pinned;
  const wind = 0.5 + 0.5 * Math.sin(3.1 * t);
  const shake = after < 0 ? 0.24 * Math.sin(4.2 * t) : 1.1 * Math.exp(-after * 4.2) * Math.sin(after * 17);
  pinnedNote(ctx, NOTE.x + x + 640 * come, NOTE.y + y - 330 * come * (1 - come) - 120 * come, { size: NOTE.size * (1 + 0.16 * come), tilt: NOTE.tilt + 0.42 * come, lift: Math.max(0.14 * (1 - pin), come), pin: t < p.pinned - 0.6 ? null : pin ** 2 * 0.999 + 0.001 * (pin >= 1), shake, curl: 0.5 + 0.22 * wind, shadow: '#120a30' });
}

/** Where the gold is on the screen: { x, y, r } */
export function goldAt(t, s) {
  const p = stencilPlan(s);
  const { x, y, r } = windowThen(s);
  const [dx, dy] = rideAt(t, p).far;
  return { x: x + dx, y: y + dy, r };
}
/** The wet gold on the drawing. at = where, wet 0..1 = how much of its drops is still there */
export function gold(ctx, t, s, { at = goldAt(t, s), wet = 1 } = {}) {
  halo(ctx, at.x, at.y, 2.9 * at.r, '#ffae4a', 0.42, { grain: 0.7 });
  if (wet > 0) wetDrops(ctx, at, t - stencilPlan(s).lift[0] - 0.4, wet);
  goldDisc(ctx, at);
}
/** S.18 to S.20 without your hand. disc = whether the gold is drawn here, before = whether the fence is drawn */
export function stencilWorld(ctx, t, s, { disc = true, before = true } = {}) {
  const [x, y] = rideAt(t, stencilPlan(s)).far;
  ctx.drawImage(drawing(windowThen(s)), SHEET.x + x, SHEET.y + y);
  if (disc) gold(ctx, t, s);
  if (before) fence(ctx, t, s);
}
/** S.18 to S.20 */
export function stencil(ctx, t, s) {
  stencilWorld(ctx, t, s);
  canHand(ctx, t, s);
}

// ── the sheet comes off ──
const SHEET_EYE = 2300;
const HINGE = -30;
/** A point of the sheet, [x, how far below its upper edge], when it has swung up by the angle: [x, y, scale] on the screen */
const swung = ([x, d], angle) => {
  const m = SHEET_EYE / (SHEET_EYE - d * Math.sin(angle));
  return [W / 2 + (x - W / 2) * m, H / 2 + (HINGE + d * Math.cos(angle) - H / 2) * m, m];
};
const night = (s) => {
  const p = stencilPlan(s);
  const at = windowThen(s);
  return art('the night as a sheet', W, H, (c) => {
    clarksNight(c, p.lift[0], timesOf(s, 'S.17', 'S.18'));
    besideTheHole(c, at, 1);
    c.globalCompositeOperation = 'destination-out';
    c.fillStyle = '#000000';
    c.beginPath();
    c.arc(at.x, at.y, at.r, 0, 7);
    c.fill();
    c.globalCompositeOperation = 'source-over';
  }, 1);
};
/** S.17: the flight to Clark's house, and at its end your hand with the can comes into the picture */
export function clarksHouseAndHand(ctx, t, s) {
  clarksNight(ctx, t, s);
  canHand(ctx, t, s);
}
/** The night at the end of S.17 with the paint that is being sprayed into its window */
export function sprayed(ctx, t, s) {
  const p = stencilPlan(s);
  const now = timesOf(s, 'S.17', 'S.18');
  const at = clarksWindow(t, now);
  clarksNight(ctx, t, now);
  const share = s2(lin(p.puff[0], p.puff[1] - 0.04, t));
  besideTheHole(ctx, at, share);
  goldDisc(ctx, at, s2(lin(p.puff[0] + 0.02, p.puff[1] - 0.06, t)));
}
/** Your left hand at the lower edge of the sheet: the fingers are behind it, the thumb lies on its front. thumb = draw only that */
function liftingHand(ctx, t, p, angle, thumb) {
  const come = smooth(p.lift[0] - 0.34, p.lift[0] + 0.02, t);
  const off = smooth(p.lift[1] - 0.3, p.lift[1], t);
  const [x, y, m] = swung([470, H - HINGE], angle);
  const at = [x - 34 * m - 700 * off, y + 34 * m + 460 * (1 - come) - 60 * off];
  const size = 330 * m;
  const options = { look: CAST.you, pose: POSE.bowl, side: 'left', yaw: 30, pitch: -20, roll: 20, l: 0.35, r: 0.8, top: 0.5, elbow: [at[0] - 330 - 260 * off, at[1] + 1250 - 700 * off] };
  if (!thumb) return hand(ctx, ...at, size, options);
  const tip = handAt(...at, size, options).thumb;
  ctx.save();
  ctx.beginPath();
  const root = [at[0] - 0.17 * size, at[1] + 0.2 * size];
  trace(ctx, limb([[tip[0] + 0.012 * size, tip[1] - 0.05 * size], [mix(tip[0], root[0], 0.5) - 0.02 * size, mix(tip[1], root[1], 0.5)], root], [0.1 * size, 0.115 * size, 0.15 * size], 24));
  ctx.clip();
  hand(ctx, ...at, size, options);
  ctx.restore();
}
/** From the puff of paint until the sheet is gone. The picture of the whole way */
export function sheetComesOff(ctx, t, s) {
  const p = stencilPlan(s);
  const share = lin(p.lift[0], p.lift[1], t);
  const angle = 1.42 * mix(share ** 2, s2(share), 0.55);
  if (share <= 0) {
    sprayed(ctx, t, s);
    liftingHand(ctx, t, p, 0, true);
    canHand(ctx, t, s);
    return;
  }
  stencilWorld(ctx, t, s, { disc: false });
  const at = windowThen(s);
  const [, foot, m] = swung([0, H - HINGE], angle);
  const high = Math.sin(angle);
  // its shadow falls on the drawing below it, only the wet gold shines through the hole from the beginning
  if (foot > -400) form(ctx, (q) => q.rect(-10, -10, W + 20, Math.max(0, foot + 10 + 240 * high)), null, sh(0, foot - 10, 0, foot + 60 + 200 * high, '#150a30', 0.9 * (1 - 0.35 * high) * (1 - s2(lin(0.86, 0.99, share)))));
  gold(ctx, t, s);
  liftingHand(ctx, t, p, angle, false);
  if (foot > 0) {
    const sheet = night(s);
    const step = 4;
    for (let d = -HINGE; d < H - HINGE; d += step) {
      const [left, y0, m0] = swung([0, d], angle);
      const [, y1] = swung([0, d + step], angle);
      if (y1 < 0 || y0 > H || y1 <= y0) continue;
      ctx.drawImage(sheet, 0, d + HINGE, W, step, left, y0, W * m0, y1 - y0 + 0.7);
    }
    const [a, b, c, d] = [swung([0, -HINGE], angle), swung([W, -HINGE], angle), swung([W, H - HINGE], angle), swung([0, H - HINGE], angle)];
    ctx.save(); // it turns away from the light
    ctx.beginPath();
    for (const [i, [x, y]] of [a, b, c, d].entries()) if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y);
    ctx.closePath();
    const hole = circlePts(at.x, at.y - HINGE, at.r, 72).map((point) => swung(point, angle));
    hole.toReversed().forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
    ctx.clip();
    form(ctx, (q) => q.rect(-10, -10, W + 20, H + 20), rgba('#0c0a2c', 0.34 * high), sh(0, foot, 0, foot - 420, '#c9a6e8', 0.3 * high));
    ctx.restore();
    // where it is cut one sees that it is card: at its lower edge and in the round hole
    form(ctx, (q) => q.rect(d[0] - 10, foot - 1, c[0] - d[0] + 20, 3 + 6 * m * high), '#e9dcf0', sh(0, foot + 10, 0, foot - 2, '#8d78bd', 0.7));
    ctx.save();
    ctx.lineWidth = 2.5 + 5 * high;
    ctx.strokeStyle = '#f3e6cf';
    ctx.beginPath();
    hole.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
    ctx.globalAlpha *= Math.min(1, 6 * high);
    ctx.stroke();
    ctx.restore();
  }
  liftingHand(ctx, t, p, angle, true);
  canHand(ctx, t, s);
}
