// What people did with the time: a film crew looks for a great scene (3.55 to 3.57), and two hours in your pocket (3.58, 3.59).
import { art, bk, blob, circlePts, clamp, flatLook, form, H, halo, kf, lin, LOOK, mix, orb, osc, P, personF, personS, plate, q4, rgba, s2, scaled, sh, type, W } from '../../../../bausatz/index.mjs';
import { hand, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { chances, crowd, placed, stamp, TONE } from './signs.mjs';
import { cloud, line, rect, settle } from './s3b_parts.mjs';

// ── 3.55 to 3.57 · the great scene ──
const MEADOW = { y: 560 };
const LAMP = [452, 402];
const BED = { x: 1300, y: 742 };
const meadowArt = (lit) => art(`129d meadow ${lit}`, W + 160, H, (c) => {
  const night = [[0, '#121a58'], [0.45, '#2f3c8c'], [0.8, '#6d72b8'], [1, '#a796c4']];
  c.drawImage(plate(W + 160, 620, (x, y) => 0.2 + 0.78 * (y / 620) ** 1.4 - 0.12 * lin(0, 2000, x), night, { grain: 0.24, seed: 331 }), 0, 0);
  const hill = (points, base, top) => form(c, (q) => { blob(q, points.map(([x, y]) => [x, y]), { close: false }); q.lineTo(W + 200, H); q.lineTo(-40, H); q.closePath(); }, base, sh(0, Math.min(...points.map(([, y]) => y)) - 10, 0, Math.max(...points.map(([, y]) => y)) + 90, top, 0.8));
  hill([[-40, 520], [380, 470], [820, 530], [1300, 476], [1760, 520], [W + 200, 470]], '#3a4590', '#8186c8');
  for (let i = 0; i < 9; i++) { const x = 900 + i * 118; form(c, (q) => { for (const [dx, dy, r] of [[0, 0, 30], [26, 10, 24], [-24, 12, 22]]) { q.moveTo(x + dx + r, 486 + dy + 14 * Math.sin(i * 2)); q.arc(x + dx, 486 + dy + 14 * Math.sin(i * 2), r, 0, 7); } }, '#2b3478', sh(0, 440, 0, 500, '#6d72b8', 0.7)); }
  hill([[-40, 600], [500, 566], [1100, 590], [1600, 552], [W + 200, 584]], lit ? '#7f9a52' : '#2c4a72', lit ? '#e8e28e' : '#5a80a0');
  form(c, rect(-20, 800, W + 200, 300), null, sh(0, H + 40, 0, 780, lit ? '#3a6048' : '#122250', 0.9));
  const random = chances(33, 400);
  for (let i = 0; i < 200; i++) {
    const depth = random[i] ** 0.7;
    const [x, y] = [random[i + 200] * (W + 160), mix(610, 1070, depth)];
    const tall = mix(9, 46, depth);
    line(c, [[x, y], [x + tall * 0.22 * (random[(i * 3) % 400] - 0.3), y - tall]], lit ? (i % 3 ? '#a9bf5c' : '#5f8a4a') : i % 3 ? '#41689a' : '#1f3866', mix(2, 5, depth));
    if (i % 7 === 0) form(c, (q) => q.arc(x, y - tall, mix(3, 8, depth), 0, 7), lit ? P.cream : '#8f9ad4');
  }
}, 1);
/** Somebody on an air mattress, on the back, one leg over the other. Origin under the middle of the mattress, 1000 units long */
const lazyArt = (dim) => (c) => {
  c.translate(560, 420);
  const bed = ['#e0a044', '#ffe9a8', '#94562a'];
  form(c, (q) => q.ellipse(10, 4, 540, 30, 0, 0, 7), rgba('#10204a', 0.55));
  form(c, (q) => q.roundRect(-530, -104, 1060, 100, 48), bed[0], sh(0, -110, 0, -46, bed[1], 0.9), sh(0, 6, 0, -44, bed[2], 0.9));
  for (let i = 1; i < 10; i++) line(c, [[-530 + i * 106, -98], [-530 + i * 106, -12]], rgba(bed[2], 0.6), 6);
  form(c, (q) => q.roundRect(-520, -150, 210, 72, 34), bed[0], sh(0, -156, 0, -104, bed[1], 0.95), sh(0, -70, 0, -100, bed[2], 0.8));
  // legs: one stands bent, the other lies over it
  const [base, edge, dark] = ['#27336f', '#aebaf0', '#101642'];
  const leg = (points, wide) => { c.lineCap = 'round'; c.lineJoin = 'round'; for (const [w, col, off] of [[wide, dark, 0], [wide - 10, base, -4], [10, edge, -wide * 0.36]]) { c.strokeStyle = rgba(col, off < -8 ? 0.7 : 1); c.lineWidth = w; c.beginPath(); points.forEach(([x, y]) => c.lineTo(x, y + off)); c.stroke(); } };
  leg([[60, -138], [236, -300], [330, -120]], 78);
  leg([[70, -146], [244, -318], [448, -286]], 74);
  form(c, (q) => blob(q, [[430, -320, 1], [470, -322], [496, -388], [528, -392], [534, -330], [510, -252], [440, -250, 1]]), '#161c4c', sh(500, -400, 480, -300, edge, 0.7));
  form(c, (q) => q.roundRect(300, -140, 108, 46, 20), '#161c4c');
  // the coat
  form(c, (q) => blob(q, [[-330, -196], [-250, -236], [-80, -246], [90, -214], [130, -160], [120, -96, 1], [-340, -96, 1], [-352, -150]]), '#6a4f8e', sh(0, -256, 0, -160, '#ffe2b4', 0.85), sh(0, -80, 0, -160, '#33265e', 0.8));
  // head on the arms
  form(c, (q) => blob(q, [[-300, -150], [-350, -104, 1], [-470, -140], [-474, -176], [-380, -190]]), '#6a4f8e', sh(-420, -200, -400, -120, '#ffe2b4', 0.6), sh(0, -90, 0, -150, '#33265e', 0.7));
  form(c, (q) => q.ellipse(-398, -214, 62, 54, 0.1, 0, 7), '#c58a5f', sh(-380, -276, -390, -200, '#ffd9a8', 0.9), sh(-400, -150, -400, -200, '#6d4336', 0.8));
  form(c, (q) => blob(q, [[-406, -270], [-448, -262], [-474, -222], [-466, -178], [-428, -164], [-424, -206], [-398, -236]]), '#1b1230', sh(-440, -280, -440, -220, '#a07a8c', 0.6));
  if (dim) { c.globalCompositeOperation = 'source-atop'; c.fillStyle = rgba('#1c2a6c', 0.66); c.fillRect(-700, -600, 1500, 900); }
};
const lazy = (ctx, dim) => ctx.drawImage(art(`129d lazy ${dim}`, 1120, 480, lazyArt(dim), 1), BED.x - 560 * 0.52, BED.y - 420 * 0.52, 1120 * 0.52, 480 * 0.52);
/** The big light of the crew, from behind. Origin at its middle, it points to angle a */
const spotArt = (c) => {
  c.translate(210, 180);
  const [base, lit, dark] = ['#20286c', '#ffcf8c', '#090d34'];
  form(c, rect(-150, -86, 200, 172), base, sh(0, -96, 0, -30, lit, 0.55), sh(0, 100, 0, 10, dark, 0.9));
  for (let i = 0; i < 5; i++) form(c, rect(-136 + i * 30, -70, 12, 120), dark);
  form(c, [[50, -96], [104, -116], [104, 116], [50, 96]], base, sh(120, 0, 60, 0, lit, 0.9));
  for (const dir of [-1, 1]) form(c, [[104, dir * 116], [178, dir * 176], [186, dir * 164], [110, dir * 96]], dark, sh(190, 0, 110, 0, lit, 0.6));
  form(c, (q) => q.ellipse(106, 0, 15, 108, 0, 0, 7), P.g0);
  form(c, (q) => q.roundRect(-196, -14, 52, 28, 12), dark);
};
/** Where the light looks: over the hills, up into the sky, and then it has found somebody */
const lookAt = (t, s) => kf(t, [[s.a - 0.8, [800, 700]], [s.w('they’d') + 0.2, [640, 760], s2], [s.w('spent') + 0.4, [1020, 330], s2], [s.w('something') + 0.2, [1700, 330], s2], [s.w('film') - 0.5, [860, 330], s2], [s.w('film') + 0.35, [700, 760], s2], [s.w('they took') + 0.18, [BED.x, BED.y - 60], q4]]);
export function meadowShot(ctx, t, s) {
  const run = t - s.a;
  const off = lin(s.w('Okay') + 0.05, s.w('Okay') + 0.2, t);
  const on = 1 - off;
  const [tx, ty] = lookAt(t, s);
  const found = settle(s.w('they took') - 0.1, s.w('they took') + 0.4, t);
  const [rx, ry] = [mix(230, 380, found), mix(118, 176, found)];
  const breeze = [-60 - 5 * run, 0];
  ctx.drawImage(meadowArt(false), ...breeze);
  // the clouds he looks at: the second one is a snail, if you want
  ctx.drawImage(art('129d meadow clouds', 1100, 300, (c) => {
    cloud(c, [[120, 190, 58], [206, 150, 88], [320, 176, 74], [404, 204, 40]], '#5a62ae', '#b9b0dc', '#36408c');
    cloud(c, [[700, 200, 44], [770, 150, 84], [856, 186, 56], [938, 208, 36], [986, 178, 24], [1000, 148, 14]], '#646ab4', '#c6b8dc', '#3a448e');
  }, 1), 720 + 14 * run, 40);
  halo(ctx, 1560, 150, 300, '#cfd4ff', 0.24 + 0.2 * off);
  form(ctx, (q) => q.arc(1690, 128, 46, 0, 7), '#e9e4f4', sh(1650, 90, 1720, 150, '#ffffff', 0.9), sh(1750, 180, 1690, 130, '#a7a4d8', 0.7));
  lazy(ctx, true);
  // the beam, and what it hits
  if (on > 0) {
    const a = Math.atan2(ty - LAMP[1], tx - LAMP[0]);
    const flicker = on * (1 + osc(t, 0.03, 1, 6));
    const mouth = [LAMP[0] + 106 * Math.cos(a), LAMP[1] + 106 * Math.sin(a)];
    const pool = circlePts(tx, ty, 1, 60).map(([x, y]) => [tx + (x - tx) * rx, ty + (y - ty) * ry]);
    ctx.save();
    ctx.globalAlpha *= on;
    ctx.beginPath();
    pool.forEach(([x, y]) => ctx.lineTo(x, y));
    ctx.clip();
    ctx.drawImage(meadowArt(true), ...breeze);
    form(ctx, rect(0, 0, W, 566), null, orb(tx, ty, rx, '#f7dca4', 0.7));
    lazy(ctx, false);
    ctx.restore();
    halo(ctx, tx, ty, rx * 1.35, '#ffe2a0', 0.26 * flicker, { flat: ry / rx });
    const side = [-Math.sin(a), Math.cos(a)];
    const far = pool.reduce((best, p) => { const v = (p[0] - mouth[0]) * side[0] + (p[1] - mouth[1]) * side[1]; if (v < best[0][0]) best[0] = [v, p]; if (v > best[1][0]) best[1] = [v, p]; return best; }, [[1e9], [-1e9]]);
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    form(ctx, [[mouth[0] + side[0] * -104, mouth[1] + side[1] * -104], far[0][1], far[1][1], [mouth[0] + side[0] * 104, mouth[1] + side[1] * 104]], rgba('#c98f4a', 0.26 * flicker), sh(...mouth, mix(mouth[0], tx, 0.95), mix(mouth[1], ty, 0.95), '#ffd9a0', 0.36 * flicker));
    ctx.restore();
    halo(ctx, ...mouth, 230, P.amber, 0.8 * flicker);
  }
  // the crew, right in front of us and against the light
  const angle = Math.atan2(ty - LAMP[1], tx - LAMP[0]);
  const dark = flatLook('#0a0e38');
  line(ctx, [[LAMP[0], LAMP[1] + 60], [LAMP[0], 860]], '#0a0e38', 24);
  for (const dx of [-150, 130]) line(ctx, [[LAMP[0], 800], [LAMP[0] + dx, 1100]], '#0a0e38', 17);
  placed(ctx, ...LAMP, 1, angle, (c) => stamp(c, 'crew light', 420, 360, spotArt, -210, -180, 1, 1.5));
  personS(ctx, 268, 1120, 850, { t, look: { ...crowd(4).look }, hair: 'curl', arms: 'open', act: 0.72 + 0.25 * Math.sin(angle), l: 0, r: on, shade: 0.9, nod: 0.1 - 0.3 * Math.sin(angle) });
  const sag = 24 * Math.sin(t * 1.3) + 60 * found;
  line(ctx, [[-20, 470], [360, 250 + sag * 0.4], [760, 214 + sag]], '#0a0e38', 13);
  form(ctx, (q) => q.roundRect(716, 190 + sag, 150, 58, 29), '#0f1444', sh(870, 260 + sag, 780, 210 + sag, '#ffcf8c', 0.5 * on), sh(716, 180, 760, 260, '#4a56a4', 0.6));
  personF(ctx, 40, 1180, 900, { t: t + 2, look: dark, back: 1, hair: 'short', arms: 'none' });
}
/** Where the mattress lies in the picture, a golden slab */
export const mattress = rect(BED.x - 276, BED.y - 56, 552, 58);

// ── 3.58, 3.59 · two hours in your pocket ──
const POCKET = { x: 1300, y: 560, w: 430, h: 420 };
const PALM = { x: 560, y: 690, size: 640 };
const hourArt = (c) => {
  form(c, (q) => q.roundRect(8, 22, 184, 184, 16), '#7a4a22');
  form(c, (q) => q.roundRect(4, 4, 184, 184, 16), '#e5b04a', sh(-20, -20, 110, 120, P.g0, 0.9), sh(210, 210, 90, 100, '#a8662f', 0.75));
  type(c, '1', 96, 112, { size: 112, align: 'center', color: '#6a3f1c' });
  type(c, 'HOUR', 98, 156, { size: 34, font: 'sans', weight: 700, sp: 4, align: 'center', color: '#6a3f1c' });
};
const HOURS = [{ x: 498, y: 508, rot: -0.1 }, { x: 676, y: 474, rot: 0.12 }];
/** Your coat fills the picture. A window is on the left */
const coatArt = () => art('129d big coat', W + 80, H, (c) => {
  c.translate(40, 0);
  c.drawImage(plate(W + 80, H, (x, y) => 0.2 + 0.62 * Math.exp(-((Math.hypot((x - 260) * 0.8, y - 330) / 520) ** 1.9)), [[0, '#222a74'], [0.5, '#6470b8'], [1, '#d6c6cc']], { grain: 0.24, seed: 341 }), -40, 0);
  personF(c, 1190, 2330, 2700, { look: LOOK.yellow, arms: 'none', nod: -0.2, l: 1, r: 0.15, shade: 0.45 });
}, 1);
const pocketArt = (c) => { // units: 430 × 420, the mouth at the top
  const [base, lit, dark] = LOOK.yellow.coat;
  form(c, (q) => blob(q, [[6, 0, 1], [424, 0, 1], [428, 330], [380, 410], [214, 418], [50, 410], [2, 330]]), base, sh(-20, -10, 170, 170, lit, 0.7), sh(450, 440, 230, 230, dark, 0.8));
  c.strokeStyle = rgba(dark, 0.75);
  c.lineWidth = 5;
  c.setLineDash([16, 10]);
  c.beginPath();
  blob(c, [[24, 0, 1], [22, 322], [66, 392], [214, 398], [364, 392], [406, 322], [406, 0, 1]], { close: false });
  c.stroke();
  c.setLineDash([]);
};
const flapArt = (c) => {
  const [base, lit, dark] = LOOK.yellow.coat;
  form(c, (q) => blob(q, [[0, 0, 1], [452, 0, 1], [452, 74], [226, 142], [0, 74]]), base, sh(-20, -30, 130, 90, lit, 0.8), sh(470, 150, 270, 40, dark, 0.6));
  c.strokeStyle = rgba(dark, 0.75);
  c.lineWidth = 5;
  c.setLineDash([16, 10]);
  c.beginPath();
  blob(c, [[16, 8, 1], [18, 66], [226, 124], [434, 66], [436, 8, 1]], { close: false });
  c.stroke();
  c.setLineDash([]);
  form(c, (q) => q.arc(226, 92, 19, 0, 7), TONE.brass[0], orb(220, 85, 20, TONE.brass[1], 1));
};
/** Where hour i is: on your palm, in the air, gone */
const hourAt = (i, t, s) => {
  const { x, y, rot } = HOURS[i];
  const go = s.w('took') + 0.1 + i * 0.17;
  const u = lin(go, go + 0.62, t);
  const weigh = palmLift(t, s);
  const hop = 26 * Math.abs(Math.sin((t - s.a) * 3.1 + i * 0.7)) * (1 - lin(s.w('week') + 0.3, s.w('week') + 0.6, t)) * settle(s.a + 0.35, s.a + 0.6, t);
  return { x: mix(x, POCKET.x + (i ? 40 : -36), s2(u)), y: mix(y + weigh - hop, POCKET.y + 150, u ** 1.6) - 420 * Math.sin(Math.PI * Math.min(1, u * 1.02)) * (1 - 0.3 * u), rot: rot + (i ? 1 : -1) * 3 * u + 0.03 * Math.sin(t * 6 + i), u };
};
const palmLift = (t, s) => { const go = s.w('took') + 0.08; return osc(t, 9, 2, 2) + 46 * settle(go - 0.42, go - 0.08, t) - 116 * bk(lin(go - 0.08, go + 0.12, t), 1.2) + 70 * settle(go + 0.15, go + 0.6, t); };
/** Outline of the first hour, for the way in: the whole evening shrinks into it */
export const hourOutline = (t, s) => { const { x, y, rot } = hourAt(0, t, s); return [[-88, -88], [96, -88], [96, 96], [-88, 96]].map(([px, py]) => [x + px * Math.cos(rot) - py * Math.sin(rot), y + px * Math.sin(rot) + py * Math.cos(rot)]); };
export const pocketOutline = rect(POCKET.x - 196, POCKET.y + 8, 392, 330);
export function pocketShot(ctx, t, s) {
  const breath = 5 * Math.sin(t * 1.8);
  ctx.drawImage(coatArt(), -40 + osc(t, 6), breath);
  const go = s.w('took') + 0.1;
  const opened = bk(lin(go - 0.42, go - 0.1, t), 1) * (1 - bk(lin(go + 0.72, go + 0.98, t), 1.6)) + q4(lin(s.b - 0.62, s.b - 0.2, t));
  const bump = Math.max(0, Math.sin(Math.PI * lin(go + 0.6, go + 1, t))) * 12;
  const left = POCKET.x - POCKET.w / 2;
  ctx.save();
  ctx.translate(osc(t, 6), breath);
  form(ctx, rect(left + 6, POCKET.y - 12, POCKET.w - 12, 60), '#4a2a16', sh(0, POCKET.y - 16, 0, POCKET.y + 30, '#1b1230', 0.9));
  const hours = [1, 0].map((i) => [i, hourAt(i, t, s)]);
  const paint = ([i, { x, y, rot }]) => placed(ctx, x, y, 1, rot, (c) => stamp(c, 'one hour', 200, 214, hourArt, -92, -92, 1, 1.5));
  hours.filter(([, { u }]) => u > 0.55 && u < 1).forEach(paint); // on their way in they go down behind the cloth
  placed(ctx, left, POCKET.y + bump, 1, 0, (c) => {
    form(c, (q) => blob(q, [[14, 14, 1], [440, 14, 1], [446, 340], [400, 430], [222, 440], [60, 430], [18, 340]]), rgba('#7a4a16', 0.45));
    stamp(c, 'patch pocket', POCKET.w, POCKET.h, pocketArt, 0, 0, 1, 1.5);
  });
  placed(ctx, left - 11, POCKET.y - 16, 1, 0, (c) => { c.scale(1, mix(1, -0.72, clamp(opened, 0, 1.1))); stamp(c, 'pocket flap', 452, 150, flapArt, 0, 0, 1, 1.5); });
  // the palm, and what lies on it
  const y = PALM.y + palmLift(t, s) + 520 * q4(lin(s.w('wouldn’t') + 0.1, s.w('mention') + 0.4, t));
  const how = { look: LOOK.yellow, pose: mixPose(POSE.bowl, POSE.open, 0.25 * settle(go, go + 0.2, t)), yaw: 52, roll: 84, l: 1, r: 0.2, top: 0.6, shade: 0.7, t, elbow: [PALM.x - 900, y + 420] };
  if (y < PALM.y + 500) {
    hand(ctx, PALM.x, y, PALM.size, { ...how, only: 'behind' });
    hours.filter(([, { u }]) => u <= 0.55).forEach(paint);
    hand(ctx, PALM.x, y, PALM.size, { ...how, only: 'before' });
  }
  ctx.restore();
}
