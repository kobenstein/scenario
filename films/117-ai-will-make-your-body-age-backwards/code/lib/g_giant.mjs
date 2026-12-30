// S.62 to S.69: the giant that finds its place again, hundreds of them up to the horizon, the key that folds into a button, and the two of you under the stars.
import { art, blob, circlePts, clamp, dress, form, halo, lin, mix, morph, personF, resample, s2, scaled, type } from '../../../../bausatz/index.mjs';
import { channelNote } from './d_note.mjs';
import { blot, chance, crownTree, faded, hills, lay, motes, scenery, smooth, step, TAU, tone } from './g_kit.mjs';
import { giantSide } from './g_side.mjs';
import { body, fade, giantFront, hoop, ribbon, rim, you } from './signs.mjs';

const NIGHT = [[0, '#0f1450'], [0.35, '#232472'], [0.62, '#4a3a90'], [0.85, '#8a5a9c'], [1, '#c88a9c']];
const DAWN = [[0, '#4a4498'], [0.3, '#8a64b0'], [0.56, '#e0948f'], [0.8, '#ffc483'], [1, '#fff2c0']];

// ── S.62, S.63 ──
const SITS = { x: 800, y: 984, h: 880 };
/** The land around the old giant, once at night and once in the morning */
const plainLand = (ctx, key, stops, [x, y], rows, base) => scenery(ctx, key, (c) => {
  lay(c, x, y, 900, stops, { base, seed: 281, flat: 0.62 });
  hills(c, rows, [x, y]);
});
/**
 * The bent giant with the dark key in the night. ring 0..1 = the hoop comes down around its chest, gone 0..1 = its light has faded, laid 0..1 = the ribbon finds in, flare 0..1 = the key burns, up 0..1 = it straightens, dawn 0..1, nod 0..1 = you look up
 */
export function oldGiant(ctx, t, { ring, gone = 0, laid, flare, up, dawn, nod }) {
  plainLand(ctx, 'old night', NIGHT, [1660, 700], [[700, 720, 660, '#2c2c80', '#a8709c'], [800, 770, 780, '#232470', '#7a5a9c'], [930, 920, 900, '#1a1c5c', '#5a4a94']], 0.1);
  const stars = chance(31, 180);
  ctx.save();
  ctx.fillStyle = '#fff3d8';
  for (let i = 0; i < 60; i++) { ctx.globalAlpha = (1 - dawn) * (0.35 + 0.5 * Math.abs(Math.sin(t * (0.5 + stars[i * 3 + 2]) + i))); ctx.beginPath(); ctx.arc(stars[i * 3] * 1920, stars[i * 3 + 1] * 520, 1.6 + 2.2 * stars[i * 3 + 2], 0, 7); ctx.fill(); }
  ctx.restore();
  if (dawn > 0) {
    faded(ctx, dawn, (c) => {
      scenery(c, 'old dawn sky', (q) => lay(q, 1660, 640, 1050, DAWN, { base: 0.12, seed: 282, flat: 0.7 }));
    });
    faded(ctx, s2(clamp(dawn * 2 - 0.9)), (c) => form(c, circlePts(1660, mix(800, 596, dawn), 84, 80), '#fff6cc', fade(1660, 720, 1660, 520, '#ffd070', 0.6)));
    halo(ctx, 1660, mix(800, 596, dawn), 620, '#ffe6a0', 0.8 * dawn, { grain: 0.35 });
    faded(ctx, dawn, (c) => scenery(c, 'old dawn land', (q) => hills(q, [[700, 720, 660, '#a8709c', '#ffdc9c'], [800, 770, 780, '#7a62a8', '#ffcf90'], [930, 920, 900, '#5a4a98', '#ffc488']], [1660, 560])));
  }
  const sway = 4 * Math.sin(t * 0.9);
  const burst = Math.sin(Math.PI * clamp(flare * 0.45 + up * 0.55)) * flare; // the key swells while it flares up and settles again
  const { x, y, h } = SITS;
  blot(ctx, x + 120, y + 6, 640, 50, '#12124a', 0.75);
  const keyAt = [x + mix(214, 168, up), y - mix(404, 486, up)]; // about where its chest is, for the back half of the hoop
  const [hx, hy, r] = [keyAt[0] - 70, mix(-260, keyAt[1] + 20, s2(ring)), 350];
  if (flare > 0) {
    halo(ctx, x + 170, keyAt[1], 1000 + 60 * Math.sin(t * 2), '#ffcf60', 0.8 * flare, { grain: 0.35 });
    faded(ctx, 0.55 * flare, (c) => rays(c, t, x + 170, keyAt[1]));
  }
  if (ring > 0 && gone < 1) hoop(ctx, hx, hy, r, { part: 'back', tilt: 0.24, lit: 1 - gone, t, thick: 0.06 });
  const places = giantSide(ctx, x, y + sway * 0.3, h, { t, pose: 'sit', up, key: flare, press: 0.2 + 0.5 * laid, swell: 1 + 0.28 * burst, arm: 'knee', nod: mix(0.75, -0.35, up), aura: 1 - 0.55 * dawn });
  const [kx, ky] = places.key;
  // the ribbon hangs loose, then it is drawn in where it belongs
  if (laid < 1) {
    const long = 1 - s2(laid);
    const hang = [[0, 0], [16, 70], [26, 140], [64, 200], [130, 230], [178, 286], [190, 360], [198, 430], [250, 468]]; // over belly and thigh to the ground, where it curls
    const points = hang.map(([dx, dy], i) => { const v = i / 8; return [kx + 14 + (dx + 16 * v * Math.sin(v * 4 - t * 1.7)) * long, ky + 4 + (dy - 60 * Math.sin(Math.PI * v) * laid) * long]; });
    if (long > 0.04) ribbon(ctx, points, 34, { lit: 0.55 + 0.45 * ring });
  }
  if (flare > 0) halo(ctx, kx, ky, 330 + 30 * Math.sin(t * 2) + 260 * burst, '#ffe08a', 0.85 * flare, { grain: 0.35 });
  if (ring > 0 && gone < 1) hoop(ctx, hx, hy, r, { part: 'front', tilt: 0.24, lit: 1 - gone, t, thick: 0.06, scan: 0.5 * (1 - laid) * clamp(ring * 3 - 2), scanDepth: 0.5 });
  // you at its knee
  const [px, py] = [places.knee[0] + 138, y + 4];
  blot(ctx, px + 10, py + 2, 130, 16, '#12124a', 0.7);
  you(ctx, px, py, 300, { t, yaw: -0.86, age: 60, stoop: mix(0.24, 0.02, up), lean: -26 * (1 - up), nod: mix(-0.1, 0.75, nod), arms: { r: [mix(214, 90, up), 60, mix(640, 540, up)], l: 'down' }, l: 0.25 + 0.75 * flare, r: 0.3 + 0.7 * dawn, top: 0.4 + 0.4 * dawn, shade: 0.7, dark: step(0.45 * (1 - Math.max(flare, dawn)), 6) });
  if (dawn > 0) motes(ctx, t, { x: 200, y: 100, w: 1600, h: 800 }, 40, '#fff0b8', 1.5 * dawn);
}

/** Rays of light around the key at (x, y), painted once, they turn a little */
const RAYS = 1180;
function rays(c, t, x, y) {
  const star = art('g rays', 2 * RAYS, 2 * RAYS, (q) => {
    q.translate(RAYS, RAYS);
    for (let i = 0; i < 15; i++) {
      const a = -2.75 + i * 0.35;
      const [wide, r] = [0.055 + 0.018 * Math.sin(i * 2.3), RAYS * (0.86 + 0.14 * Math.sin(i * 1.7))];
      const at = (angle, d) => [d * Math.cos(angle), d * Math.sin(angle)];
      form(q, [at(a - wide, 60), at(a - wide, RAYS), at(a + wide, RAYS), at(a + wide, 60)], null, fade(...at(a, 100), ...at(a, r), '#fff0b0', 0.9, 1.3));
    }
  });
  c.save();
  c.translate(x, y);
  c.rotate(0.035 * Math.sin(t * 0.8));
  c.drawImage(star, -RAYS, -RAYS);
  c.restore();
}

// ── S.64 to S.66 ──
const HORIZON = 322;
const DEPTHS = [1, 0.75, 0.57, 0.44, 0.345, 0.27, 0.212, 0.168, 0.133, 0.106, 0.085, 0.068];
const COATS = [['plum', 'brown', '#cdd5ef'], ['slate', 'tan', '#5a3a5c'], [['#3f8f8a', '#c8f0d8', '#23506a'], 'deep', '#1c1440'], [['#c46a4a', '#ffd8b0', '#6a2f52'], 'light', '#8a4a34']];
/** One giant of the crowd with its human, painted once: kind 0..3, lit false | true, big = for the first rows */
const pairArt = (kind, lit, big) => art(`g pair ${kind} ${lit} ${big}`, big ? 640 : 160, big ? 400 : 100, (c) => {
  c.scale(big ? 1 : 0.25, big ? 1 : 0.25);
  giantFront(c, 300, 372, 330, { t: 0, pose: 'sit', up: lit ? 1 : 0.05, key: lit ? 1 : 0, aura: lit ? 0.4 : 0.9 });
  const [coat, skin, hair] = COATS[kind];
  personF(c, 566, 384, 128, { look: dress(coat, skin, { hair }), hair: ['bob', 'short', 'curl', 'bun'][kind], turn: -0.8, nod: 0.5, l: lit ? 1 : 0.3, r: 0.3, shade: 0.6 });
}, big ? 1.4 : 1.6);
/** All of them: [x, y, scale, kind, order 0..1], far to near. order = when the light reaches it */
const CROWD = DEPTHS.flatMap((s, row) => {
  const gap = 486 * s;
  const half = Math.ceil(1100 / gap);
  return Array.from({ length: 2 * half + 1 }, (_, i) => {
    const x = 1130 + (i - half + (row % 2 ? 0.5 : 0)) * gap;
    const far = clamp((1 - s) * 0.86 + Math.abs(x - 1130) / 5200);
    return [x, HORIZON + 640 * s + 30 * s * Math.sin(x * 0.004 + row * 1.7), s, (i * 3 + row) % 4, far, row === 0 && i === half];
  });
}).filter(([x]) => x > -160 && x < 2100).reverse();
export const FIRSTKEY = [1130 + 14, HORIZON + 640 - 194, 150]; // its key: middle and width
/** Over the shoulder of your giant. wave −0.1 … 1.2 = how far the light has come, first 0..1 = only the first one burns, turn 0..1 = you turn to us */
export function everyone(ctx, t, { wave, first, turn }) {
  const day = clamp(wave);
  scenery(ctx, 'crowd night', (c) => {
    lay(c, 1130, HORIZON + 40, 900, NIGHT, { base: 0.14, seed: 283, flat: 0.6 });
    hills(c, [[316, 300, 326, '#4a3f94', '#b07aa8'], [420, 400, 440, '#3a3688', '#8a64a8'], [600, 570, 620, '#2c2c7c', '#6a5098'], [830, 790, 840, '#22246c', '#5a4694']], [1130, HORIZON - 30]);
  });
  if (day > 0) faded(ctx, s2(day), (c) => scenery(c, 'crowd day', (q) => {
    lay(q, 1130, HORIZON + 10, 1000, DAWN, { base: 0.2, seed: 284, flat: 0.62 });
    hills(q, [[316, 300, 326, '#b884ac', '#ffe6b0'], [420, 400, 440, '#9a74b0', '#ffd8a0'], [600, 570, 620, '#7d62a8', '#ffc890'], [830, 790, 840, '#66519c', '#f7b48c']], [1130, HORIZON - 40]);
  }));
  halo(ctx, 1130, HORIZON, 760, '#ffe0a0', 0.25 + 0.6 * day, { grain: 0.35 });
  for (const [x, y, s, kind, far, isFirst] of CROWD) {
    const big = s > 0.3;
    const at = [x - 300 * s, y - 372 * s, 640 * s, 400 * s];
    const on = isFirst ? first : s2(clamp((wave - far) / 0.13));
    if (on < 1) ctx.drawImage(pairArt(kind, false, big), ...at);
    if (on > 0) {
      if (s > 0.12) halo(ctx, x, y - 170 * s, 330 * s, '#ffc855', 0.6 * on, { grain: s > 0.4 ? 0.35 : 0 });
      faded(ctx, on, (c) => c.drawImage(pairArt(kind, true, big), at[0], at[1] - (on < 1 ? 14 * s * Math.sin(Math.PI * on) : 0), at[2], at[3]));
    }
  }
  shoulder(ctx, t, { day, turn });
}
/** A stretch of an outline that is not closed, for rim() */
const open = (points) => (q) => blob(q, points, { close: false });
/** Head and shoulder of your giant from behind, in front at the left, and you on it */
function shoulder(ctx, t, { day, turn }) {
  const up = 5 * Math.sin(t * 0.9);
  const back = smooth([[-200, 700 + up, 1], [120, 690 + up], [360, 720 + up], [560, 794 + up], [716, 900 + up], [800, 1040], [830, 1230, 1], [-200, 1230, 1]]);
  body(ctx, back, '#22338c', fade(640, 760, 260, 1010, '#5f86e8', 0.6), fade(-140, 1200, 260, 820, '#0f1550', 0.9), rim(open([[120, 690 + up], [360, 720 + up], [560, 794 + up], [716, 900 + up], [800, 1040]]), tone('#8fb4ff', '#ffd98a', day), 34, 0.95, { open: true }));
  const head = smooth([[60, 730 + up], [-60, 640 + up], [-130, 440 + up], [-70, 250 + up], [70, 176 + up], [210, 214 + up], [296, 340 + up], [300, 490 + up], [240, 640 + up], [180, 730 + up]]);
  body(ctx, head, '#1e2e84', fade(310, 330, 20, 480, '#6a90ee', 0.6), fade(-120, 640, 120, 420, '#0f1550', 0.9), rim(open([[70, 176 + up], [210, 214 + up], [296, 340 + up], [300, 490 + up], [240, 640 + up], [180, 730 + up]]), tone('#8fb4ff', '#ffd98a', day), 34, 0.95, { open: true }));
  const ear = smooth([[196, 420 + up], [226, 384 + up], [262, 398 + up], [262, 456 + up], [230, 508 + up], [206, 490 + up]]);
  body(ctx, ear, '#2a3f9c', fade(270, 400, 210, 470, tone('#8fb4ff', '#ffd98a', day), 0.7), rim(ear, '#131a5c', 9, 0.8));
  blot(ctx, 500, 782 + up, 120, 20, '#0d1148', 0.7);
  you(ctx, 520, 786 + up, 400, { t, yaw: mix(2, 0.12, s2(turn)), age: 60, stoop: mix(0.12, 0, day), nod: 0.2, wind: 0.12, l: 0.35, r: 1, top: 0.7, shade: 0.6 });
}

// ── the key as a button ──
const [WIDE, HIGH] = [1040, 270];
/** One of the two triangles in units of the width of the key, 80 points from its tip */
const wedge = (side) => { const x = side - 0.2675; return resample([[x, 0], [x + 0.535, -0.33], [x + 0.535, 0.33], [x, 0]], 80); };
/** One half of the button in px, starting at the middle of its left edge like the tip of the triangle, so that both open evenly */
const halfButton = (left) => {
  const [w, h, r] = [WIDE / 2, HIGH / 2, 56];
  const round = [[w, -h + r], [w - r * 0.3, -h + r * 0.3], [w - r, -h]]; // the upper right corner, from below
  const pts = left ? [[-w, 0], ...round.map(([x, y]) => [-x, y]), [2, -h], [2, h], ...round.toReversed().map(([x, y]) => [-x, -y]), [-w, 0]]
    : [[-2, 0], [-2, -h], ...round.toReversed(), ...round.map(([x, y]) => [x, -y]), [-2, h], [-2, 0]];
  return resample(pts, 80);
};
/**
 * The two triangles come out of the chest and fold into the button. out 0..1 = from the chest [x, y, w] to the middle of the page, fold 0..1, press 0..1
 */
export function button(ctx, t, { out, fold, press, from }) {
  if (out <= 0) return;
  const e = s2(out);
  const [x, y, w] = [mix(from[0], 1010, e), mix(from[1], 430, e) - 60 * Math.sin(Math.PI * e), Math.exp(mix(Math.log(from[2]), Math.log(560), e))];
  faded(ctx, 0.42 * e, (c) => { c.fillStyle = '#1b1658'; c.fillRect(-200, -200, 2400, 1500); });
  halo(ctx, x, y, mix(w, 900, e), '#ffd060', 0.85 * e, { grain: 0.35 });
  const f = s2(fold);
  scaled(ctx, x, y + 12 * press, 1 - 0.04 * press, (c) => {
    const outline = [-0.232, 0.268].map((side, i) => morph(wedge(side).map(([px, py]) => [px * w, py * w]), halfButton(i === 0), f));
    for (const part of outline) form(c, part.map(([px, py]) => [px + 10, py + 22 - 14 * press]), 'rgba(40,16,70,.45)');
    for (const [i, part] of outline.entries()) body(c, part, '#ffc23c', fade(-WIDE * 0.2, -HIGH, WIDE * 0.1, HIGH * 0.3, '#fff3b4', 0.85), fade(0, HIGH * 0.75, 0, 0, '#d9792c', 0.6 + 0.3 * press), rim(part, '#fff8d4', 9, 0.8 * (1 - 0.7 * f)));
    const seen = clamp(f * 3 - 2);
    if (seen > 0) faded(c, seen, (q) => type(q, 'SUBSCRIBE', 4, 54, { size: 152, font: 'sans', weight: 800, sp: 5, align: 'center', color: '#2a1650' }));
  });
}

// ── S.67 to S.69 ──
/** The giant that holds you and your height, how both of them breathe and look up */
export const PAIRED = { x: 1450, y: 1000, h: 900, tall: 330 };
export const pairedAt = (t, look) => ({ lift: 4 * Math.sin(t * 0.9), nod: mix(0.25, -0.5, look), youNod: mix(0.1, 0.8, look) });
/** You on the hand of your giant, from the side, in the last light. bare = without the two of you, stars 0..1 = they come on, paper = seconds since the note of the channel came down */
export function friends(ctx, t, { stars, paper, look, bare = false }) {
  scenery(ctx, 'friends', (c) => {
    lay(c, 900, 860, 900, [[0, '#1d2272'], [0.28, '#3a388c'], [0.52, '#7c5aa8'], [0.75, '#dc8f98'], [0.9, '#ffbf88'], [1, '#ffe2a4']], { base: 0.06, seed: 291, flat: 0.8 });
    hills(c, [[800, 830, 780, '#7a5ca4', '#ffc890'], [890, 860, 880, '#5a4a9c', '#f7ac8c'], [980, 960, 950, '#3a3888', '#b87aa4']], [900, 820]);
    for (const [x, y, size] of [[300, 906, 150], [390, 912, 100], [1010, 884, 120]]) crownTree(c, x, y, size, { side: x < 900 ? 1 : -1, tones: ['#5a62a4', '#ffc490', '#2f3280'] });
  });
  const spots = chance(97, 240);
  for (let i = 0; i < 60; i++) {
    const [x, y, r] = [spots[i * 4] * 1960 - 20, spots[i * 4 + 1] ** 1.3 * 640, spots[i * 4 + 2]];
    const on = s2(clamp((stars * 1.5 - spots[i * 4 + 3] * 1.1) / 0.3));
    if (on <= 0) continue;
    const shine = on * (0.7 + 0.3 * Math.sin(t * (1 + r * 1.4) + i)) + 0.7 * Math.sin(Math.PI * on);
    if (i % 4 === 0) halo(ctx, x, y, 46 + 50 * r, '#fff0c0', 0.6 * Math.min(1, shine), { grain: 0 });
    star(ctx, x, y, (5 + 13 * r * r + (i % 9 === 0 ? 9 : 0)) * Math.min(1.5, shine));
  }
  if (!bare) {
    const { x, y, h, tall } = PAIRED;
    const { lift, nod, youNod } = pairedAt(t, look);
    blot(ctx, x - 60, y, 620, 46, '#1a1c60', 0.7);
    const [px, py] = giantSide(ctx, x, y, h, { t, pose: 'sit', up: 1, key: 0.95 + 0.05 * Math.sin(t * 2), arm: 'offer', lift, nod, flip: true, aura: 0.8 }).palm;
    you(ctx, px - 8, py + 0.262 * tall, tall, { t, yaw: -0.92, age: 60, sit: 1, stoop: 0.04, nod: youNod, look: mix(0.1, 0, look), arms: { l: 'knee', r: 'knee' }, l: 0.8, r: 0.9, top: 0.6, shade: 0.55 });
  }
  if (paper > 0) {
    halo(ctx, 500, 330, 640, '#ffe0a0', 0.4 * clamp(paper * 2), { grain: 0.35 });
    faded(ctx, s2(lin(0, 0.2, paper)), (c) => channelNote(c, 500, 190 + 130 * Math.exp(-9 * paper), 720, { land: paper, pin: -1, t }));
    const flash = clamp((paper - 0.4) * 4);
    halo(ctx, 502, 142, 230, '#fff6cc', 0.9 * flash, { grain: 0.1 });
    star(ctx, 512, 156, 84 * flash, 0.1 * Math.sin(t), '#8a4a3c');
    star(ctx, 502, 142, (84 + 8 * Math.sin(t * 2.4)) * flash, 0.1 * Math.sin(t));
  }
}
/** A star with four long rays */
function star(c, x, y, r, rot = 0, colour = '#fff8dc') {
  if (r <= 0.3) return;
  form(c, Array.from({ length: 8 }, (_, i) => { const a = rot + (i / 8) * TAU; const d = i % 2 ? r * 0.24 : r; return [x + d * Math.sin(a), y - d * Math.cos(a)]; }), colour);
}
