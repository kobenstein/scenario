// Place 18, row 2.17: an identity parade. Giraffe, fern, mushroom, shark, bacterium and you, in front of a wall with height lines. Whose is the golden tangle? NOT ME.
import {
  art, blob, clamp, form, H, halo, limb, lin, memo, mix, orb, osc, personF, prng, s2, scaled, sh, type, W,
} from '../../../../bausatz/index.mjs';
import { GOLD, WHO } from './look.mjs';
import { ALL, arm, box, contact, litPlate } from './s2a_parts.mjs';
import { rod } from './s2a_dish.mjs';
import { BALL, tangle, unravels } from './s2a_bottle.mjs';

const FLOOR = 800;
const wall = () => memo('2a parade wall', () => art('2a parade wall', W + 120, H + 120, (c) => {
  c.drawImage(litPlate('parade light', W + 120, FLOOR + 60, [1020, 470], 680, [[0, '#0f3f49'], [0.4, '#2d766c'], [0.75, '#85c49b'], [1, '#dff0c4']], { flat: 0.75, low: 0.12, high: 0.96, seed: 121 }), 0, 0);
  c.translate(60, 60);
  for (let i = 0; i < 9; i++) {
    const y = FLOOR - 78 - i * 92;
    form(c, box(-60, y, W + 120, i % 2 ? 4 : 9), '#1d6263');
    if (!(i % 2)) for (const x of [28, W - 28]) form(c, box(x - 26, y - 26, 52, 60), '#1d6263');
  }
  form(c, box(-60, FLOOR - 16, W + 120, 18), '#123f48', sh(0, FLOOR - 18, 0, FLOOR, '#7cc2a6', 0.5));
  c.drawImage(litPlate('parade floor', W + 120, 400, [1020, 90], 660, [[0, '#0d2c3a'], [0.45, '#23605e'], [0.8, '#5da085'], [1, '#b2dca4']], { flat: 0.3, low: 0.08, high: 0.95, seed: 122 }), -60, FLOOR);
}));

// ── who stands there. Every one is painted once, its foot in the middle of the lower edge ──
const HIDE = ['#d6a45c', '#ffe9b4', '#7a4a34'];
const patches = (c, random, [x0, y0, x1, y1], count, size) => {
  for (let i = 0; i < count; i++) {
    const [x, y, r] = [mix(x0, x1, random()), mix(y0, y1, random()), size * (0.7 + 0.6 * random())];
    form(c, (q) => blob(q, Array.from({ length: 7 }, (_, k) => { const a = (k / 7) * 6.283 + random() * 0.4; return [x + Math.cos(a) * r * (0.8 + 0.4 * random()), y + Math.sin(a) * r * (0.8 + 0.3 * random())]; })), '#8a4f34', sh(x - r, y - r, x + r, y + r, '#c07f4e', 0.5));
  }
};
const giraffe = () => memo('2a giraffe', () => art('2a giraffe', 700, 1000, (c) => {
  const leg = (x, far, bend = 0) => {
    form(c, limb([[x, 480], [x + bend, 700], [x - bend * 0.4, 965]], [52, 27, 22]), far ? '#a87a48' : HIDE[0], sh(x - 60, 0, x + 6, 0, HIDE[2], far ? 0.8 : 0.6), sh(x + 40, 0, x + 8, 0, HIDE[1], far ? 0.2 : 0.8));
    form(c, box(x - bend * 0.4 - 25, 950, 50, 38), '#3a2430');
  };
  leg(150, true, -10); leg(420, true, 8);
  const body = [[60, 430], [90, 330], [230, 270], [400, 210], [500, 180], [560, 260], [540, 420], [440, 520], [240, 540], [100, 520]];
  form(c, (q) => blob(q, body), HIDE[0], (q) => patches(q, prng(5), [70, 200, 550, 520], 30, 38), sh(300, 580, 330, 330, HIDE[2], 0.75), sh(420, 150, 360, 330, HIDE[1], 0.6));
  leg(230, false, -12); leg(480, false, 10);
  form(c, limb([[66, 400], [26, 520], [34, 640]], [10, 7, 6]), HIDE[0], sh(0, 0, 60, 0, HIDE[2], 0.6));
  form(c, (q) => blob(q, [[34, 630], [14, 690], [36, 730], [56, 690]]), '#3a2430');
}));
/** Its neck leaves the picture above and the head comes back in from there */
function giraffeHead(ctx, x, y, dive, shake) {
  const neck = [[x, y], [x + 60, y - 220], [x + 120, y - 470], [x + 220, y - 560 + 60 * dive], [x + 310, y - 480 + 170 * dive], [x + 330 + 30 * shake, y - 420 + 290 * dive]];
  form(ctx, limb(neck, [86, 62, 48, 44, 42, 36], 70), HIDE[0], (c) => patches(c, prng(9), [x - 40, y - 420, x + 180, y + 20], 26, 30), sh(x - 70, 0, x + 40, 0, HIDE[2], 0.6), sh(x + 190, 0, x + 70, 0, HIDE[1], 0.6));
  const [hx, hy] = neck.at(-1);
  ctx.save();
  ctx.translate(hx, hy);
  ctx.rotate(0.35 - 0.3 * shake);
  ctx.transform(1.25, 0, 0, 1.25, 0, 0);
  for (const side of [-1, 1]) {
    form(ctx, limb([[side * 14, -36], [side * 22, -86]], [7, 6]), '#8a4f34');
    form(ctx, (c) => c.arc(side * 23, -92, 11, 0, 7), '#3a2430');
    form(ctx, (c) => blob(c, [[side * 30, -34], [side * 78, -62], [side * 96, -44], [side * 60, -18]]), HIDE[0], sh(0, -70, 0, -20, HIDE[1], 0.7));
  }
  form(ctx, (c) => blob(c, [[-46, -40], [0, -58], [46, -40], [42, 30], [34, 92], [0, 108], [-34, 92], [-42, 30]]), HIDE[0], sh(-60, 0, 10, 0, HIDE[2], 0.55), sh(64, 0, 10, 0, HIDE[1], 0.8));
  form(ctx, (c) => blob(c, [[-34, 56], [0, 46], [34, 56], [34, 92], [0, 110], [-34, 92]]), '#f0d3a0', sh(0, 120, 0, 60, '#a06a48', 0.6));
  for (const side of [-1, 1]) form(ctx, (c) => c.ellipse(side * 13, 84, 5, 3.4, 0, 0, 7), '#5a3430');
  ctx.restore();
}
const fern = () => memo('2a fern', () => art('2a fern', 520, 520, (c) => {
  const frond = (angle, long, tone) => {
    const dir = (u) => -Math.PI / 2 + angle * (0.35 + 1.15 * u * u);
    const path = [[260, 452]];
    for (let i = 0; i < 24; i++) path.push([path.at(-1)[0] + (Math.cos(dir(i / 24)) * long) / 24, path.at(-1)[1] + (Math.sin(dir(i / 24)) * long) / 24]);
    for (let i = 3; i < 24; i++) for (const side of [-1, 1]) {
      const [x, y] = path[i];
      const a = dir(i / 24) + side * 1.15;
      const r = long * 0.2 * Math.sin(Math.PI * (0.12 + 0.86 * (i / 24))) + 5;
      form(c, limb([[x, y], [x + Math.cos(a) * r * 0.6, y + Math.sin(a) * r * 0.6], [x + Math.cos(a - side * 0.25) * r, y + Math.sin(a - side * 0.25) * r]], [4, 7.5, 1.5], 14), tone, sh(x, y - r, x, y + r * 0.4, '#d8f7a4', 0.65));
    }
    form(c, limb(path, path.map((_, i) => 5 - i * 0.16)), '#bfe08a');
  };
  for (const [angle, long, tone] of [[-1.3, 330, '#1f6a4c'], [1.3, 330, '#1f6a4c'], [-0.75, 390, '#2f8a58'], [0.8, 380, '#2f8a58'], [-0.22, 430, '#43a865'], [0.3, 410, '#43a865']]) frond(angle, long, tone);
  form(c, (q) => blob(q, [[180, 450], [220, 418], [260, 410], [310, 420], [344, 452], [322, 506], [260, 518], [200, 506]]), '#5a3a34', sh(340, 400, 250, 460, '#b98658', 0.7), sh(180, 520, 250, 460, '#23141f', 0.7));
  for (const [a, b] of [[210, 190], [250, 236], [290, 300], [320, 350]]) form(c, limb([[a, 490], [b, 516]], [6, 2]), '#5a3a34');
}));
const mushroom = () => memo('2a mushroom', () => art('2a mushroom', 420, 420, (c) => {
  form(c, (q) => blob(q, [[160, 180], [150, 300], [128, 392], [210, 412], [294, 392], [270, 300], [258, 180]]), '#e4d8bd', sh(120, 0, 220, 0, '#8a7470', 0.7), sh(300, 0, 230, 0, '#fffdf0', 0.8), sh(0, 170, 0, 250, '#7d6464', 0.7));
  form(c, (q) => { q.moveTo(24, 196); q.quadraticCurveTo(210, 262, 396, 196); q.quadraticCurveTo(210, 150, 24, 196); }, '#a88c80', sh(0, 240, 0, 180, '#f1dfc4', 0.6));
  form(c, (q) => { q.moveTo(18, 198); q.quadraticCurveTo(30, 40, 208, 26); q.quadraticCurveTo(392, 40, 402, 198); q.quadraticCurveTo(210, 246, 18, 198); }, '#8a5a78', sh(330, 20, 230, 150, '#f3c3cf', 0.85), sh(20, 210, 140, 110, '#3a2044', 0.8));
  for (const [x, y, r] of [[120, 116, 22], [206, 74, 26], [292, 122, 20], [220, 156, 17], [336, 170, 14], [66, 170, 13]]) form(c, (q) => q.ellipse(x, y, r, r * 0.72, 0, 0, 7), '#f4e6cf', sh(x - r, y + r, x, y, '#a88c80', 0.6));
}));
const shark = () => memo('2a shark', () => art('2a shark', 520, 760, (c) => {
  // it stands on its tail, its back is on the left
  form(c, (q) => blob(q, [[250, 640], [170, 690], [96, 748], [200, 742], [262, 716], [330, 742], [420, 736], [352, 690], [290, 640]]), '#3f6f88', sh(420, 640, 250, 720, '#a7d9e0', 0.6), sh(120, 760, 250, 680, '#142c48', 0.6));
  form(c, (q) => blob(q, [[170, 300], [70, 360], [34, 440], [110, 424], [186, 420]]), '#35627c', sh(190, 300, 90, 420, '#8fc6d4', 0.5));
  const body = [[262, 14], [320, 70], [366, 190], [380, 330], [352, 480], [296, 640], [256, 690], [226, 640], [168, 480], [150, 330], [170, 180], [212, 66]];
  form(c, (q) => blob(q, body), '#4a7f98', sh(130, 300, 240, 330, '#183450', 0.75), sh(200, 0, 260, 160, '#bfe8ea', 0.6));
  form(c, (q) => blob(q, [[286, 96], [336, 180], [352, 330], [326, 480], [276, 640], [268, 480], [262, 300], [262, 170]]), '#e3efe2', sh(390, 300, 300, 330, '#ffffff', 0.7), sh(250, 700, 290, 440, '#7fa9b4', 0.7));
  form(c, limb([[286, 122], [316, 150], [330, 188]], [3, 6, 2]), '#2c5068');
  for (let i = 0; i < 4; i++) form(c, limb([[196 + i * 4, 226 + i * 22], [232 + i * 3, 232 + i * 22]], [2.4, 4.4]), '#1f4560');
  form(c, (q) => q.arc(240, 116, 8, 0, 7), '#10243c');
}));

/** The board everybody holds. flip 0..1 turns it over, until then its empty back is to be seen */
function card(ctx, x, y, w, flip, tilt = 0) {
  const face = Math.cos(Math.PI * flip);
  const h = w * 0.42;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(tilt);
  scaledY(ctx, Math.max(0.04, Math.abs(face)), (c) => {
    form(c, box(-w / 2, -h / 2, w, h), face > 0 ? '#51433f' : '#f2e8cd', sh(-w / 2, h, w * 0.2, -h, face > 0 ? '#1f1a28' : '#a88f86', 0.45), sh(w / 2, -h, 0, h * 0.2, '#ffffff', face > 0 ? 0.12 : 0.6));
    if (face < 0) type(c, 'NOT ME', 0, h * 0.24, { size: h * 0.7, align: 'center', color: '#1c3a42' });
  });
  ctx.restore();
}
const scaledY = (ctx, k, draw) => { ctx.save(); ctx.transform(1, 0, 0, k, 0, 0); draw(ctx); ctx.restore(); };

const PLACE = { x: 960, y: 930, r: 92 };
/** ball: false leaves the tangle out · up shifts all of it for a camera that goes down */
export function parade(ctx, t, s, { ball = true } = {}) {
  const [protein, no, living, made] = [s.w('protein'), s.w('no living'), s.w('living'), s.w('ever made')];
  const near = mix(1, 1.045, s2(lin(s.a - 0.4, s.b, t)));
  form(ctx, ALL, '#17545a');
  scaled(ctx, 960 * (1 - near), 560 * (1 - near), near, (c) => {
    c.drawImage(wall(), -60, -60);
    const flip = (i) => s2(lin(no - 0.06 + 0.12 * i, no + 0.18 + 0.12 * i, t));
    const shake = (i) => Math.sin((t - living - 0.09 * i) * 9.5) * lin(living - 0.1 + 0.09 * i, living + 0.14 + 0.09 * i, t) * (1 - lin(made + 0.05, made + 0.5, t));
    const bow = s2(lin(protein - 0.3, protein + 0.2, t)); // everybody looks down at it
    const stand = (x, y, wide, draw) => {
      halo(c, x + 40, y - 170, wide * 1.5, '#0d3f48', 0.42, { op: 'source-over', flat: 1.3, grain: 0.2 });
      contact(c, x + 16, y + 6, wide, '#0a2530', 0.75, 0.16);
      draw();
    };
    const lying = (picture, x, y, w, h, angle) => { c.save(); c.translate(x, y); c.rotate(angle); c.drawImage(picture, -w / 2, -h, w, h); c.restore(); };
    stand(210, 850, 300, () => {
      lying(giraffe(), 180, 866, 640, 915, 0.006 * osc(t));
      giraffeHead(c, 366, 250, bow, shake(0) + 0.1 * osc(t));
      for (const [from, to] of [[[318, 180], [214, 430]], [[470, 214], [420, 416]]]) form(c, limb([from, to], [3, 3]), '#3a2430');
      card(c, 318, 456, 232, flip(0), -0.06 + 0.02 * osc(t, 1, 1));
    });
    stand(640, 830, 150, () => {
      lying(fern(), 640, 836, 430, 430, 0.035 * osc(t, 1, 2) + 0.09 * shake(1) + 0.03 * bow);
      card(c, 640, 782, 168, flip(1), 0.05);
    });
    stand(862, 822, 130, () => {
      lying(mushroom(), 862, 832, 290, 290, 0.02 * osc(t, 1, 3) + 0.07 * shake(2));
      card(c, 862, 766, 158, flip(2), -0.04);
    });
    stand(1110, 846, 180, () => {
      lying(shark(), 1110, 856, 470, 690, 0.012 * osc(t, 1, 4) + 0.045 * shake(3) - 0.03 * bow);
      const [px, py] = [1140, 560];
      card(c, px, py, 214, flip(3), 0.03);
      for (const side of [-1, 1]) form(c, (q) => blob(q, [[px + side * 118 - 6, py - 74], [px + side * 142, py - 30], [px + side * 120, py + 40], [px + side * 98, py + 6]]), '#35627c', sh(px + side * 118, py - 80, px + side * 118, py + 20, '#a7d9e0', 0.6));
    });
    stand(1382, 842, 150, () => {
      rod(c, 1382 + 12 * shake(4), 672, 176, 300, { t, turn: 0.05 * osc(t, 1, 5) + 0.08 * shake(4), light: [0.4, -0.8], tails: 1 });
      card(c, 1382 + 12 * shake(4), 700, 172, flip(4), -0.03);
    });
    stand(1650, 850, 170, () => {
      const unit = 0.64;
      personF(c, 1650, 852, 640, { t, look: WHO.you.look, hair: WHO.you.hair, arms: 'none', turn: -0.35 * bow + 0.55 * shake(5), nod: -0.45 * bow, l: 0.9, r: 0.3 });
      card(c, 1650, 596, 196, flip(5), 0.02 * osc(t, 1, 6));
      scaled(c, 1650, 852, unit, (q) => { for (const side of [-1, 1]) arm(q, WHO.you.look, [side * 98, -766], [side * 142, -404], { bend: side > 0 ? -1 : 1, rim: side, thumb: side, turn: side > 0 ? 2.4 : 0.74, lit: side < 0 ? 0.8 : 0.4 }); });
    });
    if (ball) goldBall(c, t, PLACE);
  });
}
const goldBall = (ctx, t, { x, y, r }) => {
  contact(ctx, x, y + r * 0.95, r * 1.5, '#0a2530', 0.8, 0.22);
  halo(ctx, x, y, r * 2.8, GOLD.base, 0.55, { grain: 0.2 });
  tangle(ctx, x, y, r, { spin: t * 0.9, roll: 7 });
};
/** Where the tangle is on the screen at time t of the parade */
export const ballAt = (t, s) => { const near = mix(1, 1.045, s2(lin(s.a - 0.4, s.b, t))); return { x: 960, y: 560 + (PLACE.y - 560) * near, r: PLACE.r * near }; };

/** 2.16 → 2.17: the tangle rolls towards us until there is nothing but gold, and rolls back in another place */
export function rollsOver(ctx, u, { t, s }, next) {
  const there = ballAt(t, next);
  const turnAt = 0.48;
  if (u < turnAt) unravels(ctx, t, s, { ball: false });
  else parade(ctx, t, next, { ball: false });
  const grow = u < turnAt ? (u / turnAt) ** 2.4 : (1 - (u - turnAt) / (1 - turnAt)) ** 2.2;
  const base = u < turnAt ? BALL : there;
  const r = mix(base.r, 1500, grow);
  const [x, y] = [mix(base.x, 960, Math.min(1, grow * 2.2)), mix(base.y, 560, Math.min(1, grow * 2.2))];
  if (grow > 0.02) form(ctx, (c) => c.arc(x, y, r * 0.97 * clamp(grow * 9), 0, 7), GOLD.dark, orb(x, y, r, GOLD.deep, 0.8));
  const [leaves, lands] = [1 - s2(lin(0, 0.25, u)), s2(lin(0.7, 1, u))]; // its shadow on the desk, and the one on the other floor
  contact(ctx, x, y + r * mix(0.96, 0.95, lands), Math.min(700, r * mix(1.4, 1.5, lands)), leaves > 0 ? '#050d18' : '#0a2530', 0.8 * (leaves + lands), mix(0.2, 0.22, lands));
  halo(ctx, x, y, Math.min(560, r * mix(2.6, 2.8, lands)), GOLD.base, mix(0.4, 0.55, lands), { grain: 0.2 });
  tangle(ctx, x, y, r, { spin: t * 0.9, roll: 7 });
}
