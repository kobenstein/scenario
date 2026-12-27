// Row 1.12: an old photograph in an album, your family on a sofa. On "split" it tears, and on the same sofa, on the other side, sit three sperm whales.
import {
  art, blob, circlePts, clamp, form, H, halo, lin, limb, mix, morph, osc, personF, plate, prng, q4, resample, rgba, ring, s2, sh, soft, trace, type, W,
} from '../../../../bausatz/index.mjs';
import { dress } from '../../../../bausatz/person-parts.mjs';
import { openings, vowels } from './s1a_deep.mjs';
import { box, still } from './s1a_parts.mjs';
import { whale } from './whale.mjs';

const PHOTO = { w: 1240, h: 800, rim: 42, low: 676 };
const PLACE = { x: 950, y: 516, k: 1.17, turn: -0.04 };
const SKIN = [['#c19a72', '#f4dfb6', '#6d4b36'], ['#a67c58', '#ecd2a4', '#573a2b']];
const old = (coat, skin, hair, more) => ({ ...dress(coat, SKIN[skin], { hair, ...more }), legs: ['#5a4636', '#c9ac80', '#33241c'], shoe: '#2b1d17' });
const YOU = { ...old(['#d9a93f', '#ffe9a8', '#805820'], 0, '#33241c') };
const FAMILY = [
  [166, 636, 452, { look: old(['#6b5543', '#e2c799', '#3a2b22'], 1, '#2b1d17', { jaw: 1.05 }), hair: 'short', sit: 1, turn: 0.2 }],
  [440, 640, 424, { look: old(['#9a8268', '#f3e0bb', '#5c4736'], 0, '#e6d6b8'), hair: 'bun', sit: 1, turn: -0.25 }],
  [304, 642, 446, { look: YOU, hair: 'short', hood: 1, sit: 1, turn: 0.1 }],
];

/** The small animal with the pointed nose, on the seat exactly where the photograph will tear */
function shrew(c, x, y) {
  c.save();
  c.translate(x, y);
  form(c, limb([[-52, -10], [-92, -4], [-124, -22], [-140, -46]], [6, 5, 3, 1.5], 24), '#4a3528');
  form(c, (q) => blob(q, [[-62, -8], [-58, -58], [-22, -86], [22, -84], [52, -68], [86, -50], [112, -40, 1], [84, -34], [54, -26], [48, -2], [-30, 2]]), '#c9a67a', sh(-80, -110, 10, -40, '#fff0c8', 0.85), sh(0, 10, 0, -36, '#5a4030', 0.7));
  form(c, circlePts(24, -86, 15, 24), '#8d6c50', sh(10, -104, 26, -84, '#f2d9ac', 0.7));
  form(c, circlePts(58, -57, 4.6, 14), '#1d120e');
  form(c, circlePts(111, -41, 5.5, 14), '#2b1b15');
  for (const [dx, dy] of [[24, -13], [27, -3], [22, 7]]) form(c, limb([[96, -42], [96 + dx * 0.5, -42 + dy], [96 + dx, -42 + dy * 1.7]], [1.2, 0.9, 0.5], 8), '#e8cfa4');
  for (const px of [-26, 34]) form(c, limb([[px, -6], [px + 14, 2]], [7, 5], 8), '#5b4130');
  c.restore();
}
const picture = () => art('1a family photo', PHOTO.w, PHOTO.h, (c) => {
  form(c, box(0, 0, PHOTO.w, PHOTO.h), '#efe1c2', sh(PHOTO.w, PHOTO.h, 300, 200, '#b99a72', 0.4));
  c.save();
  c.beginPath();
  c.rect(PHOTO.rim, PHOTO.rim, PHOTO.w - 2 * PHOTO.rim, PHOTO.low - PHOTO.rim);
  c.clip();
  form(c, box(0, 0, PHOTO.w, 560), '#a78a68', sh(100, 0, 900, 500, '#e5cda0', 0.8), sh(PHOTO.w, 0, 700, 300, '#5f4836', 0.7));
  for (let i = 0; i < 26; i++) form(c, box(i * 50, 0, 17, 560), 'rgba(98,72,50,0.2)'); // wallpaper
  form(c, box(500, 78, 250, 132), '#5a4434', sh(480, 60, 640, 160, '#d8bb8a', 0.6)); // a picture above the sofa, a sea with a moon
  form(c, box(516, 94, 218, 100), '#8b735a', sh(0, 200, 0, 130, '#4d3a2d', 0.7));
  form(c, circlePts(660, 122, 12, 24), '#f3e2ba');
  form(c, box(0, 556, PHOTO.w, 130), '#6b5240', sh(0, 556, 300, 700, '#c7a87c', 0.5)); // floor
  form(c, (q) => q.ellipse(620, 650, 590, 46, 0, 0, 6.29), '#836750', sh(100, 600, 700, 690, '#dcbf90', 0.5));
  // the sofa runs through the whole picture
  form(c, [[90, 600], [1240, 600], [1300, 676], [160, 676]], 'rgba(40,27,20,0.5)');
  form(c, (q) => q.roundRect(66, 262, 1108, 260, 52), '#7f6047', sh(20, 220, 420, 420, '#e6c896', 0.7), sh(1200, 560, 820, 380, '#40291f', 0.7));
  for (let i = 0; i < 12; i++) for (const y of [336, 408]) form(c, circlePts(140 + i * 88 + (y > 400 ? 44 : 0), y, 5, 12), '#4d3527', sh(134 + i * 88, y - 6, 144 + i * 88, y + 2, '#e8cb98', 0.5));
  form(c, (q) => q.roundRect(90, 472, 1060, 112, 26), '#92704f', sh(0, 462, 0, 510, '#f0d6a6', 0.7), sh(0, 600, 0, 540, '#4a3225', 0.7));
  for (const x of [36, 1112]) form(c, (q) => q.roundRect(x, 372, 92, 220, 40), '#8a6848', sh(x - 20, 350, x + 70, 430, '#f3dbab', 0.7), sh(x + 110, 600, x + 30, 480, '#40291f', 0.6));
  // three whales squeezed in on the right, each hanging its fluke over the edge
  for (const [x, y, long, tilt, flip, phase] of [[1040, 404, 520, 0.09, true, 2], [774, 410, 500, -0.07, false, 0], [906, 420, 540, 0.02, false, 1]]) {
    form(c, (q) => q.ellipse(x + 26, 520, 74, 16, 0, 0, 6.29), 'rgba(40,26,18,0.5)');
    whale(c, x, y, long, { turn: (flip ? -1 : 1) * (Math.PI / 2) + tilt, flip, tone: 'photo', sun: [-0.7, -0.6], t: phase, swim: 0.6 });
  }
  for (let i = 0; i < 12; i++) form(c, circlePts(850 + i * 10, 414 + 15 * Math.sin((Math.PI * i) / 11), 6, 14), '#f4e6c4', sh(846 + i * 10, 408, 854 + i * 10, 422, '#8b6c4e', 0.5)); // the one in the middle wears her pearls
  for (const [x, y, h, options] of FAMILY) personF(c, x, y, h, { ...options, t: 2, l: 1, r: 0.15, shade: 0.6, arms: 'down' });
  form(c, (q) => q.ellipse(634, 486, 118, 15, 0, 0, 6.29), 'rgba(40,26,18,0.55)');
  c.save();
  c.translate(606, 488);
  c.scale(1.5, 1.5);
  shrew(c, 0, 0);
  c.restore();
  c.restore();
  // age: spots and scratches
  const random = prng(1911);
  for (let i = 0; i < 120; i++) form(c, circlePts(random() * PHOTO.w, random() * PHOTO.h, mix(0.6, 3.4, random() ** 3), 8), random() > 0.5 ? 'rgba(90,60,40,0.3)' : 'rgba(255,244,214,0.5)');
}, 1.25);

const TEAR = (() => { const random = prng(90); return Array.from({ length: 27 }, (_, i) => [620 + (i % 2 ? 1 : -1) * mix(3, 17, random()) + 22 * Math.sin(i * 0.42) - 8, (i / 26) * PHOTO.h]); })();
/** Outline of one half in the units of the photograph, from its upper edge clockwise. grow = the white fibres of the paper stand out a little */
const half = (side, grow = 0) => (side < 0
  ? [[300, 0], ...TEAR.map(([x, y], i) => [x + grow * (0.6 + 0.4 * Math.sin(i * 2.6)), y]), [0, PHOTO.h], [0, 0]]
  : [[930, 0], [PHOTO.w, 0], [PHOTO.w, PHOTO.h], ...TEAR.toReversed().map(([x, y], i) => [x - grow * (0.6 + 0.4 * Math.sin(i * 1.9)), y])]);
/** Where a half lies: middle, rotation */
const lies = (side, t, when) => {
  const apart = q4(lin(when.split - 0.04, when.split + 0.42, t));
  const drift = 0.9 * lin(when.split, when.split + 3, t);
  const jolt = ring(t - when.split, 7, 9) * 6;
  return { x: PLACE.x + side * (apart * 74 + drift * 14) + jolt, y: PLACE.y + side * apart * 10 - 88 * apart, turn: PLACE.turn + side * (0.034 * apart + 0.006 * drift) };
};
const onTable = (side, t, when) => { const { x, y, turn } = lies(side, t, when); const [c, s] = [Math.cos(turn), Math.sin(turn)]; return ([px, py]) => { const [a, b] = [(px - PHOTO.w / 2) * PLACE.k, (py - PHOTO.h / 2) * PLACE.k]; return [x + a * c - b * s, y + a * s + b * c]; }; };
export const halfOnTable = (side, t, when) => half(side).map(onTable(side, t, when));

const felt = () => art('1a album', W + 120, H + 120, (c) => {
  c.drawImage(plate(W + 120, H + 120, (x, y) => clamp(0.92 - Math.hypot(x - 260, (y - 60) * 1.2) / 1900 + 0.03 * Math.sin(x * 0.05) * Math.sin(y * 0.04)), [[0, '#0a1f1b'], [0.35, '#163d31'], [0.7, '#2f6a4c'], [1, '#6ea36c']], { grain: 0.3, seed: 12 }), 0, 0);
  // the next page, its edge and the binding
  form(c, box(1846, -10, 6, H + 140), 'rgba(6,18,16,0.7)');
  form(c, box(1852, -10, 140, H + 140), '#1d4a39', sh(1840, 0, 1900, 0, '#06120f', 0.8));
  for (const y of [170, 1010]) form(c, limb([[1868, y - 40], [1886, y], [1868, y + 40]], [5, 7, 5], 20), '#c9a45a', sh(1850, y - 40, 1890, y, '#fff0c0', 0.7));
}, 1);
const pen = () => soft('1a album pen', 700, 420, (c) => {
  form(c, limb([[60, 90], [300, 190], [640, 330]], [9, 26, 30], 60), '#22161c', sh(260, 60, 330, 220, '#e9b46a', 0.7));
  form(c, limb([[14, 70], [70, 94]], [2, 10], 20), '#d6a950', sh(20, 40, 50, 100, '#fff0c4', 0.8));
  form(c, limb([[210, 150], [256, 170]], [25, 27], 20), '#c99a45', sh(220, 110, 236, 170, '#fff0c4', 0.8));
}, 5);
export function album(ctx, t) {
  ctx.drawImage(felt(), -60, -60);
  halo(ctx, 240, 60, 900, '#ffd48a', 0.42, { flat: 0.8 });
}
/** when = { split, ninety, million, years, ago } */
export function familyPhoto(ctx, t, when, { bg = true, a = 1 } = {}) {
  if (bg) album(ctx, t);
  for (const side of [-1, 1]) {
    const put = onTable(side, t, when);
    const { x, y, turn } = lies(side, t, when);
    const outline = half(side).map(put);
    const lifted = 1 + 0.6 * lin(when.split, when.split + 0.4, t);
    form(ctx, outline.map(([px, py]) => [px + 26 * lifted, py + 34 * lifted]), rgba('#04110e', 0.55));
    const torn = t > when.split - 0.04;
    ctx.save();
    if (torn) form(ctx, half(side, 9).map(put), '#fbf3df'); // the fibres
    ctx.beginPath();
    trace(ctx, outline);
    ctx.clip();
    ctx.translate(x, y);
    ctx.rotate(turn);
    ctx.scale(PLACE.k, PLACE.k);
    ctx.drawImage(picture(), -PHOTO.w / 2, -PHOTO.h / 2, PHOTO.w, PHOTO.h);
    // written by hand along the edge
    const style = { size: 82, font: 'italic', color: '#4a2f22' };
    const ink = (text, from, px, align) => {
      const u = s2(lin(from - 0.06, from + 0.34, t));
      if (u <= 0) return;
      const wide = 460;
      ctx.save();
      ctx.beginPath();
      ctx.rect(align === 'right' ? px - wide : px - 8, 266, 8 + wide * (align === 'right' ? 1 : u), 140);
      ctx.clip();
      type(ctx, text, px, 350, { // above the subtitles
 ...style, align, a: clamp(u * 3) });
      ctx.restore();
    };
    if (side < 0) { ink('90 ', when.ninety, -470, 'left'); ink('MILLION', when.million, -366, 'left'); } else { ink('YEARS ', when.years, 54, 'left'); ink('AGO', when.ago, 302, 'left'); }
    // the paper is not flat: a sheen on the raised edge, darkness where it curls down
    form(ctx, box(-PHOTO.w / 2, -PHOTO.h / 2, PHOTO.w, PHOTO.h), null, sh(-PHOTO.w / 2 - 60, -PHOTO.h / 2, -PHOTO.w / 2 + 420, 0, '#fff3cf', 0.35), torn ? sh(side * -20, 0, side * 90, 0, '#3a231a', 0.4) : sh(620, 400, 500, 300, '#3a231a', 0.3));
    ctx.restore();
  }
  // the corners that hold it
  [[-1, 0, 0], [-1, 0, PHOTO.h], [1, PHOTO.w, 0], [1, PHOTO.w, PHOTO.h]].forEach(([side, px, py]) => {
    const { turn } = lies(side, t, when);
    const [x, y] = onTable(side, t, when)([px, py]);
    const [dx, dy] = [px ? -1 : 1, py ? -1 : 1];
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(turn);
    form(ctx, [[-12 * dx, -12 * dy], [92 * dx, -12 * dy], [-12 * dx, 92 * dy]], '#1b1a22', sh(-60, -60, 40, 40, '#d8b878', 0.45));
    ctx.restore();
  });
  ctx.drawImage(pen(), 1560 + osc(t, 3), 850, 700, 420);
}

/** 1.11 ⇒ 1.12: the sea turns like the page of an album. The two openings stay where they are, open into two pieces of paper and lay themselves side by side */
export function openingsToHalves(ctx, u, { before, after, t }, vowel, when) {
  if (u <= 0) { before(ctx); return; }
  if (u >= 1) { after(ctx); return; }
  album(ctx, t);
  const leaf = still(0, (c) => vowels(c, t, vowel, { shapes: false }));
  const angle = s2(lin(0.02, 0.86, u)) * 1.62;
  const [wide, tall] = [Math.cos(angle), Math.sin(angle)];
  if (wide > 0.01) {
    form(ctx, box(-60 + (W + 120) * wide, -60, 240 * tall + 20, H + 120), null, sh(-60 + (W + 120) * wide, 0, 200 + (W + 120) * wide, 0, '#04110e', 0.6));
    for (let i = 0; i < 40; i++) {
      const [a, b] = [i / 40, (i + 1) / 40];
      const high = 1 + 0.34 * tall * a;
      ctx.drawImage(leaf, a * leaf.width, 0, leaf.width / 40, leaf.height, a * W * wide, H / 2 - (H / 2) * high, (b - a) * W * wide + 1, H * high);
    }
    form(ctx, box(-60, -300, 60 + W * wide, H + 600), rgba('#04110e', Math.round(50 * 0.55 * tall) / 50));
  }
  const old2 = openings(t, vowel);
  [-1, 1].forEach((side, i) => {
    const v = s2(lin(0.06 + 0.06 * i, 0.9 + 0.06 * i, u));
    const goal = resample(halfOnTable(side, t, when), 160);
    const outline = morph(resample(old2[i], 160), goal, v);
    form(ctx, outline.map(([x, y]) => [x + 26 * v, y + 34 * v]), rgba('#04110e', 0.5 * v));
    form(ctx, outline, '#fff6d8', sh(0, H, 0, 300, '#f0cf96', 0.5));
    const seen = s2(lin(0.42, 0.95, u));
    if (seen > 0) {
      ctx.save();
      ctx.beginPath();
      trace(ctx, outline);
      ctx.clip();
      ctx.globalAlpha *= seen;
      familyPhoto(ctx, t, when, { bg: false });
      ctx.restore();
    }
  });
  if (u < 0.3) { // letters and light on the ground go out while the page begins to lift
    ctx.save();
    ctx.globalAlpha *= 1 - s2(lin(0, 0.3, u));
    before(ctx);
    ctx.restore();
  }
}
