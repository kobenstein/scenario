// S.52, S.53: the box stands on the seat beside you. The months somebody would count are wiped off the windscreen, golden boards lie under the wheels, and the office behind you gets small. S.54: your key still fits.
import { art, form, H, halo, limb, LOOK, orb, P, personF, prng, q4, rgba, s2, sh, stage, type, W, xo } from '../../../../bausatz/index.mjs';
import { canvas } from '../../../../bausatz/index.mjs';
import { hand, handAt, POSE } from '../../../../bausatz/hands.mjs';
import { floorEye, TONE, WHO } from './signs.mjs';
import { belongings, COOL_STOPS, DAWN, DAWN_STOPS, filmed, glow, ground, inside, lin, masked, mix, motes, officeBox, placed, PRINT, rect, settle, stroke, track } from './sb_parts.mjs';

// ── S.52, S.53 · the car from the front ──
const LINE = 560; // horizon
const FOOT = 990; // where the tyres stand
const BODY = ['#7f95d6', '#dfe6ff', '#2b3576'];
const GLASS = [[540, 262], [610, 236], [1310, 236], [1380, 262], [1540, 560], [1500, 588], [420, 588], [380, 560]];
const LIGHTS = [330, 1590];
const LIGHT_Y = 748;
const skyArt = () => art('129k road sky', 3000, 900, (c) => {
  c.drawImage(ground('k road sky', 3000, 900, [[900, 760, 560, 2, 0.85], [2400, 860, 460, 2.6, 0.24]], { stops: DAWN_STOPS, low: 0.14, seed: 1171 }), 0, 0);
  form(c, (q) => q.arc(1010, 660, 66, 0, 7), '#fff8e0');
});
const townArt = () => art('129k road town', 3000, 300, (c) => { const chance = prng(12); for (let i = 0; i < 34; i++) { const h = 60 + 120 * chance(); form(c, rect(i * 92 - 20, 300 - h, 88, h), '#6a5486', sh(1000, 0, 1000 + (i > 11 ? 1100 : -900), 0, '#e8a07c', 0.6)); } });
/** The office you drive away from, foot in the middle at 300/760 */
const officeArt = (c) => {
  form(c, rect(60, 40, 480, 720), '#3b4a7c', sh(560, 40, 160, 260, '#e8b08c', 0.75), sh(40, 760, 320, 500, '#171f46', 0.75));
  form(c, rect(44, 26, 512, 24), '#59689a', sh(560, 20, 300, 40, '#ffdcb0', 0.9));
  for (let row = 0; row < 9; row++) for (let i = 0; i < 6; i++) form(c, rect(92 + i * 72, 84 + row * 62, 52, 38), (row * 5 + i * 3) % 7 ? '#22305c' : '#4fa0b4', sh(92 + i * 72 + 60, 0, 92 + i * 72, 0, '#c9a0a0', 0.35));
  form(c, rect(236, 660, 128, 100), '#1a2a72'); form(c, rect(244, 668, 54, 92), '#c08c84'); form(c, rect(302, 668, 54, 92), '#d8a48c');
};
const carArt = (c) => { // whole picture, without its glass
  const [base, lit, dark] = BODY;
  for (const x of [300, 1620]) form(c, (q) => q.roundRect(x - 92, 800, 184, 196, 40), '#0b0c2e', sh(x + (x < 900 ? 110 : -110), 0, x, 0, '#4a4f86', 0.6));
  form(c, (q) => { q.moveTo(560, 190); q.quadraticCurveTo(960, 158, 1360, 190); q.bezierCurveTo(1430, 210, 1470, 330, 1610, 600); q.lineTo(310, 600); q.bezierCurveTo(450, 330, 490, 210, 560, 190); q.closePath(); }, base, sh(300, 150, 960, 420, lit, 0.85), sh(1700, 600, 1240, 360, dark, 0.85));
  form(c, (q) => { q.moveTo(300, 586); q.bezierCurveTo(500, 560, 1420, 560, 1620, 586); q.bezierCurveTo(1750, 620, 1770, 700, 1764, 860); q.lineTo(156, 860); q.bezierCurveTo(150, 700, 170, 620, 300, 586); q.closePath(); }, base, sh(0, 560, 0, 700, lit, 0.95), sh(0, 880, 0, 730, dark, 0.8), sh(1800, 700, 1500, 700, dark, 0.6));
  stroke(c, [[430, 612], [560, 690], [600, 742]], rgba(dark, 0.45), 6, { smooth: 20 }); stroke(c, [[1490, 612], [1360, 690], [1320, 742]], rgba(dark, 0.45), 6, { smooth: 20 });
  form(c, (q) => q.roundRect(640, 744, 640, 92, 40), '#1a2050', sh(0, 740, 0, 800, '#0a0d2c', 0.8));
  for (let i = 0; i < 5; i++) form(c, rect(668, 758 + i * 15, 584, 5), '#8f9ac6');
  form(c, (q) => q.roundRect(120, 846, 1680, 74, 34), '#a9b4dc', sh(0, 840, 0, 884, '#ffffff', 0.95), sh(0, 930, 0, 884, dark, 0.8));
  for (const x of LIGHTS) form(c, (q) => q.arc(x, LIGHT_Y, 92, 0, 7), '#a9b4dc', sh(x - 90, 660, x + 40, 780, '#ffffff', 0.9), sh(x + 90, 850, x, 760, dark, 0.7));
  for (const side of [-1, 1]) form(c, (q) => { const x = 960 + side * 690; q.ellipse(x, 500, 74, 48, side * 0.12, 0, 7); }, base, sh(960 + side * 690 - 70, 450, 960 + side * 690 + 40, 520, lit, 0.9), sh(0, 560, 0, 505, dark, 0.7));
};
const cabinArt = (c) => { // what one sees through the glass, without people
  form(c, rect(380, 220, 1180, 400), '#1c2148', sh(960, 230, 960, 480, '#5a5a86', 0.4));
  for (const x of [690, 1230]) { form(c, (q) => q.roundRect(x - 150, 330, 300, 330, 60), '#33335e', sh(x - 160, 330, x + 60, 420, '#8f86a8', 0.6)); form(c, (q) => q.roundRect(x - 74, 268, 148, 84, 30), '#33335e', sh(x - 90, 260, x + 40, 320, '#8f86a8', 0.6)); }
};
const MONTHS = [['MAY', 690], ['JUNE', 960], ['JULY', 1236]];
const WIPERS = [{ x: 640, y: 596, r: 350 }, { x: 1170, y: 596, r: 356 }];
const REST = Math.PI + 0.1;
const FAR = 2 * Math.PI - 0.42;
const carAt = (t, s) => { const go = Math.max(0, t - s.r('S.53') + 0.55); return { go, far: 6.5 * go ** 1.45, bob: go > 0 ? 5 * Math.sin(t * 11) * Math.min(1, go * 2) : 1.2 * Math.sin(t * 24) * lin(s.w('got') - 0.2, s.w('got') + 0.1, t) }; };
const SEAT = { x: 690, y: 640, w: 330 };
/** A street lamp still burning in the morning. x, y = its foot, k = px per metre, side = on which side of the road */
function lantern(ctx, x, y, k, side, a) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a;
  const [w, h] = [0.075 * k, 3.6 * k];
  form(ctx, (c) => c.ellipse(x, y, 0.34 * k, 0.05 * k, 0, 0, 7), rgba('#1a1030', 0.4));
  form(ctx, [[x - w, y], [x - w * 0.55, y - h], [x + w * 0.55, y - h], [x + w, y]], '#3a3468', sh(x - side * w * 2, 0, x + side * w * 0.6, 0, '#f0b48c', 0.85));
  const end = x - side * 0.85 * k;
  stroke(ctx, [[x, y - h + 2], [x - side * 0.3 * k, y - h - 0.2 * k], [end, y - h - 0.16 * k]], '#3a3468', Math.max(1.5, w * 1.1), { smooth: 14 });
  form(ctx, (c) => c.ellipse(end, y - h - 0.1 * k, 0.24 * k, 0.09 * k, 0, 0, 7), '#ffe6a8');
  halo(ctx, end, y - h - 0.08 * k, 0.9 * k, P.g1, 0.6);
  ctx.restore();
}
export const driveShot = filmed(track((s) => [
  [s.a - 0.7, 800, 480, 1.55], [s.a + 0.75, 960, 560, 0.98], [s.w('months') + 0.1, 960, 550, 1.05, (u) => u], [s.r('S.53') + 0.1, 960, 560, 0.98], [s.b + 0.8, 940, 610, 1.1, (u) => u],
]), (ctx, t, s) => {
  const { far, bob } = carAt(t, s);
  ctx.drawImage(skyArt(), -540, LINE - 760, 3000, 900);
  ctx.drawImage(townArt(), -540, LINE - 170, 3000, 180);
  const calm = s.w("don't");
  // the office behind you, it gets small when you drive
  const size = 1.02 * 14 / (14 + far * 1.7);
  ctx.drawImage(art('129k office', 600, 780, officeArt, 1), 1560 - 100 * (1 - size) - 300 * size, LINE + 60 * size - 760 * size, 600 * size, 780 * size);
  // the ground: asphalt of the car park, over it the golden boards come in from both sides
  form(ctx, rect(-540, LINE, 3000, 900), '#3a4270', sh(700, LINE - 10, 700, LINE + 330, '#d99c84', 0.6));
  const S = stage({ x: 0, h: 0.52, d: 2.05, yh: LINE, f: 1700 });
  ctx.save();
  ctx.globalAlpha *= settle(calm - 0.05, calm + 0.4, t);
  floorEye(ctx, S, { x0: -26, x1: 26, z0: -26 + far, z1: 70, plank: 0.42, long: 11, light: [-1.5, 6, 9], tones: ['#7a4a3c', '#cf9038', '#ffe39a'], seed: 6, fog: '#e0a080', slide: (i) => { const u = lin(calm - 0.05 + Math.abs(i) * 0.012, calm + 0.55 + Math.abs(i) * 0.012, t); return u <= 0 ? Infinity : 60 * (1 - u) ** 2.6; } });
  ctx.restore();
  const gold = settle(calm, calm + 0.7, t);
  // the lamps of the street come past on both sides and stay behind
  if (far > 0) for (let i = 9; i >= -4; i--) {
    const z = 7 * i + (far % 7) - 1;
    const k = S.k(z);
    if (z + S.d < 0.9 || z > 60) continue;
    for (const side of [-1, 1]) lantern(ctx, S.X(side * (3.1 + 0.3 * (side > 0 ? 1 : 0)), z), S.Y(0, z), k, side, lin(0, 0.35, far / 5) * lin(60, 46, z));
  }
  halo(ctx, 960, 960, 1100, P.g1, 0.5 * gold, { flat: 0.25 });
  form(ctx, (c) => c.ellipse(960, FOOT - 4, 860, 40, 0, 0, 7), rgba('#1a1030', 0.6));
  ctx.save();
  ctx.translate(0, bob);
  ctx.drawImage(art('129k car', W, H, carArt, 1.3), 0, 0, W, H);
  inside(ctx, GLASS, (c) => {
    c.drawImage(art('129k cabin', W, 700, cabinArt, 1.2), 0, 0, W, 700);
    inside(c, [[760, 270], [1160, 270], [1190, 360], [730, 360]], (q) => { q.drawImage(skyArt(), -540, LINE - 960, 3000, 900); }); // the rear window
    const nod = settle(s.w('sit') - 0.1, s.w('sit') + 0.4, t);
    personF(c, 1230, 1090 + 1.5 * bob, 880, { t, ...WHO.you, sit: 0.12, arms: 'none', turn: -0.25 * nod + 0.1 * Math.sin(t * 0.9), nod: 0.12, l: 1, r: 0.35, shade: 0.6 });
    if (!driveShot.gone) officeBox(c, SEAT.x, SEAT.y - 1.2 * bob, SEAT.w, { rot: -0.02, den: 1.4, more: belongings });
    // the wheel, both hands lie still on it
    const steer = 0.12 * Math.sin(t * 1.9) * lin(s.r('S.53') - 0.5, s.r('S.53'), t);
    c.save(); Object.assign(c, { strokeStyle: '#12163a', lineWidth: 26 }); c.beginPath(); c.ellipse(1236, 634, 190, 126, 0, Math.PI, 2 * Math.PI); c.stroke(); Object.assign(c, { strokeStyle: '#5f6fae', lineWidth: 7 }); c.beginPath(); c.ellipse(1236, 628, 190, 126, 0, Math.PI, 2 * Math.PI); c.stroke(); c.restore();
    for (const side of [-1, 1]) {
      const a = -Math.PI / 2 + side * 0.92 + steer;
      const [hx, hy] = [1236 + 190 * Math.cos(a), 632 + 126 * Math.sin(a)];
      form(c, limb([[1236 + side * 116, 470], [1236 + side * 222, 600], [hx + side * 24, hy + 26]], [44, 42, 32]), LOOK.yellow.coat[0], sh(hx - 90, 450, hx + 60, 600, LOOK.yellow.coat[1], 0.7));
      for (let i = 0; i < 4; i++) form(c, (q) => q.roundRect(hx - 30 + i * 15, hy - 24 + 4 * Math.abs(i - 1.5), 13, 40, 7), LOOK.yellow.skin[0], sh(0, hy - 28, 0, hy + 6, LOOK.yellow.skin[1], 0.8));
    }
  });
  // the pane is misted. Three months show up in it, and the wipers take them away
  const wipe = [s.w('months') + 0.12, s.w('got') + 0.12];
  const u = settle(wipe[0] - 0.1, wipe[1] + 0.12, t);
  const back = q4(lin(wipe[1] + 0.02, wipe[1] + 0.5, t));
  if (u < 1) masked(ctx, GLASS, (c) => {
    form(c, rect(300, 200, 1300, 420), rgba('#c4d0ea', 0.68), sh(500, 200, 900, 620, '#fff0dc', 0.45));
    MONTHS.forEach(([name, x], i) => {
      const from = [s.w('count') - 0.1, s.w('how many') - 0.05, s.w('months') - 0.2][i];
      const share = settle(from, from + 0.24, t);
      if (share <= 0) return;
      inside(c, rect(x - 150, 330, 300 * share, 160), (q) => { type(q, name, x, 456, { size: 112, align: 'center', color: '#1c2452' }); });
    });
    if (u > 0) {
      c.globalCompositeOperation = 'destination-out';
      for (const { x, y, r } of WIPERS) form(c, (q) => { q.moveTo(x, y); q.arc(x, y, r + 700 * lin(0.8, 1, u), REST - 0.2, mix(REST, FAR + 0.6 * lin(0.8, 1, u), u)); q.closePath(); }, '#000000');
      c.globalAlpha = 1; form(c, rect(300, 200, 1300, 420), rgba('#000000', lin(0.8, 1, u)));
      c.globalCompositeOperation = 'source-over';
    }
  });
  form(ctx, [[640, 230], [800, 230], [620, 600], [430, 600]], rgba('#fff2dc', 0.09));
  for (const { x, y, r } of WIPERS) { const a = mix(mix(REST, FAR, u), REST, back); const tip = [x + r * Math.cos(a), y + r * Math.sin(a)]; stroke(ctx, [[x, y], tip], '#0b0c2e', 11); stroke(ctx, [[mix(x, tip[0], 0.28), mix(y, tip[1], 0.28)], tip], '#2b3576', 17); }
  // its lights go on when you leave
  const on = settle(s.w('got') - 0.05, s.w('got') + 0.2, t);
  for (const x of LIGHTS) { form(ctx, (c) => c.arc(x, LIGHT_Y, 70, 0, 7), '#c9cbe6', orb(x, LIGHT_Y, 90, '#fff4c8', 0.35 + 0.65 * on)); if (on > 0) halo(ctx, x, LIGHT_Y, 380, P.g1, 0.75 * on); }
  ctx.restore();
}, () => [960, 540, 1420, 0.46, '#191438']);
/** The headlights burn on top of the dusk that lies over the picture */
export const headlights = (ctx, t, s) => {
  const on = settle(s.w('got') - 0.05, s.w('got') + 0.2, t);
  if (on <= 0) return;
  const { at, z } = driveShot.cam(t, s);
  for (const x of LIGHTS) { const [px, py] = [960 + (x - at[0]) * z, 540 + (LIGHT_Y + carAt(t, s).bob - at[1]) * z]; form(ctx, (c) => c.arc(px, py, 66 * z, 0, 7), null, orb(px, py, 72 * z, '#fff6d4', 0.95 * on)); halo(ctx, px, py, 300 * z, P.g1, 0.6 * on); }
};
export const seatBox = driveShot.on(rect(SEAT.x - SEAT.w / 2, SEAT.y - 0.58 * SEAT.w, SEAT.w, 0.58 * SEAT.w));
const disc = (x, y, r) => Array.from({ length: 48 }, (_, i) => [x + r * Math.cos((i / 48) * 2 * Math.PI), y + r * Math.sin((i / 48) * 2 * Math.PI)]);
/** Its left light */
export const lightBox = driveShot.on(disc(LIGHTS[0], LIGHT_Y, 92));

// ── S.54 · the key ──
const LOCK = { x: 900, y: 500, r: 176 };
const doorArt = () => art('129k home door', 2400, 1500, (c) => {
  c.translate(240, 210);
  c.drawImage(ground('k home door', 2400, 1500, [[1500, 360, 640, 1.4, 0.5]], { stops: [[0, '#2a1a2c'], [0.35, '#5a3230'], [0.7, '#a0603c'], [1, '#f0b870']], low: 0.26, seed: 1181 }), -240, -210);
  for (const [x, y, w, h] of [[-120, -160, 660, 560], [-120, 520, 660, 700], [1330, -160, 700, 1400]]) { form(c, rect(x, y, w, h), rgba('#2a1420', 0.34), sh(x + w, y + h, x + w - 60, y + h - 60, '#ffce8c', 0.6), sh(x, y, x + 60, y + 60, '#1c0f1e', 0.6)); form(c, rect(x + 40, y + 40, w - 80, h - 80), rgba('#c98650', 0.2), sh(x + 40, y + 30, x + 200, y + 200, '#ffd9a0', 0.4)); }
  form(c, rect(2006, -210, 170, 1500), '#5a3a4a', sh(2010, 0, 2060, 0, '#ffd9a0', 0.7));
  form(c, (q) => q.arc(LOCK.x + 16, LOCK.y + 22, LOCK.r, 0, 7), rgba('#160b18', 0.5));
  form(c, (q) => q.arc(LOCK.x, LOCK.y, LOCK.r, 0, 7), TONE.brass[0], sh(LOCK.x + 160, LOCK.y - 160, LOCK.x - 30, LOCK.y + 20, TONE.brass[1], 0.95), sh(LOCK.x - 170, LOCK.y + 170, LOCK.x - 10, LOCK.y + 10, TONE.brass[2], 0.85));
  form(c, (q) => q.arc(LOCK.x, LOCK.y, LOCK.r - 26, 0, 7), '#b07a28', sh(LOCK.x - 150, LOCK.y - 150, LOCK.x + 40, LOCK.y + 30, TONE.brass[2], 0.6), sh(LOCK.x + 150, LOCK.y + 150, LOCK.x + 20, LOCK.y + 20, TONE.brass[1], 0.7));
}, 1.2);
const bowArt = (c) => { // the head of the key, seen along its shaft: 160 × 330, it sits in the middle
  form(c, (q) => { q.roundRect(20, 10, 120, 310, 56); }, TONE.steel[0], sh(160, 0, 30, 160, TONE.steel[1], 0.95), sh(0, 330, 70, 200, TONE.steel[2], 0.8));
  form(c, (q) => q.arc(80, 58, 22, 0, 7), '#3a2028');
  form(c, (q) => q.roundRect(60, 120, 40, 90, 14), '#a9b4d8', sh(110, 110, 60, 200, '#ffffff', 0.6));
};
export const keyShot = filmed(track((s) => [[s.a - 0.6, 930, 520, 1.0], [s.w('fits') + 0.1, 940, 520, 1.13, (u) => u], [s.b + 0.8, 950, 520, 1.24, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(doorArt(), -240, -210, 2400, 1500);
  glow(ctx, 1500, 300, 700, '#ffd9a0', 0.32);
  const still = s.w('still');
  const turn = 1.45 * xo(lin(still + 0.02, s.w('fits') + 0.06, t));
  const click = Math.exp(-14 * Math.max(0, t - s.w('fits') - 0.02)) * (t > s.w('fits') + 0.02 ? 1 : 0);
  form(ctx, (c) => c.arc(LOCK.x, LOCK.y, 96, 0, 7), '#8f9ac6', sh(LOCK.x + 90, LOCK.y - 90, LOCK.x - 20, LOCK.y + 20, '#ffffff', 0.8), sh(LOCK.x - 90, LOCK.y + 90, LOCK.x, LOCK.y, '#39427a', 0.8));
  const size = 640;
  const how = { look: LOOK.yellow, pose: POSE.pinch, yaw: 40, pitch: 2, roll: -64 + 26 * (turn / 1.45), l: 0.3, r: 1, top: 0.7, shade: 0.75 };
  const own = handAt(0, 0, size, how);
  const grip = [LOCK.x + 40 + 60 * Math.sin(turn), LOCK.y + 92 * Math.cos(turn) + 26];
  const at = [grip[0] + 20 - (own.index[0] + own.thumb[0]) / 2, grip[1] - (own.index[1] + own.thumb[1]) / 2];
  const arm = { ...how, elbow: [at[0] + 1000, at[1] + 700] };
  hand(ctx, ...at, size, { ...arm, only: 'behind' });
  placed(ctx, LOCK.x, LOCK.y, 1 + 0.03 * click, turn, (c) => {
    form(c, (q) => q.roundRect(-46, -140, 116, 310, 50), rgba('#160b18', 0.4));
    c.drawImage(art('129k key', 160, 330, bowArt, 1.6), -80, -165, 160, 330);
  });
  // what hangs on it swings along
  const ringAt = [LOCK.x + 107 * Math.sin(turn), LOCK.y - 107 * Math.cos(turn)];
  const swing = 0.16 * Math.sin(t * 6.5) + 0.5 * Math.sin(Math.PI * lin(still, still + 0.7, t));
  placed(ctx, ...ringAt, 1, swing, (c) => {
    c.save(); Object.assign(c, { strokeStyle: TONE.brass[1], lineWidth: 9 }); c.beginPath(); c.arc(0, 44, 46, 0, 7); c.stroke(); c.restore();
    placed(c, 0, 90, 1, swing * 0.6, (q) => { form(q, (g) => { g.moveTo(0, 0); g.lineTo(44, 40); g.lineTo(44, 128); g.lineTo(-44, 128); g.lineTo(-44, 40); g.closePath(); }, LOOK.yellow.coat[0], sh(60, 0, -20, 100, LOOK.yellow.coat[1], 0.8)); form(q, rect(-12, 78, 24, 50), '#5a3413'); });
  });
  hand(ctx, ...at, size, { ...arm, only: 'before' });
  halo(ctx, LOCK.x, LOCK.y, 330, P.g1, 0.5 * click);
}, () => [1000, 500, 1300, 0.5, '#1a1024']);
/** The brass plate round the key */
export const lockBox = keyShot.on(disc(LOCK.x, LOCK.y, LOCK.r));
/** On its way the light of the car becomes the plate of the lock */
export const lightToLock = (ctx, { x, y, w }, share) => {
  const r = w / 2;
  form(ctx, (c) => c.arc(x, y, r, 0, 7), TONE.brass[0], sh(x + r, y - r, x - 0.2 * r, y + 0.1 * r, TONE.brass[1], 0.95), sh(x - r, y + r, x, y, TONE.brass[2], 0.85));
  const k = r / LOCK.r;
  form(ctx, (c) => c.arc(x, y, 150 * k, 0, 7), '#b07a28', sh(x - 150 * k, y - 150 * k, x + 40 * k, y + 30 * k, TONE.brass[2], 0.6), sh(x + 150 * k, y + 150 * k, x + 20 * k, y + 20 * k, TONE.brass[1], 0.7));
  form(ctx, (c) => c.arc(x, y, 96 * k, 0, 7), '#8f9ac6', sh(x + 90 * k, y - 90 * k, x - 20 * k, y + 20 * k, '#ffffff', 0.8), sh(x - 90 * k, y + 90 * k, x, y, '#39427a', 0.8));
  ctx.save(); ctx.globalAlpha *= lin(0.12, 0.3, share); ctx.drawImage(art('129k key', 160, 330, bowArt, 1.6), x - 80 * k, y - 165 * k, 160 * k, 330 * k); ctx.restore();
  ctx.save(); ctx.globalAlpha *= 1 - s2(lin(0.05, 0.5, share)); form(ctx, (c) => c.arc(x, y, r * 0.94, 0, 7), '#fff0c0', orb(x, y, r, '#fffbe8', 1)); ctx.restore();
  halo(ctx, x, y, r * 3.4, P.g1, 0.7 * (1 - share));
};

let leaf = null;
/** The door of the old picture swings open to us on its left edge, behind it stands the new one */
export const doorOpens = ({ lead = 0.4, dur = 1.1 } = {}) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    after(ctx);
    leaf ??= canvas(W, H);
    const [picture, c] = leaf;
    c.reset();
    before(c);
    const a = u * u * (3 - 2 * u) * 1.6;
    const [far, more] = [W * Math.cos(a), 0.42 * Math.sin(a)];
    form(ctx, rect(0, 0, W, H), rgba('#1a1024', 0.5 * (1 - u)));
    const light = ctx.createLinearGradient(Math.max(0, far), 0, Math.max(0, far) + 500, 0);
    light.addColorStop(0, rgba('#ffe6b0', 0.75 * Math.sin(Math.PI * u))); light.addColorStop(1, rgba('#ffe6b0', 0));
    ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = light; ctx.fillRect(Math.max(0, far), 0, 500, H); ctx.restore();
    if (far > 1) for (let x = 0; x < W; x += 24) {
      const v = x / W;
      const near = 1 + more * v;
      const wide = Math.max(1, 24 * (far / W));
      ctx.drawImage(picture, x, 0, Math.min(24, W - x), H, x * (far / W), H / 2 - (H / 2) * near, wide + 0.8, H * near);
    }
    if (far > 1) form(ctx, [[0, 0], [far, -H * more / 2], [far, H + (H * more) / 2], [0, H]], rgba('#1a1024', 0.6 * Math.sin(a)));
    return undefined;
  },
});
