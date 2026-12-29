// S.39 to S.42: the curtain of the morning, and the table at which your blood pressure is taken and treated.
import { circlePts, clamp, dress, form, halo, handShape, limb, LOOK, mix, P, personF, personS, scaled, spline } from '../../../../bausatz/index.mjs';
import { DOCTOR } from './a_places.mjs';
import { blot, cloud, cord, crownTree, faded, frameOf, hills, holed, lay, lineOf, motes, scenery, smooth, softly, step, TAU, tone, upTo } from './g_kit.mjs';
import { body, fade, rim, you } from './signs.mjs';
import { tablet } from './c_props.mjs';

// ── S.39 ──
export const CURTAIN = { x: 770, y: 40, w: 900, h: 790 }; // the opening of the tall window
export const CORD = { x: 606, y0: 24, y1: 800 }; // the golden cord you pull at, hangs straight down
const FLOOR = 880;
/** What lies outside: a clear morning over hills */
function morningOutside(c, t, { x, y, w, h }) {
  c.save();
  c.beginPath();
  c.rect(x, y, w, h);
  c.clip();
  scenery(c, 'morning', (q) => {
    lay(q, 1330, 470, 620, [[0, '#7f9ad0'], [0.35, '#c3b4d8'], [0.65, '#fbcf9f'], [1, '#fff8dc']], { base: 0.12, seed: 202 });
    form(q, circlePts(1330, 470, 74, 80), '#fff6cf', fade(1330, 550, 1330, 400, '#ffd070', 0.7));
    hills(q, [[600, 560, 590, '#a99ac8', '#ffe2b8'], [680, 640, 610, '#7f9ea8', '#fff0c0'], [760, 730, 720, '#5f8a84', '#ffe6a0']], [1330, 470]);
    for (const [px, py, size] of [[900, 760, 190], [1060, 744, 130], [1600, 742, 210], [1490, 736, 120]]) crownTree(q, px, py, size, { side: px < 1330 ? 1 : -1 });
  }, [1330, 470, 700, 0, 0.4]);
  cloud(c, 1010 + 7 * t % 400, 250, 300, { base: '#e9cbd2', side: 1 });
  cloud(c, 1560 + 4 * t % 300, 170, 240, { base: '#e9cbd2', side: -1, seed: 4 });
  c.restore();
}
/** The great curtain. open 0 = it hides the whole window, 1 = it hangs gathered at the right */
function curtain(c, t, open) {
  const { x, y, w, h } = CURTAIN;
  const left = mix(x - 46, x + w - 170, open);
  const right = x + w + 50;
  const folds = 11;
  const wide = (right - left) / folds;
  const sway = (i, v) => (7 + 13 * (1 - open)) * v * Math.sin(t * 1.7 - i * 0.7) + 16 * v * Math.sin(Math.PI * clamp(open)) * (1 - i / folds);
  for (let i = folds - 1; i >= 0; i--) {
    const a = left + i * wide;
    const b = a + wide * 1.12;
    const low = FLOOR - 4 + 8 * Math.sin(i * 1.9);
    const fold = [[a, y - 10], [b, y - 10], ...[0.35, 0.7, 1].map((v) => [b + sway(i + 1, v), mix(y, low, v)]), ...[1, 0.7, 0.35].map((v) => [a + sway(i, v), mix(y, low, v)])];
    const glow = 0.35 + 0.5 * Math.exp(-(((a + b) / 2 - 1330) ** 2) / 90000);
    form(c, fold, '#5f4aa0', fade(a, 0, a + wide * 0.75, 0, '#f2a184', step(glow)), fade(b, 0, b - wide * 0.5, 0, '#2f2670', 0.85));
  }
  const hem = [[left - 4, y - 10], ...[0.35, 0.7, 1].map((v) => [left - 4 + sway(0, v), mix(y, FLOOR - 4, v)])];
  lineOf(c, hem, [[13, '#ffe0a4', 0.95]]);
}
/** The room of the first morning. open 0..1 = the curtain, pull = px the cord has run, t */
export function curtainRoom(ctx, t, { open, pull = 0, reach = 0 }) {
  const w = CURTAIN;
  morningOutside(ctx, t, w);
  scenery(ctx, 'curtain wall', (c) => holed(c, [w], (q) => {
    lay(q, 1240, 500, 900, [[0, '#251f66'], [0.45, '#4a3c92'], [0.8, '#8a62a8'], [1, '#c98a9c']], { base: 0.12, seed: 203 });
    form(q, [[-140, FLOOR], [2060, FLOOR], [2060, 1210], [-140, 1210]], '#3a3182', fade(1200, FLOOR, 1100, 1100, '#8a62a8', 0.6));
    for (const [px, low] of [[120, 1080], [420, 1080], [760, 1080], [1100, 1080], [1440, 1080], [1780, 1080]]) lineOf(q, [[960 + (px - 960) * 0.86, FLOOR], [960 + (px - 960) * 1.5, 1210]], [[4, '#2a2468', 0.7]]);
    form(q, [[-140, FLOOR - 40], [2060, FLOOR - 40], [2060, FLOOR], [-140, FLOOR]], '#4a3c92', fade(0, FLOOR - 40, 0, FLOOR - 22, '#c98a9c', 0.8));
  }));
  // the light that comes in: over the wall at the left and over the floor
  const edge = mix(w.x, w.x + w.w - 170, open);
  const lit = step(open * 1.25, 24);
  if (open > 0.005) {
    faded(ctx, 0.62 * lit, (c) => scenery(c, 'curtain lit', (q) => holed(q, [w], (p) => lay(p, 1100, 520, 1150, [[0, '#7a5aa8'], [0.45, '#c98aa4'], [0.8, '#f8bd90'], [1, '#ffe9bc']], { base: 0.2, seed: 204 })), [1100, 520, 1100, 0.3, 0.7]));
    const beam = [[w.x, FLOOR + 2], [edge, FLOOR + 2], [mix(w.x - 760, w.x + w.w - 650, open), 1210], [w.x - 760, 1210]];
    form(ctx, beam, '#ffd796', fade(w.x + 200, FLOOR, w.x - 300, 1210, '#fff6d6', 0.75));
    faded(ctx, 0.5, (c) => { for (const s of [0.33, 0.66]) if (edge > w.x + s * w.w * 0.9) lineOf(c, [[w.x + s * w.w * 0.9, FLOOR + 2], [w.x - 760 + s * (w.w + 280), 1210]], [[13, '#a8709c']]); });
  }
  frameOf(ctx, w, { wood: '#6a4f9e', lit: '#ffd9a0', across: [0.5], down: [0.42], sill: 34 });
  // rail
  lineOf(ctx, [[w.x - 110, 44], [w.x + w.w + 120, 44]], [[22, '#5a3a5c'], [8, '#ffcf8c', 0.9]]);
  for (const px of [w.x - 112, w.x + w.w + 122]) body(ctx, circlePts(px, 44, 24, 40), '#c98a34', fade(px + 20, 60, px - 10, 30, P.g1, 0.8));
  curtain(ctx, t, open);
  // cord with its tassel, you pull it down hand over hand
  const c0 = CORD;
  const low = c0.y1 + reach;
  form(ctx, [[c0.x - 44, 20], [w.x - 100, 34], [w.x - 100, 54], [c0.x - 44, 44]], '#5a3a5c');
  body(ctx, circlePts(c0.x + 14, 40, 26, 40), '#c98a34', fade(c0.x + 40, 60, c0.x, 26, P.g1, 0.8));
  cord(ctx, spline([[c0.x, 40], [c0.x + 2 * Math.sin(t * 2), 400], [c0.x + 5 * Math.sin(t * 2.2), low]], 14), 15, { slide: pull });
  scaled(ctx, c0.x + 5 * Math.sin(t * 2.2), low, 1, (c) => {
    body(c, smooth([[-14, 0], [14, 0], [20, 26], [0, 38], [-20, 26]]), '#d99a3a', fade(24, 0, -8, 20, P.g1, 0.85));
    for (let i = -3; i <= 3; i++) lineOf(c, [[i * 5, 32], [i * 8, 96 + 5 * Math.cos(i * 2)]], [[7, i % 2 ? '#c98a34' : '#f0bc5c']]);
  }, 0.05 * Math.sin(t * 2.2));
  if (open > 0.01) faded(ctx, open, (c) => motes(c, t, { x: 480, y: 220, w: 900, h: 780 }, 34));
}
/** You at the cord. pull = hand over hand, in full grips */
export function puller(ctx, t, { grip, open }) {
  const [x, y, h] = [452, 1046, 850];
  const share = grip % 1;
  const [high, low] = [mix(900, 640, softly(0, 1, share)), mix(640, 900, softly(0, 1, share))];
  const flip = Math.floor(grip) % 2;
  const swap = flip ? [low, high] : [high, low];
  blot(ctx, x - 90 - 40 * open, y - 6, 280, 34, '#1d1858', 0.7);
  const across = 100 * (CORD.x - x) / h * 10;
  you(ctx, x, y, h, { t, yaw: 1.32, age: 60, stoop: 0.2 + 0.05 * Math.sin(Math.PI * 2 * grip), lean: 10 * Math.sin(Math.PI * share), nod: 0.35, arms: { l: [across / 0.88 + 6, 6, swap[0]], r: [across / 0.88 - 8, -10, swap[1]] }, l: 0.12, r: 0.35 + 0.65 * step(open), top: 0.2 + 0.5 * step(open), shade: 0.7, dark: 0.35 * (1 - open) });
}

// ── S.40 to S.42 ──
export const TABLE = { back: 742, front: 858, skirt: 930 }; // heights of the edges of the table top
export const GAUGE = [868, 566, 132]; // the round dial: middle and radius
export const FOLDER = [1290, 792, 330]; // middle of the stack on the table and its width
const PANE = { x: 560, y: 70, w: 800, h: 500 };
const FAMILY = [[dress('plum', 'brown', { hair: '#241a48' }), 'bun', 0.6], [dress('slate', 'tan', { hair: '#5a3a5c' }), 'short', 0.3], [dress(['#3f8f8a', '#c8f0d8', '#23506a'], 'light', { hair: '#8a4a34' }), 'curl', -0.4], [dress(['#c46a8a', '#ffd0c8', '#6a2f62'], 'deep', { hair: '#171238' }), 'short', -0.7]];
/** The garden behind the window with your family at the table. lit 0..1 = the lanterns above them shine */
function garden(ctx, t, lit) {
  const { x, y, w, h } = PANE;
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  scenery(ctx, 'garden', (c) => {
    lay(c, 1120, 210, 560, [[0, '#8fa4d8'], [0.4, '#d0bcd8'], [0.7, '#fbd0a4'], [1, '#fff6d8']], { base: 0.2, seed: 205 });
    hills(c, [[380, 340, 390, '#9fb0c4', '#fff0c8'], [460, 440, 450, '#74a096', '#fff0b8'], [520, 510, 516, '#5a8a74', '#f8e8a0']], [1120, 210]);
    crownTree(c, 640, 540, 380, { side: 1 });
    crownTree(c, 1300, 520, 250, { side: -1 });
  }, [1160, 300, 700, 0.08, 0.4]);
  halo(ctx, 1160, 400, 360, '#ffd98a', 0.75 * lit, { grain: 0.4 });
  const nodIn = (i) => 0.12 * Math.sin(t * 1.6 + i * 1.9);
  [1056, 1132, 1216, 1290].forEach((px, i) => personF(ctx, px, 590 + (i % 3 ? 0 : 6), 250, { t: t + i * 1.3, look: FAMILY[i][0], hair: FAMILY[i][1], turn: FAMILY[i][2], nod: nodIn(i), arms: 'down', raise: 0.35 * lit, l: i < 2 ? 0.2 : 0.7, r: i < 2 ? 0.7 : 1, shade: 0.5 }));
  body(ctx, smooth([[1016, 490, 1], [1400, 490, 1], [1400, 580, 1], [1240, 572], [1130, 580], [1060, 572], [1006, 580, 1]]), '#efe0d4', fade(1360, 480, 1040, 560, '#fffaf0', 0.8), fade(1160, 590, 1160, 500, '#a886b0', 0.6));
  for (const [px, r, base] of [[1060, 13, '#d0663a'], [1110, 17, '#f0bc5c'], [1200, 12, '#8a5aa0'], [1270, 16, '#f3dfb8']]) form(ctx, (c) => c.ellipse(px, 485, r, r * 0.8, 0, 0, TAU), base, fade(px + r, 473, px - r, 493, '#fff0c8', 0.8));
  // a string of lanterns
  const line = (s) => [850 + 480 * s, 180 + 74 * Math.sin(Math.PI * s) + 3 * Math.sin(t + s * 5)];
  lineOf(ctx, Array.from({ length: 13 }, (_, i) => line(i / 12)), [[3, '#5a3a62']], { curved: true });
  for (let i = 1; i < 12; i += 2) {
    const [lx, ly] = line(i / 12);
    const on = step(softly(i / 18, 0.4 + i / 18, lit));
    halo(ctx, lx, ly + 15, 64, '#ffd070', 0.9 * on, { grain: 0.3 });
    form(ctx, circlePts(lx, ly + 15, 14, 24), tone('#a884ac', '#ffcf62', on), fade(lx, ly + 30, lx, ly, '#fff7d8', 0.4 + 0.5 * on));
  }
  ctx.restore();
}
/** The dial of the blood pressure meter. value 0..1 = where the needle stands, high 0..1 = the upper part of its scale glows */
function gauge(c, value, high, t) {
  const [x, y, r] = GAUGE;
  form(c, [[x - 22, y + r - 6], [x + 22, y + r - 6], [x + 34, 792], [x - 34, 792]], '#5a4392', fade(x + 34, 0, x - 10, 0, '#ffcf9a', 0.7));
  form(c, (q) => q.ellipse(x, 794, 104, 22, 0, 0, TAU), '#4a3786', fade(x + 100, 780, x - 40, 800, '#ffcf9a', 0.75));
  body(c, circlePts(x, y, r, 90), '#c98a34', fade(x + r, y - r, x - r * 0.4, y + r * 0.3, P.g0, 0.9), fade(x - r, y + r, x, y, '#6a3a3c', 0.8));
  body(c, circlePts(x, y, r * 0.84, 90), '#fff1d8', fade(x - r, y + r, x + r * 0.2, y - r * 0.2, '#c9a6b8', 0.6));
  const at = (v, d) => { const a = Math.PI * (0.8 + 1.4 * v); return [x + d * Math.cos(a), y + d * Math.sin(a)]; };
  lineOf(c, Array.from({ length: 16 }, (_, i) => at(0.66 + 0.34 * (i / 15), r * 0.66)), [[r * 0.13, tone('#d8b09a', '#e0702c', high)]], { curved: true, cap: 'butt' });
  for (let i = 0; i <= 20; i++) lineOf(c, [at(i / 20, r * (i % 5 ? 0.68 : 0.6)), at(i / 20, r * 0.75)], [[i % 5 ? 3 : 6, '#3a2a6c']]);
  const v = value + 0.008 * Math.sin(t * 7.5) * (value > 0.05);
  const [tx, ty] = at(v, r * 0.66);
  const [bx, by] = at(v, -r * 0.16);
  lineOf(c, [[bx + 3, by + 6], [tx + 3, ty + 6]], [[7, '#c9a6b8']]);
  lineOf(c, [[bx, by], [tx, ty]], [[8, '#2a1f5c']]);
  form(c, circlePts(x, y, r * 0.09, 30), '#c98a34', fade(x + 10, y - 10, x - 8, y + 6, P.g0, 0.8));
}
/** A folder that lies on the table, k-th from below; come 0..1 = it slides in from the right */
function folder(c, k, come, colour, lit) {
  if (come <= 0) return;
  const [x, y, w] = FOLDER;
  const [cx, cy] = [x + 13 * Math.sin(k * 2.2) + 760 * (1 - come), y - k * 17];
  const top = [[cx - w * 0.46, cy + 26], [cx - w * 0.38, cy - 30], [cx + w * 0.43, cy - 30], [cx + w * 0.5, cy + 26]];
  form(c, [top[0], top[3], [top[3][0], top[3][1] + 15], [top[0][0], top[0][1] + 15]], '#f3e4d4', fade(cx + w * 0.5, 0, cx - w * 0.2, 0, '#fffaf0', 0.7));
  form(c, [[top[0][0], cy + 38], [top[3][0], cy + 38], [top[3][0], cy + 44], [top[0][0], cy + 44]], colour);
  body(c, top, colour, fade(cx + w * 0.5, cy - 30, cx - w * 0.3, cy + 26, lit, 0.7));
  form(c, [[cx - w * 0.2, cy - 14], [cx + w * 0.12, cy - 14], [cx + w * 0.13, cy + 6], [cx - w * 0.22, cy + 6]], '#fff1d8');
}
/**
 * The table of the check-up. needle 0..1, high 0..1 = the reading is high, squeeze 0..1 = air in the cuff, treat 0..1 = glass and tablet are pushed over to you,
 * family 0..1 = the lanterns outside, write 0..1 = the doctor writes, noddle = her nod, folders [0..1, …], palm 0..1 = her hand lies on them
 */
export function checkup(ctx, t, { needle, high, squeeze, treat, family, write, noddle, folders, palm }) {
  garden(ctx, t, family);
  scenery(ctx, 'checkup wall', (c) => {
    holed(c, [PANE], (q) => lay(q, 960, 330, 980, [[0, '#7a62b4'], [0.35, '#b286bc'], [0.65, '#eeaf9e'], [1, '#ffe2b4']], { base: 0.16, seed: 206 }));
    frameOf(c, PANE, { wood: '#8462a8', lit: '#fff0c8', across: [0.33, 0.67], down: [], sill: 36 });
    // a shelf with jars at the left, a coat hook at the right
    for (const [px, w] of [[90, 330], [1510, 300]]) form(c, [[px, 236], [px + w, 236], [px + w, 254], [px, 254]], '#7a5a9c', fade(0, 236, 0, 252, '#ffe2b0', 0.8));
    for (const [px, h, base] of [[130, 96, '#5a8a9c'], [212, 70, '#c9772f'], [290, 116, '#7f62b0'], [364, 62, '#5a8a74'], [1560, 84, '#c9772f'], [1640, 118, '#5a72b4'], [1720, 66, '#a8609c']]) body(c, (q) => q.roundRect(px - 28, 236 - h, 56, h, 12), base, fade(px < 900 ? px + 28 : px - 28, 0, px, 0, '#ffe8c0', 0.85));
  }, [960, 330, 1050, 0.34, 0.74]);
  you(ctx, 372, 1200, 1060, { t, yaw: 0.62, age: 60, sit: 1, stoop: 0.22, look: 0.2, nod: -0.25 + 0.3 * family, arms: { l: 'pocket', r: [170, -90, 330] }, l: 0.25, r: 1, top: 0.5, shade: 0.55 });
  // the cuff around your upper arm, and its hose
  scaled(ctx, 322, 668, 1, (c) => {
    const fat = 1 + 0.13 * squeeze;
    const shape = smooth([[-50 * fat, -48, 1], [0, -54], [50 * fat, -46, 1], [58 * fat, 0], [50 * fat, 48, 1], [0, 56], [-50 * fat, 48, 1], [-58 * fat, 0]]);
    body(c, shape, '#3a62c0', fade(60, -40, -16, 16, '#cfe0ff', 0.85), fade(-60, 50, 10, -10, '#1d2a7c', 0.9), rim(shape, '#1d2a7c', 8, 0.5));
    form(c, (q) => q.roundRect(-4, -47, 24, 96, 5), '#e8d8e4', fade(22, 0, -4, 0, '#fffaf0', 0.8));
  }, 0.12);
  // the doctor sits at the other end
  personS(ctx, 1640, 1240, 1080, { t, look: DOCTOR, hair: 'bun', flip: true, sit: 1, arms: 'none', bow: 0.12 + 0.05 * noddle, nod: -0.2 - 0.6 * noddle - 0.1 * write, l: 0.1, r: 1, shade: 0.6, front: 0.7 });
  // table
  const { back, front, skirt } = TABLE;
  scenery(ctx, 'checkup table', (c) => {
    form(c, [[-140, skirt - 10], [2060, skirt - 10], [2060, 1210], [-140, 1210]], '#4a3786', fade(960, skirt, 960, 1210, '#2a2068', 0.8));
    form(c, [[-140, front], [2060, front], [2060, skirt], [-140, skirt]], '#8a5a86', fade(960, front, 960, skirt, '#f0b08c', 0.5));
    form(c, [[-140, back], [2060, back], [2060, front], [-140, front]], '#e0a08c', fade(1000, back, 860, front, '#fff0cc', 0.9), fade(-140, back, 520, back, '#8a5a96', 0.6), fade(2060, back, 1500, back, '#a8709c', 0.55));
  }, [960, 800, 1100, 0.12, 0.5]);
  lineOf(ctx, [[-140, front], [2060, front]], [[7, '#fff3d4', 0.9]]);
  // your forearm on the table lies over it
  tableArm(ctx, t);
  const [gx] = GAUGE;
  lineOf(ctx, [[356, 716], [400, 812], [560, 842], [720, 812], [gx - 60, 794]], [[13, '#2a2068'], [5, '#7a8adc', 0.8]], { curved: true });
  blot(ctx, gx - 60, 802, 190, 20, '#6a3a74', 0.6);
  gauge(ctx, needle, step(high), t);
  // a glass of water and one tablet, pushed over to you
  if (treat > 0) {
    const x = 1060 + 560 * (1 - treat);
    blot(ctx, x - 26, 816, 130, 16, '#6a3a74', 0.6);
    form(ctx, (c) => c.ellipse(x + 10, 812, 104, 20, 0, 0, TAU), '#7f62b0', fade(x + 110, 800, x - 30, 820, '#ffe2c0', 0.8));
    const glass = [[x - 42, 690], [x + 26, 690], [x + 20, 808], [x - 36, 808]];
    form(ctx, glass, '#b8cdea', fade(x + 26, 690, x - 30, 780, '#ffffff', 0.9));
    const sway = 3 * Math.sin(t * 5) * (1 - softly(0.5, 1, treat)) + 1.2 * Math.sin(t * 2);
    form(ctx, [[x - 40, 726 - sway], [x + 24, 726 + sway], [x + 20, 805], [x - 36, 805]], '#6f9ade', fade(x + 26, 730, x - 20, 800, '#e6f4ff', 0.8));
    tablet(ctx, x + 72, 806, 26, { tilt: 0.42, turn: 0.4, light: [0.6, -0.8] });
  }
  folders.forEach((come, k) => folder(ctx, k, come, ['#c9772f', '#8a5aa8', '#4a72c8'][k], ['#ffe2a8', '#f0c8f0', '#cfe0ff'][k]));
  doctorArm(ctx, t, { write, palm });
}
/** Your forearm on the table, in the sleeve of the raincoat */
function tableArm(ctx, t) {
  const [coat, lit, dark] = LOOK.yellow.coat;
  blot(ctx, 520, 812, 170, 20, '#6a3a74', 0.6);
  handShape(ctx, LOOK.yellow, 664, 792 + Math.sin(t * 1.8), 0.1, 1, 1.05);
  const sleeve = smooth(limb([[372, 772], [470, 776], [634, 786]], [44, 46, 34], 16));
  body(ctx, sleeve, coat, fade(560, 736, 540, 790, lit, 0.9), fade(500, 830, 510, 770, dark, 0.8));
}
/** Her arm over the table: it writes on a pad, or lies on the folders */
function doctorArm(ctx, t, { write, palm }) {
  const [coat, lit, dark] = DOCTOR.coat;
  const pad = [[1346, 806], [1372, 764], [1500, 764], [1498, 806]];
  const away = 1 - palm;
  if (away > 0) {
    form(ctx, pad, '#fff4dc', fade(1500, 764, 1360, 800, '#c9a6b8', 0.5));
    for (let i = 0; i < 3; i++) lineOf(ctx, upTo(Array.from({ length: 10 }, (_, k) => [1376 - i * 5 + k * 10, 776 + i * 10 + 2 * Math.sin(k * 2.2 + i)]), write * 3 - i), [[3, '#3a2a6c']]);
  }
  const scribble = write > 0.02 && write < 1 ? 1 : 0;
  const hand = [mix(1440 + 8 * Math.sin(t * 13) * scribble, 1330, palm), mix(770 + 3 * Math.sin(t * 19) * scribble, 742, palm)];
  if (away > 0.4) lineOf(ctx, [[hand[0] - 30, hand[1] + 14], [hand[0] + 12, hand[1] - 48]], [[9, '#2a1f5c'], [3, '#f0bc5c']]);
  handShape(ctx, DOCTOR, ...hand, mix(2.85, 3.0, palm), 1, 1.1);
  const wrist = [hand[0] + 34, hand[1] - 10];
  const sleeve = smooth(limb([[1652, 584], [mix(1624, 1590, palm), 752], wrist], [58, 50, 34], 16));
  body(ctx, sleeve, coat, fade(1700, 560, 1590, 700, lit, 0.9), fade(1520, 800, 1540, 730, dark, 0.8), rim(sleeve, dark, 12, 0.4));
}
