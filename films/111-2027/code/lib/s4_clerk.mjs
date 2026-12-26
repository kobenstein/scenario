// The woman behind the glass: first she sits in the tower and has cleared her desk (4.38), then she is the hands behind the counter of the insurance (4.39 to 4.41, 4.48). Seen from the front, down to her hips.
import { mixPose, POSE, turnTo } from '../../../../bausatz/hands.mjs';
import { mix, personF, scaled } from '../../../../bausatz/index.mjs';
import { breath } from '../../../../bausatz/person-parts.mjs';
import { CAST } from './people.mjs';
import { fullArm, lowElbow } from './s3_teile.mjs';

/** Height of the table top in front of her, in her units (1000 = her height, feet at 0) */
export const TABLE = -470;
/** side −1 = her right hand, on our left. Every pose: where the palm is, which form the hand has, where fingers and palm look [right, down, towards us] · elbow = its place, if it does not simply hang */
const POSES = {
  rest: (side) => ({ palm: [side * 150, TABLE - 26], pose: POSE.rest, up: [side * -0.22, 0.42, 0.88], face: [0, 0.96, -0.3] }), // flat on the table
  shrug: (side) => ({ palm: [side * 262, -648], pose: POSE.open, up: [side * 0.86, -0.34, 0.36], face: [side * -0.3, -0.92, 0.3] }), // nobody knows
  fold: (side) => ({ palm: [side * 22, TABLE - 40 + 4 * side], pose: POSE.clasp, up: [-side * 0.62, -0.3, 0.7], face: [-side * 0.7, 0.5, -0.4], elbow: [side * 204, TABLE - 104] }), // one hand in the other, elbows wide
  show: (side) => ({ palm: [side * 330, TABLE - 92], pose: POSE.flat, up: [side * 0.96, -0.12, 0.26], face: [0, -0.9, 0.44] }), // this way, please
  read: (side) => ({ palm: [side * 148, TABLE - 86], pose: mixPose(POSE.flat, POSE.relaxed, 0.35), up: [-side * 0.8, -0.56, 0.2], face: [-side * 0.22, 0.12, -0.96], elbow: [side * 272, TABLE - 30] }), // elbows on the table, a sheet in both hands, and we see its back
};
/** Mixes the poses: how = { fold: 0..1, shrug: 0..1, … }, whatever is missing to 1 is rest */
function armOf(side, how, shoulder) {
  const whole = (name) => { const pose = POSES[name](side); return { ...pose, elbow: pose.elbow ?? lowElbow(shoulder, pose.palm, side) }; };
  let now = whole('rest');
  for (const [name, share] of Object.entries(how)) {
    if (!share) continue;
    const next = whole(name);
    const blend = (key) => now[key].map((value, axis) => mix(value, next[key][axis], share));
    now = { palm: blend('palm'), pose: mixPose(now.pose, next.pose, share), up: blend('up'), face: blend('face'), elbow: blend('elbow') };
  }
  return now;
}
/**
 * The woman. (x, y) = her feet, h = her height in px · right, left = what her hands do, each { shrug | fold | show | read: 0..1 }, nothing = they rest on the table · sinks = how far she bends down to the table, in her units
 * lift = [[x, y], [x, y]] moves her right and her left hand a little · turn, nod = her head · big = size of her hands · bright = [left, right] light on her edges, shade = depth of the shadow, as in the kit
 * part: 'all' | 'body' | 'upper' (both upper arms) | 'lower' (forearms and hands) | 'arms' (both of them). What she holds or what lies under her hands is drawn between 'upper' and 'lower'
 */
export function clerk(ctx, x, y, h, t, { right = {}, left = {}, sinks = 0, lift = [[0, 0], [0, 0]], part = 'all', turn = 0, nod = 0, big = 118, bright = [0.5, 0.5], shade = 0.7, look = CAST.dark, hair = 'bun', sun = [0, -1], shine = 0.7 } = {}) {
  const has = (piece) => part === 'all' || part === piece || (part === 'arms' && piece !== 'body');
  scaled(ctx, x, y, h / 1000, (c) => {
    if (has('body')) {
      c.save();
      c.translate(0, sinks);
      personF(c, 0, 0, 1000, { t, look, hair, arms: 'none', turn, nod, l: bright[0], r: bright[1], shade });
      c.restore();
    }
    if (part === 'body') return;
    const arms = [[1, 1], [0, -1]].map(([n, side]) => { // her right hand lies on top
      const name = side < 0 ? 'right' : 'left';
      const shoulder = [side * 98, -768 + sinks - breath(t)];
      const { palm, pose, up, face, elbow } = armOf(side, n ? left : right, shoulder);
      const moved = ([px, py], share) => [px + share * lift[n][0], py + share * lift[n][1]];
      return (piece) => fullArm(c, look, shoulder, moved(palm, 1), { pose, side: name, ...turnTo(up, face, name), l: bright[0], r: bright[1], top: 0.8 }, { elbow: moved(elbow, 0.4), size: big, sun, shine, shade, part: piece });
    });
    if (has('upper')) for (const arm of arms) arm('upper');
    if (has('lower')) for (const arm of arms) arm('below');
  });
}
