// 3.29 · A strip of morning light becomes a password field as long as a shelf. Kaia takes photos for the store, they hang and wait. Luna rolls dot after dot into the field, the shelf shakes its head, everything rolls off. For weeks.
import { memo, art, blob, circlePts, clamp, form, H, halo, limb, lin, mix, P, personF, plate, prng, rgba, ring, s2, scaled, sh, spline, W, widthOf } from '../../../../bausatz/index.mjs';
import { POSE, turnTo } from '../../../../bausatz/hands.mjs';
import { spin, turbine } from './machine.mjs';
import { smooth, timesOf } from './passage.mjs';
import { CAST } from './people.mjs';
import { morning } from './s3_morning.mjs';
import { goods } from './s3_store.mjs';
import { clipped, fullArm, type } from './s3_teile.mjs';

/** The field: its left end lies behind Luna, she rolls the dots into it */
const HER = { x: 214, y: 470, r: 132 };
const FIELD = { x: 236, y: 412, wide: 1104, high: 116 };
const DOT = { r: 29, count: 8, first: 424, gap: 84 };
const FLOOR = 1002;
const PIVOT = [420, FIELD.y + FIELD.high / 2]; // its left bracket

/** When what happens in 3.29 */
export function passwordPlan(s) {
  const a = s.r('3.29');
  const w = (word, nth = 0) => s.T.G(word, nth, a - 0.05);
  return {
    a, photo: [w('store') + 0.16, w('more') + 0.1], rounds: [w('online') + 0.1, w('weeks') + 0.38, w('remember') + 0.23],
    for: w('for') - 0.05, weeks: w('weeks') - 0.05, no: w('luna') + 0.42, title: w('instagram') - 0.2, end: s.r('3.30'),
  };
}

// ── one round: eight dots in, the shelf shakes its head, everything out. Seconds since its start ──
const [EVERY, ROLL, NO, OUT, PULL] = [0.05, 0.28, 0.62, 0.86, 9000];
const roundTilt = (since) => 0.085 * smooth(OUT - 0.06, OUT + 0.12, since) * (1 - smooth(1.3, 1.5, since));
const roundShake = (since) => {
  const x = (since - NO) / 0.36;
  return x > 0 && x < 1 ? 26 * Math.sin(x * Math.PI * 4) * (1 - x) ** 0.6 : 0;
};
/** How the board stands: shake in px, tilt in radians. It turns round its left bracket */
function boardAt(t, plan) {
  let [shake, tilt] = [0, 0];
  for (const start of plan.rounds) {
    shake += roundShake(t - start);
    tilt += roundTilt(t - start);
  }
  return { shake, tilt };
}
/** How far along the board dot i is while it rolls in: the first one rolls farthest */
const rollsIn = (since, i) => mix(HER.x + 60, DOT.first + (DOT.count - 1 - i) * DOT.gap, 1 - (1 - clamp((since - i * EVERY) / ROLL)) ** 2.2);

/** The places in the heap on the floor, in the order in which they are filled */
const HEAP = (() => {
  const step = DOT.r * 1.9;
  const rows = [[8, 1356], [7, 1380], [6, 1404], [4, 1440]];
  const random = prng(12);
  return rows.flatMap(([count, from], row) => Array.from({ length: count }, (_, i) => [from + (i + (row % 2) * 0.5) * step + 9 * (random() - 0.5), FLOOR - DOT.r - row * DOT.r * 1.58 + 5 * (random() - 0.5)]));
})();
/** Dot i of a round: { x, y, turn, where } or null. where: 'field', 'fall', 'heap'. The very last one does not stop at the heap, the next picture follows it. */
function dotAt(t, plan, round, i) {
  const since = t - plan.rounds[round];
  if (since < i * EVERY) return null;
  const rolls = Math.max(0, since - OUT);
  const along = rollsIn(since, i) + 0.5 * PULL * rolls ** 2;
  const home = rollsIn(9, i);
  const edge = FIELD.x + FIELD.wide + DOT.r * 0.4;
  if (along < edge) {
    const { shake, tilt } = boardAt(t, plan);
    const dx = along - PIVOT[0];
    return { x: PIVOT[0] + dx * Math.cos(tilt) + shake, y: PIVOT[1] + dx * Math.sin(tilt), turn: along / DOT.r, where: 'field' };
  }
  // over the edge, down to the heap
  const left = plan.rounds[round] + OUT + Math.sqrt((2 * (edge - home)) / PULL);
  const last = round === plan.rounds.length - 1 && i === DOT.count - 1;
  const slot = last ? [1980, FLOOR - DOT.r + 26] : HEAP[round * DOT.count + i];
  const from = [edge, PIVOT[1] + (edge - PIVOT[0]) * Math.sin(0.085)];
  const down = clamp((t - left) / 0.36);
  if (last && down >= 1) return { x: slot[0] + (t - left - 0.36) * 1500, y: slot[1], turn: 40 + (t - left) * 50, where: 'fall' };
  const hop = down >= 1 ? 26 * Math.abs(Math.sin((t - left - 0.36) * 11)) * Math.exp(-(t - left - 0.36) * 9) : 0;
  return { x: mix(from[0], slot[0], down), y: mix(from[1], slot[1], down * down) - hop, turn: along / DOT.r, where: down < 1 ? 'fall' : 'heap' };
}
/** The dot that rolls out of the door at the end */
export const lastDot = (t, plan) => dotAt(t, plan, plan.rounds.length - 1, DOT.count - 1);
const dotPicture = () => art('password dot', 80, 80, (c) => {
  form(c, circlePts(40, 40, 36, 60), '#2b2070', sh(74, 76, 34, 34, '#120b3c', 0.9), sh(0, 6, 26, 28, '#8f8cf0', 0.8));
  halo(c, 28, 26, 13, '#e6f7ff', 0.95);
}, 2);
/** One dot of the password, a dark ball. size 1 = as big as in the field */
export function dot(c, x, y, size = 1) {
  const r = DOT.r * size;
  c.drawImage(dotPicture(), x - r * 1.11, y - r * 1.11, r * 2.22, r * 2.22);
}

// ── the wall in the morning ──
const wall = () => memo('password wall', () => plate(W + 200, H + 120, (x, y) => clamp(0.06 + 0.62 * (x / (W + 200)) + 0.3 * clamp((y - 560) / 460) + 0.2 * clamp((300 - y) / 300)),
  [[0, '#ffd8ac'], [0.24, '#f6ae98'], [0.48, '#d5829a'], [0.74, '#935aa4'], [1, '#54408f']], { grain: 0.15, step: 5, seed: 61 }));
const things = () => art('password wall', W + 200, H + 120, (c) => {
  c.drawImage(wall(), 0, 0);
  c.translate(100, 60);
  for (let x = -60; x < W + 100; x += 132) form(c, (q) => q.rect(x, -60, 4, 1000), rgba('#7a4488', 0.4), sh(x + 12, 0, x, 0, '#ffe0c4', 0.3));
  // the shelf above
  form(c, [[706, 214], [1960, 214], [2000, 270], [746, 270]], rgba('#4f2f7c', 0.5));
  goods(c, 716, 1960, 196, 31, { light: [0, 100], lit: '#fff0d6', high: 128, tones: ['#3f8a94', '#f3d7c4', '#5a48ae', '#e2807f', '#352f86', '#f0b487'], shade: '#4f3480' });
  form(c, (q) => q.rect(696, 196, 1400, 20), '#9a5a92', sh(0, 220, 0, 200, '#46296c', 0.85), sh(660, 0, 1260, 0, '#ffcfae', 0.7));
  // the floor
  form(c, (q) => q.rect(-100, 930, W + 200, 200), '#6f4688', sh(0, H + 60, 0, 930, '#2c1c5c', 0.95), sh(-100, 0, 900, 0, '#ffb890', 0.75));
  form(c, (q) => q.rect(-100, 924, W + 200, 12), '#f0b8a8', sh(W, 0, 400, 0, '#6f4688', 0.9));
  // the bench the letters stand on
  form(c, [[1270, 822], [1320, 830], [1380, 930], [1270, 930]], rgba('#3f2668', 0.55));
  form(c, (q) => q.rect(70, 806, 1210, 126), '#a9668e', sh(0, 950, 0, 820, '#46296c', 0.9), sh(40, 0, 640, 0, '#ffc09a', 0.75));
  for (let x = 96; x < 1240; x += 236) form(c, (q) => q.roundRect(x, 842, 212, 78, 6), rgba('#5f3678', 0.42), sh(x + 200, 0, x + 120, 0, '#ffc09a', 0.35));
  form(c, (q) => q.rect(56, 792, 1240, 20), '#ffd2b4', sh(1300, 0, 400, 0, '#9a6090', 0.85), sh(0, 814, 0, 800, '#9a6090', 0.7));
}, 1);

/** FOR WEEKS: letters as high as a cake come up behind the bench with their words, and a plant has time to grow through them. grown 0..1 */
function weeks(ctx, t, plan, grown) {
  const text = 'FOR WEEKS';
  let x = 118;
  const [size, base] = [206, 794];
  for (let i = 0; i < text.length; i++) {
    const letter = text[i];
    const wide = widthOf(ctx, letter, { size }) + 7;
    const starts = i < 3 ? plan.for + i * 0.04 : plan.weeks + (i - 4) * 0.04;
    const up = clamp((t - starts) / 0.34);
    if (letter !== ' ' && up > 0) {
      const landed = Math.max(0, t - starts - 0.34);
      const y = base + 182 * (1 - up) ** 2.4 - (up >= 1 ? 13 * Math.abs(Math.sin(landed * 14)) * Math.exp(-landed * 8) : 0);
      clipped(ctx, (c) => c.rect(x - 20, 300, wide + 60, base - 299), (c) => {
        type(c, letter, x + 6, y + 1, { size, color: '#a4577e' });
        type(c, letter, x, y, { size, color: '#33206c' });
      });
    }
    x += wide;
  }
  // the plant
  const path = spline([[1206, 740], [1196, 676], [1140, 652], [1086, 690], [1060, 752], [990, 774], [930, 716], [880, 652], [812, 676], [770, 748], [700, 772], [640, 700], [560, 652], [490, 716], [430, 774], [360, 726], [290, 652], [220, 676], [170, 748]], 150);
  const long = Math.max(3, Math.round(path.length * (0.06 + 0.9 * grown)));
  const some = path.slice(0, long);
  form(ctx, limb(some, [6, 5, 4.2, 3.4, 2]), '#2f7f74', sh(0, 800, 0, 700, '#174058', 0.6));
  for (let i = 4; i < long - 1; i += 5) {
    const [lx, ly] = path[i];
    const side = i % 2 ? 1 : -1;
    const open = clamp((long - i) / 10);
    const angle = Math.atan2(path[Math.min(i + 1, path.length - 1)][1] - path[i - 1][1], path[Math.min(i + 1, path.length - 1)][0] - path[i - 1][0]) + side * 1.1 + 0.08 * Math.sin(t * 1.6 + i);
    const s = 40 * open;
    const [ax, ay] = [Math.cos(angle), Math.sin(angle)];
    form(ctx, (q) => blob(q, [[lx, ly, 1], [lx + s * 0.5 * ax - s * 0.34 * ay, ly + s * 0.5 * ay + s * 0.34 * ax], [lx + s * ax, ly + s * ay, 1], [lx + s * 0.5 * ax + s * 0.34 * ay, ly + s * 0.5 * ay - s * 0.34 * ax]]), i % 3 ? '#46a08c' : '#2f8280', sh(lx + s, ly + s, lx, ly, '#174f68', 0.7), sh(lx - 10, ly - 26, lx + 8, ly, '#e2f6be', 0.8));
  }
  form(ctx, [[1166, 734], [1250, 734], [1236, 796], [1180, 796]], '#dd6f4c', sh(1258, 0, 1194, 0, '#5f2a60', 0.9), sh(1162, 0, 1182, 0, '#ffd2a4', 0.8));
  form(ctx, (q) => q.roundRect(1158, 724, 100, 18, 4), '#ee9066', sh(1264, 0, 1204, 0, '#5f2a60', 0.85));
}

// ── what Kaia wants to post ──
const LINE = [[-40, 66], [150, 100], [330, 112], [500, 100], [664, 62]]; // the string the photos hang on
const PHOTOS = [{ x: 210, y: 105, seed: 7, ground: '#2f8b92', tones: ['#ffd8ac', '#f08a72', '#fff0dc'] }, { x: 420, y: 107, seed: 23, ground: '#e2766c', tones: ['#ffe6c8', '#4a3fa0', '#59b3ac'] }];
const PAPER = [156, 178];
const photo = (i) => art(`password photo ${i}`, PAPER[0], PAPER[1], (c) => {
  const { seed, ground, tones } = PHOTOS[i];
  form(c, (q) => q.roundRect(0, 0, PAPER[0], PAPER[1], 7), '#fff8ec', sh(PAPER[0], PAPER[1], 70, 80, '#d9b3c4', 0.7));
  clipped(c, (q) => q.rect(12, 12, 132, 126), (q) => {
    form(q, (p) => p.rect(12, 12, 132, 126), ground, sh(144, 0, 40, 0, '#33206c', 0.6), sh(12, 12, 70, 60, '#fff0d6', 0.55));
    form(q, (p) => p.rect(12, 116, 132, 30), '#fbe3cf', sh(150, 0, 50, 0, '#8f5f9c', 0.6));
    goods(q, 24, 138, 118, seed, { light: [0, 0], lit: '#fff8ec', high: 92, tones, shade: '#4f3480' });
  });
  form(c, (q) => blob(q, [[30, 166, 1], [19, 156], [23, 148], [30, 152, 1], [37, 148], [41, 156]]), '#e2604f'); // a heart: a post
}, 2);
/** The string, and the photos that fly to it out of her phone. from = the phone, on the screen */
function photos(ctx, t, plan, from) {
  form(ctx, limb(spline(LINE, 30), [2.4, 2.4, 2.4]), '#7a3f78');
  for (const [px, py] of [LINE[4]]) form(ctx, circlePts(px, py, 7, 16), '#ffe6c8', sh(px + 8, py + 8, px - 2, py - 2, '#7a3f78', 0.8));
  PHOTOS.forEach(({ x, y }, i) => {
    const since = t - plan.photo[i];
    if (since <= 0) return;
    const fly = s2(clamp(since / 0.56));
    const hang = Math.max(0, since - 0.5);
    const at = [mix(from[0], x, fly), mix(from[1], y, fly) - 150 * Math.sin(Math.PI * fly)];
    const size = mix(0.1, 1, fly); // it grows out from behind the phone
    if (fly >= 1) form(ctx, [[x - 64, y + 34], [x + 100, y + 34], [x + 108, y + 206], [x - 56, y + 206]], rgba('#8a4a86', 0.34)); // its shadow on the wall
    scaled(ctx, at[0], at[1], size, (c) => {
      c.drawImage(photo(i), -PAPER[0] / 2, 8, PAPER[0], PAPER[1]);
      form(c, (q) => q.roundRect(-9, -8, 18, 34, 5), '#f0b062', sh(12, 0, -4, 0, '#8a4a5c', 0.8)); // its peg
    }, mix(0.5, 0, fly) + 0.2 * ring(hang, 1.5, 2.6) + 0.012 * Math.sin(t * 1.3 + i * 2));
  });
}

/** INSTAGRAM · PASSWORD stands on the field, with its words. Letters 74 px high, x = where it begins */
const TITLE = { text: 'INSTAGRAM · PASSWORD', size: 74, x: 366, wide: { I: 26, N: 63, S: 56, T: 52, A: 62, G: 66, R: 58, M: 74, ' ': 24, '·': 30, P: 55, W: 88, O: 66, D: 63 } };
/**
 * The board that is a field. come 0..1: 0 = a strip of light on the wall, 1 = the board. long 0..1 = how far the light has come along the wall
 */
function field(ctx, t, plan, { come = 1, long = 1 } = {}) {
  const { shake, tilt } = boardAt(t, plan);
  const { x, y, wide, high } = FIELD;
  const left = mix(-260, x, s2(clamp(come * 1.6)));
  const right = mix(-260, x + wide, long);
  if (right <= left + 4) return;
  ctx.save();
  ctx.translate(PIVOT[0] + shake, PIVOT[1]);
  ctx.rotate(tilt);
  ctx.translate(-PIVOT[0], -PIVOT[1]);
  const solid = smooth(0.35, 1, come);
  halo(ctx, (left + right) / 2, y + high / 2, 460, '#fff6dc', 0.6 * (1 - solid) + 0.16, { flat: 0.4 });
  if (solid > 0) {
    ctx.save();
    ctx.globalAlpha *= 0.55 * solid;
    form(ctx, (q) => q.roundRect(left + 34, y + 46, right - left, high, 30), '#7a3f78'); // its shadow on the wall
    ctx.restore();
    for (const at of [420, 1240]) {
      const thick = Math.min(1, 5 * solid);
      form(ctx, limb([[at, y + high - 8 - 8 * (1 - thick)], [at, y + high + 74 * solid]], [13 * thick, 9 * thick]), '#d79f38', sh(at + 14, 0, at - 4, 0, '#7a4468', 0.8));
      form(ctx, circlePts(at, y + high + 78 * solid, 12 * solid, 20), '#d79f38', sh(at + 14, y + high + 90, at, y + high + 74, '#7a4468', 0.8));
    }
    form(ctx, (q) => q.roundRect(left, y - 16 * solid, right - left, high + 20 * solid, 30), '#c98fb4', sh(left, 0, left + 800, 0, '#ffdcc4', 0.8));
  }
  form(ctx, (q) => q.roundRect(left, y, right - left, high, mix(2, 28, come)), '#fffaf0', sh(0, y + high + 30, 0, y + high * 0.5, '#e4b4c0', 0.6 * solid), sh(right + 40, 0, right - 340, 0, '#d8aed0', 0.65 * solid));
  if (solid > 0) form(ctx, (q) => q.roundRect(left + 13, y + 13, right - left - 26, high - 26, 18), rgba('#fff4e2', solid), sh(0, y - 6, 0, y + 34, '#cf97b6', 0.8 * solid), sh(0, y + high, 0, y + high - 34, '#ffffff', 0.7 * solid));
  let at = TITLE.x;
  for (let i = 0; i < TITLE.text.length; i++) {
    const letter = TITLE.text[i];
    const w = (TITLE.wide[letter] * 0.985 * TITLE.size) / 82;
    const up = clamp((t - plan.title - i * 0.012) / 0.2);
    if (letter !== ' ' && up > 0) {
      const by = y - 15 + 66 * (1 - s2(up)) - (shake ? Math.abs(3 * Math.sin(i * 2.4 + t * 60)) : 0);
      clipped(ctx, (c) => c.rect(at - 20, y - 130, w + 60, 115), (c) => {
        type(c, letter, at + 5, by - 2, { size: TITLE.size, font: 'sans', weight: 800, color: '#a4577e' });
        type(c, letter, at, by, { size: TITLE.size, font: 'sans', weight: 800, color: '#33206c' });
      });
    }
    at += w;
  }
  // the cursor waits, the first dot pushes it along
  const round = plan.rounds.findLastIndex((start) => t >= start);
  const since = round < 0 ? 9 : t - plan.rounds[round];
  const cursor = Math.max(DOT.first - 44, since < OUT ? rollsIn(since, 0) + 46 : 0);
  const blink = clamp(10 * solid - 9) * clamp(0.5 + 1.1 * (Math.sin(t * 9) + 0.3)); // it comes and goes in three pictures, not in one
  if (blink > 0) form(ctx, (q) => q.roundRect(cursor, y + 26, 6, high - 52, 3), rgba(P.c3, blink));
  ctx.restore();
}
/** Where Kaia's phone is in her units */
const phoneAt = (up) => [-206, mix(-664, -880, up)];
/** Kaia with her phone: its back lies in her hand, the other hand is on her hip. up 0..1 = how high she holds it, turn = her head */
function kaiaWithPhone(ctx, t, x, y, h, { up, flash, turn }) {
  form(ctx, [[x - 90, y - 6], [x + 70, y - 10], [x + 520, y + 40], [x + 330, y + 64]], rgba('#24144f', 0.5));
  personF(ctx, x, y, h, { t, look: CAST.kaia, hair: 'bun', arms: 'none', turn, nod: mix(-0.05, 0.12, up), l: 1, r: 0.35, shade: 0.6, lean: -6 });
  apronOn(ctx, x, y, h, { lean: -6 });
  scaled(ctx, x, y, h / 1000, (c) => {
    const cloth = { sun: [-0.86, -0.5], shine: 0.95, rim: 0.2, shade: 0.7, wide: [45, 40, 29], size: 112 };
    fullArm(c, CAST.kaia, [94, -768], [116, -546], { pose: POSE.rest, side: 'left', ...turnTo([-0.8, 0.5, 0.25], [-0.2, -0.3, -0.95], 'left') }, { ...cloth, shine: 0.7, elbow: [206, -640] });
    const [px, py] = phoneAt(up);
    const how = { pose: POSE.phone, side: 'right', ...turnTo([mix(-0.8, -0.5, up), mix(-0.6, -0.86, up), mix(0.1, 0, up)], [0, mix(0.1, 0, up), -1], 'right') };
    const [palm, elbow] = [[px + mix(22, 10, up), py + mix(34, 40, up)], [mix(-150, -206, up), mix(-600, -620, up)]];
    fullArm(c, CAST.kaia, [-104, -768], palm, how, { ...cloth, elbow, part: 'upper' });
    scaled(c, px, py, 1, (q) => {
      form(q, (p) => p.roundRect(-34, -62, 70, 124, 12), '#1d1450', sh(40, 0, 0, 0, '#0c0830', 0.8), sh(-38, 0, -20, 0, '#ffe0c0', 0.8));
      form(q, circlePts(-14, -42, 9, 20), '#8fe6ff');
    }, mix(-0.42, 0.06, up));
    fullArm(c, CAST.kaia, [-104, -768], palm, how, { ...cloth, elbow, part: 'below' });
    if (flash > 0) halo(c, px - 14, py - 42, 330, '#ffffff', flash);
  });
}
/** The cream apron on somebody drawn with personF, same place and height. lean as there, back: from behind there is only a bow */
export function apronOn(ctx, x, y, h, { lean = 0, back = 0, l = 1, r = 0.4, lit = '#ffffff', shade = '#a58ac6' } = {}) {
  scaled(ctx, x, y, h / 1000, (c) => {
    c.translate(lean, 0);
    if (back) {
      form(c, limb([[-112, -566], [0, -556], [112, -566]], [9, 9, 9]), '#efe0d8', sh(130, 0, 0, 0, shade, 0.7));
      for (const side of [-1, 1]) form(c, (q) => blob(q, [[0, -556, 1], [side * 46, -590], [side * 66, -556], [side * 40, -534]]), '#fbeee4', sh(side * 60, -520, 0, -560, shade, 0.7));
      for (const side of [-1, 1]) form(c, limb([[0, -552], [side * 22, -480], [side * 30, -420]], [7, 9, 7]), '#fbeee4', sh(0, -400, 0, -520, shade, 0.7));
      for (const side of [-1, 1]) form(c, limb([[side * 34, -815], [side * 60, -700], [side * 112, -575]], [8, 8, 8]), '#efe0d8', sh(130, 0, 0, 0, shade, 0.7));
      return;
    }
    for (const side of [-1, 1]) form(c, limb([[side * 36, -818], [side * 52, -778], [side * 60, -742]], [8, 9, 9]), '#efe0d8', sh(60, 0, -20, 0, shade, 0.7));
    const cut = [[-68, -748, 1], [0, -738], [68, -748, 1], [80, -650], [112, -566], [118, -470], [112, -345], [60, -330], [0, -326], [-60, -330], [-112, -345], [-118, -470], [-112, -566], [-80, -650]];
    form(c, (q) => blob(q, cut), '#fbeee4', sh(150, -300, 10, -470, shade, 0.7), sh(-130, 0, -76, 0, lit, 0.9 * l), sh(130, 0, 96, 0, lit, 0.5 * r), sh(0, -310, 0, -420, shade, 0.4));
    form(c, limb([[-111, -566], [0, -554], [111, -566]], [6, 6, 6]), '#e7d2d8', sh(120, 0, -20, 0, shade, 0.7));
    form(c, (q) => q.roundRect(-54, -500, 108, 78, 9), '#f2e0de', sh(60, -400, 0, -480, shade, 0.6), sh(0, -503, 0, -496, shade, 0.8));
  });
}

/** How near we are: it all grows round (960, 560) */
export const passwordPush = (t, plan) => 1 + 0.025 * lin(plan.a, plan.end, t);
const KAIA = { x: 1640, y: FLOOR - 4, h: 640 };
/** 3.29. show = { come, long } as in field, { last: false } leaves the last dot out: for the passages */
export function password(ctx, t, s, show = {}) {
  const plan = passwordPlan(s);
  const push = passwordPush(t, plan);
  const lastRound = plan.rounds.length - 1;
  ctx.save();
  ctx.translate(960, 560);
  ctx.scale(push, push);
  ctx.translate(-960, -560);
  ctx.drawImage(things(), -100, -60);
  // the light of a day goes over the wall with every try, and between them it is night
  const now = plan.rounds.findLastIndex((start) => t >= start - 0.1);
  const share = now < 0 ? 0 : clamp((t - plan.rounds[now] + 0.1) / 1.3);
  const sun = mix(-420, 1500, share);
  if (now >= 0) for (const dx of [0, 236]) form(ctx, [[sun + dx, -20], [sun + dx + 200, -20], [sun + dx - 120, 924], [sun + dx - 320, 924]], rgba('#ffeec4', 0.4 * Math.sin(Math.PI * share) ** 0.5));
  const night = plan.rounds.slice(1).reduce((dark, start) => Math.max(dark, Math.exp(-(((t - start + 0.08) / 0.13) ** 2))), 0);
  const up = smooth(plan.a + 0.35, plan.a + 0.8, t) * (1 - smooth(plan.photo[1] + 0.45, plan.photo[1] + 0.95, t));
  const [px, py] = phoneAt(up);
  photos(ctx, t, plan, [KAIA.x + (px * KAIA.h) / 1000, KAIA.y + (py * KAIA.h) / 1000]);
  weeks(ctx, t, plan, clamp((t - plan.rounds[0]) / (plan.end - plan.rounds[0] - 0.4)));
  field(ctx, t, plan, show);
  const order = (r, i) => r * DOT.count + i;
  const draw = (wanted) => {
    for (let r = 0; r <= lastRound; r++) for (let i = 0; i < DOT.count; i++) {
      const at = dotAt(t, plan, r, i);
      if (at && wanted(at, order(r, i)) && !(show.last === false && r === lastRound && i === DOT.count - 1)) dot(ctx, at.x, at.y);
    }
  };
  draw((at) => at.where === 'field');
  // Luna: at every "no" she stops and turns back a little
  const back = plan.rounds.reduce((sum, start) => sum + smooth(NO, NO + 0.26, t - start) * (1 - smooth(NO + 0.3, NO + 0.8, t - start)), 0);
  form(ctx, circlePts(HER.x + 26, HER.y + 40, HER.r, 60), rgba('#7a3f78', 0.45));
  halo(ctx, HER.x, HER.y, 300, P.c1, 0.5);
  turbine(ctx, HER.x - 9 * back, HER.y + 4 * Math.sin(t * 1.3), HER.r, { turn: spin(t, -20, 1.6) - 1.3 * back, blur: 0.35 * (1 - back), lit: 0.9 - 0.35 * back, glow: 0.5 * (1 - back) });
  const fallen = plan.rounds.reduce((sum, start) => sum + clamp((t - start - 1.35) / 0.4), 0);
  if (fallen > 0) form(ctx, (q) => q.ellipse(1590, FLOOR + 4, 250 + 12 * fallen, 24, 0, 0, 7), null, sh(0, FLOOR - 30, 0, FLOOR + 6, '#24144f', 0.75 * clamp(fallen)));
  draw((at, n) => at.where === 'heap' && n % 3 === 0);
  const flash = plan.photo.reduce((sum, time) => sum + smooth(time - 0.11, time + 0.03, t) * Math.exp(-9 * Math.max(0, t - time)), 0); // it comes in four pictures, never in one
  kaiaWithPhone(ctx, t, KAIA.x, KAIA.y, KAIA.h, { up, flash: clamp(flash), turn: -0.62 + 0.2 * ring(t - plan.no, 2, 3.2) });
  draw((at, n) => at.where === 'fall' || (at.where === 'heap' && n % 3 > 0));
  if (night > 0.01) {
    ctx.save();
    ctx.globalAlpha *= 0.36 * night;
    ctx.fillStyle = '#1c1248';
    ctx.fillRect(-60, -60, W + 120, H + 120);
    ctx.restore();
  }
  ctx.restore();
}

// ── 3.28 → 3.29 ──
/** The open door throws its light round the corner. A strip of it runs along the wall and stays there as a white field. */
export const lightIsAField = {
  k: 'fn', lead: 0.32, dur: 1.42,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const next = timesOf(s, '3.29', '3.30');
    const pan = smooth(0, 0.9, u);
    const wide = W + 150;
    ctx.save();
    ctx.translate(-wide * pan, 0);
    if (pan < 0.99) morning(ctx, t, s);
    ctx.restore();
    ctx.save();
    ctx.translate(wide * (1 - pan), 0);
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, -10, W + 200, H + 20);
    ctx.clip();
    password(ctx, t, next, { come: smooth(0.36, 0.72, u), long: smooth(0.14, 0.62, u) });
    ctx.restore();
    // the corner of the room
    form(ctx, (q) => q.rect(-152, -10, 154, H + 20), '#4a2f7c', sh(-152, 0, -20, 0, '#33206a', 0.8), sh(6, 0, -40, 0, '#ffcfae', 0.85));
    ctx.restore();
  },
};
