// Nikisha out in the country, and what stays on your pinboard (3.31 to 3.37).
import { art, blob, form, H, halo, kf, lin, mix, orb, osc, P, personF, personS, plate, rgba, s2, sh, type, W, words, xo } from '../../../../bausatz/index.mjs';
import { hand, handAt, POSE } from '../../../../bausatz/hands.mjs';
import { car, chances, envelope, placed, stamp, WHO } from './signs.mjs';
import { filmed, fraction, longShadow, nightfall, rect, settle, track } from './s4_parts.mjs';
import { carTop, INK, KIDS, ridge, skyPlate, tree } from './s3a_parts.mjs';

// ── 3.31, 3.32 · a road at evening ──
const ROAD = [[-260, 1150, 150], [260, 1010, 104], [900, 960, 74], [1330, 868, 50], [1180, 790, 34], [1000, 742, 24], [1180, 700, 17], [1420, 668, 12]];
const roadShape = () => { const side = (d) => ROAD.map(([x, y, w]) => [x + d * w * 0.9, y + d * w * 0.34]); return [side(-1), side(1).reverse()]; };
const evening = () => art('129c evening road', 2700, 1700, (c) => { // origin −380 / −320
  c.drawImage(skyPlate('evening sky', 2700, 1080, [[0, '#262a6a'], [0.35, '#5a4a92'], [0.62, '#b8708e'], [0.84, '#f2a86e'], [1, '#ffdf9c']], [1960, 1010, 640], 401), 0, 0);
  c.translate(380, 320);
  const v = chances(402, 120);
  for (let i = 0; i < 40; i++) form(c, (q) => q.arc(v[i] * 2600 - 300, v[i + 40] * 420 - 300, 1.5 + 2 * v[i + 80], 0, 7), rgba('#ffe9c8', 0.7));
  ridge(c, [[-400, 640], [200, 590], [800, 640], [1400, 604], [2400, 650]], 900, '#6f5590', sh(1700, 540, 900, 720, '#f0a07c', 0.8));
  ridge(c, [[-400, 720], [300, 700], [900, 664], [1500, 650], [2400, 690]], 1500, '#4f5a72', sh(1700, 610, 900, 800, '#e8b070', 0.85), sh(-300, 1500, 300, 900, '#1a1c4c', 0.8));
  ridge(c, [[-400, 850], [200, 860], [800, 820], [1400, 850], [2400, 800]], 1500, '#3f4c60', sh(2200, 760, 1300, 1000, '#d9985e', 0.75), sh(-300, 1400, 500, 900, '#15174a', 0.9));
  for (let i = 0; i < 26; i++) form(c, (q) => { q.moveTo(-380 + i * 30, 1380); q.quadraticCurveTo(200 + i * 34, 1100, 760 + i * 26, 846); q.lineTo(764 + i * 26, 846); q.quadraticCurveTo(212 + i * 34, 1100, -364 + i * 30, 1380); }, rgba('#e8b070', 0.14));
  form(c, (q) => { const [a, b] = roadShape(); blob(q, a, { close: false }); blob(q, b, { close: false, move: false }); q.closePath(); }, '#3a2f66', sh(1500, 700, 700, 1050, '#e09a86', 0.75), sh(-200, 1200, 300, 960, '#201a52', 0.8));
  c.strokeStyle = '#ffd9a0'; c.setLineDash([42, 34]); c.lineWidth = 6; c.beginPath(); blob(c, ROAD.slice(0, 4).map(([x, y]) => [x, y]), { close: false }); c.stroke(); c.setLineDash([]);
  for (let i = 0; i < 9; i++) { const u = i / 8; const [x, y, h] = [mix(-240, 1240, u ** 0.6), mix(1010, 690, u ** 0.55), mix(330, 40, u ** 0.6)]; form(c, rect(x, y - h, h * 0.035, h), '#1d1b4a'); form(c, rect(x - h * 0.12, y - h * 0.93, h * 0.28, h * 0.025), '#1d1b4a'); }
  tree(c, 1840, 690, 250, 403, ['#3b4d5c', '#f0ac6a', '#191c4c'], 0.7);
  tree(c, 1950, 700, 180, 404, ['#3b4d5c', '#f0ac6a', '#191c4c'], 0.7);
}, 1);
const HOUSE = { x: 1440, y: 440 }; // top left of the house picture, foot 236 lower
const houseArt = () => art('129c country house', 420, 270, (c) => {
  form(c, rect(40, 100, 260, 134), '#8a86a8', sh(320, 80, 120, 170, '#ffd2a0', 0.85), sh(30, 240, 130, 140, '#37356e', 0.7));
  for (let y = 112; y < 230; y += 13) { c.fillStyle = rgba('#37356e', 0.25); c.fillRect(40, y, 260, 2); }
  form(c, [[14, 104], [78, 22], [266, 22], [326, 104]], '#3c3066', sh(330, 20, 160, 90, '#e08a72', 0.85));
  form(c, rect(228, -2, 26, 44), '#6a4a62');
  form(c, rect(66, 132, 46, 48), '#ffd27c', orb(90, 150, 40, P.g0, 1)); form(c, rect(87, 132, 4, 48), '#5a4a72');
  form(c, rect(134, 128, 44, 106), '#ffcf7a', orb(158, 190, 70, '#fff1c0', 1)); // the open door
  form(c, [[118, 108], [394, 108], [408, 126], [118, 126]], '#54417c', sh(400, 100, 200, 124, '#f0a07c', 0.8));
  form(c, rect(118, 224, 288, 14), '#b8937e', sh(0, 220, 0, 240, '#ffdca8', 0.8));
  for (const x of [196, 288, 390]) form(c, rect(x, 124, 8, 102), '#e6d2c0');
  for (let i = 0; i < 4; i++) form(c, rect(200, 238 + i * 7, 88 + 6 * i, 7), i % 2 ? '#9a7a80' : '#c4a494');
}, 3);
const countryCam = track((s) => [[s.a - 0.8, 640, 760, 1.3], [s.w('sounded') + 0.2, 830, 690, 1.08, (u) => u], [s.w('Nikisha') - 0.1, 1080, 640, 1.3], [s.w('same'), 1555, 588, 2.4], [s.b + 0.8, 1600, 578, 2.95, (u) => u]]);
export const countryShot = filmed(countryCam, (ctx, t, s) => {
  ctx.drawImage(evening(), -380, -320);
  const { x, y } = HOUSE;
  form(ctx, [[x + 40, y + 234], [x + 400, y + 234], [x + 120, y + 330], [x - 260, y + 320]], rgba('#15174a', 0.45));
  ctx.drawImage(houseArt(), x, y, 420, 270);
  halo(ctx, x + 250, y + 136, 150, P.amber, 0.8 + 0.06 * Math.sin(t * 2.2));
  // the children on the porch: one stands in the door, one leans at the post, one sits on the steps
  [[158, 226, 74, 0], [330, 226, 88, 1], [232, 262, 84, 2]].forEach(([px, py, h, i]) => personF(ctx, x + px + 1.5 * osc(t, 1, i), y + py, h, { t: t + i, ...KIDS[i], sit: i === 2 ? 1 : 0, turn: [0.5, -0.5, 0.2][i], nod: 0.1, l: 1, r: 0.8, shade: 0.4 }));
  // Nikisha in front of the house, looking down the road
  const [nx, ny] = [x + 70, y + 272];
  longShadow(ctx, nx, ny, 150, -1.5, 0.3, '#15174a', 0.5);
  personS(ctx, nx, ny, 152, { t, ...WHO.nikisha, flip: true, wind: 0.2 + 0.1 * Math.sin(t * 1.6), l: 1, r: 0.6, shade: 0.5 });
  const v = chances(405, 60);
  for (let i = 0; i < 20; i++) { const a = Math.max(0, Math.sin(t * 1.7 + 9 * v[i])); if (a > 0.1) halo(ctx, 900 + 1100 * v[i + 20] + 20 * Math.sin(t + i), 640 + 260 * v[i + 40] + 12 * Math.cos(t * 1.3 + i), 13, P.g0, a); }
}, (t, s) => [1080, 520, 1180, 0.6, '#15153f']);

// ── 3.33, 3.34 · the road as a ruler, straight from above ──
const [HOME, JOBS, RY, RH] = [300, 3180, 600, 150]; // the road band: RY its middle
const landArt = () => art('129c fields', 3900, 2000, (c) => { // origin −200 / −400
  c.fillStyle = '#7f8a6a'; c.fillRect(0, 0, 3900, 2000);
  const v = chances(411, 400);
  const tones = [['#8a9466', '#e2d28a'], ['#a08e5e', '#f2d690'], ['#6d8268', '#c8d294'], ['#b49a64', '#ffe2a0'], ['#76906e', '#d4dc9c'], ['#93805e', '#e6c684']];
  let n = 0;
  for (let i = 0; i < 9; i++) for (let k = 0; k < 5; k++) {
    const [x, y, w, h] = [i * 440 - 20, k * 420 - 60, 450, 430];
    const [base, lit] = tones[Math.floor(v[n++] * 6)];
    form(c, rect(x, y, w, h), base, sh(x - 40, y - 40, x + w * 0.8, y + h * 0.8, lit, 0.8), sh(x + w + 20, y + h + 20, x + w * 0.6, y + h * 0.6, '#3f4a6a', 0.5));
    const down = v[n++] > 0.5;
    for (let r = 0; r < 14; r++) form(c, down ? rect(x + 16 + r * 31, y, 5, h) : rect(x, y + 14 + r * 31, w, 5), rgba('#3f4a6a', 0.17));
  }
  for (let i = 0; i < 90; i++) { // hedges and single trees with shadows to the lower right
    const [x, y] = [v[i + 100] * 3900, v[i + 200] * 2000];
    if (Math.abs(y - (RY + 400)) < 190) continue;
    const r = 15 + 24 * v[i + 300];
    form(c, (q) => q.ellipse(x + r * 1.1, y + r * 0.8, r * 1.5, r * 0.9, 0.6, 0, 7), rgba('#262c5a', 0.45));
    form(c, (q) => q.arc(x, y, r, 0, 7), '#48664f', orb(x - r * 0.4, y - r * 0.4, r, '#c8d284', 0.9));
  }
  // the road, a ruler: a mark for every ten minutes
  c.translate(200, 400);
  form(c, rect(-300, RY - RH / 2 + 14, 4200, RH + 16), rgba('#262c5a', 0.4));
  form(c, rect(-300, RY - RH / 2, 4200, RH), '#4a4a7c', sh(0, RY - 100, 0, RY + 30, '#9d98c4', 0.7));
  form(c, rect(-300, RY - RH / 2, 4200, 7), '#f0e2c4'); form(c, rect(-300, RY + RH / 2 - 7, 4200, 7), '#f0e2c4');
  for (let i = 0; i <= 45; i++) { const x = HOME + ((JOBS - HOME) * i) / 45; const big = i % 5 === 0; form(c, rect(x - (big ? 4 : 2), RY - RH / 2, big ? 8 : 4, big ? 62 : 30), '#fff0cf'); }
}, 1);
const roofTop = (c, x, y, w, h, [a, b], tall = 22) => { // a house from above, light from the upper left
  form(c, [[x + 6, y + h], [x + w, y + 6], [x + w + tall * 1.9, y + tall * 1.4], [x + w + tall * 1.9, y + h + tall * 1.4], [x + tall * 1.9, y + h + tall * 1.4]], rgba('#262c5a', 0.5));
  form(c, rect(x, y, w, h / 2), a, sh(x - 10, y - 10, x + w * 0.7, y + h * 0.5, '#ffe2bc', 0.8));
  form(c, rect(x, y + h / 2, w, h / 2), b);
  form(c, rect(x, y + h / 2 - 3, w, 6), rgba('#ffe9cc', 0.7));
};
const HOUSE_TOP = [HOME - 105, 330, 210, 150];
const topCam = track((s) => [[s.a - 0.9, HOME + 40, 480, 2.0], [s.w('three children') + 0.45, HOME + 80, 500, 1.72, (u) => u], [s.w('country') + 0.3, 1000, 590, 0.98], [s.w('better jobs') + 0.2, 2760, 585, 1.02], [s.w('hour') + 0.15, 1775, 600, 0.55], [s.r('3.34') - 0.15, 1765, 602, 0.565, (u) => u], [s.w('nearby') + 0.45, 830, 640, 1.18], [s.w('child care') + 0.3, 830, 690, 1.24, (u) => u], [s.b - 0.3, 850, 700, 1.27, (u) => u], [s.b + 0.8, 860, 640, 1.2]]);
const ruleText = (ctx, t, at, text, x, y, size, color = '#fff6de') => words(ctx, t, text.split(' ').map((w, i) => ({ w, t: at + 0.14 * i })), x, y, { size, align: 'center', color });
export const rulerShot = filmed(topCam, (ctx, t, s) => {
  ctx.drawImage(landArt(), -200, -400);
  // clouds throw their shadows on the fields
  for (let i = 0; i < 4; i++) { const x = ((i * 1150 + 95 * t) % 4600) - 500; ctx.drawImage(art('129c cloud shadow', 700, 420, (c) => form(c, (q) => blob(q, [[70, 210], [180, 90], [340, 60], [520, 110], [640, 220], [520, 330], [330, 360], [160, 320]]), rgba('#262c5a', 0.26)), 0.5), x, [-160, 760, 150, 880][i], 700, 420); }
  // home, the three children in the yard
  form(ctx, [[HOME - 30, 480], [HOME + 30, 480], [HOME + 34, RY - RH / 2], [HOME - 34, RY - RH / 2]], '#c8b48c');
  roofTop(ctx, ...HOUSE_TOP, ['#5c5490', '#3f3a78'], 26);
  halo(ctx, HOME, 405, 200, P.amber, 0.35);
  [0, 1, 2].forEach((i) => { // seen from above: head on shoulders, they run in a circle
    const a = t * 0.9 + i * 2.1;
    const [x, y] = [HOME + 215 + 56 * Math.cos(a), 425 + 42 * Math.sin(a)];
    const { skin, hair, coat } = { skin: KIDS[i].look.skin, hair: KIDS[i].look.hair, coat: KIDS[i].look.coat };
    form(ctx, (q) => q.ellipse(x + 14, y + 12, 19, 9, 0.6, 0, 7), rgba('#262c5a', 0.45));
    ctx.save(); ctx.translate(x, y); ctx.rotate(a + 1.57);
    form(ctx, (q) => q.ellipse(0, 0, 9, 16, 0, 0, 7), coat[0], orb(-3, -5, 15, coat[1], 0.8));
    form(ctx, (q) => q.arc(1, 0, 8.5, 0, 7), Array.isArray(hair) ? hair[0] : hair ?? skin[2]);
    ctx.restore();
  });
  ruleText(ctx, t, s.a + 0.3, 'HOME', HOME, RY + 52, 112);
  // the town at the far end
  const lit = settle(s.w('better') - 0.35, s.w('better jobs') + 0.3, t);
  halo(ctx, JOBS + 40, 360, 640, P.amber, 0.5 * lit);
  [[-210, 250, 170, 210], [-10, 130, 190, 330], [210, 280, 150, 190], [-230, 60, 170, 140], [200, 60, 190, 160], [-190, 740, 200, 170], [60, 720, 230, 220]].forEach(([x, y, w, h], i) => roofTop(ctx, JOBS + x, y, w, h, [['#e0b878', '#a8784e'], ['#d9a88a', '#9a6a6a'], ['#c4b48c', '#8a7a6a']][i % 3], 60));
  ruleText(ctx, t, s.w('better'), 'BETTER JOBS', JOBS - 40, RY + 52, 114);
  // an hour and a half
  const a = settle(s.w('hour') - 0.25, s.w('hour') + 0.1, t);
  if (a > 0) {
    const [size, cx] = [250, (HOME + JOBS) / 2];
    ctx.save(); ctx.globalAlpha *= a * (1 - settle(s.w('nearby') - 0.1, s.w('nearby') + 0.3, t)); ctx.translate(0, 40 * (1 - a));
    const line = (x0, x1) => { form(ctx, rect(Math.min(x0, x1) + 10, 886, Math.abs(x1 - x0), 16), rgba('#262c5a', 0.4)); form(ctx, rect(Math.min(x0, x1), 872, Math.abs(x1 - x0), 16), '#fff6de'); };
    const reach = settle(s.w('hour') - 0.1, s.w('half') + 0.35, t);
    line(cx - 540, mix(cx - 540, HOME, reach)); line(cx + 540, mix(cx + 540, JOBS, reach));
    for (const x of [HOME, JOBS]) if (reach > 0.97) form(ctx, rect(x - 8, 820, 16, 120), '#fff6de');
    form(ctx, rect(cx - 540 + 18, 758 + 24, 1080, 260), rgba('#262c5a', 0.45));
    form(ctx, rect(cx - 540, 758, 1080, 260), '#efdfbd', sh(cx - 560, 740, cx + 200, 960, '#fffbec', 0.9), sh(cx + 580, 1050, cx + 200, 900, '#a8928e', 0.6));
    type(ctx, '1', cx - 480, 974, { size, color: INK });
    fraction(ctx, '1', '2', cx - 378, 974, size, INK);
    type(ctx, 'HOURS', cx - 150, 974, { size, color: INK });
    ctx.restore();
  }
  // the two small shops near home
  roofTop(ctx, 640, 326, 190, 150, ['#8f7aa8', '#64558c'], 24); roofTop(ctx, 905, 340, 150, 132, ['#7a94a8', '#566c8c'], 22);
  for (const [x, w] of [[640, 190], [905, 150]]) for (let i = 0; i < Math.floor(w / 24); i++) form(ctx, rect(x + 4 + i * 24, 474, 22, 24), i % 2 ? '#f0e2c4' : '#b0673c', sh(0, 470, 0, 498, '#fff6e0', 0.5));
  // what they pay, laid beside what child care costs
  const [pay, care] = [xo(lin(s.w('nearby') + 0.35, s.w('pay') + 0.15, t)), xo(lin(s.w('child care') - 0.3, s.w('child care') + 0.35, t))];
  const strip = (y, w, text, dx, look) => { form(ctx, rect(440 + dx + 12, y + 14, w, 92), rgba('#262c5a', 0.45)); form(ctx, rect(440 + dx, y, w, 92), look[0], sh(430 + dx, y - 20, 440 + dx + w * 0.7, y + 90, look[1], 0.9), sh(440 + dx + w + 20, y + 110, 440 + dx + w * 0.6, y + 40, look[2], 0.6)); type(ctx, text, 470 + dx, y + 69, { size: 70, color: INK }); };
  if (pay > 0) strip(714, 430, 'PAY', -900 * (1 - pay), ['#efdfbd', '#fffbec', '#a8928e']);
  if (care > 0) {
    strip(826, 800, 'CHILD CARE', 1500 * (1 - care), ['#c9b8e0', '#f6eeff', '#7a68a8']);
    const gap = settle(s.w('care') - 0.05, s.w('care') + 0.35, t);
    ctx.save(); ctx.globalAlpha *= gap; ctx.strokeStyle = '#fff6de'; ctx.lineWidth = 5; ctx.setLineDash([16, 12]); ctx.strokeRect(876, 717, 362, 86); ctx.restore();
  }
  // her car creeps along
  const drive = lin(s.a, s.b + 0.8, t);
  placed(ctx, mix(HOME + 230, HOME + 1130, drive), RY + 34, 0.62, 0.01 * Math.sin(t * 3), (c) => carTop(c, ['#6fa08c', '#e6f2dc', '#24504c']));
}, (t, s) => { const wide = settle(s.w('better jobs') + 0.2, s.w('hour') + 0.15, t) * (1 - settle(s.r('3.34') - 0.15, s.w('nearby') + 0.45, t)); return [900, 480, mix(1250, 1650, wide), mix(0.6, 0.45, wide), '#1b2050']; });
export const homeRoof = rulerShot.on(rect(...HOUSE_TOP));
const roadOnScreen = (t, s) => rulerShot.on([[0, RY]])(t, s)[0][1];

// ── 3.35 · signs along the road ──
const SIGNS = [
  [['“I was grateful', 'I was grateful'], ['to receive it,”', 'to receive']],
  [['“but I don’t', 'but'], ['really feel like', 'really']],
  [['it made a major', 'it made'], ['difference in my life.”', 'difference']],
];
const GAP = 1150;
const rollX = (t, s) => kf(t, [[s.a - 0.9, -700], [s.a + 0.35, -120, (u) => u], [s.w('she says') - 0.05, 140, (u) => u], [s.w('but') + 0.2, GAP - 150], [s.w('feel') + 0.15, GAP + 170, (u) => u], [s.w('it made') + 0.32, 2 * GAP - 150], [s.w('life') + 0.3, 2 * GAP + 60, (u) => u], [s.b + 0.8, 2 * GAP + 110, (u) => u]]);
const LANE = 836;
const layer = (key, w, h, draw) => art(`129c drive ${key}`, w, h, draw, 1);
const loop = (ctx, picture, w, x, y) => { for (let i = Math.floor(-x / w); i * w + x < W + 40; i++) if (i * w + x > -w) ctx.drawImage(picture, i * w + x, y); };
const signArt = (c) => { // 800 × 620, foot at y 600
  for (const x of [130, 650]) form(c, rect(x, 60, 26, 540), '#6a4a4e', sh(x - 10, 0, x + 20, 0, '#d9b08e', 0.7));
  const h = 300;
  form(c, (q) => q.roundRect(24, 26, 752, h, 8), '#e4d6bc', sh(10, 10, 480, h, '#fffdf2', 0.9), sh(790, h + 50, 560, h * 0.5, '#8d86a8', 0.65));
  for (let i = 1; i < 4; i++) form(c, rect(24, 26 + (i * h) / 4, 752, 3), rgba('#8d7a86', 0.45));
  form(c, (q) => q.roundRect(300, h + 40, 200, 52, 6), '#1f5c4c', sh(290, h + 30, 420, h + 90, '#a4d4ae', 0.6));
};
export const signsShot = (ctx, t, s) => {
  const x = rollX(t, s);
  ctx.drawImage(skyPlate('grey sky', W, 860, [[0, '#7486b8'], [0.4, '#a3aecb'], [0.75, '#ccc9d2'], [1, '#eadccb']], [1300, 700, 560], 421), 0, 0);
  loop(ctx, layer('clouds', 2400, 420, (c) => { const v = chances(422, 80); for (let i = 0; i < 16; i++) { const [cx, cy] = [120 + i * 146, 90 + 220 * v[i]]; form(c, (q) => { for (let k = 0; k < 5; k++) { const [px, r] = [cx - 110 + k * 55, 34 + 34 * v[(i * 3 + k) % 80] * (1 - Math.abs(k - 2) / 3)]; q.moveTo(px + r, cy); q.arc(px, cy, r, 0, 7); } }, rgba('#e6e4ea', 0.55), sh(0, cy + 60, 0, cy - 10, '#8d96bc', 0.7)); } }), 2400, -0.05 * x - 14 * (t - s.a), 0);
  loop(ctx, layer('hills', 2600, 330, (c) => { ridge(c, [[0, 130], [420, 70], [900, 120], [1400, 50], [2000, 110], [2600, 130]], 330, '#8792b4', sh(0, 20, 0, 200, '#d9d6dc', 0.7)); }), 2600, -0.12 * x, 440);
  loop(ctx, layer('trees', 2400, 330, (c) => { const v = chances(423, 60); for (let i = 0; i < 22; i++) tree(c, 60 + i * 108, 300, 110 + 110 * v[i], 424 + i, ['#64808a', '#c8d0c0', '#3f4f7a'], 0.4); form(c, rect(0, 292, 2400, 40), '#8c9a86'); }), 2400, -0.35 * x, 395);
  loop(ctx, layer('field', 1920, 420, (c) => { form(c, rect(-5, 0, 1930, 420), '#93a07c', sh(0, -20, 0, 260, '#ddd8a8', 0.8), sh(0, 440, 0, 220, '#47547a', 0.7)); const v = chances(425, 300); for (let i = 0; i < 150; i++) { const [px, py] = [v[i] * 1920, 20 + 210 * v[i + 150]]; form(c, [[px, py], [px + 5, py - 20], [px + 10, py]], i % 2 ? rgba('#f2ecc0', 0.6) : rgba('#47547a', 0.45)); } }), 1920, -x, 672);
  for (let i = -1; i < 9; i++) { const px = 960 + i * 540 - x + 270; if (px > -60 && px < 1980) { form(ctx, rect(px, 300, 13, 440), '#5a5a86'); form(ctx, rect(px - 52, 330, 117, 10), '#5a5a86'); } }
  ctx.save(); ctx.strokeStyle = rgba('#5a5a86', 0.8); ctx.lineWidth = 3; ctx.beginPath(); for (let i = -2; i < 9; i++) for (const d of [-46, 58]) { const px = 960 + i * 540 - x + 276 + d; ctx.moveTo(px, 332); ctx.quadraticCurveTo(px + 270, 392, px + 540, 332); } ctx.stroke(); ctx.restore();
  // the boards with what she said
  SIGNS.forEach((chunk, i) => {
    const px = 960 + i * GAP - x;
    if (px < -460 || px > 2380) return;
    const lean = 0.006 * Math.sin(t * 1.4 + i);
    form(ctx, [[px - 262, 748], [px + 292, 748], [px + 520, 790], [px - 60, 790]], rgba('#3a4474', 0.35));
    placed(ctx, px, 752, 1, lean, (c) => {
      stamp(c, 'c sign', 800, 620, signArt, -400, -600, 1, 1);
      c.save(); c.globalAlpha *= settle(380, 760, px); // a board that drives out of the picture is read already
      chunk.forEach(([w, at], k) => words(c, t, w.split(' ').map((word, n) => ({ w: word, t: wordAt(s, at, n) })), 0, -458 + k * 112, { size: w.length > 18 ? 84 : 100, align: 'center', color: INK }));
      c.restore();
      type(c, 'NIKISHA', 0, -224, { size: 32, align: 'center', color: '#fff6de', font: 'sans', weight: 700, sp: 3 });
    });
  });
  // the road and her car
  form(ctx, rect(-10, 768, 1940, 330), '#575a8a', sh(0, 760, 0, 900, '#b9b4cc', 0.75), sh(0, 1100, 0, 950, '#262a62', 0.8));
  form(ctx, rect(-10, 764, 1940, 9), '#efe4d0');
  for (let i = -1; i < 9; i++) { const px = ((i * 300 - x * 1.12) % 2400 + 2700) % 2400 - 240; form(ctx, [[px, 948], [px + 150, 948], [px + 142, 962], [px - 12, 962]], '#efe4d0'); }
  const [cx, cy] = [mix(720, 1010, lin(s.a - 0.5, s.b, t)), LANE + 44 + 3 * Math.sin(t * 11) * Math.min(1, 2 * (1 - lin(s.b - 0.4, s.b + 0.3, t)))];
  form(ctx, [[cx - 250, cy - 4], [cx + 250, cy - 4], [cx + 340, cy + 34], [cx - 180, cy + 34]], rgba('#1e2258', 0.5));
  ctx.drawImage(art('129c her car', 640, 330, (c) => { c.save(); c.translate(320, 305); c.scale(2.6, 2.6); car(c, 0, 0, 1, { body: ['#6fa08c', '#e6f2dc', '#24504c'] }); c.restore(); }, 1), cx - 320, cy - 305);
  nightfall(ctx, 960, 420, 1200, 0.74, '#1d2456');
  // grass close to us rushes past
  loop(ctx, layer('near grass', 2000, 200, (c) => { const v = chances(426, 300); for (let i = 0; i < 150; i++) { const [px, h] = [v[i] * 1980, 60 + 110 * v[i + 150]]; form(c, [[px, 200], [px + 12 * (v[i] - 0.3), 200 - h], [px + 13, 200]], i % 3 ? '#3c4a6c' : '#55678a'); } }), 2000, -1.9 * x, 940);
};
const wordAt = (s, phrase, n) => { // the n-th word of a line, spoken one after the other
  const from = s.w(phrase);
  const list = { 'I was grateful': [0, 0.12, 0.3], 'to receive': [0, 0.12, 0.5], but: [0, 0.28, 0.4], really: [0, 0.23, 0.57], 'it made': [0, 0.08, 0.31, 0.4], difference: [0, 0.49, 0.55, 0.71] }[phrase];
  return from + (list[n] ?? 0);
};
/** The map tips over and lies flat in the road of the next picture */
export const tipOver = {
  k: 'fn', lead: 0.45, dur: 1.1,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const k = s2(u);
    const [from, to] = [roadOnScreen(t, s), 860];
    after(ctx);
    ctx.save();
    ctx.globalAlpha *= 1 - lin(0.72, 1, u);
    ctx.translate(0, mix(from, to, k));
    ctx.scale(1, Math.max(0.02, Math.cos((Math.PI / 2) * k)));
    ctx.translate(0, -from);
    ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); // a sheet with edges, nothing of the land beyond the picture
    before(ctx);
    ctx.restore();
    return undefined;
  },
};

// ── 3.36, 3.37 · what stays on the board ──
const NOTE = [760, 150, 470, 330];
const corkArt = () => art('129c cork', 2700, 2100, (c) => { // origin −390 / −260
  c.drawImage(plate(2700, 1060, (x, y) => 0.24 + 0.6 * Math.exp(-((Math.hypot(x - 1380, (y - 560) * 1.2) / 900) ** 1.8)), [[0, '#5a3a4e'], [0.4, '#96664e'], [0.75, '#cf9c68'], [1, '#f0c890']], { grain: 0.4, seed: 431 }), 0, 0);
  form(c, rect(0, 1010, 2700, 50), '#6a4450', sh(0, 1004, 0, 1050, '#f0bd8a', 0.8));
  c.drawImage(plate(2700, 1040, (x, y) => 0.16 + 0.66 * Math.exp(-((Math.hypot((x - 1360) / 1.4, y - 380) / 560) ** 2)), [[0, '#2f2458'], [0.4, '#6a4a5e'], [0.72, '#b0785a'], [1, '#eab884']], { grain: 0.28, seed: 432 }), 0, 1060);
  const v = chances(433, 80);
  for (let i = 0; i < 40; i++) form(c, rect(v[i] * 2700, 1080 + 980 * v[i + 40], 200 + 260 * v[i], 3), rgba('#2f2458', 0.25));
}, 1);
const STORIES = [ // what falls: x, y, w, h, tilt, and what is on it
  [-60, 60, 390, 280, -0.05, (c) => { c.drawImage(skyPlate('story sky', 390, 280, [[0, '#3f6f96'], [0.5, '#f3c07c'], [1, '#fff0c4']], [80, 200, 170], 434), 0, 0); form(c, rect(0, 214, 390, 70), '#a5a06a'); form(c, rect(268, 62, 74, 152), '#ffe9b0'); personF(c, 190, 236, 156, { ...WHO.tomas, back: 1, away: 1, l: 0.7, r: 1 }); }],
  [330, 330, 370, 270, 0.06, (c) => { form(c, rect(0, 0, 370, 270), '#d9a582', sh(0, 0, 200, 270, '#ffe0bc', 0.9)); c.strokeStyle = '#3a2a6a'; c.lineWidth = 6; c.beginPath(); c.moveTo(20, 170); c.bezierCurveTo(120, 90, 230, 230, 350, 110); c.stroke(); for (let i = 0; i < 7; i++) form(c, (q) => q.ellipse(50 + i * 46, 146 + 26 * Math.sin(i * 1.9), 20, 9, i % 2 ? 0.8 : -0.8, 0, 7), '#4a3a80'); }],
  [1330, 80, 400, 290, 0.045, (c) => { form(c, rect(0, 0, 400, 290), '#8f8bb8', sh(0, 0, 0, 290, '#e2c8c0', 0.7)); form(c, [[50, 80], [360, 56], [384, 210], [30, 246]], '#efe0c0'); [[92, 116, 226], [104, 152, 190], [86, 190, 250]].forEach(([x, y, w]) => form(c, rect(x, y, w, 17), INK)); }],
  [1440, 430, 340, 250, -0.07, (c) => { form(c, rect(0, 0, 340, 250), '#343676', sh(0, 0, 100, 200, '#8d86c8', 0.6)); const v = chances(435, 120); for (let i = 0; i < 96; i++) form(c, (q) => q.arc(26 + (i % 12) * 26, 52 + Math.floor(i / 12) * 24, 8, 0, 7), ['#e0a06c', '#a8693f', '#6b4038'][Math.floor(v[i] * 3)]); }],
];
const pin = (c, x, y, tone = '#7a68c8') => { form(c, (q) => q.ellipse(x + 12, y + 14, 15, 9, 0.6, 0, 7), rgba('#3a2040', 0.45)); form(c, (q) => q.arc(x, y, 15, 0, 7), tone, orb(x - 5, y - 6, 15, '#ffffff', 0.85)); };
const noteArt = (c) => {
  const [, , w, h] = NOTE;
  form(c, rect(0, 0, w, h), '#efdfbd', sh(-10, -10, w * 0.6, h * 0.8, '#fffbec', 0.9), sh(w + 20, h + 20, w * 0.6, h * 0.5, '#a8928e', 0.6));
  ['“… I don’t really feel', 'like it made', 'a major difference', 'in my life.”'].forEach((line, i) => type(c, line, w / 2, 92 + i * 59, { size: 56, align: 'center', color: INK })); // cut any shorter it says the opposite
  type(c, 'NIKISHA', w / 2, 311, { size: 30, align: 'center', color: '#1f5c4c', font: 'sans', weight: 700, sp: 3 });
};
const PLATES = [[620, 1290, '#c9b8e0'], [1040, 1330, '#a9cbb4'], [1460, 1290, '#e6b98c']];
const boardCam = track((s) => [[s.a - 0.9, 995, 330, 1.62], [s.w('stayed') + 0.15, 990, 350, 1.12], [s.r('3.37') - 0.35, 985, 400, 1.0, (u) => u], [s.w('thousand') + 0.55, 1040, 1230, 1.08], [s.b + 0.8, 1020, 1250, 1.22, (u) => u]]);
export const pinboardShot = filmed(boardCam, (ctx, t, s) => {
  ctx.drawImage(corkArt(), -390, -260);
  STORIES.forEach(([x, y, w, h, tilt, draw], i) => {
    const at = s.w('stayed') - 0.25 + 0.17 * [0, 2, 1, 3][i];
    const loose = Math.max(0, t - at);
    const fall = 900 * loose * loose;
    if (fall > 1500) { pin(ctx, x + w / 2, y + 20); return; }
    ctx.save();
    ctx.beginPath(); ctx.rect(-400, -300, 2800, 1060); ctx.clip();
    placed(ctx, x + w / 2 + (i % 2 ? 60 : -60) * loose, y + 20 + fall, 1, tilt + (i % 2 ? 1 : -1) * 1.1 * loose, (c) => {
      c.translate(-w / 2, -20);
      form(c, rect(12, 18, w, h), rgba('#3a2040', 0.4));
      form(c, rect(-12, -12, w + 24, h + 24), '#f2e8d6');
      c.drawImage(art(`129c story ${i}`, w, h, draw, 1.4), 0, 0, w, h);
    });
    ctx.restore();
    pin(ctx, x + w / 2, y + 20);
  });
  const [nx, ny, nw, nh] = NOTE;
  placed(ctx, nx + nw / 2, ny + 22, 1, 0.022 * Math.sin(t * 1.7), (c) => { c.translate(-nw / 2, -22); form(c, rect(14, 20, nw, nh), rgba('#3a2040', 0.45)); stamp(c, 'c note Nikisha', nw, nh, noteArt, 0, 0, 1, 2); pin(c, nw / 2, 22, '#f0b73c'); });
  // three children's plates on the desk
  PLATES.forEach(([x, y, tone], i) => {
    form(ctx, (q) => q.ellipse(x + 26, y + 34, 196, 104, 0.06, 0, 7), rgba('#1e1848', 0.45));
    form(ctx, (q) => q.ellipse(x, y, 190, 104, 0, 0, 7), tone, sh(x - 180, y - 110, x + 60, y + 60, '#ffffff', 0.85), sh(x + 200, y + 120, x + 40, y + 30, '#4a3a78', 0.6));
    form(ctx, (q) => q.ellipse(x, y + 3, 132, 68, 0, 0, 7), '#f4ead8', sh(x + 130, y + 60, x - 20, y - 20, '#b9a6b0', 0.6));
    form(ctx, (q) => { q.ellipse(x - 236, y - 8, 17, 28, 0.1, 0, 7); q.roundRect(x - 241, y + 14, 11, 92, 5); }, '#dfe3f4', sh(x - 255, 0, x - 232, 0, '#ffffff', 0.8));
    if (i === 1) [[-60, 4], [-26, 22], [8, 30]].forEach(([dx, dy]) => form(ctx, (q) => q.arc(x + dx, y + dy, 6, 0, 7), rgba('#7aa88a', 0.6)));
  });
  // the envelope covers one of them
  const come = settle(s.w('thousand') - 0.1, s.w('and three') + 0.15, t);
  const at = [mix(1500, PLATES[1][0] + 4, come), mix(1960, PLATES[1][1] - 26, come)];
  const e = 0.05 * Math.sin(t * 0.9);
  if (come > 0) {
    halo(ctx, ...at, 330, P.amber, 0.5);
    placed(ctx, ...at, 1, mix(0.5, -0.05, come) + e * 0.2, (c) => { c.scale(1, 0.74); envelope(c, 0, 0, 390, { face: true, label: '$1,000', size: 150, glow: 0.3 }); });
    const back = settle(s.w('three kids') + 0.1, s.b + 0.3, t);
    const how = { look: WHO.you.look, pose: POSE.pat, yaw: 190, pitch: 2, roll: -36, l: 0.8, r: 0.4, top: 0.7, shade: 0.7 };
    const own = handAt(0, 0, 400, how).index;
    const tip = [at[0] + 150 + 420 * back, at[1] + 90 + 420 * back];
    hand(ctx, tip[0] - own[0], tip[1] - own[1], 400, { ...how, elbow: [tip[0] + 560, tip[1] + 900] });
  }
}, (t, s) => [960, 470, 1150, 0.62, '#1f1746']);
export const noteOutline = pinboardShot.on(rect(...NOTE));
/** The plate that got nothing: the camera goes into it */
export const plateOutline = pinboardShot.on(Array.from({ length: 28 }, (_, i) => [PLATES[0][0] + 128 * Math.cos((i * Math.PI) / 14), PLATES[0][1] + 3 + 66 * Math.sin((i * Math.PI) / 14)]));
