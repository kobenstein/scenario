// 3.21 · The first ones land without a tower: a small plane bounces, goes through a hedge, loses a wheel and stops in front of a shop.
import {
  art, blob, circlePts, clamp, form, glide, H, halo, limb, lin, memo, mix, mixHex, plate, prng, rgba, s2, scaled, sh, W, withUnit, xi, xo,
} from '../../../../bausatz/index.mjs';
import { spin, turbine } from './machine.mjs';
import { smooth, timesOf } from './passage.mjs';
import { airfieldThings, block, boltsAt, lensAt, skipPlan, skySunrise, woodenFace } from './s3_skip.mjs';
import { clipped } from './s3_teile.mjs';

const M = 100; // px per metre where the plane is
const SPEED = 17; // m/s until the hedge
const STOP = 10; // m behind the hedge

/** When what happens in 3.21 */
export function landingPlan(s) {
  const own = s.id === '3.21';
  const a = own ? s.a : s.r('3.21');
  const hedge = a + 2.13;
  return { a, bounces: [a + 1.13, a + 1.69, hedge], hedge, stop: s.T.G('going', 0, a), end: own ? s.b : s.r('3.22') };
}
/** Where the plane is: x in metres (0 = the hedge), y = height of its wheels, pitch in radians (up is positive), squash 0..1 of its legs */
export function planeAt(t, plan) {
  const { bounces: [one, two, three], stop } = plan;
  const slide = stop - three;
  const since = clamp(t - three, 0, slide);
  const x = t < three ? -SPEED * (three - t) : 2 * STOP * (since / slide) - STOP * (since / slide) ** 2;
  const hop = (from, to, high) => {
    const u = lin(from, to, t);
    return 4 * high * u * (1 - u);
  };
  const y = t < one ? 4 * (one - t) + 0.5 * (one - t) ** 2 : t < two ? hop(one, two, 1.45) : t < three ? hop(two, three, 0.75) : 0;
  const hit = (time, size) => (t < time ? 0 : size * Math.exp(-(t - time) * 7) * Math.cos((t - time) * 19));
  const pitch = glide(t, [[one - 1.6, -0.1], [one - 0.4, 0.1], [one, 0.13], [one + 0.2, 0.24], [two - 0.08, -0.02], [two + 0.14, 0.16], [three, -0.03], [three + 0.2, -0.13], [stop - 0.1, -0.1], [stop + 0.08, -0.2], [stop + 0.4, -0.165]])
    + (t > three && t < stop ? 0.02 * Math.sin(t * 43) * (1 - since / slide) : 0) + hit(stop, 0.05);
  return { x, y, pitch, squash: Math.max(0, hit(one, 0.8) + hit(two, 0.55) + hit(three, 0.6)) };
}
/** Where the lost wheel is: x, y = height of its lowest point in metres, turn */
export function wheelAt(t, plan) {
  const u = Math.max(0, t - plan.hedge);
  const x = 0.35 + 3.3 * u + 10.6 * (1 - Math.exp(-1.45 * u));
  const y = [[0, 0.52, 2], [0.52, 0.9, 0.75], [0.9, 1.14, 0.22]].reduce((sum, [from, to, high]) => (u > from && u < to ? 4 * high * lin(from, to, u) * (1 - lin(from, to, u)) : sum), 0);
  return { x, y, turn: x / 0.34 };
}
/** The camera: x in metres in the middle of the screen, ground = y of the ground under the wheels, horizon = y of the horizon */
export function trackAt(t, plan) {
  const { x } = planeAt(t, plan);
  const off = glide(t, [[plan.a - 0.4, 2.1], [plan.a + 0.6, 2.6], [plan.hedge, 2.5], [plan.stop + 0.25, 3.3]]);
  const ground = glide(t, [[plan.a - 0.7, 1420], [plan.a - 0.1, 1170], [plan.a + 0.6, 930], [plan.bounces[0], 846], [plan.bounces[1], 822], [plan.hedge, 815]]);
  const near = glide(t, [[plan.bounces[1], 1], [plan.hedge, 1.05], [plan.stop + 0.1, 1.27], [plan.stop + 1.6, 1.31]]);
  return { x: x + off, ground, horizon: 636 + (ground - 815) * 0.42, near };
}
const FOCUS = [700, 790]; // the camera goes towards this point

// ── the little plane, 1 unit = 1 cm, origin on the ground under its wheels, nose to the right ──
const BLUE = ['#3f5fd0', '#ffc9a6', '#1b2272'];
/** A wheel with a hub like a small turbine. lit = how much its hub shines, hub = its share of the radius, flat = 1 from the side … 0 from the front */
export function wheel(c, x, y, r, { turn = 0, lit = 0.8, hub = 0.56, flat = 1 } = {}) {
  c.save();
  c.translate(x, y);
  c.scale(flat, 1);
  form(c, circlePts(0, 0, r, 60), '#2a2162', sh(-r, r, 0, 0, '#120d3c', 0.9), sh(r, -r, 0.3 * r, -0.3 * r, '#ff9f9a', 0.7));
  form(c, circlePts(0, 0, r * 0.72, 50), '#17114a');
  turbine(c, 0, 0, r * hub * 1.12, { turn, blur: 0.1, lit, glow: 0.35 });
  c.restore();
}
/**
 * The propeller. (x, y) = its hub, r = length of a blade, squash = 1 from the front … 0 from the side, turn in radians
 * fast 0..1 = how much of it is a disc of air, solid 0..1 = it is still the wooden block of the tower, bent = how far the lower blade is bent
 */
export function propeller(c, x, y, r, { turn = 0, fast = 1, squash = 0.3, solid = 0, bent = 0 } = {}) {
  c.save();
  c.translate(x, y);
  c.scale(squash, 1);
  if (solid > 0) woodenFace(c, 2, 0, 0, r, { solid });
  const blades = 1 - solid;
  if (blades > 0) {
    if (fast > 0) form(c, circlePts(0, 0, r, 90), rgba('#6f86e6', 0.34 * fast * blades), sh(0.8 * r, -0.8 * r, 0, 0, '#ffe3c4', 0.6 * fast * blades), sh(-0.8 * r, 0.8 * r, 0, 0, BLUE[2], 0.5 * fast * blades));
    if (fast > 0) for (const angle of [turn, turn + Math.PI]) { // what the eye keeps of the blades
      const fan = [[0, 0], ...Array.from({ length: 13 }, (_, i) => [r * Math.cos(angle + i * 0.06), r * Math.sin(angle + i * 0.06)])];
      form(c, fan, rgba('#f7ecdc', 0.42 * fast * blades));
    }
    if (fast < 1) for (const [i, angle] of [turn, turn + Math.PI].entries()) {
      c.save();
      c.rotate(angle);
      const bend = i ? bent : 0;
      form(c, limb([[0, 0], [r * 0.4, 0], [r * 0.72, -r * 0.1 * bend], [r * (1 - 0.25 * bend), -r * 0.42 * bend]], [0.06 * r, 0.13 * r, 0.12 * r, 0.05 * r]), rgba('#f3e3c8', (1 - fast) * blades), sh(0, 0.12 * r, 0, -0.04 * r, '#a56f8c', 0.8 * (1 - fast)));
      c.restore();
    }
  }
  c.restore();
}
/** view 0..1 = 0: it comes straight at us … 1: from the side. gear = the near wheel is still there */
function littlePlane(c, { view = 1, turn = 0, fast = 1, solid = 0, gear = true, roll = 0, squash = 0, t = 0, bent = 0, prop = true } = {}) {
  const nose = 262;
  const [cream, creamLit, creamDark] = ['#f4e6de', '#fff6e4', '#7d68b0'];
  const sink = 16 * squash;
  const aside = Math.sqrt(Math.max(0, 1 - view * view)); // 1: it comes at us and we see its wings from tip to tip
  const wing = (side) => { // side −1 = the near one, on the left when it comes at us
    const at = (x) => nose + (x - nose) * Math.max(0.16, view);
    const tip = side * 330 * aside;
    const [up, wide] = side < 0 ? [52 * view, 1.5] : [-18 * view, 0.86]; // from the side it is a flat board over the cabin, not a hat
    const [front, back] = [at(124), at(-72)];
    const middle = (front + back) / 2;
    const half = ((front - back) / 2) * wide;
    const thick = 20 * aside;
    return [[front, -304 + sink, 1], [middle + half + tip, -302 - up + sink], [middle + half * 0.9 + tip, -312 - up - thick * 0.5 + sink], [middle - half * 0.9 + tip, -316 - up - thick * 0.6 + sink], [middle - half + tip, -304 - up - thick * 0.3 + sink], [back, -306 - thick + sink, 1]];
  };
  form(c, (q) => blob(q, wing(1), { k: 0.25 }), '#26348f', sh(0, -340, 0, -300, '#6d82e2', 0.5));
  const across = (x, side) => nose + (x - nose) * view + side * 104 * aside;
  form(c, limb([[across(70, 0.4), -112 + sink], [across(92, 1), -40]], [9, 7]), '#4a3b86'); // the far leg
  wheel(c, across(94, 1), -31, 31, { turn: roll, lit: 0.4, flat: mix(0.34, 1, view) });
  c.save();
  c.translate(nose, 0);
  c.scale(Math.max(0.16, view), 1);
  c.translate(-nose, 0);
  c.translate(0, sink);
  // tail
  form(c, (q) => blob(q, [[-300, -204, 1], [-352, -330], [-398, -352], [-424, -330], [-408, -186, 1]]), BLUE[0], sh(-420, -180, -350, -260, BLUE[2], 0.85), sh(-330, -330, -372, -290, BLUE[1], 0.9));
  // fuselage
  const body = (q) => blob(q, [[252, -150], [240, -204], [170, -226], [104, -238], [58, -300], [-50, -306], [-128, -246], [-300, -212], [-408, -200], [-414, -168], [-300, -136], [-120, -90], [60, -78], [196, -92], [240, -112]]);
  form(c, body, cream, sh(0, -66, 0, -178, creamDark, 0.95), sh(270, -240, 60, -180, creamLit, 0.9), sh(-440, 0, -240, 0, creamDark, 0.45));
  clipped(c, body, (q) => {
    form(q, (p) => blob(p, [[270, -176, 1], [60, -158], [-200, -168], [-430, -190, 1], [-430, -172, 1], [-200, -140], [60, -124], [270, -146, 1]]), BLUE[0], sh(0, -118, 0, -166, BLUE[2], 0.6), sh(270, 0, 80, 0, '#8ea6ff', 0.6));
    form(q, (p) => p.rect(196, -260, 9, 220), rgba(creamDark, 0.7)); // cowling
    form(q, (p) => p.rect(-140, -260, 6, 220), rgba(creamDark, 0.4));
  });
  // two round windows, the pilot is a disc
  for (const [x, y, r] of [[44, -236, 50], [-66, -236, 36]]) {
    form(c, circlePts(x, y, r + 8, 50), BLUE[0], sh(x - r, y + r, x, y, BLUE[2], 0.8), sh(x + r, y - r, x, y, BLUE[1], 0.8));
    form(c, circlePts(x, y, r, 50), '#141047', sh(x + r, y - r, x, y, '#5a4ab0', 0.8));
  }
  turbine(c, 42, -230, 41, { turn: spin(t, -10, 5), blur: 0.3, lit: 1, glow: 0.8 });
  // the near wing comes towards us, so we see its underside, and its strut
  form(c, limb([[52, -104], [24, -338]], [6, 7]), '#5a4a9e', sh(40, 0, 20, 0, '#ffc9a6', 0.7));
  c.restore();
  form(c, (q) => blob(q, wing(-1), { k: 0.25 }), '#2f47b6', sh(-110, 0, 30, 0, BLUE[2], 0.75), sh(170, -400, 90, -330, BLUE[1], 0.9), sh(0, -424, 0, -392, '#a9bcff', 0.9));

  if (aside > 0.06) { // its round front, with the disc behind the windscreen
    const pane = nose - 4 + (92 - nose) * view;
    form(c, (q) => q.ellipse(pane, -236 + sink, 62 * aside, 64, 0, 0, 7), BLUE[0], sh(pane - 60, -200, pane, -236, BLUE[2], 0.8), sh(pane + 60, -290, pane, -240, BLUE[1], 0.7));
    form(c, (q) => q.ellipse(pane, -236 + sink, 50 * aside, 52, 0, 0, 7), '#141047');
    c.save();
    c.translate(pane, -236 + sink);
    c.scale(aside, 1);
    turbine(c, 0, 0, 43, { turn: spin(t, -10, 5), blur: 0.3, lit: 1, glow: 0.8 });
    c.restore();
    form(c, (q) => q.ellipse(nose - 2, -150 + sink, 78 * aside, 78, 0, 0, 7), cream, sh(nose - 70, -80, nose, -150, creamDark, 0.9), sh(nose + 70, -230, nose, -160, creamLit, 0.9));
  }
  // the near leg
  const [hipX, footX] = [across(36, -0.4), across(58, -1)];
  form(c, limb([[hipX, -96 + sink], [footX, gear ? -38 : -30]], [11, 8]), '#5a4a9e', sh(footX + 12, 0, footX - 14, 0, '#ffc9a6', 0.8));
  if (gear) wheel(c, footX, -34, 35, { turn: roll, flat: mix(0.34, 1, view) });
  else form(c, limb([[footX - 14, -30], [footX + 20, -30]], [7, 7]), '#8d95cf');
  if (prop) propellerOnTheNose(c, nose, -150 + sink, 124, { turn, fast, solid, view, bent });
}
/** The propeller with its hub, (x, y) = the middle, r = length of a blade, view as in littlePlane(), hub 0..1 = how much of the hub is there */
function propellerOnTheNose(c, x, y, r, { view = 1, hub = 1, ...more }) {
  if (hub > 0) form(c, circlePts(x - 6, y, 26 * hub, 30), '#e6a945', sh(x - 30, y + 30, x, y, '#8d4f52', 0.9));
  propeller(c, x, y, r, { squash: mix(1, 0.24, view), ...more });
  if (hub > 0) form(c, (q) => q.ellipse(x + 8 * view, y, 15 * hub, 19 * hub, 0, 0, 7), '#e6a945', sh(x - 10, y + 20, x + 6, y - 6, '#8d4f52', 0.8), sh(x + 24, y - 16, x + 6, y - 2, '#fff0c0', 0.9));
}

// ── the morning ──
const skyMorning = () => memo('first ones skyMorning', () => plate(W + 160, H + 160, (x, y) => {
  const up = clamp((760 - y) / 760);
  const near = Math.hypot((x - 1560) * 0.55, y - 690) / 900;
  return clamp(0.62 * up + 0.4 * near);
}, [[0, '#ffeec6'], [0.08, '#ffcf9c'], [0.2, '#f9a68f'], [0.36, '#c981b0'], [0.6, '#7a66ba'], [1, '#3b4498']], { grain: 0.16, step: 5, seed: 8 }));
let morningOnce;
const SUN = [1452, 548];
/** The sky of 3.21. sun 0..1 = how far the sun has come up. At 0 it is still below the edge of the picture, so it never appears all at once */
export function morning(ctx, sun = 1) {
  ctx.drawImage(morningOnce ??= skyMorning(), -80, -80);
  if (sun <= 0) return;
  const [x, y] = [SUN[0], SUN[1] + 680 * (1 - sun)];
  halo(ctx, x, y, 560, '#ffe6b4', 0.7 * sun, { grain: 0.3 });
  form(ctx, circlePts(x, y, 104, 80), '#fff8e2', sh(x, y + 120, x, y + 10, '#ffd29a', 0.8));
}
/** Hills with their town in the haze, painted 1 : 1: houses wall to wall in rows down the slope, here and there somebody is already up. They go past slowly */
const hillsInFog = () => art('first ones hills', 3000, 420, (c) => {
  const random = prng(71);
  for (const { base, height, tone, foot, lit, walls } of [
    { base: 250, height: 120, tone: '#7a65b0', foot: '#c98fb2', lit: '#ffbf9e', walls: ['#8f7ac0', '#806ab4', '#9d84c6'] },
    { base: 330, height: 100, tone: '#4b3b8c', foot: '#8f669f', lit: '#ffa98c', walls: ['#5f4d9e', '#524192', '#6d57a8'] },
  ]) {
    const top = (x) => base - height * (0.5 + 0.5 * Math.sin(x * 0.0034 + base)) - 26 * Math.sin(x * 0.011 + 2 * base);
    const line = [[-20, 440, 1]];
    for (let x = -20; x <= 3020; x += 40) line.push([x, top(x)]);
    line.push([3020, 440, 1]);
    form(c, (q) => blob(q, line), tone, sh(0, 430, 0, base - 40, foot, 0.9));
    for (const down of [4, 36, 72]) {
      const houses = [];
      for (let x = -30 * random(); x < 3000;) {
        const [w, h] = [26 + 22 * random(), 21 + 15 * random()];
        houses.push({ x, w, h, y: top(x + w / 2) + 14 + down, gable: random() < 0.5 ? 8 : 0, wall: Math.floor(3 * random()), up: random() < 0.3 });
        x += w + (random() < 0.12 ? 34 + 40 * random() : 0); // here and there a garden
      }
      walls.forEach((wall, n) => form(c, (q) => { for (const { x, y, w, h, gable, wall: own } of houses) if (own === n) { q.moveTo(x, y + 16); q.lineTo(x, y - h); q.lineTo(x + w / 2, y - h - gable); q.lineTo(x + w, y - h); q.lineTo(x + w, y + 16); } }, wall, sh(0, 430, 0, base - 60, foot, 0.7)));
      form(c, (q) => { for (const { x, y, w, h } of houses) q.rect(x + w - 6, y - h, 6, h + 16); }, rgba(lit, 0.75), sh(0, 420, 0, base - 40, foot, 0.6)); // their side to the sun
      form(c, (q) => { for (const { x, y, w, h, up } of houses) if (up) q.rect(x + w * 0.3, y - h + 7, 5, 8); }, '#ffdf9a');
    }
  }
}, 1);
const LEAVES = [['#4a7a78', '#a8d8b0', '#1f3f5e'], ['#5c8f80', '#d9f0b8', '#2a4a68']];
/** Round bushes behind the meadow */
const bushes = () => art('first ones bushes', 1500, 210, (c) => {
  const random = prng(33);
  for (let i = 0; i < 26; i++) {
    const [x, r] = [1500 * random(), 40 + 52 * random()];
    form(c, circlePts(x, 205 - r * 0.45, r, 40), '#3f4a88', sh(x, 214, x, 205 - r, '#6a4f98', 0.9), sh(x + r, 205 - 1.5 * r, x + 0.2 * r, 205 - 0.6 * r, '#ffc394', 0.85));
  }
}, 1);
/** A strip of grass, seen from the side. Repeats every 1200 px */
const TUFT = 1200;
const tufts = (key, high, tones, seed) => art(`tufts ${key}`, TUFT + 80, high + 10, (c) => {
  const random = prng(seed);
  for (let i = 0; i < 260; i++) {
    const x = TUFT * random();
    const h = high * (0.45 + 0.55 * random());
    const lean = 0.35 * h * (random() - 0.35);
    for (const shift of [0, TUFT]) if (x + shift < TUFT + 80) form(c, limb([[x + shift, high + 12], [x + shift + lean * 0.3, high - h * 0.55], [x + shift + lean, high - h]], [0.05 * high + 1.5, 0.035 * high + 1, 0.4]), tones[i % tones.length]);
  }
}, 1);
const ROWS_OF_GRASS = [0.36, 0.42, 0.5, 0.6, 0.72, 0.86, 1.03, 1.22, 1.45, 1.75, 2.1, 2.55];
const GRASS = [['#b57fae', '#ffc296', '#8a6cb2', '#e39c98'], ['#7d62aa', '#df9890', '#614c96', '#a572a6'], ['#544290', '#ad749c', '#40307c', '#745898'], ['#33276e', '#73528c', '#261c5a', '#473780']];
function strip(ctx, picture, offset, y, long) {
  let x = -(((offset % long) + long) % long) - 40;
  for (; x < W + 80; x += long) ctx.drawImage(picture, x, y);
}
/** The bakery at which it ends. 1 unit = 1 px, foot of the wall at 0, x from its left edge */
const SHOP = { x: 12.6, wide: 900, high: 640, k: 0.82 };
const shop = () => art('first ones shop', SHOP.wide + 40, SHOP.high + 20, (c) => {
  c.translate(10, SHOP.high + 10);
  const { wide, high } = SHOP;
  form(c, (q) => q.rect(0, -high, wide, high), '#5c4aa0', sh(0, 0, 0, -high * 0.8, '#342777', 0.8), sh(wide * 1.05, -high, wide * 0.5, -high * 0.5, '#f39a98', 0.6));
  form(c, (q) => q.rect(-10, -high - 8, wide + 20, 34), '#c9aed8', sh(0, -high + 30, 0, -high, '#5a479c', 0.9));
  form(c, (q) => q.rect(0, -372, wide, 14), '#b79ccc', sh(0, -352, 0, -372, '#4c3a8c', 0.9));
  for (const x of [110, 400, 690]) { // the flat above it, curtains still drawn
    form(c, (q) => q.roundRect(x - 62, -580, 124, 164, [62, 62, 4, 4]), '#b79ccc', sh(x + 70, 0, x - 40, 0, '#ffd2b4', 0.7));
    form(c, (q) => q.roundRect(x - 50, -568, 100, 148, [50, 50, 2, 2]), '#32267a', sh(0, -420, 0, -560, '#6f5cb6', 0.8));
    form(c, (q) => q.rect(x - 3, -568, 6, 148), '#b79ccc');
  }
  halo(c, 320, -150, 560, '#ffb45f', 0.5, { op: 'source-atop', grain: 0.5 }); // the ovens are on: the wall round the window is warm
  // the window with its cakes
  form(c, (q) => q.roundRect(60, -330, 520, 262, 10), '#efe0ea', sh(0, -60, 0, -200, '#9684c4', 0.8));
  form(c, (q) => q.rect(76, -316, 488, 232), '#ffcf8f', sh(0, -316, 0, -190, '#c9789a', 0.7), sh(0, -80, 0, -180, '#fff0c4', 0.9));
  for (const [x, floors, tone, dark] of [[170, 3, '#fff5e6', '#d79ab4'], [320, 2, '#b99be0', '#6a4f9e'], [468, 3, '#fbd0c0', '#b8708c']]) {
    let y = -110;
    form(c, (q) => { q.rect(x - 8, -112, 16, 30); q.roundRect(x - 74, -118, 148, 10, 5); }, '#7a5ca4');
    for (let i = 0; i < floors; i++) {
      const [w, h] = [62 - 17 * i, 40];
      form(c, (q) => q.roundRect(x - w, y - h - 6, 2 * w, h + 2, 9), tone, sh(x - w, 0, x + w * 0.3, 0, dark, 0.8), sh(0, y, 0, y - 20, dark, 0.4));
      form(c, (q) => { for (let n = 0; n < 7 - i; n++) q.arc(x - w + 8 + n * ((2 * w - 16) / (6 - i)), y - h + 2, 8, 0, Math.PI); }, '#ffffff', sh(x - w, 0, x, 0, dark, 0.5));
      y -= h;
    }
    form(c, circlePts(x, y - 14, 9, 20), '#e6a945');
  }
  form(c, [[90, -84], [230, -316], [300, -316], [160, -84]], rgba('#ffffff', 0.16));
  // the door
  form(c, (q) => q.roundRect(640, -318, 170, 318, [12, 12, 0, 0]), '#efe0ea', sh(0, 0, 0, -200, '#9684c4', 0.8));
  form(c, (q) => q.rect(656, -302, 138, 200), '#ffd9a2', sh(0, -302, 0, -180, '#c9789a', 0.6));
  form(c, (q) => q.rect(656, -92, 138, 92), '#4a5cc0', sh(0, 0, 0, -70, '#2a3488', 0.8));
  form(c, circlePts(668, -122, 6, 16), '#e6a945');
}, 1);
/** Its awning, one colour. It hangs on two corners until the plane touches it: down 0..1 = the left one has given way */
function awning(ctx, down) {
  const [left, right] = [44, 596];
  const top = -350;
  const lift = down * 128;
  const shift = down * -16;
  const front = [[left - 34 + shift, top + 84 + lift], [right + 34, top + 84]];
  form(ctx, [[left, top], [right, top], front[1], front[0]], '#4b62cc', sh(0, top + 110 + lift, 0, top + 10, '#26307f', 0.8), sh(right + 60, 0, right - 260, 0, '#ffc9a6', 0.75));
  const count = 9;
  form(ctx, (q) => {
    for (let i = 0; i < count; i++) {
      const [a, b] = [i / count, (i + 1) / count];
      const at = (u) => [mix(front[0][0], front[1][0], u), mix(front[0][1], front[1][1], u)];
      const [x0, y0] = at(a);
      const [x1, y1] = at(b);
      q.moveTo(x0, y0 - 2);
      q.lineTo(x1, y1 - 2);
      q.lineTo(x1, y1 + 12);
      q.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 + 40, x0, y0 + 12);
      q.closePath();
    }
  }, '#6d82e2', sh(0, top + 130 + lift, 0, top + 86, '#26307f', 0.7), sh(right + 60, 0, right - 260, 0, '#ffd9bc', 0.7));
}

// ── what flies about ──
function leaves(ctx, t, plan, cam) {
  const since = t - plan.hedge; // they stay where they have fallen
  if (since < 0) return;
  const random = prng(909);
  const drag = (time) => (1 - Math.exp(-1.7 * time)) / 1.7;
  for (let i = 0; i < 74; i++) {
    const [vx, vy] = [3 + 15 * random(), 2 + 7.5 * random()];
    const [x0, y0, turn, size] = [0.2 + 1.9 * random(), 0.3 + 1.5 * random(), 7 * random(), 6 + 9 * random()];
    const [ground, pace] = [-0.55 * random(), 5 + 9 * random()]; // every leaf takes all its numbers, also one that is out of the picture: otherwise the ones after it would jump
    const high = (time) => y0 + vy * drag(time) - 3.4 * time * time;
    const [px, py] = [W / 2 + (x0 + vx * drag(since) - cam.x) * M, cam.ground - Math.max(ground, high(since)) * M];
    if (px < -30 || px > W + 30) continue;
    let [flying, lands] = [0, 4]; // it flies in one bow and comes down once
    for (let k = 0; k < 14; k++) {
      const middle = (flying + lands) / 2;
      if (high(middle) > ground) flying = middle;
      else lands = middle;
    }
    const spinning = turn + pace * Math.min(since, lands);
    const [tone, lit, dark] = LEAVES[i % 2];
    form(ctx, (q) => q.ellipse(px, py, size, size * (0.25 + 0.6 * Math.abs(Math.cos(spinning * 1.3))), spinning, 0, 7), [tone, lit, dark][i % 3]);
  }
}
function puffs(ctx, t, plan, cam) {
  for (const [i, time] of plan.bounces.entries()) {
    const since = t - time;
    if (since < 0 || since > 0.8) continue;
    const u = xo(since / 0.8);
    const x = W / 2 + (planeAt(time, plan).x + 0.5 - cam.x) * M;
    for (let n = 0; n < 5; n++) halo(ctx, x + (n - 2) * 90 * u - 40 * n * u, cam.ground - 16 - 46 * u * (1 - 0.15 * n), 46 + 70 * u, i === 2 ? '#c9d8b4' : '#ffe0c0', 0.55 * (1 - u), { flat: 0.6, grain: 0.7, op: 'source-over' });
  }
  const { stop, hedge } = plan;
  if (t > hedge + 0.15 && t < stop + 0.35) for (let n = 0; n < 9; n++) { // its leg scrapes over the stones
    const time = stop - 0.02 - (stop - hedge - 0.15) * (n / 9);
    const since = t - time;
    if (since < 0 || since > 0.55) continue;
    const u = since / 0.55;
    halo(ctx, W / 2 + (planeAt(time, plan).x + 0.5 - cam.x) * M, cam.ground - 8 - 30 * u, 26 + 54 * u, '#f6d7cf', 0.5 * (1 - u), { flat: 0.6, grain: 0.7, op: 'source-over' });
  }
}
const ROW = [0.42, 0.47, 0.53, 0.61, 0.7, 0.8, 0.92, 1.06, 1.24, 1.5, 1.86, 2.4]; // the bushes of the hedge, from far to near: how big each one is
const bush = (kind) => art(`first ones bush ${kind}`, 260, 230, (c) => {
  const random = prng(60 + kind);
  form(c, (q) => blob(q, [[20, 228, 1], [8, 140], [34, 58], [100, 18], [172, 24], [232, 70], [252, 150], [240, 228, 1]]), '#46618c', sh(0, 232, 20, 70, '#26306c', 0.95), sh(262, 10, 130, 90, '#ffdfae', 0.85));
  for (let i = 0; i < 210; i++) {
    const [angle, far] = [7 * random(), Math.sqrt(random())];
    const [px, py] = [130 + 118 * far * Math.cos(angle), 128 + 104 * far * Math.sin(angle)];
    const lit = clamp(0.62 * (px / 250) + 0.75 * (1 - py / 220) - 0.32 + 0.5 * (random() - 0.5));
    form(c, (q) => q.ellipse(px, py, 11, 6, 7 * random(), 0, 7), mixHex('#2b3f72', '#e2efb4', Math.round(lit * 8) / 8));
  }
}, 1.4);
/** The hedge between the meadow and the pavement, it runs towards us. part: 'behind' | 'before' = beyond the plane or on our side of it */
function hedge(ctx, t, plan, cam, part) {
  const open = lin(plan.hedge - 0.03, plan.hedge + 0.09, t);
  ROW.forEach((f, i) => {
    if (part === 'behind' ? f >= 1 : f < 1) return;
    const x = W / 2 + (0.35 - cam.x) * M * f;
    const wide = 178 * f;
    if (x < -wide || x > W + wide) return;
    const y = cam.horizon + (cam.ground - cam.horizon) * f;
    const torn = f > 0.85 && f < 1.2 ? open : 0;
    const high = 157 * f * (1 - 0.72 * torn);
    form(ctx, [[x - wide * 0.45, y - 4], [x + wide * 0.45, y - 4], [x + wide * 0.1 - 1.3 * high, y + 0.36 * high], [x - wide * 0.55 - 1.3 * high, y + 0.36 * high]], rgba('#33276c', 0.5));
    ctx.drawImage(bush(i % 3), x - wide / 2, y - high, wide, high * 1.02);
  });
}

/** Everything but the sky and the plane */
function land(ctx, t, plan, cam) {
  const { ground, horizon } = cam;
  if (horizon > H + 420) return;
  const px = (x, f = 1) => W / 2 + (x - cam.x) * M * f;
  ctx.drawImage(hillsInFog(), -560 - cam.x * 6.4, horizon - 352);
  halo(ctx, 1300, horizon + 6, 1100, '#ffd0a6', 0.6, { flat: 0.1, grain: 0.3, op: 'source-over' });
  strip(ctx, bushes(), cam.x * 30 + 4000, horizon - 126, 1500);
  // the meadow in the first sun
  form(ctx, (c) => c.rect(-60, horizon + 40, W + 120, H + 200 - horizon), '#5a4694', sh(0, horizon + 30, 0, horizon + 130, '#ffbf92', 0.95), sh(0, H + 20, 0, ground - 10, '#231a5c', 0.95));
  halo(ctx, SUN[0], ground - 20, 900, '#ffc48c', 0.45, { flat: 0.2, grain: 0.5 });
  const kerb = px(0.7);
  const at = (x, f) => [px(x, f), horizon + (ground - horizon) * f];
  if (kerb > -900) {
    ctx.save(); // grass only on this side of the kerb
    ctx.beginPath();
    const [top, low] = [at(0.7, 0.3), at(0.7, 3.4)];
    [[-60, top[1]], top, low, [-60, low[1]]].forEach((point, i) => (i ? ctx.lineTo(...point) : ctx.moveTo(...point)));
    ctx.closePath();
    ctx.clip();
    for (const [i, f] of ROWS_OF_GRASS.entries()) { // from far to near, each row hides the roots of the one behind it
      const kind = Math.min(3, Math.floor(i / 3));
      const size = f / [0.45, 0.86, 1.5, 2.5][kind];
      const y = horizon + (ground - horizon) * f;
      if (y > H + 150) break;
      const [picture, long] = [tufts(kind, [34, 62, 104, 170][kind], GRASS[kind], 12 + kind), TUFT * size];
      let x = -(((cam.x * M * f + 9000 + i * 371) % long) + long) % long - 40;
      for (; x < W + 80; x += long) ctx.drawImage(picture, x, y - picture.height * size, picture.width * size, picture.height * size);
    }
    ctx.restore();
  }
  if (px(0.7, 1.7) < W + 100) {
    const [a, b, c, d] = [at(0.7, 0.42), at(80, 0.42), at(80, 3.1), at(0.7, 3.1)];
    form(ctx, [a, [W + 400, b[1]], [W + 400, c[1]], d], '#7a62b0', sh(0, H + 20, 0, ground - 90, '#251c62', 0.95), sh(0, horizon + 40, 0, horizon + 150, '#ffc79a', 0.9));
    for (let i = 1; i < 26; i++) {
      const x = 0.7 + 1.5 * i;
      if (px(x, 0.42) > W + 700) break;
      form(ctx, limb([at(x, 0.42), at(x, 3.1)], [1, 3.6]), rgba('#2c2168', 0.5));
    }
    for (const f of [0.62, 0.92, 1.36, 1.9]) form(ctx, (q) => { const [x0, y0] = at(0.7, f); q.rect(x0, y0, W + 400 - x0, 1.2 + 2 * f); }, rgba('#2c2168', 0.42));
    form(ctx, limb([a, d], [3, 13]), '#e6c3cf', sh(0, H, 0, ground, '#5f4b9e', 0.8)); // its kerb
  }
  if (px(SHOP.x, SHOP.k) < W + 40) street(ctx, t, plan, cam);
}
/** The bakery, and a lamp post beyond it */
function street(ctx, t, plan, cam) {
  const foot = cam.horizon + (cam.ground - cam.horizon) * SHOP.k;
  const x = W / 2 + (SHOP.x - cam.x) * M * SHOP.k;
  form(ctx, [[x, foot], [x + SHOP.wide, foot], [x + SHOP.wide - 210, foot + 96], [x - 210, foot + 96]], rgba('#231a5c', 0.55)); // its shadow, away from the sun
  halo(ctx, x + 330, foot + 40, 420, '#ffb45f', 0.6, { flat: 0.2, grain: 0.5 }); // the light of its window lies before it
  ctx.drawImage(shop(), x - 10, foot - SHOP.high - 10);
  ctx.save();
  ctx.translate(x, foot);
  const since = t - plan.stop - 0.05;
  const down = since < 0 ? 0 : clamp(xi(Math.min(1, since / 0.24))) * (1 + 0.16 * Math.exp(-Math.max(0, since - 0.24) * 6) * Math.sin(Math.max(0, since - 0.24) * 22));
  awning(ctx, down);
  ctx.restore();
  const post = W / 2 + (23.9 - cam.x) * M * 0.9;
  if (post < W + 100) {
    form(ctx, limb([[post, foot + 26], [post, foot - 480]], [9, 6]), '#4a3b86', sh(post + 12, 0, post - 3, 0, '#ffc9a6', 0.9));
    halo(ctx, post, foot - 510, 120, '#ffe7b0', 0.8);
    form(ctx, circlePts(post, foot - 506, 26, 40), '#fff3d2', sh(post - 30, foot - 480, post, foot - 506, '#e8a98c', 0.6));
  }
}
const onScreen = (cam, x, y = 0) => [W / 2 + (x - cam.x) * M, cam.ground - y * M];
/** Its shadow, on the side away from the sun. x = where the plane is on the screen */
function planeShadow(ctx, now, x, cam, a = 1) {
  if (cam.ground >= H + 260 || a <= 0) return;
  const far = now.y * 60;
  const on = (dx, dy) => [x + dx - far, cam.ground + dy];
  form(ctx, (c) => {
    blob(c, [on(230, -6), on(40, -16), on(-420, 6), [...on(-760, 4), 1], [...on(-820, 40), 1], on(-430, 34), on(40, 20)]);
    blob(c, [[...on(-120, -30), 1], [...on(-300, -34), 1], [...on(-640, 104), 1], [...on(-400, 112), 1]], { k: 0.2 });
  }, rgba('#1c1450', 0.62 * a * (1 - 0.5 * clamp(now.y / 5))));
}
/** How its propeller turns: it runs down when the hedge has torn off the leg */
const propAt = (t, plan) => {
  const slow = lin(plan.hedge + 0.45, plan.stop + 0.12, t);
  return { fast: 1 - s2(slow), turn: spin(Math.min(t, plan.hedge + 0.3), plan.a - 3, 31, 0.1) + 31 * 0.55 * (1 - (1 - slow) ** 2) };
};
/** It pitches round its wheels */
function pitched(c, pitch, draw) {
  c.translate(58, 0);
  c.rotate(-pitch);
  c.translate(-58, 0);
  draw(c);
}
/** From the origin of the plane to the middle of its propeller */
const noseOf = (pitch) => [58 + 204 * Math.cos(pitch) - 150 * Math.sin(pitch), -204 * Math.sin(pitch) - 150 * Math.cos(pitch)];
/** The plane with its shadow. more = options of littlePlane() */
function planeThere(ctx, t, plan, cam, more = {}) {
  const now = planeAt(t, plan);
  const [x, y] = onScreen(cam, now.x, now.y);
  planeShadow(ctx, now, x, cam);
  scaled(ctx, x, y, M / 100, (c) => pitched(c, now.pitch, () => littlePlane(c, { ...propAt(t, plan), gear: t < plan.hedge, roll: now.x / 0.34, squash: now.squash, t, bent: s2(lin(plan.stop - 0.05, plan.stop + 0.06, t)), ...more })));
}
/** shade = how strong its shadow is, there = false leaves out the wheel itself */
function lostWheel(ctx, t, plan, cam, { shade = 1, there = true } = {}) {
  if (t < plan.hedge) return;
  const { x, y, turn } = wheelAt(t, plan);
  const [px, py] = onScreen(cam, x + 0.58, y);
  if (px > W + 60) return;
  form(ctx, (c) => blob(c, [[px + 20 - 50 * y, cam.ground + 14], [px - 40 - 50 * y, cam.ground + 2], [px - 120 - 50 * y, cam.ground + 22], [px - 50 - 50 * y, cam.ground + 32]]), rgba('#3d2f7c', 0.55 * shade * (1 - 0.3 * y)));
  if (there) wheel(ctx, px, py + 20 - 35, 35, { turn });
}
/** Middle of the lost wheel on the screen, with the camera of trackAt(), and how far it has turned: [x, y, turn] */
export function wheelOnScreen(t, plan, cam) {
  const { x, y, turn } = wheelAt(t, plan);
  const [px, py] = onScreen(cam, x + 0.58, y);
  return [FOCUS[0] + (px - FOCUS[0]) * cam.near, FOCUS[1] + (py - 15 - FOCUS[1]) * cam.near, turn];
}
/** 3.21. show = { plane: false } leaves out the plane, { wheel: options of lostWheel() } */
export function firstOnes(ctx, t, s, show = {}) {
  const plan = landingPlan(s);
  const cam = trackAt(t, plan);
  if (show.sky !== false) morning(ctx);
  ctx.save();
  ctx.translate(FOCUS[0], FOCUS[1]);
  ctx.scale(cam.near, cam.near);
  ctx.translate(-FOCUS[0], -FOCUS[1]);
  withUnit(cam.near, () => world(ctx, t, plan, cam, show));
  ctx.restore();
}
function world(ctx, t, plan, cam, show) {
  land(ctx, t, plan, cam);
  hedge(ctx, t, plan, cam, 'behind');
  puffs(ctx, t, plan, cam);
  if (show.plane !== false) planeThere(ctx, t, plan, cam);
  hedge(ctx, t, plan, cam, 'before');
  leaves(ctx, t, plan, cam);
  lostWheel(ctx, t, plan, cam, show.wheel);
  tallGrass(ctx, cam);
}
/** Tall grass in front of the lens, until the kerb */
function tallGrass(ctx, cam) {
  const kerb = W / 2 + (0.7 - cam.x) * M * 2.2;
  if (kerb < -200) return;
  clipped(ctx, (c) => c.rect(-200, 0, kerb + 200, H + 200), () => strip(ctx, tufts('front', 210, ['#2b2166', '#4a3a86', '#221a58', '#7a5a9c'], 44), cam.x * M * 2 + 9000, cam.ground + 90, TUFT));
}

// ── 3.20 → 3.21 · the block BOLTS is the propeller ──
export const blockIsAPropeller = {
  k: 'fn', lead: 0.6, dur: 1.6,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const plan = landingPlan(timesOf(s, '3.21', '3.22'));
    const cam = trackAt(t, plan);
    const old = skipPlan(s);
    const lens = lensAt(t, old);
    const dawn = smooth(0.24, 0.62, u);
    if (dawn < 1) {
      ctx.save();
      lens.look(ctx);
      skySunrise(ctx);
      ctx.restore();
    }
    if (dawn > 0) {
      ctx.save();
      ctx.globalAlpha *= dawn;
      morning(ctx, smooth(0.5, 0.96, u));
      ctx.restore();
    }
    // the block turns its round side to us and becomes the propeller, behind it comes the plane
    const now = planeAt(t, plan);
    const [px, py] = onScreen(cam, now.x, now.y);
    const nose = noseOf(now.pitch);
    const meet = smooth(0.42, 0.84, u);
    const view = smooth(0.62, 1, u);
    const bolts = boltsAt(t, old);
    const [bx, by] = lens.put([bolts.x, bolts.y]);
    const [x, y] = [mix(bx, px + nose[0], meet), mix(by, py + nose[1], meet)];
    const r = Math.exp(mix(Math.log(bolts.r * lens.k), Math.log(124), meet));
    const deep = 760 * (1 - smooth(0.46, 0.9, u)); // the meadow comes up
    const onTheMeadow = (draw) => {
      if (deep >= 700) return;
      ctx.save();
      ctx.translate(0, deep);
      draw();
      ctx.restore();
    };
    onTheMeadow(() => {
      land(ctx, t, plan, cam);
      hedge(ctx, t, plan, cam, 'behind');
      planeShadow(ctx, now, x - nose[0], cam, smooth(0.62, 0.94, u));
    });
    // the airfield sinks out of the picture
    const drop = 1300 * smooth(0.24, 0.62, u);
    if (drop < 1290) {
      ctx.save();
      ctx.translate(0, drop);
      airfieldThings(ctx, t, s);
      ctx.restore();
    }
    const near = mix(0.3, 1, smooth(0.5, 0.76, u)); // it comes from far behind the disc, which hides it until its wing is wider
    if (near > 0.301) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(near, near);
      ctx.translate(-nose[0], -nose[1]);
      pitched(ctx, now.pitch, (c) => littlePlane(c, { view, t, prop: false, roll: now.x / 0.34, squash: now.squash }));
      ctx.restore();
    }
    const half = (Math.cos(bolts.tilt) * 172 * bolts.r * lens.k) / 600; // of the height we see of its edge
    const edge = 1 - lin(1.47, 1.56, bolts.tilt); // when it faces us, only its round side is left
    if (edge > 0) {
      ctx.save();
      ctx.globalAlpha *= edge;
      block(ctx, 2, x, y + half, { spin: bolts.spin, r, high: Math.max(2, 2 * half), letters: r / bolts.r, slope: () => Math.sin(bolts.tilt) });
      ctx.restore();
    }
    if (bolts.tilt > 1.4) {
      ctx.save();
      ctx.translate(x, y - half);
      ctx.rotate(-now.pitch * view); // it leans with the plane
      propellerOnTheNose(ctx, 0, 0, r - 10 * (1 - meet), { view, hub: smooth(0.5, 0.8, u), solid: 1 - smooth(0.5, 0.86, u), ...propAt(t, plan) });
      ctx.restore();
    }
    onTheMeadow(() => {
      hedge(ctx, t, plan, cam, 'before');
      tallGrass(ctx, cam);
    });
    return undefined;
  },
};
