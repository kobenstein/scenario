// 5.17 to 5.21 · In the cabin of the tower, one room, one way of the camera. Behind the shadows of 4.51 stand two people. Between them the crib with the tiny jersey pinned to it, behind them the whole night.
// His doctor kneels down before them, we see her from behind against the small lamp. What she says stands word for word on the dark glass above the three heads.
// Then she goes, to the left, while the camera draws back to the right, and the two of them stand alone before a switch of their own, each with one hand on the crib. At last they turn to the window, and the glass clears onto the real picture.
// Metres: x to the right, y up from the floor, z away from us. The parents stand on the line z = 0. The night outside is the airfield of s5_night.mjs, fifty metres below.
import { canvas, clamp, form, H, halo, kf, limb, lin, memo, mix, mixHex, P, prng, q4, rgba, s2, sh, spoken, trace, W, words } from '../../../../bausatz/index.mjs';
import { POSE } from '../../../../bausatz/hands.mjs';
import { eye, inside } from './eye.mjs';
import { smooth, through, timesOf } from './passage.mjs';
import { CAST } from './people.mjs';
import { lightOver, ringOfLight } from './s2_light.mjs';
import { longShadow } from './s3_teile.mjs';
import { BACK, body, LEFT, RIGHT } from './s5_body.mjs';
import { CRIB, crib, father, inUnits, KYLE, mother, MOTHER, pinned, stand } from './s5_family.mjs';
import { hardestWorld } from './s5_hardest.mjs';
import { farWood, field, mirrored, pearls, RUNWAY } from './s5_night.mjs';
import { cruise, once } from './s5_teile.mjs';
import { lever, leverAt } from './switch.mjs';

const TURN = 2 * Math.PI;
const F = 1500;
/** Where the room hangs: 330 metres beside the runway, and how far it looks away from straight across it */
const OVER = { at: [RUNWAY.x - 330, 52, 120], yaw: Math.PI / 2 - 0.35 };
const DOCTOR = { x: 0.15, z: -0.62, h: 1.72, from: 2.55 };
const SWITCH_AT = [4.15, 0.3];
const SMALL = 0.56; // their own switch is so much smaller than the one of the FDA
const GLASS_AT = 3.2; // metres behind them
const LAMP = [-0.02, 1.4, 0.24];

export function cabPlan(s) {
  const w = (phrase, row, nth = 0) => s.T.G(phrase, nth, s.r(row) - 0.1);
  return {
    a: s.r('5.17'), mom: w('mom', '5.17'), dad: w('dad', '5.17'), doctor: w('doctor', '5.18'), promise: w('promise', '5.18'), quote: s.r('5.19'), swears: w('promise', '5.19'), safe: w('safe', '5.19'),
    rest: s.r('5.20'), them: w('them', '5.20'), kyle: s.r('5.21'), puts: w('puts', '5.21'), end: s.r('5.22'),
  };
}
export function cabPose(t, p) {
  const keys = [
    [p.a - 0.7, [0, 1.42, -4.2], 0], [p.doctor - 0.4, [0.02, 1.42, -4.0], 0], [p.promise - 0.3, [0.05, 1.46, -3.2], 0], [p.promise + 0.42, [0.05, 1.46, -3.12], 0],
    [p.quote + 0.12, [0.03, 1.34, -3.8], 0.2], [p.safe + 0.3, [0, 1.34, -3.62], 0.2], [p.rest + 0.5, [1.62, 1.42, -5.35], 0], [p.kyle - 0.1, [1.56, 1.42, -5.28], 0], [p.end - 0.4, [-0.04, 1.46, -3.5], 0], [p.end + 0.6, [-0.02, 1.46, -3.4], 0],
  ];
  const ease = (i) => (i % 2 ? s2 : q4); // slow drifts between the ways
  const at = [0, 1, 2].map((axis) => kf(t, keys.map(([time, place], i) => [time, place[axis], ease(i)])));
  return { at: [at[0] + 0.02 * Math.sin(t * 0.6), at[1], at[2]], pitch: kf(t, keys.map(([time, , pitch], i) => [time, pitch, ease(i)])), yaw: 0, f: F, cx: W / 2, cy: 482, near: 0.2 };
}
const outside = (pose) => eye({ ...pose, yaw: OVER.yaw + pose.yaw, at: OVER.at.map((value, i) => value + (i === 1 ? pose.at[1] : 0)) });

const towns = () => once('towns behind the glass', () => {
  const random = prng(5170);
  const make = (count, middle, wide, near, low) => Array.from({ length: count }, () => { // dense in the middle, thin towards the edge
    const away = random() + random() + random() - 1.5;
    return { side: middle + wide * away, far: near * (1 + 2.6 * random() ** 1.6), up: low * random() ** 3, size: 0.8 + 1.5 * random() ** 2, beat: 7 * random() };
  });
  return [...make(150, -0.44, 0.2, 1150, 34), ...make(60, -0.12, 0.1, 1700, 16), ...make(90, 0.2, 0.13, 1350, 24), ...make(140, 0.54, 0.18, 1050, 36)];
});
const moreStars = () => once('stars behind the glass', () => { const random = prng(5171); return Array.from({ length: 170 }, () => [random(), random() ** 0.8, 0.6 + 1.5 * random() ** 3, 7 * random()]); });
/** The night behind the glass: the sky, small towns at the horizon, and far below both rows of the runway like two strings of pearls */
function night(ctx, t, pose, a) {
  const out = outside(pose);
  const line = field(ctx, out, t, { stars: 0.4 });
  farWood(ctx, out, [[6400, 70, 230, 34], [4200, 40, 105, 44]], { deep: 330 });
  if (a > 0) form(ctx, (c) => {
    for (const [x, y, size, beat] of moreStars()) {
      const [sx, sy] = [x * (W + 120) - 60, line - 90 - y * 900];
      if (sy < -20 || (sy < 510 && sx > 380 && sx < 1540)) continue; // the words stay free
      const r = size * (0.75 + 0.25 * Math.sin(t * 1.7 + beat));
      c.moveTo(sx + r, sy);
      c.arc(sx, sy, r, 0, TURN);
    }
  }, rgba('#eef1ff', 0.8 * a));
  form(ctx, (c) => {
    for (const { side, far, up, size, beat } of towns()) {
      const [x, y] = out([out.at[0] + far * Math.sin(out.yaw + side), up, out.at[2] + far * Math.cos(out.yaw + side)]);
      const r = size * (0.85 + 0.15 * Math.sin(t * 2 + beat));
      c.moveTo(x + r, y);
      c.arc(x, y, r, 0, TURN);
    }
  }, rgba('#ffd9a0', 0.85));
  pearls(ctx, out, { gold: () => 0 }); // the golden row waits for these two
}
/** The glass leans outwards, as one sees it from outside. A point on it: x metres beside its middle at the foot, y metres up */
const onGlass = (see, x, y) => see([x * (1 + LEANS * y), y, GLASS_AT * (1 + LEANS * y)]);
const LEANS = 0.105;
const BARS = [-14.5, -8.7, -2.9, 2.9, 8.7, 14.5]; // the two of them, the crib and her words stand within the middle pane
const TOP = 8;
/** A strip of the glass from x to x + wide, `over` = so much farther to the right it stands at the top */
const slant = (see, x, wide, over) => [onGlass(see, x, 0.16), onGlass(see, x + over, TOP), onGlass(see, x + over + wide, TOP), onGlass(see, x + wide, 0.16)].map((point) => point.slice(0, 2));
function bars(ctx, see) {
  for (const x of BARS) {
    const [foot, head] = [onGlass(see, x, 0), onGlass(see, x, TOP)];
    if (Math.min(foot[0], head[0]) > W + 100 || Math.max(foot[0], head[0]) < -100) continue;
    const [low, high] = [0.06 * foot[2], 0.06 * head[2]];
    const inner = x < 0 ? 1 : -1; // this edge looks at the lamp
    form(ctx, [[foot[0] - low, foot[1]], [head[0] - high, head[1]], [head[0] + high, head[1]], [foot[0] + low, foot[1]]], '#2a2f86', sh(foot[0] - low, 0, foot[0] + 0.4 * low, 0, '#8d86dc', 0.6), sh(0, foot[1] + 40, 0, foot[1] - 420, '#c9849c', 0.35));
    form(ctx, limb([[foot[0] + inner * low, foot[1]], [head[0] + inner * high, head[1]]], [0.012 * foot[2], 0.012 * head[2]], 4), rgba('#ffc79a', 0.4));
  }
}
/** The glass and the floor. lamp 0..1 = how far the light of the small lamp reaches */
function room(ctx, t, pose, see, { stars = 1, lamp = 1 } = {}) {
  night(ctx, t, pose, stars);
  for (const [x, wide, over] of [[-5.5, 0.62, 1.5], [-4.6, 0.2, 1.5], [3.3, 0.62, 1.5], [4.2, 0.2, 1.5]]) form(ctx, slant(see, x, wide, over), rgba('#cdd4ff', 0.065)); // light slides over the panes beside them
  bars(ctx, see);
  const line = see([0, 0, GLASS_AT])[1];
  if (line > H + 60) return;
  const [, sill] = see([0, 0.16, GLASS_AT]);
  form(ctx, (c) => c.rect(-60, line - 1, W + 120, H + 120 - line), '#1b2070', sh(0, H + 60, 0, line + 40, '#0b0e3c', 0.95));
  form(ctx, (c) => c.rect(-60, sill, W + 120, line - sill), '#2c3290', sh(0, line, 0, sill, '#151a58', 0.8));
  form(ctx, (c) => c.rect(-60, sill - 2, W + 120, 4), '#8d86dc');
  const [x, y, k] = see([0, 0, 0]);
  halo(ctx, x, y, 2.6 * k, '#ffab66', 0.6 * lamp, { flat: 0.2, grain: 0.35 });
  halo(ctx, x, y, 1.2 * k, '#ffdfa6', 0.45 * lamp, { flat: 0.2, grain: 0.3 });
}
/** The small lamp behind the crib: the only light in here */
function nightLight(ctx, see, lamp) {
  const [x, y, k] = see(LAMP);
  const [, foot] = see([LAMP[0], 0, LAMP[2]]);
  halo(ctx, x, y, 1.6 * k, '#ff9d5c', 0.5 * lamp, { grain: 0.35 });
  halo(ctx, x, y, 0.62 * k, '#ffd796', 0.8 * lamp, { grain: 0.2 });
  form(ctx, (c) => { c.rect(x - 0.011 * k, y, 0.022 * k, foot - y); c.ellipse(x, foot, 0.13 * k, 0.028 * k, 0, 0, TURN); }, '#5a5fc0', sh(x + 0.02 * k, 0, x - 0.01 * k, 0, '#23277c', 0.8));
  form(ctx, (c) => { c.moveTo(x - 0.13 * k, y + 0.07 * k); c.lineTo(x - 0.066 * k, y - 0.1 * k); c.lineTo(x + 0.066 * k, y - 0.1 * k); c.lineTo(x + 0.13 * k, y + 0.07 * k); c.closePath(); }, '#fff3cf', sh(x, y - 0.12 * k, x, y + 0.04 * k, '#ffb861', 0.75));
}

/** What everybody does */
function acting(t, p) {
  const comes = lin(p.doctor - 0.72, p.doctor + 0.52, t);
  const out = smooth(p.safe + 0.5, p.safe + 0.92, t);
  const goes = Math.max(0, t - p.safe - 0.74);
  const walked = 1.75 * (goes - 0.2 * (1 - Math.exp(-goes / 0.2))); // metres. She came from the right and goes on to the left, while the camera goes to the right: nobody walks between the two of them and their switch
  const away = smooth(p.kyle + 0.12, p.puts + 0.42, t); // they turn to the glass, he first
  const late = smooth(p.kyle + 0.3, p.puts + 0.62, t);
  const arrives = smooth(p.doctor - 0.35, p.doctor + 0.5, t); // both look at the one who comes in
  const listens = smooth(p.doctor + 0.6, p.promise, t) * (1 - smooth(p.safe, p.safe + 0.7, t));
  return {
    doctor: {
      there: comes > 0 && walked < 2.6, x: mix(DOCTOR.from, DOCTOR.x, 0.75 * comes + 0.25 * s2(comes)) - walked, z: DOCTOR.z - 0.16 * walked, amp: walked > 0 ? smooth(0.05, 0.4, goes) : 1 - smooth(0.76, 0.98, comes),
      angle: out > 0 ? mix(BACK, LEFT - 0.42, out) : mix(LEFT, BACK, smooth(p.doctor + 0.4, p.doctor + 0.82, t)), // we see her go from behind, so her face never meets his
      down: smooth(p.doctor + 0.66, p.promise - 0.02, t) * (1 - smooth(p.safe + 0.02, p.safe + 0.72, t)),
      hand: smooth(p.doctor + 0.85, p.promise + 0.1, t) * (1 - smooth(p.safe - 0.1, p.safe + 0.5, t)),
      // first she looks at him, with the promise at her, then at him again
      head: 0.62 * smooth(p.promise - 0.5, p.promise + 0.2, t) - 1.24 * smooth(p.swears - 0.55, p.swears + 0.05, t) + 0.9 * smooth(p.safe - 1.5, p.safe - 0.8, t) - 0.28 * smooth(p.safe + 0.1, p.safe + 0.6, t),
    },
    // whatever they look at, one hand of each stays on the crib
    kyle: {
      angle: mix(RIGHT, 0.88 * BACK, away), watches: 1 - 0.75 * smooth(p.dad + 0.35, p.dad + 0.85, t) - 0.25 * smooth(p.rest - 0.2, p.rest + 0.4, t) + 0.25 * listens, nod: listens,
      leans: 1 - 0.35 * smooth(p.dad + 0.35, p.dad + 0.85, t), holds: 1 - smooth(p.rest + 0.05, p.rest + 0.7, t),
    },
    mother: {
      angle: mix(mix(LEFT, RIGHT, smooth(p.rest + 0.28, p.rest + 0.95, t)), 1.12 * BACK, late), watches: 1 - 0.75 * smooth(p.dad + 0.5, p.dad + 1, t) - 0.25 * smooth(p.rest - 0.4, p.rest + 0.1, t) + 0.25 * listens,
      holds: 1 - smooth(p.rest - 0.25, p.rest + 0.35, t), heart: smooth(p.rest + 0.6, p.rest + 1.15, t) * (1 - smooth(p.kyle - 0.05, p.kyle + 0.45, t)),
    },
    arrives,
  };
}
function doctor(ctx, t, see, { there, x, z, amp, angle, down, hand, head }) {
  if (!there) return;
  const at = stand(see, { ...DOCTOR, x, z });
  const [dx, dy, dh] = at;
  if (dx - 0.4 * dh > W + 60) return;
  halo(ctx, dx, dy, mix(0.24, 0.36, down) * dh, '#070a30', 0.7, { flat: 0.16, op: 'multiply', grain: 0.3 });
  const his = inUnits(see([DOCTOR.x - 0.47, CRIB.rim + 0.0, -0.02]), at); // his hand on the rim of the crib. Hers comes to lie on it
  const towards = clamp(1 - Math.abs(angle - BACK) / RIGHT); // with her back to us the lamp only draws her edges
  const [base, lit, dark] = CAST.rebecca.coat;
  const past = 1 - smooth(DOCTOR.x - 0.6, DOCTOR.x, x); // 0..1 = when she goes, the lamp comes to stand on her other side
  const her = {
    t, look: { ...CAST.rebecca, coat: [mixHex(base, dark, 0.42 * towards), lit, mixHex(dark, '#1d3a74', 0.5 * towards)] }, hair: 'bun', angle, down, head, nod: 0.45 * down, amp, ph: Math.abs(x - DOCTOR.from) / (0.6 * DOCTOR.h),
    l: mix(mix(1, 0.85, towards), 0.3, past), r: mix(mix(0.3, 0.6, towards), 1, past), shade: mix(0.6, 1, towards), sun: [mix(-0.75, 0.75, past), -0.65], shine: 0.95, rim: 0.2, size: 104,
  };
  const arm = { on: hand, at: his, elbow: [his[0] + 66, his[1] + 158], up: [0.72, -0.24, 0.5], face: [0.1, 0.86, 0.5], pose: POSE.rest };
  if (hand <= 0) { body(ctx, ...at, { ...her, left: { ...arm, last: true } }); return; }
  // she lifts it in front of herself: for us it goes behind her coat and behind her upper arm, and comes out over her shoulder
  const only = (part) => body(ctx, ...at, { ...her, parts: 'arms', right: { hidden: true }, left: { ...arm, part } });
  only('below');
  body(ctx, ...at, { ...her, left: { hidden: true } });
  const hangs = 1 - smooth(0.02, 0.2, hand);
  if (hangs > 0) { ctx.save(); ctx.globalAlpha *= hangs; only('below'); ctx.restore(); }
  only('upper');
}
/** Their shadows run away from the little lamp */
function shadows(ctx, t, see) {
  for (const [who, side] of [[KYLE, -1], [MOTHER, 1]]) {
    const [x, y, h] = stand(see, who);
    longShadow(ctx, [x, y], [x + side * 0.95 * h, y + 0.24 * h], h, (c, look) => body(c, 0, 0, 1000, { t, look, angle: side < 0 ? RIGHT : LEFT, short: side < 0 ? 1 : 0, hair: side < 0 ? 'short' : 'bun' }), { colour: '#070a30', a: 0.5 });
  }
}

/** The whole room. behind(ctx) is drawn onto the glass, before the people. lamp 0..1 = the light of the small lamp in the air */
export function cabWorld(ctx, t, s, { type: withType = true, behind = null, lamp = 1 } = {}) {
  const p = cabPlan(s);
  const pose = cabPose(t, p);
  const see = eye(pose);
  const acts = acting(t, p);
  room(ctx, t, pose, see, { stars: 1 - 0.75 * smooth(p.quote - 0.6, p.quote, t), lamp });
  if (withType) quote(ctx, t, p, s, see);
  behind?.(ctx, see);
  const { nod: listens, ...his } = acts.kyle;
  const people = (c) => {
    crib(c, see, t);
    pinned(c, see, t);
    father(c, see, t, { ...his, nod: mix(mix(0, -0.55, his.watches), -0.36, listens) });
    mother(c, see, t, { ...acts.mother, nod: mix(mix(0, -0.5, acts.mother.watches), -0.4, listens) });
  };
  const floor = see([0, 0, 0])[1];
  if (floor < H + 40) mirrored(ctx, floor, 0.15, people, { from: floor });
  nightLight(ctx, see, lamp * (1 + 0.45 * smooth(p.swears - 0.15, p.swears + 0.45, t) * (1 - smooth(p.safe + 0.6, p.rest + 0.3, t)))); // with the promise it gets a little lighter
  if (see([SWITCH_AT[0] - 1, 0, 0])[0] < W + 80) {
    const [x, y, k] = see([SWITCH_AT[0], 0, SWITCH_AT[1]]);
    halo(ctx, x, y, 1.5 * k, '#070a30', 0.6, { flat: 0.2, op: 'multiply', grain: 0.3 });
    lever(ctx, inside(see, [SWITCH_AT[0], 0, SWITCH_AT[1]], SMALL), leverAt([0, 0], 1.02), { angle: 0.035 * Math.sin(t * 1.3), date: 1, dateText: ['FOR', 'KJ'], t });
  }
  if (floor < H + 200) shadows(ctx, t, see);
  people(ctx);
  doctor(ctx, t, see, acts.doctor);
  if (withType) title(ctx, t, p);
}
function title(ctx, t, p) {
  const gone = 1 - s2(lin(p.doctor - 0.1, p.doctor + 0.2, t));
  if (gone <= 0) return;
  ctx.save();
  ctx.globalAlpha *= gone;
  words(ctx, t, [{ w: 'MOM', t: p.mom }, { w: 'AND', t: p.dad - 0.18 }, { w: 'DAD', t: p.dad }], W / 2, 196, { size: 150, align: 'center' });
  ctx.restore();
}
const PALE = '#b1aeec';
const LINE = { first: 124, every: 98, size: 88 };
/** Her sentence on the glass, word for word. Before the promise it stays pale. Each line comes right above the three heads and pushes the ones before it up */
function quote(ctx, t, p, s, see) {
  if (t < p.quote - 0.2 || t > p.rest + 0.5) return;
  const [, y] = see([0, 3.05, GLASS_AT]); // it stands on the glass: when the camera looks down again, it leaves upwards
  const [, still] = eye(cabPose(p.safe + 0.3, p))([0, 3.05, GLASS_AT]);
  const dy = t > p.safe + 0.3 ? y - still - 380 * s2(lin(p.rest - 0.28, p.rest + 0.46, t)) : 0; // and it is a little ahead of the camera, so that nothing of it is left when their switch comes
  const said = (from, to, after) => spoken(s.T, from, to, after - 0.1).map(({ w, t: at }) => ({ w: /^WORK/.test(w) ? 'WORK,' : /^SAFE/.test(w) ? 'SAFE.”' : w.replace(/[.,]$/, ''), t: at }));
  const list = [
    [{ w: '“I', t: s.T.G("I don't", 0, p.quote - 0.1) }, ...said("don't", 'work', p.quote)],
    said('but', 'promise', p.quote), said('I will do', 'I can', p.quote + 1.5), said('to make', 'safe', p.quote + 2),
  ];
  const waits = list.slice(1).reduce((sum, [first]) => sum + 1 - s2(lin(first.t - 0.34, first.t + 0.04, t)), 0); // so many lines are still to come
  list.forEach((line, row) => words(ctx, t, line, W / 2, LINE.first + (row + waits) * LINE.every + dy, { size: LINE.size, align: 'center', color: row === 0 ? PALE : P.cream, tint: row === 1 ? (i) => (i < 2 ? PALE : P.g1) : null }));
  words(ctx, t, [{ w: 'REBECCA', t: p.quote + 0.3 }, { w: 'AHRENS-NICKLAS', t: p.quote + 0.45 }], W / 2, LINE.first + 3.72 * LINE.every + dy, { size: 40, font: 'sans', weight: 700, sp: 0.06, color: '#9ed4ff', align: 'center' });
}
export const cab = (ctx, t, s) => cabWorld(ctx, t, s);

// ── 5.16 → 5.17: through the glass. The milk clears pane by pane, from the two in the middle to both sides, and the shadows are two people: the room begins exactly as large as its shadow. Then the bars of the window pass us on the left and the right ──
/** So many panes away from the middle, [left, right] = the bars at their sides: 0 = the two in the middle, together */
const panesAt = (bars, away) => (away === 0 ? [[bars[3], bars[5]]] : [[bars[3 - away] ?? null, bars[4 - away]], [bars[4 + away], bars[5 + away] ?? null]]);
export const throughTheGlass = {
  k: 'fn', lead: 0.5, dur: 1.1,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const clear = [0, 1, 2, 3, 4].map((away) => smooth(0.08 + 0.12 * away, 0.34 + 0.12 * away, u));
    const glass = hardestWorld(ctx, t, s, undefined, 1 - clear[0]); // we go in where the bar in the middle was
    if (clear[0] <= 0) return undefined;
    const own = timesOf(s, '5.17', '5.22');
    const [fx, fy, fk] = eye(cabPose(t, cabPlan(own)))([0, 0, 0]);
    const free = smooth(0.4, 0.9, u);
    const size = Math.exp(mix(Math.log(Math.min(1, glass.k / fk)), 0, free));
    const [x, y] = [mix(glass.x, fx, free), mix(glass.floor, fy, free)];
    const [sheet, c] = memo('sheet for the room behind the glass', () => canvas(W + 120, H + 120));
    c.reset();
    c.translate(60, 60);
    through(c, { x: fx, y: fy, r: 1 }, { x, y, r: size }, (q) => cabWorld(q, t, own));
    if (u >= 0.9) { ctx.drawImage(sheet, -60, -60); return undefined; } // the whole window has passed us
    ctx.save();
    ctx.beginPath();
    trace(ctx, glass.outline);
    ctx.clip();
    clear.forEach((a, away) => {
      if (a <= 0) return;
      ctx.save();
      ctx.beginPath();
      for (const [left, right] of panesAt(glass.bars, away)) trace(ctx, [left?.[1] ?? [-60, -60], right?.[1] ?? [W + 60, -60], right?.[0] ?? [W + 60, H + 60], left?.[0] ?? [-60, H + 60]]);
      ctx.clip();
      ctx.globalAlpha *= a;
      ctx.drawImage(sheet, -60, -60);
      ctx.restore();
    });
    ctx.restore();
    glass.bars.forEach((_, i) => { if (i !== 4 && clear[Math.abs(i - 4) - 1] > 0) glass.bar(ctx, i); }); // they stand in front of the room
    return undefined;
  },
};
// ── 5.21 → C8: the glass clears once more, this time onto the real picture. Then we go through it, between the two of them ──
export const glassOpens = {
  k: 'fn', lead: 0.45, dur: 0.96,
  fn(ctx, u, before, clip, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return clip(ctx);
    const near = cruise((u - 0.04) / 0.92);
    const middle = { x: 975, y: 262, r: 1 }; // the free place between the two of them, above the lamp: so the lamp leaves downwards
    const now = { x: mix(middle.x, W / 2, near), y: mix(middle.y, H / 2, near), r: Math.exp(Math.log(7) * near) };
    const clear = s2(clamp(u / 0.46));
    const frame = (c, see) => trace(c, [onGlass(see, -2.84, 0.16), onGlass(see, -2.84, TOP), onGlass(see, 2.84, TOP), onGlass(see, 2.84, 0.16)].map((point) => point.slice(0, 2))); // the middle pane, down to the sill
    through(ctx, middle, now, (c) => cabWorld(c, t, s, {
      lamp: 1 - smooth(0.24, 0.6, u), // the air in front of the clear pane is clear too
      behind: (q, see) => {
        q.save();
        q.beginPath();
        frame(q, see);
        q.clip();
        // the picture stands still while we come closer: it is already as large as it will be
        q.translate(middle.x, middle.y);
        q.scale(1 / now.r, 1 / now.r);
        q.translate(-now.x, -now.y);
        if (clear >= 1) clip(q);
        else {
          q.globalAlpha *= smooth(0, 0.08, u);
          lightOver(q, 'the glass clears', clip, ringOfLight(now.x, now.y, 0, 1700 * clear ** 1.5, 60 + 300 * clear));
        }
        q.restore();
      },
    }));
    return undefined;
  },
};
