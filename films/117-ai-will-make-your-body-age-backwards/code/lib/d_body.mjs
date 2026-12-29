// Station D, 5.01 to 5.03: your lying body as a land in the morning, seen from right above. A lake is its eye, golden roads run through it, and one of them stays bright: the one with the four stops.
import { art, bk, clamp, form, H, halo, lin, memo, mix, s2, soft, spline, W } from '../../../../bausatz/index.mjs';
import { cart, crate, perspective, road, stopSign } from './road.mjs';
import { body, bump, fade, relief, rim } from './signs.mjs';
import { box, chance, faded, laySky, lineOf, on, sky, smooth, TAU } from './d_kit.mjs';

// ── the land ──
/** Limbs as [from, to, radius there, radius here, height] */
const LIMBS = [
  [[250, 470], [330, 470], 132, 150, 92], [[400, 470], [520, 470], 62, 66, 52], [[590, 470], [830, 470], 176, 162, 92], [[830, 470], [1040, 470], 150, 160, 74],
  [[600, 300], [830, 246], 66, 54, 62], [[830, 246], [1060, 236], 50, 34, 48], [[1070, 236], [1140, 240], 40, 44, 30], [[600, 640], [830, 696], 66, 54, 62], [[830, 696], [1060, 706], 50, 34, 48], [[1070, 706], [1140, 700], 40, 44, 30],
  [[1080, 396], [1420, 372], 92, 64, 74], [[1420, 372], [1730, 366], 62, 40, 56], [[1740, 360], [1800, 330], 42, 34, 60], [[1080, 546], [1420, 570], 92, 64, 74], [[1420, 570], [1730, 576], 62, 40, 56], [[1740, 582], [1800, 612], 42, 34, 60],
];
const limbHeight = (x, y, [[ax, ay], [bx, by], ra, rb, high]) => {
  const [dx, dy] = [bx - ax, by - ay];
  const u = clamp(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy));
  const d = Math.hypot(x - ax - dx * u, y - ay - dy * u) / mix(ra, rb, u);
  return d >= 1.25 ? 0 : high * (d < 1 ? Math.sqrt(1 - (d / 1.25) ** 2) : 0.6 * ((1.25 - d) / 0.25) ** 2);
};
export const EYE = [330, 406]; // the lake on the wide picture
const EYE2 = [330, 534];
const LAKE = [33, 33 * (360 / 280)]; // its half axes there
export const CLOSE = 280 / LAKE[0]; // how much larger the first picture is
const heightAt = (x, y) => {
  let high = 0;
  for (const limb of LIMBS) { const h = limbHeight(x, y, limb); high = Math.max(high, h) + 0.25 * Math.min(high, h) * (h > 0 ? 1 : 0); }
  if (high > 4) high += 16 * bump(x, y, 800, 470, 300, 60) + 14 * bump(x, y, 350, 470, 46, 20) - 30 * bump(x, y, ...EYE, 52, 64) - 30 * bump(x, y, ...EYE2, 52, 64); // breastbone, nose, the hollows of the eyes
  return high + 2.2 * Math.sin(x * 0.034 + Math.sin(y * 0.021) * 2) * Math.sin(y * 0.041 + 1);
};
const LAMP = { x: -260, y: -900, z: 900, reach: 2600, wrap: 0.1 };
const SKIN = [[0, '#5a3f7e', 0], [0.03, '#5a3f7e', 0], [0.05, '#5f4384', 1], [0.26, '#9a5f80', 1], [0.46, '#dc9478', 1], [0.68, '#fbc88c', 1], [0.92, '#fff3cc', 1]];
const MIST = [[0, '#6a5aa4'], [0.35, '#9d82ba'], [0.65, '#d9a9b8'], [0.88, '#f6cfae'], [1, '#ffe9c6']];
/** The outline of a limb, always turned the same way round, so that several make one shape */
function capsule(c, [[ax, ay], [bx, by], ra, rb], size) {
  const turn = Math.atan2(by - ay, bx - ax);
  c.moveTo(ax + ra * size * Math.cos(turn + Math.PI / 2), ay + ra * size * Math.sin(turn + Math.PI / 2));
  c.arc(ax, ay, ra * size, turn + Math.PI / 2, turn + Math.PI * 1.5);
  c.arc(bx, by, rb * size, turn - Math.PI / 2, turn + Math.PI / 2);
  c.closePath();
}
/** The body out of the morning mist, with its long shadow */
const land = (c) => {
  laySky(c, sky('body mist', 160, 120, 1500, MIST, { base: 0.05, flat: 0.8 }));
  c.drawImage(soft('d body shadow', W, H, (q) => {
    q.lineCap = 'round';
    q.strokeStyle = '#3d2c78';
    for (const [[ax, ay], [bx, by], ra, rb] of LIMBS) { q.lineWidth = (ra + rb) * 1.05; q.beginPath(); q.moveTo(ax, ay); q.lineTo(bx, by); q.stroke(); }
  }, 26, 4), 34, 62, W, H);
  c.save();
  c.beginPath();
  for (const limb of LIMBS) capsule(c, limb, 1.06);
  c.clip();
  relief(c, 'd body land', [-120, -120, W + 240, H + 240], heightAt, LAMP, SKIN, { soft: 0, grain: 0.26, seed: 3, tone: (value, x, y) => { const high = heightAt(x, y); return Math.max(0.06, value * 1.42 - 0.12) * mix(0.45, 1, clamp((high - 6) / 26)); } });
  c.restore();
  const seeds = chance(47, 900);
  const woods = Array.from({ length: 230 }, (_, i) => (i < 110 ? [118 + 200 * seeds[i * 3], 330 + 290 * seeds[i * 3 + 1]] : [560 + 1200 * seeds[i * 3], 210 + 540 * seeds[i * 3 + 1]])).filter(([x, y], i) => heightAt(x, y) > 40 && (i < 110 ? x < 262 : Math.sin(x * 0.012) * Math.sin(y * 0.02 + 1) > 0.25)).toSorted((a, b) => a[1] - b[1]);
  for (const [x, y] of woods) { // the woods, on the head they are its hair
    form(c, [[x - 5, y], [x + 5, y], [x + 17, y + 13]], 'rgba(56,34,104,.6)');
    form(c, [[x - 7, y], [x, y - 22], [x + 7, y]], '#4d4a8e', fade(x - 7, y - 16, x + 4, y, '#f0b58c', 0.7));
  }
};

// ── its roads ──
export const GATE = [170, 850];
/** `count` points at equal distances along an open line */
const evenly = (line, count) => {
  const far = [0];
  for (let i = 1; i < line.length; i++) far.push(far[i - 1] + Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]));
  let k = 0;
  return Array.from({ length: count }, (_, i) => {
    const goal = (i / (count - 1)) * far.at(-1);
    while (k < line.length - 2 && far[k + 1] < goal) k++;
    return [0, 1].map((axis) => mix(line[k][axis], line[k + 1][axis], clamp((goal - far[k]) / (far[k + 1] - far[k] || 1))));
  });
};
const route = (...points) => spline(points, 60);
/** The one road from the gate past the eye, the hand, the chest to the arm, 121 points */
const ROUTE = memo('d route', () => evenly(spline([GATE, [262, 700], [224, 560], [286, 486], [420, 396], [560, 330], [760, 262], [960, 238], [1090, 262], [1040, 350], [880, 400], [730, 440], [640, 520], [660, 610], [760, 676], [930, 700]], 40), 121));
const SIGN = 216;
const PLACES = [[250, 520], [1090, 262], [724, 444], [930, 700]]; // foot of the four signs
const VEINS = memo('d veins', () => [
  route([420, 396], [430, 470], [560, 470], [730, 440]), route([730, 440], [860, 470], [1000, 450], [1110, 400], [1400, 372], [1600, 366], [1770, 350]), route([860, 470], [1000, 500], [1110, 546], [1400, 572], [1600, 576], [1770, 596]),
  route([560, 470], [560, 560], [600, 640], [760, 676]), route([930, 700], [1040, 706], [1130, 700]), route([560, 330], [620, 400], [724, 444]), route([1180, 392], [1240, 430], [1330, 400]), route([1200, 556], [1270, 520], [1360, 556]), route([800, 460], [830, 380], [900, 400]), route([800, 462], [860, 560], [960, 560]), route([286, 486], [330, 560], [420, 520]),
]);
const shine = (c, line, amount, wide) => faded(c, amount, (q) => lineOf(q, line, [[wide * 3.4, '#ff9a34', 0.2], [wide * 1.5, '#8a4326', 0.55], [wide, '#ffbf4a', 1], [wide * 0.36, '#fffbe0', 1]]));

/** The gate at the edge of the land, (x, y) = middle of its foot, h px high */
export function gate(ctx, x, y, h, open = 1) {
  const u = h / 100;
  for (const side of [-1, 1]) {
    body(ctx, box(x + side * 62 * u - 7 * u, y - 100 * u, 14 * u, 100 * u), '#a8683a', fade(x + side * 62 * u - 8 * u, y, x + side * 62 * u + 6 * u, y, '#ffe0a0', 0.9));
    const wing = [[x + side * 55 * u, y - 80 * u], [x + side * mix(2, 46, open) * u, y - mix(80, 64, open) * u], [x + side * mix(2, 46, open) * u, y + mix(0, 14, open) * u], [x + side * 55 * u, y]];
    body(ctx, wing, '#c98a4a', fade(wing[0][0], y - 80 * u, wing[1][0], y, '#ffe9b0', 0.8));
  }
  body(ctx, box(x - 78 * u, y - 116 * u, 156 * u, 18 * u), '#b9773c', fade(x - 80 * u, y - 120 * u, x + 60 * u, y - 96 * u, '#fff0c0', 0.9));
}
/** The lake that is the eye, half axes rx × ry */
function lake(ctx, t, x, y, rx, ry, { fine = 0 } = {}) {
  const water = (c) => c.ellipse(x, y, rx, ry, 0, 0, 7);
  body(ctx, (c) => c.ellipse(x, y, rx * 1.075, ry * 1.06, 0, 0, 7), '#ffe9b4', rim((c) => c.ellipse(x, y, rx * 1.075, ry * 1.06, 0, 0, 7), '#c9784e', rx * 0.05, 0.7));
  body(ctx, water, '#4f7fb4', fade(x - rx, y - ry, x + rx * 0.2, y + ry * 0.2, '#ffd9b0', 0.85), fade(x + rx, y + ry, x - rx * 0.1, y, '#2a3c84', 0.85), rim(water, '#1f2f70', rx * 0.09, 0.6));
  const iris = [x + rx * 0.02, y + ry * 0.02, rx * 0.56];
  body(ctx, (c) => c.arc(...iris, 0, 7), '#e0a03c', fade(iris[0] - iris[2], iris[1] - iris[2], iris[0], iris[1], '#fff0b4', 0.9), fade(iris[0] + iris[2], iris[1] + iris[2], iris[0], iris[1], '#a5522a', 0.8));
  form(ctx, (c) => c.arc(iris[0], iris[1], iris[2] * 0.42, 0, 7), '#231a55', fade(iris[0] - iris[2] * 0.4, iris[1] - iris[2] * 0.4, iris[0], iris[1], '#7a5aa8', 0.7));
  if (fine <= 0) return;
  ctx.save();
  ctx.beginPath();
  water(ctx);
  ctx.clip();
  ctx.globalAlpha *= fine;
  for (let i = 0; i < 3; i++) { // slow rings, what is left of the touch on the mirror
    const u = ((t * 0.42 + i / 3) % 1);
    ctx.strokeStyle = `rgba(255,248,220,${0.75 * (1 - u) * clamp(u * 5)})`;
    ctx.lineWidth = 2.4 * (1 - u) + 0.6;
    ctx.beginPath();
    ctx.ellipse(x, y, rx * (0.2 + u), ry * (0.2 + u), 0, 0, 7);
    ctx.stroke();
  }
  ctx.restore();
}
const SHORE = SKIN.slice(2).map(([at, colour], i) => [i ? at : 0, colour]);
/** The shore from close by: slopes, and pines like lashes all around */
const shore = () => art('d shore', W + 240, H + 240, (c) => {
  c.translate(120, 120);
  const [cx, cy] = [960, 450];
  relief(c, 'd shore land', [-120, -120, W + 240, H + 240], (x, y) => { const d = Math.hypot((x - cx) / 280, (y - cy) / 360); const a = Math.atan2(y - cy, x - cx); return 190 * Math.exp(-(((d - 1.95) / 0.78) ** 2)) + 20 * Math.sin(a * 11 + d * 1.8) * clamp(d - 1) * clamp(2.6 - d) + 60 * bump(x, y, 1720, 300, 420, 380) + 50 * bump(x, y, 200, 860, 460, 340) + 7 * Math.sin(x * 0.012 + Math.sin(y * 0.01) * 2); }, { x: 100, y: -700, z: 1050, reach: 2400, wrap: 0.1 }, SHORE, { soft: 0, grain: 0.3, seed: 9, tone: (value) => value * 1.3 });
  const seeds = chance(61, 600);
  const pines = Array.from({ length: 150 }, (_, i) => { const a = seeds[i * 4] * TAU; const d = 1.13 + 0.75 * seeds[i * 4 + 1] ** 2; return [cx + 280 * d * Math.cos(a), cy + 360 * d * Math.sin(a), 26 + 40 * seeds[i * 4 + 2]]; }).toSorted((a, b) => a[1] - b[1]);
  for (const [x, y, h] of pines) { // from above, long shadows away from the sun
    form(c, [[x - h * 0.2, y], [x + h * 0.2, y - h * 0.1], [x + h * 1.5, y + h * 1.2]], 'rgba(50,28,92,.55)');
    body(c, Array.from({ length: 16 }, (_, k) => { const r = h * (k % 2 ? 0.26 : 0.5); return [x + r * Math.cos((k / 16) * TAU), y + r * Math.sin((k / 16) * TAU)]; }), '#4d4a86', fade(x - h * 0.5, y - h * 0.5, x + h * 0.1, y + h * 0.1, '#ffcf96', 0.9));
  }
  const mask = c.createRadialGradient(0, 0, 0.62, 0, 0, 1.02); // its rim runs out into the wide picture
  mask.addColorStop(0, '#000');
  mask.addColorStop(1, 'rgba(0,0,0,0)');
  c.globalCompositeOperation = 'destination-in';
  c.translate(W / 2, H / 2);
  c.scale(W * 0.8, H * 0.8);
  c.fillStyle = mask;
  c.fillRect(-2, -2, 4, 4);
});

/** near01 1 = right above the lake, exactly where the mirror was … 0 = the whole land. Returns the framing */
export const landCam = (near01) => { const s = Math.exp(Math.log(CLOSE) * near01); const e = near01 <= 0 ? 0 : (s - 1) / (CLOSE - 1); return on(...EYE, s, mix(EYE[0], 960, e), mix(EYE[1], 450, e)); };
/**
 * The land from above, in px of the wide picture. veins 0..1 = its golden roads are there · one 0..1 = only the one road stays bright · crates 0..1 = they stand at the gate · roll(i) 0..1 = the way of cart i
 * signs(i) 0..1.1 · main 1 … 0 = that one road goes, somebody else draws it
 */
export function bodyLand(ctx, t, { near01, veins, one, crates, roll, signs, main = 1 }) {
  if (near01 < 1) land(ctx);
  const nearer = s2(lin(0.7, 0.93, near01));
  if (nearer > 0) faded(ctx, nearer, (c) => c.drawImage(shore(), EYE[0] - 1080 / CLOSE, EYE[1] - 570 / CLOSE, (W + 240) / CLOSE, (H + 240) / CLOSE));
  const grown = Math.round(veins * 100) / 100;
  if (veins > 0) {
    VEINS.forEach((line, i) => shine(ctx, line.slice(0, Math.max(2, Math.ceil(line.length * clamp(grown * 2 - 0.09 * i)))), clamp(veins * 3 - 0.2 * i) * mix(0.95, 0.16, one), 6));
    if (main > 0) shine(ctx, ROUTE.slice(0, Math.max(2, Math.round(121 * s2(clamp(veins * 1.4))))), main, mix(7, 17, one));
  }
  lake(ctx, t, ...EYE2, ...LAKE);
  lake(ctx, t, ...EYE, ...LAKE, { fine: near01 });
  if (crates > 0) faded(ctx, clamp(crates * 3), (c) => {
    gate(c, GATE[0], GATE[1] + 30, 170, s2(crates));
    [[-40, 40, 70], [40, 56, 70], [2, -18, 70]].forEach(([dx, dy, w], i) => crate(c, GATE[0] + dx + 210, GATE[1] + dy - 260 * (1 - bk(clamp(crates * 1.6 - i * 0.28))), w, { on: 0.6 }));
  });
  for (let i = 0; i < 3; i++) { // the first ones roll off
    const u = roll(i);
    if (u <= 0) continue;
    const at = u * 118;
    const k = Math.min(119, Math.floor(at));
    const [x, y] = [0, 1].map((axis) => mix(ROUTE[k][axis], ROUTE[k + 1][axis], at - k));
    cart(ctx, x, y + 14, 92, { go: u * 1900, crates: 2, on: 1, lamp: 0.4, beam: 0.5, flip: ROUTE[k + 1][0] < ROUTE[k][0] });
  }
  PLACES.forEach(([x, y], i) => { const up = signs(i); if (up > 0) stopSign(ctx, x, y, SIGN * up, i, { name: 0, side: -1, rot: 0.05 * Math.sin(t * 1.4 + i), t }); });
}

// ── 5.03 · the same road from the ground ──
export const SPINE = perspective({ x: 700, y: 1130, half: 560 }, { x: 1120, y: 470, half: 5 }, [[0.62, 250], [0.3, -520], [0.12, 420]], 60);
/** Foot and height of the four signs there */
export const ROADSIDE = [[1530, 1010, 900], [660, 700, 390], [1010, 560, 150], [1312, 448, 74]];
/** The route on the wide picture as a spine of 61 points from its end back to the gate, for the way down to the road */
export const routeSpine = () => Array.from({ length: 61 }, (_, i) => { const [x, y] = ROUTE[120 - i * 2]; return [x, y, 9]; });
export const signOnLand = (i) => [...PLACES[i], SIGN];
/** Hills and mountains of the body in the morning. sink = px everything lies lower on its way in */
export function roadLand(ctx, t, { spine = SPINE, signs = ROADSIDE, go = 0, sink = 0 } = {}) {
  laySky(ctx, sky('road morning', 1180, 430, 1100, [[0, '#6d64a8'], [0.35, '#a98ab4'], [0.62, '#f0ae98'], [0.85, '#ffdca4'], [1, '#fff6da']], { base: 0.1, flat: 0.6 }));
  halo(ctx, 1120, 430 + sink * 0.4, 620, '#fff0bc', 0.75, { grain: 0.35 });
  const range = (points, tone, lit, dark, y0) => form(ctx, smooth([[-160, 1240, 1], ...points.map(([x, y]) => [x, y + sink]), [2080, 1240, 1]]), tone, fade(1120, y0 - 160, 700, y0 + 240, lit, 0.85), fade(-100, y0 + 300, 500, y0, dark, 0.6));
  const last = signs[3];
  range([[-160, 470], [120, 430], [420, 380], [640, 420], [860, 350], [1010, 410], [1180, 440], [1330, 446], [1500, 380], [1700, 330], [1900, 400], [2080, 380]], '#c993b0', '#ffe2b0', '#8a74b4', 400);
  stopSign(ctx, last[0], last[1], last[2], 3, { name: 0, side: -1, lit: 0.9, t });
  range([[-160, 540], [160, 480], [420, 520], [700, 470], [900, 476], [1090, 500], [1300, 440], [1480, 462], [1660, 430], [1880, 500], [2080, 470]], '#b0759c', '#ffc894', '#6f56a0', 480);
  range([[-160, 640], [240, 560], [560, 620], [900, 540], [1240, 566], [1560, 520], [1800, 580], [2080, 560]], '#a3628c', '#ffba86', '#5b4290', 560);
  range([[-160, 760], [300, 700], [760, 660], [1200, 640], [1640, 640], [2080, 690]], '#8f5484', '#f8a880', '#4a3580', 680);
  road(ctx, spine, { tone: '#c98a5a', lit: '#fff0c0', shade: '#7a4668', go, side: 1 });
  for (const i of [2, 1]) stopSign(ctx, ...signs[i], i, { name: i === 1 ? 1 : 0, side: i === 1 ? 1 : -1, rot: 0.012 * Math.sin(t * 1.3 + i), t });
}
/** The lake at the first stop, seen flat from the road, [x, y, half width, half height] */
export const ROADLAKE = [330, 850, 300, 62];
export function roadFront(ctx, t, { signs = ROADSIDE, come = 1 } = {}) {
  const [x, y, rx, ry] = ROADLAKE;
  faded(ctx, come, (c) => {
    const water = (q) => q.ellipse(x, y, rx, ry, 0, 0, 7);
    body(c, (q) => q.ellipse(x, y, rx * 1.05, ry * 1.12, 0, 0, 7), '#ffe0ac');
    body(c, water, '#6f8fc4', fade(x + rx * 0.6, y - ry, x - rx * 0.2, y + ry * 0.4, '#fff3cc', 0.9), fade(x - rx, y + ry, x, y, '#3a4a94', 0.8));
    c.strokeStyle = 'rgba(255,250,226,.7)';
    for (let i = 0; i < 3; i++) { const u = (t * 0.35 + i / 3) % 1; c.lineWidth = 3.4 * (1 - u); c.beginPath(); c.ellipse(x, y, rx * u, ry * u, 0, 0, 7); c.stroke(); }
  });
  stopSign(ctx, ...signs[0], 0, { side: -1, lit: 1, rot: 0.006 * Math.sin(t * 1.1), t });
  const seeds = chance(88, 200);
  faded(ctx, come, (c) => { for (let i = 0; i < 60; i++) { const gx = 1180 + seeds[i * 3] * 800; const high = 60 + 90 * seeds[i * 3 + 1]; const foot = 1100 - 20 * seeds[i * 3 + 2]; form(c, smooth([[gx - 6, foot, 1], [gx + 10 + 10 * Math.sin(t * 1.6 + gx / 150), foot - high, 1], [gx + 7, foot, 1]]), i % 3 ? '#4a3278' : '#f0a77e'); } });
}
