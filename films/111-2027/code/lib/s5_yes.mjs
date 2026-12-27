// 5.23 and 5.24 · The night by the window, and the yes. One place, one way of the camera.
// Cups gather on the windowsill, one after another, and over each of them the steam curls into a question mark, whose dot is the cup. Behind them it gets light.
// Then we go on to the next window: there the two of them stand with their own switch, all four hands at the lever, and push it up. Copper meets copper, and outside the golden row goes on.
// And we go on once more, past the switch and past the end of the wall: in the hall next to it it is already morning (5.25).
// Metres: x along the window, y up from the floor, z away from us. Everything outside is so far away that it stands still on the screen.
import { clamp, form, glide, H, halo, kf, limb, lin, mix, mixHex, prng, rgba, s2, sh, spline, trace, W, xo } from '../../../../bausatz/index.mjs';
import { aim, handAt, POSE } from '../../../../bausatz/hands.mjs';
import { eye, inside } from './eye.mjs';
import { smooth, timesOf } from './passage.mjs';
import { CAST } from './people.mjs';
import { body, RIGHT } from './s5_body.mjs';
import { sparks } from './s5_decade.mjs';
import { inUnits, stand } from './s5_family.mjs';
import { pearls, RUNWAY } from './s5_night.mjs';
import { cruise, MOM, once, withoutNo } from './s5_teile.mjs';
import { gripAt, lever, leverAt } from './switch.mjs';

const TURN = 2 * Math.PI;
const F = 1500;
const LINE = 600; // the horizon on the screen
const SILL = { y: 0.98, front: 1.4, wall: 1.46, back: 1.92 };
const FIRST = [-0.9, 0.9]; // the first window
const SECOND = [1.24, 7]; // and the next one
const SWITCH_AT = [3.5, 1.02];
const SMALL = 0.56;
const TURNED = 1.02;
const LEVER = leverAt([0, 0], TURNED);

export function yesPlan(s) {
  const a = s.r('5.23');
  const b = s.r('5.24');
  const w = (phrase, from) => s.T.G(phrase, 0, from - 0.1);
  return { a, start: a - 0.88, lot: w('lot', a), questions: w('questions', a), b, said: w('said', b), yes: w('yes', b), end: s.r('5.25') };
}
/** So far we go from the switch to the hall next to it: metres to the right, and closer to the window */
const ONWARDS = [2.06, 0.4];
/** on 0..1 = how far we have gone on to the hall */
export function yesEye(t, p, on = 0) {
  // first we step back from the pane, then a little further, so that all cups are seen, then along the wall to the next window, at an even pace: it must not be a whip
  const x = kf(t, [[p.start, 0], [p.start + 0.98, 0], [p.questions + 0.4, 0.07, s2], [p.said - 0.16, 3.0, cruise], [p.yes - 0.04, 3.12, s2], [p.end + 0.8, 3.26, s2]]);
  const y = kf(t, [[p.start, 1.52], [p.start + 0.98, 1.2], [p.questions + 0.3, 1.2], [p.said - 0.25, 1.31], [p.end + 0.8, 1.32, s2]]);
  const z = kf(t, [[p.start, 0.74], [p.start + 0.98, 0.16], [p.questions + 0.05, 0.13, s2], [p.said - 0.3, -1.42, cruise], [p.yes - 0.04, -1.4, s2], [p.yes + 0.9, -1.27, xo], [p.end + 0.8, -1.22, s2]]);
  return eye({ at: [x + ONWARDS[0] * on, y, z + ONWARDS[1] * on], yaw: 0, pitch: 0, f: F, cx: W / 2, cy: LINE, near: 0.1 });
}
/** How light it is outside: 0 the night of 5.21 … 1 the moment of the YES */
const dawnAt = (t, p) => 0.72 * smooth(p.start + 0.5, p.said, t) + 0.28 * smooth(p.yes - 0.05, p.yes + 0.8, t);
/** −1 … 1, 0 = nothing decided. First they lean against it, then it flies up */
const pushAt = (t, p) => glide(t, [[p.b + 0.24, 0], [p.said + 0.02, 0.2], [p.yes - 0.09, 0.62], [p.yes, 1]]) - 0.045 * Math.exp(-9 * Math.max(0, t - p.yes)) * Math.abs(Math.sin(26 * Math.max(0, t - p.yes)));

// ── outside ──
const SKY = [[0, '#96549a', '#ffbe72'], [60, '#7a4a9c', '#f79c84'], [170, '#56409a', '#cf7fae'], [330, '#36358c', '#8a74c4'], [600, '#1b205f', '#4a62bc']];
const starsHere = () => once('stars over the sill', () => { const random = prng(5230); return Array.from({ length: 150 }, () => [random() * (W + 120) - 60, random() ** 0.8 * (LINE - 60) - 40, 0.7 + 1.7 * random() ** 3, 7 * random()]); });
const cloudsHere = () => once('clouds over the sill', () => {
  const random = prng(5232);
  return Array.from({ length: 11 }, () => { const wide = mix(180, 620, random()); return { x: random() * 2300 - 190, y: LINE - 46 - 330 * random() ** 1.3, wide, high: wide * mix(0.022, 0.05, random()), speed: mix(3, 9, random()) }; });
});
const hillsHere = () => once('hills over the sill', () => [[5233, 34, 20], [5234, 16, 26]].map(([seed, low, more]) => { const random = prng(seed); return Array.from({ length: 24 }, (_, i) => [-160 + i * 98, LINE - low - more * random() + 8 * Math.sin(i * 0.7 + seed)]); }));
/** The camera out there: beside the runway, whose rows run through the whole picture, from the left edge to the horizon on the right */
const OUT = eye({ at: [RUNWAY.x + RUNWAY.half + 155, 14, -95], yaw: -0.75, pitch: 0, f: F, cx: W / 2, cy: LINE });
/** The land in the light of the hour. d = dawn 0..1, gold(z) = light in the golden row */
function outside(ctx, t, d, gold) {
  const sky = ctx.createLinearGradient(0, LINE, 0, LINE - 600);
  for (const [up, dark, light] of SKY) sky.addColorStop(up / 600, mixHex(dark, light, d));
  ctx.fillStyle = sky;
  ctx.fillRect(-60, -60, W + 120, LINE + 70);
  const stars = 1 - smooth(0.1, 0.62, d);
  if (stars > 0) form(ctx, (c) => { for (const [x, y, size, beat] of starsHere()) { const r = size * (0.8 + 0.2 * Math.sin(2 * t + beat)); c.moveTo(x + r, y); c.arc(x, y, r, 0, TURN); } }, rgba('#eef1ff', 0.85 * stars));
  halo(ctx, 1560, LINE + 6, 860, '#ffb45e', 0.75 * d, { flat: 0.42, grain: 0.3 });
  for (const { x, y, wide, high, speed } of cloudsHere()) { // long thin clouds, lit from below
    const cx = x + speed * (t - 875) * 1.6;
    form(ctx, (c) => { c.moveTo(cx - wide, y); c.quadraticCurveTo(cx - 0.2 * wide, y - 2 * high, cx + wide, y - 0.3 * high); c.quadraticCurveTo(cx + 0.1 * wide, y + 1.6 * high, cx - wide, y); }, mixHex('#4c3f93', '#b36f9f', d), sh(0, y + 1.1 * high, 0, y - 0.6 * high, mixHex('#6a4a9c', '#ffc98a', d), 0.9));
  }
  for (const [n, tops] of hillsHere().entries()) form(ctx, [...spline(tops, 6), [W + 200, LINE + 8], [-200, LINE + 8]], mixHex(['#40358a', '#25286f'][n], ['#9a6a9e', '#5d4a90'][n], d), sh(0, LINE + 9, 0, LINE - 60, mixHex('#5c4596', '#e59a86', d), n ? 0.25 : 0.6));
  const ground = ctx.createLinearGradient(0, LINE, 0, H);
  ground.addColorStop(0, mixHex('#2a2a78', '#6b5698', d));
  ground.addColorStop(0.4, mixHex('#1a1d62', '#40418e', d));
  ground.addColorStop(1, mixHex('#12154e', '#262b74', d));
  ctx.fillStyle = ground;
  ctx.fillRect(-60, LINE, W + 120, H + 60 - LINE);
  pearls(ctx, OUT, { cyan: () => 1 - 0.55 * d, gold, size: 1.15, goldSize: 1.6, white: 0.3 });
}

// ── the window ──
const quad = (see, points) => (c) => trace(c, points.map((point) => see(point).slice(0, 2)));
/** A piece of the wall between two windows, or beside them */
function pier(ctx, see, [x0, x1], d) {
  const [left, right] = [see([x0, 1, SILL.wall]), see([x1, 1, SILL.wall])];
  const jamb = (x, way) => { // the side of the wall, there the light from outside comes in
    const [front, back] = [see([x, 1, SILL.wall]), see([x, 1, SILL.back])];
    if ((back[0] - front[0]) * way <= 0 || Math.max(front[0], back[0]) < -60 || Math.min(front[0], back[0]) > W + 60) return;
    form(ctx, quad(see, [[x, SILL.y, SILL.wall], [x, 4, SILL.wall], [x, 4, SILL.back], [x, SILL.y, SILL.back]]), mixHex('#3c3f9c', '#8f79b8', d), sh(back[0], 0, front[0], 0, mixHex('#6e5fb8', '#ffc794', d), 0.9));
  };
  if (right[0] > -60 && left[0] < W + 60) form(ctx, quad(see, [[x0, SILL.y, SILL.wall], [x0, 4, SILL.wall], [x1, 4, SILL.wall], [x1, SILL.y, SILL.wall]]), mixHex('#1e2370', '#2c3084', d), sh(left[0], 0, mix(left[0], right[0], 0.7), 0, '#0f1348', 0.6));
  jamb(x0, -1);
  jamb(x1, 1);
}
function sill(ctx, see, d) {
  const [x0, x1] = [-4, 8];
  const front = see([0, SILL.y, SILL.front]);
  const [, back] = see([0, SILL.y, SILL.back]);
  if (front[1] > back) form(ctx, quad(see, [[x0, SILL.y, SILL.front], [x0, SILL.y, SILL.back], [x1, SILL.y, SILL.back], [x1, SILL.y, SILL.front]]), mixHex('#5a5cba', '#a48fc6', d), sh(0, back, 0, front[1], mixHex('#8a78cc', '#ffd3a2', d), 0.85));
  const low = see([0, SILL.y - 0.07, SILL.front])[1];
  form(ctx, (c) => c.rect(-60, low - 1, W + 120, H + 120 - low), '#171b60', sh(0, low, 0, low + 90, '#0b0e40', 0.9));
  form(ctx, (c) => c.rect(-60, front[1] - 1, W + 120, low - front[1] + 1), mixHex('#7d80dc', '#a79ad8', d), sh(0, low, 0, front[1], '#3b3f9e', 0.8));
}
/** The end of the wall between this room and the hall, close to us and from the floor to the ceiling: x and z of its near left corner, how wide and how deep it is */
const END = { x: 4.14, z: -0.06, wide: 0.24, deep: 0.2 };
/** Where on the screen the hall begins, to the right of it */
export const hallFrom = (see) => Math.max(...[END.z, END.z + END.deep].map((z) => see([END.x + END.wide, 0, z])[0]));
export function endOfWall(ctx, see) {
  const at = (x, z) => see([END.x + x, 0, END.z + z])[0];
  const [near, far] = [[at(0, 0), at(END.wide, 0)], [at(0, END.deep), at(END.wide, END.deep)]];
  const side = (x0, x1, ...tones) => form(ctx, (c) => c.rect(Math.min(x0, x1), -60, Math.abs(x1 - x0) + 0.6, H + 120), ...tones);
  if (far[0] < near[0]) side(far[0], near[0], '#4a4aa6', sh(near[0], 0, far[0], 0, '#8f79c4', 0.7)); // the light of this room lies on its left side
  if (far[1] > near[1]) side(near[1], far[1], '#a27aa6', sh(far[1], 0, near[1], 0, '#ffd3a0', 0.95), sh(0, H + 40, 0, 560, '#6a56a8', 0.8)); // and the morning of the hall on the right one
  side(near[0], near[1], '#242a84', sh(near[0], 0, mix(near[0], near[1], 0.8), 0, '#141852', 0.85), sh(near[1] + 6, 0, mix(near[1], near[0], 0.16), 0, '#e59a86', 0.55));
}

// ── the cups ──
const KINDS = [
  { mug: 1, side: 1, tall: 0.138, wide: 0.058, tones: ['#e9e2f0', '#fff6e2', '#8d83b8'] },
  { mug: 0, tall: 0.162, wide: 0.052, tones: ['#ddd4ea', '#fff2dc', '#8478ac'], band: '#6d5aa6' },
  { mug: 1, side: -1, tall: 0.13, wide: 0.056, tones: ['#6f93d8', '#d6ebff', '#324a92'] },
  { mug: 0, tall: 0.15, wide: 0.05, tones: ['#e6dfee', '#fff6e2', '#8b80b4'], band: '#4fa394' },
  { mug: 1, side: 1, tall: 0.146, wide: 0.055, tones: ['#9486d8', '#e2d8ff', '#4d4296'] },
];
const ORDER = [0, 1, 2, 3, 4, 1, 0, 3, 2, 1, 4];
const CUPS_AT = 1.68;
const STEP = 0.171;
/** One cup, its foot in the middle at the origin, 1 = a metre */
function cup(c, k, { mug, side, tall, wide, tones, band }, d) {
  const [base, lit, dark] = tones;
  const [w, h] = [wide * k, tall * k];
  const foot = mug ? 0.92 : 0.72;
  const shape = [[-w, -h], [w, -h], [foot * w, 0], [-foot * w, 0]];
  const warm = mixHex(lit, '#ffd9a4', 0.7 * d);
  if (mug) {
    c.save();
    c.lineWidth = 0.17 * w * 1.4;
    c.strokeStyle = mixHex(base, dark, side > 0 ? 0.5 : 0.1);
    c.beginPath();
    c.ellipse(side * 0.98 * w, -0.54 * h, 0.46 * w, 0.27 * h, 0, side > 0 ? -1.5 : 1.64, side > 0 ? 1.5 : 4.64);
    c.stroke();
    c.restore();
  }
  form(c, (q) => { q.moveTo(...shape[0]); q.lineTo(...shape[1]); q.lineTo(...shape[2]); q.quadraticCurveTo(0, 0.07 * h, ...shape[3]); q.closePath(); }, mixHex(base, dark, 0.42 * d),
    sh(1.05 * w, 0, -0.2 * w, 0, dark, 0.95 * (1 - 0.6 * d)), sh(-1.05 * w, -0.4 * h, -0.2 * w, -0.4 * h, warm, 0.9), sh(1.04 * w, 0, 0.62 * w, 0, warm, 0.95 * d),
    band && ((q) => form(q, [[-0.97 * w, -0.72 * h], [0.97 * w, -0.72 * h], [0.86 * w, -0.3 * h], [-0.86 * w, -0.3 * h]], mixHex(band, dark, 0.3 * d), sh(w, 0, -0.1 * w, 0, '#2a2466', 0.7))));
  form(c, (q) => q.ellipse(0, -h, w, 0.13 * w, 0, 0, TURN), mixHex(lit, '#fff0cc', d));
  form(c, (q) => q.ellipse(0, -h + 0.01 * w, 0.86 * w, 0.095 * w, 0, 0, TURN), '#4a2f45', sh(0, -h - 0.1 * w, 0, -h + 0.08 * w, '#241a3e', 0.8)); // empty
}
/** The way of the steam from the cup upwards: a question mark. Height 1, y up. Third number: how thick it is */
const ASKS = [[0, 0.05, 0.004], [0, 0.13, 0.026], [0.01, 0.23, 0.036], [0.05, 0.33, 0.042], [0.15, 0.44, 0.047], [0.25, 0.56, 0.051], [0.28, 0.7, 0.053], [0.2, 0.85, 0.051], [0.04, 0.93, 0.046], [-0.13, 0.9, 0.037], [-0.24, 0.78, 0.026], [-0.27, 0.68, 0.006]];
const askLine = () => once('question of steam', () => {
  const line = spline(ASKS.map(([x, y]) => [x, y]), 8);
  return line.map(([x, y], i) => { const at = (i / (line.length - 1)) * (ASKS.length - 1); const n = Math.min(ASKS.length - 2, Math.floor(at)); return [x, y, mix(ASKS[n][2], ASKS[n + 1][2], at - n)]; });
});
function question(ctx, x, y, size, grow, t, beat, a = 1) {
  if (grow <= 0.02 || a <= 0) return;
  const line = askLine();
  const until = Math.max(3, Math.ceil(line.length * grow));
  const wave = (v) => 0.018 * (0.4 + v) * Math.sin(5.2 * v - 2.6 * t + beat) + 0.01 * Math.sin(9 * v - 4.1 * t + 2 * beat);
  const full = smooth(0.35, 1, grow); // as long as it grows it runs out thin at its end, and it gets its body little by little
  const points = line.slice(0, until).map(([px, py, r], i) => ({ at: [x + size * (px + wave(py)), y - size * py], r: size * r * Math.min(1, mix(0.62, 1, full) * ((until - i) / 7 + full)) }));
  const outer = points.map(({ at }) => at);
  ctx.save();
  ctx.globalAlpha *= a;
  form(ctx, limb(outer, points.map(({ r }) => 2.1 * r + 1), 60), rgba('#fff3da', 0.13));
  form(ctx, limb(outer, points.map(({ r }) => Math.max(0.5, r)), 60), rgba('#fff6e4', 0.92), sh(x - 0.34 * size, 0, x + 0.05 * size, 0, '#ffffff', 0.7));
  ctx.restore();
}
/** A cup comes in at the right edge of the picture, so many metres beside its middle, and slides for so many seconds. The eye must be able to follow it */
const [ENTERS, SLIDES] = [1.12, 0.52];
/** When cup i stands, and where it is before that: from the right along the sill, the last one from above, there is no place left */
const cupTimes = (p) => ORDER.map((_, i) => mix(p.start + 0.7, p.questions + 0.12, (i / (ORDER.length - 1)) ** 0.95));
/** How tall the question over each cup is: tall and small ones take turns, so each has its own place */
const ASK_SIZE = [0.2, 0.32, 0.19, 0.34, 0.21, 0.36, 0.2, 0.33, 0.21, 0.3, 0.23];
function cups(ctx, see, t, p, d) {
  const times = cupTimes(p);
  const place = (i) => -0.77 + STEP * i;
  const last = ORDER.length - 1;
  const list = ORDER.flatMap((kind, i) => {
    const stands = times[i];
    const come = lin(stands - (i === last ? 0.42 : SLIDES), stands, t);
    if (come <= 0) return [];
    const tops = i === last;
    const hit = Math.max(0, t - (times[i + 1] ?? 1e9)); // the next one bumps into it
    const shake = 0.05 * Math.exp(-9 * hit) * Math.sin(38 * hit) * (hit > 0 ? 1 : 0);
    const x = tops ? place(last - 1) + 0.006 : place(i) + (ENTERS - place(i)) * (1 - come) ** 2.1 + 0.03 * shake;
    const lift = tops ? KINDS[ORDER[last - 1]].tall - 0.004 + 0.5 * (1 - s2(come)) ** 1.4 : 0;
    const tilt = tops ? 0.11 * Math.exp(-4 * Math.max(0, t - stands)) * Math.sin(13 * Math.max(0, t - stands)) + 0.03 : 0.5 * shake;
    return [{ kind, i, x, lift, tilt, stands }];
  });
  for (const { kind, i, x, lift, tilt, stands } of list) {
    const [sx, sy, k] = see([x, SILL.y + lift, CUPS_AT]);
    if (sx < -200 || sx > W + 200) continue;
    if (!lift) { // against the morning light its shadow falls towards us, over the edge of the sill
      const w = KINDS[kind].wide;
      halo(ctx, sx, sy + 2, 1.35 * w * k, '#141252', 0.75, { flat: 0.2, op: 'multiply', grain: 0.2 });
      if (d > 0.05) form(ctx, quad(see, [[x - 0.8 * w, SILL.y, CUPS_AT], [x + 0.8 * w, SILL.y, CUPS_AT], [x + 0.7 * w, SILL.y, SILL.front], [x - 1.5 * w, SILL.y, SILL.front]]), rgba('#2a2470', 0.55 * d));
    }
    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(tilt);
    cup(ctx, k, KINDS[kind], d);
    ctx.restore();
    const grow = smooth(stands - 0.12, stands + 0.5, t);
    const left = i === last - 1 ? 1 - smooth(times[last] - 0.4, times[last] - 0.1, t) : 1; // the last cup takes the place of the question before it
    question(ctx, sx, sy - (KINDS[kind].tall + 0.012) * k, ASK_SIZE[i] * k, grow, t, 1.7 * i, left);
  }
}

// ── the two of them and their switch ──
/** The fist of a left hand round the handle, seen from the side of the fingers. bar = the way from the hinge to the tip on the screen. give = degrees the wrist bends while the arm is still low */
const fist = (bar, give) => {
  const base = { side: 'left', pose: POSE.grip, yaw: 8, pitch: 4 };
  const own = once('fist at the lever', () => handAt(0, 0, 100, { ...base, roll: 0 }).grip.angle);
  return { ...base, roll: ((bar - own) * 180) / Math.PI + give };
};
/** The two stand one behind the other, both take hold with the far arm, so their faces stay free. His other hand lies on her shoulder, hers on her heart */
function atTheLever(ctx, see, t, p) {
  const push = pushAt(t, p);
  const lit = smooth(p.yes - 0.01, p.yes + 0.12, t);
  const view = inside(see, [SWITCH_AT[0], 0, SWITCH_AT[1]], SMALL);
  const to = (point) => view(LEVER.put(point));
  const along = (share) => { const [a, b] = [gripAt(push), [0.2, gripAt(0)[1], gripAt(0)[2]]]; return to(a.map((value, i) => mix(b[i], value, share))); };
  const [hx, hy] = along(0.2);
  const [gx, gy] = along(1);
  const bar = Math.atan2(hy - gy, gx - hx);
  // they step closer with the lever
  const goes = smooth(0.25, 1, push);
  const leans = smooth(0, 0.3, push) * (1 - smooth(0.6, 1, push));
  const her = { x: mix(2.24, 2.6, goes), z: 0.62, h: 1.76 };
  const him = { x: mix(1.8, 2.13, goes), z: 0.94, h: 1.98 };
  const grips = (who, share, size, late) => {
    const at = stand(see, who);
    const how = fist(-bar, 46 * (1 - goes));
    const palm = aim(along(share).slice(0, 2), 'grip', (size * at[2]) / 1000, { ...how, sleeve: false });
    return { at, arm: { on: smooth(p.b + 0.02 + late, p.b + 0.4 + late, t), at: inUnits(palm, at), turned: { yaw: how.yaw, pitch: how.pitch, roll: how.roll }, pose: POSE.grip, size, bend: -1 } };
  };
  const light = { l: mix(0.55, 0.15, lit), r: mix(0.5, 1, lit), shade: mix(0.8, 0.85, lit), front: lit, sun: [mix(0.4, 0.3, lit), mix(-0.8, -0.95, lit)], shine: mix(0.6, 0.9, lit) };
  const his = grips(him, 0.96, 118, 0.05);
  const hers = grips(her, 0.79, 106, 0);
  const nod = mix(-0.25, 0.75, goes);
  const [sx, sy] = [hers.at[0] - 0.058 * hers.at[2], hers.at[1] - 0.784 * hers.at[2]]; // her shoulder
  const onHer = { on: smooth(p.b + 0.2, p.said + 0.02, t), at: inUnits([sx, sy], his.at), turned: { yaw: 172, pitch: 8, roll: 104 }, pose: POSE.rest, bend: -1, size: 116 };
  const onHeart = { on: smooth(p.said - 0.3, p.yes + 0.05, t), at: [50, -688 + 5 * Math.sin(1.7 * t)], turned: { yaw: 190, pitch: 8, roll: 40 }, pose: POSE.rest, bend: -1, size: 104 };
  const father = { t, look: CAST.kyle, short: 1, angle: RIGHT, lean: 0.4 * leans, bow: 0.12 * leans, nod, wide: [54, 49, 33], left: his.arm, right: onHer, ...light };
  const mother = { t: t + 1.7, look: MOM, hair: 'bun', angle: RIGHT, lean: 0.35 * leans, bow: 0.1 * leans, nod: nod + 0.06, left: hers.arm, right: onHeart, ...light };
  const [bx, by, bk] = see([SWITCH_AT[0] - 0.1, 0, SWITCH_AT[1]]);
  halo(ctx, bx, by, 1.7 * bk, '#070a30', 0.6, { flat: 0.2, op: 'multiply', grain: 0.3 });
  withoutNo(ctx, () => lever(ctx, view, LEVER, { angle: push, yes: lit, date: 1, dateText: ['FOR', 'KJ'], t }));
  body(ctx, ...his.at, { ...father, right: { hidden: true } }); // they stand on our side of the lever, so they take hold from here
  body(ctx, ...hers.at, mother);
  body(ctx, ...his.at, { ...father, parts: 'arms', left: { hidden: true } });
  // copper meets copper
  const u = t - p.yes;
  if (u > -0.02 && u < 1.6) {
    const [sx, sy, k] = to([0.36, gripAt(0)[1] + 0.9, gripAt(0)[2]]);
    halo(ctx, sx, sy, 1.9 * k * SMALL, '#fff0c0', 0.95 * Math.exp(-3 * Math.max(0, u)) * smooth(-0.02, 0.04, u), { grain: 0.2 });
    sparks(ctx, sx, sy, u, (k * SMALL) / 260, { seed: 524, count: 110 });
  }
}

/** Everything in order from far to near. behind(ctx) = what stands behind the panes instead of the land · on 0..1 = how far we have gone on to the hall next to it */
export function yesWorld(ctx, t, s, { behind = null, on = 0 } = {}) {
  const p = yesPlan(s);
  const see = yesEye(t, p, on);
  const d = dawnAt(t, p);
  const gold = (z) => s2(clamp((t - p.yes - 0.04 - (z - RUNWAY.from) / 1150) / 0.16));
  outside(ctx, t, d, gold);
  behind?.(ctx);
  sill(ctx, see, d);
  for (const part of [[-4, FIRST[0]], [FIRST[1], SECOND[0]]]) pier(ctx, see, part, d);
  if (see([1.1, 1, CUPS_AT])[0] > -100) cups(ctx, see, t, p, d);
  if (see([1.5, 1, 0.6])[0] < W + 300 && see([SWITCH_AT[0] + 0.5, 1, 0.26])[0] > -200) atTheLever(ctx, see, t, p);
  const flash = Math.exp(-4.5 * Math.max(0, t - p.yes)) * smooth(p.yes - 0.02, p.yes + 0.05, t);
  if (flash > 0.01) halo(ctx, 1180, 420, 900, '#ffd27e', 0.4 * flash, { grain: 0.2 });
}
export const yes = (ctx, t, s) => yesWorld(ctx, t, s);

// ── C8 → 5.23: it was the glass of this window that showed the real picture. Its two wings slide apart into the wall, and behind them is the night ──
const PARTS = 820; // here the picture parts: between the two of them, through nobody
export const wingsOpen = {
  k: 'fn', lead: 0.12, dur: 0.84,
  fn(ctx, u, clip, after, t, s) {
    if (u === 0) return clip(ctx);
    if (u >= 1) return after(ctx);
    const goes = cruise(u / 0.9, 0.36, 0.3);
    const bar = 20 * smooth(0, 0.14, u);
    const wing = (c, side) => {
      const far = side * goes * ((side < 0 ? PARTS : W - PARTS) + 40);
      const edge = PARTS + far;
      c.save();
      c.beginPath();
      c.rect(side < 0 ? -90 : edge, -90, side < 0 ? edge + 90 : W + 90 - edge, H + 180);
      c.clip();
      c.translate(far, 0);
      clip(c);
      c.restore();
      const inner = edge + side * bar; // its frame
      form(c, (q) => q.rect(Math.min(edge, inner), -90, bar, H + 180), '#5a55b0', sh(edge, 0, inner, 0, '#b7a4f0', 0.8));
    };
    yesWorld(ctx, t, timesOf(s, '5.23', '5.25'), { behind: (c) => { if (goes < 1) for (const side of [-1, 1]) wing(c, side); } });
    return undefined;
  },
};
