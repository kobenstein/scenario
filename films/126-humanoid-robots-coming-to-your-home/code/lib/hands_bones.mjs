// The skeleton under every hand of the film. All four skins (human, robot, glove, soft) hang on these bones, so they cover each other in the same pose.
//
// Hand space, a RIGHT hand with its palm to us and its fingers up: x to the thumb, y down to the wrist, z out of the palm. 1000 units = wrist to tip of the middle finger,
// origin in the middle of the palm. A left hand is the mirror image.
import { clamp, mix } from '../../../../bausatz/index.mjs';

const DEGREE = Math.PI / 180;

// ── vectors ──
export const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
export const minus = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const long = (a) => Math.hypot(...a);
export const unitOf = (a) => add([0, 0, 0], a, 1 / (long(a) || 1));
export const between = (a, b, u) => a.map((value, i) => mix(value, b[i], u));
/** v turned about a unit axis */
export function turned(v, axis, angle) {
  const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
  return add(add(add([0, 0, 0], v, cos), cross(axis, v), sin), axis, dot(axis, v) * (1 - cos));
}

// ── measures ──
export const FINGERS = ['index', 'middle', 'ring', 'little'];
/** knuckle = where the finger starts, bones = its three lengths, radii = knuckle, first bone, joint, second bone, joint, tip · lean = how the finger tilts to the middle when it curls */
export const MEASURES = {
  index: { knuckle: [150, -222, 0], bones: [211, 122, 74], radii: [54, 49, 49, 44, 43, 35], lean: -0.05, fan: 3 },
  middle: { knuckle: [48, -240, -8], bones: [236, 143, 78], radii: [55, 50, 50, 45, 44, 36], lean: 0, fan: 0 },
  ring: { knuckle: [-54, -212, -4], bones: [216, 137, 77], radii: [52, 47, 47, 42, 41, 34], lean: 0.09, fan: -3 },
  little: { knuckle: [-146, -160, 6], bones: [170, 98, 70], radii: [47, 42, 41, 37, 36, 30], lean: 0.24, fan: -8 },
};
export const THUMB = { root: [96, 168, 26], bones: [232, 164, 104], radii: [82, 72, 60, 55, 53, 42] };
export const WRIST = [0, 285, 0];

/**
 * Pose → bones in hand space. Every finger: points (4), along (3 directions), pad (3 directions out of its soft side), across (3 directions to the thumb side).
 * pose: { index | middle | ring | little: [spread, knuckle, middle joint, last joint], thumb: [out, fore, turn, knuckle, last joint], cup 0..1, lean 0..1, wrist: [bend, side] }, degrees
 */
export function bonesOf(pose) {
  const cup = pose.cup ?? 0;
  const hand = { cup };
  FINGERS.forEach((name, i) => {
    const { knuckle, bones, lean, fan } = MEASURES[name];
    const [spread, ...bends] = pose[name];
    const inward = cup * [0.12, 0, 0.42, 1][i]; // the outer side of the palm closes
    const start = add(knuckle, [[-14, 4, 10], [0, 0, 0], [10, 8, 30], [34, 26, 72]][i], cup);
    const angle = (spread + fan) * DEGREE;
    let along = unitOf([Math.sin(angle), -Math.cos(angle), inward * 0.18]);
    const sideways = unitOf([Math.cos(angle), Math.sin(angle), 0]);
    let pad = unitOf(add(cross(sideways, along).map((v) => -v), sideways, (lean + inward * 0.12) * (pose.lean ?? 1)));
    pad = unitOf(add(pad, along, -dot(pad, along)));
    const across = cross(pad, along);
    hand[name] = chain(start, along, pad, across, bones, bends);
  });
  const [out, fore, turn, ...bends] = pose.thumb.map((value) => value * DEGREE);
  const along = [Math.sin(out) * Math.cos(fore), -Math.cos(out) * Math.cos(fore), Math.sin(fore)];
  const inPlane = unitOf([-Math.cos(out), -Math.sin(out), 0]); // to the fingers
  const above = unitOf(cross(along, inPlane));
  const front = above[2] < 0 ? above.map((v) => -v) : above;
  const pad = unitOf(add(inPlane.map((v) => v * Math.cos(turn)), front, -Math.sin(turn)));
  hand.thumb = chain(add(THUMB.root, [-10 * cup, 0, 16 * cup]), along, pad, cross(pad, along), THUMB.bones, [0, ...bends.map((value) => value / DEGREE)]);
  const [bend, aside] = (pose.wrist ?? [0, 0]).map((value) => value * DEGREE);
  hand.wrist = WRIST;
  hand.arm = unitOf([Math.sin(aside), Math.cos(aside) * Math.cos(bend), Math.sin(bend)]); // from the wrist to the elbow
  return hand;
}

/** Three bones that bend one after the other towards the soft side */
function chain(start, along, pad, across, bones, bends) {
  const finger = { points: [start], along: [], pad: [], across, bends };
  bones.forEach((length, i) => {
    const angle = bends[i] * DEGREE;
    [along, pad] = [add(add([0, 0, 0], along, Math.cos(angle)), pad, Math.sin(angle)), add(add([0, 0, 0], pad, Math.cos(angle)), along, -Math.sin(angle))];
    finger.along.push(along);
    finger.pad.push(pad);
    finger.points.push(add(finger.points[i], along, length));
  });
  return finger;
}

// ── how we see it ──
/**
 * yaw: 0 = we look into the palm, 90 = at the side of the thumb, 180 = at the back, 270 (−90) = at the side of the little finger · pitch: the fingertips come towards us, 90 = they point at us
 * roll: turned clockwise in the picture, 0 = fingers up · side: 'right' | 'left' hand · lens: distance of the eye in hand lengths, the smaller the stronger the foreshortening
 */
export function eye({ yaw = 0, pitch = 0, roll = 0, side = 'right', lens = 5 } = {}) {
  const [cy, sy, cp, sp, cr, sr] = [yaw, pitch, roll].flatMap((value) => [Math.cos(value * DEGREE), Math.sin(value * DEGREE)]);
  const mirror = side === 'left' ? -1 : 1;
  /** A direction as we see it */
  const facing = ([x, y, z]) => {
    const [ax, az] = [x * cy - z * sy, x * sy + z * cy];
    const [by, bz] = [y * cp + az * sp, az * cp - y * sp];
    const mx = ax * mirror;
    return [mx * cr - by * sr, mx * sr + by * cr, bz];
  };
  /** A ball in the picture: [x, y, z, radius] */
  const ball = (point, radius = 0) => {
    const [x, y, z] = facing(point);
    const near = 1 / (1 - clamp(z, -900, 900) / (lens * 1000));
    return [x * near, y * near, z, radius * near];
  };
  /** The other way round: what we see as (x, y, z), as a direction in the hand */
  const inHand = ([x, y, z]) => {
    const [mx, by] = [x * cr + y * sr, y * cr - x * sr];
    const [ax, ay, az] = [mx * mirror, by * cp - z * sp, by * sp + z * cp];
    return [ax * cy + az * sy, ay, az * cy - ax * sy];
  };
  return { facing, ball, mirror, inHand };
}
