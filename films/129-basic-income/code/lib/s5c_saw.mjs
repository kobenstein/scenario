// A house in section: each of the three works on its own in its own room (5.87). Their three boards drop out below, land on each other and are one and the same (5.88).
import { art, form, halo, lin, mix, P, rgba, s2, sh } from '../../../../bausatz/index.mjs';
import { aiFigure, chances, figureOf, placed, TONE } from './signs.mjs';
import { filmed, rect, settle, track } from './s4_parts.mjs';
import { INK, lit, stars, turnInto } from './s5c_parts.mjs';

const BOARD = { w: 400, h: 58 };
/** The rooms: x, y, w, h, where the board lies (middle, upper edge), where its owner stands (x, height) */
const ROOMS = [
  { who: 'claude', x: 150, y: 330, w: 760, h: 540, board: [540, 650], at: [470, 470], lamp: 640, seed: 871 },
  { who: 'astra', x: 1020, y: 90, w: 520, h: 330, board: [1275, 300], at: [1200, 268], lamp: 1390, seed: 872 },
  { who: 'gemini', x: 1020, y: 530, w: 760, h: 340, board: [1420, 742], at: [1360, 290], lamp: 1240, seed: 873 },
];
const DECK = { x: 940, y: 1600 }; // where the boards meet
const ROOMLIGHT = [[0, '#1c1430'], [0.3, '#4a2a44'], [0.6, '#91583f'], [0.85, '#dca05a'], [1, '#ffd895']];

const shellArt = () => art('129g three rooms', 2000, 1000, (c) => { // from x -40, y -20
  c.translate(40, 20);
  form(c, [[60, 230], [930, 230], [930, -10], [1640, -10], [1640, 430], [1880, 430], [1880, 960], [60, 960]], '#26306c', sh(40, -40, 900, 760, '#7f92da', 0.55), sh(1920, 1000, 1100, 500, INK, 0.65));
  for (const [x, y, w] of [[36, 206, 918], [906, -20, 758], [1616, 408, 288]]) form(c, rect(x, y, w, 34), '#3a4890', sh(0, y - 6, 0, y + 24, '#b9c8ff', 0.75));
  for (const { x, y, w, h, lamp, seed } of ROOMS) {
    c.drawImage(lit(`saw room ${seed}`, w, h, [[lamp - x, 0.42 * h, 0.62 * h, 1.35, 0.8]], { stops: ROOMLIGHT, seed, grain: 0.3 }), x, y, w, h);
    form(c, rect(x, y + h - 36, w, 36), '#6b4038', sh(0, y + h - 40, 0, y + h, '#e9b070', 0.7));
    form(c, rect(x, y, w, 22), null, sh(0, y, 0, y + 26, INK, 0.7));
    form(c, rect(x, y, 26, h), null, sh(x, 0, x + 30, 0, INK, 0.6));
  }
  // what hangs and stands about: a tool wall, a small window, a shelf with tins
  for (const [i, x] of [196, 246, 296].entries()) { form(c, rect(x, 420, 10, 96 + 20 * i), '#8a5a34', sh(x - 2, 0, x + 8, 0, '#ffd9a0', 0.7)); form(c, rect(x - 14, 410, 38, 20), TONE.steel[0], sh(0, 406, 0, 428, '#ffffff', 0.7)); }
  form(c, rect(1056, 140, 96, 112), '#8a5540', sh(1050, 130, 1140, 230, '#ffd9a4', 0.7)); form(c, rect(1066, 150, 76, 92), '#121c4c', sh(0, 250, 0, 160, '#3f4f98', 0.7)); form(c, rect(1101, 150, 6, 92), '#8a5540');
  form(c, rect(1580, 640, 170, 12), '#8a5540', sh(0, 636, 0, 652, '#ffd9a4', 0.8));
  for (const [x, w, h, colour] of [[1594, 40, 50, '#5a7a64'], [1644, 34, 36, '#7a6a9c'], [1690, 44, 56, '#b0793a']]) form(c, rect(x, 640 - h, w, h), colour, sh(x - 4, 0, x + w * 0.6, 0, '#fff0d0', 0.6));
}, 1);
const yardArt = () => lit('under the rooms', 2700, 1500, [[1240, 720, 520, 1.5, 0.62]], { stops: [[0, '#080c26'], [0.35, '#151d52'], [0.7, '#4a4378'], [1, '#d3a06c']], seed: 875, left: -300 });

/** A board from the front, x = its middle, y = its upper edge. The same grain, the same knot, the same two notches on each */
const boardArt = () => art('129g repair board', BOARD.w + 20, BOARD.h + 20, (c) => {
  c.translate(10, 10);
  form(c, rect(0, 0, BOARD.w, BOARD.h), '#d79f38', sh(-20, -20, BOARD.w * 0.6, BOARD.h, '#fbdc84', 0.85), sh(0, BOARD.h + 6, 0, 26, '#8a5422', 0.7));
  form(c, rect(0, 0, BOARD.w, 9), '#ffe9a8');
  c.strokeStyle = rgba('#7a4a22', 0.6); c.lineWidth = 2.4;
  for (const [y, bend] of [[20, 5], [33, -6], [46, 4]]) { c.beginPath(); c.moveTo(8, y); c.bezierCurveTo(120, y + bend, 270, y - bend, BOARD.w - 8, y + bend * 0.5); c.stroke(); }
  c.beginPath(); c.ellipse(268, 32, 22, 9, 0, 0, 7); c.stroke();
  for (const x of [72, 316]) form(c, rect(x, 0, 13, BOARD.h), '#5a3413', sh(x, 0, x + 13, 0, '#2b1626', 0.5));
}, 2);
const plank = (ctx, x, y, rot = 0) => placed(ctx, x, y + BOARD.h / 2, 1, rot, (c) => c.drawImage(boardArt(), -BOARD.w / 2 - 10, -BOARD.h / 2 - 10, BOARD.w + 20, BOARD.h + 20));
/** When board i lets go and when it lands, first below, last on top */
const flight = (s, i) => [[s.r('5.88') - 0.32, s.w('with') + 0.05], [s.r('5.88') - 0.08, s.w('same') + 0.1], [s.w('back') + 0.02, s.w('repair') + 0.02]][i];
const boardAt = (i, t, s) => {
  const [from, to] = flight(s, i);
  const go = lin(from, to, t);
  const after = Math.max(0, t - to);
  const [x, y] = ROOMS[i].board;
  const goal = DECK.y - BOARD.h * (i + 1);
  return { x: mix(x, DECK.x, s2(go)), y: mix(y, goal, go ** 1.9) - 12 * Math.abs(Math.sin(after * 17)) * Math.exp(-8 * after), rot: [0.16, -0.2, 0.13][i] * Math.sin(Math.PI * go) + 0.012 * Math.sin(after * 30) * Math.exp(-7 * after), go, after };
};
export const sawShot = filmed(track((s) => [
  [s.a - 0.7, 900, 520, 1.1], [s.w('fixed') + 0.1, 960, 490, 1.0, (u) => u], [s.r('5.88') - 0.3, 975, 505, 1.03, (u) => u], [s.w('same') + 0.05, 945, 1370, 1.0], [s.w('repair') + 0.1, 940, 1440, 1.12, (u) => u], [s.w('stupid') + 0.1, 940, 1490, 2.0], [s.b + 0.7, 930, 1486, 2.24, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(lit('night of the rooms', 2700, 1500, [[1200, 800, 620, 1.7, 0.42]], { stops: [[0, INK], [0.4, '#121c4e'], [1, '#5a5a98']], seed: 874, left: -300 }), -300, -400, 2700, 1500);
  stars(ctx, t, { x: -250, y: -300, w: 2500, h: 900, count: 60, seed: 876 });
  // below: a yard between the posts the house stands on
  ctx.drawImage(yardArt(), -300, 900, 2700, 1500);
  for (const x of [110, 1740]) form(ctx, rect(x, 940, 90, 680), '#2b3676', sh(x - 10, 0, x + 40, 0, x < 900 ? '#8ba0e8' : '#5a6cb8', 0.7), sh(x + 100, 0, x + 50, 0, INK, 0.7));
  ctx.save(); ctx.globalCompositeOperation = 'screen'; form(ctx, [[600, 960], [1280, 960], [1640, 1640], [240, 1640]], null, sh(0, 930, 0, 1640, '#a5703a', 0.42)); ctx.restore();
  form(ctx, rect(-300, DECK.y, 2700, 900), '#2a1f48', sh(0, DECK.y - 10, 0, DECK.y + 190, '#c08a5a', 0.65), sh(0, DECK.y + 500, 0, DECK.y + 160, INK, 0.7));
  for (let i = 0; i < 4; i++) form(ctx, rect(-300, DECK.y + 34 + i * i * 26 + i * 30, 2700, 3 + i), rgba(INK, 0.45));
  ctx.drawImage(shellArt(), -40, -20, 2000, 1000);
  const v = chances(877, 120);
  for (const [i, room] of ROOMS.entries()) worker(ctx, t, s, i, room, v);
  // the boards let go, one after the other, and meet
  const landed = ROOMS.map((_, i) => boardAt(i, t, s));
  const near = landed.reduce((sum, { go }) => sum + s2(lin(0.5, 1, go)), 0) / 3;
  if (near > 0) form(ctx, (c) => c.ellipse(DECK.x + 26, DECK.y + 12, 260, 22, 0, 0, 7), rgba(INK, 0.55 * near));
  for (const { x, y, rot, go, after } of landed) {
    plank(ctx, x, y, rot);
    if (go >= 1 && after < 0.7) for (let n = 0; n < 8; n++) form(ctx, (c) => c.ellipse(DECK.x + (n - 3.5) * 66 * (1 + 1.1 * after), y + BOARD.h - 20 * after * (n % 3), 22 + 40 * after, 8 + 16 * after, 0, 0, 7), rgba('#ffe0a8', 0.24 * (1 - after / 0.7)));
  }
  // every notch lies under the other: a light runs down both lines
  for (const [n, dx] of [-121.5, 122.5].entries()) {
    const run = lin(s.w('stupid') - 0.1 + 0.42 * n, s.w('stupid') + 0.55 + 0.42 * n, t);
    if (run <= 0) continue;
    const top = DECK.y - 3 * BOARD.h;
    const foot = mix(top, DECK.y, s2(run));
    form(ctx, rect(DECK.x + dx - 1.5, top, 3, foot - top), rgba('#fff3c8', 0.8));
    halo(ctx, DECK.x + dx, foot, 74, P.g0, 0.95 * lin(0, 0.15, run) * (1 - lin(0.8, 1, run)));
  }
}, (t, s) => [960, 520, 1450, mix(0.42, 0.62, settle(s.r('5.88'), s.w('same'), t)), INK]);

/** One of them at work: Claude saws, Astra measures, Gemini hammers */
function worker(ctx, t, s, i, { who, x, y, w, h, board: [bx, by], at: [fx, tall], lamp }, v) {
  const floor = y + h - 30;
  const there = 1 - lin(flight(s, i)[0], flight(s, i)[0] + 0.05, t);
  const busy = 1 - settle(s.w('alone') + 0.25, s.w('alone') + 0.6, t);
  const beat = (t - s.a) * [9, 2.1, 8][i];
  ctx.save();
  ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  // the lamp of the room
  placed(ctx, lamp, y, 0.62 * Math.min(1, h / 400), 0.05 * Math.sin(t * 1.5 + i * 2), (c) => { form(c, rect(-3, 0, 6, 90), '#2b1a32'); halo(c, 0, 140, 330, P.g1, 0.7); form(c, [[-26, 84], [26, 84], [84, 146], [-84, 146]], ['#4a63c0', '#5a7a64', '#7a6a9c'][i], sh(-90, 80, 30, 140, '#fff0d0', 0.8)); form(c, (q) => q.ellipse(0, 146, 74, 9, 0, 0, 7), P.g0); });
  const strike = Math.max(0, Math.sin(beat)) ** 2;
  const how = [
    { arms: 'hold', raise: 0.05, lean: 34 * Math.sin(beat) * busy, thing: saw },
    { arms: 'hold', raise: 0.02, lean: 20 * Math.sin(beat) * busy, thing: pencil },
    { arms: 'reach', raise: 0.12 + 0.34 * strike * busy, hold: 1, lean: -10 * strike * busy, thing: null },
  ][i];
  form(ctx, (c) => c.ellipse(fx + 0.1 * tall, floor, 0.24 * tall, 0.035 * tall, 0, 0, 7), rgba(INK, 0.45));
  aiFigure(ctx, fx, floor, tall, { who: figureOf(who), t: t + i, turn: 0.3, nod: -0.4, tilt: 0.05 * Math.sin(beat) * busy, glow: 0.7, ...how });
  if (i === 2) { // the hammer comes down on a peg
    const angle = mix(0.15, -0.95, strike * busy + 0.2 * (1 - busy));
    placed(ctx, fx + 0.2 * tall, by - 36, 1, angle, (c) => { form(c, rect(0, -8, 118, 15), '#a8713f', sh(0, -10, 0, 4, '#ffd9a0', 0.8)); form(c, rect(104, -34, 34, 66), TONE.steel[0], sh(100, 0, 126, 0, '#ffffff', 0.8)); });
    const hit = Math.exp(-(((Math.sin(beat) + 0.1) / 0.2) ** 2)) * busy * there;
    halo(ctx, fx + 0.2 * tall + 124, by - 8, 60, P.g0, 0.7 * hit);
  }
  // trestles
  for (const dx of [-140, 140]) for (const side of [-1, 1]) { ctx.strokeStyle = '#3a1e30'; ctx.lineWidth = 11; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(bx + dx, by + BOARD.h); ctx.lineTo(bx + dx + side * 26, floor + 6); ctx.stroke(); }
  if (i === 1 && there > 0) { // a folding rule opens along the board
    const long = lin(s.a - 0.3, s.w('fixed') + 0.2, t) * 7;
    for (let n = 0; n < 7; n++) { const part = lin(n, n + 1, long); if (part <= 0) break; placed(ctx, bx - 196 + n * 56, by - 9, 1, -1.5 * (1 - part), (c) => { form(c, rect(0, -8, 56, 14), n % 2 ? '#f0cf78' : '#e2b552', sh(0, -10, 0, 4, '#fff6d8', 0.8)); for (let m = 1; m < 6; m++) form(c, rect(m * 9.3, -8, 2, 7), '#4a2c2a'); }); }
  }
  if (i === 0) {
    const cut = lin(s.a - 0.5, s.w('it') + 0.1, t);
    const drop = lin(s.w('it') + 0.1, s.w('it') + 0.5, t); // the end that comes off
    form(ctx, rect(bx + BOARD.w / 2 + 3 + 10 * drop, Math.min(by + (floor - by - BOARD.h) * drop * drop, floor - BOARD.h), 78, BOARD.h), '#d79f38', sh(0, by - 6, 0, by + 40, '#fbdc84', 0.7), sh(bx + 290, 0, bx + 240, 0, '#8a5422', 0.7));
    for (let n = 0; n < 24; n++) { const age = (t * 1.4 + v[n]) % 1; form(ctx, (c) => c.arc(bx + BOARD.w / 2 + 60 * (v[n + 30] - 0.5) * (0.4 + age), by + BOARD.h + (floor - by - BOARD.h) * age * age, 2.5 + 2.5 * v[n + 60], 0, 7), rgba('#ffe0a0', 0.85 * busy * (1 - lin(0.9, 1, cut) * drop))); }
    form(ctx, (c) => { c.moveTo(bx + 130, floor + 4); c.quadraticCurveTo(bx + 200, floor - 44 * cut, bx + 270, floor + 4); c.closePath(); }, '#d9a860', sh(0, floor - 40, 0, floor, '#fff0c0', 0.7));
  }
  ctx.restore();
}
/** A handsaw, origin in the hand, its blade to the right */
const saw = (c) => { form(c, [[20, -30], [330, 60], [318, 92], [30, 60]], TONE.steel[0], sh(60, -30, 90, 90, '#ffffff', 0.7)); form(c, (q) => q.roundRect(-42, -46, 82, 104, 24), '#8a5a34', sh(-50, -50, 20, 20, '#ffd9a0', 0.8)); form(c, (q) => q.ellipse(-2, 4, 16, 28, 0, 0, 7), '#2a2146'); };
const pencil = (c) => placed(c, 0, 0, 1, 1.1, (q) => { form(q, rect(-50, -10, 150, 20), '#2b46a8', sh(0, -12, 0, 6, '#b9c8ff', 0.8)); form(q, [[100, -10], [134, 0], [100, 10]], '#e9cfa4'); });
/** The notes are the boards */
export const notesToBoards = (notes) => turnInto({
  from: notes, lead: 0.5, dur: 1.15, fit: 'w', fade: [0.12, 0.85], most: 1,
  to: (t, s) => ROOMS.map((_, i) => { const { x, y } = boardAt(i, t, s); return sawShot.on(rect(x - BOARD.w / 2, y, BOARD.w, BOARD.h))(t, s); }),
  paint: (ctx, outline, i, share) => { const [[x0, y0], , [x1, y1]] = outline; form(ctx, outline, share < 0.5 ? TONE.paper[0] : '#d79f38', sh(x0 - 20, y0 - 20, mix(x0, x1, 0.6), y1, share < 0.5 ? '#fff8e4' : '#fbdc84', 0.9), sh(x0, y0, x1, y1, '#d79f38', Math.min(1, share * 2) * (share < 0.5 ? 1 : 0))); },
});
/** The top of the pile on the screen */
export const pileAt = (t, s) => [sawShot.on(rect(DECK.x - BOARD.w / 2, DECK.y - 3 * BOARD.h, BOARD.w, 12))(t, s)];
