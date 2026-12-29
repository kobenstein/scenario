// The valley at the end of the road: the last sign, the muscle as a rope across the land, the suitcase on its end (5.24, 5.25), the body of ropes (5.26) and the long wait (5.28).
import { art, clamp, form, H, halo, memo, mix, mixHex, P, plate, prng, soft, spline, W } from '../../../../bausatz/index.mjs';
import { faded, ground, lamplight, lineOf, near, smooth, suitcase } from './e_kit.mjs';
import { cart, onRoad, perspective, road, stopSign, tree } from './road.mjs';
import { rope, ropeBody, shineAlong } from './rope.mjs';
import { body, fade, rim, you } from './signs.mjs';

const EVENING = [[0, '#54408c'], [0.3, '#9a669c'], [0.55, '#e39a86'], [0.8, '#fbc98c'], [1, '#fff0c4']];
export const SUN = [1270, 566];
/** Evening sky with the sun low over the valley. x = how far the camera has gone */
function eveningOver(c, x = 0, key = 'evening', [sx, sy] = SUN) {
  c.save();
  c.translate(-x * 0.12, 0);
  const sky = memo(`e sky ${key}`, () => plate(W + 640, H + 240, (px, py) => 0.12 + 0.88 * near(px - 120, py - 120, sx, sy, 900, 0.72, 1.35), EVENING, { grain: 0.32, seed: 4, step: 8 }));
  c.drawImage(sky, -120, -120);
  halo(c, sx, sy, 330, '#fff0b8', 0.8, { grain: 0.35 });
  form(c, (q) => q.arc(sx, sy, 74, 0, 7), '#fff6d8', fade(sx, sy + 80, sx, sy - 10, '#ffcf7c', 0.7));
  c.restore();
}
const farRange = () => art('e far range', 2700, 420, (c) => {
  form(c, smooth([[0, 420, 1], [0, 250], [220, 150], [430, 220], [700, 80], [960, 210], [1230, 140], [1520, 240], [1830, 90], [2120, 200], [2400, 60], [2700, 180, 1], [2700, 420, 1]]), '#a878a4', fade(1400, 60, 300, 400, '#f7bd94', 0.6), fade(0, 420, 0, 200, '#f3b596', 0.7));
  form(c, smooth([[0, 420, 1], [0, 330], [300, 250], [620, 330], [980, 240], [1340, 330], [1700, 270], [2050, 330], [2380, 230], [2700, 310, 1], [2700, 420, 1]]), '#7c5a96', fade(1500, 200, 500, 420, '#eda184', 0.65));
});
// ── 5.24, 5.25 ──
const ROPELINE = [[-200, 372], [180, 500], [640, 610], [1100, 640], [1560, 540], [1960, 300], [2230, 158]];
const WHEEL = [2230, 158];
const HANG = 2322; // where the rope comes down
const STAIR = { x: 1650, y: 1004, w: 132, h: 62 }; // foot of the stairs, one step
const stepY = (x) => STAIR.y - Math.max(0, Math.floor((x - STAIR.x) / STAIR.w)) * STAIR.h;
const valleyRoad = memo('e valley road', () => perspective({ x: 930, y: 1130, half: 330 }, { x: 520, y: 742, half: 44 }, [[0.6, 150]]));
const meadow = () => art('e meadow', 3900, 640, (c) => {
  c.translate(200, -560);
  form(c, smooth([[-200, 1200, 1], [-200, 700], [300, 716], [800, 760], [1300, 742], [1800, 700], [3700, 640, 1], [3700, 1200, 1]]), '#6a4a86', fade(1300, 640, 700, 1080, '#ffc286', 0.85), fade(0, 1160, 0, 860, '#2f2460', 0.75));
  const random = prng(91);
  for (let i = 0; i < 260; i++) {
    const [x, y] = [-180 + random() * 1750, 790 + 290 * random() ** 0.7];
    const high = (y - 700) * 0.09;
    lineOf(c, [[x, y], [x + high * 0.4 * (random() - 0.3), y - high]], [[1.4 + high * 0.05, random() < 0.45 ? '#ffd49a' : '#46336f', 0.7]]);
  }
});
/** The stairs beside the valley and the beam with the wheel over which the rope comes down */
const stairs = () => art('e stairs', 2140, 1000, (c) => {
  c.translate(-1560, -130);
  const steps = Array.from({ length: 13 }, (_, i) => [[STAIR.x + i * STAIR.w, STAIR.y - i * STAIR.h, 1], [STAIR.x + (i + 1) * STAIR.w, STAIR.y - i * STAIR.h, 1]]).flat();
  form(c, [[1590, 1130], [1590, STAIR.y + 40], ...steps, [3700, STAIR.y - 12 * STAIR.h], [3700, 1130]], '#5a437e', fade(1600, 700, 2700, 1000, '#f0a583', 0.75), fade(3500, 1130, 2200, 760, '#2c2359', 0.8));
  for (let i = 0; i < 13; i++) {
    const [x, y] = [STAIR.x + i * STAIR.w, STAIR.y - i * STAIR.h];
    form(c, [[x, y], [x + STAIR.w + 8, y], [x + STAIR.w + 8, y + 13], [x, y + 13]], '#ffd9a4', fade(x + STAIR.w, y, x, y, '#d98f7c', 0.6));
    form(c, [[x, y + 13], [x + 20, y + 13], [x + 20, y + STAIR.h], [x, y + STAIR.h]], '#f3b48c', fade(x + 22, y, x - 6, y, '#8a5a86', 0.7));
  }
}, 1);
function wheelAndBeam(c, turn) {
  const [x, y] = WHEEL;
  const beam = [[x - 14, y - 14], [3700, y - 110], [3700, y - 70], [x - 10, y + 20]];
  body(c, beam, '#4a3468', fade(x, y - 60, x + 300, y + 60, '#ffc890', 0.7));
  body(c, [[2700, y - 40], [2734, y - 40], [2742, 700], [2692, 700]], '#4a3468', fade(2690, 0, 2734, 0, '#ffc890', 0.7));
  c.save();
  c.translate(x, y);
  body(c, (q) => q.arc(0, 0, 88, 0, 7), '#8a4f3a', fade(-90, -70, 40, 50, '#ffd490', 0.8), rim((q) => q.arc(0, 0, 88, 0, 7), '#3c2350', 14, 0.7, { fall: 1 }));
  c.rotate(turn);
  for (let i = 0; i < 5; i++) { c.rotate((2 * Math.PI) / 5); form(c, [[-7, 18], [7, 18], [6, 74], [-6, 74]], '#5a3048'); }
  form(c, (q) => q.arc(0, 0, 20, 0, 7), P.g2, fade(16, 16, -6, -6, '#7a3b2c', 0.8));
  c.restore();
}
/**
 * The valley. pan = px the camera has gone to the right · near01 = how far the sign in front of the lens has passed · lit 0..1 the last sign lights up, name 0..1 its plate is there · shine = place of a light on the rope or null
 * broken(i) as in rope() · lift = px the suitcase hangs above its step · away = without the rope (it is on its way into the next picture)
 */
export function valley(ctx, t, { pan = 0, near01 = 1, lit = 1, name = 1, shine = null, broken, lift, strain = 0, away = 0 }) {
  eveningOver(ctx, pan);
  ctx.drawImage(farRange(), -160 - pan * 0.3, 300);
  ctx.save();
  ctx.translate(-pan, 0);
  ctx.drawImage(meadow(), -200, 560);
  const lost = 70 * Array.from({ length: 22 }, (_, i) => broken(i)).reduce((sum, one) => sum + one, 0) / 22;
  const line = ROPELINE.map(([x, y], i) => [x, y + lost * Math.sin((Math.PI * i) / (ROPELINE.length - 1)) + 4 * Math.sin(t * 0.9 + i)]);
  road(ctx, valleyRoad, { tone: '#7a5c96', shade: '#3c2c6c', lit: '#ffcb92', side: 1, go: 0 });
  ctx.drawImage(stairs(), 1560, 130);
  if (away < 1) {
    const gold = (i) => 0.95 * (1 - broken(i));
    rope(ctx, line, 152, { strands: 22, turns: 9, gold, broken, taut: 1 - 0.7 * (lost / 70), count: 260, t });
    if (shine !== null) shineAlong(ctx, line, shine - 0.1, shine + 0.1, 130, P.g1, 1);
  }
  // the rope over the wheel and down to the handle
  const foot = stepY(HANG) - lift;
  const top = foot - 214 * 1.34;
  wheelAndBeam(ctx, lift / 88);
  rope(ctx, [[2110, 206], [2168, 96], [2236, 56], [2300, 92], [HANG, 186], [HANG + strain * 3 * Math.sin(t * 38), (186 + top) / 2], [HANG, top - 4]], 46, { strands: 9, turns: 7, gold: 0.75 - 0.6 * (lost / 70), count: 130, taut: 0.9 });
  suitcase(ctx, HANG, foot, 214, { rot: 0.05 * Math.sin(t * 2.4) * clamp(lift / 20) + strain * 0.012 * Math.sin(t * 38), lit: 0.75, side: -1 });
  you(ctx, 2160, stepY(2160), 420, { t, age: 60, yaw: 1, stoop: 0.18 + 0.12 * strain, nod: 0.1, arms: { l: [250, 40, 520 + lift * 0.5], r: [262, -30, 540 + lift * 0.5] }, l: 0.9, r: 0.1, top: 0.6, shade: 0.7 });
  ctx.translate(pan, 0);
  lamplight(ctx, 'valley', SUN[0], SUN[1] - 20, 1080, { flat: 0.82, floor: 0.06 });
  ctx.translate(-pan, 0);
  // the last sign
  stopSign(ctx, 400, 936, 778, 3, { lit: mix(0.2, 1, lit), name, side: 1, glow: 0, t, rot: 0.004 * Math.sin(t * 1.1) });
  ctx.restore();
  // the stop before it goes past, right in front of the lens
  if (near01 < 1) stopSign(ctx, mix(1720, 2500, near01), mix(1240, 1330, near01), mix(1180, 1420, near01), 2, { lit: 0.15, side: -1, name: 0, back: 0.0 });
}

// ── 5.26 ──
export const GIANT = { x: 1150, y: 988, h: 884 }; // its head stays in the picture, also when the camera comes closer
const cloud = (key, seed, tone) => soft(`e cloud ${key}`, 900, 260, (c) => {
  const random = prng(seed);
  for (let i = 0; i < 12; i++) form(c, (q) => q.ellipse(150 + random() * 600, 120 + random() * 50, 90 + random() * 130, 26 + random() * 34, 0, 0, 7), tone);
}, 30);
const plainGround = () => art('e giant ground', W + 400, 330, (c) => {
  c.translate(200, -820);
  form(c, smooth([[-200, 1180, 1], [-200, 900], [300, 884], [760, 908], [1200, 930], [1700, 896], [2120, 910, 1], [2120, 1180, 1]]), '#7a4f86', fade(1900, 860, 700, 1130, '#ffc489', 0.85), fade(0, 1120, 0, 950, '#33265f', 0.7));
  const random = prng(12);
  for (let i = 0; i < 70; i++) { const x = -160 + random() * 2240; const high = 9 + random() * 16; const y = 904 + 10 * Math.sin(x / 200) + random() * 24; form(c, smooth([[x - high * 0.5, y], [x - high * 0.3, y - high * 0.8], [x, y - high * 1.3], [x + high * 0.3, y - high * 0.8], [x + high * 0.5, y]]), random() < 0.4 ? '#a8637c' : '#4a3570'); }
});
/** A few birds circling a point, so small that whatever stands there becomes huge */
function birds(ctx, t, x, y) {
  for (let i = 0; i < 7; i++) {
    const angle = t * 0.55 + i * 0.42 + 0.3 * Math.sin(i * 5);
    const [bx, by] = [x + (330 + 18 * Math.sin(i * 3)) * Math.cos(angle), y + 90 * Math.sin(angle) + 16 * Math.cos(i * 4)];
    const flap = 5 * Math.sin(t * 11 + i * 2);
    const far = Math.sin(angle) < 0;
    lineOf(ctx, [[bx - 13, by - 3 - flap], [bx - 5, by - 5 - flap * 0.3], [bx, by], [bx + 5, by - 5 - flap * 0.3], [bx + 13, by - 3 - flap]], [[3.4, far ? '#a56a86' : '#2c1f55']]);
  }
}
/** The body of ropes over the land. tight as in ropeBody() · go = px the cart has driven · stopped 0..1 = its lamp looks up and finds only the ankle · hide as in ropeBody() */
export function ropeGiant(ctx, t, { tight, go, lamp, hide = [], drift = 0 }) {
  eveningOver(ctx, 0, 'giant', [1560, 640]);
  ctx.drawImage(farRange(), -420 - drift * 30, 560, 2700, 420);
  ctx.save();
  ctx.globalAlpha *= 0.75;
  ctx.drawImage(cloud('a', 3, '#ffdcb0'), 160 - 60 * drift, 210, 1000, 270);
  ctx.drawImage(cloud('b', 8, '#ffe6c0'), 1330 + 50 * drift, 330, 820, 230);
  ctx.restore();
  // its long shadow falls to the left, away from the sun
  ctx.drawImage(plainGround(), -200, 820);
  form(ctx, [[GIANT.x - 110, 996], [GIANT.x + 90, 986], [220, 1130], [-420, 1130]], null, fade(GIANT.x, 0, -200, 0, '#2a1f58', 0.72));
  ropeBody(ctx, GIANT.x, GIANT.y, GIANT.h, { tight, light: 1, hide });
  ctx.save();
  ctx.globalAlpha *= 0.62;
  ctx.drawImage(cloud('c', 21, '#ffe2bc'), 1080 - 70 * drift, 560, 900, 200);
  ctx.drawImage(cloud('d', 33, '#ffd5ac'), 640 + 60 * drift, 660, 760, 170);
  ctx.restore();
  lamplight(ctx, 'giant', 1500, 560, 1000, { flat: 0.85, floor: 0.05 });
  birds(ctx, t, GIANT.x + 60, 330);
  const x = 560 + go;
  halo(ctx, x + 90, 950, 180, P.g2, 0.55 * lamp, { grain: 0.35 });
  cart(ctx, x, 982, 132, { go, crates: 3, lamp, beam: 1.1, lit: 0.8, side: 1, on: 0.6 });
}

// ── 5.28 ──
export const WAIT = { spine: perspective({ x: 330, y: 1130, half: 420 }, { x: 1230, y: 596, half: 9 }, [[0.62, -170], [0.3, 200]]) };
/** Where the four signs stand beside that road: [x, y, height] */
export const waitSigns = [0.86, 0.66, 0.46, 0.05].map((u, i) => { const [x, y, half] = onRoad(WAIT.spine, u, [-1.32, 1.5, -1.9, 0][i]); return [x, y, [560, 380, 250, 150][i], half]; });
const ropeRange = (dark) => art(`e rope range ${dark}`, 1500, 560, (c) => {
  c.translate(-520, -160);
  const ranges = [[[[560, 640], [860, 470], [1120, 300], [1330, 330], [1560, 460], [2010, 560]], 118, 0.25], [[[600, 700], [900, 560], [1160, 470], [1420, 420], [1640, 470], [2040, 640]], 112, 0.5], [[[520, 700], [840, 650], [1130, 590], [1400, 560], [1720, 590], [2080, 690]], 104, 0.75]];
  for (const [line, wide, gold] of ranges) {
    const low = spline(line, 40);
    form(c, [...low, [2100, 760], [520, 760]], dark ? '#1d1a4c' : '#6a4a82');
    rope(c, line, wide, { strands: 16, turns: 8, gold: dark ? 0 : gold, count: 170 });
  }
  if (dark) form(c, [[500, 100], [2100, 100], [2100, 760], [500, 760]], null, (q) => { q.globalAlpha *= 0.45; q.globalCompositeOperation = 'source-atop'; q.fillStyle = '#17164a'; q.fillRect(500, 100, 1600, 700); });
});
const waitMeadow = (dark) => art(`e wait meadow ${dark}`, W + 240, 560, (c) => {
  c.translate(120, -560);
  form(c, smooth([[-120, 1200, 1], [-120, 640], [420, 624], [900, 606], [1500, 600], [2040, 616, 1], [2040, 1200, 1]]), dark ? '#262058' : '#8a5f8e', fade(1300, 560, 300, 1100, dark ? '#4a3f8c' : '#ffc98e', 0.85), fade(0, 1150, 0, 800, dark ? '#120f38' : '#47336f', 0.75));
});
const nightSky = () => memo('e wait night', () => plate(W + 240, H + 240, (x, y) => 0.2 + 0.7 * (y - 120) / 640, [[0, '#0e1140'], [0.5, '#2c2a70'], [1, '#6a4f94']], { grain: 0.3, seed: 6 }));
/** day 0 night … 1 the sun stands over the mountains, arc = height of the sun over the horizon −.3 … 1 · go = px of the cart · grown 0..1 the tree · crates */
export function longWait(ctx, t, { day, arc, sunX, go, grown, signs = 1 }) {
  ctx.drawImage(nightSky(), -120, -120);
  const stars = memo('e wait stars', () => { const random = prng(5); return Array.from({ length: 70 }, () => [random() * W, random() * 470, 1 + 2 * random() ** 2]); });
  faded(ctx, (1 - day) * 0.9, (c) => { c.fillStyle = P.g0; for (const [x, y, r] of stars) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); } });
  faded(ctx, day, (c) => c.drawImage(memo('e wait day', () => plate(W + 240, H + 240, (x, y) => 0.1 + 0.9 * near(x - 120, y - 120, 1180, 560, 1050, 0.8, 1.3), EVENING, { grain: 0.32, seed: 9 })), -120, -120));
  const sunY = mix(640, 190, arc);
  halo(ctx, sunX, sunY, 420, '#ffdf9a', 0.75 * clamp(arc * 4.3 + 0.92), { grain: 0.35 });
  form(ctx, (q) => q.arc(sunX, sunY, 66, 0, 7), '#fff3cc', fade(sunX, sunY + 70, sunX, sunY - 20, '#ffb866', 0.7));
  ctx.drawImage(ropeRange(true), 520, 160);
  faded(ctx, day, (c) => c.drawImage(ropeRange(false), 520, 160));
  ctx.drawImage(waitMeadow(true), -120, 560);
  faded(ctx, day, (c) => c.drawImage(waitMeadow(false), -120, 560));
  road(ctx, WAIT.spine, { tone: mixHex('#2c2662', '#84649c', Math.round(day * 10) / 10), lit: mixHex('#6a62ac', '#ffd39c', Math.round(day * 10) / 10), shade: '#2a2158', side: 1 });
  if (signs > 0) for (const i of [3, 2, 1, 0]) { const [x, y, h] = waitSigns[i]; faded(ctx, signs, (c) => stopSign(c, x, y, h, i, { lit: mix(0.25, 1, day), side: 1, glow: i === 3 ? 0.7 : 0, name: i < 2 ? 1 : 0, t })); }
  const [cx, cy] = onRoad(WAIT.spine, 0.27 - go * 0.09, 0);
  halo(ctx, cx + 60, cy - 24, 170, P.g2, 0.75 * (1 - day * 0.7), { grain: 0.35 });
  cart(ctx, cx, cy + 8, 116, { go: go * 260, lamp: 1 - day * 0.6, beam: 1.3, lit: mix(0.25, 1, day), side: 1 });
  tree(ctx, 1690, 1060, 1130, { grown, lit: mix(0.2, 1, day), side: -1, sway: 0.5 * Math.sin(t * 0.8), tone: '#a0607e', bright: '#ffcf8e' });
}
