// What the arm of a hand wears: a sleeve with a cuff, or a narrow bangle.
import { add } from './hands-bones.mjs';
import { barLight } from './hands-human.mjs';
import { flat } from './hands-light.mjs';
import { armRing } from './hands-parts.mjs';
import { hull } from './hands-shape.mjs';
import { sh } from './light.mjs';
import { form, trace } from './shapes.mjs';

/** The cloth in hand units, each as [half its width, half its depth]: the opening of the cuff, its seam (height below the opening), and how much wider it gets on 1500 units of arm */
const CUFF = { opening: [176, 134], seam: [181, 139], height: 58, widening: [60, 72] };

/**
 * A sleeve in two halves: { behind(c), before(c) }. behind = the dark inside of the cuff, before the hand is drawn. before = the cloth, it covers the arm.
 * cuff = how far below the wrist it begins, look.coat = [base, lit, shadow]
 */
export function sleeve(seen, { look, light, shade, cuff = 42 }) {
  const { bones, ball, facing } = seen;
  const [base, , dark] = look.coat;
  const way = facing(bones.arm);
  const open = way[2] < -1e-6; // the arm leads away from us, so we look into the cuff. Not < 0: an arm that lies exactly across has ±1e-17 there, and the hem would jump from picture to picture
  const elbow = Math.max(bones.reach, cuff + 200);
  const opening = armRing(seen, cuff, ...CUFF.opening);
  const outline = hull([...opening, ...armRing(seen, elbow, ...CUFF.opening.map((size, i) => size + CUFF.widening[i] * (elbow / 1500)))]);
  const cloth = (c) => {
    trace(c, outline);
    if (open) trace(c, turnedAgainst(opening, outline));
  };
  return {
    behind: (c) => {
      if (open) form(c, opening, dark);
    },
    before: (c) => {
      if (look.flat) return form(c, cloth, base);
      const [top, below] = [[0, 176], [420, 196]].map(([down, radius]) => ball(add(bones.wrist, bones.arm, cuff + down), radius));
      const seam = armRing(seen, cuff + CUFF.height, ...CUFF.seam);
      return form(c, cloth, base, ...barLight(top, below, way, light, look.coat, shade, 1, { reach: 3000 }), (q) => stitch(q, seam, flat(way), { open, dark, shade }));
    },
  };
}

/** The seam round the cuff, only the half that we see: a fine line with its soft shadow. [dx, dy] = the way of the arm in the picture */
function stitch(c, ring, [dx, dy], { open, dark, shade }) {
  const along = ([x, y]) => x * dx + y * dy;
  const [first, last] = [Math.min(...ring.map(along)), Math.max(...ring.map(along))];
  const onEdge = last - first < 1; // seen exactly from the side the ring is a line, and we see all of it
  const near = ring.filter((p) => onEdge || (open ? 1 : -1) * (along(p) - (first + last) / 2) >= -0.5);
  if (near.length < 3) return;
  const line = near.sort((p, r) => (p[0] - r[0]) * -dy + (p[1] - r[1]) * dx);
  c.save();
  c.globalAlpha *= 0.55 * shade;
  form(c, [...line, ...line.map(([x, y]) => [x + dx * 7, y + dy * 7]).reverse()], dark);
  c.restore();
}

/** The same ring, but running against the outline, so that it is a hole in it */
function turnedAgainst(ring, outline) {
  const area = (points) => points.reduce((sum, [x, y], i) => {
    const [nx, ny] = points[(i + 1) % points.length];
    return sum + x * ny - nx * y;
  }, 0);
  return Math.sign(area(ring)) === Math.sign(area(outline)) ? [...ring].reverse() : ring;
}

/** A narrow bangle that hangs loosely round the wrist, in two halves like the sleeve. metal = [base, lit, shadow] */
export function bangle(seen, { metal, light, down = 26, thick = 11 }) {
  const [base, lit, dark] = metal;
  const ringAt = (lift, wide) => armRing(seen, down + lift, 160 + wide, 112 + wide, 22, 64);
  const band = [ringAt(-thick, 0), ringAt(thick, 4)];
  const middle = ringAt(0, 0);
  const centre = middle.reduce((sum, p) => sum + p[2], 0) / middle.length;
  const half = (nearSide) => (c) => {
    const start = middle.findIndex((p, i) => (p[2] >= centre) === nearSide && (middle.at(i - 1)[2] >= centre) !== nearSide);
    const run = middle.map((_, i) => (start + i) % middle.length).filter((i) => (middle[i][2] >= centre) === nearSide);
    if (run.length < 2) return;
    const outline = [...run.map((i) => band[0][i]), ...run.reverse().map((i) => band[1][i])];
    const xs = outline.map((p) => p[0]);
    const [left, right] = [Math.min(...xs), Math.max(...xs)];
    form(c, outline, nearSide ? base : dark, nearSide && sh(left, 0, left + 90, 0, dark, 0.8), nearSide && sh(right - 30, 0, right - 120, 0, lit, light.bright));
  };
  return { behind: half(false), before: half(true) };
}
