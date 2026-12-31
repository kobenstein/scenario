// Work, when nobody has to: the boss holds the door (6.07), the fruit basket goes back (6.08), the roaring shadow (6.09, 6.10), the bags of the boyfriend (6.11), the bucket and the brush (6.12), four days are enough (6.13, 6.14).
import { art, bk, dress, form, halo, lin, mix, orb, P, personF, personS, rgba, ring, s2, sh, STRIDE, type, xo } from '../../../../bausatz/index.mjs';
import { hand, handAt, POSE } from '../../../../bausatz/hands.mjs';
import { chances, machine, placed, WHO } from './signs.mjs';
import { filmed, rect, settle, track } from './s4_parts.mjs';
import { air, APRICOT, folk, LAGOON, LILAC, mixHex, petals, SPRING, under } from './s6_parts.mjs';

/** The boss of 6.07 and 6.08: a dark suit coat with a turquoise scarf */
const BOSS = { look: dress(['#3a3470', '#ffdfb8', '#1c1846'], 'light', { hair: '#6d6488', jaw: 1.08 }), hair: 'short' };

// ── 6.07, 6.08 · the open door, then the counter ──
const FLOOR = 900;
const DOOR = { x: 700, w: 420, h: 760 };
const officeArt = () => art('129h office wall', 3600, 1500, (c) => {
  c.drawImage(air('office', 3600, 1500, [[900, 700, 700, 1.3, 0.7], [2500, 420, 560, 1.4, 0.46]], { stops: APRICOT, low: 0.12, seed: 1461 }), 0, 0, 3600, 1500);
  // panels of the wall and a skirting board
  for (let i = 0; i < 9; i++) form(c, (q) => q.roundRect(1340 + i * 260, 360, 210, 560, 14), rgba('#ffe2c0', 0.1), sh(1340 + i * 260, 0, 1400 + i * 260, 0, '#ffe9cc', 0.25));
  form(c, rect(0, FLOOR + 200, 3600, 420), '#6d4a86', sh(0, FLOOR + 190, 0, FLOOR + 420, '#f0b89c', 0.6));
}, 0.75);
const basketArt = () => art('129h fruit basket', 700, 760, (c) => {
  c.translate(350, 700);
  Object.assign(c, { strokeStyle: '#b9824a', lineWidth: 22, lineCap: 'round' });
  c.beginPath(); c.moveTo(-215, -250); c.bezierCurveTo(-190, -700, 190, -700, 215, -250); c.stroke();
  c.strokeStyle = '#ffdda0'; c.lineWidth = 7; c.beginPath(); c.moveTo(-222, -260); c.bezierCurveTo(-196, -706, 150, -716, 205, -300); c.stroke();
  const fruit = (x, y, r, [dark, base, lit]) => form(c, (q) => q.arc(x, y, r, 0, 7), base, orb(x - r * 0.35, y - r * 0.4, r * 1.1, lit, 0.95), sh(x + r, y + r, x, y, dark, 0.7));
  form(c, (q) => { q.moveTo(-40, -300); q.bezierCurveTo(-60, -470, 90, -560, 190, -470); q.bezierCurveTo(120, -480, 40, -400, 50, -290); q.closePath(); }, '#f3c24e', sh(0, -520, 60, -380, '#fff3b0', 0.9));
  fruit(-130, -320, 78, ['#c96f2e', '#f39a4e', '#ffd9a0']); fruit(120, -318, 74, SPRING.mint); fruit(-10, -330, 82, ['#7a4f9e', '#a98be0', '#eadcff']);
  for (const [x, y] of [[178, -250], [200, -292], [222, -250], [200, -214]]) fruit(x, y, 26, SPRING.lav);
  form(c, [[-250, -270], [250, -270], [200, 0], [-200, 0]], '#b9824a', sh(-270, -280, 0, -100, '#ffe0a4', 0.85), sh(270, 20, 60, -120, '#6d4030', 0.85));
  c.strokeStyle = rgba('#6d4030', 0.6); c.lineWidth = 8;
  for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(-242 + i * 9, -222 + i * 48); c.lineTo(242 - i * 9, -222 + i * 48); c.stroke(); }
  for (let i = -5; i <= 5; i++) { c.beginPath(); c.moveTo(i * 45, -268); c.lineTo(i * 36, -2); c.stroke(); }
  // the bow
  for (const side of [-1, 1]) { form(c, (q) => { q.moveTo(0, -650); q.bezierCurveTo(side * 60, -760, side * 190, -730, side * 150, -640); q.bezierCurveTo(side * 130, -590, side * 50, -610, 0, -644); q.closePath(); }, SPRING.teal[1], sh(0, -740, side * 60, -620, SPRING.teal[2], 0.9)); form(c, [[0, -640], [side * 80, -520], [side * 40, -510], [side * 4, -600]], SPRING.teal[0], sh(0, -640, side * 60, -520, SPRING.teal[2], 0.5)); }
  form(c, (q) => q.arc(0, -644, 26, 0, 7), SPRING.teal[1], orb(-8, -652, 24, SPRING.teal[2], 1));
}, 1.25);
const COUNTER = { x: 2300, y: 730 };
const basketAt = (t, s) => { // pushed towards us, then pushed back
  const come = xo(lin(s.w('Really nice') + 0.1, s.w('fruit') + 0.25, t));
  const back = s2(lin(s.w("won't") - 0.06, s.w('do it') + 0.28, t));
  return COUNTER.x + mix(560, -40, come) + 640 * back;
};
export const bossShot = filmed(track((s) => [[s.a - 0.6, 800, 560, 1.12], [s.w('nice') - 0.05, 860, 560, 1.18], [s.r('6.08') + 0.35, 2240, 540, 1.0], [s.b + 0.6, 2330, 530, 1.06, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(officeArt(), 0, -200, 3600, 1500);
  const [x0, y0] = [DOOR.x - DOOR.w / 2, FLOOR - DOOR.h];
  // spring stands outside the door
  form(ctx, rect(x0 - 26, y0 - 26, DOOR.w + 52, DOOR.h + 26), SPRING.lav[1], sh(x0 - 40, y0 - 30, x0 + 240, y0 + 200, SPRING.lav[2], 0.8));
  form(ctx, rect(x0, y0, DOOR.w, DOOR.h), '#f6c08e', orb(DOOR.x, y0 + 250, 420, '#fff2c8', 0.95), sh(0, FLOOR + 10, 0, FLOOR - 220, '#5fb9a4', 0.9));
  ctx.save(); ctx.globalCompositeOperation = 'screen'; form(ctx, [[x0, FLOOR], [x0 + DOOR.w, FLOOR], [x0 + DOOR.w + 420, FLOOR + 260], [x0 + 60, FLOOR + 260]], null, sh(0, FLOOR - 10, 0, FLOOR + 260, '#f0a878', 0.6)); ctx.restore();
  // three people walk in, he bows to every one of them
  const pace = 250;
  [0, 1, 2].forEach((i) => { const x = DOOR.x - 60 + pace * (t - s.a + 1.35 - 0.95 * i); if (x < DOOR.x - 190) return; const h = 560; under(ctx, x, FLOOR + 34, 80); ctx.save(); if (x < DOOR.x + 200) { ctx.beginPath(); ctx.rect(x0, y0 - 100, 1600, 1200); ctx.clip(); } personS(ctx, x, FLOOR + 34, h, { t: t + i, ...folk(3 + i * 4), ph: x / (STRIDE * h), amp: 1, turn: 0.75, l: 1, r: 0.4 }); ctx.restore(); });
  // the leaf of the door, he holds it
  form(ctx, [[x0 + DOOR.w, y0], [x0 + DOOR.w + 150, y0 - 54], [x0 + DOOR.w + 150, FLOOR + 70], [x0 + DOOR.w, FLOOR]], SPRING.teal[1], sh(x0 + DOOR.w, 0, x0 + DOOR.w + 120, 0, SPRING.teal[2], 0.7), sh(x0 + DOOR.w + 170, 0, x0 + DOOR.w + 60, 0, SPRING.teal[0], 0.7));
  const bow = 0.78 * Math.abs(Math.sin(Math.PI * lin(s.a - 0.6, s.w('Really nice') + 0.1, t) * 2)) ** 0.8;
  const bx = x0 + DOOR.w + 330;
  under(ctx, bx, FLOOR + 66, 110);
  personS(ctx, bx, FLOOR + 66, 640, { t, ...BOSS, flip: true, bow, arms: 'pull', nod: -0.4 * bow, l: 0.35, r: 1, front: 0.6 });
  // ── the counter
  const c = COUNTER;
  const basket = basketAt(t, s);
  const bossX = basket + 330;
  if (t > s.w('nice')) { under(ctx, bossX, FLOOR + 60, 100); personS(ctx, bossX, FLOOR + 60, 660, { t, ...BOSS, flip: true, arms: 'desk', bow: 0.16 + 0.1 * Math.sin(t * 3), nod: -0.2, ph: bossX / (STRIDE * 660), amp: 0.7 * Math.sin(Math.PI * lin(s.w('Really nice'), s.w('do it') + 0.3, t)), l: 0.4, r: 1, front: 0.6 }); }
  under(ctx, basket, c.y + 6, 200, 0.35, 0.08);
  placed(ctx, basket, c.y + 8, 0.62, 0.04 * ring(t - s.w('fruit') - 0.25, 2.4, 4) - 0.05 * ring(t - s.w("won't"), 2.2, 4), (q) => q.drawImage(basketArt(), -350, -700, 700, 760));
  form(ctx, rect(c.x - 900, c.y, 1900, 46), '#e9b98a', sh(0, c.y - 8, 0, c.y + 34, '#fff0cf', 0.9));
  form(ctx, rect(c.x - 860, c.y + 46, 1820, 500), SPRING.plum, sh(0, c.y + 40, 0, c.y + 250, '#9a78c0', 0.75));
  // your hand has another opinion
  const out = xo(lin(s.w('basket') + 0.02, s.w("won't") - 0.04, t));
  const gone = s2(lin(s.w('do it') + 0.15, s.b + 0.3, t));
  if (out > 0) { const tip = [mix(c.x - 1100, basket - 190, out) - 260 * gone, c.y - 150]; const size = 330; const how = { pose: POSE.open, yaw: 100, pitch: 0, roll: 62, look: WHO.you.look, t, l: 0.9, r: 0.4 }; const at = handAt(0, 0, size, how); hand(ctx, tip[0] - at.middle[0], tip[1] - at.middle[1], size, { ...how, elbow: [tip[0] - at.middle[0] - 900, tip[1] - at.middle[1] + 330] }); }
}, () => [960, 480, 1500, 0.36, '#3a2a6e']);
export const basketOutline = bossShot.on((t, s) => { const x = basketAt(t, s); return rect(x - 170, COUNTER.y - 440, 340, 445); });

// ── 6.09, 6.10 · the shadow over the desk ──
/** The head on the wall: 0 = the basket with its handle, 1 = a roaring mouth with teeth. Both walked round in equal steps, so one runs into the other */
const evenly = (points, count = 110) => { const ends = [...points, points[0]]; const sums = ends.map(() => 0); for (let i = 1; i < ends.length; i++) sums[i] = sums[i - 1] + Math.hypot(ends[i][0] - ends[i - 1][0], ends[i][1] - ends[i - 1][1]); return Array.from({ length: count }, (_, k) => { const way = (sums.at(-1) * k) / count; const i = sums.findIndex((sum) => sum > way); const u = (way - sums[i - 1]) / (sums[i] - sums[i - 1]); return [0, 1].map((axis) => mix(ends[i - 1][axis], ends[i][axis], u)); }); };
const BASKET = evenly([[-0.4, 1], [-0.5, 0.05], [-0.44, -0.42], [-0.22, -0.88], [0, -0.98], [0.22, -0.88], [0.44, -0.42], [0.5, 0.05], [0.4, 1]]);
const HEAD = evenly([[-0.38, 1], [-0.42, 0.55], [-0.5, 0.1], [-0.5, -0.4], [-0.64, -0.62], [-0.42, -0.7], [-0.46, -0.98], [-0.24, -0.84], [-0.14, -1.1], [0.02, -0.88], [0.18, -1.04], [0.26, -0.78], [0.4, -0.6], [0.43, -0.4], [0.7, -0.2], [0.66, -0.1], [0.47, -0.08], [0.68, 0.0], [0.64, 0.16], [0.57, 0.06], [0.5, 0.2], [0.42, 0.08], [0.34, 0.2], [0.26, 0.1], [0.08, 0.34], [0.2, 0.6], [0.3, 0.46], [0.36, 0.6], [0.44, 0.48], [0.5, 0.62], [0.58, 0.54], [0.62, 0.74], [0.48, 0.94], [0.12, 1]]);
export function paintHead(ctx, { x, y, w, h }, share) {
  const points = BASKET.map(([px, py], i) => [x + mix(px, HEAD[i][0], share) * w, y + (mix(py, HEAD[i][1], share) * h) / 2]);
  form(ctx, points, mixHex('#a8784e', '#2c2160', s2(lin(0.1, 0.6, share))), sh(x - w * 0.6, y - h * 0.5, x + w * 0.2, y, '#5b4aa0', 0.6 * share));
}
const ROOM = { floor: 880, head: { x: 790, y: 385, w: 740, h: 600 } };
const roarArt = () => art('129h roar room', 2300, 1300, (c) => {
  c.drawImage(air('roar', 2300, 1300, [[820, 900, 760, 1.4, 0.85], [2000, 700, 360, 1, 0.3]], { stops: APRICOT, low: 0.14, seed: 1465 }), 0, 0, 2300, 1300);
  form(c, rect(0, ROOM.floor + 110, 2300, 320), '#553a80', sh(0, ROOM.floor + 100, 0, ROOM.floor + 330, '#f0ab8a', 0.65));
}, 0.75);
export const roarShot = filmed(track((s) => [[s.a - 0.6, 850, 540, 1.1], [s.w('bye') - 0.1, 940, 540, 1.04, (u) => u], [s.b + 0.6, 1150, 545, 1.08]]), (ctx, t, s) => {
  ctx.drawImage(roarArt(), -190, -110, 2300, 1300);
  const bye = s.w('bye');
  const shut = lin(bye + 0.16, bye + 0.52, t) ** 2;
  const fear = s2(lin(bye + 0.1, bye + 0.7, t)); // it loses its size when you go
  const roar = 1 + 0.05 * Math.sin(t * 30) * (1 - fear) * settle(s.a + 0.1, s.a + 0.3, t);
  const H0 = ROOM.head;
  const [w, h] = [H0.w * mix(1, 0.34, fear) * roar, H0.h * mix(1, 0.3, fear) * (2 - roar)];
  const y = mix(H0.y, 640, fear);
  { // its shoulders come up behind the desk
    const up = settle(s.a + 0.24, s.a + 0.52, t);
    ctx.save(); ctx.globalAlpha *= up;
    form(ctx, [[H0.x - w * 0.3, y + h * 0.36], [H0.x + w * 0.14, y + h * 0.36], [H0.x + w * 0.62, 830], [H0.x - w * 0.78, 830]], '#2c2160', sh(0, y, 0, 840, '#4b3c8c', 0.3));
    ctx.restore();
    if (!roarShot.gone) paintHead(ctx, { x: H0.x, y, w, h }, 1);
    form(ctx, [[H0.x + w * 0.1, y - h * 0.24], [H0.x + w * 0.27, y - h * 0.13], [H0.x + w * 0.12, y - h * 0.13]], rgba('#f0ab7e', up));
    // what comes out of the mouth
    for (let i = 0; i < 4; i++) { const u = ((t * 2.4 + i / 4) % 1); const a = (1 - fear) * Math.sin(Math.PI * u) * lin(s.a, s.a + 0.3, t); ctx.strokeStyle = rgba('#fff0cf', 0.75 * a); ctx.lineWidth = 10 * (1 - u) + 3; ctx.lineJoin = 'miter'; ctx.beginPath(); for (let k = 0; k <= 6; k++) { const v = -0.55 + (k / 6) * 1.1; const r = 90 + 330 * u + (k % 2 ? 26 : 0); ctx.lineTo(H0.x + w * 0.55 + r * Math.cos(v), y + h * 0.05 + r * Math.sin(v)); } ctx.stroke(); }
  }
  // the desk with the lamp that throws it
  halo(ctx, 640, 700, 330, '#ffd9a0', 0.6);
  form(ctx, rect(330, 800, 940, 34), '#a8645a', sh(0, 792, 0, 830, '#ffe0b0', 0.9));
  for (const x of [380, 1190]) form(ctx, rect(x, 834, 30, 190), '#6a3f62', sh(x - 6, 0, x + 24, 0, '#d99a80', 0.6));
  placed(ctx, 640, 800, 1, 0, (c) => { form(c, rect(-60, -12, 120, 12), SPRING.teal[0]); form(c, rect(-6, -90, 12, 80), SPRING.teal[0]); form(c, [[-66, -66], [66, -66], [36, -128], [-36, -128]], SPRING.teal[1], sh(0, -140, 0, -70, SPRING.teal[2], 0.6)); });
  for (const [i, x] of [[0, 860], [1, 1000]]) placed(ctx, x, 800, 1, 0.03 * Math.sin(t * 34 + i) * (1 - fear), (c) => { for (let k = 0; k < 4; k++) form(c, rect(-56 + 3 * k * (i ? 1 : -1), -14 - 13 * k, 112, 11), k % 2 ? '#e6d6cc' : '#cbb9d6', sh(-60, 0, 20, 0, '#fff6e2', 0.7)); });
  // the way out: a door full of daylight, you wave and go
  const X = 1560;
  const go = lin(s.w('boss') - 0.2, bye + 0.5, t);
  const swing = mix(1, 0.02, shut);
  form(ctx, rect(X - 24, 250, 348, 640), SPRING.lav[1], sh(X - 30, 240, X + 200, 500, SPRING.lav[2], 0.8));
  form(ctx, rect(X, 274, 300, 616), '#f8c493', orb(X + 150, 460, 380, '#fff4cc', 0.95), sh(0, 900, 0, 720, '#5fb9a4', 0.85));
  const px = mix(1330, X + 150, s2(go));
  const tall = 560;
  const foot = mix(926, 876, s2(go));
  if (shut < 1) under(ctx, px, foot + 4, 90);
  if (shut < 1) personF(ctx, px, foot, tall, { t, ...WHO.you, back: 1, arms: 'reach', raise: 0.55 + 0.35 * settle(bye - 0.15, bye + 0.1, t) + 0.12 * Math.sin((t - bye) * 17) * settle(bye - 0.1, bye, t), ph: (px - 1330) / (0.55 * tall), amp: Math.sin(Math.PI * go), l: 1, r: 0.6 });
  form(ctx, [[X + 300, 274], [X + 300 - 300 * (1 - swing), 274 - 70 * swing], [X + 300 - 300 * (1 - swing), 890 + 90 * swing], [X + 300, 890]].map(([a, b], i) => (i === 1 || i === 2 ? [X + 300 + mix(-300, 130, swing), b] : [a, b])), SPRING.teal[1], sh(X + 300, 0, X + 100, 0, SPRING.teal[2], 0.6), sh(0, 900, 0, 600, SPRING.teal[0], 0.7));
  if (shut >= 1) for (let i = 0; i < 6; i++) { const u = lin(bye + 0.52, bye + 0.95, t); form(ctx, (c) => c.arc(X + (i % 2 ? 330 : -30) + (i % 2 ? 60 : -60) * u, 330 + i * 95, 9 * (1 - u), 0, 7), rgba('#fff0cf', 0.7 * (1 - u))); }
}, () => [900, 600, 1500, 0.38, '#3a2a6e']);
export const headOutline = roarShot.on(() => { const { x, y, w, h } = ROOM.head; return rect(x - w / 2, y - h / 2, w, h); });
export const exitDoor = roarShot.on(() => rect(1560, 274, 300, 616));

// ── 6.11 · the same door from outside ──
const bagArt = (tone) => art(`129h bag ${tone}`, 420, 420, (c) => {
  const [dark, base, lit] = [SPRING.lav, SPRING.sky, SPRING.teal][tone];
  c.translate(210, 400);
  form(c, (q) => { q.moveTo(-150, 0); q.bezierCurveTo(-215, -90, -170, -230, -46, -272); q.lineTo(-70, -350); q.lineTo(0, -320); q.lineTo(66, -356); q.lineTo(44, -272); q.bezierCurveTo(180, -220, 205, -80, 146, 0); q.closePath(); }, base, sh(-200, -300, 30, -100, lit, 0.85), sh(210, 10, 40, -130, dark, 0.9));
  Object.assign(c, { strokeStyle: rgba(dark, 0.7), lineWidth: 8, lineCap: 'round' });
  for (const [x, y] of [[-70, -60], [10, -40], [80, -80]]) { c.beginPath(); c.moveTo(x * 0.3, -262); c.quadraticCurveTo(x * 1.4, -170, x, y); c.stroke(); }
  form(c, rect(-52, -284, 100, 20), '#f3c24e', sh(-52, 0, 10, 0, '#fff3b0', 0.8));
}, 1.25);
const consoleArt = () => art('129h console', 360, 260, (c) => {
  form(c, (q) => q.roundRect(20, 60, 270, 90, 16), '#e9e2f4', sh(0, 50, 160, 130, '#ffffff', 0.9), sh(300, 160, 180, 110, '#8f82c4', 0.8));
  form(c, rect(44, 98, 120, 10), '#3a2a6e'); form(c, (q) => q.arc(256, 104, 11, 0, 7), SPRING.teal[1], orb(252, 100, 10, '#ffffff', 0.8));
}, 1.5);
const padArt = () => art('129h pad', 200, 140, (c) => { form(c, (q) => { q.moveTo(50, 24); q.lineTo(150, 24); q.bezierCurveTo(200, 30, 200, 124, 168, 124); q.bezierCurveTo(140, 122, 130, 86, 100, 86); q.bezierCurveTo(70, 86, 60, 122, 32, 124); q.bezierCurveTo(0, 124, 0, 30, 50, 24); q.closePath(); }, '#5f4fa6', sh(20, 10, 110, 80, '#d9ccff', 0.85)); form(c, rect(44, 52, 32, 9), '#fff1d6'); form(c, rect(55, 41, 9, 32), '#fff1d6'); for (const [x, y] of [[140, 46], [156, 60], [126, 60], [140, 74]]) form(c, (q) => q.arc(x, y, 6, 0, 7), '#f6b48c'); }, 1.5);
const porchArt = () => art('129h porch', 2300, 1300, (c) => {
  c.drawImage(air('porch', 2300, 1300, [[620, 300, 800, 1.3, 0.62]], { stops: LILAC, low: 0.24, seed: 1467 }), 0, 0, 2300, 1300);
  c.strokeStyle = rgba('#ffe6d0', 0.12); c.lineWidth = 5;
  for (let y = 70; y < 930; y += 74) { c.beginPath(); c.moveTo(0, y); c.lineTo(2300, y); c.stroke(); }
  form(c, rect(0, 950, 2300, 80), '#c98a8e', sh(0, 944, 0, 1000, '#ffe6c4', 0.9)); form(c, rect(0, 1030, 2300, 300), '#6a4a8c', sh(0, 1024, 0, 1200, '#c990a8', 0.6));
}, 0.75);
const PILE = [[960, 0, 1.0, 0], [1270, 1, 1.12, -0.35], [1130, 2, 0.98, -0.9]]; // x, tone, size, seconds before „boyfriend“
export const bagsShot = filmed(track((s) => [[s.a - 0.6, 760, 560, 1.12], [s.w('kept'), 900, 560, 1.02], [s.b + 0.6, 960, 590, 1.08, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(porchArt(), -190, -140, 2300, 1300);
  const X = 420;
  form(ctx, rect(X - 26, 150, 372, 690), SPRING.peach[1], sh(X - 40, 140, X + 200, 400, SPRING.peach[2], 0.9));
  const open = settle(s.a - 0.6, s.a - 0.1, t) * (1 - s2(lin(s.w('only') + 0.1, s.w('kept') + 0.15, t)));
  form(ctx, rect(X, 176, 320, 664), '#ffd9a0', orb(X + 160, 430, 380, '#fff4cc', 0.8));
  const w = 320 * (1 - 0.62 * open);
  form(ctx, [[X, 176], [X + w, 176 + 26 * open], [X + w, 840 + 26 * open], [X, 840]], SPRING.teal[1], sh(X, 170, X + w, 500, SPRING.teal[2], 0.7), sh(0, 850, 0, 640, SPRING.teal[0], 0.7));
  form(ctx, (c) => c.arc(X + w - 34, 520, 13, 0, 7), P.g2, orb(X + w - 38, 516, 12, P.g0, 1));
  petals(ctx, t, { count: 14, seed: 4, speed: 70, size: 8 });
  // he stands there
  const he = 1660;
  under(ctx, he, 944, 110);
  personF(ctx, he, 940, 700, { t, ...folk(6), back: 1, turn: 0, arms: 'reach', raise: 0.66 + 0.05 * Math.sin(t * 13), away: 0.75, lean: -6, l: 1, r: 0.3 });
  for (const [x, tone, size, late] of PILE) { const hit = s.w('boyfriend') + late * 0.55 - 0.1; const u = lin(hit - 0.42, hit, t); if (u <= 0) continue; const squash = 0.12 * ring(t - hit, 3, 6); const gx = mix(X + 220, x, u); const gy = 960 - 420 * Math.sin(Math.PI * mix(0.35, 1, u)) * (1 - u * 0.2) * (u < 1 ? 1 : 0); if (u >= 1) under(ctx, x, 956, 180 * size, 0.35); ctx.save(); ctx.translate(gx, gy); ctx.rotate((1 - u) * -0.9); ctx.scale(size * (1 + squash), size * (1 - squash)); ctx.drawImage(bagArt(tone), -210, -402, 420, 420); ctx.restore(); }
  // on top his console, and the pad hangs down on its cable
  const land = s.w('kept') + 0.05;
  const u = lin(land - 0.42, land, t);
  if (u > 0) { const [cx, cy] = [mix(X + 240, 1130, u), 606 - (u < 1 ? 330 * Math.sin(Math.PI * mix(0.3, 1, u)) : 0)]; const swing = 0.5 * Math.sin((t - land) * 4.4) * Math.exp(-0.7 * Math.max(0, t - land)) + 0.06 * Math.sin(t * 2); const [ax, ay] = [cx + 110, cy + 46]; const [bx, by] = [ax + 60 + 170 * Math.sin(swing), ay + 170 * Math.cos(swing)]; ctx.strokeStyle = '#3a2a6e'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.quadraticCurveTo(ax + 60, ay + 40, bx, by); ctx.stroke(); placed(ctx, bx, by + 30, 0.9, -swing * 0.6, (c) => c.drawImage(padArt(), -100, -40, 200, 140)); placed(ctx, cx, cy, 1.05, 0.05 * ring(t - land, 3, 5) + (1 - u) * 0.8, (c) => c.drawImage(consoleArt(), -160, -100, 360, 260)); }
}, () => [900, 480, 1500, 0.36, '#3a2a6e']);
export const doorOutside = bagsShot.on(() => rect(420, 176, 320, 664));
export const bagOutline = bagsShot.on(() => { const [x, , size] = PILE[0]; return rect(x - 180 * size, 960 - 350 * size, 360 * size, 350 * size); });

// ── 6.12 · the bucket and the brush ──
const TILE = 118;
const bathArt = () => art('129h bathroom', 2500, 1500, (c) => {
  c.drawImage(air('bath', 2500, 1500, [[900, 380, 860, 1.4, 0.66]], { stops: LAGOON, low: 0.22, seed: 1469 }), 0, 0, 2500, 1500);
  c.strokeStyle = rgba('#e4fff2', 0.3); c.lineWidth = 5;
  for (let x = 40; x < 2500; x += TILE) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 1010); c.stroke(); }
  for (let y = 40; y < 1010; y += TILE) { c.beginPath(); c.moveTo(0, y); c.lineTo(2500, y); c.stroke(); }
  form(c, rect(0, 1010, 2500, 500), '#5f4fa6', sh(0, 1000, 0, 1300, '#c9b8ff', 0.6));
}, 0.75);
const toiletArt = () => art('129h toilet', 700, 860, (c) => {
  form(c, (q) => q.roundRect(400, 30, 220, 420, 26), '#e6e0f2', sh(390, 20, 560, 200, '#ffffff', 0.9), sh(640, 460, 480, 300, '#8d82c0', 0.8));
  form(c, rect(388, 24, 244, 34), '#f6f2fb', sh(0, 60, 0, 30, '#a79cd4', 0.6));
  form(c, (q) => { q.moveTo(60, 430); q.lineTo(560, 430); q.bezierCurveTo(560, 610, 470, 640, 440, 700); q.lineTo(470, 840); q.lineTo(210, 840); q.lineTo(230, 690); q.bezierCurveTo(130, 640, 66, 560, 60, 430); q.closePath(); }, '#e6e0f2', sh(40, 420, 300, 640, '#ffffff', 0.9), sh(580, 850, 340, 600, '#8d82c0', 0.85));
  form(c, (q) => q.ellipse(308, 430, 262, 60, 0, 0, 7), '#f8f4fd', sh(60, 380, 300, 450, '#ffffff', 0.7));
  form(c, (q) => q.ellipse(308, 432, 206, 40, 0, 0, 7), '#3f8f9c', sh(100, 400, 300, 440, '#0f4560', 0.8));
}, 1.25);
const bucketArt = () => art('129h bucket', 460, 480, (c) => {
  form(c, [[40, 70], [420, 70], [370, 450], [90, 450]], SPRING.lav[1], sh(20, 60, 230, 260, SPRING.lav[2], 0.9), sh(440, 470, 250, 280, SPRING.lav[0], 0.9));
  form(c, (q) => q.ellipse(230, 70, 192, 36, 0, 0, 7), SPRING.lav[0]);
  type(c, 'PAY', 230, 322, { size: 150, align: 'center', color: '#fff4d6' });
}, 1.25);
/** The brush: origin at its grip, bristles to the left and down */
export const brush = (ctx, x, y, size, rot) => placed(ctx, x, y, size, rot, (c) => c.drawImage(art('129h brush', 420, 160, (q) => { form(q, (p) => p.roundRect(170, 52, 240, 36, 18), '#f2a57c', sh(170, 44, 300, 84, '#ffe2b8', 0.9)); form(q, (p) => p.roundRect(20, 40, 170, 50, 16), '#f2a57c', sh(20, 36, 100, 84, '#ffe2b8', 0.9)); for (let i = 0; i < 13; i++) form(q, [[28 + i * 12, 88], [37 + i * 12, 88], [38 + i * 12.6, 146 - (i % 3) * 7], [26 + i * 12.6, 146 - (i % 2) * 8]], i % 2 ? '#fff4dc' : '#e2d0f2'); }, 1.5), -330, -70, 420, 160));
const TOILET = { x: 1180, y: 960 };
const scrubAt = (t, s) => { // where the brush is: with you, then with the machine
  const take = s2(lin(s.w('or a') - 0.05, s.w('machine') + 0.15, t));
  const wild = mix(1, 2.2, s2(lin(s.w('machine'), s.w('does it'), t)));
  const a = 11 * (t - s.a) * wild ** 0.4;
  return { take, x: TOILET.x - 40 + 125 * Math.cos(a), y: TOILET.y - 420 + 30 * Math.sin(a), a };
};
export const scrubShot = filmed(track((s) => [[s.a - 0.6, 820, 580, 1.14], [s.w('better'), 920, 560, 1.02, (u) => u], [s.b + 0.6, 1080, 550, 1.1]]), (ctx, t, s) => {
  ctx.drawImage(bathArt(), -290, -190, 2500, 1500);
  const { take, x, y, a } = scrubAt(t, s);
  under(ctx, TOILET.x, TOILET.y + 6, 330, 0.4);
  ctx.drawImage(toiletArt(), TOILET.x - 310, TOILET.y - 850, 700, 860);
  const up = s2(lin(s.w('pays') - 0.2, s.w('better') + 0.35, t));
  const B = { x: 520, y: 950 };
  under(ctx, B.x, B.y + 4, 230, 0.4);
  if (up > 0) { // gold rises out of the bucket like foam
    halo(ctx, B.x, B.y - 440, 420, P.g1, 0.6 * up);
    const v = chances(1470, 60);
    ctx.save(); ctx.beginPath(); ctx.rect(B.x - 400, 0, 800, B.y - 384); ctx.clip();
    for (let i = 0; i < 22; i++) { const r = 44 + 34 * v[i]; const gx = B.x + (v[i + 22] - 0.5) * 300; const gy = B.y - 370 + 90 - (110 + 150 * (1 - Math.abs(gx - B.x) / 190) * v[(i * 3) % 60]) * up + 5 * Math.sin(t * 3 + i); form(ctx, (c) => c.arc(gx, gy, r, 0, 7), P.g3, orb(gx - r * 0.3, gy - r * 0.35, r, P.g0, 0.95)); }
    ctx.restore();
  }
  if (!scrubShot.gone) ctx.drawImage(bucketArt(), B.x - 230, B.y - 455, 460, 480);
  // suds
  const v = chances(1471, 60);
  for (let i = 0; i < 14; i++) { const u = (t * 1.1 + v[i]) % 1; const r = 9 + 20 * v[i + 20]; form(ctx, (c) => c.arc(TOILET.x + (v[i + 40] - 0.5) * 420, TOILET.y - 440 - 190 * u, r * Math.sin(Math.PI * u), 0, 7), rgba('#f4fbff', 0.7), orb(TOILET.x, TOILET.y - 600, 200, '#ffffff', 0.5)); }
  const grip = [x + 150, y - 90];
  if (!scrubShot.brushGone) brush(ctx, ...grip, 1.05, -0.5 + 0.1 * Math.cos(a));
  const size = 300;
  const how = { pose: POSE.grip, yaw: 120, pitch: 2, roll: -58, look: WHO.you.look, t, l: 0.8, r: 0.5 };
  if (take < 1) { const [hx, hy] = [grip[0] + 30 + 900 * take, grip[1] - 10 - 300 * take]; hand(ctx, hx, hy, size, { ...how, elbow: [hx + 900, hy - 60] }); }
  const [mx, my] = [mix(2300, grip[0] + 120, take) + 20 * Math.cos(a), mix(120, grip[1] - 120, take) + 10 * Math.sin(a)];
  if (take > 0) machine(ctx, mx, my, 150, { t, glow: 0.9, den: 1.5 });
}, () => [900, 480, 1500, 0.36, '#14304f']);
export const bucketOutline = scrubShot.on(() => rect(340, 565, 360, 385));
export const paintBucket = (ctx, { x, y, w, h }, share) => { ctx.save(); ctx.translate(x, y); ctx.scale(w / 360, h / 385); ctx.save(); ctx.globalAlpha *= 1 - s2(lin(0.35, 0.65, share)); ctx.drawImage(bagArt(0), -205, -205, 410, 420); ctx.restore(); ctx.save(); ctx.globalAlpha *= s2(lin(0.3, 0.6, share)); ctx.drawImage(bucketArt(), -230, -262, 460, 480); ctx.restore(); ctx.restore(); };
export const brushAt = (t, s) => { const { x, y } = scrubAt(t, s); return scrubShot.on([[x + 150, y - 90]])(t, s)[0]; };

// ── 6.13, 6.14 · a week of four days ──
const WALL = { y: 700, size: 520, xs: [330, 700, 1085, 1440], f: 1800 };
export const F_SHAPE = [[-0.3, -1], [0.34, -1], [0.34, -0.8], [-0.06, -0.8], [-0.06, -0.58], [0.24, -0.58], [0.24, -0.39], [-0.06, -0.39], [-0.06, 0], [-0.3, 0]];
/** The letter F as a thick board, foot in the middle at x, y, h px high */
export function letterF(ctx, x, y, h, rot = 0) {
  placed(ctx, x, y, 1, rot, (c) => {
    const at = (dx, dy) => F_SHAPE.map(([px, py]) => [px * h + dx, py * h + dy]);
    for (const d of [30, 22, 14, 7]) form(c, at((d * h) / 420, (-d * h) / 840), d > 25 ? '#8f6126' : '#a8742c');
    form(c, at(0, 0), '#f0bc48', sh(-0.4 * h, -1.1 * h, 0.2 * h, -0.3 * h, '#fff0b0', 0.9), sh(0.4 * h, 0.1 * h, -0.1 * h, -0.3 * h, '#a8641e', 0.5));
  });
}
const weekArt = () => art('129h week wall', 2700, 1300, (c) => {
  c.drawImage(air('week', 2700, 1300, [[900, 420, 900, 1.5, 0.66]], { stops: LILAC, low: 0.26, seed: 1472 }), 0, 0, 2700, 1300);
  form(c, rect(0, 900, 2700, 400), '#4b3a8c', sh(0, 890, 0, 1160, '#eab0a8', 0.65));
}, 0.75);
const dayArt = (letter, i) => art(`129h day ${letter}${i}`, 520, 620, (c) => { const tone = [SPRING.teal, SPRING.peach, SPRING.mint, SPRING.rose][i]; type(c, letter, 272, 534, { size: 640, align: 'center', color: '#3a2a6e', a: 0.4 }); type(c, letter, 260, 524, { size: 640, align: 'center', color: tone[1] }); c.globalCompositeOperation = 'source-atop'; form(c, rect(0, 0, 520, 620), null, sh(0, 60, 320, 420, tone[2], 0.85), sh(540, 640, 260, 360, tone[0], 0.5)); }, 1);
const carryF = (t, s) => {
  const take = s.w('just') - 0.1;
  const lift = s2(lin(take - 0.15, take + 0.3, t));
  const x = mix(WALL.f + 30, WALL.f - 30, lift) - 640 * lin(take + 0.12, s.b + 0.6, t) ** 1.15 * 1.35;
  return { lift, x, walk: lin(take + 0.12, take + 0.5, t) };
};
export const weekShot = filmed(track((s) => [[s.a - 0.6, 960, 570, 1.02], [s.w('week') + 0.2, 1000, 570, 0.95, (u) => u], [s.b + 0.6, 990, 580, 0.99]]), (ctx, t, s) => {
  ctx.drawImage(weekArt(), -290, -110, 2700, 1300);
  ['M', 'T', 'W', 'T'].forEach((letter, i) => { const start = s.a - 0.42 + 0.2 * i; const u = bk(lin(start, start + 0.3, t), 1.6); if (u > 0) { ctx.save(); ctx.translate(WALL.xs[i], WALL.y); ctx.scale(1, Math.max(0.01, u)); ctx.drawImage(dayArt(letter, i), -260, -524, 520, 620); ctx.restore(); } });
  const { lift, x, walk } = carryF(t, s);
  const h = 600;
  const f = bk(lin(s.a + 0.4, s.a + 0.65, t), 1.8);
  const fh = 440;
  const ph = x / (STRIDE * h);
  under(ctx, x, 955, 130, 0.4);
  const you = (more) => personS(ctx, x, 950, h, { t, ...WHO.you, flip: true, ph, amp: walk, l: 0.5, r: 1, ...more });
  if (weekShot.gone) return you({ arms: 'pull' });
  if (lift <= 0) { you({ arms: 'pull', nod: 0.2 }); if (f > 0) { ctx.save(); ctx.translate(WALL.f - 200, WALL.y); ctx.scale(1, f); letterF(ctx, 0, 0, fh); ctx.restore(); } return undefined; }
  you({ arms: 'down' });
  const spot = fAt(t, s);
  letterF(ctx, spot.x, spot.y, fh, spot.rot);
  personArm(ctx, x, 950, h, spot, lift);
  return undefined;
}, () => [960, 480, 1500, 0.34, '#3a2a6e']);
/** The F under your arm: its foot, and how it lies */
const fAt = (t, s) => { const { lift, x, walk } = carryF(t, s); return { x: mix(WALL.f - 200, x + 225, lift), y: mix(WALL.y, 655, lift) - 60 * Math.sin(Math.PI * lift) + 7 * Math.sin(x / 40) * walk, rot: -1.45 * lift }; };
/** Your near arm lies over it */
function personArm(ctx, x, y, h, spot, a) {
  const k = h / 1000;
  const [base, edge, dark] = WHO.you.look.coat;
  const points = [[x + 8 * k, y - 760 * k], [x + 60 * k, y - 600 * k], [x - 40 * k, y - 470 * k]];
  if (a < 0.5) return;
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  form(ctx, (c) => c.arc(points[2][0] - 14 * k, points[2][1] + 4 * k, 30 * k, 0, 7), WHO.you.look.skin[0]);
  for (const [w, colour] of [[96 * k, dark], [88 * k, base]]) { ctx.strokeStyle = colour; ctx.lineWidth = w; ctx.beginPath(); points.forEach((point) => ctx.lineTo(...point)); ctx.stroke(); }
  ctx.strokeStyle = rgba(edge, 0.5); ctx.lineWidth = 14 * k; ctx.beginPath(); points.forEach(([px, py]) => ctx.lineTo(px - 24 * k, py - 14 * k)); ctx.stroke();
  ctx.restore();
}
/** Outline of the F on the screen, ten corners, for the way into the bed */
export const fOutline = weekShot.on((t, s) => { const { x, y, rot } = fAt(t, s); const [cos, sin] = [Math.cos(rot), Math.sin(rot)]; return F_SHAPE.map(([px, py]) => [x + 440 * (px * cos - py * sin), y + 440 * (px * sin + py * cos)]); });
