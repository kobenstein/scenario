// Heather: what left her rooms, the door that stayed open, and the line she draws now (3.27 to 3.30).
import { art, blob, form, halo, limb, lin, mix, orb, P, personF, plate, rgba, sh, soft, spline, type, words, xi } from '../../../../bausatz/index.mjs';
import { hand, handAt, POSE } from '../../../../bausatz/hands.mjs';
import { chances, envelope, placed, stamp, WHO } from './signs.mjs';
import { filmed, inside, longShadow, rect, settle, track } from './s4_parts.mjs';
import { rainStreaks, skyPlate } from './s3a_parts.mjs';

// ── 3.27, 3.28 · rain, a room between two flats ──
const FLOOR = 850;
const OPENING = { x: 1540, y: 110, w: 470, h: 770 };
const roomArt = () => art('129c rainy room', 3000, 1600, (c) => { // origin −400 / −260
  c.drawImage(plate(3000, 1600, (x, y) => 0.12 + 0.6 * Math.exp(-((Math.hypot(x - 560, (y - 640) * 1.1) / 860) ** 1.7)), [[0, '#23285a'], [0.4, '#4c588e'], [0.75, '#8c98bd'], [1, '#cfd6e0']], { grain: 0.26, seed: 381 }), 0, 0);
  c.translate(400, 260);
  form(c, rect(-400, FLOOR, 3000, 760), '#59587e', sh(100, FLOOR - 40, 800, FLOOR + 380, '#b4bccf', 0.8), sh(2600, 1500, 1600, 1000, '#1d1f4e', 0.85));
  for (let i = -3; i < 18; i++) form(c, [[900 + (i - 5) * 170, FLOOR], [904 + (i - 5) * 170, FLOOR], [900 + (i - 5) * 330, 1400], [890 + (i - 5) * 330, 1400]], rgba('#1d1f4e', 0.4));
  form(c, rect(-400, FLOOR - 30, 3000, 34), '#8790b4', sh(0, FLOOR - 34, 0, FLOOR + 6, '#d9dfe8', 0.7));
  // light of the window on the floor
  form(c, [[60, FLOOR + 30], [520, FLOOR + 30], [980, 1240], [330, 1240]], rgba('#d6deea', 0.34));
}, 1);
const boxArt = (key, w, h, d) => art(`129c moving box ${key}`, w + 40, h + d + 40, (c) => {
  c.translate(20, 20 + d);
  form(c, rect(0, 0, w, h), '#9a7a68', sh(-10, -20, w * 0.7, h * 0.8, '#e2c8ac', 0.85), sh(w + 20, h + 20, w * 0.5, h * 0.4, '#43345a', 0.8));
  form(c, [[0, 0], [w * 0.12, -d], [w * 0.92, -d], [w, 0]], '#c4a68c', sh(0, -d, w * 0.6, 0, '#f0dcc0', 0.8));
  form(c, rect(w * 0.44, -0, w * 0.12, h * 0.4), rgba('#e8dcc4', 0.6));
}, 1.5);
const shoePair = (c, base, lit, k) => { for (const x of [-52, 14]) form(c, (q) => blob(q, [[x - 26, -46, 1], [x + 8, -52], [x + 24, -30], [x + 62, -20], [x + 74, -4], [x + 70, 6, 1], [x - 26, 6, 1], [x - 32, -20]].map(([a, b, o]) => [a * k, b * k, o])), base, sh((x - 30) * k, -60 * k, (x + 20) * k, -10 * k, lit, 0.8)); };
const pictureArt = (c) => { // 220 × 270: a man at a lake, seen from behind
  form(c, rect(0, 0, 220, 270), '#8a5a48', sh(-10, -10, 90, 110, '#ffd9a4', 0.9), sh(230, 280, 140, 180, '#3a2350', 0.8));
  form(c, rect(20, 20, 180, 230), '#d9c8b0');
  inside(c, rect(28, 28, 164, 214), (q) => { q.drawImage(skyPlate('lake', 170, 220, [[0, '#7f9ac8'], [0.6, '#f0cfa4'], [1, '#fff0d0']], [110, 130, 80], 382), 26, 26); form(q, rect(20, 160, 180, 90), '#5f7fa4', sh(0, 150, 0, 200, '#ffe6bc', 0.7)); personF(q, 108, 306, 200, { ...WHO.grandpa, back: 1, away: 1, l: 0.4, r: 1 }); });
};
const badgeArt = (c) => { // 150 × 330, the hook at 75 / 0
  for (const x of [-1, 1]) form(c, [[75 + x * 3, 2], [75 + x * 40, 90], [75 + x * 6, 196], [75 + x * 1, 196], [75 + x * 33, 90], [75 - x * 2, 2]], '#6a4aa8', sh(20, 0, 100, 100, '#c9b4f0', 0.7));
  form(c, (q) => q.roundRect(20, 196, 110, 130, 10), '#efe6da', sh(10, 190, 90, 270, '#ffffff', 0.9), sh(140, 340, 90, 270, '#8f8bb0', 0.6));
  form(c, (q) => q.arc(56, 244, 22, 0, 7), '#8f7a9a'); form(c, (q) => q.ellipse(56, 290, 32, 22, 0, Math.PI, 0), '#6a4aa8');
  form(c, rect(92, 226, 28, 6), '#5a5a86'); form(c, rect(92, 242, 22, 6), '#5a5a86'); form(c, rect(28, 304, 92, 8), '#5a5a86');
};
const outlineOf = (ctx, points, a) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = '#f0e6da'; ctx.lineWidth = 4.5; ctx.setLineDash([14, 11]); ctx.beginPath(); points.forEach(([x, y]) => ctx.lineTo(x, y)); ctx.closePath(); ctx.stroke(); ctx.restore(); };
/** Something leaves: from its place to the dark of the hallway. u 0..1 */
const leave = (ctx, u, [x, y], [bx, by], bow, draw) => {
  if (u >= 1) return;
  const s = 1 - lin(0.8, 1, u);
  const [px, py] = [mix(x, bx, u), mix(y, by, u) - bow * Math.sin(Math.PI * u)];
  ctx.save(); ctx.globalAlpha *= s; placed(ctx, px, py, mix(1, 0.62, u), 0, draw); ctx.restore();
};
const CLOSED = 1;
const roomCam = track((s) => [[s.a - 0.7, 640, 520, 1.34], [s.w('getting out') + 0.2, 900, 540, 1.1, (u) => u], [s.w('father') - 0.3, 1150, 520, 1.2, (u) => u], [s.w('job'), 1290, 520, 1.1, (u) => u], [s.w('If I') - 0.15, 1755, 540, 1.2], [s.b + 0.8, 1775, 556, 1.28, (u) => u]]);
const QUOTE = [['“If I', 'If I'], ['hadn’t', 'hadn'], ['have', 'have had'], null, ['had that', 'had that'], ['money,”', 'money'], null, ['“I would’ve', 'I would'], ['lost my', 'lost my'], null, ['apartment.”', 'apartment']];
const WEDGE = [[-150, 16], [-128, -34], [120, 6], [122, 18]];
export const roomShot = filmed(roomCam, (ctx, t, s) => {
  ctx.drawImage(roomArt(), -400, -260);
  // the window
  form(ctx, rect(60, 90, 480, 560), '#c9cfe0', sh(40, 70, 300, 300, '#ffffff', 0.7));
  inside(ctx, rect(84, 114, 432, 512), (c) => {
    c.drawImage(skyPlate('rain sky', 432, 512, [[0, '#5b6a9c'], [0.5, '#9aa8c6'], [1, '#dfe5ec']], [200, 400, 260], 383), 84, 114);
    const v = chances(384, 20);
    for (let i = 0; i < 7; i++) form(c, rect(70 + i * 70, 420 - 130 * v[i], 74, 400), '#6f7ba6', sh(0, 280, 0, 520, '#aab6d0', 0.6));
    c.translate(84, 114);
    rainStreaks(c, 432, 512, t, 385, 60);
  });
  form(ctx, rect(292, 100, 16, 540), '#c9cfe0'); form(ctx, rect(40, 640, 520, 26), '#dfe4ee', sh(0, 676, 0, 644, '#6f7ba6', 0.8));
  // light of the street on the far wall, the rain runs through it
  inside(ctx, [[2080, 210], [2420, 170], [2420, 640], [2080, 690]], (c) => {
    form(c, rect(2060, 150, 380, 560), rgba('#b9c6de', 0.34), sh(2060, 0, 2420, 0, '#ffe9c8', 0.3));
    c.save(); c.globalAlpha *= 0.55; c.translate(2080, 170); rainStreaks(c, 340, 520, t * 0.8, 386, 34, '#2a3166'); c.restore();
    form(c, rect(2242, 150, 18, 560), '#3a4680'); form(c, [[2060, 440], [2440, 396], [2440, 414], [2060, 458]], '#3a4680');
  });
  // boxes, half unpacked
  form(ctx, [[-60, 1010], [330, 1010], [640, 1080], [120, 1080]], rgba('#1d1f4e', 0.45));
  ctx.drawImage(boxArt('a', 330, 220, 60), -90, 740); ctx.drawImage(boxArt('b', 240, 170, 50), -40, 545);
  form(ctx, [[1060, 925], [1240, 925], [1420, 970], [1210, 970]], rgba('#1d1f4e', 0.4));
  ctx.drawImage(boxArt('c', 210, 150, 44), 1010, 740);
  // the dark hallway behind the open door
  const { x, y, w, h } = OPENING;
  form(ctx, rect(x - 40, y - 40, w + 80, h + 40), '#aeb6d2', sh(x - 60, y - 60, x + 160, y + 260, '#eef1f6', 0.8));
  form(ctx, rect(x, y, w, h), '#151740', orb(x + w * 0.5, y + h * 0.95, 420, '#4a4a86', 0.8));
  const [one, two, three] = [s.w('relationship') + 0.1, s.w('father') - 0.05, s.w('job') - 0.1].map((at) => lin(at, at + 1.05, t));
  const out = [x + w * 0.5, FLOOR + 6];
  // three things leave, one after the other
  form(ctx, (q) => q.ellipse(1330, 896, 190, 24, 0, 0, 7), '#7a6a9a', sh(1130, 880, 1330, 900, '#cfc4dc', 0.7));
  outlineOf(ctx, [[1318, 888], [1330, 842], [1366, 838], [1388, 862], [1446, 872], [1462, 888]], settle(0.1, 0.5, one));
  placed(ctx, 1236, 888, 0.86, 0, (c) => shoePair(c, '#6a4aa8', '#d9c6f4', 1));
  leave(ctx, one, [1386, 888], out, 0, (c) => { c.translate(0, -16 * Math.abs(Math.sin(one * 14))); c.rotate(0.12 * Math.sin(one * 14) * (one > 0 ? 1 : 0)); shoePair(c, '#2f3358', '#9aa2c8', 1.12); });
  form(ctx, rect(890, 250, 220, 270), rgba('#dfe4ee', 0.42 * settle(0, 0.2, two)));
  outlineOf(ctx, rect(890, 250, 220, 270), settle(0.1, 0.4, two));
  form(ctx, (q) => q.arc(1000, 240, 6, 0, 7), '#2f3358');
  leave(ctx, two, [890, 250], [x + 120, 460], 70, (c) => { c.translate(110, 0); c.rotate(two > 0 ? 0.16 * Math.sin(two * 9) : 0); c.translate(-110, 0); stamp(c, 'c father', 230, 280, pictureArt, 0, 0, 1, 2); });
  outlineOf(ctx, rect(1259, 446, 110, 130), settle(0.1, 0.5, three));
  form(ctx, (q) => q.roundRect(1298, 238, 34, 20, 6), '#c79a4e');
  leave(ctx, three, [1239, 250], [x + 150, 480], 60, (c) => { c.translate(75, 0); c.rotate(three > 0 ? 0.3 * Math.sin(three * 10) : 0.03 * Math.sin(t * 1.4)); c.translate(-75, 0); stamp(c, 'c badge', 160, 340, badgeArt, 0, 0, 1, 2); });
  // Heather, from behind
  const [hx, hy] = [690, 1090];
  longShadow(ctx, hx, hy - 20, 800, 1.1, 0.16, '#1d1f4e', 0.4);
  personF(ctx, hx, hy, 860, { t, ...WHO.heather, back: 1, away: 1, turn: 0.35 * settle(s.w('relationship'), s.w('relationship') + 0.5, t), nod: -0.3 * settle(s.w('lost her'), s.w('father') + 0.6, t), l: 1, r: 0.25, shade: 0.7 });
  // the door falls shut, the envelope slips under it
  const fall = lin(s.w('job') + 0.32, s.b - 0 > 0 ? s.w('If I') - 0.12 : 0, t);
  const shut = fall < 1 ? fall ** 2 * CLOSED : 1 - 0.03 * Math.exp(-6 * (t - s.w('If I') + 0.12)) * Math.abs(Math.cos(18 * (t - s.w('If I') + 0.12)));
  if (fall > 0) {
    const turn = mix(0.05, 0.9, shut); // how much of the opening the leaf covers, the hinge is on the right
    const left = x + w - (w - 6) * turn;
    const near = 34 * Math.sqrt(1 - turn * turn);
    const glow = settle(s.w('that money') - 0.1, s.w('money') + 0.2, t);
    form(ctx, [[left - 40, y + h + near], [x + w, y + h], [x + w - 60, y + h + 90], [left - 170, y + h + 90 + near]], rgba('#1d1f4e', 0.45));
    form(ctx, [[left, y - near], [x + w, y], [x + w, y + h - 4], [left, y + h - 4 + near]], '#5a4a86', sh(left - 30, y - 20, x + w * 0.6, y + h * 0.7, '#b9a6da', 0.8), sh(x + w + 30, y + h + 30, x + w * 0.7, y + h * 0.4, '#211b4e', 0.85));
    form(ctx, [[left - 9, y - near], [left, y - near], [left, y + h - 4 + near], [left - 9, y + h - 4 + near]], '#d9cdea');
    ctx.save();
    ctx.transform((x + w - left) / w, near / w, 0, 1, left, y - near);
    ctx.strokeStyle = rgba('#d9cdea', 0.35); ctx.lineWidth = 5; ctx.strokeRect(34, 40, w - 68, h - 100);
    form(ctx, (q) => q.arc(40, 420, 15, 0, 7), P.g1, orb(36, 414, 14, P.g0, 1));
    const lines = [[]];
    QUOTE.forEach((entry) => (entry ? lines.at(-1).push({ w: entry[0], t: s.w(entry[1]) }) : lines.push([])));
    lines.forEach((line, i) => words(ctx, t, line, w / 2 + 14, 176 + i * 92, { size: 62, align: 'center', color: '#fff6e6' }));
    ctx.save(); ctx.globalAlpha *= settle(s.w('If I') - 0.35, s.w('If I') + 0.05, t); type(ctx, 'HEATHER', w / 2 + 14, 560, { size: 38, align: 'center', color: P.g0, font: 'sans', weight: 700, sp: 4 }); ctx.restore();
    ctx.restore();
    // the wedge
    const slip = xi(lin(s.w('If I') - 0.75, s.w('If I') - 0.12, t));
    const [ex, ey] = [mix(1180, left + 20, slip), y + h + 12 + near * 0.4];
    halo(ctx, ex - 30, ey - 20, 230 + 130 * glow, P.amber, 0.55 + 0.45 * glow);
    form(ctx, WEDGE.map(([a, b]) => [ex + a, ey + b]), P.g1, sh(ex - 150, ey - 40, ex, ey + 10, P.g0, 1), sh(ex + 130, ey + 30, ex, ey, '#8a5020', 0.7));
    form(ctx, [[ex - 150, ey + 16], [ex - 128, ey - 34], [ex - 20, ey - 2]], '#f7e0a0', sh(ex - 130, ey - 40, ex - 40, ey, '#ffffff', 0.7));
  }
}, (t, s) => { const u = settle(s.w('job'), s.w('If I') + 0.3, t); return [mix(720, 960, u), mix(440, 460, u), mix(1300, 1150, u), 0.4, '#161a48']; });
export const wedgeOutline = roomShot.on((t, s) => WEDGE.map(([a, b]) => [OPENING.x + OPENING.w - (OPENING.w - 6) * 0.9 + 20 + a, OPENING.y + OPENING.h + 18 + b]));

// ── 3.29, 3.30 · the line ──
const SKIN = ['#d9a582', '#ffe0bc', '#8f5a6a'];
const ARM_LINE = [[-500, 590], [-100, 560], [400, 545], [900, 556], [1400, 590], [1900, 610], [2500, 600]];
const ARM_WIDE = [400, 415, 408, 384, 340, 312, 330];
const armTop = (x) => { const i = Math.max(0, Math.min(ARM_LINE.length - 2, ARM_LINE.findIndex(([ax], k) => k < ARM_LINE.length - 1 && x >= ax && x <= ARM_LINE[k + 1][0]))); const u = (x - ARM_LINE[i][0]) / (ARM_LINE[i + 1][0] - ARM_LINE[i][0]); return [mix(ARM_LINE[i][1], ARM_LINE[i + 1][1], u), mix(ARM_WIDE[i], ARM_WIDE[i + 1], u)]; };
const benchArt = () => art('129c practice arm', 3000, 1700, (c) => { // origin −500 / −300
  c.drawImage(plate(3000, 1700, (x, y) => 0.1 + 0.6 * Math.exp(-((Math.hypot((x - 1500) / 1.3, y - 700) / 760) ** 2)), [[0, '#1b1a4c'], [0.4, '#3a3578'], [0.75, '#6a5a9c'], [1, '#a88cb4']], { grain: 0.26, seed: 391 }), 0, 0);
  c.translate(500, 300);
  const lower = ARM_LINE.map(([x, y], i) => [x + 40, y + ARM_WIDE[i] * 0.94 + 60]);
  form(c, (q) => { blob(q, ARM_LINE.map(([x, y], i) => [x, y - ARM_WIDE[i] + 90]), { close: false }); [...lower].reverse().forEach(([x, y]) => q.lineTo(x, y)); q.closePath(); }, rgba('#0f0d38', 0.5));
  form(c, limb(ARM_LINE, ARM_WIDE), SKIN[0], sh(900, 60, 1000, 560, SKIN[1], 1), sh(900, 1090, 900, 700, SKIN[2], 0.9));
  const v = chances(392, 400);
  for (let i = 0; i < 200; i++) { const x = -300 + 2700 * v[i]; const [m, r] = armTop(x); form(c, (q) => q.ellipse(x, m + (v[i + 200] - 0.5) * 1.8 * r, 3.2, 1.6, 0, 0, 7), rgba('#8f5a6a', 0.26)); }
}, 1);
/** Four strands that wind round the arm, one under each line of the quote. Each comes in over the upper edge or from the left and runs out to the right */
const LINES = [
  { y: 372, x: 330, list: [['“I survived,”', 'I survived']] },
  { y: 512, x: 330, list: [['“I learned', 'I learned a new', 0], ['a new skill,', 'a new skill']] },
  { y: 652, x: 330, list: [['and I learned', 'and I learned'], ['that there', 'that there'], ['are really', 'are really']] },
  { y: 792, x: 330, list: [['good people', 'good people'], ['in this world.”', 'in this world']] },
];
const strand = (i) => spline(Array.from({ length: 13 }, (_, k) => [150 + k * 132, LINES[i].y + 44 + 7 * Math.sin(k * 1.35 + i * 1.7) + 0.00001 * (k - 6) ** 3]), 16);
const STRANDS = LINES.map((_, i) => strand(i));
/** When the needle runs along which strand */
const runs = (s) => [[s.a - 0.6, s.w('I learned a new') - 0.35], [s.w('I learned a new') - 0.12, s.w('and I learned') - 0.3], [s.w('and I learned') - 0.1, s.w('good people') - 0.75], [s.w('good people') - 0.5, s.w('good people') + 0.75]];
const reach = (t, s) => runs(s).map(([a, b], i) => (i ? lin(a, b, t) : mix(0, 1, lin(a, s.w('living') + 0.6, t) * 0.42 + 0.58 * lin(s.w('I survived') - 0.35, b, t))));
const along = (points, u) => { const f = Math.max(0, Math.min(1, u)) * (points.length - 1); const i = Math.min(points.length - 2, Math.floor(f)); return [mix(points[i][0], points[i + 1][0], f - i), mix(points[i][1], points[i + 1][1], f - i)]; };
export const needleAt = (t, s) => {
  const [list, shares] = [runs(s), reach(t, s)];
  let i = 0;
  while (i < 3 && t > list[i + 1][0]) i++;
  const here = along(STRANDS[i], shares[i]);
  if (i < 3 && t > list[i][1]) { const u = settle(list[i][1], list[i + 1][0], t); const next = STRANDS[i + 1][0]; return { at: [mix(here[0], next[0], u), mix(here[1], next[1], u) - 60 * Math.sin(Math.PI * u)], lift: 1 }; }
  return { at: here, lift: 0 };
};
const vine = (ctx, i, share, t, quiet = 0) => {
  if (share <= 0) return;
  const points = STRANDS[i];
  const n = Math.max(2, Math.floor(share * (points.length - 1)) + 1);
  const shown = [...points.slice(0, n), along(points, share)];
  ctx.save();
  ctx.globalAlpha *= 1 - 0.42 * quiet;
  ctx.save();
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.strokeStyle = '#3a2a6a'; ctx.lineWidth = 6;
  ctx.beginPath(); shown.forEach(([x, y]) => ctx.lineTo(x, y)); ctx.stroke();
  ctx.restore();
  const v = chances(395 + i, 60);
  for (let k = 0; k < 22; k++) {
    const at = (k + 0.6) / 22;
    const open = lin(at, at + 0.05, share);
    if (open <= 0) continue;
    const [x, y] = along(points, at);
    const dir = (k % 2 ? 1 : -1) * (0.75 + 0.3 * v[k]) + 0.04 * Math.sin(t * 1.3 + k);
    const l = (k % 5 === 2 ? 20 : 34 + 14 * v[k + 25]) * open * (1 - 0.3 * quiet);
    ctx.save(); ctx.translate(x, y); ctx.rotate(dir);
    if (k % 5 === 2) { ctx.strokeStyle = '#3a2a6a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(l * 1.2, 0); ctx.stroke(); for (let p = 0; p < 5; p++) form(ctx, (q) => q.ellipse(l * 1.4 + 8 * Math.cos(p * 1.257), 8 * Math.sin(p * 1.257), 7, 5, p * 1.257, 0, 7), '#8a5ac0'); form(ctx, (q) => q.arc(l * 1.4, 0, 4, 0, 7), P.g1); }
    else form(ctx, (q) => { q.moveTo(0, 0); q.quadraticCurveTo(l * 0.45, -l * 0.42, l, 0); q.quadraticCurveTo(l * 0.45, l * 0.42, 0, 0); }, '#4a3a80', sh(0, -l * 0.4, l * 0.5, l * 0.2, '#9a86cc', 0.7));
    ctx.restore();
  }
  ctx.restore();
};
const machineArt = (c) => { // lies along x: the point of the needle at 20 / 200, 900 × 400
  form(c, [[20, 199], [130, 194], [130, 206], [20, 201]], '#dfe4f6');
  form(c, [[96, 188], [190, 172], [190, 228], [96, 212]], '#aab4dc', sh(0, 160, 0, 208, '#ffffff', 0.9), sh(0, 236, 0, 204, '#2f3778', 0.8));
  form(c, (q) => q.roundRect(186, 158, 250, 84, 34), '#2c2f74', sh(0, 150, 0, 206, '#8f9ae0', 0.9), sh(0, 250, 0, 214, '#0f1244', 0.8));
  for (let i = 0; i < 7; i++) form(c, rect(214 + i * 30, 160, 7, 80), rgba('#0f1244', 0.5));
  form(c, [[430, 176], [520, 166], [520, 234], [430, 224]], '#aab4dc', sh(0, 160, 0, 206, '#ffffff', 0.9));
  form(c, (q) => { q.moveTo(516, 150); q.lineTo(560, 96); q.lineTo(820, 96); q.quadraticCurveTo(866, 100, 866, 150); q.lineTo(866, 270); q.quadraticCurveTo(860, 306, 800, 306); q.lineTo(560, 306); q.lineTo(516, 250); q.closePath(); q.moveTo(560, 246); q.lineTo(820, 246); q.lineTo(820, 142); q.lineTo(560, 142); q.closePath(); }, '#c79a4e', sh(500, 60, 700, 230, P.g0, 1), sh(880, 330, 700, 220, '#7a3f2c', 0.8));
  for (const x of [592, 706]) { form(c, (q) => q.roundRect(x, 150, 88, 92, 10), '#7a4a9a', sh(x, 0, x + 50, 0, '#d9b8f0', 0.8), sh(x + 96, 0, x + 50, 0, '#2c1f5a', 0.8)); for (let i = 0; i < 6; i++) form(c, rect(x + 2, 160 + i * 14, 84, 3), rgba('#2c1f5a', 0.5)); }
};
function machineHand(ctx, [x, y], size, t, lift, buzz) {
  const tip = [x, y - 0.12 * size * lift + buzz * 3 * Math.sin(t * 90)];
  const lean = -0.72;
  const how = { look: WHO.heather.look, pose: POSE.fine, yaw: 118, pitch: 2, roll: -46, l: 0.9, r: 0.3, top: 0.5, shade: 0.7 };
  const own = handAt(0, 0, size, how);
  const pinch = [(own.index[0] + own.thumb[0]) / 2, (own.index[1] + own.thumb[1]) / 2];
  const held = [tip[0] + 0.5 * size * Math.cos(lean), tip[1] + 0.5 * size * Math.sin(lean)];
  const palm = [held[0] - pinch[0], held[1] - pinch[1]];
  const options = { ...how, elbow: [palm[0] + 2.1 * size, palm[1] + 2.2 * size] };
  ctx.save(); ctx.globalAlpha *= 0.4;
  ctx.drawImage(soft('129c hand shadow', 500, 420, (c) => form(c, (q) => q.ellipse(250, 210, 190, 130, 0.5, 0, 7), '#4a1f4a'), 30), palm[0] - 0.35 * size, palm[1] - 0.15 * size + 0.1 * size * lift, 1.1 * size, 0.9 * size);
  ctx.restore();
  hand(ctx, ...palm, size, { ...options, only: 'behind' });
  const k = size / 640;
  placed(ctx, ...tip, k, lean, (c) => {
    c.strokeStyle = '#1b1a4c'; c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.moveTo(846, 60); c.bezierCurveTo(1050, 90, 1000, 420 + 20 * Math.sin(t * 2), 1500, 380); c.stroke();
    stamp(c, 'c tattoo machine', 900, 400, machineArt, -20, -200, 1, 2);
  });
  hand(ctx, ...palm, size, { ...options, only: 'before' });
}
const armCam = track((s) => {
  const near = (t0, z, dx = 60, dy = -40) => { const [x, y] = needleAt(t0, s).at; return [t0, x + dx, y + dy, z]; };
  return [near(s.a - 0.7, 3.4), near(s.w('tattoo') + 0.1, 2.5, 70, -50), near(s.w('living') + 0.2, 1.9, 60, 0), [s.w('I survived') + 0.45, 900, 545, 1.06], [s.w('good people') - 0.2, 940, 570, 1.0, (u) => u], [s.w('world') + 0.3, 985, 578, 1.03, (u) => u], [s.b + 0.75, 1090, 610, 1.1]];
});
export const armShot = filmed(armCam, (ctx, t, s) => {
  ctx.drawImage(benchArt(), -500, -300);
  const shares = reach(t, s);
  const quiet = settle(s.w('I survived') - 0.4, s.w('I survived') + 0.3, t);
  shares.forEach((share, i) => vine(ctx, i, share, t, quiet));
  LINES.forEach(({ y, x, list }) => words(ctx, t, list.map(([w, at, nth]) => ({ w, t: s.w(at, nth) })), x, y, { size: 92, color: '#231650' }));
  ctx.save(); ctx.globalAlpha *= settle(s.w('I survived') - 0.4, s.w('I survived'), t);
  type(ctx, 'HEATHER', 336, 272, { size: 40, color: '#7a3f5c', font: 'sans', weight: 700, sp: 4 });
  ctx.restore();
  const { at, lift } = needleAt(t, s);
  halo(ctx, at[0], at[1], 220, '#fff0d8', 0.35);
  machineHand(ctx, at, 520, t, lift, 1 - lift);
}, (t, s) => [900, 500, mix(950, 1250, settle(s.w('I survived') - 0.4, s.w('I survived') + 0.4, t)), 0.7, '#141040']);
/** The last bit of the vine, a small piece of it becomes the road */
export const vineEnd = armShot.on((t, s) => { const [x, y] = needleAt(t, s).at; return [[x - 90, y - 14], [x - 10, y - 14], [x - 10, y + 14], [x - 90, y + 14]]; });
