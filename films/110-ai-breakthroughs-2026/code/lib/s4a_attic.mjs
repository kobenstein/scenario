// Place two, row 4.17. Your attic, seen from the rafters. The whole floor is one puzzle, and its picture is the staircase from before. One piece is missing, in the golden step. It has slid under the old trunk.
// You crawl after it until only your boots look out. Meanwhile the line pushes a piece into the gap. You come out again with yours in your hand, and there is no gap any more.
// Metres: X to the right, Z down the picture, floor at Y = 0. The puzzle is 8 m wide and 4.5 m high, its middle at 0, 0.
import { canvas, circlePts, clamp, form, freeze, glide, halo, limb, lin, memo, mix, mixHex, orb, osc, prng, rgba, s2, sh, blob, W } from '../../../../bausatz/index.mjs';
import { line } from './line.mjs';
import { GOLD, LINE, WHO } from './look.mjs';
import { ALL, block, box, camera, H, laid, sheet, way } from './s4a_parts.mjs';
import { fromFoot, when as whenPrize } from './s4a_prize.mjs';

export const when = (s) => {
  const w = (phrase) => s.T.G(phrase, 0, s.r('4.17') - 0.05);
  const [a, e] = [s.r('4.17'), s.r('4.18')];
  return { a, wanted: w('wanted'), long: w('long'), picture: w('picture'), else: w('someone else'), there: w('getting there'), first: w('first'), e };
};
const [WIDE, DEEP] = [8, 4.5];
const [COLS, ROWS] = [24, 14];
const LEAD = 0.55; // seconds the dive begins before 4.18
const GAP = [11, 11]; // column and row of the piece that is missing, in the golden step

// ── pieces ──
const TAB = [[0, 0], [0.3, 0.015], [0.4, 0.02], [0.42, -0.04], [0.37, -0.12], [0.39, -0.2], [0.5, -0.245], [0.61, -0.2], [0.63, -0.12], [0.58, -0.04], [0.6, 0.02], [0.7, 0.015], [1, 0]];
/** One edge from a to b with its tab on the left hand (side 1) or the right hand (−1), 0 = straight, as points */
function edge([ax, ay], [bx, by], side) {
  if (!side) return [[ax, ay], [bx, by]];
  const [dx, dy] = [bx - ax, by - ay];
  const at = ([u, v]) => [ax + dx * u + dy * v * side, ay + dy * u - dx * v * side];
  const raw = TAB.map(at);
  const smooth = [raw[0]];
  for (let i = 1; i < raw.length - 1; i++) { // round corners: through the middles, bent at the points
    const [p, q, r] = [i === 1 ? raw[0] : [(raw[i - 1][0] + raw[i][0]) / 2, (raw[i - 1][1] + raw[i][1]) / 2], raw[i], i === raw.length - 2 ? raw[i + 1] : [(raw[i][0] + raw[i + 1][0]) / 2, (raw[i][1] + raw[i + 1][1]) / 2]];
    for (let j = 1; j <= 4; j++) { const v = j / 4; smooth.push([(1 - v) ** 2 * p[0] + 2 * v * (1 - v) * q[0] + v * v * r[0], (1 - v) ** 2 * p[1] + 2 * v * (1 - v) * q[1] + v * v * r[1]]); }
  }
  return smooth;
}
const sideOf = (i, j, up) => ((i * 7 + j * 13 + (up ? 5 : 0) + ((i * j) % 3)) % 2 ? 1 : -1);
/** The outline of piece i, j of a puzzle with cols × rows pieces, in pieces: 0, 0 = its upper left corner */
export function outlineOf(i, j, cols, rows) {
  const top = j > 0 ? sideOf(i, j, true) : 0;
  const bottom = j < rows - 1 ? sideOf(i, j + 1, true) : 0;
  const left = i > 0 ? sideOf(i, j, false) : 0;
  const right = i < cols - 1 ? sideOf(i + 1, j, false) : 0;
  return [...edge([0, 0], [1, 0], top), ...edge([1, 0], [1, 1], right), ...edge([1, 1], [0, 1], -bottom), ...edge([0, 1], [0, 0], -left)];
}
const trail = (c, points) => { points.forEach(([x, y], n) => (n ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); };
/** The picture on the puzzle, the stairs without the elephant, at the moment the dive begins */
const picture = (s) => memo('4a puzzle picture', () => { const [sheet2, c] = canvas(); const m = whenPrize(s); fromFoot(c, m.a - LEAD, m, { animal: false }); return freeze(sheet2); });
/** The cuts between the pieces: a dark line and next to it a light one */
const cuts = () => memo('4a puzzle cuts', () => {
  const [sheet2, c] = canvas();
  const [w, h] = [W / COLS, H / ROWS];
  c.lineJoin = 'round';
  for (const [colour, off, wide] of [['#ffffff', 1.6, 1.6], ['#120a18', 0, 2.4]]) {
    c.strokeStyle = colour;
    c.globalAlpha = colour === '#ffffff' ? 0.34 : 0.62;
    c.lineWidth = wide;
    for (let j = 0; j < ROWS; j++) for (let i = 0; i < COLS; i++) {
      const place = (points) => points.map(([x, y]) => [(i + x) * w + off, (j + y) * h + off]);
      c.beginPath();
      if (i > 0) place(edge([0, 0], [0, 1], -sideOf(i, j, false)).toReversed()).forEach(([x, y], n) => (n ? c.lineTo(x, y) : c.moveTo(x, y)));
      if (j > 0) place(edge([0, 0], [1, 0], sideOf(i, j, true))).forEach(([x, y], n) => (n ? c.lineTo(x, y) : c.moveTo(x, y)));
      c.stroke();
    }
  }
  return freeze(sheet2);
});
const CELL = [WIDE / COLS, DEEP / ROWS];
const gapAt = [-WIDE / 2 + (GAP[0] + 0.5) * CELL[0], -DEEP / 2 + (GAP[1] + 0.5) * CELL[1]];
/** The missing piece alone, on a canvas twice as wide as the piece */
const single = (s) => memo('4a single piece', () => {
  const [w, h] = [W / COLS, H / ROWS];
  const k = 2.4;
  const [sheet2, c] = canvas(Math.ceil(w * 2 * k), Math.ceil(h * 2 * k));
  c.scale(k, k);
  c.translate(w / 2, h / 2);
  const shape = outlineOf(...GAP, COLS, ROWS).map(([x, y]) => [x * w, y * h]);
  c.save();
  c.beginPath();
  trail(c, shape);
  c.clip();
  c.drawImage(picture(s), -GAP[0] * w, -GAP[1] * h);
  form(c, box(-w, -h, 3 * w, 3 * h), rgba(GOLD.base, 0.4), sh(0, 0, w, h, GOLD.light, 0.5));
  c.restore();
  c.lineWidth = 2.6;
  c.strokeStyle = '#fff3c4';
  c.beginPath();
  trail(c, shape);
  c.stroke();
  return freeze(sheet2);
});
/** Lays the single piece at x, z on the floor, turned by a, lift = metres above it */
function piece(ctx, cam, s, [x, z], a, lift = 0.02, big = 1) {
  const [cos, sin] = [Math.cos(a) * big, Math.sin(a) * big];
  const [w, h] = [CELL[0] * 2, CELL[1] * 2];
  const shape = outlineOf(...GAP, COLS, ROWS).map(([u, v]) => { const [p, q] = [(u - 0.5) * CELL[0], (v - 0.5) * CELL[1]]; return [x + p * cos - q * sin + 0.05 + lift * 0.6, 0.01, z + p * sin + q * cos + 0.03]; });
  cam.face(ctx, shape, rgba('#160a14', 0.55));
  laid(ctx, cam, single(s), [x - (w / 2) * cos + (h / 2) * sin, lift, z - (w / 2) * sin - (h / 2) * cos], [w * cos, 0, w * sin], [-h * sin, 0, h * cos], { nu: 2, nv: 2 });
}

// ── the attic ──
const BOARD = ['#6d4636', '#d99a62', '#2a1a22'];
const viewAt = (t, m) => { const [ex, ey, ez, ax, az] = glide(t, [[m.a - 1, [-0.5, 6.1, 2.9, -0.35, 0.2]], [m.long, [0.1, 5.9, 2.8, 0.15, 0.22]], [m.there, [0.45, 5.6, 2.6, 0.4, 0.25]], [m.e + 1, [0.5, 5.45, 2.5, 0.42, 0.25]]]); return camera({ eye: [ex, ey, ez], at: [ax, 0, az], f: 1250 }); };
const TRUNK = [3.12, 5.5, 0.3, 1.0, -0.62, 1.12];
function floor(ctx, cam) {
  cam.face(ctx, [[-9, 0, -7], [9, 0, -7], [9, 0, 2.9], [-9, 0, 2.9]], BOARD[0], cam.sh([-6, 0, -3], [3, 0, 1], BOARD[1], 0.55), cam.sh([7, 0, 2], [2, 0, 0], BOARD[2], 0.8));
  for (let i = 0; i < 24; i++) {
    const z = -6.6 + i * 0.41;
    cam.face(ctx, [[-9, 0, z], [9, 0, z - 0.25], [9, 0, z - 0.22], [-9, 0, z + 0.035]], '#2d1a20');
    const joint = -7 + ((i * 4.7) % 13);
    cam.face(ctx, [[joint, 0, z], [joint + 0.03, 0, z], [joint + 0.03, 0, z + 0.4], [joint, 0, z + 0.4]], '#2d1a20');
  }
}
/** What stands about up here since your childhood */
function clutter(ctx, cam) {
  const crate = ([x0, x1, h, z0, z1], colour, light, tape) => {
    cam.face(ctx, [[x0, 0, z1], [x1, 0, z1], [x1 + h * 0.9, 0, z1 + h * 0.35], [x1 + h * 0.9, 0, z0 + h * 0.35], [x1, 0, z0]], rgba('#160a14', 0.6));
    block(cam, [x0, x1, 0, h, z0, z1], (side, points) => cam.face(ctx, points, mixHex(colour, '#160a14', side === 'top' ? 0 : 0.4), cam.sh([x0, h, z0], [x1, h, z1], light, side === 'top' ? 0.7 : 0.35)));
    if (tape) cam.face(ctx, [[mix(x0, x1, 0.44), h + 0.005, z0], [mix(x0, x1, 0.56), h + 0.005, z0], [mix(x0, x1, 0.56), h + 0.005, z1], [mix(x0, x1, 0.44), h + 0.005, z1]], tape);
  };
  crate([-6.2, -4.75, 0.7, -2.6, -1.3], '#a87a50', '#ffdca0', '#d8b98a');
  crate([-5.9, -4.95, 1.15, -2.4, -1.6], '#8d6544', '#ffd596', '#c9a878');
  crate([-5.8, -4.6, 0.45, -0.7, 0.35], '#3f6a72', '#c9ecdc', null); // a suitcase
  crate([-1.6, 0.6, 0.35, -4.2, -3.3], '#7c3d4e', '#ffc0a0', '#e0a58c');
  crate([2.4, 3.6, 0.8, -4.1, -3.1], '#8d6544', '#ffd596', '#c9a878');
  for (let i = 0; i < 4; i++) crate([-5.75 + 0.05 * i, -4.85 + 0.04 * i, 0.12 + 0.13 * i, 1.0, 1.75], ['#35507e', '#7c3d4e', '#3e6b52', '#5d4a86'][i], '#f0dcc0', null); // old books
  const [x, z] = [1.55, -3.4]; // a ball
  cam.face(ctx, circlePts(x + 0.2, z + 0.12, 0.36, 24).map(([a, b]) => [a, 0, b]), rgba('#160a14', 0.55));
  const [bx, by, k] = cam.put([x, 0.32, z]);
  form(ctx, circlePts(bx, by, 0.34 * k, 34), '#b8404e', orb(bx - 0.12 * k, by - 0.14 * k, 0.36 * k, '#ffd2b0', 0.8), sh(bx + 0.4 * k, by + 0.3 * k, bx, by, '#4a1730', 0.8));
}
function trunk(ctx, cam) {
  const [x0, x1, y0, y1, z0, z1] = TRUNK;
  cam.face(ctx, [[x0 - 0.06, 0.004, z0], [x1, 0.004, z0], [x1, 0.004, z1 + 0.3], [x0 + 0.1, 0.004, z1 + 0.34], [x0 - 0.06, 0.004, z1]], rgba('#0d0610', 0.86));
  for (const [x, z] of [[x0 + 0.1, z1 - 0.12], [x1 - 0.1, z1 - 0.12], [x0 + 0.1, z0 + 0.12]]) block(cam, [x - 0.07, x + 0.07, 0, y0, z - 0.07, z + 0.07], (side, points) => cam.face(ctx, points, '#2a1420', cam.sh([x - 0.1, y0, z], [x + 0.1, 0, z], '#b57848', 0.5)));
  block(cam, [x0, x1, y0, y1, z0, z1], (side, points) => cam.face(ctx, points, side === 'top' ? '#5c4a3a' : '#3b2c2e', cam.sh([x0, y1, z0], [x0 + 1.9, y1, z1], '#e8b777', side === 'top' ? 0.75 : 0.5), cam.sh([x1, y1, z1], [x0 + 1, y1, z0], '#21131c', 0.6)));
  for (const x of [x0 + 0.36, x0 + 1.5]) { // leather straps with buckles
    cam.face(ctx, [[x, y1 + 0.01, z0], [x + 0.17, y1 + 0.01, z0], [x + 0.17, y1 + 0.01, z1], [x, y1 + 0.01, z1]], '#7d3a34', cam.sh([x - 0.1, y1, z0], [x + 0.3, y1, z1], '#ffb68a', 0.6));
    cam.face(ctx, [[x, y1, z1 + 0.01], [x + 0.17, y1, z1 + 0.01], [x + 0.17, y0, z1 + 0.01], [x, y0, z1 + 0.01]], '#5a2630');
    cam.face(ctx, [[x - 0.05, y1 + 0.02, 0.62], [x + 0.22, y1 + 0.02, 0.62], [x + 0.22, y1 + 0.02, 0.8], [x - 0.05, y1 + 0.02, 0.8]], '#d9a94c', cam.sh([x - 0.05, y1, 0.6], [x + 0.2, y1, 0.8], '#fff0b8', 0.8));
  }
  for (const [x, z] of [[x0, z0], [x0, z1 - 0.2]]) cam.face(ctx, [[x, y1 + 0.015, z], [x + 0.2, y1 + 0.015, z], [x + 0.2, y1 + 0.015, z + 0.2], [x, y1 + 0.015, z + 0.2]], '#c4934a', cam.sh([x, y1, z], [x + 0.2, y1, z + 0.2], '#ffeaa8', 0.7));
}
// ── you, on your knees, from above. Metres, looking to +x, origin between the hips ──
function crawler(c, t, { go = 0, step = 0, turn = 0, holds = 0, wag = 0, draw = null }) {
  const { look } = WHO.you;
  const [coat, lit, dark] = look.coat;
  const walk = (side) => 0.13 * go * Math.sin(step + (side > 0 ? 0 : Math.PI));
  for (const side of [-1, 1]) {
    const push = walk(-side) + 0.07 * wag * Math.sin(t * 13 + side);
    const swing = 0.16 * wag * Math.sin(t * 9 + side * 1.3);
    form(c, limb([[-0.2, side * 0.13], [-0.5 + push * 0.6, side * 0.16], [-0.83 + push, side * 0.18 + swing]], [0.12, 0.1, 0.075], 10), look.legs[0], sh(-0.8, side * 0.18 - 0.16, -0.7, side * 0.18 + 0.02, look.legs[1], 0.6));
    c.save(); // the boots, soles to us
    c.translate(-0.94 + push, side * 0.19 + swing);
    c.rotate(side * -0.12 + swing);
    form(c, (q) => blob(q, [[0.14, -0.085], [0.0, -0.1], [-0.16, -0.085], [-0.2, 0], [-0.16, 0.085], [0.0, 0.1], [0.14, 0.085]]), '#4a2f2c', sh(-0.1, -0.16, 0, 0.04, '#ffcf95', 0.75));
    for (const x of [-0.13, -0.06, 0.01]) form(c, [[x, -0.065], [x + 0.025, -0.065], [x + 0.025, 0.065], [x, 0.065]], '#25161c');
    c.restore();
  }
  const hands = [-1, 1].map((side) => (side < 0 && holds ? [mix(0.6 + walk(side), 0.86, holds), mix(-0.27, -0.2, holds)] : [0.6 + walk(side), side * 0.27]));
  hands.forEach(([x, y], n) => {
    const side = n ? 1 : -1;
    form(c, limb([[0.24, side * 0.2], [0.44, side * 0.31], [x - 0.06, y]], [0.115, 0.1, 0.075], 12), coat, sh(0.3, side * 0.25 - 0.16, 0.34, side * 0.25 + 0.03, lit, 0.75), sh(0.4, side * 0.25 + 0.2, 0.36, side * 0.25, dark, 0.5));
    if (!n) draw?.(c, [x + 0.1, y]);
    form(c, limb([[x - 0.05, y], [x + 0.07, y + 0.01]], [0.06, 0.045], 10), look.skin[0], sh(x, y - 0.1, x, y + 0.02, look.skin[1], 0.7));
  });
  const back = 0.05 * Math.sin(step) * go;
  form(c, (q) => blob(q, [[0.36, -0.12], [0.26, -0.27], [0.0, -0.29], [-0.3, -0.31 - back], [-0.52, -0.33], [-0.56, 0], [-0.52, 0.33], [-0.3, 0.31 - back], [0.0, 0.29], [0.26, 0.27], [0.36, 0.12], [0.38, 0]]), coat, sh(-0.1, -0.42, 0.02, 0.04, lit, 0.8), sh(0.1, 0.42, 0, 0.08, dark, 0.7));
  form(c, limb([[-0.55, 0], [-0.2, 0.012], [0.2, 0]], [0.008, 0.008, 0.008], 4), dark); // the seam down his back
  c.save();
  c.translate(0.42, 0);
  c.rotate(turn);
  form(c, (q) => q.ellipse(-0.05, 0, 0.12, 0.17, 0, 0, 7), dark, sh(-0.05, -0.2, 0, 0.05, lit, 0.7)); // collar
  for (const side of [-1, 1]) form(c, (q) => q.ellipse(0.08, side * 0.155, 0.04, 0.032, 0, 0, 7), look.skin[0]);
  form(c, (q) => q.ellipse(0.17, 0, 0.09, 0.09, 0, 0, 7), look.skin[0], sh(0.2, -0.1, 0.16, 0.04, look.skin[1], 0.6)); // brow and nose
  form(c, (q) => blob(q, [[0.24, -0.06], [0.19, -0.13], [0.06, -0.165], [-0.08, -0.13], [-0.13, 0], [-0.08, 0.13], [0.06, 0.165], [0.19, 0.13], [0.25, 0.05], [0.22, 0]]), look.hair, orb(0.02, -0.08, 0.17, mixHex(look.hair, coat, 0.55), 0.75));
  c.restore();
}
/** Where you are: x, z, direction, how far you crawl */
function you(t, m) {
  const [x, z, dir, step] = glide(t, [
    [m.a - 0.5, [-1.62, 0.95, 0.42, 0]], [m.wanted - 0.35, [-1.62, 0.95, 0.42, 0]], [m.wanted + 0.05, [-1.4, 0.75, -0.1, 2]],
    [m.long + 0.1, [2.1, 0.3, 0.02, 17]], [m.long + 0.62, [4.05, 0.27, 0.0, 24]], [m.there - 0.12, [4.12, 0.27, 0.0, 24.5]],
    [m.there + 0.62, [2.35, 0.34, 0.0, 33]], [m.first + 0.75, [2.28, 0.36, 0.0, 33.4]], [m.e + 1, [2.28, 0.36, 0.0, 33.5]]]);
  const v = glide(t + 0.05, [[m.wanted - 0.3, 0], [m.wanted + 0.1, 1], [m.long + 0.45, 1], [m.long + 0.75, 0], [m.there - 0.15, 0], [m.there + 0.05, 1], [m.there + 0.5, 1], [m.there + 0.72, 0]]);
  return { x, z, dir, step, go: clamp(v) };
}
/** Where the line's piece is on its way into the gap, and how far the line has come */
const TRACK = [[-5.4, 2.35], [-4.4, 2.05], [-3.2, 2.1], [-2.2, 1.85], [gapAt[0] - 0.75, gapAt[1] + 0.32], gapAt];
const onTrack = (u) => { const q = clamp(u) * (TRACK.length - 1); const i = Math.min(TRACK.length - 2, Math.floor(q)); return [0, 1].map((k) => glide(q, TRACK.map((p, n) => [n, p[k]]))).concat(i); };
/** The whole attic. u > 0 = the dive, then somebody else lays the picture */
function room(ctx, cam, t, s, { lay = null, near = 1 } = {}) {
  const m = when(s);
  const snap = m.there - 0.2; // the moment the last piece falls into place
  form(ctx, ALL, '#2a1a22');
  floor(ctx, cam);
  clutter(ctx, cam);
  cam.face(ctx, [[-WIDE / 2 - 0.02, 0, -DEEP / 2 - 0.02], [WIDE / 2 + 0.1, 0, -DEEP / 2], [WIDE / 2 + 0.1, 0, DEEP / 2 + 0.09], [-WIDE / 2, 0, DEEP / 2 + 0.09]], rgba('#120810', 0.7));
  if (lay) lay(ctx);
  else {
    laid(ctx, cam, picture(s), [-WIDE / 2, 0, -DEEP / 2], [WIDE, 0, 0], [0, 0, DEEP], { nu: 16, nv: 12 });
    laid(ctx, cam, cuts(), [-WIDE / 2, 0, -DEEP / 2], [WIDE, 0, 0], [0, 0, DEEP], { nu: 16, nv: 12 });
  }
  if (t < snap) { // the gap: bare boards, its edge throws a shadow into it
    const shape = outlineOf(...GAP, COLS, ROWS).map(([u, v]) => [gapAt[0] + (u - 0.5) * CELL[0], 0, gapAt[1] + (v - 0.5) * CELL[1]]);
    cam.face(ctx, shape, '#3a2028', cam.sh([gapAt[0] - 0.2, 0, gapAt[1] - 0.2], [gapAt[0] + 0.12, 0, gapAt[1] + 0.12], '#0c0510', 0.95));
    const pts = cam.outline(shape);
    ctx.save();
    ctx.strokeStyle = '#fff6d8';
    ctx.lineWidth = 3;
    ctx.globalAlpha *= 0.55 + 0.35 * Math.sin(t * 5);
    ctx.beginPath();
    trail(ctx, pts);
    ctx.stroke();
    ctx.restore();
  }
  // the sun comes through the hatch: a slanting strip, everything else lies in the dark of the roof
  const strip = [[-3.6, 0, -5], [-1.5, 0, -5], [1.35, 0, 4], [-1.75, 0, 4]].map((p) => cam.put(p).slice(0, 2));
  form(ctx, (c) => { c.rect(-90, -90, W + 180, H + 180); trail(c, strip.toReversed()); }, null, sh(W + 200, 300, 200, 300, '#170b18', 0.62 * near), sh(-300, 800, 500, 500, '#170b18', 0.6 * near));
  form(ctx, strip, rgba('#ffcf8a', 0.17 * near), sh(...strip[0], ...strip[2], '#ffe9b8', 0.32 * near));
  // the line and its piece
  const run = s2(lin(m.else - 0.5, snap - 0.05, t));
  const back = s2(lin(snap + 0.12, snap + 0.75, t));
  if (run > 0 && back < 1) {
    const at = onTrack(run);
    const path = Array.from({ length: 60 }, (_, i) => { const u = mix(back, 1, i / 59) * run * 0.985; const [x, z] = onTrack(u); return cam.put([x, 0.02, z + 0.03 * Math.sin(u * 30 - t * 8) * (1 - i / 59)]).slice(0, 2); });
    line(ctx, path, { t, w: 5, a: 1 - back });
    if (t < snap) piece(ctx, cam, s, at, 1.9 * (1 - run) ** 1.3, 0.03 + 0.04 * Math.sin(run * Math.PI));
    const [lx, ly, k] = cam.put([at[0], 0, at[1]]);
    halo(ctx, lx, ly, 0.7 * k, LINE.base, 0.4 * (1 - back), { grain: 0.3 });
  }
  const shine = t > snap - 0.02 ? Math.exp(-3.2 * (t - snap)) : 0;
  if (shine > 0.02) { const [x, y, k] = cam.put([gapAt[0], 0, gapAt[1]]); halo(ctx, x, y, (0.5 + 1.3 * (1 - shine)) * k, GOLD.light, 0.9 * shine, { grain: 0.3 }); }
  // the piece you are after: a corner of it looks out from under the trunk
  const taken = m.long + 0.75;
  if (t < taken) {
    piece(ctx, cam, s, [3.14, 0.66], 0.7, 0.012, 1.05);
    const [x, y, k] = cam.put([3.05, 0, 0.66]);
    halo(ctx, x, y, 0.42 * k, GOLD.light, 0.4 + 0.3 * Math.sin(t * 6), { grain: 0.2 });
  }
  const p = you(t, m);
  const [px, py, k] = cam.put([p.x, 0.42, p.z]);
  const wag = s2(lin(m.long + 0.62, m.long + 0.85, t)) * (1 - s2(lin(m.there - 0.2, m.there, t)));
  const holds = t > taken ? 1 : 0;
  const proud = s2(lin(m.there + 0.5, m.there + 0.85, t)); // holds it up, then sees the floor
  const turn = -0.6 * s2(lin(m.a + 0.1, m.a + 0.35, t)) * (1 - s2(lin(m.wanted - 0.45, m.wanted - 0.2, t))) + 0.5 * osc(t, 1, 4, 0.9) * (1 - lin(m.wanted - 0.3, m.wanted, t)) + 2.5 * s2(lin(m.first + 0.32, m.first + 0.66, t));
  ctx.save();
  ctx.translate(px + 0.3 * k, py + 0.24 * k);
  ctx.rotate(p.dir);
  ctx.globalAlpha *= 0.6 * near;
  form(ctx, limb([[-0.8 * k, 0], [-0.3 * k, 0], [0.3 * k, 0], [0.55 * k, 0]], [0.14 * k, 0.32 * k, 0.26 * k, 0.15 * k], 12), '#120810');
  ctx.restore();
  ctx.save();
  ctx.translate(px, py);
  ctx.rotate(p.dir);
  ctx.scale(k * 1.12, k * 1.12);
  crawler(ctx, t, { ...p, turn, wag, holds });
  ctx.restore();
  if (holds && proud > 0) {
    const reach = [px + (0.96 * Math.cos(p.dir) + 0.2 * Math.sin(p.dir)) * k * 1.12, py + (0.96 * Math.sin(p.dir) - 0.2 * Math.cos(p.dir)) * k * 1.12];
    void reach;
  }
  trunk(ctx, cam);
  if (holds && t > m.there) { // yours, in your hand, still golden
    const x = p.x + 1.16;
    const show = s2(lin(m.there + 0.3, m.there + 0.7, t));
    if (x < TRUNK[0] + 0.1 || show > 0) piece(ctx, cam, s, [mix(x, p.x + 1.02, show), p.z - 0.24 - 0.1 * show], -0.3 + 0.2 * Math.sin(t * 2), 0.5 + 0.25 * show, 1 + 0.25 * show);
  }
  // rafters right in front of the lens
  const slide = 1100 * (1 - near);
  const rafter = (points, ...light) => form(ctx, points, '#2b1822', ...light);
  rafter([[-120 - slide, 250], [560 - slide, -120 - slide * 0.3], [820 - slide, -120 - slide * 0.3], [-120 - slide, 402]], sh(500 - slide, 60, 250 - slide, 60, '#c58252', 0.55));
  rafter([[1560 + slide, H + 120], [2060 + slide, 800], [2060 + slide, 960], [1790 + slide, H + 120]], sh(1500 + slide, 900, 1800 + slide, 1040, '#c58252', 0.45));
  const dust = memo('4a attic dust', () => { const r = prng(15); return Array.from({ length: 46 }, () => [r(), r(), r()]); });
  for (const [a, b, c] of dust) { const v = (b + t * 0.03 * (0.5 + c)) % 1; const x = mix(strip[0][0], strip[3][0], v) + a * mix(strip[1][0] - strip[0][0], strip[2][0] - strip[3][0], v); form(ctx, circlePts(x + 14 * Math.sin(t + a * 20), mix(strip[0][1], strip[2][1], v), 1.6 + 2.4 * c, 8), rgba('#fff0c8', 0.55 * near)); }
}
/** Row 4.17 */
export function attic(ctx, t, s) { room(ctx, viewAt(t, when(s)), t, s); }

/** From 4.16: the keys jump apart, every piece of the picture is a piece of a puzzle, turns over and lies in the attic */
export const apart = way(0.5, 1.15, (ctx, u, { before, after }) => {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const [cols, rows] = [16, 9];
  const [w, h] = [W / cols, H / rows];
  const [old, fresh] = [sheet(0, before), sheet(1, after)];
  const list = [];
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const wait = clamp(0.62 * Math.hypot((i - 7) / 9, (j - 5) / 6.5) + 0.12 * Math.sin(i * 5.1 + j * 3.3)) * 0.6; // it begins at the keys in the middle
    list.push({ i, j, v: clamp((u - wait) / 0.4) });
  }
  ctx.drawImage(fresh, 0, 0);
  form(ctx, ALL, rgba('#170b18', 0.72 * (1 - s2(lin(0.6, 1, u)))));
  const tile = ({ i, j, v }) => {
    const flip = Math.cos(Math.PI * s2(v));
    const hop = Math.sin(Math.PI * v);
    ctx.save();
    ctx.translate((i + 0.5) * w, (j + 0.5) * h - 90 * hop);
    ctx.rotate(0.24 * hop * Math.sin(i * 3 + j * 5));
    ctx.scale(Math.max(0.03, Math.abs(flip)) * (1 + 0.16 * hop), 1 + 0.16 * hop);
    ctx.translate(-w / 2, -h / 2);
    const shape = outlineOf(i, j, cols, rows).map(([x, y]) => [x * w, y * h]);
    ctx.beginPath();
    trail(ctx, shape);
    ctx.save();
    ctx.clip();
    ctx.drawImage(flip > 0 ? old : fresh, -i * w, -j * h);
    if (hop > 0.02) form(ctx, box(-w, -h, 3 * w, 3 * h), rgba(flip > 0 ? '#fff0d8' : '#170b18', Math.round(18 * hop) / 60));
    ctx.restore();
    if (hop > 0.02) { ctx.globalAlpha *= Math.min(1, hop * 2); ctx.strokeStyle = '#fff1d6'; ctx.lineWidth = 3; ctx.stroke(); }
    ctx.restore();
  };
  // those that lie still as one piece of picture, so no seam shows
  ctx.save();
  ctx.beginPath();
  let any = false;
  for (const { i, j, v } of list) if (v <= 0) { any = true; trail(ctx, outlineOf(i, j, cols, rows).map(([x, y]) => [(i + x) * w, (j + y) * h])); }
  if (any) { ctx.clip(); ctx.drawImage(old, 0, 0); }
  ctx.restore();
  ctx.save();
  ctx.beginPath();
  any = false;
  for (const { i, j, v } of list) if (v >= 1) { any = true; trail(ctx, outlineOf(i, j, cols, rows).map(([x, y]) => [(i + x) * w, (j + y) * h])); }
  if (any) { ctx.clip(); ctx.drawImage(fresh, 0, 0); }
  ctx.restore();
  list.filter(({ v }) => v > 0 && v < 1).sort((p, q) => Math.sin(Math.PI * p.v) - Math.sin(Math.PI * q.v)).forEach(tile);
  return null;
});
/** Into 4.18: we fall towards the finished puzzle. Its cuts fade, the picture gets depth, and we stand at the foot of the stairs */
export const dive = way(LEAD, 1.15, (ctx, u, { after, before, t, s }) => {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const m = when(s);
  const from = viewAt(t, m);
  const v = s2(lin(0, 0.92, u));
  const cam = camera({ eye: [mix(from.eye[0], -1.25, v), Math.exp(mix(Math.log(from.eye[1]), Math.log(1.75), v)), mix(from.eye[2], 0.35, v)], at: [mix(from.look[0], -1.2, v), 0, mix(from.look[2], -0.1, v)], f: 1250 });
  const live = sheet(2, after);
  const real = s2(lin(0.18, 0.95, u)); // 0 = flat on the floor, 1 = the room itself
  room(ctx, cam, t, s, {
    near: 1 - s2(lin(0, 0.6, u)),
    lay: (c) => {
      const outline = cam.outline([[-WIDE / 2, 0, -DEEP / 2], [WIDE / 2, 0, -DEEP / 2], [WIDE / 2, 0, DEEP / 2], [-WIDE / 2, 0, DEEP / 2]]);
      c.save();
      c.beginPath();
      trail(c, outline);
      c.clip();
      const bent = { put: ([x, , z]) => { const p = cam.put([(x - 0.5) * WIDE, 0, (z - 0.5) * DEEP]); return [mix(p[0], x * W, real), mix(p[1], z * H, real), 1, 1]; } };
      laid(c, bent, live, [0, 0, 0], [1, 0, 0], [0, 0, 1], { nu: 16, nv: 12 });
      c.globalAlpha *= 1 - s2(lin(0.35, 0.8, u));
      laid(c, cam, cuts(), [-WIDE / 2, 0, -DEEP / 2], [WIDE, 0, 0], [0, 0, DEEP], { nu: 16, nv: 12 });
      c.restore();
    },
  });
  return null;
});
