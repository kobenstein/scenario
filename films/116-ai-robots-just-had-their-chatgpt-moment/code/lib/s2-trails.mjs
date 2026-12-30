// 2.14 to 2.21, what no library holds: only the movement glows. A sock, a tomato, a glass that slides, an empty pot, an empty page, four people, and four kitchens in which it is the first day every time.
import { clamp, even, form, halo, limb, lin, mix, orb, P, personS, rgba, s2, scaled, sh, spline, trace, W, xo, zoomTo } from '../../../../bausatz/index.mjs';
import { capsule, CAST, GOLD, handS, label, matter, mindDisc, oval, part, plank, robotT, SHELL, trail } from './signs.mjs';
import { put } from './matter.mjs';
import { flight, lookOn, source } from './s4.mjs';
import { calm, ground, lay, roundJoin, shade, spots } from './s1.mjs';
import { black, came, creeping, crept } from './s2.mjs';
import { childsHead, insideBodies, tailorsHeart } from './s2-bodies.mjs';
import { LAST_LIGHT } from './s2-library.mjs';

/** Your hands when nothing but the movement gives light */
const HANDS = { skin: matter('#4a2b46', '#e59a5a', '#1c1030', '#ffe0a0'), sleeve: matter('#5a3548', '#f0a848', '#221232', '#ffe9b0') };
/** The part of a line between two shares of its length */
function share(line, from, to, count = 40) {
  const at = (u) => { const p = clamp(u) * (line.length - 1); const i = Math.min(line.length - 2, Math.floor(p)); return [mix(line[i][0], line[i + 1][0], p - i), mix(line[i][1], line[i + 1][1], p - i)]; };
  return Array.from({ length: count }, (_, i) => at(mix(from, to, i / (count - 1))));
}
/** A ring of light that carries one picture into the next */
const ringOfLight = (ctx, [x, y, r], flat, a = 1) => trail(ctx, oval([x, y], r, r * flat, 0, 70).concat([[x + r, y]]), { w: 11, alpha: a, smooth: false });

// ── 2.14: a sock ──
const CUFF = [900, 440];
const TOES = [452, 772];
const SOCK = spline([CUFF, [780, 434], [650, 434], [552, 466], [512, 560], [486, 670], TOES], 80);
const PULL = spline([[1880, 150], [1500, 260], [1140, 380], CUFF, [660, 430], [530, 520], [478, 690], [520, 742], [574, 640], [650, 510], [900, 478], [1080, 510], [1260, 566], [1420, 560], [1490, 450], [1400, 350], [1290, 420], [1330, 540], [1440, 565]], 240);
const TURN = PULL.findIndex(([, y], i) => y > 730 && i > 60) / (PULL.length - 1); // up to here the hand goes in
const OUT = PULL.findIndex(([x], i) => i / (PULL.length - 1) > TURN && x > 1330) / (PULL.length - 1); // here nothing of the right side is left
const LOOP = [1390, 456, 106];
const WOOL = matter('#4a4a9c', '#c8a0dc', '#17163f', '#ffe0b0');
const INNER = matter('#8a78b4', '#ffe0b0', '#3a2c66', '#fff4dc');
const OCHRE = matter('#c98a4a', '#ffe0a0', '#5a3060', '#fff0c8');
/** A stripe across the piece of a line between two shares of it */
const band = (line, from, to, half) => {
  const middle = share(line, from, to, 12);
  const side = (sign) => middle.map(([x, y], i) => { const [a, b] = [middle[Math.max(0, i - 1)], middle[Math.min(11, i + 1)]]; const way = Math.atan2(b[1] - a[1], b[0] - a[0]) + (sign * Math.PI) / 2; return [x + half * Math.cos(way), y + half * Math.sin(way)]; });
  return [...side(1), ...side(-1).reverse()];
};
/** A sock along the line of its middle: heel, toes and stripes in ochre. left 0..1 = how much of it is still there, from the cuff on */
function sock(ctx, line, radii, lamp, { left = 1, wool = WOOL, trim = OCHRE, light = { edge: 0.05, wrap: 0.5 } } = {}) {
  const outline = limb(share(line, 0, left, 50), radii, 110);
  const wide = Math.max(...radii);
  part(ctx, outline, wool, lamp, light);
  ctx.save();
  ctx.beginPath();
  trace(ctx, outline);
  ctx.clip();
  const [bend, before, behind] = [0.5, 0.36, 0.64].map((at) => share(line, at, at, 2)[0]);
  const away = Math.atan2(2 * bend[1] - before[1] - behind[1], 2 * bend[0] - before[0] - behind[0]);
  const soft = { ...light, edge: 0 };
  if (left > 0.3) part(ctx, oval([bend[0] + 0.72 * wide * Math.cos(away), bend[1] + 0.72 * wide * Math.sin(away)], 0.92 * wide, 0.78 * wide, away + Math.PI / 2, 60), trim, lamp, soft); // the heel
  part(ctx, band(line, 0.86, 1, 1.2 * wide), trim, lamp, soft); // the toes
  if (left > 0.9) part(ctx, oval(line.at(-1), 1.1 * wide, 0.9 * wide), trim, lamp, soft);
  for (const at of [0.09, 0.19, 0.29]) part(ctx, band(line, at, at + 0.045, 1.2 * wide), trim, lamp, soft);
  ctx.restore();
}
const HANGS = spline([[0, 0], [0, 90], [2, 176], [26, 238], [104, 262], [178, 268]], 60);
/** The washing line behind it: what hangs there only shows as far as the movement lights it */
function washing(ctx, t, tip) {
  const rope = (x) => 96 + 62 * Math.sin((Math.PI * (x + 160)) / 2240);
  form(ctx, limb(Array.from({ length: 24 }, (_, i) => [-160 + i * 97.4, rope(-160 + i * 97.4)]), [3, 3, 3], 60), '#4a3a70');
  [[150, 1.08, 0.2], [330, 1.05, 1.1], [1130, 0.96, 2], [1318, 1, 0.7], [1660, 1.1, 1.6]].forEach(([x, size, phase], i) => {
    const near = 1 - lin(260, 1500, Math.hypot(tip[0] - x, tip[1] - 300));
    const tone = Math.round(near * 6) / 6;
    const wool = i % 2 ? matter('#33285c', '#a87a92', '#120f34') : matter('#28285e', '#8f7cb4', '#0f0f34');
    const light = { s: 0.35 + 0.65 * tone, edge: 0.06, wrap: 0.5 };
    scaled(ctx, x, rope(x), size, (c) => {
      const lamp = [(tip[0] - x) / size, (tip[1] - rope(x)) / size];
      c.save();
      c.beginPath();
      c.rect(-90, -4, 420, 420); // its cuff is cut straight
      c.clip();
      sock(c, HANGS, [48, 45, 44, 50, 42, 33], lamp, { wool, trim: matter('#5a3c5c', '#d99a62', '#22173e'), light });
      c.restore();
      part(c, plank(-9, -34, 18, 66, 4), matter('#7a5468', '#ffd09a', '#2a1c46'), lamp, light);
      form(c, plank(-9, -6, 18, 4), '#2a1c46');
    }, 0.05 * Math.sin(t * 1.4 + phase * 2));
  });
}
/** The basket with everything that still lies the wrong way round */
function basket(ctx, x, y, w, lamp) {
  const cane = matter('#5a3a58', '#e0a068', '#1c1340', '#ffe0a8');
  const light = { edge: 0.05, wrap: 0.5 };
  [[0.34, 30, 1.9, INNER], [-0.42, -34, -1.3, WOOL], [0.06, 26, 2.3, WOOL], [-0.3, 6, -1.75, INNER]].forEach(([dx, dy, angle, wool]) => scaled(ctx, x + dx * w, y + dy, 1.05, (c) => sock(c, HANGS, [48, 45, 44, 50, 42, 33], [(lamp[0] - x) * Math.cos(angle) + (lamp[1] - y) * Math.sin(angle), (lamp[1] - y) * Math.cos(angle) - (lamp[0] - x) * Math.sin(angle)], { wool, light }), angle));
  const body = [[x - 0.5 * w, y], [x + 0.5 * w, y], [x + 0.42 * w, y + 0.6 * w], [x - 0.42 * w, y + 0.6 * w]];
  part(ctx, body, cane, lamp, light);
  ctx.save();
  ctx.beginPath();
  trace(ctx, body);
  ctx.clip();
  for (let r = 0; r < 9; r++) for (let i = 0; i < 17; i++) form(ctx, capsule([x - 0.5 * w + (i + (r % 2) / 2) * 0.062 * w, y + 34 + r * 27], [x - 0.5 * w + (i + 0.62 + (r % 2) / 2) * 0.062 * w, y + 34 + r * 27], 4), rgba('#17103a', 0.55));
  ctx.restore();
  part(ctx, capsule([x - 0.52 * w, y + 4], [x + 0.52 * w, y + 4], 17), cane, lamp, { edge: 0.16 });
}
function sockShot(ctx, t, s) {
  lay(ctx, black('sock', [1000, 480, 900, 520, 0.42, 1.5]));
  const goes = TURN * s2(lin(s.a - 0.35, s.w('turns') - 0.02, t)) + (1 - TURN) * s2(lin(s.w('turns') + 0.02, s.w('out') + 0.42, t));
  const [tip] = share(PULL, goes, goes, 2);
  const u = lin(TURN, OUT, goes); // how much of it is turned
  halo(ctx, ...tip, 460, P.g3, 0.55, { grain: 0.3 });
  washing(ctx, t, tip);
  const lamp = [tip[0], tip[1] - 260];
  basket(ctx, 1430, 948, 640, lamp);
  // what has come out already: the inner side with pale stripes and loose threads
  const outside = goes > TURN && tip[0] > CUFF[0] + 90;
  if (outside) {
    const tube = spline([CUFF, [mix(CUFF[0], tip[0], 0.35), mix(CUFF[1], tip[1], 0.35) + 34], [mix(CUFF[0], tip[0], 0.75), mix(CUFF[1], tip[1], 0.75) + 18], tip], 40);
    const outline = limb(tube, [94, 90, 86, 60], 90);
    part(ctx, outline, INNER, lamp, { edge: 0.05, wrap: 0.5 });
    ctx.save();
    ctx.beginPath();
    trace(ctx, outline);
    ctx.clip();
    for (const [from, to] of [[0.18, 0.24], [0.36, 0.42], [0.8, 1]]) part(ctx, band(tube, from, to, 120), matter('#a8808a', '#ffe0a8', '#4a3260'), lamp, { edge: 0, wrap: 0.5 });
    ctx.restore();
    for (let i = 1; i < 16; i++) {
      const [x, y] = tube[Math.floor((i / 16) * 39)];
      const side = i % 2 ? 1 : -1;
      form(ctx, limb(spline([[x, y + side * 40], [x + 14, y + side * 66], [x + 26, y + side * 44]], 8), [3, 3, 2.4], 14), rgba('#5a4a94', 0.7));
    }
  }
  const wrist = [tip[0] + 236, tip[1] - 6];
  ctx.save();
  if (tip[0] < CUFF[0] + 60) { // inside we see nothing of it
    ctx.beginPath();
    ctx.rect(CUFF[0] - 6, -200, 1400, 1500);
    ctx.clip();
  }
  handS(ctx, wrist[0], mix(wrist[1], CUFF[1], lin(CUFF[0] + 260, CUFF[0], tip[0])), 1.9, { who: HANDS, pose: 'pinch', angle: Math.PI + 0.03, lamp, arm: 700, armR: [36, 62] });
  ctx.restore();
  // the sock as we know it, it gets shorter from the toes
  if (u < 1) {
    const breathe = goes < TURN ? 8 * Math.sin(Math.PI * lin(0.2, TURN, goes)) : 0;
    const pulled = s2(lin(0, 0.3, u));
    ctx.save();
    ctx.beginPath();
    ctx.rect(-200, -200, CUFF[0] + 200, 1500); // it is open behind its cuff
    ctx.clip();
    sock(ctx, SOCK, [100, 94 + breathe, 92 + breathe, mix(106, 90, pulled), mix(88, 90, pulled), mix(84, 88, pulled), mix(62, 86, pulled)], lamp, { left: 1 - u });
    ctx.restore();
  }
  // its cuff, and the hand that holds on to it
  part(ctx, oval([CUFF[0] + 6, CUFF[1]], 34, 106, 0, 70), matter('#6a5aae', '#ffd9a8', '#231f5c', '#fff0d0'), lamp, { edge: 0.08 });
  for (let i = -4; i < 5; i++) form(ctx, capsule([CUFF[0] - 40, CUFF[1] + i * 22], [CUFF[0] + 26, CUFF[1] + i * 22], 3), rgba('#231f5c', 0.6));
  const tug = 9 * Math.sin(Math.PI * u);
  handS(ctx, 856 - tug, 792, 1.9, { who: HANDS, pose: 'pinch', angle: Math.PI / 2 + 0.16, flip: true, lamp, arm: 420, armR: [36, 60] });
  trail(ctx, share(PULL, 0, goes, 160), { w: 11, smooth: false });
}

// ── 2.15: a tomato ──
const TOMATO = { x: 820, y: 430, w: 520 };
const RIPE = matter('#e09a2c', '#ffeaa0', '#7a3a3e', '#fffbe0');
const PRESS = 5.1;
/** Its outline, squeezed by `k` */
const tomatoLine = (k, grow = 1) => put(even([[-50, 2], [-45, -24], [-28, -39], [-8, -38], [0, -35], [8, -38], [28, -39], [45, -24], [50, 2], [42, 28], [22, 42], [0, 44], [-22, 42], [-42, 28]].map(([x, y]) => [x * grow * (1 - 0.07 * k), y * grow * (1 + 0.045 * k)]), 120, 0.5), [TOMATO.x, TOMATO.y], 0, TOMATO.w / 100);
const LEAVES = matter('#4d7a5a', '#d6e08a', '#1c2f4a');
const crownOf = (ctx, [x, y], size, lamp) => [[-2.75, 24], [-2.1, 17], [-1.05, 17], [-0.4, 24], [0.25, 15], [2.9, 15]].forEach(([angle, long]) => part(ctx, put(even([[0, -4], [long * 0.5, -6], [long, 0], [long * 0.5, 5], [0, 4]], 30, 0.5), [x, y], angle * 0.8 - 0.3, size), LEAVES, lamp, { edge: 0.1 }));
const TABLE = 792; // the height of the kitchen table
/** Behind the hand: a crate of ripe ones, and in front of it the one that was squeezed too hard */
function marketDay(ctx, lamp) {
  form(ctx, plank(-160, TABLE, W + 320, 480), '#2a1a48', sh(0, TABLE, 0, TABLE + 200, '#8a5260', 0.75), orb(1300, TABLE + 60, 760, '#d98e56', 0.5, 1.3));
  form(ctx, plank(-160, TABLE - 3, W + 320, 7), '#e0a06c');
  const wood = matter('#5c3a5a', '#eaa468', '#22143f', '#ffe0a8');
  const dimmer = matter('#a8662c', '#ffd68a', '#4a2440', '#fff0c4');
  shade(ctx, oval([1540, TABLE + 14], 420, 26), [1540, TABLE - 6], [1540, TABLE + 40], '#100a2c', 0.8);
  for (const x of [1240, 1822]) part(ctx, plank(x, 412, 30, TABLE - 408, 3), wood, lamp, { edge: 0.14 });
  [[1330, 486, 92], [1500, 470, 104], [1690, 480, 96], [1420, 560, 100], [1600, 556, 104], [1776, 560, 90]].forEach(([x, y, r], i) => {
    part(ctx, put(even([[-50, 2], [-45, -24], [-28, -39], [0, -35], [28, -39], [45, -24], [50, 2], [42, 28], [22, 42], [-22, 42], [-42, 28]], 60, 0.5), [x, y], 0.12 * Math.sin(i * 2), r / 50), dimmer, lamp, { edge: 0.05, wrap: 0.45 });
    if (i !== 3) crownOf(ctx, [x, y - 0.7 * r], r / 62, lamp);
  });
  for (const [y, tilt] of [[560, 0.004], [644, -0.005], [728, 0.003]]) part(ctx, put(plank(-318, -33, 636, 66, 3), [1546, y], tilt), wood, lamp, { edge: 0.05, wrap: 0.5 });
  for (const y of [560, 644, 728]) for (const x of [1254, 1838]) form(ctx, oval([x, y], 5), '#1c1140');
  // it gave way: flat, open, its juice on the wood
  const [x, y] = [1330, 868];
  form(ctx, even([[x - 250, y + 8], [x - 190, y - 22], [x - 40, y - 34], [x + 150, y - 26], [x + 280, y + 2], [x + 210, y + 32], [x + 20, y + 44], [x - 170, y + 36]], 90, 0.5), '#c9803a', sh(x + 260, y - 60, x - 60, y + 40, '#ffdf96', 0.75));
  for (const [dx, dy, r] of [[-318, 14, 12], [-290, -26, 7], [330, -14, 13], [372, 14, 7], [300, 44, 9]]) part(ctx, oval([x + dx, y + dy], r * 1.5, r * 0.8), dimmer, lamp);
  part(ctx, even([[x - 136, y + 6], [x - 122, y - 48], [x - 70, y - 74], [x - 26, y - 62], [x - 4, y - 34, 1], [x + 22, y - 66], [x + 78, y - 78], [x + 124, y - 44], [x + 136, y + 8], [x + 70, y + 26], [x - 70, y + 26]], 90, 0.45), dimmer, lamp, { edge: 0.06, wrap: 0.5 });
  part(ctx, even([[x - 60, y - 60, 1], [x - 14, y - 28], [x - 34, y + 2], [x + 4, y + 16], [x + 30, y - 6], [x + 16, y - 30], [x + 60, y - 66, 1], [x + 4, y - 30]], 60, 0.5), matter('#ffcf7a', '#fff6d0', '#d98e46'), lamp, { edge: 0 });
  for (const [dx, dy] of [[-10, -12], [6, 2], [-22, 0], [20, -16], [-86, 26], [66, 34], [140, 14], [-170, 12]]) form(ctx, oval([x + dx, y + dy], 6.5, 4, dx), '#fff2c4');
  crownOf(ctx, [x - 96, y - 62], 1.5, lamp);
}
function tomatoShot(ctx, t, s) {
  lay(ctx, black('tomato', [TOMATO.x + 120, TOMATO.y, 900, 520, 0.6, 1.5]));
  marketDay(ctx, [TOMATO.x + 60, -160]);
  const beats = [s.w('hard') + 0.02, s.w('squeeze') - 0.3, s.w('squeeze') + 0.02, s.w('ripe') - 0.05, s.w('tomato') - 0.16];
  const pressed = beats.reduce((sum, start, i) => sum + came(t, start, 0.16) * [0.16, 0.2, 0.24, 0.22, 0.18][i], 0);
  const shiver = t > beats[4] ? 0.012 * Math.sin(t * 40) * Math.exp(-3 * (t - beats[4])) : 0;
  const k = pressed + shiver;
  halo(ctx, TOMATO.x, TOMATO.y, 520, P.g3, 0.4 + 0.25 * k, { grain: 0.35 });
  const lamp = [TOMATO.x + 230, -200];
  const palm = [TOMATO.x - 466 - 16 * k, TOMATO.y + 336 - 10 * k];
  handS(ctx, ...palm, PRESS, { who: HANDS, pose: 'cup', angle: Math.PI - 0.06, flip: true, lamp, arm: 420, armR: [36, 58] });
  const skin = tomatoLine(k);
  part(ctx, skin, RIPE, lamp, { edge: 0.04, wrap: 0.5 });
  form(ctx, limb(spline([[TOMATO.x - 110, TOMATO.y - 172], [TOMATO.x - 170, TOMATO.y - 124], [TOMATO.x - 196, TOMATO.y - 60]], 14), [5, 18, 4], 40), rgba('#fffbe0', 0.75)); // its shine
  const crown = [TOMATO.x, TOMATO.y - 184 - 10 * k];
  crownOf(ctx, crown, 5, lamp);
  part(ctx, limb(spline([crown, [crown[0] + 8, crown[1] - 50], [crown[0] + 34, crown[1] - 74]], 10), [13, 10, 14], 24), LEAVES, lamp);
  // the thumb in front of it, the fingers hold against it from the other side
  const left = TOMATO.x - 270 * (1 - 0.07 * k);
  part(ctx, limb(spline([[left - 96, TOMATO.y + 330], [left - 92, TOMATO.y + 190], [left - 26, TOMATO.y + 84], [left + 66, TOMATO.y + 30]], 24), [88, 74, 62, 50], 90), HANDS.skin, lamp, { edge: 0.06, wrap: 0.5 });
  // one line more on the skin for every bit of pressure, from both sides towards the middle
  beats.forEach((start, i) => {
    const a = came(t, start, 0.2);
    if (a <= 0) return;
    const line = tomatoLine(k, 0.92 - i * 0.13);
    const span = 20 - 2 * i;
    const most = (way) => line.reduce((best, [px], n) => (way * px > way * line[best][0] ? n : best), 0);
    for (const middle of [most(1), most(-1)]) trail(ctx, Array.from({ length: 2 * span + 1 }, (_, n) => line[(middle + n - span + 120) % 120]), { from: 0.5 - 0.5 * a, to: 0.5 + 0.5 * a, w: 9 + i, alpha: 0.95 - 0.06 * i, smooth: false });
  });
  const bead = came(t, beats[4] + 0.1, 0.3); // it would burst any moment
  if (bead > 0) part(ctx, oval([TOMATO.x + 96, TOMATO.y - 168 + 8 * bead], 13 * bead, 16 * bead), matter('#ffc95a', '#ffffff', '#c06a3a'), lamp, { edge: 0.2 });
}
const loopToTomato = roundJoin(() => [...LOOP, 1], () => [TOMATO.x, TOMATO.y, 270, 0.85], { m: [960, 520, 330], lead: 0.42, dur: 0.95, light: true, draw(ctx, spot, flat) { ringOfLight(ctx, spot, flat); } });

// ── 2.16: a glass that has started to slide ──
const SLOPE = 0.2;
const EDGE = [980, 560]; // the corner of the table, over which it goes
const GLASS = { w: 150, h: 214 };
/** Where the foot of the glass is, and how far it has tipped */
function glassAt(t, s) {
  const [over, meets] = [s.w('started') + 0.12, s.w('slide') - 0.08];
  const u = lin(s.a - 0.5, over, t);
  if (t < over) { const along = 560 * (1 - u ** 1.8) + 42; return [EDGE[0] - along * Math.cos(SLOPE), EDGE[1] - along * Math.sin(SLOPE), SLOPE]; }
  const v = lin(over, meets, t);
  const settle = Math.exp(-5 * Math.max(0, t - meets)) * Math.sin(16 * Math.max(0, t - meets));
  return [mix(EDGE[0] - 41, 1262, v) , mix(EDGE[1] - 8, 716, 0.42 * v + 0.58 * v * v) + 16 * settle, mix(SLOPE, 0.52, s2(Math.min(1, v * 1.4))) * (1 - 0.86 * s2(lin(meets - 0.1, meets + 0.5, t))) + 0.05 * settle];
}
function tumbler(ctx, [x, y, angle], slosh, lamp, a = 1) {
  const { w, h } = GLASS;
  scaled(ctx, x, y, 1, (c) => {
    c.globalAlpha *= a;
    const near = [lamp[0] - x, lamp[1] - y];
    const body = [[-w * 0.42, 0], [w * 0.42, 0], [w * 0.5, -h], [-w * 0.5, -h]];
    form(c, body, rgba('#8fa4ea', 0.34), sh(-w * 0.5, 0, -w * 0.2, 0, '#ffffff', 0.7), sh(w * 0.5, 0, w * 0.2, 0, '#d9c0ff', 0.4));
    c.save();
    c.beginPath();
    trace(c, body.map(([px, py]) => [px * 0.92, py * 0.97 - 4]));
    c.clip();
    const level = Math.tan(clamp(-angle + slosh, -0.7, 0.7)); // water stays level
    form(c, [[-w, -h * 0.62 - level * w], [w, -h * 0.62 + level * w], [w, 20], [-w, 20]], '#5f78d8', sh(-w * 0.5, 0, w * 0.3, 0, '#d6e6ff', 0.7), sh(0, 0, 0, -h * 0.5, '#26308a', 0.6));
    form(c, [[-w, -h * 0.62 - level * w], [w, -h * 0.62 + level * w], [w, -h * 0.59 + level * w], [-w, -h * 0.59 - level * w]], '#e6f0ff');
    c.restore();
    form(c, (q) => { trace(q, oval([0, -h], w * 0.5, w * 0.1, 0, 60)); trace(q, oval([0, -h], w * 0.44, w * 0.07, 0, 60).reverse()); }, '#f4f0ff');
    part(c, plank(-w * 0.42, -12, w * 0.84, 13, 5), matter('#a9b6f0', '#ffffff', '#4a55a8', '#ffffff'), near, { edge: 0.2 });
  }, angle);
}
const REACH = spline([[1800, 90], [1880, 330], [1800, 610], [1650, 742], [1500, 768]], 90);
/** The dining room at night. The camera lies askew like the table: everything in it is drawn upright and turned by the same angle */
function diningRoom(ctx) {
  scaled(ctx, EDGE[0], EDGE[1], 1, (c) => {
    const moon = [560, -900];
    const wood = matter('#2f2358', '#8d6a9c', '#0f0c2e', '#d9c0ff');
    // floor boards and skirting
    form(c, plank(-1500, 470, 3400, 1000), '#1b1444', sh(300, 470, 300, 860, '#5a4080', 0.6));
    for (let i = -7; i < 12; i++) form(c, [[i * 170, 470], [i * 170 + 5, 470], [i * 300 + 160, 1300], [i * 300 + 146, 1300]], rgba('#0a0826', 0.6));
    form(c, plank(-1500, 440, 3400, 30), '#3a2c66');
    // the window with its curtains
    part(c, plank(190, -520, 500, 560, 6), wood, moon, { edge: 0.03 });
    form(c, plank(214, -496, 452, 512), '#2a3a8c', sh(440, -496, 440, 60, '#7c8ce0', 0.55));
    form(c, oval([560, -330], 58, undefined, 0, 60), '#e6ecff', orb(560, -330, 90, '#ffffff', 0.5));
    for (const [x, y] of [[270, -440], [340, -300], [300, -120], [430, -420], [600, -160]]) form(c, oval([x, y], 4), '#e6ecff');
    form(c, plank(432, -496, 14, 512), '#241a4e');
    form(c, plank(214, -260, 452, 12), '#241a4e');
    for (const side of [-1, 1]) part(c, even([[440 + side * 190, -560, 1], [440 + side * 330, -560, 1], [440 + side * 320, -200], [440 + side * 340, 210, 1], [440 + side * 226, 200, 1], [440 + side * 236, -160]], 70, 0.4), matter('#3d2c6c', '#a088c8', '#151038', '#e0d0ff'), moon, { edge: 0.05, wrap: 0.4 });
    form(c, [[214, 470], [666, 470], [820, 900], [180, 900]], null, sh(440, 460, 460, 880, '#7c8ce0', 0.4));
    // a chair pushed back
    for (const x of [742, 906]) part(c, plank(x, -60, 22, 690, 6), wood, moon, { edge: 0.12 });
    for (const y of [-40, 50, 140]) part(c, plank(742, y, 186, 34, 8), wood, moon, { edge: 0.1 });
    part(c, plank(722, 260, 230, 36, 8), wood, moon, { edge: 0.1 });
  }, SLOPE);
}
/** What else stands on the table and does not slide: a plate with its cutlery and a bottle */
function stillThere(ctx, lamp) {
  scaled(ctx, EDGE[0], EDGE[1], 1, (c) => {
    const near = [lamp[0] - EDGE[0], lamp[1] - EDGE[1]];
    const china = matter('#a99ac4', '#fff0dc', '#4a3f80', '#ffffff');
    part(c, even([[-1010, -4, 1], [-700, -4, 1], [-664, -34, 1], [-1046, -34, 1]], 40, 0.4), china, near, { edge: 0.1 });
    part(c, oval([-855, -36], 192, 9), china, near, { edge: 0.2 });
    part(c, capsule([-630, -8], [-430, -8], 6, 7), matter('#8f88c8', '#ffffff', '#3a3576'), near);
  }, SLOPE);
}
function glassShot(ctx, t, s) {
  lay(ctx, black('glass', [1240, 440, 900, 560, 0.55, 1.5]));
  const lamp = [1500, 60];
  diningRoom(ctx);
  halo(ctx, 1230, 560, 760, '#c98a5a', 0.3, { grain: 0.4 });
  // the table is so large that we see only its corner
  part(ctx, [[-160, EDGE[1] - 1140 * Math.tan(SLOPE)], EDGE, [EDGE[0] - 14, EDGE[1] + 84], [-160, EDGE[1] - 1120 * Math.tan(SLOPE) + 86]], matter('#7a4a68', '#ffc98a', '#2c1c4c', '#ffe9b8'), lamp, { edge: 0.03, wrap: 0.5 });
  part(ctx, [[-160, 400], [EDGE[0] - 150, EDGE[1] + 56], [EDGE[0] - 190, 1240], [-160, 1240]], matter('#2a1f52', '#6a4a80', '#0e0b2a'), lamp, { edge: 0 });
  stillThere(ctx, lamp);
  // where it was: wet traces on the wood and pale copies in the air
  const now = glassAt(t, s);
  for (let i = 5; i > 0; i--) {
    const before = glassAt(Math.min(t, s.w('slide') - 0.08) - i * 0.13, s);
    const moved = Math.hypot(now[0] - before[0], now[1] - before[1]);
    if (moved > 24) tumbler(ctx, before, 0, lamp, 0.13 * lin(24, 120, moved) * (1 - i / 7) * (1 - lin(s.w('slide') + 0.2, s.w('slide') + 0.9, t)));
  }
  const reach = xo(lin(s.w('catch') + 0.05, s.w('slide') - 0.3, t)); // your hand is there before the glass
  const meets = s.w('slide') - 0.08;
  const [hand] = share(REACH, reach, reach, 2);
  const caught = t > meets ? now[1] - 716 : 0;
  const palm = [hand[0], hand[1] + caught];
  halo(ctx, palm[0] - 130, palm[1] - 40, 330, P.g3, 0.55, { grain: 0.3 });
  if (reach > 0) {
    const way = mix(Math.PI * 0.62, Math.PI + 0.05, s2(reach));
    handS(ctx, ...palm, 2.6, { who: HANDS, pose: 'cup', angle: way, lamp, arm: 620, armR: [36, 62] });
  }
  tumbler(ctx, now, 0.24 * Math.sin(t * 7.5) * (1 - lin(meets + 0.2, meets + 1.2, t)), lamp);
  if (reach > 0.98) for (let i = 0; i < 3; i++) part(ctx, limb(spline([[palm[0] - 196, palm[1] + 26 - i * 4], [palm[0] - 268 - i * 9, palm[1] - 6 - i * 14], [palm[0] - 296 + i * 5, palm[1] - 62 - i * 9]], 12), [21, 19, 15], 30), HANDS.skin, lamp, { edge: 0.08 });
  // its arc stays in the air
  trail(ctx, share(REACH, 0, reach, 90).map(([x, y]) => [x - 90, y - 16]), { w: 16, smooth: false });
  trail(ctx, share(REACH, 0, reach, 90).map(([x, y], i) => [x - 150 - i * 0.2, y - 44 + i * 0.2]), { w: 7, alpha: 0.6, smooth: false });
  const spark = Math.sin(Math.PI * lin(meets - 0.05, meets + 0.6, t));
  if (spark > 0) halo(ctx, 1262, 720, 300 * (0.6 + 0.4 * spark), '#fff0b0', 0.9 * spark, { flat: 0.5, grain: 0.25 });
}
const tomatoToRim = roundJoin(crept(0.05, [TOMATO.x, TOMATO.y, 270, 0.85]), (t, s) => { const [x, y, a] = glassAt(t, s); return [x + GLASS.h * Math.sin(a), y - GLASS.h * Math.cos(a), GLASS.w / 2, 0.2]; }, { m: [960, 500, 330], lead: 0.42, dur: 0.95, light: true, draw(ctx, spot, flat) { ringOfLight(ctx, spot, flat); } });

// ── 2.17: the empty pot, and somebody who has looked for it for years ──
const EMPTY = { x: 1330, y: 590, r: 330, flat: 0.32 };
const workshop = () => ground('workshop of the brains', spots(0.1, [1330, 330, 760, 460, 0.7, 1.5], [520, 900, 700, 300, 0.2]), [[0, '#0a0c30'], [0.4, '#1f2263'], [0.75, '#4d4a9c'], [1, '#b8a0d0']], { grain: 0.26 });
const DUSK_STEEL = matter('#8a86c4', '#fff0d6', '#2c2a68', '#ffffff');
function emptyPot(ctx, t, s) {
  const { x, y, r, flat } = EMPTY;
  lay(ctx, workshop());
  const lamp = [x, -120];
  // a shelf full of brains for robots, they come on at their word
  const on = s.w('brains') - 0.35;
  part(ctx, plank(1054, 300, 990, 20, 3), matter('#4a4486', '#e0b4b0', '#1b1846'), lamp, { edge: 0.1 });
  for (let i = 0; i < 6; i++) {
    const lit = came(t, on + i * 0.09, 0.2);
    const bx = 1130 + i * 138;
    shade(ctx, oval([bx, 300], 56, 7), [bx, 296], [bx, 308], '#0a0c30', 0.8);
    mindDisc(ctx, bx, 242, 54, { on: 0.15 + 0.85 * lit, turn: t * (0.3 + 0.9 * lit) + i, lamp, glow: lit > 0.5 });
  }
  form(ctx, plank(-120, 960, W + 240, 300), '#15164a', sh(x, 960, x, 1120, '#5d4d9c', 0.6));
  // the pot stands on a low bench
  shade(ctx, oval([x, 1000], r * 1.5, 60), [x, 960], [x, 1050], '#07081f', 0.8);
  const iron = matter('#5a4a94', '#e0a8a0', '#1f1a4c', '#ffe0b0');
  part(ctx, oval([x, y], r, r * flat, 0, 120), matter('#17154a', '#4a3f86', '#08081f', '#8a6fb0'), [x, y + 700], { edge: 0.03, wrap: 0.5 });
  ctx.save();
  ctx.beginPath();
  trace(ctx, oval([x, y], r, r * flat, 0, 120));
  ctx.clip();
  form(ctx, oval([x, y + 62], r * 0.9, r * flat * 0.72, 0, 90), '#2c2a78', orb(x - 20, y + 60, 210, '#6a62ae', 0.6, 1.2));
  // the light of his torch goes over the bottom from one side to the other, and nothing lies there
  const torch = [1092, 604];
  const spot = [x + 40 + 175 * Math.sin(1.5 * (t - s.a) - 1.2), y + 58 + 10 * Math.cos(2.3 * (t - s.a))];
  form(ctx, [[torch[0], torch[1] - 8], [spot[0] + 20, spot[1] - 36], [spot[0] + 20, spot[1] + 36], [torch[0], torch[1] + 8]], null, sh(...torch, spot[0] + 160, spot[1], '#ffe6b0', 0.5));
  form(ctx, oval(spot, 104, 36, 0, 60), '#ffdf9e', sh(spot[0] - 30, spot[1], spot[0] + 118, spot[1], '#fffbe8', 0.9));
  halo(ctx, ...spot, 190, '#ffdf9e', 0.5, { flat: 0.4, grain: 0.4 });
  ctx.restore();
  const looks = came(t, s.w('Deepak') - 0.1, 0.9);
  const asks = came(t, s.w('where') - 0.1, 0.5);
  // he leans over the rim and looks in
  const foot = [806, 1052];
  shade(ctx, oval([foot[0], foot[1]], 220, 26), [foot[0], foot[1] - 20], [foot[0], foot[1] + 30], '#07081f', 0.8);
  const aim = Math.atan2(spot[1] - torch[1], spot[0] - torch[0]) * 0.6;
  part(ctx, put(capsule([-62, 0], [-10, 0], 11, 12), torch, aim), DUSK_STEEL, [x, 0], { edge: 0.14 });
  part(ctx, put([[-16, -13], [4, -19], [4, 19], [-16, 13]], torch, aim), DUSK_STEEL, [x, 0], { edge: 0.14 });
  form(ctx, put(oval([5, 0], 5, 18, 0, 24), torch, aim), '#fffbe8');
  personS(ctx, ...foot, 900, { ...CAST.pathak, t, lamp, arms: 'desk', bow: 0.16 + 0.24 * looks + 0.05 * asks, nod: -0.4 - 0.5 * looks - 0.1 * asks + 0.03 * Math.sin(t * 1.7), l: 0.1, r: 1, turn: 1 });
  const front = [...Array.from({ length: 41 }, (_, i) => { const a = Math.PI - (i / 40) * Math.PI; return [x + r * Math.cos(a), y + r * flat * Math.sin(a)]; }), [x + r * 0.95, 960], [x + r * 0.7, 1016], [x - r * 0.7, 1016], [x - r * 0.95, 960]];
  part(ctx, front, iron, [x - 300, 100], { edge: 0.03, wrap: 0.5 });
  form(ctx, (c) => { trace(c, oval([x, y], r * 1.03, r * flat * 1.05, 0, 120)); trace(c, oval([x, y - 1], r * 0.96, r * flat * 0.92, 0, 120).reverse()); }, '#9a80bc', sh(x - 200, y - 100, x + 260, y + 80, '#ffe6c0', 0.75));
  for (const side of [-1, 1]) part(ctx, limb(spline([[x + side * r * 0.98, y + 70], [x + side * (r + 66), y + 76], [x + side * (r + 72), y + 160], [x + side * r * 0.96, y + 176]], 16), [16, 18, 16], 40), iron, [x, 0], { edge: 0.1 });
  // who it is
  const [a, z] = [came(t, s.w('Deepak') + 0.1, 0.3), 1 - came(t, s.b - 0.55, 0.2)];
  label(ctx, 'DEEPAK PATHAK', 96, 196, { size: 104, color: '#fff2d8', a: a * z });
  source(ctx, ['CO-FOUNDER & CEO, SKILD AI · 2026'], 100, 250, { a: a * z, color: '#e6dcf4' });
}
/** The round opening of the pot opens until it is the picture of the clip */
const potToClip = {
  k: 'fn', lead: 0.6, dur: 1.2,
  fn(ctx, u, before, after, t, s) {
    flight(ctx, u, before, after, { a: crept(0.05, [EMPTY.x, EMPTY.y, EMPTY.r * 0.95])(t, s), b: [1416, 474, 400], m: [1416, 500, 440], swap: 0.16, edge: (r) => oval([0, 0], r, r * mix(EMPTY.flat, 1, s2(lin(0.3, 0.6, u))), 0, 110) });
  },
};

// ── 2.19: nobody wrote it down ──
const BOOK = { x: 960, y: 560, w: 560, h: 690 };
const PAPER = matter('#8f84c0', '#f4e4d4', '#3f3678', '#fffaf0');
const PEN_TO = [1210, 470];
/** The three movements we saw, each as a drawing of one glowing line on its place in the book: the sock and the way into it, the tomato, the glass and the arc under it */
const closed = (points, count) => { const line = even(points, count, 0.5); return [...line, line[0]]; };
const KEPT = [
  { middle: [650, 520], lines: [
    closed([[792, 330, 1], [792, 440, 1], [676, 444], [640, 480], [628, 590], [604, 706], [548, 744], [494, 708], [504, 610], [522, 470], [560, 372], [640, 332]], 120),
    spline([[880, 300], [790, 372], [660, 386], [578, 470], [550, 640], [562, 690], [582, 640], [606, 500], [680, 416], [800, 402]], 100),
  ] },
  { middle: [1130, 400], lines: [
    closed([[1020, 404], [1036, 342], [1080, 312], [1130, 322], [1180, 312], [1224, 342], [1240, 404], [1218, 466], [1170, 498], [1090, 498], [1042, 466]], 90),
    spline([[1068, 288], [1100, 320], [1130, 324], [1136, 270], [1130, 324], [1162, 320], [1194, 288]], 50),
  ] },
  { middle: [1300, 660], lines: [
    [[1262, 566], [1262, 712], [1350, 724], [1372, 580], [1262, 566]].flatMap(([x, y], i, all) => (i < 4 ? Array.from({ length: 12 }, (_, n) => [mix(x, all[i + 1][0], n / 12), mix(y, all[i + 1][1], n / 12)]) : [[x, y]])),
    spline([[1020, 616], [1130, 654], [1224, 688]], 30), // the table it slid from
    spline([[1500, 430], [1512, 560], [1478, 690], [1406, 768], [1322, 786], [1270, 768]], 60),
  ] },
];
/** The desk from above: boards, an ink pot, and what others tried to write about it */
function desk(ctx, lamp) {
  lay(ctx, black('book', [900, 520, 1000, 560, 0.6, 1.5]));
  for (const y of [-40, 176, 392, 608, 824, 1040]) form(ctx, plank(-160, y, W + 320, 5), rgba('#05041c', 0.7));
  for (let i = 0; i < 16; i++) form(ctx, limb(spline([[-160 + i * 137, 90 + ((i * 7) % 5) * 216], [-40 + i * 137, 84 + ((i * 7) % 5) * 216], [120 + i * 137, 92 + ((i * 7) % 5) * 216]], 14), [1, 2.4, 1], 30), rgba('#8a6a9c', 0.3));
  const [x, y] = [196, 250];
  shade(ctx, oval([x + 26, y + 30], 104, 96), [x, y], [x + 90, y + 100], '#04031a', 0.8);
  part(ctx, plank(x - 78, y - 78, 156, 156, 34), matter('#2f3f92', '#a9b8ff', '#101648', '#e6ecff'), lamp, { edge: 0.06 });
  part(ctx, oval([x, y], 50), GOLD, lamp, { edge: 0.1 });
  form(ctx, oval([x, y], 38), '#0b0a2c', sh(x + 30, y - 30, x - 10, y + 10, '#6a78d8', 0.5));
  for (const [px, py, r, turn] of [[1730, 800, 86, 0.3], [212, 846, 74, 1.4], [1764, 214, 62, 2.2]]) {
    shade(ctx, oval([px + 20, py + 24], r * 1.05, r), [px, py], [px + r, py + r], '#04031a', 0.8);
    part(ctx, put(even([[-86, -20], [-60, -70], [-8, -62], [26, -88], [74, -52], [66, -6], [92, 34], [44, 80], [2, 62], [-44, 84], [-78, 38]], 60, 0.25), [px, py], turn, r / 90), PAPER, lamp, { edge: 0.06 });
    for (const [a, b, c] of [[[-60, -50], [-10, -10], [20, -70]], [[-10, -10], [50, 20], [70, -30]], [[-10, -10], [-20, 50], [-64, 30]], [[50, 20], [10, 40], [30, 74]]]) form(ctx, put([a, b, c], [px, py], turn, r / 90), rgba('#3f3678', 0.42));
  }
}
function emptyPage(ctx, t, s) {
  desk(ctx, [900, -400]);
  const fades = KEPT.map((_, i) => 1 - s2(lin(s.w('Nobody') + 0.28 + i * 0.2, s.w('Nobody') + 0.85 + i * 0.24, t)));
  const light = fades.reduce((a, b) => a + b, 0) / 3;
  const { x, y, w, h } = BOOK;
  const lamp = [x + 100, y - 900];
  form(ctx, plank(x - w - 4, y - h / 2 + 6, 2 * w + 68, h + 66, 20), rgba('#05061a', 0.7));
  part(ctx, plank(x - w - 34, y - h / 2 - 26, 2 * w + 68, h + 60, 16), matter('#3c2a62', '#b07a80', '#130f34', '#ffd9a0'), lamp, { edge: 0.02 });
  for (const side of [-1, 1]) {
    const page = even([[x, y - h / 2 + 18, 1], [x + side * w * 0.3, y - h / 2 - 6], [x + side * w, y - h / 2 + 8, 1], [x + side * w, y + h / 2 + 8, 1], [x + side * w * 0.3, y + h / 2 - 6], [x, y + h / 2 + 18, 1]], 90, 0.4);
    part(ctx, page, PAPER, lamp, { edge: 0.02, wrap: 0.5 });
    form(ctx, page, null, sh(x, y, x + side * 150, y, '#3f3678', 0.6));
    for (let i = 0; i < 9; i++) form(ctx, plank(side > 0 ? x + 70 : x - w + 50, y - h / 2 + 96 + i * 62, w - 120, 2.5), rgba('#4a3f86', 0.3));
  }
  form(ctx, plank(x - w - 40, y - h / 2 - 30, 2 * w + 80, h + 70, 16), null, (c) => { c.globalAlpha *= 0.42 * (1 - light); c.fillStyle = '#120f3a'; c.fill(); });
  KEPT.forEach(({ middle, lines }, i) => {
    if (fades[i] <= 0) return;
    halo(ctx, ...middle, 260, P.g3, 0.35 * fades[i], { grain: 0.3 });
    lines.forEach((line, n) => trail(ctx, line, { from: 1 - fades[i] ** 0.6, w: n ? 13 : 8, alpha: (n ? 1 : 0.75) * fades[i], smooth: false }));
  });
  // the pen comes when there is nothing left to see
  const come = xo(lin(s.w('wrote') - 0.12, s.w('down') - 0.14, t));
  if (come > 0) {
    const waits = lin(s.w('down'), s.b, t);
    const [px, py] = [mix(2300, PEN_TO[0], come), mix(-160, PEN_TO[1], come) - 26 * Math.sin(Math.PI * clamp(waits * 1.6)) * (waits < 0.63 ? 1 : 0)];
    const dot = came(t, s.w('down') - 0.1, 0.12);
    form(ctx, oval(PEN_TO, 15 * dot, 12 * dot), '#1a1248');
    shade(ctx, capsule([px - 10, py + 26], [px + 300, py - 150], 9, 18), [px, py + 60], [px + 60, py - 60], '#1a1448', 0.7);
    handS(ctx, px + 262, py - 40, 1.75, { who: { skin: matter('#6a4256', '#f0b080', '#2a1838'), sleeve: matter('#4a4486', '#c9a0c0', '#1b1846') }, pose: 'pinch', angle: Math.PI + 0.16, lamp, arm: 700, armR: [36, 62] });
    scaled(ctx, px, py, 1, (c) => {
      const near = [-200, -700];
      part(c, capsule([52, 0], [330, 0], 15, 17), matter('#2f2a78', '#d9a8c0', '#120f3a', '#fff0d0'), near, { edge: 0.12 });
      part(c, [[58, -15], [58, 15], [14, 5], [0, 0], [14, -5]], GOLD, near, { edge: 0.12 });
      part(c, plank(56, -17, 16, 34, 3), GOLD, near);
    }, -0.62);
  }
}
const TILE = [1016, 74, 800, 790]; // where the picture of the clip hangs
/** The picture of the clip turns pale and is the right page. Then we step back and the desk comes in round it */
const clipToPage = {
  k: 'fn', lead: 0.45, dur: 1.2,
  fn(ctx, u, clip, after) {
    const [x, y, w, h] = TILE;
    const pale = s2(lin(0.04, 0.3, u));
    const back = s2(lin(0.22, 1, u));
    const wide = s2(lin(0.24, 0.78, u));
    const page = [BOOK.x + BOOK.w / 2, BOOK.y, BOOK.w / 2];
    if (wide < 1) clip(ctx);
    const { s, x: dx, y: dy } = zoomTo(lookOn(page, [x + w / 2, y + h / 2, w / 2]), { s: 1, x: 0, y: 0 }, back);
    ctx.save();
    ctx.globalAlpha *= pale;
    if (wide < 1) {
      ctx.beginPath();
      trace(ctx, plank(mix(x, -120, wide), mix(y, -120, wide), mix(w, W + 240, wide), mix(h, 1320, wide), 6));
      ctx.clip();
    }
    scaled(ctx, dx, dy, s, after);
    ctx.restore();
  },
};

/** The dot of the pen becomes the light in the first bodies */
const penToBodies = roundJoin(crept(0.04, [...PEN_TO, 26, 1]), crept(0.05, tailorsHeart), { m: [960, 540, 330], lead: 0.42, dur: 0.95, draw(ctx, [x, y, r], flat, v) {
  if (v < 0.5) form(ctx, oval([x, y], r * 0.4, r * 0.32), '#231a5a');
} });

// ── 2.21: four strange kitchens ──
const ROOMS = [
  { at: [0, 0], floor: '#8f86c4', light: '#e4d8f0', tile: 86, sign: [270, 170] },
  { at: [972, 0], floor: '#6f9cb0', light: '#d8f0e8', tile: 60, sign: [660, 110] },
  { at: [972, 552], floor: '#b98a86', light: '#ffe6cc', tile: 110, sign: [230, 146] },
  { at: [0, 552], floor: '#7a82b8', light: '#f0e4d8', tile: 72, sign: [690, 180] },
];
const CELL = { w: 948, h: 528 };
const TOP_LAMP = [-300, -500];
const WOODEN = matter('#9a6a78', '#ffd9a8', '#43285c', '#fff0cc');
const STONE = matter('#d9cbd8', '#fff8ea', '#7f72ac', '#ffffff');
const FRONTS = matter('#5a4f9c', '#d6b8e0', '#241f5c', '#ffffff');
const stove = (c, x, y, w, h) => { part(c, plank(x, y, w, h, 6), matter('#2f2c6a', '#a890c8', '#100e34'), TOP_LAMP, { edge: 0.03 }); for (const [u, v, r] of [[0.28, 0.28, 0.16], [0.72, 0.28, 0.12], [0.28, 0.74, 0.12], [0.72, 0.74, 0.16]]) { form(c, oval([x + u * w, y + v * h], r * w), '#15133f'); form(c, oval([x + u * w, y + v * h], r * w * 0.62), '#4a4486'); } };
const sink = (c, x, y, w, h) => { part(c, plank(x, y, w, h, 14), matter('#a9b0dc', '#ffffff', '#5a62a0', '#ffffff'), TOP_LAMP, { edge: 0.05 }); part(c, plank(x + 10, y + 10, w - 20, h - 20, 12), matter('#8088c0', '#e6ecff', '#3a4288'), [900, 900], { edge: 0.05 }); part(c, capsule([x + w / 2, y + 2], [x + w / 2, y + h * 0.42], 6, 7), LIGHT_STEEL, TOP_LAMP); };
const LIGHT_STEEL = matter('#d6daf4', '#ffffff', '#6a72b0', '#ffffff');
const fridge = (c, x, y, w, h) => { part(c, plank(x, y, w, h, 8), matter('#e6e0ee', '#ffffff', '#8f86bc', '#ffffff'), TOP_LAMP, { edge: 0.05 }); part(c, plank(x + 12, y + h - 4, w - 24, 10, 4), LIGHT_STEEL, TOP_LAMP); };
const table = (c, x, y, r) => { form(c, oval([x + 14, y + 18], r), rgba('#241f5c', 0.35)); part(c, oval([x, y], r, undefined, 0, 80), WOODEN, TOP_LAMP, { edge: 0.03, wrap: 0.5 }); };
const chair = (c, x, y, angle) => part(c, put(plank(-26, -26, 52, 52, 12), [x, y], angle), FRONTS, TOP_LAMP, { edge: 0.08 });
const cupOn = (c, x, y, r = 15) => { form(c, oval([x + 5, y + 7], r), rgba('#241f5c', 0.4)); part(c, capsule([x, y], [x + r * 1.5, y - r * 0.6], 5, 4), GOLD, TOP_LAMP); part(c, oval([x, y], r), GOLD, TOP_LAMP, { edge: 0.12 }); form(c, oval([x, y], r * 0.7), '#5a2f3a'); };
const board = (c, x, y, w, h, angle) => part(c, put(plank(-w / 2, -h / 2, w, h, 8), [x, y], angle), WOODEN, TOP_LAMP, { edge: 0.05 });
const CUPS = [[60, 180], [270, 486], [890, 470], [186, 400]]; // where the cup stands in each kitchen
/** What stands where. Everything is somewhere else in every kitchen, only the cup is always the golden one */
const FURNITURE = [
  (c) => { part(c, plank(0, 0, 948, 96), STONE, TOP_LAMP, { edge: 0.01 }); part(c, plank(0, 96, 100, 432), STONE, TOP_LAMP, { edge: 0.01 }); stove(c, 560, 6, 150, 86); sink(c, 10, 290, 82, 130); fridge(c, 806, 0, 142, 118); chair(c, 612, 186, 0); chair(c, 796, 188, 0.1); table(c, 704, 184, 66); cupOn(c, ...CUPS[0]); board(c, 452, 48, 90, 56, 0.1); },
  (c) => { part(c, plank(850, 0, 98, 528), STONE, TOP_LAMP, { edge: 0.01 }); part(c, plank(560, 196, 230, 104, 10), STONE, TOP_LAMP, { edge: 0.02 }); stove(c, 856, 190, 86, 150); sink(c, 612, 207, 130, 82); fridge(c, 0, 0, 118, 142); part(c, plank(0, 446, 330, 82), STONE, TOP_LAMP, { edge: 0.02 }); cupOn(c, ...CUPS[1]); board(c, 900, 440, 56, 90, 0.05); chair(c, 690, 350, 0); board(c, 120, 486, 90, 52, 0.06); },
  (c) => { part(c, plank(0, 430, 948, 98), STONE, TOP_LAMP, { edge: 0.01 }); stove(c, 90, 438, 150, 86); sink(c, 640, 438, 130, 82); fridge(c, 830, 208, 118, 142); part(c, plank(0, 0, 420, 78), FRONTS, TOP_LAMP, { edge: 0.02 }); chair(c, 782, 142, 0); chair(c, 868, 144, 0.1); form(c, plank(740, 38, 180, 100, 12), rgba('#241f5c', 0.35)); part(c, plank(728, 22, 180, 100, 12), WOODEN, TOP_LAMP, { edge: 0.03 }); cupOn(c, ...CUPS[2]); board(c, 470, 478, 90, 56, -0.08); },
  (c) => { part(c, plank(0, 0, 948, 84), FRONTS, TOP_LAMP, { edge: 0.01 }); part(c, plank(0, 0, 104, 250), STONE, TOP_LAMP, { edge: 0.01 }); part(c, plank(520, 434, 428, 94), STONE, TOP_LAMP, { edge: 0.01 }); stove(c, 9, 120, 86, 120); sink(c, 760, 440, 130, 82); fridge(c, 850, 90, 98, 130); chair(c, 160, 326, 0); chair(c, 58, 420, 0.1); table(c, 160, 420, 74); cupOn(c, ...CUPS[3]); board(c, 610, 480, 90, 56, 0.1); },
];
const ENTER = (s) => [s.r('2.21') - 0.1, s.w('every') - 0.05, s.w('first day') - 0.05, s.w('job') - 0.05];
/** He goes round, through the doors in the walls and past the furniture: [x, y] on the screen */
const WAY = [[-120, 344], [560, 344], [1420, 344], [1640, 884], [360, 884]];
/** What he still knows from the kitchen before: a cyan ring where the cup stood there. It breaks up while the number falls back to one, u 0..1 */
function knownSpot(ctx, [x, y], u) {
  if (u <= 0 || u >= 1) return;
  const lost = s2(lin(0.45, 1, u));
  const a = s2(lin(0, 0.18, u)) * (1 - lost);
  const r = 40 + 34 * lost;
  halo(ctx, x, y, 2.6 * r, P.c2, 0.7 * a, { grain: 0.3 });
  ctx.save();
  ctx.globalAlpha *= a;
  for (let i = 0; i < 8; i++) {
    const from = (i / 8) * 2 * Math.PI + 0.9 * u;
    form(ctx, limb(Array.from({ length: 7 }, (_, n) => { const at = from + (n / 6) * mix(0.62, 0.2, lost); return [x + r * Math.cos(at), y + r * Math.sin(at)]; }), [4, 5, 4], 20), P.c1);
  }
  ctx.restore();
}
function dayOne(ctx, x, y, u, old) {
  if (u <= 0) return;
  const wide = 300;
  scaled(ctx, x, y, Math.max(0.05, s2(lin(0, 0.4, u))) + 0.1 * Math.sin(Math.PI * lin(0.3, 1, u)), (c) => {
    c.globalAlpha *= lin(0, 0.3, u);
    form(c, plank(-wide / 2 + 8, -50 + 12, wide, 100, 12), rgba('#1a1448', 0.45));
    part(c, plank(-wide / 2, -50, wide, 100, 12), matter('#1f1b56', '#6d5ab0', '#0d0b30', '#ffd9a0'), [-300, -500], { edge: 0.03 });
    label(c, 'DAY', -wide / 2 + 26, 30, { size: 92, color: '#ffe9b8' });
    c.beginPath();
    c.rect(wide / 2 - 106, -42, 96, 84);
    c.clip();
    // the number falls back to one
    const roll = s2(lin(0.45, 1, u));
    label(c, String(old), wide / 2 - 58, 30 + 104 * roll, { size: old > 9 ? 78 : 92, align: 'center', color: '#8a7ab8' });
    label(c, '1', wide / 2 - 58, 30 - 104 * (1 - roll), { size: 92, align: 'center', color: '#8ff0ff' });
  });
}
function fourKitchens(ctx, t, s) {
  form(ctx, plank(-160, -160, W + 320, 1400), '#17143f');
  const starts = ENTER(s);
  ROOMS.forEach(({ at: [x, y], floor, light, tile }, i) => {
    const lit = came(t, starts[i] - 0.15, 0.4);
    ctx.save();
    ctx.translate(x, y);
    ctx.beginPath();
    ctx.rect(x ? 0 : -160, y ? 0 : -160, CELL.w + 160, CELL.h + 160);
    ctx.clip();
    form(ctx, plank(-160, -160, CELL.w + 320, CELL.h + 320), floor, sh(0, 0, CELL.w, CELL.h, light, 0.8));
    ctx.strokeStyle = rgba('#3a3078', 0.2);
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let n = -1; n < 16; n++) { ctx.moveTo(n * tile, -160); ctx.lineTo(n * tile, 700); ctx.moveTo(-160, n * tile); ctx.lineTo(1120, n * tile); }
    ctx.stroke();
    FURNITURE[i](ctx);
    form(ctx, plank(-160, -160, CELL.w + 320, CELL.h + 320), null, (c) => { c.globalAlpha *= 0.62 * (1 - lit); c.fillStyle = '#14103c'; c.fill(); });
    knownSpot(ctx, CUPS[Math.max(0, i - 1)], lin(starts[i] - 0.2, starts[i] + 0.75, t));
    ctx.restore();
  });
  // the walls between them, with the doors he goes through
  for (const wall of [[948, -160, 24, 394], [948, 454, 24, 336], [948, 980, 24, 400], [-160, 528, 1560, 24], [1600, 528, 480, 24]]) part(ctx, plank(...wall), matter('#2f2968', '#c9a0b8', '#120f38', '#ffe0b0'), [600, -300], { edge: 0.06 });
  ROOMS.forEach(({ at: [rx, ry], sign }, i) => dayOne(ctx, rx + sign[0], ry + sign[1], lin(starts[i] - 0.18, starts[i] + 0.42, t), [31, 9, 14, 7][i]));
  // one and the same robot, he goes past over the signs
  const u = starts.reduce((sum, start, i) => sum + s2(lin(start - (i ? 0.42 : 0.5), start + (i ? 0.1 : 0.3), t)), 0);
  const leg = Math.min(3, Math.floor(u));
  const v = u - leg;
  const [from, to] = [WAY[leg], WAY[leg + 1]];
  const [x, y] = u >= 4 ? WAY[4] : [mix(from[0], to[0], v), mix(from[1], to[1], v)];
  const heading = (n) => Math.atan2(WAY[n + 1][1] - WAY[n][1], WAY[n + 1][0] - WAY[n][0]);
  const walking = u < 4 ? Math.sin(Math.PI * v) : 0;
  const seeks = (1 - walking) * 0.55 * Math.sin((t - starts[0]) * 4.4);
  const h = 760;
  shade(ctx, oval([x + 22, y + 28], 0.13 * h, 0.12 * h), [x, y], [x + 70, y + 90], '#1a1448', 0.6);
  robotT(ctx, x, y, h, { who: SHELL.day, lamp: [x - 700, y - 700], angle: heading(leg) + 0.3 * seeks, turn: seeks, mind: 1, left: { to: [150 + 40 * walking * Math.sin(t * 16), -130 - 20 * seeks], pose: 'rest' }, right: { to: [150 - 40 * walking * Math.sin(t * 16), 130 - 20 * seeks], pose: 'rest' } });
}
/** The child tips over into the look from above: its head is his head */
const headToRobot = roundJoin(crept(0.05, childsHead),() => [430, 344, 66, 1], { m: [960, 520, 330], lead: 0.45, dur: 1.0 });

/** The spot of light in the pot shrinks to the first trail */
export const lightToSock = calm(roundJoin(LAST_LIGHT, () => [900, 520, 130, 1], { m: [960, 540, 380], lead: 0.45, dur: 1.0, light: true, draw(ctx, spot, flat, v) { ringOfLight(ctx, spot, flat, s2(lin(0.2, 0.5, v))); } }), 1);

export const trails = (onwards) => [
  { id: '2.14', draw: sockShot, out: loopToTomato },
  { id: '2.15', draw: creeping(0.05, tomatoShot), out: tomatoToRim },
  { id: '2.16', draw: creeping(0.04, glassShot), out: roundJoin(crept(0.04, (t, s) => { const [x, y, a] = glassAt(t, s); return [x + GLASS.h * Math.sin(a), y - GLASS.h * Math.cos(a), GLASS.w / 2, 0.2]; }), () => [EMPTY.x, EMPTY.y, EMPTY.r, EMPTY.flat], { m: [960, 520, 430], lead: 0.45, dur: 1.05 }) },
  { id: '2.17', draw: creeping(0.05, emptyPot), out: potToClip },
  { id: '2.19', draw: creeping(0.04, emptyPage), fromClip: clipToPage, out: penToBodies },
  { id: '2.20', draw: creeping(0.05, insideBodies), out: headToRobot },
  { id: '2.21', draw: creeping(0.025, fourKitchens), out: onwards },
];
