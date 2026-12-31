// What a town gets when the floor holds: an unscratched car (6.23), customers (6.24), a bar with a band (6.25, 6.26), a student of fifty (6.27, 6.28), a hot sauce company (6.29 to 6.32).
import { art, bk, form, halo, lin, mix, orb, P, personF, personS, rgba, ring, s2, sh, STRIDE, type, xo } from '../../../../bausatz/index.mjs';
import { chances, machine, placed, WHO } from './signs.mjs';
import { filmed, rect, settle, sleeveArm, track } from './s4_parts.mjs';
import { bulb } from './s3b_parts.mjs';
import { air, APRICOT, blob, folk, LAGOON, LILAC, little, mixHex, petals, SPRING, under } from './s6_parts.mjs';

// ── 6.23 · nobody keys the car ──
const lotArt = () => art('129h parking lot', 2700, 1300, (c) => {
  c.drawImage(air('lot', 2700, 1300, [[1500, 640, 900, 1.6, 0.74]], { stops: APRICOT, low: 0.24, seed: 1510 }), 0, 0, 2700, 1300);
  // the company: a long low building with many windows
  form(c, rect(90, 300, 1000, 440), SPRING.lav[0], sh(60, 260, 600, 700, SPRING.lav[1], 0.9));
  for (let i = 0; i < 9; i++) for (const y of [350, 480]) form(c, rect(140 + i * 104, y, 74, 88), '#ffd9a0', sh(0, y, 0, y + 90, '#fff4cc', 0.7));
  form(c, rect(0, 740, 2700, 560), '#7a5aa0', sh(0, 730, 0, 980, '#f3b8a0', 0.8));
  c.strokeStyle = rgba('#ffe9cc', 0.5); c.lineWidth = 9; for (let x = 200; x < 2700; x += 330) { c.beginPath(); c.moveTo(x, 760); c.lineTo(x - 260, 1000); c.stroke(); }
}, 0.75);
const boatArt = () => art('129h boss car', 1500, 640, (c) => {
  const [dark, base, lit] = SPRING.teal;
  form(c, (q) => { q.moveTo(30, 470); q.bezierCurveTo(20, 380, 40, 330, 90, 316); q.lineTo(330, 280); q.bezierCurveTo(420, 180, 500, 110, 640, 96); q.bezierCurveTo(820, 82, 930, 110, 1040, 220); q.lineTo(1100, 278); q.bezierCurveTo(1290, 296, 1440, 330, 1466, 400); q.bezierCurveTo(1480, 440, 1476, 480, 1460, 500); q.lineTo(40, 500); q.closePath(); }, base, sh(0, 60, 0, 360, lit, 0.95), sh(0, 540, 0, 380, dark, 0.95));
  form(c, (q) => { q.moveTo(420, 276); q.bezierCurveTo(490, 190, 560, 140, 660, 134); q.lineTo(690, 134); q.lineTo(690, 276); q.closePath(); }, '#2a2566', sh(400, 120, 600, 290, '#ffd9c0', 0.75));
  form(c, (q) => { q.moveTo(716, 134); q.bezierCurveTo(850, 126, 920, 160, 1010, 276); q.lineTo(716, 276); q.closePath(); }, '#2a2566', sh(700, 120, 880, 290, '#ffd9c0', 0.75));
  c.strokeStyle = rgba(dark, 0.7); c.lineWidth = 5; for (const x of [404, 702, 1016]) { c.beginPath(); c.moveTo(x, 286); c.bezierCurveTo(x + 6, 360, x + 4, 420, x - 4, 480); c.stroke(); }
  c.strokeStyle = rgba('#f2fff8', 0.8); c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(70, 352); c.bezierCurveTo(500, 306, 1000, 306, 1430, 382); c.stroke();
  for (const x of [610, 910]) form(c, (q) => q.roundRect(x, 338, 70, 16, 8), '#e8fff6');
  for (const x of [300, 1200]) { form(c, (q) => q.arc(x, 500, 132, Math.PI, 0), '#173a4a'); form(c, (q) => q.arc(x, 500, 112, 0, 7), '#221c50', sh(x - 110, 390, x, 500, '#5d559e', 0.7)); form(c, (q) => q.arc(x, 500, 62, 0, 7), '#cfc4ee', orb(x - 20, 476, 70, '#ffffff', 0.95)); for (let k = 0; k < 5; k++) { const a = k * 1.257; form(c, (q) => q.arc(x + 36 * Math.cos(a), 500 + 36 * Math.sin(a), 9, 0, 7), '#6b5fae'); } }
  form(c, (q) => q.ellipse(1448, 398, 18, 30, -0.3, 0, 7), P.g0); form(c, rect(26, 372, 18, 50), SPRING.peach[1]);
}, 1.25);
const LOT = { car: [180, 300], truck: 1450 };
const discAt = (t, s) => { const down = s2(lin(s.w('machine') - 0.1, s.w('nobody') + 0.1, t)); return [1330 + 24 * Math.sin(t * 1.4) * (1 - down), mix(170, 372, down)]; };
export const carShot = filmed(track((s) => [[s.a - 0.6, 1120, 520, 1.02], [s.w('nobody'), 1010, 560, 1.06], [s.b + 0.6, 930, 580, 1.12, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(lotArt(), -300, -110, 2700, 1300);
  // the truck that brings the machine
  const T = LOT.truck;
  form(ctx, rect(T - 330, 540, 560, 36), SPRING.plum, sh(0, 534, 0, 570, SPRING.lav[1], 0.8));
  form(ctx, (c) => c.roundRect(T + 236, 350, 210, 250, 26), SPRING.lav[1], sh(T + 220, 330, T + 380, 520, SPRING.lav[2], 0.9)); form(ctx, rect(T + 330, 384, 100, 90), '#2a2566', sh(T + 320, 380, T + 420, 470, '#ffd9c0', 0.7));
  for (const x of [T - 250, T - 150, T + 340]) { form(ctx, (c) => c.arc(x, 606, 48, 0, 7), '#221c50', sh(x - 40, 560, x, 610, '#5d559e', 0.7)); form(ctx, (c) => c.arc(x, 606, 18, 0, 7), '#cfc4ee'); }
  const [mx, my] = discAt(t, s);
  ctx.strokeStyle = '#3a2a6e'; ctx.lineWidth = 7; for (const dx of [-90, 90]) { ctx.beginPath(); ctx.moveTo(mx + dx * 0.2, -200); ctx.lineTo(mx + dx, my - 90); ctx.stroke(); }
  if (!carShot.gone) machine(ctx, mx, my, 158, { t, glow: 0.8, rot: 0.05 * Math.sin(t * 1.4) });
  // the car: polished, a light runs over it
  const [cx, cy] = LOT.car;
  under(ctx, cx + 750, cy + 612, 760, 0.5, 0.05);
  ctx.drawImage(boatArt(), cx, cy, 1500, 640);
  const run = lin(s.w('car') - 0.45, s.w('car') + 0.3, t);
  if (run > 0 && run < 1) { ctx.save(); ctx.beginPath(); ctx.moveTo(cx + 40, cy + 480); ctx.bezierCurveTo(cx + 20, cy + 330, cx + 100, cy + 310, cx + 330, cy + 280); ctx.bezierCurveTo(cx + 440, cy + 160, cx + 560, cy + 96, cx + 700, cy + 96); ctx.bezierCurveTo(cx + 900, cy + 92, cx + 1000, cy + 180, cx + 1100, cy + 280); ctx.bezierCurveTo(cx + 1400, cy + 310, cx + 1480, cy + 360, cx + 1460, cy + 480); ctx.clip(); ctx.globalCompositeOperation = 'screen'; const gx = cx + mix(-200, 1700, run); form(ctx, [[gx, cy], [gx + 130, cy], [gx - 40, cy + 520], [gx - 170, cy + 520]], rgba('#ffffff', 0.5 * Math.sin(Math.PI * run))); ctx.restore(); }
  if (t > s.w('car') - 0.05) { const k = Math.exp(-3 * (t - s.w('car') + 0.05)); const r = 90 * k + 6; ctx.fillStyle = rgba('#ffffff', k); ctx.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + 0.4 * (1 - k); const q = i % 2 ? r * 0.16 : r; ctx.lineTo(cx + 980 + q * Math.cos(a), cy + 190 + q * Math.sin(a)); } ctx.fill(); }
  // somebody walks past it with a key, and only twirls it
  const from = s.w('machine') - 0.1;
  const x = 1850 - 430 * (t - from);
  const h = 860;
  under(ctx, x, 1010, 170, 0.45);
  personS(ctx, x, 1004, h, { t, ...folk(22), flip: true, ph: (1850 - x) / (STRIDE * h), amp: 1, arms: 'none', turn: 0.8, l: 0.4, r: 1 });
  const shoulder = [x + 6, 1004 - 0.755 * h];
  const palm = [x - 205, 1004 - 0.66 * h + 8 * Math.sin(t * 7)];
  sleeveArm(ctx, [shoulder, [x - 40, 1004 - 0.56 * h], palm], h, folk(22).look);
  const a = t * 11;
  placed(ctx, palm[0] - 26, palm[1] - 18, 1, 0, (c) => { c.strokeStyle = P.g1; c.lineWidth = 7; c.beginPath(); c.ellipse(20 * Math.cos(a), 20 * Math.sin(a), 24, 24, 0, 0, 7); c.stroke(); c.rotate(a); form(c, (q) => q.roundRect(40, -20, 44, 40, 14), P.g2, sh(40, -20, 80, 20, P.g0, 0.9)); form(c, [[82, -7], [142, -7], [142, 8], [132, 8], [132, 18], [122, 18], [122, 8], [82, 8]], '#e9e2fa'); });
}, () => [1000, 520, 1500, 0.36, '#3a2660']);
export const discOnTruck = carShot.on((t, s) => { const [x, y] = discAt(t, s); return rect(x - 158, y - 158, 316, 316); });
export const paintDisc = (ctx, { x, y, w }, share, t) => machine(ctx, x, y, w / 2, { t, glow: 0.8 });

// ── 6.24 · the customers still have money ──
const tillArt = () => art('129h till', 900, 760, (c) => {
  form(c, [[60, 300], [840, 300], [880, 700], [20, 700]], SPRING.rose[1], sh(20, 260, 400, 560, SPRING.rose[2], 0.9), sh(900, 720, 560, 520, SPRING.rose[0], 0.9));
  form(c, [[150, 60], [750, 60], [800, 310], [100, 310]], SPRING.lav[1], sh(120, 40, 420, 240, SPRING.lav[2], 0.9));
  for (let i = 0; i < 4; i++) for (let k = 0; k < 3; k++) form(c, (q) => q.arc(270 + i * 120, 130 + k * 62, 24, 0, 7), '#fff1d6', orb(262 + i * 120, 120 + k * 62, 26, '#ffffff', 0.9), sh(0, 160 + k * 62, 0, 130 + k * 62, '#b69ad6', 0.5));
  form(c, (q) => q.arc(790, 60, 0.1, 0, 7), P.g1);
}, 1.25);
const shopArt = () => art('129h shop', 2500, 1300, (c) => {
  c.drawImage(air('shop', 2500, 1300, [[1500, 420, 800, 1.5, 0.7]], { stops: LILAC, low: 0.22, seed: 1514 }), 0, 0, 2500, 1300);
  for (const y of [210, 440]) { form(c, rect(0, y, 2500, 20), '#e6b8a8'); const v = chances(1515 + y, 80); for (let i = 0; i < 30; i++) { const tone = [SPRING.peach, SPRING.teal, SPRING.mint, SPRING.sky, SPRING.rose][Math.floor(v[i] * 5)]; const h = 80 + 80 * v[i + 30]; form(c, (q) => q.roundRect(20 + i * 84, y - h, 58, h, 14), tone[1], sh(10 + i * 84, y - h, 60 + i * 84, y - 20, tone[2], 0.7)); } }
}, 0.75);
const TILL = { x: 1330, y: 340 };
const coinAt = (t, s) => { const go = s.w('handy') - 0.1; const u = Math.max(0, t - go); return [TILL.x + 40 + 70 * u, 700 - 1250 * u + 820 * u * u, u]; };
export const tillShot = filmed(track((s) => [[s.a - 0.6, 1080, 520, 1.1], [s.w('money'), 980, 560, 1.0], [s.b + 0.6, 1010, 540, 1.08, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(shopArt(), -250, -110, 2500, 1300);
  if (!tillShot.gone || t > s.w('money')) machine(ctx, TILL.x + 120, 196 + 6 * Math.sin(t * 3), 150, { t, glow: 0.8 });
  // a queue of customers, everybody with a note in the hand
  for (let i = 5; i >= 0; i--) {
    const x = 830 - i * 205 + 70 * settle(s.a - 0.4, s.w('money') - 0.1, t);
    const h = 700 - i * 8;
    under(ctx, x, 1010, 90);
    personS(ctx, x, 1006, h, { t: t + i * 0.7, ...folk(i * 3 + 2), ph: x / (STRIDE * h), amp: 0.8 * Math.sin(Math.PI * lin(s.a - 0.4, s.w('money') - 0.1, t)), arms: 'pull', l: 0.4, r: 1, front: 0.4 });
    const wave = 8 * Math.sin(t * 6 + i);
    placed(ctx, x + 0.205 * h, 1006 - 0.70 * h + wave, 1, -0.3 + 0.05 * wave, (c) => { form(c, rect(-58, -34, 116, 60), P.g2, sh(-60, -40, 40, 20, P.g0, 0.9)); form(c, (q) => q.arc(0, -4, 16, 0, 7), P.g3); });
  }
  // the till: the drawer shoots out
  const hit = s.w('money') - 0.04;
  const out = bk(lin(hit, hit + 0.22, t), 1.5);
  const jolt = 12 * ring(t - hit, 4, 6);
  form(ctx, rect(TILL.x - 560, 900, 1500, 300), SPRING.teal[0], sh(0, 890, 0, 1060, SPRING.teal[1], 0.9)); form(ctx, rect(TILL.x - 580, 880, 1500, 34), '#ffe2b8');
  ctx.drawImage(tillArt(), TILL.x - 400, TILL.y - 130 + jolt, 900, 760);
  if (out > 0) {
    const [x0, x1] = [TILL.x - 330 - 40 * out, TILL.x + 430 + 40 * out];
    const [y0, y1] = [TILL.y + 350, TILL.y + 350 + 150 * out];
    halo(ctx, TILL.x + 50, y0, 520, P.g1, 0.6 * out);
    form(ctx, [[TILL.x - 330, y0], [TILL.x + 430, y0], [x1, y1], [x0, y1]], '#6b3f5a');
    ctx.save(); ctx.beginPath(); ctx.moveTo(TILL.x - 330, y0 - 60); ctx.lineTo(TILL.x + 430, y0 - 60); ctx.lineTo(x1, y1); ctx.lineTo(x0, y1); ctx.clip();
    for (let i = 0; i < 26; i++) { const v = chances(1518, 80); form(ctx, (c) => c.ellipse(mix(x0 + 40, x1 - 40, v[i]), mix(y0 + 26, y1 - 4, v[i + 26]) - 6 * jolt * v[i], 42, 22, 0.3 * v[i + 50], 0, 7), P.g3, orb(mix(x0 + 40, x1 - 40, v[i]) - 10, mix(y0 + 26, y1 - 4, v[i + 26]) - 10, 44, P.g0, 0.95)); }
    ctx.restore();
    form(ctx, rect(x0, y1, x1 - x0, 90), SPRING.rose[1], sh(0, y1 - 4, 0, y1 + 80, SPRING.rose[2], 0.9)); form(ctx, (c) => c.roundRect(TILL.x - 40, y1 + 34, 180, 24, 12), SPRING.rose[0]);
  }
  const [x, y, u] = coinAt(t, s);
  if (u > 0 && !tillShot.gone) paintCoin(ctx, { x, y, w: 150, h: 150 }, 0, t);
}, () => [1200, 520, 1500, 0.36, '#231d57']);
export const discAtTill = tillShot.on((t) => { const y = 196 + 6 * Math.sin(t * 3); return rect(TILL.x - 30, y - 150, 300, 300); });
export const coinOutline = tillShot.on((t, s) => { const [x, y] = coinAt(t, s); return rect(x - 75, y - 75, 150, 150); });
export function paintCoin(ctx, { x, y, w }, share) { halo(ctx, x, y, w * 1.3, P.g1, 0.5); form(ctx, (c) => c.arc(x, y, w / 2, 0, 7), P.g1, orb(x - w * 0.16, y - w * 0.2, w * 0.7, '#fff8dc', 0.95)); ctx.strokeStyle = rgba(P.g3, 0.8 * (1 - share)); ctx.lineWidth = w * 0.045; ctx.beginPath(); ctx.arc(x, y, w * 0.38, 0, 7); ctx.stroke(); }

// ── 6.25, 6.26 · the bar is back ──
const GROUND = 890;
const MOON = { x: 1660, y: 170, r: 62 };
const streetArt = (lit) => art(`129h bar street ${lit}`, 2500, 1400, (c) => {
  c.drawImage(air(`bar sky ${lit}`, 2500, 1400, [[1300, 900, 900, 1.7, 0.6]], { stops: LILAC, low: 0.07, seed: 1520 }), 0, 0, 2500, 1400);
  const house = (x, w, h, tone, roof) => { form(c, rect(x, GROUND + 150 - h, w, h), tone, sh(x, GROUND + 150 - h, x + w * 0.7, GROUND + 100, mixed(tone), 0.6)); form(c, [[x - 20, GROUND + 150 - h], [x + w * 0.5, GROUND + 150 - h - roof], [x + w + 20, GROUND + 150 - h]], SPRING.plum); for (let k = 0; k < 2; k++) for (let i = 0; i < Math.floor(w / 130); i++) form(c, rect(x + 40 + i * 130, GROUND + 190 - h + k * 150, 62, 88), '#2a2566', sh(x + i * 130, 0, x + i * 130 + 90, 0, '#5b50a4', 0.6)); };
  house(120, 420, 560, '#4b3f94', 120); house(560, 330, 450, '#5d4a9c', 90); house(1790, 400, 600, '#51439a', 130); house(2210, 330, 470, '#43388a', 100);
  // the bar
  form(c, rect(890, GROUND - 400, 900, 550), '#6a4f9e', sh(880, GROUND - 420, 1300, GROUND, '#a878b4', 0.7)); form(c, rect(870, GROUND - 440, 940, 50), SPRING.plum, sh(0, GROUND - 444, 0, GROUND - 400, SPRING.lav[1], 0.7));
  form(c, rect(0, GROUND + 150, 2500, 400), '#3b2f7c', sh(0, GROUND + 140, 0, GROUND + 330, '#8a70c0', 0.6));
}, 0.75);
const mixed = () => '#8f7ac8';
const DOOR = { x: 1280, w: 210, h: 340 };
const DOTS = { B: ['1110', '1001', '1110', '1001', '1110'], A: ['0110', '1001', '1111', '1001', '1001'], R: ['1110', '1001', '1110', '1010', '1001'] };
/** A double bass: foot in the origin, h px high, neck up */
export const bass = (ctx, x, y, h, rot) => placed(ctx, x, y, h / 1000, rot, (c) => c.drawImage(art('129h double bass', 460, 1040, (q) => {
  q.translate(230, 1020);
  form(q, rect(-7, -60, 14, 60), '#e9dcf6');
  form(q, rect(-20, -960, 40, 440), '#5a3350', sh(-22, 0, 10, 0, '#d79a80', 0.7));
  form(q, (p) => { p.moveTo(-18, -980); p.bezierCurveTo(-46, -1010, 46, -1010, 20, -980); p.lineTo(26, -900); p.lineTo(-26, -900); p.closePath(); }, '#c9785a');
  for (const [px, py] of [[-34, -960], [34, -940], [-34, -920], [34, -900]]) form(q, (p) => p.ellipse(px, py, 18, 9, 0, 0, 7), '#f3e2c4');
  form(q, (p) => { p.moveTo(0, -640); p.bezierCurveTo(70, -640, 150, -600, 150, -520); p.bezierCurveTo(150, -450, 96, -440, 100, -380); p.bezierCurveTo(104, -320, 200, -310, 200, -190); p.bezierCurveTo(200, -80, 110, -46, 0, -46); p.bezierCurveTo(-110, -46, -200, -80, -200, -190); p.bezierCurveTo(-200, -310, -104, -320, -100, -380); p.bezierCurveTo(-96, -440, -150, -450, -150, -520); p.bezierCurveTo(-150, -600, -70, -640, 0, -640); p.closePath(); }, '#d98a62', sh(-190, -640, 40, -260, '#ffdca8', 0.9), sh(210, -30, 40, -240, '#8a4650', 0.8));
  q.strokeStyle = '#4a2744'; q.lineWidth = 11; q.lineCap = 'round'; for (const side of [-1, 1]) { q.beginPath(); q.moveTo(side * 64, -390); q.bezierCurveTo(side * 30, -340, side * 96, -300, side * 60, -250); q.stroke(); }
  form(q, rect(-54, -270, 108, 18), '#f3e2c4'); q.strokeStyle = '#fff4dc'; q.lineWidth = 3.5; for (const px of [-12, -4, 4, 12]) { q.beginPath(); q.moveTo(px * 0.8, -950); q.lineTo(px * 2, -120); q.stroke(); }
}, 1.25), -230, -1020, 460, 1040));
export const barShot = filmed(track((s) => [[s.a - 0.6, 1230, 470, 0.97], [s.w('then') - 0.05, 1200, 505, 1.02], [s.b + 0.6, 1170, 530, 1.1, (u) => u]]), (ctx, t, s) => {
  const from = s.w('bar') - 0.55;
  const u = t - from;
  // it stutters like an old lamp, softly, and then stays on
  const on = u < 0 ? 0 : Math.min(1, Math.max(settle(0.0, 0.1, u) * (1 - settle(0.12, 0.24, u)) * 0.45, settle(0.24, 0.34, u) * (1 - 0.6 * settle(0.38, 0.5, u)) * 0.75, settle(0.52, 0.7, u)));
  ctx.drawImage(streetArt(0), -270, -150, 2500, 1400);
  if (!barShot.gone) paintCoin(ctx, { x: MOON.x, y: MOON.y, w: MOON.r * 2 }, 1);
  const X0 = 620; const ground = GROUND;
  halo(ctx, X0 + 450, 420, 780, '#ffcf9a', 0.5 * on);
  // two windows and the door
  for (const x of [700, 940]) form(ctx, rect(x, ground - 270, 180, 160), mixTone(on), orb(x + 90, ground - 180, 170, '#fff4cc', 0.9 * on));
  form(ctx, rect(DOOR.x - DOOR.w / 2 - 16, ground - DOOR.h - 16, DOOR.w + 32, DOOR.h + 16), SPRING.teal[0], sh(DOOR.x - 120, ground - 360, DOOR.x, ground, SPRING.teal[1], 0.9));
  form(ctx, rect(DOOR.x - DOOR.w / 2, ground - DOOR.h, DOOR.w, DOOR.h), mixTone(on), orb(DOOR.x, ground - 150, 280, '#fff4cc', 0.95 * on));
  if (on > 0) { ctx.save(); ctx.globalAlpha *= on; form(ctx, [[DOOR.x - DOOR.w / 2, ground], [DOOR.x + DOOR.w / 2, ground], [DOOR.x + 260, ground + 190], [DOOR.x - 200, ground + 190]], null, sh(0, ground - 6, 0, ground + 190, '#ffd9a0', 0.85)); ctx.restore(); }
  // the sign on the roof: bulbs
  form(ctx, (c) => c.roundRect(X0 + 40, 70, 820, 340, 26), '#2f2570', sh(X0 + 30, 60, X0 + 400, 300, '#6d5fb8', 0.7));
  for (const x of [X0 + 160, X0 + 740]) form(ctx, rect(x - 9, 410, 18, 70), SPRING.plum);
  [...'BAR'].forEach((letter, k) => DOTS[letter].forEach((row, j) => [...row].forEach((dot, i) => { if (dot === '0') return; const [x, y] = [X0 + 108 + k * 256 + i * 56, 128 + j * 56]; form(ctx, (c) => c.arc(x, y, 17, 0, 7), '#5a4a8e'); if (on > 0) { ctx.save(); ctx.globalAlpha *= on; halo(ctx, x, y, 46, '#ffc890', 0.5); bulb(ctx, x, y, 18); ctx.restore(); } })));
  // the band: a bass that is higher than the door, two people push
  const hit = s.w('band') + 0.02;
  const come = lin(s.w('then') - 0.55, hit, t);
  const knock = ring(t - hit, 3, 5);
  const bx = mix(430, DOOR.x - 100, come ** 1.1) + 14 * knock;
  if (come > 0) {
    const h = 430;
    under(ctx, bx - 110, ground + 74, 200, 0.4);
    personS(ctx, bx - 330, ground + 70, h, { t, ...folk(5), ph: bx / (STRIDE * h), amp: come < 1 ? 1 : 0, arms: 'desk', bow: 0.2, l: 0.5, r: 1, front: 0.5 });
    bass(ctx, bx - 40, ground + 66, 500, 0.32 + 0.1 * knock + 0.02 * Math.sin(t * 9) * (1 - lin(hit, hit + 0.1, t)));
    personS(ctx, bx - 175, ground + 76, h, { t: t + 1, ...folk(18), ph: bx / (STRIDE * h) + 0.4, amp: come < 1 ? 1 : 0, arms: 'desk', bow: 0.25 + 0.05 * knock, l: 0.5, r: 1, front: 0.5 });
    if (t > hit) for (let i = 0; i < 5; i++) { const k = lin(hit, hit + 0.4, t); const a = -2.4 + i * 0.5; const [x, y] = [DOOR.x + 30, ground - DOOR.h + 6]; ctx.strokeStyle = rgba('#fff4cc', 1 - k); ctx.lineWidth = 8 * (1 - k) + 1; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x + (30 + 50 * k) * Math.cos(a), y + (30 + 50 * k) * Math.sin(a)); ctx.lineTo(x + (50 + 90 * k) * Math.cos(a), y + (50 + 90 * k) * Math.sin(a)); ctx.stroke(); }
  }
}, () => [1200, 560, 1500, 0.40, '#1c1748']);
const mixTone = (on) => mixHex('#241f5c', '#f3b07c', on);
export const moonOutline = barShot.on(() => rect(MOON.x - MOON.r, MOON.y - MOON.r, 2 * MOON.r, 2 * MOON.r));
export const barDoor = barShot.on(() => rect(DOOR.x - DOOR.w / 2, GROUND - DOOR.h, DOOR.w, DOOR.h));

// ── 6.27, 6.28 · back to school ──
const auditoriumArt = () => art('129h lecture hall', 2300, 1300, (c) => {
  c.drawImage(air('lecture', 2300, 1300, [[1150, 330, 820, 1.7, 0.7]], { stops: LAGOON, low: 0.14, seed: 1526 }), 0, 0, 2300, 1300);
  for (let i = 0; i < 7; i++) form(c, (q) => q.roundRect(210 + i * 290, 40, 150, 190, [75, 75, 0, 0]), '#f6d8a4', orb(285 + i * 290, 130, 130, '#fff8dc', 0.9));
  form(c, rect(0, 1010, 2300, 290), '#275a74', sh(0, 1000, 0, 1200, '#8ccdb0', 0.6));
}, 0.75);
const benchArt = (row) => art(`129h bench ${row}`, 2300, 220, (c) => { form(c, (q) => { q.moveTo(0, 50); q.quadraticCurveTo(1150, -30, 2300, 50); q.lineTo(2300, 220); q.lineTo(0, 220); q.closePath(); }, [SPRING.lav[0], SPRING.lav[0], '#7461ba'][row], sh(0, 0, 0, 200, SPRING.lav[1], 0.75)); c.strokeStyle = '#ffe2b8'; c.lineWidth = 12; c.beginPath(); c.moveTo(0, 50); c.quadraticCurveTo(1150, -30, 2300, 50); c.stroke(); }, 0.75);
const TIERS = [{ y: 330, h: 250, n: 11, w: 1560 }, { y: 490, h: 320, n: 10, w: 1800 }, { y: 670, h: 400, n: 9, w: 2100 }];
const LECTERN = { x: 1330, y: 990, w: 330, h: 400 };
const FIFTY = { look: { ...WHO.you.look, hair: '#8f8aa8' }, hair: 'short' };
export const paintDesk = (ctx, { x, y, w, h }, share) => { // lectern to counter
  form(ctx, [[x - w * mix(0.44, 0.5, share), y - h / 2], [x + w * mix(0.5, 0.5, share), y - h * mix(0.42, 0.5, share)], [x + w * mix(0.38, 0.48, share), y + h / 2], [x - w * mix(0.38, 0.48, share), y + h / 2]], '#f0ae80', sh(x - w / 2, y - h / 2, x + w * 0.2, y + h * 0.3, '#ffe6b8', 0.9), sh(x + w / 2, y + h / 2, x, y, '#a8605c', 0.7));
};
export const schoolShot = filmed(track((s) => [[s.a - 0.6, 900, 560, 1.12], [s.w('everyone'), 960, 530, 1.0], [s.b + 0.6, 1010, 540, 1.07, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(auditoriumArt(), -190, -110, 2300, 1300);
  const rise = s.w('everyone') + 0.05;
  TIERS.forEach(({ y, h, n, w }, row) => {
    for (let i = 0; i < n; i++) {
      const x = 960 + ((i - (n - 1) / 2) * w) / n;
      const start = rise + 0.045 * Math.abs(i - 1) + 0.09 * (2 - row);
      const up = bk(lin(start, start + 0.34, t), 1.3);
      const arc = -20 + 0.00006 * (x - 960) ** 2;
      little(ctx, `student ${(i * 3 + row) % 8}`, x, y + arc + h * 0.72 - h * 0.3 * up, h, 0.02 * Math.sin(t * 2 + i * 1.3 + row), { ...folk((i * 3 + row) % 8 + 4), arms: 'carry', loadW: 150, l: 0.6, r: 0.6 });
      // the notebooks open
      const open = settle(s.w("you're") + 0.03 * i, s.w('professor') + 0.1 + 0.03 * i, t);
      if (open > 0) placed(ctx, x, y + arc + h * 0.72 - h * 0.3 * up - h * 0.56, h / 1000, 0.03 * Math.sin(t * 9 + i), (c) => { for (const side of [-1, 1]) form(c, [[0, 0], [side * 150 * open, -34], [side * 150 * open, 110], [0, 140]], '#f4ecff', sh(side * 150, -30, 0, 60, '#ffffff', 0.9), sh(0, 0, side * 50, 0, '#a894d8', 0.6)); });
    }
    ctx.drawImage(benchArt(row), -190, y + 60, 2300, 220);
  });
  form(ctx, rect(-300, 900, 2600, 300), '#2f6a80', sh(0, 890, 0, 1080, '#a9dcc0', 0.7));
  // the lectern, and you, who only look for a seat
  const L = LECTERN;
  under(ctx, L.x, L.y + 6, 220);
  if (!schoolShot.gone) paintDesk(ctx, { x: L.x, y: L.y - L.h / 2, w: L.w, h: L.h }, 0);
  const stop = s.w('professor') - 0.2;
  const x = 420 + 560 * s2(lin(s.a - 0.7, stop, t)) ** 0.9;
  const h = 700;
  const flinch = settle(stop, stop + 0.2, t);
  under(ctx, x, 1006, 130);
  personS(ctx, x, 1002, h, { t, ...FIFTY, ph: x / (STRIDE * h), amp: 1 - settle(stop - 0.25, stop, t), turn: mix(1, 0.15, flinch), lean: -0.2 * flinch, arms: 'down', l: 0.6, r: 0.9 });
  placed(ctx, x - 0.13 * h, 1002 - 0.63 * h, h / 1000, 0.05 * Math.sin((x / (STRIDE * h)) * 12), (c) => { form(c, (q) => q.roundRect(-150, -150, 190, 290, 60), SPRING.lav[1], sh(-160, -150, 0, 60, SPRING.lav[2], 0.9), sh(50, 150, -60, 40, SPRING.lav[0], 0.8)); form(c, (q) => q.roundRect(-134, 10, 130, 100, 26), SPRING.lav[0], sh(-140, 0, -40, 90, SPRING.lav[1], 0.8)); c.strokeStyle = SPRING.lav[0]; c.lineWidth = 26; c.lineCap = 'round'; c.beginPath(); c.moveTo(10, -130); c.quadraticCurveTo(120, -130, 116, 20); c.stroke(); });
}, () => [960, 560, 1450, 0.40, '#0f2a48']);
export const lecternOutline = schoolShot.on(() => rect(LECTERN.x - LECTERN.w / 2, LECTERN.y - LECTERN.h, LECTERN.w, LECTERN.h));

// ── 6.29 to 6.32 · hot sauce ──
const roadArt = () => art('129h road stall', 2500, 1400, (c) => {
  c.drawImage(air('road', 2500, 1400, [[1500, 660, 900, 1.8, 0.66]], { stops: [[0, '#4f7fd0'], [0.3, '#7fb8dc'], [0.55, '#c9c0e8'], [0.8, '#e8b8a8'], [1, '#ffe0b4']], low: 0.02, seed: 1530 }), 0, 0, 2500, 1400);
  form(c, (q) => blob(q, [[-100, 860], [200, 620], [520, 700], [860, 540], [1240, 700], [1700, 590], [2100, 700], [2600, 600], [2600, 900], [-100, 900]]), SPRING.lav[1], sh(0, 520, 0, 780, SPRING.lav[2], 0.8));
  form(c, (q) => blob(q, [[-100, 900], [300, 760], [900, 790], [1500, 740], [2100, 800], [2600, 760], [2600, 960], [-100, 960]]), SPRING.mint[1], sh(0, 720, 0, 880, SPRING.mint[2], 0.8));
  form(c, rect(0, 880, 2500, 520), '#b97a86', sh(0, 870, 0, 1080, '#f7c8a0', 0.8)); form(c, [[1700, 880], [1800, 880], [2700, 1300], [1500, 1400]], '#8d7ab8', sh(1700, 880, 2000, 1300, '#c9b8e6', 0.6));
}, 0.75);
const bottleArt = () => art('129h sauce bottle', 120, 260, (c) => {
  form(c, (q) => { q.moveTo(46, 40); q.lineTo(74, 40); q.lineTo(76, 88); q.bezierCurveTo(104, 104, 108, 124, 108, 150); q.lineTo(108, 236); q.quadraticCurveTo(108, 252, 92, 252); q.lineTo(28, 252); q.quadraticCurveTo(12, 252, 12, 236); q.lineTo(12, 150); q.bezierCurveTo(12, 124, 16, 104, 44, 88); q.closePath(); }, '#ee8a4e', sh(6, 60, 70, 180, '#ffd58e', 0.95), sh(120, 260, 60, 170, '#a84e52', 0.7));
  form(c, (q) => q.roundRect(40, 10, 40, 38, 8), SPRING.teal[1], sh(38, 0, 70, 0, SPRING.teal[2], 0.8)); form(c, rect(13, 146, 94, 68), '#fff1d6'); form(c, (q) => { q.moveTo(60, 156); q.bezierCurveTo(92, 182, 80, 206, 60, 206); q.bezierCurveTo(40, 206, 30, 182, 60, 156); }, '#f2a53c');
}, 1.5);
const STALL = { x: 880, y: 700, w: 1060, h: 300 };
const BEHIND = 1190; // your feet behind the counter
const PYRAMID = [[0, 0], [1, 0], [2, 0], [3, 0], [0.5, 1], [1.5, 1], [2.5, 1], [1, 2], [2, 2], [1.5, 3]];
const tacoArt = () => art('129h taco', 260, 170, (c) => {
  form(c, (q) => q.arc(130, 140, 112, Math.PI, 0), '#d8964e', sh(20, 20, 160, 130, '#ffe0a0', 0.8)); const v = chances(1533, 30); for (let i = 0; i < 9; i++) form(c, (q) => q.arc(40 + i * 23, 62 - 34 * Math.sin((Math.PI * (i + 1)) / 10), 20 + 6 * v[i], 0, 7), [SPRING.mint[1], '#f3a25c', SPRING.mint[2]][i % 3], orb(34 + i * 23, 50 - 34 * Math.sin((Math.PI * (i + 1)) / 10), 24, '#fffbe0', 0.6)); form(c, (q) => { q.arc(122, 148, 108, Math.PI, 0); }, '#f0b45e', sh(10, 30, 130, 140, '#fff0b8', 0.9), sh(250, 160, 150, 100, '#b0683c', 0.6));
}, 1.5);
/** The sign over the stall: one word each, later it hangs askew and drops */
function stallSign(ctx, t, s, fail, falls) {
  const drop = (word) => bk(lin(s.w(word) - 0.12, s.w(word) + 0.14, t), 1.6);
  const tilt = 0.12 * settle(fail, fail + 0.25, t) + 0.05 * ring(t - fail - 0.2, 2, 3);
  placed(ctx, STALL.x - STALL.w / 2 + 60, 40 + 1500 * falls ** 2, 1, tilt + 0.5 * falls, (c) => { form(c, (q) => q.roundRect(-10, -56, 960, 150, 24), '#4a3f94', sh(-20, -60, 420, 80, SPRING.lav[1], 0.8)); ['HOT', 'SAUCE'].forEach((word, i) => { const u = drop(word.toLowerCase()); if (u > 0) placed(c, i ? 620 : 200, 62, Math.max(0.01, u), 0, (q) => type(q, word, 0, 0, { size: 136, align: 'center', color: i ? '#ffd9a0' : '#ffc08a' })); }); });
}
export const stallShot = filmed(track((s) => [[s.a - 0.6, 900, 520, 1.04], [s.w('sauce') + 0.1, 910, 495, 0.94], [s.w('fails') + 0.3, 930, 500, 0.97], [s.w('eat') + 0.1, 800, 500, 1.26], [s.b + 0.6, 790, 500, 1.34, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(roadArt(), -250, -150, 2500, 1400);
  const S = STALL;
  const fail = s.w('fails') - 0.02;
  // a car that does not stop: its wind does the rest
  const pass = lin(fail - 0.75, fail + 0.5, t);
  if (pass > 0 && pass < 1) { const x = mix(2500, -500, pass); ctx.save(); ctx.translate(x, 860); ctx.scale(-0.42, 0.42); ctx.drawImage(boatArt(), -750, -610, 1500, 640); ctx.restore(); for (let i = 0; i < 6; i++) { ctx.strokeStyle = rgba('#fff6e0', 0.6); ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x + 360 + i * 40, 640 + i * 36); ctx.lineTo(x + 620 + i * 70, 640 + i * 36); ctx.stroke(); } }
  const [l, r] = [S.x - S.w / 2, S.x + S.w / 2];
  const gust = 0.05 * ring(t - fail, 1.4, 2);
  for (const x of [l + 34, r - 54]) form(ctx, rect(x, 210, 22, 780), '#c98a8e', sh(x - 4, 0, x + 18, 0, '#ffe6cc', 0.8));
  // you behind the counter
  const px = S.x - 180;
  const h = 860;
  const eat = settle(s.w('still') - 0.25, s.w('eat') + 0.05, t);
  const sad = settle(fail + 0.1, fail + 0.4, t) * (1 - eat);
  const chew = eat * 6 * Math.sin(t * 13) * settle(s.w('eat') + 0.1, s.w('eat') + 0.2, t);
  ctx.save(); ctx.beginPath(); ctx.rect(l, -100, S.w, S.y + 100); ctx.clip();
  personF(ctx, px, BEHIND + 14 * sad, h, { t, ...WHO.you, arms: 'none', nod: -0.5 * sad, turn: 0.35, l: 0.5, r: 1 });
  ctx.restore();
  under(ctx, S.x, S.y + S.h + 4, 560, 0.35, 0.05);
  if (!stallShot.gone) paintDesk(ctx, { x: S.x, y: S.y + S.h / 2, w: S.w, h: S.h }, 1);
  form(ctx, rect(l - 26, S.y - 26, S.w + 52, 30), '#ffe9c4', sh(0, S.y + 6, 0, S.y - 20, '#d99a80', 0.4));
  // the awning
  for (let i = 0; i < 10; i++) { const w = (S.w + 80) / 10; const x = l - 40 + i * w; const lift = 26 * gust * Math.sin(i * 0.8 + t * 12) * 6; form(ctx, (c) => { c.moveTo(mix(x, S.x, 0.08), 150); c.lineTo(mix(x + w, S.x, 0.08), 150); c.lineTo(x + w, 290 + lift); c.quadraticCurveTo(x + w / 2, 346 + lift, x, 290 + lift); c.closePath(); }, i % 2 ? '#fff1d6' : SPRING.teal[1], sh(0, 140, 0, 300, i % 2 ? '#ffffff' : SPRING.teal[2], 0.7)); }
  const falls = Math.max(0, t - fail - 0.4);
  if (!falls) stallSign(ctx, t, s, fail, falls);
  // ten bottles: stacked with speed, down with a gust
  PYRAMID.forEach(([col, row], i) => {
    const start = s.w('start') - 0.1 + 0.075 * i;
    const up = xo(lin(start, start + 0.24, t)); if (up <= 0) return;
    const v = chances(1535 + i, 6);
    const [hx, hy] = [S.x + 60 + col * 104, S.y - 22 - row * 130];
    const late = fail + 0.02 + 0.035 * (3 - row) + 0.05 * v[0];
    const u = Math.max(0, t - late);
    let [x, y, rot] = [hx, hy - 420 * (1 - up), 0];
    if (u > 0 && i !== 0) { x = hx - (260 + 420 * v[1]) * u * (row + 0.6); y = hy - 160 * u * v[2] + 1500 * u * u; rot = -(2 + 5 * v[3]) * u; }
    if (i === 0 && t > s.w('still') - 0.3) return; // the last one: you have it
    placed(ctx, x, y - 70, 0.56, rot + 0.03 * Math.sin(t * 20 + i) * settle(fail - 0.25, fail, t) * (u > 0 ? 0 : 1), (c) => c.drawImage(bottleArt(), -60, -130, 120, 260));
  });
  // taco and the last bottle
  const look = WHO.you.look;
  const sh1 = [px - 0.1 * h, BEHIND - 0.755 * h]; const sh2 = [px + 0.1 * h, BEHIND - 0.755 * h];
  const taco = [mix(px - 170, px - 40, eat), mix(S.y - 40, BEHIND - 0.845 * h, eat) + chew];
  const shake = eat * 16 * Math.sin(t * 22) * (1 - settle(s.w('eat') + 0.2, s.w('eat') + 0.3, t));
  const bottle = [mix(px + 210, px + 160, eat), mix(S.y - 50, BEHIND - 0.96 * h, eat) + shake];
  if (eat > 0) placed(ctx, bottle[0] - 20, bottle[1] - 20, 0.9, -2.2 * eat, (c) => c.drawImage(bottleArt(), -60, -150, 120, 260));
  sleeveArm(ctx, [sh2, [px + 250, mix(S.y - 80, BEHIND - 0.72 * h, eat)], [bottle[0] + 24, bottle[1] + 10]], h, look);
  if (eat > 0) { ctx.save(); ctx.globalAlpha *= settle(s.w('still') - 0.25, s.w('still') - 0.1, t); placed(ctx, taco[0] + 10, taco[1] - 20, 1, 0.1 + 0.02 * chew, (c) => c.drawImage(tacoArt(), -130, -100, 260, 170)); ctx.restore(); }
  sleeveArm(ctx, [sh1, [px - 250, mix(S.y - 60, BEHIND - 0.62 * h, eat)], [taco[0] - 70, taco[1] + 36]], h, look);
  if (falls && falls < 1.2) stallSign(ctx, t, s, fail, falls);
  petals(ctx, t, { count: 10, seed: 9, speed: 160, size: 8 });
}, () => [900, 520, 1600, 0.30, '#3a4a9a']);
export const stallOutline = stallShot.on(() => rect(STALL.x - STALL.w / 2, STALL.y, STALL.w, STALL.h));
