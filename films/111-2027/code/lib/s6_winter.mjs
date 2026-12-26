// S.25 to S.31 · The gold of the firework rains down on Jack Clark's house, and on its way it cools down to snow. The round window still flickers. The camera flies through it into the attic (s6_playroom.mjs, s6_weekend.mjs).
// It is a few days before Christmas now: deep snow, and a snowman who wears his cap and his scarf.
import {
  art, blob, circlePts, form, H, halo, limb, lin, mix, prng, rgba, s2, scaled, sh, W, withUnit,
} from '../../../../bausatz/index.mjs';
import { candlelight, clarksHouse, flicker, ROUND } from './clarks_house.mjs';
import { smooth } from './passage.mjs';
import { cap, CLARK } from './s1_teile.mjs';
import { lens, METRE } from './s6_playroom.mjs';
import { inSteps } from './s6_teile.mjs';
import { weekend, weekendPlan, weekendView } from './s6_weekend.mjs';
import { firTree } from './trees.mjs';
import { snow } from './winter.mjs';

const TURN = 2 * Math.PI;
const SNOW = ['#aebcf6', '#f3f6ff', '#5b6bc0'];
const FOOT = [1060, 872]; // where the house stands on the screen at the beginning
const NEAR = [71, 76]; // px per metre, while the camera is still outside: it comes a little closer all the time
const BEHIND = [718, 512]; // the point of the attic right behind the middle of the window
const EDGE = 220; // the pictures of the land go on beyond the screen

// ── the camera ──
/** A ride that gathers speed, keeps it and slows down. 0..1 */
const ride = (u, ramp = 0.32) => {
  const top = 1 / (1 - ramp);
  if (u <= 0) return 0;
  if (u >= 1) return 1;
  if (u < ramp) return (top * u * u) / (2 * ramp);
  return u > 1 - ramp ? 1 - (top * (1 - u) ** 2) / (2 * ramp) : top * (u - ramp / 2);
};
/** Where the camera is: k = px per metre at the front of the house, [x, y] = the middle of its round window on the screen, view = the same for the attic behind it */
function flight(t, p) {
  const share = ride(lin(p.in - 0.68, p.in + 0.92, t));
  const near = mix(...NEAR, lin(p.house - 0.4, p.in - 0.3, t));
  const end = weekendView(t, p);
  const full = 2000 / (2000 / METRE / end.zoom - 1.6);
  const k = Math.exp(mix(Math.log(near), Math.log(full), share));
  const along = (k - near) / (full - near);
  const [x0, y0] = [FOOT[0], FOOT[1] + ROUND.y * near];
  const m1 = full / METRE;
  const [x, y] = [mix(x0, W / 2 + m1 * (BEHIND[0] - end.x), along), mix(y0, H / 2 + m1 * (BEHIND[1] - end.y), along)];
  const m = k / METRE;
  return { share, k, near, x, y, view: share >= 1 ? end : { x: BEHIND[0] - (x - W / 2) / m, y: BEHIND[1] - (y - H / 2) / m, zoom: 2000 / METRE / (2000 / k + 1.6) } };
}
/** The round window on the screen while we are outside, for the way into this picture */
export function windowOutside(t, p) {
  const { x, y, k } = flight(t, p);
  return { x, y, r: ROUND.r * k, frame: ROUND.frame * k };
}

// ── the land ──
const sheet = (key, draw) => art(key, W + 2 * EDGE, H + 2 * EDGE, (c) => { c.translate(EDGE, EDGE); draw(c); }, 1);
const hill = (c, points, tone, lit, dark, deep = 420) => form(c, (q) => blob(q, [[-EDGE - 40, H + EDGE + 40, 1], ...points, [W + EDGE + 40, H + EDGE + 40, 1]]), tone, sh(0, points[0][1] - 70, 0, points[0][1] + 110, lit, 0.8), sh(0, points[0][1] + deep, 0, points[0][1] + 50, dark, 0.85));
const far = () => sheet('winter land far away', (c) => {
  form(c, (q) => q.rect(-EDGE, -EDGE, W + 2 * EDGE, H + 2 * EDGE), '#25338f', sh(0, -EDGE, 0, 440, '#0f164e', 0.98), sh(0, 720, 0, 250, '#7288e0', 0.75));
  const random = prng(2501);
  for (let i = 0; i < 190; i++) form(c, circlePts(mix(-EDGE, W + EDGE, random()), mix(-EDGE, 470, random() ** 1.2), 0.9 + 2 * random() ** 3, 8), rgba('#eef3ff', 0.3 + 0.6 * random()));
  hill(c, [[-260, 590], [120, 520], [430, 566], [760, 512], [1180, 566], [1620, 500], [2220, 560]], '#4a5bb6', '#8b9deb', '#3a489f');
  for (let i = 0; i < 52; i++) { const x = mix(-200, W + 200, (i + random()) / 52); firTree(c, x, 566 + 22 * Math.sin(1.7 * i), 40 + 40 * random(), { seed: i % 4, tone: '#2a3a90', lit: '#7488dd', snowy: 1, floors: 5 }); }
  hill(c, [[-260, 660], [300, 604], [800, 650], [1300, 610], [1700, 652], [2220, 618]], '#7888da', '#bccaff', '#5a69c2');
});
const firsBehind = () => sheet('firs behind the house', (c) => {
  for (const [x, y, high, seed] of [[96, 742, 330, 1], [262, 716, 250, 2], [470, 700, 210, 3], [604, 752, 420, 1], [742, 742, 330, 2], [1520, 734, 380, 3], [1664, 752, 470, 1], [1810, 742, 360, 2], [1950, 760, 500, 3], [-60, 760, 430, 2]]) firTree(c, x, y, high, { seed, tone: '#1f2c78', lit: '#8396ea', snowy: 1, floors: 7 });
});
/** The snow before and behind the house, with the prints of two feet from the door to the snowman */
const ground = () => sheet('snow round the house', (c) => {
  hill(c, [[-260, 742], [180, 716], [620, 752], [1080, 790], [1500, 742], [2220, 716]], '#97a6ec', '#d9e2ff', '#5b6ac4', 480);
});
const before = () => sheet('snow before the house', (c) => {
  form(c, (q) => blob(q, [[-EDGE - 40, H + EDGE + 40, 1], [-EDGE - 40, 890, 1], [120, 880], [430, 902], [700, 862], [900, 868], [1200, 858], [1500, 872], [1790, 850], [W + EDGE + 40, 866, 1], [W + EDGE + 40, H + EDGE + 40, 1]]), SNOW[0], sh(0, 840, 0, 940, SNOW[1], 0.8), sh(0, H + 60, 0, 900, SNOW[2], 0.85), sh(-EDGE, 0, 500, 0, SNOW[2], 0.4));
  // the round window lies on it once more, as light, with its cross
  halo(c, 1040, 946, 560, '#ffb765', 0.5, { flat: 0.2, op: 'source-over', grain: 0.6 });
  const [px, py, wide, high] = [1036, 952, 292, 56];
  form(c, (q) => q.ellipse(px, py, wide, high, 0, 0, TURN), '#ffd591', sh(px, py - 1.3 * high, px, py + 0.2 * high, '#fff3cf', 0.9), sh(px - wide, 0, px - 0.2 * wide, 0, '#f0ae7e', 0.7), sh(px + wide, 0, px + 0.2 * wide, 0, '#f0ae7e', 0.7));
  form(c, [[px - wide, py - 3.5], [px + wide, py - 3.5], [px + wide, py + 3.5], [px - wide, py + 3.5]], rgba('#b98aa8', 0.75));
  form(c, [[px + 14, py - high], [px + 26, py - high], [px - 12, py + high], [px - 34, py + high]], rgba('#b98aa8', 0.75));
  for (let i = 0; i < 13; i++) { // the footprints
    const u = i / 12;
    const [x, y] = [mix(868, 512, u) + (i % 2 ? 9 : -9) * mix(0.7, 1.2, u), mix(888, 986, u ** 1.2)];
    const size = mix(0.6, 1.15, u);
    form(c, (q) => q.ellipse(x, y, 13 * size, 5.4 * size, -0.35, 0, TURN), '#6676c8', sh(x + 14, y - 4, x - 6, y + 3, '#ffd9a4', 0.4));
  }
});

// ── the snow that lies on the house ──
function snowOnHouse(ctx, x, y, k) {
  const at = (mx, my) => [x + mx * k, y + my * k];
  const cover = (points, ...light) => form(ctx, (q) => blob(q, points.map(([mx, my, corner]) => [...at(mx, my), corner].slice(0, corner ? 3 : 2))), SNOW[0], ...light);
  const cold = (mx, my, wide) => sh(...at(mx, my - wide), ...at(mx, my + 0.4 * wide), SNOW[1], 0.95);
  const warm = (mx, my, wide, a = 0.8) => sh(...at(mx, my), ...at(mx, my - wide), '#ffcb8a', a);
  // the wing: its snow comes out from under the large roof
  cover([[3.62, -4.76, 1], [3.7, -5.2], [4.6, -5.02], [6.0, -4.46], [7.6, -3.86], [8.7, -3.42], [9.06, -3.16], [8.98, -2.84], [8.2, -3.08], [7.1, -3.42], [6.1, -3.86], [4.9, -4.2]], sh(...at(6.4, -5.2), ...at(5.8, -3.9), SNOW[1], 0.8), sh(...at(4.2, -4.2), ...at(6.0, -4.0), SNOW[2], 0.9), sh(...at(9.3, -3), ...at(6.6, -3.6), SNOW[2], 0.6));
  form(ctx, [[2.4, -7.14], [4.98, -3.74], [4.98, -3.2], [2.4, -6.6]].map(([mx, my]) => at(mx, my)), '#1b1849', sh(...at(0, -9.3), ...at(0, -5.8), '#0f0d38', 0.4));
  // chimney
  cover([[1.92, -9.72, 1], [1.9, -9.98], [2.2, -10.22], [2.72, -10.24], [3.14, -10.02], [3.18, -9.72, 1]], cold(2.5, -10.05, 0.3), sh(...at(3.3, -9.8), ...at(2.4, -9.8), SNOW[2], 0.7));
  // both slopes of the roof, thick and round at the eaves
  const slope = (q, up) => [4.98 * (1 - q), -3.74 - 6.56 * q - up];
  const upper = [[-0.03, 0.1], [0, 0.42], [0.1, 0.52], [0.26, 0.46], [0.44, 0.55], [0.62, 0.48], [0.8, 0.54], [0.93, 0.5]];
  const lower = [[0.92, -0.16], [0.78, -0.08], [0.66, -0.2], [0.5, -0.09], [0.37, -0.22], [0.24, -0.1], [0.1, -0.24], [0.02, -0.14]];
  const side = (list, sign) => list.map(([q, up]) => { const [mx, my] = slope(q, up); return [sign * mx, my]; });
  cover([...side(upper, -1), [0, -10.92], ...side(upper.toReversed(), 1), ...side(lower.toReversed(), 1), [0, -10.12], ...side(lower, -1)],
    sh(...at(-3.5, -7.3), ...at(-2.2, -6.3), SNOW[1], 0.95), sh(...at(4.9, -6.4), ...at(2.4, -8.2), SNOW[2], 0.55), sh(...at(-5.4, -3.2), ...at(-3.8, -5.0), SNOW[2], 0.6));
  // the small roof over the door, its steps, the sill
  cover([[-3.46, -2.92], [-3.5, -3.12], [-2.9, -3.5], [-2.15, -4.02], [-1.42, -3.52], [-0.8, -3.1], [-0.84, -2.9], [-1.3, -3.12], [-2.15, -3.66], [-3.0, -3.12]], sh(...at(-2.9, -3.9), ...at(-2.4, -3.2), SNOW[1], 0.9), warm(-1.6, -2.9, 0.5));
  cover([[0.56, -1.24, 1], [0.6, -1.36], [1.2, -1.44], [2.2, -1.4], [3.0, -1.45], [3.36, -1.34], [3.38, -1.24, 1]], cold(2, -1.4, 0.2), warm(1, -1.2, 0.3, 0.5));
  // a cap on the golden ring
  const arc = (r, from, to, count) => Array.from({ length: count + 1 }, (_, i) => { const a = mix(from, to, i / count); return [ROUND.x + r(i / count) * Math.cos(a), ROUND.y + r(i / count) * Math.sin(a)]; });
  cover([...arc((u) => 1.6 + 0.3 * Math.sin(Math.PI * u) ** 0.7, -2.62, -0.52, 14), ...arc((u) => 1.55 - 0.05 * Math.sin(3 * Math.PI * u) ** 2, -0.56, -2.58, 14)], cold(0, -7.3, 0.5), warm(0, -7.0, 0.26, 0.6), sh(...at(-1.6, -6.1), ...at(-1.0, -6.5), SNOW[2], 0.4), sh(...at(1.6, -6.1), ...at(0.8, -6.6), SNOW[2], 0.6));
}
/** The snow that has blown against its foot */
function drift(ctx, x, y, k) {
  const at = (mx, my) => [x + mx * k, y + my * k];
  form(ctx, (q) => blob(q, [[...at(-5.6, 0.7), 1], at(-5.2, 0.06), at(-4.2, -0.34), at(-3.5, -0.2), at(-2.2, -0.02), at(-0.9, -0.22), at(0.4, -0.56), at(1.8, -0.3), at(3.1, -0.42), at(4.6, -0.74), at(6.4, -0.5), at(7.9, -0.82), at(9.3, -0.2), [...at(10.2, 0.7), 1]]), SNOW[0],
    sh(...at(0, -0.8), ...at(0, 0.2), SNOW[1], 0.8), sh(...at(-6, 0), ...at(-3, 0), SNOW[2], 0.6), sh(...at(10, 0), ...at(5, 0), SNOW[2], 0.6), sh(...at(0, 0.8), ...at(0, 0), '#c9b6e2', 0.5));
}

// ── the snowman ──
/** He has Jack Clark's cap and scarf on. Origin on the ground, he is 420 high */
function snowman(c) {
  const ball = (x, y, r, flat = 1) => form(c, (q) => q.ellipse(x, y, r, r * flat, 0, 0, TURN), SNOW[0], sh(x + 1.05 * r, y - 0.35 * r, x - 0.25 * r, y + 0.1 * r, '#ffe6bd', 0.95), sh(x - 1.1 * r, y + 0.7 * r, x + 0.2 * r, y - 0.1 * r, SNOW[2], 0.95));
  halo(c, -30, 2, 190, '#3a479f', 0.6, { flat: 0.2, op: 'source-over', grain: 0.3 });
  const twig = (points, ...sides) => { for (const [list, r] of [[points, [5, 4, 2.6]], ...sides.map((one) => [one, [3, 1.6]])]) form(c, limb(list, r, 16), '#3a2140', sh(list[0][0] + 10, 0, list[0][0] - 30, 0, '#d99a72', 0.5)); };
  twig([[-60, -246], [-118, -290], [-164, -356]], [[-140, -322], [-176, -326]], [[-150, -336], [-146, -378]]);
  ball(0, -96, 112, 0.94);
  ball(4, -234, 80, 0.95);
  twig([[66, -250], [126, -268], [178, -246]], [[150, -258], [184, -282]], [[156, -256], [176, -222]]);
  ball(0, -346, 57);
  for (const [x, y] of [[16, -262], [18, -226], [15, -190]]) form(c, circlePts(x, y, 6.5, 14), '#241a4a');
  const [petrol, lit, dark] = CLARK.coat;
  form(c, limb([[40, -300], [62, -250], [54, -196]], [15, 17, 16], 20), petrol, sh(84, 0, 44, 0, lit, 0.85), sh(20, -300, 50, -270, dark, 0.8));
  for (const x of [42, 51, 60, 69]) form(c, limb([[x, -184], [x + 1, -166]], [2.6, 1.6], 6), petrol);
  form(c, limb([[-46, -308], [0, -292], [50, -306]], [14, 17, 14], 20), petrol, sh(64, 0, -6, 0, lit, 0.9), sh(-60, 0, 0, 0, dark, 0.8));
  for (const x of [2, 34]) form(c, circlePts(x, -356, 5.4, 14), '#241a4a');
  form(c, [[14, -346, 1], [14, -332, 1], [66, -334, 1]], '#f08a3c', sh(0, -348, 0, -334, '#ffd9a0', 0.8));
  for (const [x, y] of [[-6, -330], [2, -322], [13, -317], [25, -317], [36, -322]]) form(c, circlePts(x, y, 2.8, 10), '#241a4a');
  c.save();
  c.translate(2, -379);
  c.scale(0.72, 0.72);
  cap(c, { back: 1, l: 1, r: 0.25, lit: '#ffe0b0' });
  c.restore();
}
const front = () => sheet('snowman and firs before the house', (c) => {
  scaled(c, 408, 1020, 0.98, snowman);
  firTree(c, -34, 1200, 980, { seed: 1, tone: '#151f5c', lit: '#6d80da', snowy: 1, floors: 7 });
  firTree(c, 1916, 1290, 880, { seed: 3, tone: '#151f5c', lit: '#6d80da', snowy: 1, floors: 7 });
  form(c, (q) => blob(q, [[-EDGE - 40, H + EDGE + 40, 1], [-EDGE - 40, 1010, 1], [80, 1020], [420, 1034], [800, 1052], [1200, 1040], [1650, 1010], [W + EDGE + 40, 970, 1], [W + EDGE + 40, H + EDGE + 40, 1]]), '#7f8fdd', sh(0, 1000, 0, 1080, '#cfd9ff', 0.7), sh(0, H + 60, 0, 1030, '#4757ae', 0.8), sh(-EDGE, 0, 420, 0, '#4757ae', 0.5));
});

// ── the gold that turns into snow ──
/** What is left of the golden blossom at [x, y]: its sparks fly out, sink, cool down, and are snow. since = seconds since it opened */
export function goldToSnow(ctx, [x, y], since) {
  if (since <= 0 || since > 5) return;
  const random = prng(2525);
  const groups = new Map();
  for (let i = 0; i < 230; i++) {
    const [turn, far, size, late, sway] = [((i + random()) / 230) * 7 * TURN, 90 + 1080 * random() ** 0.8, 0.6 + 0.9 * random(), 0.5 * random(), 7 * random()];
    const at = (u) => [x + far * (1 - Math.exp(-3.4 * u)) * Math.cos(turn) + 16 * Math.sin(1.1 * u + sway) * Math.min(1, u), y + far * (1 - Math.exp(-3.4 * u)) * Math.sin(turn) + mix(70, 190, size - 0.6) * u ** 1.5];
    const [hx, hy] = at(since);
    if (hx < -40 || hx > W + 40 || hy < -40 || hy > H + 40) continue;
    const cool = Math.round(8 * smooth(0.5 + late, 1.7 + late, since)) / 8;
    if (!groups.has(cool)) groups.set(cool, []);
    groups.get(cool).push([at(Math.max(0, since - mix(0.34, 0, cool))), [hx, hy], mix(2.7, 3.6, cool) * size]);
  }
  for (const [cool, list] of groups) {
    const tails = (colour, share, wide) => { // sparks that still glow draw a long thin tail behind them
      ctx.fillStyle = colour;
      ctx.beginPath();
      for (const [[ax, ay], [bx, by], r] of list) {
        const angle = Math.atan2(by - ay, bx - ax);
        ctx.moveTo(mix(bx, ax, share), mix(by, ay, share));
        ctx.arc(bx, by, wide * r, angle - Math.PI / 2, angle + Math.PI / 2);
        ctx.closePath();
      }
      ctx.fill();
    };
    if (cool < 1) { tails(rgba('#f6a63c', 0.75 * (1 - cool)), 1, 1); tails(rgba('#ffdf8c', 1 - cool), 0.5, 0.9); }
    ctx.fillStyle = inSteps('#fff2c0', '#f2f5ff', cool, 8);
    ctx.beginPath();
    for (const [, [bx, by], r] of list) { ctx.moveTo(bx + r, by); ctx.arc(bx, by, r, 0, TURN); }
    ctx.fill();
  }
}

/** When the blossom of gold opens in front of the city */
export const blossomAt = (p) => p.house - 0.42;

/** The house from outside while the camera flies towards it */
function outsideTheHouse(ctx, t, s, p, now) {
  const { k, near, x, y, share } = now;
  const [x0, y0] = [FOOT[0], FOOT[1] + ROUND.y * NEAR[0]];
  const D = (one) => 2000 / one;
  const layer = (behind, draw, limit = 0.6) => { // a picture that stands so many metres behind the front of the house, painted for k = NEAR[0]
    const now = D(k) + behind;
    if (now < limit) return;
    const size = (D(NEAR[0]) + behind) / now;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(size, size);
    ctx.translate(-x0, -y0);
    draw(ctx);
    ctx.restore();
  };
  const lay = (picture) => (c) => c.drawImage(picture, -EDGE, -EDGE);
  layer(300, lay(far()));
  layer(9, lay(firsBehind()));
  layer(1, lay(ground()));
  const base = ctx.getTransform();
  const light = flicker(t);
  const clear = smooth(Math.log(105), Math.log(430), Math.log(k)); // the light behind the pane gives way, and we see into the room
  const inside = clear > 0 && ((c) => {
    c.save();
    c.setTransform(base);
    withUnit(1 / k, () => weekend(c, t, s, lens(now.view)));
    c.restore();
    if (clear >= 1) return;
    c.save();
    c.globalAlpha *= 1 - clear;
    candlelight(c, t, { open: smooth(Math.log(90), Math.log(330), Math.log(k)) });
    c.restore();
  });
  const foot = y - ROUND.y * k;
  clarksHouse(ctx, x, foot, k, t, { inside: inside || null, bars: 1 - smooth(Math.log(120), Math.log(420), Math.log(k)) });
  snowOnHouse(ctx, x, foot, k);
  drift(ctx, x, foot, k);
  layer(0, lay(before()));
  if (share < 0.6) halo(ctx, x, foot + 0.6 * k, 5 * k, '#ffb765', 0.3 * (light - 0.6), { flat: 0.2, grain: 0.4 });
  halo(ctx, x, y, 4.4 * k, '#ff9d4c', 0.3 * light * (1 - clear), { grain: 0.4 });
  layer(-8, lay(front()), 3);
}

/** S.25 to S.31 */
export function advice(ctx, t, s) {
  const p = weekendPlan(s);
  if (t >= p.in + 0.92) return weekend(ctx, t, s, lens(weekendView(t, p))); // the flight is over
  const now = flight(t, p);
  const corner = Math.hypot(Math.max(now.x, W - now.x), Math.max(now.y, H - now.y));
  if (ROUND.r * now.k > corner + 4) return weekend(ctx, t, s, lens(now.view)); // the window lies behind us
  outsideTheHouse(ctx, t, s, p, now);
  const quiet = 1 - smooth(0.1, 0.6, now.share); // the flakes outside stay outside
  if (quiet <= 0) return;
  ctx.save();
  ctx.globalAlpha *= quiet;
  goldToSnow(ctx, [FOOT[0], FOOT[1] + ROUND.y * NEAR[0]], t - blossomAt(p));
  snow(ctx, t, { amount: s2(lin(p.house + 0.1, p.house + 1.4, t)), seed: 25, count: 120, a: 0.85, wind: -20 });
  ctx.restore();
}
