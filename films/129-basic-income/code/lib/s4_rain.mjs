// The umbrellas that are there while it is dry (4.18), and the sign everybody holds up (4.19 to 4.21).
import { art, blob, form, H, lin, mix, osc, personF, personS, q4, rgba, ring, sh, STRIDE, type, W } from '../../../../bausatz/index.mjs';
import { chances, crowd, placed, stamp, WHO } from './signs.mjs';
import { enamelSign } from './s3b_parts.mjs';
import { COLD, filmed, ground, INK, inside, longShadow, pool, rect, settle, elbowOf, gripArm, track } from './s4_parts.mjs';

// ── 4.18 ──
const streetArt = () => ground('dry street', (x, y) => (y < 780 ? 0.3 + 0.62 * pool(1500, 240, 760, 1.4)(x, y) : 0.22 + 0.5 * pool(1500, 860, 300, 3)(x, y)), [[0, COLD.deep], [0.3, '#40597b'], [0.65, '#8ba0b6'], [1, '#e2e7e4']], { w: 2300, h: 1300, seed: 418 });
const housesArt = () => art('129e houses in rain', 2300, 800, (c) => {
  const v = chances(421, 60);
  for (let i = 0; i < 11; i++) { const [x, top] = [i * 215 - 10, 180 + 190 * v[i]]; form(c, rect(x, top, 219, 800), ['#5b738f', '#6b8299', '#526a88'][i % 3], sh(x + 260, 0, x + 60, 0, '#33486a', 0.7), sh(0, 820, 0, 500, '#2b3d5d', 0.7)); for (let k = 0; k < 6; k++) form(c, rect(x + 34 + (k % 2) * 92, top + 50 + Math.floor(k / 2) * 130, 54, 84), '#2c4060', sh(0, top + 40 + Math.floor(k / 2) * 130, 0, top + 140 + Math.floor(k / 2) * 130, '#9db2c8', 0.6)); }
}, 1);
const umbrellaArt = (tone) => (c) => { // closed, point up. 90 × 620, the shaft runs out below
  form(c, rect(41, 380, 9, 240), '#c9d5e0', sh(38, 0, 46, 0, '#ffffff', 0.8));
  form(c, [[45, 0], [49, 0], [49, 44], [41, 44]], '#aebfd0');
  form(c, (q) => blob(q, [[45, 34, 1], [64, 160], [74, 330], [62, 446], [45, 452], [28, 446], [16, 330], [26, 160]]), tone[0], sh(14, 0, 48, 0, tone[1], 0.9), sh(80, 0, 48, 0, tone[2], 0.85));
  for (const [a, b] of [[36, 20], [45, 45], [54, 70]]) { c.strokeStyle = rgba(tone[2], 0.7); c.lineWidth = 3; c.beginPath(); c.moveTo(45, 44); c.quadraticCurveTo(a, 200, b, 430); c.stroke(); }
  form(c, rect(20, 250, 51, 14), tone[2]);
};
const TONES = [['#2f4a86', '#9db8ea', '#141f49'], ['#4c7f92', '#c7e4ea', '#1e3a4c'], ['#7a86a8', '#e4e9f4', '#394463'], ['#3b3f78', '#a8addf', '#191b45']];
export const RACK = { xs: [150, 290, 430, 570, 710, 850, 990], wide: 9, y: 560 };
const cartArt = () => art('129e umbrella cart', 1240, 560, (c) => { // origin −40 / 540
  form(c, (q) => q.roundRect(14, 20, 1190, 380, 20), '#29417a', sh(0, 0, 500, 260, '#8ea9e0', 0.8), sh(1230, 420, 800, 200, '#0f1a42', 0.9));
  form(c, rect(0, 0, 1220, 40), '#8d6a3e', sh(0, -10, 0, 30, '#f0cf94', 0.9));
  for (const x of [230, 960]) { form(c, (q) => q.arc(x, 402, 104, 0, 7), '#141d36', sh(x - 90, 300, x, 400, '#7d93b2', 0.7)); form(c, (q) => q.arc(x, 402, 78, 0, 7), '#2c3f60'); for (let i = 0; i < 6; i++) placed(c, x, 402, 1, (i * Math.PI) / 3, (q) => form(q, rect(-6, -92, 12, 92), '#93a7c0')); form(c, (q) => q.arc(x, 402, 20, 0, 7), '#c9d5e0'); }
}, 1);
/** Rain over the whole picture: how = 0..1. Drops run along [dx, dy] */
export function rain(ctx, t, how, { slant = -0.16, seed = 5, count = 220, colour = '#e6eef4', w = W, x0 = 0, h = H } = {}) {
  if (how <= 0) return;
  const v = chances(seed, count * 3);
  ctx.save();
  ctx.lineCap = 'round';
  for (let i = 0; i < count * how; i++) {
    const near = 0.4 + v[i * 3 + 1];
    const y = ((v[i * 3] + t * (1.5 + near)) % 1.15) * (h + 200) - 160;
    const x = x0 + v[i * 3 + 2] * (w + 300) - 100 + slant * y;
    ctx.strokeStyle = rgba(colour, 0.2 + 0.32 * near);
    ctx.lineWidth = 1.6 + 2.6 * near;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + slant * 74 * near, y + 74 * near);
    ctx.stroke();
  }
  ctx.restore();
}
const WALKERS = [[1330, 930, 560, 2, -1], [1560, 900, 500, 7, -1], [1770, 940, 590, 11, -1], [2010, 910, 520, 14, -1]];
export const cartShot = filmed(track((s) => [[s.a - 0.8, 700, 500, 1.24], [s.w('income') + 0.2, 900, 540, 1.02], [s.w('long') + 0.2, 960, 540, 1.0, (u) => u], [s.b + 0.8, 1010, 556, 1.06]]), (ctx, t, s) => {
  ctx.drawImage(streetArt(), -190, -100);
  ctx.drawImage(housesArt(), -190, 20);
  form(ctx, rect(-190, 800, 2300, 500), '#5a718f', sh(1500, 790, 1200, 1000, '#d3dce0', 0.75), sh(0, 1200, 0, 930, COLD.deep, 0.8));
  const [drop, close, need] = [s.w('not too') - 0.55, s.w('not too') - 0.05, s.w('people need')];
  const wet = lin(drop, need, t);
  const v = chances(422, 60);
  if (wet > 0) for (let i = 0; i < 26; i++) { const grow = lin(v[i] * 0.7, v[i] * 0.7 + 0.3, wet); if (grow > 0) form(ctx, (q) => q.ellipse(2200 * v[i + 26] - 100, 850 + 180 * ((v[i] * 7) % 1), 120 * grow, 13 * grow, 0, 0, 7), rgba('#22344f', 0.5)); }
  // the cart: shafts in a rack, awning over it, everything goes in when it gets wet
  const shut = settle(close, need + 0.15, t);
  for (const x of [66, 1106]) form(ctx, rect(x, 150, 20, 420), '#7e6240', sh(x - 4, 0, x + 12, 0, '#f0cf94', 0.7));
  longShadow(ctx, 600, 940, 700, -0.9, 0.1, '#1b2a45', 0.4);
  inside(ctx, rect(-190, -400, 2300, 400 + RACK.y), (c) => RACK.xs.forEach((x, i) => {
    const down = settle(close + 0.05 * i, close + 0.5 + 0.05 * i, t);
    placed(c, x, RACK.y + 40 + 520 * down, 1, 0.012 * Math.sin(t * 1.3 + i) * (1 - down), (q) => stamp(q, `umbrella ${i % 4}`, 90, 620, umbrellaArt(TONES[i % 4]), -45 * 1.15, -560 * 0.98, 1.05, 1.5));
  }));
  ctx.drawImage(cartArt(), -20, 540, 1240, 560);
  const lid = settle(need - 0.25, need + 0.1, t);
  if (lid > 0) form(ctx, rect(-10, 512, 1200 * lid, 36), '#31447a', sh(0, 506, 0, 540, '#a9bbea', 0.8));
  enamelSign(ctx, 590, 700, 1010, 170, '', { base: '#ece6d4', lit: '#ffffff', color: INK });
  type(ctx, 'FREE UMBRELLAS', 590, 706, { size: 104, align: 'center', color: INK });
  type(ctx, 'WHILE IT’S DRY', 590, 764, { size: 40, font: 'sans', weight: 700, sp: 9, align: 'center', color: '#3c4f86' });
  const out = 1 - shut;
  form(ctx, [[20, 120], [1180, 120], [1180 + 70 * out, 150 + 130 * out], [-50 + 70 * (1 - out), 150 + 130 * out]], '#dfe4e4', sh(0, 90, 0, 260, '#ffffff', 0.6));
  for (let i = 0; i < 6; i++) { const [a, b] = [20 + i * 193, 20 + i * 193 + 96]; const low = (x) => mix(x, -50 + ((x - 20) / 1160) * 1300, out); form(ctx, [[a, 120], [b, 120], [low(b), 150 + 130 * out], [low(a), 150 + 130 * out]], '#3f5c9c', sh(0, 110, 0, 280, '#8ea9e0', 0.7)); }
  form(ctx, (q) => q.roundRect(4, 92, 1192, 30 + 34 * shut, 18), '#b9c4d2', sh(0, 90, 0, 130, '#ffffff', 0.8), sh(0, 160, 0, 120, '#3c4f70', 0.7));
  // those who need one come too late
  WALKERS.forEach(([x, y, h, who, dir], i) => {
    const { look, hair } = crowd(who);
    const calm = 90 * (t - s.a) * (i % 2 ? 0.6 : 0.8) * dir;
    const run = settle(drop + 0.35 + 0.1 * i, need + 0.45 + 0.1 * i, t);
    const stopAt = x - 150 + 40 * i;
    const px = mix(x + 420 + calm, stopAt - 40, run);
    const speed = run > 0 && run < 1 ? 1 : run >= 1 ? 0 : 0.7;
    longShadow(ctx, px, y, h, -0.9, 0.1, '#1b2a45', 0.4);
    personS(ctx, px, y, h, { t: t + i, look, hair, flip: true, ph: -px / (STRIDE * h), amp: speed * (run >= 1 ? 0 : 1) * (1 - 0.0 * run), arms: run > 0.9 ? 'open' : 'down', act: settle(need, need + 0.4, t), nod: run > 0.9 ? 0.35 : 0, wind: 0.6 * run * (1 - run) * 4, l: 0.8, r: 0.35, shade: 0.7, hood: 0 });
  });
  // the first drop, and then all of it
  const fall = lin(drop - 0.45, drop, t);
  if (fall > 0 && fall < 1) form(ctx, (q) => { q.moveTo(1290, -100 + 1000 * fall ** 1.5 - 60); q.bezierCurveTo(1318, -70 + 1000 * fall ** 1.5 - 20, 1314, -40 + 1000 * fall ** 1.5, 1290, -40 + 1000 * fall ** 1.5); q.bezierCurveTo(1266, -40 + 1000 * fall ** 1.5, 1262, -70 + 1000 * fall ** 1.5 - 20, 1290, -100 + 1000 * fall ** 1.5 - 60); }, '#dff0f6', sh(1310, 0, 1290, 0, '#5c80a0', 0.7));
  const splash = lin(drop, drop + 0.5, t);
  if (splash > 0 && splash < 1) for (let i = 0; i < 9; i++) { const a = -Math.PI * (0.1 + 0.1 * i); form(ctx, (q) => q.arc(1290 + Math.cos(a) * 150 * splash, 905 + Math.sin(a) * 130 * splash + 190 * splash ** 2, 9 * (1 - splash), 0, 7), '#e8f4f8'); }
  rain(ctx, t, lin(drop + 0.25, need + 0.4, t), { x0: -190, w: 2300, h: 1250 });
}, (t, s) => [900, 460, 1500, mix(0.18, 0.62, lin(s.w('not too') - 0.6, s.b, t))]);
export const shaftsOnScreen = cartShot.on(RACK.xs.flatMap((x) => rect(x - RACK.wide / 2, 130, RACK.wide, 440)));

// ── 4.19 to 4.21 · the sign ──
const skyArt = () => ground('sky of paper', (x, y) => 0.06 + 0.86 * pool(1240, 900, 760, 1.5, 1.6)(x, y), [[0, '#121d36'], [0.35, '#304667'], [0.7, '#7389a5'], [1, '#ccd6da']], { w: 2400, h: 1300, seed: 419 });
const stripArt = (n) => (c) => { // a strip torn from a front page, 300 × 70
  const v = chances(430 + n, 20);
  const upper = Array.from({ length: 9 }, (_, i) => [i * 37.5, 6 + 9 * v[i]]);
  const lower = Array.from({ length: 9 }, (_, i) => [300 - i * 37.5, 62 - 9 * v[i + 9]]);
  form(c, [...upper, ...lower], '#cfd0c6', sh(0, 0, 200, 60, '#f7f3e4', 0.8));
  type(c, ['TAX THE BILLIONAIRES', 'BILLIONAIRES: TAX THEM', 'TAX BILLIONAIRES NOW'][n % 3], 12, 46, { size: 26, color: '#27304a' });
};
const strips = (ctx, t, from, to, seed, size, seen = () => 1) => { const v = chances(seed, (to + 1) * 4); for (let i = from; i < to; i++) { const age = (v[i * 4] + (t * (0.1 + 0.08 * v[i * 4 + 1]) )) % 1; const x = -240 + 2400 * v[i * 4 + 2] - 120 * age + 50 * Math.sin(age * 14 + i); const a = seen(x, -220 + 1500 * age); if (a > 0) placed(ctx, x, -220 + 1500 * age, size, 0.5 * Math.sin(age * 11 + i) - 0.2, (c) => { c.globalAlpha *= a; c.transform(1, 0, 0.3 * Math.sin(age * 16 + i), 0.35 + 0.65 * Math.abs(Math.cos(age * 13 + i * 2)), 0, 0); stamp(c, `news strip ${i % 3}`, 300, 70, stripArt(i), -150, -35, 1, 1.5); }); } };
const boardArt = () => art('129e cardboard sign', 1240, 520, (c) => {
  form(c, [[14, 24], [1222, 8], [1232, 500], [6, 510]], '#a98458', sh(0, 0, 500, 330, '#ecd0a2', 0.9), sh(1260, 540, 800, 260, '#4f3a3a', 0.85));
  for (let i = 0; i < 40; i++) form(c, rect(20 + i * 30.4, 14, 3, 490), rgba('#5d4334', 0.12));
  type(c, 'TAX THE', 620, 214, { size: 210, align: 'center', color: '#1d2036' });
  type(c, 'BILLIONAIRES', 620, 430, { size: 210, align: 'center', color: '#1d2036' });
}, 1.5);
const backArt = () => art('129e cardboard back', 1240, 520, (c) => { // where a parcel was taped shut
  form(c, [[14, 24], [1222, 8], [1232, 500], [6, 510]], '#98754c', sh(0, 0, 500, 330, '#d9bb8b', 0.85), sh(1260, 540, 800, 260, '#4f3a3a', 0.8));
  for (let i = 0; i < 40; i++) form(c, rect(20 + i * 30.4, 14, 3, 490), rgba('#5d4334', 0.16));
  form(c, rect(560, 14, 120, 488), rgba('#e9d9b4', 0.45));
}, 1);
const DARK = { coat: ['#1c2946', '#7f98b8', '#090f20'], legs: ['#141c34', '#4b5f80', '#070b18'], shoe: '#090d1a', skin: ['#5a4450', '#c9a58a', '#1f1a30'], hair: '#0a1022' };
const SIGN = { x: 1190, y: 196, w: 1130 };
const signPose = (t, s) => { const yell = s.w('yelling'); return { rot: -0.045 + 0.025 * Math.sin(t * 1.9) + 0.11 * ring(t - yell + 0.05, 2.6, 3) + 0.05 * ring(t - s.w('billionaires') + 0.05, 3, 4), up: 30 - 44 * Math.max(0, ring(t - yell + 0.08, 1.5, 2.6)) + 8 * osc(t, 1) }; };
export const signShot = filmed(track((s) => [[s.a - 0.7, 1050, 410, 1.06], [s.w('Maybe'), 1050, 416, 1.04, (u) => u], [s.w('yelling') + 0.25, 1060, 408, 1.08], [s.w('started') - 0.6, 1040, 420, 1.04, (u) => u], [s.w('started') + 0.25, 850, 480, 0.98], [s.b + 0.7, 830, 480, 1.01, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(skyArt(), -240, -110);
  const yell = lin(s.w('yelling') - 0.1, s.w('yelling') + 0.4, t) * (1 - 0.6 * lin(s.w('yelling') + 0.6, s.b, t));
  strips(ctx, t, 0, 20, 433, 0.8);
  // the others, far in front, hold the same one
  const v = chances(434, 40);
  for (let i = 0; i < 15; i++) { const [x, h] = [-160 + i * 160 + 60 * v[i], 250 + 90 * v[i + 15]]; const hop = 14 * Math.abs(Math.sin(t * 3 + i * 2)) * (0.4 + yell); placed(ctx, x, 1130 - hop, h / 340, 0, (q) => stamp(q, `from behind ${i % 8}`, 260, 400, (c) => personF(c, 130, 385, 340, { back: 1, look: { ...crowd(i % 8).look, ...DARK, coat: ['#3f5878', '#a9bccf', '#1f3150'] }, hair: crowd(i % 8).hair, l: 0.6, r: 0.6, shade: 0.8 }), -130, -385, 1, 1.25)); }
  // you: a piece of cardboard with its back to us, and then up it goes, the same sign
  const me = { x: 424, y: 1190, h: 720 };
  const lift = q4(lin(s.w('started') - 0.35, s.w('started') + 0.3, t));
  const wag = lift >= 1 ? 0.05 * ring(t - s.w('started') - 0.3, 2.4, 3.4) + 0.012 * Math.sin(t * 2.3) : 0.012 * Math.sin(t * 1.7);
  const flip = Math.cos(Math.PI * lift); // 1 = hangs from the hands, −1 = stands on them
  const hands = [-1, 1].map((side) => [me.x + side * mix(168, 150, lift) - 150 * wag * lift * 0.4, mix(me.y - 0.555 * me.h, me.y - 1.03 * me.h, lift) + side * 150 * wag + 5 * Math.sin(t * 1.6)]);
  personF(ctx, me.x, me.y, me.h, { t, arms: 'none', nod: mix(-0.15, 0.55, lift), turn: mix(0.75, 0.15, lift), l: 0.35, r: 0.95, shade: 0.7 });
  placed(ctx, (hands[0][0] + hands[1][0]) / 2, (hands[0][1] + hands[1][1]) / 2, 1, wag, (c) => {
    c.scale(1, Math.abs(flip) < 0.02 ? 0.02 : Math.abs(flip));
    if (flip > 0) c.drawImage(backArt(), -215, -16, 430, 180); else c.drawImage(boardArt(), -215, -168, 430, 180);
  });
  hands.forEach((palm, i) => { const side = i ? 1 : -1; const shoulder = [me.x + side * 0.098 * me.h, me.y - 0.768 * me.h]; gripArm(ctx, [shoulder, elbowOf(shoulder, palm, me.h, side), palm], me.h, WHO.you.look, { l: 0.3, r: 0.8, way: mix(-side * 0.5 + (side < 0 ? 0 : Math.PI), -Math.PI / 2, lift), thumb: -side }); });
  // the one who yells it: a dark back, close to us
  const { rot, up } = signPose(t, s);
  const man = { x: 1190, y: 1596 + up * 0.3, h: 980 };
  const grip = [SIGN.x - 230 * Math.sin(rot), SIGN.y + 300 + up];
  placed(ctx, SIGN.x, SIGN.y + up, 1, rot, (c) => {
    form(c, rect(-15, 120, 30, 420), '#6d5a45', sh(-16, 0, 6, 0, '#d8c09a', 0.8));
    if (!signShot.gone) c.drawImage(boardArt(), -SIGN.w / 2, -SIGN.w * 0.21, SIGN.w, SIGN.w * 0.4194);
  });
  personF(ctx, man.x, man.y, man.h, { t, back: 1, arms: 'none', look: DARK, nod: 0.2 + 0.7 * yell, lean: 10 * Math.sin(t * 2.1), l: 0.7, r: 0.7, shade: 0.8 });
  for (const side of [-1, 1]) { const [shoulder, palm] = [[man.x + side * 0.1 * man.h, man.y - 0.77 * man.h], [grip[0] + side * 6, grip[1] + (side > 0 ? 0 : 54)]]; gripArm(ctx, [shoulder, elbowOf(shoulder, palm, man.h, side), palm], man.h, DARK, { l: 0.35, r: 0.35, way: -Math.PI / 2 - side * 0.9, thumb: side }); }
  strips(ctx, t, 20, 40, 433, 1.35, (x, y) => lin(860, 1060, x) * Math.max(lin(700, 860, y), lin(1900, 2000, x))); // never over the signs
}, (t, s) => [1060, 480, 1450, 0.42]);
const signFrame = signShot.on((t, s) => { const { rot, up } = signPose(t, s); const [w, h] = [SIGN.w * 0.985, SIGN.w * 0.4]; return rect(-w / 2, -h / 2, w, h).map(([x, y]) => [SIGN.x + x * Math.cos(rot) - y * Math.sin(rot), SIGN.y + up + x * Math.sin(rot) + y * Math.cos(rot)]); });
/** The four corners of the cardboard on the screen, as uneven as they are cut */
export const signOutline = (t, s) => { const [p, q, , d] = signFrame(t, s); return [[14, 24], [1222, 8], [1232, 500], [6, 510]].map(([x, y]) => [0, 1].map((n) => p[n] + ((q[n] - p[n]) * (x - 10)) / 1220 + ((d[n] - p[n]) * (y - 12)) / 497)); };
/** The sign itself at the beginning of its way into the next picture, share = how far it is */
export const drawSign = (ctx, t, s, share) => {
  const a = 1 - lin(0.06, 0.4, share);
  if (a <= 0) return;
  const [p, q, , d] = signFrame(t, s);
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.transform((q[0] - p[0]) / 1220, (q[1] - p[1]) / 1220, (d[0] - p[0]) / 497, (d[1] - p[1]) / 497, ...p);
  ctx.drawImage(boardArt(), -10, -12, 1240, 520);
  ctx.restore();
};
/** Streaks of rain that turn into strips of newspaper while the camera looks up */
export const rainToPaper = (ctx, u, place, t) => {
  rain(ctx, t, 0.8 * lin(0, 0.3, u) * (1 - lin(0.45, 0.85, u)));
  ctx.save();
  ctx.globalAlpha *= lin(0.25, 0.6, u) * (1 - lin(0.85, 1, u));
  strips(ctx, t, 34, 60, 433, 1.1);
  ctx.restore();
};
