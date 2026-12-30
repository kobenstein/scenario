// The hands of the film. The human hand comes from the kit, here the robot's, the cyan glove and the soft hand join it. All hang on the same bones, so in the same pose they lie exactly over each other.
//
//   hand(ctx, 960, 540, 600, { look: WHO.you.look, pose: POSE.grip, yaw: 180, roll: 60, holds: brush.held({ loose: 1 }), l: .1, r: 1 });
//   hand(ctx, 960, 540, 600, { kind: 'robot', pose: mixPose(POSE.open, POSE.fist, bk(at(t, 0, .4))), elbow: [300, 1200] });
//
// Every option and every pose: bausatz/hands.mjs and bausatz/beispiel/haende.jpg. New here is only
//   kind: 'human' | 'robot' | 'glove' (cyan, see-through, empty or drawn over a hand) | 'soft' (pale, without joints, nails and lines) | 'light' (the person at the controls, made of amber light)
//         | 'pilot' (his glove, night blue cloth, on the table or on a nail: worn() in hands_together.mjs) | 'child' (short round fingers; size is still wrist to fingertip, about 0.6 of a grown-up's)
//   limp, glass 0..1: the cyan glove loses its hand, its density
// What two hands do together: hands_together.mjs. The towel: hands_fold.mjs. Things to hold: things.mjs, hands_props.mjs.
import * as kit from '../../../../bausatz/hands.mjs';
import { MEASURES, THUMB } from '../../../../bausatz/hands-bones.mjs';
import { glove } from './hands_glove.mjs';
import { robot } from './hands_robot.mjs';

export { drop, mixPose, pat, POSE, press, roll, snap, turnTo, wave } from '../../../../bausatz/hands.mjs';

const PALE = ['#e6d8d6', '#fffaf0', '#a596b4'];
const AMBER = { skin: ['#ffd287', '#fff6d6', '#d17a2c'], coat: ['#ffb861', '#fff0c4', '#b8602a'] };
const CLOTH = ['#33429a', '#9db0ff', '#161d58'];
/** What the hand of the kit needs for each kind */
const KINDS = {
  human: (options) => options,
  robot: (options) => ({ ...options, paint: robot }),
  glove: (options) => ({ ...options, paint: glove }),
  soft: ({ look, ...options }) => ({ plain: true, sleeve: false, girth: 1.1, ...options, look: look?.flat ? look : { skin: PALE, coat: PALE } }), // a silhouette keeps its one colour
  light: ({ look, ...options }) => ({ plain: true, ...options, look: look?.flat ? look : AMBER }),
  pilot: ({ look, ...options }) => ({ plain: true, sleeve: 30, girth: 1.14, ...options, look: look?.flat ? look : { skin: CLOTH, coat: CLOTH } }),
  child: (options) => ({ girth: 1.08, ...options }),
};
const SHORT = 0.78;
/** Runs draw() with the bones of a child: the palm stays, the fingers get short. The kit reads its measures anew for every hand */
function small(kind, draw) {
  if (kind !== 'child') return draw(1);
  const all = [...Object.values(MEASURES), THUMB];
  const grown = all.map(({ bones }) => bones);
  all.forEach((finger) => { finger.bones = finger.bones.map((length) => length * SHORT); });
  try {
    return draw(1 / 0.9); // from the wrist to the fingertip it is as long as `size` says
  } finally {
    all.forEach((finger, i) => { finger.bones = grown[i]; });
  }
}
const of = ({ kind = 'human', ...options } = {}) => KINDS[kind](options);

export const hand = (ctx, x, y, size, options) => small(options?.kind, (k) => kit.hand(ctx, x, y, size * k, of(options)));
export const handPath = (x, y, size, options) => small(options?.kind, (k) => kit.handPath(x, y, size * k, of(options)));
export const handAt = (x, y, size, options) => small(options?.kind, (k) => kit.handAt(x, y, size * k, of(options)));
export const aim = (point, place, size, options) => small(options?.kind, (k) => kit.aim(point, place, size * k, of(options)));
export const letGo = (ctx, x, y, size, t, options) => small(options?.kind, (k) => kit.letGo(ctx, x, y, size * k, t, of(options)));
/** kind may stand for both hands or in holder and held. Not for 'child' */
export const handInHand = (ctx, x, y, size, { kind, holder, held, ...both } = {}) => kit.handInHand(ctx, x, y, size, { ...both, holder: of({ kind, ...holder }), held: of({ kind, ...held }) });
/** Skin becomes the robot's hand, if from and to say nothing else */
export const changeHand = (ctx, x, y, size, u, { kind, from, to = { kind: 'robot' }, ...both } = {}) => kit.changeHand(ctx, x, y, size, u, { ...both, from: of({ kind, ...from }), to: of({ kind, ...to }) });
