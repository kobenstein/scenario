// The round table of 4.30 to 4.32 and the twenty who sit at it, seen from exactly above. Here are only the parts, what happens stands in s4_round.mjs.
// Everything in px on the screen. The table is a ring round the middle of the picture, seat 0 lies at nine o'clock, the others follow clockwise. The low sun comes through the windows from the upper left.
import { art, circlePts, clamp, form, H, limb, lin, orb, P, plate, prng, s2, sh, soft, trace, W } from '../../../../bausatz/index.mjs';
import { hand, handAt, handPath, POSE } from '../../../../bausatz/hands.mjs';
import { hoop } from './ring.mjs';

export const MIDDLE = [960, 540];
export const RING = { out: 470, in: 350 };
export const SEATS = 20;
/** Where the light comes from, and where every shadow falls */
const SUN = [-0.64, -0.77];
export const AWAY = [0.64, 0.77];
const DARK = '#110b34';
export const angleOf = (i) => Math.PI + (i * 2 * Math.PI) / SEATS;

/** A place at seat i → a place on the screen. x to the left of the one who sits there, y from the edge of the table towards its middle */
export const atSeat = (i, [x, y]) => {
  const [cos, sin] = [Math.cos(angleOf(i)), Math.sin(angleOf(i))];
  return [MIDDLE[0] + (RING.out - y) * cos - x * sin, MIDDLE[1] + (RING.out - y) * sin + x * cos];
};
/** The way to the sun as the one on seat i would say it: [to his left, to the middle] */
const sunAt = (i) => { const [cos, sin] = [Math.cos(angleOf(i)), Math.sin(angleOf(i))]; return [-SUN[0] * sin + SUN[1] * cos, -SUN[0] * cos - SUN[1] * sin]; };
/** Lays a picture whose middle is its place [x, y] at seat i, turned like the seat. turn = additionally, in radians */
export function layAt(ctx, i, picture, size, [x, y], { turn = 0, upright = false, scale = 1 } = {}) {
  const [px, py] = atSeat(i, [x, y]);
  ctx.save();
  ctx.translate(px, py);
  ctx.rotate((upright ? 0 : angleOf(i) + Math.PI / 2) + turn);
  ctx.scale(scale, scale);
  ctx.drawImage(picture, -size / 2, -size / 2, size, size);
  ctx.restore();
}

// ── the twenty ──
const COATS = {
  ink: ['#2a2866', '#8d86e2', '#100e3a'],
  plum: ['#54295c', '#c987c0', '#230f33'],
  sea: ['#21456f', '#7db4de', '#0d1e42'],
  slate: ['#454a80', '#b0b7ee', '#1b1e4a'],
  wine: ['#6b2c4e', '#e58f9c', '#2e112c'],
  night: ['#1c1d4d', '#7a78cf', '#0a0a2b'],
};
const SKINS = [['#efbf9c', '#ffe6c8', '#a56b62'], ['#d59b74', '#ffd3a4', '#86503f'], ['#b0744c', '#f0b480', '#66392c'], ['#81503a', '#cc9068', '#452822'], ['#5e3b32', '#a97358', '#2d191f']];
const SHIRTS = [['#f1ebe2', '#fffdf4', '#9d93c8'], ['#dfe6f5', '#ffffff', '#8590cc'], ['#f3e4d4', '#fff8ea', '#ab8cb4']];
const GOLDEN = '#ffc489'; // the sun on cloth
/** coat, skin, kind and colour of the hair, right hand, left hand, what lies in front of them */
const BOSSES = [
  ['plum', 3, 'bun', '#24172c', 'relaxed', 'rest'],
  ['ink', 1, 'short', '#4a3028', 'flat', 'flat', 'phone'],
  ['sea', 0, 'grey', '#c9c5d8', 'fist', 'flat'],
  ['night', 4, 'short', '#17101f', 'clasp', 'clasp'],
  ['wine', 1, 'bob', '#3a2030', 'pinch3', 'rest', 'paper'],
  ['slate', 0, 'bald', '#d8a884', 'rest', 'fist'],
  ['ink', 2, 'short', '#1f1524', 'flat', 'rest', 'cup'],
  ['plum', 1, 'short', '#6b4632', 'fist', 'fist'],
  ['night', 4, 'curl', '#1d1322', 'rest', 'flat', 'phone'],
  ['sea', 1, 'short', '#2e1f2a', 'pinch3', 'flat', 'paper'],
  ['ink', 0, 'grey', '#b9b6cf', 'clasp', 'clasp'],
  ['wine', 2, 'bun', '#20131f', 'flat', 'rest', 'cup'],
  ['slate', 1, 'short', '#8a5a3a', 'rest', 'fist'],
  ['night', 0, 'bald', '#e0b28e', 'flat', 'flat', 'pen'],
  ['plum', 4, 'short', '#140d1a', 'fist', 'rest'],
  ['sea', 2, 'bob', '#2a1826', 'clasp', 'clasp'],
  ['ink', 1, 'short', '#3d2733', 'rest', 'rest', 'cup'],
  ['slate', 4, 'curl', '#1a1120', 'fist', 'flat'],
  ['wine', 0, 'short', '#7b4a34', 'flat', 'rest', 'phone'],
  ['night', 1, 'grey', '#d6d2de', 'rest', 'flat'],
].map(([coat, skin, hair, tone, right, left, thing], i) => ({ coat: COATS[coat], skin: SKINS[skin], shirt: SHIRTS[i % 3], hair, tone, right, left, thing }));

/** Joints of an arm that rests on the table. side −1 = the right one. back 0..1 = the hands are drawn back from the table and lie in the lap */
const SHOULDER = (side) => [66 * side, -124];
const HAND = { size: 82, x: 34, y: 80 };
const folded = (i) => BOSSES[i].right === 'clasp';
const between = (from, to, share) => from.map((value, axis) => value + (to[axis] - value) * share);
export const palmAt = (i, side, back = 0) => between(folded(i) ? [side * 14, HAND.y - 2 * side] : [side * HAND.x, HAND.y], [side * 25, -42 - 5 * side], back);
function armAt(i, side, back = 0) {
  const palm = palmAt(i, side, back);
  const elbow = between([side * 82, -42], [side * 104, -104], back);
  const long = Math.hypot(elbow[0] - palm[0], elbow[1] - palm[1]);
  const way = [(elbow[0] - palm[0]) / long, (elbow[1] - palm[1]) / long];
  return { palm, elbow, cuff: [palm[0] + 66 * way[0], palm[1] + 66 * way[1]], turn: Math.atan2(way[1], way[0]) };
}
const toes = (i, side) => side * (folded(i) ? 34 : 9);
const rollOf = (i, side) => (angleOf(i) * 180) / Math.PI - 90 + toes(i, side);
const LIGHT = { l: 0.9, r: 0.05, top: 0.9, under: 0, shade: 0.85 };

/** What belongs to a hand that lies on the table, a times visible: its shadow on the wood, and the golden link in its cuff. x, y, size, o as in hand() */
function handShadow(c, x, y, size, o, a = 1) {
  c.save();
  c.globalAlpha *= 0.55 * a;
  form(c, handPath(x + 9 * AWAY[0], y + 9 * AWAY[1], size, o), DARK);
  c.restore();
}
function cuffLink(c, x, y, size, { elbow, side }, a = 1) {
  const long = Math.hypot(elbow[0] - x, elbow[1] - y);
  const [dx, dy, out] = [(elbow[0] - x) / long, (elbow[1] - y) / long, side === 'right' ? 10 : -10];
  c.save();
  c.globalAlpha *= a;
  c.translate(x, y);
  c.scale(size / HAND.size, size / HAND.size);
  form(c, circlePts(49 * dx + out * dy, 49 * dy - out * dx, 3.4, 12), P.g2, sh(49 * dx + 4, 49 * dy + 4, 49 * dx - 2, 49 * dy - 2, P.g4, 0.8));
  c.restore();
}
/** A hand on the table with its white cuff, 200 px, its palm in the middle of the picture. It is painted upright, the light stays where it is */
const handPicture = (i, side) => art(`boss hand ${i} ${side}`, 200, 200, (c) => {
  const { skin, shirt, right, left } = BOSSES[i];
  const { palm, elbow } = armAt(i, side);
  const [from, to] = [atSeat(i, palm), atSeat(i, elbow)];
  const o = { pose: POSE[side < 0 ? right : left], side: side < 0 ? 'right' : 'left', yaw: 180, pitch: -8, roll: rollOf(i, side), look: { coat: shirt, skin }, sleeve: 30, elbow: [100 + to[0] - from[0], 100 + to[1] - from[1]], ...LIGHT };
  handShadow(c, 100, 100, HAND.size, o);
  c.beginPath();
  c.arc(100, 100, 80, 0, 2 * Math.PI); // only the cuff of the shirt, not its whole sleeve: the arm may be drawn back
  c.clip();
  hand(c, 100, 100, HAND.size, o);
  cuffLink(c, 100, 100, HAND.size, o);
}, 1.7);

/** One half of a sleeve on the screen: round at a, cut straight at b (if cut). Its long edge towards the sun shines, the other one lies in the shade */
export function tube(c, [ax, ay], [bx, by], ra, rb, coat, cut) {
  const long = Math.hypot(bx - ax, by - ay) || 1;
  const [ux, uy] = [(bx - ax) / long, (by - ay) / long];
  const side = -uy * SUN[0] + ux * SUN[1] > 0 ? 1 : -1;
  const [nx, ny] = [-uy * side, ux * side]; // the edge that looks to the sun
  const facing = nx * SUN[0] + ny * SUN[1];
  const [mx, my, r] = [(ax + bx) / 2, (ay + by) / 2, Math.max(ra, rb)];
  const across = (from, to) => [mx + nx * from * r, my + ny * from * r, mx + nx * to * r, my + ny * to * r];
  const round = Array.from({ length: 17 }, (_, n) => { const angle = Math.PI / 2 + (n / 16) * Math.PI; return [ax + ra * (ux * Math.cos(angle) - uy * Math.sin(angle)), ay + ra * (uy * Math.cos(angle) + ux * Math.sin(angle))]; });
  const end = cut ? [[bx + uy * rb, by - ux * rb], [bx + uy * 0.55 * rb + ux * 0.13 * rb, by - ux * 0.55 * rb + uy * 0.13 * rb], [bx - uy * 0.55 * rb + ux * 0.13 * rb, by + ux * 0.55 * rb + uy * 0.13 * rb], [bx - uy * rb, by + ux * rb]]
    : Array.from({ length: 17 }, (_, n) => { const angle = -Math.PI / 2 + (n / 16) * Math.PI; return [bx + rb * (ux * Math.cos(angle) - uy * Math.sin(angle)), by + rb * (uy * Math.cos(angle) + ux * Math.sin(angle))]; });
  form(c, [...round, ...end], coat[0],
    sh(...across(1.3, -0.1), coat[1], 0.3 + 0.6 * facing),
    sh(...across(-1.3, 0.25), coat[2], 0.95),
    sh(...across(1.3, 0.5), GOLDEN, 0.75 * facing));
}
/** One sleeve in the places of seat i: shoulder, elbow, cuff */
function sleeve(c, i, points, radii) {
  const { coat } = BOSSES[i];
  const list = points.map((point) => atSeat(i, point));
  tube(c, list[0], list[1], radii[0], radii[1], coat, false);
  tube(c, list[1], list[2], radii[1], radii[2], coat, true);
}
const SLEEVE = [32, 28, 20]; // half its width at the shoulder, the elbow and the cuff
const sleeveOf = (c, i, side, back) => { const { elbow, cuff } = armAt(i, side, back); sleeve(c, i, [SHOULDER(side), elbow, cuff], SLEEVE); };
/** Both sleeves at rest as one picture, 460 px */
const sleevesPicture = (i) => art(`boss sleeves ${i}`, 460, 460, (c) => {
  const [x, y] = atSeat(i, [0, -30]);
  c.translate(230 - x, 230 - y);
  for (const side of [-1, 1]) sleeveOf(c, i, side, 0);
}, 1.5);

/** Shoulders and the back of the chair, 520 px, the light stays where it is */
const bodyPicture = (i) => art(`boss body ${i}`, 520, 520, (c) => {
  const { coat, shirt } = BOSSES[i];
  const [x, y] = atSeat(i, [0, -130]);
  c.translate(260 - x, 260 - y);
  const at = (points) => points.map((point) => [...atSeat(i, point), ...point.slice(2)]);
  const [mx, my] = atSeat(i, [0, -130]);
  const line = (near, far) => [mx - far * AWAY[0], my - far * AWAY[1], mx - near * AWAY[0], my - near * AWAY[1]];
  c.save();
  c.globalAlpha = 0.5;
  form(c, at(limb([[-84, -132], [0, -152], [84, -132]], [44, 50, 44], 24)).map(([px, py]) => [px + 34 * AWAY[0], py + 34 * AWAY[1]]), DARK); // the shadow on the floor
  c.restore();
  form(c, at(limb([[-74, -190], [0, -208], [74, -190]], [22, 24, 22], 24)), '#171449', sh(...line(20, 130), '#7d6ad0', 0.8), sh(...line(-20, -120), '#080722', 0.9)); // the chair
  form(c, at(limb([[-70, -130], [0, -140], [70, -130]], [40, 47, 40], 30)), coat[0], sh(...line(6, 104), coat[1], 0.8), sh(...line(-4, -104), coat[2], 0.95), sh(...line(48, 120), GOLDEN, 0.6));
  form(c, at(limb([[-26, -166], [0, -178], [26, -166]], [7, 8, 7], 16)), shirt[0], sh(...line(-40, -80), shirt[2], 0.9)); // the collar in the neck
}, 1.4);

/** A head from above, 180 px, it looks down the picture (towards the table). sun = [to its left, ahead] */
const headPicture = (i) => art(`boss head ${i}`, 180, 180, (c) => {
  const { skin, hair, tone } = BOSSES[i];
  const [sx, sy] = sunAt(i);
  const light = (near, far) => [90 + far * sx, 90 + far * sy, 90 + near * sx, 90 + near * sy];
  c.save();
  c.globalAlpha = 0.55;
  form(c, circlePts(90 - 15 * sx, 90 - 15 * sy, 45, 40), DARK);
  c.restore();
  const face = [[90, 146], [80, 137], [58, 128], [48, 104], [50, 74], [70, 48], [110, 48], [130, 74], [132, 104], [122, 128], [100, 137]];
  for (const side of [-1, 1]) form(c, circlePts(90 + side * 43, 98, 9, 16), skin[0], sh(90 + side * 43 - 10 * sx, 98 - 10 * sy, 90 + side * 43, 98, skin[2], 0.8));
  form(c, (q) => trace(q, smoothed(face)), skin[0], sh(...light(4, 60), skin[1], 0.9), sh(...light(-6, -56), skin[2], 0.9));
  const shine = [sh(...light(6, 58), '#ffd7ac', hair === 'grey' ? 0.9 : 0.42), sh(...light(-2, -56), '#120b28', 0.75)];
  if (hair === 'bald') {
    form(c, circlePts(90, 84, 42, 40), skin[0], sh(...light(0, 46), skin[1], 1), sh(...light(-8, -52), skin[2], 0.85));
    return;
  }
  const crown = { bob: [[90, 126], [62, 124], [42, 128], [38, 92], [46, 58], [90, 34], [134, 58], [142, 92], [138, 128], [118, 124]], curl: [[90, 124], [66, 122], [46, 106], [40, 78], [54, 50], [90, 38], [126, 50], [140, 78], [134, 106], [114, 122]] }[hair]
    ?? [[90, 120], [70, 119], [50, 108], [45, 82], [56, 54], [90, 40], [124, 54], [135, 82], [130, 108], [110, 119]];
  if (hair === 'bun') form(c, circlePts(90, 36, 21, 30), tone, ...shine);
  form(c, (q) => trace(q, smoothed(crown)), tone, ...shine);
  if (hair === 'curl') { const random = prng(71 + i); for (let n = 0; n < 22; n++) { const [a, r, size] = [random() * 7, 40 * Math.sqrt(random()), 7 + 6 * random()]; form(c, circlePts(90 + r * Math.cos(a), 80 + r * Math.sin(a), size, 14), tone, sh(90 + r * Math.cos(a) + size * sx, 80 + r * Math.sin(a) + size * sy, 90 + r * Math.cos(a), 80 + r * Math.sin(a), '#ffcf9e', 0.35)); } }
  if (hair === 'short' || hair === 'grey') { c.save(); c.globalAlpha = 0.35; form(c, limb([[74, 118], [72, 84], [84, 62]], [1.6, 2.4, 1], 10), '#0d0820'); c.restore(); } // the parting
}, 1.5);
/** A soft closed line through a few points */
const smoothed = (points) => Array.from({ length: points.length * 6 }, (_, n) => {
  const [i, f] = [Math.floor(n / 6), (n % 6) / 6];
  const [a, b, c, d] = [-1, 0, 1, 2].map((step) => points[(i + step + points.length) % points.length]);
  return [0, 1].map((axis) => 0.5 * (2 * b[axis] + (c[axis] - a[axis]) * f + (2 * a[axis] - 5 * b[axis] + 4 * c[axis] - d[axis]) * f * f + (3 * b[axis] - a[axis] - 3 * c[axis] + d[axis]) * f ** 3));
});

/** What lies on the table in front of seat i, painted in the directions of the seat, 160 px */
const thingPicture = (i) => art(`boss thing ${i}`, 160, 160, (c) => {
  const { thing } = BOSSES[i];
  const [sx, sy] = sunAt(i);
  const shade = (draw) => { c.save(); c.globalAlpha = 0.5; c.translate(-9 * sx, -9 * sy); draw(); c.restore(); };
  if (thing === 'cup') {
    shade(() => form(c, circlePts(80, 80, 25, 30), DARK));
    form(c, circlePts(80, 80, 25, 36), '#e9e3f2', sh(80 - 25 * sx, 80 - 25 * sy, 80, 80, '#8d80c4', 0.9));
    form(c, circlePts(80, 80, 17, 30), '#cfc6e4', sh(80 + 18 * sx, 80 + 18 * sy, 80, 80, '#7a6db6', 0.9));
    form(c, circlePts(80, 80, 13.5, 30), '#4a2620', sh(80 - 14 * sx, 80 - 14 * sy, 80 - 2 * sx, 80 - 2 * sy, '#c98352', 0.8));
  } else if (thing === 'phone') {
    shade(() => form(c, (q) => q.roundRect(66, 52, 28, 54, 6), DARK));
    form(c, (q) => q.roundRect(66, 52, 28, 54, 6), '#0f1238', sh(80 + 40 * sx, 80 + 40 * sy, 80, 80, '#5c63b8', 0.8));
    form(c, (q) => q.roundRect(69, 56, 22, 46, 3), '#16205c', sh(80 + 26 * sx, 80 + 26 * sy, 80 - 8 * sx, 80 - 8 * sy, '#7fd2f2', 0.7));
  } else if (thing === 'paper') {
    shade(() => form(c, [[52, 46], [108, 50], [104, 118], [49, 114]], DARK));
    form(c, [[52, 46], [108, 50], [104, 118], [49, 114]], '#e8e0f0', sh(80 - 50 * sx, 80 - 50 * sy, 80, 80, '#a89cd0', 0.8));
    for (let n = 0; n < 5; n++) form(c, [[60, 60 + 10 * n], [99 - 8 * (n % 2), 63 + 10 * n], [99 - 8 * (n % 2), 65.5 + 10 * n], [60, 62.5 + 10 * n]], '#7e74b4');
  } else if (thing === 'pen') {
    const pen = (q) => { q.rotate(0.35); q.roundRect(-34, -4, 68, 8, 4); };
    c.translate(80, 80);
    shade(() => form(c, (q) => { q.save(); pen(q); q.restore(); }, DARK));
    c.rotate(0.35);
    form(c, (q) => q.roundRect(-34, -4, 68, 8, 4), '#1a2358', sh(0, -8, 0, 1, '#8ea2ee', 0.9));
    form(c, (q) => q.rect(4, -4, 5, 8), P.g2);
    form(c, [[34, -3], [43, 0], [34, 3]], P.g2);
  }
}, 1.6);
const THING_AT = { cup: [-88, 62], phone: [0, 88], paper: [-22, 96], pen: [0, 70] };
/** All that lies on the table and belongs to seat i. a 0..1 = it has come with its owner */
export function thingOf(ctx, i, out) {
  const { thing } = BOSSES[i];
  if (!thing) return;
  const [x, y] = THING_AT[thing];
  layAt(ctx, i, thingPicture(i), 160, [x * 0.72, y - out], { turn: thing === 'phone' ? 0.12 : 0 });
}

/** The head of seat i, options as in boss() */
export function headOf(ctx, i, { out = 0, look = 0, nod = 0 } = {}) {
  layAt(ctx, i, headPicture(i), 180, [0, -(i % 10 === 3 || i % 10 === 7 ? 136 : 146) - out + 10 * nod], { turn: look });
}
/**
 * One of the twenty. out = px that he is still away from the table · back 0..1 = his hands are drawn back from the table · look = turn of the head in radians, + = to his right · beat 0..1 = his fingers drum
 * without = the arm of this side (−1 = right) is drawn by somebody else, because it is raised
 */
export function boss(ctx, i, { out = 0, back = 0, look = 0, nod = 0, turn = 0, without = 0, beat = 0 } = {}) {
  layAt(ctx, i, bodyPicture(i), 520, [0, -130 - out], { upright: true });
  const moved = back > 0.002 || without !== 0;
  const sides = folded(i) ? [1, -1] : [-1, 1];
  for (const side of sides) {
    if (side === without) continue;
    const { palm: [x, y], turn: now } = armAt(i, side, back);
    layAt(ctx, i, handPicture(i, side), 200, [x, y - out], { upright: true, turn: turn * side + now - armAt(i, side).turn + 0.05 * beat * (side < 0 ? 1 : 0) });
  }
  if (!moved) layAt(ctx, i, sleevesPicture(i), 460, [0, -30 - out], { upright: true });
  else {
    ctx.save();
    const [dx, dy] = [atSeat(i, [0, -out]), atSeat(i, [0, 0])].reduce(([ax, ay], [bx, by]) => [ax - bx, ay - by]);
    ctx.translate(dx, dy);
    for (const side of [-1, 1]) if (side !== without) sleeveOf(ctx, i, side, back);
    ctx.restore();
  }
  headOf(ctx, i, { out, look, nod });
}

// ── a raised arm ──
const UP = { size: 176, x: 10, y: 172 };
const RAISED = { yaw: 180, pitch: 38 };
/** 0 = the arm still lies just as it rested on the table, 1 = it has left it: elbow, sleeve and cuff have the shape of an arm that goes up */
const leftAt = (share) => s2(clamp(share / 0.4));
/** The arm that goes up from seat i. q 0 = it still lies on the table, 1 = up, the hand is then close to us. sway in px */
function raisedParts(i, q, sway = 0) {
  const share = clamp(q, 0, 1.2);
  const left = leftAt(share);
  const size = HAND.size + (UP.size - HAND.size) * share;
  const rest = palmAt(i, -1);
  const palm = [rest[0] + (-UP.x - rest[0]) * share + sway, rest[1] + (UP.y - rest[1]) * share];
  const [x, y] = atSeat(i, palm);
  const { skin, shirt, right } = BOSSES[i];
  const open = s2(clamp(q * 1.6));
  const pose = Object.fromEntries(Object.entries(POSE.open).map(([name, to]) => [name, Array.isArray(to) && Array.isArray(POSE[right][name]) && to.every(Number.isFinite) ? to.map((value, n) => POSE[right][name][n] + (value - POSE[right][name][n]) * open) : to]));
  const o = { pose, side: 'right', yaw: RAISED.yaw, pitch: -8 + (RAISED.pitch + 8) * share, roll: rollOf(i, -1) + 6 * share, look: { coat: shirt, skin }, sleeve: 30 + 4 * left, elbow: atSeat(i, between(armAt(i, -1).elbow, [-60, -70], left)), ...LIGHT };
  return { x, y, size, o, share, left };
}
const wristOf = ({ x, y, size, o }) => handAt(x, y, size, o).wrist;
/** Places back from the screen to the seat, for the sleeve */
const toSeat = (i, [px, py]) => { const [cos, sin] = [Math.cos(angleOf(i)), Math.sin(angleOf(i))]; const [dx, dy] = [px - MIDDLE[0], py - MIDDLE[1]]; return [-dx * sin + dy * cos, RING.out - dx * cos - dy * sin]; };
/** The sleeve of that arm: shoulder, elbow and cuff in the places of the seat, and half its width at each of them */
function raisedSleeve(i, parts) {
  const { size, share, left } = parts;
  const [wx, wy] = toSeat(i, wristOf(parts));
  const shoulder = [-64, -124];
  const long = Math.hypot(wx - shoulder[0], wy - shoulder[1]);
  const back = 0.32 * size;
  const cuff = [wx + ((shoulder[0] - wx) / long) * back, wy + ((shoulder[1] - wy) / long) * back];
  const elbow = [(cuff[0] + shoulder[0]) / 2 - 22 * (1 - 0.7 * share), (cuff[1] + shoulder[1]) / 2 - 12 * (1 - share)];
  const rests = armAt(i, -1);
  return { points: [[SHOULDER(-1), shoulder], [rests.elbow, elbow], [rests.cuff, cuff]].map(([lying, up]) => between(lying, up, left)), radii: between(SLEEVE, [34, 31 + 9 * share, 20 + 22 * share], left) };
}
/** Everything about the arm that is up at seat i, on the screen: the middle and the size of the hand, how it is turned, the three points of the sleeve */
export function raisedGeometry(i) {
  const parts = raisedParts(i, 1);
  const { points, radii } = raisedSleeve(i, parts);
  return { palm: [parts.x, parts.y], size: parts.size, how: parts.o, sleeve: points.map((point) => atSeat(i, point)), radii };
}
/** The arm that is up or on its way. out, turn, beat = as in boss(): as long as the arm still lies on the table it does what the body does */
export function raisedArm(ctx, i, q, { sway = 0, still = false, out = 0, turn = 0, beat = 0 } = {}) {
  const draw = (c, parts) => {
    const { x, y, size, o, left } = parts;
    if (left < 1) handShadow(c, x, y, size, o, 1 - left);
    hand(c, x, y, size, o);
    if (left < 1) cuffLink(c, x, y, size, o, 1 - left);
    const { points, radii } = raisedSleeve(i, parts);
    sleeve(c, i, points, radii);
  };
  if (!still) {
    const parts = raisedParts(i, q, sway);
    const lies = 1 - parts.left;
    const how = { ...parts.o, roll: parts.o.roll + (lies * (0.05 * beat - turn) * 180) / Math.PI };
    const [dx, dy] = [atSeat(i, [0, -out]), atSeat(i, [0, 0])].reduce(([ax, ay], [bx, by]) => [ax - bx, ay - by]);
    ctx.save();
    ctx.translate(lies * dx, lies * dy);
    draw(ctx, { ...parts, o: how });
    ctx.restore();
    return;
  }
  const picture = art(`boss arm up ${i}`, 640, 640, (c) => {
    const [x, y] = atSeat(i, [0, 40]);
    c.translate(320 - x, 320 - y);
    draw(c, raisedParts(i, 1));
  }, 1.4);
  layAt(ctx, i, picture, 640, [sway, 40], { upright: true });
}
/** Its shadow: the arm lies long and dark over the table. Painted once for the arm that is up, on its way it wanders there */
const FAR = 210;
export function raisedShadow(ctx, i, q) {
  if (q <= 0.02) return;
  const picture = art(`boss shadow up ${i}`, 760, 760, (c) => {
    const { x, y, size, o } = raisedParts(i, 1);
    c.translate(380 - x - FAR * AWAY[0], 380 - y - FAR * AWAY[1]);
    const [px, py, small] = [x + FAR * AWAY[0], y + FAR * AWAY[1], HAND.size + 0.3 * (size - HAND.size)];
    const shoulder = atSeat(i, [-64, -124]);
    const bare = { ...o, elbow: shoulder, sleeve: false };
    form(c, handPath(px, py, small, bare), DARK);
    const [wx, wy] = handAt(px, py, small, bare).wrist;
    form(c, limb([shoulder, [(wx + shoulder[0]) / 2, (wy + shoulder[1]) / 2], [wx, wy]], [30, 25, 17], 20), DARK);
  });
  const { x, y } = raisedParts(i, 1);
  const [x0, y0] = atSeat(i, palmAt(i, -1));
  const back = clamp(q, 0, 1.1) - 1;
  ctx.save();
  ctx.globalAlpha *= s2(lin(0.02, 0.3, q)); // close above the wood it hardly shows
  ctx.drawImage(picture, x + FAR * AWAY[0] - 380 + back * (x - x0 + FAR * AWAY[0]), y + FAR * AWAY[1] - 380 + back * (y - y0 + FAR * AWAY[1]), 760, 760);
  ctx.restore();
}

// ── the room ──
/** So many px the carpet reaches further than the picture on every side: enough for a camera that has turned by 0.6 */
const MORE = [180, 490];
/** Dark carpet with a paler border round the table, warm where the sun falls in */
const carpet = () => art('carpet of the boardroom', W + 2 * MORE[0], H + 2 * MORE[1], (c) => {
  c.drawImage(plate(W + 2 * MORE[0], H + 2 * MORE[1], (x, y) => {
    const [dx, dy] = [x - MIDDLE[0] - MORE[0], y - MIDDLE[1] - MORE[1]];
    const far = Math.hypot(dx, dy);
    const sunny = clamp(0.62 - 0.00052 * (dx + 1.1 * dy));
    const inside = far < 400 ? 0.2 * (1 - (far / 400) ** 2) : 0;
    return clamp(0.06 + 0.5 * sunny + inside);
  }, [[0, '#0b0930'], [0.3, '#16134c'], [0.55, '#231e69'], [0.8, '#392c8a'], [1, '#6b4bab']], { grain: 0.3, seed: 43 }), 0, 0);
  c.translate(...MORE);
  c.save();
  c.globalAlpha = 0.5;
  for (const r of [700, 716]) form(c, hoop(...MIDDLE, r, r - 5), '#7b62c4');
  c.restore();
});
export const layCarpet = (ctx) => ctx.drawImage(carpet(), -MORE[0], -MORE[1]);
/** The ring of the table: walnut in twenty pieces between two golden edges */
export const tableTop = () => art('ring table', 2 * RING.out + 20, 2 * RING.out + 20, (c) => {
  const o = RING.out + 10;
  c.translate(o, o);
  form(c, hoop(0, 0, RING.out, RING.in), '#7d4631');
  const random = prng(430);
  for (let i = 0; i < SEATS; i++) {
    const [from, to] = [angleOf(i) - Math.PI / SEATS, angleOf(i) + Math.PI / SEATS];
    const piece = (q) => { q.arc(0, 0, RING.out - 9, from, to); q.arc(0, 0, RING.in + 7, to, from, true); q.closePath(); };
    const tone = ['#7a432f', '#88503a', '#70402f'][Math.floor(3 * random())];
    form(c, piece, tone, (q) => {
      for (let n = 0; n < 9; n++) { const r = RING.in + 12 + 12 * n + 8 * random(); q.beginPath(); q.arc(0, 0, r, from + 0.04 * random(), to - 0.04 * random()); q.strokeStyle = random() < 0.5 ? '#5a2c26' : '#a2664a'; q.globalAlpha = 0.35; q.lineWidth = 1 + 2 * random(); q.stroke(); }
      q.globalAlpha = 1;
    });
    c.save();
    c.globalAlpha = 0.6;
    const [ax, ay] = [Math.cos(from), Math.sin(from)];
    form(c, [[(RING.in + 6) * ax - ay, (RING.in + 6) * ay + ax], [(RING.out - 8) * ax - ay, (RING.out - 8) * ay + ax], [(RING.out - 8) * ax + ay, (RING.out - 8) * ay - ax], [(RING.in + 6) * ax + ay, (RING.in + 6) * ay - ax]], '#3c1a22');
    c.restore();
  }
  form(c, hoop(0, 0, RING.out, RING.in), null, sh(-430, -500, 120, 150, '#ffab66', 0.62), sh(430, 500, -60, -80, '#2a0f2e', 0.92));
  for (const [out, deep] of [[RING.out, RING.out - 10], [RING.in + 8, RING.in]]) form(c, hoop(0, 0, out, deep), P.g3, sh(-360, -420, 40, 50, P.g0, 1), sh(400, 460, 40, 50, P.g5, 0.95));
}, 1.4);
/** The shadow that the ring of the table throws on the floor. high = px between table and floor */
export function tableShadow(ctx, high = 58, a = 0.62) {
  ctx.save();
  ctx.globalAlpha *= a;
  form(ctx, hoop(MIDDLE[0] + high * AWAY[0], MIDDLE[1] + high * AWAY[1], RING.out - 4, RING.in + 4), '#0a0828');
  ctx.restore();
}
/** Broad stripes of sun through the windows, over everything but the words in the middle */
const stripes = () => soft('sun through the windows', 2700, 2100, (c) => {
  c.translate(1350, 1050);
  c.rotate(Math.atan2(AWAY[1], AWAY[0]));
  for (const [y, wide] of [[-590, 150], [-400, 150], [236, 150], [426, 150]]) {
    form(c, (q) => q.rect(-1500, y, 3000, wide), null, sh(-1200, 0, 1100, 0, '#ff9d5c', 1, 1.2));
  }
}, 9, 3);
export function sunStripes(ctx, t, a = 1) {
  if (a <= 0) return;
  const [dx, dy] = [-AWAY[1] * 5 * (t - 700), AWAY[0] * 5 * (t - 700)]; // the sun rises, the stripes wander
  ctx.save();
  for (const [op, share] of [['overlay', 0.4], ['screen', 0.17]]) {
    ctx.save();
    ctx.globalAlpha *= share * a;
    ctx.globalCompositeOperation = op;
    ctx.drawImage(stripes(), MIDDLE[0] - 1350 + dx, MIDDLE[1] - 1050 + dy, 2700, 2100);
    ctx.restore();
  }
  ctx.restore();
}
/** A warm light in the middle of the ring, for the moment when words appear on the floor */
export const pool = (ctx, a) => { if (a > 0) form(ctx, circlePts(...MIDDLE, RING.in, 80), null, orb(...MIDDLE, 320, '#5a4cc0', 0.55 * a)); };
