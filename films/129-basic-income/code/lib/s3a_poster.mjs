// The poster in Geneva (3.01), the Swiss vote (3.04, 3.05) and the poster as most people read it (3.06, 3.07).
import { art, form, lin, mix, orb, osc, P, personF, personS, plate, rgba, s2, sh, stage, STRIDE, type, W, widthOf, words, xo } from '../../../../bausatz/index.mjs';
import { hand, handAt, POSE } from '../../../../bausatz/hands.mjs';
import { chances, crowd, placed, stamp } from './signs.mjs';
import { filmed, ground, inside, pool, rect, settle, track } from './s4_parts.mjs';
import { above, flatOn, onFloor } from './s2_parts.mjs';
import { extra } from './s3b_parts.mjs';
import { BLACK, INK, ridge, shade, skyPlate, tree } from './s3a_parts.mjs';

// ── 3.01 · so close that the letters are only black on cream ──
const RUN = 1.52; // metres per second of the one who walks over it
const eyeAt = (t, s) => stage({ x: -1.5 + 1.02 * (t - s.a) + 0.12 * (t - s.a) ** 1.4, h: 0.62 + 0.05 * (t - s.a), d: 1.62 + 0.13 * (t - s.a), yh: 356, f: 1500 });
const farArt = () => art('129c geneva', 3000, 460, (c) => { // what stands round the square, foot at y 430
  ridge(c, [[-40, 330], [300, 262], [620, 214], [900, 120], [1180, 84], [1500, 128], [1840, 96], [2160, 190], [2560, 236], [3040, 300]], 440, '#8b97cc', sh(0, 60, 0, 330, '#f0d6cc', 0.75));
  ridge(c, [[-40, 372], [500, 330], [1100, 296], [1700, 322], [2300, 288], [3040, 352]], 440, '#6f7fbd', sh(0, 280, 0, 420, '#c9bfd8', 0.6));
  const v = chances(301, 90);
  for (let i = 0; i < 24; i++) {
    const [x, h, w] = [i * 128 - 20, 96 + 84 * v[i], 122];
    form(c, rect(x, 430 - h, w, h), ['#a98fb4', '#c4a5b0', '#8f8cc0', '#b7a3bf'][i % 4], sh(x + w + 8, 0, x + w * 0.35, 0, '#ffe2bc', 0.75), sh(x - 6, 440, x + 50, 380, '#4f4a8c', 0.6));
    form(c, [[x - 4, 430 - h], [x + 14, 408 - h], [x + w - 12, 408 - h], [x + w + 4, 430 - h]], '#4d4a86', sh(x + w, 400 - h, x + 20, 430 - h, '#c08f98', 0.7));
    for (let k = 0; k < 12; k++) form(c, rect(x + 13 + (k % 4) * 27, 446 - h + Math.floor(k / 4) * 34, 13, 20), v[(i * 7 + k) % 90] > 0.7 ? '#ffe6b4' : '#4a4a8a');
  }
  for (let i = 0; i < 19; i++) tree(c, 60 + i * 162 + 40 * v[i + 30], 436, 120 + 50 * v[i + 50], 310 + i, ['#5f8064', '#ffe2a0', '#2c4a5c'], 1);
}, 1.5);
const daySky = () => skyPlate('geneva sky', W, 520, [[0, '#5f83cf'], [0.45, '#9db3e4'], [0.8, '#f2d3bc'], [1, '#fff0d4']], [1500, 330, 520], 302);
const sheetFloor = () => ground('poster cloth', (x, y) => 0.42 + 0.5 * pool(1240, 90, 620, 1.7)(x, y) - 0.24 * (y / 760), [[0, '#8f83a6'], [0.4, '#cdb9b0'], [0.72, '#efdcb6'], [1, '#fff6de']], { w: W, h: 760, seed: 303, grain: 0.3 });
/** Letters of the poster, lying on the floor, as lists of floor points. x = left edge, z = foot */
const arc = (x, z, rx, rz, from, to, n = 40) => Array.from({ length: n + 1 }, (_, i) => { const a = mix(from, to, i / n); return [x + rx * Math.cos(a), z + rz * Math.sin(a)]; });
const bar = (x, z, w, d) => [[x, z], [x + w, z], [x + w, z + d], [x, z + d]];
const HIGH = 3.5;
const LETTERS = [
  [[-7.5, 2.2], [-6.7, 2.2], [-6.7, 3.6], [-5.6, 3.6 + HIGH - 1.4], [-6.4, 5.7], [-7.1, 4.4], [-7.8, 5.7], [-8.6, 5.7], [-7.5, 3.6]],
  [...bar(-4.4, 2.2, 0.8, HIGH)], [...bar(-3.6, 2.2, 1.5, 0.7)],
  { ring: [0.35, 0.95, 1.72, 1.86, 1.02, 1.2] },
  [[2.7, 2.8], [2.7, 0.9], ...arc(4.1, 0.55, 1.4, 1.45, Math.PI, 2 * Math.PI), [5.5, 2.8], [4.75, 2.8], ...arc(4.1, 0.6, 0.66, 0.76, 2 * Math.PI, Math.PI), [3.45, 2.8]],
  [...bar(6.6, -0.9, 0.8, 3.7)],
];
const inkOn = (ctx, S, letter) => {
  if (letter.ring) {
    const [x, z, rx, rz, ix, iz] = letter.ring;
    const [outer, inner] = [onFloor(S, arc(x, z, rx, rz, 0, 2 * Math.PI, 90)), onFloor(S, arc(x, z, ix, iz, 2 * Math.PI, 0, 90))];
    form(ctx, (q) => { for (const loop of [outer, inner]) { loop.forEach(([px, py], i) => (i ? q.lineTo(px, py) : q.moveTo(px, py))); q.closePath(); } }, BLACK, sh(1500, 380, 700, 900, '#6a5a80', 0.55));
  } else form(ctx, onFloor(S, letter), BLACK, sh(1500, 380, 700, 900, '#6a5a80', 0.55));
};
const PASSERS = [[-4.6, 9, 2, 0.4], [-1.9, 13, 9, -0.35], [1.7, 17, 6, 0.3], [4.2, 8.2, 13, -0.45], [6.5, 14, 16, 0.4], [9.4, 11, 20, -0.4]];
const PHONE = [1010, 206, 640]; // its screen when it is up
export const PHONE_RECT = PHONE;
function squareFloor(ctx, t, s, people = PASSERS) {
  const S = eyeAt(t, s);
  const line = S.Y(0, 46);
  ctx.drawImage(daySky(), 0, 0);
  ctx.drawImage(farArt(), -380 - 26 * S.x, line - 430, 3000, 460);
  ctx.drawImage(sheetFloor(), 0, line);
  // seams of the cloth
  ctx.save();
  ctx.strokeStyle = rgba('#8a7a96', 0.5);
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  for (let i = -8; i <= 9; i++) { ctx.moveTo(...S.fl(i * 2.1, 40)); ctx.lineTo(...S.fl(i * 2.1, -1.2)); }
  for (const z of [0.1, 2.4, 5.6, 10, 18]) { ctx.moveTo(-10, S.Y(0, z)); ctx.lineTo(W + 10, S.Y(0, z)); }
  ctx.stroke();
  ctx.restore();
  LETTERS.forEach((letter) => inkOn(ctx, S, letter));
  // far away the next line begins
  for (const x of [-9, -6.6, -3.2, 0.4, 3.6, 7.5]) form(ctx, onFloor(S, bar(x, 7.6, x % 2 ? 1.6 : 0.8, 3)), BLACK);
  for (const [x, z, who, v] of people) {
    const px = x + v * (t - s.a);
    const [sx, sy] = S.pt(px, 0, z);
    const h = 1.72 * S.k(z);
    form(ctx, [[sx - 0.09 * h, sy], [sx + 0.09 * h, sy], [sx - 0.55 * h, sy + 0.32 * h], [sx - 0.8 * h, sy + 0.3 * h]], rgba('#3a3466', 0.5));
    personS(ctx, sx, sy, h, { t: t + z, ...crowd(who), flip: v < 0, ph: Math.abs(v) * (t - s.a) / (STRIDE * 1.72) + z, amp: 0.8, l: v < 0 ? 1 : 0.2, r: v < 0 ? 0.2 : 1 });
  }
  return S;
}
/** The one who walks over the O: only legs, coat and shoes fit into the picture */
function walker(ctx, S, t, s) {
  const x = -2.35 + RUN * (t - s.a);
  const [px, py] = S.pt(x, 0, 0);
  const near = 1.45; // larger than life, so that the picture ends above the hem of the coat
  const h = 1.78 * near * S.k(0);
  form(ctx, [[px - 30, py - 14], [px + 70, py + 16], [px - 330, py + 560], [px - 1000, py + 560]], rgba('#3a3466', 0.5));
  personS(ctx, px, py, h, { t, ...crowd(3), ph: x / (STRIDE * 1.78 * near) + 4, amp: 1, l: 0.15, r: 1, front: 0.6, shade: 0.6 });
}
export function closeShot(ctx, t, s) {
  const S = squareFloor(ctx, t, s);
  walker(ctx, S, t, s);
  shade(ctx, 1240, 430, 1300, 0.72);
  // somebody holds up a phone: on its screen the real pictures begin
  const up = s2(lin(s.w('large') - 0.35, s.w('letters') + 0.2, t));
  if (up <= 0) return;
  const [sx, sy, sw] = PHONE;
  const sh2 = (sw * 9) / 16;
  ctx.save();
  ctx.translate(120 * (1 - up), 1050 * (1 - up) + 4 * osc(t, 1, 3, 2));
  ctx.rotate(0.09 * (1 - up));
  const how = { look: crowd(8).look, pose: POSE.phone, yaw: 0, pitch: 0, roll: 40, l: 0.25, r: 0.95, top: 0.5, shade: 0.8 };
  const size = 560;
  const own = handAt(0, 0, size, how).grip;
  const at = [sx + sw * 0.6 - own.x, sy + sh2 * 1.02 - own.y];
  const arm = { ...how, elbow: [at[0] + 330, at[1] + 1100] };
  inside(ctx, rect(sx, sy, sw, sh2), (c) => { c.translate(sx, sy); c.scale(sw / W, sw / W); squareFloor(c, t, s, PASSERS.slice(0, 2)); });
  inside(ctx, rect(sx - 300, sy + sh2 + 2, sw + 900, 1600), (c) => hand(c, ...at, size, { ...arm, only: 'behind' }));
  form(ctx, (q) => { q.roundRect(sx - 58, sy - 20, sw + 92, sh2 + 40, 40); q.moveTo(sx, sy); q.lineTo(sx, sy + sh2); q.lineTo(sx + sw, sy + sh2); q.lineTo(sx + sw, sy); q.closePath(); }, '#20254f', sh(sx + sw + 60, sy - 40, sx + sw - 160, sy + 160, '#8f9ad8', 0.9));
  form(ctx, (q) => q.arc(sx - 30, sy + sh2 / 2, 9, 0, 7), '#0a0f33');
  // the fingers stay behind it, only the thumb holds it in front
  inside(ctx, rect(sx - 200, sy + sh2 + 2, sw + 600, 1600), (c) => hand(c, ...at, size, { ...arm, only: 'before' }));
  ctx.restore();
}

// ── 3.04, 3.05 · the poster becomes a ballot ──
const URN = { x: 960, y: 890, w: 620, h: 400 };
const TABLE = 890;
export const SHEET = [560, 60, 800]; // where the clip closes
const officeArt = () => art('129c polling station', 4100, 1300, (c) => { // origin −300 / −110
  c.drawImage(plate(4100, 1100, (x, y) => 0.3 + 0.5 * Math.exp(-((Math.hypot((x - 1250) * 0.7, y - 420) / 760) ** 2)) + 0.32 * Math.exp(-((Math.hypot((x - 3000) * 0.7, y - 360) / 640) ** 2)), [[0, '#3d4a8c'], [0.4, '#6a76b6'], [0.75, '#b9a9c4'], [1, '#f4d6b8']], { grain: 0.24, seed: 304 }), 0, 0);
  // wide windows, behind them the mountains
  for (const [x, w] of [[150, 1050], [1290, 1050], [2470, 1050]]) {
    inside(c, rect(x, 110, w, 560), (q) => {
      q.drawImage(skyPlate('alps sky', 1100, 600, [[0, '#7fa0de'], [0.5, '#c3cfee'], [1, '#fff0d6']], [700, 300, 420], 305), x, 110);
      ridge(q, [[x - 20, 470], [x + 130, 330], [x + 240, 390], [x + 420, 210], [x + 560, 330], [x + 700, 250], [x + 860, 400], [x + 1080, 330]].map((p) => [...p, 1]), 700, '#7f8fcb', sh(x + 700, 180, x + 300, 520, '#ffffff', 0.85));
      ridge(q, [[x - 20, 560], [x + 260, 500], [x + 540, 560], [x + 820, 480], [x + 1080, 540]], 700, '#5f7a86', sh(x + 900, 440, x + 300, 640, '#f3e0a8', 0.8));
    });
    c.fillStyle = '#e4cdb4';
    c.fillRect(x - 16, 94, w + 32, 18); c.fillRect(x - 16, 662, w + 32, 26);
    for (let i = 0; i <= 3; i++) c.fillRect(x - 14 + (i * w) / 3, 100, 20, 570);
    c.fillRect(x, 300, w, 9);
  }
  form(c, rect(0, 700, 4100, 300), '#5a5a9a', sh(0, 690, 0, 860, '#a58fb4', 0.7));
  form(c, rect(0, 999, 4100, 320), '#a06a48', sh(0, 990, 0, 1090, '#ffd9a4', 0.85), sh(0, 1330, 0, 1130, '#4a2c44', 0.85)); // table
  const v = chances(306, 160);
  for (let i = 0; i < 80; i++) form(c, rect(v[i] * 4100, 1010 + 270 * v[i + 80], 90 + 160 * v[i], 2.5), rgba('#5a3440', 0.35));
}, 1);
const urnArt = (c) => { // 700 × 520, foot at y 480
  const [base, lit, dark] = ['#8c99cc', '#f4f3ee', '#39427e'];
  form(c, [[60, 110], [640, 110], [622, 480], [78, 480]], base, sh(20, 60, 330, 260, lit, 0.9), sh(690, 520, 330, 330, dark, 0.9));
  form(c, [[96, 40], [604, 40], [650, 112], [50, 112]], '#aab4dc', sh(80, 20, 380, 110, '#ffffff', 0.9), sh(660, 120, 420, 80, dark, 0.7));
  form(c, (q) => q.roundRect(220, 66, 260, 20, 9), '#12163e');
  form(c, rect(50, 108, 600, 16), dark, sh(0, 104, 0, 122, base, 0.9));
  form(c, (q) => q.roundRect(112, 206, 476, 160, 8), '#efe3c6', sh(160, 190, 420, 360, '#fffbee', 0.9), sh(560, 390, 400, 300, '#a8928e', 0.6));
  for (const x of [118, 582]) form(c, (q) => q.arc(x, 160, 13, 0, 7), dark, orb(x - 4, 155, 12, lit, 0.9));
};
const poster = (c, x, y, w, h, light = 1) => { // cream cloth with the question
  form(c, rect(x, y, w, h), '#efdfbd', sh(x, y, x + w * 0.7, y + h, '#fffbec', 0.8 * light), sh(x + w * 1.05, y + h * 1.1, x + w * 0.5, y + h * 0.4, '#a8928e', 0.55));
};
const QUESTION = ['WHAT WOULD YOU DO', 'IF YOUR INCOME WERE', 'TAKEN CARE OF?'];
const ballotFace = (c, w, h) => { // folded, small enough for the slot
  poster(c, -w / 2, -h / 2, w, h);
  type(c, 'BASIC INCOME', 0, -h * 0.12, { size: w * 0.115, align: 'center', color: INK });
  ['YES', 'NO'].forEach((text, i) => {
    const x = w * (i ? 0.08 : -0.36);
    c.strokeStyle = INK; c.lineWidth = w * 0.012; c.strokeRect(x, h * 0.1, w * 0.085, w * 0.085);
    type(c, text, x + w * 0.12, h * 0.1 + w * 0.077, { size: w * 0.1, color: INK });
  });
};
const RACK = { x: [1990, 2360, 2730, 3100], y: 470, w: 316, h: 400 };
/** Who waits: x, foot, height, who, turn. Two talk to each other, one is a head taller, one stands nearer and looks out of the window */
const QUEUE = [[1335, 950, 540, 2, -0.7, {}], [1500, 975, 640, 13, 0.7, { arms: 'pocket' }], [1625, 965, 560, 10, -0.7, { arms: 'hold', raise: 0.35 }], [1850, 1010, 690, 17, 0, { back: 1, arms: 'pocket' }]];
const voteCam = track((s) => [[s.a - 1, 960, 540, 1], [s.a + 0.62, 960, 540, 1], [s.w('voted') + 0.1, 960, 600, 1.12], [s.w('income') + 0.05, 1180, 560, 1.02, (u) => u], [s.w('three out') + 0.25, 2540, 664, 1.0], [s.b + 0.7, 2680, 676, 1.07, (u) => u]]);
export const voteShot = filmed(voteCam, (ctx, t, s) => {
  ctx.drawImage(officeArt(), -300, -110);
  const [one, two, drop] = [s.a + 0.6, s.a + 0.9, s.w('voted') - 0.1];
  // people who wait for their turn, and two who count
  QUEUE.forEach(([x, y, h, who, turn, more], i) => extra(ctx, `queue ${i}`, x - 14 * (t - s.a), y, h, 0.01 * Math.sin(t * 1.3 + 2 * i), (c) => personF(c, 0, 0, 1000, { ...crowd(who), turn, l: 1, r: 0.3, ...more })));
  [2520, 3000].forEach((x, i) => personF(ctx, x + 6 * osc(t, 1, i), i ? 1190 : 1160, i ? 850 : 890, { t: t + i, ...crowd(i ? 16 : 5), nod: -0.55, turn: i ? -0.4 : 0.35, l: 1, r: 0.35, arms: 'down' }));
  form(ctx, rect(-300, TABLE, 4100, 460), '#a06a48', sh(0, TABLE - 6, 0, TABLE + 110, '#ffd9a4', 0.8), sh(0, TABLE + 420, 0, TABLE + 120, '#4a2c44', 0.85));
  // the poster folds twice and is a ballot
  const [x, y, w] = SHEET;
  const h = (w * 9) / 16;
  const [a, b] = [settle(one, one + 0.36, t), settle(two, two + 0.36, t)];
  const fall = lin(drop, drop + 0.38, t);
  const slot = [URN.x, URN.y - URN.h + 40];
  const goTo = settle(two + 0.1, drop, t);
  const sink = fall ** 1.7;
  if (fall < 1) {
    const small = mix(1, 0.62, goTo);
    const mid = [mix(x + w / 2 - (w / 4) * b, slot[0], goTo), mix(y + h / 2 - (h / 4) * a, slot[1] - 190, goTo) + 250 * sink];
    ctx.save();
    ctx.beginPath();
    ctx.rect(-300, -200, 3000, 200 + slot[1] + 4);
    ctx.clip();
    if (b < 0.5) {
      const [left, top] = [mid[0] - (w / 2) * small + (w / 4) * b * small, mid[1] - (h / 2) * small + (h / 4) * a * small];
      placed(ctx, left, top, small, 0, (c) => {
        const cut = 1 - b; // the right half swings over the left one
        poster(c, 0, 0, w * mix(1, 0.5, b), h * (a < 1 ? 1 - 0.5 * a : 0.5));
        inside(c, rect(0, 0, w * mix(1, 0.5, b), h * (1 - 0.5 * a)), (q) => QUESTION.forEach((text, i) => type(q, text, w / 2, 140 + i * 118, { size: 82, align: 'center', color: BLACK, font: 'serif' })));
        if (a > 0 && a < 1) form(c, [[0, h / 2], [w, h / 2], [w + 30 * Math.sin(Math.PI * a), h / 2 + (h / 2) * Math.cos(Math.PI * a)], [-30 * Math.sin(Math.PI * a), h / 2 + (h / 2) * Math.cos(Math.PI * a)]], a < 0.5 ? '#efdfbd' : '#d9c4a8', sh(0, h / 2 - 10, 0, h, '#a8928e', 0.6 * a));
        if (a >= 1) form(c, rect(0, 0, w * mix(1, 0.5, b), h / 2), '#d9c4a8', sh(0, h / 2 - 10, 0, h, '#a8928e', 0.6));
        c.globalAlpha *= lin(one + 0.36, one + 0.52, t);
        if (a >= 1) form(c, rect(0, 0, w * mix(1, 0.5, b), h / 2), '#e2cfae', sh(0, 0, w * 0.6, h / 2, '#fff6de', 0.8));
        if (cut < 1) form(c, [[w / 2, 0], [w / 2 + (w / 2) * Math.cos(Math.PI * b), -24], [w / 2 + (w / 2) * Math.cos(Math.PI * b), h / 2 + 24], [w / 2, h / 2]], '#efdfbd', sh(w / 2, 0, w, 0, '#a8928e', 0.6));
      });
    } else placed(ctx, ...mid, small, 0.05 * Math.sin(goTo * 3.1), (c) => { c.scale(b < 1 ? Math.max(0.05, -Math.cos(Math.PI * b)) : 1, 1); ballotFace(c, w / 2, h / 2); });
    ctx.restore();
    // the voter's hand lets it go
    const hx = mid[0] + 190 * small + 420 * (1 - settle(two, drop - 0.1, t)) + 260 * s2(lin(drop + 0.1, drop + 0.5, t));
    if (t > two - 0.1) hand(ctx, hx + 60, mid[1] - 250 * sink - 24, 330, { look: crowd(4).look, pose: fall > 0 ? POSE.relaxed : POSE.fold, side: 'right', yaw: 200, roll: -96, l: 0.9, r: 0.3, top: 0.8, shade: 0.75, elbow: [hx + 760, mid[1] - 250 * sink + 60] });
  } else {
    const back = s2(lin(drop + 0.3, drop + 0.75, t));
    const hx = URN.x + 118 + 260 * s2(lin(drop + 0.1, drop + 0.5, t)) + 900 * (back - s2(lin(0.3, 0.75, 0.38))) / (1 - s2(lin(0.3, 0.75, 0.38)));
    if (back < 1) hand(ctx, hx + 60, slot[1] - 214, 330, { look: crowd(4).look, pose: POSE.relaxed, side: 'right', yaw: 200, roll: -96, l: 0.9, r: 0.3, top: 0.8, shade: 0.75, elbow: [hx + 760, slot[1] - 130] });
  }
  const thump = Math.exp(-7 * Math.max(0, t - drop - 0.38)) * (t > drop + 0.38 ? 1 : 0);
  form(ctx, [[URN.x - 270, TABLE + 22], [URN.x + 290, TABLE + 22], [URN.x + 560, TABLE + 88], [URN.x - 60, TABLE + 88]], rgba('#3a1f44', 0.5));
  placed(ctx, URN.x, URN.y + 34, 1 + 0.012 * thump, 0, (c) => {
    stamp(c, 'c urn', 700, 520, urnArt, -350, -480, 1, 1.5);
    words(c, t, [{ w: 'THE', t: s.w('the Swiss') - 0.3 }, { w: 'SWISS', t: s.w('Swiss') }, { w: 'VOTE', t: s.w('voted') }], 0, -168, { size: 74, align: 'center', color: INK });
  });
  // three out of four
  form(ctx, rect(1900, 890, 1600, 460), '#5e3a52', sh(0, 1240, 0, 980, '#2c1c48', 0.9), sh(1880, 860, 2300, 1000, '#a8684e', 0.6));
  RACK.x.forEach((cx, i) => {
    const come = xo(lin(s.a + 1.9 + i * 0.07, s.a + 2.6 + i * 0.07, t));
    const turn = settle([s.w('three out'), s.w('out of', 0), s.w('four'), s.w('no.') - 0.15][i] - 0.05, [s.w('three out'), s.w('out of', 0), s.w('four'), s.w('no.') - 0.15][i] + 0.3, t);
    if (come <= 0) return;
    const yes = i === 3;
    const y0 = RACK.y + 640 * (1 - come);
    placed(ctx, cx + 158, y0 + 210, 1, 0.012 * osc(t, 1, i * 2, 1.4), (c) => {
      c.save();
      c.scale(Math.max(0.03, Math.abs(Math.cos(Math.PI * turn))), 1 + 0.05 * Math.sin(Math.PI * turn));
      form(c, rect(-150, -186, RACK.w, RACK.h), rgba('#2a1a44', 0.4));
      const front = turn > 0.5;
      form(c, rect(-158, -200, RACK.w, RACK.h), front && yes ? '#f0bd4a' : '#efdfbd', sh(-170, -210, 90, 120, front && yes ? P.g0 : '#fffbec', 0.85), sh(180, 220, 40, 60, front && yes ? '#a4682a' : '#a8928e', 0.6));
      if (front) type(c, yes ? 'YES' : 'NO', 0, 52, { size: 190, align: 'center', color: yes ? '#5a3413' : INK });
      else { type(c, 'BASIC', 0, -64, { size: 64, align: 'center', color: INK }); type(c, 'INCOME', 0, 4, { size: 64, align: 'center', color: INK }); }
      c.restore();
    });
  });
  form(ctx, rect(1880, 862, 1640, 44), '#b97a4e', sh(0, 856, 0, 890, '#ffe0b0', 0.9), sh(0, 912, 0, 890, '#5a3040', 0.8));
  words(ctx, t, ['ABOUT', '3', 'OUT', 'OF', '4', 'SAID', 'NO'].map((word, i) => ({ w: word, t: [s.w('About'), s.w('three out'), s.w('out of', 0), s.w('of four'), s.w('four'), s.w('said no'), s.w('no.')][i] })), 2700, 984, { size: 96, align: 'center', color: P.cream });
}, (t, s) => [mix(980, 1000, lin(s.a, s.b, t)), 440, 1250, 0.74, '#1b2258']);
/** The last ballot but one, for the way back to the poster */
export const noBallot = voteShot.on(rect(RACK.x[2], RACK.y + 10, RACK.w, RACK.h - 10));

// ── 3.06, 3.07 · the poster as they read it ──
const CLOTH = { w: 23, d: 15.6 };
const ROWS = [['WHAT WOULD', 'WHAT WOULD'], ['YOU DO', 'EVERYBODY'], ['IF YOUR INCOME WERE', 'ELSE'], ['TAKEN CARE OF?', 'DO?']];
const squareArt = () => ground('gravel square', (x, y) => 0.3 + 0.5 * pool(1180, 420, 860, 1.5)(x, y), [[0, '#4a4f92'], [0.4, '#8480b4'], [0.75, '#c9aeb4'], [1, '#f2d5b4']], { w: 2400, h: 1400, seed: 307, grain: 0.34 });
const rowsAt = (s) => [null, s.w('everybody') - 0.12, s.w('else') - 0.1, s.w('do?') - 0.1];
const squareCam = (t, s) => {
  const u = lin(s.a - 0.7, s.b + 0.7, t);
  const near = settle(s.w('different'), s.w('everybody'), t);
  return { tilt: mix(0.66, 0.82, s2(u)), rot: mix(-0.3, -0.1, u), k: Math.exp(mix(Math.log(52), Math.log(69), 0.45 * u + 0.55 * near)), at: [mix(-0.4, 0.2, u), mix(0.8, -0.1, near)], px: [960, 486] };
};
const flipOf = (t, start) => (start === null ? 0 : settle(start, start + 0.34, t));
const RING = (() => { // who stands round it
  const v = chances(308, 200);
  const list = [];
  const { w, d } = CLOTH;
  for (let i = 0; i < 46; i++) {
    const side = i % 4;
    const u = v[i] * 0.96 + 0.02;
    const out = (side === 2 ? 1.9 : 0.6) + 2.6 * v[i + 50] ** 1.6;
    const [x, y] = [[-w / 2 + u * w, -d / 2 - out], [w / 2 + out, -d / 2 + u * d], [-w / 2 + u * w, d / 2 + out], [-w / 2 - out, -d / 2 + u * d]][side];
    list.push({ x, y, who: Math.floor(v[i + 100] * 24), side, phase: v[i + 150] * 6 });
  }
  return list.sort((a, b) => a.y - b.y);
})();
export function squareShot(ctx, t, s) {
  const S = above(squareCam(t, s));
  ctx.drawImage(squareArt(), -240 - 90 * lin(s.a, s.b, t), -160);
  const { w, d } = CLOTH;
  const strip = d / 4;
  const person = ({ x, y, who, side, phase }) => {
    const [px, py] = S.p(x, y);
    if (px < -120 || px > 2040 || py > 1400) return;
    const h = 1.85 * S.k * 0.86;
    form(ctx, flatOn(S, [[x - 0.2, y], [x + 0.2, y], [x - 1.9, y + 1.6], [x - 2.5, y + 1.4]]), rgba('#2b2a62', 0.42));
    extra(ctx, `ring ${who} ${side}`, px, py, h, 0.02 * Math.sin(t * 1.4 + phase), (c) => personF(c, 0, 0, 1000, { ...crowd(who), back: side === 2 ? 1 : 0, turn: side === 1 ? -0.8 : side === 3 ? 0.8 : 0, nod: -0.7, l: 0.3, r: 1, arms: who % 3 ? 'pocket' : 'down' }));
  };
  RING.filter(({ y }) => y < d / 2).forEach(person);
  form(ctx, flatOn(S, rect(-w / 2 - 0.35, -d / 2 + 0.3, w, d)), rgba('#2b2a62', 0.45));
  const starts = rowsAt(s);
  const face = (row, side, lift) => { // one strip of cloth, drawn flat
    const y = -d / 2 + row * strip;
    const text = ROWS[row][side];
    S.floor(ctx, 0, (c) => {
      c.translate(0, y + strip / 2);
      c.scale(1, lift);
      c.translate(0, -strip / 2);
      form(c, rect(-w / 2, 0, w, strip + 0.02), '#efe0c0', sh(w / 2 + 2, -y - 6, -w * 0.3, strip + 3, '#fffbec', 0.85), sh(-w / 2 - 1, strip + 4, 0, strip * 0.2, '#a693a8', 0.6));
      c.scale(0.01, 0.01);
      const size = Math.min(355, (w * 100 - 170) / widthOf(c, text, { size: 1 }));
      type(c, text, 0, strip * 50 + size * 0.34, { size, align: 'center', color: side && row ? '#8a4f1c' : BLACK });
    });
  };
  ROWS.forEach((_, row) => {
    const u = flipOf(t, starts[row]);
    if (u > 0 && u < 1) form(ctx, flatOn(S, rect(-w / 2, -d / 2 + row * strip, w, strip)), '#7d76ac');
  });
  ROWS.forEach((_, row) => {
    const u = flipOf(t, starts[row]);
    const up = Math.sin(Math.PI * u);
    ctx.save();
    ctx.translate(0, -up * 1.2 * S.k);
    face(row, u > 0.5 ? 1 : 0, Math.max(0.04, Math.abs(Math.cos(Math.PI * u))));
    ctx.restore();
  });
  RING.filter(({ y }) => y >= d / 2).forEach(person);
  shade(ctx, 1020, 470, 1120, 0.95);
}
/** The strip that says ELSE, it becomes the mirror */
export const elseStrip = (t, s) => { const S = above(squareCam(t, s)); const { w, d } = CLOTH; return flatOn(S, rect(-w / 2, -d / 2 + d / 2, w, d / 4)); };
