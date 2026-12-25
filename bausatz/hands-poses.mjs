// Every way a hand holds itself, as plain numbers, so any pose runs into any other: mixPose(POSE.open, POSE.fist, u). A film adds its own the same way: { ...POSE.fist, index: POSE.open.index }
//
// index, middle, ring, little: [spread to the thumb side, knuckle, middle joint, last joint] · thumb: [away from the fingers, out of the palm, turned on its axis, knuckle, last joint] · degrees
// cup 0..1: the outer edge of the palm closes · lean 0..1: curled fingers point to the ball of the thumb, in a fist they press against each other instead · wrist: [bend towards the palm, sideways]
// grip: where a held thing lies. at, along = place and direction in hand space (see hands-bones.mjs), face = where its front looks, thick = its radius,
//       flat 1 = a sheet, pinch 1 = it sits between the tip of the thumb and the fingertips, middle = how far the middle finger helps there
import { mix } from './base.mjs';

const grip = (at, along, thick, more = {}) => ({ at, along, face: [0, 0, 1], thick, flat: 0, pinch: 0, middle: 0, ...more });
const pose = (thumb, index, middle, ring, little, cup = 0, more = {}) => ({ thumb, index, middle, ring, little, cup, lean: 1, wrist: [0, 0], grip: grip([0, -40, 66], [0, -1, 0], 20, { flat: 1 }), ...more });
/** A bar parallel to the row of the knuckles */
const bar = (at, thick) => grip(at, [1, -0.3, -0.16], thick);
/** A closed hand: the fingers press against each other and the outer edge of the palm comes in */
const closed = (thumb, index, middle, ring, little) => pose(thumb, index, middle, ring, little, 0.5, { lean: 0.15 });
const sheet = (middle, face, along = [-0.2, -1, 0]) => grip([40, -300, 200], along, 8, { flat: 1, pinch: 1, middle, face });

export const POSE = {
  // open
  open: pose([46, 24, -10, 6, 4], [2, 4, 6, 4], [0, 2, 5, 3], [-2, 4, 6, 4], [-4, 6, 8, 5]),
  spread: pose([58, 20, -6, 0, -4], [9, 0, 3, 2], [2, 0, 3, 2], [-7, 0, 3, 2], [-15, 0, 4, 3]),
  flat: pose([30, 14, 6, 4, 6], [-3, 3, 4, 3], [0, 2, 4, 3], [2, 3, 4, 3], [5, 5, 6, 4]),
  relaxed: pose([34, 36, 10, 14, 16], [0, 18, 24, 12], [0, 26, 30, 16], [0, 32, 34, 18], [0, 36, 34, 18], 0.3),
  bowl: pose([48, 34, -14, 12, 10], [3, 22, 24, 14], [0, 26, 26, 15], [-3, 29, 27, 15], [-7, 32, 26, 14], 0.6, { grip: grip([0, -90, 110], [1, 0, 0], 60, { flat: 1 }) }),
  pat: pose([26, 20, 14, 10, 12], [1, 12, 10, 6], [0, 13, 11, 6], [-1, 15, 12, 7], [-3, 18, 13, 7], 0.1),
  rest: pose([30, 26, 14, 14, 14], [3, 24, 20, 12], [0, 26, 22, 13], [-3, 28, 22, 13], [-7, 30, 22, 12], 0.3),
  hover: pose([40, 40, -8, 16, 18], [6, 10, 28, 18], [1, 22, 36, 20], [-5, 27, 38, 22], [-12, 22, 32, 20], 0.3),
  reach: pose([42, 44, -34, 14, 10], [5, 26, 36, 20], [0, 28, 36, 20], [-4, 32, 36, 20], [-9, 34, 34, 18], 0.4),
  // closed, with nothing in it
  fist: closed([37, 36, -20, 53, 46], [0, 86, 104, 62], [0, 88, 106, 64], [0, 90, 106, 62], [0, 92, 102, 58]),
  knock: closed([12, 36, 50, 3, 26], [0, 58, 104, 52], [0, 64, 106, 54], [0, 72, 104, 54], [0, 78, 100, 52]),
  thumb: closed([44, 26, -10, -4, -10], [0, 82, 104, 60], [0, 86, 106, 62], [0, 88, 106, 60], [0, 90, 102, 56]),
  // one or two fingers stretched out of a closed hand, and fingers that press or snap
  point: closed([13, 38, 2, 12, 48], [0, 4, 6, 4], [0, 80, 104, 58], [0, 84, 106, 60], [0, 88, 102, 56]),
  knuckle: closed([13, 38, 2, 12, 48], [0, 40, 96, 44], [0, 80, 104, 58], [0, 84, 106, 60], [0, 88, 102, 56]),
  scissors: closed([12, 46, 8, 41, 39], [7, 3, 5, 3], [-5, 3, 5, 3], [0, 86, 106, 60], [0, 90, 102, 56]),
  press: pose([30, 44, 6, 24, 26], [1, 20, 14, 6], [0, 56, 70, 36], [0, 66, 76, 40], [0, 70, 72, 40], 0.6),
  snap: pose([15, 15, -56, 55, 1], [2, 34, 40, 20], [0, 70, 66, 34], [0, 80, 90, 46], [0, 80, 88, 44], 0.5),
  snapped: pose([30, 22, -50, 8, -8], [2, 26, 30, 16], [0, 90, 88, 48], [0, 84, 92, 48], [0, 82, 88, 44], 0.5, { lean: 0.4 }),
  // round a bar
  grip: pose([28, 48, 28, 34, 40], [2, 66, 96, 48], [0, 80, 92, 46], [-2, 80, 92, 44], [-4, 68, 96, 40], 0.8, { grip: bar([10, -128, 118], 56) }),
  mic: pose([34, 44, 4, 36, 38], [2, 56, 88, 34], [0, 72, 80, 36], [-2, 70, 78, 36], [-4, 58, 82, 28], 0.7, { grip: bar([9, -120, 146], 82) }),
  bottle: pose([42, 54, -12, 32, 38], [2, 44, 74, 26], [0, 58, 66, 28], [-2, 56, 62, 30], [-4, 44, 64, 20], 0.5, { grip: bar([7, -116, 190], 130) }),
  mug: pose([54, 60, -28, 20, 30], [3, 36, 58, 24], [0, 48, 48, 24], [-3, 46, 45, 24], [-7, 36, 46, 18], 0.3, { grip: bar([5, -106, 262], 206) }),
  hook: pose([30, 34, 10, 26, 24], [2, 36, 98, 48], [0, 46, 102, 50], [-2, 44, 102, 48], [-4, 32, 102, 38], 0.4, { grip: bar([6, -205, 118], 46) }),
  knife: pose([38, 25, 7, 43, -1], [13, 34, 18, 8], [3, 66, 88, 42], [0, 74, 90, 44], [-2, 72, 90, 42], 0.7, { grip: grip([34, -150, 112], [0.46, -0.84, 0.3], 48, { face: [0.77, 0.54, 0.35] }) }),
  // between thumb and fingers
  pinch: pose([29, 16, -47, 48, -10], [2, 58, 66, 38], [0, 50, 52, 28], [0, 44, 46, 24], [0, 38, 40, 20], 0.3, { grip: grip([60, -200, 200], [-0.3, -0.5, 0.8], 12, { pinch: 1 }) }),
  pinch3: pose([22, 25, -43, 40, -6], [0, 62, 60, 30], [0, 66, 60, 30], [0, 74, 66, 34], [0, 74, 60, 30], 0.4, { grip: grip([60, -200, 200], [-0.3, -0.5, 0.8], 12, { pinch: 1, middle: 0.5 }) }),
  fine: pose([17, 7, -66, 31, 14], [2, 46, 82, 44], [0, 34, 52, 28], [-2, 24, 44, 24], [-4, 16, 36, 20], 0.2, { grip: grip([60, -200, 200], [-0.3, -0.5, 0.8], 12, { pinch: 1 }) }),
  fold: pose([27, 47, 33, 40, 0], [3, 66, 34, 12], [0, 68, 34, 12], [-2, 68, 34, 12], [-5, 64, 32, 10], 0.2, { grip: sheet(0.5, [0, 1, 0.1], [0.1, -0.1, 1]) }),
  // round something flat or somebody's hand
  phone: pose([10, 46, 58, 54, 24], [4, 6, 22, 18], [0, 10, 78, 40], [-2, 8, 86, 44], [-6, 10, 82, 40], 0.1, { grip: grip([10, -230, 72], [0.77, -0.64, 0], 21, { flat: 1 }) }),
  phoneUp: pose([6, 56, 60, 40, 6], [4, 6, 22, 18], [0, 10, 78, 40], [-2, 8, 86, 44], [-6, 10, 82, 40], 0.1, { grip: grip([10, -230, 72], [0.77, -0.64, 0], 21, { flat: 1 }) }),
  phoneFar: pose([10, 42, 64, 52, 10], [4, 6, 22, 18], [0, 10, 78, 40], [-2, 8, 86, 44], [-6, 10, 82, 40], 0.1, { grip: grip([10, -230, 72], [0.77, -0.64, 0], 21, { flat: 1 }) }),
  clasp: pose([10, 62, 52, 40, 30], [2, 26, 40, 22], [0, 28, 42, 22], [-2, 28, 42, 22], [-6, 26, 40, 20], 0.4, { grip: grip([-10, -130, 116], [0, 1, 0], 60, { flat: 1, face: [0, 0, 1] }) }),
  limp: pose([30, 30, 14, 26, 30], [1, 34, 44, 30], [0, 40, 48, 34], [-1, 44, 50, 34], [-3, 46, 48, 32], 0.4, { wrist: [30, 0] }),
};

const blend = (a, b, u) => {
  if (Array.isArray(a)) return a.map((value, i) => blend(value, b[i], u));
  if (typeof a === 'object') return Object.fromEntries(Object.keys(a).map((key) => [key, blend(a[key], b[key], u)]));
  return mix(a, b, u);
};
/** Between two poses, u = 0..1. Also a little below 0 or above 1, for a finger that swings through */
export const mixPose = (a, b, u) => blend(a, b, u);
