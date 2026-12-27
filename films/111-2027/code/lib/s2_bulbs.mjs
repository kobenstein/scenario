// 2.10 and 2.15 to 2.17 · An evening in August on the runway. Dr. Weber screws bulb after bulb into the dark golden row and stands still when the sun is gone. The first ring of a year goes over him, and then only his crate stands in the grass.
// Two years and one day pass over it. The sun of that one day comes down into the first bulb, and his lamps go on, one after the other, to the horizon.
import {
  art, at as rises, blob, canvas, circlePts, clamp, form, glide, H, halo, limb, lin, memo, mix, mixHex, rgba, s2, sh, trace, W, words, xo,
} from '../../../../bausatz/index.mjs';
import { hand, handAt, mixPose, POSE, turnTo } from '../../../../bausatz/hands.mjs';
import { eye, outline, together } from './eye.mjs';
import { smooth, through, timesOf, zoomBetween } from './passage.mjs';
import { CAST } from './people.mjs';
import { yearRing } from './ring.mjs';
import { BULB, bulb, crate, LAMP, post } from './s2_bulb.mjs';
import { cutOut } from './s2_cutout.mjs';
import { lightOver, ringOfLight } from './s2_light.mjs';
import { windowAt } from './s2_rope.mjs';
import { FAR, grass, grassAtItsFoot, groundOf, inTheSky, lamps, shadowTip, skyOver, sunDisc } from './s2_row.mjs';
import { whiteCoat } from './s2_whitecoat.mjs';
import { longShadow } from './s3_teile.mjs';
import { lever, leverAt } from './switch.mjs';
import { snow } from './winter.mjs';

const RAD = Math.PI / 180;
/** Where he stands with the next bulb in 2.10, and where his crate stands all the time, in metres [x, z] */
const HE = [2.62, 0.62];
const CRATE = [3.2, 0.3];
/** The lens in front of the first lamp and behind him: distance to the lamp, the direction from the lamp to the lens, its height, how far it looks up, and where the lamp is across the screen */
const CLOSE = { away: 0.6, from: -0.34, y: 1.058, pitch: 0.132, x: 960 };
const BACK = { away: 4.22, from: 0.5486, y: 0.8, pitch: 0.0666, x: 320 };

/** When what happens in these four rows. turns = the three turns of his hand in 2.10 · done = the last bulb is in, walk = he goes on towards the sun */
export function bulbPlan(s) {
  const [first, day, years, answer, june] = [timesOf(s, '2.10', '2.11'), timesOf(s, '2.15', '2.16'), timesOf(s, '2.16', '2.17'), timesOf(s, '2.17', '2.18'), timesOf(s, '2.18', '2.19')];
  const [land, some, works] = [first.w('land'), first.w('somebody'), first.w('works')];
  const done = day.w('week');
  return {
    a: first.a, turns: [[land - 0.63, land - 0.27], [land - 0.03, land + 0.33], [some - 0.36, some]], free: some + 0.04, back: [some + 0.12, some + 1.5], raise: [some + 0.95, works - 0.02], works, b: first.b,
    day: day.a, done, walk: [done + 0.34, done + 1.95], died: day.w('died'), august: day.w('August'), gone: day.w('August') + 0.04, dayEnd: day.b,
    years: years.a, two: years.w('years'), one: years.w('one'), oneDay: years.w('day', 0), rise: years.w('results') - 0.12, landing: answer.w('answer') - 0.05,
    answer: answer.a, yes: answer.w('yes'), end: answer.b,
    fda: june.w('FDA'), until: june.w('until'), june: june.w('June'), could: june.w('could'), say: june.w('say'), no: june.w('no', 0), last: june.b,
  };
}

/** The camera around the first lamp. share 0 = close to it, 1 = back in the grass. Its distance grows evenly for the eye. */
function around(share, creep = 0) {
  const away = Math.exp(mix(Math.log(CLOSE.away), Math.log(BACK.away - creep), share));
  const from = mix(CLOSE.from, BACK.from, share);
  const at = [away * Math.sin(from), mix(CLOSE.y, BACK.y, share), -away * Math.cos(from)];
  const x = mix(CLOSE.x, BACK.x, share);
  return eye({ at, yaw: Math.atan2(-at[0], -at[2]) - Math.atan((x - W / 2) / 1500), pitch: mix(CLOSE.pitch, BACK.pitch, share), f: 1500 });
}
/**
 * The camera of 2.17 and 2.18. It starts where BACK stands, and as soon as the sun is in the first bulb it goes up like a crane and to the right, so that the row runs through the whole picture, from the lower left corner to the horizon.
 * With "yes" it stands high over the meadow. Then it sinks backwards to the dark end of the row and to the lever beside it.
 */
function risen(t, p) {
  const start = around(1);
  const [x, y, z, yaw, pitch] = glide(t, [
    [p.landing - 0.06, [...start.at, start.yaw, start.pitch]], [p.yes + 0.2, [6.9, 5.1, -8.2, -0.21, -0.062]], [p.end + 0.2, [7, 5.2, -9, -0.21, -0.066]],
    [p.end + 0.8, [4.6, 3.6, -14.4, -0.12, -0.04]], [p.end + 1.72, [1.8, 1.5, -18.2, 0.02, 0.0133]], [p.last + 1, [1.85, 1.46, -17.7, 0.02, 0.015]],
  ]);
  return eye({ at: [x, y, z], yaw, pitch, f: 1500 });
}
function camera(t, p) {
  if (t < p.day - 2) return around(s2(lin(...p.back, t)), 0.16 * smooth(p.back[1] - 0.2, p.b + 1.2, t));
  if (t < p.landing - 0.06) return around(1);
  return risen(t, p);
}
/** His field in the blue hour, seen by the camera of 2.15 that stands still, as a picture with 80 px more on every side: what lies behind the window of 2.11 to 2.14. height = of the sun in degrees */
export const fieldOutside = (height) => art(`the field outside his window ${height}`, W + 160, H + 160, (c) => {
  c.translate(80, 80);
  place(c, around(1), 0, { sky: height, left: 7, holds: (i) => (i === LAST ? null : 0) });
});

/** The colours of his coat in the low sun, and later without it. u 0..1 = how much he is only a dark shape in front of the light */
const inThisLight = (look, u) => {
  const n = Math.round(clamp(u) * 12) / 12;
  const all = (list, dark) => list.map((hex) => mixHex(hex, dark, 0.86 * n));
  const [skin, skinLit, skinDark] = look.skin;
  return { ...look, coat: [mixHex('#aca8d8', '#4a2f5e', 0.86 * n), mixHex('#ffe6c4', '#ffb878', n), mixHex('#544e9c', '#2e1d4c', n)], skin: all([mixHex(skin, '#7a4a7a', 0.25), skinLit, skinDark], '#4a2f5e'), hair: mixHex('#8e95bd', '#3b2852', n), legs: all(look.legs, '#2e1d4c'), shoe: mixHex(look.shoe, '#22163e', n) };
};

// ── 2.10, close: the bulb goes into its socket ────────────────

/** What his hand does: angle = how far it has turned round the bulb, open 0..1 = its fingers let go to take a new hold, turned = radians the bulb has been turned, out = how far it still stands out (1 = on the first thread) */
function screwing(t, p) {
  const { turns, free } = p;
  let [angle, open, turned] = [-0.5, 0, 0];
  turns.forEach(([from, to], n) => {
    const share = s2(lin(from, to, t));
    turned += share;
    if (t >= from) angle = mix(-0.5, 0.5, share);
    const next = turns[n + 1]?.[0];
    if (next && t > to) {
      const way = lin(to, next, t);
      angle = mix(0.5, -0.5, s2(way));
      open = Math.sin(Math.PI * way);
    }
  });
  open = Math.max(open, smooth(free - 0.02, free + 0.2, t));
  const coming = 1 - s2(lin(turns[0][0] - 0.62, turns[0][0] - 0.1, t));
  return { angle, open, turned: turned * 1.5 + 0.2, out: 1 - turned / turns.length + 0.55 * coming };
}

/** The sleeve of the big arm: a striped shirt cuff, then the white coat. wrist = [x, y], fore = direction from the hand to the elbow in radians, size as for hand() */
function sleeve(ctx, [wx, wy], fore, size) {
  const [dx, dy] = [Math.cos(fore), Math.sin(fore)];
  const u = size / 500;
  const put = (back, aside) => [wx + u * (back * dx - aside * dy), wy + u * (back * dy + aside * dx)];
  const [base, lit, dark] = ['#bab6e2', '#fff1da', '#5b55a4'];
  const cuff = (c) => blob(c, [put(-30, -86), put(-38, -40), put(-40, 10), put(-36, 58), put(-26, 90), put(60, 104), put(60, -102)], { k: 0.5 });
  form(ctx, cuff, '#dfe3fb', (c) => {
    for (let i = -4; i <= 5; i++) form(c, limb([put(-44, i * 20 + 3), put(70, i * 22 + 3)], [3.2 * u, 3.2 * u], 4), '#5f78cc'); // the striped shirt he wears in the clip
  }, sh(...put(0, 108), ...put(0, 10), dark, 0.7), sh(...put(64, 0), ...put(4, 0), '#3c3884', 0.65));
  const cloth = [put(16, -112, 1), put(6, -50), put(4, 10), put(10, 66), put(22, 114), put(150, 132), put(400, 158), put(800, 196), put(1500, 250), put(1500, -240), put(800, -186), put(400, -148), put(150, -126)];
  form(ctx, (c) => blob(c, cloth, { k: 0.5 }), base, sh(...put(420, 168), ...put(420, 6), dark, 0.95), sh(...put(420, -164), ...put(420, -52), lit, 1), sh(...put(6, 0), ...put(60, 0), dark, 0.35), (c) => {
    for (const [from, aside, long, bend, thick] of [[60, -60, 150, 26, 6], [120, 34, 190, -40, 8], [250, -96, 170, 70, 7], [330, 86, 210, -84, 9], [520, -70, 230, 96, 10], [640, 120, 240, -110, 11]]) {
      form(c, limb([put(from, aside), put(from + long * 0.5, aside + bend * 0.72), put(from + long, aside + bend)], [thick * u, thick * 0.7 * u, 0.8], 16), rgba(dark, 0.62));
      form(c, limb([put(from + 8, aside - 10), put(from + long * 0.5 + 6, aside + bend * 0.72 - 11), put(from + long, aside + bend - 8)], [thick * 0.8 * u, thick * 0.6 * u, 0.8], 16), rgba(lit, 0.5));
    }
    form(c, limb([put(40, -116), put(32, -50), put(30, 12), put(36, 70), put(46, 118)], [2.2 * u, 2.2 * u, 2.2 * u], 30), rgba(dark, 0.55)); // the seam along its edge
    const [bx, by] = put(74, 58);
    form(c, circlePts(bx, by, 11 * u, 24), '#8a84c6', sh(bx - 8 * u, by - 8 * u, bx + 3 * u, by + 3 * u, '#efeaff', 0.8));
  });
}

/** How he holds the neck of the glass: the palm is behind it, the fingertips come round its left edge to us, the thumb lies across its front */
const ROUND_THE_NECK = mixPose(POSE.phone, POSE.mug, 0.6);
/** The first lamp from close by, with his hand: (x, y) = the middle of its socket, k = px per metre */
function bulbInHand(ctx, t, p, see) {
  const [x, y, k] = see([0, LAMP.high, 0]);
  const [, foot] = see([0, 0, 0]);
  const now = screwing(t, p);
  const dip = clamp((see.at[1] - LAMP.high) / see([0, LAMP.high, 0])[3], 0, 0.6);
  const light = { sun: [-1, 1], tone: '#ffcf8a', dip };
  post(ctx, x, y, k, { ...light, part: 'back' });
  const end = y + ((BULB.thread - 64 * now.out) * k) / 1000;
  const leaving = s2(lin(p.free + 0.1, p.free + 0.62, t));
  const size = 0.212 * k;
  const visible = leaving < 1 && x < W + 1200;
  let arm = null;
  if (visible) {
    const [c, n] = [Math.cos(now.angle), Math.sin(now.angle)];
    const round = ([a, b, d]) => [a * c - d * n, b, a * n + d * c]; // the hand goes round the upright axis of the bulb
    const up = round([-0.9, -0.38, -0.16]);
    const pose = mixPose(ROUND_THE_NECK, POSE.open, 0.5 * now.open);
    const options = { look: { ...CAST.weber, skin: ['#d9966f', '#ffd9a8', '#8c4a5c'] }, pose, side: 'right', ...turnTo(up, round([-0.2, 0.2, 0.95])), sleeve: false, l: 1, r: 0.1, top: 0.25, shade: 0.8, lines: 0.6, t };
    const here = handAt(0, 0, size, options);
    const goal = [x + (0.05 * now.open - 0.02) * k + 0.56 * k * leaving, end - 0.104 * k + 0.012 * k * now.open + 0.3 * k * leaving];
    const at = [goal[0] - here.grip.x, goal[1] - here.grip.y];
    arm = { at, options, wrist: [at[0] + here.wrist[0], at[1] + here.wrist[1]], fore: Math.atan2(-up[1] + 0.1, -up[0]) };
    hand(ctx, ...at, size, { ...options, only: 'behind' });
  }
  bulb(ctx, x, end, k, { ...light, turn: now.turned, sky: '#c9c4f2', body: mix(0.34, 0.16, leaving) }); // the glass is a little milky, so that one sees what is behind it and what is in front
  post(ctx, x, y, k, { ...light, down: foot - y });
  if (arm) {
    hand(ctx, ...arm.at, size, { ...arm.options, only: 'before' });
    sleeve(ctx, arm.wrist, arm.fore, size);
  }
}

// ── the place ─────────────────────────────────────────────────

/**
 * Everything in front of the lens. sky = height of the sun in degrees for all colours, sun = { az, up in degrees, r, power, low } or null · holds, lit = as in lamps() · left = bulbs in the crate, grown 0..1 = higher grass, old = grey wood
 * among(ctx) is drawn after the lamps from number `split` on, before the nearer ones · snow 0..1 · nearest = false: the first lamp is drawn by somebody else
 */
export function place(ctx, see, t, { sky, sun = null, side = -1, snow = 0, holds = () => 0, lit = () => 0, left = 15, grown = 0, old = 0, drift = 0, split = 0, among = null, nearest = true, from = 0, cratesShown = true, gust = 1, over = null, below = 0, shining = 0 }) {
  skyOver(ctx, see, t, { height: sky, drift, below });
  if (sun) sunDisc(ctx, ...inTheSky(see, sun.az, sun.up * RAD).slice(0, 2), sun.r ?? 72, sun.power ?? 1, sun.low ?? 0);
  over?.(ctx);
  groundOf(ctx, see, t, { height: sky, snow, shining });
  const light = sun ? [sun.az, sun.up] : [0.4, 12];
  const shades = clamp((sky + 2) / 6);
  const row = { holds, lit, sun: light, side, height: sky, snow, shadows: shades };
  const gold = (x, z) => {
    const n = Math.round(z / LAMP.step);
    return clamp(lit(n) * (1.2 - Math.hypot(x, z - n * LAMP.step) / 2.5));
  };
  const shine = [0, 1, 2].some((i) => lit(i) > 0) ? gold : null;
  const along = shining > LAMP.step ? (z) => clamp((shining + 1 - z) / 5) * clamp(1 + z / 8) * smooth(LAMP.step, 3 * LAMP.step, shining) : null; // the more lamps are lit, the further their light runs over the meadow
  const blades = { height: sky, snow, grown, gust, lamp: shine, along };
  const itsCrate = () => {
    if (!cratesShown) return;
    const [cx, cy, k] = see([CRATE[0], 0, CRATE[1]]);
    if (shades > 0) {
      const [tx, ty] = shadowTip(see, CRATE, 0.45, light);
      const [w, top] = [0.46 * k, 0.55];
      form(ctx, [[cx - w, cy], [cx + w, cy], [mix(cx, tx, top) + w * 1.1, mix(cy, ty, top)], [mix(cx, tx, top) - w * 1.1, mix(cy, ty, top)]], rgba('#120d3e', 0.5 * shades));
    }
    const warm = clamp(0.75 * lit(0) + 0.35 * lit(1));
    const tone = mixHex('#ffcf8a', '#fff6e2', Math.round(8 * smooth(12, 34, sky)) / 8); // white at noon
    crate(ctx, see, CRATE, { left, sun: [side, 0.25 + 0.75 * clamp((sky + 3) / 9)], tone, night: clamp((3 - sky) / 11), warm, old, snow });
    grassAtItsFoot(ctx, see, [CRATE[0], CRATE[1] - 0.34], 1.12, blades);
  };
  const cut = split * LAMP.step + 1;
  const behind = cut < CRATE[1]; // what `among` draws stands nearer to us than the crate
  lamps(ctx, see, { ...row, from: Math.max(from, split + 1) });
  if (behind) {
    grass(ctx, see, t, { ...blades, from: CRATE[1] });
    itsCrate();
    grass(ctx, see, t, { ...blades, from: cut, to: CRATE[1] });
  } else grass(ctx, see, t, { ...blades, from: cut });
  among?.(ctx);
  const first = nearest ? from : Math.max(from, 1);
  if (split >= first) lamps(ctx, see, { ...row, from: first, to: split });
  grass(ctx, see, t, { ...blades, to: cut });
  if (!behind) itsCrate();
}

/** He stands with his back to us and holds the next bulb up to the sun */
function heLooksThrough(ctx, see, t, p) {
  const [x, y, k] = see([HE[0], 0, HE[1]]);
  if (x > W + 0.9 * k) return;
  const h = 1.8 * k;
  const up = s2(lin(...p.raise, t));
  const sway = 5 * Math.sin(1.3 * t);
  const palm = [mix(-60, -304, up) + 0.4 * sway * up, mix(-560, -838, up) - 70 * Math.sin(Math.PI * up)];
  const [tx, ty] = shadowTip(see, HE, 1.8, [0, 11]);
  const look = inThisLight(CAST.weber, 0.16);
  longShadow(ctx, [x, y], [tx, ty], h, (c, flat) => whiteCoat(c, 0, 0, 1000, { t, look: flat, left: null }), { colour: '#120d3e', a: 0.5 });
  const [px, py] = [x + (palm[0] * h) / 1000, y + (palm[1] * h) / 1000];
  const tilt = 0.1 * Math.sin(1.7 * (t - p.works)) * up;
  bulb(ctx, px + 0.004 * k, py + 0.03 * k, k, { turn: 0.6 * Math.sin(1.2 * t), sun: [-0.99, 1], tone: '#ffe2a6', sky: '#ffe9c4', body: 0.1, tilt });
  whiteCoat(ctx, x, y, h, {
    t, look, l: 1, r: 0.3, shade: 0.85, turn: -0.34 * up, away: 1, nod: -0.1 * up, lean: -4 * up, wind: -5 + 4 * Math.sin(1.6 * t), hair: 'short',
    left: { palm, bend: 1, far: true, how: { pose: mixPose(POSE.bowl, POSE.mug, 0.55), side: 'left', yaw: 176, pitch: 6, roll: mix(-34, -10, up) + 0.5 * sway } }, right: 'pocket',
  });
}

/** Where the sun stands in 2.10: just behind the bulb he holds up */
const LOW = { az: -0.034, up: 12.6 };
/** The sun of 2.10 on the screen at time t: { x, y, r } in px */
export function sunBehindTheBulb(t, s) {
  const [x, y] = inTheSky(camera(t, bulbPlan(s)), LOW.az, LOW.up * RAD);
  return { x, y, r: 74 };
}

/** 2.10 */
export function bulbsPicture(ctx, t, s, { arm = true } = {}) {
  const p = bulbPlan(s);
  const see = camera(t, p);
  place(ctx, see, t, {
    sky: 10.5, sun: { ...LOW, r: 74, low: 0.2 }, nearest: false, holds: () => null, left: t > p.back[0] ? 14 : 15, split: 0,
    among: (c) => { if (arm) bulbInHand(c, t, p, see); if (t > p.back[0]) heLooksThrough(c, see, t, p); },
  });
}

// ── 2.15: the last bulb, and the sun goes down ────────────────

/** The number of the last lamp that has no bulb yet, and where the sun goes down that evening, in radians from the row: exactly behind him */
const LAST = 5;
const SUNSET = -0.1;

/** The height of the sun in degrees from 2.15 on into the first dusk of 2.16, and how much of its light is still in the sky, 0..1 */
const evening = (t, p) => ({
  up: glide(t, [[p.day - 0.6, 7.4], [p.day + 0.5, 6.2], [p.gone - 0.12, -3], [p.gone + 0.9, -7], [p.years + 0.9, -10.5]]),
  left: 1 - smooth(p.years - 0.1, p.years + 1, t),
});

/**
 * He, far away beside the last lamp, always whole and at his own pace: he screws its bulb in, lets his arm sink, goes a few steps on towards the light and stands still. The lower the sun, the more he is only a dark shape in front of it.
 * What place() needs for it: { split, holds, among }
 */
function himself(see, t, p) {
  const working = 1 - smooth(p.done, p.done + 0.44, t);
  const way = 1.9 * smooth(...p.walk, t);
  const walks = smooth(p.walk[0], p.walk[0] + 0.3, t) * (1 - smooth(p.walk[1] - 0.45, p.walk[1], t));
  const z = LAST * LAMP.step + 0.12 + way;
  const turning = Math.sin(2.6 * (t - p.day)) * working;
  return {
    split: LAST, holds: () => 0,
    among: (c) => {
      const [x, y, k] = see([0.56, 0, z]);
      const h = 1.8 * k;
      const { up } = evening(t, p);
      const [tx, ty] = shadowTip(see, [0.56, z], 1.8, [SUNSET, Math.max(5, up)]);
      const hand = { palm: [mix(-140, -262, working) + 4 * turning, mix(-452, -640, working)], bend: 1, how: { pose: mixPose(POSE.relaxed, POSE.mug, working), side: 'left', yaw: 170, pitch: 0, roll: mix(-172, -62, working) + 16 * turning } };
      const pose = { t, look: inThisLight(CAST.weber, mix(0.34, 1, smooth(p.day, p.died + 0.2, t))), l: 1, r: 0.7, shade: 0.85, ph: way / 1.08, amp: 0.9 * walks, turn: -0.3 * working, wind: -4 + 3 * Math.sin(1.4 * t), left: working > 0.02 ? hand : 'down', right: 'down' };
      if (up > 0) longShadow(c, [x, y], [tx, ty], h, (q, flat) => whiteCoat(q, 0, 0, 1000, { ...pose, look: flat }), { colour: '#120d3e', a: 0.5 * clamp(up / 3) });
      whiteCoat(c, x, y, h, pose);
    },
  };
}

/** The sun of 2.15 on the screen at time t: [x, y] */
export const sunOfAugust = (t, s) => inTheSky(around(1), SUNSET, evening(t, bulbPlan(s)).up * RAD).slice(0, 2);

/** 2.15 */
export function augustPicture(ctx, t, s) {
  const p = bulbPlan(s);
  const see = camera(t, p);
  const { up, left } = evening(t, p);
  place(ctx, see, t, { sky: up, sun: { az: SUNSET, up, r: 88, low: clamp((8 - up) / 8), power: left }, left: 7, drift: 26 * (t - p.day), ...himself(see, t, p) });
  const word = 1 - smooth(p.dayEnd - 0.24, p.dayEnd - 0.01, t); // the month goes with the light, before the first year comes
  if (t < p.august - 0.1 || word <= 0) return;
  ctx.save();
  ctx.globalAlpha *= word;
  words(ctx, t, [{ w: 'AUGUST', t: p.august }], 1180, 372, { size: 176, align: 'center' });
  ctx.restore();
}

// ── 2.16: two rings and one day ───────────────────────────────

/** How large a year has become that started at `from`, in px. It comes slowly out of the distance and passes us. */
const spread = (t, from) => (t <= from ? 0 : 640 * (t - from) ** 2.1);
/** The field without him, two years long, seen by the camera that stands still: painted once */
const FIELD = { left: 7, lit: () => 0, holds: () => 0 };
const season = (name, more) => art(`the field of the row, ${name}`, W + 160, H + 160, (c) => {
  c.translate(80, 80);
  place(c, around(1), 0, { sky: -10.5, ...FIELD, ...more });
});

/** The one day after the two years: where the sun is on its way (x, y, r in px), and its height in degrees as the colours take it */
function oneDay(t, p, see) {
  const u = lin(p.rise, p.landing, t);
  const share = mix(u, smooth(0, 1, u), 0.5);
  const [bx, by, bk] = see([0, LAMP.high, 0]);
  const goal = [bx, by - 0.158 * bk];
  const horizon = inTheSky(see, 0, 0)[1];
  const [middle, high] = [1040, 545];
  const last = Math.PI - Math.asin((horizon - goal[1]) / high); // the angle on its way at which it is as high as the first bulb
  const wide = (middle - goal[0]) / -Math.cos(last);
  const angle = mix(-0.16, last, share);
  const small = smooth(0.8, 1, u);
  return { x: middle + wide * Math.cos(angle), y: horizon - high * Math.sin(angle), r: mix(74, 0.1 * bk, small), sky: -11 + 47 * clamp(Math.sin(Math.PI * smooth(0.02, 0.98, share))) ** 0.85, power: smooth(0, 0.06, u) * (1 - smooth(p.landing, p.landing + 0.14, t)), small };
}

/** A place for words in the sky with soft edges. What passes behind them fades out there. wide, high = half its size in px */
const room = (wide, high) => art(`room for words ${wide} ${high}`, 2 * wide, 2 * high, (c) => {
  c.translate(wide, high);
  c.scale(1, high / wide);
  const soft = c.createRadialGradient(0, 0, 0, 0, 0, wide);
  for (const [at, a] of [[0, 1], [0.62, 1], [0.8, 0.5], [1, 0]]) soft.addColorStop(at, `rgba(0,0,0,${a})`);
  c.fillStyle = soft;
  c.fillRect(-wide, -wide, 2 * wide, 2 * wide);
});

/** 2.16 */
export function yearsPicture(ctx, t, s) {
  const p = bulbPlan(s);
  const see = camera(t, p);
  const [cx, cy] = inTheSky(see, SUNSET, 0); // the years begin where the sun went down, and there he stood: when the first ring has gone over him, he is not there any more
  const rings = [spread(t, p.years - 0.14), spread(t, p.one - 0.26)];
  /** What lies inside the ring of a year that has grown to r */
  const within = (r, draw) => {
    if (r < 1) return;
    if (r > 1500) draw(ctx);
    else cutOut(ctx, (c) => c.arc(cx, cy, r, 0, 7), draw);
  };
  const [first, second] = rings;
  const dusk = evening(t, p);
  if (first < 1500) place(ctx, see, t, { ...FIELD, sky: dusk.up, sun: { az: SUNSET, up: dusk.up, r: 88, low: 1, power: dusk.left }, drift: 26 * (t - p.day), ...(first < 200 ? himself(see, t, p) : {}) });
  const winter = (seed) => (c) => {
    c.drawImage(season('winter', { snow: 1, old: 0.5 }), -80, -80);
    snow(c, t, { amount: 1, count: 110, wind: -60, seed, a: 0.8 });
  };
  if (first * 0.5 < 1500) within(first, winter(3));
  if (second < 1500) within(first * 0.5, (c) => c.drawImage(season('second summer', { grown: 0.5, old: 0.6 }), -80, -80));
  if (second * 0.5 < 1500) within(second, winter(8));
  const sun = oneDay(t, p, see);
  const side = clamp((sun.x - cx) / 420, -1, 1) || 0.05;
  within(second * 0.5, (page) => {
    const lit = smooth(p.landing - 0.1, p.landing + 0.08, t);
    place(page, see, t, {
      ...FIELD, sky: sun.sky, grown: 0.7, old: 1, side, drift: 90 * lin(p.rise, p.landing, t), lit: (i) => (i === 0 ? lit : 0), shining: 1.5 * lit,
      sun: null, over: (c) => { if (t > p.rise) sunDisc(c, sun.x, sun.y, sun.r, sun.power, clamp((14 - sun.sky) / 22)); },
    });
  });
  // the rings and the edges of the melting snow, on a sheet of their own: behind the words they fade out
  if (rings.some((r) => r >= 3 && r * 0.5 <= 1400)) {
    const [sheet, layer] = memo('the rings of the two years', () => canvas(W + 160, H + 160));
    layer.reset();
    layer.translate(80, 80);
    for (const r of [first * 0.5, second * 0.5]) {
      if (r < 2 || r > 1400) continue;
      for (const [wide, a] of [[26, 0.12], [9, 0.3], [2.5, 0.7]]) {
        layer.lineWidth = wide;
        layer.strokeStyle = rgba('#dfe6ff', a);
        layer.beginPath();
        layer.arc(cx, cy, r, 0, 7);
        layer.stroke();
      }
    }
    for (const r of [first, second]) {
      if (r < 3 || r > 2300) continue;
      layer.save();
      layer.globalAlpha *= clamp(r / 30) * (1 - smooth(1500, 2250, r)); // its light still reaches into the picture when the ring itself has passed us
      yearRing(layer, cx, cy, r, { gold: 1, marks: 1, glow: 0.7 });
      layer.restore();
    }
    layer.setTransform(1, 0, 0, 1, 0, 0);
    layer.globalCompositeOperation = 'destination-out';
    for (const [x, y, wide, high, share] of [[1118, 212, 470, 190, lin(p.years - 0.1, p.years + 0.15, t)], [1124, 386, 330, 130, lin(p.one - 0.2, p.one, t)]]) {
      if (share <= 0) continue;
      layer.globalAlpha = 0.76 * share; // only dimmed: a ring that ends in the empty sky looks broken
      layer.drawImage(room(wide, high), 80 + x - wide, 80 + y - high, 2 * wide, 2 * high);
    }
    ctx.drawImage(sheet, -80, -80, W + 160, H + 160);
  }
  const shown = 1 - smooth(p.rise + 0.5, p.rise + 0.95, t);
  if (shown > 0) {
    ctx.save();
    ctx.globalAlpha *= shown;
    for (const [dx, dy, more] of [[4, 6, { color: rgba('#0a0c34', 0.6) }], [0, 0, {}]]) { // a shadow under the letters, because the rings pass behind them
      words(ctx, t, [{ w: '2', t: p.years }, { w: 'YEARS', t: p.two }], 1120 + dx, 290 + dy, { size: 184, align: 'center', lead: 0, ...more });
      words(ctx, t, [{ w: '+', t: p.one }, { w: '1', t: p.one }, { w: 'DAY', t: p.oneDay }], 1120 + dx, 424 + dy, { size: 120, align: 'center', lead: 0, ...more });
    }
    ctx.restore();
  }
}

// ── 2.17: the answer ──────────────────────────────────────────

/** When lamp number i goes on: the first with the sun, then the next ones one by one, faster and faster, and with "yes" the light is at the horizon */
const goesOn = (i, p) => (i <= 0 ? p.landing : p.answer + 0.1 + (p.yes - p.answer - 0.12) * (1 - Math.exp(-i / 4.2)));
const litAt = (i, t, p) => (i < 0 ? 0 : i === 0 ? smooth(p.landing - 0.1, p.landing + 0.08, t) : smooth(goesOn(i, p) - 0.03, goesOn(i, p) + 0.16, t));
/** How many metres of the row are lit */
const litTo = (t, p) => {
  const share = (t - p.answer - 0.1) / (p.yes - p.answer - 0.12);
  return share <= 0 ? 1.5 * litAt(0, t, p) : LAMP.step * Math.min(FAR, 0.6 - 4.2 * Math.log(Math.max(1e-7, 1 - share)));
};

/** The light that rises behind the row when it is complete, and the word itself */
export function yes(ctx, see, t, p, a = 1) {
  const [cx, cy] = inTheSky(see, 0, 0);
  const come = smooth(p.yes - 0.26, p.yes + 0.36, t) * a;
  if (come <= 0) return;
  halo(ctx, cx, cy, 1500, '#e8805a', 0.8 * come, { flat: 0.56, grain: 0.3 });
  halo(ctx, cx, cy, 760, '#ffb350', 0.75 * come, { flat: 0.56, grain: 0.25 });
}

/** 2.17. words 0..1 = how much of YES is still there, more = what 2.18 adds to the place */
export function answerPicture(ctx, t, s, { see = null, word = 1, more = {} } = {}) {
  const p = bulbPlan(s);
  const lens = see ?? camera(t, p);
  const sun = oneDay(t, p, lens);
  place(ctx, lens, t, {
    ...FIELD, sky: -12, grown: 0.7, old: 1, side: -1, drift: 90, from: -3, below: 0.7 * smooth(p.yes - 0.26, p.yes + 0.5, t), lit: (i) => litAt(i, t, p), shining: litTo(t, p), ...more,
    over: (c) => { if (sun.power > 0) sunDisc(c, sun.x, sun.y, sun.r, sun.power, 0.6); yes(c, lens, t, p); more.over?.(c); },
  });
  for (let i = 0; i < 9; i++) { // every lamp greets the next one with a short flash
    const u = lin(goesOn(i, p), goesOn(i, p) + 0.42, t);
    if (u <= 0 || u >= 1) continue;
    const [x, y, k] = lens([0, LAMP.high + 0.158, i * LAMP.step]);
    halo(ctx, x, y, k * (0.5 + 0.9 * u), '#ffdc92', 0.85 * smooth(0, 0.24, u) * (1 - u) ** 1.4, { grain: 0 });
  }
  if (t > p.yes - 0.1 && word > 0) {
    ctx.save();
    ctx.globalAlpha *= word;
    words(ctx, t, [{ w: 'YES', t: p.yes }], 590, 392, { size: 360, align: 'center', lead: 0.06, dur: 0.36 });
    ctx.restore();
  }
}

// ── 2.18: the last piece stays dark ───────────────────────────

/** The copper lever beside the dark end of the row */
const LEVER = leverAt([4.75, -9.7], 0.4);

/** The two stones under the lever and the board on them, as [[out], [up], [right]] in its own metres */
const STONES = [[[-0.75, 0.75], [0, 0.34], [-1.62, 1.92]], [[-0.6, 0.5], [0.34, 0.42], [-1.45, 1.75]]];
const ITS_BOARD = [[-0.2, 0], [0.42, 3.72], [-1.3, 1.6]];
/** The stones were made for snow beside a lit row. Here it is night in the grass, so they take the dark of the meadow, and the board in front of them keeps its light. */
function stonesAtNight(c, see) {
  const hull = ([out, up, right]) => outline(out.flatMap((o) => up.flatMap((u) => right.map((r) => see(LEVER.put([o, u, r]))))));
  c.save();
  c.beginPath();
  c.rect(-400, -400, W + 800, H + 800);
  trace(c, hull(ITS_BOARD));
  c.clip('evenodd');
  c.globalCompositeOperation = 'source-atop';
  form(c, together(STONES.map(hull)), rgba('#1b1650', 0.74));
  c.restore();
}

/** The camera of 2.18 at time t */
export const lensAtTheLever = (t, s) => camera(t, bulbPlan(s));

/** 2.18: we have gone back so far that the dark end of the row stands in front of us, and beside it the lever that nobody has thrown yet. see = another camera, word 0..1 = how much of the writing in the sky is there */
export function juneFirst(ctx, t, s, { see: other = null, word = 1 } = {}) {
  const p = bulbPlan(s);
  const see = other ?? camera(t, p);
  const tells = smooth(p.june - 0.12, p.june + 0.12, t) * (1 - smooth(p.june + 0.5, p.june + 1.1, t));
  const refuses = smooth(p.no - 0.1, p.no + 0.1, t) * (1 - 0.6 * smooth(p.no + 0.5, p.no + 1, t));
  const hopes = 0.9 * (1 - smooth(p.could + 0.06, p.no, t)); // the light of YES is still there, and with "no" it has gone over to the other word
  const tremble = lin(p.no - 0.08, p.no + 0.7, t);
  const angle = -0.075 * Math.sin(Math.PI * Math.min(1, 1.6 * tremble)) + 0.03 * (1 - tremble) * Math.sin(46 * (t - p.no)) * (tremble > 0 ? 1 : 0);
  answerPicture(ctx, t, s, {
    see, word: 1 - smooth(p.end - 0.03, p.end + 0.17, t),
    more: {
      from: -8, split: -5,
      among: (c) => {
        const [x, , k, deep] = see(LEVER.put([0, 0, 0]));
        if (deep < 1 || x > W + 2 * k) return;
        lever(c, see, LEVER, { angle, yes: hopes, no: 0.85 * refuses, date: 1, dateText: ['BY', 'JUNE 28'], t });
        stonesAtNight(c, see);
        const [px, py] = see(LEVER.put([0, 2.07, 0.58]));
        halo(c, px, py, 1.5 * k, '#ffb350', 0.75 * tells, { grain: 0.2 });
        for (const [px2, z, grown] of [[4.95, -10.7, 3.9], [4.7, -11.1, 3.4], [4.4, -11.5, 2.6]]) grassAtItsFoot(c, see, [px2, z], 5, { height: -12, grown }); // it has stood here for two summers
      },
    },
  });
  if (word <= 0) return;
  ctx.save();
  ctx.globalAlpha *= word;
  words(ctx, t, [{ w: 'FDA', t: p.fda }], 560, 300, { size: 230, align: 'center', lead: 0 });
  words(ctx, t, [{ w: 'IT', t: p.could - 0.16 }, { w: 'COULD', t: p.could }, { w: 'SAY', t: p.say }, { w: 'NO', t: p.no }], 560, 414, { size: 92, align: 'center', lead: 0.1 });
  ctx.restore();
}

// ── ways ──────────────────────────────────────────────────────

/** 2.09 → 2.10: we go towards the light in your window. It grows round, and it is the glass of the bulb in his hand, filled with the light of an evening. */
export const windowIsTheBulb = {
  k: 'fn',
  lead: 0.44,
  dur: 1.14,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const pane = windowAt(t, s);
    const p = bulbPlan(s);
    const see = camera(t, p);
    const [bx, by, bk] = see([0, LAMP.high, 0]);
    const glass = { x: bx, y: by + ((BULB.thread - 64 * screwing(t, p).out - BULB.middle) * bk) / 1000, r: 0.1 * bk };
    const now = zoomBetween({ x: pane.x, y: pane.y, r: pane.w }, glass, smooth(0, 0.66, u));
    const open = smooth(0.3, 0.97, u); // the evening runs out of the glass in a circle, over the night
    if (open < 1) through(ctx, { x: pane.x, y: pane.y, r: pane.w }, now, before);
    if (open > 0) {
      const far = mix(0.9 * now.r, 2200, open ** 1.7);
      lightOver(ctx, 'the evening round the bulb', (c) => through(c, glass, now, after), ringOfLight(now.x, now.y, 0, 0.9 * far, 0.26 * far));
    }
    const round = smooth(0.05, 0.62, u);
    const there = smooth(0.02, 0.2, u) * (1 - smooth(0.6, 0.98, u));
    const flat = pane.h / pane.w;
    const patch = Array.from({ length: 96 }, (_, i) => {
      const a = (i / 96) * 2 * Math.PI;
      const [c, n] = [Math.cos(a), Math.sin(a)];
      const box = Math.min(1 / Math.max(Math.abs(c), 1e-6), flat / Math.max(Math.abs(n), 1e-6));
      const r = now.r * mix(box, 1, round);
      return [now.x + r * c, now.y + r * n];
    });
    ctx.save();
    ctx.globalAlpha *= there;
    halo(ctx, now.x, now.y, 3.4 * now.r, '#e8805a', 0.6, { grain: 0.3 });
    form(ctx, patch, '#ffd689', sh(now.x, now.y + now.r, now.x, now.y - 0.3 * now.r, '#f0a052', 0.7), sh(now.x - now.r, now.y - now.r, now.x, now.y, '#fff3cd', 0.7));
    ctx.restore();
    return undefined;
  },
};
