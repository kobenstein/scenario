// Monday: the platform is full, the train has no doors (3.95, 3.96), and the gate of the works rolls away (3.97, 3.98).
import { art, form, H, halo, kf, lin, mix, mixHex, P, personS, personT, plate, q4, rgba, s2, sh, stage, W, words } from '../../../../bausatz/index.mjs';
import { chances, crowd, glassDoor, placed, stamp, TONE } from './signs.mjs';
import { along, enamelSign, extra, line, onWall, rect, settle } from './s3b_parts.mjs';

// ── 3.95, 3.96 · the platform ──
const TRACK = 1.35; // metres from the camera line to the train
const CAM = (t, s) => { const u = lin(s.a - 0.8, s.b + 0.8, t); return stage({ x: mix(-1.9, -1, u), h: mix(3.8, 2.7, u), d: mix(5.3, 3.4, u), yh: mix(292, 344, u), f: 1250 }); };
export const edgeQuad = (t, s) => { const S = CAM(t, s); return [S.pt(TRACK - 0.72, 0, 44), S.pt(TRACK - 0.2, 0, 44), S.pt(TRACK - 0.2, 0, 0.4 - S.d + 1.4), S.pt(TRACK - 0.72, 0, 0.4 - S.d + 1.4)]; };
const skyArt = () => art('129d monday sky', W, H, (c) => c.drawImage(plate(W, H, (x, y) => 0.2 + 0.75 * Math.exp(-((Math.hypot((x - 1150) * 0.6, y - 330) / 420) ** 1.6)), [[0, '#2b3a86'], [0.45, '#7f84c4'], [0.8, '#e2b8a4'], [1, '#ffe2ac']], { grain: 0.22, seed: 395 }), 0, 0), 1);
const CARRIAGE = 16;
const trainArt = () => art('129d empty train', 1600, 340, (c) => { // 16 m × 3.4 m
  form(c, rect(0, 0, 1600, 340), '#4f6fb8', sh(0, -10, 0, 120, '#dfe8ff', 0.75), sh(0, 350, 0, 210, '#1f2a6c', 0.8));
  form(c, rect(0, 196, 1600, 26), '#f0c25e');
  form(c, rect(0, 316, 1600, 24), '#141a50');
  for (let i = 0; i < 8; i++) {
    const x = 34 + i * 196;
    form(c, (q) => q.roundRect(x - 9, 45, 176, 126, 18), '#2b3a86');
    c.save();
    c.beginPath();
    c.roundRect(x, 54, 158, 108, 12);
    c.clip();
    form(c, rect(x, 54, 158, 108), '#ffe6b0', sh(x, 170, x, 90, '#e9a878', 0.7)); // straight through to the morning on the other side
    form(c, rect(x, 134, 158, 40), '#a88ab0');
    line(c, [[x + 79, 40], [x + 79, 170]], '#5a6ab0', 5);
    line(c, [[x, 76], [x + 158, 76]], '#5a6ab0', 5);
    for (const dx of [26, 110]) { line(c, [[x + dx, 76], [x + dx, 92]], '#5a6ab0', 3); c.strokeStyle = '#5a6ab0'; c.lineWidth = 4; c.beginPath(); c.arc(x + dx, 100, 8, 0, 7); c.stroke(); }
    c.restore();
  }
  form(c, rect(1590, 0, 10, 340), '#141a50');
}, 1.5);
const trainAt = (t, s) => mix(74, 0, 1 - (1 - lin(s.w('But show') - 0.75, s.w('for what') + 0.5, t)) ** 2.6);
const WINDOW_NO = 1;
export const trainWindow = (t, s) => { const S = CAM(t, s); const z = -2.4 + trainAt(t, s) + 0.34 + WINDOW_NO * 1.96; const [z0, z1] = [z, z + 1.58]; return [S.pt(TRACK, 2.86, z1), S.pt(TRACK, 2.86, z0), S.pt(TRACK, 1.78, z0), S.pt(TRACK, 1.78, z1)]; };
export function mondayShot(ctx, t, s) {
  const S = CAM(t, s);
  ctx.drawImage(skyArt(), 0, 0);
  const near = 0.4 - S.d;
  const q = (list) => list.map((p) => S.pt(...p));
  // the town on the other side
  const v = chances(395, 60);
  for (let i = 0; i < 16; i++) { const x = 860 + i * 74; const h = 40 + 90 * v[i]; form(ctx, rect(x, S.yh + 34 - h, 70, h + 40), '#6a6cb0', sh(x + 80, 0, x, 0, '#f0c0a0', 0.6)); }
  form(ctx, q([[TRACK - 0.2, -1.1, 60], [60, -1.1, 60], [60, -1.1, near], [TRACK - 0.2, -1.1, near]]), '#5a5494', sh(1900, 420, 1300, 900, '#e2b09c', 0.5));
  for (let i = 0; i < 30; i++) { const z = near + 0.4 + i * 0.9; const a = S.pt(TRACK + 0.35, -1.05, z); const b = S.pt(TRACK + 2.3, -1.05, z); line(ctx, [a, b], '#3a3470', Math.max(2, 0.18 * S.k(z))); }
  for (const x of [TRACK + 0.6, TRACK + 2.05]) line(ctx, q([[x, -1, 60], [x, -1, near]]), '#d9dcf4', 5);
  // the platform with its yellow line
  form(ctx, q([[-16, 0, 60], [TRACK - 0.2, 0, 60], [TRACK - 0.2, 0, near], [-16, 0, near]]), '#8a80b8', sh(1100, 380, 500, 980, '#ffdcae', 0.75), sh(-200, 0, 700, 0, '#33307a', 0.7));
  for (let z = Math.ceil(near) + 1; z < 26; z += 1.5) line(ctx, q([[-16, 0, z], [TRACK - 0.75, 0, z]]), rgba('#4a4488', 0.4), 2.5);
  form(ctx, q([[TRACK - 0.2, 0, 60], [TRACK - 0.2, -1.1, 60], [TRACK - 0.2, -1.1, near], [TRACK - 0.2, 0, near]]), '#3a3478');
  form(ctx, edgeQuad(t, s), '#2c7f8c', sh(1000, 330, 1200, 900, '#a6f0e6', 0.7));
  // the roof on its posts
  form(ctx, q([[-16, 4.4, 60], [-0.9, 4.4, 60], [-0.9, 4.4, near + 1.2], [-16, 4.4, near + 1.2]]), '#33307a', sh(0, 0, 900, 200, '#6a64ac', 0.5));
  // the train, long and without a single door
  const at = trainAt(t, s);
  if (at < 60) {
    for (let i = 3; i >= 0; i--) { const z = -2.4 + at + i * CARRIAGE - CARRIAGE * (i === 0 ? 0 : 0); onWall(ctx, S, trainArt(), [TRACK, z - (i === 0 ? 0 : 0)], [TRACK, z + CARRIAGE - 0.12], -0.35, 3.3, { step: 2 }); }
    const nose = q([[TRACK, -0.35, -2.4 + at], [TRACK + 2.9, -0.35, -2.4 + at], [TRACK + 2.9, 3.0, -2.4 + at], [TRACK + 1.4, 3.35, -2.4 + at], [TRACK, 3.3, -2.4 + at]]);
    form(ctx, nose, '#33489a', sh(nose[1][0], 0, nose[0][0], 0, '#dfe8ff', 0.6));
    form(ctx, q([[TRACK + 0.4, 1.7, -2.41 + at], [TRACK + 2.5, 1.7, -2.41 + at], [TRACK + 2.3, 2.8, -2.41 + at], [TRACK + 0.6, 2.8, -2.41 + at]]), '#ffe6b0', sh(0, S.Y(1.7, -2.4 + at), 0, S.Y(2.4, -2.4 + at), '#e9a878', 0.7));
    for (const x of [0.45, 2.45]) { const [lx, ly] = S.pt(TRACK + x, 0.7, -2.42 + at); const k = S.k(-2.4 + at); halo(ctx, lx, ly, 0.9 * k, '#ffe6a4', 0.8 * (1 - lin(20, 4, at) * 0.5)); form(ctx, (g) => g.arc(lx, ly, 0.13 * k, 0, 7), P.g0); }
  }
  // nearly everybody is there. Where somebody is missing, there is only an outline
  const people = [];
  for (let r = 0; r < 13; r++) for (let c = 0; c < 4; c++) people.push({ comes: c === 3 && r < 3 ? r : c === 2 && r === 2 ? 1.5 : null, x: TRACK - 1.2 - c * 0.98 - 0.3 * v[(r * 4 + c) % 60], z: -1.2 + r * 1.5 + 0.5 * v[(r * 7 + c * 3) % 60], n: r * 5 + c * 3, gone: (r === 1 && c === 1) || (r === 3 && c === 0) || (r === 6 && c === 2) });
  people.sort((a, b) => b.z - a.z);
  for (const { x: place, z, n, gone, comes } of people) {
    if (z + S.d < 1.3) continue;
    // some are only just arriving
    const u = comes === null ? 1 : lin(s.a - 0.6 + 0.3 * comes, s.a + 2.1 + 0.3 * comes, t);
    const left = 2.7 * (1 - u) ** 1.15;
    const x = place - left;
    const [px, py] = S.pt(x, 0, z);
    const h = (1.62 + 0.14 * v[n % 60]) * S.k(z);
    if (px < -h * 0.3) continue;
    if (gone) { ctx.save(); ctx.setLineDash([0.05 * h, 0.035 * h]); ctx.strokeStyle = rgba(P.cream, 0.8); ctx.lineWidth = Math.max(2, 0.009 * h); ctx.beginPath(); ctx.ellipse(px, py, 0.2 * h, 0.06 * h, 0, 0, 7); ctx.stroke(); ctx.restore(); continue; }
    form(ctx, (g) => g.ellipse(px - 0.16 * h, py + 0.01 * h, 0.26 * h, 0.035 * h, 0, 0, 7), rgba('#2a2668', 0.45));
    if (comes !== null) { personS(ctx, px, py, h, { t: t + n, ...crowd(n), ph: -left / (0.6 * 1.7), amp: 1 - lin(0.86, 1, u), turn: 0.85, nod: -0.1, l: 0.2, r: 1 }); continue; }
    if (h < 640) { extra(ctx, `platform ${n % 24} ${n % 3 === 0}`, px, py, h, 0.02 * Math.sin(t * 1.1 + n), (c) => personS(c, 0, 0, 1000, { t: n, ...crowd(n), turn: 0.85, nod: -0.1, arms: n % 3 === 0 ? 'open' : 'down', act: 0.1, l: 0.2, r: 1 })); continue; }
    const look = lin(s.w('But show') - 0.6 + 0.02 * n, s.w('But show') + 0.2 + 0.02 * n, t);
    personS(ctx, px, py, h, { t: t + n, ...crowd(n), turn: mix(0.7, 1, look) - 0.16 * Math.max(0, Math.sin(t * 0.7 + n)) * (1 - look), nod: 0.1 * Math.sin(t * 1.3 + n) - 0.1, arms: n % 3 === 0 ? 'open' : 'down', act: 0.1, lean: 0.12 * Math.sin(t * 1.1 + n), l: 0.2, r: 1 });
  }
  for (let i = 3; i >= 0; i--) { const z = 0.4 + i * 6; const [px, py] = S.pt(-4.6, 0, z); const k = S.k(z); form(ctx, rect(px - 0.09 * k, S.Y(4.4, z), 0.18 * k, py - S.Y(4.4, z)), '#4a4690', sh(px + 0.12 * k, 0, px - 0.04 * k, 0, '#ffdcae', 0.7)); }
  // the board says which day it is
  const on = settle(s.w('Monday') - 0.4, s.w('Monday') + 0.05, t);
  const [bx, by] = [560, mix(-150, 176, on)];
  for (const dx of [-190, 190]) line(ctx, [[bx + dx, -20], [bx + dx, by - 50]], '#1b1f5c', 9);
  enamelSign(ctx, bx, by, 560, 158, '', { base: '#1f2a74', lit: '#6f86d8', rot: 0.008 * Math.sin(t * 1.7) });
  words(ctx, t, [{ w: 'MONDAY', t: s.w('Monday') - 0.05 }], bx, by + 40, { size: 116, align: 'center' });
}
/** 3.94 → 3.95: the front of the sofa grows as long as the platform and is its edge */
export const sofaToPlatform = (from, onEdge) => along({ dir: [0, 1], lead: 0.2, dur: 1, flags: [], carry(ctx, u, share, t, s) {
  const [a, b] = [from(t, s).map((p) => [...p]), onEdge(t)];
  const grown = s2(lin(0, 0.22, u)); // out of its lower edge, it never fades in over people
  a[0][1] = mix(a[3][1], a[0][1], grown);
  a[1][1] = mix(a[2][1], a[1][1], grown);
  const quad = a.map(([x, y], i) => [mix(x, b[i][0], share), mix(y, b[i][1], share)]);
  ctx.save();
  ctx.globalAlpha *= (1 - lin(0.62, 0.95, u));
  form(ctx, quad, '#2c7f8c', sh(mix(0, 1000, share), quad[0][1], mix(0, 1200, share), quad[2][1], '#a6f0e6', 0.7));
  ctx.restore();
} });

// ── 3.97, 3.98 · who walks away from whom ──
const DOOR = { x: 960, y: 900, h: 840 };
const gateAt = (t, s) => { // where the gate and the man are, in px of the picture
  const goes = s.w('the work might') - 0.15;
  const end = s.e('3.98') - 0.3;
  const roll = kf(t, [[s.a - 0.8, 0], [goes, 0], [end, 2300, q4]]);
  const walked = kf(t, [[s.a - 0.8, 0], [s.w('I’d only') - 0.1, 520], [s.w('I’d only') + 0.35, 560, s2]]);
  const gateWorld = 1180 + roll;
  const manWorld = 820 - walked;
  const cam = mix(manWorld - 560, gateWorld - DOOR.x, s2(lin(goes + 0.1, end, t)));
  return { gate: gateWorld - cam, man: manWorld - cam, cam, roll, walked };
};
const worksArt = () => art('129d works sky', W, H, (c) => {
  c.drawImage(plate(W, H, (x, y) => 0.14 + 0.72 * Math.exp(-(((y - 700) / 380) ** 2)) * (0.6 + 0.4 * Math.exp(-(((x - 500) / 800) ** 2))), [[0, '#1b2064'], [0.4, '#4f4f9c'], [0.75, '#c48a92'], [1, '#f6cb92']], { grain: 0.24, seed: 397 }), 0, 0);
}, 1);
const farArt = () => art('129d works far', 1400, 420, (c) => { // hills and pylons that repeat
  const y = (x) => 300 + 34 * Math.sin((x / 1400) * Math.PI * 2) + 14 * Math.sin((x / 1400) * Math.PI * 6);
  form(c, [...Array.from({ length: 71 }, (_, i) => [i * 20, y(i * 20)]), [1400, 420], [0, 420]], '#4a4690', sh(0, 260, 0, 420, '#a8849c', 0.6));
  for (const x of [220, 920]) { const b = y(x) + 6; line(c, [[x - 30, b], [x, b - 200], [x + 30, b]], '#3a3880', 6); for (const [w, h] of [[70, 170], [54, 140]]) line(c, [[x - w, b - h], [x + w, b - h]], '#3a3880', 5); }
  for (const [x, k] of [[520, 1], [610, 0.7], [1190, 1.1]]) form(c, (q) => { for (const [dx, dy, r] of [[0, -40, 34], [26, -26, 26], [-26, -26, 28]]) { q.moveTo(x + dx * k + r * k, y(x) + dy * k); q.arc(x + dx * k, y(x) + dy * k, r * k, 0, 7); } }, '#3a3880', sh(0, 220, 0, 310, '#a8849c', 0.5));
}, 1);
/** The works on wheels: wall, chimney and the big door. x = middle of the door */
const wallArt = (c) => { // 1700 wide, the door is open between 450 and 1250; origin: its left edge, y 0 = 170 above the door
  form(c, [[0, 1010], [0, 330], [225, 200], [225, 330], [450, 200], [450, 1010]], '#5a4a8c', sh(-40, 300, 300, 500, '#f0b48c', 0.75), sh(0, 1050, 0, 700, '#26276a', 0.7));
  form(c, [[1250, 1010], [1250, 200], [1475, 330], [1475, 200], [1700, 330], [1700, 1010]], '#5a4a8c', sh(1200, 0, 1400, 0, '#c98f9c', 0.4), sh(0, 1050, 0, 700, '#26276a', 0.7));
  form(c, rect(430, 96, 840, 80), '#3a3880', sh(430, 80, 700, 170, '#e2a890', 0.6));
  c.fillStyle = rgba('#2c2a6c', 0.4);
  for (let y = 350, n = 0; y < 990; y += 28, n++) for (let x = 6 + (n % 2) * 32; x < 1690; x += 64) if ((x < 380 || x > 1256) && (x * 7 + y) % 5 > 1) c.fillRect(x, y, 58, 3.5);
  for (const x of [90, 260, 1340, 1520]) form(c, rect(x, 480, 104, 190), '#ffd890', sh(x, 460, x + 80, 640, '#fffbe6', 0.6), sh(x, 700, x, 580, '#e2905c', 0.6));
};
export function awayShot(ctx, t, s) {
  const { gate, man, cam, roll, walked } = gateAt(t, s);
  const night = settle(s.w('walk away from them') - 0.1, s.e('3.98') - 0.25, t);
  ctx.drawImage(worksArt(), 0, 0);
  const shift = (((cam * 0.25) % 1400) + 1400) % 1400;
  for (let i = 0; i < 3; i++) ctx.drawImage(farArt(), i * 1400 - shift, 470);
  form(ctx, rect(0, 850, W, 240), '#5a5096', sh(500, 850, 500, 1010, '#f0b890', 0.55), sh(0, 1120, 0, 930, '#22246a', 0.8));
  for (const y of [962, 990]) form(ctx, rect(0, y, W, 9), '#c9cdf0', sh(0, y + 12, 0, y, '#5a5aa0', 0.7)); // rails
  const tie = (((cam * 1) % 120) + 120) % 120;
  for (let i = -1; i < 18; i++) form(ctx, [[i * 120 - tie, 956], [i * 120 - tie + 44, 956], [i * 120 - tie + 38, 1008], [i * 120 - tie - 10, 1008]], rgba('#2c2a6c', 0.65));
  const stone = chances(397, 40);
  for (let i = 0; i < 20; i++) { const x = ((((stone[i] * 2200 - cam * 1.12) % 2200) + 2200) % 2200) - 100; form(ctx, (q) => q.ellipse(x, 1036 + 36 * stone[i + 20], 14 + 16 * stone[i + 20], 6, 0, 0, 7), '#3a3880', sh(0, 1020, 0, 1070, '#c99aa0', 0.5)); }
  if (gate > -900 && gate < W + 900) {
    const shake = roll > 0 && roll < 2290 ? 2.5 * Math.sin(t * 34) * Math.min(1, roll / 200) * (1 - lin(1700, 2250, roll)) : 0;
    halo(ctx, gate, 520, 900, '#ffc880', 0.4 * (1 - 0.7 * night));
    for (let i = 0; i < 5; i++) { const age = (t * 0.35 + i / 5) % 1; form(ctx, (q) => q.arc(gate - 690 - 60 * age - 0.12 * Math.min(700, roll) * age, -20 + 50 - 150 * age, 22 + 46 * age, 0, 7), rgba('#e9c4c0', 0.35 * Math.sin(Math.PI * age))); }
    form(ctx, rect(gate - 730, 40, 84, 420), '#6a4a80', sh(gate - 740, 0, gate - 670, 0, '#f0b48c', 0.8));
    placed(ctx, gate, 0, 1, 0, (c) => stamp(c, 'works wall', 1700, 1010, wallArt, -850, -110 + shake * 0.4, 1, 1));
    glassDoor(ctx, gate, DOOR.y, DOOR.h, { den: 1, lamp: 'no', lampA: night, reader: true, through: (c) => {
      // machines, still warm; then the light goes
      form(c, rect(0, 0, 800, 840), mixHex('#e2a05c', '#101a52', Math.round(night * 20) / 20), sh(400, 0, 400, 700, '#ffe0a0', 0.8 * (1 - night)));
      const dark = mixHex('#6a3f5c', '#0b1244', Math.round(night * 20) / 20);
      form(c, rect(26, 660, 748, 180), dark);
      for (const [x, w, h] of [[80, 170, 250], [320, 150, 330], [560, 180, 230]]) form(c, rect(x, 680 - h, w, h), dark);
      for (const [x, y, r] of [[165, 430, 70], [395, 350, 58], [650, 450, 78]]) placed(c, x, y, 1, t * 1.2 * (x > 300 ? 1 : -1), (g) => { for (let i = 0; i < 8; i++) { g.rotate(Math.PI / 4); g.fillStyle = dark; g.fillRect(-9, -r - 12, 18, 26); } form(g, (k) => k.arc(0, 0, r, 0, 7), dark); });
      for (const x of [220, 580]) { line(c, [[x, 0], [x, 100]], dark, 5); if (night < 1) halo(c, x, 120, 170, '#fff0b8', 0.7 * (1 - night)); }
    } });
    // the wagon it all stands on
    form(ctx, rect(gate - 870, 900, 1740, 34), '#2c2a6c', sh(gate - 880, 890, gate, 930, '#e2a890', 0.6));
    for (let i = 0; i < 7; i++) { const x = gate - 780 + i * 260; placed(ctx, x, 948, 1, roll / 40, (c) => { form(c, (q) => q.arc(0, 0, 40, 0, 7), '#141a50', sh(-40, -40, 10, 10, '#8f98d8', 0.7)); for (let k = 0; k < 3; k++) { c.rotate(Math.PI / 3); line(c, [[-28, 0], [28, 0]], TONE.brass[0], 7); } form(c, (q) => q.arc(0, 0, 11, 0, 7), TONE.brass[1]); }); }
  }
  // he: first he goes, then he stands and looks after it
  if (man > -400) {
    const feet = 1030;
    const h = 560;
    const stop = s.w('I’d only') + 0.35;
    const turn = lin(stop - 0.05, stop + 0.75, t);
    form(ctx, (q) => q.ellipse(man - 60, feet + 2, 150, 15, 0, 0, 7), rgba('#1b1c5c', 0.5));
    const who = crowd(20);
    if (t < stop) personS(ctx, man, feet, h, { t, ...who, flip: true, ph: (walked - 560) / (0.6 * h), amp: 1 - lin(stop - 0.4, stop, t), nod: -0.2, l: 1, r: 0.4 });
    else if (turn < 0.5) personT(ctx, man, feet, h, { t, ...who, u: s2(turn * 2), side: -1, l: 0.8, r: 0.6 });
    else personT(ctx, man, feet, h, { t, ...who, u: 1 - s2(turn * 2 - 1), side: 1, l: 0.5, r: 1 });
  }
}
/** The night-blue door is the first thing of 4.01: that picture opens out of it */
export const doorOpens = { k: 'fn', lead: 0.25, dur: 0.9, fn(ctx, u, before, after) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const v = q4(u);
  before(ctx);
  ctx.save();
  ctx.globalAlpha *= lin(0, 0.22, u);
  ctx.beginPath();
  ctx.rect(mix(560, 0, v), mix(60, 0, v), mix(800, W, v), mix(840, H, v));
  ctx.clip();
  after(ctx);
  ctx.restore();
  return undefined;
} };
