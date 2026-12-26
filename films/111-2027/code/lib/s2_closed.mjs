// 2.19 to 2.23 · One flight with one camera: the pebble, the crowd behind the grass, and then all look to the right. A second runway lies there. Nine lamps go on, one for every day, and behind them the sign for a closed runway gets up, as high as a house.
import { clamp, dress, form, halo, mix, personF, rgba, sh, words } from '../../../../bausatz/index.mjs';
import { ARM_LAMPS, closedCross, onCross } from './closed_cross.mjs';
import { inside } from './eye.mjs';
import { smooth } from './passage.mjs';
import { flightAngle, holding } from './ring.mjs';
import { LAMP } from './s2_bulb.mjs';
import { CLOSED, lensOfPebble, pebblePlan, placeOfPebble } from './s2_pebble.mjs';
import { farHills, horizon, lamps } from './s2_row.mjs';
import { watchers } from './s2_watchers.mjs';
import { firm } from './s3_teile.mjs';

// ── the closed runway: it begins in front of us and runs away in the direction CLOSED ──
const [SA, CA] = [Math.sin(CLOSED), Math.cos(CLOSED)];
const BASE = [-3.4, 0.8];
/** A place on it: ahead = metres from where we stand, right = metres to the right of its middle line, up */
const onIt = (ahead, right, up = 0) => [BASE[0] + ahead * SA + right * CA, up, BASE[1] + ahead * CA - right * SA];
const DAYS = 9;
/** The nine lamps lead from the people to the sign: [ahead, right] of the first and of the last. All nine have to be in the picture, somebody will count them */
const LAMPS = [[5.9, -2.95], [13.6, 4.85]];
const CROSS = { ahead: 20.5, right: 0.75, turn: CLOSED - 0.24, high: 11 };
const crossPlace = { at: (([x, , z]) => [x, z])(onIt(CROSS.ahead, CROSS.right)), turn: CROSS.turn, high: CROSS.high };

/** Its asphalt with the stripes at the beginning. shine 0..1 = light of the X on it */
function closedRunway(ctx, see, shine) {
  const line = horizon(see);
  const flat = (points) => points.map(([ahead, right]) => see(onIt(ahead, right))).filter((point) => point[3] > 0.3).map((point) => point.slice(0, 2));
  const field = firm(flat([[9.4, -9], [14, -9], [40, -9], [400, -9], [400, 9.5], [40, 9.5], [14, 9.5], [9.4, 9.5]]));
  form(ctx, field, '#191b60', sh(0, line, 0, line + 40, '#5a4690', 0.8), sh(0, line + 190, 0, line + 60, '#0e1046', 0.8));
  for (let i = 0; i < 10; i++) {
    const right = -7.6 + 1.62 * i;
    form(ctx, flat([[11.8, right], [17, right], [17, right + 0.8], [11.8, right + 0.8]]), rgba('#c9c6ef', mix(0.42, 0.8, shine)));
  }
  for (const right of [-8.6, 8.8]) form(ctx, flat([[9.6, right], [60, right], [60, right + 0.3], [9.6, right + 0.3]]), rgba('#c9c6ef', 0.4));
}

/** The nine lamps, bulbs like the ones Dr. Weber has put up. lit(i) 0..1 */
function nineLamps(ctx, see, lit) {
  const own = Object.assign(([x, y, z]) => {
    const share = z / LAMP.step / (DAYS - 1);
    return see(onIt(mix(LAMPS[0][0], LAMPS[1][0], share) - x, mix(LAMPS[0][1], LAMPS[1][1], share), y));
  }, { at: [0, see.at[1], -4], f: see.f, yaw: 0, pitch: see.pitch, near: see.near });
  lamps(ctx, own, { from: 0, to: DAYS - 1, lit, sun: [0, 5], side: -1, height: -9, shadows: 0 });
}

const CREW = dress(['#2b2f80', '#7f88dc', '#11144a'], 'tan', { hair: '#1a1646' });
/** Two small people beside it, they have switched it on: against them one sees how high it is */
function crew(ctx, see, t, lit) {
  for (const [ahead, right, turn, arms, high, ph] of [[18.2, 6.75, -0.55, 'pocket', 1.8, 0], [18.5, 7.6, -0.75, 'down', 1.68, 1.7]]) {
    const [x, y, k] = see(onIt(ahead, right));
    form(ctx, (c) => c.ellipse(x + 0.12 * k, y + 2, 0.4 * k, 0.05 * k, 0, 0, 2 * Math.PI), rgba('#080a30', 0.6));
    personF(ctx, x, y, high * k, { t: t + ph, look: CREW, hair: 'short', back: 1, turn, nod: -0.7 * lit, arms, l: 0.4 + 0.6 * lit, r: 0.1, shade: 0.8 });
  }
}

/** When what happens in 2.23 */
function closedPlan(p) {
  const first = p.nine + 0.3;
  const step = (p.came + 0.32 - first) / (DAYS - 1);
  return { ...p, lamp: (i) => first + i * step, up: p.trial - 0.12, stands: p.stopped - 0.32, light: p.stopped };
}
/** How far the X has got up: heavy at first, then it swings home, and trembles a little */
function upAt(t, q) {
  const u = clamp((t - q.up) / (q.stands - q.up));
  const after = t - q.stands;
  return (u < 1 ? u * u * (1.9 - 0.9 * u) : 1) + (after > 0 ? 0.014 * Math.sin(26 * after) * Math.exp(-7 * after) : 0);
}
/** Light of its lamps: the one in the middle first, then out along the four arms */
const lightAt = (t, q) => (arm, n) => clamp((t - q.light - 0.035 * n) / 0.09);

/** The rings that circle over your house, far away on the left: that is what they all look at. a 0..1 = how much of them is there */
function rings(ctx, see, t, a) {
  const far = inside(see, [-49, 0, 82], 1);
  ctx.save();
  ctx.globalAlpha *= a;
  holding(ctx, far, t, { angle: (i) => flightAngle(i, t, 0.3), size: 1.6 });
  ctx.restore();
}

/** Where the X stands on the screen at time t: its middle, and its two beams as outlines of four corners that begin at the middle of the upper end and run clockwise. more = px wider */
export function crossOnTheScreen(t, s) {
  const see = lensOfPebble(t, pebblePlan(s));
  const [mx, my, k] = onCross(see, { ...crossPlace }, 0, 0);
  const beam = (top, foot) => (more) => {
    const [a, b] = [onCross(see, crossPlace, top, 1), onCross(see, crossPlace, foot, 1)];
    const long = Math.hypot(a[0] - b[0], a[1] - b[1]);
    const [dx, dy] = [(a[0] - b[0]) / long, (a[1] - b[1]) / long];
    const wide = 0.07 * CROSS.high * k + more;
    const at = ([x, y], end, side) => [x + dx * end * more - dy * side * wide, y + dy * end * more + dx * side * wide];
    return [at(a, 1, 0), at(a, 1, 1), at(b, -1, 1), at(b, -1, -1), at(a, 1, -1)];
  };
  const [one, two] = [beam(0, 2), beam(3, 1)];
  return { middle: [mx, my], beams: (more = 0) => [one(more), two(more)] };
}

/** Everything on the right. alive(arm, n) 0..1 = what is left of the light of each lamp of the X, mean = of all of them */
function rightHand(ctx, see, t, q, alive, mean) {
  const shine = mean * smooth(q.light, q.light + 0.35, t);
  farHills(ctx, see, -9);
  closedRunway(ctx, see, shine);
  const up = upAt(t, q);
  const [mx, my, mk] = onCross(see, { ...crossPlace, up }, 0, 0);
  if (shine > 0) { // its light in the air and on the ground
    halo(ctx, mx, my, 15 * mk, '#ff9a5a', 0.4 * shine, { grain: 0.3 });
    const [gx, gy, gk] = see(onIt(CROSS.ahead - 3, CROSS.right));
    halo(ctx, gx, gy, 14 * gk, '#ffb060', 0.75 * shine, { flat: 0.16, grain: 0.3 });
  }
  const lit = lightAt(t, q);
  closedCross(ctx, see, { ...crossPlace, up, lit: (arm, n) => lit(arm, n) * alive(arm, n), glow: 1, rim: ['#c98bb0', -1] });
  crew(ctx, see, t, shine);
  nineLamps(ctx, see, (i) => smooth(q.lamp(i), q.lamp(i) + 0.14, t) * (1 - 0.92 * smooth(q.light, q.light + 0.3, t)));
}

/** The words of 2.20 and 2.23 */
function saying(ctx, t, q) {
  const group = (until, draw) => {
    const a = 1 - smooth(until, until + 0.3, t);
    if (a <= 0) return;
    ctx.save();
    ctx.globalAlpha *= a;
    draw();
    ctx.restore();
  };
  if (t < q.nine) {
    group(q.rowEnd - 0.12, () => {
      words(ctx, t, [{ w: 'ON', t: q.part }, { w: 'FOR', t: q.part + 0.1 }], 300, 160, { size: 88, lead: 0 });
      words(ctx, t, [{ w: '10', t: q.ten }, { w: 'YEARS', t: q.years }], 294, 336, { size: 196, lead: 0 });
    });
    return;
  }
  group(q.up - 0.32, () => {
    words(ctx, t, [{ w: '9', t: q.nine + 0.25 }, { w: 'DAYS', t: Math.max(q.days, q.nine + 0.36) }], 108, 250, { size: 190, lead: 0 });
    words(ctx, t, [{ w: 'LATER', t: q.after }], 114, 360, { size: 96, lead: 0 });
  });
  words(ctx, t, [{ w: 'TRIAL', t: q.trial }], 108, 232, { size: 168, lead: 0 });
  words(ctx, t, [{ w: 'STOPPED', t: q.stopped }], 104, 416, { size: 196, lead: 0 });
}

/** 2.19 to 2.23: whoever draws one of these rows draws the whole flight. word = how much of the writing is there, alive as in rightHand() */
export function flight(ctx, t, s, { word = 1, see, alive = () => 1 } = {}) {
  const q = closedPlan(pebblePlan(s));
  const mean = Array.from({ length: ARM_LAMPS + 1 }, (_, n) => alive(0, n) * (n ? 4 : 1)).reduce((sum, one) => sum + one, 0) / (4 * ARM_LAMPS + 1);
  const glow = mean * smooth(q.light, q.light + 0.35, t);
  placeOfPebble(ctx, t, s, {
    ...(see && { see }),
    open: smooth(q.stop - 0.05, q.stop + 0.95, t),
    height: mix(-8.2, -11, smooth(q.turn, q.turn + 2, t)),
    below: 0.55 * glow,
    far: (c, lens) => {
      const seen = smooth(q.rowEnd + 0.06, q.rowEnd + 0.56, t); // when the writing is gone
      if (seen > 0 && lens.yaw < 0.9) rings(c, lens, t, seen);
      if (lens.yaw > 0.1) rightHand(c, lens, t, q, alive, mean);
    },
    people: (c, lens) => { if (t > q.stop - 0.05) watchers(c, lens, t, { turned: (late) => smooth(q.turn - 0.02 + late, q.turn + 0.4 + late, t), glow, up: smooth(q.stop - 0.04, q.stop + 0.85, t) }); },
  });
  if (word <= 0) return;
  ctx.save();
  ctx.globalAlpha *= word;
  saying(ctx, t, q);
  ctx.restore();
}
