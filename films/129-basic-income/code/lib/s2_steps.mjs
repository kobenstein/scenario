// What the plan costs you and others: the cash register (2.27, 2.28), and the receipt that becomes a staircase, with a couple one step lower (2.29 to 2.32).
import { bk, blob, form, glide, H, halo, lin, memo, mix, P, personF, personS, plate, q4, rgba, ring, s2, sh, STRIDE, type, W, words, xo } from '../../../../bausatz/index.mjs';
import { chances, crowd, dusk, placed, stamp } from './signs.mjs';
import { DAY, edges, INK, rect, rollText } from './s2_parts.mjs';

// ── 2.27, 2.28 · the register, seen from low in front of it ──
const TILL = { x: 1330, top: 336 };
const shopArt = (c) => { // 2000 × 1140: a wall with shelves, out of the light
  form(c, rect(0, 0, 2000, 1140), '#6678b8', sh(-100, 200, 900, 700, DAY.peach, 0.8), sh(2060, 0, 1300, 500, '#33306c', 0.8));
  for (let row = 0; row < 3; row++) {
    const y = 210 + row * 250;
    const random = chances(row + 5, 60);
    for (let i = 0; i < 17; i++) { const [w, h] = [58 + 46 * random[i], 80 + 90 * random[i + 20]]; const x = 20 + i * 118; form(c, (q) => q.roundRect(x, y - h, w, h, 10), ['#8a5a72', '#e8a86a', '#8fa3d8', '#7fb0a4', '#c98a7a'][(i * 3 + row) % 5], sh(x - 10, 0, x + w * 0.6, 0, DAY.white, 0.7), sh(x + w + 6, 0, x + w * 0.5, 0, '#33306c', 0.6)); }
    form(c, rect(0, y, 2000, 22), '#8a5a72', sh(0, y - 6, 0, y + 14, '#ffd9ae', 0.8));
  }
};
const tillArt = (c) => { // 1100 × 860, middle at 550
  const brass = ['#d79f38', '#fff0b8', '#7a4632'];
  form(c, (q) => blob(q, [[70, 860, 1], [40, 620, 1], [130, 560], [170, 420], [210, 200], [250, 130, 1], [850, 130, 1], [890, 200], [930, 420], [970, 560], [1060, 620, 1], [1030, 860, 1]]), brass[0], sh(0, 300, 460, 420, brass[1], 0.95), sh(1100, 700, 640, 500, brass[2], 0.9));
  form(c, rect(220, 90, 660, 60), brass[0], sh(0, 80, 0, 140, brass[1], 0.95));
  for (const y of [172, 560]) form(c, rect(230, y, 640, 9), rgba(brass[2], 0.6));
  c.strokeStyle = rgba(brass[2], 0.55); c.lineWidth = 6; // ornament
  for (const side of [-1, 1]) { c.beginPath(); for (let i = 0; i < 44; i++) { const a = i * 0.3; c.lineTo(550 + side * (290 + Math.cos(a) * (58 - i * 1.2)), 270 + Math.sin(a) * (58 - i * 1.2)); } c.stroke(); }
  form(c, rect(330, 206, 440, 128), '#33306c', sh(330, 190, 420, 330, '#6d7cc0', 0.6));
  form(c, rect(120, 640, 860, 180), brass[0], sh(100, 640, 480, 760, brass[1], 0.9), sh(1000, 830, 660, 720, brass[2], 0.85));
  c.strokeRect(140, 656, 820, 148);
  form(c, (q) => q.roundRect(480, 700, 140, 40, 18), brass[2], sh(470, 690, 560, 730, brass[1], 0.8));
};
/** A strip of paper that comes up out of a slot, bends over at its upper end. text(c, w) prints on it, its first line 0 lies at the upper end */
function strip(ctx, x, foot, w, long, seed, t, print) {
  if (long < 4) return;
  const sway = (v) => 16 * Math.sin(v * 2.4 + t * 1.3 + seed) * v + 30 * v * v;
  const rows = 26;
  const side = (dir) => Array.from({ length: rows + 1 }, (_, i) => { const v = i / rows; return [x + (dir * w) / 2 + sway(v) * (long / 700), foot - long * v]; });
  form(ctx, [...side(-1).map(([a, b]) => [a + 26, b + 16]), ...side(1).map(([a, b]) => [a + 40, b + 16]).reverse()], rgba('#33285c', 0.36));
  const outline = [...side(-1), ...side(1).reverse()];
  form(ctx, outline, '#f3e7cd', sh(x - w * 0.7, 0, x, 0, '#ffffff', 0.8), sh(x + w * 0.72, 0, x + w * 0.12, 0, '#a592b8', 0.7), sh(0, foot + 30, 0, foot - 160, '#8a7aa8', 0.6));
  ctx.save();
  ctx.beginPath(); outline.forEach(([a, b], i) => (i ? ctx.lineTo(a, b) : ctx.moveTo(a, b))); ctx.clip();
  ctx.translate(x + sway(0.7) * (long / 700), foot - long);
  print(ctx, w);
  ctx.restore();
  // the end rolls over towards us
  const [ax, ay] = side(-1).at(-1);
  form(ctx, (q) => blob(q, [[ax - 3, ay + 4, 1], [ax, ay - 20], [ax + w / 2, ay - 24], [ax + w, ay - 20], [ax + w + 3, ay + 4, 1], [ax + w / 2, ay + 12]]), '#fffaf0', sh(0, ay + 12, 0, ay - 14, '#a592b8', 0.7));
}
const smallPrint = (c, w, from, count) => { c.fillStyle = rgba(INK, 0.28); for (let i = 0; i < count; i++) { c.fillRect(-w / 2 + 40, from + i * 40, w * (0.36 + 0.1 * ((i * 3) % 3)), 9); c.fillRect(w / 2 - 110, from + i * 40, 70, 9); } };
/** What everybody buys: seven things, foot at 0, 0. Width of each for the distances on the belt */
const GOODS = [
  (c) => { form(c, [[-62, 0], [62, 0], [62, -190], [30, -246], [-30, -246], [-62, -190]], '#eef1fb', sh(-90, -200, 20, -90, '#ffffff', 0.9), sh(90, 0, 10, -80, '#6d7fc4', 0.8)); form(c, rect(-62, -120, 124, 62), '#5f86c8'); form(c, rect(-34, -268, 68, 26), '#c3cdea'); }, // milk
  (c) => { form(c, (q) => blob(q, [[-150, 0, 1], [-160, -60], [-120, -112], [0, -124], [120, -112], [160, -60], [150, 0, 1]]), '#c07a3c', sh(-120, -140, 10, -20, '#ffdf9c', 0.95), sh(170, 10, 60, -60, '#6a3440', 0.7)); for (const x of [-80, -10, 60]) form(c, [[x, -104], [x + 16, -108], [x + 44, -58], [x + 30, -56]], '#ffe3b0'); }, // bread
  (c) => { c.scale(0.86, 0.86); form(c, rect(-10, -160, 20, 150), '#c98a5c', sh(-14, 0, 8, 0, '#ffe8c0', 0.9)); form(c, (q) => q.ellipse(0, -10, 74, 16, 0, 0, 7), '#8a5a4c'); form(c, [[-60, -270], [60, -270], [106, -140], [-106, -140]], '#8fb8b0', sh(-120, -260, 30, -170, '#f0fff0', 0.9), sh(120, -130, 20, -200, '#33448c', 0.7)); }, // lamp
  (c) => { form(c, rect(-130, -96, 260, 96), '#b9788a', sh(-150, -100, 40, -20, '#ffd9c4', 0.9), sh(150, 10, 40, -40, '#4b2a5a', 0.7)); form(c, rect(-138, -124, 276, 36), '#d0909c', sh(-150, -130, 60, -100, '#fff1da', 0.9)); }, // a box of shoes
  (c) => { for (const [x, h, tone] of [[-52, 176, '#7fb0a4'], [6, 206, '#c98a7a'], [62, 162, '#8fa3d8']]) { form(c, (q) => q.roundRect(x - 26, -h, 52, h, 10), tone, sh(x - 36, 0, x + 12, 0, DAY.white, 0.85), sh(x + 34, 0, x + 4, 0, '#33285c', 0.6)); form(c, rect(x - 14, -h - 24, 28, 26), '#f3e7cd'); } }, // bottles
  (c) => { form(c, (q) => q.arc(0, -86, 86, 0, 7), '#d79f38', sh(-90, -170, 20, -60, '#fff0b8', 0.95), sh(80, 0, 10, -70, '#7a4632', 0.8)); c.strokeStyle = rgba('#7a4632', 0.55); c.lineWidth = 6; for (const r of [0.35, 1]) { c.beginPath(); c.ellipse(0, -86, 86 * r, 84, 0, 0, 7); c.stroke(); } c.beginPath(); c.moveTo(-86, -86); c.lineTo(86, -86); c.stroke(); }, // ball
];
const BELT = { y: 988, speed: 235, apart: 390 };
/** The belt in front of the register: everybody's shopping goes by, and on each thing the same tax pops up as soon as it passes `gate` */
function belt(ctx, t, from, gate) {
  const run = (t - from) * BELT.speed;
  form(ctx, rect(-80, BELT.y - 8, W + 160, 130), '#26275c', sh(0, BELT.y - 12, 0, BELT.y + 14, '#a7b6dc', 0.9));
  for (let i = 0; i < 24; i++) { const x = ((i * 90 + run) % 2160) - 90; form(ctx, [[x, BELT.y + 6], [x + 10, BELT.y + 6], [x - 6, BELT.y + 80], [x - 18, BELT.y + 80]], rgba('#6d7cc0', 0.5)); }
  const first = Math.floor((run - 2200) / BELT.apart);
  for (let i = first; i < first + 7; i++) {
    const x = run - i * BELT.apart - 140;
    const k = ((i % GOODS.length) + GOODS.length) % GOODS.length;
    if (x < -260 || x > W + 260) continue;
    form(ctx, (q) => q.ellipse(x + 40, BELT.y + 4, 150, 13, 0, 0, 7), rgba('#120f38', 0.55));
    stamp(ctx, `129 good ${k}`, 400, 320, (c) => { c.translate(200, 310); GOODS[k](c); }, x - 200, BELT.y - 310, 1);
    const up = t < gate ? 0 : bk(lin(0, 0.32, Math.min((x - 420) / BELT.speed, t - gate)), 1.4);
    if (up <= 0.02) continue;
    form(ctx, [[x + 30, BELT.y - 90], [x + 34, BELT.y - 90], [x + 96, BELT.y - 184], [x + 92, BELT.y - 186]], rgba('#fff3d8', 0.8 * up)); // its string
    placed(ctx, x + 62, BELT.y - 184, up, 0.12 * Math.sin(t * 2.2 + i) - 0.1, (c) => { // the tag
      form(c, [[0, 0], [34, -34], [190, -34], [190, 40], [34, 40]], '#fff3d8', sh(0, -40, 120, 20, '#ffffff', 0.9), sh(200, 60, 90, 0, '#c98a7a', 0.6));
      form(c, (q) => q.arc(32, 3, 8, 0, 7), '#8a5a72');
      type(c, '+10 %', 50, 22, { size: 60, color: INK });
    });
  }
}
export function tillShot(ctx, t, s) {
  const [sale, everyone, high, ahead] = [s.w('new sales'), s.w('everyone'), s.w('people with'), s.w('still about')];
  const paid = s.w('paid');
  const size = glide(t, [[s.a - 0.8, [1.08, 700]], [everyone, [1.0, 760]], [high + 0.5, [1.03, 700]], [ahead + 0.2, [1.08, 1300]], [s.b + 0.8, [1.12, 1300]]]);
  ctx.save();
  ctx.translate(size[1], 480); ctx.scale(size[0], size[0]); ctx.translate(-size[1], -480);
  stamp(ctx, 'shop wall', 2000, 1140, shopArt, -40, -30, 1, 0.5);
  form(ctx, rect(-80, 0, W + 160, H), rgba('#6678b8', 0.28));
  halo(ctx, 260, 240, 900, DAY.glow, 0.5);
  form(ctx, rect(-80, 1006, W + 160, 200), '#8a5a72', sh(0, 990, 0, 1050, '#ffd9ae', 0.9), sh(1900, 0, 900, 0, '#33285c', 0.7));
  // the plate with the sum pops up behind the upper edge
  const up = bk(lin(ahead - 0.12, ahead + 0.3, t), 1.25);
  const flag = (x, w, share, draw) => { if (share <= 0) return; const y = TILL.top + 120 - 330 * share; form(ctx, rect(x + w / 2 - 8, y + 120, 16, 340), '#8292cc'); form(ctx, (q) => q.roundRect(x, y, w, 206, 14), '#fff3d8', sh(x - 20, y - 20, x + w * 0.6, y + 180, '#ffffff', 0.9), sh(x + w + 20, y + 230, x + w * 0.5, y + 90, '#c98a7a', 0.6)); draw(x, y); };
  flag(TILL.x - 424, 850, up, (x, y) => {
    type(ctx, 'STILL ABOUT', x + 34, y + 54, { size: 42, font: 'sans', weight: 700, sp: 4, color: '#8a4a5c' });
    type(ctx, '$11,000', x + 30, y + 184, { size: 142, color: INK });
    const last = xo(lin(s.w('ahead') - 0.1, s.w('ahead') + 0.3, t));
    if (last > 0) type(ctx, 'AHEAD', x + 466 + 60 * (1 - last), y + 182, { size: 148, color: '#b9662e', a: last });
  });
  // it stands on the counter
  form(ctx, [[TILL.x - 480, 1040], [TILL.x + 500, 1040], [TILL.x + 900, 1110], [TILL.x - 440, 1110]], rgba('#2b1c4c', 0.5));
  const knock = 5 * (ring(t - sale, 4, 7) + ring(t - high, 4, 7) + 1.6 * ring(t - ahead, 3, 5));
  stamp(ctx, 'register', 1100, 860, tillArt, TILL.x - 550, TILL.top - 90 + knock * 0.3, 1);
  // what it shows
  ctx.save();
  ctx.beginPath(); ctx.rect(TILL.x - 216, TILL.top + 120, 432, 120); ctx.clip();
  rollText(ctx, t, [['TAX', sale - 0.1], ['+10 %', s.w('ten percent') - 0.05], ['+ EXTRA', s.w('extra') - 0.1], ['PAID', paid - 0.05]], TILL.x, TILL.top + 218 + knock * 0.3, { size: 108, align: 'center', color: '#ffc98a' });
  ctx.restore();
  halo(ctx, TILL.x, TILL.top + 180, 300, '#ffb870', 0.22);
  // keys, pressed by nobody we see
  const beats = [sale - 0.2, sale + 0.25, s.w('ten percent') - 0.1, everyone - 0.1, high - 0.15, high + 0.35, s.w('extra') - 0.1, paid, ahead - 0.15];
  for (let row = 0; row < 3; row++) for (let i = 0; i < 7; i++) {
    const n = row * 7 + i;
    const down = beats.reduce((sum, beat, b) => sum + ((b * 5 + 3) % 21 === n ? Math.exp(-(((t - beat) / 0.1) ** 2)) : 0), 0);
    const [x, y] = [TILL.x - 268 + i * 90 - row * 6 * (3 - i) * 0.3, TILL.top + 306 + row * 72 + 20 * down];
    form(ctx, rect(x - 5, y, 10, 40), '#7a4632');
    form(ctx, (q) => q.ellipse(x, y, 32, 24, 0, 0, 7), '#f3e7cd', sh(x - 34, y - 20, x + 10, y + 10, '#ffffff', 0.95), sh(x + 34, y + 24, x, y, '#a592b8', 0.7));
    form(ctx, (q) => q.ellipse(x, y, 12, 9, 0, 0, 7), rgba(INK, 0.55));
  }
  // the crank at its side turns with every line
  const crank = 6.28 * (q4(lin(sale - 0.4, sale + 0.4, t)) + q4(lin(high - 0.4, high + 0.4, t)));
  const [kx, ky] = [TILL.x + 500, TILL.top + 420];
  form(ctx, [[kx - 60, ky - 18], [kx + 20, ky - 14], [kx + 20, ky + 14], [kx - 60, ky + 18]], '#8292cc');
  const tip = [kx + 20 + 60 * Math.cos(crank - 1.2), ky + 150 * Math.sin(crank - 1.2)];
  form(ctx, [[kx + 6, ky - 10], [kx + 34, ky + 10], [tip[0] + 14, tip[1] + 10], [tip[0] - 14, tip[1] - 10]], '#a7b6dc', sh(kx, ky - 60, kx + 30, ky + 40, '#ffffff', 0.8));
  form(ctx, (q) => q.roundRect(tip[0] - 14, tip[1] - 22, 84, 44, 20), '#6a4674', sh(0, tip[1] - 26, 0, tip[1] + 10, '#e8a884', 0.8));
  // the printer beside it, and what it prints
  const tears = q4(lin(paid - 0.1, paid + 0.75, t));
  const run = (from, to, at0) => mix(0, to, 1 - (1 - lin(from, from + at0, t)) ** 1.8);
  const a = run(sale - 0.65, 850, everyone + 0.15 - sale);
  const b = run(high - 0.75, 470, 1.35);
  const slot = 952;
  form(ctx, [[60, 936], [900, 936], [930, 1090], [30, 1090]], '#5b6bb0', sh(40, 930, 420, 1010, '#c3cdea', 0.85), sh(940, 1100, 600, 990, '#33306c', 0.8));
  form(ctx, rect(90, 936, 780, 18), '#26275c');
  ctx.save();
  ctx.translate(-260 * tears, -1300 * tears * tears);
  ctx.translate(300, 500); ctx.rotate(-0.16 * tears); ctx.translate(-300, -500);
  ctx.save();
  if (tears <= 0) { ctx.beginPath(); ctx.rect(-400, -600, 2600, 600 + slot); ctx.clip(); }
  strip(ctx, 316, slot, 440, a, 1, t, (c, w) => {
    type(c, 'NEW SALES TAX', -w / 2 + 34, 104, { size: 62, color: INK });
    type(c, '10 %', -w / 2 + 26, 276, { size: 196, color: INK });
    type(c, 'FOR EVERYONE', -w / 2 + 34, 354, { size: 47, font: 'sans', weight: 700, sp: 1, color: '#8a4a5c', a: xo(lin(everyone - 0.15, everyone + 0.2, t)) });
    smallPrint(c, w, 410, 12);
  });
  strip(ctx, 560, slot, 640, b, 2.4, t, (c, w) => {
    type(c, 'HIGH INCOMES', -w / 2 + 38, 122, { size: 102, color: INK });
    type(c, 'PAY EXTRA', -w / 2 + 38, 238, { size: 118, color: '#b9662e', a: xo(lin(s.w('extra') - 0.35, s.w('extra'), t)) });
    smallPrint(c, w, 296, 6);
  });
  ctx.restore();
  ctx.restore();
  belt(ctx, t, s.a - 0.35, s.w('ten percent'));
  // you lean on the counter and look up at the sum
  const here = q4(lin(paid + 0.1, paid + 1.0, t));
  if (here > 0) personS(ctx, mix(-260, 360, here), 1330, 900, { t, ph: here * 1.1, amp: Math.sin(Math.PI * here), nod: 0.55 * s2(lin(ahead - 0.1, ahead + 0.4, t)), l: 1, r: 0.45 });
  ctx.restore();
  dusk(ctx, 1000, 460, 1500, 0.25);
}

// ── 2.29 to 2.32 · the receipt is a staircase ──
const STEP = [[-200, 760, 424], [760, 1430, 560], [1430, 2300, 800]]; // from x, to x, height
const stairSky = () => memo('129 stairs sky', () => plate(W + 200, H + 100, (x, y) => 0.06 + 0.6 * (y / 1080) ** 1.7 + 0.5 * Math.exp(-((Math.hypot((x - 1700) * 0.7, y - 800) / 420) ** 1.6)), [[0, '#4553a4'], [0.3, '#6a74be'], [0.6, '#c096b4'], [0.85, DAY.peach], [1, DAY.white]], { grain: 0.24, seed: 83 }));
/** One step of paper: top, front with print, the fold in shadow */
function paperStep(ctx, [x0, x1, y], next, sink, seed) {
  const top = y + sink;
  form(ctx, [[x0, top], [x1, top], [x1 - 70, top + 60], [x0 - 70, top + 60]], '#fbf2dd', sh(x1, top, x0, top + 40, '#ffffff', 0.9), sh(x0 - 80, 0, x0 + 200, 0, '#a592b8', 0.5));
  const front = 1200;
  form(ctx, rect(x0 - 70, top + 60, x1 - x0, front), '#d9c9c4', sh(x1, top, x0 + 100, top + 300, '#fff1da', 0.75), sh(x0, 1200, x0 + 200, 700, '#6f64a4', 0.85));
  form(ctx, [[x1, top], [x1 - 70, top + 60], [x1 - 70, 1300], [x1, 1300]], '#8f82b4', sh(x1 + 20, top, x1 - 70, top + 260, '#e8c3b8', 0.5), sh(0, 1200, 0, 700, '#4b3a78', 0.8));
  ctx.fillStyle = rgba(INK, 0.13);
  const random = chances(seed, 20);
  for (let i = 0; i < 9; i++) if (i > 2 || !next) { ctx.fillRect(x0 - 20, top + 130 + i * 46, 160 + 200 * random[i], 10); ctx.fillRect(x1 - 210, top + 130 + i * 46, 90, 10); }
}
const caseArt = (c) => { form(c, (q) => { q.roundRect(52, 0, 76, 40, 12); q.roundRect(64, 12, 52, 40, 6); }, '#4b2a4a'); form(c, (q) => q.roundRect(0, 28, 180, 122, 12), '#a8654c', sh(190, 10, 60, 90, '#ffd9ae', 0.9), sh(-10, 160, 80, 90, '#4b2a4a', 0.7)); form(c, rect(0, 78, 180, 6), rgba('#4b2a4a', 0.6)); form(c, rect(80, 70, 22, 24), P.g2); };
export function stairsShot(ctx, t, s) {
  const [year, less, sit] = [s.w('hundred and twenty'), s.w('about forty'), s.w('rather')];
  const cam = glide(t, [[s.a - 0.8, [1.12, 860, 500]], [year, [1.05, 930, 524]], [less - 0.4, [1.02, 975, 528]], [less + 1.4, [1.03, 985, 546]], [sit - 0.4, [1.04, 975, 540]], [s.b + 0.8, [1.07, 960, 536]]]);
  const gives = lin(less - 0.15, s.w('less') + 0.1, t); // it gives way in two jolts and settles
  const sink = 122 * (0.42 * bk(lin(0, 0.34, gives), 0.9) + 0.58 * bk(lin(0.52, 1, gives), 0.9)) + 4 * ring(t - s.w('less') - 0.1, 1.6, 3);
  ctx.save();
  ctx.translate(960, 540); ctx.scale(cam[0], cam[0]); ctx.translate(-cam[1], -cam[2]);
  ctx.drawImage(stairSky(), -100, -60, W + 620, H + 260);
  halo(ctx, 1640, 800, 760, DAY.glow, 0.5);
  // long steps far behind, the receipt goes on
  form(ctx, [[-100, 210], [500, 250], [500, 330], [1100, 366], [1100, 440], [1700, 474], [1700, 560], [2500, 600], [2500, 1100], [-100, 1100]], '#5a63ae', sh(1900, 1000, 1000, 500, DAY.peach, 0.7), sh(0, 200, 300, 700, '#36428f', 0.7));
  // third step, the couple's, yours: from the back to the front they overlap to the left
  paperStep(ctx, STEP[2], false, 0, 5);
  paperStep(ctx, STEP[1], true, sink, 9);
  const floor2 = STEP[1][2] + sink + 34;
  const pair = [[990, 8, 404, -1], [1140, 15, 372, 1]];
  const worry = s2(lin(less, less + 0.5, t));
  const greets = s2(lin(sit + 0.2, sit + 0.9, t));
  // how far it has gone down: the old height stays as a faint line of light
  const mark = s2(lin(less, less + 0.4, t));
  if (mark > 0) {
    ctx.fillStyle = rgba('#ffe3a4', 0.95 * mark);
    for (let i = 0; i < 40; i++) ctx.fillRect(700 + i * 26, STEP[1][2] + 2, 15, 6);
    const [ax, from, to] = [1500, STEP[1][2] + 20, STEP[1][2] + sink];
    if (to - from > 34) form(ctx, [[ax - 8, from], [ax + 8, from], [ax + 8, to - 34], [ax + 26, to - 34], [ax, to], [ax - 26, to - 34], [ax - 8, to - 34]], '#ffd27a');
  }
  for (const [i, [x, coat, tall, dir]] of pair.entries()) {
    const comes = s2(lin(s.a - 0.7, s.a + 0.5, t));
    form(ctx, [[x - 40, floor2 - 4], [x + 40, floor2 + 4], [x - 210, floor2 + 24], [x - 300, floor2 + 14]], rgba('#4b3a78', 0.42));
    const { look } = crowd(coat);
    const drop = xo(lin(year - 0.2 + i * 0.25, year + 0.15 + i * 0.25, t));
    if (drop > 0) placed(ctx, x + dir * 92 - 66, floor2 - 112 - 420 * (1 - drop), 0.74, 0, (c) => stamp(c, 'briefcase', 184, 154, caseArt, 0, 0, 1));
    personF(ctx, x, floor2, tall * comes + 1, { t: t + i * 2, look, hair: i ? 'bun' : 'short', turn: mix(mix(-0.2 * dir, -0.5 * dir, worry), -0.75, greets), nod: mix(0.1, -0.55, worry) * (1 - greets), lean: 5 * ring(t - less - 0.3, 1.3, 2.5) * dir, l: 0.35, r: 1 });
  }
  words(ctx, t, [{ w: '$120,000', t: year - 0.05 }, { w: 'A YEAR', t: s.w('a year') }], STEP[1][0] + 44, STEP[1][2] + sink + 142, { size: 84, color: INK });
  const [ly, lx] = [218, 1386];
  words(ctx, t, [{ w: 'ABOUT', t: less - 0.05 }, { w: '$4,800', t: s.w('forty-eight') }], lx - 70, ly + 26, { size: 96, color: '#fff3dc' });
  words(ctx, t, [{ w: 'LESS', t: s.w('less') }, { w: 'A YEAR', t: s.w('less') + 0.15 }], lx - 70, ly + 126, { size: 96, color: '#ffd27a' });
  type(ctx, "CLAUDE'S MATH", lx - 66, ly + 184, { size: 32, font: 'sans', weight: 700, sp: 3, color: '#dfe5f7', a: s2(lin(s.w('less') + 0.3, s.w('less') + 0.7, t)) });
  paperStep(ctx, STEP[0], true, 0, 3);
  // you: at first you look down at them, then you sit down on the edge beside them
  const go = lin(sit - 0.75, sit + 0.15, t);
  const down = s2(lin(sit + 0.1, sit + 0.75, t));
  const tall = 326;
  const x = mix(470, 660, s2(go));
  const y = STEP[0][2] + 34 + 0.265 * tall * down;
  if (down < 0.6) form(ctx, [[x - 40, STEP[0][2] + 30], [x + 40, STEP[0][2] + 38], [x - 240, STEP[0][2] + 58], [x - 330, STEP[0][2] + 50]], rgba('#4b3a78', 0.42 * (1 - down)));
  personS(ctx, x + 40 * down, y, tall, { t, ph: (x - 470) / (STRIDE * tall), amp: Math.sin(Math.PI * go) ** 0.5, sit: down, nod: mix(-0.35, -0.12, down), l: 0.35, r: 1, front: 0.4 });
  ctx.restore();
  edges(ctx, 0.25);
}
