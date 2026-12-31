// What goes out and what comes in (5.07), and where the wage rides now (5.08 to 5.10). One building, cut open: the hall below, an office above it.
import { art, blob, form, halo, lin, mix, orb, P, plate, rgba, sh, words } from '../../../../bausatz/index.mjs';
import { aiFigure, chances, envelope, machine, mug, stamp } from './signs.mjs';
import { filmed, INK, pool, rect, settle, track } from './s4_parts.mjs';
import { beam, NIGHT } from './s5a_search.mjs';

const OUT = 600; // upper belt, to the right and out
const BACK = 790; // lower belt, back in
const HATCH = { x: 2860, y0: 330, y1: 880 };
const LIFT = 640;
const OFFICE = { x0: 180, x1: 1560, top: -760, foot: -110 };
const building = () => art('129e cut building', 4300, 2300, (c) => { // origin −300 / −1050
  c.drawImage(plate(4300, 2300, (x, y) => { const [px, py] = [x - 300, y - 1050]; return 0.05 + 0.42 * pool(1500, 420, 640, 1.8)(px, py) + 0.3 * pool(2700, 560, 420, 1)(px, py) + 0.1 * pool(860, -400, 700, 1.2)(px, py); }, [[0, NIGHT.ink], [0.3, '#101d3c'], [0.7, '#33527f'], [1, '#7d9cbd']], { grain: 0.26, seed: 507 }), 0, 0);
  c.translate(300, 1050);
  // brick piers and the floor between hall and office
  for (const x of [1060, 1960, 2560]) form(c, rect(x, -40, 60, 940), '#1c2f58', sh(x - 6, 0, x + 40, 0, '#6d8fbb', 0.6));
  form(c, rect(-300, -110, 3170, 74), '#2a3f6c', sh(0, -116, 0, -70, '#8fadd6', 0.8), sh(0, -20, 0, -60, NIGHT.ink, 0.8));
  form(c, rect(-300, 890, 4300, 400), '#14233f', sh(1500, 880, 1400, 1010, '#5b7ea8', 0.65), sh(0, 1250, 0, 1020, NIGHT.ink, 0.8));
  // the office: warm, high, its window over the hall
  form(c, rect(OFFICE.x0, OFFICE.top, OFFICE.x1 - OFFICE.x0, OFFICE.foot - OFFICE.top), '#33284c', orb(900, -330, 640, '#b9813f', 0.95), sh(0, OFFICE.top - 30, 0, OFFICE.top + 260, '#1a1434', 0.9));
  for (let i = 0; i < 7; i++) form(c, rect(OFFICE.x0 + i * 230, OFFICE.top, 5, 650), rgba('#1a1434', 0.4));
  form(c, rect(1190, -640, 280, 250), '#1b2d58', sh(1190, -650, 1400, -450, '#6d8fbb', 0.7)); // a painting of the night outside: its window
  for (const y of [-516]) form(c, rect(1190, y, 280, 8), '#33284c');
  form(c, rect(1326, -640, 8, 250), '#33284c');
  for (const x of [OFFICE.x0 - 30, OFFICE.x1]) form(c, rect(x, OFFICE.top - 40, 34, 700), '#2a3f6c', sh(x - 4, 0, x + 22, 0, '#8fadd6', 0.7));
  form(c, rect(OFFICE.x0 - 60, OFFICE.top - 60, OFFICE.x1 - OFFICE.x0 + 130, 44), '#2a3f6c', sh(0, OFFICE.top - 66, 0, OFFICE.top - 20, '#8fadd6', 0.8));
  // the outer wall on the right with the hatch
  for (const [y, h] of [[-1050, HATCH.y0 + 1050], [HATCH.y1, 420]]) form(c, rect(HATCH.x, y, 120, h), '#22376a', sh(HATCH.x - 10, 0, HATCH.x + 60, 0, '#7f9fc8', 0.7), sh(HATCH.x + 130, 0, HATCH.x + 60, 0, NIGHT.ink, 0.8));
}, 0.75);
const beltArt = () => art('129e parcel belt', 2700, 60, (c) => { form(c, (q) => q.roundRect(4, 8, 2692, 44, 22), '#31456f', sh(0, 4, 0, 34, '#a9c2e2', 0.8), sh(0, 60, 0, 34, NIGHT.ink, 0.8)); }, 1);
const belt = (ctx, x0, x1, y, run) => {
  ctx.drawImage(beltArt(), x0, y, x1 - x0, 60);
  for (let x = x0 + 40 + ((run % 90) + 90) % 90; x < x1 - 20; x += 90) form(ctx, (q) => q.arc(x, y + 30, 13, 0, 7), '#5d7cab', sh(x - 14, y + 16, x, y + 30, '#dbe8f6', 0.8));
};
const boxArt = (n) => (c) => { // a parcel, 260 × 200
  const [w, h] = [[230, 170], [180, 140], [250, 120]][n];
  const [x, y] = [130 - w / 2, 200 - h];
  form(c, rect(x, y, w, h), '#a77a4e', sh(x - 10, y - 20, x + w * 0.7, y + h * 0.6, '#eac593', 0.9), sh(x + w + 10, y + h + 10, x + w * 0.5, y + h * 0.5, '#4d3338', 0.7));
  form(c, rect(x + w / 2 - 17, y, 34, h), rgba('#f0dcb4', 0.55));
  form(c, rect(x + 18, y + h - 58, 60, 40), '#efe6cf');
  for (const dy of [10, 20, 30]) form(c, rect(x + 24, y + h - 58 + dy, 44, 4), rgba(INK, 0.6));
};
const coins = (ctx, t, x0, x1, y, amount, seed) => { // light of gold that lies on the belt and rides to the left
  if (amount <= 0) return;
  const v = chances(seed, 90);
  const speed = 210;
  const list = Array.from({ length: 30 }, (_, i) => { const span = 2300; const x = HATCH.x + 40 - (((t * speed + v[i] * span) % span) + span) % span; return { x, i }; }).filter(({ x, i }) => x > x0 && x < x1 && v[i + 60] < amount);
  const shown = ({ x, i }) => lin(x0, x0 + 160, x) * lin(x1, x1 - 80, x) * lin(v[i + 60], v[i + 60] + 0.12, amount * 1.12);
  for (const { x, i } of list) {
    ctx.save();
    ctx.globalAlpha *= shown({ x, i });
    halo(ctx, x, y - 14, 90, P.amber, 0.4);
    for (let k = 0; k < 4 + Math.floor(5 * v[i + 30]); k++) form(ctx, (q) => q.ellipse(x + 13 * (v[(i + k * 7) % 90] - 0.5) + (k % 3 - 1) * 28, y - 6 - 11 * Math.floor(k / 3) - 2, 22, 8, 0, 0, 7), P.g2, sh(x - 24, y - 30, x + 6, y, P.g0, 0.9));
    ctx.restore();
  }
};
const yourPlace = () => art('129e empty place', 520, 520, (c) => { // a stool, a coat hook with nothing on it, a lamp. origin 260 / 500
  c.translate(260, 500);
  form(c, (q) => q.roundRect(-74, -172, 148, 30, 14), '#5f7fae', sh(-80, -176, 10, -150, '#dce9f7', 0.9));
  for (const [a, b] of [[-50, -78], [50, 78], [0, 0]]) form(c, [[a - 9, -144], [a + 9, -144], [b + 8, 0], [b - 8, 0]], '#33507e', sh(b - 20, 0, b + 6, 0, '#a9c2e2', 0.6));
  form(c, rect(-66, -62, 132, 11), '#33507e');
}, 1.5);
const bossRoom = () => art('129e office of the owner', 900, 620, (c) => { // desk and high chair, seen from the hall. origin 450 / 610
  c.translate(450, 610);
  form(c, (q) => blob(q, [[90, -80, 1], [70, -330], [110, -452], [230, -470], [330, -440], [350, -320], [330, -80, 1]]), '#4a3358', sh(60, 0, 210, 0, '#d8a878', 0.75), sh(380, 0, 240, 0, '#150f2c', 0.85));
  for (const y of [-380, -290]) for (const x of [160, 250]) form(c, (q) => q.arc(x, y, 8, 0, 7), '#1f1636');
  form(c, rect(-400, -196, 640, 34), '#8a5a34', sh(0, -202, 0, -170, '#ffd9a0', 0.85));
  form(c, rect(-370, -162, 580, 162), '#5a3a30', sh(-380, 0, 0, 0, '#c98f58', 0.6), sh(0, 10, 0, -90, '#20142c', 0.8));
  form(c, rect(-300, -300, 10, 104), '#c4892f'); form(c, [[-350, -300], [-240, -300], [-262, -356], [-328, -356]], '#e8c06a', orb(-295, -296, 80, P.g0, 0.9));
}, 1);
/** Where the wage is: [x, y, turn] */
const wageAt = (t, s) => {
  const [ride, turn, up, there] = [s.w('So your') - 0.55, s.w('Whoever') - 0.35, s.w('machine has') + 0.25, s.w('has it') + 0.35];
  const x = t < turn ? mix(mix(HATCH.x + 260, 2320, settle(ride - 1.1, ride + 0.1, t)), 900, lin(ride - 0.35, turn, t) ** 1.25) : mix(900, LIFT, 1 - (1 - lin(turn, turn + 0.35, t)) ** 2);
  const y = mix(BACK - 66, OFFICE.foot - 250, settle(turn + 0.25, up, t));
  const land = settle(up - 0.05, there, t);
  return [x + 210 * land, y - 90 * Math.sin(Math.PI * land) + 6 * Math.abs(Math.sin(x * 0.03)) * (t < turn ? 1 : 0), -0.06 * (t < turn ? 1 : 1 - land) + 0.02 * Math.sin(t * 5)];
};
export const beltShot = filmed(track((s) => [[s.a - 0.7, 2330, 560, 1.34], [s.a + 0.8, 2390, 500, 1.06, (u) => u], [s.w('customers') + 0.3, 2400, 490, 1.0], [s.w('So your') - 0.25, 2330, 500, 1.02, (u) => u], [s.w('disappear') - 0.05, 1480, 510, 1.04], [s.w('machine has') + 0.05, 860, -260, 0.96], [s.w('it now') + 0.25, 880, -290, 0.98, (u) => u], [s.w('found it'), 1148, 4, 0.67], [s.b + 0.7, 1130, -10, 0.69, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(building(), -300, -1050, 4300, 2300);
  // customers outside, waiting for what goes out
  form(ctx, rect(HATCH.x + 40, HATCH.y0, 1200, HATCH.y1 - HATCH.y0), '#0c1630', orb(HATCH.x + 100, 600, 520, '#3f5d8c', 0.9));
  halo(ctx, 1500, 330, 520, '#8fc3dc', 0.35);
  // machines over the belt pack and stamp
  for (const [i, x] of [1720, 2160, 2440].entries()) { const press = Math.max(0, Math.sin(t * 4.4 + i * 2)) ** 3; form(ctx, rect(x - 12, -36, 24, 330 + 60 * press), '#3b5688', sh(x - 14, 0, x + 4, 0, '#c3d6ec', 0.7)); machine(ctx, x, 330 + 60 * press, 92, { t: t + i, glow: 0.55, den: 1 }); }
  belt(ctx, 480, HATCH.x + 80, OUT, t * 230);
  belt(ctx, 420, HATCH.x + 80, BACK, -t * 210);
  for (const x of [560, 1240, 1840, 2380]) form(ctx, rect(x, OUT + 48, 26, 300), '#1f3158', sh(x - 4, 0, x + 16, 0, '#6d8fbb', 0.6));
  ctx.drawImage(yourPlace(), 1500 - 260, 940 - 500, 520, 520);
  const v = chances(508, 40);
  const span = 2700;
  for (let i = 0; i < 9; i++) { const x = 460 + (((t * 230 + (i * span) / 9 + 60 * v[i]) % span) + span) % span; const a = lin(460, 610, x) * (1 - lin(HATCH.x + 40, HATCH.x + 220, x)); if (a <= 0) continue; ctx.save(); ctx.globalAlpha *= a; stamp(ctx, `parcel ${i % 3}`, 260, 200, boxArt(i % 3), x - 130, OUT - 192, 1, 1); ctx.restore(); }
  const pay = lin(s.w('customers') - 0.35, s.w('pay for') + 0.2, t);
  halo(ctx, HATCH.x - 30, BACK - 30, 420, P.amber, 0.55 * pay);
  coins(ctx, t, HATCH.x - 60 - 2300 * lin(s.w('customers') - 0.4, s.w('customers') + 3.6, t), HATCH.x + 60, BACK, pay, 509);
  // the rubber strips of the hatch swing with everything that passes
  for (let i = 0; i < 9; i++) { const x = HATCH.x - 4 + i * 3; const bend = 26 * Math.sin(t * 5 + i * 1.3); form(ctx, [[x + i * 9, HATCH.y0 - 10], [x + i * 9 + 12, HATCH.y0 - 10], [x + i * 9 + 12 + bend, OUT - 70], [x + i * 9 + bend, OUT - 70]], '#2b4172', sh(0, HATCH.y0, 0, OUT - 60, '#6d8fbb', 0.4)); }
  form(ctx, rect(HATCH.x - 22, HATCH.y0 - 34, 170, 40), '#3b5688', sh(0, HATCH.y0 - 40, 0, HATCH.y0, '#c3d6ec', 0.8));
  ctx.save();
  ctx.globalAlpha *= 1 - lin(s.w('So your') - 0.3, s.w('So your') + 0.05, t);
  words(ctx, t, [{ w: 'CUSTOMERS', t: s.w('customers') }], 1890, 124, { size: 104 });
  words(ctx, t, [{ w: 'STILL', t: s.w('still pay') }, { w: 'PAY', t: s.w('pay for') - 0.1 }], 1890, 226, { size: 104, tint: (i) => (i ? P.g1 : P.cream) });
  ctx.restore();
  // your place, with its lamp on
  form(ctx, [[1420, -36], [1580, -36], [1800, 890], [1200, 890]], rgba('#ffe0a0', 0.08));
  mug(ctx, 1622, BACK + 6, 62, { t, den: 1.5 });
  // one floor up
  ctx.drawImage(bossRoom(), 1000 - 450, OFFICE.foot - 612, 900, 620);
  halo(ctx, 705, OFFICE.foot - 300, 330, '#ffd890', 0.6);
  form(ctx, rect(LIFT - 118, OFFICE.foot - 330, 14, 1250), '#5d7cab', sh(LIFT - 122, 0, LIFT - 108, 0, '#dbe8f6', 0.8)); // the lift: two rails and a tray
  form(ctx, rect(LIFT + 104, OFFICE.foot - 330, 14, 1250), '#5d7cab', sh(LIFT + 100, 0, LIFT + 114, 0, '#dbe8f6', 0.8));
  const [wx, wy, turn] = wageAt(t, s);
  const riding = settle(s.w('Whoever') - 0.1, s.w('machine has') + 0.25, t);
  form(ctx, (q) => q.roundRect(LIFT - 126, mix(BACK + 4, OFFICE.foot - 186, riding), 252, 22, 8), '#8fa9c8', sh(0, BACK - 700, 0, BACK, '#ffffff', 0.4));
  halo(ctx, wx, wy, 260, P.amber, 0.4);
  envelope(ctx, wx, wy, 250, { rot: turn, face: true, label: 'YOUR PAY', size: 100, glow: 0.7, den: 1.5 });
  words(ctx, t, [{ w: 'WHOEVER', t: s.w('Whoever') + 0.25 }, { w: 'OWNS', t: s.w('owns the') + 0.1 }], 222, OFFICE.top + 110, { size: 104 });
  words(ctx, t, [{ w: 'THE', t: s.w('owns the') + 0.3 }, { w: 'MACHINE', t: s.w('machine has') }], 890, OFFICE.top + 110, { size: 104 });
  // all three find it there
  const lit = [s.w('All three') - 0.1, s.w('three found') + 0.12, s.w('found it') + 0.1];
  [['gemini', 330, 470, 1], ['claude', 1190, 470, -1], ['chatgpt', 1560, 470, -1]].forEach(([who, x, high, dir], i) => {
    const come = settle(lit[i] - 0.75, lit[i] - 0.1, t);
    if (come <= 0) return;
    const px = x - dir * 380 * (1 - come);
    const hand = [px + dir * 78, 890 - high * 0.56];
    const on = lin(lit[i] - 0.05, lit[i] + 0.15, t);
    beam(ctx, hand, [mix(px + dir * 200, wx, on), mix(500, wy + 10, on)], 120, { a: 0.6 * on });
    aiFigure(ctx, px, 892, high, { who, t: t + i, ph: come * 1.4, amp: Math.sin(Math.PI * come), flip: dir < 0, arms: 'hold', raise: 0.75, nod: 0.6 * on, turn: 0.6, glow: 0.8 });
  });
  if (lit[0] < t) halo(ctx, wx, wy, 300, '#c9f4ff', 0.18 * lin(lit[0], lit[2] + 0.2, t));
}, (t, s) => [960, 460, 1500, mix(0.3, 0.1, settle(s.w('Whoever'), s.w('machine has'), t))]);
export const wageOutline = beltShot.on((t, s) => { const [x, y] = wageAt(t, s); return rect(x - 120, y - 76, 240, 152); });
