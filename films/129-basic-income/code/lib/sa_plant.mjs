// S.07 to S.09: the plant in Flint, cut open. Arms take over one place after the other, below them half of the coats go home, and Bergmann hangs them back. S.10, S.11: the year is a belt that leaves the plant after six months.
import { art, form, halo, lin, limb, mix, orb, P, personF, personS, q4, rgba, s2, sh, STRIDE, type, words, xo } from '../../../../bausatz/index.mjs';
import { ground, held } from './s7_parts.mjs';
import { beam, painted, placed, rect, RUST_STOPS, settle, TONE } from './sa_parts.mjs';
import { chances, crowd, WHO } from './signs.mjs';
import { filmed, longShadow, track } from './s4_parts.mjs';
import { tree } from './s3a_parts.mjs';

// ── S.07 to S.09: two floors, 2700 × 2210 ──
const FLOOR = { w: 2700, h: 2210, beam: 216, belt: 800, slab: 965, rail: 1300, ground: 1965 };
const STATIONS = [330, 710, 1090, 1470, 1850, 2230];
const TAKEN = [2, 4, 1, 3]; // the places that go to the machines, in this order
const swapAt = (s, i) => { const order = TAKEN.indexOf(i); return order < 0 ? 1e9 : s.w('machines') + 0.1 + order * 0.6; };
const HOOKS = Array.from({ length: 12 }, (_, i) => 330 + i * 186);
const COATS = Array.from({ length: 12 }, (_, i) => crowd([1, 2, 9, 3, 4, 6, 7, 12, 14, 8, 10, 21][i]));
const steel = (c, x, y, w, h, vertical = false) => form(c, rect(x, y, w, h), '#4a2f30', vertical ? sh(x - 4, 0, x + w * 0.7, 0, '#d99a58', 0.65) : sh(0, y - 4, 0, y + h * 0.7, '#d99a58', 0.5), vertical ? sh(x + w + 4, 0, x + w * 0.5, 0, '#180f1a', 0.8) : sh(0, y + h + 4, 0, y + h * 0.5, '#180f1a', 0.8));
const plantArt = () => art('129j plant', FLOOR.w, FLOOR.h, (c) => {
  c.drawImage(ground('j plant wall', FLOOR.w, 1000, [[620, 380, 420, 1.7, 0.5], [1500, 350, 420, 1.7, 0.55], [2330, 380, 380, 1.6, 0.45]], { stops: RUST_STOPS, low: 0.14, seed: 907 }), 0, 0);
  c.drawImage(ground('j cloak wall', FLOOR.w, 1300, [[2300, 560, 520, 1.7, 0.62], [900, 420, 460, 2, 0.26]], { stops: RUST_STOPS, low: 0.13, seed: 908 }), 0, 960);
  for (let i = -1; i < 5; i++) { // the saw teeth of the roof with their skylights
    const x = i * 600 + 60;
    form(c, [[x, -10], [x + 600, -10], [x + 600, 60], [x + 340, 210], [x + 300, 70], [x, 210]], '#1a1019');
    form(c, [[x + 304, 76], [x + 342, 206], [x + 592, 64], [x + 592, 40]], '#f3c27a', sh(x + 580, 40, x + 330, 180, '#fff3cc', 0.9));
    for (const u of [0.33, 0.66]) form(c, [[x + 338 + 252 * u, 208 - 144 * u], [x + 346 + 252 * u, 203 - 144 * u], [x + 312 + 282 * u, 72 - 30 * u], [x + 304 + 282 * u, 74 - 30 * u]], '#1a1019');
  }
  for (let y = 1020; y < 1940; y += 56) for (let x = 40; x < 2560; x += 118) form(c, rect(x + ((y / 56) % 2) * 59, y, 112, 50), null, sh(x, y - 6, x, y + 44, '#d99a58', 0.07));
  steel(c, 0, FLOOR.beam, FLOOR.w, 124);
  steel(c, 0, FLOOR.slab, FLOOR.w, 78);
  for (const x of [130, 1290, 2470]) steel(c, x, 340, 40, 625, true);
  for (const x of [110, 2470]) steel(c, x, 1043, 40, 930, true);
  form(c, rect(0, FLOOR.ground - 90, FLOOR.w, 400), '#3a2426', sh(2500, 1860, 1500, 2160, '#c98640', 0.55));
  for (let i = 0; i < 3; i++) form(c, rect(0, FLOOR.ground - 40 + i * 62, FLOOR.w, 3), rgba('#150f1e', 0.5));
  for (const x of [240, 960, 1680]) { for (const dx of [40, 420]) form(c, rect(x + dx, 1800, 26, 92), '#2a1a22'); form(c, rect(x, 1776, 500, 34), '#6a4434', sh(0, 1770, 0, 1800, '#f0bf78', 0.7)); }
  form(c, rect(0, FLOOR.rail - 54, 2540, 84), '#4f3029', sh(0, FLOOR.rail - 60, 0, FLOOR.rail, '#d99a58', 0.5), sh(0, FLOOR.rail + 40, 0, FLOOR.rail, '#180f1a', 0.8));
  form(c, rect(2544, 1176, 176, 712), '#2a1a22'); form(c, rect(2560, 1190, 160, 700), '#f0b868', sh(2720, 1160, 2560, 1560, '#fff0c4', 0.9)); // the way out, with the evening in it
}, 1);
/** The front of the belt: it hides the legs of those who work behind it */
const beltArt = () => art('129j line', FLOOR.w, 180, (c) => {
  form(c, rect(0, 22, FLOOR.w, 150), '#2a1a22', sh(0, 30, 0, 110, '#8a5230', 0.45));
  for (let x = 40; x < FLOOR.w; x += 92) { form(c, (q) => q.arc(x, 84, 24, 0, 7), '#5a3a34', sh(x - 26, 60, x + 10, 110, '#e0a868', 0.8)); form(c, (q) => q.arc(x, 84, 6, 0, 7), '#180f1a'); }
  form(c, rect(0, 0, FLOOR.w, 30), '#6a4236', sh(0, -4, 0, 24, '#f0bf78', 0.8));
}, 1);
const carArt = (i) => art(`129j sedan ${i}`, 520, 210, (c) => {
  const [base, lit, dark] = [['#7d4a34', '#f3bf80', '#351d22'], ['#5a4a5c', '#dcb8a0', '#241a2c'], ['#8f6a3c', '#ffe0a0', '#3f2a26']][i];
  c.translate(10, 6);
  form(c, [[118, 78], [172, 8], [352, 8], [410, 78]], '#241722', sh(120, 0, 300, 80, '#a87a58', 0.5));
  form(c, (q) => { q.moveTo(0, 90); q.lineTo(116, 78); q.lineTo(172, 0); q.lineTo(354, 0); q.lineTo(414, 78); q.lineTo(496, 88); q.lineTo(500, 160); q.lineTo(0, 160); q.closePath(); q.moveTo(178, 14); q.lineTo(134, 76); q.lineTo(252, 76); q.lineTo(252, 14); q.closePath(); q.moveTo(268, 14); q.lineTo(268, 76); q.lineTo(396, 76); q.lineTo(346, 14); q.closePath(); }, base, sh(0, -10, 0, 100, lit, 0.75), sh(0, 170, 0, 100, dark, 0.8));
  for (const x of [108, 392]) form(c, (q) => q.arc(x, 162, 52, Math.PI, 0), '#1a1019');
  form(c, rect(252, 84, 5, 66), dark); form(c, rect(18, 112, 470, 6), lit);
}, 1);
/** An arm of a machine: it comes down from the girder and works by its cyan lamp. down 0..1 */
function arm(ctx, x, down, t, i) {
  if (down <= 0) return;
  const top = 340;
  const work = Math.sin(t * 3.1 + i * 2) * down;
  const elbow = [x - 108 + 26 * work, mix(top - 120, 480, down)];
  const tip = [x + 20 + 60 * work, mix(top - 60, 592 + 16 * Math.cos(t * 6.2 + i), down)];
  const metal = ['#7a6a78', '#ffe0b4', '#241a2c'];
  form(ctx, limb([[x, top + 20], [mix(x, elbow[0], 0.5), (top + elbow[1]) / 2 + 10], elbow], [34, 29, 24]), metal[0], sh(x - 130, 0, x - 20, 0, metal[1], 0.7), sh(x + 40, 0, x - 20, 0, metal[2], 0.7));
  form(ctx, limb([elbow, [mix(elbow[0], tip[0], 0.5), mix(elbow[1], tip[1], 0.5) - 6], tip], [24, 20, 14]), metal[0], sh(elbow[0], elbow[1] - 30, elbow[0] + 10, elbow[1] + 40, metal[1], 0.8));
  form(ctx, rect(x - 52, top - 6, 104, 40 * down), metal[2], sh(x - 60, 0, x + 20, 0, metal[1], 0.6));
  for (const [px, py, r] of [[x, top + 34, 34 * down], [...elbow, 30 * down]]) { form(ctx, (c) => c.arc(px, py, r, 0, 7), metal[2], sh(px - r, py - r, px, py + r * 0.4, metal[1], 0.6)); form(ctx, (c) => c.arc(px, py, r * 0.46, 0, 7), P.c2, orb(px, py, r * 0.4, P.c0, 0.9)); }
  for (const side of [-1, 1]) form(ctx, limb([tip, [tip[0] + side * 26, tip[1] + 14], [tip[0] + side * 14, tip[1] + 44]], [10, 10, 5]), metal[0], sh(tip[0] - 40, 0, tip[0], 0, metal[1], 0.8));
  halo(ctx, tip[0], tip[1] + 44, 170, P.c2, 0.8 * down * (0.75 + 0.25 * Math.sin(t * 11 + i)));
}
const coatArt = (i) => art(`129j coat ${i}`, 300, 520, (c) => {
  const [base, lit, dark] = COATS[i].look.coat;
  c.translate(150, 20);
  for (const side of [-1, 1]) form(c, limb([[side * 62, 66], [side * 96, 190], [side * 92, 300]], [36, 33, 28]), base, sh(120, 0, side * 70, 0, lit, 0.7), sh(-140, 0, side * 90 - 20, 0, dark, 0.7));
  form(c, (q) => { q.moveTo(-34, 30); q.quadraticCurveTo(-92, 40, -96, 86); q.quadraticCurveTo(-76, 250, -112, 470); q.quadraticCurveTo(0, 492, 112, 470); q.quadraticCurveTo(76, 250, 96, 86); q.quadraticCurveTo(92, 40, 34, 30); q.quadraticCurveTo(0, 56, -34, 30); }, base, sh(130, 0, 30, 60, lit, 0.75), sh(-130, 200, -20, 240, dark, 0.85));
  form(c, rect(-2, 50, 4, 420), dark);
  form(c, (q) => { q.moveTo(-36, 30); q.quadraticCurveTo(0, 62, 36, 30); q.quadraticCurveTo(0, 12, -36, 30); }, dark);
}, 1);
/** A coat on its hook: x, y = the hook, swing in radians */
const coat = (ctx, i, x, y, swing) => placed(ctx, x, y, 0.92, swing, (c) => c.drawImage(coatArt(i), -150, -20, 300, 520));
const hook = (ctx, x, y) => { ctx.save(); Object.assign(ctx, { strokeStyle: TONE.brass[1], lineWidth: 8, lineCap: 'round' }); ctx.beginPath(); ctx.moveTo(x, y - 30); ctx.lineTo(x, y - 6); ctx.quadraticCurveTo(x, y + 14, x + 18, y + 6); ctx.stroke(); ctx.restore(); };
const goesHome = (i) => i % 2 === 1; // every second one
/** A small box with what used to stand at the place: a thermos, a cap */
const packed = (c, x, y, w, h) => { form(c, (q) => q.roundRect(x - 20, y - 46, 40, 90, 10), '#5f7a80', sh(x + 24, 0, x - 10, 0, '#ffe6bc', 0.8)); form(c, rect(x - w * 0.42, y + 20, w * 0.84, h - 20), '#7d5a48', sh(x + w / 2, 0, x - w / 3, 0, '#f0bf78', 0.75)); form(c, rect(x - w * 0.42, y + 20, w * 0.84, 12), '#a87a58'); };
const PACE = 520; // px per second
const TALL = [0.95, 1.05, 0.9, 1.07, 0.98, 1.02]; // no two of them are alike
const BERG = { x: 2060, h: 660 };
const takesAt = (s, i) => s.w('half') - 0.45 + 0.07 * i + 0.05 * Math.sin(i * 5);
const backAt = (s, i) => s.w('keep') - 0.12 + 0.2 * (11 - i) / 2;

function lineFloor(ctx, t, s) {
  painted(ctx, '1980s', 400, 322, Math.min(lin(s.w('eighties') - 0.35, s.w('eighties') + 0.1, t), 1 - lin(s.w('machines') - 0.3, s.w('machines') + 0.1, t)), { size: 118, align: 'center', color: '#ffdca2' });
  painted(ctx, 'GENERAL MOTORS', 950, 322, lin(s.w('General') - 0.1, s.w('General') + 0.45, t), { size: 118, align: 'center', color: '#ffdca2' });
  painted(ctx, 'FLINT, MICHIGAN', 1850, 322, lin(s.w('its plants') - 0.1, s.w('its plants') + 0.4, t), { size: 118, align: 'center', color: '#ffdca2' });
  STATIONS.forEach((x, i) => { // whoever has to give up his place steps back and looks on
    const back = s2(lin(swapAt(s, i) - 0.05, swapAt(s, i) + 0.7, t));
    const busy = Math.sin(t * 3.2 + i * 1.7);
    const [px, py, h] = [x + 128 * back, mix(906, 884, back), mix(400, 356, back)];
    placed(ctx, px, py, 1, 0, (c) => held(c, `129j worker ${i}`, t, 400, (q) => personF(q, 0, 0, h, { t, ...crowd(i * 3 + 1), arms: 'carry', hold: mix(0.55 + 0.35 * busy, 0, back), turn: mix(0.4 * busy, -0.7, back), nod: mix(-0.5, 0, back), l: 0.8, r: 0.4, shade: mix(0.6, 0.85, back) }), 15));
  });
  ctx.drawImage(beltArt(), 0, FLOOR.belt - 4, FLOOR.w, 180);
  for (let i = 0; i < 6; i++) { const x = ((i * 560 + 120 * (t - s.a) + 80) % 3360) - 520; ctx.drawImage(carArt(i % 3), x, FLOOR.belt - 196, 520, 210); }
  STATIONS.forEach((x, i) => arm(ctx, x, xo(lin(swapAt(s, i), swapAt(s, i) + 0.8, t)), t, i));
}
function cloakFloor(ctx, t, s) {
  beam(ctx, [[2560, 1190], [2560, 1890]], [[1500, 1890], [1200, 2210]], { a: 0.16 });
  HOOKS.forEach((x, i) => {
    hook(ctx, x, FLOOR.rail);
    const breeze = 0.022 * Math.sin(t * 1.4 + i * 1.3);
    if (!goesHome(i)) { coat(ctx, i, x, FLOOR.rail, breeze + 0.09 * Math.exp(-2.4 * Math.abs(t - takesAt(s, i) - 0.3)) * Math.sin(9 * t)); return; }
    const taken = lin(takesAt(s, i), takesAt(s, i) + 0.22, t);
    const comes = lin(backAt(s, i), backAt(s, i) + 0.75, t);
    if (taken < 1) { ctx.save(); ctx.globalAlpha *= 1 - taken; coat(ctx, i, x + PACE * 0.22 * taken, FLOOR.rail + 40 * taken, breeze); ctx.restore(); }
    if (comes > 0) coat(ctx, i, mix(BERG.x + 130, x, q4(comes)), FLOOR.rail, breeze + 0.34 * Math.sin(Math.PI * comes) + 0.2 * Math.exp(-3 * Math.max(0, t - backAt(s, i) - 0.75)) * Math.sin(8 * (t - backAt(s, i))) * (comes >= 1 ? 1 : 0));
  });
  // they put it on and go home
  ctx.save(); ctx.beginPath(); ctx.rect(-400, 900, 3000, 1500); ctx.clip();
  HOOKS.forEach((x, i) => {
    if (!goesHome(i)) return;
    const px = x + PACE * (t - takesAt(s, i) - 0.1);
    if (px > 2720 || px < x - 900) return;
    const n = (i - 1) / 2;
    const h = 610 * TALL[n];
    const bag = n % 3 === 1; // some have packed their things
    const foot = FLOOR.ground + 34 + 12 * (n % 2);
    longShadow(ctx, px, foot, h, -0.75, 0.12, '#150f1e', 0.45);
    ctx.save(); ctx.translate(px, foot);
    held(ctx, `129j home ${i}`, t, 650, (c, now) => personS(c, 0, 0, h, { t: now, ...COATS[i], ph: (px + PACE * (now - t)) / (STRIDE * h) + i * 0.17, amp: 1, bow: [0.02, 0.1, 0][n % 3], nod: [-0.5, -0.2, -0.75][n % 3], turn: n === 2 ? 0.55 : 1, arms: bag ? 'carry' : 'down', load: bag ? packed : null, l: 0.3, r: 1, front: 0.4, shade: 0.6 }), 15);
    ctx.restore();
  });
  ctx.restore();
  // Bergmann stands at the rail and hangs one after the other back
  const hang = HOOKS.reduce((most, _, i) => (goesHome(i) ? Math.max(most, Math.sin(Math.PI * lin(backAt(s, i) - 0.32, backAt(s, i) + 0.24, t))) : most), 0);
  const [bx, by] = [BERG.x + 20 * Math.sin(t * 0.7), FLOOR.ground + 50];
  longShadow(ctx, bx, by, BERG.h, -0.7, 0.13, '#150f1e', 0.5);
  personF(ctx, bx, by, BERG.h, { t, ...WHO.bergmann, back: 1, arms: 'reach', raise: 0.35 + 0.55 * hang, turn: -0.4 * hang, lean: 14 * hang, l: 0.35, r: 1, shade: 0.65 });
}
export const plantShot = filmed(track((s) => [
  [s.a - 0.7, 880, 560, 1.12], [s.w('General') + 0.3, 1010, 560, 0.99, (u) => u], [s.r('S.08') - 0.5, 1350, 570, 0.94, (u) => u],
  [s.w('half') + 0.15, 1330, 1590, 1.0], [s.r('S.09') + 0.25, 1500, 1600, 0.97, (u) => u], [s.w('keep') + 0.1, 1690, 1590, 0.99, (u) => u], [s.b + 0.6, 1760, 1580, 1.07, (u) => u],
]), (ctx, t, s) => {
  form(ctx, rect(0, -80, FLOOR.w, 90), '#1a1019');
  ctx.drawImage(plantArt(), 0, 0, FLOOR.w, FLOOR.h);
  const level = plantShot.cam(t, s).at[1];
  if (level < 1540) lineFloor(ctx, t, s);
  if (level > 640) cloakFloor(ctx, t, s);
  beam(ctx, [[1000, 210], [1290, 76]], [[300, 960], [900, 960]], { a: 0.16 });
  beam(ctx, [[2200, 210], [2490, 76]], [[1500, 960], [2100, 960]], { a: 0.16 });
}, (t, s) => [1000, 540, 1450, 0.5, '#120a18']);

// ── S.10, S.11: the year as a belt, 4900 × 1300 ──
const YEAR = { w: 4900, h: 1300, x0: 360, plate: 300, belt: 770, wall: 2160 };
const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const yearArt = () => art('129j year', YEAR.w, YEAR.h, (c) => {
  // outside first: sky, hills, meadow
  c.save(); c.translate(1900, 0);
  c.drawImage(ground('j year sky', 3000, 820, [[1650, 760, 430, 2.6, 0.82], [1000, 620, 380, 2.5, 0.2]], { stops: [[0, '#2c2c5a'], [0.34, '#51487c'], [0.6, '#a87488'], [0.84, '#f0b888'], [1, '#fff0c8']], low: 0.12, seed: 910 }), 0, 0);
  for (const [n, y, tone] of [[0, 640, '#9a7484'], [1, 690, '#7a6a5c'], [2, 740, '#6f7a48']]) form(c, (q) => { q.moveTo(0, 1300); for (let x = 0; x <= 3000; x += 50) q.lineTo(x, y - (60 - 12 * n) * Math.sin(x * 0.0024 + n * 1.9 + 0.6) - 16 * Math.sin(x * 0.007 + n)); q.lineTo(3000, 1300); }, tone, sh(1600, y - 90, 1600, y + 60, '#ffdf9c', 0.65));
  form(c, rect(0, 790, 3000, 520), '#7d7a3c', sh(0, 780, 0, 960, '#f0c860', 0.6), sh(0, 1310, 0, 1000, '#33402c', 0.85));
  c.restore();
  tree(c, 4420, 800, 460, 911, ['#6f7a40', '#ffe08c', '#3a4a30'], 1);
  tree(c, 2560, 760, 190, 912, ['#7a7448', '#ffd98c', '#454a34'], 1);
  // the plant, up to its outer wall
  c.drawImage(ground('j year hall', 2200, 960, [[1250, 330, 560, 1.7, 0.5]], { stops: RUST_STOPS, low: 0.13, seed: 912 }), 0, 0);
  for (const x of [120, 900, 1680]) steel(c, x, 0, 44, 900, true);
  steel(c, 0, 60, 2200, 60);
  form(c, rect(0, 880, YEAR.wall + 20, 430), '#33202a', sh(2160, 860, 1300, 1100, '#c98640', 0.5));
  form(c, [[YEAR.wall - 6, 0], [YEAR.wall + 86, 0], [YEAR.wall + 86, 470], [YEAR.wall - 6, 470]], '#3a2230', sh(YEAR.wall + 96, 0, YEAR.wall + 20, 0, '#f0bf78', 0.85));
  for (let y = 0; y < 470; y += 47) form(c, rect(YEAR.wall - 6, y, 92, 4), rgba('#150f1e', 0.6));
}, 1);
const yearBelt = () => art('129j year belt', 3760, 200, (c) => {
  form(c, rect(0, 40, 3700, 84), '#4a2f30', sh(0, 34, 0, 90, '#d99a58', 0.45), sh(0, 130, 0, 80, '#180f1a', 0.7));
  for (let i = 0; i < 12; i++) {
    const x = i * YEAR.plate;
    form(c, rect(x + 4, 6, YEAR.plate - 8, 36), i < 6 ? '#8a5230' : '#d79f38', sh(0, 0, 0, 34, i < 6 ? '#f0bf78' : '#fff0b8', 0.85));
    type(c, MONTHS[i], x + YEAR.plate / 2, 104, { size: 46, font: 'sans', weight: 700, sp: 9, align: 'center', color: i < 6 ? '#f0c98c' : '#fff0c4' });
  }
  for (let x = 130; x < 3700; x += 600) form(c, rect(x, 124, 40, 76), '#2a1a22', sh(x - 4, 0, x + 26, 0, '#d99a58', 0.5));
}, 1);
const QUOTE = { x: 3290, y: 330, size: 176 };
const really = (n) => rect(n ? 3116 : 2580, QUOTE.y - 118, 465, 118); // where the two words stand
/** The meadow in front of the belt: tufts in the light, then big dark blades with flowers close to the lens */
const meadowArt = () => art('129j meadow', 2700, 470, (c) => {
  const v = chances(913, 1600);
  for (let i = 0; i < 330; i++) {
    const near = i / 330; // from the belt to the lens
    const [x, y, h] = [2700 * v[i], 150 + 320 * near ** 1.4, (34 + 150 * near ** 2) * (0.6 + 0.8 * v[i + 330])];
    const lean = (v[i + 660] - 0.35) * h * 0.7;
    const tone = near > 0.72 ? '#33402c' : near > 0.4 ? '#5f6434' : i % 3 ? '#96913f' : '#d8b04c';
    for (const k of [-1, 0, 1]) form(c, [[x + k * h * 0.12 - h * 0.05, y + 10], [x + k * h * 0.3 + lean, y - h * (1 - 0.22 * Math.abs(k))], [x + k * h * 0.12 + h * 0.05, y + 10]], tone, near > 0.4 ? sh(x + lean + 6, y - h, x, y - h * 0.3, '#e8b85c', 0.5) : undefined);
    if (i % 9 === 0 && near > 0.3) form(c, (q) => q.arc(x + lean, y - h - 6, 5 + 9 * near, 0, 7), i % 2 ? '#f4e6c4' : '#e0a0a0', sh(x + lean + 14, y - h - 16, x + lean, y - h, '#fff6dc', 0.8));
  }
}, 1);
const yearShade = (t, s) => [960, 520, 1500, 0.46, '#1c1020'];
export const yearShot = filmed(track((s) => [[s.a - 0.7, 1120, 590, 1.0], [s.w('the plant') + 0.1, 1330, 580, 1.0, (u) => u], [s.w('find out') + 0.15, 3120, 575, 0.96], [s.b + 0.6, 3330, 560, 0.99, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(yearArt(), 0, 0, YEAR.w, YEAR.h);
  // who has the time looks for it: one paints, one looks into the sky, one lies in the grass
  if (t > s.r('S.11') - 0.3) {
    const paints = Math.sin(t * 2.2);
    form(ctx, [[2895, 540], [3035, 528], [3042, 690], [2902, 702]], TONE.paper[0], sh(3060, 500, 2920, 640, '#fff6dc', 0.9));
    form(ctx, (c) => { c.moveTo(2905, 690); for (let i = 0; i <= 10; i++) c.lineTo(2905 + 13 * i, 650 - 22 * Math.sin(i * 0.8) ); c.lineTo(3038, 684); }, '#c98a78');
    form(ctx, (c) => c.arc(2990, 590, 17, 0, 7), P.g2);
    for (const [a, b] of [[2920, 2890], [3020, 3056]]) form(ctx, limb([[a, 696], [b, 800]], [6, 6]), '#5a3a34');
    longShadow(ctx, 2790, 806, 300, -0.9, 0.08, '#2a2a28', 0.4);
    personS(ctx, 2790, 806, 300, { t, ...COATS[3], arms: 'open', act: 0.45 + 0.3 * paints, l: 0.2, r: 1, front: 0.6 });
    longShadow(ctx, 3760, 812, 310, -0.9, 0.08, '#2a2a28', 0.4);
    for (const x of [3862, 3910, 3950]) form(ctx, limb([[3906, 650], [x, 812]], [6, 5]), '#4a3034');
    placed(ctx, 3906, 640, 1, -0.55 + 0.05 * Math.sin(t * 0.9), (c) => { form(c, rect(-84, -19, 150, 38), '#a8683a', sh(0, -24, 0, 10, '#ffe0a0', 0.85)); form(c, rect(60, -25, 34, 50), TONE.brass[0], sh(0, -28, 0, 10, TONE.brass[1], 0.9)); form(c, rect(-104, -11, 24, 22), '#3a2230'); });
    personS(ctx, 3738, 812, 310, { t, ...COATS[7], arms: 'pull', bow: 0.16, nod: 0.25, l: 0.2, r: 1, front: 0.6 });
  }
  ctx.drawImage(yearBelt(), YEAR.x0, YEAR.belt, 3760, 200);
  // they ride on it out of the plant into the other half of the year
  [[430, 1, 1], [1010, 5, 0], [1560, 8, 1], [2060, 9, 0]].forEach(([x0, who, box], i) => {
    const x = x0 + 128 * (t - s.a + 0.7);
    const out = settle(YEAR.wall, YEAR.wall + 260, x);
    const h = [380, 356, 392, 366][i];
    longShadow(ctx, x, YEAR.belt + 24, h, mix(-0.4, -0.8, out), 0.02, '#150f1e', 0.45);
    personS(ctx, x, YEAR.belt + 22, h, { t: t + i, ...COATS[who], ph: x / (STRIDE * h) + i * 0.3, amp: 0.7, arms: 'carry', hold: 1 - out, load: box ? (c, lx, ly, w, h) => { form(c, rect(lx - w / 2, ly, w, h), '#7d5a48', sh(lx + w / 2 + 10, 0, lx - w / 2, 0, '#f0bf78', 0.7)); form(c, rect(lx - w / 2, ly + h * 0.4, w, 10), '#2a1a22'); } : null, nod: mix(-0.35, 0.35, out), l: mix(0.35, 0.2, out), r: 1, front: 0.4 });
  });
  // and one sits on the edge of October and lets the legs dangle
  if (t > s.r('S.11') - 0.3) {
    const x = 3330;
    personF(ctx, x, YEAR.belt + 26 + 0.265 * 340, 340, { t, ...COATS[10], sit: 1, turn: 0.4 * Math.sin(t * 0.6), nod: 0.35, ph: t * 0.4, amp: 0.12, l: 0.2, r: 1 });
  }
  ctx.drawImage(meadowArt(), 2200, 830, 2700, 470);
  const plant = lin(s.w('six months') - 0.15, s.w('six months') + 0.35, t);
  painted(ctx, '6 MONTHS', 1290, 286, plant, { size: 190, align: 'center', color: '#ffdca2' });
  painted(ctx, 'THE PLANT', 1290, 380, lin(s.w('the plant') - 0.1, s.w('the plant') + 0.35, t), { size: 96, align: 'center', color: '#ffdca2' });
  if (yearShot.gone) { // on the way to the doors the two words travel on their own, the rest of the sentence stays
    const rest = { size: QUOTE.size, color: '#fff6e0' };
    type(ctx, '“', 2525, QUOTE.y, rest); type(ctx, ',', 3045, QUOTE.y, rest); type(ctx, 'WANT.”', 3623, QUOTE.y, rest);
  } else {
    const one = s.w('really');
    words(ctx, t, [{ w: '“REALLY,', t: one }, { w: 'REALLY', t: s.w('really', 1) }, { w: 'WANT.”', t: s.w('want') }], QUOTE.x, QUOTE.y, { size: QUOTE.size, align: 'center', color: '#fff6e0' });
  }
  const name = settle(s.w('in his words') - 0.1, s.w('in his words') + 0.4, t);
  if (name > 0) type(ctx, 'BERGMANN', QUOTE.x, QUOTE.y + 84, { size: 48, font: 'sans', weight: 700, sp: 15, align: 'center', color: '#fff6e0', a: name });
}, yearShade);
/** The two words “really” in the sky */
export const reallys = (t, s) => [0, 1].map((n) => yearShot.on(really(n))(t, s));
