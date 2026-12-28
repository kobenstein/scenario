// Place two, rows 4.08 and 4.09: a chalk line with numbers runs across the yard, marbles stay where they like: 2, 3, 5, 7, 11, 13, 17. Riemann kneels at the edge, takes the yard by its hem and lifts it like a blanket.
// Golden waves run underneath, and every marble lies exactly over the spot where all of them dip at once. Then the hem slips out of his hands and falls shut.
import { blob, circlePts, clamp, form, freeze, glide, halo, lin, memo, mix, mixHex, orb, osc, personS, rgba, s2, scaled, sh, type, W } from '../../../../bausatz/index.mjs';
import { crowd, GOLD, WHO } from './look.mjs';
import { arm, camera, chalked, H, kneel, laid, shadowOn, sheet, way } from './s4a_parts.mjs';
import { chalkFigure, chalkLine, figureWide } from './s4a_numbers.mjs';
import { above, marble, MOODS, PRIMES, waves } from './s4a_yard.mjs';

const P = (n, d = 0) => [-1.9 + 0.3 * (n - 2) + 0.47 * d, 0, 0.5 - 0.16 * (n - 2) + 0.88 * d]; // a place on the line of numbers, d metres in front of it
export function when(s) {
  const w = (phrase) => s.T.G(phrase, 0, s.a - 0.5);
  return { a: s.a, scattered: w('scattered'), random: w('random'), year: w('eighteen'), man: w('Riemann'), guessed: w('guessed'), hidden: w('hidden'), order: w('order'), slip: s.r('4.09'), prove: w('prove'), e: s.r('4.10') };
}
const viewAt = (t, m) => {
  const [ex, ey, ez, ax, ay] = glide(t, [[m.a - 0.8, [-1.15, 0.72, 2.75, -0.8, 0.26]], [m.random + 0.6, [-0.75, 0.74, 2.75, -0.35, 0.26]], [m.man - 0.5, [0.3, 0.86, 3.0, 0.6, 0.1]], [m.guessed + 0.6, [0.36, 0.95, 3.4, 0.6, -0.3]], [m.slip, [0.34, 0.93, 3.3, 0.6, -0.31]]]);
  return camera({ eye: [ex, ey, ez], at: [ax, ay, -0.6], f: 1120 });
};
const HANDS = 14.6; // up to this number he has it in his hands

/** The edge of the opening on the screen, from the left end to his hands. up 0..1 = how far it is lifted. Where it lies on the ground he already has it in his hands */
const LIES = (v) => mix(1.9, 0.62, s2(v)); // metres in front of the line, v 0 = left end, 1 = his hands
function hemLine(cam, t, up) {
  const n = 40;
  return Array.from({ length: n + 1 }, (_, i) => {
    const at = mix(-0.6, HANDS, i / n);
    const share = s2(clamp(up * 1.7 - 0.7 * (1 - i / n)));
    const near = cam.put(P(at, mix(LIES(i / n), 0.36, share) + 0.05 * Math.sin(at * 1.7 + t) * share));
    const lift = Math.sin(Math.PI * clamp((i / n - 0.55) / 0.9)) * 46 * share; // it hangs through between the left end and his hands
    return [near[0], near[1] - lift + 14 * Math.sin(at * 2.3) * share, near[2], share];
  });
}
/** The other edge of the opening: it starts where the hem lay and runs out of the picture below */
const mouth = (hem, up) => {
  const wide = opened(up);
  const last = hem.at(-1);
  const full = s2(lin(0.15, 0.36, up));
  const q = clamp(wide / 300);
  return [...hem.map(([x, y], i) => [x, Math.min(H + 150, y + wide * mix(0.12 + 0.6 * Math.sin((Math.PI * i) / (hem.length - 1)), 1, full))]), [last[0] + 60 * q, Math.min(H + 120, last[1] + wide)], [last[0] + 34 * q, last[1] + 0.16 * wide]];
};
const opened = (up) => s2(clamp(up * 2.6)) * (H + 160);
function underneath(ctx, cam, t, m, hem, up) {
  const outline = [...hem.map(([x, y]) => [x, y]), ...mouth(hem, up).toReversed()];
  ctx.save();
  ctx.beginPath();
  outline.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
  ctx.clip();
  form(ctx, outline, '#0c0e2c', sh(0, 420, 0, 900, '#060716', 0.8));
  const glow = s2(lin(m.hidden - 0.75, m.hidden + 0.2, t));
  const place = (x, h) => cam.put([P(x)[0], -1.62 + 1.12 * h, P(x)[2]]);
  halo(ctx, 760, 760, 900, GOLD.deep, 0.5 * glow, { flat: 0.5 });
  // where they all dip: a shaft of light up to the marble
  for (const [i, p] of PRIMES.entries()) {
    const v = s2(lin(m.order - 0.25 + 0.07 * i, m.order + 0.15 + 0.07 * i, t));
    if (v <= 0) continue;
    const [x, y, k] = place(p, 0.03);
    const top = cam.put(P(p))[1];
    const y1 = mix(y, top, v);
    form(ctx, [[x - 0.035 * k, y], [x + 0.035 * k, y], [x + 0.05 * k, y1], [x - 0.05 * k, y1]], null, sh(0, y + 10, 0, y1 - 60, GOLD.light, 0.62));
    halo(ctx, x, y, 0.3 * k, GOLD.base, 0.75 * v, { flat: 0.6 });
  }
  waves(ctx, place, t * 1.5, { from: -0.5, to: 18.5, count: 5, a: (n) => glow * (n === 0 ? 1 : 0.86 - 0.1 * n), wide: 0.055, body: 0.5 });
  ctx.restore();
}
/** The turned over edge itself, a thick soft roll */
function roll(ctx, hem, t, up, mood) {
  if (up <= 0) return;
  const { ground: [deep, dark, base, lit] } = MOODS[mood];
  const upper = hem.map(([x, y, k, share]) => [x, y - 0.13 * k * Math.min(1, share * 2) - 2]);
  const lower = hem.map(([x, y, k, share], i) => [x, y + (0.1 + 0.035 * Math.sin(i * 0.9)) * k * Math.min(1, share * 2) + 2]);
  const outline = [...upper, ...lower.toReversed()];
  form(ctx, outline, mixHex(base, dark, 0.35), sh(0, 380, 0, 640, dark, 0.75), sh(1500, 300, 700, 560, lit, 0.5));
  form(ctx, [...upper.map(([x, y]) => [x, y - 1]), ...upper.map(([x, y], i) => [x, y + 0.03 * hem[i][2]]).toReversed()], mixHex(lit, base, 0.25));
  for (let i = 3; i < hem.length - 1; i += 4) form(ctx, [upper[i], [lower[i][0] + 26, lower[i][1]], [lower[i][0] - 8, lower[i][1]]], rgba(deep, 0.4));
  const [x, y] = hem.at(-1);
  const far = Math.min(H + 130 - y, opened(up)) / (H + 130 - y); // the fold that runs down past his knees grows with the opening
  const down = (v) => y + (H + 130 - y) * v * far;
  form(ctx, (c) => blob(c, [[x - 10, y - 40 * far], [x + 40 * far, y - 20 * far], [x + 74 * far, down(0.2)], [x + 40 * far, down(0.5)], [x + 84 * far, down(1)], [x + 20 * far, down(1)], [x - 2, down(0.5)], [x + 24 * far, down(0.2)], [x - 24, y + 24 * far]]), mixHex(base, dark, 0.45), sh(x + 90, 0, x + 6, 0, lit, 0.6), sh(x - 20, 0, x + 40, 0, deep, 0.7));
}
/** The path of marble i: out of the bag, along the line, and it stays where it likes */
const START = (i, m) => m.a - 0.55 + [5, 1, 4, 0, 3, 6, 2][i] * 0.13;
function rolling(i, t, m) {
  const p = PRIMES[i];
  const start = START(i, m);
  const v = lin(start, start + 0.65 + 0.045 * p, t);
  const eased = 1 - (1 - v) ** 2.4;
  return { n: mix(0.7, p, eased), d: (1 - eased) * (0.35 * Math.sin(i * 2.1 + v * 5)) + 0.02, turn: -eased * p * 1.9, drop: s2(lin(start - 0.32, start, t)) };
}
function numberLine(ctx, cam, t, m) {
  const { ground: [deep] } = MOODS.morning;
  chalkLine(ctx, Array.from({ length: 24 }, (_, i) => { const [x, y, k] = cam.put(P(mix(-1.4, 24, i / 23))); return [x, y, k]; }), 0.035, { a: 0.95, seed: 5 });
  for (let n = 0; n <= 22; n++) { // a tick for every number
    if (PRIMES.includes(n)) continue; // a tick under a marble would look like the tip of a balloon
    const [a, b] = [cam.put(P(n, -0.1)), cam.put(P(n, 0.06))];
    chalkLine(ctx, [a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, a[2]], b].map(([x, y, k]) => [x, y, k]), 0.03, { a: 0.85, seed: n });
  }
  for (const [i, p] of PRIMES.entries()) { // its number, behind it on the ground
    const shown = s2(lin(START(i, m) + 0.55 + 0.045 * p, START(i, m) + 1.0 + 0.045 * p, t));
    if (shown <= 0) continue;
    const text = String(p);
    const [bx, line, k] = cam.put(P(p));
    const by = line - 0.235 * k; // so far behind the line that the marble does not cover it
    const size = Math.max(58, 0.29 * k);
    const wide = figureWide(text);
    chalkFigure(ctx, ([u, v]) => [bx + (u - wide / 2) * size + (1 - v) * 0.12 * size, by - (1 - v) * size * 0.86, size], text, { to: shown * 0.999, wide: 0.15, a: 1 });
  }
  const sway = [-0.95, 0.1];
  const lit = s2(lin(m.order - 0.1, m.order + 0.4, t));
  const lying = PRIMES.map((p, i) => ({ i, ...rolling(i, t, m) })).filter(({ drop }) => drop >= 1);
  for (const { n, d } of lying) shadowOn(ctx, cam, P(n, d), 0.22, sway.map((v) => v * 2), (c) => form(c, (q) => q.ellipse(0, -500, 480, 500, 0, 0, 7), deep), 0.6); // all shadows first, none of them lies on a marble
  for (const { i, n, d, turn } of lying) {
    const [x, y, k] = cam.put(P(n, d));
    const r = 0.115 * k;
    marble(ctx, x, y + r * 0.2, r, { kind: i, roll: turn, light: 1, gold: lit });
    if (lit > 0) halo(ctx, x, y - r * 0.6, r * 2.1, GOLD.light, 0.45 * lit * (1 + 0.15 * osc(t, 1, i, 0.8)));
  }
}
/** The child with the bag, at the left edge and close to us */
function pourer(ctx, cam, t, m) {
  const gone = s2(lin(m.random + 0.3, m.random + 1.5, t));
  if (gone >= 1) return;
  const [x, y, k] = cam.put([-2.32 - 1.9 * gone, 0, 0.8]);
  const { hair } = crowd(9);
  const look = memo('4a pourer', () => ({ ...crowd(9).look, coat: ['#2a8a86', '#c5fff0', '#0c3a45'] }));
  const tilt = 2.0 - 0.5 * s2(lin(m.random - 0.1, m.random + 0.5, t)) + 0.05 * Math.sin(t * 9);
  scaled(ctx, x, y, (1.42 * k) / 1000, (c) => {
    personS(c, 0, 0, 1000, { look, hair, t, arms: 'none', bow: 0.2, nod: -0.5, l: 0.2, r: 1, ph: gone * -2.2, amp: gone > 0 && gone < 1 ? 1 : 0 });
    const bag = [310, -560];
    arm(c, look, [20, -740], [bag[0] - 20, bag[1] - 46], { far: true, bend: 1, rim: 1, lit: 0.9 });
    c.save();
    c.translate(...bag);
    c.rotate(tilt);
    form(c, (q) => blob(q, [[-26, -78, 1], [26, -78, 1], [34, -50], [92, 30], [70, 110], [0, 132], [-70, 110], [-92, 30], [-34, -50]]), '#6f5a9c', sh(-100, -40, 30, 40, '#e6d3ff', 0.7), sh(90, 120, -10, 20, '#2a1c55', 0.8));
    form(c, [[-38, -60], [38, -60], [38, -48], [-38, -48]], '#e8d9b8');
    c.restore();
    arm(c, look, [-6, -742], [bag[0] + 6, bag[1] - 88], { bend: 1, rim: 1, lit: 0.9 });
  });
  const mouth = [x + (0.31 * 1.42 + 0.12) * k, y - (0.56 * 1.42 - 0.03) * k];
  for (let i = 0; i < 7; i++) { // out of the bag onto the ground
    const { drop, turn } = rolling(i, t, m);
    if (drop <= 0 || drop >= 1) continue;
    const [gx, gy, gk] = cam.put(P(0.7, 0.02 + 0.35 * Math.sin(i * 2.1)));
    marble(ctx, mix(mouth[0], gx, drop), mix(mouth[1], gy, drop ** 2), 0.115 * mix(k, gk, drop), { kind: i, roll: turn + drop * 4 });
  }
}
function riemann(ctx, cam, t, m, hem, up) {
  const [x, y, k] = cam.put([2.62, 0, -0.35]);
  const h = 1.95 * k;
  const back = lin(m.slip + 0.05, m.slip + 0.5, t);
  const hand = hem.at(-1);
  const to = (px, py) => [-(px - x) / (h / 1000), (py - y) / (h / 1000)];
  shadowOn(ctx, cam, [2.62, 0, -0.35], 1.5, [-1.5, 0.2], (c) => form(c, (q) => blob(q, [[-260, 0], [-200, -560], [-60, -1000], [120, -980], [220, -500], [200, 0]]), '#1f1b46'), 0.5);
  const pull = 0.3 * (1 - up);
  const grip = [to(hand[0] + 4, hand[1] - 16), to(hand[0] + 44, hand[1] + 26 * Math.min(1, up * 3))];
  const reach = s2(lin(m.man - 0.35, m.man + 0.1, t));
  const rest = [[150, -240], [190, -210]];
  const hands = grip.map((p, i) => p.map((v, j) => mix(rest[i][j], v, reach)));
  if (back > 0) hands.forEach((p) => { p[1] -= 230 * s2(back * 1.6); p[0] -= 40 * s2(back); }); // it slips away, his hands fly up empty
  kneel(ctx, x, y, h, { ...WHO.riemann, flip: true, bow: 0.3 + pull - 0.34 * s2(back), t, nod: -0.55 + 0.3 * up, hands, rim: -1, lit: 1, shade: 0.5 });
}
/** Row 4.08 and 4.09 */
export function marbles(ctx, t, s, { cam = viewAt(t, when(s)), ground = null, here = 1, slide = here } = {}) {
  const m = when(s);
  const lifted = s2(lin(m.guessed - 0.85, m.guessed + 0.35, t));
  const falls = lin(m.slip + 0.28, m.slip + 0.72, t);
  const up = lifted * (1 - falls ** 2) + 0.03 * Math.sin(t * 2.6) * lifted * (1 - falls);
  above(ctx, cam, t, { mood: 'morning', bare: true });
  if (ground) { // on the way down from 4.07 there is no more to be seen than the ground and what rolls on it
    ground(ctx);
    if (here > 0) numberLine(ctx, cam, t, m);
    if (slide > 0 && here > 0) for (const [side, draw] of [[1, () => riemann(ctx, cam, t, m, hemLine(cam, t, 0), 0)], [-1, () => pourer(ctx, cam, t, m)]]) { ctx.save(); ctx.translate(side * 900 * (1 - slide), 0); draw(); ctx.restore(); }
    return;
  }
  const hem = hemLine(cam, t, Math.max(0, up));
  if (up > 0.01) {
    underneath(ctx, cam, t, m, hem, up);
    roll(ctx, hem, t, up, 'morning');
  }
  numberLine(ctx, cam, t, m);
  riemann(ctx, cam, t, m, hem, up);
  pourer(ctx, cam, t, m);
  // his name in chalk on the ground in front of his knees
  for (const [i, text] of ['BERNHARD', 'RIEMANN', '1859'].entries()) {
    const a = s2(lin(m.man - 0.02 + 0.09 * i, m.man + 0.3 + 0.09 * i, t));
    if (a <= 0) continue;
    ctx.save();
    ctx.globalAlpha *= a;
    ctx.drawImage(chalked(`name ${text}`, 620, 130, (c) => type(c, text, 610, 104, { size: 108, align: 'right' }), { density: 1.5, worn: 0.15 }), 1258, 516 + 98 * i, 620, 130);
    ctx.restore();
  }
  shut(ctx, t, m);
}
/** Row 4.09: the blanket comes down over us. What stays is a slit of morning at the bottom, and the last glow of the waves */
function shut(ctx, t, m) {
  const down = lin(m.slip + 0.36, m.slip + 0.74, t);
  if (down <= 0) return;
  const bounce = down >= 1 ? 26 * Math.exp(-6 * (t - m.slip - 0.74)) * Math.abs(Math.cos(14 * (t - m.slip - 0.74))) : 0;
  const edge = mix(-160, 948, down ** 1.6) - bounce;
  const low = Array.from({ length: 41 }, (_, i) => [-60 + i * 51, edge + 12 * Math.sin(i * 0.7 + 1) + 8 * Math.sin(i * 1.9)]);
  form(ctx, [[-90, -200], ...low, [W + 90, -200]], '#141a46', sh(0, edge + 20, 0, edge - 430, '#5a5a9a', 0.75), sh(0, -100, 0, 500, '#070818', 0.7));
  for (let i = 0; i < 12; i++) { // heavy folds
    const x = 60 + i * 168 + 30 * Math.sin(i * 2.2);
    form(ctx, (c) => blob(c, [[x, edge - 900], [x + 40, edge - 420], [x + 22, edge - 6], [x - 30, edge - 6], [x - 26, edge - 420]]), null, sh(x - 40, 0, x + 40, 0, '#070818', 0.55));
  }
  form(ctx, [...low, [W + 90, 1200], [-90, 1200]], null, sh(0, edge + 150, 0, edge, '#0a0b22', 0.3 * s2(lin(0, 0.8, down))));
  // the waves go on glowing in the dark, wide and slow
  const after = s2(lin(m.slip + 0.7, m.slip + 1.05, t));
  if (after > 0) waves(ctx, (x, h) => [mix(-60, W + 60, (x - 1) / 17), 770 - 260 * h, 110], t * 1.5, { from: 1, to: 18, count: 4, a: (n) => after * (0.5 - 0.1 * n), wide: 0.05, body: 0.5 });
  halo(ctx, 960, 700, 800, GOLD.deep, 0.3 * after, { flat: 0.4 });
  form(ctx, [...low.map(([x, y]) => [x, y - 3]), ...low.map(([x, y]) => [x, y + 7]).toReversed()], '#ffc998');
  if (after > 0) halo(ctx, 960, edge + 6, 1100, '#ffc998', 0.4 * after, { flat: 0.12 });
}
/** A marble that fills the picture because it rolls past in front of the lens: thick glass, two twisted bands in it, small bubbles, a window in its shine */
function nearMarble(ctx, x, y, r, roll) {
  const [base, lit, dark] = ['#2f6fc4', '#bfe6ff', '#12245e'];
  const ball = circlePts(x, y, r, 120);
  form(ctx, ball, base, sh(x + r, y + r * 0.7, x - r * 0.2, y - r * 0.2, lit, 0.5), sh(x - r, y - r * 0.3, x + r * 0.1, y, dark, 0.85));
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, 6.2832);
  ctx.clip();
  for (const [phase, tone, alpha] of [[0, '#e9dcff', 0.75], [2.1, '#8fd8f4', 0.9], [4.2, '#1b3f8c', 0.9]]) {
    const front = Math.cos(roll + phase);
    if (front < -0.35) continue;
    const c = Math.sin(roll + phase) * r * 0.92;
    const w = (0.1 + 0.16 * Math.max(0, front)) * r;
    form(ctx, (q) => blob(q, [[x + c * 0.2 - w * 0.2, y - r * 1.02], [x + c * 0.8 + w, y - r * 0.4], [x + c + w * 0.7, y + r * 0.25], [x + c * 0.3 + w * 0.2, y + r * 1.02], [x + c * 0.7 - w, y + r * 0.35], [x + c * 0.75 - w * 0.8, y - r * 0.3]]), rgba(tone, alpha), sh(x + c - w * 1.6, y, x + c + w, y, base, 0.8));
  }
  for (let i = 0; i < 9; i++) { // bubbles
    const a = roll + i * 1.7;
    if (Math.cos(a) < 0.1) continue;
    const [bx, by, br] = [x + Math.sin(a) * r * 0.75, y + r * (((i * 0.37) % 1) * 1.4 - 0.7), r * (0.012 + 0.014 * ((i * 0.61) % 1))];
    form(ctx, circlePts(bx, by, br, 20), rgba(lit, 0.6), orb(bx - br * 0.3, by - br * 0.3, br, '#ffffff', 0.9));
  }
  form(ctx, ball, null, orb(x + r * 0.5, y + r * 0.62, r * 0.75, '#ffd9b0', 0.6), sh(x - r * 1.02, y, x - r * 0.62, y, '#0a1440', 0.8));
  ctx.restore();
  form(ctx, (q) => blob(q, [[x + r * 0.18, y - r * 0.72], [x + r * 0.44, y - r * 0.68], [x + r * 0.62, y - r * 0.46], [x + r * 0.54, y - r * 0.38], [x + r * 0.36, y - r * 0.52], [x + r * 0.16, y - r * 0.6]]), rgba('#ffffff', 0.92));
}
/** From 4.07: we come down from above and tilt up. The yard with its rings of children is the ground under us, it wears off, and a line with marbles is left */
export const comeDown = way(0.35, 1.0, (ctx, u, { before, after, t, next }) => {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const low = viewAt(t, when(next));
  const v = s2(u);
  const [wide, mx, mz] = [15.7, 0.6, -2.2]; // the piece of yard that 4.07 shows, and where it lies here
  const [f, tall] = [1120, (1120 * 15.7) / W];
  const path = (a, b) => mix(a, b, v);
  const eye = [path(mx, low.eye[0]), Math.exp(path(Math.log(tall), Math.log(low.eye[1]))), path(mz + 0.02, low.eye[2])];
  const z = path(mz, low.look[2]);
  const turn = v * ((low.look[0] - low.eye[0]) / (low.look[2] - low.eye[2])); // it turns aside bit by bit, straight down that would be a jerk
  const cam = camera({ eye, at: [eye[0] + turn * (z - eye[2]), path(0, low.look[1]), z], f });
  // a marble rolls past close to the lens. In front of it lies the yard with the children, behind it the empty yard with the line: the two never show through each other
  const r = 800;
  const x = mix(-r - 60, W + r + 60, lin(0.2, 0.86, u));
  const part = (from, to, draw) => { if (to <= from) return; ctx.save(); ctx.beginPath(); ctx.rect(from, -90, to - from, H + 180); ctx.clip(); draw(); ctx.restore(); };
  part(Math.max(-90, x), W + 90, () => marbles(ctx, t, next, { cam, here: 0, ground: (c) => {
    const yard = freeze(sheet(0, before)); // it is drawn in 952 pieces, unfrozen each of them copies the whole picture (8 GB)
    const still = 1 - s2(lin(0, 0.3, u)); // at first it also covers what lies beside the piece we saw
    if (still > 0) { c.save(); c.globalAlpha *= still; c.drawImage(yard, 0, 0); c.restore(); }
    laid(c, cam, yard, [mx - wide / 2, 0, mz - (wide * H) / W / 2], [wide, 0, 0], [0, 0, (wide * H) / W], { nu: 34, nv: 28 });
  } }));
  part(-90, Math.min(W + 90, x), () => marbles(ctx, t, next, { cam, here: 1, slide: s2(lin(0.5, 1, u)), ground: () => {} }));
  nearMarble(ctx, x, H / 2 + 30, r, (x / r) * 0.9 + 0.8);
  return null;
});
/** Into 4.10: the slit opens again, and this time we look out from the very bottom */
export const opens = way(0.3, 0.75, (ctx, u, { before, after }) => {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const v = s2(u);
  const [up, low] = [mix(948, -120, v ** 1.15), mix(948, H + 130, s2(u * 1.4))];
  const edge = (y, k) => Array.from({ length: 41 }, (_, i) => [-60 + i * 51, y + (1 - v) * (12 * Math.sin(i * 0.7 + 1 + k) + 8 * Math.sin(i * 1.9 + k)) - 150 * v * Math.sin((Math.PI * i) / 40)]);
  const [top, foot] = [edge(up, 0), edge(low, 0).map(([x, y]) => [x, Math.max(y, up - 20)])];
  before(ctx);
  ctx.save();
  ctx.beginPath();
  [...top, ...foot.toReversed()].forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.clip();
  after(ctx);
  ctx.restore();
  form(ctx, [...top.map(([x, y]) => [x, y - 3]), ...top.map(([x, y]) => [x, y + 7]).toReversed()], rgba('#ffc998', Math.round(20 * lin(0, 0.2, u)) / 20));
  return null;
});
