// S.24 · The firework stands behind your window. You hold your child, who has slept through all of it: head on your shoulder, paper hat still on, a golden balloon still in her hand. It is a 2, because she is in second grade now.
import {
  art, blob, form, glide, H, halo, limb, lin, mix, P, personF, prng, rgba, s2, scaled, sh, spline, W,
} from '../../../../bausatz/index.mjs';
import { POSE } from '../../../../bausatz/hands.mjs';
import { timesOf } from './passage.mjs';
import { CAST, childF, childHead } from './people.mjs';
import { fullArm } from './s3_teile.mjs';
import { cityAtMidnight, comets, flashes, midnightPlan, paperHat } from './s6_midnight.mjs';
import { glance, reversed, through2, typeOn, underneath } from './s6_teile.mjs';
import { weekendPlan } from './s6_weekend.mjs';
import { blossomAt, windowOutside } from './s6_winter.mjs';

export function asleepPlan(s) {
  return { a: s.r('S.24'), second: s.w('second grade'), grade: s.w('grade now'), bed: s.w('bedtime'), end: s.r('S.25'), show: midnightPlan(timesOf(s, 'S.22', 'S.24')), house: weekendPlan(timesOf(s, 'S.25', 'S.32')) };
}
export const PANE = { x0: 640, x1: 1840, y0: 52, y1: 868 };
/** The city as it stands in the window, as a transform */
export const OUTSIDE = [0.72, 0, 0, 0.72, 1000 - 0.72 * 960, 800 - 0.72 * 846];
const YOU = { x: 1478, y: 1400, h: 1180 };
const K = YOU.h / 1000;

// ── the room ──
const FRAME = 26;
const room = () => art('your living room at midnight', W, H, (c) => {
  const { x0, x1, y0, y1 } = PANE;
  form(c, (q) => { // the wall with its window
    q.rect(0, 0, W, 930);
    q.moveTo(x0, y0); q.lineTo(x0, y1); q.lineTo(x1, y1); q.lineTo(x1, y0); q.closePath();
  }, '#2b2262', sh(0, 0, 520, 160, '#191344', 0.9), sh(0, 980, 0, 560, '#5a3568', 0.55), sh(W + 40, 0, x1, 0, '#191344', 0.7));
  form(c, (q) => q.rect(0, 926, W, 160), '#241a52', sh(0, H + 10, 0, 930, '#120c36', 0.9));
  form(c, (q) => { q.rect(0, 906, x0 - 40, 20); q.rect(x1 + 40, 906, W - x1, 20); }, '#3b2f78', sh(0, 928, 0, 908, '#1b1546', 0.8)); // the skirting board
  const bar = (x, y, wide, high, light) => form(c, (q) => q.rect(x, y, wide, high), '#45377e', light);
  bar(x0 - FRAME, y0 - FRAME, x1 - x0 + 2 * FRAME, FRAME, sh(0, y0 + 2, 0, y0 - 18, '#ffc58a', 0.55));
  bar(x0 - FRAME, y0, FRAME, y1 - y0, sh(x0 + 2, 0, x0 - 16, 0, '#ffc58a', 0.75));
  bar(x1, y0, FRAME, y1 - y0, sh(x1 - 2, 0, x1 + 16, 0, '#ffc58a', 0.75));
  bar(1392, y0, 20, y1 - y0, sh(1388, 0, 1406, 0, '#ffc58a', 0.6));
  form(c, (q) => q.rect(x0 - FRAME - 18, y1, x1 - x0 + 2 * FRAME + 36, 30), '#574592', sh(0, y1 - 4, 0, y1 + 20, '#ffcf98', 0.9)); // the sill
  form(c, (q) => q.rect(x0 - FRAME - 8, y1 + 30, x1 - x0 + 2 * FRAME + 16, 14), '#1e174c');
}, 1);
/** The light from outside on the floor before the window */
function onTheFloor(ctx, seen) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 928, W, H);
  ctx.clip();
  halo(ctx, 1200, 960, 820, '#ff9d4c', 0.42, { flat: 0.18, grain: 0.7 });
  for (const [[x], colour, a] of seen) halo(ctx, OUTSIDE[0] * x + OUTSIDE[4], 968, 560, colour, 0.6 * a, { flat: 0.2, grain: 0.5 });
  ctx.restore();
}
/** Paper streamers that somebody has thrown over the window: ribbons in a spiral, we see now their outside and now their inside. They turn a little */
function streamers(ctx, t) {
  for (const [x, turns, colour, lit, dark, phase] of [[1694, 7, '#d9688c', '#ffd3dc', '#7a2f5c', 0], [1752, 4, '#46b8d8', '#d6f7ff', '#1c5a86', 1.7], [1808, 9, '#e9dcc6', '#fffdf4', '#8a78a8', 3.1]]) {
    const wide = (i) => 15 + 1.3 * i;
    const at = (i, side) => [x + 7 * Math.sin(0.9 * t + phase) * (i / turns) ** 1.4 + side * wide(i), PANE.y0 - 8 + 44 * i + 2.5 * Math.sin(1.3 * t + phase + i)];
    const strips = (from, tone, ...light) => {
      form(ctx, (q) => {
        for (let i = 0; i < turns; i++) {
          const [[ax, ay], [bx, by]] = from < 0 ? [at(i, -1), at(i + 0.5, 1)] : [at(i + 0.5, 1), at(i + 1, -1)];
          q.moveTo(ax, ay - 6);
          q.bezierCurveTo(mix(ax, bx, 0.3), ay + 9, mix(ax, bx, 0.7), by - 5, bx, by - 6);
          q.lineTo(bx, by + 6);
          q.bezierCurveTo(mix(ax, bx, 0.7), by + 12, mix(ax, bx, 0.3), ay + 26, ax, ay + 6);
          q.closePath();
        }
      }, tone, ...light);
    };
    strips(1, dark);
    strips(-1, colour, sh(x - 30, 0, x + 12, 0, lit, 0.85));
  }
}

// ── the golden balloon ──
const TWO = [[-58, -62], [-46, -104], [0, -126], [48, -106], [60, -58], [34, -6], [-20, 44], [-58, 92]];
const balloon = () => art('a golden balloon that is a two', 260, 340, (c) => {
  c.translate(130, 176);
  const foil = (points, radii) => { // fat, with a seam all round and light from the window behind it
    form(c, limb(points, radii.map((r) => r + 5), 90), '#a8672a');
    form(c, limb(points, radii, 90), '#eeb03c', sh(-110, -150, 10, 10, '#fff3c0', 0.85), sh(120, 150, 0, 0, '#96521f', 0.85));
  };
  foil([[-60, 100], [6, 96], [72, 100]], [28, 31, 26]);
  foil(spline(TWO), [27, 33, 33, 35, 35, 33, 30, 28]);
  form(c, limb([[-46, -108], [-6, -134], [40, -118]], [3, 8, 2], 20), '#fffbe6'); // where the foil shines
  form(c, limb([[74, -76], [78, -52], [66, -26]], [1.5, 5, 1.5], 16), rgba('#fffbe6', 0.85));
  form(c, limb([[-40, 84], [14, 78], [66, 84]], [2, 6, 2], 16), rgba('#fffbe6', 0.9));
  const way = spline(TWO);
  const random = prng(2420);
  for (let i = 2; i < way.length - 2; i += 3) { // the small folds where the seam holds it together, always from the edge inwards
    const [[ax, ay], [bx, by]] = [way[i - 2], way[i + 2]];
    const long = Math.hypot(bx - ax, by - ay) || 1;
    const [nx, ny] = [-(by - ay) / long, (bx - ax) / long];
    const side = i % 2 ? 1 : -1;
    const [far, near] = [33, 33 - 9 - 9 * random()];
    form(c, limb([[way[i][0] + side * nx * far, way[i][1] + side * ny * far], [way[i][0] + side * nx * near, way[i][1] + side * ny * near]], [2.6, 0.6], 5), rgba('#8f5320', 0.6));
  }
  form(c, [[-7, 128, 1], [7, 128, 1], [11, 144, 1], [-11, 144, 1]], '#a8672a');
}, 1);
/** Where the balloon floats, and its string down to the hand at [x, y] */
function floating(ctx, t, [hx, hy], seen) {
  const [x, y, turn] = [790 + 9 * Math.sin(0.62 * t), 246 + 10 * Math.sin(0.85 * t + 1), 0.07 * Math.sin(0.62 * t + 0.7)];
  const knot = [x - 136 * Math.sin(turn), y + 136 * Math.cos(turn)];
  const low = Math.max(knot[1], hy) + 64;
  form(ctx, limb(spline([knot, [knot[0] + 8 + 8 * Math.sin(0.9 * t), mix(knot[1], low, 0.55)], [mix(knot[0], hx, 0.26), low - 26], [mix(knot[0], hx, 0.55), low], [mix(knot[0], hx, 0.84), low - 34], [hx, hy]]), [1.9, 1.9, 1.9], 90), '#f0d49a');
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(turn);
  ctx.drawImage(balloon(), -130, -176);
  ctx.restore();
  for (const [[bx], colour, a] of seen) halo(ctx, x + 0.05 * (bx - 960), y - 20, 120, colour, 0.5 * a, { grain: 0 });
}

// ── you and your child ──
function braid(c, [x0, y0], long, sway, lights) { // two strands wound round each other, it hangs straight down
  const at = (u) => [x0 + sway * u ** 1.5, y0 + long * u];
  const [base, lit, dark] = ['#3a2118', '#c98a58', '#170d1c'];
  const [ex, ey] = at(1);
  form(c, (q) => blob(q, [[ex - 7, ey - 24, 1], [ex + 7, ey - 24, 1], [ex + 10, ey - 4], [ex, ey + 14, 1], [ex - 10, ey - 4]]), base, sh(0, ey + 12, 0, ey - 18, dark, 0.7));
  for (let i = 6; i >= 0; i--) {
    const [x, y] = at(0.08 + 0.72 * (i / 6));
    const size = mix(20, 13, i / 6);
    const over = i % 2 ? 1 : -1;
    for (const hand of [-over, over]) {
      const [cx, cy] = [x + hand * size * 0.42, y + (hand === over ? 0 : -size * 0.34)];
      form(c, (q) => q.ellipse(cx, cy, size * 0.82, size * 0.58, hand * -0.72, 0, 7), base, sh(cx, cy + size * 0.62, cx, cy - size * 0.1, dark, 0.8), sh(cx - size, cy - size * 0.6, cx - size * 0.2, cy, lit, lights));
    }
  }
  const [bx, by] = at(0.87);
  form(c, (q) => q.ellipse(bx, by, 10, 6, 0, 0, 7), P.c1, sh(bx, by + 6, bx, by - 2, P.c3, 0.7));
}
/** Her head on your shoulder: origin = its middle, one unit = one of the kit's head */
function sleepingHead(c) {
  const h = 850 / 1.42;
  c.save();
  c.beginPath();
  c.ellipse(0, -22, 76, 86, 0, 0, 7);
  c.clip();
  childF(c, 0, childHead() * h, h, { t: 0, back: 0, bag: 0, turn: -0.22, nod: -0.25, sway: 0, l: 0.55, r: 0.95, shade: 0.5, arms: 'none' });
  c.restore();
}
const HEAD = { x: -146, y: -846, size: 1.04, turn: -1.02 };
const HAND = [-232, -556]; // hers, with the string
function both(ctx, t, p) {
  const sway = 7 * Math.sin(0.95 * t); // you rock her a little
  const breath = Math.sin(1.75 * t);
  underneath(ctx, YOU.x, 1076, 330, '#0b0730', 0.7, 0.2);
  scaled(ctx, YOU.x + sway, YOU.y, K, (c) => {
    const child = CAST.child;
    const rim = { shine: 1, shade: 0.75 };
    // her legs hang down on both sides of you
    for (const side of [-1, 1]) {
      const swing = 5 * Math.sin(0.95 * t + 0.6 * side);
      form(c, limb([[side * 122, -580], [side * 186, -496], [side * 190 + swing, -392]], [44, 38, 27], 40), child.legs[0], sh(side * 236, 0, side * 176, 0, '#ffb878', 0.8), sh(side * 120, 0, side * 190, 0, child.legs[2], 0.6));
      form(c, (q) => blob(q, [[side * 160 + swing, -412], [side * 224 + swing, -412], [side * 226 + swing, -352], [side * 238 + swing, -314], [side * 200 + swing, -298], [side * 158 + swing, -314]]), '#6a58c9', sh(side * 252 + swing, 0, side * 192 + swing, 0, '#ffd3b0', 0.85), sh(0, -296, 0, -352, '#2f2476', 0.7));
      form(c, limb([[side * 162 + swing, -404], [side * 222 + swing, -404]], [8, 8], 6), '#8fe6ff', sh(0, -392, 0, -406, '#2f8fb0', 0.6));
    }
    form(c, limb([[-96, -770], [-168, -660], [-150, -500]], [66, 74, 70], 40), child.coat[0], sh(-262, 0, -170, 0, '#ffe0b0', 0.9), sh(-60, 0, -160, 0, child.coat[2], 0.8)); // her back, on the other side of you
    const toHer = glide(t, [[p.grade + 0.5, 0], [p.bed - 0.35, 1]]); // you watch the rockets, then you turn to her: way past her bedtime
    personF(c, 0, 0, 1000, { t, back: 1, look: CAST.you, hair: 'short', arms: 'carry', loadW: 318, ...glance(mix(0.4, -0.72, toHer)), nod: mix(0.12, -0.3, toHer) + 0.02 * breath, l: 0.95, r: 1, shade: 0.8 });
    // her other arm lies round your neck
    fullArm(c, child, [70, -806], [104, -660 + breath], { pose: POSE.relaxed, side: 'left', yaw: 180, pitch: 0.6, roll: 176 }, { elbow: [128, -756], upper: 80, fore: 60, size: 84, wide: [36, 34, 25], sun: [0.8, -0.4], ...rim });
    braid(c, [-64, -806 + breath], 176, 4 * Math.sin(0.95 * t - 0.6), 0.7);
    // the arm with the balloon hangs over your shoulder
    const palm = [HAND[0] + 5 * Math.sin(0.95 * t - 0.5), HAND[1] + 1.5 * breath];
    fullArm(c, child, [-116, -800], palm, { pose: POSE.relaxed, side: 'right', yaw: 200, pitch: 0.6, roll: 186 }, { elbow: [-216, -704], upper: 130, fore: 104, size: 88, wide: [40, 37, 26], sun: [-0.8, -0.4], ...rim });
    braid(c, [-150, -802 + breath], 150, 5 * Math.sin(0.95 * t - 0.8), 0.9);
    c.save();
    c.translate(HEAD.x, HEAD.y + 1.6 * breath);
    c.rotate(HEAD.turn + 0.012 * breath);
    c.scale(HEAD.size, HEAD.size);
    sleepingHead(c);
    paperHat(c, 4, 'gold', 0.16 + 0.05 * breath);
    c.restore();
  });
}
/** Where the string is in her hand, on the screen */
const handAtTime = (t) => [YOU.x + 7 * Math.sin(0.95 * t) + K * (HAND[0] - 6 + 5 * Math.sin(0.95 * t - 0.5)), YOU.y + K * (HAND[1] + 20 + 1.5 * Math.sin(1.75 * t))];

/** What stands before the window, as one, for the way out of S.23, which comes back through it. closer = px everything near us still is to the right: we pass you as we go back */
export function insideYourRoom(ctx, t, s, { closer = 0 } = {}) {
  const p = asleepPlan(s);
  const seen = flashes(t, p.show);
  ctx.drawImage(room(), 0, 0);
  onTheFloor(ctx, seen);
  streamers(ctx, t);
  ctx.save();
  ctx.translate(closer, 0);
  floating(ctx, t, handAtTime(t), seen);
  both(ctx, t, p);
  ctx.restore();
  if (t < p.second - 0.1) return;
  const style = { size: 148, align: 'left', color: '#f8f0dc', rise: 0.28 }; // in the middle between the edge of the picture and the window, also when the camera has come closer
  for (const [text, y, from] of [['SECOND', 470, p.second], ['GRADE', 614, p.grade]]) typeOn(ctx, (x, v) => [134 + x, y - v], text, { ...style, there: (i) => s2(lin(from - 0.06 + 0.035 * i, from + 0.2 + 0.035 * i, t)) });
}
/** The camera of S.24 as a transform: slowly closer */
export function asleepCamera(t, p) {
  const near = 1 + 0.035 * glide(t, [[p.a, 0], [p.end + 0.4, 1]]);
  return [near, 0, 0, near, 1100 * (1 - near), 420 * (1 - near)];
}
/** One last rocket climbs from the harbour to the place [x, y] on the screen where the golden blossom opens at `opens`: the way into S.25 begins there */
function lastRocket(ctx, t, p, camera) {
  const opens = blossomAt(p.house);
  const { x, y } = windowOutside(opens, p.house);
  const at = (when) => { const left = Math.max(0, opens - when); return through2(reversed(camera), [x + 26 * left + 5 * Math.sin(9 * when), y + 470 * left ** 1.5]); };
  if (t < opens - 0.85) return;
  const a = s2(lin(opens - 0.85, opens - 0.65, t));
  const [tail, middle, head] = [at(t - 0.4), at(t - 0.16), at(t)];
  halo(ctx, ...head, 90, '#ffb14e', 0.6 * a, { grain: 0.2 });
  comets(ctx, [[tail, head, 1]], rgba('#f6b63e', 0.8 * a), 5);
  comets(ctx, [[middle, head, 1]], rgba('#fff2c0', a), 4.4);
}
/** S.24 */
export function asleep(ctx, t, s) {
  const p = asleepPlan(s);
  const camera = asleepCamera(t, p);
  ctx.save();
  ctx.transform(...camera);
  ctx.save();
  ctx.beginPath();
  ctx.rect(PANE.x0 - 4, PANE.y0 - 4, PANE.x1 - PANE.x0 + 8, PANE.y1 - PANE.y0 + 8);
  ctx.clip();
  ctx.save();
  ctx.transform(...OUTSIDE);
  cityAtMidnight(ctx, t, p.show);
  ctx.restore();
  lastRocket(ctx, t, p, camera);
  ctx.restore();
  insideYourRoom(ctx, t, s);
  ctx.restore();
}
