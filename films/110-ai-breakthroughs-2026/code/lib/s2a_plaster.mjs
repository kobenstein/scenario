// Rows 2.29 and 2.30: the tape as wide as the picture, feet become days. Then it goes round your upper arm and is the plaster with the 16, number sixteen comes after the break.
//   disc(ctx, x, y, r, { u })      the plaster. At the end of 2.30 it lies exactly at (1120, 470) with radius 150
import {
  art, blob, form, H, halo, kf, limb, lin, memo, mix, osc, personF, prng, q4, s2, sh, type, W, xo,
} from '../../../../bausatz/index.mjs';
import { aim, hand, POSE } from '../../../../bausatz/hands.mjs';
import { line } from './line.mjs';
import { LINE, WHO } from './look.mjs';
import { ALL, box, contact, litPlate, sheet } from './s2a_parts.mjs';
import { coil, TAPE } from './s2a_tape.mjs';
import { footUp, GLOVE, reelAt } from './s2a_ward.mjs';

export const PLASTER = { x: 1120, y: 470, r: 150 };

// ── the tape from close by. Its own axes: along x, 0 = the middle, its width = 2 * half ──
const HALF = 150;
const cloth = () => memo('2a tape cloth', () => art('2a tape cloth', 2400, 300, (c) => {
  form(c, box(0, 0, 2400, 300), TAPE.base);
  c.strokeStyle = 'rgba(120,96,80,.2)';
  c.lineWidth = 2;
  for (let i = 0; i < 60; i++) { c.beginPath(); c.moveTo(0, 4 + i * 5); c.lineTo(2400, 4 + i * 5); c.stroke(); }
  const random = prng(161);
  for (let i = 0; i < 700; i++) form(c, box(2400 * random(), 300 * random(), 5 + 16 * random(), 1.6), random() > 0.5 ? '#fff6dc' : '#c4b08c');
}));
/** ticks run along both edges; shift = how far it has been pulled */
function band(ctx, long, shift = 0) {
  form(ctx, box(-long, -HALF, 2 * long, 2 * HALF), TAPE.base, (c) => { const x = ((shift % 1200) + 1200) % 1200; c.drawImage(cloth(), x - 2400, -HALF); c.drawImage(cloth(), x, -HALF); }, sh(0, -HALF - 20, 0, -HALF + 90, TAPE.lit, 0.8), sh(0, HALF + 10, 0, HALF - 90, TAPE.dark, 0.6));
  ctx.save();
  ctx.beginPath();
  ctx.rect(-long, -HALF, 2 * long, 2 * HALF);
  ctx.clip();
  ctx.fillStyle = TAPE.ink;
  const step = 60;
  const first = Math.floor((-long - shift) / step);
  for (let i = first; i * step + shift < long; i++) {
    const [x, tall] = [i * step + shift, i % 5 === 0 ? 74 : 40];
    ctx.fillRect(x - 3, -HALF, i % 5 === 0 ? 7 : 5, tall);
    ctx.fillRect(x - 3, HALF - tall * 0.55, i % 5 === 0 ? 7 : 5, tall);
  }
  ctx.restore();
}
/** The unit on the tape tips over: flip 0 = FEET, 1 = DAYS, like a small flap */
function unitWord(ctx, x, flip) {
  const lean = Math.cos(Math.PI * flip);
  ctx.save();
  ctx.translate(x, 0);
  form(ctx, box(-270, -92, 540, 184), '#8b7a68'); // the metal window in which the flap sits
  form(ctx, box(-262, -84, 524, 168), '#f6ecd0', sh(0, 90, 0, -60, '#b9a486', 0.4));
  ctx.transform(1, 0, 0, Math.max(0.03, Math.abs(lean)), 0, 0);
  form(ctx, box(-262, -84, 524, 168), lean > 0 ? '#f6ecd0' : '#2f8f78', sh(0, 90, 0, -60, lean > 0 ? '#b9a486' : '#0d4a4a', 0.4 + 0.4 * (1 - Math.abs(lean))));
  type(ctx, lean > 0 ? 'FEET' : 'DAYS', 0, 62, { size: 186, align: 'center', color: lean > 0 ? TAPE.ink : '#fff6dc' });
  ctx.restore();
}

// ── 2.29 ──
const near = () => memo('2a tape near', () => art('2a tape near', W + 120, H + 120, (c) => {
  c.drawImage(litPlate('tape near', W + 120, H + 120, [1400, 330], 680, [[0, '#14183e'], [0.4, '#4a4678'], [0.75, '#a87a78'], [1, '#ffd49a']], { low: 0.08, high: 0.9, seed: 162 }), 0, 0);
}));
const BAND = { x: 960, y: 520, tilt: -0.045 };
const pullOf = (t, s) => -90 * lin(s.a - 0.6, s.w('how soon') - 0.1, t) - 60 * s2(lin(s.w('how soon') - 0.12, s.w('how soon') + 0.22, t)) - 26 * lin(s.w('how soon'), s.b + 0.9, t);
export function feetToDays(ctx, t, s, { tape = true } = {}) {
  const soon = s.w('how soon');
  form(ctx, ALL, '#14183e');
  ctx.drawImage(near(), -60, -60);
  halo(ctx, 1500, 250, 560, '#ffd9a8', 0.35, { grain: 0.1 });
  halo(ctx, 960, BAND.y + 190, 1500, '#0a0c26', 0.6, { op: 'source-over', flat: 0.13, grain: 0 });
  if (!tape) return;
  holding(ctx, t, s, 'behind');
  ctx.save();
  ctx.translate(BAND.x, BAND.y + 4 * osc(t));
  ctx.rotate(BAND.tilt);
  band(ctx, 1200, pullOf(t, s));
  const flip = lin(soon - 0.1, soon + 0.2, t);
  unitWord(ctx, 0, s2(flip));
  ctx.restore();
  holding(ctx, t, s, 'before');
}
/** Your hand holds the tape at the right, the fingers behind it, the thumb on it. only = 'behind' | 'before' the tape, away 0..1 = it lets go and leaves the picture */
function holding(ctx, t, s, only, away = 0) {
  if (away >= 1) return;
  const options = { look: GLOVE, plain: true, girth: 1.06, pose: POSE.fold, yaw: 24, pitch: 0.6, roll: -58, grip: { face: [0, 0, 1], along: [1, 0, 0] }, t, l: 0.4, r: 0.9, top: 0.7, shade: 0.75 };
  const grip = [1560 + pullOf(t, s) * 0.5 + 420 * away, 520 + 56 + 760 * away];
  const [x, y] = aim(grip, 'thumb', 660, options);
  hand(ctx, x, y, 660, { ...options, only, elbow: [x + 700, y + 560] });
}
/** 2.28 → 2.29: the roll runs towards us and pulls its tape across the whole picture */
export function rollsToUs(ctx, u, { t, s }, next) {
  const share = q4(u);
  const old = sheet(0, (c) => footUp(c, t, s));
  const [rx, ry] = reelAt(t, s);
  const k = mix(1, 5, share);
  const [x, y] = [mix(rx, 960, share), mix(ry, BAND.y, share)];
  ctx.drawImage(old, x - rx * k, y - ry * k, W * k, H * k);
  const fresh = sheet(1, (c) => feetToDays(c, t, next));
  // the tape is the front edge of the new picture: it widens from a line to the whole height
  const open = s2(lin(0.28, 1, u));
  if (open <= 0) return;
  const reach = mix(-80, W + 80, s2(lin(0.28, 0.62, u))); // it shoots out to the left and to the right
  const [left, right] = [Math.max(-60, 960 - reach), Math.min(W + 60, 960 + reach)];
  const [up, down] = [mix(8, 760, open ** 1.4), mix(8, 760, open ** 1.4)];
  const slope = Math.tan(BAND.tilt);
  form(ctx, [[left, y - up + (left - 960) * slope], [right, y - up + (right - 960) * slope], [right, y + down + (right - 960) * slope], [left, y + down + (left - 960) * slope]], TAPE.base, (c) => c.drawImage(fresh, 0, y - BAND.y));
}

// ── 2.30 ──
const LONG = 225; // half the strip before it is round
/** The plaster. u 0 = still a strip of tape over the arm, 1 = round */
export function disc(ctx, x, y, r, { u = 1, long = LONG, shown = 1, soft = 1 } = {}) {
  const half = mix(long, r, u);
  const corner = Math.min(r, mix(4, r, s2(Math.min(1, u * 1.6))));
  const shape = (more) => (c) => c.roundRect(x - r - more, y - half - more, 2 * (r + more), 2 * (half + more), corner + more);
  if (soft) form(ctx, (c) => c.roundRect(x - r * 0.97, y - half + r * 0.07, 2 * r, 2 * half, corner), '#6b3f38');
  form(ctx, shape(0), TAPE.base, (c) => { c.save(); c.translate(x, y); c.rotate(-Math.PI / 2); c.drawImage(cloth(), -8 * r, -r, 16 * r, 2 * r); c.restore(); },
    sh(x - 1.13 * r, 0, x - 0.4 * r, 0, TAPE.lit, 0.8 * (1 - u)), sh(x + 1.07 * r, 0, x + 0.4 * r, 0, TAPE.dark, 0.6 * (1 - u)), sh(x - r, y - r, x + r * 0.2, y + r * 0.2, TAPE.lit, 0.85 * u), sh(x + r, y + r, x, y, TAPE.dark, 0.6 * u));
  ctx.save();
  ctx.beginPath();
  shape(0)(ctx);
  ctx.clip();
  ctx.fillStyle = TAPE.ink;
  if (u < 1) for (let i = -14; i <= 14; i++) { // the ticks of the tape, they gather round the rim
    const tall = r * (i % 5 === 0 ? 0.34 : 0.18) * (1 - s2(u));
    ctx.fillRect(x - r, y + i * 0.4 * r - 2, tall, 4);
    ctx.fillRect(x + r - tall, y + i * 0.4 * r - 2, tall, 4);
  }
  ctx.restore();
  if (u > 0.02) for (let i = 0; i < 40; i++) {
    const a = (i / 40) * 2 * Math.PI;
    const [far, tall] = [r * 0.97, r * (i % 5 === 0 ? 0.13 : 0.075) * s2(u)];
    form(ctx, limb([[x + Math.cos(a) * far, y + Math.sin(a) * far], [x + Math.cos(a) * (far - tall), y + Math.sin(a) * (far - tall)]], [r * 0.012, r * 0.012], 4), TAPE.ink);
  }
  if (shown > 0) form(ctx, (c) => c.arc(x, y, r * 0.8, 0, 7), null, (c) => type(c, '16', x, y + r * 0.37 + r * 1.5 * (1 - shown), { size: r * 1.08, align: 'center', color: TAPE.ink }));
}
const back = () => memo('2a behind the arm', () => art('2a behind the arm', W + 120, H + 120, (c) => {
  c.drawImage(litPlate('behind the arm', W + 120, H + 120, [1240, 240], 640, [[0, '#0f2e3c'], [0.4, '#2a6c6c'], [0.75, '#7fbf9f'], [1, '#e4f0c4']], { low: 0.08, high: 0.93, seed: 163 }), 0, 0);
  c.translate(60, 60);
  form(c, box(-60, 520, W + 120, 14), '#1a4a54', sh(0, 518, 0, 534, '#b9e6c0', 0.5));
}));
/** You hold it out to us, the hand a little higher than the shoulder: turned by TILT round the plaster. Along it runs its own x, upper and lower are its edges */
const TILT = 0.2;
const tilted = (ctx, paint) => {
  ctx.save();
  ctx.translate(PLASTER.x, PLASTER.y);
  ctx.rotate(TILT);
  ctx.translate(-PLASTER.x, -PLASTER.y);
  paint(ctx);
  ctx.restore();
};
const upper = (x) => 292 - 26 * Math.cos((x - 1180) / 330) + (x < 700 ? (700 - x) * 0.09 : 0);
const lower = (x) => 652 + 18 * Math.cos((x - 1150) / 380) - (x < 700 ? (700 - x) * 0.1 : 0);
const bareArm = () => memo('2a bare arm', () => art('2a bare arm', W + 320, 620, (c) => {
  const [base, light, dark] = WHO.you.look.skin;
  c.translate(160, -180);
  const xs = Array.from({ length: 45 }, (_, i) => -140 + i * 38); // it ends inside the sleeve
  form(c, [...xs.map((x) => [x, upper(x)]), ...xs.slice().reverse().map((x) => [x, lower(x)])], base,
    sh(0, 230, 0, 430, light, 0.7), sh(0, 710, 0, 430, dark, 0.95), sh(-140, 0, 420, 0, dark, 0.35));
  form(c, limb([[420, 540], [640, 572], [900, 580]], [3, 12, 3]), null, sh(0, 610, 0, 540, dark, 0.35)); // the muscle
  form(c, limb([[210, 372], [240, 440], [226, 520]], [2, 6, 2]), null, sh(200, 0, 250, 0, dark, 0.4)); // the crook of the arm
}));
/** The sleeve, pushed up to x: a thick roll, behind it the coat as far as the shoulder */
function sleeve(ctx, x) {
  const [base, light, dark] = WHO.you.look.coat;
  const [top, foot] = [upper(x) - 28, lower(x) + 30];
  const middle = (top + foot) / 2;
  form(ctx, (c) => blob(c, [[x + 40, top - 4], [1500, top - 26], [1660, top + 20], [1740, middle - 20], [1690, foot + 10], [1520, foot + 34], [x + 40, foot + 4]]), base, sh(0, top - 70, 0, top + 190, light, 0.8), sh(0, foot + 60, 0, foot - 190, dark, 0.8));
  for (const [dx, deep] of [[170, 18]]) form(ctx, limb([[x + dx, top - 2], [x + dx + deep, middle], [x + dx - 10, foot + 8]], [3, 12, 4]), dark, sh(x + dx + 20, 0, x + dx, 0, light, 0.6));
  for (const [dx, w] of [[78, 44], [28, 46]]) form(ctx, limb([[x + dx, top - 20], [x + dx - 12, top + 50], [x + dx - 16, middle], [x + dx - 12, foot - 50], [x + dx, foot + 20]], [w * 0.6, w, w * 1.04, w, w * 0.6]), base, sh(x + dx - w * 1.2, 0, x + dx, 0, light, 0.8), sh(x + dx + w, 0, x + dx + w * 0.2, 0, dark, 0.7), sh(0, foot + 40, 0, foot - 160, dark, 0.7));
}
const when = (s) => ({ hold: s.w('hold'), arm: s.w('arm'), number: s.w('number'), sixteen: s.w('sixteen') });
/** The arm breathes a little, and lies still when the plaster has to be in its exact place */
const endOf = (s) => Math.min(s.b, s.T.MR(3)); // the break comes at the cut
const liftOf = (t, s) => 5 * osc(t, 1, 1) * (1 - s2(lin(endOf(s) - 0.6, endOf(s) - 0.05, t)));
export function yourArm(ctx, t, s, { strip = true } = {}) {
  const w = when(s);
  const end = endOf(s);
  form(ctx, ALL, '#0f2e3c');
  const k = mix(1.1, 1, s2(lin(s.a - 0.4, end - 0.02, t))); // draws back to the plaster's exact place
  ctx.save();
  ctx.translate(PLASTER.x, PLASTER.y);
  ctx.transform(k, 0, 0, k, 0, 0);
  ctx.translate(-PLASTER.x, -PLASTER.y);
  const deep = (k - 1) * 260;
  ctx.drawImage(back(), -60 + deep, -60);
  halo(ctx, 1240, 180, 560, '#fff0c0', 0.3, { grain: 0.1 });
  // in front, half out of the picture, the roll it was torn from
  form(ctx, box(-160, 984, W + 320, 200), '#17424c', sh(0, 978, 0, 1040, '#b9e6c0', 0.55));
  contact(ctx, 330 + deep, 1064, 300, '#071c28', 0.8, 0.12);
  coil(ctx, 330 + deep, 906, 166, 0.4, { light: [1, -1] });
  // your arm leads to you: you look at it once, and then away, on purpose
  const away = s2(lin(w.arm - 0.25, w.arm + 0.35, t));
  personF(ctx, 1758, 2350, 2260, { t, look: WHO.you.look, hair: WHO.you.hair, arms: 'none', turn: mix(-0.62, 0.86, away), nod: mix(-0.3, 0.35, away) + 0.05 * osc(t, 1, 2), l: 0.8, r: 0.4 });
  ctx.translate(0, liftOf(t, s));
  tilted(ctx, (c) => c.drawImage(bareArm(), -160, 180));
  if (strip) {
    const u = roundness(t, w);
    ctx.save();
    ctx.translate(PLASTER.x, PLASTER.y);
    ctx.rotate(TILT * (1 - u)); // a strip lies across the arm, the round plaster has its number upright
    disc(ctx, 0, 0, PLASTER.r, { u, shown: xo(lin(w.sixteen - 0.3, w.sixteen + 0.02, t)) });
    ctx.restore();
  }
  const edge = kf(t, [[w.hold - 0.5, 600], [w.hold - 0.2, 820, s2], [w.hold - 0.14, 820], [w.hold + 0.24, 1386, s2]]) + 8 * osc(t, 1, 3);
  tilted(ctx, (c) => sleeve(c, edge));
  // the line waits above it, curious, and does not touch
  const comes = xo(lin(w.number - 0.1, w.number + 0.5, t));
  if (comes > 0) {
    const tip = [PLASTER.x + 26 * osc(t, 1, 0, 1.6), 250 - 190 * (1 - comes)];
    const spine = Array.from({ length: 24 }, (_, i) => { const v = i / 23; return [tip[0] + 150 * (1 - v) ** 1.6 + 20 * Math.sin(v * 3 + t * 3) * (1 - v), -130 + (tip[1] + 130) * v]; });
    halo(ctx, tip[0], tip[1] + 40, 230, LINE.base, 0.5 * comes, { grain: 0.2 });
    line(ctx, spine, { t, w: 9, alive: 1 });
  }
  ctx.restore();
}
const roundness = (t, w) => s2(lin(w.number - 0.36, w.number + 0.1, t));
/** 2.29 → 2.30: the tape turns upright and lies down round your upper arm */
export function roundTheArm(ctx, u, { t, s }, next) {
  const share = q4(u);
  const x = -(W + 40) * share;
  const [old, fresh] = [sheet(0, (c) => feetToDays(c, t, s, { tape: false })), sheet(1, (c) => yourArm(c, t, next, { strip: false }))];
  ctx.drawImage(old, x, 0);
  ctx.drawImage(fresh, x + W + 40, 0);
  form(ctx, box(x + W - 10, -60, 60, H + 120), '#0f2e3c', sh(x + W - 12, 0, x + W + 30, 0, '#b9e6c0', 0.5));
  // the strip: full width → upright, as long as the arm is thick. In the end it is the one that lies on the arm
  const k = mix(1.1, 1, s2(lin(next.a - 0.4, endOf(next) - 0.02, t)));
  const long = mix(1300, LONG * k, s2(lin(0.2, 1, u)));
  const lets = lin(0, 0.5, u) ** 1.6;
  holding(ctx, t, s, 'behind', lets);
  ctx.save();
  const foot = PLASTER.y + liftOf(t, next) * k;
  const across = TILT * (1 - roundness(t, when(next)));
  ctx.translate(mix(BAND.x, PLASTER.x, share), mix(BAND.y + 4 * osc(t), foot, share));
  ctx.rotate(mix(BAND.tilt, across - Math.PI / 2, s2(u)));
  ctx.transform(k ** share, 0, 0, k ** share, 0, 0);
  contact(ctx, 0, 40, long, '#0a0c26', 0.4 * s2(lin(0, 0.3, u)) * (1 - share), 0.2);
  band(ctx, long / k ** share, pullOf(t, s));
  const word = 1 - s2(lin(0, 0.45, u));
  if (word > 0.02) { ctx.save(); ctx.transform(1, 0, 0, word, 0, 0); unitWord(ctx, 0, 1); ctx.restore(); }
  ctx.restore();
  holding(ctx, t, s, 'before', lets);
  const lies = s2(lin(0.7, 0.95, u)); // the last bit of the way it takes on the light of the arm
  if (lies <= 0) return;
  // the plaster goes along with the strip: same place, same turn, same length, so there is only ever one
  ctx.save();
  ctx.globalAlpha *= lies;
  ctx.translate(mix(BAND.x, PLASTER.x, share), mix(BAND.y + 4 * osc(t), foot, share));
  ctx.rotate(mix(BAND.tilt, across - Math.PI / 2, s2(u)) + Math.PI / 2);
  ctx.transform(k ** share, 0, 0, long / LONG, 0, 0);
  disc(ctx, 0, 0, PLASTER.r, { u: roundness(t, when(next)), shown: 0 });
  ctx.restore();
}
