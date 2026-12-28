// Place two, rows 4.18 to 4.20. An elephant comes down the stairs, step by step and over the golden one too, and nothing breaks: LEAN has checked every step.
// We come out into the noon sun: the pig is still whole, a pigeon sits down on it. Next to it stands Martin Bridson, and a microphone on a very long pole comes across the yard.
import { blob, clamp, form, glide, halo, limb, lin, memo, mix, mixHex, osc, personF, prng, rgba, s2, scaled, sh, type, W } from '../../../../bausatz/index.mjs';
import { GOLD, WHO } from './look.mjs';
import { ALL, arm, camera, H, shadowOn, way } from './s4a_parts.mjs';
import { pig, pigeon, pigShade } from './s4a_pig.mjs';
import { leftThere } from './s4a_stairs.mjs';
import { above, below, nearRim, passHem, pit, stairs, STEP, tread } from './s4a_yard.mjs';

export const when = (s) => {
  const w = (phrase, row) => s.T.G(phrase, 0, s.r(row) - 0.05);
  return { a: s.r('4.18'), lean: w('Lean', '4.18'), checked: w('checked', '4.18'), step: w('step', '4.18'), prize: s.r('4.19'), paid: w('paid', '4.19'), man: s.r('4.20'), institute: w('institute', '4.20'), ask: w('ask', '4.20'), leaves: w('leaves', '4.20'), e: s.r('4.21') };
};

// ── the elephant, from the front. Metres, feet at 0, 0, 3.3 m high ──
const HIDE = ['#5a6488', '#cfe2ff', '#1c2146'];
/** walk = phase of its steps, sway −1..1, gold 0..1 = light from the golden step under it */
export function elephant(c, t, { walk = 0, gold = 0 } = {}) {
  const [base, bright, dark] = HIDE;
  const warm = gold > 0.02 ? mixHex(dark, GOLD.base, Math.round(gold * 12) / 12) : null;
  const under = (y0, y1) => (warm ? [sh(0, y0, 0, y1, warm, 0.8)] : []);
  const roll = 0.05 * Math.sin(walk * Math.PI);
  const up = (side) => 0.42 * Math.max(0, Math.sin((walk + (side > 0 ? 0 : 1)) * Math.PI)) ** 0.8;
  // hind legs
  for (const side of [-1, 1]) form(c, limb([[side * 0.62, -1.4], [side * 0.66, -0.7], [side * 0.66, -0.14]], [0.36, 0.3, 0.3], 16), mixHex(base, dark, 0.6), ...under(0.1, -0.9));
  // the body
  c.save();
  c.rotate(roll);
  form(c, (q) => blob(q, [[-1.12, -0.95], [-1.28, -1.8], [-0.95, -2.72], [0, -3.08], [0.95, -2.72], [1.28, -1.8], [1.12, -0.95], [0, -0.74]]), mixHex(base, dark, 0.35), sh(0, -3.2, 0, -2.3, bright, 0.85), sh(-1.3, 0, -0.8, 0, bright, 0.35), sh(0, -0.7, 0, -1.7, dark, 0.8), ...under(-0.6, -1.7));
  c.restore();
  for (const side of [-1, 1]) { // front legs, thick as columns
    const lift = up(side);
    form(c, limb([[side * 0.58, -1.62], [side * 0.6, -0.86 - lift * 0.5], [side * 0.57, -0.15 - lift]], [0.42, 0.34, 0.36], 18), base, sh(side * 0.58 - 0.45, 0, side * 0.58 + 0.1, 0, bright, 0.45), sh(side * 0.58 + 0.5, 0, side * 0.58, 0, dark, 0.8), ...under(0.1, -1.1));
    for (const x of [-0.2, 0, 0.2]) form(c, (q) => q.ellipse(side * 0.57 + x, -0.05 - lift, 0.09, 0.07, 0, 0, 7), mixHex('#d9cdb4', GOLD.light, gold));
  }
  c.save();
  c.translate(0, -2.18);
  c.rotate(-roll * 1.6);
  for (const side of [-1, 1]) { // the ears fan slowly
    const fan = 1 + 0.09 * Math.sin(t * 3.1 + side);
    form(c, (q) => blob(q, [[side * 0.4, -0.62], [side * 1.0 * fan, -0.94], [side * 1.62 * fan, -0.6], [side * 1.66 * fan, 0.1], [side * 1.22 * fan, 0.62], [side * 0.74, 0.42], [side * 0.46, 0.2]]), mixHex(base, dark, side < 0 ? 0.1 : 0.4), sh(side * 1.4, -1.1, side * 0.9, -0.2, bright, side < 0 ? 0.75 : 0.45), sh(side * 0.4, 0, side * 0.95, 0, dark, 0.65), ...under(0.7, -0.1));
  }
  form(c, (q) => blob(q, [[-0.56, -0.5], [-0.34, -0.92], [0, -0.84], [0.34, -0.92], [0.56, -0.5], [0.5, 0.12], [0.26, 0.5], [-0.26, 0.5], [-0.5, 0.12]]), base, sh(-0.7, -0.9, 0.1, 0, bright, 0.75), sh(0.7, 0.5, 0, -0.1, dark, 0.7), ...under(0.7, 0));
  for (const side of [-1, 1]) { form(c, (q) => q.ellipse(side * 0.33, -0.16, 0.055, 0.045, 0, 0, 7), '#0e1030'); form(c, limb([[side * 0.28, 0.32], [side * 0.36, 0.72], [side * 0.26, 0.98]], [0.085, 0.07, 0.03], 10), '#efe4c8', sh(side * 0.5, 0, side * 0.2, 0, '#8a7a9c', 0.5)); }
  const swing = 0.2 * Math.sin(t * 2.4);
  form(c, limb([[0, 0.1], [0.02, 0.7], [swing * 0.6, 1.24], [swing * 1.5, 1.62], [swing * 1.5 + 0.2, 1.76]], [0.3, 0.24, 0.18, 0.13, 0.09], 16), base, sh(-0.4, 0, 0.06, 0, bright, 0.6), sh(0.4, 0, 0.05, 0, dark, 0.7), ...under(1.8, 0.8));
  c.strokeStyle = rgba(dark, 0.55);
  c.lineWidth = 0.02;
  for (let i = 0; i < 6; i++) { const y = 0.34 + i * 0.17; c.beginPath(); c.moveTo(-0.2 + i * 0.012, y); c.quadraticCurveTo(0, y + 0.07, 0.2 - i * 0.01, y); c.stroke(); }
  c.restore();
}

// ── row 4.18 ──
const PACE = 0.31; // seconds for each step
const onStep = (t, m) => (t - m.a + 0.1) / PACE - 1; // which step it stands on: −1 = at the rim
const lowCam = (t, m, lowest = -99, highest = 99) => {
  const [ex, ey, ez, ax, ay, az, f] = glide(t, [[m.a - 1, [-1.7, -4.5, 15.6, 0.3, -2.7, 5, 1060]], [m.a + 1.2, [-1.6, -4.52, 15.4, 0.3, -2.75, 5, 1080]], [m.step + 0.4, [-1.3, -4.5, 15.1, 0.3, -2.8, 5, 1100]], [m.prize + 0.1, [0.8, -2.6, 12.6, 0.9, -0.9, 0, 1120]], [m.prize + 0.62, [1.1, 1.1, 8.6, 1.3, 1.0, -1.7, 1240]], [m.paid + 0.1, [2.1, 0.95, 2.9, 2.0, 1.76, -1.7, 1270]], [m.man - 0.1, [2.12, 1.0, 2.75, 2.02, 1.78, -1.7, 1280]], [m.man + 0.66, [-0.21, 1.42, 2.75, -0.16, 1.2, -1.7, 1310]], [m.ask, [-0.2, 1.42, 2.62, -0.16, 1.2, -1.7, 1310]], [m.e + 0.5, [-0.26, 1.44, 2.45, -0.2, 1.22, -1.7, 1310]]]);
  return camera({ eye: [ex, clamp(ey, lowest, highest), ez], at: [ax, ay, az], f });
};
/** The stairs from their foot. walks = null: without the elephant, a still for the puzzle on the attic floor */
export function fromFoot(ctx, t, m, { cam = lowCam(t, m), animal = true, floorless = false } = {}) {
  const q = Math.max(-1.4, onStep(t, m));
  const past = clamp((q - 8.6) / 2.2); // over the last step and past us on the left
  const at = Math.min(q, 8.6);
  const low = Math.floor(at);
  const share = at - low;
  const height = (n) => (n < 0 ? 0 : -STEP.high * (Math.min(8, n) + 1));
  const place = [-0.5 - 6.8 * past ** 1.5, mix(height(low), height(low + 1), s2(lin(0.35, 0.95, share))), STEP.deep * (at + 0.5) + 0.9 * past]; // it goes past us on the left, not so near that it is gone from one picture to the next
  const layer = clamp(Math.floor(at + 0.55), -1, 8);
  const shade = animal && q < 2.2 ? 0.75 * s2(lin(-1.4, -0.7, q)) * (1 - s2(lin(0.4, 2.2, q))) : 0;
  const beast = (c) => {
    if (!animal || q < -1.35) return;
    cam.on(c, place, (d) => elephant(d, t, { walk: at, gold: s2(lin(3.5, 7.6, at)) }));
  };
  below(ctx, cam, t, { mood: 'noon', beam: 1 - 0.7 * shade, tone: '#0b0d2c', shade: shade * 0.5, up: (c) => { above(c, cam, t, { mood: 'noon', under: true }); prize(c, cam, t, { mood: 'against' }); if (layer < 0) beast(c); } });
  const hops = (i, n) => { // the vessels on a step jump when a foot comes down near them
    const v = t - (m.a - 0.1 + PACE * (i + 1.05)) - 0.02 * n;
    return !animal || v < 0 || v > 0.5 ? 0 : 0.42 * Math.sin((v / 0.5) * Math.PI) * (1 - 0.3 * n) + 0;
  };
  stairs(ctx, cam, t, {
    stone: 'dark', gold: 1,
    on: (c, i) => {
      leftThere(c, cam, i, { until: 9, side: -1, hop: hops, tilt: (j, n) => hops(j, n) * (n % 2 ? 0.7 : -0.6) });
      if (i === 8 && !floorless) { // light of the golden step on everything over it
        const [x, y, k] = cam.put([0, tread(8)[1], STEP.deep * 8.5]);
        halo(c, x, y, k * 2.6, GOLD.base, 0.34, { flat: 0.5 });
      }
      if (i === layer) beast(c);
    },
  });
  if (layer === 8 && animal && q > 7.6 && past < 1) beast(ctx);
  return { q };
}
const PIG = [1.5, 0, -1.7];
/** The pig at the rim, and what sits on it */
function prize(ctx, cam, t, { mood = 'noon', bird = null } = {}) {
  if (mood !== 'against') shadowOn(ctx, cam, PIG, 2.2, [-0.62, 0.16], pigShade('#1b1740'), 0.6);
  cam.on(ctx, PIG, (c) => { c.scale(1.5, 1.5); pig(c, { mood }); bird?.(c); });
}
function dove(c, t, m) {
  const land = lin(m.prize + 0.45, m.paid + 0.08, t);
  if (land <= 0) return;
  const e = 1 - (1 - land) ** 2;
  const spin = lin(m.man + 1.2, m.man + 3.0, t); // it turns round twice and sits down
  const turn = spin > 0 && spin < 1 ? Math.cos(spin * Math.PI * 4) : 1;
  const sit = s2(lin(m.man + 3.0, m.man + 3.6, t));
  c.save();
  c.translate(mix(1.7, 0.02, e), -1.5 - 1.3 * (1 - e) + 0.02 * Math.sin(land * 9));
  pigeon(c, t, { fly: 1 - s2(lin(0.8, 1, land)), beat: t * 34, turn: land < 1 ? -1 : -turn, sit, size: 0.95 });
  c.restore();
}
/** Bridson in front of the pig's tail, one hand flat on its back. lean 0..1 = he bends to the microphone */
const MAN = [-0.2, 0, -1.4];
function bridson(ctx, cam, t, lean) {
  const place = MAN;
  const [x, y, k] = cam.put(place);
  if (x < -500) return;
  const h = 1.86 * k;
  shadowOn(ctx, cam, place, 1.86, [-0.62, 0.16], (c) => form(c, (q) => blob(q, [[-150, 0], [-190, -500], [-150, -800], [0, -1000], [150, -800], [190, -500], [150, 0]]), '#1b1740'), 0.55);
  const back = cam.put([0.46, 1.8 + 0.012 * Math.sin(t * 3), -1.4]); // on the curve of its back, above the price
  scaled(ctx, x, y, h / 1000, (c) => {
    c.rotate(0.035 * lean); // no more, or the tail comes out behind him
    personF(c, 0, 0, 1000, { ...WHO.bridson, t, arms: 'none', turn: 0.35 + 0.4 * lean, nod: 0.12 + 0.12 * osc(t, 1, 3, 1.6) + 0.35 * lean, l: 0.25, r: 1, shade: 0.7 });
    const rest = [(back[0] - x) / (h / 1000), (back[1] - y) / (h / 1000)];
    arm(c, WHO.bridson.look, [-98, -768], [-146 + 20 * lean, -452], { bend: 1, rim: -1, lit: 0.12, turn: Math.PI / 2 });
    arm(c, WHO.bridson.look, [98, -768], rest, { bend: 1, rim: 1, lit: 1, turn: -0.3, thumb: -1 });
  });
}
/** The pole of the microphone as points on the screen, from somewhere on the right to its tip in front of his mouth */
export function pole(t, m, cam = lowCam(t, m), n = 40) {
  const u = s2(lin(m.institute + 0.7, m.ask + 0.12, t));
  const [hx, hy] = cam.put([MAN[0] + 0.04, 1.5, MAN[2]]);
  const tip = [mix(W + 420, hx + 236, u), hy + 74 + 14 * Math.sin(t * 2.4)]; // under his arm, so the hand on the pig stays in sight
  const start = [tip[0] + 2500, tip[1] - 160];
  const bounce = 1 + 0.12 * Math.sin(t * 5.2) * (1 - 0.6 * u);
  return Array.from({ length: n + 1 }, (_, i) => { const v = i / n; return [mix(start[0], tip[0], v), mix(start[1], tip[1], v) + 560 * Math.sin(Math.PI * v) ** 0.8 * bounce]; });
}
function boom(ctx, points) {
  form(ctx, limb(points.filter((_, i) => i % 4 === 0), points.filter((_, i) => i % 4 === 0).map((_, i) => 15 - i * 0.75), 10), '#262a4a', sh(0, points[20][1] - 60, 0, points[20][1] + 60, '#aebbe6', 0.6));
  const [x, y] = points.at(-1);
  const [px, py] = points.at(-3);
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(Math.atan2(y - py, x - px));
  const fur = memo('4a fur', () => { const r = prng(3); return Array.from({ length: 74 }, () => [r(), r(), r()]); });
  form(ctx, (c) => blob(c, [[-18, -24], [60, -44], [128, -34], [148, 0], [128, 34], [60, 44], [-18, 24]]), '#8d93ac', sh(60, -60, 60, 30, '#f2f5ff', 0.8), sh(60, 60, 60, -10, '#3a4066', 0.7));
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  for (const [a, b, c] of fur) { const [u, v] = [a * 150 - 10, (b - 0.5) * 78 * Math.sqrt(Math.max(0, 1 - ((a - 0.45) / 0.6) ** 2))]; ctx.strokeStyle = v < 0 ? '#dfe5f7' : '#646b8c'; ctx.beginPath(); ctx.moveTo(u, v); ctx.lineTo(u - 12 - 8 * c, v + Math.sign(v) * (4 + 6 * c)); ctx.stroke(); }
  ctx.restore();
}
const UNDER = -0.6; // so close to the ground the light begins to change on the way up, from nearer the yard would be a flat line
const surfaces = new WeakMap();
/** When the camera is just under the ground on its way out of the opening */
function surface(m) {
  if (!surfaces.has(m)) { let t = m.prize; while (t < m.prize + 1 && lowCam(t, m).eye[1] < UNDER) t += 0.005; surfaces.set(m, t); }
  return surfaces.get(m);
}
/** Rows 4.18, 4.19 and 4.20 */
export function prizeRide(ctx, t, s, { still = false } = {}) {
  const m = when(s);
  const through = surface(m) + 0.05;
  if (t < through) {
    fromFoot(ctx, t, m, { cam: lowCam(t, m, -99, UNDER), animal: !still });
    const a = [s2(lin(m.lean - 0.02, m.lean + 0.25, t)), s2(lin(m.checked - 0.02, m.checked + 0.25, t))].map((v) => v * (1 - s2(lin(m.prize - 0.1, m.prize + 0.15, t))));
    if (!still && a[0] > 0) { // on the dark cloth next to the stairs, so no edge of a step runs through it
      type(ctx, 'LEAN', 1836, 560, { size: 168, align: 'right', color: '#f7eedb', a: a[0] });
      type(ctx, 'EVERY STEP', 1836, 654, { size: 78, align: 'right', color: '#ffe79a', a: a[1] });
      type(ctx, 'CHECKED', 1836, 736, { size: 78, align: 'right', color: '#ffe79a', a: a[1] });
    }
  } else inTheSun(ctx, lowCam(t, m, 0.2), t, m);
  passHem(ctx, t, lin(through - 0.32, through + 0.32, t), { mood: 'noon', up: 1 }); // the hem of the yard runs over the lens, behind it one room is exchanged for the other
}
function inTheSun(ctx, cam, t, m) {
  above(ctx, cam, t, { mood: 'noon' });
  pit(ctx, cam, t, { mood: 'noon' });
  if (cam.eye[2] > 6) stairs(ctx, cam, t, { stone: 'day' });
  const lean = s2(lin(m.leaves - 0.35, m.leaves + 0.25, t));
  prize(ctx, cam, t, { mood: 'noon', bird: (c) => dove(c, t, m) });
  bridson(ctx, cam, t, lean);
  nearRim(ctx, cam, t, { mood: 'noon' });
  const name = s2(lin(m.man + 0.34, m.man + 0.6, t)); // when he stands to the right of it
  const job = s2(lin(m.institute - 0.65, m.institute - 0.3, t));
  if (name > 0) form(ctx, ALL, null, sh(0, H + 80, 0, 690, '#17153c', 0.75 * name));
  if (t > m.institute + 0.6 && t < m.e - 0.35) boom(ctx, pole(t, m, cam)); // after that the way into 4.21 draws it
  if (name > 0) {
    type(ctx, 'MARTIN BRIDSON', 92, 806, { size: 104, color: '#fff6e2', a: name });
    type(ctx, 'RUNS THE PRIZE INSTITUTE', 96, 870, { size: 44, font: 'sans', weight: 600, sp: 3, color: '#ffe0a8', a: job });
  }
}
/** Into 4.21: the long pole springs, stretches, and is the golden line. Everything else is closed off along it. quiet(ctx, t, s) draws the next picture without its line, level = height of that line */
export const springs = (quiet, level, golden) => way(0.35, 1.0, (ctx, u, { before, after, t, s, next }) => {
  if (u >= 1) return after(ctx);
  const m = when(s);
  const N = 160;
  const now = pole(t, m, undefined, N);
  const v = s2(lin(0, 0.75, u));
  const ring = Math.exp(-3.4 * u) * Math.sin(u * 21) * 130 * s2(u * 4);
  const line = Array.from({ length: N + 1 }, (_, i) => { const x = mix(now[i][0], W + 120 - (i / N) * (W + 240), v); return [x, mix(now[i][1], level(x, t, next), v) + ring * Math.sin((Math.PI * i) / N) * (1 - s2(lin(0.85, 1, u)))]; });
  const gap = (1 - s2(lin(0.05, 0.7, u))) * 1300;
  quiet(ctx, t, next);
  if (gap > 1) {
    ctx.save();
    ctx.beginPath();
    const wide = [[W + 200, line[0][1]], ...line, [-200, line[N][1]]];
    wide.forEach(([x, y], i) => ctx[i ? 'lineTo' : 'moveTo'](x, y - gap));
    wide.toReversed().forEach(([x, y]) => ctx.lineTo(x, y + gap));
    ctx.closePath();
    ctx.clip();
    before(ctx);
    ctx.restore();
  }
  const wood = 1 - lin(0.3, 0.6, u);
  if (wood > 0) { ctx.save(); ctx.globalAlpha *= wood; boom(ctx, line.filter((_, i) => i % 4 === 0)); ctx.restore(); }
  ctx.save();
  ctx.globalAlpha *= lin(0.12, 0.45, u);
  golden(ctx, line, t, lin(0.1, 0.7, u));
  ctx.restore();
  return null;
});
