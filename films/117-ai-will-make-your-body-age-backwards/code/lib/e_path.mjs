// 5.38 to 5.41: a path into the morning fog. A whole stretch of it is bright, two small fires wait before the stone 60, and far behind them a third light.
import { art, clamp, form, halo, H, lin, memo, mix, plate, prng, s2, scaled, soft, type, W } from '../../../../bausatz/index.mjs';
import { organ } from './chandelier.mjs';
import { blendOf, faded, lineOf, near, smooth } from './e_kit.mjs';
import { onRoad, perspective, road, stopDrawing } from './road.mjs';
import { body, fade, rim, you } from './signs.mjs';

export const PATH = perspective({ x: 760, y: 1150, half: 340 }, { x: 1372, y: 384, half: 7 }, [[0.66, 170], [0.36, -210]], 90);
export const FAR = [1372, 372]; // the place of the third light
const MORNING = [[0, '#8468b4'], [0.3, '#b98abc'], [0.58, '#ecae9e'], [0.85, '#f9cfa2'], [1, '#fde3b8']];
const sky = () => memo('e path sky', () => plate(W + 240, H + 240, (x, y) => 0.08 + 0.92 * near(x - 120, y - 120, FAR[0], FAR[1], 1050, 0.62, 1.15), MORNING, { grain: 0.28, seed: 71 }));
/** The land falls in four steps towards us; between the second and the third runs a brook */
const land = () => art('e path land', W + 240, 940, (c) => {
  c.translate(120, -260);
  const steps = [
    [[-120, 420], [260, 392], [640, 412], [1040, 384], [1500, 392], [2040, 410], '#cba6c4', '#fff0d2'],
    [[-120, 500], [300, 470], [760, 486], [1180, 452], [1640, 470], [2040, 450], '#b890ba', '#ffe2ba'],
    [[-120, 640], [360, 610], [820, 632], [1300, 596], [1700, 620], [2040, 596], '#a07cae', '#ffd2a4'],
    [[-120, 830], [340, 800], [860, 826], [1360, 784], [1760, 800], [2040, 776], '#83619c', '#ffc492'],
  ];
  steps.forEach(([a, b, d, e, f, g, tone, lit], i) => {
    const line = [[...a, 1], b, d, e, f, [...g, 1]];
    body(c, smooth([...line, [2040, 1260, 1], [-120, 1260, 1]]), tone, fade(1372, 360, 1000, 760 + i * 120, lit, 0.7), fade(-100, 1200, 300, 700, '#5d468a', 0.45 + i * 0.1));
  });
  const random = prng(8);
  for (let i = 0; i < 240; i++) { const y = 660 + 460 * random(); const x = -100 + random() * 2120; const tall = (y - 560) * 0.1; lineOf(c, [[x, y], [x + tall * 0.3 * (random() - 0.4), y - tall]], [[1 + tall * 0.05, random() < 0.5 ? '#ffd9ac' : '#6a4f94', 0.6]]); }
});
const fogArt = (key, seed) => soft(`e fog ${key}`, 1500, 300, (c) => { const random = prng(seed); for (let i = 0; i < 16; i++) form(c, (q) => q.ellipse(200 + random() * 1100, 130 + random() * 60, 140 + random() * 170, 26 + random() * 36, 0, 0, 7), '#fff1dc'); }, 40);
const fog = (c, key, seed, x, y, w, h, alpha) => faded(c, alpha, (q) => q.drawImage(fogArt(key, seed), x, y, w, h));
/** A wooden guidepost with a year of life on its board, h = px high, (x, y) = its foot, side = where the board points to */
function milestone(c, x, y, h, number, { side = 1 } = {}) {
  scaled(c, x, y, h / 100, (q) => {
    form(q, (p) => p.ellipse(-10, 0, 34, 5, 0, 0, 7), 'rgba(60,36,100,.4)');
    body(q, [[-5, 0], [5, 0], [4, -104], [-4, -104]], '#7a4a5c', fade(7, 0, -5, 0, '#ffd9a4', 0.8));
    const board = [[-34 * side, -98], [34 * side, -98], [50 * side, -76], [34 * side, -54], [-34 * side, -54]];
    body(q, board, '#a8644c', fade(50, -100, -30, -60, '#ffdca4', 0.9), rim(board, '#5c3048', 4, 0.6, { fall: 1 }));
    type(q, String(number), 3 * side, -62, { size: 44, align: 'center', color: '#fff6dc' });
  });
}
/** A small fire in the shape of an organ: 'eye' or 'lung', (x, y) = the ground, w = px across, on 0..1 */
function shapedFire(c, x, y, w, kind, on, t) {
  if (on > 0) halo(c, x, y - w * 0.5, w * 1.7, '#ffb23c', 0.85 * on, { grain: 0.3 });
  scaled(c, x, y, w / 100, (q) => {
    for (const [dx, r] of [[-22, 0.24], [20, -0.2]]) { q.save(); q.translate(dx, -5); q.rotate(r); form(q, (p) => p.roundRect(-34, -6, 68, 12, 6), '#4a2a4c', fade(0, 6, 0, -8, '#ff9e4a', 0.4 + 0.5 * on)); q.restore(); }
    if (on <= 0) return;
    q.globalAlpha *= clamp(on * 1.3);
    for (let i = 0; i < 7; i++) { const fx = -36 + i * 12; const tall = (34 + 13 * Math.sin(t * (5 + i * 0.7) + i * 2.4) + 16 * Math.sin((Math.PI * (i + 0.5)) / 7)) * on; form(q, smooth([[fx - 10, -10, 1], [fx - 8, -10 - tall * 0.5], [fx + 3 * Math.sin(t * 6 + i), -10 - tall, 1], [fx + 8, -10 - tall * 0.45], [fx + 10, -10, 1]]), i % 2 ? '#ffc24a' : '#ff9a34'); }
    const rise = -62 - 2 * Math.sin(t * 2.6);
    if (kind === 'eye') {
      form(q, smooth([[-52, rise, 1], [-24, rise - 25], [4, rise - 31], [28, rise - 22], [52, rise, 1], [26, rise + 22], [-2, rise + 28], [-28, rise + 20]]), '#ffd766', fade(0, rise + 28, 0, rise - 20, '#fff8dc', 0.9));
      stopDrawing(q, 0, rise, 104, 'eye', { t });
    } else organ(q, 'lung', 0, rise - 6, 104, { warm: 1, own: 1 });
  });
}
/** The bridge before the stone 60, only drawn with chalk so far. drawn 0..1 */
function chalkBridge(c, drawn) {
  if (drawn <= 0) return;
  const [low, high] = [0.79, 0.5];
  const over = (v, side) => { const [x, y, half] = onRoad(PATH, mix(low, high, v), side); return [x, y - half * 0.5 * Math.sin(Math.PI * v), half]; };
  const strokes = [];
  for (let i = 0; i <= 11; i++) { const [a, b] = [over(i / 11, -1.12), over(i / 11, 1.12)]; strokes.push([[a[0], a[1]], [b[0], b[1]]]); }
  for (const side of [-1.12, 1.12]) {
    strokes.push(Array.from({ length: 21 }, (_, i) => over(i / 20, side).slice(0, 2)));
    for (let i = 0; i <= 6; i++) { const [x, y, half] = over(i / 6, side); strokes.push([[x, y], [x, y - half * 0.6]]); }
    strokes.push(Array.from({ length: 21 }, (_, i) => { const [x, y, half] = over(i / 20, side); return [x, y - half * 0.6]; }));
  }
  strokes.forEach((line, i) => {
    const share = lin((i / strokes.length) * 0.7, (i / strokes.length) * 0.7 + 0.3, drawn);
    if (share <= 0) return;
    const part = line.length > 2 ? line.slice(0, 1 + Math.ceil(share * (line.length - 1))) : [line[0], line[1].map((v, k) => mix(line[0][k], v, share))];
    lineOf(c, part, [[9, '#fffaf0', 0.25], [4.6, '#fffdf6', 0.95]]);
    lineOf(c, part.map(([x, y]) => [x + 3, y + 2]), [[1.6, '#fffdf6', 0.6]]);
  });
}
/**
 * bright = [from, to, amount] the stretch of the path that shines (u of the road) · you50 0..1 · fires [eye, lung] 0..1 · chalk 0..1 · third 0..1 the light far away · older = u of your older self on the path or null · point 0..1 = the single point that is not the answer
 */
export function fogPath(ctx, t, { bright, you50, fires, chalk, third, older = null, olderSeen = 1, point = 0 }) {
  ctx.drawImage(sky(), -120, -120);
  halo(ctx, FAR[0], FAR[1] - 30, 420, '#fff3cf', 0.45, { grain: 0.35 });
  if (third > 0) {
    for (const [r, a] of [[190, 0.6], [110, 0.8]]) halo(ctx, FAR[0], FAR[1] - 46, r * (1.3 + 0.06 * Math.sin(t * 1.7)), '#ff9f3c', a * third, { grain: 0.25, op: 'source-over' });
    ctx.save();
    ctx.globalAlpha *= third;
    ctx.drawImage(soft('e third light', 260, 260, (c) => { form(c, (q) => q.arc(130, 130, 62, 0, 7), '#ffd873'); form(c, (q) => q.arc(130, 130, 36, 0, 7), '#fff8dc'); }, 12), FAR[0] - 130, FAR[1] - 176, 260, 260);
    ctx.restore();
  }
  ctx.drawImage(land(), -120, 260);
  road(ctx, PATH, { tone: '#a583b4', lit: '#ffe6bc', shade: '#6d5296', side: 1, dashes: 0 });
  const [from, to, amount] = bright;
  if (amount > 0) {
    halo(ctx, ...onRoad(PATH, (from + to) / 2).slice(0, 2), 520, '#ffcf6a', 0.5 * amount, { grain: 0.35, flat: 0.5 });
    faded(ctx, amount * 2, (q) => road(q, PATH, { from, to, tone: '#f4bd55', lit: '#fff6d2', shade: '#cf8a3c', side: 1, dashes: 0 }));
    for (let i = 0; i < 26; i++) { const u = mix(from, to, (i * 0.618) % 1); const [x, y, half] = onRoad(PATH, u, ((i * 0.37) % 1) * 1.6 - 0.8); const up = ((t * 0.35 + i * 0.13) % 1); faded(ctx, amount * 2, (q) => form(q, (c) => c.arc(x + 6 * Math.sin(t + i), y - up * half * 1.6, clamp(half * 0.045, 1.5, 7) * (1 - up), 0, 7), '#fffbe2')); }
  }
  fog(ctx, 'a', 4, 620 + 170 * Math.sin(t * 0.42), 330, 1500, 210, 0.75);
  fog(ctx, 'b', 9, -260 - 150 * Math.sin(t * 0.37), 380, 1500, 240, 0.8);
  if (older !== null) { const [x, y, half] = onRoad(PATH, older, 0); blendOf(ctx, olderSeen, () => {}, (q) => you(q, x, y, half * 4.6, { t, age: 70, yaw: 2, ph: t * 0.95, amp: 0.75, arms: { l: 'pocket', r: 'cane' }, l: 0.7, r: 0.8, top: 1, shade: 0.5 })); }
  const sixty = onRoad(PATH, 0.42, -2.9);
  milestone(ctx, sixty[0], sixty[1], sixty[2] * 2.9, 60);
  const [ex, ey, ew] = onRoad(PATH, 0.54, -4.6);
  const [lx, ly, lw] = onRoad(PATH, 0.53, 2.9);
  if (fires) { shapedFire(ctx, ex, ey, ew * 2.3, 'eye', fires[0], t); shapedFire(ctx, lx, ly, lw * 2.1, 'lung', fires[1], t); }
  chalkBridge(ctx, chalk);
  fog(ctx, 'c', 14, 900 + 200 * Math.sin(t * 0.4 + 1), 560, 1300, 200, 0.5);
  const fifty = onRoad(PATH, 0.86, -1.7);
  milestone(ctx, fifty[0], fifty[1], fifty[2] * 1.15, 50);
  if (you50 > 0) { const [x, y] = onRoad(PATH, 0.875, -0.45); const come = 1 - you50; blendOf(ctx, s2(lin(0, 0.4, you50)), () => {}, (q) => you(q, x - 90 * come, y + 60 * come, 520, { t, age: 50, yaw: 1.8, ph: 1.4 * you50, amp: Math.sin(Math.PI * you50) * 0.8, look: 0.12, nod: 0.2, arms: 'pocket', l: 0.15, r: 1, top: 0.8, shade: 0.6 })); }
  fog(ctx, 'd', 22, -500 + 220 * Math.sin(t * 0.36), 900, 1900, 300, 0.45);
  if (point > 0) { const [x, y] = onRoad(PATH, 0.4, 0); faded(ctx, point, (c) => form(c, (q) => q.arc(x, y, 9, 0, 7), '#fffbe2')); }
}
