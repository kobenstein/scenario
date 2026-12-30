// The work that is left: 9.09 the surprises on her screen, 9.13 two pairs of hands and one golden line. Between them stand the bench (s9-bench.mjs) and the torn box (s9-torn.mjs); the ways from one to the next are here.
import { clamp, form, H, halo, kf, limb, lin, mix, orb, osc, P, prng, q4, rgba, s2, sh, soft, spline, W } from '../../../../bausatz/index.mjs';
import { came, crate, EMBER, glowLines, graded, kept, KRAFT, lay, LILAC, mug, shining, STEELS, within } from './s9.mjs';
import { ball, HOLE, puzzled, RIP, TORN, tornBox } from './s9-torn.mjs';
import { bench, BENCH_SPRING } from './s9-bench.mjs';
import { flight } from './s6-fly.mjs';
import { armsOf } from './s6.mjs';
import { along, blend, CAST, coil, coilOut, handS, handT, matter, oval, part, plank, put, SHELL, steam, trail } from './signs.mjs';

const HERS = armsOf(CAST.nightWoman);

// ── 9.09 ──
const PLAN = { x: 96, y: 62, w: 1728, h: 860 };
/** Her screen in the frame, for the way that leads to it */
const HER_SCREEN = [W / 2, 500, 700];
const COLS = Array.from({ length: 9 }, (_, i) => 246 + i * 178);
const LEVELS = [[150, 214], [420, 214], [690, 160]];
const plan = () => kept('plan', (c) => {
  graded(c, (x, y) => 0.12 + 0.3 * Math.exp(-(((x - 960) / 900) ** 2) - ((y - 1120) / 260) ** 2), EMBER);
  part(c, plank(PLAN.x - 34, PLAN.y - 34, PLAN.w + 68, PLAN.h + 68, 34), matter('#171c4e', '#5a68b8', '#070a26', '#ffd9a8'), [400, -500], { edge: 0.02, wrap: 0.1 });
  within(c, (d) => d.roundRect(PLAN.x, PLAN.y, PLAN.w, PLAN.h, 12), () => {
    graded(c, (x, y) => 0.2 + 0.5 * Math.exp(-(((x - 900) / 900) ** 2) - ((y - 480) / 420) ** 2), [[0, '#04142e'], [0.5, '#0a2f52'], [1, '#125a7c']]);
    for (const x of COLS) {
      for (const [y, h] of LEVELS) {
        form(c, plank(x - 44, y, 88, h, 6), rgba('#0a3f60', 0.9), sh(x - 44, y, x + 30, y + h, '#1f86a4', 0.4));
        c.strokeStyle = rgba('#8fe6ff', 0.75);
        c.lineWidth = 2.5;
        c.strokeRect(x - 44, y, 88, h);
        for (let i = 1; i < h / 27; i++) form(c, plank(x - 40, y + i * 27, 80, 1.5), rgba('#8fe6ff', 0.28));
      }
    }
    for (const x of COLS) form(c, plank(x - 26, 896, 52, 5), rgba('#8fe6ff', 0.6)); // the gates
  });
});
const DOTS = [[157, 230, 1, 70], [335, 700, -1, 60], [513, 480, 1, 64], [691, 260, -1, 66], [869, 800, -1, 58], [1047, 340, 1, 70], [1225, 620, -1, 60], [1403, 200, 1, 62], [1581, 560, -1, 66], [1759, 400, 1, 60]];
const SURPRISE = [[691, 384], [1225, 656], [1047, 390]]; // the third one stays
const jumps = (s) => [s.w('whole') + 0.12, s.w('job') + 0.06, s.w('surprises') + 0.02];
const presses = (s) => [s.w('job') + 0.28, s.w('surprises') + 0.3];
/** The spring that is still standing at the end, as a circle */
const leftOver = [SURPRISE[2][0], SURPRISE[2][1] - 74, 86];
const tipOf = ([x, y], angle, size) => put([[-206, 42]], [x, y], angle, size)[0]; // wrist → finger tip, seen from the tip
const nearMug = () => soft('s9 near mug', 420, 560, (c) => mug(c, 190, 500, 270, LILAC, [900, -300]), 7, 2);
/** We look with her eyes: her screen, her hand, and out of focus in front of it her mug */
function herScreen(ctx, t, s) {
  lay(ctx, plan());
  const [up, down] = [jumps(s), presses(s)];
  for (const [x, y, way, v] of DOTS) {
    const at = 120 + ((((y - 120 + way * v * (t - s.a)) % 760) + 760) % 760);
    halo(ctx, x, at, 34, P.c2, 0.9);
    form(ctx, oval([x, at], 8.5), P.c0);
  }
  SURPRISE.forEach(([x, y], i) => {
    const out = coilOut(t, up[i], { freq: 2.2, damp: 4 });
    const pressed = down[i] ? s2(lin(down[i] - 0.05, down[i] + 0.13, t)) : 0;
    const ring = lin(up[i], up[i] + 0.9, t);
    if (ring > 0 && ring < 1) glowRing(ctx, x, y, 20 + 150 * ring, (1 - ring) * 0.9, P.g2);
    if (out <= 0 || pressed >= 1) return;
    halo(ctx, x, y - 30, 190, P.g3, 0.6 * (1 - pressed) * clamp(out));
    form(ctx, oval([x, y + 4], 58, 19), rgba('#04142e', 0.7));
    coil(ctx, [x, y], [x + 3 * osc(t, 1, i), y - mix(10, 142, Math.max(0.03, out) * (1 - pressed))], 46, { turns: 4.5, wire: 15, lamp: [400, -300] });
  });
  down.forEach((at, i) => { // it is settled: a calm ring in the light of the machines
    const ring = lin(at + 0.1, at + 0.9, t);
    if (ring > 0 && ring < 1) glowRing(ctx, ...SURPRISE[i], 30 + 120 * ring, (1 - ring) * 0.9, P.c1);
  });
  // her finger
  const above = ([x, y]) => [x + 26, y - 150];
  const on = ([x, y]) => [x + 4, y - 14];
  const spots = [[s.a, [1180, 1180]], [up[0] + 0.05, [1000, 900]], [down[0] - 0.12, above(SURPRISE[0])], [down[0] + 0.12, on(SURPRISE[0])], [down[0] + 0.24, on(SURPRISE[0])], [down[1] - 0.14, above(SURPRISE[1])], [down[1] + 0.12, on(SURPRISE[1])], [down[1] + 0.22, on(SURPRISE[1])], [down[1] + 0.75, [1260, 560]]];
  const tip = [0, 1].map((k) => kf(t, spots.map(([time, at]) => [time, at[k], s2])));
  const angle = -2.02 + 0.0002 * (tip[0] - 900);
  const size = 2.1;
  const wrist = tipOf(tip, angle, size);
  form(ctx, limb([[tip[0] + 26, tip[1] + 40], [wrist[0] + 60, wrist[1] + 90], [wrist[0] + 420, wrist[1] + 800]], [26, 90, 130]), rgba('#04142e', 0.42));
  handT(ctx, ...wrist, size, { who: HERS, pose: 'point', angle, lamp: [500, -200], arm: 700, armR: [38, 74] });
  steam(ctx, 226, 690, 420, t, { strength: 0.8, strands: 1 });
  ctx.drawImage(nearMug(), 40, 610, 420, 560);
}
function glowRing(ctx, x, y, r, a, colour) {
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.strokeStyle = colour;
  for (const [w, alpha] of [[16, 0.12], [8, 0.22], [3.5, 0.9]]) {
    ctx.globalAlpha = a * alpha;
    ctx.lineWidth = w;
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * 0.62, 0, 0, 7);
    ctx.stroke();
  }
  ctx.restore();
}

// ── 9.13 ──
const SLAB = [486, 104]; // the floor between them: upper edge, thickness
const LOWER = 560; // the same place, one storey down
const TOGETHER = 352; // width of the box that they lift: it leaves room below the floor for the lift
const PATH = [[356, 366], [470, 404], [610, 426], [760, 420], [880, 372], [980, 292], [1090, 214], [1230, 178], [1380, 196], [1500, 240]];
const section = () => kept('section', (c) => {
  // above: her warm cabin
  within(c, (d) => d.rect(-100, -100, W + 200, SLAB[0] + 100), () => {
    graded(c, (x, y) => 0.2 + 0.62 * Math.exp(-((Math.hypot((x - 960) / 1.7, y - 120) / 420) ** 1.8)), EMBER, { to: SLAB[0] + 10 });
    for (const x of [90, 520, 1400, 1830]) form(c, plank(x - 5, -100, 10, 600), rgba('#2a1c48', 0.55));
    for (let i = 0; i < 26; i++) { const random = prng(913 + i * 7); random(); const [x, y] = [random() * 1900, random() * 300]; orb(x, y, 5, P.c1, 0.16)(c); }
    part(c, plank(250, SLAB[0] - 30, 1420, 32, 8), matter('#7a4a5c', '#ffc890', '#331c48', '#fff0c8'), [960, -300], { edge: 0.1 });
    form(c, plank(420, SLAB[0] - 42, 1080, 12, 4), P.c2, sh(420, 0, 700, 0, P.c0, 0.5));
    halo(c, 960, SLAB[0] - 40, 760, P.c2, 0.5, { flat: 0.4 });
  });
  // below: the dark hall
  within(c, (d) => d.rect(-100, SLAB[0] + 40, W + 200, 800), () => {
    graded(c, (x, y) => 0.14 + 0.5 * Math.exp(-((Math.hypot((x - 960) / 1.6, y - 830) / 330) ** 1.8)), [[0, '#060a28'], [0.4, '#132060'], [0.8, '#2c56a0'], [1, '#5a9ad0']], { from: SLAB[0] });
    for (const [x, w] of [[-100, 280], [1740, 300]]) {
      form(c, plank(x, 560, w, 560), '#070b2c');
      for (let i = 0; i < 3; i++) for (let k = 0; k < 3; k++) crate(c, x + 50 + k * 96, 720 + i * 150, 84, 90 + ((i * 31 + k * 17) % 30), { light: matter('#1c2258', '#3f4a94', '#0a0f34', '#6d7cd0'), label: false });
    }
    part(c, plank(-100, 984, W + 200, 26, 6), STEELS, [960, 500], { edge: 0.12 }); // the rollers on which the box stands
    for (let i = 0; i < 26; i++) part(c, oval([-60 + i * 80, 1034], 27), STEELS, [960, 500], { edge: 0.1 });
    form(c, plank(-100, 1066, W + 200, 120), '#0a1038', sh(0, 1066, 0, 1092, '#37bde0', 0.5));
  });
  part(c, plank(-120, SLAB[0], W + 240, SLAB[1]), matter('#28306e', '#6f7ccc', '#0c1240', '#ffd7a0'), [960, -500], { edge: 0.08, wrap: 0.3 });
  for (let i = 0; i < 12; i++) if (i < 4 || i > 6) form(c, plank(40 + i * 170, SLAB[0] + SLAB[1] - 12, 90, 5, 2), '#8fe6ff');
});
/** The box as the machine sees it: only lines of light */
function lightBox(ctx, x, y, w, a) {
  const corners = plank(x - w / 2, y - w * 0.8, w, w * 0.8);
  const hole = RIP.map(([px, py]) => [x + px * w, y + py * w]);
  const ring = (points) => points.map((p, i) => [p, points[(i + 1) % points.length]]);
  form(ctx, corners, rgba('#37bde0', 0.12 * a));
  glowLines(ctx, [...ring(corners), ...ring(hole)], { w: 3.5, on: a, wide: 4 });
}
const guideAt = (t, s) => s2(lin(s.w('guides') - 0.25, s.w('once') + 0.15, t));
function together(ctx, t, s) {
  lay(ctx, section());
  const takes = came(t, s.w('takes') - 0.35, 0.6);
  const go = guideAt(t, s);
  const lift = came(t, s.w('once') + 0.12, 0.5);
  const box = [960, 420, TOGETHER];
  const up = -58 * lift; // off the rollers for all to see
  const line = (dy) => PATH.map(([x, y]) => [x, y + dy]);
  const at = (share) => { // a spot on the golden line
    const points = spline(PATH, 60);
    const p = clamp(share) * 60;
    const i = Math.min(59, Math.floor(p));
    return along(points[i], points[i + 1], p - i);
  };
  // one hand comes from the left and goes under the tear, the other from the right and goes over it
  const under = at(mix(0.02, 0.36, go));
  const over = at(mix(0.98, 0.62, go));
  const breathing = 3 * osc(t, 1);
  // what is touched: above only light, below the thing itself
  lightBox(ctx, box[0], box[1] + up, box[2], 0.55 + 0.45 * takes);
  tornBox(ctx, box[0], box[1] + LOWER + up, box[2], { light: KRAFT.warm, lamp: [960, 300], sunk: 0.13 });
  // balls that still fell until the hand was there
  const caught = s.w('through');
  const random = prng(9131);
  for (let i = 0; i < 9; i++) {
    const born = s.a - 0.8 + i * 0.32 + 0.1 * random();
    const v = 150 + 190 * random();
    const age = t - born;
    if (age < 0 || born > caught) continue;
    const y = Math.min(964, 884 + 700 * age * age);
    const x = 806 - 60 * age - v * Math.max(0, age - 0.2);
    if (x > -40) ball(ctx, x, y - (y >= 963 ? 60 * Math.abs(Math.sin(7 * (age - 0.34))) * Math.exp(-2.6 * (age - 0.34)) : 0), 20);
  }
  const hands = (dy, who, warm) => {
    const lamp = [960, dy ? 340 : -200];
    const size = 1.62;
    const pose = (a, b) => blend(a, b, go);
    trail(ctx, line(dy + up), { from: 0, to: 0.02 + 0.42 * go, w: 18 });
    trail(ctx, line(dy + up), { from: 0.98 - 0.4 * go, to: 1, w: 18 });
    if (lift > 0) trail(ctx, line(dy + up), { from: 0.43 - 0.02 * lift, to: 0.43 + 0.16 * lift, w: 18 }); // both ends meet
    handS(ctx, under[0] - 236, under[1] + dy + 62 + up + breathing, size, { who, pose: pose('rest', 'flat'), angle: mix(0.12, -0.1, go), lamp, arm: 620, armR: [36, warm ? 74 : 44] });
    handS(ctx, over[0] + 226, over[1] + dy - 72 + up - breathing, size, { who, pose: pose('reach', 'cup'), angle: -mix(0.1, 0.36, go), flip: true, lamp, arm: 620, armR: [36, warm ? 74 : 44] });
  };
  within(ctx, (c) => c.rect(-120, -120, W + 240, SLAB[0] + 124), () => hands(0, HERS, true));
  within(ctx, (c) => c.rect(-120, SLAB[0] + SLAB[1], W + 240, 700), () => hands(LOWER, SHELL.moon, false));
  const said = came(t, s.w('once') - 0.03, 0.2);
  shining(ctx, 'ONCE', 972, SLAB[0] + 76, { size: 94, a: said, sp: 24 });
}

// ── ways ──
/** The disc on the manual in her arms opens, and inside it lies the plan on her screen. DISC = [x, y, r] */
export const bookToScreen = (DISC) => () => ({ k: 'fn', lead: 0.5, dur: 1.2, fn(ctx, u, before, after) {
  flight(ctx, u, before, after, { a: DISC, b: [HER_SCREEN[0], HER_SCREEN[1], 420], m: [960, 520, 400],
    carrier: (c, [x, y, r], v) => {
      const a = lin(0.16, 0.42, v) * (1 - lin(0.5, 0.8, v));
      halo(c, x, y, r * 1.5, P.c2, 0.7 * a, { grain: 0.2 });
      if (a > 0) form(c, oval([x, y], r * 0.98, r * 0.98, 0, 90), rgba('#0b3d5e', 0.9 * a), orb(x, y, Math.min(780, r), P.c2, 0.5 * a));
    } });
} });
const springToSpring = () => ({ k: 'fn', lead: 0.42, dur: 1.1, fn(ctx, u, before, after) {
  flight(ctx, u, before, after, { a: leftOver, b: BENCH_SPRING, m: [960, 540, 400],
    carrier: (c, [x, y, r], v) => {
      const a = lin(0.02, 0.12, v) * (1 - lin(0.72, 0.95, v));
      if (a <= 0) return;
      halo(c, x, y, r * 2, P.g3, 0.7 * a);
      c.save();
      c.globalAlpha *= a;
      const long = mix(1, 0.45, s2(lin(0.5, 0.95, v)));
      coil(c, [x, y + r * 0.86 * long], [x, y - r * 0.8 * long], r * 0.53, { turns: 4.5, wire: r * 0.17, lamp: [x - 500, y - 700] });
      c.restore();
    } });
} });
const gripToBox = (OPENED) => () => ({ k: 'fn', lead: 0.42, dur: 1.15, fn(ctx, u, before, after) {
  flight(ctx, u, before, after, { a: OPENED, b: HOLE, m: [940, 560, 520],
    carrier: (c, [x, y, r], v) => { // the first ball drops into the open hand, and behind it lie all the others
      const down = lin(0.02, 0.22, v);
      const a = lin(0.02, 0.05, v) * (1 - s2(lin(0.37, 0.46, v)));
      if (a <= 0) return;
      c.save();
      c.globalAlpha *= a;
      ball(c, x, y - 4.2 * r * (1 - down ** 2), r * mix(0.42, 1.02, s2(lin(0.12, 0.35, v))));
      c.restore();
    } });
} });
/** We sink with the box: his storey becomes the lower half of the picture, hers comes in above it */
const storeyDown = () => ({ k: 'fn', lead: 0.45, dur: 1.2, fn(ctx, u, before, after) {
  const from = [TORN[0], TORN[1] - 0.4 * TORN[2], TORN[2] / 2];
  flight(ctx, u, before, after, { a: from, b: [960, 420 + LOWER - 0.4 * TOGETHER, TOGETHER / 2], m: [900, 640, 420], beyond: true, edge: (r) => plank(-r, -r * 0.8, 2 * r, 1.6 * r) });
} });
/** The golden line runs on to both sides along the light under the word, and where it lies the morning opens */
const lineToMorning = () => ({ k: 'fn', lead: 0.32, dur: 1.2, fn(ctx, u, before, after) {
  const long = s2(lin(0, 0.4, u));
  const open = q4(lin(0.3, 1, u));
  const y = mix(SLAB[0] + SLAB[1] - 8, H / 2, open);
  before(ctx);
  const half = open * (H / 2 + 60);
  if (half > 0.5) within(ctx, (c) => c.rect(-120, y - half, W + 240, 2 * half), () => after(ctx));
  const [x0, x1] = [mix(700, -140, long), mix(1220, W + 140, long)];
  const a = lin(0, 0.1, u) * (1 - lin(0.8, 1, u));
  for (const side of half > 0.5 ? [-1, 1] : [1]) glowLines(ctx, [[[x0, y + side * half], [x1, y + side * half]]], { w: 9, colour: P.g0, glow: P.g2, on: a, wide: 9 });
} });

export const partHands = [
  { id: '9.09', draw: herScreen, out: springToSpring },
  bench(gripToBox),
  { id: '9.12', draw: puzzled, out: storeyDown },
  { id: '9.13', draw: together, out: lineToMorning },
];
