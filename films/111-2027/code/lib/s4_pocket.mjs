// 4.45 to 4.47 · The letters (s4_letters.mjs), and then: go ahead and laugh, but hold them to it. Your yellow arm pulls a NO out of the row, folds it with one jerk and puts it into the pocket of your coat. Only the NO looks out.
// Drawn in px of the letter: [0, 0] = its upper left corner while it stands in the row. The coat has units of the same size, there [0, 0] = its left edge at the height of the pocket's opening.
import { mixPose, POSE, turnTo } from '../../../../bausatz/hands.mjs';
import { art, clamp, form, glide, limb, lin, mix, plate, rgba, s2, scaled, sh } from '../../../../bausatz/index.mjs';
import { CAST } from './people.mjs';
import { fullArm } from './s3_teile.mjs';
import { LETTER, letterLight, letterPicture, lettersCamera, lettersPicture, lettersPlan, shadowOfNext } from './s4_letters.mjs';

const { PI } = Math;
const HEM = 760; // so high lies the opening of the pocket
const FOLD = 800; // here the letter is folded, under the NO
const DEEP = 150; // so deep it sits in the pocket
export const GRIP = [975, 128]; // here you hold it
const STANDS = 1250; // the left edge of your coat at the end
const INSIDE = 430; // from there to the left edge of the letter in the pocket

export function pocketPlan(s) {
  const p = lettersPlan(s);
  return { ...p, comes: p.taken - 0.6, pulls: p.taken + 0.04 };
}
/** The letters, then up and to the right with your hand, until the pocket stands in the middle */
export function pocketCamera(t, p) {
  if (t <= p.comes) return lettersCamera(t, p);
  const old = lettersCamera(p.comes, p);
  const middle = STANDS + INSIDE + LETTER.w / 2;
  const [cx, cy, size] = glide(t, [
    [p.comes, [(960 - old.x) / old.z, (540 - old.y) / old.z, Math.log(old.z)]],
    [p.taken + 0.16, [1010, 570, Math.log(0.7)]],
    [p.pulls + 0.6, [1080, 530, Math.log(0.7)]],
    [p.hold + 0.44, [middle, 668, Math.log(0.72)]],
    [p.end + 0.3, [middle, 682, Math.log(0.77)]],
  ]);
  const z = Math.exp(size);
  return { x: 960 - z * cx, y: 540 - z * cy, z };
}
/** The left edge of your coat: you step up, and while the letter comes over to you, you turn towards it */
export const coatAt = (t, p) => glide(t, [[p.comes - 0.06, 2620], [p.taken + 0.12, 1690], [p.pulls + 0.5, 1650], [p.hold + 0.4, STANDS]]) + 5 * Math.sin(1.9 * (t - p.hold));
/** Where the letter is while you hold it: its corner, its turn round your fingers, and how far it is folded, 0..1 */
export function heldAt(t, p) {
  const x = glide(t, [[p.pulls + 0.5, 0], [p.hold + 0.36, STANDS + INSIDE]]);
  const y = glide(t, [[p.pulls, 0], [p.pulls + 0.3, -170], [p.pulls + 0.62, -120], [p.hold - 0.16, -190], [p.hold + 0.4, -130], [p.them + 0.42, HEM - FOLD + DEEP]]);
  const turn = glide(t, [[p.pulls, 0], [p.pulls + 0.22, 0.02], [p.pulls + 0.52, -0.03], [p.hold - 0.24, 0.1], [p.hold + 0.26, -0.075], [p.them + 0.1, -0.02], [p.them + 0.5, -0.035]]);
  return { x: x + 5 * Math.sin(1.9 * (t - p.hold)) * lin(p.hold, p.hold + 0.4, t), y, turn, fold: s2(lin(p.pulls + 0.2, p.pulls + 0.62, t)) };
}

// ── the coat ──
const [YELLOW, DEEP_YELLOW, SHADE, DARK] = ['#f0b02c', '#d18f1f', '#9a5d17', '#6d3b12'];
export const COAT = { x: -200, y: -1300, w: 3000, h: 2700, hem: 1290 };
const body = (c) => { c.moveTo(60, -1300); c.bezierCurveTo(0, -860, 16, -300, 0, 0); c.bezierCurveTo(-14, 420, -60, 860, -116, COAT.hem - 24); c.quadraticCurveTo(1300, COAT.hem + 70, 2790, COAT.hem - 10); c.lineTo(2790, -1300); c.closePath(); };
const stitches = (c, points, color = rgba(DARK, 0.7)) => { // a dashed seam
  c.save();
  c.setLineDash([26, 15]);
  c.lineWidth = 6;
  c.lineCap = 'round';
  c.strokeStyle = color;
  c.beginPath();
  for (const [i, [x, y]] of points.entries()) (i ? c.lineTo : c.moveTo).call(c, x, y);
  c.stroke();
  c.restore();
};
/** A fold of the cloth: hard on its left side, to the right it runs out in grain. All in units of the coat */
const pleat = (c, [x0, y0], [x1, y1], bend, wide, a, color = SHADE) => {
  const [mx, my] = [(x0 + x1) / 2 + bend, (y0 + y1) / 2];
  const left = Math.min(x0, x1, mx);
  form(c, (q) => { q.moveTo(x0, y0); q.quadraticCurveTo(mx + bend, my, x1, y1); q.quadraticCurveTo(mx + bend + 1.5 * wide, my, x0, y0); q.closePath(); }, null, sh(left - 20, 0, left + wide + Math.abs(bend) + 60, 0, color, a));
};
const POCKET = [350, 1490, 1060]; // its left and right edge and its depth
/** How deep the opening sags in the middle */
const SAG = 40;
const coatPicture = () => art('coat with a pocket', COAT.w, COAT.h, (c) => {
  c.translate(-COAT.x, -COAT.y);
  c.save();
  c.beginPath();
  body(c);
  c.clip();
  c.drawImage(plate(COAT.w / 2, COAT.h / 2, (x, y) => clamp(0.1 + 0.62 * ((2 * x) / COAT.w) ** 1.15 + 0.12 * ((2 * y) / COAT.h) + 0.055 * Math.sin(x / 92 + y / 420) + 0.035 * Math.sin(x / 41 - y / 610)), [[0, '#ffdd72'], [0.24, '#f7bd3a'], [0.5, '#e6a226'], [0.76, '#b9741a'], [1, '#7c4613']], { grain: 0.22, seed: 447 }), COAT.x, COAT.y, COAT.w, COAT.h);
  pleat(c, [210, -1300], [120, 1300], -40, 150, 0.6);
  pleat(c, [760, -1300], [640, -40], 30, 190, 0.5);
  pleat(c, [1330, -1300], [1240, -40], -30, 170, 0.5);
  pleat(c, [2120, -1300], [2020, 1300], 60, 260, 0.75, DARK);
  pleat(c, [2560, -1300], [2590, 1300], -40, 220, 0.8, DARK);
  form(c, (q) => { q.moveTo(60, -1300); q.bezierCurveTo(0, -860, 16, -300, 0, 0); q.bezierCurveTo(-14, 420, -60, 860, -116, 1300); q.lineTo(-60, 1300); q.bezierCurveTo(0, 860, 40, 420, 46, 0); q.bezierCurveTo(58, -300, 46, -860, 110, -1300); q.closePath(); }, null, sh(-120, 0, 90, 0, '#fff0b4', 0.95)); // the lamp on its left edge
  // the edge of the front with its two seams and its buttons
  form(c, (q) => q.rect(1880, -1300, 130, 2700), null, sh(1874, 0, 1995, 0, DARK, 0.7));
  form(c, (q) => q.rect(1640, -1300, 240, 2700), '#eaa829', sh(1620, 0, 1760, 0, '#ffe08a', 0.85), sh(1900, 0, 1740, 0, SHADE, 0.7));
  form(c, (q) => q.rect(1632, -1300, 9, 2700), rgba(DARK, 0.75));
  for (const x of [1672, 1850]) stitches(c, [[x, -1300], [x, 1300]]);
  for (const y of [-1040, -430, 180, 790]) button(c, 1762, y);
  // the hem of the coat
  form(c, (q) => { q.moveTo(-130, 1180); q.quadraticCurveTo(1300, 1262, 2800, 1184); q.lineTo(2800, 1400); q.lineTo(-130, 1400); q.closePath(); }, null, sh(0, 1420, 0, 1210, DARK, 0.75));
  stitches(c, Array.from({ length: 31 }, (_, i) => [-120 + 97 * i, 1172 + 82 * Math.sin((PI * i) / 30) ** 0.8 * 0.55]));
  // what lies in the dark of the pocket: its shadow on the coat, and the opening
  const [l, r, deep] = POCKET;
  form(c, (q) => q.roundRect(l + 30, 20, r - l + 30, deep + 34, [0, 0, 170, 190]), null, sh(r - 60, 0, r + 110, 0, DARK, 0.85), sh(0, deep - 90, 0, deep + 90, DARK, 0.7));
  form(c, (q) => { q.moveTo(l + 10, -8); q.quadraticCurveTo((l + r) / 2, -58, r - 10, -8); q.quadraticCurveTo((l + r) / 2, 3 * SAG, l + 10, -8); q.closePath(); }, '#54290f', sh(0, -50, 0, 30, '#2b1208', 0.8));
  c.restore();
}, 0.72);
function button(c, x, y) {
  form(c, (q) => q.ellipse(x + 16, y + 20, 82, 82, 0, 0, 7), rgba(DARK, 0.65));
  form(c, (q) => q.ellipse(x, y, 80, 80, 0, 0, 7), '#7b3d20', sh(x - 90, y - 90, x + 20, y + 20, '#f0a765', 0.9), sh(x + 90, y + 90, x - 10, y - 10, '#3a1610', 0.9));
  form(c, (q) => { q.ellipse(x, y, 58, 58, 0, 0, 7); }, '#6a3119', sh(x + 66, y + 66, x - 30, y - 30, '#d98a50', 0.6), sh(x - 66, y - 66, x + 6, y + 6, '#35130d', 0.8));
  for (const [a, b] of [[-17, -17], [17, -17], [-17, 17], [17, 17]]) form(c, (q) => q.ellipse(x + a, y + b, 8.5, 8.5, 0, 0, 7), '#230c0c');
}
/** The front of the pocket: it lies over everything that is in it */
const pocketFront = () => art('front of the pocket', 1240, 1140, (c) => {
  const [l, r, deep] = POCKET;
  c.translate(50 - l, 40);
  const edge = (q, y) => { q.moveTo(l, y - 6); q.quadraticCurveTo((l + r) / 2, y + 2 * SAG, r, y - 6); };
  c.save();
  c.beginPath();
  edge(c, 0);
  c.lineTo(r, deep - 170);
  c.quadraticCurveTo(r, deep, r - 170, deep);
  c.lineTo(l + 150, deep);
  c.quadraticCurveTo(l, deep, l, deep - 150);
  c.closePath();
  c.clip();
  c.drawImage(plate(620, 580, (x, y) => clamp(0.12 + 0.62 * (x / 620) + 0.2 * (y / 580) + 0.05 * Math.sin(x / 60 + y / 170)), [[0, '#ffe07c'], [0.3, '#f6bd3b'], [0.6, '#dd9a24'], [1, '#a4631a']], { grain: 0.22, seed: 448 }), l - 20, -40, 1240, 1160);
  pleat(c, [l + 90, 70], [l + 330, deep], 60, 200, 0.4);
  pleat(c, [r - 70, 70], [r - 330, deep], -60, 170, 0.5);
  // the hem of the opening
  const band = (q, from, to) => { q.moveTo(l, from - 6); q.quadraticCurveTo((l + r) / 2, from + 2 * SAG, r, from - 6); q.lineTo(r, to - 6); q.quadraticCurveTo((l + r) / 2, to + 2 * SAG, l, to - 6); q.closePath(); };
  form(c, (q) => band(q, 118, 160), null, sh(0, 118, 0, 200, DARK, 0.5));
  form(c, (q) => band(q, 0, 122), '#f7c144', sh(l - 40, 0, l + 420, 0, '#fff0b4', 0.8), sh(r + 60, 0, r - 520, 0, SHADE, 0.7));
  form(c, (q) => band(q, 0, 9), '#fff0b4');
  const seam = (y) => Array.from({ length: 25 }, (_, i) => { const u = i / 24; return [mix(l + 26, r - 26, u), y - 6 + 4 * (SAG + 3) * u * (1 - u)]; });
  stitches(c, seam(92));
  stitches(c, [[l + 28, 128], [l + 28, deep - 150], [l + 70, deep - 60], [l + 150, deep - 30], [r - 170, deep - 30], [r - 70, deep - 70], [r - 28, deep - 170], [r - 28, 128]]);
  for (const x of [l + 34, r - 34]) form(c, (q) => q.roundRect(x - 15, 16, 30, 66, 8), DEEP_YELLOW, sh(x - 20, 0, x + 6, 0, '#ffe9a0', 0.8), sh(x + 20, 0, x, 0, DARK, 0.7));
  c.restore();
}, 0.8);
/** Your coat, its left edge at x (px of the letter) */
export const coatBody = (c, x) => c.drawImage(coatPicture(), x + COAT.x, HEM + COAT.y, COAT.w, COAT.h);
export const coatPocket = (c, x) => c.drawImage(pocketFront(), x + POCKET[0] - 50, HEM - 40, 1240, 1140);

// ── the letter in your hand ──
/** Where a point of the letter is while you hold it, in px of the row */
export const putHeld = ({ x, y, turn }) => {
  const [cos, sin] = [Math.cos(turn), Math.sin(turn)];
  return ([u, v]) => { const [a, b] = [u - GRIP[0], v - GRIP[1]]; return [x + GRIP[0] + a * cos - b * sin, y + GRIP[1] + a * sin + b * cos]; };
};
/** The letter in the light of the lamp, with the crease that the fold leaves in it */
const creased = () => art('letter with a crease', LETTER.w, LETTER.h, (c) => {
  c.drawImage(letterPicture(), 0, 0);
  letterLight(c);
  form(c, (q) => q.rect(0, FOLD - 34, LETTER.w, 34), null, sh(0, FOLD + 2, 0, FOLD - 34, '#8a5648', 0.55));
  form(c, (q) => q.rect(0, FOLD, LETTER.w, 54), null, sh(0, FOLD - 2, 0, FOLD + 54, '#fffdf0', 0.85));
}, 1);
/** Draws the letter line by line on any surface. at([u, v]) → where a point of it lies while it is flat, fold 0..1 = how far its lower part has swung back behind it round the crease, step = how many px of it make one line */
export function letterAt(c, at, fold = 0, step = 5) {
  const [w, h] = [LETTER.w, LETTER.h];
  const picture = creased();
  const [cos, sin] = [Math.cos(PI * fold), Math.sin(PI * fold)];
  const last = fold >= 0.5 ? FOLD : h;
  const bent = (u, v) => {
    if (v <= FOLD || fold <= 0) return at([u, v]);
    const r = v - FOLD;
    const size = 2600 / (2600 + r * sin); // the further away, the smaller
    return at([w / 2 + (u - w / 2) * size, FOLD + r * cos * size]);
  };
  if (fold >= 0.5) form(c, [[8, 2 * FOLD - h], [w + 8, 2 * FOLD - h], [w + 8, FOLD], [8, FOLD]].map(at).map(([x, y]) => [x, y]), '#c9a97f'); // the part behind looks out a little on the right
  const row = (v) => [bent(0, v), bent(w, v)];
  let above = row(0);
  c.save();
  c.beginPath(); // clean edges, the lines themselves go 3 px further on both sides
  for (const [x, y] of [bent(0, 0), bent(w, 0), bent(w, Math.min(last, FOLD)), bent(w, last), bent(0, last), bent(0, Math.min(last, FOLD))]) c.lineTo(x, y);
  c.closePath();
  c.clip();
  for (let v = 0; v < last; v += step) {
    const high = Math.min(step, last - v);
    const below = row(v + high);
    const [[ax, ay], [bx, by]] = above;
    const [dx, dy] = [(below[0][0] - ax) / high, (below[0][1] - ay) / high];
    c.save();
    c.transform((bx - ax) / w, (by - ay) / w, dx, dy, ax, ay);
    c.drawImage(picture, 0, v, w, high, -3, 0, w + 6, high + 0.9 / Math.max(0.15, Math.hypot(dx, dy)));
    c.restore();
    above = below;
  }
  c.restore();
  if (fold > 0 && fold < 0.5) form(c, [bent(0, FOLD), bent(w, FOLD), bent(w, h), bent(0, h)].map(([x, y]) => [x, y]), rgba('#5a2f48', 0.62 * sin));
}

// ── your arm ──
/** How your hand holds the letter by its edge: we see its back, the fingers point to the left */
export const HOLDS = { up: [-0.95, 0.22, 0.1], palm: [-0.1, 0.2, -0.97] };
/** From GRIP to the middle of the palm, from there to the elbow and from there to the shoulder, and the sizes of the arm, all in px of the letter */
export const ARM = { palm: [214, 26], elbow: [900, -330], shoulder: [500, -1500], size: 800, wide: [330, 300, 212], light: { sun: [-0.6, -0.8], shine: 0.8, shade: 0.75 } };
/** What lies on the coat as a shadow: the letter in your hand and your arm. held = null: no letter · palm = the middle of your palm */
export function coatShadows(c, x, held, palm) {
  c.save();
  c.translate(x, HEM);
  c.beginPath();
  body(c);
  c.clip();
  c.translate(-x, -HEM);
  if (held) {
    const put = putHeld(held);
    const low = held.fold < 0.5 ? mix(LETTER.h, FOLD, 2 * held.fold) : FOLD;
    form(c, [[40, 46], [LETTER.w + 40, 46], [LETTER.w + 40, low + 46], [40, low + 46]].map(put), rgba(DARK, 0.5));
  }
  const elbow = [palm[0] + ARM.elbow[0], palm[1] + ARM.elbow[1]];
  form(c, limb([[elbow[0] + 60, elbow[1] + 150], [palm[0] + 250, palm[1] + 130], [palm[0] - 60, palm[1] + 110]], [290, 215, 150]), rgba(DARK, 0.5));
  c.restore();
}
export function letters(ctx, t, s) {
  const p = pocketPlan(s);
  const camera = pocketCamera(t, p);
  const held = heldAt(t, p);
  const taken = t > p.taken;
  const high = mix(LETTER.h, FOLD, s2(lin(0, 0.5, held.fold)));
  lettersPicture(ctx, t, p, camera, { onFront: taken && held.x < 700 ? (c, front) => shadowOfNext(c, { x: held.x, y: held.y, s: 1 }, front, 1 - lin(0, 500, held.x), high) : null });
  if (t < p.comes - 0.16) return;
  const [x, put] = [coatAt(t, p), putHeld(held)];
  const comes = 1 - s2(lin(p.comes - 0.16, p.taken - 0.04, t));
  const grip = put([GRIP[0] + ARM.palm[0], GRIP[1] + ARM.palm[1]]);
  const palm = [grip[0] + 1600 * comes, grip[1] - 130 * comes]; // it comes in from outside of the picture
  scaled(ctx, camera.x, camera.y, camera.z, (c) => {
    coatBody(c, x);
    coatShadows(c, x, taken ? held : null, palm);
    if (taken && held.fold <= 0) {
      c.save();
      c.translate(...put([0, 0]));
      c.rotate(held.turn);
      c.drawImage(letterPicture(), 0, 0);
      letterLight(c);
      c.restore();
    } else if (taken) letterAt(c, put, held.fold);
    coatPocket(c, x);
    const elbow = [palm[0] + ARM.elbow[0], palm[1] + ARM.elbow[1]];
    fullArm(c, CAST.you, [elbow[0] + ARM.shoulder[0], elbow[1] + ARM.shoulder[1]], palm, { side: 'left', ...turnTo(HOLDS.up, HOLDS.palm, 'left'), pose: mixPose(POSE.reach, POSE.pinch3, s2(lin(p.taken - 0.2, p.taken, t))) }, { size: ARM.size, elbow, wide: ARM.wide, ...ARM.light });
  });
}
