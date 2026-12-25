// Where every part of him is. The options of giant() go in, a skeleton in space comes out: hips over the standing leg, feet that stay where they stand, arms on ball joints.
import { clamp, lin, mix, s2 } from '../../../../bausatz/index.mjs';
import { mixShape, SHAPE } from './robot_hand.mjs';
import { across, add, cross, dot, lens, mix3, norm, place, RAD, reach, swing3 } from './robot_solid.mjs';

/**
 * The measures of a body, feet at y = 0. This is his, the pilot has her own in robot_pilot.mjs and then does everything he can do.
 * neck = where the head turns, head = from there to its middle · roll = the ball of the foot and the heel, on which it rolls, seen from the ankle · lap = thickness of the thigh under a hand
 * step = half a stride, lift = how high a foot goes, weight = how much the walk goes through the body, swing = of the arms · hang = [out, down, front] of an idle hand seen from the shoulder · hand = size of the hands
 */
export const GIANT = {
  hip: [80, -402, 0], waist: -452, shoulder: [218, -734, 0], neck: -826, head: [0, -80, 14],
  thigh: 170, shin: 168, upper: 180, forearm: 166, ankle: 72, stance: 92, roll: [84, -56], lap: 74, behind: 158,
  step: 96, lift: 30, weight: 1, swing: 0.46, hang: [30, 350, 24], hand: 1, knees: [0, -220, 262],
};
export const { waist: WAIST, shoulder: SHOULDER } = GIANT;
const KNEELING = 1.3; // radians his heels are up when he is on his knees

/** One walk cycle (two steps) covers this share of his height: ph = distance / (GIANT_STRIDE * h), then his feet stay where they touch the ground */
export const GIANT_STRIDE = 0.32;
/** A foot at `phase` 0..1 of the walk: [forward, height, heel up in radians]. 60 % on the ground, 40 % in the air, low and careful. */
function step(phase, { step: far, lift }) {
  if (phase < 0.6) {
    const u = phase / 0.6;
    return [mix(far, -far, u), 0, u < 0.2 ? -0.2 * (1 - s2(u / 0.2)) : 0.5 * lin(0.74, 1, u) ** 1.7];
  }
  const u = (phase - 0.6) / 0.4;
  return [mix(-far, far, s2(u)), lift * Math.sin(Math.PI * u) ** 1.2, mix(0.5, -0.2, s2(clamp(u * 1.35)))];
}

// What his arms do when nobody asks them for anything: they hang, lie on his thighs, or carry him
const REST = { hang: true, fingers: [0.06, 1, 0.12], loose: 0.5, palm: [-0.62, 0, -0.78], elbow: [0.7, 0.1, -0.75], hand: 'rest' };
const LAP = { lap: 0.76, fingers: [-0.3, 0.25, 1], palm: [0, 1, -0.1], elbow: [1, 0.35, -0.5], hand: 'rest' };
const FLOOR = { floor: [172, 34], fingers: [-0.15, 0, 1], palm: [0, 1, 0], elbow: [0.6, -0.2, -1], hand: 'flat' };

/** The skeleton for one set of options, see giant(): see (space → picture) and the places body, pelvis, torso, head, legs and arms */
export function skeleton({
  t = 0, yaw = 0, lean = 0, bow = 0, crouch = 0, sit = 0, seat = 175, fours = 0, ph = 0, amp = 0, tip = 0, wide = 0, sway = 0,
  turn = 0, nod = 0, tilt = 0, left = null, right = null, feet: holds = null, eye = 430, far = 3400, pitch = 0,
} = {}, build = GIANT) {
  const { hip: HIP, thigh, shin, ankle: high, stance, weight } = build;
  const see = lens({ eye, far, pitch });
  const cycle = 2 * Math.PI * ph;
  const ground = place().in([0, 0, 0], { yaw: yaw * RAD });
  const body = tip ? ground.in([0, 0, 128], { bow: tip }).in([0, 0, -128]) : ground;
  const [bending, kneeling] = [1 - (1 - fours) ** 1.7, s2(fours) ** 1.3]; // on all fours: first the back, then the knees

  // The feet decide, the body follows
  const feet = [-1, 1].map((side) => {
    const [ahead, up, heel] = step((((ph + (side < 0 ? 0 : 0.5)) % 1) + 1) % 1, build);
    const posture = (standing, walking, sitting) => mix(mix(standing, walking, amp), sitting, sit);
    const floor = holds ? body.in(holds[side < 0 ? 0 : 1]) : body.in([side * posture(stance + 40 * wide + 14 * crouch, 0.76 * stance, stance + 12), -posture(0, up, 0), posture(side * -6, ahead, 0)], { yaw: side * posture(10, 5, 9) * RAD });
    const raised = mix(heel * amp * (1 - sit), KNEELING, kneeling);
    const pivot = build.roll[raised > 0 ? 0 : 1];
    const foot = floor.in([0, 0, pivot], { bow: raised }).in([0, 0, -pivot]);
    return { side, floor, foot, ankle: foot.at(0, -high, -6) };
  });

  const over = Math.sin(cycle - 0.3) * amp; // 1 = all his weight on the leg at the left
  const drop = weight * amp * (9 + 12 * Math.cos(2 * cycle - 0.88)) + 150 * crouch;
  const upright = [sway - 17 * weight * over + 1.6 * (1 - amp) * Math.sin(t * 0.7), HIP[1] + drop, -64 * crouch - 96 * Math.sin(bow) * (1 - 0.35 * crouch)];
  const wanted = mix3(mix3(upright, [sway, -seat - 62, -build.behind], sit), build.knees, kneeling);
  // No leg gets longer: if a foot is too far away, the hips come down
  const hips = feet.reduce((lowest, { side, ankle }) => {
    const [x, y, z] = body.axes.map((axis) => dot(axis, add(ankle, body.origin, -1)));
    const apart = Math.hypot(x - lowest[0] - side * HIP[0], z - lowest[2]);
    return [lowest[0], Math.max(lowest[1], y - Math.sqrt(Math.max(0, (0.996 * (thigh + shin)) ** 2 - apart ** 2))), lowest[2]];
  }, wanted);
  const bent = mix(mix(bow + 0.05 * amp + 0.34 * crouch, bow - 0.06, sit), 1.36 + 0.2 * bow, bending);
  const inHips = mix(0.66, 0.3, sit);
  const pelvis = body.in(hips, { yaw: 0.1 * amp * Math.cos(cycle), bow: bent * inHips, roll: 0.045 * weight * over + 0.25 * lean });
  const torso = pelvis.in([0, build.waist - HIP[1], 0], { yaw: -0.16 * amp * Math.cos(cycle - 0.2), bow: bent * (1 - inHips), roll: 0.75 * lean - 0.075 * weight * over });
  const legs = feet.map((leg) => {
    const hip = pelvis.at(leg.side * HIP[0], 0, 0);
    const [knee] = reach(hip, leg.ankle, thigh, shin, leg.floor.way(leg.side * 0.1, -0.5, 1), 1);
    return { ...leg, hip, knee };
  });

  // His head stays calm while the body works
  const neck = torso.in([0, build.neck - build.waist, 2], { yaw: 1.15 * turn + 0.06 * amp * Math.cos(cycle - 0.4), bow: -0.62 * nod - 0.05 * amp - 0.3 * bending, roll: 0.36 * tilt + 0.03 * over - 0.5 * lean });
  const head = neck.in([0, build.head[1] - 0.8 * Math.sin(1.25 * t), build.head[2]]);

  const arms = [left, right].map((spec, i) => {
    const side = i ? 1 : -1;
    const swing = -build.swing * amp * Math.cos(cycle - 0.45 + (i ? Math.PI : 0));
    const idle = { mix: [{ mix: [REST, LAP, s2(sit)] }, FLOOR, clamp(1.5 * bending)] };
    return armOf(handOf(spec ?? idle, { side, swing, body, torso, see, t, leg: legs[i], idle, build }), side, torso, build);
  });
  return { see, body, pelvis, torso, head, legs, arms };
}

/** What an arm is asked to do, see giant() → where its hand goes in space: grip, fingers, palm, elbow, loose, shape, holds */
function handOf(spec, where) {
  const { side, swing, body, torso, see, t, leg, idle, build } = where;
  if (spec.mix) {
    const [from, to, share] = spec.mix;
    if (share === 0 || share === 1) return handOf((share ? to : from) ?? idle, where);
    const [a, b] = [from, to].map((one) => handOf(one ?? idle, where));
    const way = (key) => norm(swing3(a[key] ?? b[key], b[key] ?? a[key], share));
    const shoulder = shoulderOf(torso, side, build);
    return {
      grip: add(shoulder, swing3(add(a.grip, shoulder, -1), add(b.grip, shoulder, -1), share)),
      fingers: (a.fingers || b.fingers) && way('fingers'), palm: way('palm'), elbow: way('elbow'),
      loose: mix(a.loose, b.loose, clamp(share)), shape: mixShape(a.shape, b.shape, share), holds: (share < 0.5 ? a : b).holds,
    };
  }
  const shape = typeof spec.hand === 'object' ? spec.hand : SHAPE[spec.hand ?? 'rest'];
  const more = { shape, holds: spec.holds, loose: spec.fingers ? spec.loose ?? 0 : 1 };
  const own = spec.hang || spec.lap || spec.floor || spec.at; // x = outwards, so the same words fit both arms
  const frame = spec.hang ? body.in([0, 0, 0], { bow: -swing }) : spec.at ? torso : body;
  const way = (vector) => norm(own ? frame.way(side * vector[0], vector[1], vector[2]) : frame.way(...vector));
  const grip = () => {
    if (spec.hang) { // from the shoulder straight down, however he bends
      const [out, down, front] = build.hang;
      return add(shoulderOf(torso, side, build), frame.way(side * out, down, front + 1.5 * Math.sin(0.9 * t + side) + 26 * Math.max(0, swing)));
    }
    if (spec.lap) return add(mix3(leg.hip, leg.knee, spec.lap), body.way(side * 6, -build.lap, 0));
    if (spec.floor) { // next to the place under his shoulder
      const ahead = dot(body.axes[2], add(shoulderOf(torso, side, build), body.origin, -1));
      return body.at(side * spec.floor[0], -14, ahead + spec.floor[1]);
    }
    if (spec.on) return see.back(spec.on[0], spec.on[1], spec.on[2] ?? 90);
    if (spec.to) return body.at(...spec.to);
    return torso.at(side * spec.at[0], spec.at[1] - build.waist, spec.at[2] ?? 60);
  };
  return { grip: grip(), fingers: spec.fingers && way(spec.fingers), palm: way(spec.palm ?? [0, 0, 1]), elbow: way(spec.elbow ?? [own ? 1 : side, 0.5, -0.35]), ...more };
}

const shoulderOf = (torso, side, { shoulder: [x, y, z], waist }) => torso.at(side * x, y - waist, z);

/** Shoulder, elbow and wrist for a hand. The shoulder goes along: up for a raised arm, forward for one that reaches out. */
function armOf({ grip, fingers, loose, palm, elbow: hint, shape, holds }, side, torso, build) {
  const { upper, forearm, hand: size } = build;
  const rest = shoulderOf(torso, side, build);
  const way = norm(add(grip, rest, -1));
  const [right, down, front] = torso.axes;
  const raised = s2(lin(0, 1, -dot(way, down)));
  const shoulder = add(add(add(rest, right, -12 * side * raised), down, -26 * raised), front, 20 * lin(0.2, 1, dot(way, front)));
  const toThumb = (along) => norm(cross(along, palm)).map((value) => value * side);
  let along = fingers ?? way;
  let bones;
  for (let round = 0; round < (loose ? 3 : 1); round++) { // a loose hand goes on where the forearm ends
    const wrist = add(add(add(grip, along, -size * shape.reach[0]), norm(across(palm, along)), -size * shape.reach[1]), toThumb(along), -size * shape.reach[2]);
    bones = reach(shoulder, wrist, upper, forearm, hint);
    if (loose) along = norm(mix3(fingers ?? along, norm(add(bones[1], bones[0], -1)), loose));
  }
  const [elbow, wrist] = bones;
  return { side, shoulder, elbow, wrist, along, palm: norm(across(palm, along)), thumb: toThumb(along), shape, holds, size };
}
