// His hands in the size of the figure, about 110 units long: a padded palm, four fingers with two pads each, a thumb, thin dark joints.
// Hands that fill the picture: hands.mjs.
import { form, mixHex, trace } from '../../../../bausatz/index.mjs';
import { boxOf, LEFT, lit, RIGHT, side } from './robot_skin.mjs';
import { add, mix3, norm, outlineOf, RAD } from './robot_solid.mjs';

/**
 * Shapes of a hand. fingers: [spread, first bend, second bend] in degrees from the index to the little finger · thumb: [out, across the palm, bend]
 * reach = the spot of the hand that goes where the arm is sent, seen from the wrist: [along the fingers, out of the palm, to the thumb]
 */
export const SHAPE = {
  rest: { fingers: [[3, 20, 30], [0, 26, 34], [-3, 32, 38], [-6, 38, 42]], thumb: [30, 26, 14], reach: [56, 8, 0] },
  flat: { fingers: [[2, 2, 3], [0, 1, 3], [-2, 2, 3], [-5, 3, 4]], thumb: [42, 4, 4], reach: [56, 14, 0] },
  open: { fingers: [[13, 4, 8], [3, 2, 6], [-8, 4, 8], [-20, 8, 10]], thumb: [62, 14, 6], reach: [56, 8, 0] },
  fist: { fingers: [[0, 84, 96], [0, 86, 98], [0, 88, 98], [0, 90, 98]], thumb: [18, 66, 74], reach: [60, 18, 0] },
  grip: { fingers: [[2, 66, 82], [0, 68, 84], [-2, 70, 86], [-4, 74, 88]], thumb: [22, 66, 64], reach: [62, 22, 0] },
  point: { fingers: [[2, 3, 5], [0, 78, 92], [-2, 82, 94], [-4, 86, 96]], thumb: [16, 58, 60], reach: [118, 4, 22] },
  pinch: { fingers: [[4, 46, 40], [0, 40, 38], [-4, 34, 34], [-8, 28, 30]], thumb: [30, 48, 18], reach: [92, 36, 20] },
};
export const mixShape = (a, b, share) => ({
  fingers: a.fingers.map((finger, i) => mix3(finger, b.fingers[i], share)),
  thumb: mix3(a.thumb, b.thumb, share),
  reach: mix3(a.reach, b.reach, share),
});

const HEEL = 7; // the palm starts a little below the wrist, there the rubber shows
const FINGERS = [ // knuckle: along, to the thumb · lengths of the two pads · radius
  { knuckle: [53, 23.5], pads: [27, 21], fat: 9.4 },
  { knuckle: [56, 8], pads: [30, 23.5], fat: 9.6 },
  { knuckle: [54, -8.5], pads: [28, 22.5], fat: 9.4 },
  { knuckle: [48, -23.5], pads: [22.5, 18], fat: 8.5 },
];
const PALM = [[6, 0, 14.5, 14.5], [6, 0, -14.5, 14.5], [27, 1, 21, 15.5], [27, 1, -20, 15.5], [47, 0, 22, 12.5], [47, 0, -22, 12.5]]; // balls: along, out, to the thumb, radius
const THUMB = { root: [14.5, 5.5, 23.5], pads: [30, 21], radii: [11.8, 10.5, 9] };

/** Points and pads of one hand in space. at(along, out of the palm, to the thumb) → point */
function bonesOf({ wrist, along, palm, thumb, shape, size = 1 }) {
  const at = (f, n, s) => add(add(add(wrist, along, size * (f + HEEL)), palm, size * n), thumb, size * s);
  const way = (f, n, s) => norm(add(add(along.map((value) => value * f), palm, n), thumb, s));
  const pads = shape.fingers.flatMap(([spread, first, second], i) => {
    const { knuckle, pads: [one, two], fat } = FINGERS[i];
    const ahead = (bend) => way(Math.cos(bend * RAD) * Math.cos(spread * RAD), Math.sin(bend * RAD), Math.sin(spread * RAD) * Math.cos(bend * RAD));
    const start = at(knuckle[0], 1, knuckle[1]);
    const joint = add(start, ahead(first), size * one);
    return [{ from: start, to: joint, radii: [fat, fat] }, { from: joint, to: add(joint, ahead(first + second), size * two), radii: [0.98 * fat, 0.86 * fat], tip: true }];
  });
  const [out, over, bend] = shape.thumb.map((value) => value * RAD);
  const first = way(Math.cos(out) * Math.cos(over), Math.sin(over), Math.sin(out) * Math.cos(over));
  const second = norm(add(first.map((value) => value * Math.cos(bend)), way(0.85, 0.05, -0.5), Math.sin(bend)));
  const root = at(...THUMB.root);
  const joint = add(root, first, size * THUMB.pads[0]);
  const [a, b, c] = THUMB.radii;
  return { at, pads: [{ from: root, to: joint, radii: [a, b] }, { from: joint, to: add(joint, second, size * THUMB.pads[1]), radii: [b, c], tip: true }, ...pads] };
}

/** Points of a hand in space: fingertips from the thumb on, the middle of the palm, the grip */
export function handPoints(arm) {
  const { at, pads } = bonesOf(arm);
  return { tips: pads.filter(({ tip }) => tip).map(({ to }) => to), palm: at(28, 12, 0), grip: at(arm.shape.reach[0] - HEEL, arm.shape.reach[1], 0) };
}

/** Its outlines in the picture from back to front, those behind the thing that the hand holds and those in front of it */
export function handLines(arm, see) {
  const { size = 1 } = arm;
  const { at, pads } = bonesOf(arm);
  const { grip } = handPoints(arm);
  const parts = [
    { near: at(28, 0, 0)[2], line: outlineOf(see, PALM.map(([f, n, s, radius]) => [at(f, n, s), size * radius])) },
    // the first pad of a finger always closes round the thing
    ...pads.map(({ from, to, radii, tip }) => ({ near: mix3(from, to, 0.55)[2] + (tip ? 0 : 8), line: outlineOf(see, [[from, size * radii[0]], [to, size * radii[1]]]) })),
  ].sort((a, b) => a.near - b.near);
  const lines = (list) => list.map(({ line }) => line);
  if (!arm.holds) return { behind: [], before: lines(parts) };
  return { behind: lines(parts.filter(({ near }) => near <= grip[2])), before: lines(parts.filter(({ near }) => near > grip[2])) };
}

/** The thing in his hand, drawn by the caller: origin in the grip, y runs along the handle, −y comes out at the thumb. more = what the caller should know */
export function drawHeld(c, arm, see, more) {
  if (!arm.holds) return;
  const { grip } = handPoints(arm);
  const [from, to] = [see(grip), see(add(grip, arm.thumb, 50))];
  c.save();
  c.translate(from[0], from[1]);
  c.rotate(Math.atan2(to[1] - from[1], to[0] - from[0]) + Math.PI / 2);
  c.scale(from[2], from[2]);
  arm.holds(c, { length: Math.hypot(to[0] - from[0], to[1] - from[1]) / 50 / from[2], ...more });
  c.restore();
}

/** Pads one over the other in one colour, with a thin dark joint where one lies on another. Round the whole there is no outline. each(c, line, i) = shading of one pad, before the next one covers it */
export function layPads(c, lines, colour, joint, width, each = null) {
  c.save();
  c.lineWidth = 2 * width;
  c.strokeStyle = joint;
  c.fillStyle = colour;
  lines.forEach((line, i) => {
    if (i) {
      c.save();
      c.beginPath();
      for (const below of lines.slice(0, i)) trace(c, below);
      c.clip();
      c.beginPath();
      trace(c, line);
      c.stroke();
      c.restore();
    }
    c.beginPath();
    trace(c, line);
    c.fill();
    each?.(c, line, i);
  });
  c.restore();
}

/** Pads that belong together, lit as one */
export function drawPads(c, lines, tone, far) {
  if (!lines.length) return;
  const base = mixHex(tone.base, tone.dark, Math.round(far * 8) / 8);
  const all = lines.flat();
  const { x, y, wide, high } = boxOf(all);
  const [dx, dy] = tone.l < tone.r ? [-0.8, 0.6] : [0.8, 0.6];
  const steps = [side(all, [dx, dy], 66, tone.dark, Math.min(1, 1.6 * tone.shade)), side(all, LEFT, 22, tone.light, tone.l), side(all, RIGHT, 22, tone.light, tone.r, tone.r > 0.4 ? 1 : 0)];
  const round = tone.close ? (q, line, i) => { // from near by every pad is a body of its own
    if (i) lit(q, line, null, side(line, [dx, dy], 24, tone.dark, 0.9), side(line, [-dx, -dy], 9, tone.light, 0.5));
  } : null;
  layPads(c, lines, base, round ? mixHex(tone.joint, base, 0.35) : tone.joint, round ? 1.2 : 1.8, round);
  form(c, (q) => lines.forEach((line) => trace(q, line)), null, (q) => {
    for (const { plain, grain } of steps) {
      q.fillStyle = plain(q);
      q.fillRect(x - wide - 4, y - high - 4, 2 * wide + 8, 2 * high + 8);
      grain?.(q);
    }
  });
}
