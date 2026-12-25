// 3.29 · A strip of morning light becomes a password field as long as a shelf. Luna lays dot after dot into it, the shelf shakes its head, everything rolls off. For weeks.
import { memo, art, blob, circlePts, clamp, form, H, halo, limb, lin, mix, P, personF, plate, prng, rgba, s2, scaled, sh, spline, W, widthOf } from '../../../../bausatz/index.mjs';
import { spin, turbine } from './machine.mjs';
import { smooth, timesOf } from './passage.mjs';
import { CAST } from './people.mjs';
import { morning } from './s3_morning.mjs';
import { goods } from './s3_store.mjs';
import { armTo, clipped, type } from './s3_teile.mjs';

/** The field, and the dots in it */
export const FIELD = { x: 128, y: 412, wide: 1180, high: 116 };
const DOT = { r: 29, count: 8, first: 226, gap: 80 };
const HER = { x: 250, y: 178, r: 126 };
const ROUND = 1.3; // seconds: eight dots in, one shake, everything out
const FLOOR = 1002;

/** When what happens in 3.29 */
export function passwordPlan(s) {
  const a = s.r('3.29');
  const w = (word, nth = 0) => s.T.G(word, nth, a - 0.05);
  const first = a + 0.5;
  return { a, first, rounds: [0, 1, 2, 3].map((i) => first + i * ROUND), photo: [w('store') + 0.16, w('more') + 0.1], weeks: w('weeks'), luna: w('luna'), instagram: w('instagram'), password: w('password'), end: s.r('3.30') };
}

// ── where a dot is ──
/** The places in the heap on the floor, in the order in which they are filled */
const HEAP = (() => {
  const step = DOT.r * 1.9;
  const rows = [[8, 1290], [7, 1312], [6, 1336], [5, 1362], [4, 1392], [2, 1448]]; // left of her, so nothing falls before her face
  const random = prng(12);
  return rows.flatMap(([count, from], row) => Array.from({ length: count }, (_, i) => [from + (i + (row % 2) * 0.5) * step + 9 * (random() - 0.5), FLOOR - DOT.r - row * DOT.r * 1.58 + 5 * (random() - 0.5)]));
})();
const OUT = 0.94; // after so many seconds of a round the dots begin to roll
const roundTilt = (since) => 0.085 * smooth(OUT - 0.05, OUT + 0.11, since) * (1 - smooth(1.3, 1.5, since));
const roundShake = (since) => (since > 0.78 && since < 1.04 ? 30 * Math.sin(((since - 0.78) / 0.26) * Math.PI * 6) * (1 - (since - 0.78) / 0.26) ** 0.7 : 0);
/** How the board stands: shake in px, tilt in radians. It turns round its left bracket */
function boardAt(t, plan) {
  let [shake, tilt] = [0, 0];
  for (const start of plan.rounds) {
    shake += roundShake(t - start);
    tilt += roundTilt(t - start);
  }
  return { shake, tilt };
}
const PIVOT = [320, FIELD.y + FIELD.high / 2];
/**
 * Dot i of a round: { x, y, turn, where } or null. where: 'fly' from Luna to the field, 'field', 'fall', 'heap'.
 * The very last one (last = true) does not stop at the heap, the next picture follows it.
 */
export function dotAt(t, plan, round, i) {
  const since = t - plan.rounds[round];
  const start = i * 0.074;
  if (since < start) return null;
  const home = [DOT.first + i * DOT.gap, FIELD.y + FIELD.high / 2];
  const flight = clamp((since - start) / 0.2);
  if (flight < 1) return { x: mix(HER.x + 40, home[0], flight), y: mix(HER.y, home[1], flight) - 120 * 4 * flight * (1 - flight) * (0.4 + 0.08 * i), turn: 0, where: 'fly', size: mix(0.35, 1, s2(flight)) };
  const { shake, tilt } = boardAt(t, plan);
  const rolls = Math.max(0, since - OUT);
  const way = 0.5 * 5200 * rolls ** 2; // px along the board
  const x = home[0] + way;
  const edge = FIELD.x + FIELD.wide + DOT.r * 0.4;
  if (x < edge) {
    const [dx, dy] = [x - PIVOT[0], home[1] - PIVOT[1]];
    return { x: PIVOT[0] + dx * Math.cos(tilt) - dy * Math.sin(tilt) + shake, y: PIVOT[1] + dx * Math.sin(tilt) + dy * Math.cos(tilt), turn: way / DOT.r, where: 'field', size: 1 };
  }
  // over the edge, down to the heap
  const left = plan.rounds[round] + OUT + Math.sqrt((edge - home[0]) / 2600);
  const last = round === plan.rounds.length - 1 && i === 0;
  const order = round * DOT.count + (DOT.count - 1 - i);
  const slot = last ? [1980, FLOOR - DOT.r + 26] : HEAP[order % HEAP.length];
  const from = [edge, PIVOT[1] + (edge - PIVOT[0]) * Math.sin(0.085)];
  const down = clamp((t - left) / 0.36);
  if (last && down >= 1) return { x: slot[0] + (t - left - 0.36) * 1500, y: slot[1], turn: 40 + (t - left) * 50, where: 'fall', size: 1 };
  const hop = down >= 1 ? 26 * Math.abs(Math.sin((t - left - 0.36) * 11)) * Math.exp(-(t - left - 0.36) * 9) : 0;
  return { x: mix(from[0], slot[0], down), y: mix(from[1], slot[1], down * down) - hop, turn: way / DOT.r, where: down < 1 ? 'fall' : 'heap', size: 1 };
}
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
const wall = () => memo('password wall', () => plate(W + 200, H + 120, (x, y) => clamp(0.12 + 0.5 * (x / (W + 200)) + 0.34 * clamp((y - 640) / 460) + 0.16 * clamp((260 - y) / 300)),
  [[0, '#ffe7cd'], [0.28, '#ffcdb8'], [0.55, '#eba9b8'], [0.8, '#bd8bc8'], [1, '#7f63b0']], { grain: 0.14, step: 5, seed: 61 }));
const things = () => art('password wall', W + 200, H + 120, (c) => {
  c.drawImage(wall(), 0, 0);
  c.translate(100, 60);
  for (let x = -60; x < W + 100; x += 132) form(c, (q) => q.rect(x, -60, 4, 1000), rgba('#a86a9a', 0.35), sh(x + 12, 0, x, 0, '#fff0e0', 0.35));
  // the shelf above
  form(c, [[640, 214], [1960, 214], [2000, 270], [680, 270]], rgba('#8f5f9c', 0.42));
  goods(c, 650, 1960, 196, 31, { light: [0, 100], lit: '#fff3df', high: 128, tones: ['#4f8f9a', '#f3d7c4', '#6a55b8', '#e58f8f', '#3f3a8c', '#f0b487'], shade: '#6a4488' });
  form(c, (q) => q.rect(630, 196, 1400, 20), '#a9668c', sh(0, 220, 0, 200, '#5a3a78', 0.8), sh(600, 0, 1200, 0, '#ffd9bc', 0.7));
  // the floor
  form(c, (q) => q.rect(-100, 930, W + 200, 200), '#8d5f98', sh(0, H + 60, 0, 930, '#3f2a70', 0.9), sh(-100, 0, 900, 0, '#ffc9a4', 0.75));
  form(c, (q) => q.rect(-100, 924, W + 200, 12), '#f4c9bd', sh(W, 0, 500, 0, '#8d5f98', 0.8));
  // the bench the letters stand on
  form(c, [[1270, 822], [1320, 830], [1380, 930], [1270, 930]], rgba('#5a3a78', 0.45));
  form(c, (q) => q.rect(70, 806, 1210, 126), '#c27f9c', sh(0, 950, 0, 820, '#5a3a78', 0.85), sh(40, 0, 640, 0, '#ffd0ae', 0.7));
  for (let x = 96; x < 1240; x += 236) form(c, (q) => q.roundRect(x, 842, 212, 78, 6), rgba('#7a4a88', 0.35), sh(x + 200, 0, x + 120, 0, '#ffd0ae', 0.35));
  form(c, (q) => q.rect(56, 792, 1240, 20), '#ffdcc4', sh(1300, 0, 500, 0, '#b0789c', 0.8), sh(0, 814, 0, 800, '#b0789c', 0.7));
}, 1);
/** FOR WEEKS, letters as high as a cake, and a plant that has time to grow through them. grown 0..1 */
function weeks(ctx, t, plan, grown) {
  const text = 'FOR WEEKS';
  let x = 118;
  const [size, base] = [206, 794];
  for (let i = 0; i < text.length; i++) {
    const letter = text[i];
    const wide = widthOf(ctx, letter, { size }) + 7;
    const drop = clamp((t - (plan.weeks - 0.6) - i * 0.045) / 0.42);
    if (letter !== ' ' && drop > 0) { // they fall from above, behind the board
      const y = base - 940 * (1 - drop * drop) - 12 * Math.abs(Math.sin(Math.max(0, t - plan.weeks + 0.18 - i * 0.045) * 17)) * Math.exp(-Math.max(0, t - plan.weeks + 0.18 - i * 0.045) * 9);
      if (drop >= 1) form(ctx, [[x + 14, base + 1], [x + wide * 0.86, base + 1], [x + wide * 0.86 + 50, base + 12], [x + 62, base + 12]], rgba('#8a5088', 0.5));
      type(ctx, letter, x + 5, y + 1, { size, color: '#b0729c' });
      type(ctx, letter, x, y, { size, color: '#3b2478' });
    }
    x += wide;
  }
  // the plant
  const path = spline([[1206, 740], [1196, 676], [1140, 652], [1086, 690], [1060, 752], [990, 774], [930, 716], [880, 652], [812, 676], [770, 748], [700, 772], [640, 700], [560, 652], [490, 716], [430, 774], [360, 726], [290, 652], [220, 676], [170, 748]], 150);
  const long = Math.max(3, Math.round(path.length * (0.06 + 0.9 * grown)));
  const some = path.slice(0, long);
  form(ctx, limb(some, [6, 5, 4.2, 3.4, 2]), '#3f7f7a', sh(0, 800, 0, 700, '#1f4a66', 0.6));
  for (let i = 4; i < long - 1; i += 5) {
    const [lx, ly] = path[i];
    const side = i % 2 ? 1 : -1;
    const open = clamp((long - i) / 10);
    const angle = Math.atan2(path[Math.min(i + 1, path.length - 1)][1] - path[i - 1][1], path[Math.min(i + 1, path.length - 1)][0] - path[i - 1][0]) + side * 1.1 + 0.08 * Math.sin(t * 1.6 + i);
    const s = 40 * open;
    const [ax, ay] = [Math.cos(angle), Math.sin(angle)];
    form(ctx, (q) => blob(q, [[lx, ly, 1], [lx + s * 0.5 * ax - s * 0.34 * ay, ly + s * 0.5 * ay + s * 0.34 * ax], [lx + s * ax, ly + s * ay, 1], [lx + s * 0.5 * ax + s * 0.34 * ay, ly + s * 0.5 * ay - s * 0.34 * ax]]), i % 3 ? '#4f9a8c' : '#3f8286', sh(lx + s, ly + s, lx, ly, '#1f5a72', 0.7), sh(lx - 10, ly - 26, lx + 8, ly, '#d9f0c4', 0.75));
  }
  form(ctx, [[1166, 734], [1250, 734], [1236, 796], [1180, 796]], '#e2825f', sh(1258, 0, 1194, 0, '#7a3a68', 0.85), sh(1162, 0, 1182, 0, '#ffd9b4', 0.7));
  form(ctx, (q) => q.roundRect(1158, 724, 100, 18, 4), '#ee9a72', sh(1264, 0, 1204, 0, '#7a3a68', 0.8));
}

/**
 * The board that is a field. come 0..1: 0 = a strip of light on the wall, 1 = the board with its letters. long 0..1 = how far the light has come along the wall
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
  halo(ctx, (left + right) / 2, y + high / 2, 460, '#fff6dc', 0.5 * (1 - solid), { flat: 0.4 });
  if (solid > 0) {
    ctx.save();
    ctx.globalAlpha *= 0.5 * solid;
    form(ctx, (q) => q.roundRect(left + 34, y + 46, right - left, high, 30), '#a86a94'); // its shadow on the wall
    ctx.restore();
    for (const at of [320, 1130]) {
      const thick = Math.min(1, 5 * solid);
      form(ctx, limb([[at, y + high - 8 - 8 * (1 - thick)], [at, y + high + 74 * solid]], [13 * thick, 9 * thick]), '#d79f38', sh(at + 14, 0, at - 4, 0, '#7a4468', 0.8));
      form(ctx, circlePts(at, y + high + 78 * solid, 12 * solid, 20), '#d79f38', sh(at + 14, y + high + 90, at, y + high + 74, '#7a4468', 0.8));
    }
    form(ctx, (q) => q.roundRect(left, y - 16 * solid, right - left, high + 20 * solid, 30), '#d6a8c4', sh(left, 0, left + 700, 0, '#ffdcc4', 0.8));
  }
  form(ctx, (q) => q.roundRect(left, y, right - left, high, mix(2, 28, come)), '#fffaf0', sh(0, y + high + 30, 0, y + high * 0.5, '#e9c4cc', 0.6 * solid), sh(right + 40, 0, right - 340, 0, '#e3c0d6', 0.65 * solid));
  if (solid > 0) form(ctx, (q) => q.roundRect(left + 13, y + 13, right - left - 26, high - 26, 18), rgba('#fff4e2', solid), sh(0, y - 6, 0, y + 34, '#d9a9c0', 0.75 * solid), sh(0, y + high, 0, y + high - 34, '#ffffff', 0.7 * solid));
  // the letters stand on it
  const text = 'INSTAGRAM · PASSWORD';
  let at = x + 34;
  for (let i = 0; i < text.length; i++) {
    const letter = text[i];
    const w = { I: 26, N: 63, S: 56, T: 52, A: 62, G: 66, R: 58, M: 74, ' ': 24, '·': 30, P: 55, W: 88, O: 66, D: 63 }[letter] * 0.985;
    const up = clamp((come - 0.55 - i * 0.012) / 0.2);
    if (letter !== ' ' && up > 0) {
      const rattle = shake ? 3 * Math.sin(i * 2.4 + t * 60) : 0;
      const by = y - 16 + 70 * (1 - s2(up)) - Math.abs(rattle);
      clipped(ctx, (c) => c.rect(at - 20, y - 140, w + 60, 124 + 0.5), (c) => {
        type(c, letter, at + 5, by - 2, { size: 82, font: 'sans', weight: 800, color: '#9a5f98' });
        type(c, letter, at, by, { size: 82, font: 'sans', weight: 800, color: '#3b2478' });
      });
    }
    at += w;
  }
  // the cursor waits
  const count = plan.rounds.reduce((sum, start) => (t >= start && t < start + OUT ? Math.min(DOT.count, Math.floor((t - start) / 0.074 - 1.6)) : sum), 0);
  if (solid >= 1 && Math.sin(t * 9) > -0.3) form(ctx, (q) => q.roundRect(DOT.first - 40 + Math.max(0, count) * DOT.gap, y + 26, 6, high - 52, 3), P.c3);
  ctx.restore();
}
/** Kaia with her phone. up 0..1 = how high she holds it */
function kaiaWithPhone(ctx, t, x, y, h, up, flash) {
  form(ctx, [[x - 90, y - 6], [x + 70, y - 10], [x + 520, y + 40], [x + 330, y + 64]], rgba('#4a2f7c', 0.5));
  personF(ctx, x, y, h, { t, look: CAST.kaia, hair: 'bun', arms: 'none', turn: -0.62, nod: mix(-0.05, 0.12, up), l: 1, r: 0.35, shade: 0.6, lean: -6 });
  apronOn(ctx, x, y, h, { lean: -6 });
  scaled(ctx, x, y, h / 1000, (c) => {
    const right = [mix(-150, -196, up), mix(-640, -842, up)];
    const left = [mix(-84, -150, up), mix(-600, -800, up)];
    armTo(c, CAST.kaia, [92, -768], left, { bend: 1, l: 0.8, r: 0.3, shade: 0.7 });
    scaled(c, right[0] - 22, right[1] - 26, 1, (q) => {
      form(q, (p) => p.roundRect(-34, -62, 70, 124, 12), '#1d1450', sh(40, 0, 0, 0, '#0c0830', 0.8), sh(-38, 0, -20, 0, '#ffe0c0', 0.8));
      form(q, circlePts(-14, -42, 9, 20), '#8fe6ff');
    }, mix(-0.5, 0.06, up));
    armTo(c, CAST.kaia, [-104, -768], right, { bend: 1, l: 1, r: 0.3 });
    if (flash > 0) halo(c, right[0] - 40, right[1] - 66, 330, '#ffffff', flash);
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
/** 3.29. show = { come, long } as in field, { last: false } leaves the last dot out: for the passages */
export function password(ctx, t, s, show = {}) {
  const plan = passwordPlan(s);
  const push = passwordPush(t, plan);
  ctx.save();
  ctx.translate(960, 560);
  ctx.scale(push, push);
  ctx.translate(-960, -560);
  ctx.drawImage(things(), -100, -60);
  // the light of the day goes over the wall, and goes again
  const round = clamp((t - plan.first) / ROUND, 0, 3.999);
  const share = round % 1;
  const sun = mix(-300, 1500, share);
  const bright = t < plan.first ? 1 : Math.sin(Math.PI * clamp(share * 1.02)) ** 0.5;
  for (const dx of [0, 236]) form(ctx, [[sun + dx, -20], [sun + dx + 200, -20], [sun + dx - 120, 924], [sun + dx - 320, 924]], rgba('#fff3d2', 0.34 * bright));
  halo(ctx, HER.x, HER.y, 330, P.c1, 0.55);
  turbine(ctx, HER.x, HER.y + 5 * Math.sin(t * 1.3), HER.r, { turn: spin(t, -20, 1.6), blur: 0.35, lit: 0.9, glow: 0.5 });
  const grown = clamp((t - plan.first - 0.4) / (plan.end - plan.first - 0.6));
  weeks(ctx, t, plan, grown * mix(0.35, 1, smooth(plan.weeks - 0.6, plan.weeks + 0.5, t)));
  field(ctx, t, plan, show);
  const night = t < plan.first ? 0 : (1 - Math.sin(Math.PI * clamp(share))) ** 5 * (round > 0.4 && round < 3.6 ? 1 : 0);
  const draw = (wanted) => {
    for (let r = 0; r < plan.rounds.length; r++) for (let i = 0; i < DOT.count; i++) {
      const at = dotAt(t, plan, r, i);
      if (at && wanted(at, r, i) && !(show.last === false && r === plan.rounds.length - 1 && i === 0)) dot(ctx, at.x, at.y, at.size);
    }
  };
  const behind = (r, i) => (r * DOT.count + (DOT.count - 1 - i)) % 3 === 0;
  draw((at, r, i) => at.where === 'heap' && behind(r, i));
  const up = smooth(plan.a + 0.35, plan.a + 0.8, t) * (1 - smooth(plan.photo[1] + 0.45, plan.photo[1] + 0.95, t));
  const flash = plan.photo.reduce((sum, time) => sum + (t > time ? Math.exp(-(t - time) * 11) : 0) * smooth(time - 0.03, time + 0.03, t), 0);
  kaiaWithPhone(ctx, t, 1640, FLOOR - 4, 640, up, clamp(flash));
  draw((at, r, i) => at.where !== 'heap' || !behind(r, i));
  if (night > 0.01) {
    ctx.save();
    ctx.globalAlpha *= 0.34 * night;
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
