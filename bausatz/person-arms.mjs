// Arms as poses. A pose tells for one arm where elbow and wrist are, how wide the cuff is and where the palm lies: [x, y, rotation]. Poses blend, so arms never jump.
import { mix } from './base.mjs';

const [UPPER, FOREARM, PALM] = [150, 133.5, 24.3];

/** The pose between two poses, u 0..1 */
export const between = (from, to, u) => {
  const blend = (a, b) => (Array.isArray(b) ? b.map((value, i) => mix(a[i], value, u)) : mix(a, b, u));
  return Object.fromEntries(Object.keys(to).map((part) => [part, blend(from[part], to[part])]));
};

/** The same pose with the hand somewhere else. The elbow goes half the way with it. */
export const shifted = ({ elbow, wrist, palm, ...rest }, dx, dy) => ({
  ...rest,
  elbow: [elbow[0] + dx / 2, elbow[1] + dy / 2],
  wrist: [wrist[0] + dx, wrist[1] + dy],
  palm: [palm[0] + dx, palm[1] + dy, palm[2]],
});

/** An arm hanging from the shoulder, seen from the side. angle = how far it swings forward: in front of the body the elbow bends more than behind it. The bones keep their length. */
export function hanging(shoulder, angle) {
  const below = ([x, y], direction, length) => [x + length * Math.sin(direction), y + length * Math.cos(direction)];
  const forearm = 0.15 + 1.28 * angle + 0.45 * angle * angle;
  const elbow = below(shoulder, angle - 0.013, UPPER);
  const wrist = below(elbow, forearm, FOREARM);
  return { elbow, wrist, cuff: 31, palm: [...below(wrist, forearm, PALM), Math.PI / 2 - 0.12 - forearm] };
}
