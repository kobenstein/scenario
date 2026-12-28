// Place 19, row 2.14: at the washbasin you hold the tablet against the lamp. In it a tiny right hand says that it is the right one. You swallow it.
import {
  art, clamp, form, H, halo, kf, limb, lin, memo, mix, osc, personS, q4, s2, scaled, sh, W,
} from '../../../../bausatz/index.mjs';
import { aim, hand, handAt, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { WHO } from './look.mjs';
import { ALL, box, contact, litPlate, sheet, swing } from './s2a_parts.mjs';

const LAMP = [1240, 210];
const tiles = () => memo('2a tiles', () => art('2a tiles', W + 120, H + 120, (c) => {
  c.drawImage(litPlate('tile light', W + 120, H + 120, [LAMP[0] + 60, LAMP[1] + 100], 620, [[0, '#0d2f38'], [0.35, '#1f6460'], [0.7, '#5fa98a'], [1, '#d8e6b4']], { low: 0.1, high: 0.84, power: 1.3, seed: 101 }), 0, 0);
  c.strokeStyle = 'rgba(8,38,44,.42)';
  c.lineWidth = 5;
  for (let i = 0; i < 10; i++) { c.beginPath(); c.moveTo(0, 60 + i * 132); c.lineTo(W + 120, 60 + i * 132); c.stroke(); }
  for (let row = -1; row < 10; row++) for (let i = 0; i < 13; i++) { const x = i * 176 + (row % 2 ? 88 : 0); c.beginPath(); c.moveTo(x, 60 + row * 132); c.lineTo(x, 192 + row * 132); c.stroke(); }
}));
const basin = () => memo('2a basin', () => art('2a basin', 1300, 420, (c) => {
  form(c, (q) => { q.moveTo(30, 96); q.lineTo(1300, 96); q.lineTo(1300, 420); q.lineTo(300, 420); q.quadraticCurveTo(70, 330, 30, 96); }, '#c9d2c0', sh(300, 60, 460, 260, '#fffdf0', 0.8), sh(200, 460, 420, 200, '#4c6a72', 0.85));
  form(c, (q) => q.roundRect(8, 60, 1400, 50, 24), '#e8eadb', sh(0, 50, 0, 96, '#ffffff', 0.9), sh(0, 124, 0, 92, '#7a9390', 0.8));
  // tap
  form(c, limb([[1010, 70], [1010, -60], [980, -112], [900, -118], [862, -84], [858, -50]].map(([x, y]) => [x, y + 0]), [22, 20, 19, 18, 17, 16]), '#a9b6bd', sh(1040, 0, 980, 0, '#3d5468', 0.7), sh(0, -140, 0, -90, '#ffffff', 0.9));
}));
/** The glass of water, foot at (x, y), h high. It becomes the plastic bottle in the next row */
export const GLASS = { x: 1330, y: 868, h: 250 };
export function waterGlass(ctx, t, { x, y, h, slim = 1 } = GLASS) {
  const [a, b] = [h * 0.24 * slim, h * 0.3 * slim];
  const body = (p, q) => [[x - mix(a, b, q), y - h * q], [x + mix(a, b, q), y - h * q], [x + mix(a, b, p), y - h * p], [x - mix(a, b, p), y - h * p]];
  contact(ctx, x, y + 4, h * 0.42, '#12303a', 0.6, 0.14);
  form(ctx, body(0, 1), null, (c) => { c.globalAlpha *= 0.22; sh(x - b, 0, x + b, 0, '#ffffff', 1)(c); });
  form(ctx, body(0.05, 0.7), '#6fb7a8', sh(x - b, 0, x + b * 0.5, 0, '#f2fff2', 0.75), sh(x + b, y, x, y - h * 0.4, '#1f5f68', 0.6));
  form(ctx, (c) => c.ellipse(x, y - h * 0.7, b * 0.9, h * 0.035 + 1.5 * osc(t), 0, 0, 7), '#d9f5e4', sh(x + b, 0, x - b, 0, '#7fc0b0', 0.7));
  for (const side of [-1, 1]) form(ctx, limb([[x + side * a, y - 2], [x + side * b, y - h]], [3, 2]), '#f0fff6');
  form(ctx, limb([[x - a * 0.74, y - h * 0.12], [x - b * 0.8, y - h * 0.9]], [2, 5]), '#ffffff');
  form(ctx, limb([[x - a, y - 3], [x + a, y - 3]], [6, 6]), '#d6efe2');
}

const thumbUp = () => memo('2a thumb in the tablet', () => art('2a thumb in the tablet', 400, 400, (c) => hand(c, 196, 214, 330, { look: WHO.you.look, side: 'right', pose: POSE.thumb, yaw: 12, pitch: 0.6, roll: -84, sleeve: false, l: 0.9, r: 0.5, top: 0.7, elbow: [640, 260] }), 2));
/** A round tablet against the light. body 0..1 = how much of it is chalk already, else one looks through it */
export function tablet(ctx, x, y, r, { body = 1, inside = 1, glow = 1 } = {}) {
  if (glow > 0) halo(ctx, x, y, r * 1.9, '#fff0c0', 0.6 * glow, { grain: 0 });
  ctx.save();
  ctx.globalAlpha *= body;
  form(ctx, (c) => c.arc(x, y, r, 0, 7), '#e9e2c6', sh(x + r * 0.9, y - r * 1.1, x - r * 0.2, y + r * 0.2, '#fffdf2', 0.95), sh(x - r * 0.9, y + r * 1.1, x + r * 0.1, y - r * 0.1, '#b48f74', 0.6));
  form(ctx, (c) => { c.arc(x, y, r * 0.88, 0, 7); }, '#efe8cc', sh(x - r * 0.8, y - r * 0.8, x + r * 0.2, y + r * 0.2, '#a98a78', 0.35), sh(x + r, y + r, x, y, '#ffffff', 0.7));
  ctx.restore();
  if (inside > 0) {
    ctx.save();
    ctx.globalAlpha *= inside;
    ctx.beginPath();
    ctx.arc(x, y, r * 0.87, 0, 7);
    ctx.clip();
    ctx.drawImage(thumbUp(), x - r * 0.86, y - r * 0.9, r * 1.72, r * 1.72);
    ctx.restore();
  }
}

// ── the picture ──
const YOU = { x: 560, y: 2150, h: 2020 };
const UNIT = YOU.h / 1000;
const LIFTED = [1010, 372]; // the tablet against the lamp
const LIPS = [652, 326]; // your mouth with the head laid back
const MOUTH = [748, 382]; // there your fingers stop and let the tablet go
const RESTS = [1126, 846]; // on the rim of the basin
const SIZE = 400;
const R = 58;

const when = (s) => ({ lot: s.w('a lot'), one: s.w('the one'), swallow: s.w('swallows'), pill: s.w('the pill') });
/** Where the glass stands on the screen at time t: { x, y, h } */
export const glassAt = (t, s) => { const { k, at } = camera(t, s); return { x: at[0] + (GLASS.x - LIFTED[0]) * k, y: at[1] + (GLASS.y - LIFTED[1]) * k, h: GLASS.h * k }; };
/** The camera: it begins close to the tablet and draws back */
function camera(t, s) {
  const back = s2(lin(s.a + 0.58, s.a + 1.3, t)); // only when the way in is over
  const k = mix(5.1, 1 + 0.03 * lin(s.a + 1, s.b, t), back ** 0.55);
  return { k, at: [mix(960, LIFTED[0], back), mix(540, LIFTED[1], back)], back };
}
export function basinMirror(ctx, t, s, { glass = true } = {}) {
  const w = when(s);
  const { k, at } = camera(t, s);
  form(ctx, ALL, '#1f6460');
  const goes = s2(lin(w.swallow - 0.42, w.swallow - 0.02, t)); // to the mouth
  const down = s2(lin(w.swallow + 0.14, w.swallow + 0.86, t));
  const nod = 0.2 * Math.sin(Math.PI * lin(w.lot + 0.2, w.lot + 0.52, t)) + 0.16 * Math.sin(Math.PI * lin(w.lot + 0.56, w.lot + 0.86, t));
  const back = kf(t, [[w.swallow - 0.3, 0], [w.swallow + 0.1, 1, s2], [w.pill + 0.1, 1], [w.pill + 0.45, 0, s2]]);
  scaled(ctx, at[0] - LIFTED[0] * k, at[1] - LIFTED[1] * k, k, (c) => {
    c.drawImage(tiles(), -60, -60);
    // the lamp: one round bulb on a brass arm
    form(c, limb([[1240, -80], [1240, 90]], [11, 11]), '#8a6a34', sh(1256, 0, 1236, 0, '#ffe2a0', 0.8));
    form(c, (q) => { q.moveTo(1190, 128); q.quadraticCurveTo(1240, 60, 1290, 128); }, '#b48a42', sh(0, 70, 0, 128, '#fff0c0', 0.8));
    halo(c, ...LAMP, 560, '#ffe9b0', 0.7, { grain: 0.1 });
    form(c, (q) => q.arc(...LAMP, 88, 0, 7), '#fff6d6');
    c.drawImage(basin(), 960, 806);

    // the hand with the tablet, on the way to the lamp, to the mouth and down to the rim of the basin, where it rests beside the glass
    const target = down > 0 ? swing(MOUTH, RESTS, down, 60) : swing([LIFTED[0], LIFTED[1] + 3 * osc(t) * lin(s.a + 0.6, s.a + 1.2, t)], MOUTH, goes, 60);
    const options = { look: WHO.you.look, pose: mixPose(POSE.fine, POSE.rest, down), yaw: mix(mix(38, 34, goes), 172, down), pitch: 0.6, roll: mix(mix(24, -26, goes), 92, down), t, l: 0.2, r: 0.9, top: 0.7, shade: 0.7 };
    const [hx, hy] = aim(target, 'grip', SIZE, options);
    const inMouth =s2(lin(0.86, 1, goes)); // from here on it goes in between the lips: behind the outline of the face
    const { x: gx, y: gy } = handAt(hx, hy, SIZE, options).grip;
    const holds = () => tablet(c, mix(gx, LIPS[0], inMouth), mix(gy, LIPS[1], inMouth), R * mix(1, 0.5, goes), { glow: 1 - goes, inside: 1 - goes });
    if (inMouth > 0 && down <= 0) holds();
    const body = [YOU.x - 20 * back, YOU.y];
    const lean = 0.05 - 0.05 * back;
    personS(c, ...body, YOU.h, { t, look: WHO.you.look, hair: WHO.you.hair, arms: 'none', lean, nod: nod - 0.3 * back, l: 0.2, r: 1, shade: 0.55, front: 0.4 });
    // the pill goes down: a light under the skin and the coat shows where it is
    const sinks = lin(w.swallow + 0.14, w.pill + 0.42, t);
    if (sinks > 0 && sinks < 1) halo(c, mix(YOU.x + 40, YOU.x + 10, sinks), mix(450, 1160, sinks ** 1.3), 120, '#fff0c0', 0.8 * Math.sin(Math.PI * sinks) ** 0.5, { grain: 0.1 });
    const shoulder = [body[0] - 14 * UNIT, body[1] - 758 * UNIT];
    const reach = Math.hypot(hx - shoulder[0], hy - shoulder[1]);
    const elbow = [mix(shoulder[0], hx, 0.46) + 60 + 40 * goes * (1 - down), Math.max(shoulder[1] + 210, mix(shoulder[1], hy, 0.5) + clamp(560 - reach * 0.45, 120, 420))];
    form(c, limb([shoulder, elbow], [96, 86]), WHO.you.look.coat[0], sh(shoulder[0] - 150, elbow[1], shoulder[0] + 60, elbow[1] - 80, WHO.you.look.coat[2], 0.8), sh(0, elbow[1] - 260, 0, elbow[1] - 60, WHO.you.look.coat[1], 0.45));
    form(c, (q) => q.arc(...elbow, 86, 0, 7), WHO.you.look.coat[0], sh(elbow[0] - 60, elbow[1] + 100, elbow[0], elbow[1], WHO.you.look.coat[2], 0.8));
    if (down > 0) contact(c, hx + 10, 872, 150 * down, '#12303a', 0.5 * s2(lin(0.7, 1, down)), 0.12);
    hand(c, hx, hy, SIZE, { ...options, elbow });
    if (inMouth <= 0) holds();
    if (glass) waterGlass(c, t);
  });
}

/** The tiny hand between floating (0) and thumb up (1), in a box of `size` px round (x, y) */
function turning(ctx, x, y, size, u, r) {
  const way = mix(Math.PI / 2, 0.115, u); // the arm turns with it and always reaches beyond the rim
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, 7);
  ctx.clip();
  hand(ctx, x - mix(4 / 240, 4 / 400, u) * size, y + mix(4 / 240, (14 - 9) / 400, u) * size, mix(186 / 240, 330 / 400, u) * size, {
    look: WHO.you.look, side: 'right', pose: mixPose(POSE.spread, POSE.thumb, u), yaw: mix(2, 12, u), pitch: 0.6, roll: -84 * u, sleeve: false, l: 0.9, r: mix(0.4, 0.5, u), top: mix(0.6, 0.7, u), elbow: [x + 4 * size * Math.cos(way), y + 4 * size * Math.sin(way)],
  });
  ctx.restore();
}

/** 2.13 → 2.14: into the last glass. Behind its hand the tablet comes towards us until its chalk is everywhere, the hand puts its thumb up, and the tablet goes back between your fingers. [hx, hy, size] = that hand at the end of 2.13 */
export function intoTheGlass(ctx, u, { before, after }, [hx, hy, size]) {
  const share = q4(u);
  const k = mix(1, (296 * 1.72) / size, share) * (1 + 0.8 * Math.sin(Math.PI * u) ** 2); // in the middle the hand is largest
  const [x, y] = [mix(hx, 960, share), mix(hy, 540, share)];
  const full = 0.52; // here the chalk fills the picture and what lies behind it changes
  const wide = 1340;
  const r = u < full ? wide * s2(lin(0.06, full, u)) ** 1.3 : mix(wide, 296, s2(lin(full, 1, u)) ** 0.8);
  if (u < full) scaled(ctx, x - hx * k, y - hy * k, k, (c) => c.drawImage(sheet(0, before), 0, 0));
  else ctx.drawImage(sheet(1, after), 0, 0);
  if (r < 2) return;
  tablet(ctx, x, y, r, { inside: 0, glow: 0 });
  const still = s2(lin(0.9, 1, u)); // in the end it is exactly the one in the tablet
  if (still < 1) turning(ctx, x, y, size * k, s2(lin(0.3, 0.92, u)), r * 0.87);
  if (still <= 0) return;
  ctx.save();
  ctx.globalAlpha *= still;
  tablet(ctx, x, y, r, { body: 0, glow: 0 });
  ctx.restore();
}
