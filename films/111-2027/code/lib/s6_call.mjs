// S.10 and S.11 · Two rings of light hang over your own house: TREATMENT and PERMIT, on each of them something circles. You stand in the grass, put your hands to your mouth and call up: WHAT ARE YOU WAITING FOR?
// Then the camera rises with the call, up over the roof. On the near ring sits somebody who keeps watch, on the far one lies a sheet of paper.
import { circlePts, form, glide, H, limb, lin, mix, personS, prng, s2, scaled, sh, type, W, widthOf } from '../../../../bausatz/index.mjs';
import { mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { eye } from './eye.mjs';
import { smooth } from './passage.mjs';
import { CAST } from './people.mjs';
import { circling } from './ring.mjs';
import { onBody } from './s1_teile.mjs';
import { fullArm } from './s3_teile.mjs';
import { land, sky } from './s6_cab.mjs';
import { garden, sleepingLand, yourHouse } from './s6_house.mjs';
import { HOME } from './s6_path.mjs';
import { evenGrain, typeOn, wayOf } from './s6_teile.mjs';
import { sheetOnRing, TWO, twoRings } from './two_rings.mjs';

export function callPlan(s) {
  return {
    start: s.r('S.10'), circling: s.w('circling'), house: s.w('your own house'), treatment: s.w('treatment'), permit: s.w('permit'), ask: s.w('ask'), waiting: s.w('waiting for'), done: s.we('waiting for'),
    row11: s.r('S.11'), careful: s.w('careful'), paper: s.w('piece of paper'), end: s.r('S.12'),
  };
}

// ── where everything is, in metres. Your house stands exactly where it stands in S.12, because the camera goes down to it there ──
const RINGS = { at: [0, 10.8, 0], size: 1.2, turn: 0.77 };
const YOU = { x: 0.06, z: -18.6, h: 1.76 };
/** The world of the two rings: they hang askew, the left one is closer to us */
function ringEye(see) {
  const [c, s] = [Math.cos(RINGS.turn), Math.sin(RINGS.turn)];
  const own = ([x, y, z]) => see([x * c - z * s, y, x * s + z * c]);
  const [ax, ay, az] = see.at;
  return Object.assign(own, { at: [ax * c + az * s, ay, -ax * s + az * c], yaw: see.yaw, pitch: see.pitch, roll: see.roll, f: see.f, near: see.near });
}
const middleOf = (side) => [side * TWO.apart * RINGS.size, RINGS.at[1], 0];

/** Through the grass towards you, up over the roof, then over to the paper */
const LOW = { at: [1.5, 0.9, -23.35], pitch: 0.252 };
const DOLLY = 1.7; // so far we come closer until you have called
const LOOKS_UP = 0.036; // and so much higher we look by then, so that the near ring stays whole below the upper edge
function camera(t, p) {
  const drift = glide(t, [[p.start - 1, 0], [p.done + 0.5, 1]]);
  const up = smooth(p.done + 0.46, p.careful + 0.32, t); // not before the whole call has stood for 0.8 s
  const over = smooth(p.careful + 0.44, p.paper + 0.16, t);
  const calm = glide(t, [[p.paper - 0.4, 0], [p.end + 1, 1]]);
  const at = [mix(mix(LOW.at[0], 1.5, up), 3.35, over), mix(mix(LOW.at[1], 12.9, up), 12.0, over), mix(mix(LOW.at[2] + DOLLY * drift, -11.06, up ** 1.5), -6.3, over) + 0.3 * calm];
  const lens = { at, pitch: mix(mix(LOW.pitch + LOOKS_UP * drift, -0.262, up), -0.21, over), f: 1300, near: 0.4 };
  return Object.assign(eye(lens), { up, over, lens });
}
/** For the way out: where this camera stands and looks, as the options of eye() */
export const callLens = (t, s) => camera(t, callPlan(s)).lens;
/** The point of the world that lies `deep` metres in front of a camera at [x, y] of the picture */
function behindGlass({ at, pitch, yaw, f }, x, y, deep) {
  const [right, down] = [((x - W / 2) * deep) / f, ((y - H / 2) * deep) / f];
  const [ahead, up] = [deep * Math.cos(pitch) + down * Math.sin(pitch), deep * Math.sin(pitch) - down * Math.cos(pitch)];
  return [at[0] + right * Math.cos(yaw) + ahead * Math.sin(yaw), at[1] + up, at[2] - right * Math.sin(yaw) + ahead * Math.cos(yaw)];
}

// ── you ──
function caller(c, see, t, p) {
  const [stands, y, k, deep] = see([YOU.x, 0, YOU.z]);
  if (deep < 0.8 || y - 1.8 * k > H + 40) return;
  const h = YOU.h * k;
  // you come out of the dark on the left and stop under them
  const [from, to] = [p.start + 0.02, p.start + 1.62];
  const left = -760 * (1 - glide(t, [[from, 0], [to, 1]]));
  const x = stands + left;
  if (x < -300) return;
  const [ph, amp] = [left / (0.6 * h), lin(to, to - 0.5, t)];
  const swing = amp * Math.sin(2 * Math.PI * ph);
  const calls = s2(lin(p.ask - 0.5, p.ask - 0.02, t));
  const shout = calls * (0.5 + 0.5 * Math.sin(9 * (t - p.ask)) ** 2) * s2(lin(p.ask - 0.05, p.ask + 0.1, t)) * (1 - s2(lin(p.done, p.done + 0.25, t)));
  const looks = glide(t, [[p.circling - 0.5, 0], [p.circling + 0.2, 1], [p.house - 0.3, 1], [p.house + 0.25, 0.25], [p.treatment - 0.35, 0.3], [p.treatment + 0.15, 1], [p.permit - 0.2, 0.9], [p.permit + 0.3, 0.75], [p.ask - 0.4, 0.8], [p.ask, 1]]);
  // you lean back from the feet up. A bow would cut the coat in two at the hip, and that from one picture to the next
  const body = { t, ph, amp, look: CAST.you, hair: 'short', lean: 0.12 * amp - 0.1 * (1 - amp) - 0.7 * calls - 0.12 * shout, nod: 0.2 + 0.95 * looks + 0.25 * calls, wind: 0.24 - 0.5 * amp + 0.12 * Math.sin(1.1 * t), l: 0.15, r: 1, shade: 0.85 };
  const on = (point) => onBody(point, body);
  const light = { sun: [0.9, -0.5], shine: 1, shade: 0.8, size: 122 };
  scaled(c, x, y, h / 1000, (q) => {
    const far = [mix(66, 132, calls) - 96 * swing, mix(-470, -872, calls) - 26 * Math.abs(swing)];
    fullArm(q, CAST.you, on([14, -756]), on(far), { pose: mixPose(POSE.relaxed, POSE.bowl, calls), side: 'left', yaw: mix(100, 20, calls), pitch: 0.6, roll: mix(172 + 26 * swing, 38, calls) }, { elbow: on([mix(50, 118, calls) - 50 * swing, mix(-616, -664, calls)]), ...light, shine: 0.6 });
  });
  personS(c, x, y, h, { ...body, arms: 'none' });
  scaled(c, x, y, h / 1000, (q) => {
    const near = [mix(24, 104, calls) + 96 * swing, mix(-468, -868, calls) - 26 * Math.abs(swing)];
    fullArm(q, CAST.you, on([-10, -756]), on(near), { pose: mixPose(POSE.relaxed, POSE.bowl, calls), side: 'right', yaw: mix(110, 168, calls), pitch: 0.6, roll: mix(176 - 26 * swing, 34, calls) }, { elbow: on([mix(-4, 84, calls) + 50 * swing, mix(-612, -640, calls)]), ...light });
  });
}
/** Grass and flowers right before the lens, they part before us as we come closer */
function meadow(c, see) {
  const low = (see.at[1] - LOW.at[1]) * 900;
  if (low > 420) return;
  const part = 1 + 0.42 * Math.min(1, Math.max(0, (see.at[2] - LOW.at[2]) / DOLLY));
  const random = prng(93);
  for (let i = 0; i < 74; i++) {
    const x = W / 2 + (mix(-60, W + 60, i / 73) + 30 * (random() - 0.5) - W / 2) * part;
    const middle = Math.exp(-(((x - 1080) / 420) ** 2));
    const [high, bend, wide, flower] = [(80 + 150 * random()) * (1 - 0.62 * middle) * part, 90 * (random() - 0.5), (5 + 6 * random()) * part, random()];
    const y = H + 30 + low;
    const tip = [x + bend + 6 * Math.sin(1.1 * see.time + i), y - high - 20];
    form(c, limb([[x, y], [x + 0.3 * bend, y - 0.5 * high], tip], [wide, 0.7 * wide, 1], 14), '#0c0c33', sh(x + 14, 0, x - 2, 0, '#3f5fae', 0.55));
    if (flower > 0.86) for (let n = 0; n < 5; n++) { const a = (n / 5) * 6.283 + i; form(c, circlePts(tip[0] + 9 * Math.cos(a), tip[1] + 9 * Math.sin(a), 7.5, 14), '#cfc6f4', sh(tip[0] - 12, tip[1] + 12, tip[0], tip[1], '#5d57a8', 0.8)); }
  }
}

// ── the call ──
const CALL = 'WHAT ARE YOU WAITING FOR?';
const CURVE = [[452, 574], [548, 530], [684, 526], [868, 553], [1070, 580], [1276, 570], [1462, 500], [1614, 378], [1728, 236], [1796, 122]]; // out of your hands, under the ring of the permit, up into the sky
const GROWS = 2.7; // the last letter is so many times as large as the first one
const smoothLine = (points) => { // the points are only the bends of the way
  const out = [];
  for (let i = 0; i < points.length - 1; i++) {
    const [a, b, c, d] = [points[Math.max(0, i - 1)], points[i], points[i + 1], points[Math.min(points.length - 1, i + 2)]];
    for (let n = 0; n < 12; n++) { const u = n / 12; out.push([0, 1].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u ** 3))); }
  }
  return [...out, points.at(-1)];
};
function call(c, see, t, p) {
  if (t < p.ask - 0.1 || see.up > 0.75) return;
  const base = eye({ ...LOW, at: [LOW.at[0], LOW.at[1], LOW.at[2] + DOLLY], f: 1300, near: 0.4 });
  const way = wayOf(smoothLine(CURVE));
  const style = { size: 100, font: 'serif', weight: 600 };
  const all = [...CALL].reduce((sum, letter) => sum + (letter === ' ' ? 26 : widthOf(c, letter, style)) + 2, 0);
  const g = Math.log(GROWS);
  const first = (0.985 * way.long * g) / (all * (GROWS - 1));
  const place = (x, v) => {
    const share = x / all;
    const [px, py] = way((first * all * (GROWS ** share - 1)) / g + 4, v * first * GROWS ** share);
    return see(behindGlass(base, px, py + 5 * Math.sin(1.4 * t - 5 * share), 9));
  };
  const starts = [p.ask, p.ask + 0.17, p.ask + 0.32, p.waiting - 0.02, p.waiting + 0.24];
  const word = [...CALL].map((_, i) => CALL.slice(0, i).split(' ').length - 1);
  const inWord = [...CALL].map((_, i) => i - (CALL.lastIndexOf(' ', i - 1) + 1));
  typeOn(c, place, CALL, { size: 100, sp: 0.02, align: 'left', color: '#fff3d4', a: 1 - s2(lin(0.4, 0.72, see.up)), rise: 0.35, there: (i) => s2(lin(starts[word[i]] + 0.022 * inWord[i] - 0.05, starts[word[i]] + 0.022 * inWord[i] + 0.13, t)) });
}

/** What hangs in the middle of each ring */
function names(c, own, p, t, a) {
  if (a <= 0) return;
  for (const [text, side, from, size] of [['TREATMENT', -1, p.treatment, 0.94], ['PERMIT', 1, p.permit, 1.12]]) {
    const there = s2(lin(from - 0.08, from + 0.2, t));
    if (there <= 0) continue;
    const [x, y, k] = own(middleOf(side));
    type(c, text, x, y + 0.33 * size * k - 12 * (1 - there), { size: size * k, align: 'center', color: '#eafaff', a: a * there });
  }
}

/** For the way in: the height of the horizon, and the place of a lamp on ring −1 | 1 at an angle, as [x, y, px per metre] */
export const callHorizon = (t, s) => { const see = camera(t, callPlan(s)); return see([0, see.at[1], 5000])[1]; };
export function onCallRing(t, s, side, angle) {
  const own = ringEye(camera(t, callPlan(s)));
  const [x, y, z] = middleOf(side);
  const r = (TWO.r - TWO.w / 2) * RINGS.size;
  return own([x + r * Math.cos(angle), y, z + r * Math.sin(angle)]);
}
/** For the way out: the surface of the sheet, point(u, v) → [x, y], u 0..1 across, v 0..1 from its end on the ring to its foot. off as in callRings() */
export const callSheet = (t, s, off) => sheetOnRing(ringEye(camera(t, callPlan(s))), t, { at: RINGS.at, size: RINGS.size, swing: 1.6, off });

/**
 * Both rings with what circles on them. lit 0..1 = their light · up 0..1 = how far the camera has risen: from down in the grass nobody can see who or what is on them
 * off = how far the sheet has slid off its ring · sheet = whether it is there · high = so many metres they have risen themselves
 */
export function callRings(ctx, see, t, s, { lit = 1, up = 1, off = 0, sheet = 1, high = 0 } = {}) {
  const p = callPlan(s);
  const own = ringEye(see);
  const shown = s2(lin(0.12, 0.4, up));
  const [x, y, z] = RINGS.at;
  twoRings(ctx, own, t, {
    at: [x, y + high, z], size: RINGS.size, lit: [lit, lit], there: [shown, shown * sheet], off, swing: 1 + 0.6 * s2(lin(p.paper - 0.3, p.paper + 0.2, t)), nod: mix(-0.25, 0.2, s2(lin(p.careful - 0.2, p.careful + 0.15, t))), note: 0.5 + 0.5 * Math.sin(2 * t),
  });
  for (const side of [-1, 1]) { // with 1.35 the haze of both lights keeps its grain all the way round
    const [mx, my, mz] = middleOf(side);
    evenGrain(1.35, 1, () => circling(ctx, own, { at: [mx, my + high, mz], r: TWO.r * RINGS.size, w: TWO.w * RINGS.size, angle: side * 1.1 - 0.62 * t, size: mix(0.8, 0.22, up), a: lit }));
  }
}

/** S.10 and S.11. lit 0..1 = light of the rings and of the house, for the way in */
export function callPicture(ctx, t, s, { lit = 1 } = {}) {
  const p = callPlan(s);
  const see = camera(t, p);
  see.time = t;
  see.horizon = see([0, see.at[1], 5000])[1];
  sky(ctx, see.horizon, 1);
  land(ctx, see, 1);
  sleepingLand(ctx, see);
  garden(ctx, see, HOME, { glow: lit * mix(0.55, 1, s2(lin(p.house - 0.1, p.house + 0.3, t))) });
  yourHouse(ctx, see, HOME, t, { glow: lit * mix(0.35, 1, s2(lin(p.house - 0.1, p.house + 0.3, t))), on: lit, sky: ['#7fd8f6', 0.7 * lit] });
  callRings(ctx, see, t, s, { lit, up: see.up });
  names(ctx, ringEye(see), p, t, lit * (1 - s2(lin(0.1, 0.45, see.up))));
  call(ctx, see, t, p);
  caller(ctx, see, t, p);
  meadow(ctx, see);
}
