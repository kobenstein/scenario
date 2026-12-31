// Would they do less? A workshop in Berlin (3.60), an evening from above (3.61), a slider (3.62 to 3.64), the night shift (3.65, 3.66).
import { art, bk, blob, circlePts, clamp, form, H, halo, kf, lin, LOOK, mix, mixHex, orb, osc, P, personF, personS, personT, plate, q4, rgba, s2, sh, stage, type, W, words, xo } from '../../../../bausatz/index.mjs';
import { hand, POSE } from '../../../../bausatz/hands.mjs';
import { chances, crowd, placed, stamp, TONE, WHO } from './signs.mjs';
import { along, bulb, enamelSign, INK, line, onWall, rect, settle } from './s3b_parts.mjs';
import { masked } from './s4_parts.mjs';

// ── 3.60 · the bicycle workshop ──
const WHEEL = { x: 500, y: 520, r: 372 };
const shopArt = () => art('129d workshop', W + 160, H, (c) => {
  c.drawImage(plate(W + 160, H, (x, y) => 0.16 + 0.62 * Math.exp(-((Math.hypot((x - 1500) * 0.55, y - 330) / 560) ** 1.7)), [[0, '#17305a'], [0.45, '#3b6480'], [0.8, '#a7a48c'], [1, '#ecd19a']], { grain: 0.24, seed: 351 }), 0, 0);
  // white tiles up to the height of a man, brick above
  c.fillStyle = rgba('#122a50', 0.3);
  for (let y = 40, n = 0; y < 470; y += 26, n++) for (let x = (n % 2) * 34 - 40; x < W + 200; x += 68) if ((x * 5 + y) % 7 > 2) c.fillRect(x, y, 62, 3.5);
  form(c, rect(-10, 476, W + 200, 330), '#5f8590', sh(1600, 0, 700, 0, '#dfe0b8', 0.6), sh(0, 830, 0, 640, '#1f4060', 0.8));
  c.strokeStyle = rgba('#234a68', 0.45);
  c.lineWidth = 3;
  for (let x = 20; x < W + 160; x += 64) { c.beginPath(); c.moveTo(x, 480); c.lineTo(x, 806); c.stroke(); }
  for (let y = 540; y < 800; y += 64) { c.beginPath(); c.moveTo(0, y); c.lineTo(W + 160, y); c.stroke(); }
  form(c, rect(-10, 466, W + 200, 16), '#c9a25c');
  for (const x of [820, 1210, 1600]) { // the arched windows of the yard
    const arch = (q, grow) => { q.moveTo(x - grow, 452); q.lineTo(x - grow, 210); q.arc(x + 130, 210, 130 + grow, Math.PI, 0); q.lineTo(x + 260 + grow, 452); q.closePath(); };
    form(c, (q) => arch(q, 18), '#274a6a', sh(x + 280, 460, x + 100, 300, '#e9cf9a', 0.5));
    form(c, (q) => arch(q, 0), '#f3dca4', sh(x, 60, x + 180, 330, '#fffbe6', 0.9), sh(x + 300, 480, x + 90, 380, '#9fb39c', 0.7));
    c.fillStyle = '#274a6a';
    for (const dx of [82, 170]) c.fillRect(x + dx, 84, 8, 370);
    for (const y of [210, 330]) c.fillRect(x, y, 260, 8);
  }
  form(c, rect(-10, 800, W + 200, 300), '#4a5f78', sh(1500, 780, 1100, 1060, '#e6c890', 0.55), sh(0, H + 60, 0, 900, '#142c52', 0.85));
  // frames that wait on the wall
  for (const [x, y, k] of [[1130, 520, 0.9], [1480, 512, 0.9]]) placed(c, x, y, k, 0, (q) => { q.lineJoin = 'round'; line(q, [[0, 90], [60, 0], [170, 6], [190, 90], [100, 96], [60, 0]], '#c9742e', 11); line(q, [[100, 96], [170, 6]], '#c9742e', 11); line(q, [[0, 90], [100, 96]], '#c9742e', 9); });
}, 1);
const benchArt = (c) => {
  form(c, rect(0, 0, 900, 34), '#b07a44', sh(700, -20, 420, 20, '#ffe3a8', 0.8), sh(0, 44, 0, 16, '#4a3038', 0.7));
  for (const x of [60, 790]) form(c, rect(x, 34, 46, 200), '#6b4327', sh(x + 60, 0, x + 10, 0, '#d9a05c', 0.6));
  form(c, rect(560, -46, 120, 46), TONE.steel[0], sh(700, -60, 600, -10, TONE.steel[1], 0.8));
  form(c, rect(600, -84, 40, 40), TONE.steel[2]);
  for (let i = 0; i < 4; i++) form(c, rect(120 + i * 44, -50 - (i % 2) * 16, 30, 50 + (i % 2) * 16), ['#2f6f7a', '#c9742e', '#d9b45c', '#4a5fa0'][i], sh(180 + i * 44, 0, 120 + i * 44, 0, '#fff0c8', 0.4));
};
const wheelArt = (c) => {
  c.translate(400, 400);
  const r = WHEEL.r;
  c.lineWidth = 34;
  c.strokeStyle = '#0f1a3e';
  c.beginPath();
  c.arc(0, 0, r, 0, 7);
  c.stroke();
  for (const [colour, wide, from, to] of [['#5a78a4', 9, -0.9, 0.9], ['#f3dca4', 7, -0.6, 0.35]]) { c.strokeStyle = colour; c.lineWidth = wide; c.beginPath(); c.arc(0, 0, r + 6, from, to); c.stroke(); }
  c.strokeStyle = TONE.steel[0];
  c.lineWidth = 15;
  c.beginPath();
  c.arc(0, 0, r - 27, 0, 7);
  c.stroke();
  c.strokeStyle = TONE.steel[1];
  c.lineWidth = 6;
  c.beginPath();
  c.arc(0, 0, r - 30, -1.2, 1);
  c.stroke();
};
export const wheelOutline = circlePts(WHEEL.x, WHEEL.y, WHEEL.r - 36, 80);
export function shopShot(ctx, t, s) {
  const run = t - s.a;
  const far = -90 - 12 * run;
  ctx.drawImage(shopArt(), far, 0);
  for (let i = 0; i < 3; i++) { // the sun comes in through the windows
    const x = 820 + i * 390 + far;
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    form(ctx, [[x + 20, 110], [x + 240, 110], [x - 60 + 6 * run, 1010], [x - 420 + 6 * run, 1010]], rgba('#f0c878', 0.12), sh(x + 130, 80, x - 200, 940, '#ffe9b0', 0.18));
    ctx.restore();
  }
  // they go on working
  const saw = Math.sin(t * 6.2);
  const boxLoad = (c, x, y, w, h) => { form(c, rect(x - w / 2, y, w, h), '#b07a44', sh(x + w / 2 + 10, y, x - 20, y, '#ffe3a8', 0.7), sh(x - w / 2 - 10, 0, x, 0, '#5a3a34', 0.6)); };
  const step = 420 + 150 * run;
  personS(ctx, step + 330, 836, 470, { t, ...crowd(8), ph: (150 * run) / (0.6 * 470), amp: 1, arms: 'carry', load: boxLoad, l: 0.25, r: 1, shade: 0.7 });
  form(ctx, (q) => q.ellipse(1420 + far * 0.3, 1012, 470, 26, 0, 0, 7), rgba('#0f2448', 0.5));
  personS(ctx, 1250, 1010, 640, { t, ...WHO.crate, look: crowd(15).look, hair: 'bun', arms: 'desk', bow: 0.2 + 0.03 * saw, lean: -0.12, nod: -0.5, l: 0.25, r: 1, shade: 0.7 });
  placed(ctx, 1290, 748, 0.78, 0, (c) => {
    stamp(c, 'work bench', 900, 330, (q) => { q.translate(0, 90); benchArt(q); }, 0, -90, 1, 1.5);
    placed(c, 250 + 26 * saw, -26, 1, -0.06, (q) => { form(q, [[0, 0], [230, -6], [230, 6], [0, 22]], TONE.steel[0], sh(0, -8, 0, 12, TONE.steel[1], 0.9)); form(q, (k) => k.roundRect(-64, -18, 72, 50, 14), '#c9742e'); });
    for (let i = 0; i < 6; i++) { const age = (t * 1.7 + i / 6) % 1; form(c, (q) => q.arc(330 + 40 * Math.sin(i * 5), 20 + 190 * age ** 2, 5 * (1 - age * 0.5), 0, 7), rgba('#ffe3a8', 0.8 * (1 - age))); }
  });
  personS(ctx, 1836 - 10 * run, 1010, 620, { t: t + 1, ...crowd(11), flip: true, arms: 'pull', bow: 0.16 + 0.05 * Math.sin(t * 4.1), nod: -0.4, l: 1, r: 0.3 });
  // the sign on its two chains
  const drop = bk(lin(s.w('smaller') - 0.12, s.w('smaller') + 0.4, t), 1.1);
  const y = mix(-190, 190, drop);
  const swing = 0.02 * Math.sin(t * 2.2);
  for (const x of [820, 1330]) line(ctx, [[x, -20], [x + 40 * swing, y - 60]], '#1d3560', 7);
  enamelSign(ctx, 1075, y, 700, 176, '', { base: '#f0e2c0', lit: '#fffbe8', color: '#1d3560', rot: swing });
  placed(ctx, 1075, y, 1, swing, (c) => {
    words(c, t, [{ w: 'SMALLER', t: s.w('smaller') }, { w: 'TRIAL', t: s.w('trial') }], 0, 4, { size: 84, align: 'center', color: '#1d3560' });
    words(c, t, [{ w: 'GERMANY', t: s.w('Germany') }], 4, 58, { size: 38, font: 'sans', weight: 700, sp: 10, align: 'center', color: '#a8571f' });
  });
  // the wheel right in front of us goes on turning
  const spin = 2.1 * t;
  ctx.save();
  ctx.translate(WHEEL.x, WHEEL.y);
  for (let i = 0; i < 28; i++) {
    const a = spin + (i * Math.PI) / 14;
    const b = a + (i % 2 ? 0.28 : -0.28);
    line(ctx, [[30 * Math.cos(b), 30 * Math.sin(b)], [(WHEEL.r - 34) * Math.cos(a), (WHEEL.r - 34) * Math.sin(a)]], i % 7 === 0 ? '#fff3cf' : '#a9b8d8', 4);
  }
  placed(ctx, 0, 0, 1, 0.012 * Math.sin(spin), (c) => c.drawImage(art('129d wheel', 800, 800, wheelArt, 1), -400, -400));
  placed(ctx, 0, 0, 1, spin, (c) => form(c, [[-14, WHEEL.r - 60], [14, WHEEL.r - 60], [10, WHEEL.r - 14], [-10, WHEEL.r - 14]], '#c9742e'));
  form(ctx, (q) => q.arc(0, 0, 40, 0, 7), TONE.brass[0], sh(40, -40, -8, 10, TONE.brass[1], 0.9));
  form(ctx, (q) => q.arc(0, 0, 14, 0, 7), '#0f1a3e');
  ctx.restore();
  for (const side of [-1, 1]) form(ctx, [[WHEEL.x + side * 16, WHEEL.y - 6], [WHEEL.x + side * 34, WHEEL.y - 6], [WHEEL.x + side * 236, 1100], [WHEEL.x + side * 176, 1100]], '#13244a', sh(WHEEL.x + side * 236, 700, WHEEL.x + side * 90, 760, '#e9cf9a', side > 0 ? 0.6 : 0.2));
}

// ── 3.61 · the evening, straight from above ──
const EVENING = { left: 236, unit: 520, rows: [292, 612], high: 118 };
const groundArt = () => art('129d beer garden', W + 200, H + 100, (c) => {
  c.drawImage(plate(W + 200, H + 100, (x, y) => 0.14 + 0.42 * Math.exp(-(((y - 540) / 420) ** 2)) * (0.7 + 0.3 * Math.sin(x * 0.0065 + 1)), [[0, '#10244e'], [0.5, '#2f4a78'], [1, '#77708c']], { grain: 0.3, seed: 361 }), 0, 0);
  const random = chances(41, 600);
  for (let i = 0; i < 300; i++) form(c, (q) => q.ellipse(random[i] * (W + 200), random[i + 300] * (H + 100), 3 + 5 * random[(i * 3) % 600], 3, random[i] * 3, 0, 7), rgba(i % 2 ? '#8f8aa8' : '#142850', 0.5));
  // crowns of the chestnuts at the edges
  const crown = (x, y, r, seed) => { const v = chances(seed, 26); form(c, (q) => { for (let i = 0; i < 26; i++) { const a = i * 2.4; const d = r * Math.sqrt(i / 26); q.moveTo(x + d * Math.cos(a) + r * 0.32, y + d * Math.sin(a)); q.arc(x + d * Math.cos(a), y + d * Math.sin(a), r * (0.24 + 0.1 * v[i]), 0, 7); } }, '#1f4a50', sh(x, y + r * 1.2, x, y - r * 0.2, '#8fa060', 0.55), sh(x, y - r * 1.3, x, y - r * 0.2, '#0c2440', 0.8)); };
  crown(80, 40, 210, 3);
  crown(1980, 20, 240, 5);
  crown(2060, 1120, 260, 7);
  crown(520, 1190, 190, 9);
}, 1);
/** Somebody at a table, seen from above. dir 1 = sits below it and looks up */
const fromAbove = (c, look, hair, dir, reach) => {
  const [coat, lit, dark] = look.coat;
  const [skin] = look.skin;
  c.scale(1, dir);
  form(c, (q) => q.ellipse(10, 16, 58, 34, 0, 0, 7), rgba('#0a1a3c', 0.4));
  line(c, [[-42, 0], [-46, -34], [-24 , -58 - reach]], coat, 24);
  line(c, [[42, 0], [46, -34], [24, -62 + reach]], coat, 24);
  form(c, (q) => q.arc(-22, -64 - reach, 11, 0, 7), skin);
  form(c, (q) => q.arc(22, -68 + reach, 11, 0, 7), skin);
  form(c, (q) => q.ellipse(0, 4, 56, 32, 0, 0, 7), coat, sh(0, -36, 0, 8, lit, 0.7), sh(0, 44, 0, 8, dark, 0.8));
  form(c, (q) => q.ellipse(0, -18, 10, 12, 0, 0, 7), skin);
  form(c, (q) => q.ellipse(0, -2, 25, 27, 0, 0, 7), look.hair, sh(0, -34, 0, 2, '#d9a878', 0.55));
  if (hair === 'bun') form(c, (q) => q.arc(0, 18, 13, 0, 7), look.hair);
};
const boardsArt = (c) => { // one length of table with its two benches: 260 × 290, table in the middle
  for (const y of [22, 240]) form(c, rect(0, y, 254, 28), '#a86a3c', sh(0, y + (y < 100 ? 30 : -4), 0, y + 12, '#ffd9a0', 0.6));
  form(c, rect(4, 100, 256, 118), rgba('#0a1a3c', 0.45));
  form(c, rect(0, 86, 256, 118), '#d9954a', sh(0, 80, 0, 150, '#ffe3a0', 0.75), sh(0, 214, 0, 170, '#8a5030', 0.6));
  for (const y of [115, 145, 174]) line(c, [[0, y], [256, y]], rgba('#8a5030', 0.6), 3);
};
const tableTops = [(c) => { form(c, (q) => q.arc(0, 0, 21, 0, 7), P.cream, orb(-4, -6, 20, '#ffffff', 0.7)); form(c, (q) => q.arc(0, 0, 12, 0, 7), '#c9742e'); }, (c) => { form(c, (q) => q.arc(0, 0, 13, 0, 7), P.g2); form(c, (q) => q.arc(0, 0, 9, 0, 7), P.g0); }, (c) => { form(c, rect(-17, -17, 34, 34), '#6a9a9c', sh(-20, -20, 10, 10, '#dff3e8', 0.7)); line(c, [[-17, 0], [17, 0]], P.g2, 6); line(c, [[0, -17], [0, 17]], P.g2, 6); }];
/** How long both tables are, 1 = without the money */
const LENGTHS = (t, s) => [mix(1, 1.42, s2(lin(s.w('more of') - 0.1, s.w('friends') + 0.5, t))), mix(1, 2.32, s2(lin(s.w('more than') - 0.1, s.w('as much') + 0.35, t)))];
const tableRight = (length) => EVENING.left + length * EVENING.unit;
export const longTable = (t, s) => rect(EVENING.left, EVENING.rows[1] - EVENING.high / 2, LENGTHS(t, s)[1] * EVENING.unit, EVENING.high);
export function eveningShot(ctx, t, s) {
  const run = t - s.a;
  ctx.drawImage(groundArt(), -100 + 8 * run, -50 - 4 * run);
  const lengths = LENGTHS(t, s);
  EVENING.rows.forEach((y, row) => {
    halo(ctx, 760, y, 1000, P.amber, 0.42 + 0.03 * Math.sin(t * 1.7 + row), { flat: 0.3 });
    const right = tableRight(lengths[row]);
    const seg = EVENING.unit / 2;
    const count = Math.ceil(lengths[row] * 2 - 1e-6);
    ctx.save();
    if (row) ctx.globalAlpha *= 1 - lin(s.b - 0.42, s.b - 0.05, t); // they get up and leave the bare table
    ctx.beginPath();
    ctx.rect(EVENING.left - 40, y - 190, right - EVENING.left + 40, 380);
    ctx.clip();
    for (let i = count - 1; i >= 0; i--) {
      const last = i >= 2;
      const x = EVENING.left + i * seg + (last ? Math.min(0, right - (EVENING.left + (i + 1) * seg)) : 0); // a new length is pushed out from under the one before
      stamp(ctx, 'beer table', 260, 290, boardsArt, x, y - 145, 1, 1);
      for (const dir of [-1, 1]) for (const k of [0, 1]) {
        const n = row * 31 + i * 7 + k * 3 + (dir > 0 ? 11 : 0);
        const who = crowd(n);
        const reach = 9 * Math.sin(t * (1.6 + 0.1 * (n % 5)) + n);
        placed(ctx, x + 66 + k * 126 + 6 * Math.sin(n), y + dir * 106, 1, 0.05 * Math.sin(t * 1.1 + n), (c) => fromAbove(c, who.look, who.hair, dir, reach));
      }
      for (let k = 0; k < 4; k++) { // what they share goes from hand to hand
        const slide = row ? 22 * Math.sin(t * 1.9 + i + k * 2) : 0;
        placed(ctx, x + 34 + k * 62 + slide, y + (k % 2 ? 22 : -22), 1, 0, tableTops[(k + i * (row ? 2 : 1)) % 3]);
      }
    }
    ctx.restore();
  });
  // chalk on the gravel: as far as it goes without the money
  const mark = settle(s.a + 0.35, s.a + 0.9, t);
  ctx.save();
  ctx.setLineDash([22, 16]);
  line(ctx, [[tableRight(1), 124], [tableRight(1), mix(124, 748, mark)]], rgba(P.cream, 0.85), 6);
  ctx.restore();
  type(ctx, 'WITHOUT THE MONEY', tableRight(1) + 24, 150, { size: 32, font: 'sans', weight: 700, sp: 5, a: mark });
  words(ctx, t, [{ w: 'MORE', t: s.w('more of') }, { w: 'TIME', t: s.w('more of') + 0.16 }, { w: 'WITH', t: s.w('friends') - 0.15 }, { w: 'FRIENDS', t: s.w('friends') }], tableRight(1.42) + 56, 318, { size: 72 });
  words(ctx, t, [{ w: 'SPENT', t: s.w('spent') }, { w: 'ON', t: s.w('spent') + 0.14 }, { w: 'OTHERS:', t: s.w('spent') + 0.26 }, { w: 'MORE', t: s.w('more than') }, { w: 'THAN', t: s.w('than') }, { w: 'TWICE', t: s.w('twice') }], EVENING.left, 834, { size: 80 });
  // strings of lamps between us and them
  [[-40, 90, 1980, 210], [-60, 520, 1990, 470]].forEach(([x0, y0, x1, y1], row) => {
    const at = (u) => [mix(x0, x1, u), mix(y0, y1, u) + 70 * Math.sin(Math.PI * u) + 5 * Math.sin(t * 1.3 + u * 7 + row)];
    line(ctx, Array.from({ length: 30 }, (_, i) => at(i / 29)), '#0a1838', 5);
    for (let i = 0; i < 12; i++) { const [x, y] = at((i + 0.5) / 12); halo(ctx, x, y, 120, P.amber, 0.5 + 0.08 * Math.sin(t * 2 + i)); bulb(ctx, x, y, 12); }
  });
}

// ── 3.62 to 3.64 · the slider ──
const DESK = { top: 610, track: [330, 1360, 772], glass: [250, 70, 1420, 470] };
const CAFE = { floor: 540, counter: 430, door: [1228, 128, 196, 412] };
const cafeArt = () => art('129d cafe', 1500, 560, (c) => {
  c.drawImage(plate(1500, 560, (x, y) => 0.3 + 0.6 * Math.exp(-((Math.hypot((x - 620) * 0.6, y - 150) / 330) ** 2)), [[0, '#4a3560'], [0.5, '#a8684c'], [1, '#f2c27a']], { grain: 0.24, seed: 371 }), 0, 0);
  for (const y of [150, 236]) {
    form(c, rect(90, y, 980, 12), '#6b4327');
    const v = chances(y, 40);
    for (let i = 0; i < 26; i++) { const h = 26 + 34 * v[i]; form(c, (q) => q.roundRect(106 + i * 37, y - h, 26, h, 5), ['#f3e2bc', '#5f8a8c', '#c9742e', '#8a5a7c', '#d9b45c'][Math.floor(v[39 - i] * 5)], sh(100 + i * 37, 0, 126 + i * 37, 0, '#fff3d0', 0.4)); }
  }
  for (const x of [300, 640, 980]) { line(c, [[x, -10], [x, 60]], '#3a2140', 5); form(c, [[x - 46, 92], [x - 18, 58], [x + 18, 58], [x + 46, 92]], '#3a2140', sh(x, 100, x, 70, '#e2a263', 0.7)); halo(c, x, 100, 190, P.amber, 0.75); form(c, (q) => q.ellipse(x, 93, 26, 9, 0, 0, 7), P.g0); }
}, 1);
const counterArt = (c) => {
  form(c, rect(0, 30, 1130, 160), '#7a4a34', sh(560, 20, 560, 150, '#d98f56', 0.7), sh(0, 200, 0, 90, '#33204a', 0.8));
  for (let x = 40; x < 1130; x += 92) line(c, [[x, 60], [x, 190]], rgba('#33204a', 0.5), 4);
  form(c, rect(-12, 14, 1154, 26), '#e8bd84', sh(0, 8, 0, 30, '#fff0cc', 0.8));
  form(c, (q) => q.roundRect(860, -86, 210, 102, 14), TONE.steel[0], sh(850, -90, 980, -20, TONE.steel[1], 0.9), sh(1080, 20, 990, -20, TONE.steel[2], 0.8));
  for (const x of [906, 1010]) form(c, rect(x, -36, 26, 30), TONE.steel[2]);
};
const consoleArt = () => art('129d console', W, 480, (c) => {
  form(c, [[60, 0], [W - 60, 0], [W + 40, 480], [-40, 480]], '#34408c', sh(960, -10, 960, 170, '#a4a0cc', 0.7), sh(0, 520, 0, 190, '#141a56', 0.9));
  form(c, [[60, 0], [W - 60, 0], [W - 54, 12], [54, 12]], '#ffdca0');
  const [x0, x1] = DESK.track;
  form(c, (q) => q.roundRect(x0 - 34, 132, x1 - x0 + 68, 60, 30), '#1c246a', sh(0, 120, 0, 160, '#0a0f3c', 0.9), sh(0, 200, 0, 180, '#8088c8', 0.6));
  form(c, (q) => q.roundRect(x0 - 8, 153, x1 - x0 + 16, 18, 9), '#060926');
  for (let i = 0; i <= 10; i++) line(c, [[mix(x0, x1, i / 10), 206], [mix(x0, x1, i / 10), i % 5 ? 220 : 230]], rgba(P.cream, 0.8), i % 5 ? 4 : 6);
  form(c, (q) => q.roundRect(1470, 88, 270, 150, 18), '#232c78', sh(1460, 80, 1600, 160, '#8f96d4', 0.55));
}, 1);
/** The 40 hours again, as a row of lamps over the window. gone(i) 0..1 */
const hoursRow = (ctx, t, gone) => {
  form(ctx, (q) => q.roundRect(236, 12, 1448, 48, 10), '#1a2264', sh(0, 0, 0, 40, '#0c1140', 0.8));
  for (let i = 0; i < 40; i++) {
    const off = gone(i);
    const x = 250 + i * 35.6 + Math.floor(i / 8) * 0;
    form(ctx, rect(x, 21, 29, 30), mixHex('#f0c25e', '#2c367e', Math.round(off * 12) / 12), off < 0.5 ? sh(x, 14, x + 10, 44, P.g0, 0.7) : null);
    if (i % 8 === 7 && i < 39) line(ctx, [[x + 32, 16], [x + 32, 56]], rgba(P.cream, 0.6), 2.5);
  }
};
const push = (t, s) => kf(t, [[s.w('Would it') - 0.1, 0.1], [s.w('payment') - 0.1, 0.16, s2], [s.w('bigger') + 0.35, 0.68, s2], [s.w('never') + 0.2, 0.72, s2], [s.w('I think') + 0.2, 0.75, s2], [s.w('yes') + 0.2, 0.81, s2]]);
const APRON = '#4f9a94';
const apron = (c, u = 0) => { form(c, (q) => blob(q, [[-52, -770, 1], [52, -770, 1], [60, -640], [96, -590], [104, -330, 1], [-104, -330, 1], [-96, -590], [-60, -640]]), APRON, sh(-120, 0, 10, 0, '#d9f3df', 0.6), sh(130, 0, 40, 0, '#1f4a5a', 0.7)); form(c, rect(-50, -520, 100, 70), '#3d807e'); if (u < 0.02) { line(c, [[-50, -768], [-34, -822]], APRON, 10); line(c, [[50, -768], [34, -822]], APRON, 10); } };
export const quitDoor = rect(DESK.glass[0] + CAFE.door[0] - 40 + 8, DESK.glass[1] + CAFE.door[1] + 8 - 70 + 0, CAFE.door[2] - 16, CAFE.door[3] - 8);
export function sliderShot(ctx, t, s) {
  const run = t - s.a;
  ctx.fillStyle = '#1b2468';
  ctx.fillRect(-20, -20, W + 40, H + 40);
  form(ctx, rect(0, 0, W, 640), '#28327c', sh(960, 640, 960, 300, '#6a6ab0', 0.6));
  const [gx, gy, gw, gh] = DESK.glass;
  // through the glass: a cafe with four people at work
  ctx.save();
  ctx.beginPath();
  ctx.rect(gx, gy, gw, gh);
  ctx.clip();
  ctx.drawImage(cafeArt(), gx - 40, gy - 70 + 0);
  ctx.translate(gx - 40, gy - 70);
  const [dx, dy, dw, dh] = CAFE.door;
  const leaves = s.w('quit');
  const swing = q4(lin(leaves - 0.25, leaves + 0.35, t));
  form(ctx, rect(dx, dy, dw, dh), '#16246a', sh(dx + dw, dy, dx, dy + 200, '#5f86c8', 0.8));
  halo(ctx, dx + dw / 2, dy + 180, 260, '#9fc0ff', 0.55 * swing);
  form(ctx, [[dx, dy], [dx + dw * (1 - 0.86 * swing), dy + 16 * swing], [dx + dw * (1 - 0.86 * swing), dy + dh - 0 * swing], [dx, dy + dh]], '#7a4a44', sh(dx - 20, 0, dx + 160, 0, '#e2a263', 0.7));
  form(ctx, rect(dx - 14, dy - 14, dw + 28, 14), '#4a3048');
  form(ctx, rect(dx - 14, dy - 14, 14, dh + 20), '#4a3048');
  const off = s.w('would just') - 0.05; // the apron comes off
  const strip = s2(lin(off, off + 0.4, t));
  const walk = lin(leaves - 0.12, leaves + 1.5, t);
  [[190, 5], [470, 9], [745, 13]].forEach(([x, n], i) => {
    const busy = Math.sin(t * (2.3 + i * 0.4) + i * 2);
    placed(ctx, x + 10 * busy, 700, 0.42, 0, (c) => {
      personF(c, 0, 0, 1000, { t: t + i, ...crowd(n), arms: i === 1 ? 'carry' : 'hold', raise: 0.35 + 0.3 * busy, turn: 0.5 * busy, nod: -0.35, load: (q, lx, ly, w) => { form(q, (k) => k.roundRect(lx - w / 2, ly + 36, w, 20, 8), TONE.steel[0]); form(q, (k) => k.roundRect(lx - 40, ly - 20, 60, 56, 10), P.cream); }, l: 0.8, r: 0.8 });
      apron(c);
    });
  });
  const qx = 1116 + 210 * walk;
  if (walk < 1) placed(ctx, qx, 700, 0.42, 0, (c) => {
    const who = crowd(17);
    if (walk <= 0) personT(c, 0, 0, 1000, { t, ...who, u: 1 - lin(leaves - 0.5, leaves - 0.12, t), l: 1, r: 0.6 });
    else personS(c, 0, 0, 1000, { t, ...who, ph: (qx - 1116) / (0.6 * 420), amp: lin(0, 0.12, walk), l: 1, r: 0.6 });
    if (strip <= 0) apron(c);
  });
  if (strip > 0 && strip < 1) placed(ctx, mix(1116, 1050, strip), mix(700, 742, strip) - 90 * Math.sin(Math.PI * strip), 0.42, -0.5 * Math.sin(Math.PI * strip), (c) => { c.scale(1, mix(1, 0.3, strip)); apron(c, strip); });
  placed(ctx, 0, CAFE.counter - 14, 1, 0, (c) => stamp(c, 'cafe counter', 1300, 300, (q) => { q.translate(20, 100); counterArt(q); }, -20, -100, 1, 1));
  for (let i = 0; i < 3; i++) { const age = (t * 0.6 + i / 3) % 1; form(ctx, (q) => q.arc(930 + 14 * Math.sin(age * 5 + i), 330 - 90 * age, 9 + 16 * age, 0, 7), rgba('#fff0d8', 0.35 * Math.sin(Math.PI * age))); }
  const laid = s2(lin(off + 0.24, off + 0.5, t)); // it slides over the edge of the counter
  if (laid > 0) placed(ctx, 1050, CAFE.counter + 4, 0.42, 0, (c) => { c.scale(1, laid); form(c, (q) => blob(q, [[-90, -20, 1], [96, -20, 1], [84, 150], [30, 170], [-40, 150], [-84, 164]]), APRON, sh(0, -30, 0, 40, '#d9f3df', 0.8), sh(0, 190, 0, 90, '#1f4a5a', 0.7)); });
  ctx.restore();
  ctx.save();
  ctx.globalAlpha *= 0.1;
  form(ctx, [[gx + 180 + 20 * run, gy], [gx + 380 + 20 * run, gy], [gx + 160 + 20 * run, gy + gh], [gx - 40 + 20 * run, gy + gh]], '#eaf4ff');
  ctx.restore();
  ctx.strokeStyle = '#141b58';
  ctx.lineWidth = 22;
  ctx.strokeRect(gx, gy, gw, gh);
  ctx.strokeStyle = '#7f86c8';
  ctx.lineWidth = 4;
  ctx.strokeRect(gx + 11, gy + 11, gw - 22, gh - 22);
  // the hours: two are missing from the study, then more
  const u = push(t, s);
  const lost = 2 + 5 * lin(s.w('I think') - 0.1, s.w('yes') + 0.5, t);
  hoursRow(ctx, t, (i) => lin(0, 1, lost - (39 - i)));
  ctx.drawImage(consoleArt(), 0, DESK.top);
  const [x0, x1, ty] = DESK.track;
  const kx = mix(x0, x1, u);
  form(ctx, (q) => q.roundRect(x0 - 8, ty - 9, kx - x0 + 16, 18, 9), P.g2, sh(0, ty - 14, 0, ty + 4, P.g0, 0.8));
  halo(ctx, kx, ty, 150, P.amber, 0.45);
  const spoken = 1 - lin(s.w('Some') - 0.3, s.w('Some') + 0.1, t); // the words go before the camera turns to the door
  const label = (list, x, y, look) => { ctx.save(); ctx.globalAlpha *= spoken; words(ctx, t, list, x, y, look); ctx.restore(); };
  if (spoken > 0) label([{ w: 'BIGGER', t: s.w('bigger') }], 620, 716, { size: 76, align: 'center' });
  const never = bk(lin(s.w('never') - 0.05, s.w('never') + 0.2, t), 1.4);
  // the switch beside it
  form(ctx, (q) => q.roundRect(1530, 746, 150, 62, 31), mixHex('#0d1348', '#d79f38', Math.round(clamp(never) * 12) / 12), sh(0, 738, 0, 780, '#0a0f3c', 0.5));
  form(ctx, (q) => q.arc(mix(1561, 1649, never), 777, 27, 0, 7), P.cream, sh(mix(1561, 1649, never) + 30, 806, mix(1561, 1649, never), 776, '#8a86b0', 0.8));
  if (never > 0) halo(ctx, 1605, 777, 190, P.amber, 0.5 * clamp(never));
  if (spoken > 0) label([{ w: 'NEVER', t: s.w('never') }, { w: 'STOPS', t: s.w('stopped') }], 1605, 726, { size: 50, align: 'center', font: 'sans', weight: 700 });
  // the knob, and your hand that pushes it up
  form(ctx, (q) => q.roundRect(kx - 40, ty - 56 + 10, 84, 118, 18), rgba('#060926', 0.6));
  form(ctx, (q) => q.roundRect(kx - 42, ty - 60, 84, 116, 18), TONE.brass[0], sh(kx - 50, 0, kx + 6, 0, TONE.brass[1], 0.9), sh(kx + 60, 0, kx + 10, 0, TONE.brass[2], 0.8));
  line(ctx, [[kx, ty - 44], [kx, ty + 40]], TONE.brass[2], 7);
  hand(ctx, kx - 118, ty + 62 + osc(t, 3), 400, { look: LOOK.yellow, pose: POSE.pat, yaw: 90, roll: 70, l: 0.2, r: 0.6, top: 1, shade: 0.75, elbow: [kx - 900, ty + 760] });
}
/** 3.61 → 3.62: the long table comes down and is the slot of the slider */
export const tableToSlot = (from0, onSlot) => along({ dir: [0, 1], lead: 0.5, dur: 1.15, carry(ctx, u, share, t, s) {
  const from = from0(t, s);
  const [x0, x1, y] = DESK.track;
  const goal = onSlot(rect(x0 - 8, y - 9, mix(x0, x1, 0.1) - x0 + 16, 18), t);
  ctx.save();
  ctx.globalAlpha *= lin(0, 0.22, u) * (1 - lin(0.78, 1, u));
  const quad = from.map(([x, py], i) => [mix(x, goal[i][0], share), mix(py, goal[i][1], share)]);
  form(ctx, quad, mixHex('#d9954a', P.g2, Math.round(share * 12) / 12), sh(0, quad[0][1] - 5, 0, mix(quad[0][1], quad[3][1], 0.6), '#ffe9b0', 0.8));
  ctx.restore();
} });

// ── 3.65, 3.66 · the night shift ──
const AISLE = (t, s) => { const u = settle(s.a - 0.8, s.b + 0.5, t); return stage({ x: mix(-0.35, 0.1, u), h: mix(1.75, 1.5, u), d: mix(5.4, 4.3, u), yh: mix(500, 520, u), f: 1350 }); };
const shelfArt = () => art('129d night shelf', 2600, 520, (c) => {
  form(c, rect(0, 0, 2600, 520), '#1d2a66', sh(0, -10, 0, 240, '#5f7ac0', 0.5));
  const v = chances(77, 900);
  const tones = ['#c98f4a', '#7f6aa8', '#4f86a0', '#d9b48c', '#8a5a7c', '#5f8a8c', '#e2cf9a'];
  for (let row = 0; row < 4; row++) {
    const y = 122 + row * 126;
    let x = 14;
    for (let i = row * 160; x < 2570; i++) {
      const [w, h] = [34 + 46 * v[i % 900], 58 + 38 * v[(i * 3 + 5) % 900]];
      if (v[(i * 7) % 900] > 0.06) form(c, (q) => q.roundRect(x, y - h, w - 5, h, 4), tones[Math.floor(v[(i * 5 + 1) % 900] * 7)], sh(x - 4, y - h - 6, x + w * 0.7, y - h * 0.4, '#eef4ff', 0.5));
      if (i % 3 === 0) form(c, rect(x + 5, y - h * 0.62, w - 15, 14), rgba(P.cream, 0.75));
      x += w;
    }
    form(c, rect(0, y, 2600, 13), '#a9b8e4', sh(0, y + 16, 0, y + 4, '#33408a', 0.8));
    for (let k = 0; k < 24; k++) form(c, rect(30 + k * 108, y + 1, 40, 11), P.cream);
  }
}, 1);
const milk = (c, x, y, h) => { const w = h * 0.4; form(c, (q) => blob(q, [[x - w / 2, y, 1], [x - w / 2, y - h * 0.62], [x - w * 0.2, y - h * 0.82], [x - w * 0.18, y - h, 1], [x + w * 0.18, y - h, 1], [x + w * 0.2, y - h * 0.82], [x + w / 2, y - h * 0.62], [x + w / 2, y, 1]]), '#f1f3ff', sh(x + w * 0.7, 0, x, 0, '#8fa0d8', 0.7)); form(c, rect(x - w * 0.24, y - h * 1.03, w * 0.48, h * 0.12), '#4f86c8'); form(c, rect(x - w * 0.4, y - h * 0.46, w * 0.8, h * 0.24), '#c98f4a'); };
const DOOR_W = 1.25;
const fridgeArt = () => art('129d fridge', 2600, 540, (c) => {
  form(c, rect(0, 0, 2600, 540), '#dfe8ff', sh(0, 560, 0, 180, '#8fa6e4', 0.8));
  const one = 2600 / 12;
  for (let d = 0; d < 12; d++) {
    const x = d * one;
    for (let row = 0; row < 3; row++) { for (let i = 0; i < 4; i++) milk(c, x + 34 + i * 49, 176 + row * 156, 108); form(c, rect(x + 6, 176 + row * 156, one - 12, 9), '#7f92d0'); }
    form(c, [[x + 30, 0], [x + 90, 0], [x + 30, 540], [x - 10, 540]], rgba('#ffffff', 0.35));
    form(c, rect(x - 7, 0, 14, 540), '#33408a', sh(x - 8, 0, x + 6, 0, '#a9b8e4', 0.6));
    form(c, (q) => q.roundRect(x + one - 34, 190, 11, 150, 5), '#33408a');
  }
  form(c, rect(0, 0, 2600, 16), '#33408a');
  form(c, rect(0, 520, 2600, 20), '#33408a');
}, 1);
const FRIDGE = { x: 1.75, near: -2.6, far: 12.4 };
/** The open door of the refrigerator beside you, as it stands on the screen */
export const openFridge = (t, s) => { const S = AISLE(t, s); const [z0, z1] = [-1.35, -0.1]; return [S.pt(FRIDGE.x, 2.2, z1), S.pt(FRIDGE.x, 2.2, z0), S.pt(FRIDGE.x, 0.12, z0), S.pt(FRIDGE.x, 0.12, z1)]; };
export function aisleShot(ctx, t, s) {
  const S = AISLE(t, s);
  ctx.fillStyle = '#1a2460';
  ctx.fillRect(-10, -10, W + 20, H + 20);
  const [left, right, top] = [-1.75, FRIDGE.x, 3.1];
  const far = 12.4;
  const quad = (points) => points.map((p) => S.pt(...p));
  const near = 0.4 - S.d;
  form(ctx, quad([[left, top, near], [right, top, near], [right, top, far], [left, top, far]]), '#1a2460', sh(0, 0, 0, 420, '#33408a', 0.7));
  form(ctx, quad([[left, 0, far], [right, 0, far], [right, 0, near], [left, 0, near]]), '#3a4a92', sh(1500, 620, 760, 900, '#c9d6ff', 0.6), sh(0, 1100, 0, 800, '#1a2460', 0.7));
  form(ctx, quad([[left, 0, far], [left, top, far], [right, top, far], [right, 0, far]]), '#24307a', sh(960, 400, 960, 560, '#0f1a50', 0.7));
  onWall(ctx, S, shelfArt(), [left, near], [left, far], 0.1, 2.35);
  onWall(ctx, S, fridgeArt(), [right, FRIDGE.near], [right, far], 0.1, 2.3);
  form(ctx, quad([[right, 2.3, near], [right, 2.75, near], [right, 2.75, far], [right, 2.3, far]]), '#33408a', sh(1900, 0, 1000, 0, '#a9b8e4', 0.6));
  // the tubes hum, one of them badly
  for (let i = 0; i < 6; i++) {
    const z = -2 + i * 2.6;
    const on = i === 2 ? 0.75 + 0.25 * s2(0.5 + 0.5 * Math.sin(t * 5.1) * Math.sin(t * 1.7)) : 1;
    const tube = quad([[-0.22, top - 0.03, z], [0.22, top - 0.03, z], [0.22, top - 0.03, z + 1.5], [-0.22, top - 0.03, z + 1.5]]);
    form(ctx, tube, mixHex('#5a6ab4', '#eef4ff', Math.round(on * 8) / 8));
    const [hx, hy] = S.pt(0, top, z + 0.7);
    halo(ctx, hx, hy, 2.4 * S.k(z + 0.7), '#cfdcff', 0.34 * on, { flat: 0.45 });
    const [fx, fy] = S.pt(0, 0, z + 0.7);
    halo(ctx, fx, fy, 1.5 * S.k(z + 0.7), '#cfdcff', 0.2 * on, { flat: 0.2 });
  }
  // he puts the last carton down and goes home, away from us
  const go = s.w('nobody') - 0.15;
  const turned = lin(go, go + 0.4, t);
  const gone = lin(go + 0.36, s.w('apartment') + 0.4, t);
  const z = mix(1.4, 11.2, gone ** 1.15);
  const [fx, fy] = S.pt(mix(-0.55, 0.1, s2(gone)), 0, z);
  const h = 1.76 * S.k(z);
  const who = crowd(14);
  const stoop = (1 - settle(go - 0.35, go, t));
  form(ctx, (q) => q.ellipse(fx, fy, 0.24 * h, 0.03 * h, 0, 0, 7), rgba('#0f1a50', 0.5));
  const upright = (c) => personS(c, fx, fy, h, { t, ...who, flip: true, bow: (0.22 + 0.05 * Math.sin(t * 3)) * stoop, arms: 'carry', hold: stoop, nod: -0.3 * stoop, l: 0.8, r: 0.6 });
  if (turned <= 0) upright(ctx);
  else if (gone <= 0) {
    personT(ctx, fx, fy, h, { t, ...who, side: -1, back: 1, u: turned, l: 0.6, r: 0.8 });
    const still = 1 - lin(go, go + 0.17, t); // coat and legs change softly from one pose to the other
    if (still > 0) { ctx.save(); ctx.globalAlpha *= still; masked(ctx, rect(fx - h, fy - 1.2 * h, 2 * h, 1.4 * h), upright); ctx.restore(); }
  }
  else personF(ctx, fx, fy, h, { t, ...who, back: 1, ph: (z - 1.4) / (0.6 * 1.76), amp: lin(0, 0.06, gone) * (1 - lin(0.95, 1, gone)), l: 0.6, r: 0.8 });
  for (const [dx, dz, w] of [[-1.28, 1.2, 0.5], [-1.28, 1.75, 0.46]]) { const [cx, cy] = S.pt(dx, 0, dz); const k = S.k(dz); form(ctx, rect(cx - 0.05 * k, cy - w * k, w * k, w * k), '#b07a44', sh(cx + 0.6 * k, cy - w * k, cx + 0.1 * k, cy, '#e9dcc8', 0.7)); }
  // the sign over the aisle
  const pays = s.w('anymore') - 0.5;
  const [sx, sy0] = S.pt(-1.02, 2.5, 1.2);
  const sy = sy0 - 560 * (1 - bk(lin(s.w('night') - 0.35, s.w('night') + 0.1, t), 1.1));
  const k = S.k(1.2) / 210;
  placed(ctx, sx, sy, k, 0.012 * Math.sin(t * 1.4), (c) => {
    for (const x of [-250, 250]) line(c, [[x, -160], [x, -76]], '#7f92d0', 6);
    enamelSign(c, 0, 0, 640, 150, '', { base: '#24307a', lit: '#7f92d0' });
    words(c, t, [{ w: 'NIGHT', t: s.w('night') }, { w: 'SHIFT', t: s.w('shift') }], 0, 6, { size: 76, align: 'center' });
    if (t > pays - 0.2) {
      const up = xo(lin(pays, pays + 0.4, t));
      halo(c, 0, 40, 300, P.amber, 0.5 * up);
      words(c, t, [{ w: 'PAYS MORE NOW', t: pays }], 0, 52, { size: 38, font: 'sans', weight: 800, sp: 5, align: 'center', color: P.g2 });
    }
  });
  // the milk costs a little more: a new tag on the nearest door
  const flip = bk(lin(s.w('cost more') - 0.05, s.w('cost more') + 0.4, t), 1.2);
  const [tx, ty] = S.pt(right, 2.1, 0.35);
  if (flip > 0) placed(ctx, tx - 40, ty, 0.94, 0.035 * Math.sin(t * 2.2), (c) => {
    c.scale(1, Math.max(0.02, flip));
    form(c, (q) => q.roundRect(-150, 6, 316, 128, 12), rgba('#0f1a50', 0.45));
    form(c, (q) => q.roundRect(-158, 0, 316, 124, 12), P.g2, sh(-160, -10, 60, 90, P.g0, 0.8));
    type(c, 'COSTS MORE', 0, 82, { size: 66, align: 'center', color: INK });
  });
  // you take it anyway
  const come = settle(s.w('apartment') - 0.55, s.w('live with') + 0.05, t);
  if (come > 0) {
    const open = q4(lin(s.w('I could live') - 0.35, s.w('I could live') + 0.3, t));
    const mouth = openFridge(t, s);
    halo(ctx, (mouth[0][0] + mouth[1][0]) / 2, 520, 620, '#fff1cc', 0.75 * open);
    form(ctx, mouth, rgba('#fff3cf', 0.5 * open), sh(mouth[1][0], 0, mouth[0][0], 0, '#fffbe6', 0.8 * open));
    const height = 1010;
    const x = mix(-260, 1120, come);
    const take = s2(lin(s.w('live with') - 0.1, s.w('that.') + 0.1, t));
    const carries = (c, lx, ly, w, h) => { c.save(); c.globalAlpha *= lin(0, 0.3, take); milk(c, lx + 34 + 300 * (1 - take), ly + h + 26 - 60 * (1 - take), 210); c.restore(); }; // out of the light into the hand
    personS(ctx, x, 1172, height, { t, ...WHO.you, ph: (x - 1120) / (0.6 * height), amp: 1 - lin(0.84, 1, come), arms: 'carry', hold: s2(lin(0.72, 1, come)), load: take > 0 ? carries : null, nod: mix(0.1, -0.35, take), l: 0.15, r: 1, front: 0.7 });
  }
}
