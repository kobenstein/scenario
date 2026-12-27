// S.06 · Three small golden switches lie in your open hand: the letter, the bus, the box for your father. Next to them, as high as a house, stands the copper lever that Kyle had to throw.
import { art, bk, circlePts, form, glide, halo, H, limb, lin, mix, orb, prng, rgba, s2, scaled, sh, type, W } from '../../../../bausatz/index.mjs';
import { aim, hand, POSE } from '../../../../bausatz/hands.mjs';
import { eye, inside } from './eye.mjs';
import { smooth } from './passage.mjs';
import { CAST } from './people.mjs';
import { helmet } from './s3_teile.mjs';
import { sparks } from './s5_decade.mjs';
import { inSteps } from './s6_teile.mjs';
import { gripAt, HINGE, lever, leverAt } from './switch.mjs';

export function palmPlan(s) {
  const start = s.r('S.06');
  return { start, smaller: s.w('smaller'), kyle: s.w("Kyle's"), yours: s.w('yours to'), give: s.w('to give') + 0.2, end: s.r('S.07') };
}

/** A light in the sky with the small dark plane behind it. gold 0..1 = it has been cleared */
export function farPlane(c, x, y, r, gold = 0, a = 1) {
  if (a <= 0) return;
  halo(c, x, y, 8.5 * r, inSteps('#b9d6ff', '#ffc65e', gold), 0.8 * a, { grain: 0.25 });
  form(c, [[x - 2.7 * r, y - 0.2 * r, 1], [x, y - 0.75 * r], [x + 2.7 * r, y - 0.2 * r, 1], [x, y + 0.5 * r]], rgba('#3a2f86', 0.9 * a));
  form(c, circlePts(x, y, r, 18), rgba(inSteps('#f2f8ff', '#fff0b4', gold), a));
}

// ── the great lever ──
/** Where its foot stands, how large it is measured by station 5 (any larger and its YES would touch the upper edge), how far its board looks to our left */
const GREAT = { at: [1.55, 0, 4.6], size: 0.985, turn: 0.95 };
const STANDS = leverAt([0, 0], GREAT.turn);
/** We look up to it from the ground, over your hand. Its three words stand between the upper edge and the subtitles */
const lookUp = (rise) => eye({ at: [0, 0.6, 0.2 * rise], pitch: 0.22, f: 1100, cx: 960, cy: 636, near: 0.3 });
/** The second at which copper meets copper, and what is left of the blow at time t, 1 … 0 */
const meets = (p) => p.kyle + 0.2;
const blow = (t, p) => (t < meets(p) ? 0 : Math.exp(-7 * (t - meets(p))));
/** How far its blade is thrown: at first it stands out over your hand, then it takes a run and hits the jaws of YES (1) */
function blade(t, p) {
  const v = t - meets(p);
  if (v >= 0) return 1 - 0.06 * Math.exp(-12 * v) * Math.abs(Math.sin(30 * v));
  return mix(0.025 * Math.sin(1.7 * t), -0.1, s2(lin(-0.62, -0.32, v))) + 1.1 * lin(-0.32, 0, v) ** 2.3;
}
function ground(ctx, see, lit) {
  const horizon = see([0, 0, 400])[1];
  ctx.fillStyle = '#10154a';
  ctx.fillRect(-60, -60, W + 120, H + 120);
  form(ctx, (c) => c.rect(-60, -60, W + 120, horizon + 60), '#171c66', sh(0, horizon, 0, horizon - 860, '#6a4cae', 0.85), sh(0, horizon, 0, horizon - 430, '#d67a86', 0.75), sh(0, horizon, 0, horizon - 150, '#ffb98a', 0.6));
  const random = prng(41);
  for (let i = 0; i < 60; i++) form(ctx, circlePts(W * random(), (horizon - 420) * random(), 1.1 + 1.7 * random(), 8), rgba('#dfe0ff', 0.35 + 0.5 * random()));
  form(ctx, (c) => c.rect(-60, horizon - 2, W + 120, H), '#2c1f62', sh(0, H + 40, 0, horizon + 60, '#0b0a30', 0.95));
  const [x, y, k] = see(GREAT.at);
  halo(ctx, x - 0.3 * k, y - 2 * k, 2.9 * k, '#ffb070', 0.5 * lit, { grain: 0.7 }); // the great lamp lights up the haze behind it
  halo(ctx, x - 0.4 * k, y, 3.8 * k, '#e8954a', 0.25 + 0.6 * lit, { flat: 0.22, grain: 0.6 });
}
/** Three small planes wait in the sky, one for each of your switches. When you have turned it, its plane gets the golden light and goes down */
function waiting(ctx, t, p) {
  flips(p).forEach((from, i) => {
    const turn = 2.1 + 0.42 * (t - p.start) + (i * Math.PI * 2) / 3;
    const goes = Math.max(0, t - from - 0.05);
    const gold = s2(lin(0, 0.2, goes));
    const [x, y] = [520 + 330 * Math.cos(turn), 236 + 62 * Math.sin(turn)];
    const sinks = goes ** 1.7;
    farPlane(ctx, x + 60 * sinks, y + 60 * sinks, 6.2 + 1.5 * Math.sin(turn) + 1.6 * gold, gold);
  });
}
/** At "Kyle's" it flies up into YES. His helmet sits on the end of its handle like a cap. behind, aside as in palm() */
function great(ctx, t, p, see, { behind, aside }) {
  const v = t - meets(p);
  const lit = s2(lin(-0.02, 0.1, v));
  ground(ctx, see, lit);
  waiting(ctx, t, p);
  behind?.(ctx);
  if (aside > W - 760) return; // it is still beside the picture
  ctx.save();
  ctx.translate(aside, 0);
  const mine = inside(see, GREAT.at, GREAT.size);
  const angle = blade(t, p);
  lever(ctx, mine, STANDS, { angle, yes: lit, date: 1, dateText: ['FOR', 'KJ'], t });
  const [grip, joint] = [gripAt(angle), [0.2, HINGE, gripAt(0)[2]]];
  const [hx, hy] = mine(STANDS.put(joint));
  const [gx, gy, gk] = mine(STANDS.put(grip.map((value, i) => mix(joint[i], value, 1.1))));
  const nods = v > 0 ? 0.3 * Math.exp(-4.5 * v) * Math.sin(15 * v) : 0.03 * Math.sin(1.7 * t + 1);
  scaled(ctx, gx, gy, 1, (c) => helmet(c, 0, 0, 0.2 * gk, { turn: -0.5, l: 0.6, r: 0.9 }), Math.atan2(gy - hy, gx - hx) + Math.PI / 2 + nods);
  if (v > 0 && v < 1.3) {
    const [sx, sy, sk] = mine(STANDS.put([0.36, gripAt(0)[1] + 0.9, joint[2]]));
    halo(ctx, sx, sy, 2.2 * sk, '#fff0c0', 0.95 * Math.exp(-4 * v) * lin(0, 0.05, v), { grain: 0.2 });
    sparks(ctx, sx, sy, v, sk / 330, { seed: 606, count: 100 });
  }
  ctx.restore();
}

// ── what lies in your hand ──
const OPEN = { x: 432, y: 878, size: 880 };
const openHand = () => art('your open hand with the small switches', 1500, 900, (c) => {
  hand(c, 640, 460, OPEN.size, { look: CAST.you, pose: POSE.flat, side: 'right', yaw: 52, pitch: -16, roll: 87, l: 0.25, r: 0.75, top: 0.85, shade: 0.75, elbow: [-520, 640] });
}, 1);
const SPOTS = [[-160, -40], [28, -52], [214, -54]];
const GOLD = { base: '#d79f38', lit: '#ffe9a6', dark: '#8a5a22', night: '#5a3a1c' };
const SIGNS = [
  (c) => { form(c, (q) => q.roundRect(-20, -14, 40, 28, 3), '#4a2f14'); form(c, limb([[-18, -11], [0, 5], [18, -11]], [2, 2, 2], 3), '#e9bb5c'); },
  (c) => { form(c, (q) => q.roundRect(-22, -14, 44, 25, 6), '#4a2f14'); for (const x of [-14, -3, 8]) form(c, (q) => q.rect(x, -9, 8, 8), '#e9bb5c'); for (const x of [-11, 12]) form(c, circlePts(x, 12, 5, 12), '#4a2f14'); },
  (c) => { form(c, (q) => q.roundRect(-12, -9, 24, 24, 4), '#4a2f14'); form(c, (q) => q.roundRect(-14, -17, 28, 8, 3), '#4a2f14'); form(c, (q) => { q.rect(-2, -4, 4, 14); q.rect(-7, 1, 14, 4); }, '#e9bb5c'); },
];
/** One small switch. on 0..1 = its lever goes over from the left to the right, light 0..1 */
function little(c, x, y, size, sign, on, light) {
  if (size <= 0.01) return;
  scaled(c, x, y, size, (q) => {
    form(q, (b) => b.ellipse(6, 3, 92, 13, 0, 0, 7), rgba('#4a1f1c', 0.55));
    const a = mix(-0.62, 0.62, on);
    const [bx, by] = [96 * Math.sin(a), -66 - 96 * Math.cos(a)];
    form(q, [[-80, -56], [-62, -80], [62, -80], [80, -56]].map(([px, py]) => [px, py, 1]), GOLD.lit, sh(90, 0, -10, 0, GOLD.base, 0.8));
    form(q, (b) => b.ellipse(0, -68, 30, 7, 0, 0, 7), '#4a2f14');
    form(q, limb([[0, -66], [bx, by]], [9, 7], 10), GOLD.base, sh(bx * 0.5 - 14, 0, bx * 0.5 + 4, 0, GOLD.dark, 0.8), sh(bx * 0.5 + 14, 0, bx * 0.5 + 2, 0, '#fff3c4', 0.8));
    form(q, circlePts(bx, by, 21, 36), inSteps(GOLD.base, '#ffd76a', light), orb(bx + 6, by - 8, 17, '#fffbe2', 0.95), sh(bx - 24, by + 10, bx - 2, by - 4, GOLD.dark, 0.6 * (1 - light)));
    form(q, (b) => b.roundRect(-80, -57, 160, 58, 7), GOLD.base, sh(0, 8, 0, -30, GOLD.dark, 0.85), sh(88, 0, 30, 0, GOLD.lit, 0.6), sh(-90, 0, -40, 0, GOLD.dark, 0.6));
    form(q, (b) => b.roundRect(2, -46, 68, 38, 5), inSteps('#6b431b', '#fff0b8', light));
    type(q, 'YES', 36, -15, { size: 33, font: 'sans', weight: 700, align: 'center', color: inSteps('#b98636', '#4a2407', light) });
    scaled(q, -40, -27, 1.12, SIGNS[sign]);
    if (light > 0) { halo(q, bx, by, 120, '#ffc452', 0.9 * light); halo(q, 36, -27, 90, '#ffd98a', 0.5 * light); }
  });
}
/** The receiver of the old telephone, as station 4 draws it, origin in its middle */
export function receiverAlone(c) {
  form(c, limb([[-86, 4], [-60, -18], [0, -26], [60, -18], [86, 4]], [16, 13, 12, 13, 16], 40), '#f3e0d6', sh(0, 10, 0, -22, '#8a5a86', 0.75), sh(110, -20, 50, -10, '#ffffff', 0.85));
  for (const side of [-1, 1]) form(c, (q) => q.roundRect(side * 88 - 21, -6, 42, 24, 9), '#d9bdb8', sh(side * 88 - 24, 20, side * 88 + 8, 0, '#6b4478', 0.8));
}
/** Where your hand is */
const handPlace = (t, p) => {
  const rise = glide(t, [[p.start - 0.6, 0], [p.kyle + 0.35, 1], [p.end + 0.8, 1.35]]);
  return { rise, hx: OPEN.x + 14 * rise, hy: OPEN.y + 12 - 20 * rise + 4 * Math.sin(1.3 * t) };
};
/** Where the receiver lies in your hand, and how large */
export const LYING = { size: 2.75, at: (t, s) => { const { hx, hy } = handPlace(t, palmPlan(s)); return [hx + 22, hy - 78]; } };

const flips = (p) => [p.yours + 0.02, mix(p.yours, p.give, 0.52), p.give + 0.04];
/** The receiver breaks into three pieces, u 0..1, and each of them becomes one of your switches */
function breaks(ctx, hx, hy, u) {
  const CUTS = [-120, -36, 36, 120];
  SPOTS.forEach(([dx, dy], i) => {
    const share = smooth(0.08 * i, 0.72 + 0.14 * i, u);
    const middle = (CUTS[i] + CUTS[i + 1]) / 2;
    const [x, y] = [mix(hx + 22 + middle * LYING.size, hx + dx, share), mix(hy - 78, hy + dy - 34, share) - 46 * Math.sin(Math.PI * share)];
    ctx.save();
    ctx.globalAlpha *= 1 - s2(lin(0.62, 1, share));
    scaled(ctx, x, y, LYING.size * mix(1, 0.62, share), (c) => {
      c.beginPath();
      c.rect(CUTS[i] - middle, -70, CUTS[i + 1] - CUTS[i], 140);
      c.clip();
      c.translate(-middle, 0);
      receiverAlone(c);
    }, [-0.5, 0.25, 0.5][i] * share);
    ctx.restore();
    halo(ctx, x, y, 170, '#ffd27a', 0.85 * Math.sin(Math.PI * share), { grain: 0.3 });
  });
}
/**
 * S.06. For the way in: lying = false: without the receiver, there it is drawn on top of everything · behind(ctx) draws something that stands far behind the great lever
 * aside = px the lever is still away on the right · reach = px your hand is still away, [x, y]
 */
export function palm(ctx, t, s, { lying = true, behind = null, aside = 0, reach = [0, 0] } = {}) {
  const p = palmPlan(s);
  const { rise, hx, hy: calm } = handPlace(t, p);
  const v = t - meets(p);
  const hy = calm + 9 * blow(t, p) * Math.sin(36 * Math.max(0, v)); // the ground shakes when the great one hits
  const see = lookUp(rise);
  great(ctx, t, p, see, { behind, aside });
  const light = flips(p).map((from) => s2(lin(from, from + 0.12, t)));
  ctx.drawImage(openHand(), hx - 640 + reach[0], hy - 460 + reach[1]);
  const all = light.reduce((sum, value) => sum + value, 0) / 3;
  if (all > 0) halo(ctx, hx + 30, hy - 90, 520, '#ffbe58', 0.35 * all, { flat: 0.5 });
  const breaksAt = p.start + 0.41; // not before the way in is over, because until then the whole receiver is drawn on top
  const comes = (i) => breaksAt + 0.16 + 0.1 * i;
  const u = lin(breaksAt, breaksAt + 0.46, t);
  if (lying && u < 1) breaks(ctx, hx, hy, u);
  SPOTS.forEach(([dx, dy], i) => {
    const since = t - comes(i);
    if (since <= 0) return;
    const size = 1.02 * bk(lin(0, 0.42, since));
    const over = t < flips(p)[i] ? 0 : 1 - Math.exp(-15 * (t - flips(p)[i])) * Math.cos(24 * (t - flips(p)[i]));
    const after = Math.max(0, v - 0.03 - 0.03 * i);
    const hops = 34 * Math.exp(-5 * after) * Math.abs(Math.sin((10 + i) * after)); // your three jump for a moment
    little(ctx, hx + dx, hy + dy - hops, size, i, over, light[i]);
  });
  finger(ctx, t, p, hx, hy);
}
/** The forefinger of your other hand turns them over one after the other */
function finger(ctx, t, p, hx, hy) {
  const at = flips(p);
  if (t < at[0] - 0.7) return;
  const ball = (i, side) => [hx + SPOTS[i][0] + side * 58, hy + SPOTS[i][1] - 150];
  const away = [hx - 420, hy - 760];
  const stops = [
    [at[0] - 0.6, away], [at[0] - 0.12, [ball(0, -1)[0] - 46, ball(0, -1)[1] - 34]], [at[0] + 0.05, [ball(0, 1)[0] - 6, ball(0, 1)[1] + 2]],
    [mix(at[0], at[1], 0.62), [ball(1, -1)[0] - 40, ball(1, -1)[1] - 46]], [at[1] + 0.05, [ball(1, 1)[0] - 6, ball(1, 1)[1] + 2]],
    [mix(at[1], at[2], 0.62), [ball(2, -1)[0] - 40, ball(2, -1)[1] - 46]], [at[2] + 0.05, [ball(2, 1)[0] - 6, ball(2, 1)[1] + 2]], [at[2] + 0.55, [ball(2, 1)[0] + 60, ball(2, 1)[1] - 420]], [p.end + 0.6, [ball(2, 1)[0] + 40, ball(2, 1)[1] - 700]],
  ];
  const tip = glide(t, stops);
  const options = { look: CAST.you, pose: POSE.point, side: 'right', yaw: 150, pitch: 14, roll: 126, l: 0.2, r: 0.85, top: 0.3, under: 0.5, shade: 0.8 };
  const size = 700;
  const [x, y] = aim(tip, 'index', size, options);
  hand(ctx, x, y, size, { ...options, elbow: [x - 900, y - 620] });
}
