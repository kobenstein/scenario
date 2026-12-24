// The hands of the film: skin, robot, cyan glove and the soft hand hang on the same bones, so in the same pose they lie exactly over each other.
//
//   hand(ctx, 960, 540, 600, { look: WHO.you.look, pose: POSE.grip, yaw: 180, roll: 60, holds: brush.held({ loose: 1 }), l: .1, r: 1 });
//   hand(ctx, 960, 540, 600, { kind: 'robot', pose: mixPose(POSE.open, POSE.fist, bk(at(t, 0, .4))), elbow: [300, 1200] });
//
// x, y = the middle of the palm, size = from the wrist to the tip of the middle finger in px (a hand 360 px wide has size 550).
// Turning it: yaw 0 = we look into the palm, 90 = at the thumb side, 180 = at the back, −90 = at the little finger · pitch: its fingertips come towards us · roll: clockwise in the picture.
//   Fingers to the left and palm down: yaw 90, roll −90. Fingers to the right and palm up: yaw 90, roll 90. A little more yaw shows more of its back, a little less more of its palm.
// Many hands at once or a hand that stands still: put it into art() of the kit, a hand of 900 px costs 50 to 100 ms.
import { flatLook, form, LOOK, mix, P, scaled } from '../../../../bausatz/index.mjs';
import { add, cross, unitOf } from './hands_bones.mjs';
import { glove } from './hands_glove.mjs';
import { human } from './hands_human.mjs';
import { lampsFrom } from './hands_light.mjs';
import { girthOf, RAD, seeHand, thingIn } from './hands_parts.mjs';
import { drop, roll } from './hands_moves.mjs';
import { outlineOf } from './hands_path.mjs';
import { mixPose, POSE } from './hands_poses.mjs';
import { robot } from './hands_robot.mjs';
import { wrap } from './hands_shape.mjs';
import { bangle, sleeve } from './hands_sleeve.mjs';

export { mixPose, POSE } from './hands_poses.mjs';
export * from './hands_moves.mjs';

const PALE = ['#e6d8d6', '#fffaf0', '#a596b4'];
const SOFT = { skin: PALE, coat: PALE };
const NAMES = ['thumb', 'index', 'middle', 'ring', 'little'];

/** Never quite still: every finger breathes a little on its own */
function alive(pose, t) {
  if (t === null) return pose;
  const sway = (i, speed = 1) => Math.sin(t * speed * (1.3 + 0.17 * i) + 1.7 * i);
  return { ...pose, ...Object.fromEntries(NAMES.map((name, i) => [name, pose[name].map((bend, k) => bend + (i && k === 0 ? 0.3 : 0.9) * sway(i + 0.6 * k))])) };
}
/** What hand() sees: the bones in the picture, in units of the hand */
function look3d(x, y, size, { kind = 'human', pose = POSE.open, side = 'right', yaw = 0, pitch = 0, roll = 0, lens = 5, elbow = null, t = null, girth = kind === 'soft' ? 1.1 : 1, bare }) {
  const k = size / 1000;
  const held = alive(pose, t);
  return { k, pose: held, seen: seeHand(held, { side, yaw, pitch, roll, lens, bare, elbow: elbow && [(elbow[0] - x) / k, (elbow[1] - y) / k] }, girth) };
}

/**
 * kind: 'human' | 'robot' | 'glove' (cyan, see-through, empty or drawn over a hand) | 'soft' (pale, without joints, nails and lines) · side: 'right' | 'left' · pose: POSE.… or mixPose(a, b, u)
 * look: from WHO, or flatLook(colour) for a silhouette of any kind · sleeve: how far below the wrist the cuff begins, false = bare arm · bangle: [base, lit, shadow] · lines 0..1: the lines of the palm
 * elbow: [x, y] in the picture the arm runs to, otherwise it follows the hand · t: seconds, then the fingers are never quite still · lens: the smaller, the stronger the foreshortening
 * plain: a hand in a thick glove, without nails, folds and lines, its colours are look.skin · girth: how thick its fingers are, 1 = bare
 * l, r, top, under 0..1: lamps from the four sides · shade 0..1: depth of the shadow
 * holds(c, { tilt, turn, angle, light, shade }): draws the held thing between thumb and fingers, best thing.held({ … }) from things.mjs and hands_props.mjs · grip: changes pose.grip, see thingIn()
 * only: 'behind' = what lies behind the held thing, 'before' = what lies in front of it, for one thing in two hands: hand A behind, hand B behind, the thing, A before, B before
 * tips: { colour, thumb, index, middle, ring, little: 0..1 } colours the fingertips · limp, glass 0..1: the glove loses its hand, its density
 */
export function hand(ctx, x, y, size, options = {}) {
  const { kind = 'human', plain = kind === 'soft', look = LOOK.yellow, bangle: metal = null, lines = 1, limp = 0, glass = 1, l = 0.2, r = 1, top = 0, under = 0, shade = 0.75, holds = null, only = null, tips = null } = options;
  const { sleeve: cuff = kind === 'soft' ? false : 42 } = options;
  const { k, pose, seen } = look3d(x, y, size, { ...options, bare: cuff === false ? 1e4 : cuff + 170 });
  const light = lampsFrom({ l, r, top, under });
  const things = holds || only ? [thingIn(seen, { ...pose.grip, ...options.grip }, holds ?? (() => null))] : [];
  const flatColour = look.flat ? look.skin[0] : null;
  scaled(ctx, x, y, k, (c) => {
    if (kind === 'robot') robot(c, seen, { light, shade, things, only, tips, flatColour });
    else if (kind === 'glove') glove(c, seen, { light, shade, limp, glass, things, only, tips, flatColour });
    else {
      const worn = kind === 'soft' && !look.flat ? SOFT : look;
      const wear = cuff === false ? [] : [sleeve(seen, { look: worn, light, shade, cuff: metal ? cuff + 40 : cuff })];
      if (metal) wear.push(bangle(seen, { metal, light }));
      human(c, seen, { look: worn, light, shade, lines: plain ? 0 : lines, things, wear, only, tips, plain });
    }
  });
}

/** The outline of the same hand as a path for form() or a clip: its shadow on a cloth or a wall, form(ctx, handPath(x − 30, y + 24, size, options), '#130f38'), a hand as a window, a landscape. Without the held thing */
export const handPath = (x, y, size, options = {}) => outlineOf((c) => hand(c, x, y, size, { ...options, look: flatLook('#000'), holds: null, bangle: null, tips: null }));

/**
 * Where things are, with the same numbers as hand(): { thumb, index, middle, ring, little } = the tips, knuckles.index …, palm, wrist, all as [x, y, z towards us, radius] in px ·
 * grip = { x, y, angle, tilt, turn } of the held thing, along(s) = the place s units along it (1000 units = one hand), out(name) = the direction [x, y] a fingertip points
 */
export function handAt(x, y, size, options = {}) {
  const { k, pose, seen } = look3d(x, y, size, options);
  const { bones, ball, facing } = seen;
  const put = ([px, py, pz, r = 0]) => [x + px * k, y + py * k, pz * k, r * k];
  const tip = (name) => put(ball(bones[name].points[3], girthOf(name)[5]));
  const { at, angle, tilt, turn } = thingIn(seen, { ...pose.grip, ...options.grip }, () => null);
  const way = unitOf({ ...pose.grip, ...options.grip }.along);
  const [gx, gy] = put(ball(at));
  return {
    ...Object.fromEntries(NAMES.map((name) => [name, tip(name)])),
    knuckles: Object.fromEntries(NAMES.map((name) => [name, put(ball(bones[name].points[name === 'thumb' ? 1 : 0]))])),
    palm: put(ball([0, 0, 50])), wrist: put(ball(bones.wrist)), grip: { x: gx, y: gy, angle, tilt, turn },
    along: (s) => put(ball(add(at, way, s))),
    out: (name) => unitOf([...facing(bones[name].along[2]).slice(0, 2), 0]).slice(0, 2),
  };
}

/** Where the palm has to be so that a place of the hand meets a point: const [x, y] = aim([900, 500], 'index', 600, options). place = a finger, 'palm', 'wrist' or 'grip'; its skin touches, not its middle */
export function aim([tx, ty], place, size, options = {}) {
  const here = handAt(0, 0, size, options);
  if (place === 'grip') return [tx - here.grip.x, ty - here.grip.y];
  const [x, y, , r] = here[place];
  const [dx, dy] = NAMES.includes(place) ? here.out(place) : [0, 0];
  return [tx - x - dx * r, ty - y - dy * r];
}

/** Turns a direction-only frame into yaw, pitch and roll. up = where the fingers point, palm = where the palm looks, both as we see them: [x right, y down, z towards us] */
export function turnTo(up, palm, side = 'right') {
  const fingers = unitOf(up);
  const out = unitOf(add(palm, fingers, -(palm[0] * fingers[0] + palm[1] * fingers[1] + palm[2] * fingers[2])));
  const down = fingers.map((v) => -v);
  const thumb = cross(down, out).map((v) => (side === 'left' ? -v : v));
  return { yaw: Math.atan2(thumb[2], out[2]) / RAD, pitch: Math.asin(Math.max(-1, Math.min(1, fingers[2]))) / RAD, roll: Math.atan2(-down[0], down[1]) / RAD };
}

/**
 * One hand holds another. x, y = where they meet, size = the length of the holder. holder, held = options of hand() for each (kind, look, side …), yaw, pitch, roll = how we see the holder, u 0..1 = open to closed
 * at = where the held palm lies in the holder's hand, way = where its fingers point there, small = its size against the holder
 */
export function handInHand(ctx, x, y, size, { yaw = 50, pitch = 0, roll = 90, u = 1, holder = {}, held = {}, at = [-20, -310, 150], way = [-0.64, 0.77, 0], small = 1, ...both } = {}) {
  const outer = { ...both, pose: mixPose(POSE.bowl, POSE.clasp, u), ...holder, yaw, pitch, roll };
  const { seen } = look3d(0, 0, 1000, outer);
  const { ball, facing } = seen;
  const [px, py, , near] = [...ball(at).slice(0, 3), ball(at, 1)[3]];
  const inner = { pose: POSE.pat, ...both, ...held, ...turnTo(facing(unitOf(way)), facing([0, 0, -1]), held.side ?? 'right') };
  const mine = look3d(px, py, 1000 * near * small, inner).seen;
  const s = near * small;
  const casts = mine.parts.filter((part) => part.a).map(({ a, b }) => ({ a: [px + a[0] * s, py + a[1] * s, 0, a[3] * s], b: [px + b[0] * s, py + b[1] * s, 0, b[3] * s] }));
  const palm = mine.parts.filter((part) => part.i === 0).map(({ a }) => ({ a: [px + a[0] * s, py + a[1] * s, 0, 60 * s], b: [px + mine.ball([a[0] > 0 ? 40 : -40, 200, 0])[0] * s, py + mine.ball([0, 200, 0])[1] * s, 0, 80 * s] }));
  const [mx, my] = ball(add(at, way, 170));
  hand(ctx, x - (mx * size) / 1000, y - (my * size) / 1000, size, {
    ...outer,
    grip: { at, along: way, face: [0, 0, 1], flat: 1, pinch: 0, casts: [...casts, ...palm] },
    holds: (c, { angle }) => {
      c.rotate(-angle);
      hand(c, 0, 0, 1000 * s, inner);
      const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
      const local = ([a, b]) => [a * cos + b * sin, b * cos - a * sin]; // the finger shadows of the holder fall on all of it
      return { dark: inner.look?.skin[2], pieces: [...casts, ...palm].map(({ a, b }) => wrap(a, b).map(([qx, qy]) => local([qx - px, qy - py]))) };
    },
  });
}

/**
 * A hand that becomes another one while it moves (2.14). u 0..1 = how far the change has run from the fingertips up the arm. from, to = what differs, { kind, look, sleeve … }, all other options of hand() belong to both.
 * edge = the line of light where they meet, null = none
 */
export function changeHand(ctx, x, y, size, u, { from = {}, to = { kind: 'robot' }, edge = P.g0, ...both } = {}) {
  const [before, after] = [{ ...both, ...from }, { ...both, ...to }];
  if (u <= 0 || u >= 1) {
    hand(ctx, x, y, size, u <= 0 ? before : after);
    return;
  }
  const { palm, wrist, ...places } = handAt(x, y, size, both);
  const [dx, dy] = unitOf([wrist[0] - palm[0], wrist[1] - palm[1], 0]);
  const run = ([px, py]) => (px - x) * dx + (py - y) * dy;
  const at = mix(Math.min(...NAMES.map((name) => run(places[name]))) - 0.1 * size, run(wrist) + 1.6 * size, u);
  const point = (a, b) => [x + dx * a - dy * b, y + dy * a + dx * b];
  /** It bows like a ring round the arm */
  const line = (shift) => Array.from({ length: 25 }, (_, i) => 1 - i / 12).map((v) => point(at + shift + 0.14 * size * (1 - v * v), 0.8 * v * size));
  const half = (far) => [...line(0), point(at, -9 * size), point(far, -9 * size), point(far, 9 * size), point(at, 9 * size)];
  form(ctx, half(9 * size), null, (c) => hand(c, x, y, size, before));
  form(ctx, half(-9 * size), null, (c) => hand(c, x, y, size, after));
  if (edge) form(ctx, handPath(x, y, size, after), null, (c) => form(c, [...line(0), ...line(-0.018 * size).reverse()], edge));
}

/**
 * A hand lets go of a thing and it falls: t = seconds, from = when it leaves the hand, all other options like hand(). pose = how it holds, open = how it opens, holds = thing.held({ … })
 * g = px per s², aside = px per s, spin, tumble = degrees per second in the picture and round its own axis. The thing falls between thumb and fingers, not over them
 */
export function letGo(ctx, x, y, size, t, { from = 0.2, pose, open = POSE.relaxed, holds, g = 2600, aside = 0, spin = 40, tumble = 0, ...options } = {}) {
  const at = (time) => ({ ...options, pose: roll(pose, open, time, { from: from - 0.14, dur: 0.34, lag: 0.1 }), grip: { ...pose.grip, ...options.grip } });
  if (t <= from) {
    hand(ctx, x, y, size, { ...at(t), holds });
    return;
  }
  const { grip } = handAt(x, y, size, at(from));
  const { l = 0.2, r = 1, top = 0, under = 0, shade = 0.75 } = options;
  const gone = t - from;
  const angle = grip.angle + spin * gone * RAD;
  hand(ctx, x, y, size, { ...at(t), only: 'behind' });
  scaled(ctx, grip.x + aside * gone, grip.y + drop(gone, { g }), size / 1000, (c) => holds(c, { ...grip, turn: grip.turn + tumble * gone, angle, light: lampsFrom({ l, r, top, under }), shade }), angle);
  hand(ctx, x, y, size, { ...at(t), only: 'before' });
}
