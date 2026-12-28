// Rows 1.58 and 1.59. The car stands askew at the edge of the field, its horn sounds, and five hares get up to look.
// Then we follow the sound along the road into a spring morning: mailboxes in fours up to the horizon, and at every fourth one the flag comes up, golden.
import {
  art, blob, circlePts, form, freeze, canvas, halo, kf, limb, lin, memo, mix, mixHex, orb, plate, prng, q4, rgba, s2, scaled, sh, type, H, W, xo, bk, c3o,
} from '../../../../bausatz/index.mjs';
import { AMBER, GOLD } from './look.mjs';
import { driveTimes, drivingHome } from './s1b_car.mjs';
import { ALL, block, box, camera, contact, grow, inside, lamp, placed, still, way } from './s1b_kit.mjs';

// ── 1.58 ──
const CAR = { x: 1000, y: 700, turn: 0.055 };
const REAR = { x: 1000, y: 430, w: 372, h: 150 }; // the rear window on the screen before the car is tilted
export const hornTimes = (s) => ({ start: s.a, end: s.b, boy: s.w('a boy'), horn: s.w('on the way') - 0.1, way: s.w('way') });
const field = () => art('1b evening field', W + 200, H + 120, (c) => {
  c.translate(100, 60);
  c.drawImage(memo('1b evening field sky', () => plate(W + 200, 560, (x, y) => 0.1 + 0.98 * Math.exp(-((Math.hypot((x - 560) / 1.9, y - 470) / 330) ** 1.4)) + 0.2 * (y / 560), [[0, '#7c4f86'], [0.35, '#cf7480'], [0.65, '#ffab72'], [1, '#fff0bd']], { grain: 0.28, seed: 58 })), -100, -60);
  halo(c, 460, 400, 420, '#ffe09a', 0.8); form(c, circlePts(460, 402, 62, 60), '#fff8dc');
  form(c, (q) => blob(q, [[-100, 500, 1], [-100, 424, 1], [260, 440], [700, 416], [1160, 446], [1600, 418], [W + 100, 436, 1], [W + 100, 500, 1]]), '#a0587a', sh(460, 410, 900, 480, '#ffbe84', 0.7));
  form(c, box(-100, 470, W + 200, 700), '#c08a45', sh(460, 460, 820, 800, '#ffdf94', 0.85), sh(-100, 1080, 400, 800, '#5b3158', 0.75), sh(W + 100, 1080, 1500, 760, '#5b3158', 0.85));
  // the road goes past on the right, the field has furrows
  form(c, [[1190, 470], [1240, 470], [W + 100, 760], [W + 100, 1000]], '#7a4c62', sh(1200, 470, 1500, 700, '#ffc58a', 0.6));
  for (let i = -9; i < 14; i++) form(c, [[660 + i * 34, 474], [663 + i * 34, 474], [560 + i * 210, 1140], [520 + i * 210, 1140]], 'rgba(118,66,72,0.45)');
  const random = prng(158);
  for (let i = 0; i < 700; i++) { const y = 480 + 560 * random() ** 1.6; const k = (y - 440) / 300; const x = -100 + (W + 200) * random(); if (x > 1200 + (y - 470) * 1.6 && x < 1240 + (y - 470) * 2.6) continue; form(c, limb([[x, y], [x + 5 * k, y - 26 * k], [x + 13 * k, y - 44 * k]], [2.2 * k, 1.8 * k, 0.6 * k], 5), random() > 0.5 ? '#f3c871' : '#9c6540'); }
}, 1);
/** The car from behind, 620 wide, wheels at y 0 */
const rear = (blink) => art(`1b car from behind ${blink}`, 760, 520, (c) => {
  c.translate(380, 500);
  const [base, lit, deep] = ['#3f6f86', '#ffc98c', '#17283f'];
  for (const s of [-1, 1]) form(c, (q) => q.roundRect(s * 236 - 40, -104, 80, 108, 18), '#161223');
  form(c, box(-266, -70, 532, 36), '#0e0c18');
  form(c, (q) => blob(q, [[-224, -300], [-196, -386], [-150, -438], [0, -452], [150, -438], [196, -386], [224, -300]], { k: 0.42 }), base, sh(-260, -440, -90, -370, lit, 0.95), sh(250, -300, 90, -360, deep, 0.75));
  form(c, (q) => blob(q, [[-300, -78], [-310, -190], [-286, -276], [-210, -304], [210, -304], [286, -276], [310, -190], [300, -78], [260, -48], [-260, -48]], { k: 0.4 }), base, sh(-350, -260, -130, -180, lit, 0.95), sh(350, -120, 110, -200, deep, 0.85), sh(0, -30, 0, -120, deep, 0.6));
  form(c, limb([[-214, -288], [0, -296], [214, -288]], [3, 4, 3], 20), rgba(deep, 0.8)); form(c, limb([[-226, -116], [0, -110], [226, -116]], [3, 4, 3], 20), rgba(deep, 0.8));
  form(c, (q) => q.roundRect(-82, -196, 164, 60, 8), '#e9ddd6', sh(-90, -200, 20, -160, '#fff6e2', 0.8));
  form(c, (q) => q.roundRect(-286, -96, 572, 26, 12), '#b9b2c4', sh(-300, -100, -60, -80, '#ffe6c4', 0.8));
  for (const s of [-1, 1]) { form(c, (q) => q.roundRect(s * 254 - 38, -252, 76, 84, 18), '#5c2f45'); form(c, (q) => q.roundRect(s * 254 - 30, -244, 60, 34, 10), blink ? '#ffd08a' : '#a8643c', blink ? sh(s * 254 - 30, -250, s * 254 + 30, -210, '#fff4d2', 0.9) : sh(0, 0, 1, 1, '#a8643c', 0)); }
}, 1.3);
/** A hare from behind; feet at 0, 0; 200 units high when it stands up. up 0..1 */
function hare(ctx, x, y, s, up, t, i) {
  if (up <= 0.01) up = 0.01;
  const rise = bk(up, 1.2);
  contact(ctx, x, y, 70 * s, '#3c1f3e', 0.6);
  form(ctx, [[x - 34 * s, y], [x + 34 * s, y], [x + 120 * s, y + (90 + 60 * rise) * s], [x + 40 * s, y + (90 + 60 * rise) * s]], 'rgba(60,31,62,0.4)');
  scaled(ctx, x, y, s, (c) => {
    const [fur, lit, deep] = [['#8a5f4c', '#6f4a48', '#9a6f52', '#7a5348', '#8f6550'][i], '#ffd296', '#3c2338'];
    const h = mix(70, 150, rise);
    form(c, (q) => blob(q, [[-46, 0, 1], [-56, -h * 0.34], [-36, -h * 0.78], [0, -h], [36, -h * 0.78], [56, -h * 0.34], [46, 0, 1]]), fur, sh(-70, -h, -8, -h * 0.5, lit, 0.9), sh(70, 0, 6, -h * 0.4, deep, 0.75));
    form(c, circlePts(0, -13, 17, 20), '#ffeed8', sh(-20, -30, 4, -10, '#ffffff', 0.7));
    const hy = -h - 14;
    const alert = 0.07 * Math.sin(t * 3 + i * 2) + 0.35 * (1 - up);
    for (const e of [-1, 1]) { c.save(); c.translate(e * 13, hy - 20); c.rotate(e * (0.16 + alert)); form(c, (q) => blob(q, [[0, 6, 1], [-12, -44], [0, -92 * mix(0.55, 1, up), 1], [12, -44]]), fur, sh(-16, -40, 2, -40, '#ffb48c', 0.95), sh(18, -30, 6, -40, deep, 0.5)); c.restore(); }
    form(c, (q) => q.ellipse(0, hy, 31, 30, 0, 0, 6.29), fur, sh(-40, hy - 24, -2, hy, lit, 0.9), sh(40, hy + 20, 6, hy + 4, deep, 0.7));
  });
}
const HARES = [[330, 880, 1.06, 0.1], [610, 772, 0.72, 0.0], [1420, 800, 0.8, 0.16], [1640, 716, 0.56, 0.06], [212, 700, 0.5, 0.22]];
export function atTheField(ctx, t, when, { pane = null, whole = 1 } = {}) {
  const u = lin(when.start, when.end, t);
  const loud = lin(when.horn, when.horn + 0.08, t) * (1 - lin(when.end + 0.4, when.end + 0.9, t));
  ctx.save(); ctx.translate(960, 560); ctx.scale(1.04 - 0.03 * u, 1.04 - 0.03 * u); ctx.translate(-960 + 14 * u, -560);
  ctx.drawImage(field(), -100, -60, W + 200, H + 120);
  // birds leave the field when it sounds
  const flight = lin(when.horn + 0.05, when.horn + 1.6, t);
  if (flight > 0) for (let i = 0; i < 9; i++) { const a = -0.4 - 0.23 * i; const d = 520 * c3o(flight) * (0.6 + 0.1 * ((i * 7) % 5)); const [x, y] = [1080 + d * Math.cos(a) * 1.3, 430 + d * Math.sin(a) * 0.62]; const flap = 9 * Math.sin(t * 24 + i * 1.7); form(ctx, limb([[x - 17, y - flap], [x, y], [x + 17, y - flap]], [1.4, 3.6, 1.4], 12), '#4c2a4c'); }
  const { x, y, turn } = CAR;
  // its shadow comes towards us and to the right, the sun stands low on the left
  form(ctx, (c) => blob(c, [[x - 300, y + 6, 1], [x + 310, y - 8, 1], [x + 640, y + 200], [x + 560, y + 330, 1], [x + 30, y + 340, 1]]), 'rgba(66,32,66,0.55)');
  const shake = 1.6 * Math.sin(t * 70) * loud;
  ctx.save(); ctx.translate(x + shake, y); ctx.rotate(turn); ctx.translate(-x, -y);
  const on = Math.sin((t - when.start) * 2 * Math.PI * 1.7) > -0.1 ? 1 : 0;
  ctx.drawImage(rear(on), x - 380, y - 500, 760, 520);
  // through the rear window: her back over the wheel
  const { w, h } = REAR;
  const shape = (c) => blob(c, [[x - w * 0.42, y - 426], [x + w * 0.42, y - 426], [x + w / 2, y - 306, 1], [x - w / 2, y - 306, 1]], { k: 0.2 });
  inside(ctx, shape, (c) => { if (pane) pane(c, [x, y - 366]); else c.drawImage(bowedInside(when), x - 250, y - 366 - 140.6, 500, 281.2); });
  form(ctx, shape, null, sh(x - w * 0.6, y - 440, x - w * 0.2, y - 350, '#ffe2b4', 0.45 * whole));
  if (on) for (const s of [-1, 1]) halo(ctx, x + s * 254, y - 226, 190, AMBER.light, 0.7);
  ctx.restore();
  // the horn: arcs of dust and light that run over the field
  if (loud > 0) for (let i = 0; i < 5; i++) { const q = ((t - when.horn) * 1.25 + i / 5) % 1; if ((t - when.horn) * 1.25 < 1 - (i + 1) / 5 + 0.2 && q > (t - when.horn) * 1.25) continue; ctx.save(); ctx.globalAlpha *= 0.55 * loud * (1 - q) * Math.min(1, q * 8); ctx.lineWidth = 9 * (1 - q) + 2; ctx.strokeStyle = '#fff2c8'; ctx.beginPath(); ctx.ellipse(x, y - 190, 330 + 760 * q, 210 + 420 * q, 0, -0.42, 0.42); ctx.stroke(); ctx.beginPath(); ctx.ellipse(x, y - 190, 330 + 760 * q, 210 + 420 * q, 0, Math.PI - 0.42, Math.PI + 0.42); ctx.stroke(); ctx.restore(); }
  for (const [i, [hx, hy, s, late]] of HARES.entries()) hare(ctx, hx, hy, s, lin(when.horn + 0.1 + late, when.horn + 0.36 + late, t), t, i);
  // stalks close to the lens
  for (let i = 0; i < 26; i++) { const bx = -40 + i * 82 + 26 * Math.sin(i * 2.3); const tall = 190 + 90 * Math.sin(i * 1.7) ** 2; const sway = 12 * Math.sin(t * 1.3 + i * 0.7) + 10 * loud * Math.sin(t * 30 + i); if (i % 4 === 1) continue; form(ctx, limb([[bx, H + 60], [bx + sway * 0.4, H - tall * 0.5], [bx + 20 + sway, H - tall]], [5, 4, 2], 10), i % 3 ? '#8a5540' : '#5d3450'); form(ctx, limb([[bx + 16 + sway * 0.9, H - tall + 34], [bx + 24 + sway, H - tall - 6], [bx + 34 + sway * 1.1, H - tall - 52]], [4, 11, 3], 14), i % 3 ? '#d99a56' : '#8a5540', sh(bx, 0, bx + 30, 0, '#ffdf94', 0.6)); }
  ctx.restore();
  lamp(ctx, 760, 480, { a: 0.26, tone: '#7a466c', near: 560, far: 1500 });
}
const bowedInside = (when) => memo('1b bowed inside', () => { const [p, c] = canvas(960, 540); c.scale(0.5, 0.5); drivingHome(c, 315.6, { start: when.start - 3.4, end: when.start, driving: 0, home: 0, doctor: when.start - 1.3, called: when.start - 0.9 }, { bowed: 1 }); return freeze(p); });
/** 1.57 ⇒ 1.58: without a cut we glide out backwards through the rear window */
export const outOfTheBack = way(0.6, 1.15, (ctx, u, { t, s, next }) => {
  const when = hornTimes(next);
  // the middle of the window on the finished picture: the field itself is a little larger and drifts
  const run = lin(when.start, when.end, t);
  const wide = 1.04 - 0.03 * run;
  const spot = [960 + wide * (CAR.x + 366 * Math.sin(CAR.turn) - 960 + 14 * run), 560 + wide * (CAR.y - 366 * Math.cos(CAR.turn) - 560)];
  // first only the frame of the window comes in from outside, the inside stays as it is; then both get smaller together
  const full = W / 500 / wide; // so large the inside fills the picture
  const size = grow(9.4, 1, 1 - (1 - u) ** 2.4); // starts at once, nobody sees it: the frame is still outside
  const share = (1 + (full / size) ** 6) ** (-1 / 6); // 1 = as wide as the picture
  const w = 500 * share * (full / size);
  const v = s2(lin(0, 1, (1 - share) / (1 - 1 / full)));
  const live = still(1, (c) => drivingHome(c, t, driveTimes(s), { bowed: s2(lin(0.2, 0.75, u)) }));
  const calm = lin(0.7, 1, u);
  const at = [mix(W / 2, spot[0], v), mix(H / 2, spot[1], v)];
  placed(ctx, (c) => atTheField(c, t, when, { whole: v, pane: (q, [px, py]) => {
    form(q, box(px - 300, py - 200, 600, 400), '#2c1838');
    q.drawImage(live, px - w / 2, py - w * 0.28125, w, w * 0.5625);
    if (calm > 0) { q.save(); q.globalAlpha *= calm; q.drawImage(bowedInside(when), px - 250, py - 140.6, 500, 281.2); q.restore(); }
  } }), size, spot, at, -CAR.turn * (1 - v));
});

// ── 1.59 ──
const VIEW = { eye: [-0.9, 3.0, 5.4], at: [0.95, 0.75, -5.5], f: 1300, cy: 520 };
const ROWS = 15;
const DEEP = 2.35; // distance of the rows
const COL = [0.35, 1.25, 2.15, 3.05];
const PAINT = [['#5f8fae', '#d6f0ff', '#2c4a6a'], ['#e6e0d2', '#ffffff', '#8f95a8'], ['#6d9a72', '#e2f7c4', '#335642'], ['#8d7fb0', '#eadfff', '#4a4070'], ['#c98f86', '#ffe2cc', '#74505c']];
/** Which box of a row has the flag that comes up */
const chosen = (row) => [0, 2, 3, 1, 2, 0, 3, 1, 0, 2, 1, 3, 0, 2, 1][row];
const morning = () => art('1b spring road', W + 200, H + 140, (c) => {
  c.translate(100, 70);
  const cam = camera(VIEW);
  const hy = cam.put([0, 3.0, -4000])[1];
  c.drawImage(memo('1b spring sky', () => plate(W + 200, 620, (x, y) => 0.15 + 0.62 * (y / 560) + 0.5 * Math.exp(-((Math.hypot((x - 120) / 1.5, y - 380) / 380) ** 1.5)), [[0, '#4f9fd8'], [0.4, '#8fc8ea'], [0.75, '#d4ecec'], [1, '#fff6d6']], { grain: 0.24, seed: 59 })), -100, hy - 560);
  for (const [x, y, s] of [[1240, hy - 250, 1], [1650, hy - 330, 0.7], [760, hy - 190, 0.6]]) form(c, (q) => blob(q, [[x - 190 * s, y + 26 * s], [x - 120 * s, y - 30 * s], [x - 30 * s, y - 62 * s], [x + 80 * s, y - 40 * s], [x + 190 * s, y + 24 * s], [x, y + 40 * s]]), 'rgba(255,255,255,0.75)');
  form(c, (q) => blob(q, [[-100, hy + 40, 1], [-100, hy - 30, 1], [300, hy - 54], [760, hy - 14], [1240, hy - 60], [1700, hy - 26], [W + 100, hy - 50, 1], [W + 100, hy + 40, 1]]), '#86b98c', sh(0, hy - 60, 700, hy + 20, '#f4f7b4', 0.7));
  form(c, box(-100, hy, W + 200, H), '#7fb35c', sh(-100, hy, 900, 900, '#eef08c', 0.75), sh(W + 100, H + 40, 1100, 760, '#3f7a5c', 0.7));
  cam.face(c, [[-4.4, 0, -400], [-0.55, 0, -400], [-0.55, 0, 4.9], [-4.4, 0, 4.9]], '#a7a9bd', cam.sh([-4.4, 0, 0], [-1, 0, -1], '#fff2d2', 0.7));
  cam.face(c, [[-0.55, 0.004, -400], [-0.2, 0.004, -400], [-0.2, 0.004, 4.9], [-0.55, 0.004, 4.9]], '#d6c99c');
  for (let i = 0; i < 26; i++) cam.face(c, [[-2.6, 0.005, 3 - i * 3.4], [-2.45, 0.005, 3 - i * 3.4], [-2.45, 0.005, 1.6 - i * 3.4], [-2.6, 0.005, 1.6 - i * 3.4]], '#f6f3e6');
  const random = prng(159);
  for (let i = 0; i < 420; i++) { const Z = 4 - 34 * random() ** 1.6; const X = random() > 0.22 ? -0.1 + 12 * random() : -4.7 - 7 * random(); const [x, y, k] = cam.put([X, 0, Z]); const h = (0.09 + 0.12 * random()) * k; form(c, limb([[x, y], [x + h * 0.2, y - h]], [0.012 * k, 0.003 * k], 4), random() > 0.5 ? '#c4dc6c' : '#4f8a4c'); if (i % 5 === 0) form(c, circlePts(x + h * 0.2, y - h, 0.026 * k, 12), ['#ffffff', '#f6b8d0', '#c9b4f0'][i % 3]); }
}, 1);
function mailbox(ctx, cam, X, Z, i, flag, gold) {
  const [base, lit, deep] = PAINT[i % PAINT.length];
  const far = -Z;
  const f = (p, colour, ...steps) => cam.face(ctx, p, colour, ...steps);
  const near = far < 14;
  // shadow on the grass to the right
  f([[X + 0.02, 0.006, Z], [X + 1.25, 0.006, Z - 0.25], [X + 1.25, 0.006, Z - 0.85], [X + 0.95, 0.006, Z - 0.8], [X, 0.006, Z - 0.05]], 'rgba(44,92,72,0.45)');
  f([[X - 0.045, 0, Z - 0.3], [X + 0.045, 0, Z - 0.3], [X + 0.045, 1.05, Z - 0.3], [X - 0.045, 1.05, Z - 0.3]], '#a5846a', cam.sh([X - 0.06, 0.5, Z], [X + 0.02, 0.5, Z], '#ffe9c4', 0.9));
  const arch = (z, w = 0.29, h = 0.56) => { const pts = [[X - w, 1.02, z], [X + w, 1.02, z]]; for (let n = 0; n <= 10; n++) { const a = (n / 10) * Math.PI; pts.push([X + w * Math.cos(a), 1.02 + h - w * 0.9 + w * 0.9 * Math.sin(a), z]); } return pts; };
  f([...arch(Z - 0.75)], deep);
  // body: the left side in the sun, roof
  f([[X - 0.29, 1.02, Z], [X - 0.29, 1.32, Z], [X - 0.29, 1.32, Z - 0.75], [X - 0.29, 1.02, Z - 0.75]], base, cam.sh([X - 0.29, 1.3, Z], [X - 0.29, 1.0, Z - 0.7], lit, 0.9));
  f([[X - 0.29, 1.32, Z], [X - 0.2, 1.5, Z], [X, 1.58, Z], [X, 1.58, Z - 0.75], [X - 0.2, 1.5, Z - 0.75], [X - 0.29, 1.32, Z - 0.75]], mixHex(base, lit, 0.55));
  f([[X, 1.58, Z], [X + 0.2, 1.5, Z], [X + 0.29, 1.32, Z], [X + 0.29, 1.32, Z - 0.75], [X + 0.2, 1.5, Z - 0.75], [X, 1.58, Z - 0.75]], mixHex(base, lit, 0.2));
  f(arch(Z), base, cam.sh([X - 0.34, 1.4, Z], [X + 0.02, 1.25, Z], lit, 0.8), cam.sh([X + 0.34, 1.05, Z], [X + 0.05, 1.2, Z], deep, 0.7));
  if (near) { f(arch(Z + 0.01, 0.235, 0.46).map(([a, b, c0]) => [a, b + 0.03, c0]), mixHex(base, deep, 0.25), cam.sh([X - 0.3, 1.4, Z], [X, 1.25, Z], lit, 0.6)); f([[X - 0.05, 1.4, Z + 0.03], [X + 0.05, 1.4, Z + 0.03], [X + 0.05, 1.44, Z + 0.03], [X - 0.05, 1.44, Z + 0.03]], '#f4efe4'); }
  // the flag on its right side: lying back, then upright and golden
  if (gold) {
    const a = bk(flag, 1.6) * (Math.PI / 2);
    const [fx, fz] = [X + 0.31, Z - 0.1];
    const at = (along, over) => [fx, 1.2 + along * Math.sin(a) + over * Math.cos(a), fz - along * Math.cos(a) + over * Math.sin(a)];
    const col = Math.round(8 * lin(0.2, 0.7, flag)) / 8;
    // it stands edge on for us, so it is turned a little out of the side of the box
    const out = (p, o) => [p[0] + o, p[1], p[2]];
    const [p0, p1] = [at(0, 0), at(0.8, 0)];
    f([p0, out(p0, 0.05), out(p1, 0.05), p1], mixHex('#8f95a8', GOLD.deep, col));
    const q0 = at(0.5, 0); const q1 = at(0.92, 0);
    f([q0, out(q0, 0.46), out(q1, 0.46), q1], mixHex('#b9bccb', GOLD.base, col), cam.sh([q1[0], q1[1], q1[2]], [q0[0] + 0.46, q0[1], q0[2]], mixHex('#ffffff', GOLD.core, col), 0.8));
    if (flag > 0.4) { const [hx, hy, k] = cam.put([fx + 0.23, 1.9, fz]); halo(ctx, hx, hy, 0.62 * k, GOLD.base, 0.6 * lin(0.4, 1, flag)); }
  }
}
export const springTimes = (s) => { const from = s.w('found something') - 0.1; const to = s.w('one man') + 0.25; return { start: s.a, end: s.b, from, to, about: s.w('one man') - 0.12, men: s.w('four') + 0.1 }; };
/** Where the golden flag of the first row is on the screen: four corners */
const seen = (t, when) => { const u = lin(when.start, when.end, t); return camera({ ...VIEW, eye: [VIEW.eye[0], VIEW.eye[1] + 0.12 * u, VIEW.eye[2] - 0.7 * u] }); };
export const flagAt = (t, when) => { const cam = seen(t, when); const X = COL[chosen(0)] + 0.31; return [cam.put([X, 2.12, -0.1]), cam.put([X + 0.46, 2.12, -0.1]), cam.put([X + 0.46, 1.7, -0.1]), cam.put([X, 1.7, -0.1])].map(([x, y]) => [x, y]); };
export function springRoad(ctx, t, when) {
  const cam = seen(t, when);
  const rest = camera(VIEW);
  const [a, b] = [cam.put([0, 0, -9]), rest.put([0, 0, -9])];
  const k = a[2] / b[2];
  ctx.save(); ctx.translate(a[0], a[1]); ctx.scale(k, k); ctx.translate(-b[0], -b[1]); ctx.drawImage(morning(), -100, -70, W + 200, H + 140); ctx.restore();
  // shadows of clouds go over the land
  for (let i = 0; i < 2; i++) { const x = (((t * 60 + i * 1300) % 2700) + 2700) % 2700 - 400; form(ctx, (c) => c.ellipse(x, 560 + 60 * i, 330, 34, 0, 0, 6.29), 'rgba(52,108,86,0.16)'); }
  for (let row = ROWS - 1; row >= 0; row--) {
    const at = mix(when.from, when.to, (row / (ROWS - 1)) ** 0.72);
    for (let i = 3; i >= 0; i--) { const pick = chosen(row) === i; mailbox(ctx, cam, COL[i], -row * DEEP, row * 3 + i * 2 + (row % 2), pick ? lin(at, at + 0.24, t) : 0, pick); }
  }
  // butterflies
  for (let i = 0; i < 3; i++) { const [x, y] = [360 + 420 * i + 90 * Math.sin(t * 0.9 + i * 2), 640 + 60 * Math.sin(t * 1.7 + i * 3)]; const flap = Math.abs(Math.sin(t * 11 + i)); for (const s of [-1, 1]) form(ctx, (c) => blob(c, [[x, y, 1], [x + s * 20 * flap, y - 18], [x + s * 26 * flap, y - 2], [x + s * 14 * flap, y + 10]]), ['#ffffff', '#f6b8d0', '#d8c8ff'][i]); }
  const n = xo(lin(when.about, when.about + 0.5, t));
  if (n > 0) { ctx.save(); ctx.globalAlpha *= Math.min(1, n * 1.5); type(ctx, 'ABOUT 1 IN 4', 90, 200 + 26 * (1 - n), { size: 168, color: '#143a5c' }); ctx.restore(); }
  const m = s2(lin(when.men, when.men + 0.25, t));
  if (m > 0) { ctx.save(); ctx.globalAlpha *= m; type(ctx, '175 MEN TESTED', 98, 268, { size: 44, font: 'sans', weight: 700, color: '#143a5c', sp: 1 }); ctx.restore(); }
  lamp(ctx, 760, 440, { a: 0.4, tone: '#3f6a96', near: 520, far: 1500 });
}
const [ahead, aheadCtx] = canvas();
/** 1.58 ⇒ 1.59: we run after the sound of the horn, along the road, and while we run the evening becomes a morning in spring */
export const afterTheHorn = way(0.3, 1.25, (ctx, u, { t, s, next }) => {
  const v = q4(u);
  const far = W * 0.76; // the new land begins here and grows out of the old one over the first third of its width
  const x = -far * v;
  ctx.save(); ctx.translate(x * 0.86, 0); atTheField(ctx, t, hornTimes(s)); ctx.restore();
  aheadCtx.reset();
  springRoad(aheadCtx, t, springTimes(next));
  aheadCtx.globalCompositeOperation = 'destination-in';
  const soft = 450; // not wider than W - far, or the end of the old land shows through as an edge
  const start = -(soft + 10) * s2(lin(46, 0, far + x)); // its left edge stays clear until it stands at the left of the picture
  const veil = aheadCtx.createLinearGradient(start, 0, start + soft, 0);
  for (const [at, a] of [[0, 0], [0.25, 0.16], [0.5, 0.5], [0.75, 0.84], [1, 1]]) veil.addColorStop(at, `rgba(0,0,0,${a})`);
  aheadCtx.fillStyle = veil;
  aheadCtx.fillRect(-10, -10, W + 20, H + 20);
  aheadCtx.globalCompositeOperation = 'source-over';
  ctx.drawImage(freeze(ahead), x + far, 0);
  // the sound runs ahead of us over the land
  for (let i = 0; i < 4; i++) { const q = (u * 1.6 + i / 4) % 1; ctx.save(); ctx.globalAlpha *= 0.55 * Math.sin(Math.PI * q) * Math.sin(Math.PI * u); ctx.lineWidth = 9; ctx.strokeStyle = '#fff6d8'; ctx.beginPath(); ctx.ellipse(500 + 1000 * q, 500, 120, 300, 0, -0.9, 0.9); ctx.stroke(); ctx.restore(); }
});
