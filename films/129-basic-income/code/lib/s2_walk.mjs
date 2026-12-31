// You go to work and are paid (2.11), the ice of paychecks everybody walks on (2.12), the form that nobody asks for (2.13).
import { art, blob, form, glide, H, halo, lin, memo, mix, orb, osc, P, personF, personS, plate, q4, rgba, s2, sh, stage, STRIDE, type, W, words, xo, c3i } from '../../../../bausatz/index.mjs';
import { chances, crowd, envelope, floorEye, lay, placed, stamp } from './signs.mjs';
import { DAY, edges, INK, onFloor, rect, view } from './s2_parts.mjs';

// ── 2.11 · the front door, seen from the mat ──
const HALLWAY = stage({ x: 0.35, h: 0.86, d: 0, yh: 400, f: 1700 });
const FRONT = { z: 6.4, x0: -1.0, x1: 0.25, h: 2.2 };
const hallwayArt = () => art('129 hallway', W + 200, H + 100, (c) => {
  c.translate(100, 40);
  const S = HALLWAY;
  form(c, rect(-120, -60, W + 240, H + 160), '#4b5a9c');
  const corner = (x, y) => S.pt(x, y, FRONT.z);
  // walls: the left one gets the light of the door, the right one keeps the night
  form(c, [S.pt(-1.7, 3, 1), corner(-1.7, 3), corner(-1.7, 0), S.pt(-1.7, 0, 1)], '#5b6bb0', sh(620, 0, 120, 0, DAY.peach, 0.75), sh(-100, 0, 260, 0, DAY.deep, 0.8));
  form(c, [corner(1.9, 3), S.pt(1.9, 3, 1), S.pt(1.9, 0, 1), corner(1.9, 0)], '#46549a', sh(1290, 0, 1560, 0, DAY.rose, 0.8), sh(2000, 0, 1500, 0, DAY.ink, 0.85));
  form(c, [corner(-1.7, 3), corner(1.9, 3), corner(1.9, 0), corner(-1.7, 0)], '#6678b8', orb(S.X(-0.4, FRONT.z), 380, 560, DAY.peach, 0.85), sh(1400, 0, 900, 0, DAY.shade, 0.7));
  for (const [z, x] of [[2.6, 1.9], [4.3, 1.9]]) { // coats on their hooks
    const [px, py] = S.pt(x, 1.75, z);
    const k = S.k(z);
    form(c, (q) => blob(q, [[px, py - 0.02 * k], [px + 0.2 * k, py + 0.2 * k], [px + 0.26 * k, py + 1 * k], [px - 0.08 * k, py + 1.04 * k], [px - 0.24 * k, py + 0.95 * k], [px - 0.16 * k, py + 0.2 * k]]), z < 3 ? '#4b3a78' : '#3f7078', sh(px - 0.3 * k, 0, px + 0.02 * k, 0, z < 3 ? '#c79aa4' : '#cfe0d0', 0.85), sh(px + 0.3 * k, 0, px, 0, DAY.ink, 0.8));
  }
  floorEye(c, S, { x0: -1.7, x1: 1.9, z0: 1.1, z1: FRONT.z, plank: 0.24, long: 1.5, light: [-0.4, 5.2, 2.6], tones: ['#4a3a68', '#a86a62', '#ffd9a0'], fog: null, seed: 21 });
  // what is outside: a street in the morning
  const [a, b] = [corner(FRONT.x0, FRONT.h), corner(FRONT.x1, 0)];
  c.save();
  c.beginPath();
  c.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
  c.clip();
  form(c, rect(a[0], a[1] - 10, 420, 760), DAY.white, sh(0, a[1] - 40, 0, 330, '#a7c0ea', 0.85));
  for (const [x, w, h, tone] of [[-20, 120, 260, '#c79aa4'], [90, 90, 340, '#b48fae'], [172, 140, 230, '#cfa4a0']]) {
    form(c, rect(a[0] + x, 452 - h, w, h), tone, sh(a[0] + x + w, 0, a[0] + x + w * 0.3, 0, DAY.white, 0.7));
    for (let i = 0; i < 8; i++) form(c, rect(a[0] + x + 16 + (i % 3) * 28, 470 - h + Math.floor(i / 3) * 52, 13, 24), rgba('#6d5a9a', 0.6));
  }
  form(c, rect(a[0], 440, 420, 300), '#e8b98e', sh(0, 640, 0, 460, DAY.white, 0.8));
  c.restore();
  const k = S.k(FRONT.z);
  for (const x of [FRONT.x0, FRONT.x1]) form(c, rect(S.X(x, FRONT.z) - (x < 0 ? 0.1 * k : 0), a[1] - 20, 0.1 * k, b[1] - a[1] + 20), '#dfe5f7', sh(S.X(x, FRONT.z) + 30, 0, S.X(x, FRONT.z) - 20, 0, DAY.glow, 0.8));
  // the door leaf stands open towards us on the right
  form(c, [S.pt(FRONT.x1 + 0.1, FRONT.h, FRONT.z), S.pt(FRONT.x1 + 0.42, FRONT.h, 5.35), S.pt(FRONT.x1 + 0.42, 0, 5.35), S.pt(FRONT.x1 + 0.1, 0, FRONT.z)], '#8a5a72', sh(S.X(0.3, 6), 0, S.X(0.75, 5.4), 0, DAY.glow, 0.95));
  form(c, (q) => { const [x, y] = S.pt(FRONT.x1 + 0.38, 1, 5.45); q.ellipse(x, y, 7, 11, 0, 0, 7); }, P.g1);
}, 1);
const matArt = () => art('129 mat', 900, 560, (c) => {
  form(c, (q) => q.roundRect(10, 10, 880, 540, 14), '#6a4674', sh(300, -40, 420, 420, '#c98a7a', 0.7), sh(0, 600, 300, 250, '#33285c', 0.8));
  c.strokeStyle = rgba('#f0a97e', 0.5);
  c.lineWidth = 8;
  c.strokeRect(46, 46, 808, 468);
  const random = chances(8, 400);
  c.lineWidth = 3;
  for (let i = 0; i < 200; i++) { c.strokeStyle = rgba(i % 2 ? '#2b2050' : '#d9a08c', 0.3); const [x, y] = [20 + 850 * random[i], 20 + 510 * random[i + 200]]; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 8, y + 14); c.stroke(); }
}, 1);
const flatEnvelope = () => art('129 flat envelope', 640, 420, (c) => envelope(c, 320, 210, 600, { face: true, label: 'EVERY MONTH', size: 84, den: 1 }), 1);
const slipArt = (c) => {
  form(c, rect(0, 0, 620, 420), '#f1e3c4', sh(640, -20, 200, 200, '#fff6e0', 0.9), sh(-30, 450, 200, 200, '#a592b8', 0.55));
  form(c, rect(0, 0, 620, 108), '#5b6bb0', sh(0, 0, 400, 60, '#8292cc', 0.8));
  type(c, 'PAYCHECK', 28, 80, { size: 62, font: 'sans', weight: 700, sp: 5, color: '#fff6e0' });
  c.fillStyle = rgba(INK, 0.4);
  for (let i = 0; i < 5; i++) { c.fillRect(30, 140 + i * 34, 190 + 60 * ((i * 7) % 3), 9); c.fillRect(470, 140 + i * 34, 110, 9); }
  type(c, '$', 40, 392, { size: 112, color: INK });
  c.fillRect(120, 384, 460, 6);
};
const slip = () => art('129 pay slip', 620, 420, slipArt, 1.5);
const SLIP = { x: 0.86, z: 2.62, w: 0.98, d: 0.78 };
/** The pay slip on the mat, on the screen */
export const slipShape = () => onFloorOf(HALLWAY, SLIP);
const onFloorOf = (S, { x, z, w, d }) => [[x - w / 2, z + d], [x + w / 2, z + d], [x + w / 2, z], [x - w / 2, z]].map(([px, pz]) => S.pt(px, 0, pz));
export function hallwayShot(ctx, t, s) {
  const S = HALLWAY;
  ctx.drawImage(hallwayArt(), -100, -40);
  const go = lin(s.a - 0.7, s.w('and you still') + 1.1, t);
  const z = mix(4.5, 11.5, go);
  // the light of the door on the floor, and in it your shadow, that gets longer as you go
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  form(ctx, onFloor(S, [[FRONT.x0, FRONT.z], [FRONT.x1, FRONT.z], [1.35, 1.2], [-1.1, 1.2]]), null, sh(0, 500, 0, 1150, DAY.peach, 0.55, 1.2));
  ctx.restore();
  lay(ctx, S, matArt(), { x: 0.2, z: 2.36, w: 2.7, d: 1.7, step: 1.5 });
  lay(ctx, S, flatEnvelope(), { x: -0.42, z: 2.62, w: 1.16, d: 0.82, step: 1.5 });
  const lands = s.w('paid') - 0.1;
  const fall = lin(lands - 0.62, lands, t);
  if (fall > 0) {
    const e = c3i(fall) * 0.4 + 0.6 * fall;
    const down = 1 - e;
    form(ctx, onFloorOf(S, { ...SLIP, x: SLIP.x - 0.07 * (1 + 4 * down), z: SLIP.z - 0.05 }), rgba('#1a1444', 0.42 * e));
    lay(ctx, S, slip(), { ...SLIP, x: SLIP.x + 0.5 * down + 0.1 * Math.sin(fall * 5) * down, z: SLIP.z + 0.3 * down, lift: (v) => 1.25 * down + 0.1 * Math.sin(fall * 7 + v * 2) * down, step: 1.5 });
  }
  const [x, y] = S.pt(mix(-0.36, -0.42, go), 0, z);
  const tall = 1.75 * S.k(z);
  form(ctx, onFloor(S, [[-0.5, z], [-0.2, z], [mix(0.1, 0.42, go), 1.3], [-0.62, 1.3]]), rgba('#2a1c58', 0.36 * (1 - 0.5 * lin(0.6, 1, go))));
  ctx.save();
  if (z > FRONT.z) { ctx.beginPath(); ctx.rect(S.X(FRONT.x0, FRONT.z), -50, S.X(FRONT.x1, FRONT.z) - S.X(FRONT.x0, FRONT.z), 1200); ctx.clip(); }
  personF(ctx, x, y, tall, { t, back: 1, ph: (z - 4.5) / (STRIDE * 1.75 * 1.4), amp: 1, l: 0.8, r: 0.8, shade: 0.75 });
  ctx.restore();
  halo(ctx, S.X(-0.38, FRONT.z), 300, 640, DAY.glow, 0.4 + 0.02 * osc(t));
}

// ── 2.12 · the ice ──
const ICE = { y: 530, deep: 104, lean: 150, tile: 640 };
const tileArt = (c) => { // a paycheck, frozen into the ice
  form(c, rect(0, 0, 640, 200), '#dfe7f7', sh(700, -40, 200, 160, '#ffffff', 0.9), sh(-40, 220, 260, 60, '#8ea2d8', 0.75));
  c.strokeStyle = rgba('#4a5fa6', 0.75);
  c.lineWidth = 5;
  c.strokeRect(16, 14, 608, 172);
  type(c, 'PAY TO', 38, 62, { size: 34, font: 'sans', weight: 700, sp: 3, color: '#3b4b8a' });
  c.fillStyle = rgba('#3b4b8a', 0.55);
  c.fillRect(190, 56, 250, 5); c.fillRect(38, 112, 380, 5); c.fillRect(38, 156, 190, 5);
  form(c, rect(462, 84, 140, 58), rgba('#ffffff', 0.7));
  type(c, '$', 474, 134, { size: 56, color: '#3b4b8a' });
};
const iceSky = () => memo('129 ice sky', () => plate(W + 100, 700, (x, y) => 0.15 + 0.75 * (y / 600) ** 1.2 + 0.25 * Math.exp(-((Math.hypot(x - 1500, y - 520) / 380) ** 2)), [[0, '#6d84c0'], [0.45, '#b4b4da'], [0.75, DAY.peach], [1, DAY.white]], { grain: 0.24, seed: 97 }));
const townArt = (c) => { // far houses in the mist
  const random = chances(41, 60);
  for (let i = 0; i < 22; i++) { const h = 90 + 210 * random[i]; form(c, rect(i * 118, 330 - h, 100 + 30 * random[i + 25], h), i % 2 ? '#a99cc8' : '#bda6c4', sh(i * 118 + 110, 0, i * 118 + 20, 0, DAY.glow, 0.7), sh(0, 340, 0, 190, '#e8c3b8', 0.9)); }
};
/** A crack in the ice: runs from x, y on the top of the sheet, share 0..1 */
function crack(ctx, x, y, reach, seed, share) {
  if (share <= 0) return;
  const random = chances(seed, 40);
  ctx.strokeStyle = '#33448c';
  ctx.lineCap = 'round';
  for (let arm = 0; arm < 7; arm++) {
    const a = arm * 0.9 + random[arm];
    let [px, py] = [x, y];
    ctx.lineWidth = 4.4;
    for (let i = 0; i < 4; i++) {
      const u = lin(i / 4, (i + 1) / 4, share);
      if (u <= 0) break;
      const turn = a + 1.3 * (random[arm * 4 + i + 8] - 0.5);
      const [nx, ny] = [px + Math.cos(turn) * reach * 0.27 * u, Math.min(ICE.y + ICE.deep, Math.max(ICE.y, py + Math.sin(turn) * reach * 0.075 * u))];
      ctx.lineWidth = 4.4 - i;
      ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(nx, ny); ctx.stroke();
      [px, py] = [nx, ny];
    }
  }
}
/** Where they start, coat, height, speed, how far in front they walk */
const WALKERS = [[-520, 4, 420, 176, 0.2], [-150, 12, 372, 158, 0.9], [300, 7, 436, 170, 0.35], [600, 15, 222, 170, 0.95], [905, 14, 452, 165, 0.6], [1370, 3, 392, 152, 0.1], [1640, 17, 424, 160, 0.8]];
const SAFE = 4;
export function iceShot(ctx, t, s) {
  const move = 165 * (t - s.a); // the camera walks along
  const thin = s.w('live');
  // first close to their feet, so that we see how thin it is, then back, and there are many, and at the end close to the cracks
  const because = s.w('because');
  const sx = WALKERS[SAFE][0] + 60;
  const cam = glide(t, [[s.a - 0.7, [1.72, sx - 170, 640]], [because - 0.55, [2.06, sx - 24, 640]], [because + 1.35, [1.1, 960, 505]], [thin, [1.13, 975, 512]], [s.b + 0.8, [1.25, 1000, 545]]]);
  ctx.save();
  view(ctx, { size: cam[0], at: [cam[1], cam[2]], to: [960, 540] }, (c) => iceWorld(c, t, s, { move, sx }));
  ctx.restore();
  edges(ctx, 0.35);
}
function iceWorld(ctx, t, s, { move, sx }) {
  const { y, deep, lean, tile } = ICE;
  ctx.drawImage(iceSky(), -50, -60);
  const drift = -move * 0.14;
  stamp(ctx, 'misty town', 2640, 340, townArt, -160 + drift, 236, 1, 1);
  // under the ice: water, and just below it the golden floor
  form(ctx, rect(-80, y, W + 160, 800), '#31488f', sh(0, y, 0, y + 190, '#7f9bdc', 0.9), sh(0, 1140, 0, 800, '#1d2a68', 0.9));
  const depth = y + deep + 168;
  const shine = s2(lin(s.a, s.w('job') + 0.4, t));
  for (const [far, tone, lit] of [[-60, '#c98a3c', 0.5], [0, '#dba64a', 1]]) form(ctx, [[-90, depth + far], [2010, depth + far], [2010, depth + far + (far ? 60 : 40)], [-90, depth + far + (far ? 60 : 40)]], tone, sh(0, depth + far, 0, depth + far + 60, '#ffe9ac', 0.9 * lit));
  form(ctx, rect(-90, depth + 40, 2100, 400), '#8a5a3c', sh(0, depth + 30, 0, depth + 130, '#e0a850', 0.6), sh(0, 1120, 0, depth + 90, '#33265c', 0.95));
  for (let i = -1; i < 9; i++) { const x = ((((i * 330 - move) % 2640) + 2640) % 2640) - 330; form(ctx, [[x + 60, depth - 60], [x + 64, depth - 60], [x + 5, depth], [x, depth]], rgba('#7a4a34', 0.7)); form(ctx, rect(x, depth, 5, 40), rgba('#5a3038', 0.8)); }
  halo(ctx, 960, depth, 900, P.g2, 0.42 + 0.3 * shine, { flat: 0.3 });
  // rays of the floor in the water
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < 9; i++) { const x = i * 260 - 60 + 30 * Math.sin(t * 0.8 + i); form(ctx, [[x, depth - 60], [x + 110, depth - 60], [x + 150, y + deep], [x + 30, y + deep]], null, sh(0, depth, 0, y + deep, '#ffcf7a', 0.24 + 0.1 * Math.sin(t + i * 2), 1.2)); }
  ctx.restore();
  // the ice: checks side by side, thin as paper
  const first = Math.floor(move / tile) - 1;
  for (let i = first; i < first + 5; i++) {
    const x = i * tile - move;
    ctx.save();
    ctx.transform(1, 0, -lean / 200, deep / 200, x + lean, y);
    stamp(ctx, 'check in the ice', 640, 200, tileArt, 0, 0, 1, 2);
    ctx.restore();
  }
  form(ctx, rect(-90, y + deep, 2100, 9), '#f4f8ff', sh(0, y + deep + 12, 0, y + deep, '#7f9bdc', 0.8));
  const cracking = s.w('paycheck');
  // everybody walks
  WALKERS.forEach(([place, coat, tall, speed, front], i) => {
    const x = place + (speed - 165) * (t - s.a) + 60;
    const foot = y + 34 + 58 * front;
    const weigh = lin(cracking + i * 0.1 - 0.15, cracking + 0.75 + i * 0.1, t);
    // the money already lies on the floor below
    const falls = lin(s.w('money') - 0.1 + 0.07 * i, s.w('money') + 0.55 + 0.07 * i, t);
    if (falls > 0 && i !== 3) envelope(ctx, x + 6, mix(y + deep + 30, depth - 26, xo(falls)), 128, { rot: 0.05 * Math.sin(i * 3), glow: 0.3, a: lin(0, 0.3, falls) });
    crack(ctx, x + 10, foot, 210, 60 + i, xo(weigh * 0.9));
    form(ctx, [[x - 30, foot - 5], [x + 34, foot + 6], [x - 270, foot + 34], [x - 300, foot + 18]], rgba('#33448c', 0.45));
    const { look, hair } = crowd(coat);
    personS(ctx, x, foot + 3 * weigh, tall, { t: t + i, look, hair, ph: (speed * (t - s.a)) / (STRIDE * tall) + i * 0.29, amp: 1, l: 0.35, r: 1, front: 0.4, nod: [0, -0.4, 0.2, 0.5, 0, -0.5, 0.1][i] });
  });
  words(ctx, t, [{ w: 'SAFE', t: s.w('safe') }, { w: 'JOB', t: s.w('safe') + 0.12 }], sx, y + deep + 74, { size: 78, align: 'center', color: '#ffffff' });
}

// ── 2.13 · the form ──
const FORM = { w: 900, h: 2050 };
const formArt = (c) => {
  form(c, rect(0, 0, 900, 2050), '#e6d6bd', sh(960, -60, 300, 800, DAY.white, 0.85), sh(-60, 2100, 380, 1100, '#8f86bd', 0.8));
  type(c, 'APPLICATION', 60, 300, { size: 150, color: INK });
  type(c, 'PAGE 1 OF 20', 62, 358, { size: 34, font: 'sans', weight: 700, sp: 4, color: '#5a4a7c' });
  c.fillStyle = INK;
  c.fillRect(60, 386, 780, 6);
  const block = (y, rows) => {
    for (let i = 0; i < rows; i++) {
      c.fillStyle = rgba(INK, 0.5);
      c.fillRect(60, y + i * 62, 150 + 70 * ((i * 5) % 4), 11);
      c.strokeStyle = rgba(INK, 0.55);
      c.lineWidth = 4;
      c.strokeRect(470, y - 18 + i * 62, 370, 44);
    }
  };
  block(446, 2);
  form(c, rect(40, 572, 820, 262), '#d5c1b4', sh(0, 560, 0, 720, DAY.white, 0.5));
  type(c, 'PROVE IT', 66, 742, { size: 190, color: INK });
  for (let i = 0; i < 5; i++) { c.strokeStyle = INK; c.lineWidth = 5; c.strokeRect(70 + i * 160, 774, 36, 36); c.fillStyle = rgba(INK, 0.5); c.fillRect(118 + i * 160, 788, 86, 9); }
  block(900, 17);
};
const MORNING = stage({ x: 0, h: 1.7, d: 9, yh: 520, f: 1500 });
const outdoors = () => art('129 behind the form', W + 200, H + 100, (c) => {
  c.translate(100, 50);
  c.drawImage(iceSky(), -100, -160, W + 200, 720);
  form(c, (q) => blob(q, [[-140, 700, 1], [-120, 430, 1], [300, 400], [700, 470], [1100, 420], [1560, 380], [2060, 470, 1], [2100, 700, 1]]), '#8a92c4', sh(0, 380, 0, 520, DAY.peach, 0.7));
  floorEye(c, MORNING, { x0: -30, x1: 30, z0: -8, z1: 70, plank: 0.7, long: 5, light: [5, 6, 14], tones: ['#b0744a', '#e0a24a', '#ffe8a8'], fog: '#f2b793', seed: 6 });
}, 1);
const ROLL_Y = 846; // the ground under the form
/** How far the form has rolled down, and where its roll lies */
const rolled = (t, s) => { const from = s.w('and you', 0) - 0.05; return lin(from, from + 1.15, t); };
function rollOfForm(ctx, x, y, r, turn = 0, w = 900, lies = 1) {
  if (lies > 0) form(ctx, (q) => q.ellipse(x + 70, y + 8, w / 2 + 120, 24, 0, 0, 7), rgba('#5a3050', 0.4 * lies));
  form(ctx, rect(x - w / 2, y - 2 * r, w, 2 * r), '#dfcdb6', sh(0, y - 2 * r - 6, 0, y - r * 0.9, DAY.white, 0.95), sh(0, y + 6, 0, y - r * 0.9, '#6f64a4', 0.95));
  ctx.fillStyle = rgba(INK, 0.35);
  for (let i = 0; i < 4; i++) { const a = turn + i * 1.57; const front = Math.cos(a); if (front > 0) ctx.fillRect(x - w / 2 + 60, y - r + Math.sin(a) * r * 0.92, w - 300 + 60 * i, Math.max(2, 8 * front)); }
  form(ctx, (q) => q.ellipse(x + w / 2, y - r, r * 0.42, r, 0, 0, 7), '#b9a5b4', sh(x + w / 2 + r, y - 2 * r, x + w / 2, y - r, DAY.white, 0.7));
  ctx.strokeStyle = rgba(INK, 0.55);
  ctx.lineWidth = 3;
  ctx.beginPath();
  for (let i = 0; i <= 60; i++) { const [a, q] = [turn + i * 0.32, r * (1 - i / 66)]; ctx.lineTo(x + w / 2 + Math.cos(a) * q * 0.42, y - r + Math.sin(a) * q); }
  ctx.stroke();
}
const FORM_SIZE = 1.06;
/** The roll on the ground, on the screen, when the picture ends */
const onScreen = (x, y) => [900 + (x - 900) * FORM_SIZE, 860 + (y - 860) * FORM_SIZE];
const ROLL = (() => { const [x, y] = onScreen(800, ROLL_Y + 31); return { x, y, r: 62 * FORM_SIZE, w: 900 * FORM_SIZE }; })();
export function formShot(ctx, t, s) {
  const u = rolled(t, s);
  const size = glide(t, [[s.a - 0.6, 1.0], [s.w('and you') + 0.2, 1.02], [s.b - 0.4, FORM_SIZE], [s.b + 2, FORM_SIZE]]);
  ctx.save();
  ctx.translate(900, 860);
  ctx.scale(size, size);
  ctx.translate(-900, -860);
  ctx.drawImage(outdoors(), -100, -50);
  halo(ctx, 1500, 380, 700, DAY.glow, 0.45);
  const [x, w] = [800, 900];
  const fall = u * u * (1.6 - 0.6 * u);
  const top = mix(-110, ROLL_Y, fall); // height of the roll while it comes down
  const r = 24 + 38 * Math.sqrt(fall);
  // you: first you look up at it, then you simply step over it and go on
  const go = lin(s.w('and you') + 0.85, s.b + 0.75, t);
  const over = lin(0.22, 0.52, go); // the step over the roll
  const px = mix(1120, 1010, go);
  const py = mix(1000, 770, go < 1 ? s2(go) * 0.5 + go * 0.5 : 1) - 172 * Math.sin(Math.PI * over);
  const you = () => {
    const tall = mix(500, 356, go);
    form(ctx, [[px - 40, py + 2], [px + 40, py + 6], [px - 230, py + 150 - 90 * go], [px - 330, py + 128 - 90 * go]], rgba('#5a3050', 0.4 * (1 - Math.sin(Math.PI * over))));
    personF(ctx, px, py, tall, { t, back: 1, ph: go * 2.6, amp: Math.min(1, go * 8), nod: mix(0.8, 0, s2(lin(s.w('and you'), s.w('and you') + 0.9, t))), l: 0.4, r: 1 });
  };
  if (over >= 0.5) you();
  if (u < 1) {
    form(ctx, [[x - w / 2, ROLL_Y], [x + w / 2, ROLL_Y], [x + w / 2 - 260, 1100], [x - w / 2 - 360, 1100]], rgba('#5a3050', 0.4 * (1 - s2(lin(0.5, 0.96, u))))); // its shadow lies towards us
    ctx.save();
    ctx.beginPath();
    ctx.rect(x - w / 2 - 60, top - 4, w + 120, ROLL_Y - top + 6);
    ctx.clip();
    placed(ctx, x, -104, 1, 0.005 * Math.sin(t * 1.4) * (1 - fall), (c) => stamp(c, 'application', FORM.w, FORM.h, formArt, -w / 2, 0, 1, 1.5));
    ctx.restore();
  }
  if (t < s.b - rollUnrolls.lead) rollOnGround(ctx, x, top, r, u, 1 - shines(t, s));
  if (over < 0.5) you();
  ctx.restore();
}
function rollOnGround(ctx, x, top, r, u, shade) {
  if (u <= 0) return;
  rollOfForm(ctx, x, Math.min(ROLL_Y + r * 0.5, top + r), r, -u * 14, 900, lin(0.8, 1, u) * shade);
}

// ── the ways ──
const shines = (t, s) => s2(lin(s.b - rollUnrolls.lead - 0.6, s.b - rollUnrolls.lead, t));
/** The roll once more, above the light of the picture: it brightens until it goes out with the way */
export function rollShines(ctx, t, s) {
  const share = shines(t, s);
  if (share <= 0 || t >= s.b - rollUnrolls.lead) return;
  ctx.save(); ctx.globalAlpha *= share; rollOfForm(ctx, ROLL.x, ROLL.y, ROLL.r, -14, ROLL.w, 1); ctx.restore();
}
/** The sheet of ice rises, and it is the form: from below, with a loose upper edge */
export const sheetRises = { k: 'fn', lead: 0.5, dur: 1.15, fn(ctx, u, before, after) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const e = q4(u);
  before(ctx);
  const edge = (x, lift = 0) => mix(1270, -90, e) + 46 * Math.sin(x / 330 + 5 * u) * Math.sin(Math.PI * u) - lift;
  const line = (lift) => Array.from({ length: 33 }, (_, i) => [i * 60, edge(i * 60, lift)]);
  form(ctx, [...line(120), [1920, 1100], [0, 1100]], null, sh(0, edge(960, -30), 0, edge(960, 130), '#1d2a68', 0.7, 1.4));
  ctx.save();
  ctx.beginPath();
  for (const [i, [x, y]] of [...line(0), [1920, 1100], [0, 1100]].entries()) (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
  ctx.clip();
  ctx.translate(0, (1 - e) * 420);
  after(ctx);
  ctx.restore();
  form(ctx, [...line(0), ...line(-16).reverse()], '#f7f3ff', sh(0, edge(960, -20), 0, edge(960, 0), '#8ea2d8', 0.8));
  return undefined;
} };
/** The roll swells, drops to the lower edge and runs up over the picture. What it leaves behind is the new one */
export const rollUnrolls = { k: 'fn', lead: 0.4, dur: 1.2, fn(ctx, u, before, after) {
  if (u >= 1) return after(ctx);
  const grow = s2(lin(0, 0.34, u));
  const run = q4(lin(0.2, 1, u));
  const r = mix(ROLL.r, 150, grow);
  const y = mix(mix(ROLL.y, 1080 + 2 * r, grow), -230, run);
  before(ctx);
  if (u > 0.2) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, Math.max(0, y - r), W, H);
    ctx.clip();
    after(ctx);
    form(ctx, rect(0, y - 10, W, 170), null, sh(0, y - 10, 0, y + 150, '#33285c', 0.55, 1.4));
    ctx.restore();
  }
  rollOfForm(ctx, mix(ROLL.x, 940, grow), y, r, -14 - 9 * run, mix(ROLL.w, 2300, grow), 1 - grow);
  return undefined;
} };
