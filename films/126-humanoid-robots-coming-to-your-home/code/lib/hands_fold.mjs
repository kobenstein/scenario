// The gesture that carries the film: two hands fold a towel, and when it lies there it gets two light pats. Skin or shell, the movement is the same to the pixel (2.13 to 2.17, 5.45).
import { clamp, form, lin, mix, s2 } from '../../../../bausatz/index.mjs';
import { mixPose, pat, POSE, roll } from '../../../../bausatz/hands.mjs';
import { aim, changeHand, hand, handPath } from './hands.mjs';
import { towel, towelFold } from './hands_cloth.mjs';
import { WHO } from './look.mjs';

/** Seconds of foldAndPat(): the end is lifted, it lies on the other half, the hand is over the towel, the two touches, everything rests */
export const FOLD = { lift: 0.3, laid: 1.9, over: 2.5, touch: [2.72, 3.3], done: 4.1 };

/** One of the hands in both skins: change 0..1 runs from skin to shell */
const either = (ctx, x, y, size, options, change) => (change > 0 && change < 1
  ? changeHand(ctx, x, y, size, change, { ...options, edge: null, from: { look: options.look }, to: { kind: 'robot' } })
  : hand(ctx, x, y, size, change >= 1 ? { ...options, kind: 'robot' } : options));

/**
 * Two hands fold a towel at the edge of a table and pat it. x, y = the middle of the table line under the flat towel, w = its width when it is flat; folded it lies between x − w / 2 and x · t = seconds, see FOLD
 * robot 0..1: 0 = skin, 1 = shell, between = the change runs from the fingertips up the arms (2.13 → 2.14) · look = whose hands · size = length of a hand · cloth = more options of towelFold (colours, band, depth)
 * elbows = [[x, y] of the left, of the right arm] in the picture · second = false: only one hand folds, the left end lies there alone
 * more = options for both hands that go to hand() as they are, { shell } for example: a robot with another colour in his joints
 * freeHand(x, y, size, options) = gets the right hand as soon as it no longer holds the cloth, instead of it being painted here. For a way into another picture in which the hand must stay one hand · tell(x, y, size, options) = hears where the right hand is, whoever paints it
 */
export function foldAndPat(ctx, x, y, w, t, { robot = 0, look = WHO.brian.look, size = 0.74 * w, cloth = {}, elbows = [[x - 1.25 * w, y - 0.02 * w], [x + 1.2 * w, y - 0.44 * w]], second = true, freeHand = null, tell = null, more = {}, l = 0.45, r = 0.45, top = 1, under = 0, shade = 0.8 } = {}) {
  const lamp = { l, r, top, under, shade };
  const u = s2(lin(FOLD.lift, FOLD.laid, t)) ** 0.92;
  const { high, dent } = pat(t - FOLD.over);
  const pressed = [0.6, 0.4].reduce((left, much, i) => left - much * s2(lin(FOLD.touch[i], FOLD.touch[i] + 0.1, t)), 1);
  const middle = x - 0.25 * w;
  const lying = { depth: [0.05, -0.155], ...lamp, shade: 0.7 * shade / 0.8, ...cloth, loft: 0.25 + 0.75 * pressed, dent: { at: middle, deep: dent, wide: 0.13 * w } };
  const at = towelFold(ctx, x, y, w, u, { ...lying, draw: false });

  // the right hand: it carries the end over, opens, rises in a bow and comes down on the middle
  const free = s2(lin(FOLD.laid - 0.06, FOLD.over - 0.05, t));
  const flat = { yaw: 112, pitch: -4, roll: mix(-84, -74, high) };
  const over = mixPose(POSE.pat, POSE.relaxed, 0.3 * high);
  const right = {
    ...more, look, side: 'right', elbow: elbows[1], ...lamp, t,
    pose: t < FOLD.laid - 0.1 ? POSE.fold : roll(POSE.fold, over, t, { from: FOLD.laid - 0.1, dur: 0.42, lag: 0.12, first: 'index' }),
    yaw: mix(104, flat.yaw, free), roll: mix(-58, flat.roll, free), pitch: mix(-8, flat.pitch, free),
  };
  const carry = aim([at.hold[0] + 0.04 * w, at.hold[1] - 0.06 * w], 'grip', size, { ...right, pose: POSE.fold, yaw: 104, roll: -58, pitch: -8 });
  const rest = aim([middle - 0.17 * w, y - 0.115 * w], 'middle', size, { ...right, ...flat, roll: -84, pose: POSE.pat });
  const down = [rest[0] + 0.03 * w * high, rest[1] - 0.125 * w * high + 0.028 * w * dent];
  const [rx, ry] = [mix(carry[0], down[0], free), mix(carry[1], down[1], free) - 0.07 * w * Math.sin(Math.PI * free)];
  tell?.(rx, ry, size, robot >= 1 ? { ...right, kind: 'robot' } : right);
  // the left hand holds the other end down and gives way when the cloth comes over
  const away = s2(lin(0.5, 0.88, u));
  const left = { ...more, look, side: 'left', pose: mixPose(mixPose(POSE.pat, POSE.rest, 0.3), POSE.relaxed, 0.5 * away), yaw: 118, roll: 76 - 8 * away, elbow: elbows[0], ...lamp, t };
  const [lx, ly] = aim([x - 0.26 * w - 0.46 * w * away, y - 0.085 * w - 0.05 * w * away], 'middle', size, left);

  const holding = free < 0.02;
  if (holding) either(ctx, rx, ry, size, { ...right, only: 'behind' }, robot);
  towelFold(ctx, x, y, w, u, lying);
  const shadow = (hx, hy, options, gap, there = 1) => {
    ctx.save();
    ctx.globalAlpha *= mix(0.42, 0.16, clamp(gap)) * (shade / 0.8) * there;
    form(ctx, at.face, null, (c) => form(c, handPath(hx - 0.02 * w, hy + (0.022 + 0.1 * gap) * w, size, { ...options, ...(robot >= 0.5 ? { kind: 'robot' } : {}) }), '#7a4a6c'));
    ctx.restore();
  };
  if (second) {
    shadow(lx, ly, left, 0.6 * away);
    either(ctx, lx, ly, size, left, robot);
  }
  if (!holding) shadow(rx, ry, right, high * free, s2(lin(0.02, 0.3, free))); // it grows with the way of the hand: it must not be there from one picture to the next
  if (freeHand && !holding) freeHand(rx, ry, size, robot >= 1 ? { ...right, kind: 'robot' } : right);
  else either(ctx, rx, ry, size, holding ? { ...right, only: 'before' } : right, robot);
}

/**
 * The two pats from close up on a folded towel. x, y = middle of its upper front edge, w = its width, t = seconds since the hand starts to fall: touches at 0.22 and 0.80, it rests from 1.5 on
 * robot 0..1 and look as in foldAndPat() · alone = true: nobody is there, only the cloth gives way twice, 'shadow' = the hand is painted by somebody else, but its shadow lies on the cloth · cloth = more options of towel(), squeeze as in its dent · elbow = [x, y] the arm runs to
 */
export function patTowel(ctx, x, y, w, t, { robot = 1, look = WHO.engineer.look, size = 0.61 * w, alone = false, cloth = {}, elbow = [x + 0.96 * w, y - 0.46 * w], l = 0.05, r = 1, top = 0.4, under = 0, shade = 0.85, dark = '#5a4688', squeeze } = {}) {
  const { high, dent } = pat(t);
  const lamp = { l, r, top, under, shade };
  const face = towel(ctx, x, y, w, { layers: 4, thick: 0.056, rise: 0.25, ...lamp, ...cloth, dent: { at: -0.12, deep: dent, wide: 0.5, squeeze } });
  if (alone === true) return;
  const options = { look, side: 'right', pose: mixPose(POSE.pat, POSE.relaxed, 0.3 * high), yaw: 112, pitch: -4, roll: -92 + 9 * high, elbow: [elbow[0], elbow[1] - 0.04 * w * high], ...lamp, t };
  const [hx, hy] = [x - 0.013 * w, y - 0.199 * w + 0.036 * w * Math.max(0, dent) - 0.122 * w * high];
  ctx.save(); // its shadow on the cloth: further from the hand and softer the higher it is
  ctx.globalAlpha *= mix(0.62, 0.26, high);
  const [sx, sy] = [hx - (0.026 + 0.096 * high) * w, y - 0.17 * w + 0.036 * w * dent];
  form(ctx, face, null, (c) => form(c, handPath(sx, sy, size * mix(1, 0.94, high), { ...options, ...(robot >= 0.5 ? { kind: 'robot' } : {}), elbow: [sx + 0.96 * w, sy - 0.08 * w] }), dark));
  ctx.restore();
  if (alone !== 'shadow') either(ctx, hx, hy, size, options, robot);
}
