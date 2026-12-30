// What he can do with his arms and as a whole. Everything here is made of options of giant(): giant(ctx, x, y, h, { ...POSE.wave, t }).
import { mix } from '../../../../bausatz/index.mjs';

/**
 * One arm = where the hand goes and how it is held. The same words fit both arms.
 *   at: [x, y, z]  fixed to his chest: x outwards from the middle of his body, y as he stands upright (his shoulder is at −734, his belt at −452), z in front of him. It bows and turns with him.
 *   to: [x, y, z]  fixed to the floor he stands on: x to the right as he faces us, y up is negative, z in front of his feet. For things that stand there.
 *   on: [x, y, z]  a spot in the picture, in his units from his feet, z = how near to us (90). For a bell, a wall, another figure.
 * fingers, palm = directions [x, y, z] in the same frame: where the fingers point, where the palm looks · loose 0..1 = the hand follows the forearm · elbow = where the elbow points
 * hand = 'rest' | 'flat' | 'open' | 'fist' | 'grip' | 'point' | 'pinch' · holds(ctx) draws a thing in the hand: origin in the grip, the handle runs along y, −y comes out at the thumb
 * What arrives at the spot is the grip, for 'point' the fingertip, for 'pinch' both tips. What is out of reach stays out of reach, his arms never grow.
 * { mix: [a, b, share] } swings from one to the other round the shoulder, null = the arm hangs. A little below 0 = he draws back first, a little over 1 = he overshoots.
 */
export const ARM = {
  brush: { at: [352, -934, 64], fingers: [0.3, -0.2, 0.93], palm: [-0.94, 0, 0.3], elbow: [1, 0.55, -0.2], hand: 'fist' },
  wave: { at: [318, -1012, 60], fingers: [0.12, -1, 0.08], palm: [0, 0.05, 1], hand: 'open' },
  offer: { at: [110, -640, 330], fingers: [-0.35, -0.1, 1], palm: [-0.2, -1, 0.1], elbow: [0.8, 1, -0.4], hand: 'grip' },
  stop: { at: [150, -760, 350], fingers: [0, -1, 0.15], palm: [0, 0.1, 1], elbow: [1, 0.7, 0], hand: 'open' },
  hip: { at: [168, -486, 34], fingers: [-0.8, 0.5, 0.5], palm: [-0.7, 0.2, -0.6], elbow: [1, -0.1, -0.7], hand: 'flat' },
  behind: { at: [52, -430, -196], fingers: [-0.75, 0.5, -0.2], palm: [0, -0.1, -1], elbow: [1, 0, -0.5], hand: 'open' },
  carry: { at: [266, -380, 26], fingers: [-0.1, 1, 0.1], palm: [-1, 0, 0.1], elbow: [0.5, 0.2, -1], hand: 'fist' },
  chest: { at: [40, -610, 190], fingers: [-1, -0.25, 0.1], palm: [0, 0, -1], elbow: [1, 0.8, 0], hand: 'flat' },
  show: { at: [250, -800, 230], fingers: [-0.3, -0.15, 1], palm: [-1, 0, 0.2], elbow: [1, 0.9, -0.2], hand: 'fist' },
  board: { at: [30, -560, 235], fingers: [-0.8, -0.35, 0.5], palm: [-0.1, -0.5, -0.85], elbow: [1, 0.8, -0.2], hand: 'grip' },
  note: { at: [-10, -650, 262], fingers: [-0.8, 0.35, 0.45], palm: [-0.3, 0.6, -0.7], elbow: [1, 0.5, 0], hand: 'pinch' },
  lapSide: { at: [104, -500, 270], fingers: [-0.35, 0.15, 1], palm: [-1, 0, -0.1], elbow: [1, 0.6, 0], hand: 'open' },
  hug: { at: [70, -560, 330], fingers: [-0.8, 0, 0.6], palm: [-0.5, 0.1, -0.8], elbow: [1, 0.4, 0], hand: 'open' },
};
/** Wiping a wall in arcs, u = arcs, one arc there and back per 1 */
export const wipe = (u, { x = 270, y = -940, z = 240, wide = 130, high = 100 } = {}) => {
  const angle = 2 * Math.PI * u;
  return { at: [x + wide * Math.sin(angle), y - high * Math.cos(2 * angle), z], fingers: [0.35 * Math.sin(angle), -1, 0.1], palm: [0, 0, 1], elbow: [1, 0.9, -0.2], hand: 'flat' };
};

/** Whole poses, to be spread into the options of giant() */
export const POSE = {
  stand: {},
  brush: { right: ARM.brush, nod: 0.1 },
  wave: { right: ARM.wave, lean: -0.03 },
  hello: { right: ARM.wave, bow: 0.34, nod: 0.45 }, // leans down to someone small
  offer: { left: ARM.offer, bow: 0.12, nod: -0.25 },
  hip: { left: ARM.hip },
  behind: { left: ARM.behind, right: ARM.behind }, // hands behind his back, open: seen from behind they are empty
  bowl: { bow: 1.02, crouch: 0.25, right: { to: [40, -250, 330], fingers: [0, 1, 0.35], palm: [-1, 0, 0], hand: 'fist' }, left: { to: [-150, -250, 270], fingers: [0.2, 0.55, 0.8], palm: [0.2, 0.9, 0], hand: 'rest' } }, // over a toilet
  scrub: { fours: 1, right: { to: [120, -120, 640], fingers: [0, 0.2, 1], palm: [0, 1, 0], hand: 'rest' } }, // on all fours, one hand far ahead, under a sink
  sink: { bow: 0.42, left: { to: [-90, -430, 300], fingers: [0.3, 0.6, 0.7], palm: [0.8, 0.5, 0], hand: 'rest' }, right: { to: [90, -430, 300], fingers: [-0.3, 0.6, 0.7], palm: [-0.8, 0.5, 0], hand: 'rest' } },
  sit: { sit: 1 },
  kerb: { sit: 1, seat: 25, bow: 0.12, nod: -0.2, left: { to: [-104, -226, 74], fingers: [0.35, 0.75, 0.6], palm: [0.2, 0.5, -0.8], elbow: [-1, 0.5, -0.4], hand: 'rest' }, right: { to: [104, -226, 74], fingers: [-0.35, 0.75, 0.6], palm: [-0.2, 0.5, -0.8], elbow: [1, 0.5, -0.4], hand: 'rest' } }, // low, his forearms over his knees
  press: { bow: 0.3, right: { at: [90, -640, 420], fingers: [0, 0, 1], palm: [0, 1, 0], hand: 'point' } }, // give right.on the spot of the button
  fallen: { tip: 1.5 },
  stoop: { bow: 0.66, crouch: 0.38, nod: 0.65 }, // bends down into a door frame
  level: { left: ARM.hip, right: ARM.show, nod: 0.12, turn: -0.12 }, // something long in the fist, the other hand on his hip
  clipboard: { left: ARM.board, right: ARM.note, nod: 0.34, turn: 0.1 }, // left.holds the board, right.holds the pen
  lap: { sit: 1, bow: 0.1, nod: 0.3, left: ARM.lapSide, right: ARM.lapSide }, // both hands round something on his lap
  shoulder: { turn: 0.3, nod: 0.05 }, // looks at someone on his shoulder: giantAt().shoulders
};

const NEUTRAL = { l: 1, r: 0.35, shade: 0.5, seat: 175, eye: 430, far: 3400 };
/** The pose between two others: numbers go from a to b, arms swing round their shoulders. share may leave 0..1 a little: he draws back first, he overshoots. */
export function mixPose(a, b, share) {
  const result = {};
  for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) {
    const [from, to] = [a[key], b[key]];
    if (key === 'left' || key === 'right') result[key] = { mix: [from ?? null, to ?? null, share] };
    else if (typeof (from ?? to) === 'number') result[key] = mix(from ?? NEUTRAL[key] ?? 0, to ?? NEUTRAL[key] ?? 0, share);
    else result[key] = share < 0.5 ? from ?? to : to ?? from;
  }
  return result;
}
