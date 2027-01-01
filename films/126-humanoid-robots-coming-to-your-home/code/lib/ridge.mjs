// The mountain ridge that is a curve. Rows 1.59 to 1.63 in part 1b, and again 5.12, 5.13 in part 5a, where it goes on growing.
//
//   ridge(ctx, t, { tilt: -1 … 1 })      the whole picture. −1 = it falls to the right (1.59), 1 = it rises to the right (1.60)
//   ridge(ctx, t, { tilt: 1, …HOME })    5.12, 5.13: HOME(grow) = seen from far below, cold blue, warm light only at the top
//
// Options   tilt −1..1 · grow 0..1 = behind the ridge the last peak rises until it leaves the picture at the top (BEING THERE) · light 0 = evening gold … 1 = cold blue, warm only at the summits
//           labels { can, people } 0..1 = the two signs of 1.59 · names { dishes, laundry, bathroom, being } 0..1 = the signs of 5.12 on their hills
//           hikers 0..1 = how many of them are there, false = none · cam { x, y, z } = where the camera is (px, zoom), {} = still · over(c) = more, painted in front of the slope and behind the grass
//           calm = true: 5.12, a quiet night: far ranges of which none is like the other, soft folds in the slope, light only on the tips of the grass
// Points    ridgeAt(x, o) → { x, y, angle } on the crest under px x, o = the same options · summit(o) → { x, y } the highest point of the ridge · peak(o) → { x, y } the top of BEING THERE:
//           there sit the two of 5.12, its warm light is the start of the golden ring in 5.14 · crest(o) → [[x, y], …] the whole line, 97 points from left to right:
//           for the way in of 5.12 morph the folds of the empty glove into it with morph(fold, crest(o), u) · slope(u, o) = a place on the way up to BEING THERE, u 0..1, with the angle of the ground: there the giant of 5.13 walks
//           sign(ctx, x, y, text, { size, share, arrow, turn }) = a trail sign on its post, also used in 1.61 to 1.63
// Everything hangs on t and the options only, all sizes are px of the picture, 1920 × 1080.
import { art, blob, circlePts, clamp, dress, form, H, halo, limb, mix, mixHex, orb, P, personF, plate, prng, rgba, s2, sh, type, W, widthOf } from '../../../../bausatz/index.mjs';

const COUNT = 97;
const X0 = -120;
const X1 = W + 120;
/** Height over the valley, 0..1, for the falling and the rising ridge: they are not mirror images, a mountain never is */
const FALLS = [[0, 0.8], [0.1, 0.97], [0.17, 0.92], [0.27, 0.74], [0.36, 0.69], [0.47, 0.5], [0.57, 0.45], [0.68, 0.28], [0.78, 0.25], [0.88, 0.13], [1, 0.1]];
const RISES = [[0, 0.08], [0.12, 0.13], [0.22, 0.24], [0.33, 0.27], [0.43, 0.43], [0.54, 0.48], [0.64, 0.68], [0.73, 0.74], [0.82, 0.95], [0.9, 0.98], [1, 0.82]];
const along = (keys, u) => {
  const i = Math.max(0, keys.findIndex(([at]) => at >= u) - 1);
  const [[a, from], [b, to]] = [keys[i], keys[i + 1]];
  return mix(from, to, s2(clamp((u - a) / (b - a))));
};
const rough = (() => { const r = prng(159); return Array.from({ length: COUNT }, (_, i) => (i % 3 ? 0.55 : 1) * (r() - 0.5)); })();
const FOOT = 905;
const HIGH = 640;
/** Height of the crest at u 0..1. While it tips, the land swings round the middle like a board */
function heightAt(u, { tilt = -1 } = {}) {
  const rise = (tilt + 1) / 2;
  const swing = 0.1 * Math.sin(Math.PI * rise) * Math.cos(Math.PI * u);
  return mix(along(FALLS, u), along(RISES, u), rise) + swing;
}
export const crest = (o = {}) => Array.from({ length: COUNT }, (_, i) => {
  const u = i / (COUNT - 1);
  return [mix(X0, X1, u), FOOT - HIGH * heightAt(u, o) + 26 * rough[i] * (0.4 + heightAt(u, o))];
});
export function ridgeAt(x, o = {}) {
  const line = crest(o);
  const place = clamp((x - X0) / (X1 - X0)) * (COUNT - 1);
  const i = Math.min(COUNT - 2, Math.floor(place));
  const [a, b] = [line[i], line[i + 1]];
  return { x, y: mix(a[1], b[1], place - i), angle: Math.atan2(b[1] - a[1], b[0] - a[0]) };
}
export function summit(o = {}) {
  const [x, y] = crest(o).reduce((best, point) => (point[1] < best[1] ? point : best));
  return { x, y };
}
/** BEING THERE: a peak behind everything, its foot wide, its top above the picture when it has grown */
const PEAK = { x: 1180, wide: 1500 };
export function peak({ grow = 0 } = {}) {
  return { x: PEAK.x, y: mix(980, 130, s2(grow)) };
}
const flank = [[-0.5, 0], [-0.41, 0.09], [-0.33, 0.21], [-0.25, 0.32], [-0.19, 0.47], [-0.12, 0.62], [-0.075, 0.8], [-0.02, 0.96], [0, 1], [0.03, 0.95], [0.08, 0.78], [0.15, 0.64], [0.2, 0.46], [0.29, 0.31], [0.38, 0.17], [0.5, 0]];
const peakLine = (o) => { const top = peak(o); return flank.map(([dx, v]) => [PEAK.x + dx * PEAK.wide, mix(FOOT + 60, top.y, v)]); };
/** A place on the way up, u 0 = foot on the left … 1 = the top */
export function slope(u, o = {}) {
  const line = peakLine(o).slice(0, 9);
  const place = clamp(u) * 8;
  const i = Math.min(7, Math.floor(place));
  const [a, b] = [line[i], line[i + 1]];
  return { x: mix(a[0], b[0], place - i), y: mix(a[1], b[1], place - i), angle: Math.atan2(b[1] - a[1], b[0] - a[0]) };
}
/** The options of 5.12 and 5.13 */
export const HOME = (grow = 0) => ({ tilt: 1, light: 1, grow, hikers: false, low: 0.42, calm: true });

// ── painting ──
const sky = (light) => art(`ridge sky ${light}`, W + 240, H + 60, (c) => {
  const warm = [[0, '#3a2b6e'], [0.3, '#8a5a92'], [0.55, '#e08f6a'], [0.78, '#ffc66e'], [1, '#fff0b8']];
  const cold = [[0, '#0f1a4e'], [0.35, '#24408c'], [0.62, '#4f78b8'], [0.82, '#a9b8d8'], [1, '#ffe2a6']];
  c.drawImage(plate(W + 240, H + 60, (x, y) => clamp(0.1 + 0.62 * (y / 900) + (light ? 0.1 : 0.42) * Math.exp(-((Math.hypot((x - 1130) * 0.7, y - 640) / 430) ** 2))), light ? cold : warm, { grain: 0.17, seed: 91 + light }), 0, 0);
});
/** Far ranges, one behind the other, each a little lighter */
const range = (n, light) => art(`ridge range ${n} ${light}`, W + 480, 620, (c) => {
  const r = prng(300 + n);
  const points = [[0, 640, 1]];
  for (let x = -20; x < W + 520; x += 96) points.push([x, 210 + n * 90 + 150 * (r() - 0.5) * (1 - 0.2 * n) + (Math.round(x / 96) % 2 ? 46 : -20)]);
  points.push([W + 480, 640, 1]);
  const tone = light ? ['#5d7fbe', '#4166a8', '#2f4f93'][n] : ['#e39a78', '#bd718a', '#8a548f'][n];
  form(c, (q) => { q.moveTo(-20, 640); for (const [x, y] of points.slice(1, -1)) q.lineTo(x, y); q.lineTo(W + 500, 640); q.closePath(); }, tone, sh(0, 640, 0, 330 + 80 * n, light ? '#a9b8d8' : '#ffd08a', 0.7), sh(0, 120 + n * 90, 0, 330 + n * 90, light ? '#ffe2a6' : '#ffe9b0', 0.55));
});
/** The same ranges with peaks of every width and height, long shoulders between them */
const quietRange = (n) => art(`ridge quiet range ${n}`, W + 480, 620, (c) => {
  const r = prng(640 + 7 * n);
  const points = [];
  for (let x = -60, up = n % 2; x < W + 560; up = 1 - up) {
    const big = r() ** 1.6;
    points.push([x, 250 + n * 88 + (up ? -26 - (128 - 22 * n) * big : 22 + 30 * r())]);
    if (r() > 0.45) points.push([x + 40 + 40 * r(), points.at(-1)[1] + (up ? 26 + 34 * r() : 8 - 26 * r())]); // a shoulder
    x = points.at(-1)[0] + 52 + 150 * r() * (0.5 + big);
  }
  const tone = ['#5d7fbe', '#4166a8', '#2f4f93'][n];
  form(c, (q) => { q.moveTo(-60, 640); for (const [x, y] of points) q.lineTo(x, y); q.lineTo(W + 700, 640); q.closePath(); }, tone, sh(0, 640, 0, 330 + 80 * n, '#a9b8d8', 0.7), sh(0, 96 + n * 90, 0, 316 + n * 90, '#ffe2a6', 0.5));
});
/** A mountain body under a line of points: its lit side looks to the sun, facets run down from the crest. spurs 0..1 = how hard they stand out */
function mountain(c, line, { base, dark, lit, ground = H + 60, facets = 8, sun = 1130, seed = 5, spurs = 1 }) {
  const top = Math.min(...line.map(([, y]) => y));
  const outline = (q) => { q.moveTo(line[0][0], ground); for (const point of line) q.lineTo(...point); q.lineTo(line.at(-1)[0], ground); q.closePath(); };
  form(c, outline, base, sh(0, ground, 0, mix(top, ground, 0.25), dark, 0.9), sh(0, top - 10, 0, top + 300, lit, 0.35));
  c.save();
  c.beginPath();
  outline(c);
  c.clip();
  const r = prng(seed);
  for (let i = Math.floor(facets / 2); i < line.length; i += facets) { // spurs run down from the crest: light on the side that looks to the sun, dark on the other
    const [x, y] = line[i];
    const reach = (ground - y) * (0.62 + 0.3 * r());
    const lean = (0.5 - r()) * 0.3 * reach;
    const spur = [[x, y], [x + 0.25 * lean + 16, y + 0.24 * reach], [x + 0.5 * lean - 14, y + 0.52 * reach], [x + lean + 8, y + reach]];
    const side = (d) => { const [ex, ey] = line[clamp(i + d * Math.ceil(0.52 * facets), 0, line.length - 1)]; return [...spur, [mix(ex, spur[2][0], 0.12), mix(ey, spur[2][1], 0.8)], [ex, ey]]; };
    const toSun = x < sun ? 1 : -1;
    form(c, side(-toSun), rgba(dark, 0.34 * spurs), sh(x, y, x - toSun * 170, y + 0.5 * reach, dark, 0.3 * spurs));
    form(c, side(toSun), rgba(lit, 0.1 * spurs), sh(x, y, x + toSun * 60, y + 0.75 * reach, lit, 0.5 * spurs));
  }
  c.restore();
  // the edge of light on the crest
  c.lineWidth = 7;
  c.lineJoin = 'round';
  c.strokeStyle = lit;
  c.beginPath();
  line.forEach(([x, y], i) => c[i ? 'lineTo' : 'moveTo'](x, y + 2));
  c.stroke();
}
/** A trail sign on its post. (x, y) = foot of the post, size = height of the letters, share 0..1 = it has been put up, arrow 'right' | 'up' | null, high = length of the post */
export function sign(ctx, x, y, text, { size = 44, share = 1, arrow = null, turn = 0, high = 150, colours = ['#c48a56', '#5a2f48', '#ffe9b0'], ink = '#2b1a4e', sub = null } = {}) {
  if (share <= 0) return;
  const style = { size, font: 'sans', weight: 700, sp: 0.05 * size };
  const wide = widthOf(ctx, text, style) + 1.5 * size + (arrow ? 1.35 * size : 0);
  const tall = 1.75 * size + (sub ? 0.95 * size : 0);
  const up = 1 - (1 - share) ** 3;
  ctx.save();
  ctx.translate(x, y + (1 - up) * (high + tall + 40));
  ctx.rotate(turn);
  form(ctx, [[-0.16 * size, 10], [0.16 * size, 10], [0.14 * size, -high - 0.5 * tall], [-0.14 * size, -high - 0.5 * tall]], colours[0], sh(0.2 * size, 0, -0.1 * size, 0, colours[1], 0.9), sh(-0.2 * size, 0, 0, 0, colours[2], 0.7));
  const [x0, x1, y0, y1] = [-wide / 2, wide / 2, -high - tall, -high];
  const board = arrow === 'right' ? [[x0, y0], [x1 - 0.3 * size, y0], [x1 + 0.5 * size, (y0 + y1) / 2], [x1 - 0.3 * size, y1], [x0, y1]] : [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
  form(ctx, board, colours[0], sh(0, y1 + 6, 0, y0 + 0.3 * tall, colours[1], 0.65), sh(0, y0 - 6, 0, y0 + 0.45 * tall, colours[2], 0.95), sh(x0 - 6, 0, x0 + 1.6 * size, 0, colours[2], 0.6));
  for (const dx of [x0 + 0.35 * size, x1 - 0.6 * size]) form(ctx, circlePts(dx, y0 + 0.3 * size, 0.09 * size, 12), colours[1]);
  const middle = (x0 + x1) / 2 - (arrow ? 0.55 * size : 0);
  type(ctx, text, middle, y0 + 1.22 * size, { ...style, color: ink, align: 'center' });
  if (sub) type(ctx, sub, middle, y0 + 2.2 * size, { size: 0.6 * size, font: 'sans', weight: 600, sp: 1.5, color: ink, align: 'center' });
  if (arrow) {
    ctx.save();
    ctx.translate(x1 - 1.05 * size, y0 + 0.88 * size);
    if (arrow === 'up') ctx.rotate(-Math.PI / 2);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 0.15 * size;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(-0.5 * size, 0); ctx.lineTo(0.5 * size, 0);
    ctx.moveTo(0.18 * size, -0.32 * size); ctx.lineTo(0.5 * size, 0); ctx.lineTo(0.18 * size, 0.32 * size);
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

// ── the hikers ──
const COATS = [dress(['#5b4a9c', '#ffe0a0', '#251a55'], 'light'), dress(['#2f7f8f', '#ffe0a0', '#123a58'], 'brown'), dress(['#a5527e', '#ffe2b0', '#4c1f4c'], 'tan'), dress(['#4a6ab8', '#ffe0a0', '#1a2350'], 'deep'), dress(['#7a5a92', '#ffe2b0', '#35204f'], 'light')];
const HIKERS = 34;
/** Where hiker i stands on the falling ridge (many on the left, one at the end on the right) and where all end up on the rising one: round the summit on the right */
const places = Array.from({ length: HIKERS }, (_, i) => {
  const u = i / (HIKERS - 1);
  return { falls: 70 + 1640 * u ** 4 + 330 * u + 9 * Math.sin(5 * i), rises: 1800 - 760 * (u ** 1.7) + 9 * Math.sin(7 * i) };
});
/** 26 px high pictures of the walkers, drawn large once and then used small */
const walker = (i, step) => art(`ridge walker ${i} ${step}`, 150, 260, (c) => {
  personF(c, 75, 250, 236, { t: 0, look: COATS[i], hair: ['short', 'bun', 'bob', 'short', 'curl'][i], back: 1, ph: step / 6, amp: 0.8, arms: 'down', l: 0.4, r: 1, shade: 0.6 });
  form(c, (q) => blob(q, [[48, 64], [75, 56], [102, 64], [106, 128], [75, 138], [44, 128]]), ['#b0688f', '#8fb7d8', '#5fa79b', '#d98aa8', '#c9bfe6'][i], sh(110, 0, 70, 0, '#ffe9b0', 0.8), sh(40, 140, 70, 90, '#3a1c44', 0.7));
});
function walkers(ctx, t, o) {
  const { tilt = -1, hikers = 1 } = o;
  const rise = (tilt + 1) / 2;
  places.forEach((place, i) => {
    if (i / HIKERS > hikers) return;
    // they set out one after the other, the farther the later
    const e = s2(clamp((rise - 0.18 - 0.22 * (1 - i / HIKERS)) / 0.6));
    const x = mix(place.falls + 26 * Math.sin(0.12 * t + i) * (1 - rise), place.rises, e);
    const { y } = ridgeAt(x, o);
    const angle = Math.atan2(ridgeAt(x + 34, o).y - ridgeAt(x - 34, o).y, 68); // over the length of a step, or the walker flips at every corner of the line
    const sliding = Math.sin(Math.PI * e);
    const size = 104 + 10 * ((i * 7) % 5) / 5;
    const step = sliding > 0.05 ? 1 : Math.floor((0.9 * t + i * 0.37) * 6) % 6;
    ctx.save();
    ctx.translate(x, y + 7);
    ctx.rotate(0.35 * angle + 0.4 * sliding * Math.sin(3 * i + 9 * t) * 0.5);
    ctx.drawImage(walker(i % 5, step), -0.3 * size, -0.98 * size, 0.6 * size, 1.04 * size);
    ctx.restore();
  });
}

const PALETTE = [
  { base: '#5a3a78', dark: '#24164e', lit: '#ffc987', grass: '#2c1a55' },
  { base: '#2c4a90', dark: '#101c54', lit: '#7fa0dc', grass: '#0d174a' },
];
/** The whole picture, see the top of the file */
export function ridge(ctx, t, options = {}) {
  const { tilt = -1, grow = 0, light = 0, labels = {}, names = {}, hikers = 1, cam = {}, over = null, low = 0, calm = false } = options;
  const { x: cx = 0, y: cy = 0, z = 1 } = cam;
  const cold = light > 0.5 ? 1 : 0;
  const colours = PALETTE[cold];
  ctx.save();
  ctx.translate(W / 2, H / 2);
  ctx.scale(z, z);
  ctx.translate(-W / 2, -H / 2);
  ctx.drawImage(sky(cold), -120 - 0.1 * cx, -30 - 0.1 * cy);
  if (!cold) halo(ctx, 1130 - 0.1 * cx, 640 - 0.1 * cy, 560, '#ffe9ac', 0.55 + 0.05 * Math.sin(0.8 * t), { grain: 0.2 });
  const board = 0.05 * tilt; // the ranges tip a little with it
  for (let n = 0; n < 3; n++) {
    ctx.save();
    ctx.translate(W / 2 - (0.16 + 0.1 * n) * cx, 640 - (0.16 + 0.1 * n) * cy);
    ctx.rotate(-board * (0.3 + 0.35 * n));
    ctx.drawImage(calm ? quietRange(n) : range(n, cold), -W / 2 - 240 + 8 * Math.sin(0.05 * t + n), -250 + 40 * n);
    ctx.restore();
  }
  ctx.translate(-cx, -cy);
  if (grow > 0) {
    const top = peak(options);
    mountain(ctx, peakLine(options), { base: '#36589f', dark: '#16266a', lit: mixHex('#7fa0dc', '#ffd894', s2(grow)), sun: PEAK.x + 40, seed: 12, facets: 3 });
    form(ctx, [[top.x, top.y - 2], ...peakLine(options).slice(6, 8), ...peakLine(options).slice(9, 12)].sort((a, b) => a[0] - b[0]), null, sh(0, top.y - 20, 0, top.y + 330, '#ffdb96', s2(grow)));
    halo(ctx, top.x, top.y + 40, 520, '#ffc768', 0.6 * s2(grow), { grain: 0.2 });
  }
  const line = low > 0 ? crest(options).map(([x, y]) => [x, mix(y, FOOT + 40, low)]) : crest(options);
  mountain(ctx, line, { ...colours, sun: 1130, spurs: calm ? 0.42 : 1 });
  if (hikers) walkers(ctx, t, options);
  over?.(ctx);
  // grass in front, quite near
  form(ctx, (q) => blob(q, [[-200, H + 200, 1], [-200, 960], [200, 930], [620, 978], [1080, 950], [1560, 985], [W + 200, 940], [W + 200, H + 200, 1]]), colours.grass, sh(0, 915, 0, 1010, colours.lit, 0.42));
  const r = prng(77);
  for (let i = 0; i < 70; i++) {
    const x = -60 + 30 * i + 14 * r();
    const y = 985 + 22 * Math.sin(i) + 30 * r();
    const bend = 9 * Math.sin(1.1 * t + 0.5 * i) + 10 * (r() - 0.3);
    const blade = limb([[x, y + 30], [x + 0.4 * bend, y - 16], [x + bend, y - 44 - 26 * r()]], [4, 3, 0.8]);
    if (calm) form(ctx, blade, colours.grass, i % 3 === 0 && sh(0, y - 70, 0, y - 4, colours.lit, 0.6)); // its foot stays as dark as the ground it grows out of
    else form(ctx, blade, i % 3 ? colours.grass : mixHex(colours.grass, colours.lit, 0.4));
  }
  const rise = (tilt + 1) / 2;
  sign(ctx, 1270, 1010, 'WHAT IT CAN DO', { size: 52, share: labels.can ?? 0, arrow: 'right', high: 136, turn: 0.015 });
  sign(ctx, mix(610, 560, rise), 1010, 'PEOPLE NEEDED', { size: 52, share: labels.people ?? 0, arrow: 'up', high: 136, turn: -0.02 });
  for (const [key, text, x] of [['dishes', 'DISHES', 330], ['laundry', 'LAUNDRY', 900], ['bathroom', 'BATHROOM', 1540]]) {
    if (!names[key]) continue;
    const place = line[Math.round((COUNT - 1) * ((x - X0) / (X1 - X0)))];
    sign(ctx, x, place[1] + 26, text, { size: 34, share: names[key], high: 34 });
  }
  if (names.being) {
    const top = peak(options);
    const size = 84;
    ctx.save();
    ctx.globalAlpha *= s2(names.being);
    type(ctx, 'BEING THERE', top.x, top.y + 470 + 30 * (1 - s2(names.being)), { size, color: '#fff2cc', align: 'center' });
    ctx.restore();
  }
  ctx.restore();
}
/** The hiking board beside the trail: the clip closes into its picture, [x, y, width] in 16 : 9. After that it shows the same ridge as a map. away 0..1 = the camera goes past it */
export const BOARD = [430, 250, 1060];
export function hikingBoard(ctx, t, { away = 0, map }) {
  const [x, y, w] = BOARD;
  const h = (w * 9) / 16;
  const k = 1 + 1.4 * s2(away);
  ctx.save();
  ctx.translate(960, 540);
  ctx.scale(k, k);
  ctx.translate(-960 - 1180 * s2(away), -540 + 160 * s2(away));
  const wood = ['#b87d50', '#4f2a48', '#ffe2a6'];
  for (const px of [x + 70, x + w - 70]) form(ctx, [[px - 24, y - 60], [px + 24, y - 60], [px + 28, 1200], [px - 28, 1200]], wood[0], sh(px + 30, 0, px - 10, 0, wood[1], 0.9), sh(px - 30, 0, px, 0, wood[2], 0.7));
  form(ctx, [[x - 90, y - 74], [x + w / 2, y - 190], [x + w + 90, y - 74], [x + w + 80, y - 44], [x + w / 2, y - 156], [x - 80, y - 44]], wood[0], sh(0, y - 40, 0, y - 150, wood[1], 0.8), sh(0, y - 196, 0, y - 120, wood[2], 0.9));
  form(ctx, (q) => { q.rect(x - 34, y - 34, w + 68, h + 68); q.rect(x + w, y, -w, h); }, wood[0], sh(0, y + h + 40, 0, y - 20, wood[1], 0.75), sh(0, y - 40, 0, y + 60, wood[2], 0.9));
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.translate(x, y);
  ctx.scale(w / W, w / W);
  map(ctx);
  ctx.restore();
  ctx.restore();
}
/** The ridge as somebody has drawn it on the board: paper, one line, two arrows */
export const ridgeMap = () => art('ridge map', W, H, (c) => {
  form(c, [[0, 0], [W, 0], [W, H], [0, H]], '#f4e2b8', orb(1000, 420, 1100, '#fffbe6', 1), sh(0, H, 0, 500, '#c99a8a', 0.6));
  const line = crest({ tilt: -1 }).filter(([x]) => x > 210 && x < 1760);
  form(c, (q) => { q.moveTo(210, 930); for (const point of line) q.lineTo(...point); q.lineTo(1760, 930); q.closePath(); }, '#d9b48e', sh(0, 960, 0, 400, '#a5719c', 0.7));
  c.strokeStyle = '#4a2c72';
  c.lineWidth = 16;
  c.lineJoin = 'round';
  c.lineCap = 'round';
  c.beginPath();
  line.forEach((point, i) => c[i ? 'lineTo' : 'moveTo'](...point));
  c.stroke();
  c.lineWidth = 12;
  c.beginPath();
  c.moveTo(180, 110); c.lineTo(180, 940); c.lineTo(1790, 940);
  c.moveTo(150, 160); c.lineTo(180, 110); c.lineTo(210, 160);
  c.moveTo(1742, 910); c.lineTo(1790, 940); c.lineTo(1742, 970);
  c.stroke();
  halo(c, 1000, 420, 500, P.g0, 0.3, { grain: 0.2 });
});
