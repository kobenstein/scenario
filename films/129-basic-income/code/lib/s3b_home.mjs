// LeAndra's sofa: from behind, in the half-dark (3.88 to 3.90), her house, the only one that is lit (3.91, 3.92), and everybody on the sofa (3.94).
import { art, bk, blob, form, H, halo, lin, LOOK, mix, mixHex, orb, osc, P, personF, personS, plate, q4, rgba, s2, sh, type, W, xo } from '../../../../bausatz/index.mjs';
import { hand, POSE } from '../../../../bausatz/hands.mjs';
import { car, chances, crowd, glassDoor, placed, sofa, stamp, TONE, WHO } from './signs.mjs';
import { along, bulb, INK, line, rect, room, settle } from './s3b_parts.mjs';

// ── 3.88 to 3.90 · six months ──
const TEAL = ['#2c7f8c', '#a6f0e6', '#12384f'];
const backArt = (c) => { // the sofa from behind: one long back, two arms, short feet. 1500 × 460
  for (const x of [90, 1390]) form(c, rect(x, 420, 34, 46), '#2a1c3c');
  form(c, (q) => blob(q, [[20, 430, 1], [4, 250], [30, 150], [90, 130], [140, 30], [240, 4], [750, -4], [1260, 4], [1360, 30], [1410, 130], [1470, 150], [1496, 250], [1480, 430, 1]]), TEAL[0], sh(0, -20, 0, 120, TEAL[1], 0.55), sh(0, 470, 0, 200, TEAL[2], 0.85), sh(1560, 0, 900, 0, TEAL[2], 0.6));
  for (const x of [510, 990]) line(c, [[x, 30], [x, 420]], rgba(TEAL[2], 0.7), 6);
  line(c, [[40, 404], [1460, 404]], rgba(TEAL[1], 0.35), 4);
};
const blanketArt = (c) => { // folded over the back of the sofa, knitted
  c.translate(20, 20);
  const outline = (q) => blob(q, [[10, 10, 1], [150, -4], [330, 2], [478, 12, 1], [490, 150], [482, 306, 1], [330, 316], [160, 304], [2, 312, 1], [-4, 160]]);
  form(c, outline, '#d98f4a', sh(-20, -20, 200, 170, '#ffe2a4', 0.8), sh(500, 340, 260, 160, '#7a3f3c', 0.7));
  c.save();
  c.beginPath();
  outline(c);
  c.clip();
  for (let i = 0; i < 7; i++) form(c, rect(-10, 18 + i * 46, 520, 14), ['#f3dfb4', '#a8573c'][i % 2]);
  c.restore();
  for (let i = 0; i < 26; i++) line(c, [[8 + i * 19, 308], [6 + i * 19 + 5 * Math.sin(i * 2), 346]], i % 2 ? '#f3dfb4' : '#d98f4a', 6);
};
const SOFA_BACK = { x: 830, y: 1010, k: 1.02 };
export const turning = { back: false };
const sofaBehind = (ctx, x, y, k, wide = 1) => placed(ctx, x, y, k, 0, (c) => {
  c.scale(wide, 1);
  stamp(c, 'sofa from behind', 1520, 490, (q) => { q.translate(10, 14); backArt(q); }, -760, -474, 1, 1.5);
  stamp(c, 'knitted blanket', 540, 390, blanketArt, -330, -486, 1, 1.5);
});
/** 3.87 → 3.88: the sofa turns its back to us while the light goes */
export const sofaTurns = (from, onBack, flag, to) => ({ k: 'fn', lead: 0.5, dur: 1.15, fn(ctx, u, before, after, t, s) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const share = q4(u);
  flag.gone = true;
  turning.back = true;
  before(ctx);
  ctx.save();
  ctx.globalAlpha *= s2(lin(0.15, 0.85, u));
  after(ctx);
  ctx.restore();
  flag.gone = false;
  turning.back = false;
  const [x0, y0, w0] = from(t, s);
  const { x: x1, y: y1, k: k1 } = onBack(t);
  const [x, y, w] = [mix(x0, x1, share), mix(y0, y1, share), mix(w0, 1480 * k1, share)];
  const wide = Math.max(0.46, Math.abs(Math.cos(Math.PI * share)));
  const behind = lin(0.46, 0.54, share);
  if (behind < 1) placed(ctx, x, y, 1, 0, (c) => { c.scale(wide, 1); sofa(c, 0, 0, w, { den: 1.5 }); });
  if (behind > 0) { ctx.save(); ctx.globalAlpha *= behind; sofaBehind(ctx, x, y, w / 1480, wide); ctx.restore(); }
  ctx.save();
  ctx.globalAlpha *= s2(lin(0.15, 0.85, u));
  monthsNight(ctx, t, to.s);
  ctx.restore();
  return undefined;
} });
export const behindAt = () => SOFA_BACK;
export const sofaBack = () => { const { x, y, k } = SOFA_BACK; return [[x - 640 * k, y - 440 * k], [x + 640 * k, y - 440 * k], [x + 740 * k, y - 20], [x - 740 * k, y - 20]]; };
const STRIPS = 6;
const strip = (i, slip = 0) => { const x = 250 + i * 262 + slip; return [[x + 70, 70], [x + 214, 86], [x + 120, 560], [x - 24, 540]]; };
/** Light and dark over the whole room */
function monthsNight(ctx, t, s) {
  const over = settle(s.w('five') + 0.05, s.w('five') + 0.7, t);
  const glow = [0, 1, 2, 3, 4].reduce((sum, i) => { const at = s.w('six months') - 0.1 + i * 0.36; return sum + settle(at, at + 0.4, t); }, 0) / 5;
  halo(ctx, SOFA_BACK.x - 40, 560, 900, '#ffc878', 0.22 * glow * (1 - 0.6 * over), { flat: 0.5 });
  ctx.fillStyle = rgba('#14143f', 0.3 * (1 - glow) + 0.2 * over);
  ctx.fillRect(0, 0, W, H);
}
export function monthsShot(ctx, t, s) {
  const run = lin(s.a - 0.8, s.b + 0.8, t);
  const lit = (i) => { const at = s.w('six months') - 0.1 + i * 0.36; return i < 5 ? settle(at, at + 0.4, t) : 0; };
  const over = settle(s.w('five') + 0.05, s.w('five') + 0.7, t);
  ctx.drawImage(room('months', [900, 300], 1000, [[0, '#17174e'], [0.5, '#3a3478'], [1, '#6a5490']], { seed: 388, flat: 0.8 }), 0, 0);
  form(ctx, rect(0, 850, W, 240), '#1d1d58', sh(800, 840, 800, 990, '#6a5490', 0.5));
  form(ctx, rect(0, 828, W, 24), '#2c2a6c', sh(0, 824, 0, 846, '#8a78b0', 0.5));
  const drawn = settle(s.w('six months') - 0.35, s.w('six months') + 0.2, t);
  for (let i = 0; i < STRIPS; i++) {
    const q = strip(i, 10 * run);
    const a = lit(i);
    if (i < 5) form(ctx, q, rgba('#8a78c0', 0.16 * drawn));
    if (a > 0) {
      const fade = 1 - 0.3 * over;
      form(ctx, q, rgba('#e9a45c', 0.86 * a * fade), sh(q[0][0], 60, q[2][0], 560, '#ffe6a8', 0.85 * a * fade));
      halo(ctx, q[0][0] + 20, 300, 260, '#ffc878', 0.34 * a * fade);
      form(ctx, [[q[3][0] - 60, 856], [q[2][0] - 60, 856], [q[2][0] - 130, 960], [q[3][0] - 130, 960]], rgba('#e9a45c', 0.25 * a * fade));
      for (const v of [0.34, 0.67]) line(ctx, [[mix(q[0][0], q[3][0], v), mix(70, 540, v)], [mix(q[1][0], q[2][0], v), mix(86, 560, v)]], rgba('#3a3478', 0.75 * a), 9);
    }
    if (i === 5 && drawn > 0) { ctx.save(); ctx.globalAlpha *= drawn * (0.35 + 0.65 * over); ctx.setLineDash([22, 18]); line(ctx, [...q, q[0]], '#d9cfee', 5); ctx.restore(); }
  }
  const { x, y, k } = SOFA_BACK;
  form(ctx, (q) => q.ellipse(x + 30, y + 14, 800 * k, 40, 0, 0, 7), rgba('#0c0d3a', 0.6));
  if (!turning.back) sofaBehind(ctx, x, y, k);
  if (!turning.back) monthsNight(ctx, t, s);
}

// ── 3.91, 3.92 · the only house in the family ──
const HOUSE = { x: 1180, y: 560 };
export const WINDOW = [1254, 450, 198]; // the big window as a 16:9 rectangle
const hillside = () => art('129d her street', W + 240, H + 60, (c) => {
  c.translate(120, 30);
  c.save(); c.translate(-120, -30); c.drawImage(plate(W + 240, H + 60, (x, y) => 0.12 + 0.8 * Math.exp(-(((y - 330) / 250) ** 2)) * (0.45 + 0.55 * Math.exp(-(((x - 1300) / 800) ** 2))), [[0, '#1c2064'], [0.4, '#5a4a94'], [0.72, '#d08a78'], [1, '#f8cd88']], { grain: 0.24, seed: 391 }), 0, 0); c.restore();
  // hills with houses whose windows are dark
  const v = chances(391, 200);
  const small = (x, y, k, n) => placed(c, x, y, k, 0, (q) => {
    const [w, h] = [150 + 50 * v[n % 200], 100 + 40 * v[(n + 50) % 200]];
    form(q, rect(-w / 2, -h, w, h), '#3a3a80', sh(w * 0.7, 0, -w * 0.1, 0, '#b07a88', 0.55), sh(0, 10, 0, -h * 0.6, '#1f2060', 0.6));
    form(q, [[-w / 2 - 14, -h + 3], [-w * 0.1, -h - 66], [w / 2 + 14, -h + 3]], '#26276a', sh(w * 0.6, -h - 40, 0, -h, '#c98a88', 0.5));
    for (const wx of [-w * 0.34, w * 0.12]) form(q, rect(wx, -h + 32, 34, 36), '#191b56');
    form(q, rect(w * 0.22, -h - 62, 18, 40), '#26276a');
  });
  form(c, [[-140, 330], [300, 286], [760, 330], [1240, 270], [1700, 310], [W + 140, 270], [W + 140, 700], [-140, 700]], '#4a4490', sh(1300, 260, 1300, 460, '#d9968a', 0.55));
  for (let i = 0; i < 15; i++) small(-60 + i * 146 + 30 * v[i], 352 + 26 * Math.sin(i * 1.4), 0.52, i);
  form(c, (q) => { blob(q, [[-140, 470], [300, 430], [800, 470], [1300, 420], [1800, 450], [W + 150, 430]], { close: false }); q.lineTo(W + 150, 1200); q.lineTo(-140, 1200); q.closePath(); }, '#3c3a84', sh(1200, 410, 1200, 640, '#c08a8c', 0.5));
  for (const [i, x] of [40, 330, 610, 1690, 1950].entries()) small(x, [520, 500, 512, 500, 520][i], 0.95, i + 30);
  form(c, (q) => { blob(q, [[-140, 640], [400, 596], [900, 584], [1400, 578], [1800, 600], [W + 150, 640]], { close: false }); q.lineTo(W + 150, 1200); q.lineTo(-140, 1200); q.closePath(); }, '#34367c', sh(1200, 580, 1200, 900, '#e2a878', 0.6), sh(0, 1140, 0, 860, '#171a58', 0.8));
  // roads from everywhere to one door
  for (const [points, w0, w1] of ROADS) road(c, points, w0, w1);
  for (const [i, x] of [150, 470].entries()) small(x, 760 + i * -26, 1.5, i + 60);
  small(1840, 790, 1.6, 70);
}, 1);
const bez = ([a, b, c, d], u) => { const n = 1 - u; return [0, 1].map((i) => n * n * n * a[i] + 3 * n * n * u * b[i] + 3 * n * u * u * c[i] + u * u * u * d[i]); };
const ROADS = [
  [[[-160, 1010], [500, 1010], [760, 760], [1080, 690]], 150, 54],
  [[[W + 160, 990], [1700, 960], [1560, 760], [1250, 690]], 150, 54],
  [[[930, 1160], [980, 960], [1240, 860], [1160, 690]], 170, 54],
  [[[-160, 590], [300, 560], [760, 660], [1080, 690]], 26, 50],
];
const road = (c, points, w0, w1) => {
  const side = (dir) => Array.from({ length: 31 }, (_, i) => { const u = i / 30; const [x, y] = bez(points, u); const [x2, y2] = bez(points, Math.min(1, u + 0.01)); const [x1, y1] = bez(points, Math.max(0, u - 0.01)); const l = Math.hypot(x2 - x1, y2 - y1) || 1; const w = mix(w0, w1, u) / 2; return [x - (dir * (y2 - y1) * w) / l, y + (dir * (x2 - x1) * w * 0.55) / l]; });
  form(c, [...side(1), ...side(-1).reverse()], '#5a5296', sh(1160, 700, 1160, 1080, '#e9b088', 0.75));
};
const homeArt = (c) => { // 620 × 470, origin at the middle of its foot
  c.translate(330, 440);
  const wall = ['#d9964e', '#ffe6a6', '#8a4a3c'];
  form(c, rect(-290, -250, 580, 250), wall[0], sh(-310, -200, 60, -60, wall[1], 0.75), sh(0, 30, 0, -90, wall[2], 0.6));
  for (let y = -226; y < 0; y += 24) line(c, [[-288, y], [288, y]], rgba('#8a4a3c', 0.35), 2.5);
  form(c, [[-326, -244], [-190, -386], [196, -386], [326, -244]], '#7a3f4c', sh(-300, -400, 40, -250, '#f0a878', 0.7), sh(0, -230, 0, -300, '#3a2050', 0.7));
  form(c, rect(150, -424, 52, 90), '#a8573c', sh(140, 0, 190, 0, '#ffcf98', 0.6));
  form(c, rect(-196, -186, 104, 190), '#fff0c0'); // the open door
  form(c, [[-196, -186], [-240, -168], [-240, 12], [-196, 4]], '#5a8a94', sh(-250, 0, -200, 0, '#d9f0e8', 0.5));
  form(c, rect(-208, -198, 128, 14), '#fff3d4');
  form(c, rect(60, -158, 224, 124), '#fff3d4');
  form(c, [[-250, 0], [-40, 0], [-20, 16], [-270, 16]], '#c9a08c');
  form(c, [[-270, 16], [-20, 16], [0, 32], [-290, 32]], '#a87a7c');
};
const inside = () => art('129d her window', 384, 216, (c) => { // what you see through the big window: they are all there
  form(c, rect(0, 0, 384, 216), '#f0b45c', sh(190, -20, 190, 180, '#fff0b8', 0.9));
  c.drawImage(art('129d window sofa', 400, 170, (q) => sofa(q, 200, 160, 330, { blanket: true }), 2), -10, 60, 400, 170);
  for (const [i, x] of [70, 118, 160, 206, 250, 300].entries()) personF(c, x, 250, 190 + 14 * (i % 3), { t: i, ...crowd(i * 5 + 1), l: 0.6, r: 0.6 });
  line(c, [[192, 0], [192, 24]], '#5a3044', 3); form(c, [[172, 36], [184, 22], [200, 22], [212, 36]], '#a8573c');
}, 2);
const CAM = (t, s) => { const back = q4(lin(s.a - 0.4, s.w('only one') + 1.1, t)); const push = s2(lin(s.w('where') - 0.2, s.b + 0.45, t)); const z = mix(mix(3.4, 1, back), 1.75, push) + 0.03 * lin(s.a, s.b, t); return { z, x: mix(mix(1353, 1180, back), 1290, push), y: mix(mix(505, 560, back), 520, push) }; };
const onHill = (t, s, [x, y]) => { const c = CAM(t, s); return [c.x + (x - c.x) * c.z, c.y + (y - c.y) * c.z]; };
export const herWindow = (t, s) => { const [x, y, w] = WINDOW; return rect(0, 0, 1, 1).map(([u, v]) => onHill(t, s, [x + u * w, y + (v * w * H) / W])); };
export const herWindowRect = (t, s) => { const [a, b] = herWindow(t, s); return [a[0], a[1], b[0] - a[0]]; };
const dish = (q, lx, ly, w) => { form(q, (g) => blob(g, [[lx - w * 0.5, ly + 30, 1], [lx + w * 0.5, ly + 30, 1], [lx + w * 0.34, ly + 104], [lx - w * 0.34, ly + 104]]), '#e9e0cc', sh(lx - w * 0.6, 0, lx + w * 0.3, 0, '#ffffff', 0.7)); form(q, (g) => g.ellipse(lx, ly + 30, w * 0.5, 22, 0, 0, 7), '#c9742e', orb(lx - 20, ly + 24, 70, '#ffd27a', 0.8)); };
export function houseShot(ctx, t, s) {
  const cam = CAM(t, s);
  ctx.save();
  ctx.translate(cam.x * (1 - cam.z), cam.y * (1 - cam.z));
  ctx.scale(cam.z, cam.z);
  ctx.drawImage(hillside(), -120, -30, W + 240, H + 60);
  const { x, y } = HOUSE;
  halo(ctx, x, y - 90, 760, '#ffc870', 0.5 + 0.03 * Math.sin(t * 2));
  // light falls out of the door and the window over the grass
  form(ctx, [[x - 80, y + 60], [x + 10, y + 60], [x - 20, y + 330], [x - 330, y + 330]], rgba('#ffe0a0', 0.24));
  form(ctx, [[x + 80, y + 40], [x + 300, y + 40], [x + 480, y + 250], [x + 90, y + 250]], rgba('#ffe0a0', 0.2));
  stamp(ctx, 'her house', 660, 480, homeArt, x - 330, y - 440 + 40, 1, 3);
  ctx.drawImage(inside(), WINDOW[0], WINDOW[1], WINDOW[2], (WINDOW[2] * H) / W);
  ctx.strokeStyle = '#7a3f4c';
  ctx.lineWidth = 5;
  ctx.strokeRect(WINDOW[0], WINDOW[1], WINDOW[2], (WINDOW[2] * H) / W);
  halo(ctx, WINDOW[0] + 99, WINDOW[1] + 56, 210, '#ffe6a4', 0.5);
  halo(ctx, x - 144, y - 40, 170, '#ffe6a4', 0.6);
  // smoke
  for (let i = 0; i < 5; i++) { const age = (t * 0.22 + i / 5) % 1; form(ctx, (q) => q.arc(x + 176 + 46 * age + 8 * Math.sin(age * 9), y - 390 - 130 * age, 10 + 30 * age, 0, 7), rgba('#ffe2c4', 0.32 * Math.sin(Math.PI * age))); }
  // cars on every road, the first ones already stand there; from them people come with bowls
  const things = [];
  const paint = [['#6f86c8', '#e6ecff', '#2b3576'], ['#a8573c', '#ffd9a8', '#4a2440'], ['#4f8f90', '#dff3e8', '#1f3f58'], ['#8a6aa8', '#f0dcf0', '#3a2a66'], ['#c9a05c', '#fff0c8', '#6a4030']];
  ROADS.forEach(([points, w0], r) => {
    for (let i = 0; i < 3; i++) {
      const u = Math.min([0.8, 0.8, 0.72, 0.55][r] - i * 0.25, 0.06 - i * 0.3 + 0.13 * r + 0.27 * Math.max(0, t - s.a + 0.7));
      if (u < 0.005) continue;
      const [cx, cy] = bez(points, u);
      const flip = bez(points, u + 0.01)[0] < cx;
      const k = w0 < 40 ? mix(0.34, 0.9, u) : mix(1.9, 0.92, u ** 0.8);
      things.push({ y: cy, draw() {
        const dir = flip ? -1 : 1;
        halo(ctx, cx + dir * 126 * k, cy - 14 * k, 110 * k, '#ffe6a4', 0.55, { flat: 0.5 });
        form(ctx, (q) => q.ellipse(cx, cy + 2, 112 * k, 9 * k, 0, 0, 7), rgba('#12154c', 0.55));
        car(ctx, cx, cy, k, { body: paint[(r * 3 + i) % 5], lights: 1, flip });
      } });
    }
  });
  const v = chances(392, 40);
  for (let i = 0; i < 9; i++) {
    const from = [x - 480 + 1000 * v[i], y + 190 + 80 * v[i + 10]];
    const to = [x - 134 + 40 * (v[i + 20] - 0.5), y + 60];
    const u = (t - s.w('house') + 0.1 - 1.9 * v[i + 30]) / 2.9;
    if (u <= 0 || u >= 1) continue;
    const [px, py] = [mix(from[0], to[0], u), mix(from[1], to[1], u ** 0.85)];
    const h = mix(196, 150, u);
    things.push({ y: py, draw() {
      ctx.save();
      ctx.globalAlpha *= lin(0, 0.08, u) * (1 - lin(0.92, 1, u));
      form(ctx, (q) => q.ellipse(px, py, 0.17 * h, 0.03 * h, 0, 0, 7), rgba('#12154c', 0.5));
      const pose = { t: t + i, ...crowd(i * 3 + 4), ph: (u * 420) / (0.6 * h), amp: 0.85, load: dish, arms: 'carry', l: 0.7, r: 1 };
      if (Math.abs(to[0] - from[0]) > 150) personS(ctx, px, py, h, { ...pose, flip: to[0] < from[0] });
      else personF(ctx, px, py, h, { ...pose, back: 1, amp: 0.4 });
      ctx.restore();
    } });
  }
  // LeAndra stands beside her open door
  things.push({ y: y + 58, draw: () => personF(ctx, x - 262, y + 66, 164, { t, ...WHO.leandra, turn: 0.3 + 0.2 * Math.sin(t), arms: 'reach', raise: 0.5 + 0.35 * Math.sin(t * 3.4), l: 0.3, r: 1 }) });
  things.sort((a, b) => a.y - b.y).forEach(({ draw }) => draw());
  ctx.restore();
}

// ── 3.94 · everybody on it ──
export const SEAT = [500, 330, 760]; // the back rest, where the recording closes
const SOFA_NOW = { x: 850, y: 905, w: 1580 };
export const backRest = () => [[190, 400], [1510, 400], [1510, 660], [190, 660]];
export function familyShot(ctx, t, s) {
  const run = lin(s.a, s.b + 0.8, t);
  ctx.drawImage(room('family', [820, 420], 1000, [[0, '#4a2440'], [0.42, '#a8583c'], [0.78, '#e2a254'], [1, '#ffdf98']], { seed: 394, flat: 0.85 }), 0, 0);
  for (const [x, y, w, h, c1] of [[210, 60, 170, 130, '#4f8f90'], [430, 90, 120, 150, '#6a4a7c'], [980, 56, 190, 140, '#c9742e'], [1240, 92, 130, 130, '#4a5fa0']]) { form(ctx, rect(x + 8, y + 10, w, h), rgba('#4a2440', 0.4)); form(ctx, rect(x, y, w, h), '#f3dfb4'); form(ctx, rect(x + 14, y + 14, w - 28, h - 28), c1, sh(x, y, x + w, y + h, '#ffe6b4', 0.5)); }
  form(ctx, rect(0, 850, W, 240), '#8a4a40', sh(800, 850, 800, 1000, '#f0b070', 0.7), sh(0, 1110, 0, 960, '#3a2044', 0.6));
  const { x, y, w } = SOFA_NOW;
  form(ctx, (q) => q.ellipse(x, y + 4, w * 0.53, 40, 0, 0, 7), rgba('#3a1c3c', 0.5));
  const row = (list, feet) => list.forEach(([px, h, who, more], i) => personF(ctx, px, feet, h, { t: t * 1.1 + i * 1.7, ...who, sit: 1, turn: 0.55 * Math.sin(t * 1.1 + i * 2.1), nod: 0.15 * Math.sin(t * 1.9 + i), lean: 7 * Math.sin(t * 1.3 + i), l: 0.8, r: 0.8, ...more }));
  // some stand behind it
  for (const [i, px] of [330, 560, 1010, 1290].entries()) personF(ctx, px, 1030, 860 + 30 * (i % 2), { t: t + i, ...crowd(i * 5 + 3), turn: 0.4 * Math.sin(t * 0.9 + i * 2), l: 0.8, r: 0.8 });
  sofa(ctx, x, y, w, { blanket: true, den: 1.5 });
  row([[352, 700, crowd(2)], [526, 676, crowd(7)], [706, 706, WHO.leandra, { nod: 0.1 }], [884, 690, crowd(16)], [1062, 710, crowd(11)], [1240, 684, crowd(21)]], 936);
  row([[440, 420, crowd(13)], [796, 400, crowd(4)], [1152, 430, crowd(19)]], 972); // children in front, on the floor cushions
  // the ballot box and your slip
  const drop = q4(lin(s.w('sofa') - 0.3, s.w('sofa') + 0.55, t));
  const come = settle(s.a + 0.05, s.w('vote') + 0.25, t);
  const [ux, uy] = [1560, 700];
  const slipY = mix(mix(300, 470, come), 770, drop);
  form(ctx, [[ux - 170, uy - 40], [ux + 170, uy - 40], [ux + 200, uy], [ux - 200, uy]], '#2a3a84', sh(ux - 200, 0, ux + 100, 0, '#a9b8f0', 0.6));
  form(ctx, rect(ux - 120, uy - 27, 240, 13), '#0c1040');
  ctx.save();
  ctx.beginPath();
  ctx.rect(ux - 330, -10, 900, uy - 10);
  ctx.clip();
  placed(ctx, ux, slipY - 60, 1, 0.03 * Math.sin(t * 2) * (1 - drop), (c) => { form(c, rect(-104, -74, 208, 190), '#fff3d4', sh(-110, -80, 60, 40, '#ffffff', 0.8), sh(120, 130, 40, 40, '#b89a90', 0.6)); type(c, 'SOFA', 0, 8, { size: 78, align: 'center', color: INK }); });
  ctx.restore();
  form(ctx, [[ux - 200, uy], [ux + 200, uy], [ux + 180, H + 20], [ux - 180, H + 20]], '#3a4c9c', sh(ux - 210, 0, ux + 60, 0, '#a9b8f0', 0.6), sh(ux + 220, 0, ux + 60, 0, '#141a56', 0.7));
  type(ctx, 'VOTE', ux, 842, { size: 92, align: 'center', color: P.cream });
  const lift = settle(s.w('sofa') + 0.2, s.b + 0.3, t);
  const hy = mix(slipY - 150, 330, lift);
  hand(ctx, mix(2100, ux + 92, come) + 90 * lift, hy + 6, 330, { t, look: LOOK.yellow, side: 'right', pose: lift > 0 ? POSE.relaxed : POSE.fold, yaw: 200, roll: -150, l: 1, r: 0.2, top: 0.4, shade: 0.7, elbow: [2150, hy - 330] });
}
