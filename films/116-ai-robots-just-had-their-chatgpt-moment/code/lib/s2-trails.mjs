// 2.14 to 2.21, what no library holds: only the movement glows. A sock, a tomato, a glass that slides, an empty pot, an empty page, four people, and four kitchens in which it is the first day every time.
import { clamp, even, flatLook, form, halo, limb, lin, mix, orb, P, personF, personS, rgba, s2, scaled, sh, spline, trace, W, xo } from '../../../../bausatz/index.mjs';
import { capsule, CAST, GOLD, handS, label, matter, mindDisc, other, oval, part, plank, robotT, SHELL, trail } from './signs.mjs';
import { put } from './matter.mjs';
import { flight, source } from './s4.mjs';
import { ground, lay, roundJoin, shade, spots } from './s1.mjs';
import { creeping, crept } from './s2.mjs';
import { LAST_LIGHT } from './s2-library.mjs';

const came = (t, start, long = 0.25) => s2(lin(start, start + long, t));
const NIGHT = [[0, '#07081f'], [0.4, '#14123e'], [0.75, '#2b2360'], [1, '#4c3470']];
const black = (key, ...list) => ground(`dark ${key}`, spots(0.06, ...list), NIGHT, { grain: 0.26 });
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
const CUFF = [880, 520];
const SOCK = spline([[880, 520], [760, 512], [640, 512], [548, 548], [508, 646], [486, 760]], 80);
const PULL = spline([[1880, 200], [1500, 300], [1140, 440], [880, 516], [640, 524], [520, 640], [600, 700], [760, 580], [890, 540], [1080, 560], [1260, 590], [1420, 560], [1490, 450], [1400, 350], [1290, 420], [1330, 540], [1440, 565]], 240);
const TURN = 0.375; // up to here the hand goes in
const LOOP = [1390, 456, 106];
const WOOL = matter('#4a4a9c', '#d0a0d0', '#17163f', '#ffe0b0');
const INNER = matter('#9a86c0', '#ffe0b0', '#3f2f6c', '#fff4dc');
function sockShot(ctx, t, s) {
  lay(ctx, black('sock', [1000, 480, 900, 520, 0.42, 1.5]));
  const goes = 0.375 * s2(lin(s.a - 0.35, s.w('turns') - 0.02, t)) + (1 - TURN) * s2(lin(s.w('turns') + 0.02, s.w('out') + 0.42, t));
  const [tip] = share(PULL, goes, goes, 2);
  const u = lin(TURN, 0.72, goes); // how much of it is turned
  halo(ctx, ...tip, 420, P.g3, 0.5, { grain: 0.3 });
  const lamp = [tip[0], tip[1] - 260];
  // what has come out already: the inner side with its loose threads
  if (goes > 0.52) {
    const tube = spline([CUFF, [mix(CUFF[0], tip[0], 0.35), mix(CUFF[1], tip[1], 0.35) + 34], [mix(CUFF[0], tip[0], 0.75), mix(CUFF[1], tip[1], 0.75) + 18], tip], 40);
    part(ctx, limb(tube, [92, 88, 84, 58], 90), INNER, lamp, { edge: 0.05, wrap: 0.5 });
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
    const rest = share(SOCK, 0, 1 - u, 50);
    const breathe = goes < TURN ? 7 * Math.sin(Math.PI * lin(0.2, TURN, goes)) : 0;
    const pulled = s2(lin(0, 0.3, u));
    part(ctx, limb(rest, [96, 90 + breathe, 84 + breathe, mix(92, 84, pulled), mix(70, 84, pulled)], 110), WOOL, lamp, { edge: 0.05, wrap: 0.5 });
    for (let i = 0; i < 6; i++) {
      const at = 0.16 + i * 0.13;
      if (at + 0.03 > 1 - u) continue;
      const [a, b] = share(SOCK, at, at + 0.035, 2);
      const way = Math.atan2(b[1] - a[1], b[0] - a[0]);
      part(ctx, put([[-10, -90], [12, -90], [12, 90], [-10, 90]], a, way), matter('#c98a4a', '#ffe0a0', '#5a3060'), lamp, { edge: 0, wrap: 0.5 });
    }
  }
  // its cuff, and the hand that holds on to it
  part(ctx, oval([CUFF[0] + 6, CUFF[1]], 34, 102, 0, 70), matter('#6a5aae', '#ffd9a8', '#231f5c', '#fff0d0'), lamp, { edge: 0.08 });
  for (let i = -4; i < 5; i++) form(ctx, capsule([CUFF[0] - 34, CUFF[1] + i * 21], [CUFF[0] + 26, CUFF[1] + i * 21], 3), rgba('#231f5c', 0.6));
  const tug = 9 * Math.sin(Math.PI * u);
  handS(ctx, 836 - tug, 868, 1.9, { who: HANDS, pose: 'pinch', angle: Math.PI / 2 + 0.16, flip: true, lamp, arm: 420, armR: [36, 60] });
  trail(ctx, share(PULL, 0, goes, 160), { w: 11, smooth: false });
  trail(ctx, spline([[760, 1000], [740, 830], [800, 700], [880, 640], [900, 700], [850, 760]], 60), { to: came(t, s.a - 0.2, 1.2), w: 8, alpha: 0.75, smooth: false });
}

// ── 2.15: a tomato ──
const TOMATO = { x: 1010, y: 470, w: 540 };
const RIPE = matter('#e09a2c', '#ffeaa0', '#7a3a3e', '#fffbe0');
const PRESS = 5.1;
/** Its outline, squeezed by `k` */
const tomatoLine = (k, grow = 1) => put(even([[-50, 2], [-45, -24], [-28, -39], [-8, -38], [0, -35], [8, -38], [28, -39], [45, -24], [50, 2], [42, 28], [22, 42], [0, 44], [-22, 42], [-42, 28]].map(([x, y]) => [x * grow * (1 - 0.07 * k), y * grow * (1 + 0.045 * k)]), 120, 0.5), [TOMATO.x, TOMATO.y], 0, TOMATO.w / 100);
function tomatoShot(ctx, t, s) {
  lay(ctx, black('tomato', [980, 470, 760, 480, 0.62, 1.5]));
  const beats = [s.w('hard') + 0.02, s.w('squeeze') - 0.3, s.w('squeeze') + 0.02, s.w('ripe') - 0.05, s.w('tomato') - 0.16];
  const pressed = beats.reduce((sum, start, i) => sum + came(t, start, 0.16) * [0.16, 0.2, 0.24, 0.22, 0.18][i], 0);
  const shiver = t > beats[4] ? 0.012 * Math.sin(t * 40) * Math.exp(-3 * (t - beats[4])) : 0;
  const k = pressed + shiver;
  halo(ctx, TOMATO.x, TOMATO.y, 520, P.g3, 0.4 + 0.25 * k, { grain: 0.35 });
  const lamp = [1240, -200];
  const palm = [TOMATO.x - 466 - 16 * k, TOMATO.y + 336 - 10 * k];
  handS(ctx, ...palm, PRESS, { who: HANDS, pose: 'cup', angle: Math.PI - 0.06, flip: true, lamp, arm: 420, armR: [36, 58] });
  const skin = tomatoLine(k);
  part(ctx, skin, RIPE, lamp, { edge: 0.04, wrap: 0.5 });
  form(ctx, limb(spline([[TOMATO.x - 110, TOMATO.y - 172], [TOMATO.x - 170, TOMATO.y - 124], [TOMATO.x - 196, TOMATO.y - 60]], 14), [5, 18, 4], 40), rgba('#fffbe0', 0.75)); // its shine
  const crown = [TOMATO.x, TOMATO.y - 184 - 10 * k];
  for (const [angle, long] of [[-2.75, 24], [-2.1, 17], [-1.05, 17], [-0.4, 24], [0.25, 15], [2.9, 15]]) part(ctx, put(even([[0, -4], [long * 0.5, -6], [long, 0], [long * 0.5, 5], [0, 4]], 30, 0.5), crown, angle * 0.8 - 0.3, 5), matter('#4d7a5a', '#d6e08a', '#1c2f4a'), lamp, { edge: 0.1 });
  part(ctx, limb(spline([crown, [crown[0] + 8, crown[1] - 50], [crown[0] + 34, crown[1] - 74]], 10), [13, 10, 14], 24), matter('#4d7a5a', '#d6e08a', '#1c2f4a'), lamp);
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
const loopToTomato = roundJoin(() => [...LOOP, 1], () => [TOMATO.x, TOMATO.y, 270, 0.85], { m: [960, 520, 330], lead: 0.42, dur: 0.95, draw(ctx, spot, flat) { ringOfLight(ctx, spot, flat); } });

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
function glassShot(ctx, t, s) {
  lay(ctx, black('glass', [1240, 440, 900, 560, 0.55, 1.5]));
  const lamp = [1500, 60];
  // the table is so large that we see only its corner
  part(ctx, [[-160, EDGE[1] - 1140 * Math.tan(SLOPE)], EDGE, [EDGE[0] - 14, EDGE[1] + 84], [-160, EDGE[1] - 1120 * Math.tan(SLOPE) + 86]], matter('#7a4a68', '#ffc98a', '#2c1c4c', '#ffe9b8'), lamp, { edge: 0.03, wrap: 0.5 });
  part(ctx, [[-160, 400], [EDGE[0] - 150, EDGE[1] + 56], [EDGE[0] - 190, 1240], [-160, 1240]], matter('#2a1f52', '#6a4a80', '#0e0b2a'), lamp, { edge: 0 });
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
const tomatoToRim = roundJoin(crept(0.05, [TOMATO.x, TOMATO.y, 270, 0.85]), (t, s) => { const [x, y, a] = glassAt(t, s); return [x + GLASS.h * Math.sin(a), y - GLASS.h * Math.cos(a), GLASS.w / 2, 0.2]; }, { m: [960, 500, 330], lead: 0.42, dur: 0.95, draw(ctx, spot, flat) { ringOfLight(ctx, spot, flat); } });

// ── 2.17: the empty pot, and somebody who has looked for it for years ──
const EMPTY = { x: 1330, y: 590, r: 330, flat: 0.32 };
const workshop = () => ground('workshop of the brains', spots(0.1, [1330, 330, 760, 460, 0.7, 1.5], [520, 900, 700, 300, 0.2]), [[0, '#0a0c30'], [0.4, '#1f2263'], [0.75, '#4d4a9c'], [1, '#b8a0d0']], { grain: 0.26 });
function emptyPot(ctx, t, s) {
  const { x, y, r, flat } = EMPTY;
  lay(ctx, workshop());
  const lamp = [x, -120];
  // a shelf full of brains for robots, they come on at their word
  const on = s.w('brains') - 0.35;
  part(ctx, plank(860, 300, 1180, 20, 3), matter('#4a4486', '#e0b4b0', '#1b1846'), lamp, { edge: 0.1 });
  for (let i = 0; i < 6; i++) {
    const lit = came(t, on + i * 0.09, 0.2);
    const bx = 940 + i * 166;
    shade(ctx, oval([bx, 300], 60, 7), [bx, 296], [bx, 308], '#0a0c30', 0.8);
    mindDisc(ctx, bx, 238, 58, { on: 0.15 + 0.85 * lit, turn: t * (0.3 + 0.9 * lit) + i, lamp, glow: lit > 0.5 });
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
  form(ctx, oval([x, y + 62], r * 0.9, r * flat * 0.72, 0, 90), '#2c2a78', orb(x - 20, y + 60, 210, '#8f84c6', 0.75, 1.2));
  ctx.restore();
  const looks = came(t, s.w('Deepak') - 0.1, 0.9);
  const asks = came(t, s.w('where') - 0.1, 0.5);
  // he leans over the rim and looks in
  const foot = [806, 1052];
  shade(ctx, oval([foot[0], foot[1]], 220, 26), [foot[0], foot[1] - 20], [foot[0], foot[1] + 30], '#07081f', 0.8);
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
/** The three movements we saw, small over the page: a loop, a ring, an arc */
const KEPT = [
  spline([[520, 700], [600, 520], [760, 420], [860, 500], [780, 600], [660, 560], [700, 420], [860, 330]], 80),
  [...oval([1180, 480], 130, 118, 0, 70), [1310, 480]],
  spline([[1500, 230], [1560, 420], [1480, 620], [1300, 740], [1120, 760]], 60),
];
function emptyPage(ctx, t, s) {
  lay(ctx, black('book', [900, 520, 900, 520, 0.5, 1.5]));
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
  KEPT.forEach((line, i) => { if (fades[i] > 0) { halo(ctx, ...line[Math.floor(line.length / 2)], 240, P.g3, 0.35 * fades[i], { grain: 0.3 }); trail(ctx, line, { from: 1 - fades[i] ** 0.6 , w: 12, alpha: fades[i], smooth: false }); } });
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
/** The picture of the clip becomes the page */
const clipToPage = {
  k: 'fn', lead: 0.45, dur: 1.1,
  fn(ctx, u, clip, after) {
    flight(ctx, u, clip, after, { a: [1416, 474, 400], b: [BOOK.x + BOOK.w / 2, BOOK.y, 270], m: [1416, 500, 420], swap: 0.14, edge: (r) => plank(-r, -r * 1.2, 2 * r, r * 2.4, 6) });
  },
};

// ── 2.20: it lived inside human bodies ──
const FLOOR = 1010;
const PEOPLE = [
  { x: 330, h: 800, who: 1, hat: 'baker', lines: [[[-96, -330], [-120, -470], [-92, -640], [-20, -720], [60, -690], [104, -560], [96, -400], [40, -470], [-30, -520], [-70, -430], [-10, -380], [60, -440]], [[-30, -20], [-34, -240], [-10, -440]], [[30, -20], [36, -240], [10, -440]]] },
  { x: 770, h: 850, who: 2, hat: 'tailor', lines: [[[-104, -390], [-112, -560], [-80, -700], [-52, -590], [-26, -700], [0, -590], [26, -700], [52, -590], [80, -700], [112, -560], [104, -390]], [[-28, -20], [-34, -200], [-10, -330], [-30, -450], [10, -560]], [[30, -20], [34, -220], [12, -400]]] },
  { x: 1200, h: 780, who: 3, hat: 'grandfather', lines: [[[104, -380], [116, -540], [88, -700], [0, -740], [-70, -660], [-40, -540], [30, -480], [20, -330], [36, -150], [30, -20]], [[-30, -20], [-36, -260], [-30, -460], [-88, -620], [-110, -480], [-98, -380]]] },
  { x: 1580, h: 520, who: 4, hat: 'child', lines: [[[-100, -400], [-90, -600], [-20, -700], [60, -640], [50, -520], [-30, -500], [-50, -590], [10, -640], [84, -620], [100, -400]], [[-30, -20], [-40, -180], [0, -300], [40, -400], [0, -470]], [[30, -20], [44, -180], [0, -300], [-40, -400]]] },
];
const DARK = flatLook('#120f38');
function insideBodies(ctx, t, s) {
  lay(ctx, black('row of people', [960, 1000, 1300, 260, 0.3, 1.6]));
  const wakes = PEOPLE.map((_, i) => came(t, [s.a - 0.25, s.w('lived') - 0.05, s.w('inside') - 0.05, s.w('human') - 0.05][i], 0.3));
  const all = came(t, s.w('bodies') - 0.05, 0.3);
  PEOPLE.forEach(({ x, h, who, hat, lines }, i) => {
    const near = [x - 500, FLOOR - h - 200];
    const k = h / 1000;
    const beat = hat === 'child' ? 16 * Math.abs(Math.sin(t * 5)) : 0;
    shade(ctx, oval([x, FLOOR + 8], 0.24 * h, 20), [x, FLOOR], [x, FLOOR + 30], '#03041a', 0.9);
    const body = { t, lamp: near, arms: 'down', turn: [0.3, -0.25, 0.2, -0.35][i], nod: 0.1 };
    personF(ctx, x, FLOOR - beat, h, { ...other(who), ...body });
    ctx.save();
    ctx.globalAlpha *= 0.86;
    personF(ctx, x, FLOOR - beat, h, { ...other(who), ...body, look: DARK });
    ctx.restore();
    scaled(ctx, x, FLOOR - beat, k, (c) => {
      const lamp = [-500, -1300];
      const cloth = matter('#2c2660', '#a87a9a', '#0e0c2c');
      if (hat === 'baker') part(c, even([[-62, -964], [-92, -1010], [-60, -1060], [0, -1072], [60, -1060], [92, -1010], [62, -964]], 60, 0.5), cloth, lamp, { edge: 0.06 });
      if (hat === 'grandfather') { part(c, even([[-104, -966], [-60, -978], [-54, -1030], [0, -1044], [54, -1030], [60, -978], [104, -966], [0, -952]], 60, 0.4), cloth, lamp, { edge: 0.06 }); part(c, capsule([142, -400], [150, 0], 9, 7), cloth, lamp); part(c, limb(spline([[142, -400], [140, -440], [112, -446]], 10), [9, 9, 8], 20), cloth, lamp); }
      if (hat === 'tailor') part(c, limb(spline([[-52, -800], [-70, -640], [-60, -520]], 14), [9, 9, 9], 30), matter('#4a3a70', '#c99a9a', '#17143f'), lamp);
      // the light stays inside
      halo(c, 0, -560, 210, P.g3, 0.5 * wakes[i], { flat: 1.6, grain: 0.3 });
      lines.forEach((line, n) => {
        const smooth = spline(line, 90);
        trail(c, smooth, { to: wakes[i], w: 8, alpha: 0.5 + 0.25 * all, smooth: false });
        const run = (t * (0.5 + 0.14 * i) + n * 0.37 + i * 0.21) % 1.35;
        trail(c, smooth, { from: clamp(run - 0.35), to: clamp(run), w: 15, alpha: wakes[i] * lin(0, 0.2, run) * (1 - lin(1.12, 1.35, run)), smooth: false });
      });
    });
  });
}
const penToBodies = roundJoin(crept(0.04, [...PEN_TO, 26, 1]), () => [PEOPLE[1].x, FLOOR - 0.6 * PEOPLE[1].h, 92, 1.2], { m: [960, 540, 330], lead: 0.42, dur: 0.95, draw(ctx, [x, y, r], flat, v) {
  if (v < 0.5) form(ctx, oval([x, y], r * 0.4, r * 0.32), '#231a5a');
} });

// ── 2.21: four strange kitchens ──
const ROOMS = [
  { at: [0, 0], floor: '#8f86c4', light: '#e4d8f0', tile: 86, sign: [270, 170] },
  { at: [972, 0], floor: '#6f9cb0', light: '#d8f0e8', tile: 60, sign: [660, 110] },
  { at: [972, 552], floor: '#b98a86', light: '#ffe6cc', tile: 110, sign: [230, 180] },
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
/** What stands where. Everything is somewhere else in every kitchen, only the cup is always the golden one */
const FURNITURE = [
  (c) => { part(c, plank(0, 0, 948, 96), STONE, TOP_LAMP, { edge: 0.01 }); part(c, plank(0, 96, 100, 432), STONE, TOP_LAMP, { edge: 0.01 }); stove(c, 560, 6, 150, 86); sink(c, 10, 290, 82, 130); fridge(c, 806, 0, 142, 118); table(c, 712, 372, 88); chair(c, 712, 486, 0); chair(c, 836, 372, 0.1); cupOn(c, 60, 180); board(c, 452, 48, 90, 56, 0.1); },
  (c) => { part(c, plank(850, 0, 98, 528), STONE, TOP_LAMP, { edge: 0.01 }); part(c, plank(560, 196, 230, 104, 10), STONE, TOP_LAMP, { edge: 0.02 }); stove(c, 856, 190, 86, 150); sink(c, 612, 207, 130, 82); fridge(c, 0, 0, 118, 142); part(c, plank(0, 446, 330, 82), STONE, TOP_LAMP, { edge: 0.02 }); cupOn(c, 270, 486); board(c, 900, 440, 56, 90, 0.05); chair(c, 690, 350, 0); board(c, 120, 486, 90, 52, 0.06); },
  (c) => { part(c, plank(0, 430, 948, 98), STONE, TOP_LAMP, { edge: 0.01 }); stove(c, 90, 438, 150, 86); sink(c, 640, 438, 130, 82); fridge(c, 830, 180, 118, 142); part(c, plank(0, 0, 420, 78), FRONTS, TOP_LAMP, { edge: 0.02 }); form(c, plank(494, 52, 200, 120, 12), rgba('#241f5c', 0.35)); part(c, plank(480, 34, 200, 120, 12), WOODEN, TOP_LAMP, { edge: 0.03 }); chair(c, 530, 190, 0); chair(c, 630, 192, 0.1); cupOn(c, 890, 470); board(c, 470, 478, 90, 56, -0.08); },
  (c) => { part(c, plank(0, 0, 948, 84), FRONTS, TOP_LAMP, { edge: 0.01 }); part(c, plank(0, 0, 104, 250), STONE, TOP_LAMP, { edge: 0.01 }); part(c, plank(520, 434, 428, 94), STONE, TOP_LAMP, { edge: 0.01 }); stove(c, 9, 120, 86, 120); sink(c, 760, 440, 130, 82); fridge(c, 850, 90, 98, 130); table(c, 160, 420, 74); chair(c, 274, 440, 0.2); chair(c, 60, 470, 0.5); cupOn(c, 186, 400); board(c, 610, 480, 90, 56, 0.1); },
];
const ENTER = (s) => [s.r('2.21') - 0.1, s.w('every') - 0.05, s.w('first day') - 0.05, s.w('job') - 0.05];
/** He goes round, through the doors in the walls: [x, y] on the screen */
const WAY = [[-120, 330], [560, 330], [1420, 356], [1640, 884], [360, 884]];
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
    ctx.restore();
  });
  // the walls between them, with the doors he goes through
  for (const wall of [[948, -160, 24, 400], [948, 420, 24, 370], [948, 980, 24, 400], [-160, 528, 1560, 24], [1600, 528, 480, 24]]) part(ctx, plank(...wall), matter('#2f2968', '#c9a0b8', '#120f38', '#ffe0b0'), [600, -300], { edge: 0.06 });
  // one and the same robot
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
  ROOMS.forEach(({ at: [rx, ry], sign }, i) => dayOne(ctx, rx + sign[0], ry + sign[1], lin(starts[i] - 0.18, starts[i] + 0.42, t), [31, 9, 14, 7][i]));
}
/** The child tips over into the look from above: its head is his head */
const headToRobot = roundJoin(crept(0.05, (t) => [PEOPLE[3].x, FLOOR - 0.9 * PEOPLE[3].h - 16 * Math.abs(Math.sin(t * 5)), 42, 1]), () => [430, 330, 66, 1], { m: [960, 520, 330], lead: 0.45, dur: 1.0 });

/** The spot of light in the pot shrinks to the first trail */
export const lightToSock = roundJoin(LAST_LIGHT, () => [900, 520, 130, 1], { m: [960, 540, 380], lead: 0.45, dur: 1.0, draw(ctx, spot, flat, v) { ringOfLight(ctx, spot, flat, s2(lin(0.2, 0.5, v))); } });

export const trails = (onwards) => [
  { id: '2.14', draw: sockShot, out: loopToTomato },
  { id: '2.15', draw: creeping(0.05, tomatoShot), out: tomatoToRim },
  { id: '2.16', draw: creeping(0.04, glassShot), out: roundJoin(crept(0.04, (t, s) => { const [x, y, a] = glassAt(t, s); return [x + GLASS.h * Math.sin(a), y - GLASS.h * Math.cos(a), GLASS.w / 2, 0.2]; }), () => [EMPTY.x, EMPTY.y, EMPTY.r, EMPTY.flat], { m: [960, 520, 430], lead: 0.45, dur: 1.05 }) },
  { id: '2.17', draw: creeping(0.05, emptyPot), out: potToClip },
  { id: '2.19', draw: creeping(0.04, emptyPage), fromClip: clipToPage, out: penToBodies },
  { id: '2.20', draw: creeping(0.05, insideBodies), out: headToRobot },
  { id: '2.21', draw: creeping(0.025, fourKitchens), out: onwards },
];
