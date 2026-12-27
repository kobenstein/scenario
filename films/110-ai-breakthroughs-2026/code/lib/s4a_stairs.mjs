// Place two, rows 4.10 to 4.13, one ride through the room under the yard. From the dark we look up: people lay step after step, then the stairs stop, and the prize waits at the rim. Up through the opening into the fog:
// FRIDAY, NOVEMBER 20. The yard lifts like a curtain, and on the pig lies a PROOF. Down the stairs again past everything they drank from, to a shoe that feels for a step in the dark. The line finds it.
import {
  art, blob, circlePts, clamp, form, glide, halo, limb, lin, memo, mix, mixHex, orb, osc, personF, personS, s2, scaled, sh, type, W,
} from '../../../../bausatz/index.mjs';
import { line, lit } from './line.mjs';
import { crowd, GOLD } from './look.mjs';
import { pig, pigShade } from './s4a_pig.mjs';
import { arm, camera, chalked, H, shadowOn, sheet } from './s4a_parts.mjs';
import { above, below, curtain, flap, nearRim, pit, slab, stairs, STEP, tread } from './s4a_yard.mjs';

const memoWhen = new WeakMap();
/** Every moment of the ride, from the words. s = helpers of any shot of part 4a */
export function when(s) {
  if (memoWhen.has(s)) return memoWhen.get(s);
  const w = (phrase, row) => s.T.G(phrase, 0, s.r(row) - 0.05);
  const m = {
    a: s.r('4.10'), million: w('million', '4.10'), even: w('not', '4.10'),
    then: s.r('4.11'), friday: w('Friday', '4.11'), november: w('November', '4.11'), proof: w('proof', '4.11'),
    down: s.r('4.12'), hundred: w('hundred', '4.12'), years: w('years', '4.12'), best: w('best', '4.12'), missing: w('missing', '4.12'), step: w('step', '4.12'),
    machine: s.r('4.13'), found: w('found', '4.13'), it: w('it', '4.13'), end: s.r('4.14'),
  };
  memoWhen.set(s, m);
  return m;
}

// ── what they drank from. Origin at the foot, one unit = one metre ──
const cm = (ctx, draw) => scaled(ctx, 0, 0, 0.01, draw);
const TIN = { pot: ['#ccd2ec', '#ffffff', '#4d548e'], jug: ['#7a83a6', '#e8f0ff', '#2a3058'], flask: ['#2f6a72', '#bff0e4', '#123240'], cup: ['#c9a582', '#fff0d8', '#5d4260'] };
/** kind: 'pot' china pot · 'jug' tin jug · 'flask' thermos · 'cup' paper cup. side −1 | 1 = where the light comes from */
export function vessel(ctx, kind, { side = -1, power = 0.9, tint = 0 } = {}) {
  const [base, bright, dark] = TIN[kind];
  const body = tint ? mixHex(base, dark, tint) : base;
  const light = (x) => [sh(side * x, -10, -side * x * 0.4, -4, bright, power), sh(-side * x * 1.1, 0, side * x * 0.1, -6, dark, 0.85)];
  cm(ctx, (c) => {
    c.lineCap = 'round';
    const loop = (points, w, tone) => { c.strokeStyle = tone; c.lineWidth = w; c.beginPath(); c.moveTo(...points[0]); c.bezierCurveTo(...points[1], ...points[2], ...points[3]); c.stroke(); };
    if (kind === 'pot') {
      loop([[-13, -26], [-30, -30], [-30, -8], [-14, -9]], 3.4, dark);
      form(c, limb([[12, -10], [24, -16], [28, -31]], [6, 4, 2.6], 16), body, ...light(26));
      form(c, (q) => blob(q, [[-10, 0], [-17, -13], [-12, -27], [0, -31], [12, -27], [17, -13], [10, 0]]), body, ...light(17));
      form(c, (q) => blob(q, [[-9, -29], [0, -35], [9, -29], [0, -27]]), mixHex(body, dark, 0.2), ...light(10));
      form(c, circlePts(0, -37, 2.6, 16), body);
      for (const [x, y] of [[-6, -15], [3, -20], [6, -10], [-2, -8]]) form(c, circlePts(x, y, 1.7, 10), mixHex('#3d55a8', dark, tint)); // painted flowers
    } else if (kind === 'jug') {
      loop([[-10, -30], [-26, -34], [-26, -8], [-12, -8]], 3, dark);
      form(c, [[-9, -36], [10, -36], [17, -41], [12, -28], [13, 0], [-13, 0]], body, ...light(14));
      form(c, [[-12.4, -9], [12.6, -9], [12.8, -6], [-12.7, -6]], dark);
      for (const [x, y, r] of [[-3, -20, 4], [6, -15, 3]]) form(c, circlePts(x, y, r, 14), mixHex(body, dark, 0.35), orb(x + side * -r, y, r * 1.4, bright, 0.5)); // dents
    } else if (kind === 'flask') {
      form(c, [[-9, 0], [-10, -3], [-10, -36], [-7, -42], [7, -42], [10, -36], [10, -3], [9, 0]], body, ...light(10));
      form(c, [[-7.6, -42], [-7, -54], [7, -54], [7.6, -42]], '#c4c9da', sh(side * 8, 0, -side * 5, 0, '#ffffff', 0.8), sh(-side * 9, 0, side * 2, 0, '#3e4468', 0.8));
      form(c, [[-10, -32], [10, -32], [10, -28], [-10, -28]], mixHex('#d9c9a4', dark, 0.2 + tint));
    } else {
      form(c, [[-8, -24], [8, -24], [6, 0], [-6, 0]], body, ...light(9));
      form(c, [[-7.4, -17], [7.4, -17], [6.8, -8], [-6.8, -8]], mixHex('#6b4a58', dark, tint));
      form(c, [[-9, -27], [9, -27], [8.6, -23.4], [-8.6, -23.4]], '#f3efe2', sh(-side * 10, 0, side * 2, 0, dark, 0.6));
    }
  });
}
/** A thermos in a raised hand, for personF({ arms: 'hold', thing }): 1000 units = body height */
const flaskInHand = (tint) => (c) => { c.save(); c.translate(0, 96); scaled(c, 0, 0, 400, (q) => vessel(q, 'flask', { side: 1, power: 0.7, tint })); c.restore(); };

// ── hats, drawn over a head with its middle at (0, −922), in units of the body ──
export function hat(c, kind, look = '#0b0d26', edge = '#a9c9f4', a = 0.8) {
  const shade = (x) => sh(x, 0, x - 34, 0, edge, a * 0.7);
  if (kind === 'top') {
    form(c, [[-44, -962], [-50, -1108], [50, -1108], [44, -962]], look, shade(54), sh(-54, 0, -26, 0, edge, a * 0.7));
    form(c, (q) => q.ellipse(0, -962, 84, 14, 0, 0, 7), look, sh(0, -978, 0, -962, edge, a));
  } else if (kind === 'felt') {
    form(c, [[-46, -958], [-44, -1012], [-18, -1030], [0, -1018], [20, -1030], [45, -1010], [46, -958]], look, shade(52), sh(-52, 0, -26, 0, edge, a * 0.7));
    form(c, (q) => q.ellipse(0, -958, 92, 15, 0, 0, 7), look, sh(0, -975, 0, -958, edge, a));
  } else if (kind === 'wool') {
    form(c, (q) => blob(q, [[-52, -932], [-50, -990], [0, -1016], [50, -990], [52, -932], [0, -944]]), look, shade(58), sh(-58, 0, -28, 0, edge, a * 0.7));
    form(c, circlePts(0, -1020, 15, 18), look, sh(20, 0, -8, 0, edge, a));
  }
}
const pack = (c, look = '#10132f', edge = '#a9c9f4') => { // the backpack shows on both sides of the shoulders
  form(c, (q) => blob(q, [[-128, -560], [-134, -760], [-92, -846], [0, -862], [92, -846], [134, -760], [128, -560], [0, -520]]), look, sh(150, 0, 104, 0, edge, 0.7), sh(-150, 0, -104, 0, edge, 0.7));
};

// ── row 4.10: who comes down, on which step they stop, when ──
const FIRST = [ // [step, x, hat, person, second after the row begins at which they arrive]
  [0, -1.9, 'top', 0, -9], [1, -0.5, 'top', 12, -9], [2, -1.7, 'top', 3, -9], [3, 0.1, 'top', 8, 0.75], [4, -1.5, 'felt', 4, 1.15], [5, -0.2, 'felt', 10, 1.5], [6, -1.6, 'wool', 6, 1.85], [7, -0.4, 'wool', 11, 2.2],
];
const PER_STEP = 0.2; // seconds
const slabOut = (i, t, m) => { const arrives = FIRST[i][4]; return arrives < 0 ? 1 : s2(lin(m.a + arrives - 0.46, m.a + arrives - 0.14, t)); };
function walker(i, t, m) {
  const [goal, x, , , arrives] = FIRST[i];
  const q = goal - Math.max(0, (m.a + arrives - t) / PER_STEP) + clamp((t - m.then - 0.2) / PER_STEP, 0, Math.min(3.4, 7 - goal)); // before the blanket falls they all go further down
  const [low, share] = [Math.floor(q), q - Math.floor(q)];
  const height = (n) => (n < 0 ? 0 : -STEP.high * (n + 1));
  return { q, x: mix(x * 0.4, x, clamp(1 - (goal - q) / 3)), y: mix(height(low), height(low + 1), s2(lin(0.45, 1, share))), z: q < -0.5 ? -2 + 2.65 * (q + 1.5) : STEP.deep * (q + 0.42), going: goal - q > 0.001 ? 1 : 0 };
}
const NIGHT = memo('4a night looks', () => ({}));
const against = (i) => { // the same person, seen against the light
  const { look, hair } = crowd(i);
  NIGHT[i] ??= { hair, look: { ...look, coat: [mixHex(look.coat[0], '#0a0d2c', 0.55), '#b8d6f6', '#090b22'], skin: [mixHex(look.skin[0], '#0a0d2c', 0.45), '#c9def4', '#141236'], legs: ['#0c102e', '#7fa3d4', '#070819'] } };
  return NIGHT[i];
};
function firstOnes(ctx, cam, t, m, step) {
  FIRST.forEach(([, , cap, who], i) => {
    const w = walker(i, t, m);
    if (w.q < -1.45 || clamp(Math.floor(w.q + 0.55), -1, 7) !== step) return;
    const [x, y, k] = cam.put([w.x, w.y, w.z]);
    const tall = 1.78 * k;
    const { look, hair } = against(who);
    if (cap === 'wool') scaled(ctx, x, y, tall / 1000, (c) => pack(c));
    personF(ctx, x, y, tall, { look, hair, t: t + i, ph: w.q * 0.5, amp: w.going, arms: 'down', l: 0.9, r: 0.9, shade: 0.8, turn: 0.35 * osc(t, 1, i, 0.8), nod: -0.35 });
    scaled(ctx, x, y - 1.6 * Math.sin(t * 1.85) * (tall / 1000), tall / 1000, (c) => hat(c, cap));
  });
}

// ── rows 4.11 to 4.13: twenty of them on the last three steps, each with a thermos ──
const CROWD = Array.from({ length: 20 }, (_, i) => {
  const [step, n] = i < 7 ? [5, i] : i < 14 ? [6, i - 7] : [7, i - 14];
  const count = step === 7 ? 6 : 7;
  return { step, x: -2.15 + (4.3 * (n + (step === 6 ? 0.5 : 0.2))) / count, z: 0.3 + 0.32 * ((n * 5) % 3) / 2, who: 20 + i * 3, h: 1.68 + 0.16 * ((i * 7) % 5) / 4, beat: 0.4 + 0.13 * (i % 5) };
});
/** Somebody who only stands there is painted once, 1000 high, and then only sways a little. That spares a third of a second on every picture */
function standing(ctx, key, [x, y], height, sway, draw) {
  const picture = art(`4a stands ${key}`, 900, 1240, (c) => { c.translate(450, 1120); draw(c); }, 0.62);
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(sway);
  ctx.scale(height / 1000, height / 1000);
  ctx.drawImage(picture, -450, -1120, 900, 1240);
  ctx.restore();
}
/** They drink and talk, and on „proof" every flask stays where it is */
function tea(ctx, cam, t, m, step) {
  CROWD.filter((one) => one.step === step).forEach(({ x, z, who, h, beat }, i) => {
    const place = [x, -STEP.high * (step + 1), STEP.deep * (step + z)];
    const [px, py, k, depth] = cam.put(place);
    if (depth < 0.5 || px < -0.5 * k || px > W + 0.5 * k || py - 1.25 * h * k > H + 40) return;
    const held = Math.min(t, m.proof + 0.05 * (i % 4));
    const { look, hair } = crowd(who);
    const face = s2(lin(m.proof + 0.08 + 0.05 * (i % 5), m.proof + 0.5 + 0.05 * (i % 5), t));
    const person = (c, at, height, time) => personF(c, ...at, height, {
      look, hair, t: time, arms: 'hold', raise: 0.55 + 0.4 * Math.sin(held * (1.7 + beat) + who), thing: flaskInHand(0.1), l: 0.35, r: 0.8, shade: 0.7,
      back: 1, turn: mix(0.7 * Math.sin(who + held * beat), x < 1 ? 0.5 : -0.3, face), nod: mix(-0.1, 0.4, face), // they stand with their backs to us and look at the prize
    });
    if (face < 1) person(ctx, [px, py], h * k, t + i);
    else standing(ctx, `tea ${step} ${i}`, [px, py], h * k, 0.006 * Math.sin(t * 1.4 + i) * s2(lin(m.proof + 0.8, m.proof + 1.3, t)), (c) => person(c, [0, 0], 1000, m.proof + 0.7 + i));
  });
}
const KINDS = [['pot', 'pot'], ['pot', 'jug'], ['jug'], ['jug', 'flask'], ['flask', 'flask'], ['cup', 'flask', 'cup'], ['cup', 'cup']];
/** Everything that was left standing on the upper steps. hop(step) → metres it jumps */
export function leftThere(ctx, cam, step, { side = -1, power = 0.8, tint = 0.15, hop = () => 0, tilt = () => 0, until = 5, lights = '#080a20' } = {}) {
  if (step >= until) return;
  (KINDS[step] ?? []).forEach((kind, i, all) => {
    const x = -1.75 + ((3.2 * (i + 0.35)) / all.length) + 0.3 * Math.sin(step * 2.3 + i);
    const spot = [x, tread(step)[1], STEP.deep * (step + 0.42 + 0.14 * Math.sin(step * 5 + 3 * i))];
    const size = 1.75;
    shadowOn(ctx, cam, spot, 0.6, [0.15, 0.75], (c) => form(c, [[-170, 0], [-190, -700], [-110, -1000], [110, -1000], [190, -700], [170, 0]], lights), 0.45);
    const up = hop(step, i);
    cam.on(ctx, [spot[0], spot[1] + up, spot[2]], (c) => { c.rotate(tilt(step, i)); c.scale(size, size); vessel(c, kind, { side, power, tint: Math.min(0.75, tint + 0.05 * step) }); });
  });
}
/** Seen from the side they stand close together, the lowest one reaches out into nothing */
function queue(ctx, cam, t, m, step) {
  const list = CROWD.filter((one) => one.step === step).sort((a, b) => b.x - a.x); // the farthest first
  list.forEach(({ x, z, who, h }, i) => {
    const place = [x, -STEP.high * (step + 1), STEP.deep * (step + z)];
    const [px, py, k, depth] = cam.put(place);
    if (depth < 0.5 || px < -300 || px > W + 300) return;
    const { look, hair } = against(who);
    standing(ctx, `queue ${step} ${i}`, [px, py], h * k, 0.014 * osc(t, 1, i, 1.3), (c) => personS(c, 0, 0, 1000, { look, hair, t: i, arms: i % 3 ? 'down' : 'carry', load: i % 3 ? null : () => {}, lean: -0.25, bow: 0.1 + 0.06 * (i % 2), nod: -0.5, l: 0.95, r: 0.15, shade: 0.8 }));
  });
}

/** A shoe from the side, big enough to look at: toe to the right, ankle over the origin, 100 units long, sole at y = 0. tone = [base, light, dark] */
export function shoe(c, { tone = ['#3a3158', '#b7cdf2', '#0f1030'], under = null, from = -1 } = {}) {
  const [base, bright, dark] = tone;
  const upper = [[-30, -44, 1], [-6, -46], [12, -42], [24, -30], [46, -22], [62, -15], [67, -5, 1], [-32, -5, 1], [-33, -24]];
  form(c, (q) => blob(q, upper), base, sh(from * 40, -60, from * -10, -10, bright, 0.75), sh(0, 2, 0, -20, dark, 0.85), under ? orb(20, 6, 60, under, 0.85) : null);
  form(c, (q) => blob(q, [[-33, -9, 1], [64, -9, 1], [69, -4], [64, 1, 1], [36, 0], [6, -1], [-6, 1, 1], [-33, 1, 1]]), mixHex(dark, base, 0.25), sh(0, 4, 0, -8, under ?? mixHex(dark, bright, 0.3), under ? 0.95 : 0.4));
  form(c, (q) => blob(q, [[-32, -40, 1], [-24, -42], [-20, -26], [-22, -9, 1], [-33, -9, 1]]), mixHex(base, dark, 0.35));
  c.lineCap = 'round';
  c.strokeStyle = '#efe6cf';
  c.lineWidth = 2;
  for (let i = 0; i < 4; i++) { // laces
    c.beginPath();
    c.moveTo(8 + i * 6.4, -43 + i * 4.6);
    c.quadraticCurveTo(12 + i * 6, -36 + i * 4, 9 + i * 6.6, -31 + i * 3.6);
    c.stroke();
  }
}
/** The one in front. toe = [z, y] of the ankle's ground point in metres, relative to the back edge and the surface of the last old step */
function seeker(ctx, cam, t, m, { toe, tip, gold }) {
  const who = 47;
  const h = 1.82;
  const x = -2.32;
  const top = -STEP.high * 8;
  const back = [x, top, STEP.deep * 7 + 0.72];
  const [px, py, k] = cam.put(back);
  const { look, hair } = against(who);
  const lean = 0.5 + 0.1 * Math.sin(t * 2.1);
  const under = gold > 0.02 ? mixHex('#1a1840', GOLD.light, Math.round(gold * 16) / 16) : null;
  const tone = [mixHex(look.legs[0], '#2a2f68', 0.5), '#9fbbe8', '#090b22'];
  scaled(ctx, px, py, (h * k) / 1000, (c) => {
    const foot = [(toe[0] * 1000) / h, (-toe[1] * 1000) / h];
    const hip = [18, -486];
    // the reaching leg, then the standing one
    const ankle = [foot[0] - 4, foot[1] - 74];
    const knee = [mix(hip[0], ankle[0], 0.5) + 62, mix(hip[1], ankle[1], 0.5) - 44];
    const leg = (points, far) => form(c, limb(points, [70, 54, 40]), far ? mixHex(tone[0], tone[2], 0.45) : tone[0], sh(points[0][0] - 90, -300, points[0][0] + 10, -280, tone[1], far ? 0.3 : 0.75), sh(points[2][0] + 90, points[2][1], points[2][0] - 6, points[2][1] - 60, tone[2], 0.7), under ? sh(points[2][0] + 20, points[2][1] + 60, points[1][0], points[1][1] + 30, under, 0.6 * gold) : null);
    leg([hip, knee, ankle], false);
    scaled(c, foot[0], foot[1], 1.62, (q) => shoe(q, { under }), tip);
    leg([[-8, -470], [-16, -262], [-40, -76]], false);
    scaled(c, -38, 0, 1.62, (q) => shoe(q, { under: gold > 0.02 ? under : null }), 0);
    // the coat over both, and above it he leans back and holds on to the others
    c.save();
    c.beginPath();
    c.rect(-600, -1200, 1300, 944);
    c.clip();
    personS(c, 0, 0, 1000, { look, hair, t, arms: 'none', lean, nod: -0.75, l: 0.95, r: under ? 0.6 : 0.1, shade: 0.8 });
    c.restore();
    arm(c, look, [-20, -762], [-190, -640], { bend: -1, rim: -1, lit: 0.9 });
  });
}

// ── the ride ──
const PIG = [1.5, 0, -1.7];
const EYES = (m) => [
  [m.a - 1.4, [-1.3, -5.75, 17.4], [0, -1.5, 4], 1250],
  [m.a + 1.7, [-0.9, -5.35, 16.4], [0.1, -0.9, 3.6], 1290],
  [m.million + 0.2, [2.3, -1.9, 9.6], [1.2, 0.95, -1.7], 1850],
  [m.then - 0.2, [2.25, -1.7, 9.3], [1.22, 0.95, -1.7], 1900],
  [m.then + 0.28, [0.8, 0.5, 11.2], [0.7, 0.3, 0], 1560],
  [m.then + 0.95, [0.5, 6.9, 18.2], [0, -0.6, 4.2], 1500],
  [m.november + 0.85, [0.5, 6.6, 17.8], [0, -0.5, 4], 1500],
  [m.proof + 0.1, [0.7, 5.1, 18.4], [0.8, 0.0, 0.6], 1700],
  [m.down + 0.02, [0.7, 4.7, 17.2], [0.9, -0.1, 0.6], 1760],
  [m.down + 0.7, [-2.4, -0.2, 11.6], [0.4, -2.2, 2.2], 1400],
  [m.down + 1.45, [-7.2, -2.2, 3.3], [3, -2.35, 3.5], 1430],
  [m.best + 0.1, [-7.2, -2.7, 4.7], [3, -2.9, 5.0], 1430],
  [m.missing - 0.15, [-6.4, -3.5, 8.9], [3, -3.7, 9.3], 1480],
  [m.step + 0.1, [-4.6, -4.36, 10.8], [-2.3, -4.72, 11.05], 1540],
  [m.machine + 0.4, [-4.55, -4.42, 10.88], [-2.3, -4.76, 11.12], 1540],
  [m.end + 0.7, [-4.7, -4.5, 11.0], [-2.3, -4.72, 11.12], 1560],
];
/** The eye is not allowed below lowest or above highest */
export function rideAt(t, m, lowest = -99, highest = 99) {
  const keys = EYES(m);
  const [[ex, ey, ez], at] = [1, 2].map((n) => glide(t, keys.map((key) => [key[0], key[n]])));
  const eye = [ex, clamp(ey, lowest, highest), ez];
  return camera({ eye, at, f: glide(t, keys.map((key) => [key[0], key[3]])) });
}
const DATE = [() => chalked('friday', 620, 260, (c) => type(c, 'FRIDAY,', 310, 200, { size: 205, align: 'center' }), { density: 1.5, worn: 0.2 }), () => chalked('november', 620, 200, (c) => type(c, 'NOVEMBER 20', 310, 140, { size: 118, align: 'center' }), { density: 1.5, worn: 0.2 })];
/** The date as it stands on the blanket, word by word: a picture of the whole piece of yard */
const dateOn = (a, b) => sheetOf(600, 1200, `${a} ${b}`, (c) => {
  if (a > 0) { c.save(); c.globalAlpha *= a; c.drawImage(DATE[0](), -10, 330, 620, 260); c.restore(); }
  if (b > 0) { c.save(); c.globalAlpha *= b; c.drawImage(DATE[1](), -10, 560, 620, 200); c.restore(); }
});
const sheetOf = (w, h, key, draw) => chalked(`date ${key}`, w, h, draw, { density: 1.5, worn: 0 });
const YEARS = () => chalked('167', 1200, 330, (c) => type(c, '167 YEARS', 600, 262, { size: 292, align: 'center', color: '#efe9da' }), { density: 1.3, worn: 0.25 });
/** The proof: a thick stack of paper on the pig's back, a marble on top. Origin on its back, metres */
export function proof(c, { word = 1, side = -1, t = 0, settle = 1 } = {}) {
  const [w, h] = [1.5, 0.62];
  const sway = 0.012 * (1 - settle) * Math.sin(t * 20);
  for (let i = 0; i < 15; i++) { // bundles of sheets, not quite in line
    const [y0, y1] = [(-h * i) / 15, (-h * (i + 1)) / 15];
    const off = 0.035 * Math.sin(i * 2.4) + sway * i;
    form(c, [[-w / 2 + off, y0], [w / 2 + off, y0], [w / 2 + off, y1], [-w / 2 + off, y1]], i % 2 ? '#e4d6bc' : '#f4ead2', sh((-side * w) / 2 + off, 0, side * 0.1, 0, '#8d7a9c', 0.75), sh((side * w) / 2 + off, y1, side * 0.3, y0, '#fffaf0', 0.8));
  }
  form(c, [[-0.62, -h - 0.03], [0.62, -h - 0.03], [0.62, 0.02], [-0.62, 0.02]], '#2b2560', sh((side * w) / 2, -h, -side * 0.4, 0, '#5b56a4', 0.7)); // the band that holds it together
  if (word > 0) scaled(c, 0, -0.15, 0.01, (q) => type(q, 'PROOF', 0, 0, { size: 48, align: 'center', color: '#fbe9b8', a: word }));
  scaled(c, 0.16, -h - 0.03, 1, (q) => { form(q, circlePts(0, -0.12, 0.12, 30), '#2f6fc4', orb(side * 0.05, -0.04, 0.12, '#bfe6ff', 0.8), sh(-side * 0.14, 0, 0.02, 0, '#12245e', 0.8)); form(q, circlePts(side * 0.045, -0.165, 0.026, 12), '#ffffff'); });
}
/** What falls on the pig: v 0..1 = where it is in its fall, then it gives under the weight and comes back up */
const prize = (ctx, cam, t, { mood = 'noon', load = 0, word = 1, lands = -99 } = {}) => {
  const after = t - lands;
  const give = after < 0 ? 0 : 0.17 * Math.exp(-7 * after) * Math.cos(after * 17) * s2(lin(0, 0.05, after));
  const fall = 7 * Math.max(0, 1 - ((0.42 + after) / 0.42) ** 2) * (after < 0 ? 1 : 0);
  shadowOn(ctx, cam, PIG, 2.2, mood === 'fog' ? [-0.4, 0.1] : [-1.3, 0.25], pigShade('#1b1740'), mood === 'fog' ? 0.25 : 0.55);
  cam.on(ctx, PIG, (c) => {
    c.scale(1.5 * (1 + 0.6 * give), 1.5 * (1 - give));
    pig(c, { mood });
    if (load > 0) { c.translate(-0.06, -1.42 - fall / 1.5); proof(c, { word, side: 1, t, settle: clamp(after * 2) }); }
  });
};
const veil = (ctx, a, colour = '#c3c9d3') => { // fog in three slow banks
  if (a <= 0) return;
  halo(ctx, 300, 120, 1300, colour, 0.7 * a, { flat: 0.4, grain: 0.2, op: 'source-over' });
  halo(ctx, 1600, 60, 1300, colour, 0.7 * a, { flat: 0.36, grain: 0.2, op: 'source-over' });
  halo(ctx, 960, 940, 1500, colour, 0.42 * a, { flat: 0.3, grain: 0.2, op: 'source-over' });
};

const SURFACE = 0.32; // seconds in which the light changes when the camera comes up through the ground or goes down through it
const UNDER = -0.6; // so close to the ground the change begins: from nearer everything would be a flat line
const crossings = new WeakMap();
/** When the camera is just under the ground: [on its way up, on its way down] */
function crossing(m) {
  if (!crossings.has(m)) {
    const first = (from, higher) => { let t = from; while (t < from + 1.5 && rideAt(t, m).eye[1] > UNDER !== higher) t += 0.005; return t; };
    crossings.set(m, [first(m.then - 0.2, true), first(m.down, false)]);
  }
  return crossings.get(m);
}
/** One state of the whole room. While the camera passes the ground, the room under it lies over the yard and fades, so that nothing jumps */
function room(ctx, t, m, mood) {
  const cam = rideAt(t, m);
  if (cam.eye[1] <= UNDER) { underground(ctx, cam, t, m, mood); return; }
  overground(ctx, rideAt(t, m, 0.2), t, m, mood);
  const [up, down] = crossing(m);
  const still = Math.max(1 - s2(lin(up, up + SURFACE, t)), s2(lin(down - SURFACE, down, t)));
  if (still <= 0) return;
  const low = rideAt(t, m, -99, UNDER);
  const picture = sheet(2, (c) => underground(c, low, t, m, mood));
  ctx.save();
  ctx.globalAlpha *= still;
  ctx.drawImage(picture, 0, 0);
  ctx.restore();
}
const shown = (ctx, a, draw) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; draw(); ctx.restore(); };
const isLoaded = (t, m) => (t > m.proof - 0.36 ? 1 : 0); // it falls out of the fog on the word
function overground(ctx, cam, t, m, mood) {
  const early = t < m.november;
  const closed = 1 - s2(lin(m.then + 0.42, m.friday + 0.16, t)) + s2(lin(m.november + 0.86, m.proof + 0.62, t)); // 1 = turned over, 0 = shut
  above(ctx, cam, t, { mood });
  pit(ctx, cam, t, { mood });
  prize(ctx, cam, t, { mood: mood === 'noon' ? 'noon' : 'morning', load: isLoaded(t, m), lands: m.proof + 0.06 });
  stairs(ctx, cam, t, { stone: 'day', on: (c, i) => { if (early) firstOnes(c, cam, t, m, i); else { leftThere(c, cam, i, { lights: '#1b1740', power: 0.9, tint: 0 }); tea(c, cam, t, m, i); } } });
  nearRim(ctx, cam, t, { mood });
  const [a, b] = [s2(lin(m.friday - 0.06, m.friday + 0.2, t)), s2(lin(m.november - 0.06, m.november + 0.2, t))].map((v) => Math.round(v * 8) / 8);
  flap(ctx, cam, t, closed, { mood, writing: a + b > 0 ? dateOn(a, b) : null });
}
function underground(ctx, cam, t, m, mood) {
  const early = t < m.november;
  const loaded = isLoaded(t, m);
  const side = s2(lin(m.down + 0.5, m.down + 1.2, t));
  const lines = s2(lin(m.down + 0.68, m.down + 0.98, t)); // those who drank tea have lined up along the stairs
  below(ctx, cam, t, {
    mood, beam: 1 - 0.6 * side, tone: '#0a0c28', open: 1,
    up: (c) => {
      above(c, cam, t, { mood, under: true });
      if (early) firstOnes(c, cam, t, m, -1);
      prize(c, cam, t, { mood: early ? 'against' : 'morning', load: loaded, lands: m.proof + 0.06 });
    },
  });
  if (side > 0) curtain(ctx, cam, t, { mood: 'morning', writing: YEARS(), write: s2(lin(m.hundred, m.years + 0.1, t)), at: { z0: -0.7, z1: 4.9, y: -2.75 } }); // under the stairs, where nothing stands in front of it
  const dark = s2(lin(m.best - 0.3, m.step, t));
  if (dark > 0) form(ctx, [[-90, -90], [W + 90, -90], [W + 90, 1200], [-90, 1200]], null, sh(0, 760, 0, -500, '#04051a', 0.8 * dark), sh(W + 90, 0, 500, 0, '#04051a', 0.6 * dark)); // what is under the last step is nothing
  const found = s2(lin(m.found - 0.3, m.found + 0.3, t));
  stairs(ctx, cam, t, {
    stone: 'dark', out: (i) => (early ? slabOut(i, t, m) : 1),
    on: (c, i) => {
      if (early) return firstOnes(c, cam, t, m, i);
      leftThere(c, cam, i);
      if (i > 4 && i < 8) { shown(c, 1 - lines, () => tea(c, cam, t, m, i)); shown(c, lines, () => queue(c, cam, t, m, i)); }
      return null;
    },
  });
  shown(ctx, lines, () => lastStep(ctx, cam, t, m, found));
}
/** The step that is not there, as a dotted chalk outline in the empty air. u = how much of it is drawn, from = left of this x it is already real */
function missingStep(ctx, cam, u, a, from) {
  if (u <= 0) return;
  const i = STEP.count;
  const [x, top, z0, z1] = [STEP.wide, -STEP.high * (i + 1), STEP.deep * i, STEP.deep * (i + 1)];
  const low = top - STEP.thick;
  const at = (...p) => cam.put(p).slice(0, 2);
  const ways = [[at(-x, top, z0), at(-x, top, z1), at(x * 0.6, top, z1)], [at(-x, top, z1), at(-x, low, z1)], [at(-x, top, z0), at(-x, low, z0), at(-x, low, z1)], [at(-x, top, z0), at(x * 0.6, top, z0)]];
  ctx.save();
  ctx.beginPath();
  ctx.rect(from, -90, W + 180, H + 180);
  ctx.clip();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = '#efe6cf';
  ctx.lineWidth = 5;
  for (const [n, way] of ways.entries()) {
    const long = way.slice(1).reduce((sum, p, j) => sum + Math.hypot(p[0] - way[j][0], p[1] - way[j][1]), 0);
    const v = s2(lin(0.12 * n, 0.64 + 0.12 * n, u));
    ctx.globalAlpha = 0.85 * a * Math.min(1, v * 4);
    const dashes = [];
    for (let done = 0; done < long * v; done += 44) dashes.push(Math.min(22, long * v - done), 22);
    if (!dashes.length) continue;
    ctx.setLineDash([...dashes, 0, long * 2]);
    ctx.beginPath();
    way.forEach((p, j) => (j ? ctx.lineTo(...p) : ctx.moveTo(...p)));
    ctx.stroke();
  }
  ctx.restore();
}
/** The end of the stairs from the side: a shoe that looks for a step, the line that passes under it, the step */
function lastStep(ctx, cam, t, m, found) {
  const head = mix(-120, W + 260, s2(lin(m.machine + 0.02, m.found + 0.02, t)));
  missingStep(ctx, cam, lin(m.missing + 0.45, m.step + 0.35, t), 0.6 + 0.4 * Math.sin(t * 3.4) ** 2, head);
  if (head > 0) { // gold only stands where the line has been
    ctx.save();
    ctx.beginPath();
    ctx.rect(-90, -90, head - 40, H + 180);
    ctx.clip();
    slab(ctx, cam, STEP.count, { stone: 'dark', gold: 1 });
    ctx.restore();
  }
  const surface = -STEP.high; // the golden step lies this much below the old one, relative to it
  const feel = s2(lin(m.missing - 0.5, m.missing + 0.2, t));
  const lands = lin(m.it - 0.1, m.it + 0.3, t);
  const set = lands * lands * (3 - 2 * lands);
  const hunt = feel * (1 - s2(lin(m.found, m.it - 0.1, t)));
  const toe = [mix(mix(0.12, 0.66, feel) + hunt * 0.13 * Math.sin(t * 3.1), 0.62, set), mix(mix(0, surface + 0.2, feel) + hunt * 0.075 * Math.sin(t * 4.3 + 1), surface, set)];
  const tip = mix(feel * (0.2 + 0.24 * Math.sin(t * 3.7)), 0, set);
  const drop = t - m.missing - 0.25; // a crumb breaks off the edge, and nothing ever answers
  for (let i = 0; i < 5; i++) {
    const v = drop - 0.05 * i;
    if (v < 0 || v > 1.1) continue;
    const [sx, sy, sk] = cam.put([-STEP.wide - 0.05, -STEP.high * 8 - STEP.thick * 0.4 * (i % 2) - 3.4 * v * v, STEP.deep * 8 + 0.04 + 0.1 * i + 0.22 * v]);
    form(ctx, circlePts(sx, sy, sk * (0.045 - 0.006 * i), 7), mixHex('#8fa6dd', '#141a45', Math.round(clamp(v * 1.1) * 16) / 16), sh(sx - 0.05 * sk, sy - 0.05 * sk, sx, sy, '#cfe0ff', 0.6 * (1 - clamp(v))));
  }
  const ends = [STEP.deep * 8 - 3.2, STEP.deep * 8 + 3.6].map((z) => cam.put([-STEP.wide, -STEP.high * 9 + 0.0, z]).slice(0, 2));
  if (found > 0) { // the light of the find on everything above it
    const [gx, gy, gk] = cam.put([-STEP.wide, -STEP.high * 9, STEP.deep * 8.5]);
    halo(ctx, gx, gy, gk * 1.5, GOLD.base, 0.6 * found, { flat: 0.6 });
  }
  seeker(ctx, cam, t, m, { toe, tip, gold: found });
  const run = lin(m.machine + 0.02, m.found + 0.02, t);
  const gone = s2(lin(m.found + 0.1, m.found + 0.5, t));
  if (run > 0 && gone < 1) {
    const y = ends[0][1];
    const [from, to] = [mix(-120, W + 260, s2(run) - 0.3), mix(-120, W + 260, s2(run))];
    lit(ctx, [from, y], [to, y], { reach: 110, strength: 0.6 * (1 - gone) });
    line(ctx, [[from, y], [to, y]], { t, w: 5, a: 1 - gone });
  }
}

/** Rows 4.10 to 4.13 */
export function ride(ctx, t, s) {
  const m = when(s);
  const blends = [['noon', 'fog', m.then + 0.12, m.then + 0.62], ['fog', 'morning', m.november + 0.9, m.proof + 0.45]];
  let mood = 'noon';
  let blended = false;
  for (const [a, b, from, to] of blends) {
    if (t >= to) mood = b;
    else if (t > from) {
      room(ctx, t, m, a);
      const u = s2(lin(from, to, t));
      const picture = sheet(3, (c) => room(c, t, m, b));
      ctx.save();
      ctx.globalAlpha *= u;
      ctx.drawImage(picture, 0, 0);
      ctx.restore();
      blended = true;
    }
  }
  if (!blended) room(ctx, t, m, mood);
  veil(ctx, s2(lin(m.then - 0.05, m.then + 0.6, t)) * (1 - s2(lin(m.november + 0.8, m.proof + 0.3, t))));
}
export const rideFast = (s) => { const m = when(s); return [[m.even, m.million + 0.3], [m.then - 0.25, m.friday + 0.2], [m.november + 0.86, m.proof + 0.6], [m.down, m.down + 1.5]]; };
