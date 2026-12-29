// Station C: the room in which Simon measures himself, and the sheet of paper with his two questions.
import { art, blob, circlePts, clamp, flatLook, form, halo, limb, LOOK, mix, P, personF, personS, s2, scaled, type, zoomTo } from '../../../../bausatz/index.mjs';
import { body, fade, flame, rim } from './signs.mjs';
import { box, boxPts, clipTo, faded, ground, near, on, through } from './c_kit.mjs';

const open = (points) => (c) => blob(c, points, { close: false });
const smooth = (points) => (c) => blob(c, points);
const INK = '#2b2a5c';
const SMALL = 5.2; // the sheet is drawn this much larger than it hangs in the room
const [SX, SY, SW, SH] = [776, 392, 300, 190]; // middle and size of the sheet on the wall, the bare bulb hangs right above it
const MARK = { x: 566, low: 640, high: 520, long: 150 }; // its two marks, in units of the drawing
export const SHEET = {
  camera: (go, t) => zoomTo(on(960, 540, 1.01 + 0.006 * Math.sin(t * 0.5)), on(SX, SY + 4, SMALL * (1 + 0.013 * (t - 303)), 960, 500), go),
  mark: (t) => through(SHEET.camera(1, t), [SX - SW / 2 + MARK.x / SMALL, SY - SH / 2 + MARK.high / SMALL]),
  markLong: (t) => (MARK.long * SHEET.camera(1, t).s) / SMALL,
};
const SCREEN = [986, 676, 236, 133];
export const screenBack = { outline: boxPts(SCREEN[0] - SCREEN[2] / 2, SCREEN[1] - SCREEN[3] / 2, SCREEN[2], SCREEN[3]), x: SCREEN[0], y: SCREEN[1], w: SCREEN[2] };

/** dark 0..1 = the studio light is off, only the bulb burns · pull 0..1 = his hand at the cord · away 0..1 = we have gone to the sheet · drawn, up, tick, second, ask = what is on it */
export function simonRoom(c, t, { dark, pull, sign, away, ...paper }) {
  const lamp = 1 - dark;
  ground(c, 'simon bulb', (x, y) => 0.05 + 0.75 * near(x, y, SX, 270, 360, 1, 1.35), [[0, '#080722'], [0.3, '#1c1546'], [0.6, '#6a3b48'], [1, '#ffc67c']]);
  ground(c, 'simon studio', (x, y) => 0.12 + 0.72 * near(x, y, 1470, 330, 820, 0.85, 1.4), [[0, '#0f1240'], [0.35, '#2b2c78'], [0.65, '#8a6f94'], [1, '#ffe3b8']], { alpha: lamp });
  const step = Math.round(lamp * 12) / 12;
  // the sign on the wall, over his head
  const show = s2(sign);
  c.save();
  c.translate(-505, -14 - 30 * (1 - show));
  c.globalAlpha *= show;
  form(c, box(608, 74, 338, 158), 'rgba(6,6,32,.45)');
  const plank = (q) => q.roundRect(618, 62, 338, 158, 10);
  body(c, plank, mixed('#3c2a4c', '#8b5a3c', step), fade(960, 40, 700, 170, mixed('#a86a4c', '#f3c48a', step), 0.75), rim(plank, mixed('#7a5560', '#ffe3b0', step), 5, 0.8));
  type(c, 'SIMON', 787, 146, { size: 88, align: 'center', color: mixed('#d8c0a4', P.g0, step) });
  type(c, 'LIFE UNLIMITED', 789, 194, { size: 27, font: 'sans', weight: 700, sp: 4.6, align: 'center', color: mixed('#d8c0a4', P.cream, step) });
  c.restore();
  sheet(c, t, { dark, ...paper });
  if (away < 0.995) videoScreen(c, t, dark, step);
  // bulb on its wire
  c.strokeStyle = '#0a0826';
  c.lineWidth = 5;
  c.beginPath();
  c.moveTo(SX, -60);
  c.lineTo(SX, 156);
  c.stroke();
  halo(c, SX, 206, 360, P.amber, 0.72 * dark, { grain: 0.35 });
  form(c, box(SX - 14, 146, 28, 28), '#2a1c44', fade(SX + 18, 0, SX - 12, 0, '#b07a58', 0.6));
  const glass = [[-14, 172], [-26, 200], [-18, 230], [0, 240], [18, 230], [26, 200], [14, 172]].map(([x, y]) => [SX + x, y]);
  form(c, smooth(glass), mixed('#fff0bc', '#7f7aa8', step), fade(SX + 28, 236, SX - 12, 190, mixed('#ffcf74', '#3b3870', step), 0.8));
  halo(c, SX, 208, 60, P.g0, 0.95 * dark, { grain: 0 });
  c.save();
  c.translate(222, 0);
  studioLight(c, lamp);
  c.restore();
  // cord from the ceiling, he pulls it
  const cord = 316 + 26 * pull;
  c.strokeStyle = mixed('#8a7a9c', '#e8d8c0', step);
  c.lineWidth = 3.4;
  c.beginPath();
  c.moveTo(1640, 60);
  c.quadraticCurveTo(980, 44, 566, -30);
  c.moveTo(566, -30);
  c.lineTo(566, cord);
  c.stroke();
  form(c, circlePts(566, cord + 9, 10, 24), P.g3);
  table(c, t, step);
  if (away > 0.995) return; // out of the page by now
  camera(c, t, step);
  simon(c, t, pull, lamp, step);
}
const mixed = (a, b, share) => { // two colours, `share` in steps
  const [x, y] = [a, b].map((hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)));
  return `#${x.map((v, i) => Math.round(mix(v, y[i], share)).toString(16).padStart(2, '0')).join('')}`;
};

// ── his video on the screen beside the sheet ──
const [VX, VY, VW, VH] = [996, 214, 576, 324]; // the picture, below it a bar with the line where to find it
/** A screen on the wall with the card of his video: a cell that fills up with light like a battery. Its own light stays on when the studio goes dark. */
function videoScreen(c, t, dark, step) {
  const whole = (q) => q.roundRect(VX - 14, VY - 14, VW + 28, VH + 78, 14);
  form(c, (q) => q.roundRect(VX - 24, VY + 2, VW + 28, VH + 78, 14), 'rgba(6,5,30,.5)');
  halo(c, VX + VW / 2, VY + VH / 2, 620, '#9a7ad8', 0.16 + 0.2 * dark, { grain: 0.35, flat: 0.75 });
  body(c, whole, '#0c0b30', rim(whole, mixed('#6a5a9a', '#c9bfe6', step), 5, 0.75));
  c.save();
  clipTo(c, box(VX, VY, VW, VH));
  c.translate(VX, VY);
  c.drawImage(art('c video card', VW, VH, (q) => {
    form(q, box(0, 0, VW, VH), '#241a62', fade(VW, 40, 250, 160, '#8a4a7c', 0.75), fade(-40, VH + 40, 300, 60, '#0c0d3a', 0.85));
  }, 2), 0, 0, VW, VH);
  const [x, y, r] = [444, 172, 132];
  halo(c, x, y, 250, P.g2, 0.42, { grain: 0.3 });
  form(c, limb([[600, 352], [540, 330], [520, 300], [500, 280]], [11, 10, 10, 12]), '#0d0b34', fade(600, 280, 520, 330, '#d9a06a', 0.6)); // the lead that charges it
  const cell = circlePts(x, y, r, 90);
  body(c, cell, '#1c1650', fade(x + r, y - r, x, y, '#6a4a94', 0.7));
  c.save();
  clipTo(c, cell);
  const level = y + r - 2 * r * (0.5 + 0.12 * Math.sin(t * 0.9)); // the light in it rises and sinks slowly
  const surface = Array.from({ length: 15 }, (_, i) => [x - r - 14 + i * ((2 * r + 28) / 14), level + 6 * Math.sin(i * 0.9 + t * 2.1)]);
  form(c, [...surface, [x + r + 20, y + r + 20], [x - r - 20, y + r + 20]], P.g3, fade(0, level - 6, 0, level + 90, '#ffe6a0', 0.9), fade(0, y + r + 20, 0, y + 30, '#9c5428', 0.75));
  form(c, circlePts(x - 4, y + 2, 44, 60), '#f7c662', fade(x + 40, y - 44, x, y, '#fffbe2', 0.95), fade(x - 50, y + 46, x, y, '#a85c28', 0.7));
  for (const [dx, dy, k] of [[-74, -44, 13], [66, -62, 10], [74, 42, 15], [-60, 66, 12], [14, 92, 9], [-14, -90, 9]]) form(c, circlePts(x + dx, y + dy, k, 24), '#d98a4c', fade(x + dx + k, y + dy - k, x + dx, y + dy, '#ffe3a8', 0.8));
  c.restore();
  form(c, (q) => { q.arc(x, y, r + 5, 0, 7); q.arc(x, y, r - 7, 0, 7, true); }, '#c9a0c8', fade(x + r, y - r, x - 20, y, '#fff2d8', 0.9), fade(x - r, y + r, x, y, '#6a3c74', 0.8));
  ['How to', 'Recharge', 'Your Cells'].forEach((line, i) => type(c, line, 30, 88 + i * 74, { size: 78, color: P.g0 }));
  const play = [54, 284]; // a small arrow to start it
  form(c, circlePts(...play, 21, 40), P.g0);
  form(c, [[play[0] - 6, play[1] - 10], [play[0] + 11, play[1]], [play[0] - 6, play[1] + 10]], '#241a62');
  c.restore();
  type(c, 'VIDEO IN THE DESCRIPTION', VX + VW / 2, VY + VH + 40, { size: 31, font: 'sans', weight: 700, sp: 4, align: 'center', color: P.g1 });
}

function studioLight(c, lamp) {
  halo(c, 1560, 260, 620, '#ffe2b0', 0.62 * lamp, { grain: 0.35 });
  form(c, limb([[1690, 330], [1716, 600], [1736, 1100]], [9, 9, 9]), '#0b0b2c', fade(1700, 0, 1730, 0, '#7a6a90', 0.4 * lamp));
  const front = [[1398, 88], [1660, 40], [1694, 420], [1420, 446]];
  form(c, [[1660, 40], [1806, 190], [1816, 318], [1694, 420]], '#0c0d34', fade(1660, 0, 1790, 0, '#4b4376', 0.6));
  body(c, front, '#332c5e', rim(front, '#8a7aa0', 6, 0.6));
  faded(c, lamp, (q) => form(q, front, '#fff4d6', fade(1700, 460, 1500, 200, '#ffcf8e', 0.7)));
  c.strokeStyle = '#1b1744';
  c.lineWidth = 12;
  c.lineJoin = 'round';
  c.beginPath();
  front.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.closePath();
  c.stroke();
}

function table(c, t, step) {
  const top = [[-200, 770], [2100, 770], [2200, 860], [-200, 860]];
  form(c, top, mixed('#2a1b42', '#6a4a5c', step), fade(1300, 0, 300, 0, mixed('#5c3644', '#d9a47c', step), 0.7));
  halo(c, SX, 800, 520, P.amber, 0.45 * (1 - step), { flat: 0.12 });
  form(c, box(-200, 858, 2500, 300), '#0d0a2c', fade(0, 856, 0, 900, mixed('#3f2540', '#8a5f60', step), 0.8));
  // the meter to which the cuff is tied
  form(c, box(700, 806, 176, 12), 'rgba(6,5,26,.6)');
  const box1 = (q) => q.roundRect(690, 716, 168, 96, 14);
  body(c, box1, mixed('#4b4a84', '#cfd3ee', step), fade(680, 830, 800, 730, '#26245a', 0.7), rim(box1, '#ffffff', 5, 0.5));
  form(c, (q) => q.roundRect(706, 730, 136, 50, 6), '#0a2c48', fade(700, 790, 800, 730, '#0f7f9f', 0.7));
  c.strokeStyle = P.c1;
  c.lineWidth = 4;
  c.beginPath();
  for (let i = 0; i <= 40; i++) {
    const x = 712 + i * 3.1;
    const beat = ((i / 40 - t * 0.55) % 1 + 1) % 1;
    c.lineTo(x, 757 - 15 * Math.exp(-(((beat - 0.5) / 0.045) ** 2)) + 9 * Math.exp(-(((beat - 0.58) / 0.04) ** 2)));
  }
  c.stroke();
}

function camera(c, t, step) {
  for (const [x, dx] of [[1176, -52], [1200, 0], [1224, 56]]) form(c, limb([[x, 740], [x + dx, 838]], [7, 5]), '#0a0a2a', fade(x + dx + 10, 0, x + dx - 4, 0, mixed('#4a3658', '#b99aa0', step), 0.6));
  const shell = (q) => q.roundRect(1106, 600, 196, 146, 18);
  body(c, shell, '#1a1a4a', fade(1310, 590, 1160, 690, mixed('#7a4c50', '#d7bcae', step), 0.75), rim(shell, mixed('#5a5290', '#dcd6ee', step), 5, 0.7));
  form(c, (q) => q.arc(1212, 676, 58, 0, 7), '#0a0b2c', rim((q) => q.arc(1212, 676, 58, 0, 7), mixed('#5a5290', '#c9c3e4', step), 9, 0.8));
  form(c, (q) => q.arc(1212, 676, 38, 0, 7), '#102a5e', fade(1250, 640, 1200, 690, mixed('#d98f4a', '#fff0cf', step), 0.85));
  form(c, (q) => q.arc(1132, 622, 7, 0, 7), P.amber);
  halo(c, 1132, 622, 34, P.amber, 0.7 + 0.3 * Math.sin(t * 5), { grain: 0 });
  const [x, y, w, h] = SCREEN;
  form(c, box(x - w / 2 - 9, y - h / 2 - 9, w + 18, h + 18), '#0b0b2e', fade(x + 130, 0, x - 60, 0, '#4a4680', 0.5));
  c.save();
  clipTo(c, box(x - w / 2, y - h / 2, w, h));
  c.translate(x, y);
  form(c, box(-130, -80, 260, 160), mixed('#5a3340', '#e9c8a0', step), fade(-130, 60, 60, -30, mixed('#241640', '#7d6590', step), 0.85));
  personF(c, -8, 268, 330, { t, look: LOOK.orange, arms: 'phone', l: 1, r: 0.3, turn: 0.1 });
  form(c, box(-60, 26, 34, 24), '#3d7fae');
  form(c, circlePts(96, -46, 7, 20), P.amber);
  c.restore();
  if (step < 1) halo(c, x, y, 150, '#ffb060', 0.22 * (1 - step), { grain: 0.2 });
}

function simon(c, t, pull, lamp, step) {
  const [x, y, h] = [330, 1440, 1180];
  personF(c, x, y, h, { t, look: LOOK.orange, back: 1, arms: 'reach', raise: 0.74 * pull, l: 0.06 + 0.1 * lamp, r: 0.35 + 0.65 * lamp, shade: 0.8, nod: 0.1 + 0.3 * pull });
  scaled(c, x, y, h / 1000, (q) => { // the cuff on his arm and its hose to the meter
    const band = [[-190, -716], [-92, -734], [-80, -628], [-184, -604]];
    body(q, smooth(band), '#3d6fa8', fade(-196, 0, -110, 0, '#1b2f6a', 0.8), fade(-70, -700, -120, -660, '#a9d0ee', 0.7), rim(open([band[3], band[2]]), '#132357', 9, 0.8, { open: true }));
  });
  c.strokeStyle = mixed('#1c1b4c', '#2b3f7c', step);
  c.lineWidth = 9;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(560, 846);
  c.bezierCurveTo(610, 880, 640, 812, 694, 790);
  c.stroke();
}

/** The sheet: on the left a flame between two marks, on the right somebody in front of a staircase */
function sheet(c, t, { dark, drawn = 0, up = 0, tick = 0, second = 0, ask = 0 }) {
  form(c, box(SX - SW / 2 - 5, SY - SH / 2 + 8, SW, SH), 'rgba(8,6,32,.5)');
  form(c, box(SX - SW / 2, SY - SH / 2, SW, SH), '#f3deab', fade(SX, SY - SH / 2 - 10, SX, SY + 20, '#fff8dc', 0.9), fade(SX + 160, SY + 130, SX + 40, SY + 10, '#d8ac78', 0.7));
  form(c, circlePts(SX, SY - SH / 2 + 8, 4, 16), P.g4);
  if (dark < 0.02) return;
  scaled(c, SX - SW / 2, SY - SH / 2, 1 / SMALL, (q) => {
    q.lineCap = 'round';
    q.lineJoin = 'round';
    const line = (points, share, width = 9, colour = INK) => {
      if (share <= 0) return;
      const last = clamp(share) * (points.length - 1);
      q.strokeStyle = colour;
      q.lineWidth = width;
      q.beginPath();
      for (let i = 0; i <= Math.floor(last); i++) q.lineTo(...points[i]);
      const k = Math.floor(last);
      if (k < points.length - 1) q.lineTo(mix(points[k][0], points[k + 1][0], last - k), mix(points[k][1], points[k + 1][1], last - k));
      q.stroke();
    };
    const steps = (a, b, n = 12) => Array.from({ length: n + 1 }, (_, i) => [mix(a[0], b[0], i / n), mix(a[1], b[1], i / n) + 2.4 * Math.sin(i * 1.9)]);
    line(steps([MARK.x + 60, 800], [MARK.x + 60, 250]), drawn);
    for (let i = 0; i < 5; i++) line(steps([MARK.x + 60, 760 - i * 120], [MARK.x + (i % 2 ? 14 : -4), 760 - i * 120], 4), drawn * 2 - i * 0.2);
    const y = mix(MARK.low, MARK.high, up);
    line(steps([MARK.x - MARK.long / 2, MARK.low], [MARK.x + 40, MARK.low], 5), drawn * 2 - 1, 8, '#a98a78');
    faded(q, s2(drawn * 2 - 0.7), (p) => {
      form(p, (r) => r.roundRect(300, y + 4, 130, 830 - y, 10), '#e9c98c', fade(440, 0, 330, 0, '#a5774c', 0.8), fade(290, 0, 330, 0, '#fff6d8', 0.9));
      p.strokeStyle = INK;
      p.lineWidth = 8;
      p.beginPath();
      p.roundRect(300, y + 4, 130, 830 - y, 10);
      p.stroke();
      flame(p, 365, y + 6, 190, { t, glow: 1.3 });
    });
    line(steps([MARK.x - MARK.long / 2, MARK.high], [MARK.x + MARK.long / 2, MARK.high], 5), s2(up * 3 - 1.6), 12, P.g3);
    line([[678, 520], [716, 566], [800, 446]], tick, 24, P.g3);
    // the other question
    const stairs = [[960, 830], [1130, 830]];
    for (let i = 0; i < 5; i++) stairs.push([1130 + i * 74, 830 - (i + 1) * 88], [1130 + (i + 1) * 74, 830 - (i + 1) * 88]);
    line(stairs, second, 10);
    faded(q, s2(second * 2 - 0.5), (p) => personS(p, 1030, 826, 430, { t, look: flatLook(INK), bow: 0.16, nod: -0.4 }));
    if (ask > 0) scaled(q, 1180, 330, ask, (p) => type(p, '?', 0, 90, { size: 330, align: 'center', color: '#b9762a' }));
  });
}
