// Rows 1.58 and 1.59. The car stands askew at the edge of the field, its horn sounds, and five hares get up to look.
// Then we follow the sound along the road into a spring morning: mailboxes in fours up to the horizon, and at every fourth one the flag comes up, golden.
import {
  art, blob, circlePts, form, halo, limb, lin, memo, mix, mixHex, plate, prng, rgba, s2, scaled, sh, type, H, W, xo, bk, c3o,
} from '../../../../bausatz/index.mjs';
import { GOLD, WHO } from './look.mjs';
import { driveTimes, drivingHome } from './s1b_car.mjs';
import { ALL, block, box, camera, contact, grow, inside, lamp, placed, still, way } from './s1b_kit.mjs';

// ── 1.58 ──
const CAR = { x: 1000, y: 752, turn: 0.055, k: 1.24 };
const REAR = { w: 436, h: 148, y: -374 }; // the rear window, in units of the car, from its wheels up
/** The middle of the rear window on the picture, before the field drifts */
const WINDOW = [CAR.x - REAR.y * CAR.k * Math.sin(CAR.turn), CAR.y + REAR.y * CAR.k * Math.cos(CAR.turn)];
export const hornTimes = (s) => ({ start: s.a, end: s.b, boy: s.w('a boy'), horn: s.w('on the way') - 0.1, way: s.w('way') });
const field = () => art('1b evening field', W + 200, H + 120, (c) => {
  c.translate(100, 60);
  c.drawImage(memo('1b evening field sky', () => plate(W + 200, 560, (x, y) => 0.08 + 0.74 * Math.exp(-((Math.hypot((x - 560) / 1.9, y - 470) / 300) ** 1.3)) + 0.2 * (y / 560), [[0, '#7c4f86'], [0.35, '#cf7480'], [0.65, '#ffab72'], [1, '#fff0bd']], { grain: 0.28, seed: 58 })), -100, -60);
  halo(c, 460, 400, 300, '#ffe09a', 0.6); form(c, circlePts(460, 402, 62, 60), '#fff8dc');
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
  form(c, (q) => blob(q, [[-246, -296], [-228, -390], [-184, -462], [0, -478], [184, -462], [228, -390], [246, -296]], { k: 0.42 }), base, sh(-260, -440, -90, -370, lit, 0.95), sh(250, -300, 90, -360, deep, 0.75));
  form(c, (q) => blob(q, [[-300, -78], [-310, -190], [-286, -276], [-210, -304], [210, -304], [286, -276], [310, -190], [300, -78], [260, -48], [-260, -48]], { k: 0.4 }), base, sh(-350, -260, -130, -180, lit, 0.95), sh(350, -120, 110, -200, deep, 0.85), sh(0, -30, 0, -120, deep, 0.6));
  form(c, limb([[-214, -288], [0, -296], [214, -288]], [3, 4, 3], 20), rgba(deep, 0.8)); form(c, limb([[-226, -116], [0, -110], [226, -116]], [3, 4, 3], 20), rgba(deep, 0.8));
  form(c, (q) => q.roundRect(-82, -196, 164, 60, 8), '#e9ddd6', sh(-90, -200, 20, -160, '#fff6e2', 0.8));
  form(c, (q) => q.roundRect(-286, -96, 572, 26, 12), '#b9b2c4', sh(-300, -100, -60, -80, '#ffe6c4', 0.8));
  for (const s of [-1, 1]) { form(c, (q) => q.roundRect(s * 254 - 38, -252, 76, 84, 18), '#5c2f45'); form(c, (q) => q.roundRect(s * 254 - 30, -244, 60, 34, 10), blink ? '#ff9a2c' : '#a8643c', blink ? sh(s * 254 - 30, -250, s * 254 + 10, -210, '#ffcb62', 0.9) : sh(0, 0, 1, 1, '#a8643c', 0)); }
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
/** What the rear window shows of her, 0, 0 = its middle: the low sun ahead, the wheel, her back. Her forehead sinks onto the horn, then her shoulders shake */
function herBack(ctx, t, when) {
  const { look } = WHO.penelope;
  const sink = s2(lin(when.start - 0.12, when.horn + 0.04, t));
  const sob = sink * 3.4 * Math.sin(t * 13) * (0.6 + 0.4 * Math.sin(t * 3.1));
  form(ctx, box(-300, -160, 600, 320), '#ff9f62', sh(-240, -40, 120, 20, '#ffe9ae', 0.95), sh(260, 60, 60, 0, '#a8506a', 0.8));
  form(ctx, circlePts(-196, -16, 30, 40), '#fffbe6');
  form(ctx, box(-300, 26, 600, 140), '#8a4a5a', sh(-240, 10, 60, 60, '#ffb468', 0.7));
  // dashboard, roof and pillars of the windscreen
  form(ctx, (c) => { c.moveTo(-300, 50); c.quadraticCurveTo(0, 34, 300, 50); c.lineTo(300, 160); c.lineTo(-300, 160); c.closePath(); }, '#2a1532', sh(-120, 30, -80, 70, '#ffb878', 0.6));
  form(ctx, [[-300, -160], [300, -160], [300, -52], [-300, -52]], '#2a1532');
  for (const s of [-1, 1]) form(ctx, [[s * 176, -60], [s * 196, -60], [s * 226, 60], [s * 200, 60]], '#2a1532');
  // the wheel, she holds it with both arms
  ctx.save(); ctx.lineWidth = 10; ctx.strokeStyle = '#1c0f26'; ctx.beginPath(); ctx.ellipse(-84, 40, 88, 66, 0, Math.PI, 0); ctx.stroke(); ctx.restore();
  const hy = mix(-32, 6, sink) + sob * 0.5;
  form(ctx, limb([[-84, hy + 20], [-84, hy + 60]], [15, 18], 8), look.skin[0], sh(-110, 0, -80, 0, '#ffd9a0', 0.9));
  form(ctx, (c) => c.ellipse(-84, hy, 31, 35, 0, 0, 6.29), mixHex(look.hair, '#5a3630', 0.35), sh(-122, hy - 26, -80, hy, '#ffc587', 0.95));
  form(ctx, circlePts(-84, hy - 42, 16, 26), mixHex(look.hair, '#5a3630', 0.35), sh(-104, hy - 54, -80, hy - 38, '#ffc587', 0.95));
  const rise = mix(44, 22, sink) + sob;
  form(ctx, (c) => blob(c, [[-198, 130, 1], [-196, rise + 40], [-164, rise + 8], [-112, rise - 4], [-84, rise + 6], [-56, rise - 4], [-6, rise + 8], [28, rise + 40], [30, 130, 1]]), look.coat[0], sh(-214, rise - 10, -120, rise + 40, look.coat[1], 0.95), sh(50, 110, -40, rise + 40, look.coat[2], 0.85));
  // the empty seat beside her
  for (const s of [-1, 1]) form(ctx, limb([[122 + s * 15, 16], [122 + s * 15, 60]], [3, 3], 4), '#a7a5bd');
  form(ctx, (c) => c.roundRect(76, -28, 92, 54, 18), '#6a3a52', sh(60, -40, 116, 0, '#ffb878', 0.85));
  form(ctx, (c) => c.roundRect(52, 46, 142, 120, 26), '#6a3a52', sh(40, 40, 110, 80, '#ffb878', 0.7));
}
const HARES = [[330, 880, 1.06, 0.1], [520, 776, 0.72, 0.0], [1420, 800, 0.8, 0.16], [1640, 716, 0.56, 0.06], [212, 700, 0.5, 0.22]];
export function atTheField(ctx, t, when, { pane = null, whole = 1 } = {}) {
  const u = lin(when.start, when.end, t);
  const loud = lin(when.horn, when.horn + 0.08, t) * (1 - lin(when.end + 0.4, when.end + 0.9, t));
  ctx.save(); ctx.translate(960, 560); ctx.scale(1.04 - 0.03 * u, 1.04 - 0.03 * u); ctx.translate(-960 + 14 * u, -560);
  ctx.drawImage(field(), -100, -60, W + 200, H + 120);
  // birds leave the field when it sounds
  const flight = lin(when.horn + 0.05, when.horn + 1.6, t);
  if (flight > 0) for (let i = 0; i < 9; i++) { const a = -0.4 - 0.23 * i; const d = 520 * c3o(flight) * (0.6 + 0.1 * ((i * 7) % 5)); const [x, y] = [1080 + d * Math.cos(a) * 1.3, 430 + d * Math.sin(a) * 0.62]; const flap = 9 * Math.sin(t * 24 + i * 1.7); form(ctx, limb([[x - 17, y - flap], [x, y], [x + 17, y - flap]], [1.4, 3.6, 1.4], 12), '#4c2a4c'); }
  const { x, y, turn, k } = CAR;
  // its shadow comes towards us and to the right, the sun stands low on the left
  form(ctx, (c) => blob(c, [[x - 372, y + 8, 1], [x + 384, y - 10, 1], [x + 720, y + 190], [x + 640, y + 380, 1], [x + 30, y + 390, 1]]), 'rgba(56,26,62,0.62)');
  const shake = 1.6 * Math.sin(t * 70) * loud;
  ctx.save(); ctx.translate(x + shake, y); ctx.rotate(turn); ctx.scale(k, k);
  const on = s2(lin(-0.75, 0.55, Math.sin((t - when.start) * 2 * Math.PI * 1.7))); // a bulb needs a moment to glow and to go out
  ctx.drawImage(rear(0), -380, -500, 760, 520);
  if (on > 0) { ctx.save(); ctx.globalAlpha *= on; ctx.drawImage(rear(1), -380, -500, 760, 520); ctx.restore(); }
  // through the rear window: her back over the wheel
  const { w, h, y: mid } = REAR;
  const shape = (c) => blob(c, [[-w * 0.4, mid - h / 2], [w * 0.4, mid - h / 2], [w / 2, mid + h / 2, 1], [-w / 2, mid + h / 2, 1]], { k: 0.2 });
  inside(ctx, shape, (c) => { c.save(); c.translate(0, mid); if (pane) pane(c); else herBack(c, t, when); c.restore(); });
  form(ctx, [[-w * 0.3, mid - h / 2], [-w * 0.17, mid - h / 2], [-w * 0.29, mid + h / 2], [-w * 0.42, mid + h / 2]], `rgba(255,240,210,${(0.13 * whole).toFixed(3)})`);
  if (on > 0) for (const s of [-1, 1]) { halo(ctx, s * 254, -226, 130, '#ff8a24', 0.75 * on); halo(ctx, s * 254, -226, 50, '#ffb648', 0.6 * on); }
  ctx.restore();
  // the horn: arcs of dust and light that run over the field
  if (loud > 0) for (let i = 0; i < 5; i++) { const q = ((t - when.horn) * 1.25 + i / 5) % 1; if ((t - when.horn) * 1.25 < 1 - (i + 1) / 5 + 0.2 && q > (t - when.horn) * 1.25) continue; ctx.save(); ctx.globalAlpha *= 0.55 * loud * (1 - q) * Math.min(1, q * 8); ctx.lineWidth = 9 * (1 - q) + 2; ctx.strokeStyle = '#fff2c8'; ctx.beginPath(); ctx.ellipse(x, y - 190, 330 + 760 * q, 210 + 420 * q, 0, -0.42, 0.42); ctx.stroke(); ctx.beginPath(); ctx.ellipse(x, y - 190, 330 + 760 * q, 210 + 420 * q, 0, Math.PI - 0.42, Math.PI + 0.42); ctx.stroke(); ctx.restore(); }
  for (const [i, [hx, hy, s, late]] of HARES.entries()) hare(ctx, hx, hy, s, lin(when.horn + 0.1 + late, when.horn + 0.36 + late, t), t, i);
  // stalks close to the lens
  for (let i = 0; i < 26; i++) { const bx = -40 + i * 82 + 26 * Math.sin(i * 2.3); const tall = 190 + 90 * Math.sin(i * 1.7) ** 2; const sway = 12 * Math.sin(t * 1.3 + i * 0.7) + 10 * loud * Math.sin(t * 30 + i); if (i % 4 === 1) continue; form(ctx, limb([[bx, H + 60], [bx + sway * 0.4, H - tall * 0.5], [bx + 20 + sway, H - tall]], [5, 4, 2], 10), i % 3 ? '#8a5540' : '#5d3450'); form(ctx, limb([[bx + 16 + sway * 0.9, H - tall + 34], [bx + 24 + sway, H - tall - 6], [bx + 34 + sway * 1.1, H - tall - 52]], [4, 11, 3], 14), i % 3 ? '#d99a56' : '#8a5540', sh(bx, 0, bx + 30, 0, '#ffdf94', 0.6)); }
  ctx.restore();
  lamp(ctx, 700, 430, { a: 0.72 * whole, tone: '#4a2a62', near: 330, far: 1250 });
}
/** 1.57 ⇒ 1.58: without a cut we glide out backwards through the rear window */
export const outOfTheBack = way(0.6, 1.15, (ctx, u, { t, s, next }) => {
  const when = hornTimes(next);
  // the middle of the window on the finished picture: the field itself is a little larger and drifts
  const run = lin(when.start, when.end, t);
  const wide = 1.04 - 0.03 * run;
  const spot = [960 + wide * (WINDOW[0] - 960 + 14 * run), 560 + wide * (WINDOW[1] - 560)];
  // first only the frame of the window comes in from outside, the inside stays as it is; then both get smaller together
  const full = W / 500 / wide / CAR.k; // so large the inside fills the picture
  const size = grow(9.4, 1, 1 - (1 - u) ** 2.4); // starts at once, nobody sees it: the frame is still outside
  const share = (1 + (full / size) ** 6) ** (-1 / 6); // 1 = as wide as the picture
  const w = 500 * share * (full / size);
  const v = s2(lin(0, 1, (1 - share) / (1 - 1 / full)));
  const live = still(1, (c) => drivingHome(c, t, driveTimes(s)));
  const flash = lin(0.36, 0.72, u); // the low sun runs over the glass. Behind it the window gets the simple drawing of her, it is small now
  const edge = mix(-400, 400, flash);
  const at = [mix(W / 2, spot[0], v), mix(H / 2, spot[1], v)];
  placed(ctx, (c) => atTheField(c, t, when, { whole: v, pane: (q) => {
    form(q, box(-300, -200, 600, 400), '#2c1838');
    q.drawImage(live, -w / 2, -w * 0.28125, w, w * 0.5625);
    if (flash <= 0) return;
    inside(q, [[-400, -200], [edge + 40, -200], [edge - 40, 200], [-400, 200]], (r) => herBack(r, t, when));
    if (flash >= 1) return;
    const glare = q.createLinearGradient(edge - 130, -20, edge + 130, 20);
    for (const [stop, a] of [[0, 0], [0.3, 0.75], [0.42, 1], [0.58, 1], [0.7, 0.75], [1, 0]]) glare.addColorStop(stop, `rgba(255,232,184,${a})`);
    q.fillStyle = glare;
    q.fillRect(-400, -200, 800, 400);
  } }), size, spot, at, -CAR.turn * (1 - v));
});

// ── 1.59 ──
const VIEW = { eye: [-0.9, 3.0, 5.9], at: [0.95, 1.5, -5.5], f: 1300, cy: 520 };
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
  c.drawImage(memo('1b spring sky', () => plate(W + 200, 620, (x, y) => 0.03 + 0.62 * (y / 560) ** 2.2 + 0.42 * Math.exp(-((Math.hypot((x - 230) / 1.7, y - 520) / 230) ** 1.4)), [[0, '#24407e'], [0.35, '#4f77b4'], [0.68, '#c9a5b4'], [0.86, '#ffc896'], [1, '#ffeab8']], { grain: 0.24, seed: 59 })), -100, hy - 560);
  // the sun has just come up on the left, everything has a dark side
  halo(c, 130, hy - 40, 300, '#ffdf9a', 0.7); form(c, circlePts(130, hy - 40, 50, 60), '#fffbe4');
  for (const [x, y, s] of [[1240, hy - 250, 1], [1650, hy - 330, 0.7], [760, hy - 190, 0.6]]) form(c, (q) => blob(q, [[x - 190 * s, y + 26 * s], [x - 120 * s, y - 30 * s], [x - 30 * s, y - 62 * s], [x + 80 * s, y - 40 * s], [x + 190 * s, y + 24 * s], [x, y + 40 * s]]), '#8c93c4', sh(x - 220 * s, y + 40 * s, x + 20 * s, y - 20 * s, '#ffd2ac', 0.95));
  form(c, (q) => blob(q, [[-100, hy + 40, 1], [-100, hy - 30, 1], [300, hy - 54], [760, hy - 14], [1240, hy - 60], [1700, hy - 26], [W + 100, hy - 50, 1], [W + 100, hy + 40, 1]]), '#4d7590', sh(0, hy - 60, 700, hy + 20, '#ffd9a0', 0.8));
  form(c, box(-100, hy, W + 200, H), '#47804f', sh(-100, hy, 860, 860, '#f2d873', 0.75), sh(W + 100, H + 40, 900, 700, '#173a4c', 0.85));
  cam.face(c, [[-4.4, 0, -400], [-0.55, 0, -400], [-0.55, 0, 4.9], [-4.4, 0, 4.9]], '#6d6b96', cam.sh([-4.4, 0, -4], [-0.6, 0, -2], '#ffd6a8', 0.75));
  cam.face(c, [[-0.55, 0.004, -400], [-0.2, 0.004, -400], [-0.2, 0.004, 4.9], [-0.55, 0.004, 4.9]], '#b49a78');
  for (let i = 0; i < 26; i++) cam.face(c, [[-2.6, 0.005, 3 - i * 3.4], [-2.45, 0.005, 3 - i * 3.4], [-2.45, 0.005, 1.6 - i * 3.4], [-2.6, 0.005, 1.6 - i * 3.4]], '#ffeed2');
  const random = prng(159);
  for (let i = 0; i < 420; i++) { const Z = 4 - 34 * random() ** 1.6; const X = random() > 0.22 ? -0.1 + 12 * random() : -4.7 - 7 * random(); const [x, y, k] = cam.put([X, 0, Z]); const h = (0.09 + 0.12 * random()) * k; form(c, limb([[x, y], [x + h * 0.2, y - h]], [0.012 * k, 0.003 * k], 4), random() > 0.5 ? '#c4dc6c' : '#4f8a4c'); if (i % 5 === 0) form(c, circlePts(x + h * 0.2, y - h, 0.026 * k, 12), ['#ffffff', '#f6b8d0', '#c9b4f0'][i % 3]); }
}, 1);
function mailbox(ctx, cam, X, Z, i, flag, gold, t) {
  const [base, lit, deep] = PAINT[i % PAINT.length];
  const far = -Z;
  const f = (p, colour, ...steps) => cam.face(ctx, p, colour, ...steps);
  const near = far < 14;
  // shadow on the grass to the right
  f([[X + 0.02, 0.006, Z], [X + 1.25, 0.006, Z - 0.25], [X + 1.25, 0.006, Z - 0.85], [X + 0.95, 0.006, Z - 0.8], [X, 0.006, Z - 0.05]], 'rgba(18,44,62,0.55)');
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
    // a pole with a cloth at its upper end. It stands edge on for us, so the cloth is turned a little out of the side of the box and waves
    const out = (p, o, up = 0) => [p[0] + o, p[1] + up, p[2]];
    const [p0, p1] = [at(0, 0), at(1.0, 0)];
    f([p0, out(p0, 0.045), out(p1, 0.045), p1], mixHex('#6f7590', GOLD.dark, col));
    const [q0, q1] = [at(FLAG.low, 0), at(FLAG.high, 0)];
    const wave = (share) => 0.035 * share * Math.sin(t * 5 - share * 4 + X * 2 + Z);
    const rims = [0, 0.25, 0.5, 0.75, 1];
    f([...rims.map((r) => out(q1, 0.045 + r * FLAG.wide, wave(r))), ...rims.toReversed().map((r) => out(q0, 0.045 + r * FLAG.wide, wave(r)))], mixHex('#a9adc4', GOLD.base, col), cam.sh([q1[0], q1[1], q1[2]], [q0[0] + FLAG.wide, q0[1], q0[2]], mixHex('#ffffff', GOLD.core, col), 0.8), cam.sh([q0[0] + FLAG.wide + 0.1, q0[1], q0[2]], [q0[0] + 0.2, q0[1] + 0.1, q0[2]], mixHex('#5c6488', GOLD.deep, col), 0.6));
    const [bx, by, bk2] = cam.put(out(p1, 0.022));
    form(ctx, circlePts(bx, by, 0.05 * bk2, 14), mixHex('#a9adc4', GOLD.light, col));
    if (flag > 0.4) { const [hx, hy, k] = cam.put([fx + 0.26, 1.2 + (FLAG.low + FLAG.high) / 2, fz]); halo(ctx, hx, hy, 0.75 * k, GOLD.base, 0.45 * lin(0.4, 1, flag)); }
  }
}
/** The cloth of a flag: from … to along its pole, how wide. In metres */
const FLAG = { low: 0.62, high: 0.96, wide: 0.52 };
export const springTimes = (s) => { const from = s.w('found something') - 0.1; const to = s.w('one man') + 0.25; return { start: s.a, end: s.b, from, to, about: s.w('one man') - 0.12, men: s.w('one man') + 0.3 }; }; // the small line comes with the word "man"
/** Where the golden flag of the first row is on the screen: four corners */
const seen = (t, when) => { const u = lin(when.start, when.end, t); return camera({ ...VIEW, eye: [mix(VIEW.eye[0], -0.35, u), VIEW.eye[1] - 0.1 * u, VIEW.eye[2] - 2.3 * u] }); }; // we go on along the road, after the flags
export const flagAt = (t, when) => { const cam = seen(t, when); const X = COL[chosen(0)] + 0.355; const [top, low] = [1.2 + FLAG.high, 1.2 + FLAG.low]; return [cam.put([X, top, -0.1]), cam.put([X + FLAG.wide, top, -0.1]), cam.put([X + FLAG.wide, low, -0.1]), cam.put([X, low, -0.1])].map(([x, y]) => [x, y]); };
export function springRoad(ctx, t, when) {
  const cam = seen(t, when);
  const rest = camera(VIEW);
  const [a, b] = [cam.put([0, 0, -9]), rest.put([0, 0, -9])];
  const k = a[2] / b[2];
  ctx.save(); ctx.translate(a[0], a[1]); ctx.scale(k, k); ctx.translate(-b[0], -b[1]); ctx.drawImage(morning(), -100, -70, W + 200, H + 140); ctx.restore();
  // shadows of clouds go over the land
  for (let i = 0; i < 2; i++) { const x = (((t * 60 + i * 1300) % 2700) + 2700) % 2700 - 400; form(ctx, (c) => c.ellipse(x, 560 + 60 * i, 330, 34, 0, 0, 6.29), 'rgba(16,44,66,0.2)'); }
  for (let row = ROWS - 1; row >= 0; row--) {
    const at = mix(when.from, when.to, (row / (ROWS - 1)) ** 0.72);
    for (let i = 3; i >= 0; i--) { const pick = chosen(row) === i; mailbox(ctx, cam, COL[i], -row * DEEP, row * 3 + i * 2 + (row % 2), pick ? lin(at, at + 0.24, t) : 0, pick, t); }
  }
  // butterflies
  for (let i = 0; i < 3; i++) { const [x, y] = [360 + 420 * i + 90 * Math.sin(t * 0.9 + i * 2), 640 + 60 * Math.sin(t * 1.7 + i * 3)]; const flap = Math.abs(Math.sin(t * 11 + i)); for (const s of [-1, 1]) form(ctx, (c) => blob(c, [[x, y, 1], [x + s * 20 * flap, y - 18], [x + s * 26 * flap, y - 2], [x + s * 14 * flap, y + 10]]), ['#ffffff', '#f6b8d0', '#d8c8ff'][i]); }
  const n = xo(lin(when.about, when.about + 0.5, t));
  if (n > 0) { ctx.save(); ctx.globalAlpha *= Math.min(1, n * 1.5); type(ctx, 'ABOUT 1 IN 4', 330, 176 + 26 * (1 - n), { size: 168, color: '#fff1cf' }); ctx.restore(); }
  const m = s2(lin(when.men, when.men + 0.25, t));
  if (m > 0) { ctx.save(); ctx.globalAlpha *= m; type(ctx, '175 MEN TESTED', 338, 236, { size: 44, font: 'sans', weight: 700, color: '#ffe3b4', sp: 1 }); ctx.restore(); }
  lamp(ctx, 560, 430, { a: 0.8, tone: '#20346a', near: 340, far: 1360 });
}
/** The hare close to the lens, stretched out in its leap to the right: 0, 0 = the middle of its body, which is 1000 units long */
const leaping = () => art('1b hare leaping', 2100, 1000, (c) => {
  c.translate(1050, 560);
  const [fur, lit, deep] = ['#7a5046', '#ffc98a', '#2c1732'];
  const leg = (points, radii, tone = 0) => form(c, limb(points, radii, 40), mixHex(fur, deep, tone), sh(points[0][0], points[0][1] - 90, points[0][0], points[0][1] + 20, lit, 0.35), sh(points[2][0], points[2][1] + 60, points[1][0], points[1][1] - 20, deep, 0.7));
  leg([[-330, 60], [-600, 110], [-820, 250], [-930, 300]], [120, 74, 40, 26], 0.45); leg([[360, 40], [560, 170], [760, 210], [840, 200]], [80, 46, 30, 22], 0.45);
  const ear = (dx, dy, tone) => form(c, (q) => blob(q, [[520 + dx, -270 + dy, 1], [400 + dx, -400 + dy], [160 + dx, -480 + dy], [60 + dx, -470 + dy, 1], [180 + dx, -390 + dy], [430 + dx, -250 + dy]]), mixHex(fur, deep, tone), sh(220 + dx, -520 + dy, 260 + dx, -390 + dy, lit, 0.9));
  ear(50, 26, 0.45);
  form(c, circlePts(-500, -120, 74, 50), '#fff0dc', sh(-520, -200, -500, -100, '#ffffff', 0.8), sh(-480, -20, -500, -120, '#b08aa0', 0.6));
  form(c, (q) => blob(q, [[-500, -40], [-470, -220], [-300, -312], [-20, -300], [250, -290], [430, -240], [520, -90], [440, 90], [220, 180], [-80, 200], [-380, 170]], { k: 0.45 }), fur, sh(0, -400, 0, -120, lit, 0.85), sh(0, 260, 0, -20, deep, 0.95));
  form(c, (q) => blob(q, [[420, -180], [470, -310], [590, -350], [700, -290], [790, -200], [770, -140], [640, -96], [500, -80]], { k: 0.42 }), fur, sh(620, -400, 600, -240, lit, 0.95), sh(640, -60, 620, -170, deep, 0.7));
  form(c, circlePts(640, -248, 24, 30), '#1c0f1e'); form(c, circlePts(648, -257, 7, 14), '#fff4dc'); form(c, circlePts(786, -188, 15, 20), '#2c1732');
  for (const y of [-176, -160, -146]) form(c, limb([[720, y], [640, y + 14], [560, y + 40]], [2.4, 2, 1], 14), 'rgba(255,230,196,0.7)');
  ear(0, 0, 0);
  leg([[-300, 40], [-560, 190], [-800, 330], [-960, 330]], [150, 80, 42, 28]); leg([[330, 60], [540, 210], [800, 290], [900, 262]], [90, 50, 32, 24]);
  // the coat: short hairs along the body
  const random = prng(1589);
  for (let i = 0; i < 900; i++) { const a = random() * 6.283; const r = Math.sqrt(random()); const [x, y] = [-10 + 440 * r * Math.cos(a), -60 + 205 * r * Math.sin(a)]; const long = 14 + 22 * random(); form(c, limb([[x, y], [x - long * 0.6, y + 2], [x - long, y + 6]], [1.3, 1.1, 0.4], 5), random() > lin(-260, 140, y) ? 'rgba(255,206,150,0.26)' : 'rgba(44,20,44,0.26)'); }
}, 1.6);
/** 1.58 ⇒ 1.59: one of the hares leaps past the lens, away after the sound. Behind it is another road, on a morning in spring */
export const afterTheHorn = way(0.3, 1.25, (ctx, u, { t, s, next }) => {
  const p = 2 * u - 1;
  const far = Math.sign(p) * Math.abs(p) ** 1.03; // out of the corn, over the lens, down again
  if (u < 0.5) placed(ctx, (c) => atTheField(c, t, hornTimes(s)), 1 + 0.16 * s2(lin(0, 0.5, u)), [700, 620], [700 - 70 * s2(lin(0, 0.5, u)), 620]);
  else placed(ctx, (c) => springRoad(c, t, springTimes(next)), 1 + 0.16 * (1 - s2(lin(0.5, 1, u))), [1100, 560], [1100 + 70 * (1 - s2(lin(0.5, 1, u))), 560]);
  const [z, x, y] = [2.95, 1090 + 5000 * far, 780 + 1150 * p ** 2]; // just large enough to hide everything for three frames
  ctx.save(); ctx.translate(x, y); ctx.rotate(0.3 * p); ctx.scale(z, z); ctx.drawImage(leaping(), -1050, -560, 2100, 1000); ctx.restore();
});
