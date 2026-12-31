// S.26 to S.29: you at the wheel of a truck. One morning it backs out of the yard without you, a little better than you do it, and the envelope sticks in the letter box anyway.
import { art, form, halo, kf, limb, lin, mix, orb, P, personF, rgba, sh, xo } from '../../../../bausatz/index.mjs';
import { ground } from './s7_parts.mjs';
import { beam, DAWN_STOPS, motes, placed, rect, settle } from './sa_parts.mjs';
import { machine, WHO } from './signs.mjs';
import { filmed, longShadow, sleeveArm, track } from './s4_parts.mjs';
import { tree } from './s3a_parts.mjs';

const INK = '#0e1230';
// ── S.26: in the cab ──
const VIEW = { x: 190, y: 90, w: 1700, h: 560, line: 420 };
const roadSky = () => art('129j road sky', 2100, 660, (c) => {
  c.drawImage(ground('j road sky', 2100, 460, [[1250, 440, 330, 2.6, 0.8]], { stops: DAWN_STOPS, low: 0.2, seed: 981 }), 0, 0);
  for (const [n, y, tone] of [[0, 372, '#7a6488'], [1, 398, '#5a4f78']]) form(c, (q) => { q.moveTo(0, 660); for (let x = 0; x <= 2100; x += 50) q.lineTo(x, y - 30 * Math.sin(x * 0.004 + n * 2) - 12 * Math.sin(x * 0.011)); q.lineTo(2100, 660); }, tone, sh(1250, y - 60, 1250, y + 40, '#ffd9a0', 0.5));
  form(c, rect(0, 420, 2100, 240), '#4f4a60', sh(1250, 410, 1250, 520, '#e0a878', 0.55), sh(0, 670, 0, 520, '#1c2048', 0.7));
}, 1);
const cabArt = () => art('129j cab', 2200, 1240, (c) => {
  c.translate(140, 80);
  const [l, t, r, b] = [VIEW.x, VIEW.y, VIEW.x + VIEW.w, VIEW.y + VIEW.h];
  form(c, (q) => { q.rect(-140, -80, 2200, 1240); q.moveTo(l + 60, t); q.lineTo(l - 20, b); q.quadraticCurveTo((l + r) / 2, b + 44, r + 20, b); q.lineTo(r - 60, t); q.quadraticCurveTo((l + r) / 2, t - 34, l + 60, t); q.closePath(); }, '#1b2148', sh((l + r) / 2, t + 200, (l + r) / 2, -60, '#5a5a8c', 0.4), sh(960, 1200, 960, 760, INK, 0.8));
  form(c, (q) => { q.moveTo(-140, b + 90); q.quadraticCurveTo(960, b - 20, 2060, b + 90); q.lineTo(2060, b + 400); q.lineTo(-140, b + 400); }, '#2a3060', sh(1300, b, 1200, b + 220, '#d9a07c', 0.6), sh(0, b + 400, 0, b + 180, INK, 0.7)); // the dashboard
  for (const x of [1180, 1330]) { form(c, (q) => q.arc(x, b + 170, 56, 0, 7), INK, orb(x, b + 150, 60, '#6a7ac0', 0.4)); }
  form(c, (q) => q.roundRect(1480, b + 110, 330, 130, 14), INK, sh(1480, b + 100, 1600, b + 220, '#5a6ab0', 0.4));
  form(c, (q) => q.roundRect(860, t - 24, 250, 76, 26), '#141a3c', sh(860, 0, 1060, 60, '#c99a90', 0.5)); // the mirror
}, 1);
export const cabShot = filmed((t, s) => { const u = lin(s.a - 0.7, s.b + 0.7, t); return { at: [mix(900, 985, u) + 3 * Math.sin(t * 9), 540 + 5 * Math.sin(t * 7.3) + 3 * Math.sin(t * 13)], z: mix(1.12, 1.03, u) }; }, (ctx, t, s) => {
  const steer = 0.12 * Math.sin((t - s.a) * 1.7);
  const [cx, cy] = [1120 - 260 * steer, VIEW.line];
  ctx.drawImage(roadSky(), -90 - 200 * steer, 0);
  form(ctx, [[cx - 14, cy], [cx + 14, cy], [2100, 760], [-160, 760]], '#33355c', sh(1250, 410, 1200, 640, '#c9957c', 0.5));
  for (let i = 0; i < 7; i++) { const near = ((i + (t * 2.6) % 1) / 7) ** 2.4; const far = near * 0.72; const at = (v, x) => [cx + (x + 130) * v * 1.0 - 130 * v * 1.9, cy + 330 * v]; form(ctx, [at(far, -9), at(far, 9), at(near, 9), at(near, -9)].map(([x, y], k) => [x + (k === 1 || k === 2 ? 1 : -1) * 13 * (k < 2 ? far : near), y]), '#f4dcae'); }
  for (let i = 0; i < 5; i++) { const v = ((i + (t * 1.1) % 1) / 5) ** 2.6; const [x, y] = [cx + 1300 * v + 20, cy + 250 * v]; form(ctx, rect(x - 5 * v - 1, y - 560 * v, 10 * v + 2, 560 * v), '#2a2a50'); form(ctx, rect(x - 70 * v, y - 530 * v, 140 * v, 7 * v + 1), '#2a2a50'); }
  ctx.drawImage(cabArt(), -140, -80, 2200, 1240);
  // the large flat wheel, both hands on it, your shoulders in front of it
  const [wx, wy] = [760, 850];
  const on = (a) => [wx + 392 * Math.cos(a + steer * 2.4), wy + 236 * Math.sin(a + steer * 2.4)];
  ctx.save();
  Object.assign(ctx, { strokeStyle: '#10143a', lineWidth: 46 }); ctx.beginPath(); ctx.ellipse(wx, wy, 392, 236, 0, 0, 7); ctx.stroke();
  Object.assign(ctx, { strokeStyle: '#7a6a94', lineWidth: 9 }); ctx.beginPath(); ctx.ellipse(wx, wy - 14, 392, 236, 0, 3.5, 6.1); ctx.stroke();
  ctx.restore();
  for (const a of [0.15, 2.99, 1.57]) form(ctx, limb([[wx, wy + 20], on(a).map((v, k) => (v + [wx, wy + 20][k]) / 2), on(a)], [40, 26, 20]), '#171c44', sh(wx, wy - 80, wx, wy + 60, '#6a6a9c', 0.5));
  for (const side of [-1, 1]) sleeveArm(ctx, [[wx + side * 210, 850], [wx + side * 400, 930], on(side < 0 ? 3.62 : -0.48)], 1560, WHO.you.look);
  personF(ctx, wx, 1950, 1650, { t, ...WHO.you, back: 1, arms: 'none', turn: 0.2 + steer * 2, lean: 40 * steer, l: 0.35, r: 1, shade: 0.7 });
}, (t, s) => [1080, 470, 1450, 0.5, INK]);
/** The windscreen from inside, into which the night land shrinks */
export const windscreen = cabShot.on([[VIEW.x + 60, VIEW.y], [VIEW.x + VIEW.w - 60, VIEW.y], [VIEW.x + VIEW.w + 20, VIEW.y + VIEW.h], [VIEW.x - 20, VIEW.y + VIEW.h]]);

// ── S.27 to S.29: the yard ──
const TRUCK = { w: 1000, h: 1120 };
const GLASS = [[190, 330], [810, 330], [850, 590], [150, 590]];
const truckArt = () => art('129j truck', TRUCK.w + 200, TRUCK.h + 40, (c) => {
  c.translate(100, 0);
  form(c, rect(70, 0, 860, 960), '#8a8fb0', sh(960, 0, 420, 400, '#fff0d0', 0.75), sh(40, 980, 300, 400, '#2c3468', 0.7)); // the box behind the cab
  for (const x of [120, 700]) form(c, rect(x, 940, 180, 170), '#0e1230', sh(x + 190, 0, x + 120, 0, '#5a5a8c', 0.4));
  form(c, (q) => { q.moveTo(130, 270); q.quadraticCurveTo(140, 220, 200, 214); q.lineTo(800, 214); q.quadraticCurveTo(860, 220, 870, 270); q.lineTo(900, 640); q.lineTo(900, 980); q.lineTo(100, 980); q.lineTo(100, 640); q.closePath(); }, '#3f6a8c', sh(940, 200, 500, 560, '#ffe0b0', 0.75), sh(60, 1000, 330, 560, '#16234a', 0.8));
  form(c, GLASS, '#141a3c', sh(850, 320, 420, 600, '#9ab0d0', 0.5));
  form(c, rect(250, 690, 500, 170), '#141a3c'); for (let i = 0; i < 6; i++) form(c, rect(262, 704 + i * 26, 476, 12), '#8fa6c4', sh(740, 0, 400, 0, '#fff0d0', 0.8));
  for (const x of [170, 830]) form(c, (q) => q.arc(x, 770, 48, 0, 7), P.g2, orb(x, 760, 46, P.g0, 1));
  form(c, rect(84, 900, 832, 74), '#26304f', sh(920, 890, 600, 970, '#c9b0a0', 0.6));
  for (const side of [-1, 1]) { const x = 500 + side * 455; form(c, limb([[500 + side * 400, 350], [x, 330], [x, 420]], [9, 9, 9]), '#141a3c'); form(c, (q) => q.roundRect(x - 34, 330, 68, 190, 14), '#1c2448', sh(x + 40, 0, x - 20, 0, '#d9b098', 0.7)); }
}, 1);
const yardArt = () => art('129j yard', 2700, 1300, (c) => {
  c.translate(300, 100);
  c.drawImage(ground('j yard sky', 2700, 720, [[1950, 600, 420, 2.2, 0.82]], { stops: DAWN_STOPS, low: 0.2, seed: 983 }), -300, -100);
  form(c, (q) => { q.moveTo(-300, 640); for (let x = -300; x <= 2400; x += 60) q.lineTo(x, 560 - 26 * Math.sin(x * 0.0043) - 12 * Math.sin(x * 0.013)); q.lineTo(2400, 640); }, '#6a5f88', sh(1650, 500, 1650, 620, '#ffd9a0', 0.6));
  form(c, rect(-300, 612, 2700, 600), '#5a5474', sh(1700, 600, 1300, 900, '#f0b488', 0.7), sh(400, 1200, 700, 820, '#1c2048', 0.75));
  form(c, [[780, 612], [1000, 612], [1420, 1200], [60, 1200]], '#4a4668', sh(1500, 700, 800, 1000, '#d99a80', 0.45)); // the way out
  for (const side of [-1, 1]) for (let i = 0; i < 13; i++) { const v = i / 13; const x = 890 + side * (330 + 2.2 * 130 * i * 0.42); if (x < 2380 && x > -280) form(c, rect(x - 5, 520, 10, 170), '#2c2f58', sh(x + 8, 0, x - 2, 0, '#e0a888', 0.7)); }
  for (const side of [-1, 1]) for (const y of [540, 600, 660]) form(c, side < 0 ? rect(-300, y, 850, 9) : rect(1230, y, 1170, 9), '#2c2f58', sh(0, y - 3, 0, y + 8, '#e0a888', 0.6));
  tree(c, 250, 560, 330, 984, ['#4a5a68', '#ffd9a0', '#26305a'], 1);
  tree(c, 2010, 560, 260, 985, ['#5a6a68', '#ffe0a8', '#2c3860'], 1);
}, 1);
const GATE_AT = 0.42; // size of the truck when it stands in the gate
const sizeOf = (t, s) => kf(t, [[s.a - 0.8, 0.985], [s.w('leaves') - 0.1, 0.96], [s.r('S.28') + 0.2, 0.74], [s.w('yard') + 0.2, 0.53], [s.w('better') + 0.1, 0.27], [s.b + 0.5, 0.15]]);
const place = (k) => ({ x: 890 + 34 * (1 - k), foot: 612 + 400 * k });
const post = (ctx, side) => { const [x, foot] = [900 + side * 262, 612 + 400 * GATE_AT]; form(ctx, rect(x - 31, foot - 430, 62, 430), '#7a5a6a', sh(x + 40, 0, x - 14, 0, '#ffd9a8', 0.85), sh(x - 36, 0, x, 0, '#2c2a50', 0.6)); form(ctx, rect(x - 42, foot - 452, 84, 26), '#8a6a74', sh(0, foot - 458, 0, foot - 432, '#ffe6b4', 0.8)); halo(ctx, x, foot - 476, 60, P.g1, 0.5); form(ctx, (c) => c.arc(x, foot - 474, 17, 0, 7), P.g1); };
function truck(ctx, t, s) {
  const k = sizeOf(t, s);
  const { x, foot } = place(k);
  const shake = t > s.w('truck') ? 1.6 * Math.sin(t * 47) * k : 0;
  form(ctx, (c) => c.ellipse(x - 150 * k, foot - 4 * k, 560 * k, 40 * k, 0, 0, 7), rgba(INK, 0.5));
  placed(ctx, x, foot + shake, k, 0, (c) => {
    c.drawImage(truckArt(), -TRUCK.w / 2 - 100, -TRUCK.h + 8);
    c.translate(-TRUCK.w / 2, -TRUCK.h + 8);
    machine(c, 660, 500, 74, { on: settle(s.a - 0.2, s.a + 0.2, t), glow: 0.9, t });
    for (const lamp of [170, 830]) halo(c, lamp, 770, 230, P.g1, 0.55 + 0.1 * Math.sin(t * 3));
  });
}
/** The letter box at the gate, near to us. up 0..1 = its flag, x, y = its middle */
const BOX = { x: 2020, y: 560 };
function letterBox(ctx, up, t) {
  placed(ctx, BOX.x, BOX.y, 1, 0, (c) => {
    form(c, rect(-32, 120, 64, 700), '#4a3a50', sh(40, 0, -10, 0, '#ffd0a0', 0.7), sh(-36, 0, 0, 0, INK, 0.5));
    form(c, (q) => { q.moveTo(-210, 130); q.lineTo(-210, -40); q.quadraticCurveTo(-210, -150, -90, -150); q.lineTo(150, -150); q.quadraticCurveTo(250, -150, 250, -40); q.lineTo(250, 130); q.closePath(); }, '#3f6a8c', sh(280, -170, 0, 60, '#ffe6b8', 0.85), sh(-240, 160, -60, 0, '#16234a', 0.8));
    form(c, (q) => { q.moveTo(-196, 118); q.lineTo(-196, -40); q.quadraticCurveTo(-196, -134, -96, -134); q.quadraticCurveTo(4, -134, 4, -40); q.lineTo(4, 118); q.closePath(); }, '#0e1230');
    // the envelope, its lining shines
    halo(c, -90, -10, 250, P.g1, 0.75);
    placed(c, -92, 26, 1, -0.16 + 0.02 * Math.sin(t * 1.6), (q) => {
      form(q, rect(-84, -150, 176, 236), '#f0e2bc', sh(120, -170, -20, 60, '#fffaf0', 0.8), sh(-100, 100, 0, 0, '#b09a8c', 0.6));
      form(q, [[-84, -150], [92, -150], [4, -44]], P.g2, orb(10, -130, 90, P.g0, 0.9));
    });
    form(c, [[-206, 118], [14, 118], [-6, 200], [-228, 200]], '#4f7f9c', sh(20, 100, -140, 200, '#ffe6b8', 0.7)); // its flap hangs open
    placed(c, 190, 40, 1, mix(1.5, 0, up), (q) => { form(q, rect(-9, -170, 18, 180), '#d9b48a', sh(12, 0, -6, 0, '#fff0d0', 0.8)); form(q, rect(-9, -170, 92, 56), '#d9b48a', sh(90, -180, 0, -110, '#fff0d0', 0.8)); form(q, (g) => g.arc(0, 0, 14, 0, 7), '#2c3468'); });
  });
}
export const yardShot = filmed(track((s) => [
  [s.a - 0.6, 900, 560, 1.12], [s.w('leaves') + 0.2, 885, 545, 1.04, (u) => u], [s.w('own') + 0.2, 860, 545, 1.0, (u) => u], [s.w('you do it') + 0.2, 880, 550, 1.06, (u) => u], [s.w('money') + 0.4, 1560, 560, 1.14], [s.b + 0.5, 1650, 540, 1.32, (u) => u],
]), (ctx, t, s) => {
  ctx.drawImage(yardArt(), -300, -100, 2700, 1300);
  const inFront = sizeOf(t, s) > GATE_AT;
  if (inFront) for (const side of [-1, 1]) post(ctx, side);
  truck(ctx, t, s);
  if (!inFront) for (const side of [-1, 1]) post(ctx, side);
  beam(ctx, [[1800, 100], [2300, 420]], [[200, 1200], [1300, 1200]], { a: 0.14, colour: '#ffd9a0' });
  // you stand there with your lunch box and very nearly clap
  const claps = settle(s.w('better') - 0.2, s.w('better') + 0.3, t);
  const beat = claps * (0.5 + 0.5 * Math.cos((t - s.w('better')) * 11)) * (1 - settle(s.w('you do it') + 0.05, s.w('you do it') + 0.3, t));
  const [x, y, h] = [330, 1240, 960];
  longShadow(ctx, x, y - 20, h, -0.5, -0.06, INK, 0.4);
  const apart = mix(74, 26, beat);
  for (const side of [-1, 1]) sleeveArm(ctx, [[x + side * 118, y - 740], [x + side * 168 + (side > 0 ? 60 : 0) * claps, y - 560], [mix(x + side * 146, x + 262 + side * apart, claps), mix(y - 430, y - 700, claps)]], h, WHO.you.look);
  personF(ctx, x, y, h, { t, ...WHO.you, back: 1, arms: 'none', turn: 0.35, nod: 0.1, l: 0.3, r: 1, shade: 0.7 });
  if (t > s.w('you do it') - 0.6) letterBox(ctx, xo(lin(s.w('money') + 0.1, s.w('money') + 0.45, t)), t);
  motes(ctx, t, { x: 200, y: 200, w: 1700, h: 700, count: 20, seed: 41, a: 0.4 });
}, (t, s) => [1060, 540, 1500, 0.46, INK]);
/** The windscreen of the truck, and the envelope in the letter box */
export const truckGlass = (t, s) => { const k = sizeOf(t, s); const { x, foot } = place(k); return yardShot.on(GLASS.map(([px, py]) => [x + (px - 500) * k, foot + (py - TRUCK.h + 8) * k]))(t, s); };
export const envelopeBox = yardShot.on([[-84, -150], [92, -150], [92, 86], [-84, 86]].map(([px, py]) => [BOX.x - 92 + px * 0.987 + py * 0.16, BOX.y + 26 + py * 0.987 - px * 0.16]));
