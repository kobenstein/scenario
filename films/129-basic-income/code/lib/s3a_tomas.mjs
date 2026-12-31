// Tomas in Stockton: the mailbox, the gap in front of the better job, and the hall where his story is told (3.16 to 3.20).
import { art, blob, form, halo, lin, mix, orb, osc, P, personF, personS, plate, rgba, sh, STRIDE, type, words, xi } from '../../../../bausatz/index.mjs';
import { chances, crowd, envelope, placed, stamp, WHO } from './signs.mjs';
import { filmed, inside, longShadow, rect, settle, track } from './s4_parts.mjs';
import { bulb } from './s3b_parts.mjs';
import { INK, ridge, skyPlate } from './s3a_parts.mjs';

const VALLEY = [[0, '#3f6f96'], [0.35, '#7fa3a6'], [0.62, '#f0b56e'], [0.85, '#ffd998'], [1, '#fff0c4']];
const palm = (c, x, y, h, seed) => {
  const v = chances(seed, 20);
  form(c, (q) => { q.moveTo(x - 0.022 * h, y); q.quadraticCurveTo(x + 0.03 * h, y - 0.5 * h, x + 0.055 * h, y - h); q.lineTo(x + 0.075 * h, y - h); q.quadraticCurveTo(x + 0.06 * h, y - 0.5 * h, x + 0.022 * h, y); }, '#5b4556', sh(x + 0.09 * h, 0, x, 0, '#f0b070', 0.8));
  for (let i = 0; i < 11; i++) {
    const a = Math.PI * (1.03 + 0.094 * i) + 0.1 * v[i];
    const l = h * (0.2 + 0.05 * v[i + 9]);
    const [bx, by] = [x + 0.065 * h, y - h];
    const [ex, ey] = [bx + Math.cos(a) * l, by + Math.sin(a) * l * 0.6 + 0.1 * h];
    form(c, (q) => { q.moveTo(bx, by); q.quadraticCurveTo(bx + Math.cos(a) * l * 0.7, by + Math.sin(a) * l * 1.2, ex, ey); q.quadraticCurveTo(bx + Math.cos(a) * l * 0.55, by + Math.sin(a) * l * 0.55, bx, by + 0.02 * h); }, i % 2 ? '#35584e' : '#2c4650', sh(ex + 40, ey, bx, by, '#e8b768', 0.6));
  }
};
// ── 3.16 · the mailbox ──
const street = () => art('129c stockton', 2500, 1500, (c) => { // origin −260 / −180
  c.drawImage(skyPlate('valley sky', 2500, 1100, VALLEY, [2040, 860, 700], 331), 0, 0);
  form(c, (q) => q.arc(2080, 850, 62, 0, 7), '#fff6d6');
  ridge(c, [[-40, 900], [500, 868], [1100, 890], [1700, 850], [2540, 884]], 1000, '#a08aa0', sh(2100, 830, 1500, 930, '#ffdca0', 0.8));
  const v = chances(332, 40);
  for (let i = 0; i < 6; i++) { // the row of low houses
    const x = 60 + i * 430;
    form(c, rect(x, 850, 300, 110), ['#7a6a8e', '#8f7480', '#6f7a92'][i % 3], sh(x + 320, 0, x + 120, 0, '#ffd090', 0.8));
    form(c, [[x - 24, 852], [x + 60, 790], [x + 250, 790], [x + 326, 852]], '#4a4470', sh(x + 340, 800, x + 100, 850, '#e8a468', 0.7));
  }
  palm(c, 330, 950, 480, 333); palm(c, 1180, 950, 380, 334); palm(c, 2290, 960, 560, 335);
  // his bungalow
  form(c, rect(1300, 640, 760, 320), '#4f7f86', sh(2080, 600, 1560, 800, '#ffdc9c', 0.9), sh(1290, 970, 1480, 760, '#24406a', 0.8));
  for (let y = 668; y < 950; y += 26) { c.fillStyle = rgba('#24406a', 0.25); c.fillRect(1300, y, 760, 3); }
  form(c, [[1240, 650], [1420, 500], [1980, 500], [2130, 650]], '#5a4468', sh(2140, 520, 1500, 640, '#f0a868', 0.85));
  form(c, rect(1390, 724, 170, 140), '#f4e2bc'); form(c, rect(1400, 734, 150, 120), '#ffcf7a', orb(1490, 780, 90, P.g0, 1)); form(c, rect(1472, 734, 6, 120), '#f4e2bc');
  form(c, rect(1660, 710, 126, 250), '#f4e2bc'); form(c, rect(1672, 722, 102, 238), '#8a4f3c', sh(1790, 700, 1690, 800, '#e8a468', 0.8)); form(c, (q) => q.arc(1758, 850, 6, 0, 7), P.g0);
  form(c, rect(1600, 610, 520, 22), '#f4e2bc', sh(0, 640, 0, 612, '#a07a88', 0.8));
  for (const x of [1612, 1850, 2090]) form(c, rect(x, 630, 18, 330), '#f4e2bc', sh(x - 4, 0, x + 14, 0, '#8a7a9a', 0.8));
  form(c, rect(1590, 944, 540, 26), '#c79a7a', sh(0, 940, 0, 972, '#ffe2b0', 0.7));
  // lawn and pavement
  form(c, rect(-10, 958, 2520, 560), '#6f8a5c', sh(2300, 940, 1500, 1200, '#ffdf8e', 0.9), sh(-10, 1500, 700, 1100, '#23405a', 0.9));
  for (let i = 0; i < 260; i++) { const [x, y] = [v[i % 40] * 2500 * ((i % 7) / 7 + 0.14), 980 + 300 * v[(i * 3) % 40]]; form(c, [[x, y], [x + 5, y - 16], [x + 9, y]], i % 2 ? rgba('#ffe9a0', 0.4) : rgba('#23405a', 0.4)); }
  form(c, [[1640, 962], [1800, 962], [1500, 1500], [980, 1500]], '#c9a690', sh(1900, 950, 1300, 1300, '#ffeac0', 0.85));
}, 1);
const BOX = { x: 240, y: 440, w: 560, h: 380, d: 190 };
const LAMP = [150, 150];
/** The flap of the mailbox, screen of the way into the office */
const flapRaw = [[BOX.x + BOX.w, BOX.y + 150], [BOX.x + BOX.w + 22, BOX.y + 60], [BOX.x + BOX.w + 80, BOX.y + 6], [BOX.x + BOX.w + 140, BOX.y + 18], [BOX.x + BOX.w + 176, BOX.y + 96], [BOX.x + BOX.w + 184, BOX.y + 186], [BOX.x + BOX.w + 184, BOX.y + BOX.h - 26], [BOX.x + BOX.w, BOX.y + BOX.h]];
const boxArt = (c) => { // 1100 × 900, origin −160 / −340 of the picture
  c.translate(-80, -300);
  const { x, y, w, h } = BOX;
  form(c, rect(x + 250, y + h, 90, 700), '#8a5a48', sh(x + 360, 0, x + 280, 0, '#ffc888', 0.8));
  form(c, (q) => { q.moveTo(x, y + h); q.lineTo(x, y + 150); q.quadraticCurveTo(x + 6, y, x + 90, y); q.lineTo(x + w + 80, y + 4); q.lineTo(x + w + 10, y + 130); q.lineTo(x + w, y + h); q.closePath(); }, '#6f86c4', sh(x + w * 0.3, y - 40, x + w * 0.5, y + 130, '#e8ecff', 0.95), sh(x, y + h + 60, x + 60, y + h - 160, '#26336f', 0.85));
  c.fillStyle = rgba('#26336f', 0.5); c.fillRect(x + 4, y + h - 34, w - 4, 5);
};
export const mailboxShot = filmed(track((s) => [[s.a - 0.7, 760, 470, 1.36], [s.w('Tomas') + 0.6, 890, 500, 1.22, (u) => u], [s.w('five') - 0.1, 960, 520, 1.0, (u) => u], [s.w('five') + 0.7, 800, 540, 1.24], [s.b + 0.8, 842, 556, 1.32, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(street(), -260, -180);
  // the lamp goes out, it is still light
  form(ctx, rect(LAMP[0] - 7, LAMP[1], 14, 760), '#4a4470', sh(LAMP[0] + 12, 0, LAMP[0] - 4, 0, '#ffcf90', 0.8));
  form(ctx, [[LAMP[0] - 58, LAMP[1] + 6], [LAMP[0] - 24, LAMP[1] - 34], [LAMP[0] + 24, LAMP[1] - 34], [LAMP[0] + 58, LAMP[1] + 6]], '#4a4470');
  // the sign of his town, on the lamp post
  const named = settle(s.w('Stockton') - 0.35, s.w('Stockton') + 0.05, t);
  if (named > 0) placed(ctx, LAMP[0], 322, 1, 0.012 * Math.sin(t * 1.9), (c) => {
    c.scale(named, 1);
    form(c, rect(4, -30, 508, 76), rgba('#23305a', 0.35));
    form(c, (q) => q.roundRect(-8, -40, 512, 76, 8), '#1f5c4c', sh(-10, -60, 300, 40, '#a4d4ae', 0.45));
    type(c, 'STOCKTON, CALIFORNIA', 250, 11, { size: 35, align: 'center', color: '#fff6de', font: 'sans', weight: 700, sp: 1 });
  });
  halo(ctx, ...LAMP, 300, P.amber, 0.9);
  bulb(ctx, LAMP[0], LAMP[1] + 16, 30);
  // Tomas from behind, on his way home
  const [tx, ty] = [1165 + 26 * (t - s.a), 1010 - 10 * (t - s.a)];
  longShadow(ctx, tx, ty, 560, -1.5, 0.28, '#23305a', 0.5);
  personF(ctx, tx, ty, 560, { t, ...WHO.tomas, back: 1, ph: t * 0.55, amp: 0.55, away: 1, l: 0.25, r: 1, shade: 0.7 });
  // the mailbox in front
  const { x, y, w, h, d } = BOX;
  form(ctx, [[x + 230, 1010], [x + 330, 1010], [x - 900, 1240], [x - 1080, 1240]], rgba('#23305a', 0.45));
  stamp(ctx, 'c mailbox', 1100, 1300, boxArt, 80, 300, 1, 1.5);
  const flap = settle(s.b - 0.75, s.b - 0.1, t);
  form(ctx, flapRaw, '#2a2350', orb(x + w + 60, y + 240, 220, '#ffcf7a', 0.95 * flap + 0.05));
  const post = settle(s.w('five') - 0.35, s.w('five') + 0.05, t);
  if (post > 0) inside(ctx, flapRaw, (c) => envelope(c, x + w + 90 + 30 * (1 - post), y + 260, 190, { rot: -0.1, glow: 0.4 }));
  { // hinged below: it folds down towards us
    const low = y + h;
    form(ctx, flapRaw.map(([px, py]) => [px + 36 * flap, low - (low - py) * Math.cos(flap * 2.6) + 30 * Math.sin(flap * 2.6)]), '#8ea2dc', sh(x + w + 200, y, x + w + 20, y + 200, '#fff0d0', 0.9), sh(x + w, low, x + w + 60, low - 120, '#3a4a94', 0.7));
    if (flap < 0.3) form(ctx, (q) => q.roundRect(x + w + 82, y + 44, 34, 60, 12), '#4a5aa4');
  }
  // the little flag goes up
  const up = settle(s.w('got') - 0.1, s.w('five'), t) ;
  placed(ctx, x + 440, y + 170, 1, -1.57 * (1 - up) + 0.1 * Math.sin(16 * (t - s.w('five'))) * Math.exp(-5 * Math.max(0, t - s.w('five'))) * up, (c) => {
    form(c, rect(-9, -190, 18, 200), '#a8743c', sh(14, 0, -6, 0, P.g0, 0.8));
    form(c, (q) => q.roundRect(-9, -196, 104, 64, 6), P.g2, sh(100, -200, 20, -140, P.g0, 0.9));
    form(c, (q) => q.arc(0, 0, 14, 0, 7), '#5a3a34');
  });
  words(ctx, t, [{ w: '$500', t: s.w('five hundred') }], x + 44, y + 218, { size: 176, color: INK });
  words(ctx, t, [{ w: 'A', t: s.w('a month') }, { w: 'MONTH', t: s.w('month') }], x + 48, y + 318, { size: 92, color: INK });
}, (t, s) => [900, 520, 1200, 0.7, '#1c2a55']);
export const flapOutline = mailboxShot.on(flapRaw);

// ── 3.17 to 3.19 · the gap ──
const [EDGE, FAR, GROUND] = [760, 1390, 640];
const DOOR = { x: 1560, y: 176, w: 250, h: 464 };
const gapArt = () => art('129c gap', 3700, 1900, (c) => { // origin −700 / −400
  c.drawImage(skyPlate('gap sky', 3700, 1100, [[0, '#3f6f96'], [0.4, '#8fb0a8'], [0.7, '#f3c07c'], [1, '#fff0c4']], [560, 1010, 800], 336), 0, 0);
  c.translate(700, 400);
  form(c, (q) => q.arc(-60, 560, 74, 0, 7), '#fff6d6');
  ridge(c, [[-740, 560], [-200, 520], [500, 566], [1200, 520], [3040, 560]], 760, '#8f8aa6', sh(-300, 480, 700, 640, '#ffe0a8', 0.85));
  for (let i = 0; i < 9; i++) { const x = -500 + i * 250; form(c, rect(x, 420, 8, 220), '#5b4a6a'); form(c, rect(x - 30, 440, 68, 6), '#5b4a6a'); c.strokeStyle = rgba('#5b4a6a', 0.7); c.lineWidth = 2.5; c.beginPath(); c.moveTo(x - 24, 444); c.quadraticCurveTo(x + 100, 490, x + 226, 444); c.moveTo(x + 32, 444); c.quadraticCurveTo(x + 156, 490, x + 282, 444); c.stroke(); }
  // the office on the other side
  form(c, rect(1440, -400, 1700, 1040), '#5f74a8', sh(1400, 100, 2100, 300, '#ffe0a8', 0.9), sh(3000, 700, 2300, 200, '#1f2c66', 0.8));
  for (let i = 0; i < 8; i++) for (let k = 0; k < 2; k++) { const [x, y] = [1960 + i * 200, -40 + k * 300]; form(c, rect(x, y, 130, 200), '#24306e', sh(x - 20, y - 20, x + 110, y + 130, '#ffcf90', 0.6)); }
  form(c, rect(1530, 146, 310, 494), '#f2dfc0', sh(1520, 0, 1660, 0, '#ffffff', 0.8));
  // the ground, cut open
  for (const [x, w] of [[-740, EDGE + 740], [FAR, 1900]]) {
    form(c, rect(x, GROUND, w, 1000), '#7a4f4a', sh(x, GROUND - 40, x + 120, GROUND + 260, '#d9946a', 0.7), sh(x, 1500, x, 900, '#241a44', 0.95));
    form(c, rect(x, GROUND, w, 34), '#a5a06a', sh(0, GROUND - 6, 0, GROUND + 30, '#ffeab0', 0.9));
  }
  const v = chances(337, 120);
  for (let i = 0; i < 60; i++) { const left = i % 2; const x = left ? EDGE - 700 * v[i] : FAR + 700 * v[i]; const y = GROUND + 60 + 420 * v[i + 60]; form(c, (q) => blob(q, [[x, y], [x + 26, y - 14], [x + 60, y - 6], [x + 62, y + 16], [x + 22, y + 22]]), '#5a3a48', sh(x - 10, y - 20, x + 30, y + 10, '#c08468', 0.7)); }
  form(c, rect(EDGE, GROUND + 30, FAR - EDGE, 1000), '#33244f', sh(0, GROUND - 60, 0, GROUND + 260, '#8a5a68', 0.75), sh(0, 1500, 0, 960, '#120f30', 0.9));
  form(c, [[EDGE, GROUND + 30], [EDGE + 60, GROUND + 60], [EDGE + 44, 1640], [EDGE, 1640]], '#6b4248', sh(EDGE + 70, 0, EDGE, 0, '#2a1c44', 0.8));
  form(c, [[FAR, GROUND + 30], [FAR - 60, GROUND + 60], [FAR - 44, 1640], [FAR, 1640]], '#b06f58', sh(FAR - 60, 600, FAR, 900, '#ffc48a', 0.8), sh(0, 1300, 0, 900, '#2a1c44', 0.9));
}, 1);
const evenCloud = () => art('129c evening cloud', 640, 96, (c) => form(c, (q) => blob(q, [[10, 62], [110, 40], [220, 44], [330, 18], [450, 38], [560, 44], [632, 62], [470, 76], [250, 82], [90, 74]]), rgba('#f6c9a2', 0.62), sh(0, 96, 0, 30, '#fff0cc', 0.8), sh(0, 0, 0, 50, '#7f86a8', 0.5)), 1);
const cardArt = (c) => { // time card 300 × 430
  form(c, (q) => { q.moveTo(0, 0); q.lineTo(262, 0); q.lineTo(300, 40); q.lineTo(300, 430); q.lineTo(0, 430); q.closePath(); }, '#efdfbd', sh(-10, -10, 160, 220, '#fffbec', 0.9), sh(320, 440, 180, 260, '#a8928e', 0.6));
  type(c, 'PAID BY', 26, 74, { size: 38, color: INK, font: 'sans', weight: 700 });
  type(c, 'THE HOUR', 26, 116, { size: 38, color: INK, font: 'sans', weight: 700 });
  c.strokeStyle = rgba(INK, 0.45); c.lineWidth = 3;
  for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(24, 160 + i * 44); c.lineTo(276, 160 + i * 44); c.stroke(); }
  c.beginPath(); c.moveTo(108, 140); c.lineTo(108, 404); c.moveTo(194, 140); c.lineTo(194, 404); c.stroke();
};
const gapCam = track((s) => [[s.a - 0.8, 1660, 410, 1.95], [s.w('had a') + 0.1, 1560, 410, 1.6, (u) => u], [s.w('job') + 0.1, 1130, 430, 1.13], [s.w('But') + 0.1, 1090, 445, 1.04, (u) => u], [s.w('hour') + 0.2, 1080, 500, 1.0], [s.w('would') + 0.1, 1055, 590, 1.1, (u) => u], [s.w('two hundred') + 0.2, 1070, 612, 1.1], [s.w('first') - 0.1, 1045, 602, 1.2, (u) => u], [s.w('came') + 0.1, 1080, 470, 1.0], [s.b + 0.8, 1440, 420, 1.34]]);
export const gapShot = filmed(gapCam, (ctx, t, s) => {
  ctx.drawImage(gapArt(), -700, -400);
  // long evening clouds drift towards the office
  inside(ctx, rect(-700, -400, 2140, 760), (c) => [[-300, 250, 1], [420, 150, 1.25], [1000, 285, 0.8], [-640, 110, 1.1]].forEach(([cx, cy, k], i) => c.drawImage(evenCloud(), -700 + ((cx + 700 + (34 + 9 * i) * (t - s.a)) % 2300) - 160, cy, 640 * k, 96 * k)));
  // the door, ajar; it opens wide when he comes
  const wide = settle(s.w('went') + 0.45, s.b + 0.35, t);
  const ajar = 0.2 + 0.03 * Math.sin(t * 1.1) + 0.05 * settle(s.w('chance'), s.w('job'), t) + 0.68 * wide;
  const { x, y, w, h } = DOOR;
  form(ctx, rect(x, y, w, h), '#ffd98a', orb(x + 90, y + 220, 330, '#fff6d8', 1));
  form(ctx, [[x + 40, y + h], [x + 40 + 150 * ajar, y + h - 40], [x + w, y + h]], '#e8a860');
  ctx.save();
  ctx.globalAlpha *= 0.55;
  form(ctx, [[x, GROUND + 4], [x + w * ajar, GROUND + 4], [x + w * ajar - 200, GROUND + 34], [x - 330, GROUND + 34]], '#fff2c0');
  ctx.restore();
  halo(ctx, x + 60, y + 260, 520, P.amber, 0.5 + 0.35 * ajar);
  // a band of its light reaches over to him
  const beam = settle(s.w('chance') - 0.3, s.w('job') + 0.1, t) * (1 - 0.55 * settle(s.w('But'), s.w('hour'), t)) * (1 + 0.06 * Math.sin(t * 2.3));
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.globalAlpha *= 0.32 * Math.min(1, beam);
  const glow = ctx.createLinearGradient(x + 20, 0, 420, 0);
  glow.addColorStop(0, '#ffcf80'); glow.addColorStop(1, rgba('#ffb060', 0));
  form(ctx, [[x + 10, y + 30], [x + 10, y + h - 10], [480, y + h + 6], [480, y + 330]], glow);
  ctx.restore();
  const lead = x + w * ajar; // the free edge of the leaf, the hinge is on the right
  const rise = 22 * ajar;
  form(ctx, [[lead, y - rise], [x + w, y], [x + w, y + h], [lead, y + h + rise]], '#8a4f3c', sh(lead - 20, y, x + w - 40, y + 120, '#f2b07a', 0.9), sh(x + w + 20, y + h, x + w - 80, y + 200, '#40223e', 0.8));
  ctx.save();
  ctx.transform((x + w - lead) / w, rise / w, 0, 1, lead, y - rise);
  form(ctx, (q) => q.roundRect(24, 66, 202, 150, 6), '#efdfbd', sh(20, 60, 160, 180, '#fffbec', 0.9));
  words(ctx, t, [{ w: 'BETTER', t: s.w('better') }], 125, 134, { size: 64, align: 'center', color: INK });
  words(ctx, t, [{ w: 'JOB', t: s.w('job') }], 125, 198, { size: 64, align: 'center', color: INK });
  form(ctx, (q) => q.arc(30, 270, 11, 0, 7), P.g0);
  ctx.restore();
  // what the day would cost, on the far wall of the gap
  ctx.save();
  ctx.globalAlpha *= 1 - settle(s.w('first') - 0.1, s.w('first') + 0.35, t); // gone before the camera brings it down to the subtitles
  words(ctx, t, [{ w: 'ONE', t: s.w('the day') - 0.1 }, { w: 'DAY', t: s.w('day off') }, { w: 'OFF', t: s.w('off for') }], 1075, 726, { size: 86, align: 'center', color: P.cream });
  words(ctx, t, [{ w: '=', t: s.w('cost') }, { w: '−$200', t: s.w('two hundred') }], 1075, 828, { size: 106, align: 'center', color: P.g1 });
  ctx.restore();
  // the time card hangs above it
  const come = settle(s.w('paid') - 0.35, s.w('hour') + 0.1, t) * (1 - settle(s.w('first') - 0.1, s.w('first') + 0.4, t));
  if (come > 0) placed(ctx, 1075, -500 + 590 * come, 0.8, 0.05 * Math.sin(t * 1.7), (c) => {
    form(c, rect(-4, -900, 8, 930), '#3a2a4e');
    placed(c, 0, 30, 0.96, 0, (q) => { stamp(q, 'c time card', 310, 440, cardArt, -150, 0, 1, 1.5); for (let i = 0; i < 6; i++) { const at = s.w('hour') - 0.1 + 0.16 * i; if (t > at) for (const k of [0, 1]) form(q, rect(-34 + 86 * k, 146 + i * 44, 62 * lin(at + 0.05 * k, at + 0.05 * k + 0.12, t), 8), rgba('#4a4fa8', 0.9)); } });
  });
  // the first payment lies down as a bridge
  const [fall, flat] = [lin(s.w('first') - 0.1, s.w('came') + 0.05, t), settle(s.w('came') - 0.2, s.w('came') + 0.2, t)];
  const mid = (EDGE + FAR) / 2;
  if (fall > 0) {
    const high = mix(-560, 330, xi(fall));
    if (flat < 1) placed(ctx, mid, mix(high, GROUND - 6, flat), 1, 0.12 * (1 - fall), (c) => { c.scale(1, mix(1, 0.05, flat)); envelope(c, 0, 0, FAR - EDGE + 110, { glow: 0.6 }); });
    if (flat > 0.8) { ctx.save(); ctx.globalAlpha *= lin(0.8, 1, flat); form(ctx, rect(EDGE - 56, GROUND - 14, FAR - EDGE + 112, 22), P.g1, sh(0, GROUND - 18, 0, GROUND + 6, P.g0, 0.9), sh(0, GROUND + 12, 0, GROUND, '#8a5020', 0.8)); halo(ctx, mid, GROUND, 420, P.amber, 0.45); ctx.restore(); }
  }
  // Tomas
  const go = s.w('came') + 0.12;
  const step = lin(s.w('But') + 0.1, s.w('hour') + 0.1, t); // he comes to the edge and stops
  const px = t < go ? mix(520, 650, step) : Math.min(1650, 650 + 575 * (t - go) - 70 * (1 - Math.exp(-3 * (t - go))));
  const bounce = t > go && px > EDGE && px < FAR ? 5 * Math.abs(Math.sin(t * 9)) : 0;
  longShadow(ctx, px, GROUND + 6, 400, 0.9, 0.07, '#23305a', 0.4);
  personS(ctx, px, GROUND - (px > EDGE - 50 && px < FAR + 50 ? 12 : 0) + bounce, 410, { t, ...WHO.tomas, ph: (px - 650) / (STRIDE * 410), amp: Math.max(settle(go, go + 0.2, t), 0.7 * Math.min(1, 6 * step * (1 - step))), nod: 0.2 * settle(s.w('cost') - 0.3, s.w('cost'), t) - 0.35 * settle(s.w('cost'), s.w('two hundred'), t) * (1 - settle(s.w('first') - 0.1, s.w('first') + 0.2, t)), l: 1, r: 0.4, shade: 0.6 });
}, (t, s) => { const [x, y] = [mix(1600, 1040, settle(s.w('had a'), s.w('job'), t)), 460]; return [mix(x, 1640, settle(s.w('went'), s.b, t)), y, 1150, 0.7, '#1c2a55']; });
export const doorOutline = gapShot.on([[DOOR.x, DOOR.y], [DOOR.x + DOOR.w, DOOR.y], [DOOR.x + DOOR.w, DOOR.y + DOOR.h], [DOOR.x, DOOR.y + DOOR.h]]);

// ── 3.20 · the hall ──
export const HALL_SCREEN = [250, 120, 960];
const hallArt = () => art('129c small hall', 2300, 1400, (c) => { // origin −190 / −160
  c.drawImage(plate(2300, 1400, (x, y) => 0.1 + 0.4 * Math.exp(-((Math.hypot(x - 920, y - 560) / 900) ** 2)) + 0.3 * Math.exp(-((Math.hypot(x - 1720, y - 700) / 420) ** 2)), [[0, '#141640'], [0.4, '#3a3a86'], [0.75, '#8a6a92'], [1, '#e0a878']], { grain: 0.26, seed: 338 }), 0, 0);
  for (let i = 0; i < 24; i++) { const x = i * 96; form(c, rect(x, 0, 72, 1010), '#4a3f7e', sh(x + 80, 0, x + 30, 0, '#a98aa8', 0.6), sh(x - 10, 0, x + 26, 0, '#1a1848', 0.7)); }
  form(c, rect(-10, 1000, 2320, 420), '#8a5444', sh(1500, 980, 1200, 1200, '#ffc890', 0.8), sh(0, 1420, 300, 1150, '#251a44', 0.9));
  for (let i = -8; i < 20; i++) form(c, [[900 + (i - 4) * 150, 1002], [903 + (i - 4) * 150, 1002], [900 + (i - 4) * 260, 1420], [893 + (i - 4) * 260, 1420]], rgba('#251a44', 0.5));
}, 1);
const lecternArt = (c) => { // 700 × 800
  form(c, [[60, 150], [640, 150], [600, 790], [100, 790]], '#8a5444', sh(-20, 60, 300, 400, '#ffd09a', 0.95), sh(720, 800, 420, 420, '#2c1a44', 0.9));
  form(c, [[20, 92], [680, 92], [650, 160], [50, 160]], '#a86a4c', sh(0, 60, 300, 150, '#ffe2b4', 0.95));
  form(c, (q) => q.roundRect(96, 206, 508, 372, 10), '#2a2146', sh(80, 190, 360, 420, '#5a4a86', 0.7));
  c.strokeStyle = '#c79a4e'; c.lineWidth = 5; c.strokeRect(112, 222, 476, 340);
  c.strokeStyle = '#1b1c4a'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(400, 94); c.quadraticCurveTo(404, 20, 350, 16); c.stroke();
  form(c, (q) => q.ellipse(338, 18, 27, 15, -0.2, 0, 7), '#20245f', orb(330, 10, 24, '#aab4ee', 0.9));
};
export const lectureShot = filmed(track((s) => [[s.a - 0.8, 1080, 560, 1.18], [s.w('back') + 0.2, 1120, 560, 1.12, (u) => u], [s.b - 0.55, 960, 540, 1, (u) => u], [s.b + 0.5, 960, 540, 1]]), (ctx, t, s) => {
  ctx.drawImage(hallArt(), -190, -160);
  const on = settle(s.w('back then') - 0.3, s.w('back then') + 0.35, t);
  const [x, y, w] = HALL_SCREEN;
  const h = (w * 9) / 16;
  form(ctx, rect(x - 26, y - 26, w + 52, h + 52), '#1b1c4a', sh(x - 30, y - 30, x + 100, y + 100, '#8a8ac4', 0.7));
  form(ctx, rect(x, y, w, h), '#8f90c0', orb(x + w * 0.5, y + h * 0.5, 620, '#fff4dc', 0.35 + 0.6 * on + 0.02 * Math.sin(t * 9)));
  halo(ctx, x + w / 2, y + h / 2, 860, '#ffe0b0', 0.25 + 0.3 * on);
  // two stage lights
  for (const [lx, at, delay] of [[1330, 1500, 0], [1840, 1640, 0.22]]) {
    const a = settle(s.w('mayor') - 0.3 + delay, s.w('mayor') + 0.05 + delay, t);
    form(ctx, [[lx - 34, 20], [lx + 34, 20], [lx + 24, 84], [lx - 24, 84]], '#1b1c4a');
    form(ctx, (q) => q.ellipse(lx, 84, 24, 9, 0, 0, 7), a > 0.4 ? P.g0 : '#3a3a7a');
    ctx.save(); ctx.globalAlpha *= 0.26 * a; ctx.globalCompositeOperation = 'screen';
    form(ctx, [[lx - 22, 84], [lx + 22, 84], [at + 330, 1010], [at - 330, 1010]], sheer(ctx)); ctx.restore();
    halo(ctx, lx, 90, 130, P.amber, 0.8 * a);
  }
  form(ctx, [[1340, 1000], [1860, 1000], [1560, 1150], [900, 1150]], rgba('#1a1440', 0.5));
  stamp(ctx, 'c lectern', 710, 800, lecternArt, 1240, 330, 1, 1.5);
  words(ctx, t, [{ w: 'MICHAEL', t: s.w('Michael') }], 1590, 640, { size: 96, align: 'center', color: P.cream });
  words(ctx, t, [{ w: 'TUBBS', t: s.w('Tubbs') }], 1590, 736, { size: 96, align: 'center', color: P.cream });
  words(ctx, t, [{ w: 'MAYOR', t: s.w('mayor') }, { w: 'OF', t: s.w('mayor') + 0.12 }, { w: 'STOCKTON', t: s.w('mayor') + 0.22 }], 1590, 806, { size: 34, align: 'center', color: P.g0, font: 'sans', weight: 700, sp: 1 });
  words(ctx, t, [{ w: 'BACK', t: s.w('back then') }, { w: 'THEN', t: s.w('then') }], 1590, 852, { size: 34, align: 'center', color: P.g0, font: 'sans', weight: 700, sp: 1 });
  // the first row, close to us
  [[60, 1590, 1000, 5, 0.5], [330, 1530, 800, 21, -0.5], [800, 1575, 930, 8, 0.35], [1010, 1520, 780, 16, 0.2]].forEach(([px, foot, tall, who, turn], i) => personF(ctx, px + 8 * osc(t, 1, i * 2, 1), foot, tall, { t: t + i, ...crowd(who), back: 1, sit: 1, away: 1, turn: turn + 0.1 * Math.sin(t * 0.9 + 2 * i), l: 0.2, r: 1, shade: 0.9 }));
}, (t, s) => { const on = settle(s.w('mayor') - 0.3, s.w('back then') + 0.3, t); return [1140, 460, mix(900, 1300, on), mix(0.66, 0.52, on), '#0d0f38']; });
function sheer(ctx) { const g = ctx.createLinearGradient(0, 84, 0, 1010); g.addColorStop(0, '#ffe7b0'); g.addColorStop(1, 'rgba(255,231,176,0)'); return g; }
