// What hands do together: yours lies down in an open one and closes round it (2.52), two hands play with a controller (3.23), hands of light lead the robot's on threads (H.15). And the empty gloves of the person who leads them.
import { clamp, form, limb, mix, s2 } from '../../../../bausatz/index.mjs';
import { mixPose, POSE, roll } from '../../../../bausatz/hands.mjs';
import { aim, changeHand, hand, handAt, handPath } from './hands.mjs';
import { controller } from './hands_props.mjs';
import { WHO } from './look.mjs';
import { thread } from './robot_thread.mjs';

/** Your hand on the soft one: the thumb comes over its edge, the fingers lie round its wrist */
const around = (more) => ({ ...POSE.clasp, thumb: POSE.rest.thumb, index: [2, 14 + more, 34 + 1.5 * more, 22], middle: [0, 17 + more, 37 + 1.5 * more, 22], ring: [-2, 19 + more, 38 + 1.5 * more, 22], little: [-6, 20 + more, 38 + 1.5 * more, 22] });
/** The soft hand as it lies there, palm up, its fingers to the right. The same options stand for it alone: hand(ctx, x, y, size, LYING) */
export const LYING = { kind: 'soft', pose: mixPose(POSE.bowl, POSE.open, 0.5), yaw: 38, roll: 90 };

/**
 * x, y = the middle of the open palm, size = its length · u 0..1: 0 = your hand is up on the right, 0.6 = it lies in the palm, 1 = it has closed. Ease nothing, u may run straight with time over about 2.4 s
 * squeeze −1..1: afterwards it holds a little tighter and lets go again, best 0.6 * Math.sin(t * 1.6)
 * open = options of the lying hand (pose, elbow, look …) · yours = options of the hand that comes ({ kind: 'robot' }, { look: WHO.aya.look }, elbow) · from = where it comes from, in hand lengths · l, r, top, under, shade for both
 * Nothing of the lying hand depends on u: it does not move.
 */
export function layInto(ctx, x, y, size, u, { open = {}, yours = {}, from = [0.75, -0.62], squeeze = 0, l = 0.3, r = 0.45, top = 1, under = 0, shade = 0.8, t = null } = {}) {
  const both = { l, r, top, under, shade };
  const lying = { ...LYING, ...both, ...open };
  const way = clamp(u / 0.62);
  const near = 1 - (1 - way) ** 2.6; // it slows down before it touches
  const closing = roll(mixPose(POSE.relaxed, POSE.pat, 0.75 * s2(way)), around(5 * squeeze), u, { from: 0.5, dur: 0.38, lag: 0.12, first: 'index' });
  const [mx, my] = [x + size * (0.2 + from[0] * (1 - near)), y + size * (-0.2 + from[1] * (1 - near) - 0.1 * Math.sin(Math.PI * near))];
  const mine = {
    look: WHO.you.look, t, yaw: mix(112, 122, near), roll: mix(-92, -99, near) + 1.2 * squeeze, elbow: [x + 2.3 * size, y - 1.15 * size], ...both, ...yours,
    pose: closing,
  };
  const high = 1 - near;
  hand(ctx, x, y, size, lying);
  ctx.save(); // the shadow of your hand on the open one, close under it when it lies there
  ctx.globalAlpha *= mix(0.05, 0.5, near) * shade;
  form(ctx, handPath(x, y, size, lying), null, (c) => form(c, handPath(mx - (0.02 + 0.3 * high) * size, my + (0.05 + 0.5 * high) * size, size, mine), '#4b3a78'));
  ctx.restore();
  hand(ctx, mx, my, size, mine);
}

const THUMBS = { ...POSE.grip, index: [2, 40, 50, 30], middle: [0, 50, 60, 30], ring: [-2, 54, 64, 34], little: [-4, 54, 66, 34], thumb: [20, 50, 10, 24, 20] };
/**
 * Two hands with a game controller, seen by the one who plays: thumbs on the sticks, fingers behind it. x, y = its middle, w = its width
 * sticks = [[x, y] left, [x, y] right] −1..1: the thumbs go with them · elbows = [left, right] in the picture · roll = the whole thing leans, degrees, as if that helped to steer
 */
export function playing(ctx, x, y, w, { sticks = [[0, 0], [0, 0]], look = WHO.brian.look, roll: lean = 0, elbows = [[x - 0.75 * w, y + 2.1 * w], [x + 0.75 * w, y + 2.1 * w]], l = 0.3, r = 1, top = 0.4, under = 0, shade = 0.8, t = null, ...more } = {}) {
  const size = 1.02 * w;
  const lamp = { l, r, top, under, shade };
  const turned = (lean * Math.PI) / 180;
  const hands = [-1, 1].map((sign, i) => {
    const [sx, sy] = sticks[i];
    const options = {
      look, side: sign < 0 ? 'left' : 'right', yaw: 70, pitch: -55, roll: -25 * sign + lean, elbow: elbows[i], ...lamp, t, ...more,
      pose: { ...THUMBS, thumb: [20 + 7 * sy, 50 - 6 * sx * sign, 10, 24 + 8 * sy, 20 + 6 * sx * sign] },
      grip: { at: [30, -110, 120], pinch: 0, flat: 1, way: [1, 0, 0], front: [0, 0, 1], casts: [] },
    };
    const [px, py] = [0.385 * w * sign, 0.055 * w];
    const place = aim([x + px * Math.cos(turned) - py * Math.sin(turned), y + px * Math.sin(turned) + py * Math.cos(turned)], 'grip', size, options);
    return [place, options];
  });
  for (const [place, options] of hands) hand(ctx, ...place, size, { ...options, only: 'behind' });
  controller(ctx, x, y, w, { roll: lean, sticks, ...lamp });
  for (const [place, options] of hands) hand(ctx, ...place, size, { ...options, only: 'before' });
}

/** Two hands that grasp the air and open again. t = seconds since they begin, closed at 0.55 */
export const grasp = (t) => {
  const shut = roll(POSE.hover, { ...POSE.grip, thumb: POSE.mic.thumb }, t, { from: 0.08, dur: 0.4, lag: 0.14, first: 'index' });
  return t < 1.15 ? shut : roll({ ...POSE.grip, thumb: POSE.mic.thumb }, POSE.hover, t, { from: 1.15, dur: 0.6, lag: 0.16 });
};
/**
 * Two hands of amber light reach down, the robot's two hands reach up to them like their mirror image, a thread from fingertip to fingertip: what the upper ones do, the lower ones do `late` seconds later
 * x = middle between the hands, y = height of the upper palms, size = length of a hand
 * apart, below = distances in hand lengths · act(t) → a pose, or { pose, dx, dy, roll } with a move in hand lengths · grown 0..1 = how much of the threads is there · pulse = light that runs down in them (seconds per run, null = none)
 * who = kind and options of the upper hands · robot = more options of the lower hands
 */
export function puppets(ctx, x, y, size, t, { act = grasp, late = 4 / 30, apart = 0.66, below = 1.4, grown = 1, pulse = 0.9, glow = 1, who = { kind: 'light' }, robot = {}, lights = {}, lower = {} } = {}) {
  const seen = (time) => { const now = act(time); return now.thumb ? { pose: now } : now; };
  for (const side of ['left', 'right']) {
    const sign = side === 'left' ? -1 : 1;
    const other = side === 'left' ? 'right' : 'left';
    const place = (time, down) => { // down = 1: the exact mirror image below, so it is a hand of the other side
      const { pose, dx = 0, dy = 0, roll: more = 0 } = seen(time);
      return [x + (apart + dx) * sign * size, y + (down ? below - dy : dy) * size, { side: down ? other : side, pose, yaw: 146, roll: down ? -(14 + more) * sign : 180 + (14 + more) * sign, t: time }];
    };
    const [ax, ay, a] = place(t, 0);
    const [bx, by, b] = place(t - late, 1);
    const above = { ...a, elbow: [ax + 0.5 * sign * size, ay - 2 * size], l: 0.3, r: 0.3, under: 0.5, shade: 0.7, ...who, ...lights };
    const under = { ...b, kind: 'robot', elbow: [bx + 0.5 * sign * size, by + 2 * size], l: 0.2, r: 0.2, top: 1, shade: 0.85, ...robot, ...lower };
    const [from, to] = [handAt(ax, ay, size, above), handAt(bx, by, size, under)];
    hand(ctx, bx, by, size, under);
    ['index', 'middle', 'ring', 'little', 'thumb'].forEach((name, i) => {
      thread(ctx, from[name], to[name], { t: t + i, sway: 0.006 * size, slack: 0.02, width: 0.0045 * size, grown, glow, pulse: pulse && grown >= 1 ? (((t + 0.13 * i) / pulse) % 1.6) : null });
    });
    hand(ctx, ax, ay, size, above);
  }
}

/**
 * The empty gloves of the person at the controls. x, y = the middle between them, size = length of a glove
 * way 'table' = they lie there, one over the other · 'nail' = they hang from a nail at x, y − 0.75 size · fill 0..1: light runs into them from the fingertips, colour 'light' (amber, H.15) or 'robot' or 'glove' (cyan, 1.51) · sway = degrees they swing on the nail
 */
export function worn(ctx, x, y, size, { way = 'table', fill = 0, into = 'light', sway = 0, l = 0.2, r = 1, top = 0.3, under = 0, shade = 0.8, dark = '#0b0e30' } = {}) {
  const slack = { ...POSE.relaxed, thumb: [24, 30, 12, 18, 20] };
  const lamp = { l, r, top, under, shade };
  const pair = way === 'nail'
    ? [['left', -0.13, 0.02, { yaw: 160, roll: 184 + sway }], ['right', 0.13, 0.06, { yaw: 196, roll: 175 + 0.8 * sway }]]
    : [['left', -0.42, 0.02, { yaw: 168, pitch: 0, roll: -38 }], ['right', 0.36, 0.06, { yaw: 176, pitch: 0, roll: 24 }]];
  for (const [side, dx, dy, view] of pair) {
    const [hx, hy] = [x + dx * size, y + dy * size];
    const base = { side, pose: slack, ...view, ...lamp };
    const down = (view.roll * Math.PI) / 180;
    const cuff = [hx - 0.64 * size * Math.sin(down), hy + 0.64 * size * Math.cos(down)];
    const options = { ...base, elbow: cuff, sleeve: 30 };
    if (way === 'table') { // it lies on something: a narrow shadow away from the lamp
      ctx.save();
      ctx.globalAlpha *= 0.6;
      form(ctx, handPath(hx - 0.03 * size * Math.sign(r - l), hy + 0.035 * size, size, { ...options, kind: 'pilot' }), dark);
      ctx.restore();
    }
    changeHand(ctx, hx, hy, size, fill, { ...options, from: { kind: 'pilot' }, to: { kind: into } });
  }
  if (way === 'nail') {
    for (const [side, dx, dy, { roll }] of pair) { // a loop of cloth at each cuff
      const down = (roll * Math.PI) / 180;
      const hem = [x + dx * size - 0.62 * size * Math.sin(down), y + dy * size + 0.62 * size * Math.cos(down)];
      const mid = [(hem[0] + x) / 2 + (side === 'left' ? -0.05 : 0.05) * size, mix(hem[1], y - 0.74 * size, 0.55)];
      form(ctx, limb([hem, mid, [x, y - 0.74 * size]], [0.012 * size, 0.012 * size]), '#25307c');
    }
    form(ctx, [[x - 0.012 * size, y - 0.77 * size], [x + 0.012 * size, y - 0.77 * size], [x + 0.008 * size, y - 0.7 * size], [x - 0.008 * size, y - 0.7 * size]], '#d79f38');
  }
}
