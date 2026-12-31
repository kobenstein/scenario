// The workshop: a gearbox falls out, she swears, it is fixed, and the same bill as it goes today (3.48 to 3.50).
import { art, blob, clamp, form, H, halo, lin, mix, orb, P, personF, personS, personT, plate, rgba, s2, scaled, sh, STRIDE, type, W, xo } from '../../../../bausatz/index.mjs';
import { car, chances, clipboard, envelope, placed, stamp } from './signs.mjs';
import { filmed, inside, longShadow, nightfall, rect, settle, track } from './s4_parts.mjs';
import { line } from './s3b_parts.mjs';
import { CHILD, INK, MOTHER, skyPlate } from './s3a_parts.mjs';

const FLOOR = 880;
const CAR = { x: 1330, up: 486, size: 2.7 };
const BOARD = { x: 330, y: 400, w: 400, rot: -0.015 };
export const billOutline = [[BOARD.x - 176, BOARD.y - 210], [BOARD.x + 176, BOARD.y - 210], [BOARD.x + 176, BOARD.y + 236], [BOARD.x - 176, BOARD.y + 236]];
const hallArt = () => art('129c workshop', 3400, 1700, (c) => { // origin −300 / −300
  c.drawImage(plate(3400, 1700, (x, y) => 0.14 + 0.42 * Math.exp(-((Math.hypot(x - 1200, (y - 700) * 1.1) / 900) ** 1.8)) + 0.5 * Math.exp(-((Math.hypot((x - 2900) * 0.9, y - 800) / 620) ** 2)), [[0, '#1c2250'], [0.35, '#454a80'], [0.65, '#8d7a96'], [0.85, '#dba888'], [1, '#ffe0ae']], { grain: 0.28, seed: 471 }), 0, 0);
  c.translate(300, 300);
  // brick courses, a shelf with tools, a window under the ceiling
  for (let y = -300; y < FLOOR; y += 58) { form(c, rect(-300, y, 3400, 3), rgba('#1c2250', 0.28)); for (let x = -300 + ((y / 58) % 2 ? 0 : 70); x < 3100; x += 140) form(c, rect(x, y, 3, 58), rgba('#1c2250', 0.2)); }
  for (const x of [640, 960]) { form(c, rect(x, -40, 260, 180), '#2f356e'); inside(c, rect(x + 12, -28, 236, 156), (q) => { q.drawImage(skyPlate('workshop sky', 236, 156, [[0, '#8fb0dc'], [0.6, '#f0dcc0'], [1, '#fff3da']], [120, 120, 100], 472), x + 12, -28); }); form(c, rect(x + 124, -30, 8, 160), '#2f356e'); form(c, rect(x + 6, 46, 248, 7), '#2f356e'); }
  form(c, rect(640, 250, 580, 18), '#8a5a52', sh(0, 246, 0, 266, '#e8b48c', 0.8));
  const v = chances(473, 60);
  for (let i = 0; i < 9; i++) { const h = 40 + 60 * v[i]; const x = 660 + i * 62; form(c, (q) => q.roundRect(x, 250 - h, 44, h, 6), ['#6f86c4', '#c79a4e', '#7a8a72', '#8a6a9a'][i % 4], sh(x - 8, 0, x + 30, 0, '#ffe8cc', 0.7)); }
  for (let i = 0; i < 7; i++) { const x = 680 + i * 74; form(c, (q) => q.roundRect(x, 292, 12, 96 + 40 * v[i + 20], 5), '#c9d0e4', sh(x - 6, 0, x + 8, 0, '#ffffff', 0.8)); form(c, (q) => q.arc(x + 6, 292, 14, 0, 7), '#c9d0e4', orb(x, 286, 14, '#ffffff', 0.8)); }
  form(c, rect(-300, FLOOR, 3400, 560), '#5a5680', sh(1600, FLOOR - 30, 1300, FLOOR + 330, '#c9a49a', 0.75), sh(-300, 1400, 200, 1000, '#1a1c4c', 0.85));
  form(c, [[2300, FLOOR], [3100, FLOOR], [3100, 1400], [1500, 1400]], rgba('#ffd9a0', 0.32));
  for (const [x, w] of [[500, 160], [1720, 110], [900, 90]]) form(c, (q) => q.ellipse(x, 990, w, w * 0.16, 0, 0, 7), rgba('#1a1c4c', 0.4));
  // tyres in the corner
  for (let i = 0; i < 3; i++) { const y = FLOOR + 12 - i * 58; form(c, (q) => q.roundRect(-10, y - 56, 250, 56, 26), '#20234f', sh(0, y - 60, 0, y - 20, '#7f86ba', 0.6)); form(c, rect(16, y - 30, 198, 4), rgba('#7f86ba', 0.5)); }
}, 1);
const boxArt = (c) => { // the gearbox 260 × 190
  form(c, [[8, 60], [70, 14], [150, 8], [176, 52], [250, 62], [250, 124], [178, 132], [150, 178], [64, 180], [8, 136]], '#7c88b4', sh(-10, -10, 130, 110, '#eef1fb', 0.95), sh(260, 200, 140, 110, '#262c5e', 0.9));
  for (let i = 0; i < 4; i++) form(c, rect(74 + i * 22, 22, 7, 146), rgba('#262c5e', 0.45));
  form(c, (q) => q.arc(40, 98, 23, 0, 7), '#4a5488', orb(34, 90, 22, '#dfe4f6', 0.9)); form(c, (q) => q.arc(40, 98, 9, 0, 7), '#1a1c4c');
  for (const [x, y] of [[70, 34], [146, 30], [146, 158], [70, 162], [232, 76], [232, 112]]) form(c, (q) => q.arc(x, y, 7, 0, 7), '#c79a4e', orb(x - 2, y - 3, 7, P.g0, 0.9));
};
/** What she says cannot be printed */
const swearing = (ctx, t, x, y, grow) => {
  if (grow <= 0) return;
  placed(ctx, x, y, grow, 0.02 * Math.sin(t * 19), (c) => {
    form(c, (q) => { blob(q, [[-190, 6], [-172, -96], [-40, -132], [120, -118], [196, -40], [178, 62], [60, 104], [-30, 98], [-92, 164, 1], [-96, 92], [-160, 70]]); }, '#efe6da', sh(-220, -150, 60, 60, '#ffffff', 0.9), sh(220, 160, 60, 30, '#a8928e', 0.6));
    const shake = (i) => 5 * Math.sin(t * 23 + i * 2);
    line(c, Array.from({ length: 46 }, (_, i) => [-150 + i * 1.9 + 28 * Math.cos(i * 0.62), -16 + 27 * Math.sin(i * 0.62) + shake(0)]), INK, 7);
    form(c, [[-26, -70 + shake(1)], [18, -70 + shake(1)], [-2, -28 + shake(1)], [26, -30 + shake(1)], [-28, 46 + shake(1)], [-10, -8 + shake(1)], [-36, -8 + shake(1)]], '#c78a2e');
    form(c, (q) => { for (let i = 0; i < 16; i++) { const [a, r] = [(i * Math.PI) / 8, i % 2 ? 18 : 46]; q.lineTo(76 + r * Math.cos(a), -16 + r * Math.sin(a) + shake(2)); } q.closePath(); }, '#4a5aa8');
    line(c, Array.from({ length: 30 }, (_, i) => [146 + (3 + i * 1.05) * Math.cos(i * 0.55), -14 + (3 + i * 1.05) * Math.sin(i * 0.55) + shake(3)]), INK, 7);
  });
};
// today: the same bill has no end
const PANEL = { w: 262, h: 128 };
const HANG = 2; // so many panels hang, the others lie zigzag along the floor
const panelText = (c, i) => { type(c, 'YEAR', -26, 24, { size: 62, align: 'center', color: INK }); type(c, `${i + 1}`, 82, 24, { size: 62, align: 'center', color: '#8a4f12' }); };
const unfold = (t, s) => 15 * lin(s.w('that story') - 0.25, s.r('3.51') + 0.1, t) ** 1.15;
function reminders(ctx, t, s) {
  const out = unfold(t, s);
  if (out <= 0) return;
  const x0 = BOARD.x + 6;
  const y0 = BOARD.y + 218;
  for (let i = Math.min(14, Math.ceil(out)) - 1; i >= 0; i--) {
    const open = clamp(out - i);
    const face = i % 2 ? ['#dccfb6', '#fff4dc', '#8f7f92'] : ['#efdfbd', '#fffbec', '#a8928e'];
    if (i < HANG) { // hangs out of the board, folded to and fro
      const lean = (i % 2 ? -1 : 1) * 22 * (1 + 0.15 * Math.sin(t * 2 + i));
      const y = y0 + i * (PANEL.h + 4) * Math.min(1, out / (i + 0.001));
      const h = PANEL.h * open;
      const [a, b] = [i % 2 ? 22 : 0, i % 2 ? 0 : 22];
      const quad = [[x0 - PANEL.w / 2 + a, y], [x0 + PANEL.w / 2 + a, y], [x0 + PANEL.w / 2 + b, y + h], [x0 - PANEL.w / 2 + b, y + h]];
      form(ctx, quad.map(([x, yy]) => [x + 16, yy + 20]), rgba('#141a44', 0.35));
      form(ctx, quad, face[0], sh(x0 - 150, y - 30, x0 + 60, y + h, face[1], 0.9), sh(x0 + 170, y + h + 40, x0 + 30, y + h * 0.4, face[2], 0.6));
      if (open > 0.75) { ctx.save(); ctx.globalAlpha *= lin(0.75, 1, open); ctx.transform(1, 0, (b - a) / PANEL.h, 1, x0 + 11 + 0.02 * lean, y + PANEL.h / 2); panelText(ctx, i); ctx.restore(); }
    } else { // stands on the floor like a folding screen
      const k = i - HANG;
      const wide = 176;
      const x = x0 + 40 + k * wide;
      const near = k % 2 ? 0 : 46;
      const far = 46 - near;
      const y = 1072;
      const w = wide * open;
      const quad = [[x, y - 150 + near * 0.9], [x + w, y - 150 + mix(near, far, open) * 0.9], [x + w, y + mix(near, far, open)], [x, y + near]];
      form(ctx, [[x, y + near], [x + w, y + mix(near, far, open)], [x + w + 90, y + mix(near, far, open) + 40], [x + 90, y + near + 40]], rgba('#141a44', 0.4));
      form(ctx, quad, face[0], sh(x - 20, y - 170, x + w * 0.7, y, face[1], 0.9), sh(x + w + 20, y + 40, x + w * 0.4, y - 40, face[2], 0.7));
      if (open > 0.7) { ctx.save(); ctx.globalAlpha *= lin(0.7, 1, open); ctx.transform(0.82, (far - near) / wide, 0, 1, x + wide / 2, y - 52); type(ctx, 'YEAR', 0, -14, { size: 54, align: 'center', color: INK }); type(ctx, `${i + 1}`, 0, 36, { size: 54, align: 'center', color: '#8a4f12' }); ctx.restore(); }
    }
  }
}
const garageCam = track((s) => [[s.a - 0.8, 640, 520, 1.2], [s.w('transmission') + 0.1, 1010, 540, 1.06], [s.w('swear') + 0.1, 1010, 560, 1.12, (u) => u], [s.w('fixed') + 0.2, 1080, 545, 1.03], [s.w('story') - 0.1, 1090, 550, 1.06, (u) => u], [s.w('Today') + 0.3, 520, 600, 1.3], [s.w('that story') + 0.1, 540, 625, 1.3, (u) => u], [s.w('years') + 0.1, 900, 752, 1.1], [s.r('3.50') - 0.1, 1140, 752, 1.06, (u) => u], [s.r('3.51') + 0.05, 2030, 752, 1.1], [s.r('3.51') + 0.9, 3000, 752, 1.1, (u) => u]]);
/** Where the car of 3.51 stands on the screen: middle of the wheels and size, the camera there comes closer the whole time */
const nextCar = (t, s) => { const z = mix(1, 1.2, lin(s.r('3.51') - 0.8, s.r('3.53') + 0.8, t) ** 1.2); return [1210 + (640 - 1210) * z, 330 + (760 - 330) * z, 2.95 * z]; };
const carArt = (lights) => art(`129c her blue car ${lights}`, 700, 360, (c) => scaled(c, 350, 330, 2.95, (q) => car(q, 0, 0, 1, { lights })), 1.2);
const inHall = filmed(garageCam, (ctx, t, s) => {
  ctx.drawImage(hallArt(), -300, -300);
  // the bill hangs on the wall
  const out = unfold(t, s);
  clipboard(ctx, BOARD.x, BOARD.y, BOARD.w, { rot: BOARD.rot + 0.004 * Math.sin(t * 1.6), heads: [0, 0, 0], pen: true, t, den: 1, rows: [{ col: 'all', at: 3.4, text: 'TODAY', size: 190, bold: true, a: settle(s.w('Today') - 0.1, s.w('Today') + 0.3, t) }] });
  const fixed = settle(s.w('fixed') - 0.55, s.w('fixed') + 0.05, t);
  const down = settle(s.w('and that') - 0.15, s.w('end of') + 0.35, t);
  const wheels = mix(CAR.up, FLOOR + 40, down);
  // the lift: two posts and arms
  for (const dx of [-330, 330]) {
    const x = CAR.x + dx;
    form(ctx, [[x - 40, FLOOR + 26], [x + 40, FLOOR + 26], [x + 250, FLOOR + 90], [x + 130, FLOOR + 90]], rgba('#141a44', 0.4));
    form(ctx, rect(x - 24, 60, 48, FLOOR - 34), '#c79a4e', sh(x - 34, 0, x + 6, 0, P.g0, 0.85), sh(x + 36, 0, x + 4, 0, '#6a3f34', 0.7));
    form(ctx, rect(x - 46, FLOOR + 14, 92, 18), '#6a3f34');
    form(ctx, rect(dx < 0 ? x : x - 190, wheels - 62, 190, 20), '#4a5488', sh(0, wheels - 70, 0, wheels - 44, '#c9d0e4', 0.8));
  }
  // the gearbox lets go
  const fall = lin(s.w('goes') - 0.1, s.w('goes') + 0.24, t);
  const jump = t > s.w('goes') + 0.24 ? Math.exp(-5 * (t - s.w('goes') - 0.24)) * Math.abs(Math.sin(13 * (t - s.w('goes') - 0.24))) : 0;
  if (fixed < 1) {
    const y = mix(mix(CAR.up - 46, FLOOR + 6, fall * fall) - 70 * jump, CAR.up - 46, fixed);
    const x = CAR.x + 20;
    form(ctx, (q) => q.ellipse(x + 30, FLOOR + 40, 130 * (0.4 + 0.6 * fall), 18, 0, 0, 7), rgba('#141a44', 0.5 * fall * (1 - fixed)));
    placed(ctx, x, y - 60, 0.86, -0.16 * fall * (1 - fixed) + 0.02 * Math.sin(t * 31) * (1 - fall), (c) => stamp(c, 'c gearbox', 260, 190, boxArt, -130, -95, 1, 1.5));
    const v = chances(474, 30);
    if (fall >= 1 && t < s.w('goes') + 0.9) for (let i = 0; i < 9; i++) { const u = lin(0, 0.6, t - s.w('goes') - 0.24); form(ctx, (q) => q.arc(x + (v[i] - 0.5) * 460 * xo(u), FLOOR + 26 - 130 * v[i + 10] * Math.sin(Math.PI * u), 5 + 7 * v[i + 20], 0, 7), rgba('#c9d0e4', 0.8 * (1 - u))); }
  }
  // she and the child, afterwards they walk to the car
  const off = s.w('story') - 0.1;
  const turned = lin(off, off + 0.25, t);
  const way = Math.max(0, t - off - 0.2) * 470;
  if (way < 760) {
    const swear = settle(s.w('swear') - 0.22, s.w('swear') + 0.1, t) * (1 - settle(s.w('get it') + 0.1, s.w('fixed') + 0.1, t));
    const pays = settle(s.w('end of') - 0.35, s.w('end of') + 0.15, t) * (1 - settle(off - 0.3, off, t));
    const [x, y] = [810 + way, FLOOR + 66];
    for (const [who, dx, dy, h, nod, turn] of [[MOTHER, 0, 0, 570, 0.45 * (1 - down) + 0.2 * swear, 0.7], [CHILD, -168, 10, 388, 0.4 * (1 - swear) * (1 - down), mix(0.7, -0.6, swear)]]) {
      const big = who === MOTHER;
      longShadow(ctx, x + dx, y + dy, h, -1.1, 0.14, '#141a44', 0.4);
      const hop = big ? 6 * Math.abs(Math.sin(t * 11)) * swear : 0;
      if (turned <= 0) personF(ctx, x + dx, y + dy - hop, h, { t, ...who, turn, nod, lean: big ? 6 * swear * Math.sin(t * 15) : 0, arms: big && pays > 0 ? 'hold' : 'down', hold: pays, raise: 0.55 * pays, thing: big && pays > 0 ? (c) => envelope(c, 34, 0, 150 * Math.max(0.02, lin(0, 0.6, pays)), { glow: 0.5 }) : null, l: 0.4, r: 1, shade: 0.55 });
      else if (turned < 1) personT(ctx, x + dx, y + dy, h, { t, ...who, side: 1, u: 1 - turned, l: 0.4, r: 1 });
      else personS(ctx, x + dx, y + dy, h, { t, ...who, ph: way / (STRIDE * h), amp: lin(0, 60, way), l: 0.4, r: 1 });
    }
    swearing(ctx, t, x - 40, y - 694, 0.95 * swear);
  }
  if (out > 0) reminders(ctx, t, s);
}, null);
export function garageShot(ctx, t, s) {
  inHall(ctx, t, s);
  // the car stands in the hall and later beside our camera
  const { at, z } = garageCam(t, s);
  const down = settle(s.w('and that') - 0.15, s.w('end of') + 0.35, t);
  const wheels = mix(CAR.up, FLOOR + 40, down);
  const here = [960 + (CAR.x - at[0]) * z, 540 + (wheels - at[1]) * z, CAR.size * z];
  const go = settle(s.r('3.50') - 0.08, s.r('3.51') - 0.12, t);
  const [x, y, size] = nextCar(t, s).map((value, i) => mix(here[i], value, go));
  const beep = s.w('for you') - 0.1;
  const honk = t > beep ? Math.exp(-6 * (t - beep)) * Math.abs(Math.sin(20 * (t - beep))) : 0;
  const k = size / 2.95;
  form(ctx, [[x - 300 * k, y - 2], [x + 330 * k, y - 2], [x + 480 * k, y + 32 * k], [x - 190 * k, y + 32 * k]], rgba('#1e1c56', 0.6 * down));
  if (down > 0.9) halo(ctx, x + 330 * k, y - 96 * k, 190 * k, P.g0, 0.45 * lin(0.9, 1, down) * (1 - go) + 0.5 * honk);
  ctx.save();
  ctx.translate(x, y - 10 * honk);
  ctx.scale(k, k);
  ctx.drawImage(carArt(0), -350, -330, 700, 360);
  ctx.restore();
  if (honk > 0.02) { // three short lines in front of the hood
    const a = Math.min(1, 2.4 * Math.exp(-4 * (t - beep))) * lin(beep, beep + 0.12, t);
    ctx.save(); ctx.globalAlpha *= a;
    for (const r of [-0.45, 0, 0.45]) line(ctx, [[x + 345 * k, y - 120 * k + 90 * r * k], [x + 430 * k, y - 120 * k + 210 * r * k]], '#fff3cf', 9 * k);
    ctx.restore();
  }
  const quiet = 1 - settle(s.r('3.50'), s.r('3.51') + 0.1, t);
  nightfall(ctx, mix(1000, 900, down), 470, 1350, 0.5 * quiet, '#151a44');
}
/** Everything in the hall slides past, the post of the gate passes close to us, behind it the street */
export const pastTheGate = {
  k: 'fn', lead: 0.52, dur: 1.15,
  fn(ctx, u, before, after) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const post = 300;
    const edge = u < 0.5 ? mix(W + 20, 1100, s2(u / 0.5) ** 0.9) : mix(1100, -post - 40, lin(0.5, 1, u) ** 1.15);
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, clamp(edge + 60, 0, W), H); ctx.clip(); before(ctx); ctx.restore();
    if (edge + post - 60 < W) { ctx.save(); ctx.beginPath(); ctx.rect(Math.max(0, edge + post - 60), 0, W, H); ctx.clip(); ctx.translate(260 * (1 - s2(lin(0.1, 0.5, u))), 0); after(ctx); ctx.restore(); }
    form(ctx, rect(edge, -10, post, H + 20), '#2b2858', sh(edge + post + 20, 0, edge + post * 0.45, 0, '#ffc98c', 0.9), sh(edge - 20, 0, edge + post * 0.4, 0, '#6f6aa8', 0.5));
    for (const y of [150, 520, 900]) form(ctx, (q) => q.roundRect(edge + 34, y, 74, 26, 8), '#171540', sh(edge + 120, 0, edge + 60, 0, '#c99a7c', 0.6));
    return undefined;
  },
};
