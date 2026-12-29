// Station B, 2.23 to 2.25: smoke settles on the chandelier, a thread that is only tied with a bow, and the way into the flame that runs ahead.
import { art, blob, clamp, form, halo, lin, limb, mix, mixHex, osc, P, prng, q4, ring, s2, scaled, spline, type, W } from '../../../../bausatz/index.mjs';
import { armOf, chandelier, chandelierPlaces } from './chandelier.mjs';
import { clipTo, faded, ground, HOME, near, shot } from './b_kit.mjs';
import { ageAt, body, candle, fade, rim } from './signs.mjs';

// ── the shape that the flame and, after the break, the rust share: around (0, 0), 520 high ──
export const FLAME = [[4, 258], [-78, 236], [-128, 158], [-122, 60], [-74, -28], [-58, -104], [-14, -178], [26, -262, 1], [40, -168], [86, -92], [70, -34], [112, 28], [134, 112], [96, 214]];
const LAMP = { x: 1200, y: 420, r: 400 };
const LUNG = armOf('lung');
const EMBER = [392, 792];

/** fog 0..1 = the morning is still in front of it · sink 0..1 = all flames read older, the lungs most of all · tie 0..1 thread and bow · turn 0..1 the tag shows its back · cam */
export function smokeRoom(ctx, t, { sink, tie, turn, cam = HOME, since }) {
  const ages = (i) => mix(34 + ((i * 7) % 11), i === LUNG ? 80 : 45 + ((i * 7) % 9), s2(lin(i === LUNG ? 0 : 0.04 * ((i * 5) % 7), i === LUNG ? 1 : 0.7, sink)));
  const look = { t, ages, view: -0.1, hang: 0.5, sway: 0.012 * Math.sin(t * 1.1), glow: 0.9 - 0.3 * sink, bloodLit: 0.8, blood: 0.9, lit: (i) => (i === LUNG ? 1 : 1 - 0.25 * sink), hiss: { i: LUNG, amount: sink } };
  shot(ctx, cam, (c) => {
    ground(c, 'b smoke', (x, y) => clamp(0.24 + 0.55 * near(x, y, 1200, 400, 620) + 0.3 * near(x, y, 330, 860, 380)), [[0, '#2a2350'], [0.35, '#5a4a74'], [0.7, '#a5838f'], [1, '#e6bfa0']], { grain: 0.32 });
    veil(c, t, since, 0);
    chandelier(c, LAMP.x, LAMP.y, LAMP.r, look);
    veil(c, t, since, 1);
    cigarette(c, t);
    if (tie > 0) thread(c, t, tie, turn, chandelierPlaces(LAMP.x, LAMP.y, LAMP.r, LUNG, look));
  });
}
export const lungFlame = (t) => chandelierPlaces(LAMP.x, LAMP.y, LAMP.r, LUNG, { t, ages: 80, view: -0.1, sway: 0.012 * Math.sin(t * 1.1) }).wick;

const STEPS = 96; // points along a band: with few of them its tip jumps
/** Bands of smoke, from the glowing end once around the arms. side 0 = behind them, 1 = in front */
function veil(ctx, t, since, side) {
  const go = clamp((t - since) / 2.2);
  const ways = side
    ? [[[0, 0], [90, -190], [330, -260], [640, -120], [980, -190], [1300, -330], [1640, -300]], [[0, 0], [60, -120], [250, -110], [560, 10], [900, -30], [1220, -120], [1640, -60]]]
    : [[[0, 0], [-40, -240], [160, -480], [560, -560], [900, -440], [1200, -520], [1640, -620]], [[0, 0], [40, -300], [420, -420], [800, -300], [1160, -420], [1640, -420]]];
  ways.forEach((way, k) => {
    const line = spline(way, STEPS).map(([x, y], i, all) => {
      const v = i / (all.length - 1);
      return [EMBER[0] + x, EMBER[1] - 6 + y + 34 * v * Math.sin(v * 9 - t * 1.7 + k * 2 + side) + 15 * v * Math.sin(v * 21 - t * 2.6 + k)];
    });
    const n = Math.max(4, Math.round(line.length * q4(clamp(go * 1.15 - k * 0.1))));
    if (n < 5) return;
    const cut = line.slice(0, n);
    for (const [wide, colour, a] of [[84, '#8d86a6', 0.3], [48, '#b9b0c2', 0.32], [17, '#e6dcdc', 0.4]]) {
      const shape = limb(cut, cut.map((_, i) => 2 + wide * s2(clamp((i / line.length) * 2.4)) * (0.75 + 0.25 * Math.sin((i / STEPS) * 3.2 - t * 1.4 + k)) * clamp((n - i) / (STEPS / 2))), 90);
      faded(ctx, a, (c) => form(c, shape, colour));
    }
  });
}
function cigarette(ctx, t) {
  const glow = 0.8 + 0.2 * Math.sin(t * 2.4);
  halo(ctx, ...EMBER, 210, '#e07a2c', 0.8 * glow);
  scaled(ctx, ...EMBER, 1, (c) => {
    form(c, [[-560, 74], [30, 74], [30, 92], [-560, 92]], 'rgba(20,12,44,.35)');
    const stick = (q) => q.roundRect(-470, -36, 470, 72, 8);
    body(c, stick, '#f4e8d8', fade(0, 38, 0, -20, '#8f7a92', 0.85), rim(stick, '#ffffff', 8, 0.6));
    form(c, (q) => q.rect(-470, -36, 210, 72), '#c98f56', fade(0, 38, 0, -20, '#6a3f4c', 0.85));
    form(c, (q) => q.rect(-262, -36, 7, 72), '#f3cf86');
    form(c, [[-54, -36], [-8, -34], [8, -18], [10, 12], [-2, 34], [-62, 36], [-48, 20], [-60, 0], [-46, -18]], '#574a66', fade(10, 0, -30, 0, '#ff9a3c', glow));
    form(c, [[-20, -33], [-4, -31], [10, -16], [11, 12], [0, 32], [-18, 34], [-10, 14], [-22, -2], [-10, -18]], '#ffb347', fade(12, 0, -10, 0, '#fff0b0', 0.9 * glow));
  }, -0.2);
}
/** The thread from the cigarette to the candle of the lungs: tied with a bow, and on its tag stands what it is */
function thread(ctx, t, u, turn, { seat, wick }) {
  const a = [EMBER[0] - 96, EMBER[1] - 14];
  const b = [mix(seat[0], wick[0], 0.35), mix(seat[1], wick[1], 0.35)];
  const sway = 5 * Math.sin(t * 1.5);
  const line = spline([a, [mix(a[0], b[0], 0.24), 792 + sway], [mix(a[0], b[0], 0.52), 716 + sway], [mix(a[0], b[0], 0.82), 640 + sway], b], 140);
  const n = Math.max(2, Math.round(line.length * q4(lin(0, 0.7, u))));
  ctx.save();
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.strokeStyle = '#f7d27a';
  ctx.beginPath();
  line.slice(0, n).forEach((p, i) => (i ? ctx.lineTo(...p) : ctx.moveTo(...p)));
  ctx.stroke();
  ctx.restore();
  const bow = s2(lin(0.62, 1, u));
  if (bow > 0) scaled(ctx, ...b, 1.15 * bow, (c) => {
    for (const s of [-1, 1]) {
      form(c, (q) => blob(q, [[0, 0], [s * 34, -34], [s * 74, -30], [s * 70, 10], [s * 32, 14]]), '#f3b844', fade(s * 70, 14, 0, -20, '#a85c28', 0.7));
      form(c, (q) => blob(q, [[0, 4], [s * 14, 30], [s * 30, 78 + 4 * osc(t, 1, s)], [s * 12, 74], [0, 20]]), '#e09a30', fade(0, 80, 0, 10, '#8a4a28', 0.6));
    }
    form(c, (q) => q.ellipse(0, 0, 12, 14, 0, 0, 7), '#ffe19a');
  }, 0.12);
  const hangs = s2(lin(0.3, 0.75, u));
  if (hangs <= 0) return;
  const [x, y] = line[Math.round(line.length * 0.5)];
  const flip = Math.cos(Math.PI * turn);
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(0.07 * Math.sin(t * 1.5 + 1) + 0.25 * ring(lin(0, 1, u) * 1.2 - 0.4, 1.6, 3));
  form(ctx, (c) => c.rect(-2, 0, 4, 34), '#f7d27a');
  ctx.scale(Math.max(0.03, Math.abs(flip)) * hangs, hangs);
  form(ctx, [[-128, 58], [-104, 34], [104, 34], [128, 58], [128, 162], [-128, 162]], '#f7ead0', fade(0, 170, 0, 60, '#c99a86', 0.6));
  form(ctx, (c) => c.arc(0, 50, 7, 0, 7), '#5a4a74');
  if (flip > 0) type(ctx, 'LINK', 0, 140, { size: 88, align: 'center', color: '#3a2458' });
  else {
    type(ctx, 'PROOF', 0, 96, { size: 30, font: 'sans', weight: 700, sp: 7, align: 'center', color: '#8a6a86' });
    form(ctx, (c) => c.rect(-88, 136, 176, 4), '#b79aa2'); // the line for it stays empty
  }
  ctx.restore();
}

// ── 2.25 · the flame, big ──
/** (0, 0) = middle of the flame, 520 high · core 0..1 = the dark in it opens · fast 0..1 = wax and sparks run */
export function bigFlame(ctx, t, { core, fast, shade = 1 }) {
  const wag = 5 * Math.sin(t * 7.3) + 4 * Math.sin(t * 11.1);
  const alive = FLAME.map(([x, y, corner]) => [x + wag * clamp((120 - y) / 380) ** 1.4 * 2.4, y + 3 * Math.sin(t * 9 + x), corner]);
  halo(ctx, 0, 20, 1150, '#d9822c', 0.85 * shade, { grain: 0.4 });
  halo(ctx, 0, 40, 520, P.g2, 0.7, { grain: 0.35 });
  // the candle under it burns down in a hurry
  const age = 40 + ((t * 9 * fast) % 9);
  const h = 1500;
  candle(ctx, 0, 292 + ageAt(age) * h, h, { t, age, lit: 0, tone: 1, wide: 0.34, puddle: 0, run: clamp(0.3 + 0.5 * fast + 0.2 * Math.sin(t * 2)), view: 0.8 });
  form(ctx, limb([[0, 300], [2, 262], [-4, 214]], [8, 7, 5]), '#2a1226');
  sparks(ctx, t, fast);
  const outline = (c) => blob(c, alive);
  body(ctx, outline, '#ee8a26', fade(0, -260, 0, 60, '#c9541c', 0.85), fade(0, 270, 0, 120, '#5a5aa8', 0.7), rim(outline, '#ffd98a', 46, 0.75));
  if (core > 0) {
    const inner = alive.map(([x, y]) => [x * 0.62 * core, (y - 60) * 0.66 * core + 66]);
    faded(ctx, core * 5, () => form(ctx, (c) => blob(c, alive.map(([x, y]) => [x * 0.74, (y - 60) * 0.78 + 60])), '#ffc25a', fade(0, 230, 0, 40, '#f08a2a', 0.8)));
    ctx.save();
    clipTo(ctx, (c) => blob(c, inner));
    form(ctx, (c) => c.rect(-200, -300, 400, 640), '#3a1430', fade(0, 260, 0, -160, '#1a0a26', 0.85));
    for (let i = 0; i < 9; i++) { // something turns in there, like leaves
      const a = (i / 9) * 2 * Math.PI + t * 1.9;
      const [x, z] = [Math.sin(a) * 78, Math.cos(a)];
      const tall = 74 + 26 * Math.sin(i * 2.1 + t * 1.3);
      form(ctx, (c) => blob(c, [[x * 0.25, 130], [x * 0.7, 60 - tall * 0.3], [x, 40 - tall], [x * 1.16 + 9, 30 - tall], [x * 0.9 + 12, 70], [x * 0.3 + 6, 136]]), mixHex('#4a1a38', '#a5442a', clamp(0.5 + 0.5 * z)), fade(x, 40 - tall, x, 110, '#e8843a', 0.35 + 0.35 * z));
    }
    ctx.restore();
  }
}
const SPARKS = (() => {
  const random = prng(33);
  return Array.from({ length: 46 }, () => ({ x: (random() - 0.5) * 900, v: 420 + random() * 620, at: random() * 1400, r: 2.5 + random() * 4.5, w: random() * 9 }));
})();
function sparks(ctx, t, fast) {
  for (const { x, v, at, r, w } of SPARKS) {
    const y = 560 - ((t * v + at) % 1300);
    const a = clamp((560 - y) / 160) * clamp((y + 700) / 260) * fast;
    if (a <= 0.02) continue;
    faded(ctx, a, (c) => form(c, limb([[x * (0.5 + (560 - y) / 1800) + 18 * Math.sin(y / 90 + w), y], [x * (0.5 + (560 - y) / 1800) + 18 * Math.sin((y + 34) / 90 + w), y + r * 9]], [r, r * 0.3], 6), P.g2));
  }
}
export const flameWall = (ctx) => ground(ctx, 'b flame wall', (x, y) => clamp(0.12 + 0.75 * near(x, y, 960, 500, 640)), [[0, '#2c1b4c'], [0.4, '#5a2f5c'], [0.75, '#a8583c'], [1, '#d98a44']]);
export function flameRoom(ctx, t, options) {
  ctx.save();
  ctx.translate(960, 460);
  bigFlame(ctx, t, options);
  ctx.restore();
}
/** Where the fog hides the seam between the two pictures */
export const fogMiddle = (u) => mix(-900, W + 900, u);
/** A bank of fog rolls over the page from the left, u 0..1 */
export function fogBank(ctx, t, u) {
  for (let i = 0; i < 9; i++) {
    const tone = ['#c9b6bf', '#a898b8', '#d8c4c0'][i % 3];
    const puff = art(`b fog ${tone}`, 640, 640, (c) => {
      const g = c.createRadialGradient(320, 320, 20, 320, 320, 320);
      g.addColorStop(0, tone);
      g.addColorStop(0.5, `${tone}f0`);
      g.addColorStop(1, `${tone}00`);
      c.fillStyle = g;
      c.fillRect(0, 0, 640, 640);
    });
    const [long, high] = [1500 + 300 * Math.sin(i * 2.3), 460];
    ctx.drawImage(puff, fogMiddle(u) - long / 2 + 110 * Math.sin(i * 1.9 + 0.5) + 30 * Math.sin(t * 1.3 + i), -150 + i * 140 - high / 2 + 60, long, high);
  }
}
