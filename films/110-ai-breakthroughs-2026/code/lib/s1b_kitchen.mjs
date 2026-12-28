// Rows 1.42 to 1.45, your kitchen in the morning. A glass under the tap, its bubbles make the 22, its water is made of lines of the formula.
// Then the full sink from above: ten thousand cyan strokes look for the place where the formula breaks, a whirl opens and gets faster than any number. You dip your glass into it, and the water in it is calm.
import {
  art, blob, canvas, circlePts, form, freeze, halo, kf, limb, lin, memo, mix, mixHex, orb, orbIn, prng, q4, rgba, s2, sh, soft, spline, type, H, W, xo,
} from '../../../../bausatz/index.mjs';
import { hand, handAt, POSE } from '../../../../bausatz/hands.mjs';
import { LINE, WHO } from './look.mjs';
import { greatWindow, windowTimes } from './s1b_slides.mjs';
import { ALL, box, contact, grow, inside, lamp, motes, placed, way } from './s1b_kit.mjs';

const INK = '#123f44';
// ── the formula, built from its signs because the fonts have no nabla ──
const partial = (c, x, y, s, colour) => { form(c, limb(spline([[x + 0.1 * s, y - 0.62 * s], [x + 0.26 * s, y - 0.72 * s], [x + 0.42 * s, y - 0.5 * s], [x + 0.36 * s, y - 0.14 * s], [x + 0.18 * s, y - 0.01 * s], [x + 0.06 * s, y - 0.16 * s], [x + 0.16 * s, y - 0.36 * s], [x + 0.38 * s, y - 0.36 * s]], 30), [0.03 * s, 0.045 * s, 0.03 * s], 40), colour); };
const nu = (c, x, y, s, colour) => form(c, limb([[x + 0.03 * s, y - 0.44 * s], [x + 0.14 * s, y - 0.02 * s], [x + 0.36 * s, y - 0.45 * s]], [0.045 * s, 0.03 * s, 0.02 * s], 20), colour);
/** The equation of flowing water, baseline at y, s = type size. Returns its width */
export function formula(c, x, y, s, colour) {
  c.fillStyle = colour;
  let at = x;
  const word = (text, step) => { type(c, text, at, y, { size: s, color: colour }); at += step * s; };
  const d = () => { partial(c, at, y, s, colour); at += 0.46 * s; };
  const grad = () => { c.save(); c.fillStyle = colour; c.beginPath(); c.moveTo(at, y - 0.68 * s); c.lineTo(at + 0.64 * s, y - 0.68 * s); c.lineTo(at + 0.32 * s, y); c.closePath(); c.moveTo(at + 0.13 * s, y - 0.62 * s); c.lineTo(at + 0.35 * s, y - 0.15 * s); c.lineTo(at + 0.56 * s, y - 0.62 * s); c.closePath(); c.fill('evenodd'); c.restore(); at += 0.68 * s; };
  d(); word('u', 0.5); word('/', 0.3); d(); word('t', 0.48); word('+', 0.62); word('(u', 0.78); word('·', 0.24); grad(); word(')u', 0.95);
  word('=', 0.7); form(c, box(at, y - 0.25 * s, 0.4 * s, 0.035 * s), colour); at += 0.5 * s; grad(); word('p', 0.66); word('+', 0.62); nu(c, at, y, s, colour); at += 0.44 * s; grad(); type(c, '2', at - 0.08 * s, y - 0.5 * s, { size: 0.42 * s, color: colour }); at += 0.16 * s; word('u', 0.6);
  return at - x;
}
const STRIP = { w: 1240, h: 130 };
const strip = (colour) => art(`1b formula ${colour}`, STRIP.w, STRIP.h, (c) => formula(c, 6, 96, 112, colour), 1);
/** The formula laid along a path y(x) from x0 to x1, repeated, `run` px shifted. size = height of the strip in px */
function flowing(ctx, colour, x0, x1, size, run, y) {
  const picture = strip(colour);
  const k = size / STRIP.h;
  const long = STRIP.w * k;
  const step = 14;
  for (let x = x0; x < x1; x += step) {
    const from = ((((x - run) % long) + long) % long) / k;
    const [a, b] = [y(x), y(x + step)];
    ctx.save();
    ctx.transform(1, (b - a) / step, 0, 1, x, a);
    const wide = Math.min(step / k + 1.5, STRIP.w - from);
    ctx.drawImage(picture, from, 0, wide, STRIP.h, 0, -size * 0.6, wide * k, size);
    ctx.restore();
  }
}

// ── 1.42 and 1.43, from the side ──
const GLASS = { x: 880, top: 236, foot: 816, wide: 226, low: 172 };
const morning = () => art('1b morning kitchen', W + 160, H + 120, (c) => {
  c.translate(80, 60);
  form(c, ALL, '#1f444a', sh(1500, 200, 1980, 300, '#12303c', 0.9), sh(200, 300, -80, 400, '#12303c', 0.8));
  for (let y = 40; y < 700; y += 108) for (let x = -80 + ((y / 108) % 2) * 54; x < W + 100; x += 108) form(c, (q) => q.roundRect(x + 3, y + 3, 102, 102, 6), '#2f5a5c', sh(x + (x > 860 ? -10 : 112), y, x + 54, y + 50, '#e8b98a', 0.42 * Math.max(0, 1 - Math.abs(x + 54 - (x > 860 ? 1430 : 330)) / 520)), sh(x + (x > 860 ? 110 : -6), y + 110, x + 50, y + 60, '#173a46', 0.6));
  // the window: the sun has just come over the hill, low, right behind the glass
  form(c, box(330, -80, 1100, 760), '#1d4450', sh(1440, 0, 1380, 0, '#12303c', 0.8));
  form(c, box(360, -80, 1040, 726), '#ffd59a', orb(1010, 420, 620, '#fff1c4', 1), sh(0, -140, 0, 380, '#6f7fae', 0.95));
  halo(c, 1010, 420, 250, '#fff4cc', 0.8); form(c, circlePts(1010, 424, 58, 60), '#fffdf0');
  const hill = (points, colour, lit) => form(c, (q) => blob(q, points), colour, sh(980, 330, 1000, 560, lit, 0.8));
  inside(c, box(360, -80, 1040, 726), (q) => {
    hill([[300, 560], [520, 470], [760, 500], [1000, 440], [1240, 480], [1460, 430], [1460, 720, 1], [300, 720, 1]], '#8a9a72', '#ffdf9c');
    for (const [x, y, r] of [[430, 420, 96], [560, 470, 70], [1290, 400, 120], [1160, 470, 74], [1380, 480, 90]]) { form(q, box(x - 8, y, 16, 220), '#4a5c50'); form(q, circlePts(x, y, r, 60), '#567458', sh(x + (1000 - x) * 0.3, y - r * 0.8, x, y + r * 0.4, '#ffd98e', 0.9)); }
    hill([[300, 640], [640, 580], [980, 620], [1460, 570], [1460, 760, 1], [300, 760, 1]], '#557254', '#f0d083');
  });
  form(c, box(866, -80, 34, 730), '#3d6464', sh(900, 0, 880, 0, '#ffe0ac', 0.8)); form(c, box(360, 150, 1040, 26), '#3d6464', sh(0, 176, 0, 158, '#ffe0ac', 0.7));
  // sill with a plant and a bottle
  form(c, box(300, 640, 1160, 44), '#4f7874', sh(0, 636, 0, 660, '#ffedc0', 0.9), sh(0, 690, 0, 664, '#1a3c48', 0.8));
  form(c, [[430, 560], [540, 560], [524, 642], [446, 642]], '#a8735a', sh(545, 0, 500, 0, '#ffe0ac', 0.8), sh(420, 0, 470, 0, '#4f3540', 0.8));
  for (let i = 0; i < 9; i++) { const a = -2.9 + i * 0.32; form(c, limb([[486, 566], [486 + 60 * Math.cos(a), 540 + 70 * Math.sin(a)], [486 + 100 * Math.cos(a), 550 + 110 * Math.sin(a) + 20]], [4, 13, 2], 20), i % 2 ? '#577a4c' : '#456845', sh(560, 440, 480, 540, '#e6eb9c', 0.7)); }
  form(c, (q) => q.roundRect(1270, 500, 84, 142, 18), '#5f938c', sh(1260, 0, 1310, 0, '#f4ffe6', 0.8), sh(1360, 0, 1310, 0, '#254e4e', 0.8)); form(c, box(1296, 462, 32, 42), '#d9d2b4');
  // the worktop runs towards us, the light of the window lies on it
  form(c, box(-80, 706, W + 160, 500), '#7d8580', sh(0, 700, 0, 790, '#ffe9bc', 0.9), sh(0, 1120, 0, 800, '#21424e', 0.95));
  // the light of the two panes lies on it and runs towards us
  c.save(); c.globalCompositeOperation = 'screen';
  for (const [x0, x1, a, b] of [[372, 850, -160, 640], [916, 1390, 790, 1720]]) form(c, [[x0, 706], [x1, 706], [b, 1140], [a, 1140]], 'rgba(0,0,0,0)', sh(0, 700, 0, 1080, '#e08c4c', 0.75));
  c.restore();
  for (const [x, k] of [[-500, -1], [0, -0.4], [500, 0], [1000, 0.4], [1500, 0.9], [2000, 1.5]]) form(c, [[x + 400, 706], [x + 404, 706], [x + 404 + k * 420, 1140], [x + 396 + k * 420, 1140]], 'rgba(20,48,58,0.5)');
}, 1);
const smooth = () => soft('1b morning soft', W + 160, H + 120, (c) => c.drawImage(morning(), 0, 0, W + 160, H + 120), 5, 2);

const outline = (g, u0 = 0, u1 = 1) => { // of the glass between two heights, 0 = foot, 1 = rim
  const at = (u) => [mix(g.low, g.wide, u), mix(g.foot, g.top, u)];
  const [[r0, y0], [r1, y1]] = [at(u0), at(u1)];
  return (c) => { c.moveTo(g.x - r1, y1); c.lineTo(g.x - r0, y0 - 14); c.quadraticCurveTo(g.x - r0 + 8, y0 + r0 * 0.16, g.x, y0 + r0 * 0.17); c.quadraticCurveTo(g.x + r0 - 8, y0 + r0 * 0.16, g.x + r0, y0 - 14); c.lineTo(g.x + r1, y1); c.ellipse(g.x, y1, r1, r1 * 0.17, 0, 0, Math.PI); c.closePath(); };
};
const NUMBER = memo('1b bubbles 22', () => {
  const [w, h] = [340, 280];
  const [, c] = canvas(w, h);
  type(c, '22', w / 2, h - 18, { size: 362, align: 'center', color: '#000000' });
  const { data } = c.getImageData(0, 0, w, h);
  const ink = (x, y) => data[(Math.round(y) * w + Math.round(x)) * 4 + 3] > 120;
  const random = prng(2222);
  const list = [];
  for (let n = 0; n < 9000 && list.length < 210; n++) {
    const [x, y, r] = [4 + (w - 8) * random(), 4 + (h - 8) * random(), n < 2500 ? 9.5 : n < 5000 ? 7 : 4.6];
    if (ink(x, y) && list.every(([a, b, s]) => Math.hypot(a - x, b - y) > (r + s) * 0.86)) list.push([x, y, r]);
  }
  return list.map(([x, y, r]) => ({ x: x - w / 2, y: y - h / 2, r, a: 6.283 * random(), out: random(), late: random(), wave: random() * 6 }));
});
const bubble = () => art('1b bubble', 64, 64, (c) => {
  form(c, circlePts(32, 32, 29, 50), 'rgba(236,255,246,0.34)', orbIn(32, 32, 30, '#ffffff', 0.95, 1.2));
  form(c, limb([[17, 23], [23, 15], [32, 12]], [2.6, 3.8, 2.6], 14), '#ffffff');
  form(c, limb([[44, 47], [37, 51], [31, 52]], [1.5, 2.4, 1.5], 14), '#ffe9b0');
}, 1.4);
export const tapTimes = (s) => ({
  start: s.a, end: s.b, fill: s.w('fill a glass'), full: s.w('holding') - 0.3, number: s.w('twenty-two'), water: s.w('water follows'), equations: s.w('equations'), can: s.w('can they'), broken: s.w('break'),
});
/** Your sleeve and hand round the glass, seen against the light. part = 'behind' | 'before' */
const HOLDS = { side: 'left', pose: { ...POSE.mug, index: [3, 30, 40, 18], middle: [0, 36, 34, 18], ring: [-3, 36, 34, 18], little: [-7, 32, 34, 16] }, yaw: 158, pitch: 0.6, roll: -78, l: 0.95, r: 0.12, top: 0.5, shade: 0.85 };
function held(ctx, t, part, lower = 0) {
  const size = 640;
  const options = { ...HOLDS, look: WHO.you.look, t };
  const { grip } = handAt(0, 0, size, options);
  const [hx, hy] = [GLASS.x + 34 - grip.x, 752 - grip.y + 2 * Math.sin(t * 1.3) + lower];
  hand(ctx, hx, hy, size, { ...options, elbow: [2150, 1090 + lower], only: part });
}
/** The turning rings of a whirl, seen from the side: r = its half width */
function rings(ctx, x, y, r, flat, t, a, tone = '#ffffff') {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(1, flat);
  for (const [k, w, from, long, speed, alpha] of [[1, 0.1, 0, 2.6, 3.1, 0.9], [0.94, 0.07, 3.3, 2.1, 3.1, 0.75], [0.78, 0.08, 1.2, 2.4, 4, 0.7], [0.74, 0.05, 4.4, 1.6, 4, 0.6], [0.54, 0.08, 2.2, 2.8, 5.4, 0.7], [0.32, 0.07, 0.6, 3.2, 7, 0.7]]) {
    ctx.save(); ctx.globalAlpha *= alpha;
    form(ctx, limb(Array.from({ length: 12 }, (_, i) => { const b = from + t * speed + (long * i) / 11; return [k * r * Math.cos(b), k * r * Math.sin(b)]; }), [0.2 * w * r, w * r, 0.75 * w * r, 0.1 * w * r], 40), tone);
    ctx.restore();
  }
  ctx.restore();
}
export const WHIRL = { x: GLASS.x, y: 560, r: 168, flat: 0.3 };

const PUSH = 1.1; // how much closer we are to the glass at the end
export function atTheTap(ctx, t, when, { whirl = 1 } = {}) {
  const near = q4(lin(when.water - 0.35, when.water + 0.75, t));
  const slow = lin(when.start, when.end, t);
  const risen = lin(when.fill, when.full + 0.9, t); // we lean in while the water rises
  const k = mix(1 + 0.13 * risen, 1.62, near) * mix(1, PUSH, slow);
  const [px, py] = [GLASS.x, mix(560, 590, near)];
  ctx.save();
  ctx.translate(mix(px, 960, near), mix(py, 470, near)); ctx.scale(k, k); ctx.translate(-px, -py);
  ctx.drawImage(near < 0.02 ? morning() : smooth(), -80 + 10 * slow, -60, W + 160, H + 120);
  const level = mix(0.04, 0.8, s2(lin(when.fill + 0.1, when.full + 0.5, t))); // of the height of the glass
  const g = GLASS;
  const surface = { y: mix(g.foot, g.top, level), r: mix(g.low, g.wide, level) - 9 };
  const pours = 1 - s2(lin(when.full + 0.35, when.full + 0.75, t));
  // its shadow comes towards us, with the light that it gathers
  form(ctx, [[g.x - 178, g.foot], [g.x + 178, g.foot], [g.x + 300, H + 90], [g.x - 300, H + 90]], 'rgba(48,74,66,0.55)');
  const sway = 6 * Math.sin(t * 1.9);
  halo(ctx, g.x + sway, 950, 170, '#fff9dc', 0.95 * level, { flat: 0.42 });
  for (let i = 0; i < 4; i++) form(ctx, limb([[g.x - 120 + 60 * i + sway, 880 + 9 * i], [g.x - 90 + 56 * i, 940 + 14 * Math.sin(t * 1.6 + i)], [g.x - 130 + 76 * i - sway, 1010]], [2, 7, 2], 24), 'rgba(255,253,230,0.6)');
  held(ctx, t, 'behind');
  // the kitchen upside down in the water, brighter than behind the glass
  inside(ctx, outline(g), (c) => {
    c.save(); c.globalAlpha *= 0.55; c.drawImage(smooth(), g.x - 520, g.top - 60, 1040, 760); c.restore();
    form(c, box(g.x - 240, g.top - 60, 480, 720), 'rgba(255,232,190,0.2)');
  });
  inside(ctx, outline(g, 0, level), (c) => {
    c.save(); c.translate(0, 2 * 440); c.scale(1, -1); c.drawImage(smooth(), g.x - 420, 100, 840, 640); c.restore();
    form(c, box(g.x - 260, g.top - 60, 520, 720), 'rgba(64,150,142,0.62)', sh(g.x - 236, 0, g.x - 120, 0, '#2d7672', 0.85), sh(g.x + 236, 0, g.x + 130, 0, '#2d7672', 0.75), sh(0, g.foot + 40, 0, g.foot - 90, '#f6ffe2', 0.6));
    const turn = whirl * (1 - s2(lin(when.number - 0.2, when.water - 0.3, t)));
    rings(c, WHIRL.x, Math.max(WHIRL.y, surface.y + 40), Math.min(WHIRL.r, surface.r), WHIRL.flat, t, 0.85 * turn);
    // the bubbles go round, then they stand still as the 22, then they rise
    const rise = lin(when.water - 0.35, when.water + 0.6, t);
    const solid = s2(lin(when.number - 0.3, when.number + 0.1, t)) * (1 - s2(lin(0, 0.3, rise)));
    if (solid > 0) { c.save(); c.globalAlpha *= solid; type(c, '22', g.x, 634, { size: 341, align: 'center', color: 'rgba(238,255,246,0.5)' }); c.restore(); }
    for (const b of NUMBER) {
      const u = s2(lin(when.number - 0.95 + 0.35 * b.late, when.number - 0.2 + 0.3 * b.late, t));
      const spin = b.a + t * mix(5.4, 3, b.out);
      const free = [g.x + mix(50, 158, b.out) * Math.cos(spin), Math.max(WHIRL.y, surface.y + 50) + mix(14, 46, b.out) * Math.sin(spin) + 70 * (b.late - 0.5)];
      const to = [g.x + b.x * 0.94 + 1.6 * Math.sin(t * 2 + b.wave), 508 + b.y * 0.94 + 2 * Math.sin(t * 1.7 + b.wave)];
      const [x, y] = [mix(free[0], to[0], u), mix(free[1], to[1], u) - 520 * rise ** 1.6 * mix(0.7, 1.3, b.late)];
      const shown = s2(lin(when.fill + 0.4 + 0.9 * b.late, when.fill + 0.7 + 0.9 * b.late, t));
      if (y < surface.y + 6 || shown <= 0) continue;
      const r = b.r * mix(0.7, 1, u) * shown * 1.05;
      c.drawImage(bubble(), x - r, y - r, 2 * r, 2 * r);
    }
    // the water is made of lines of the formula: they run round the bend of the glass and give way to one another
    const lines = s2(lin(when.water - 0.1, when.equations + 0.2, t));
    if (lines > 0) {
      const tense = s2(lin(when.can, when.broken + 0.05, t));
      const shaking = lin(when.broken - 0.05, when.broken + 0.15, t);
      for (let i = 0; i < 8; i++) {
        const y0 = 372 + i * 56;
        const own = s2(lin(i * 0.05, 0.5 + i * 0.07, lines));
        if (own <= 0) continue;
        const bent = (x) => y0 + 17 * Math.sin(x * 0.012 + i * 1.1 + t * 1.5) + 9 * Math.sin(x * 0.027 - t * 2 + i * 2);
        const push = i === 2 ? 0 : 0.7 * tense * Math.sign(i - 2) * 16 * Math.exp(-0.5 * (Math.abs(i - 2) - 1)); // the others make room
        if (i === 2) continue; // the third one comes last, over the dark of the others
        { c.save(); c.globalAlpha *= own * mix(0.86, 0.42, tense); flowing(c, INK, g.x - 240, g.x + 240, 48, (i % 2 ? 1 : -1) * t * mix(60, 80, (i * 0.37) % 1) * 0.8 + i * 210, (x) => bent(x) + push); c.restore(); }
      }
      // the third line is pulled tight between the two walls of the glass, the water round it gets dark. On "break" it trembles like a string that is about to give
      const y0 = 372 + 2 * 56;
      const own = s2(lin(0.1, 0.64, lines));
      const bent = (x) => y0 + 17 * Math.sin(x * 0.012 + 2.2 + t * 1.5) + 9 * Math.sin(x * 0.027 - t * 2 + 4);
      if (tense > 0) { c.save(); c.globalAlpha *= 0.62 * tense; form(c, box(g.x - 260, g.top - 60, 520, 720), '#0c3444'); c.restore(); }
      const swing = shaking * (17 + 3 * Math.sin(t * 11));
      const belly = (x) => Math.sin(((x - g.x + 226) / 452) * Math.PI);
      const path = (side) => (x) => mix(bent(x), y0 + 6, tense) + swing * side * belly(x) + 0.35 * swing * side * Math.sin(((x - g.x + 226) / 452) * Math.PI * 3);
      const run = t * 46 * (1 - tense * 0.94) - 200;
      const tone = mixHex(INK, '#fff4cf', Math.round(tense * 12) / 12);
      c.save(); c.globalAlpha *= own;
      if (shaking > 0) for (const side of [-1, 1]) { c.save(); c.globalAlpha *= 0.3 * shaking; flowing(c, '#ffc98a', g.x - 240, g.x + 240, 66, run, path(side)); c.restore(); }
      flowing(c, tone, g.x - 240, g.x + 240, mix(48, 66, tense), run, path(Math.sin(t * 41)));
      // where it is held it glows, and small sparks jump off
      if (tense > 0) for (const s of [-1, 1]) { const wx = g.x + s * mix(g.low, g.wide, (g.foot - y0) / (g.foot - g.top)); halo(c, wx - s * 8, y0, 40 + 46 * shaking, '#ffb35c', 0.8 * tense); if (shaking > 0) for (let n = 0; n < 6; n++) { const q = (t * 2.6 + n / 6) % 1; const a = (n * 2.4) % 2.6 - 1.3; form(c, circlePts(wx - s * (12 + 92 * q * Math.cos(a)), y0 + 78 * q * Math.sin(a) + 40 * q * q, 4.2 * (1 - q) * shaking, 10), '#fff0c4'); } }
      c.restore();
    }
  });
  // the surface, the stream, the glass itself
  form(ctx, (c) => c.ellipse(g.x, surface.y, surface.r, surface.r * 0.17, 0, 0, 6.29), 'rgba(214,242,226,0.75)', sh(g.x, surface.y - 34, g.x, surface.y + 20, '#ffffff', 0.8));
  if (pours > 0) {
    const w = 26 * pours + 3;
    const wob = (y) => 3 * Math.sin(y * 0.05 - t * 22);
    form(ctx, limb(Array.from({ length: 9 }, (_, i) => { const y = mix(96, surface.y + 46, i / 8); return [g.x + wob(y), y]; }), [w, w * 0.8, w * 0.7, w * 0.9], 40), 'rgba(222,246,236,0.92)', sh(g.x - 26, 0, g.x - 4, 0, '#5fa49b', 0.75), sh(g.x + 24, 0, g.x + 6, 0, '#ffffff', 0.9));
    for (let i = 0; i < 9; i++) { const u = (t * 1.9 + i * 0.37) % 1; const a = i * 2.4; form(ctx, circlePts(g.x + 90 * u * Math.cos(a), surface.y - 60 * u * (1 - u) * 4 * (0.5 + 0.5 * Math.sin(i * 5) ** 2) - 4, 5 * (1 - u) + 1, 12), '#f4fff4'); }
    form(ctx, (c) => c.ellipse(g.x, surface.y + 2, 58 + 8 * Math.sin(t * 19), 11, 0, 0, 6.29), 'rgba(255,255,255,0.75)');
  }
  form(ctx, outline(g), null, sh(g.x - 232, 0, g.x - 196, 0, '#ffffff', 0.85), sh(g.x + 230, 0, g.x + 200, 0, '#e6fff4', 0.8));
  form(ctx, limb([[g.x - 190, g.top + 50], [g.x - 160, g.foot - 70]], [7, 5], 12), 'rgba(255,255,255,0.8)');
  ctx.save(); ctx.lineWidth = 7; ctx.strokeStyle = 'rgba(255,255,255,0.92)'; ctx.beginPath(); ctx.ellipse(g.x, g.top, g.wide, g.wide * 0.17, 0, 0, 6.29); ctx.stroke(); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(60,110,104,0.7)'; ctx.beginPath(); ctx.ellipse(g.x, g.top + 5, g.wide - 4, g.wide * 0.16, 0, 0, 3.14); ctx.stroke(); ctx.restore();
  form(ctx, (c) => { c.ellipse(g.x, g.foot + 4, g.low - 8, 26, 0, 0, Math.PI); }, 'rgba(255,255,255,0.5)');
  held(ctx, t, 'before');
  // the tap over it, dark against the light
  const tap = (c) => { c.moveTo(g.x - 46, 104); c.lineTo(g.x - 46, 20); c.quadraticCurveTo(g.x - 46, -76, g.x - 190, -76); c.lineTo(g.x - 190, -190); c.lineTo(g.x + 60, -190); c.quadraticCurveTo(g.x + 50, -80, g.x + 46, 104); c.closePath(); };
  form(ctx, tap, '#6f8483', sh(g.x + 60, 0, g.x + 6, 0, '#fffbe6', 0.95), sh(g.x - 56, 60, g.x - 6, 40, '#fff3cc', 0.6), orb(g.x - 6, 30, 60, '#2c4646', 0.7));
  form(ctx, (c) => c.roundRect(g.x - 54, 88, 108, 26, 9), '#8b9c97', sh(g.x + 60, 0, g.x + 10, 0, '#ffffff', 0.8), sh(g.x - 50, 0, g.x, 0, '#33504f', 0.7));
  motes(ctx, t, { seed: 9, count: 22, from: [380, 160, 900, 420], fly: [26, -30], life: 6, colour: '#fffbe2', a: 0.8 });
  ctx.restore();
  lamp(ctx, 940, 400, { a: 0.94, tone: '#18364c', near: 280, far: 1020, over: H });
}
/** 1.41 ⇒ 1.42: the ring galaxy turns, comes to us, and through its ring we see the whirl in the glass */
export const intoTheRing = way(0.55, 1.4, (ctx, u, { t, s, next }) => {
  const a = q4(lin(0, 0.62, u));
  const from = [850, 338];
  const r0 = 132; // the ring on the slide
  const r = grow(r0, 470, a);
  const k = r / r0;
  const at = [mix(from[0], W / 2, a), mix(from[1], H / 2 - 20, a)];
  placed(ctx, (c) => greatWindow(c, t, windowTimes(s)), k, from, at);
  // the kitchen, seen so close that its whirl is as large as the ring
  const back = q4(lin(0.45, 1, u));
  const close = 470 / WHIRL.r;
  const z = grow(close, 1, back);
  const to = [mix(W / 2, WHIRL.x, back), mix(H / 2 - 20, WHIRL.y, back)];
  const hole = lin(0.16, 0.66, u);
  const open = grow(30, 1500, s2(hole));
  if (hole > 0) inside(ctx, (c) => c.ellipse(...at, Math.max(open, 1), Math.max(open * 0.82, 1), -0.35, 0, 6.29), (c) => placed(c, (q) => atTheTap(q, t, tapTimes(next), { whirl: lin(0.7, 1, u) }), z, [WHIRL.x, WHIRL.y], to));
  // the turning ring that both share
  const mine = 1 - lin(0.72, 1, u);
  const R = u < 0.5 ? r : grow(470, WHIRL.r, back);
  ctx.save(); ctx.translate(...(u < 0.5 ? at : to)); ctx.rotate(-0.3 * (1 - back));
  rings(ctx, 0, 0, R * 1.0, mix(0.82, WHIRL.flat, back), t, mine * lin(0.02, 0.25, u), '#e6f6ff');
  ctx.restore();
});

// ── 1.44 and 1.45, the sink from above ──
export const SINK = { x: 960, y: 500, r: 452 };
/** The worktop round the sink: low sun from the upper left, the right side lies in the dark */
const TOP = { base: '#a07a54', lit: '#ffd38c', deep: '#2a3550', line: 'rgba(58,34,46,0.45)', sun: [-160, -160, 900, 640], night: [1960, 1100, 980, 480] };
const worktop = () => art('1b sink from above', W + 1200, H + 900, (c) => {
  c.translate(600, 450);
  form(c, box(-600, -450, W + 1200, H + 900), TOP.base, sh(...TOP.sun, TOP.lit, 0.75), sh(...TOP.night, TOP.deep, 0.9));
  for (let i = -3; i < 12; i++) { form(c, box(-60 + i * 246, -450, 7, H + 900), TOP.line); form(c, box(-600, 40 + i * 246, W + 1200, 7), TOP.line); }
  const { x, y, r } = SINK;
  form(c, circlePts(x + 40, y + 46, r + 62, 120), 'rgba(48,66,60,0.6)');
  form(c, circlePts(x, y, r + 58, 160), '#b9ad98', sh(x - 460, y - 460, x - 60, y - 60, '#fff1d2', 0.95), sh(x + 480, y + 480, x + 60, y + 100, '#3b5a62', 0.9));
  form(c, circlePts(x, y, r + 8, 160), '#5c8580', sh(x + 340, y + 340, x - 100, y - 100, '#d6e6d6', 0.8));
  // sponge, plate and cloth at the edges, each with its shadow
  form(c, (q) => q.roundRect(1622, 156, 250, 156, 26), 'rgba(48,66,60,0.55)');
  form(c, (q) => q.roundRect(1600, 130, 250, 156, 26), '#d9bb66', sh(1590, 120, 1720, 220, '#fff2b8', 0.9), sh(1860, 300, 1740, 200, '#8d7440', 0.7));
  const random = prng(5); for (let i = 0; i < 40; i++) form(c, circlePts(1616 + 218 * random(), 146 + 124 * random(), 2 + 6 * random(), 12), '#a98c48');
  form(c, circlePts(120, 1010, 270, 90), 'rgba(48,66,60,0.55)'); form(c, circlePts(90, 976, 262, 120), '#5f8a86', sh(-120, 760, 120, 980, '#d8efe0', 0.8), sh(330, 1200, 120, 1000, '#264a4a', 0.8)); form(c, circlePts(90, 976, 214, 120), '#33605e', sh(260, 1140, 30, 920, '#7fb0a4', 0.8)); form(c, limb([[330, 900], [450, 840]], [26, 22], 14), '#4a3c3a', sh(330, 850, 390, 900, '#c9a884', 0.7));
}, 1);
const water = () => art('1b sink water', 2 * SINK.r, 2 * SINK.r, (c) => {
  const r = SINK.r;
  form(c, circlePts(r, r, r, 160), '#2f7d80', sh(r * 1.9, r * 1.8, r * 0.6, r * 0.6, '#8fd0c0', 0.75), sh(r * 0.2, r * 0.2, r * 0.75, r * 0.75, '#134a54', 0.9), orb(r * 1.35, r * 1.4, r * 0.5, '#d9f6e2', 0.4));
  // the window of the kitchen lies on it
  for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) form(c, [[560 + i * 96, 520 + j * 120 + i * 18], [640 + i * 96, 536 + j * 120 + i * 18], [626 + i * 96, 636 + j * 120 + i * 18], [546 + i * 96, 620 + j * 120 + i * 18]], 'rgba(240,255,236,0.28)');
}, 1);
/** 2000 short strokes on a round sheet. kind 0 … 4: they swarm in all directions; 'in': they lie on spirals into the middle, the sheet may be laid into itself at 1.8 times its size */
const SPREAD = 1.8;
const strokes = (kind) => memo(`1b strokes ${kind}`, () => {
  const side = 1000;
  const [picture, c] = canvas(side, side);
  const random = prng(kind === 'in' ? 777 : 900 + kind * 7);
  c.translate(side / 2, side / 2);
  c.lineCap = 'round';
  for (let i = 0; i < 2000; i++) {
    const a = 6.283 * random();
    const r = kind === 'in' ? 490 * SPREAD ** -random() : 490 * Math.sqrt(random());
    const way2 = kind === 'in' ? a + Math.PI - 1.12 + 0.24 * (random() - 0.5) : 6.283 * random();
    const long = kind === 'in' ? 0.05 * r + 8 : 9 + 11 * random();
    c.strokeStyle = random() > 0.72 ? LINE.core : random() > 0.4 ? LINE.light : LINE.base;
    c.lineWidth = kind === 'in' ? 1.2 + 1.6 * (r / 490) : 1.9;
    c.beginPath(); c.moveTo(r * Math.cos(a), r * Math.sin(a)); c.lineTo(r * Math.cos(a) + long * Math.cos(way2), r * Math.sin(a) + long * Math.sin(way2)); c.stroke();
  }
  return freeze(picture);
});
/** The funnel of the whirl: dark in the middle, its walls in steps, r = its radius, turn in radians */
function funnel(ctx, x, y, r, turn, calm = 0) {
  if (r < 3) return;
  form(ctx, circlePts(x, y, r * 1.5, 90), null, orb(x, y, r * 1.5, '#0b3a48', 0.9));
  for (let i = 0; i < 9; i++) {
    const k = (1 - i / 9) ** 1.25;
    const [cx, cy] = [x + 0.05 * r * i * 0.4, y + 0.07 * r * i * 0.4];
    const rr = r * k * 1.02;
    form(ctx, circlePts(cx, cy, rr, 90), mixHex('#1e6a74', '#041a28', i / 8), sh(cx + rr, cy + rr, cx - rr * 0.2, cy - rr * 0.2, mixHex('#a8f0ea', '#1d6f80', i / 8), 0.7), sh(cx - rr, cy - rr, cx, cy, '#04202c', 0.6));
    for (let j = 0; j < 3; j++) form(ctx, limb(Array.from({ length: 9 }, (_, n) => { const a = turn * (1 + i * 0.06) + j * 2.094 + i * 0.5 + n * 0.16; const q = rr * (0.98 - n * 0.014); return [cx + q * Math.cos(a), cy + q * Math.sin(a)]; }), [0.5, 0.022 * r + 1, 0.5], 22), i % 2 ? LINE.light : '#e9fffb');
  }
}
export const sinkTimes = (s) => ({
  start: s.a, end: s.b, ten: s.w('ten thousand'), went: s.w('went looking'), days: s.w('within days'), found: s.w('found'), spot: s.w('the spot'), whirl: s.w('a whirl'), spins: s.w('spins'), infinite: s.w('infinitely'), fine: s.w('your water'), water: s.w('water is fine'), is: s.w('fine'),
});
const DIGITS = '1486203975518240639471052863917405826391748205';

const dimmed = (ctx, a) => lamp(ctx, 900, 440, { a: 0.88 * a, tone: '#1a384c', near: 330, far: 1120 });
export function theSink(ctx, t, when, { lift = 1, glassOnly = false, shade = 1 } = {}) {
  const { x, y, r } = SINK;
  const slow = lin(when.start, when.end, t);
  const z = 1 + 0.03 * slow + 0.05 * s2(lin(when.found, when.infinite, t));
  const calm = s2(lin(when.fine - 0.1, when.is, t));
  ctx.save(); ctx.translate(x, y); ctx.scale(z, z); ctx.rotate(-0.012 + 0.024 * slow); ctx.translate(-x, -y);
  ctx.drawImage(worktop(), -600, -450, W + 1200, H + 900);
  inside(ctx, circlePts(x, y, r, 120), (c) => {
    c.drawImage(water(), x - r, y - r, 2 * r, 2 * r);
    // soft waves
    for (let i = 0; i < 5; i++) { const u = (t * 0.16 + i / 5) % 1; c.save(); c.globalAlpha *= 0.3 * Math.sin(Math.PI * u); c.lineWidth = 5; c.strokeStyle = '#c9f2e4'; c.beginPath(); c.arc(x, y, r * (0.15 + 0.85 * u), 0, 6.29); c.stroke(); c.restore(); }
    const swarm = s2(lin(when.start - 0.25, when.ten + 0.3, t));
    const meet = s2(lin(when.found - 0.5, when.spot + 0.1, t));
    c.globalCompositeOperation = 'source-over';
    for (let i = 0; i < 5; i++) {
      const a = swarm * (1 - meet) * (1 - calm);
      if (a <= 0) break;
      c.save(); c.globalAlpha *= a * 0.92;
      const jump = t * (0.5 + 0.12 * i) + i * 1.9;
      c.translate(x + 60 * Math.sin(jump * 1.3) + 26 * Math.sin(t * 3.1 + i * 2), y + 54 * Math.cos(jump * 1.1) + 22 * Math.sin(t * 2.7 + i));
      c.rotate((i % 2 ? -1 : 1) * t * (0.24 + 0.05 * i) * (1 + 2 * meet));
      const s = (1.12 + 0.05 * i) * mix(1, 0.62, meet);
      c.scale(s, s);
      c.drawImage(strokes(i), -500, -500);
      c.restore();
    }
    const flow = Math.max(0, t - when.found + 0.5);
    if (meet > 0 && calm < 1) for (let i = 0; i < 6; i++) { // laid into one another, each sheet shrinks into the next
      const step = (flow * mix(0.5, 1.15, s2(lin(when.found, when.infinite, t)))) % 1;
      const s = SPREAD ** (1 - i - step);
      c.save(); c.globalAlpha *= meet * (1 - calm) * (i === 0 ? step : 1) * 0.95; c.translate(x, y); c.rotate((i + step) * 1.15 + 0.4 * flow); c.scale(s, s); c.drawImage(strokes('in'), -500, -500); c.restore();
    }
    const open = s2(lin(when.whirl - 0.35, when.spins + 0.5, t)) * (1 - 0.94 * calm);
    const spin = 3.2 * Math.max(0, t - when.whirl) + 2.4 * Math.max(0, t - when.whirl) ** 1.5;
    funnel(c, x, y, 196 * open * (1 + 0.02 * Math.sin(t * 9)), spin, calm);
    // the rim throws its shadow on the water like a new moon
    form(c, (q) => { q.arc(x, y, r + 30, 0, 6.29); q.arc(x + 44, y + 50, r + 4, 6.29, 0, true); }, 'rgba(8,44,52,0.55)');
  });
  // tap from the upper right corner, with its shadow on the water
  form(ctx, limb([[1600, -60], [1470, 90], [1310, 190]], [44, 40, 32], 30).map(([px, py]) => [px + 44, py + 60]), 'rgba(8,44,52,0.45)');
  form(ctx, limb([[1600, -80], [1470, 70], [1310, 160]], [46, 42, 34], 40), '#9aaaa4', sh(1390, 20, 1460, 100, '#ffffff', 0.95), sh(1560, 200, 1480, 90, '#3c5a58', 0.85));
  form(ctx, circlePts(1306, 164, 40, 50), '#7c918d', sh(1276, 130, 1310, 168, '#ffffff', 0.8)); form(ctx, circlePts(1304, 166, 22, 40), '#25403f');
  ctx.restore();
  dimmed(ctx, shade); // before the words, they stay bright
  // DAY 1 to DAY 4, on the worktop to the left
  const day = [when.ten + 0.35, when.went - 0.45, when.went + 0.15, when.days - 0.1];
  const n = day.filter((at) => t >= at).length;
  const gone = 1 - s2(lin(when.spot, when.spot + 0.3, t));
  if (n && gone > 0) {
    const push = xo(lin(0, 0.3, t - day[n - 1]));
    ctx.save(); ctx.globalAlpha *= gone * (n === 1 ? s2(lin(0, 0.2, t - day[0])) : 1);
    const colour = '#ffe6ba';
    type(ctx, 'DAY', 92, 330, { size: 120, color: colour });
    inside(ctx, box(80, 336, 330, 250), (c) => { type(c, String(n), 92, 560 + 220 * (1 - push), { size: 280, color: colour }); if (n > 1 && push < 1) type(c, String(n - 1), 92, 560 - 240 * push, { size: 280, color: colour }); });
    ctx.restore();
  }
  // its speed gets more and more digits, until they leave the picture on both sides
  const run = lin(when.spins - 0.35, when.infinite + 0.12, t);
  if (run > 0 && calm < 1) {
    const count = Math.round(grow(1, 44, run ** 1.1));
    const flicker = Math.floor(t * 12);
    let text = '';
    for (let i = 0; i < count; i++) { text += i < 2 ? DIGITS[i] : DIGITS[(i * 7 + flicker * (i + 3)) % DIGITS.length]; if ((count - 1 - i) % 3 === 0 && i < count - 1) text += ','; }
    ctx.save(); ctx.globalAlpha *= s2(lin(0, 0.08, run)) * (1 - calm) * (1 - s2(lin(when.infinite - 0.02, when.infinite + 0.18, t)));
    type(ctx, text, W / 2, 262, { size: 150, align: 'center', color: '#fffdf0' });
    ctx.restore();
    const inf = xo(lin(when.infinite + 0.02, when.infinite + 0.5, t));
    if (inf > 0) { ctx.save(); ctx.globalAlpha *= Math.min(1, inf * 1.6) * (1 - calm); type(ctx, 'INFINITELY', W / 2, 262 - 20 * (1 - inf), { size: 148, align: 'center', color: '#fffdf0' }); type(ctx, 'FAST', W / 2, 838 + 20 * (1 - inf), { size: 148, align: 'center', color: '#fffdf0' }); ctx.restore(); }
  }
  // your glass: it dips into the whirl and comes up to us
  const dip = s2(lin(when.fine - 0.62, when.fine - 0.02, t));
  if (dip > 0) glassFromAbove(ctx, t, when, dip);
}
const lifted = (t, when) => { const up = q4(lin(when.fine - 0.02, when.is + 0.12, t)); return { r: grow(104, 268, up), up }; };
/** Where the rim of the glass is at t */
export const RIM = (t, when) => { const { r, up } = lifted(t, when); return [mix(SINK.x, 960, up), mix(SINK.y, 470, up), r]; };
function glassFromAbove(ctx, t, when, dip) {
  const { r, up } = lifted(t, when);
  const come = 1 - dip;
  const [gx, gy] = [mix(SINK.x, 960, up) + 1120 * come, mix(SINK.y, 470, up) + 760 * come]; // from outside the picture
  const size = r * 3.25;
  const options = { look: WHO.you.look, side: 'right', pose: { ...POSE.mug, thumb: [44, 52, -34, 18, 24] }, yaw: 92, pitch: 0.6, roll: -52, elbow: [gx + 1500, gy + 900], t, l: 0.9, r: 0.2, top: 0.9, shade: 0.75 };
  const { grip } = handAt(0, 0, size, options);
  const [hx, hy] = [gx - grip.x, gy - grip.y];
  // its shadow on the water, further away the higher it is
  ctx.save(); ctx.globalAlpha *= 0.4; form(ctx, circlePts(gx + 40 + 90 * up, gy + 50 + 100 * up, r * 1.02, 60), '#06303a'); form(ctx, limb([[gx + 40 + 90 * up + r, gy + 90 + 100 * up], [gx + 1500, gy + 1010]], [r * 0.7, r * 0.8], 20), '#06303a'); ctx.restore();
  hand(ctx, hx, hy, size, { ...options, only: 'behind' });
  form(ctx, circlePts(gx, gy, r, 120), '#cfe9dc', sh(gx - r, gy - r, gx, gy, '#ffffff', 0.9), sh(gx + r, gy + r, gx + r * 0.2, gy + r * 0.2, '#6fa39a', 0.8));
  form(ctx, circlePts(gx, gy, r * 0.9, 120), '#3f9a98', sh(gx + r, gy + r, gx - r * 0.2, gy - r * 0.2, '#c5f0dc', 0.85), sh(gx - r, gy - r, gx - r * 0.2, gy - r * 0.2, '#165660', 0.85));
  // the window stands still on the calm water
  inside(ctx, circlePts(gx, gy, r * 0.9, 80), (c) => { const still = 1.5 * Math.sin(t * 2) * (1 - up); for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const [a, b] = [gx - r * 0.42 + i * r * 0.4 + still, gy - r * 0.44 + j * r * 0.44 + i * r * 0.07]; form(c, [[a, b], [a + r * 0.34, b + r * 0.06], [a + r * 0.3, b + r * 0.44], [a - r * 0.04, b + r * 0.38]], 'rgba(250,255,240,0.8)'); } });
  ctx.save(); ctx.lineWidth = r * 0.045; ctx.strokeStyle = 'rgba(255,255,255,0.95)'; ctx.beginPath(); ctx.arc(gx, gy, r * 0.985, 0, 6.29); ctx.stroke(); ctx.lineWidth = r * 0.02; ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.beginPath(); ctx.arc(gx, gy, r * 0.78, 3.5, 4.6); ctx.stroke(); ctx.restore();
  hand(ctx, hx, hy, size, { ...options, only: 'before' });
}
/** The worktop goes on beyond the picture, for the moment in which we see it from far */
function endless(c) {
  form(c, box(-2600, -2200, 7200, 5600), TOP.base, sh(...TOP.sun, TOP.lit, 0.75), sh(...TOP.night, TOP.deep, 0.9));
  for (let i = -11; i < 20; i++) { form(c, box(-60 + i * 246, -2200, 7, 5600), TOP.line); form(c, box(-2600, 40 + i * 246, 7200, 7), TOP.line); }
}
/** 1.43 ⇒ 1.44: we rise over the glass, its rim opens and is the rim of the sink */
export const overTheRim = way(0.55, 1.3, (ctx, u, { t, s, next, before }) => {
  const v = q4(u);
  const when = tapTimes(s);
  const g = GLASS;
  const k = 1.62 * PUSH;
  const { x, y, r } = SINK;
  const level = 0.8; // the water in the full glass becomes the water in the sink
  const rim = { x: 960, y: 470 + (mix(g.foot, g.top, level) - 590) * k, r: ((mix(g.low, g.wide, level) - 9) * k * (r + 58)) / r };
  const R = grow(rim.r, r + 58, v);
  const at = [mix(rim.x, x, v), mix(rim.y, y, s2(lin(0, 0.5, u)))];
  const flat = mix(0.17, 1, s2(lin(0.0, 0.55, u)));
  // the kitchen sinks away under us
  placed(ctx, (c) => atTheTap(c, t, when), R / rim.r, [rim.x, rim.y], at);
  // the worktop comes from behind the rim, seen steeper and steeper
  const show = (c) => { c.save(); c.translate(...at); c.scale(R / (r + 58), (R / (r + 58)) * flat); c.translate(-x, -y); endless(c); theSink(c, t, sinkTimes(next), { shade: 0 }); c.restore(); dimmed(c, s2(lin(0.1, 0.9, u))); }; // the shade belongs to the picture, not to the worktop, or its edges are seen
  const wide = grow(R, 2400, s2(lin(0.06, 0.5, u)));
  const broad = grow(1, 5, s2(lin(0.04, 0.16, u))); // soon from edge to edge: a worktop that tips up, no disc in the air
  inside(ctx, (c) => c.ellipse(...at, wide * broad, wide * flat, 0, 0, 6.29), show);
  ctx.save(); ctx.globalAlpha *= 1 - s2(lin(0.5, 0.8, u)); ctx.lineWidth = 11; ctx.strokeStyle = '#ffffff'; ctx.beginPath(); ctx.ellipse(...at, R, R * flat, 0, 0, 6.29); ctx.stroke(); ctx.restore();
});
