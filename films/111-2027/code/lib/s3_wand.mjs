// 3.15 · Two wands are still lying on the airfield, and nobody has switched them on. One of them has a button: SUBSCRIBE.
import {
  circlePts, clamp, form, halo, limb, lin, LOOK, mix, mixHex, P, rgba, s2, sh, withUnit, xo,
} from '../../../../bausatz/index.mjs';
import { hand, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { smooth, timesOf } from './passage.mjs';
import { FIELD, field, fieldPlan } from './s3_field.mjs';
import { type } from './s3_teile.mjs';

/** The camera of 3.15: close to the ground behind the front row */
export const LOW = { high: 0.52, gone: 3.3, horizon: 236, aside: 0.25 };

/** When what happens in 3.15 */
export function wandPlan(s) {
  const own = s.id === '3.15';
  const a = own ? s.a : s.r('3.15');
  const w = (word) => s.T.G(word, 0, a);
  return { a, reach: w('borrow') - 0.12, touch: w('one') + 0.06, lift: w('one') + 0.22, up: w('just') + 0.12, click: w('subscribe') + 0.12, end: own ? s.b : s.r('3.16') };
}

/**
 * A wand from close by, x along it: 0 = the middle of the grip, to the left the housing with its plate and the light, to the right the end of the grip. Units: px at a hand of 560
 * lit 0..1, run 0..1 = how far the light has come in the tube, push 0..1 = how deep the button is, sign = the words on the plate
 * tube = length of the light in units, warm 0..1 = light from the plane on its upper side
 * can 0..1 = it turns into a spray can: the housing gets shorter and rounder, and at its end is a nozzle. paint = colour of the can: [base, light, dark]
 */
export function closeWand(c, { lit = 0, run = lit > 0 ? 1 : 0, push = 0, sign = 'SUBSCRIBE', tube = 1150, warm = 1, can = 0, paint = ['#272e86', '#8a95ea', '#0d1045'] } = {}) {
  const [grip, box] = [mix(44, 92, can), mix(84, 104, can)];
  const from = mix(-128, 330, can); // where the housing begins
  const end = mix(-780, -330, can);
  const level = Math.round(lit * 16) / 16;
  if (tube > 4) {
    const far = end - tube;
    const shape = limb([[end + 30, 0], [far, 0]], [72, 66]);
    form(c, shape, mixHex('#6a66a4', '#f7c25a', level), sh(0, 86, 0, 4, mixHex('#2a2a6a', '#ee9a3a', level), 0.9), sh(0, -80, 0, -14, mixHex('#c9c6ee', '#fff6cf', level), 0.9));
    form(c, limb([[end + 10, -26], [far + 60, -24]], [9, 8]), rgba(mixHex('#e6e4fb', '#fffef6', level), 0.75));
    if (run > 0) { // the core of light runs out of the housing
      const till = mix(end, far, run);
      form(c, limb([[end + 10, 0], [till, 0]], [44, run < 1 ? 58 : 40]), rgba('#fffbe4', lit));
      halo(c, mix(end, till, 0.5), 0, Math.max(120, 0.62 * Math.abs(till - end)), '#fff2c4', 0.75 * lit, { flat: 0.42, grain: 0.25 });
      if (run < 1) halo(c, till, 0, 260, '#ffffff', lit);
    }
    for (const x of [end - tube * 0.36, end - tube * 0.72]) form(c, (q) => q.roundRect(x - 7, -74, 14, 148, 6), rgba(mixHex('#3c3a80', '#d98a34', level), 0.55)); // rings that hold the tube
  }
  // the grip, ribbed, goes on behind the hand
  if (can < 1) form(c, limb([[Math.min(from + 10, 250), 0], [292, 0]], [grip, grip]), '#1b2064', sh(0, 52, 0, -14, '#0a0d38', 0.95), sh(0, -48, 0, -8, mixHex('#6f7bd0', '#ffd08a', warm), 0.85));
  for (let i = 0; i < 9 && can <= 0; i++) form(c, (q) => q.roundRect(56 + i * 27, -46, 11, 92, 5), rgba('#0a0d38', 0.75));
  form(c, (q) => q.roundRect(300, -grip - 6, 34, 2 * grip + 12, 14), '#e0a03a', sh(0, grip, 0, -20, '#8a4d1e', 0.9), sh(0, -grip - 8, 0, -18, '#fff0c0', 0.9));
  // the housing
  const width = from - end;
  if (can > 0) { // shoulder and nozzle of the can
    const out = end - 74 * can;
    form(c, [[end + 20, -box * 0.96], [end + 20, box * 0.96], [mix(end, out, 0.7), box * 0.5], [mix(end, out, 0.7), -box * 0.5]], '#b9b6d8', sh(0, box, 0, -box * 0.3, '#5d5a92', 0.9), sh(0, -box, 0, -box * 0.3, '#ffffff', 0.9));
    form(c, (q) => q.roundRect(out - 26 * can, -34, 40, 68, 12), P.cream, sh(0, 36, 0, -14, '#8d86b8', 0.9));
    form(c, circlePts(out - 22 * can, 10, 7, 16), '#1b1a4c');
  }
  form(c, (q) => q.roundRect(end, -box, width, 2 * box, [30, mix(62, 24, can), mix(62, 24, can), 30]), mixHex('#272e86', paint[0], can), sh(0, box + 6, 0, -10, mixHex('#0d1045', paint[2], can), 0.95), sh(0, -box - 4, 0, -box * 0.45, mixHex(mixHex('#8a95ea', '#ffdca0', warm), paint[1], can), 0.95), lit > 0 && sh(end - 60, 0, end + 200, 0, '#ffd27c', 0.9 * lit));
  form(c, (q) => q.roundRect(end - 16, -box - 8, 40, 2 * box + 16, 14), '#e0a03a', sh(0, box, 0, -box * 0.4, '#8a4d1e', 0.9), sh(0, -box - 8, 0, -box * 0.4, '#fff0c0', 0.95));
  // the plate with the words. While the wand becomes a can it rolls away to the lower side
  const rolled = lin(0, 0.3, can) * (Math.PI / 2);
  if (sign && rolled < 1.5) {
    const [left, wide] = [end + 48, 470];
    c.save();
    c.translate(0, box * Math.sin(rolled));
    c.scale(1, Math.cos(rolled));
    form(c, (q) => q.roundRect(left - 5, -57, wide + 10, 120, 20), '#0f1350');
    form(c, (q) => q.roundRect(left, -56, wide, 112, 17), mixHex('#e9b752', '#ffd97a', level), sh(0, 60, 0, -30, '#c07a2c', 0.75), sh(0, -58, 0, -10, '#fff3c8', 0.9));
    type(c, sign, left + wide / 2, 27, { size: 76, font: 'sans', weight: 700, sp: 1.5, align: 'center', color: '#171550' });
    for (const x of [left + 13, left + wide - 13]) form(c, circlePts(x, -40, 4, 12), '#8a5a22');
    c.restore();
  }
  // the button
  const [bx, down] = [mix(-194, -206, can), 9 * push];
  form(c, circlePts(bx, -6, 47, 50), '#0c0f42');
  form(c, circlePts(bx, -8, 43, 50), '#e0a03a', sh(bx + 40, 36, bx - 14, -20, '#8a4d1e', 0.9), sh(bx - 40, -44, bx, 0, '#fff0c0', 0.9));
  form(c, circlePts(bx, -2, 34, 50), '#0c0f42');
  form(c, circlePts(bx, -14 + down, 33, 50), mixHex('#8fe6ff', '#fffbe4', level), sh(bx + 30, 26, bx - 12, -20, mixHex('#1f86b4', '#f0a53c', level), 0.85), sh(bx - 30, -44, bx - 4, -14, '#ffffff', 0.9));
}

/** Where the hand holds it, as px of a hand of 560: the grip is not in the middle of the palm */
const HAND = 560;
const HOLD = { yaw: 150, roll: -30, x: 63, y: 6, turn: -8.6 * (Math.PI / 180) }; // place of the palm seen from the grip, direction of the wand
/**
 * The hand of the yellow sleeve with the wand. (x, y) = the grip on the screen, size 1 = as in 3.15, turn = more rotation in radians
 * closed 0..1 = how firmly it holds, thumb 0..1 = lies on the button, everything else goes to closeWand()
 */
export function wandInHand(ctx, x, y, size, { turn = 0, closed = 1, thumb = 1, push = 0, l = 1, r = 0.5, t = 0, holds = true, ...rest } = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(turn);
  ctx.scale(size, size);
  withUnit(size, () => {
    const above = POSE.reach.thumb.map((v, i) => mix(v, POSE.flat.thumb[i], 0.55));
    const finger = above.map((v, i) => mix(v, POSE.flat.thumb[i] + [0, 2, 0, 7, 9][i] * push, thumb));
    const pose = { ...mixPose(POSE.reach, POSE.mic, closed), thumb: finger };
    const options = { look: LOOK.yellow, side: 'right', yaw: HOLD.yaw, roll: HOLD.roll, pose, l, r, t, under: 0.25 * (rest.lit ?? 0), top: 0.35, elbow: [HOLD.x + 1250, HOLD.y + 2165] };
    hand(ctx, HOLD.x, HOLD.y, HAND, { ...options, only: 'behind' });
    if (holds) {
      ctx.save();
      ctx.rotate(HOLD.turn);
      closeWand(ctx, { push, ...rest });
      ctx.restore();
    }
    hand(ctx, HOLD.x, HOLD.y, HAND, { ...options, only: 'before' });
  });
  ctx.restore();
}

// ── the ground ──
/** One lying wand with its shadow, both as in closeWand() */
function lying(ctx, x, y, size, turn, options, part = 'all') {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(turn);
  ctx.scale(size, size);
  withUnit(size, () => {
    if (part !== 'wand') form(ctx, (c) => c.roundRect(-1500, 20, 1850, 176, 80), rgba('#080a30', 0.8));
    if (part !== 'shadow') closeWand(ctx, options);
  });
  ctx.restore();
}
/** The second wand lies nearer to us and stays where it is. part: 'shadow' | 'wand' */
const second = (ctx, part, drop = 0) => lying(ctx, 1150, 990 + drop, 0.62, -0.055, { warm: 0.8, sign: '' }, part);
/** 3.15 */
export function borrowOne(ctx, t, s) {
  const plan = wandPlan(s);
  const field0 = fieldPlan(timesOf(s, '3.14', '3.15'));
  ground(ctx, t, plan, field0);
}

/** The light round the tube of the wand that is on */
const glow = (ctx, flood) => halo(ctx, 250, 680, 900, '#ffcf7a', 0.75 * flood, { flat: 0.5, grain: 0.35 });
/** The picture itself. hands: false leaves out the hand and its wand */
function ground(ctx, t, plan, field0, { hands = true } = {}) {
  const clicked = t - plan.click;
  const lit = clicked < 0 ? 0 : clamp(clicked / 0.1);
  const run = clicked < 0 ? 0 : xo(clamp(clicked / 0.3));
  const flood = clicked < 0 ? 0 : s2(lin(0.02, 0.34, clicked)) * (1 + 0.18 * Math.exp(-clicked * 5) * Math.cos(clicked * 14));
  const rise = s2(lin(plan.lift, plan.up, t));
  field(ctx, t, field0, LOW, { letters: 900, light: 1 });
  if (flood > 0) { // it lights up the legs from below and all of the ground
    halo(ctx, 420, 760, 1700, '#ffb04e', 0.72 * flood, { flat: 0.6, grain: 0.4 });
    halo(ctx, 300, 690, 760, '#fff0c0', 0.5 * flood, { grain: 0.3 });
  }
  second(ctx, 'shadow');
  if (!hands) {
    second(ctx, 'wand');
    if (flood > 0) glow(ctx, flood);
    return undefined;
  }
  const reach = s2(lin(plan.reach, plan.touch, t));
  const closed = s2(lin(plan.touch - 0.08, plan.lift, t));
  const bob = 5 * Math.sin(t * 1.5) * rise;
  const place = { x: mix(1210, 1424, rise), y: mix(806, 486, rise) + bob - 34 * Math.sin(Math.PI * rise), size: mix(0.72, 1, rise), turn: mix(0.17, 0, rise) + 0.05 * Math.sin(Math.PI * rise) };
  const press = t < plan.click ? 0 : 1 - 0.55 * s2(lin(0.12, 0.42, clicked));
  const thumb = s2(lin(plan.up - 0.35, plan.up + 0.05, t)) - 0.5 * s2(lin(plan.click - 0.34, plan.click - 0.14, t)) * (1 - s2(lin(plan.click - 0.09, plan.click, t)));
  const wandNow = { push: press, lit, run, t };
  if (closed <= 0) { // it still lies there, and the hand comes
    lying(ctx, place.x, place.y, place.size, place.turn + HOLD.turn, { warm: 1 });
    second(ctx, 'wand');
    if (reach > 0) wandInHand(ctx, place.x + 620 * (1 - reach), place.y + 470 * (1 - reach) - 40 * Math.sin(Math.PI * reach), place.size, { turn: place.turn, closed: 0, thumb: 0, holds: false, t });
    return undefined;
  }
  const shadow = 1 - rise;
  if (shadow > 0) {
    ctx.save();
    ctx.translate(place.x, mix(place.y, 960, rise));
    ctx.rotate(place.turn + HOLD.turn);
    ctx.scale(place.size, place.size);
    form(ctx, (c) => c.roundRect(-1500, 20, 1850, 176, 80), rgba('#080a30', 0.8 * shadow));
    ctx.restore();
  }
  second(ctx, 'wand');
  if (flood > 0) glow(ctx, flood);
  wandInHand(ctx, place.x, place.y, place.size, { turn: place.turn, closed, thumb, l: mix(0.8, 1, lit), ...wandNow });
  return undefined;
}
/** 3.15 without the hand, and where the hand is at the end of it: [x, y] of the grip */
export const groundAlone = (ctx, t, s) => ground(ctx, t, wandPlan(s), fieldPlan(timesOf(s, '3.14', '3.15')), { hands: false });
/** The grip of the wand at the end of 3.15, [x, y]: there the hand holds the can afterwards */
export const gripAtTheEnd = (t) => [1424, 486 + 5 * Math.sin(t * 1.5)];

// ── 3.14 → 3.15 · the camera sinks between the people to the ground ──
export const downToTheGround = {
  k: 'fn', lead: 0.52, dur: 1.02,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const v = smooth(0, 1, u);
    const plan = fieldPlan(s);
    const cam = { high: mix(FIELD.high, LOW.high, v), horizon: mix(FIELD.horizon, LOW.horizon, v), aside: LOW.aside * v, gone: 6 - Math.exp(mix(Math.log(6), Math.log(6 - LOW.gone), v)) };
    field(ctx, t, plan, cam, { letters: 900 * v ** 1.5, light: smooth(0.35, 1, u) });
    const drop = 900 * (1 - smooth(0.1, 1, u));
    second(ctx, 'shadow', drop);
    lying(ctx, 1210, 806 + drop, 0.72, 0.17 + HOLD.turn, { warm: 1 });
    second(ctx, 'wand', drop);
    return undefined;
  },
};
