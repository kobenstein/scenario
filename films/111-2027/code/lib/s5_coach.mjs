// 5.31, in the evening · The same pipe is the mast of a floodlight. Its light opens like a fan, and in the light lies the football field of his school.
// He is the coach: he whistles, one of his players throws him the ball, and he holds it in the crook of his arm like a baby.
// Metres: x to the right, y up, z away from us, our place on the side line at 0.
import { blob, circlePts, clamp, form, H, limb, mix, mixHex, P, prng, rgba, s2, scaled, sh, W, words } from '../../../../bausatz/index.mjs';
import { mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { joint } from '../../../../bausatz/person-parts.mjs';
import { eye } from './eye.mjs';
import { smooth } from './passage.mjs';
import { CAST } from './people.mjs';
import { body, RIGHT, turnedBetween } from './s5_body.mjs';
import { stand } from './s5_family.mjs';
import { stride } from './s5_run.mjs';
import { openSky, pipeOnScreen, siteWorld, steamPlan, warmAir } from './s5_steam.mjs';
import { bank, beamOf, beams, football, grownFrom, teamCap, tube } from './s5_steel.mjs';
import { byDay, deepen, once } from './s5_teile.mjs';

const TURN = 2 * Math.PI;
const F = 1500;
const EYE = 1.15;
/** The mast at the end, on the screen. Its lamps hang at the same place in 5.32 */
export const MAST = { x: 1712, top: 206, foot: 634, r: 5.4 };
const LAMPS = 150; // px, how wide the bank is at the end
const HIM = { x: -1.02, z: 2.8, h: 1.96 };
const YARDS = 4.572; // five of them
const FIELD = { near: 5.2, far: 46 };
const DEEP = 0.5; // how deep this evening is, see deepen()

export function coachPlan(s) {
  const p = steamPlan(s);
  const caught = p.football + 0.34;
  return { ...p, caught, thrown: caught - 0.64, blows: p.coaches - 0.02 };
}
const WAY = 0.84; // seconds from the pipe to the mast on the other side of the field
/** The mast on the screen: first exactly his pipe, then far away on the other side of the field */
export function mastAt(t, p) {
  const from = pipeOnScreen(Math.min(t, p.side), p);
  const u = s2(clamp((t - p.side) / WAY));
  return Object.fromEntries(['x', 'top', 'foot', 'r'].map((key) => [key, mix(from[key], MAST[key], u)]));
}
/** The camera turns to the left while the light opens: so many px the field still lies further left, and the coach comes in from there */
const panAt = (t, p) => mastAt(t, p).x - MAST.x;
/** The lamps grow out of the steam and go on with the word. Once they flicker */
const lampsOn = (t, p) => { const u = t - p.side; return u < 0 ? 0 : clamp(u / 0.05) * (1 - 0.6 * smooth(0.07, 0.11, u) * (1 - smooth(0.12, 0.17, u))); };
function lamps(ctx, t, p, glow = 1) {
  const there = s2(clamp((t - p.side + 0.52) / 0.4));
  if (there <= 0) return;
  const { x, top, r } = mastAt(t, p);
  bank(ctx, x, top + 4, there * mix(LAMPS, 26 * r, 1 - s2(clamp((t - p.side) / WAY))), lampsOn(t, p), { glow });
}

// ── the field ──
/** rise = so many metres we have gone up already on our way to the fourth floor of 5.32 */
const sees = (t, p, rise = 0) => eye({ at: [0, EYE + rise, 0], f: F, cx: W / 2 + panAt(t, p), cy: mastAt(t, p).foot - 34, near: 0.4 });
const horizonOf = (see) => see([0, see.at[1], 9])[1];
const quad = (see, points) => points.map((point) => see(point).slice(0, 2));
/** The land behind the field: trees and a water tower against the last light, y = 0 at the horizon */
function land(ctx) {
  const wide = W + 860; // so far to the right that nothing is missing while the camera still turns
  const tops = once('trees behind the football field', () => { const random = prng(5310); return Array.from({ length: 98 }, (_, i) => [-130 + 30 * i + 14 * random(), 13 + 13 * random() + 14 * Math.max(0, Math.sin(i * 0.31)), 18 + 13 * random()]); });
  form(ctx, (c) => { c.moveTo(-160, 10); c.lineTo(-160, -34); for (let i = 0; i <= 29; i++) c.lineTo(-160 + 102 * i, -40 - 15 * Math.sin(i * 0.8 + 1) - 8 * Math.sin(i * 2.1)); c.lineTo(-160 + 102 * 29, 10); c.closePath(); }, '#7a4f96', sh(0, 0, 0, -70, '#ff9e86', 0.7));
  const [x, y] = [1204, -118]; // the water tower of the town
  form(ctx, (c) => { for (const s of [-1, 1]) { c.moveTo(x + s * 15, y + 14); c.lineTo(x + s * 24, 4); c.lineTo(x + s * 20, 4); c.lineTo(x + s * 11, y + 14); c.closePath(); } c.rect(x - 2.5, y + 10, 5, 118); c.moveTo(x - 32, y); c.bezierCurveTo(x - 32, y + 30, x + 32, y + 30, x + 32, y); c.lineTo(x, y - 32); c.closePath(); }, '#46358a', sh(x + 44, 0, x + 2, 0, '#ff9e86', 0.7));
  form(ctx, (c) => { for (const [px, r, high] of tops) { c.moveTo(px + r, -high); c.arc(px, -high, r, 0, TURN); } c.rect(-160, -20, wide, 30); }, '#33276f', sh(0, -56, 0, -20, '#b0567e', 0.6));
}
const LINES = 1.75; // metres: so far to the right of us lies the nearest yard line, so none of them stands upright in the middle
function grass(ctx, see, pan) {
  const line = horizonOf(see);
  const g = ctx.createLinearGradient(0, line, 0, H + 40);
  for (const [at, colour] of [[0, '#1d6f66'], [0.1, '#239069'], [0.4, '#27a572'], [0.8, '#1a7a64'], [1, '#125556']]) g.addColorStop(at, colour);
  ctx.fillStyle = g;
  ctx.fillRect(-60, line, W + 120, H + 420 - line); // far below the picture too: on the way to 5.32 all of this moves up
  const { near, far } = FIELD;
  // mown in stripes, every second one darker
  const mown = [];
  for (let i = -26; i < 26; i += 4) mown.push(quad(see, [[LINES + i * YARDS, 0, near], [LINES + i * YARDS, 0, far], [LINES + (i + 2) * YARDS, 0, far], [LINES + (i + 2) * YARDS, 0, near]]));
  beams(ctx, mown, rgba('#0c4f56', 0.3));
  warmAir(ctx, 1190 + pan, line + 150, 940, '#8fe2a4', 0.74, line, true);
  const chalk = '#f0ffe9';
  const lines = [quad(see, [[-90, 0, far], [90, 0, far], [90, 0, far + 1.1], [-90, 0, far + 1.1]]), quad(see, [[-30, 0, near - 0.55], [30, 0, near - 0.55], [30, 0, near], [-30, 0, near]])];
  for (let i = -26; i <= 26; i++) {
    const x = LINES + i * YARDS;
    lines.push(quad(see, [[x - 0.06, 0, near], [x + 0.06, 0, near], [x + 0.13, 0, far], [x - 0.13, 0, far]]));
    for (let n = 1; n < 5; n++) for (const z of [18, 30]) lines.push(quad(see, [[x + 0.2 * n * YARDS - 0.07, 0, z], [x + 0.2 * n * YARDS + 0.07, 0, z], [x + 0.2 * n * YARDS + 0.07, 0, z + 0.9], [x + 0.2 * n * YARDS - 0.07, 0, z + 0.9]]));
  }
  beams(ctx, lines, chalk);
}
/** What the lamps throw down on the field, and the haze in it. much 0..1 = less of it */
function light(ctx, t, p, see, much = 1) {
  const { x, top } = mastAt(t, p);
  const on = much * lampsOn(t, p);
  const [, low] = see([0, 0, 12]);
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  form(ctx, [[x - 72, top + 8], [x - 1130, low + 70], [x - 640, low + 170], [x + 300, low + 170], [x + 72, top + 8]], null, sh(x + 20, top - 10, x - 330, low + 120, '#ffe9b8', 0.62 * on, 1.5));
  ctx.restore();
}

// ── his players ──
/**
 * One of them from the side, 1000 = the height, the feet at 0. dir 1 | −1 = where they look · run: rounds of the near foot, null = stands · arms = [near, far]: where each hand is, from the shoulder
 */
function player(ctx, [x, y], h, dir, { run = null, arms, lean = 0, number = '', tone = 0 }) {
  const dim = (colour) => (tone ? mixHex(colour, '#1b2a68', tone) : colour);
  const [green, bright, dark] = ['#1f9a68', '#c9ffd9', '#0a4a4a'].map(dim);
  const [cream, shade, skin] = ['#f4efe0', '#8f86c4', '#b87a58'].map(dim);
  scaled(ctx, x, y, h / 1000, (c) => {
    c.scale(dir, 1);
    const light = dir > 0 ? 1 : -1; // the lamps stand on the right of the picture
    const leg = ({ hip, knee, ankle }, far) => {
      const cloth = far ? mixHex(cream, shade, 0.55) : cream;
      form(c, limb([knee, [mix(knee[0], ankle[0], 0.5), mix(knee[1], ankle[1], 0.5)], ankle], [36, 34, 22], 14), far ? dark : green);
      form(c, limb([[ankle[0] - 16, ankle[1] + 22], [ankle[0] + 54, ankle[1] + 32]], [22, 15], 10), dim('#241f5c'));
      form(c, limb([hip, [mix(hip[0], knee[0], 0.55) + 6, mix(hip[1], knee[1], 0.55)], knee], [64, 56, 40], 16), cloth, sh(knee[0] - light * 70, 0, knee[0] + light * 10, 0, shade, 0.8));
    };
    const still = (far) => ({ hip: [far ? 14 : -10, -480], knee: [far ? 60 : -30, -252], ankle: [far ? 74 : -64, -40] });
    const [one, two] = run === null ? [still(false), still(true)] : [stride(run), stride(run + 0.5)];
    leg(two, true);
    c.save();
    c.translate(0, -480);
    c.rotate(lean);
    c.translate(0, 480);
    const arm = ([ax, ay], far) => {
      const from = [far ? 26 : -6, -770];
      const to = [from[0] + ax, from[1] + ay];
      const [above, below] = [1, -1].map((side) => joint(from, to, 160, 150, side));
      const elbow = above.map((value, i) => mix(value, below[i], smooth(-75, 22, ay))); // it swings over to the other side while the hand passes the shoulder
      form(c, limb([elbow, to], [33, 25], 12), far ? mixHex(skin, dark, 0.4) : skin, sh(to[0] + light * 60, 0, to[0] - light * 10, 0, dim('#ffd9ae'), 0.7));
      form(c, circlePts(...to, 34, 18), far ? mixHex(skin, dark, 0.4) : skin);
      form(c, limb([from, elbow], [58, 44], 14), far ? dark : green, sh(from[0] + light * 90, from[1] - 60, from[0], from[1], bright, 0.8));
    };
    arm(arms[1], true);
    leg(one, false);
    form(c, (q) => blob(q, [[-66, -470, 1], [-84, -600], [-104, -730], [-70, -826], [30, -838], [106, -790], [112, -700], [88, -580], [74, -470, 1]]), green, sh(light * 170, -760, light * 20, -690, bright, 0.9), sh(-light * 130, -560, 0, -640, dark, 0.85));
    if (number) form(c, limb([[-4, -742], [-4, -622]], [13, 13], 4), cream);
    form(c, circlePts(26, -908, 84, 40), green, sh(light * 120, -960, light * 10, -900, bright, 0.95), sh(-light * 80, -850, 10, -900, dark, 0.7), (q) => form(q, limb([[-70, -960], [40, -1000]], [9, 9], 6), cream));
    form(c, (q) => blob(q, [[54, -938, 1], [106, -932], [104, -874], [60, -862, 1]]), dim('#2a1f4c'));
    form(c, limb([[66, -884], [122, -880], [118, -846], [62, -850]], [5, 5, 5, 5], 16), cream);
    arm(arms[0], false);
    c.restore();
  });
}
/** Where the ball is at the moment: in the hand of the one who throws it, in the air, or with him. In metres, share = how far it has flown */
const HAND = [3.02, 2.06, 11];
const flight = (t, p) => {
  const u = clamp((t - p.thrown) / (p.caught - p.thrown));
  return { u, at: [mix(HAND[0], HIM.x + 0.42, u), mix(HAND[1], 1.24, u) + 1.7 * u * (1 - u), mix(HAND[2], HIM.z - 0.02, u)] };
};
/** steel = the height on the screen of a floor that comes in front of them: whoever has sunk below its edge is gone */
function team(ctx, see, t, p, steel) {
  const at = (x, z) => { const [sx, sy, k] = see([x, 0, z]); return [[sx, sy], 1.8 * k]; };
  const people = [];
  const add = (x, z, dir, options) => people.push([z, () => { const [feet, h] = at(x, z); if (feet[1] - h < steel) player(ctx, feet, h, dir, options); }]);
  const pumping = (phase) => [[190 * Math.sin(TURN * phase), 130 - 90 * Math.max(0, Math.sin(TURN * phase))], [-190 * Math.sin(TURN * phase), 130 - 90 * Math.max(0, -Math.sin(TURN * phase))]];
  for (const [x0, z, dir, speed, off, tone] of [[-2.2, 21, 1, 4.4, 0, 0.12], [13.6, 18.5, -1, 3.4, 0.4, 0.08], [-3.4, 24.5, 1, 4.9, 0.7, 0.2]]) {
    const run = (t * speed) / 1.43 + off;
    add(x0 + dir * speed * (t - p.coaches), z, dir, { run, arms: pumping(run + 0.5), lean: 0.2, tone });
  }
  // the one who throws: back with the arm, over the head, and let go
  const back = smooth(p.thrown - 0.62, p.thrown - 0.2, t);
  const goes = clamp((t - p.thrown + 0.13) / 0.19);
  const after = smooth(p.thrown + 0.06, p.thrown + 0.5, t);
  const hand = goes <= 0 ? [mix(110, -130, back), mix(-20, -170, back)] : [mix(-130, 250, goes), -170 - 90 * Math.sin(Math.PI * goes) + 110 * goes ** 3 + 190 * after];
  add(HAND[0] + 0.42, HAND[2], -1, { arms: [hand, [mix(140, 250, back) - 170 * after, mix(10, -70, back) + 190 * after]], lean: mix(-0.08, 0.16, s2(goes)) * mix(1, 0.4, after), number: 1 });
  // one waits for the next round and claps the hands on the knees
  const claps = Math.sin(9 * t);
  add(5.5, 9.6, -1, { arms: [[150, 190 - 10 * claps], [170, 180 + 10 * claps]], lean: 0.34 });
  people.sort((a, b) => b[0] - a[0]);
  for (const [, draw] of people) draw();
  if (t < p.thrown) {
    const [sx, sy, k] = see([HAND[0] + 0.42, 0, HAND[2]]);
    const h = (1.8 * k) / 1000;
    const lean = -0.08;
    const [px, py] = [-6 + hand[0], -770 + hand[1] - 34];
    const [rx, ry] = [px * Math.cos(lean) - (py + 480) * Math.sin(lean), -480 + px * Math.sin(lean) + (py + 480) * Math.cos(lean)];
    football(ctx, sx - rx * h, sy + ry * h, 0.4 * k, 0.5, { roll: 0.4 });
  }
}
function ballInTheAir(ctx, see, t, p) {
  const { u, at } = flight(t, p);
  if (u <= 0 || u >= 1) return;
  const [x, y, k] = see(at);
  const [nx, ny] = see(flight(t + 0.02, p).at);
  football(ctx, x, y, mix(0.4, 0.31, u) * k, Math.atan2(ny - y, nx - x) + Math.PI, { roll: 0.4 + 17 * (t - p.thrown), l: 0.3, r: 1, squash: 0.8 });
}

// ── the coach ──
const SHOULDERS = { near: [-10, -766], far: [0, -766] };
/** What his arms do, one after another: [palm, pose, turn of the hand, elbow or 1 | −1 = to which side it bends], units of the body */
const NEAR = {
  points: { at: [352, -752], pose: mixPose(POSE.point, POSE.press, 0.2), turned: { yaw: 172, pitch: 2, roll: 90 }, bend: -1 },
  waits: { at: [236, -600], pose: POSE.bowl, turned: { yaw: 130, pitch: 10, roll: 84 }, bend: -1 },
  cradles: { at: [178, -596], pose: mixPose(POSE.rest, POSE.bowl, 0.6), turned: { yaw: 150, pitch: 6, roll: 74 }, elbow: [-52, -598] },
};
const FAR = {
  whistles: { at: [132, -860], pose: POSE.pinch3, turned: { yaw: 60, pitch: 10, roll: -70 }, bend: -1 },
  waits: { at: [250, -700], pose: POSE.reach, turned: { yaw: 60, pitch: 20, roll: 60 }, bend: -1 },
  praises: { at: [286, -802], pose: POSE.thumb, turned: { yaw: 14, pitch: 4, roll: 78 }, bend: -1 },
};
const elbowOf = (one, shoulder) => one.elbow ?? joint(shoulder, [one.at[0] - 0.12 * (one.at[0] - shoulder[0]), one.at[1] - 0.12 * (one.at[1] - shoulder[1])], 164, 142, one.bend);
const between = (a, b, u, shoulder) => {
  const point = (from, to) => from.map((value, i) => mix(value, to[i], u));
  return { on: 1, at: point(a.at, b.at), elbow: point(elbowOf(a, shoulder), elbowOf(b, shoulder)), pose: mixPose(a.pose, b.pose, u), turned: turnedBetween(a.turned, b.turned, u) };
};
/** The ball as it lies in his arm: middle in units of the body, turn, length */
const CRADLED = { at: [84, -668], tilt: 0.2, long: 172 };
/** Where he stands on the screen: [x, y of the feet, height]. In 5.32 the mother stands at the same place and holds KJ just as he holds the ball */
const coachAt = (see) => stand(see, HIM);

function whistle(c, x, y, tilt) {
  scaled(c, x, y, 1, (q) => {
    form(q, (z) => { z.arc(4, 4, 15, 0, TURN); z.closePath(); z.rect(-22, -11, 28, 13); }, '#c9d0f2', sh(26, -16, 0, 0, '#ffffff', 0.9), sh(-10, 24, 6, 6, '#5f66b0', 0.9));
    form(q, circlePts(5, 4, 5, 14), '#2b2f74');
  }, tilt);
}
function coach(ctx, see, t, p) {
  const at = coachAt(see);
  const opens = smooth(p.blows + 0.4, p.thrown + 0.06, t);
  const holds = smooth(p.caught - 0.02, p.caught + 0.2, t);
  const praise = smooth(p.caught + 0.16, p.caught + 0.46, t);
  const hit = t > p.caught ? Math.exp(-7 * (t - p.caught)) * Math.sin(16 * (t - p.caught)) : 0;
  const near = holds > 0 ? between(NEAR.waits, NEAR.cradles, holds, SHOULDERS.near) : between(NEAR.points, NEAR.waits, opens, SHOULDERS.near);
  const far = praise > 0 ? between(FAR.waits, FAR.praises, praise, SHOULDERS.far) : between(FAR.whistles, FAR.waits, opens, SHOULDERS.far);
  const blows = smooth(p.blows - 0.06, p.blows + 0.04, t) * (1 - smooth(p.blows + 0.3, p.blows + 0.42, t));
  const him = {
    t, look: byDay(CAST.kyle, DEEP), short: 1, angle: RIGHT, lean: 0.06 * opens * (1 - holds) - 0.12 * hit, tip: 0.05 * blows + 0.09 * smooth(p.thrown, p.thrown + 0.3, t) * (1 - holds) - 0.17 * holds,
    l: 0.1, r: 1, shade: 0.85, sun: [0.85, -0.5], shine: 1, rim: 0.14, wide: [55, 51, 34], size: 126, hat: (c) => teamCap(c),
  };
  const units = (draw) => scaled(ctx, at[0], at[1], at[2] / 1000, draw);
  body(ctx, ...at, { ...him, left: { ...far, last: 1 }, right: { hidden: true } });
  // the whistle at his mouth, then it hangs on its cord
  const falls = smooth(p.blows + 0.36, p.blows + 0.56, t);
  const swings = falls * 0.5 * Math.exp(-2.4 * Math.max(0, t - p.blows - 0.5)) * Math.sin(8 * (t - p.blows - 0.5));
  const tip = [mix(82, 74 + 60 * swings, falls), mix(-880, -668, falls)];
  units((c) => {
    form(c, limb([[36, -806], [mix(86, 66, falls), mix(-790, -760, falls)], [tip[0] + mix(16, 0, falls), tip[1] + mix(8, -14, falls)]], [3.6, 3.6, 3.6], 30), '#2b2f74', sh(80, -800, 40, -780, '#8f97dc', 0.8));
    whistle(c, tip[0], tip[1], mix(0.1, 1.5 + swings, falls));
    if (blows > 0) for (const [turn, from, to] of [[-0.62, 34, 74], [-0.12, 44, 92], [0.36, 36, 74]]) form(c, limb([[112 + from * Math.cos(turn), -890 + from * Math.sin(turn)], [112 + mix(from, to, blows) * Math.cos(turn), -890 + mix(from, to, blows) * Math.sin(turn)]], [5 * blows, 3 * blows], 6), P.cream);
  });
  if (t >= p.caught) {
    const start = [HIM.x + 0.42, 1.24];
    const from = [((start[0] - HIM.x) * 1000) / HIM.h, (-start[1] * 1000) / HIM.h];
    units((c) => football(c, mix(from[0], CRADLED.at[0], holds) - 12 * hit, mix(from[1], CRADLED.at[1], holds), CRADLED.long, mix(-0.12, CRADLED.tilt, holds), { roll: mix(0.4 + 17 * (p.caught - p.thrown), 0.25 + TURN * 2, holds), l: 0.25, r: 1 }));
  }
  body(ctx, ...at, { ...him, parts: 'arms', left: { hidden: true }, right: near });
}

/**
 * The football field in the evening. On the way to 5.32: rise = so many metres we have gone up already · steel = where the edge of the steel floor lies on the screen, behind which the players sink
 * back(ctx) = puts the paper back as it was, so that the mast stays where it stands on the screen while the field moves · much 0..1 = how much light it still throws on the field
 */
export function coachWorld(ctx, t, s, { rise = 0, steel = Infinity, back = null, much = 1 } = {}) {
  const p = coachPlan(s);
  const see = sees(t, p, rise);
  const pan = panAt(t, p);
  const line = horizonOf(see);
  openSky(ctx, line, 1);
  warmAir(ctx, 800 + pan, line + 30, 820, '#ffb072', 0.95, line);
  ctx.save();
  ctx.translate(pan, line);
  land(ctx);
  ctx.restore();
  grass(ctx, see, pan);
  const { x, top, foot, r } = mastAt(t, p);
  ctx.save();
  back?.(ctx);
  tube(ctx, [x, foot], [x, top], r, { tones: ['#6a5fb0', '#ffd0a0', '#2b2768', null] });
  light(ctx, t, p, sees(t, p), much);
  ctx.restore();
  team(ctx, see, t, p, steel);
  ballInTheAir(ctx, see, t, p);
  coach(ctx, see, t, p);
  deepen(ctx, DEEP);
  const leaves = smooth(p.end - 0.56, p.end - 0.3, t);
  if (t > p.coaches - 0.12 && leaves < 1) {
    ctx.save();
    ctx.globalAlpha *= 1 - leaves;
    words(ctx, t, [{ w: 'COACH', t: p.coaches }], 800, 316, { size: 226, color: P.g0 });
    ctx.restore();
  }
}
/** 5.30 and 5.31 as one picture */
export function steamfitter(ctx, t, s) {
  const p = coachPlan(s);
  const fan = clamp((t - p.side) / 0.7);
  if (fan >= 1) {
    coachWorld(ctx, t, s);
    lamps(ctx, t, p);
    return;
  }
  const { x, top } = mastAt(t, p);
  ctx.save();
  if (fan > 0) ctx.translate(x - pipeOnScreen(p.side, p).x, 0); // the camera turns to the left, the building site goes with its pipe
  siteWorld(ctx, t, s);
  ctx.restore();
  // the edge of a light, sharp enough that nobody stands there half transparent when it passes him
  if (fan > 0) grownFrom(ctx, 'the light of the mast', (c) => coachWorld(c, t, s), beamOf(x, top, Math.PI / 2, 3.34 * s2(fan), 0.016 + 0.014 * smooth(0, 0.2, fan)));
  lamps(ctx, t, p, 1 + 0.5 * (1 - fan));
}
