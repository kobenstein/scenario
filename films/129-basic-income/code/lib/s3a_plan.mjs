// A mother and her child on the sill, the old help that falls off the wall, and the mean way to do the math (3.38 to 3.47).
import { art, blob, form, halo, lin, mix, orb, P, personF, plate, rgba, s2, sh, stage, type, words, xo } from '../../../../bausatz/index.mjs';
import { hand, handAt, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { chances, clipboard, clipPoint, floorEye, placed, pot, stamp, WHO } from './signs.mjs';
import { filmed, fraction, inside, rect, settle, track } from './s4_parts.mjs';
import { floorWords } from './s2_parts.mjs';
import { CHILD, INK, MOTHER, skyPlate } from './s3a_parts.mjs';

// ── 3.38 to 3.41 · the sill ──
const S = stage({ x: 0, h: 1.5, d: 3.4, yh: 430, f: 1500 });
const BACK = 4.5;
const roomArt = () => art('129c room with a golden floor', 1920, 1300, (c) => {
  const [left, right, top, foot] = [S.X(-3.4, BACK), S.X(3.4, BACK), S.Y(2.9, BACK), S.Y(0, BACK)];
  c.drawImage(plate(1920, 1200, (x, y) => 0.36 + 0.56 * Math.exp(-((Math.hypot((x - 760) * 0.9, y - 420) / 560) ** 1.8)), [[0, '#5a4a7e'], [0.4, '#a07c8e'], [0.75, '#e4b78e'], [1, '#fff0c8']], { grain: 0.24, seed: 441 }), 0, 0);
  form(c, [[left, top], [right, top], [S.X(3.4, -1), S.Y(2.9, -1)], [S.X(-3.4, -1), S.Y(2.9, -1)]], '#8f7a9c', sh(700, top, 700, top - 200, '#f0cfae', 0.6));
  form(c, [[right, top], [S.X(3.4, -1), S.Y(2.9, -1)], [S.X(3.4, -1), S.Y(0, -1)], [right, foot]], '#b08a92', sh(right - 30, 400, right + 240, 420, '#ffe2b4', 0.7));
  form(c, [[left, top], [S.X(-3.4, -1), S.Y(2.9, -1)], [S.X(-3.4, -1), S.Y(0, -1)], [left, foot]], '#7f6a96', sh(left + 20, 400, left - 240, 420, '#e6b89c', 0.6));
  // window with the morning
  const [wx, wy] = [700, 208];
  form(c, rect(wx - 16, wy - 16, 252, 292), '#fff3dc', sh(wx + 260, 0, wx + 120, 0, '#c79f96', 0.6));
  inside(c, rect(wx, wy, 220, 260), (q) => { q.drawImage(skyPlate('morning', 220, 260, [[0, '#7fa8dc'], [0.55, '#f6d9a8'], [1, '#fff6da']], [110, 200, 130], 442), wx, wy); });
  form(c, rect(wx + 105, wy, 10, 260), '#fff3dc'); form(c, rect(wx, wy + 122, 220, 9), '#fff3dc');
  // a table, two chairs, a drawing on the wall
  form(c, rect(1010, 300, 92, 72), '#fff8e6'); form(c, (q) => { q.arc(1040, 340, 14, 0, 7); }, P.g2); form(c, [[1062, 360], [1078, 322], [1094, 360]], '#6a9a8a');
  floorEye(c, S, { x0: -3.4, x1: 3.4, z0: -2.6, z1: BACK, light: [-0.6, 2, 5.2], fog: null, seed: 443 });
  form(c, [[S.X(-1.4, 0.6), S.Y(0, 0.6)], [S.X(0.3, 0.6), S.Y(0, 0.6)], [S.X(-0.3, 3.6), S.Y(0, 3.6)], [S.X(-1.3, 3.6), S.Y(0, 3.6)]], rgba('#fff8d8', 0.36));
  const T = (x, y, z) => S.pt(x, y, z);
  form(c, [T(-2.9, 0.74, 3.4), T(-1.6, 0.74, 3.4), T(-1.5, 0.74, 2.7), T(-3.0, 0.74, 2.7)], '#c98f62', sh(560, 540, 700, 600, '#ffe6b8', 0.8));
  for (const [x, z] of [[-2.9, 2.75], [-1.6, 2.75]]) form(c, [T(x, 0.74, z), T(x + 0.07, 0.74, z), T(x + 0.07, 0, z), T(x, 0, z)], '#8a5a52');
  form(c, [T(-2.25, 0.74, 3), T(-2.05, 0.74, 3), T(-2.08, 0.95, 3), T(-2.22, 0.95, 3)], '#7aa8b8');
}, 1.5);
const CLIP_WALL = { x: 1270, y: 392, w: 224, rot: 0.02 };
const shoes = (c, x, y, k, base, lit) => { for (const d of [-1, 1]) { form(c, (q) => q.ellipse(x + d * 24 * k + 12 * k, y + 8 * k, 28 * k, 12 * k, 0, 0, 7), rgba('#5a3413', 0.4)); form(c, (q) => blob(q, [[-17, 6], [-20, -22], [-15, -56], [0, -66], [15, -56], [20, -22], [17, 6], [0, 11]].map(([a, b]) => [x + d * 24 * k + a * k, y + b * k])), base, sh(x + d * 24 * k - 22 * k, y - 50 * k, x + d * 24 * k + 6 * k, y - 10 * k, lit, 0.85)); form(c, (q) => q.ellipse(x + d * 24 * k, y - 8 * k, 11 * k, 12 * k, 0, 0, 7), rgba('#1a1440', 0.7)); } };
const sillCam = track((s) => [[s.a - 0.8, 920, 690, 1.5], [s.w('difference'), 965, 640, 1.16, (u) => u], [s.w('own'), 955, 622, 0.96, (u) => u], [s.r('3.39') - 0.15, 1030, 590, 1.12, (u) => u], [s.w('twenty') + 0.1, CLIP_WALL.x + 10, CLIP_WALL.y + 10, 2.8], [s.r('3.40') - 0.05, CLIP_WALL.x - 6, CLIP_WALL.y + 14, 3.4, (u) => u], [s.w('three thousand') - 0.05, 950, 742, 1.11], [s.r('3.41') + 0.1, 985, 738, 1.14, (u) => u], [s.w('good') + 0.05, 1012, 734, 1.17], [s.b + 0.8, 1040, 734, 1.19, (u) => u]]);
const knocks = (s) => [s.w('good') - 0.12, s.w('good') + 0.16];
export const sillShot = filmed(sillCam, (ctx, t, s) => {
  ctx.drawImage(roomArt(), 0, 0, 1920, 1300);
  // what she makes, on the board on her wall
  const write = (phrase, more = 0.5) => lin(s.w(phrase) - 0.1, s.w(phrase) - 0.1 + more, t);
  clipboard(ctx, CLIP_WALL.x, CLIP_WALL.y, CLIP_WALL.w, { rot: CLIP_WALL.rot + 0.006 * Math.sin(t * 1.3), heads: [0, 0, 0], pen: false, t, shadow: 0.7, den: 1, rows: [{ col: 'all', at: 1.5, text: '$25,000', size: 214, bold: true, a: write('twenty') }, { col: 'all', at: 3.6, text: 'A YEAR', size: 150, bold: true, a: write('a year') }] });
  // a shine runs over the planks, from the back wall to their feet
  const run = lin(s.w('this plan') - 0.1, s.w('difference') + 0.7, t);
  if (run > 0 && run < 1) {
    const z = mix(4.2, 0.1, s2(run));
    ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha *= 0.55 * Math.sin(Math.PI * run);
    form(ctx, [[S.X(-3.4, z + 0.7), S.Y(0, z + 0.7)], [S.X(3.4, z + 0.7), S.Y(0, z + 0.7)], [S.X(3.4, z), S.Y(0, z)], [S.X(-3.4, z), S.Y(0, z)]], '#ffcf70');
    ctx.restore();
  }
  // the floor carries the sum for two
  const month = [['$3,000', 'three thousand'], ['A MONTH', 'a month']];
  month.forEach(([text, at], i) => { const a = settle(s.w(at) - 0.12, s.w(at) + 0.3, t); if (a > 0) floorWords(ctx, S, text, i ? 0.42 : 0.5, i ? 0.46 : 1.28, i ? 0.46 : 0.62, { color: '#5a2f18', align: 'center', share: a, long: 1.5 }); });
  const hop = knocks(s).reduce((sum, at) => sum + (t > at ? Math.exp(-9 * (t - at)) * Math.abs(Math.sin(24 * (t - at))) : 0), 0);
  // they stand on the sill, then they are in
  const inside01 = settle(s.r('3.39') + 0.2, s.w('for the two') + 0.2, t);
  const pairs = settle(s.r('3.39') + 0.7, s.r('3.39') + 0.9, t);
  if (pairs > 0) { const y = S.Y(0, 0.1) - 14 * hop; shoes(ctx, 330, y - 44, 1.15, MOTHER.look.coat[0], MOTHER.look.coat[1]); shoes(ctx, 462, y - 34 - 6 * hop, 0.78, CHILD.look.coat[0], CHILD.look.coat[1]); }
  if (inside01 < 1 || t > s.r('3.40') - 0.5) {
    const z = mix(-0.02, 2.5, inside01);
    const step = 1.8 * (z + 0.02);
    const side = mix(0, 1.05, inside01);
    form(ctx, [[S.X(-0.62 - side, z), S.Y(0, z)], [S.X(0.75 - side, z), S.Y(0, z)], [S.X(1.9 - side, z - 1.4), S.Y(0, z - 1.4)], [S.X(0.1 - side, z - 1.4), S.Y(0, z - 1.4)]], rgba('#5a2a2a', 0.32));
    personF(ctx, S.X(-0.42 - side, z), S.Y(0, z), 1.68 * S.k(z), { t, ...MOTHER, back: 1, away: 1, turn: 0.4 * settle(s.w('child') - 0.2, s.w('child') + 0.3, t) * (1 - inside01), nod: -0.15, ph: step, amp: Math.sin(Math.PI * inside01), l: 1, r: 0.7, shade: 0.65 });
    personF(ctx, S.X(0.36 - side, z), S.Y(0, z), 1.13 * S.k(z), { t: t + 1, ...CHILD, back: 1, away: 1, turn: -0.5 * settle(s.w('own') - 0.2, s.w('own') + 0.4, t) * (1 - inside01), ph: step * 1.4, amp: Math.sin(Math.PI * inside01), l: 0.8, r: 0.9, shade: 0.65 });
  }
  // the dark hallway we stand in: door frame and sill
  const [l, r, top] = [S.X(-1.32, 0), S.X(1.32, 0), S.Y(2.28, 0)];
  const gone = settle(s.r('3.39') + 0.1, s.r('3.39') + 0.5, t);
  if (gone < 1) {
    ctx.save(); ctx.globalAlpha *= 1;
    const out = 900 * gone;
    form(ctx, rect(-400 - out, -400, l + 400, 2000), '#262555', sh(l - out + 10, 0, l - out - 90, 0, '#e8b48c', 0.75));
    form(ctx, rect(r + out, -400, 1400, 2000), '#262555', sh(r + out - 10, 0, r + out + 70, 0, '#c9948c', 0.6));
    form(ctx, rect(l - out, S.Y(0, 0) + 14 + out, r - l + 2 * out, 500), '#3a2f62', sh(0, S.Y(0, 0) + out, 0, S.Y(0, 0) + 70 + out, '#e8b48c', 0.85));
    form(ctx, rect(l - out, -400 - out, r - l + 2 * out, top + 400), '#262555', sh(0, top - out + 6, 0, top - out - 50, '#d9a48c', 0.6));
    ctx.restore();
  }
  // your knuckles on the floor
  const come = settle(s.r('3.41') - 0.25, s.w('good') - 0.35, t);
  if (come > 0) {
    const near = knocks(s).map((at) => (t < at ? lin(at - 0.2, at, t) ** 2 : 1 - lin(at, at + 0.14, t))).reduce((a, b) => Math.max(a, b), 0);
    const how = { look: WHO.you.look, pose: mixPose(POSE.knock, POSE.fist, 0.25 * near), yaw: 120, pitch: 2, roll: -62 + 12 * near, l: 1, r: 0.4, top: 0.7, shade: 0.7 };
    const own = handAt(0, 0, 330, how).index;
    const tip = [mix(1900, 1510, come), mix(1600, 968, come) - 70 * (1 - near)];
    knocks(s).forEach((at) => { const u = lin(at, at + 0.5, t); if (u > 0 && u < 1) { ctx.save(); ctx.strokeStyle = rgba('#fff2c4', 0.85 * (1 - u)); ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(1500, 982, 40 + 190 * xo(u), 12 + 50 * xo(u), 0, 0, 7); ctx.stroke(); ctx.restore(); } });
    hand(ctx, tip[0] - own[0], tip[1] - own[1], 330, { ...how, elbow: [tip[0] + 330, tip[1] + 720] });
  }
}, (t, s) => { const u = settle(s.r('3.39') - 0.1, s.w('twenty'), t); const knock = settle(s.r('3.41') - 0.3, s.w('good'), t); return [mix(960, 1200, knock), mix(470, 600, knock), mix(1080, 1250, u), mix(0.72, 0.86, u), '#241a4e']; });
export const boardOutline = sillShot.on(rect(640, 1006, 170, 80));

// ── 3.42 · the old help comes off the wall ──
const RINGS = [[190, 400, 0], [560, 270, 2], [930, 410, 1]]; // nail of each old ring and the turn in which it falls
const NEWEST = [1480, 450];
const plankWall = () => art('129c plank wall', 2700, 1500, (c) => { // origin −390 / −210
  c.drawImage(plate(2700, 1500, (x, y) => 0.18 + 0.62 * Math.exp(-((Math.hypot(x - 1360, (y - 640) * 1.15) / 820) ** 1.8)), [[0, '#1f3f6a'], [0.4, '#3f7f98'], [0.72, '#7fb8b4'], [1, '#e2efd2']], { grain: 0.28, seed: 451 }), 0, 0);
  const v = chances(452, 200);
  for (let i = 0; i < 16; i++) { const x = i * 172; form(c, rect(x, 0, 7, 1500), '#17305a'); form(c, rect(x + 7, 0, 5, 1500), rgba('#d9ecdc', 0.5)); for (let k = 0; k < 6; k++) form(c, rect(x + 20 + 130 * v[i * 6 + k], 1500 * v[(i * 7 + k * 13) % 200], 3, 90 + 120 * v[k]), rgba('#17305a', 0.25)); }
  form(c, rect(0, 190, 2700, 76), '#2f5f80', sh(0, 180, 0, 236, '#a9d4cc', 0.8), sh(0, 276, 0, 244, '#142a54', 0.8));
}, 1);
const ringArt = (golden) => (c) => { // 440 × 440
  const [base, lit, dark, bandTone] = golden ? [P.g2, P.g0, '#8a5020', '#fff6d8'] : ['#d6cfd2', '#fffaf0', '#7a7aa0', '#54709f'];
  const ring = (q) => { q.arc(220, 220, 196, 0, 2 * Math.PI); q.closePath(); q.moveTo(324, 220); q.arc(220, 220, 104, 0, 2 * Math.PI, true); q.closePath(); };
  form(c, ring, base, sh(20, 10, 250, 250, lit, 0.95), sh(440, 450, 260, 260, dark, 0.8));
  for (let i = 0; i < 4; i++) { const a = Math.PI / 4 + (i * Math.PI) / 2; const arc = (r, from, to) => Array.from({ length: 9 }, (_, k) => { const q = from + ((to - from) * k) / 8; return [220 + r * Math.cos(q), 220 + r * Math.sin(q)]; }); form(c, [...arc(197, a - 0.2, a + 0.2), ...arc(103, a + 0.24, a - 0.24)], bandTone, sh(60, 40, 240, 260, golden ? '#ffffff' : '#a9c2ee', 0.8), sh(420, 430, 260, 270, golden ? '#c79a4e' : '#26335f', 0.6)); }
  c.strokeStyle = golden ? '#8a5020' : '#8f8aa8'; c.lineWidth = 7; c.beginPath(); for (let i = 0; i < 4; i++) { const a = -Math.PI / 4 + (i * Math.PI) / 2; c.moveTo(220 + 200 * Math.cos(a), 220 + 200 * Math.sin(a)); c.quadraticCurveTo(220 + 262 * Math.cos(a + 0.785), 220 + 262 * Math.sin(a + 0.785), 220 + 200 * Math.cos(a + 1.57), 220 + 200 * Math.sin(a + 1.57)); } c.stroke();
};
const signBoard = (ctx, x, y, w, h, tone, text, t, times, color) => {
  form(ctx, rect(x - w / 2 + 10, y - h / 2 + 14, w, h), rgba('#0f2348', 0.45));
  form(ctx, (q) => q.roundRect(x - w / 2, y - h / 2, w, h, 8), tone[0], sh(x - w / 2, y - h, x + w * 0.2, y + h / 2, tone[1], 0.9), sh(x + w / 2 + 20, y + h, x + w * 0.2, y, tone[2], 0.6));
  words(ctx, t, text.map((w0, i) => ({ w: w0, t: times[i] })), x, y + 0.31 * 88, { size: 88, align: 'center', color });
};
export const ringsShot = filmed(track((s) => [[s.a - 0.8, 1440, 500, 1.6], [s.w('new help') + 0.15, 1380, 495, 1.25, (u) => u], [s.w('cancels') - 0.05, 940, 500, 0.98], [s.w('old help') + 0.5, 950, 505, 0.96, (u) => u], [s.b + 0.8, 1440, 470, 1.1]]), (ctx, t, s) => {
  ctx.drawImage(plankWall(), -390, -210);
  const nail = (x, y) => { form(ctx, (q) => q.ellipse(x + 8, y + 10, 13, 8, 0.6, 0, 7), rgba('#0f2348', 0.5)); form(ctx, (q) => q.arc(x, y, 11, 0, 7), '#c9d0e4', orb(x - 4, y - 4, 10, '#ffffff', 0.9)); };
  RINGS.forEach(([x, y, turn]) => {
    const at = s.w('cancels') - 0.1 + 0.3 * turn;
    const loose = Math.max(0, t - at);
    const swing = loose > 0 ? 0 : 0.03 * Math.sin(t * 1.4 + turn);
    const u = Math.max(0, loose - 0.12);
    const [cx, cy] = [x + (turn % 2 ? 70 : -60) * u, y + 190 + 1500 * u * u];
    if (loose > 0) form(ctx, (q) => q.arc(x + 14, y + 196, 150, 0, 7), rgba('#e2efd2', 0.16)); // the pale place on the wall
    if (cy < 1700) placed(ctx, cx, cy, 0.92, 0.2 * turn + swing + (turn % 2 ? 1 : -1) * (0.25 * lin(0, 0.12, loose) + 2.4 * u), (c) => { form(c, (q) => { q.arc(20, 28, 196, 0, 7); q.closePath(); q.moveTo(124, 28); q.arc(20, 28, 104, 0, 7, true); q.closePath(); }, rgba('#0f2348', 0.4)); stamp(c, 'c old ring', 440, 440, ringArt(0), -220, -220, 1, 1.2); });
    nail(x, y + 34);
  });
  // their sign loses a nail and hangs askew
  const slip = Math.max(0, t - s.w('old help') - 0.05);
  const askew = slip > 0 ? 0.3 * (1 - Math.exp(-5 * slip) * Math.cos(9 * slip)) : 0;
  placed(ctx, 560 - 200, 112, 1, askew, (c) => { signBoard(c, 200, 0, 470, 122, ['#e4d6bc', '#fffdf2', '#8d86a8'], ['OLD', 'HELP'], t, [s.w('somebody') - 0.1, s.w('somebody') + 0.05], INK); nail(0, -30); });
  if (slip > 0) nail(560 + 200, 82);
  // the new one is hung up in the middle
  const hang = settle(s.a - 0.1, s.w('new help') + 0.12, t);
  const thud = t > s.w('new help') + 0.12 ? Math.exp(-5 * (t - s.w('new help') - 0.12)) * Math.sin(16 * (t - s.w('new help') - 0.12)) : 0;
  const [nx, ny] = [NEWEST[0] + 60 * (1 - hang), NEWEST[1] + 430 * (1 - hang)];
  halo(ctx, nx, ny, 430, P.amber, 0.6);
  placed(ctx, nx, ny, 1.12, 0.09 * thud + 0.16 * (1 - hang), (c) => { form(c, (q) => { q.arc(22, 30, 196, 0, 7); q.closePath(); q.moveTo(126, 30); q.arc(22, 30, 104, 0, 7, true); q.closePath(); }, rgba('#0f2348', 0.45)); stamp(c, 'c new ring', 440, 440, ringArt(1), -220, -220, 1, 1.5); });
  nail(NEWEST[0], NEWEST[1] - 128);
  signBoard(ctx, NEWEST[0], 790, 480, 122, [P.g1, P.g0, '#a4682a'], ['NEW', 'HELP'], t, [s.w('new help'), s.w('help')], '#4a2a14');
  const back = settle(s.w('new help') + 0.2, s.w('somebody') + 0.4, t);
  if (back < 1) {
    const how = { look: WHO.you.look, pose: mixPose(POSE.hook, POSE.relaxed, back), yaw: 185, pitch: 2, roll: -24, l: 0.9, r: 0.4, top: 0.8, shade: 0.7 };
    const at = [nx + 200 + 500 * back, ny + 90 + 560 * back];
    hand(ctx, at[0], at[1] + 60, 400, { ...how, elbow: [at[0] + 330, at[1] + 900] });
  }
}, (t, s) => [mix(1100, 1000, settle(s.w('somebody'), s.w('cancels'), t)), 470, 1200, 0.7, '#0f1f4c']);
/** The hole of the golden ring: through it to the clipboard */
export const ringHole = ringsShot.on(Array.from({ length: 28 }, (_, i) => [NEWEST[0] + 112 * Math.cos((i * Math.PI) / 14), NEWEST[1] + 112 * Math.sin((i * Math.PI) / 14)]));

// ── 3.43 to 3.47 · the mean way ──
const SHEET = { x: 640, y: 548, w: 860, rot: 0 };
const LINE = { mean: 0.2, food: 1.75, credit: 2.9, third: 4.05, tax: 5.2, ahead: 6.75, year: 7.95 };
const lineY = (at) => clipPoint(SHEET, 0, 420 + at * 74)[1];
const deskArt = () => art('129c dark desk', 2700, 2100, (c) => { // origin −340 / −380
  c.drawImage(plate(2700, 2100, (x, y) => 0.12 + 0.56 * Math.exp(-((Math.hypot(x - 1500, (y - 1100) * 0.8) / 900) ** 1.9)), [[0, '#1d1a48'], [0.4, '#3f3668'], [0.75, '#85607a'], [1, '#cf9c86']], { grain: 0.28, seed: 461 }), 0, 0);
  const v = chances(462, 80);
  for (let y = 0; y < 2100; y += 260) form(c, rect(0, y, 2700, 6), rgba('#141238', 0.6));
  for (let i = 0; i < 40; i++) form(c, rect(v[i] * 2700, v[i + 40] * 2100, 220 + 240 * v[i], 3), rgba('#141238', 0.25));
}, 1);
const basketArt = (c) => { // 360 × 330
  form(c, (q) => q.ellipse(210, 300, 170, 26, 0, 0, 7), rgba('#141238', 0.5));
  form(c, (q) => { q.roundRect(96, 20, 74, 200, 12); }, '#f0e6d2', sh(90, 0, 150, 0, '#ffffff', 0.8)); form(c, [[96, 40], [133, 0], [170, 40]], '#6f86c4');
  form(c, (q) => q.ellipse(226, 118, 66, 44, -0.4, 0, 7), '#b97a42', sh(180, 70, 240, 130, '#ffd898', 0.9));
  for (const [x, y] of [[74, 140], [300, 150], [268, 172]]) form(c, (q) => q.arc(x, y, 36, 0, 7), '#8fae5a', orb(x - 12, y - 14, 34, '#e6f0a4', 0.9));
  form(c, [[24, 160], [336, 160], [300, 310], [60, 310]], '#9a6a46', sh(10, 140, 180, 260, '#ecc08a', 0.85), sh(350, 330, 220, 230, '#4a2a40', 0.8));
  for (let i = 0; i < 4; i++) form(c, rect(28 + i * 9, 184 + i * 32, 304 - i * 18, 6), rgba('#4a2a40', 0.5));
  form(c, (q) => q.roundRect(12, 148, 336, 28, 12), '#b98452', sh(0, 146, 0, 170, '#ffdcaa', 0.8));
};
const creditArt = (c) => { form(c, rect(0, 0, 330, 150), '#cfe0d4', sh(-10, -20, 200, 100, '#ffffff', 0.8), sh(340, 170, 200, 90, '#7a94a8', 0.6)); c.strokeStyle = '#3f6f6a'; c.lineWidth = 4; c.strokeRect(14, 14, 302, 122); type(c, 'TAX', 165, 72, { size: 50, align: 'center', color: '#28504e' }); type(c, 'CREDIT', 165, 118, { size: 50, align: 'center', color: '#28504e' }); };
const bagArt = (c) => { // 380 × 460
  form(c, (q) => q.ellipse(220, 430, 180, 26, 0, 0, 7), rgba('#141238', 0.5));
  c.strokeStyle = '#8a5a44'; c.lineWidth = 9; c.beginPath(); c.moveTo(130, 130); c.bezierCurveTo(130, 10, 250, 10, 250, 130); c.stroke();
  form(c, [[40, 122], [330, 110], [346, 436], [54, 440]], '#c99a68', sh(20, 90, 200, 300, '#ffe6b8', 0.9), sh(370, 460, 240, 330, '#6a3f50', 0.7));
  form(c, [[330, 110], [364, 134], [376, 420], [346, 436]], '#8f6450');
};
const GOODS = [ // milk, bread, an apple: where they fall and how they look, origin in their middle
  [-60, (c) => { form(c, rect(-32, -60, 64, 120), '#f0e6d2', sh(-36, -70, 20, 0, '#ffffff', 0.8)); form(c, [[-32, -60], [0, -92], [32, -60]], '#6f86c4'); }],
  [44, (c) => form(c, (q) => q.ellipse(0, 0, 64, 36, 0.5, 0, 7), '#b97a42', sh(-40, -40, 20, 20, '#ffd898', 0.9))],
  [-6, (c) => form(c, (q) => q.arc(0, 0, 34, 0, 7), '#8fae5a', orb(-12, -14, 34, '#e6f0a4', 0.9))],
];
const meanCam = track((s) => [[s.a - 0.8, 620, 330, 1.9], [s.w('mean') + 0.2, 640, 370, 1.62, (u) => u], [s.r('3.44') + 0.3, 960, 540, 1.02], [s.w('third') - 0.1, 990, 540, 1.05, (u) => u], [s.w('sales tax'), 1000, 545, 1.08, (u) => u], [s.w('at least') - 0.1, 990, 550, 1.07, (u) => u], [s.w('nine') + 0.4, 740, 640, 1.24], [s.b + 0.8, 725, 650, 1.32, (u) => u]]);
export const meanShot = filmed(meanCam, (ctx, t, s) => {
  ctx.drawImage(deskArt(), -340, -380);
  const write = (at, more = 0.45) => lin(at - 0.12, at - 0.12 + more, t);
  const cut = (at) => lin(at - 0.05, at + 0.28, t);
  const [food, credit] = [s.w('gone', 0), s.w('gone', 1)];
  const ink = '#1b1540';
  const list = [
    { col: 'all', at: LINE.mean, text: 'THE MEAN WAY', size: 116, bold: true, color: ink, a: write(s.w('the mean'), 0.55) },
    { col: 'all', at: LINE.food, text: '− FOOD ASSISTANCE', size: 78, bold: true, color: ink, a: write(s.w('food')), strike: cut(food) },
    { col: 'all', at: LINE.credit, text: '− TWO TAX CREDITS', size: 78, bold: true, color: ink, a: write(s.w('two tax')), strike: cut(credit) },
    { col: 'all', at: LINE.tax, text: '− SALES TAX', size: 78, bold: true, color: ink, a: write(s.w('sales tax')) },
    { col: 'all', at: LINE.ahead, text: 'AT LEAST $9,000', size: 104, bold: true, color: '#6a3508', a: write(s.w('at least'), 1.0) },
    { col: 'all', at: LINE.year, text: 'A YEAR AHEAD', size: 104, bold: true, color: '#6a3508', a: write(s.w('a year', 0), 0.6) },
  ];
  clipboard(ctx, SHEET.x, SHEET.y, SHEET.w, { heads: [0, 0, 0], pen: false, t, den: 1.5, rows: list });
  // a third of the wages, with a real fraction
  const third = settle(s.w('third') - 0.15, s.w('third') + 0.2, t);
  const [x0] = clipPoint(SHEET, 92, 0);
  if (third > 0) { ctx.save(); ctx.globalAlpha *= third; type(ctx, '−', x0, lineY(LINE.third) + 3, { size: 67, color: ink }); fraction(ctx, '1', '3', x0 + 43, lineY(LINE.third) + 3, 67, ink); ctx.restore(); }
  words(ctx, t, [{ w: 'OF', t: s.w('of your') }, { w: 'WAGES', t: s.w('wages') }], x0 + 103, lineY(LINE.third) + 3, { size: 67, color: ink });
  const glow = settle(s.w('at least') - 0.2, s.w('nine') + 0.2, t);
  if (glow > 0) halo(ctx, 560, lineY(7.3), 520, P.amber, 0.12 * glow);
  // two strokes of the pen under what is left
  [0, 1].forEach((i) => {
    const u = lin(s.w('a year', 0) + 0.25 + 0.2 * i, s.w('a year', 0) + 0.55 + 0.2 * i, t);
    if (u > 0) form(ctx, [[x0 - 4, lineY(8.2) + 18 * i], [x0 - 4 + 545 * u, lineY(8.2) + 18 * i - 7 * u], [x0 - 4 + 545 * u, lineY(8.2) + 18 * i - 7 * u + 7], [x0 - 4, lineY(8.2) + 18 * i + 6]], '#c7801e');
  });
  const gone = (at, more = 0.6) => lin(at, at + more, t);
  const empty = (x, y, w, h, a) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = '#d9cdea'; ctx.lineWidth = 5; ctx.setLineDash([17, 13]); ctx.strokeRect(x, y, w, h); ctx.restore(); };
  // the basket is pulled off the table
  const f = gone(food - 0.02);
  empty(1260, 330, 460, 400, settle(0.4, 1, f) * (1 - settle(credit - 0.5, credit, t)));
  if (f < 1) placed(ctx, 1490 + 1100 * f * f, 540 - 40 * Math.sin(Math.PI * f), 1.45, 0.18 * f, (c) => { const came = xo(lin(s.a + 0.3, s.a + 1.2, t)); c.translate(700 * (1 - came), 0); stamp(c, 'c basket', 370, 340, basketArt, -180, -165, 1, 1.5); });
  // the two credits fly off, one after the other
  [0, 1].forEach((i) => {
    const came = xo(lin(s.r('3.45') - 0.35 + 0.12 * i, s.r('3.45') + 0.25 + 0.12 * i, t));
    const g = gone(credit - 0.05 + 0.13 * i, 0.55);
    const [x, y] = [1470 + 60 * i, 410 + 270 * i];
    empty(x - 247, y - 112, 494, 225, settle(0.4, 1, g) * (1 - settle(s.w('wages') - 0.1, s.w('wages') + 0.2, t)));
    if (came > 0 && g < 1) placed(ctx, x + 900 * (1 - came) + 1000 * g * g, y - 260 * g * g, 1.5, (i ? 0.05 : -0.04) + 0.9 * g, (c) => { form(c, rect(-155, -62, 330, 150), rgba('#141238', 0.45)); stamp(c, 'c tax credit', 330, 150, creditArt, -165, -75, 1, 1.5); });
  });
  // the pay slip gives a third to the pot
  const pay = xo(lin(s.w('third') - 0.35, s.w('third') + 0.25, t)) * (1 - settle(s.w('sales tax') - 0.35, s.w('sales tax') + 0.1, t));
  if (pay > 0) {
    const out = settle(s.w('goes back') - 0.05, s.w('pot') + 0.05, t);
    const y = 470 + 26 * (1 - pay);
    ctx.save(); ctx.translate(900 * (1 - pay), 0);
    pot(ctx, 1320, y + 410, 520, { level: 0.45 + 0.12 * out, t, glow: 0.3, den: 1 });
    [0, 1, 2].forEach((i) => {
      const go = i === 2 ? out : 0;
      if (go >= 1) return;
      const [x, yy] = [1258 + i * 226 - 190 * go, y - 60 + 250 * go * go - 60 * Math.sin(Math.PI * go)];
      ctx.save(); if (go > 0.7) ctx.globalAlpha *= 1 - lin(0.7, 1, go);
      placed(ctx, x, yy, 1 - 0.3 * go, 0.5 * go, (c) => {
        form(c, rect(-98, -50, 222, 136), rgba('#141238', 0.4));
        form(c, rect(-111, -68, 222, 136), i === 2 ? P.g1 : '#efdfbd', sh(-120, -80, 60, 50, i === 2 ? P.g0 : '#fffbec', 0.9), sh(120, 90, 20, 10, i === 2 ? '#8a5020' : '#a8928e', 0.6));
        if (i === 0) type(c, 'WAGES', 0, 24, { size: 68, align: 'center', color: INK });
        if (i === 2) fraction(c, '1', '3', -38, 32, 92, '#5a2f18');
      });
      ctx.restore();
    });
    ctx.restore();
  }
  // the tax is pinned to what she buys
  const bag = settle(s.w('sales tax') - 0.45, s.w('sales tax') + 0.35, t);
  const off = settle(s.w('at least') - 0.25, s.w('nine') + 0.3, t); // makes room for the result
  if (bag > 0) {
    const y = 560 + 30 * Math.sin(Math.PI * bag);
    placed(ctx, 1490 + 900 * (1 - bag) + 520 * off, y, 1.5, 0.02 * Math.sin(t * 1.8), (c) => {
      GOODS.forEach(([x, draw], i) => { // what she buys drops into it
        const u = lin(0, 0.42, t - s.w('sits') - 0.05 - 0.2 * i);
        if (u > 0 && u < 1) placed(c, x, -430 + 420 * u * u, 1, 0.5 * (i - 1) * (1 - u), draw);
      });
      stamp(c, 'c shopping bag', 390, 470, bagArt, -190, -230, 1, 1.5);
      const tag = settle(s.w('buy') - 0.25, s.w('buy') + 0.15, t);
      if (tag > 0) placed(c, 6 + 520 * (1 - tag), 40 - 60 * (1 - tag), 1, -0.08 + 0.05 * Math.sin(t * 2.3), (q) => { form(q, (p) => p.roundRect(-128, -62, 270, 136, 10), rgba('#3a2040', 0.4)); form(q, (p) => p.roundRect(-140, -72, 270, 136, 10), '#c9b8e0', sh(-150, -80, 40, 40, '#ffffff', 0.85), sh(140, 80, 20, 0, '#6a589a', 0.6)); type(q, 'SALES', -5, -8, { size: 58, align: 'center', color: INK }); type(q, 'TAX', -5, 46, { size: 58, align: 'center', color: INK }); });
    });
  }
}, (t, s) => [880, 470, 1200, 0.6, '#120f36']);
