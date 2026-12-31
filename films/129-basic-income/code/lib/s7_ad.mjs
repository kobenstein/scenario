// The campaign ad on television (7.08, 7.09) and the sofa that is sawn in two (7.10). The ad belongs to nobody: green and cream, an empty lectern.
import { art, form, halo, lin, mix, orb, P, personF, personS, rgba, ring, sh, spoken, type, words, xo } from '../../../../bausatz/index.mjs';
import { chances, crowd, jagged, placed, sofa, SOFA, WHO } from './signs.mjs';
import { filmed, rect, track } from './s4_parts.mjs';
import { ridge, skyPlate, tree } from './s3a_parts.mjs';
import { DUSK, EVENING, glow, ground, held, settle, under } from './s7_parts.mjs';

// ── what runs on the screen, drawn in 1600 × 900 ──
const TV = { x: 330, y: 70, w: 1260 }; // the screen in the room
const K = TV.w / 1600;
const flag = (c, x, tones, sway) => {
  form(c, rect(x - 7, 170, 14, 640), '#b88a48', sh(x - 8, 0, x + 6, 0, '#ffe9b4', 0.9));
  form(c, (q) => q.arc(x, 160, 17, 0, 7), P.g1, orb(x - 5, 154, 18, P.g0, 1));
  const cloth = (from, to, lift) => (q) => { q.moveTo(x + from, 186 + lift); q.bezierCurveTo(x + from + 14 + sway * 0.3, 330, x + from - 16 + sway, 470, x + from + 6 + sway, 640 - lift); q.quadraticCurveTo(x + (from + to) / 2 + sway, 668 - lift, x + to + sway * 1.3, 628 - 1.4 * lift); q.bezierCurveTo(x + to - 18 + sway, 470, x + to + 16 + sway * 0.4, 330, x + to, 196 + lift); q.closePath(); };
  form(c, cloth(2, 136, 0), tones[0], sh(x + 150, 180, x + 40, 420, tones[1], 0.75), sh(x - 20, 700, x + 60, 420, tones[2], 0.7));
  for (const [from, to] of [[38, 60], [88, 108]]) form(c, cloth(from, to, 6), null, sh(x + from, 0, x + to + 8, 0, tones[2], 0.6)); // its folds
};
const stageArt = () => ground('ad stage', 1600, 900, [[800, 250, 560, 1, 0.75]], { seed: 708, stops: [[0, DUSK.ink], [0.4, '#123a3c'], [0.75, '#3f8a72'], [1, '#ecf5c8']] });
function lectern(c, t) {
  c.drawImage(stageArt(), 0, 0, 1600, 900);
  form(c, rect(0, 742, 1600, 160), '#163a3a', sh(0, 736, 0, 850, '#7fb894', 0.6));
  [[210, 0], [400, 1], [1060, 1], [1250, 0]].forEach(([x, kind], i) => flag(c, x, kind ? ['#e6dabb', '#ffffff', '#8f8a90'] : ['#2f7f66', '#b9f0c8', '#143a3c'], 12 * Math.sin(t * 1.4 + i)));
  under(c, 800, 838, 250, 0.6);
  form(c, [[640, 470], [960, 470], [920, 836], [680, 836]], '#4a5f8c', sh(600, 480, 800, 560, '#dfe8ff', 0.75), sh(980, 830, 760, 600, DUSK.ink, 0.8));
  form(c, [[600, 430], [1000, 430], [972, 478], [628, 478]], '#7f93c4', sh(800, 424, 800, 470, '#ffffff', 0.8));
  form(c, (q) => { q.moveTo(792, 432); q.quadraticCurveTo(780, 350, 812, 320); q.lineTo(822, 326); q.quadraticCurveTo(796, 356, 806, 432); q.closePath(); }, '#1c2240');
  form(c, (q) => q.ellipse(824, 312, 17, 26, 0.6, 0, 7), '#2b3358', orb(818, 300, 26, '#cfe0ff', 0.8));
  const v = chances(77, 80); // paper snow, as at every end of every campaign
  for (let i = 0; i < 26; i++) { const y = ((v[i] * 900 + t * (90 + 60 * v[i + 26])) % 960) - 30; placed(c, v[i + 52] * 1600 + 24 * Math.sin(t * 2 + i), y, 1, t * 2 + i, (q) => form(q, rect(-9, -5, 18, 10 * Math.abs(Math.cos(t * 3 + i)) + 2), i % 2 ? '#f4ecd2' : '#79c4a0')); }
}
/** Thirty seconds of scary music: fog, a bare tree, a sound that cuts into the picture */
const moorArt = () => art('129i moor', 1600, 900, (c) => {
  c.drawImage(ground('moor sky', 1600, 900, [[1120, 300, 330, 1.2, 0.72], [800, 760, 420, 2.4, 0.22]], { seed: 709, stops: [[0, '#05070f'], [0.4, '#18263e'], [0.72, '#567488'], [1, '#dfe9d8']] }), 0, 0);
  form(c, (q) => q.arc(1120, 290, 92, 0, 7), '#dfe6cf', orb(1090, 262, 110, '#ffffff', 0.9));
  ridge(c, [[-20, 700], [300, 640], [700, 690], [1100, 620], [1620, 700]], 920, '#152036', sh(1120, 560, 1000, 760, '#5b7a88', 0.5));
  c.strokeStyle = '#070b16';
  c.lineCap = 'round';
  const grow = (x, y, a, long, wide) => { if (wide < 2) return; const [x1, y1] = [x + Math.cos(a) * long, y + Math.sin(a) * long]; c.lineWidth = wide; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(a + 0.3) * long * 0.5, y + Math.sin(a + 0.3) * long * 0.5, x1, y1); c.stroke(); grow(x1, y1, a - 0.52, long * 0.74, wide * 0.62); grow(x1, y1, a + 0.44, long * 0.68, wide * 0.56); };
  grow(1010, 690, -1.5, 170, 40);
  ridge(c, [[-20, 800], [500, 730], [1000, 790], [1620, 740]], 920, '#080d1a');
}, 1);
const TIMER = [180, 88, 1240];
function moor(c, t, s) {
  c.drawImage(moorArt(), 0, 0, 1600, 900);
  for (let i = 0; i < 3; i++) halo(c, ((t * (60 + 40 * i) + i * 640) % 2200) - 300, 760 - i * 60, 420, '#9fb6c0', 0.35, { flat: 0.24 });
  // the music: a saw blade of a wave across the whole picture
  const loud = 0.25 + 0.75 * settle(s.w('scary') - 0.1, s.w('scary') + 0.3, t);
  const v = chances(31, 90);
  form(c, (q) => {
    const at = (i) => { const beat = Math.abs(Math.sin(t * 9 + v[i] * 9)) * (0.35 + 0.65 * v[i + 45]); return 12 + 235 * loud * beat * Math.sin((Math.PI * i) / 44) ** 0.6; };
    for (let i = 0; i <= 44; i++) q.lineTo(i * 36.4, 520 - at(i) * (i % 2));
    for (let i = 44; i >= 0; i--) q.lineTo(i * 36.4, 520 + at(i) * (i % 2));
    q.closePath();
  }, '#d5f4d4', sh(0, 300, 0, 520, '#ffffff', 0.6), sh(0, 740, 0, 520, '#3f8a72', 0.7));
  timer(c, t, s);
}
function timer(c, t, s) {
  const from = s.w('Thirty') - 0.05;
  const come = xo(lin(from, from + 0.35, t));
  if (come <= 0) return;
  const [x, y, w] = TIMER;
  form(c, (q) => q.roundRect(x, y, Math.max(18, w * come), 18, 9), rgba('#05070f', 0.7));
  const left = 1 - 0.86 * lin(from + 0.2, s.b + 0.2, t);
  form(c, (q) => q.roundRect(x, y, Math.max(18, w * left * come), 18, 9), P.g1);
  words(c, t, [{ w: '30', t: from + 0.05 }, { w: 'SECONDS', t: from + 0.35 }], x, y + 108, { size: 88, color: P.cream });
}
/** Somebody's cousin on a brand-new sofa. The sofa's place is the hinge to the next picture. */
const SEAT = { x: 800, y: 800, w: 1120 };
function cousin(c, t, s) {
  c.drawImage(ground('cousin wall', 1600, 900, [[800, 760, 620, 1.3, 0.72]], { seed: 710, stops: [[0, '#070b1a'], [0.35, '#1b2350'], [0.68, '#4c5a8c'], [1, '#e6e6c0']] }), 0, 0, 1600, 900);
  form(c, rect(0, 770, 1600, 140), '#11183a', sh(0, 764, 0, 880, '#8a94b8', 0.5));
  form(c, (q) => q.ellipse(800, 480, 640, 400, 0, 0, 7), rgba('#040612', 0.34)); // the giant shadow on the wall behind
  under(c, SEAT.x, SEAT.y + 6, 600, 0.6, 0.1);
  if (!cousin.gone) {
    sofa(c, SEAT.x, SEAT.y, SEAT.w, { tone: 'cream', foil: true, den: 1.5 });
    const shine = lin(s.w('brand') - 0.1, s.w('brand') + 0.9, t);
    if (shine > 0 && shine < 1) { c.save(); c.beginPath(); c.rect(SEAT.x - 425, SEAT.y - 425, 850, 405); c.clip(); const x = mix(SEAT.x - 700, SEAT.x + 700, shine); form(c, [[x, 380], [x + 90, 380], [x - 60, 800], [x - 150, 800]], rgba('#ffffff', 0.4)); c.restore(); }
    // the price tag still hangs on it
    placed(c, SEAT.x + 470, SEAT.y - 300, 1, 0.14 * Math.sin(t * 2.6) + 0.3 * ring(t - s.w('brand'), 1.5, 2.5), (q) => { form(q, rect(-2, 0, 4, 60), '#f4ecd2'); form(q, [[0, 48], [44, 84], [44, 188], [-44, 188], [-44, 84]], P.g1, sh(-50, 50, 30, 150, P.g0, 0.9)); type(q, 'NEW', 0, 152, { size: 36, font: 'sans', weight: 800, align: 'center', color: '#2a2146' }); });
  }
  const jump = ring(t - s.w('cousin'), 0.7, 3);
  const off = 1100 * lin(s.b - 0.8, s.b - 0.36, t) ** 2; // the ad is over
  halo(c, SEAT.x - 40, SEAT.y + 60, 420, '#fff2c0', 0.4); // the lamp from below, behind the legs
  personF(c, SEAT.x - 40, SEAT.y + 52 + off, 760, { t, ...crowd(5), sit: 1, arms: 'pocket', nod: 0.16 + 0.1 * jump, turn: 0.18 * Math.sin(t * 2.2), lean: 6 * Math.sin(t * 1.4), l: 0.6, r: 0.6, shade: 0.9 });
  words(c, t, spoken(s.T, "somebody's", 'cousin', s.a, { 0: 'SOMEBODY’S', 1: 'COUSIN' }), 800, 205, { size: 112, align: 'center', color: P.cream });
}
/** The ad: each picture pushes the last one out like a slide */
function spot(c, t, s) {
  const list = [[-1e9, lectern], [s.w('Thirty') - 0.25, moor], [s.w("somebody's") - 0.22, cousin]];
  for (const [i, [from, draw]] of list.entries()) {
    const come = xo(lin(from, from + 0.32, t));
    const next = list[i + 1] ? xo(lin(list[i + 1][0], list[i + 1][0] + 0.32, t)) : 0;
    if (come <= 0 || next >= 1) continue;
    c.save();
    c.translate(0, 900 * (1 - come) - 900 * next);
    c.beginPath(); c.rect(0, 0, 1600, 900); c.clip();
    draw(c, t, s);
    c.restore();
  }
}
const roomArt = () => art('129i living room', 2300, 1300, (c) => {
  c.drawImage(ground('living room', 2300, 1300, [[1150, 500, 900, 1.2, 0.36], [1960, 420, 230, 1, 0.38]], { seed: 711 }), 0, 0);
  form(c, rect(0, 1030, 2300, 280), '#121733', sh(0, 1020, 0, 1240, '#3f6a66', 0.6));
  form(c, rect(400, 905, 1500, 150), '#20243f', sh(0, 898, 0, 960, '#7fae90', 0.7)); // the board under it
  form(c, rect(400, 965, 1500, 5), rgba(DUSK.ink, 0.8));
  form(c, rect(1955, 560, 12, 480), '#1b2038'); // a lamp, off
  form(c, [[1890, 420], [2032, 420], [2080, 570], [1842, 570]], '#2e5f52', sh(1830, 440, 1960, 520, '#b9e8bc', 0.55));
}, 1);
export const adShot = filmed(track((s) => [[s.a - 0.6, 960, 560, 0.92], [s.w('campaign') - 0.3, 960, 540, 1], [s.w('scary'), 960, 470, 1.16, (u) => u], [s.w("somebody's") - 0.1, 960, 440, 1.24], [s.w('sofa') + 0.4, 962, 440, 1.46, (u) => u], [s.b + 0.8, 962, 446, 1.52, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(roomArt(), -190, -110, 2300, 1300);
  const flick = 0.36 + 0.05 * Math.sin(t * 13) + 0.04 * Math.sin(t * 21);
  glow(ctx, 960, 470, 1150, '#7fc8b0', flick);
  form(ctx, (c) => c.roundRect(TV.x - 26, TV.y - 24, TV.w + 52, TV.w * 0.5625 + 50, 22), '#0a0d1c', sh(TV.x - 60, 0, TV.x + 220, 200, '#4a6a86', 0.7));
  ctx.save();
  ctx.beginPath();
  ctx.rect(TV.x, TV.y, TV.w, TV.w * 0.5625);
  ctx.clip();
  ctx.translate(TV.x, TV.y);
  ctx.scale(K, K);
  spot(ctx, t, s);
  ctx.restore();
  const label = xo(lin(s.w('campaign') - 0.05, s.w('campaign') + 0.35, t)) * (1 - lin(s.w('Thirty') - 0.3, s.w('Thirty') - 0.05, t));
  if (label > 0) { ctx.save(); ctx.beginPath(); ctx.rect(TV.x, TV.y + 24, TV.w, 110); ctx.clip(); type(ctx, 'CAMPAIGN AD', 960, TV.y + 24 + 82 + 110 * (1 - label), { size: 84, align: 'center', color: P.cream }); ctx.restore(); }
  // you on the floor in front of it
  personF(ctx, 330, 1330, 900, { t, look: WHO.you.look, back: 1, sit: 0.4, away: 1, turn: 0.55 + 0.08 * Math.sin(t), nod: 0.1 + 0.25 * ring(t - s.w("somebody's"), 0.9, 2.4), l: 0.05, r: 1, shade: 0.95 });
}, () => [960, 450, 1350, 0.5]);
export const tvOutline = adShot.on(rect(TV.x, TV.y, TV.w, TV.w * 0.5625));
const sofaOf = (x, y, w) => rect(x - w / 2, y - (w * SOFA.h) / SOFA.w, w, (w * SOFA.h) / SOFA.w);
export const adSofa = adShot.on(sofaOf(TV.x + SEAT.x * K, TV.y + SEAT.y * K, SEAT.w * K));

// ── 7.10 · the whole country on one sofa ──
const BIG = { x: 960, y: 930, w: 1760 };
const GAP = 978;
/** Everything that has settled on the sofa: houses and trees on its back, a road on the cushions */
const townArt = () => art('129i sofa town', 1960, 800, (c) => {
  const v = chances(812, 200);
  const top = (x) => { const u = (x - 980) / 740; return 234 + 70 * Math.abs(u) ** 3; }; // the upper edge of its back
  for (let i = 0; i < 34; i++) { const x = 250 + i * 44 + 18 * v[i]; tree(c, x, top(x) + 12, 44 + 34 * v[i + 40], i + 3, ['#2f5f58', '#f1c98a', '#152a44']); }
  for (let i = 0; i < 19; i++) {
    const x = 262 + i * 76 + 22 * v[i + 80];
    const [w, h] = [34 + 20 * v[i + 100], 32 + (i % 5 === 2 ? 74 : 26 * v[i + 120])];
    const y = top(x) + 16;
    form(c, rect(x, y - h, w, h), '#4a4a86', sh(x + w + 8, 0, x + w * 0.3, 0, '#ffc98a', 0.85));
    if (h < 70) form(c, [[x - 6, y - h], [x + w / 2, y - h - 24], [x + w + 6, y - h]], '#2c2c62', sh(x + w, 0, x + w * 0.4, 0, '#ffb070', 0.7));
    for (let r = 0; r < Math.floor(h / 22); r++) for (let q = 0; q < 2; q++) form(c, rect(x + 7 + q * (w - 22), y - h + 9 + r * 20, 8, 10), v[(i * 3 + r + q) % 190] > 0.35 ? P.g1 : '#262a5c');
  }
}, 1);
/** The sofa in the last sun: lit from the lower right, its left half already lies in the dusk */
const duskSofa = () => art('129i dusk sofa', 1760, 690, (c) => {
  sofa(c, 880, 689, 1760, { tone: 'cream', den: 1.5 });
  c.globalCompositeOperation = 'source-atop';
  form(c, rect(0, 0, 1760, 690), null, sh(-100, 100, 1300, 420, '#5a5a96', 0.5), sh(880, 760, 880, 330, '#2c2c62', 0.6), sh(1850, 620, 1100, 300, '#ffc27a', 0.6));
}, 1.5);
/** Who has settled on the seat: [half, distance from the cut, who, height, looks away from the cut (1) or towards it (-1), stands and argues, seconds he comes later] */
const SETTLERS = [
  [-1, 92, 1, 214, 1, 0, 0], [-1, 262, 14, 252, 1, 1, 0.1], [-1, 372, 3, 190, -1, 0, 0.22], [-1, 566, 9, 226, 1, 0, 0.16], [-1, 650, 17, 250, -1, 1, 0.3],
  [1, 104, 7, 246, 1, 1, 0.06], [1, 236, 20, 196, 1, 0, 0.14], [1, 452, 5, 224, -1, 0, 0.26], [1, 548, 11, 212, 1, 0, 0.2]];
const SEAT_Y = 344; // the seat above the feet of the sofa
function settler(ctx, i, t) {
  const [, , who, h, , stands] = SETTLERS[i];
  const pose = stands ? { arms: 'open', act: 0.55 + 0.45 * Math.sin(t * 5 + i * 2), nod: 0.12 * Math.sin(t * 7 + i) } : { sit: 1, nod: -0.06 + 0.05 * Math.sin(t * 2 + i) };
  personS(ctx, 0, stands ? 12 : 0.265 * h, h, { t: t + i, ...crowd(who), ...pose, l: 0.5, r: 1, front: 1, shade: 0.6 });
}
export const countryShot = filmed(track((s) => [[s.a - 0.7, 960, 560, 1.06], [s.w('country'), 960, 545, 1, (u) => u], [s.w('agree') + 0.2, 965, 550, 1.02, (u) => u], [s.b + 0.8, 975, 590, 1.12, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(skyPlate('i evening', 2200, 1240, EVENING, [1500, 900, 420], 712), -140, -80);
  const v = chances(5, 40);
  for (let i = 0; i < 5; i++) form(ctx, (c) => c.ellipse(((v[i] * 2200 + t * (14 + 8 * i)) % 2400) - 240, 130 + 70 * i, 260 + 90 * v[i + 9], 13 + 8 * v[i + 14], 0, 0, 7), rgba(i % 2 ? '#e8a88a' : '#7f7ab8', 0.35));
  form(ctx, rect(-140, 890, 2200, 340), '#1b1c44', sh(0, 880, 0, 1100, '#d58a68', 0.55));
  under(ctx, BIG.x, BIG.y + 4, 960, 0.55, 0.07);
  // it is sawn on "agree"
  const cut = s.w('agree');
  const depth = lin(s.w('whole') + 0.05, cut + 0.05, t);
  const apart = xo(lin(cut, cut + 0.75, t)) * 150 + 60 * lin(cut, s.b + 0.8, t);
  const saw = 60 * Math.sin((t - s.a) * 15) * (depth < 1 ? 1 : 0);
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.translate(side * apart, 0);
    ctx.translate(BIG.x + side * 800, BIG.y);
    ctx.rotate(side * 0.045 * Math.min(1, apart / 150));
    ctx.translate(-BIG.x - side * 800, -BIG.y);
    const edge = jagged([GAP, 120], [GAP, 960], 13, 9, 30);
    ctx.beginPath();
    edge.forEach(([x, y]) => ctx.lineTo(x, y));
    ctx.lineTo(side < 0 ? -400 : 2400, 960);
    ctx.lineTo(side < 0 ? -400 : 2400, 120);
    ctx.closePath();
    ctx.clip();
    ctx.drawImage(townArt(), -20, BIG.y - 890, 1960, 800);
    ctx.drawImage(duskSofa(), BIG.x - 880, BIG.y - 689, 1760, 690);
    if (apart > 1) form(ctx, side < 0 ? rect(GAP - 44, 280, 60, 640) : rect(GAP - 16, 280, 60, 640), '#c98a52', sh(GAP + side * 2, 0, GAP + side * 44, 0, '#ffe2a6', 0.9));
    // no two of them want the same
    SETTLERS.forEach(([half, dist, , h, away, , late], i) => {
      if (half !== side) return;
      const come = xo(lin(s.a - 0.2 + late, s.a + 0.3 + late, t));
      if (come <= 0) return;
      ctx.save();
      ctx.translate(GAP + side * dist, BIG.y - SEAT_Y + 3 * Math.sin(t * 3 + i * 2) - 90 * (1 - come));
      ctx.scale(side * away * (0.4 + 0.6 * come), 0.4 + 0.6 * come);
      held(ctx, `settler ${i}`, t, h, (c, now) => settler(c, i, now), 12, [-0.75 * h, -1.1 * h, 1.5 * h, 1.5 * h]);
      ctx.restore();
    });
    ctx.restore();
  }
  if (depth > 0 && depth < 1) { // the blade goes down through roofs, back and seat
    const y = mix(150, 860, depth);
    form(ctx, (c) => { c.moveTo(GAP - 640 + saw, y - 66); c.lineTo(GAP + 640 + saw, y - 66); for (let i = 32; i >= -32; i--) c.lineTo(GAP + i * 20 + saw, y + (i % 2 ? 14 : -8)); c.closePath(); }, '#8f9fd0', sh(0, y - 70, 0, y, '#ffffff', 0.7), sh(0, y + 20, 0, y - 20, '#2b3576', 0.6));
    for (const side of [-1, 1]) form(ctx, (c) => c.roundRect(GAP + side * 655 + saw - 22, y - 150, 44, 128, 18), '#9a5f3c', sh(GAP + side * 655 + saw - 24, 0, GAP + side * 655 + saw + 10, 0, '#ffcf9a', 0.8));
  }
  const dust = lin(s.w('whole'), s.w('whole') + 0.3, t) * (1 - lin(cut + 0.6, cut + 1.4, t));
  for (let i = 0; i < 26; i++) { const life = (t * 1.3 + v[i % 40]) % 1; form(ctx, (c) => c.arc(GAP + (v[(i + 7) % 40] - 0.5) * 420 * life, mix(150, 860, Math.min(1, depth)) + 260 * life * life, 6 * (1 - life) + 1, 0, 7), rgba('#ffe2a6', 0.8 * dust)); }
}, () => [1000, 560, 1400, 0.38]);
export const bigSofa = countryShot.on(sofaOf(BIG.x, BIG.y, BIG.w));
export const drawSofa = (ctx, { x, y, w }, share) => {
  const feet = y + (w * SOFA.h) / SOFA.w / 2;
  ctx.drawImage(duskSofa(), x - w / 2, feet - (689 / 1760) * w, w, (690 / 1760) * w);
  const foil = 1 - lin(0.1, 0.6, share);
  if (foil > 0) { ctx.save(); ctx.globalAlpha *= foil; sofa(ctx, x, feet, w, { tone: 'cream', foil: true, den: 1.5 }); ctx.restore(); }
};
export const sawnGap = countryShot.on((t, s) => { const open = 40 + 150 * lin(s.w('agree'), s.w('agree') + 0.75, t); return rect(GAP - open, 250, open * 2, 640); });
