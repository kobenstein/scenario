// Place 19, rows 2.08 and 2.09: inside your mouth, looking out. The teeth are a curtain, the tongue is the stage. Mint from the left, rye with caraway from the right.
import {
  art, blob, clamp, form, H, halo, kf, limb, lin, memo, mix, orb, osc, prng, q4, ring, s2, scaled, sh, spline, spoken, W, words, xo,
} from '../../../../bausatz/index.mjs';
import { ALL, box, contact, sheet } from './s2a_parts.mjs';
import { hallWall } from './s2a_tape.mjs';

export const MINT = { base: '#5fc39a', lit: '#d9fbe0', dark: '#0f5a4c' };
export const RYE = { crumb: '#8a6040', lit: '#e3b27c', dark: '#3a2130', crust: '#4a2a26', seed: '#a8743c' };
const FLESH = { base: '#91527c', lit: '#f3b3bd', dark: '#3a1a45', deep: '#1d0f2c' };

/** What can be seen through the open mouth: the wall of the hall with its window light, from close by. k and x as at the end of the way in */
export const OUTSIDE = { k: 1.45, x: 590, y: 40 };
const daylight = (ctx, a) => halo(ctx, 960, 400, 1150, '#ffe3a0', 0.33 * a, { flat: 0.55, grain: 0 });
export const outside = (ctx, { k, x, y } = OUTSIDE) => {
  const wall = hallWall();
  ctx.drawImage(wall, (-60 - x) * k, (-60 - y) * k, (W + 120) * k, wall.height * k * ((W + 120) / wall.width));
  form(ctx, ALL, 'rgba(4,34,44,.2)');
  daylight(ctx, 1);
};

// ── the mouth ──
const UPPER = [150, 330, 545, 800, 1120, 1375, 1590, 1770]; // edges of the teeth, from left to right: the middle pair is the widest
const middles = UPPER.map((x) => x).slice(0, -1).map((x, i) => [(x + UPPER[i + 1]) / 2, UPPER[i + 1] - x]);
const bend = (x) => ((x - 960) / 880) ** 2;
/** One tooth in art: 340×440, its root at the top. Seen from behind, so it is dark and only its edges catch the daylight */
const tooth = (kind) => memo(`2a tooth ${kind}`, () => art(`2a tooth ${kind}`, 340, 440, (c) => {
  const cut = [[26, 0], [314, 0], [322, 180], [308, 372], [250, 424], [170, 432], [88, 424], [32, 372], [18, 180]];
  form(c, (q) => blob(q, cut), '#aca8a8', sh(170, 40, 170, 350, '#4a3860', 0.92), sh(170, 440, 170, 310, '#fff3d2', 0.95), sh(0, 200, 70, 200, '#fff3d4', 0.75), sh(340, 200, 280, 200, '#fff3d4', kind ? 0.7 : 0.4));
  form(c, limb([[110, 60], [120, 200], [104, 330]], [6, 12, 4]), null, sh(80, 0, 150, 0, '#5f4a6c', 0.4));
  form(c, limb([[226, 90], [220, 220], [236, 340]], [5, 11, 4]), null, sh(260, 0, 200, 0, '#5f4a6c', 0.4));
}));
const palate = () => memo('2a palate', () => art('2a palate', W + 120, 420, (c) => {
  form(c, box(0, 0, W + 120, 420), FLESH.deep, sh(0, 420, 0, 120, '#6b3562', 0.9));
  for (let i = 0; i < 5; i++) form(c, (q) => {
    q.moveTo(330 - i * 46, 40 + i * 52);
    q.quadraticCurveTo(1020, 170 + i * 58, 1710 + i * 46, 40 + i * 52);
    q.quadraticCurveTo(1020, 206 + i * 58, 330 - i * 46, 40 + i * 52);
  }, '#4a2452', sh(0, 210 + i * 58, 0, 120 + i * 50, '#a3587e', 0.8));
}));
const tongueArt = () => memo('2a tongue', () => art('2a tongue', 1900, 560, (c) => {
  const outline = [[60, 560], [90, 330], [260, 170], [560, 92], [860, 96], [950, 122], [1040, 96], [1340, 92], [1640, 170], [1810, 330], [1840, 560]];
  form(c, (q) => { q.moveTo(60, 600); spline(outline).forEach((p) => q.lineTo(...p)); q.lineTo(1840, 600); }, FLESH.base, sh(950, 560, 950, 260, FLESH.dark, 0.9), sh(950, 60, 950, 330, FLESH.lit, 0.95), sh(40, 400, 400, 330, FLESH.dark, 0.5), sh(1860, 400, 1500, 330, FLESH.dark, 0.5));
  form(c, limb([[950, 118], [948, 250], [950, 420], [950, 560]], [5, 15, 22, 26]), null, sh(912, 0, 982, 0, FLESH.dark, 0.65));
  const random = prng(71);
  for (let i = 0; i < 260; i++) { // buds, only where the light falls
    const [x, y] = [180 + 1540 * random(), 130 + 330 * random() ** 1.4];
    const inside = y > 110 + ((x - 950) / 760) ** 2 * 230 + 16;
    if (inside && Math.abs(x - 950) > 40) form(c, (q) => q.ellipse(x, y, 5 + y / 90, 2.6 + y / 170, 0, 0, 7), '#b56c8f', orb(x, y - 4, 7, '#ffd9d4', 0.8));
  }
}));
export const TONGUE = 700; // where a thing stands on it, in the middle

/**
 * gape: 0 = teeth on teeth, 1 = open, over 1 = the teeth leave the picture · view(c) paints what lies outside · on(c) = what lies on the tongue, before(c) = what hangs between teeth and tongue
 */
export function mouth(ctx, { gape = 1, view = outside, on = null, between = null, push = 0 } = {}) {
  const over = Math.max(0, gape - 1);
  const away = over ** 2 / (over + 0.06 || 1); // sets in gently, or the upper teeth would jerk
  const [up, down] = [-30 * gape - 620 * away, 170 * (gape - 1) * (gape < 1 ? 1 : 0) + 760 * away];
  view(ctx);
  // daylight falls in, the cheeks are dark
  for (const side of [-1, 1]) {
    const x = 960 + side * (850 + 1000 * away);
    form(ctx, (c) => {
      c.moveTo(960 + side * 1500, -60);
      c.lineTo(x, -60);
      c.quadraticCurveTo(x - side * 190, 420, x, H + 60);
      c.lineTo(960 + side * 1500, H + 60);
    }, FLESH.deep, sh(x - side * 120, 420, x + side * 190, 420, '#7e4470', 0.9));
  }
  // lower teeth stand behind the tongue
  middles.forEach(([x, wide], i) => {
    const w = wide * 0.86;
    const [px, y] = [960 + (x - 960) * 0.93, 610 + 60 * (1 - gape) * -2.6 - 40 * bend(x) + down];
    if (y < H + 60) ctx.drawImage(memoFlip(i % 2), px - w / 2, y, w, 330);
  });
  between?.(ctx);
  // the roof with the upper teeth
  middles.forEach(([x, wide], i) => ctx.drawImage(tooth(i % 2), x - wide / 2 - 3, 60 - 96 * bend(x) + up, wide + 6, 372 - 90 * bend(x)));
  if (up > -480) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(-60, -60);
    ctx.lineTo(W + 60, -60);
    ctx.lineTo(W + 60, 40 + up);
    for (let i = 60; i >= 0; i--) { // the gum: an arch over every tooth
      const x = 60 + (i / 60) * 1800;
      const near = middles.find(([m, w]) => Math.abs(x - m) <= w / 2);
      const arch = near ? Math.cos(((x - near[0]) / near[1]) * Math.PI) : 0;
      ctx.lineTo(x, 146 - 100 * bend(x) - 42 * arch + up);
    }
    ctx.lineTo(-60, 40 + up);
    ctx.clip();
    ctx.drawImage(palate(), -60, -170 + up);
    ctx.restore();
  }
  const low = down * (gape < 1 ? 0.25 : 1);
  if (low < 560) {
    ctx.drawImage(tongueArt(), 10, TONGUE - 110 + low - push, 1900, 560);
    ctx.save();
    ctx.translate(0, low - push);
    on?.(ctx);
    ctx.restore();
  }
}
/** The lower teeth are the upper ones, standing on their roots */
const memoFlip = (kind) => memo(`2a low tooth ${kind}`, () => art(`2a low tooth ${kind}`, 340, 440, (c) => {
  c.translate(0, 440);
  c.scale(1, -1);
  c.drawImage(tooth(kind), 0, 0, 340, 440);
}));

// ── the gum that folds into a number ──
/** 19 as one strip: flag, stem, along the floor, and up into the nine. 0..1 of its height, the foot at y = 0 */
const NINETEEN = (() => {
  const loop = Array.from({ length: 34 }, (_, i) => {
    const a = 0.32 + (i / 33) * 2 * Math.PI * 1.02;
    return [0.66 + 0.245 * Math.cos(a), -0.7 - 0.27 * Math.sin(a)];
  });
  return [[-0.62, -0.78], [-0.36, -0.99], [-0.36, -0.7], [-0.36, -0.35], [-0.36, -0.045], [-0.1, -0.03], [0.2, -0.03], [0.5, -0.05], [0.76, -0.22], [0.885, -0.5], ...loop];
})();
const evenly = (points, count) => {
  const long = [0];
  for (let i = 1; i < points.length; i++) long.push(long[i - 1] + Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]));
  return Array.from({ length: count }, (_, n) => {
    const goal = (n / (count - 1)) * long.at(-1);
    const i = Math.max(1, long.findIndex((v) => v >= goal - 1e-9));
    const u = (goal - long[i - 1]) / (long[i] - long[i - 1] || 1);
    return [mix(points[i - 1][0], points[i][0], u), mix(points[i - 1][1], points[i][1], u)];
  });
};
const DIGITS = evenly(NINETEEN, 110);
/** A strip of gum along points, w px high, with a powdery edge */
export function gum(ctx, points, w) {
  const stroke = (shift, width, colour, alpha = 1) => {
    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.strokeStyle = colour;
    ctx.lineWidth = width;
    ctx.lineCap = 'butt';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    points.forEach(([x, y], i) => (i ? ctx.lineTo(x + shift[0], y + shift[1]) : ctx.moveTo(x + shift[0], y + shift[1])));
    ctx.stroke();
    ctx.restore();
  };
  stroke([w * 0.16, w * 0.14], w, MINT.dark);
  stroke([0, 0], w, MINT.base);
  form(ctx, limb(points, points.map(() => w / 2), points.length), null, sh(points[0][0], points[0][1] - 90, points[0][0] + 60, points[0][1] + 260, MINT.lit, 0.55));
  stroke([-w * 0.2, -w * 0.18], w * 0.34, '#a9ecc4', 0.75);
  for (let i = 6; i < points.length - 4; i += 7) { // the little print of its wrapper
    const [x, y] = points[i];
    form(ctx, (c) => c.arc(x, y, w * 0.07, 0, 7), MINT.dark);
  }
}
/** 0 = a flat strip at (x, y), 1 = the number with its foot there */
export const folded = (x, y, h, u, t = 0) => DIGITS.map(([px, py], i) => {
  const share = i / (DIGITS.length - 1);
  const own = s2(clamp(u * 1.7 - 0.7 * share));
  const wave = Math.sin(own * Math.PI) * 0.12;
  return [x + h * mix((share - 0.5) * 1.9, px, own), y - h * (own * -py + wave) - 3 * osc(t, 1, share * 5)];
});

// ── what flies about ──
/** A mint leaf, (x, y) its middle, r half its length */
const leafArt = () => memo('2a mint leaf', () => art('2a mint leaf', 200, 120, (c) => {
  const edge = [];
  for (let i = 0; i <= 18; i++) edge.push([8 + (184 * i) / 18, 60 - 46 * Math.sin((Math.PI * i) / 18) ** 0.8 - (i % 2 ? 6 : 0)]);
  for (let i = 18; i >= 0; i--) edge.push([8 + (184 * i) / 18, 60 + 46 * Math.sin((Math.PI * i) / 18) ** 0.8 + (i % 2 ? 6 : 0)]);
  form(c, edge, '#3f9d68', sh(100, 0, 100, 74, '#c6f3a8', 0.85), sh(100, 124, 100, 60, '#0c4a43', 0.9));
  form(c, limb([[8, 60], [100, 57], [190, 60]], [4, 3, 1]), '#d3f2b4');
  for (let i = 1; i < 6; i++) for (const side of [-1, 1]) form(c, limb([[20 + i * 26, 59], [40 + i * 26, 59 + side * 30 * Math.sin((i / 6.4) * Math.PI)]], [2.4, 1]), '#a9dd9c');
}));
export const leaf = (ctx, x, y, r, angle, flat = 1) => {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.drawImage(leafArt(), -r, -0.6 * r * flat, 2 * r, 1.2 * r * flat);
  ctx.restore();
};
/** A caraway seed: a curved husk with pale ribs */
const seedArt = () => memo('2a caraway', () => art('2a caraway', 300, 130, (c) => {
  form(c, (q) => { q.moveTo(8, 96); q.quadraticCurveTo(60, 4, 160, 14); q.quadraticCurveTo(262, 24, 292, 92); q.quadraticCurveTo(220, 72, 150, 100); q.quadraticCurveTo(70, 130, 8, 96); }, RYE.seed, sh(150, 0, 150, 70, '#ffdf9f', 0.8), sh(150, 126, 150, 50, '#3a1f28', 0.95));
  for (const [y, w] of [[26, 5], [46, 6], [70, 5]]) form(c, limb([[34, y + 48], [150, y], [276, y + 40]], [1.5, w, 1.5]), '#f0cd92', sh(0, y + 60, 0, y, '#8d5a34', 0.5));
}));
export const caraway = (ctx, x, y, long, angle) => {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.drawImage(seedArt(), -long / 2, -long * 0.217, long, long * 0.433);
  ctx.restore();
};
/** Mint in the air: soft balls of mist, (x, y) the middle of the cloud. u 0..1 how far it has spread */
function mist(ctx, t, x, y, u, a) {
  const random = prng(77);
  for (let i = 0; i < 9; i++) {
    const [px, py, r] = [(random() - 0.5) * 720, (random() - 0.62) * 230, 110 + 130 * random()];
    halo(ctx, x + px * u + 14 * osc(t, 1, i), y + py * u - 30 * u + 8 * osc(t, 1, i * 2), r * (0.35 + 0.65 * u), i % 3 ? '#7fe0b4' : '#d9ffe6', a * 0.34, { flat: 0.62, grain: 0.35 });
  }
}

// ── rye bread ──
/** A slice from the side it was cut on, about 900×760. kind: whole, bitten = without what the teeth took, piece = only that */
const slice = (kind) => memo(`2a rye ${kind}`, () => art(`2a rye ${kind}`, 1000, 820, (c) => {
  const outline = [[120, 150], [250, 60], [500, 34], [760, 60], [890, 150], [900, 420], [880, 700], [500, 740], [140, 700], [110, 420]];
  const bite = [[20, 330], [150, 300], [236, 352], [330, 330], [392, 420], [380, 520], [420, 610], [330, 700], [300, 860], [-40, 860]];
  const cutOut = (draw) => {
    c.save();
    if (kind !== 'whole') {
      c.beginPath();
      if (kind === 'bitten') c.rect(-50, -50, 1100, 920);
      c.moveTo(...bite[0]);
      bite.slice(1).forEach((p) => c.lineTo(...p));
      c.closePath();
      c.clip('evenodd');
    }
    draw();
    c.restore();
  };
  cutOut(() => {
    form(c, (q) => blob(q, outline), RYE.crust, sh(60, 100, 260, 260, '#c98d5a', 0.8), sh(960, 760, 700, 500, '#1f1020', 0.8));
    const inner = outline.map(([x, y]) => [500 + (x - 500) * 0.93, 390 + (y - 390) * 0.925]);
    form(c, (q) => blob(q, inner), RYE.crumb, sh(80, 120, 560, 480, RYE.lit, 0.85), sh(980, 780, 480, 380, RYE.dark, 0.7));
    const random = prng(78);
    for (let i = 0; i < 150; i++) {
      const [x, y, r] = [170 + 660 * random(), 110 + 570 * random(), 3 + 11 * random() ** 2];
      form(c, (q) => q.ellipse(x, y, r * 1.3, r, random(), 0, 7), '#5a3a34', sh(x, y + r, x, y - r * 0.4, '#d9a874', 0.8));
    }
    for (let i = 0; i < 26; i++) caraway(c, 190 + 620 * random(), 130 + 520 * random(), 46 + 16 * random(), random() * 6);
  });
}));

/** Places of the caraway seeds that sail over the tongue: x, y at rest, length, tilt */
const SEEDS = [[1530, 650, 150, -0.5], [1290, 640, 170, 0.4], [1160, 736, 290, -0.12], [1710, 636, 170, 0.3], [1420, 706, 250, 0.2], [1640, 696, 260, -0.2]];

/**
 * Rows 2.08 and 2.09. wide 0..1 = it opens until it has left the picture
 * For the way in: view(c) = what lies outside, gap = so much farther apart are the teeth, stage 0..1 = how much of the camera's own way counts already
 */
export function tasting(ctx, t, s, { wide = 0, view = outside, gap = 0, stage = 1 } = {}) {
  const [number, starts, spearmint, chewy, bite, rye, seeds] = [s.w('nineteen'), s.w('starts in'), s.w('spearmint'), s.w('gum'), s.w('bite into'), s.w('bread'), s.w('caraway')];
  const chews = [spearmint - 0.24, chewy - 0.02, chewy + 0.42];
  const gape = 1 + 0.035 * osc(t, 1, 1)
    - 0.13 * Math.sin(Math.PI * lin(starts, starts + 0.8, t)) ** 2
    - chews.reduce((sum, at) => sum + 0.62 * Math.sin(Math.PI * lin(at - 0.2, at + 0.2, t)) ** 1.6, 0)
    + kf(t, [[bite - 0.5, 0], [bite - 0.12, 0.17, s2], [bite + 0.12, 0.17], [rye - 0.26, -0.68, s2], [rye - 0.14, -0.68], [rye + 0.24, 0, s2]]);
  const comes = xo(lin(number - 0.52, number - 0.04, t));
  const fold = lin(number - 0.06, number + 0.5, t);
  const chewed = lin(chews[0] - 0.02, chews[2], t);
  const spread = xo(lin(chews[0], chewy + 0.6, t));

  /** Bread comes in from outside, large, is bitten and goes again */
  const bread = (c) => {
    const inU = s2(lin(bite - 0.42, bite + 0.18, t));
    const outU = s2(lin(rye - 0.06, rye + 0.62, t));
    if (inU <= 0 || outU >= 1) return;
    const age = t - rye + 0.2; // since the bite
    const [x, y] = [mix(2050, 1030, inU) + 1050 * outU, mix(120, 70, inU) - 40 * outU + (age > 0 ? 10 * ring(age, 5, 6) : 0)];
    const piece = (kind, px, py, turn, k = 1) => scaled(c, px + 500, py + 400, k, (q) => q.drawImage(slice(kind), -500, -400, 1000, 820), turn);
    piece(age > 0 ? 'bitten' : 'whole', x, y, 0.24 * (1 - inU) + 0.1 * outU);
    // what was bitten off drops behind the tongue and crumbles
    const falls = lin(0, 0.42, age);
    if (age > 0 && falls < 1) piece('piece', 1030 - 60 * falls, 70 + 420 * falls ** 2, -0.5 * falls, 1 - 0.55 * falls ** 2);
  };
  const onTongue = (c) => {
    const foot = TONGUE + 130;
    if (chewed < 1 && comes > 0) {
      const h = mix(60, 470, comes);
      const [x, y] = [mix(1000, 960, comes) - 40 * s2(lin(starts + 0.3, chews[0], t)), mix(430, foot, comes ** 1.5) - 26 * Math.sin(Math.PI * comes)];
      contact(c, x, y + 8, h * 1.15, '#2a1038', 0.6 * comes * (1 - s2(lin(0.5, 0.95, chewed))), 0.12);
      const bounce = 1 + 0.05 * ring(t - number - 0.42, 3, 5);
      const down = chews.reduce((flat, at, i) => flat - [0.42, 0.3, 0.2][i] * s2(lin(at - 0.12, at + 0.02, t)), 1);
      const melt = s2(lin(0.66, 0.97, chewed)); // what is left of the strip disappears in the lump
      const points = folded(x, y, h, fold, t).map(([px, py], i) => [
        mix(mix(px, x - 180 + 200 * Math.sin(i * 0.31) * (1 - 0.4 * chewed), 0.92 * chewed), 742, 0.9 * melt), mix(y - (y - py) * bounce * down - 26 * chewed * Math.sin(i * 0.8) * (1 - chewed), foot - 44, 0.9 * melt),
      ]);
      gum(c, points, h * 0.155 * mix(1, 0.4, melt));
    }
    if (chewed > 0.6) { // the lump that is left
      const u = s2(lin(0.6, 0.95, chewed));
      const [x, y] = [742, foot - 14];
      contact(c, x, y + 10, 190, '#2a1038', 0.6 * u, 0.2);
      form(c, (q) => blob(q, [[-130, 0], [-120, -52], [-60, -88], [10, -74], [70, -96], [128, -44], [136, 4], [40, 18], [-60, 18]].map(([px, py]) => [x + px * mix(0.2, 1, u), y + py * mix(0.1, 1, u) * (1 + 0.04 * osc(t))])), MINT.base, sh(x, y - 110, x, y - 10, MINT.lit, 0.95), sh(x + 40, y + 50, x + 10, y - 50, MINT.dark, 0.8));
    }
    if (spread > 0) {
      mist(c, t, 520, 690, spread, 0.95 * spread);
      const random = prng(79);
      for (let i = 0; i < 11; i++) {
        const [fx, fy, r, spin] = [150 + 690 * random(), 330 + 330 * random(), 54 + 62 * random(), random() * 6];
        const u = xo(lin(chews[0] + 0.05 * i, chews[0] + 0.7 + 0.08 * i, t));
        if (u > 0) leaf(c, mix(760, fx, u) + 10 * osc(t, 1, i), mix(780, fy, u) + 16 * osc(t, 1, i * 1.7), r * u, spin + 0.5 * t + 3 * (1 - u), 0.55 + 0.45 * Math.sin(t * 1.3 + i));
      }
    }
    // crumbs and seeds come down on the right like a small landslide
    const falls = rye - 0.18;
    if (t > falls) {
      const random = prng(80);
      for (let i = 0; i < 46; i++) {
        const [fx, fy, r, late] = [1060 + 760 * random(), 742 + 100 * random(), 8 + 20 * random() ** 2, 0.3 * random()].map((v, k, all) => (k === 1 && all[0] > 1360 ? 700 + (v - 742) * 0.4 : v)); // none under the word
        const u = lin(falls + late, falls + late + 0.42, t);
        if (!u) continue;
        const x = mix(1280 + 240 * random(), fx, u);
        const y = mix(360, fy, u * u) - 36 * Math.sin(Math.PI * lin(falls + late + 0.42, falls + late + 0.7, t));
        form(c, (q) => blob(q, [[x - r, y], [x - r * 0.4, y - r * 0.8], [x + r * 0.7, y - r * 0.6], [x + r, y + r * 0.3], [x, y + r * 0.6]]), RYE.crumb, sh(x - r, y - r, x + r * 0.4, y + r * 0.3, RYE.lit, 0.9));
      }
    }
    SEEDS.forEach(([x, y, long, tilt], i) => {
      const u = xo(lin(seeds - 0.42 + 0.07 * i, seeds + 0.34 + 0.07 * i, t));
      if (!u) return;
      const px = mix(1500, x, u) + 12 * osc(t, 1, i * 2);
      const py = mix(480, y, u ** 1.6) - 60 * Math.sin(Math.PI * u) + 5 * osc(t, 1, i);
      contact(c, px, py + long * 0.17, long * 0.62, '#2a1038', 0.65 * u, 0.2);
      caraway(c, px, py, long * mix(0.5, 1, u), tilt + 5 * (1 - u) + 0.07 * osc(t, 1, i));
    });
    const last = 846;
    words(c, t, spoken(s.T, 'spearmint', 'spearmint', spearmint - 0.05), 160, last, { size: 100, color: '#e9ffe9' });
    words(c, t, spoken(s.T, 'caraway', 'caraway', seeds - 0.05), 1764, last, { size: 100, color: '#ffe9c4', align: 'right' });
  };
  form(ctx, ALL, FLESH.deep);
  // the camera breathes in, step by step
  const near = kf(t, [[s.a, 1], [starts + 0.5, 1.05, s2], [spearmint - 0.7, 1.05], [spearmint + 0.2, 1.1, s2], [bite - 0.4, 1.1], [bite + 0.1, 1, s2], [rye + 0.3, 1], [seeds + 1.2, 1.05, s2]]) * (1 - wide) + wide;
  const k = mix(1, near, stage);
  scaled(ctx, 960 * (1 - k), 620 * (1 - k), k, (c) => mouth(c, { gape: clamp(gape, 0.3, 1.2) * (1 - wide) + 2.2 * wide + gap, view, on: onTongue, between: bread }));
}

/** 2.07 → 2.08: we go in between the teeth, the hall stays outside as daylight */
export function swallowed(ctx, u, { before, t }, next) {
  const share = q4(u);
  const { k, x, y } = OUTSIDE;
  const zoom = mix(1, k, share);
  const hall = sheet(0, before);
  const view = (c) => {
    c.drawImage(hall, -x * k * share, -y * k * share, W * zoom, H * zoom);
    daylight(c, s2(u));
    const clean = s2(lin(0.7, 1, u)); // the light of the line goes out of the wall, you and the tape are out of the picture by then
    if (clean <= 0) return;
    c.save();
    c.globalAlpha *= clean;
    outside(c);
    c.restore();
  };
  tasting(ctx, t, next, { view, gap: 1.15 * (1 - s2(lin(0.05, 1, u))) ** 1.3, stage: s2(lin(0.3, 1, u)) });
}
