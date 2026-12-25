// The hands of the film. The human hand comes from the kit, here the robot's, the cyan glove and the soft hand join it. All hang on the same bones, so in the same pose they lie exactly over each other.
//
//   hand(ctx, 960, 540, 600, { look: WHO.you.look, pose: POSE.grip, yaw: 180, roll: 60, holds: brush.held({ loose: 1 }), l: .1, r: 1 });
//   hand(ctx, 960, 540, 600, { kind: 'robot', pose: mixPose(POSE.open, POSE.fist, bk(at(t, 0, .4))), elbow: [300, 1200] });
//
// Every option and every pose: bausatz/hands.mjs and bausatz/beispiel/haende.jpg. New here is only
//   kind: 'human' | 'robot' | 'glove' (cyan, see-through, empty or drawn over a hand) | 'soft' (pale, without joints, nails and lines) · limp, glass 0..1: the glove loses its hand, its density
import * as kit from '../../../../bausatz/hands.mjs';
import { glove } from './hands_glove.mjs';
import { robot } from './hands_robot.mjs';

export { drop, mixPose, pat, POSE, press, roll, snap, turnTo, wave } from '../../../../bausatz/hands.mjs';

const PALE = ['#e6d8d6', '#fffaf0', '#a596b4'];
/** What the hand of the kit needs for each kind */
const KINDS = {
  human: (options) => options,
  robot: (options) => ({ ...options, paint: robot }),
  glove: (options) => ({ ...options, paint: glove }),
  soft: ({ look, ...options }) => ({ plain: true, sleeve: false, girth: 1.1, ...options, look: look?.flat ? look : { skin: PALE, coat: PALE } }), // a silhouette keeps its one colour
};
const of = ({ kind = 'human', ...options } = {}) => KINDS[kind](options);

export const hand = (ctx, x, y, size, options) => kit.hand(ctx, x, y, size, of(options));
export const handPath = (x, y, size, options) => kit.handPath(x, y, size, of(options));
export const handAt = (x, y, size, options) => kit.handAt(x, y, size, of(options));
export const aim = (point, place, size, options) => kit.aim(point, place, size, of(options));
export const letGo = (ctx, x, y, size, t, options) => kit.letGo(ctx, x, y, size, t, of(options));
/** kind may stand for both hands or in holder and held */
export const handInHand = (ctx, x, y, size, { kind, holder, held, ...both } = {}) => kit.handInHand(ctx, x, y, size, { ...both, holder: of({ kind, ...holder }), held: of({ kind, ...held }) });
/** Skin becomes the robot's hand, if from and to say nothing else */
export const changeHand = (ctx, x, y, size, u, { kind, from, to = { kind: 'robot' }, ...both } = {}) => kit.changeHand(ctx, x, y, size, u, { ...both, from: of({ kind, ...from }), to: of({ kind, ...to }) });
