// What the arm of a hand wears: a sleeve with a cuff, or a narrow bangle.
import { form, mix, sh, trace } from '../../../../bausatz/index.mjs';
import { add } from './hands_bones.mjs';
import { fall, flat } from './hands_light.mjs';
import { barLight } from './hands_human.mjs';
import { armRing } from './hands_parts.mjs';
import { hull } from './hands_shape.mjs';

const HEM = 58; // height of the cuff
/**
 * A sleeve in two halves: { behind(c), before(c) }. behind = the dark inside of the cuff, before the hand is drawn. before = the cloth, it covers the arm.
 * cuff = how far below the wrist it begins, look.coat = [base, lit, shadow]
 */
export function sleeve(seen, { look, light, shade, cuff = 42 }) {
  const [base, , dark] = look.coat;
  const { bones, ball, facing } = seen;
  const rim = armRing(seen, cuff, 176, 134);
  const far = Math.max(bones.reach, cuff + 200);
  const wide = mix(0, 1, far / 1500);
  const end = armRing(seen, far, 176 + 60 * wide, 134 + 72 * wide);
  const seam = armRing(seen, cuff + HEM, 181, 139);
  const way = facing(bones.arm);
  const open = way[2] < 0; // the arm leads away from us, so we look into the cuff
  const line = hull([...rim, ...end]);
  const [a, b] = [ball(add(bones.wrist, bones.arm, cuff), 176), ball(add(bones.wrist, bones.arm, cuff + 420), 196)];
  return {
    behind: (c) => {
      if (open) form(c, rim, dark);
    },
    before: (c) => {
      const cloth = (q) => {
        trace(q, line);
        if (open) trace(q, turnedAgainst(rim, line));
      };
      if (look.flat) {
        form(c, cloth, base);
        return;
      }
      const [dx, dy] = flat(way);
      form(c, cloth, base, ...barLight(a, b, way, light, look.coat, shade, 1, { reach: 3000 }), (q) => { // the seam of the cuff: a fine line and its soft shadow below
        const [near, far] = [seam.reduce((m, p) => Math.max(m, p[0] * dx + p[1] * dy), -1e4), seam.reduce((m, p) => Math.min(m, p[0] * dx + p[1] * dy), 1e4)];
        const front = seam.filter((p, i) => (open ? 1 : -1) * (p[0] * dx + p[1] * dy - (near + far) / 2) >= -0.5 || Math.abs(near - far) < 1).sort((p, r) => (p[0] - r[0]) * -dy + (p[1] - r[1]) * dx);
        if (front.length < 3) return;
        const lower = front.map(([x, y]) => [x + dx * 7, y + dy * 7]).reverse();
        q.save();
        q.globalAlpha *= 0.55 * shade;
        form(q, [...front, ...lower], dark);
        q.restore();
      });
    },
  };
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
