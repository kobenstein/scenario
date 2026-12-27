// S.21 · A whole year in one frieze: runway 27 from the side, twelve pairs of lamps from JAN to DEC, and you walk along it on foot. The gold from Clark's window is the sun that goes with you.
import { art, blob, circlePts, clamp, form, H, halo, limb, lin, mix, orb, personS, prng, rgba, s2, sh, type, W } from '../../../../bausatz/index.mjs';
import { smooth } from './passage.mjs';
import { CAST } from './people.mjs';
import { cityFarAway } from './s6_midnight.mjs';
import { inSteps } from './s6_teile.mjs';
import { bareTree, crown, firTree } from './trees.mjs';

const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
/** The lamps of the near row: x of the first one, px from one to the next, the ground they stand on, how high they are */
export const ROW = { first: 190, step: 140, y: 846, high: 86 };
export const lampX = (j) => ROW.first + ROW.step * j;
const FAR = 566; // the other edge of the runway
const HORIZON = 486;

export function walkPlan(s) {
  const [a, end] = [s.r('S.21'), s.r('S.22')];
  return { a, year: s.w('year goes by'), faster: s.w('faster'), end, from: a + 0.12, there: end - 0.42 };
}
/** Where you are, 0 = at the lamp of January, 1 = at the lamp of December. You keep one pace the whole year and stop at its end */
export function yearAt(t, p) {
  const slow = 0.36; // the last steps
  const speed = 1 / (p.there - p.from - slow / 2);
  const u = t - p.from;
  const all = p.there - p.from;
  if (u < all - slow) return u * speed;
  const left = clamp((all - u) / slow);
  return 1 - (speed * slow * left ** 2) / 2;
}
const PACE = 1; // the way of one step belongs to the height, see personS
const YOU = { h: 590, y: 752 };
export const youAt = (t, p) => mix(lampX(0), lampX(11), yearAt(t, p)) - 34;
/** The sun: [x, y, r] on the screen. In June it stands behind your head, still whole below the upper edge */
export function sunAt(t, p) {
  const year = Math.max(0, yearAt(t, p));
  return [mix(268, 1668, year), 356 - 168 * Math.sin(Math.PI * Math.min(1, year * 0.92 + 0.04)) + 190 * smooth(0.7, 1.02, year), mix(150, 118, year)];
}
const nightAt = (t, p) => smooth(0.66, 1.02, yearAt(t, p));

// ── the sky ──
const evening = () => art('sky over the year', W, 640, (c) => {
  form(c, (q) => q.rect(0, 0, W, 640), '#2f2470', sh(0, 640, 0, 60, '#b25f7c', 0.95), sh(0, 0, 0, 380, '#1c1a5c', 0.95), sh(0, 0, 560, 0, '#4a3a8c', 0.55));
  for (const [x, y, wide, a] of [[210, 398, 420, 0.5], [760, 330, 380, 0.4], [1180, 420, 520, 0.5], [1620, 300, 420, 0.42]]) form(c, limb([[x - wide / 2, y], [x - wide / 6, y - 9], [x + wide / 5, y + 4], [x + wide / 2, y - 3]], [1, 15, 12, 1], 40), rgba('#e59a94', a), sh(0, y - 16, 0, y + 14, '#5a3a86', 0.6));
}, 1);
const night = () => art('sky at the end of the year', W, 640, (c) => {
  form(c, (q) => q.rect(0, 0, W, 640), '#141650', sh(0, 640, 0, 150, '#4a2f78', 0.95), sh(0, 0, 0, 300, '#0a0c36', 0.9));
  const random = prng(2112);
  for (let i = 0; i < 120; i++) { const [x, y, r, a] = [W * random(), 440 * random(), 0.8 + 1.5 * random() ** 2, 0.35 + 0.6 * random()]; form(c, circlePts(x, y, r, 8), rgba('#dfe6ff', a)); }
}, 1);

// ── the land on the other side of the runway: one hill for every season, a tree on each ──
const HILLS = [ // middle, half width, top, base, light, dark
  [1150, 330, 452, '#6f7a3e', '#e8cf72', '#2f3f3e'],
  [470, 300, 462, '#5d5a86', '#c9bfe0', '#2f2a5c'],
  [1700, 300, 462, '#6b4256', '#c98a72', '#2c2148'],
  [120, 330, 448, '#a7a4dc', '#fff2e8', '#4b4896'],
  [800, 330, 456, '#2f7a68', '#a8e0a0', '#173f52'],
  [1440, 280, 466, '#a35a34', '#ffc46e', '#43254a'],
  [1910, 260, 450, '#a29fd8', '#f6e6f0', '#454291'],
  [2230, 300, 468, '#8f8ccc', '#e6dcf0', '#3d3a86'],
];
const BEYOND = 420; // so far the land goes on to the right of the picture, for the flight to the harbour
const land = () => art('the land of the year', W + BEYOND, H, (c) => {
  for (const [x, wide, top, base, light, dark] of HILLS) form(c, (q) => q.ellipse(x, FAR + 30, wide, FAR + 30 - top, 0, Math.PI, 0), base, sh(x - 0.2 * wide, top - 20, x, top + 90, light, 0.7), sh(0, FAR + 20, 0, top + 60, dark, 0.95));
  const random = prng(2101);
  // rows of corn on the golden hill, patches of old snow on the second one
  for (let i = 0; i < 13; i++) { const x = 960 + 34 * i; form(c, limb([[x + 40, FAR - 4], [mix(x, 1150, 0.35) + 10, 476]], [3, 1], 10), rgba('#3a3a34', 0.35)); }
  for (const [x, y, wide] of [[360, 500, 60], [470, 482, 80], [560, 512, 52], [420, 530, 90]]) form(c, (q) => q.ellipse(x, y, wide, 9, 0, 0, 7), rgba('#dcd6f2', 0.8));
  // the trees. The bare ones are light enough for the night at the end of the year
  bareTree(c, 128, 548, 300, { seed: 3, colour: '#6a5fae', lit: '#ffcfae', snowy: 1, levels: 5 });
  bareTree(c, 420, 548, 290, { seed: 8, colour: '#6c5592', lit: '#e9a48c', levels: 5 });
  for (let i = 0; i < 90; i++) { const [angle, out] = [Math.PI + Math.PI * random(), 0.35 + 0.65 * random()]; form(c, circlePts(420 + 120 * out * Math.cos(angle), 420 + 128 * out * Math.sin(angle) + 20, 2 + 1.5 * random(), 8), rgba(['#b7d06a', '#e6efa0'][i % 2], 0.85)); }
  const trunk = (x, high, bend, colour, lit) => form(c, limb([[x, 556], [x + bend * 0.5, 556 - high * 0.5], [x + bend, 556 - high]], [11, 8, 5], 20), colour, sh(x - 12, 0, x + 6, 0, lit, 0.7));
  trunk(672, 130, 6, '#3b2350', '#d98a92');
  crown(c, 680, 388, 96, 78, ['#7a3f74', '#b8688f', '#eaa0b4', '#ffd2d6', '#fff4ee'], { seed: 4, count: 900, size: 7 });
  trunk(934, 130, -4, '#2a2650', '#b9a07a');
  crown(c, 930, 382, 104, 86, ['#16424a', '#23705e', '#46a06c', '#98d68a', '#e6f6b4'], { seed: 6, count: 900, size: 7 });
  trunk(1190, 128, 5, '#3a2744', '#e0a860');
  crown(c, 1194, 386, 102, 84, ['#27502f', '#4c7a35', '#86a440', '#cfd162', '#fbf0a2'], { seed: 9, count: 900, size: 7 });
  trunk(1450, 128, 6, '#42234a', '#f0a45e');
  crown(c, 1456, 388, 98, 80, ['#6b2b3c', '#ad5030', '#e58a34', '#ffc35c', '#fff0b0'], { seed: 11, count: 900, size: 7 });
  bareTree(c, 1662, 550, 280, { seed: 14, colour: '#6e4a78', lit: '#d99a84', levels: 5 });
  for (let i = 0; i < 34; i++) { const [angle, out] = [Math.PI + Math.PI * random(), 0.4 + 0.6 * random()]; form(c, circlePts(1662 + 118 * out * Math.cos(angle), 440 + 124 * out * Math.sin(angle), 3 + 2 * random(), 8), rgba(['#d97a34', '#f0a848'][i % 2], 0.9)); }
  firTree(c, 1893, 560, 206, { seed: 2, tone: '#1c3a5c', lit: '#8fc0d6', snowy: 1 });
  // the runway
  form(c, (q) => q.rect(0, FAR, W + BEYOND, ROW.y + 4 - FAR), '#34306e', sh(0, FAR - 6, 0, FAR + 150, '#5b4c8e', 0.7), sh(0, ROW.y + 10, 0, FAR + 130, '#1d1a4c', 0.85));
  form(c, (q) => q.rect(0, FAR + 10, W + BEYOND, 5), rgba('#efe6f4', 0.75));
  form(c, (q) => q.rect(0, ROW.y - 16, W + BEYOND, 9), rgba('#f3ead8', 0.85));
  for (let i = -1; i < 10; i++) form(c, [[58 + 240 * i, 676], [184 + 240 * i, 676], [176 + 240 * i, 688], [48 + 240 * i, 688]].map(([x, y]) => [x, y, 1]), rgba('#efe6f4', 0.8));
}, 1);

// ── close to us: what grows at the edge of the runway ──
const stem = (c, x, y, high, bend, colour, wide = 4) => form(c, limb([[x, y], [x + bend * 0.35, y - high * 0.55], [x + bend, y - high]], [wide, wide * 0.8, wide * 0.55], 18), colour);
const blade = (c, x, y, high, bend, colour, wide = 7) => form(c, limb([[x, y], [x + bend * 0.3, y - high * 0.6], [x + bend, y - high]], [wide, wide * 0.7, 0.6], 18), colour, sh(x, y, x + bend, y - high, '#1b2350', 0.6));
const mound = (c, x0, x1, top, base, light, dark) => form(c, (q) => blob(q, [[x0 - 70, H + 40, 1], [x0 - 20, top + 34], [mix(x0, x1, 0.32), top], [mix(x0, x1, 0.7), top + 7], [x1 + 20, top + 36], [x1 + 70, H + 40, 1]]), base, sh(0, top - 26, 0, top + 84, light, 0.85), sh(0, H, 0, top + 40, dark, 0.95));
function cup(c, x, y, r, base, light, dark) { // crocus and tulip
  form(c, (q) => blob(q, [[x - 0.5 * r, y], [x - 0.62 * r, y - 0.8 * r], [x - 0.3 * r, y - 1.42 * r, 1], [x, y - 0.95 * r], [x + 0.32 * r, y - 1.42 * r, 1], [x + 0.62 * r, y - 0.8 * r], [x + 0.5 * r, y], [x, y + 0.3 * r]]), base, sh(x - 0.7 * r, y - 1.3 * r, x + 0.2 * r, y - 0.4 * r, light, 0.9), sh(x + 0.7 * r, y + 0.3 * r, x - 0.1 * r, y - 0.5 * r, dark, 0.75));
}
function flower(c, x, y, r, petals, base, light, heart, turn = 0) { // everything with petals round a middle
  form(c, (q) => { for (let i = 0; i < petals; i++) { const angle = turn + (i / petals) * 2 * Math.PI; q.moveTo(x, y); q.ellipse(x + 0.6 * r * Math.cos(angle), y + 0.6 * r * Math.sin(angle), 0.46 * r, (1.9 * r) / petals, angle, 0, 7); } }, base, sh(x - r, y - r, x + 0.2 * r, y + 0.2 * r, light, 0.85));
  form(c, circlePts(x, y, 0.3 * r, 24), heart, sh(x + 0.3 * r, y + 0.35 * r, x - 0.1 * r, y - 0.1 * r, '#5a2f2a', 0.7));
}
const GREEN = '#256a58';
const BEFORE = 170; // so far it goes on to the left of the picture, for the ride that comes along the fence
const near = () => art('what grows at the runway', W + BEFORE + 240, 300, (c) => {
  c.translate(BEFORE, -(H - 300));
  const random = prng(2141);
  form(c, (q) => q.rect(-BEFORE, ROW.y + 4, W + BEFORE + 240, 300), '#2a4a5c', sh(0, H, 0, 900, '#141a48', 0.9));
  const grass = (x0, x1, count, high, tones) => { for (let i = 0; i < count; i++) blade(c, mix(x0, x1, random()), H + 20, high * (0.6 + 0.6 * random()), 60 * (random() - 0.5), tones[i % tones.length], 5 + 4 * random()); };
  // the ground, from season to season
  mound(c, 1380, 1620, 884, '#8a4b34', '#f0a65a', '#3a2040');
  mound(c, 1080, 1420, 880, '#a3822f', '#ffdf80', '#433022');
  mound(c, 730, 1130, 884, '#2f7a56', '#a4dc86', '#143c44');
  mound(c, 420, 770, 886, '#3b7460', '#a9d49a', '#1b3a50');
  mound(c, 1580, 1800, 888, '#5b3b56', '#b8848c', '#2a1c44');
  mound(c, 1740, 2240, 872, '#aeb0e4', '#fff8f4', '#4c4a9a');
  mound(c, -420, 470, 870, '#aeb0e4', '#fff8f4', '#4c4a9a');
  // February: snowdrops look out of the snow
  for (const [x, y, high] of [[330, 1010, 96], [372, 1030, 118], [410, 1016, 88], [450, 1040, 110]]) {
    blade(c, x - 12, y + 40, high * 0.9, -26, '#2f7a68', 6);
    stem(c, x, y + 40, high, 18, '#4f9a7c', 3.4);
    form(c, (q) => blob(q, [[x + 20, y + 34 - high], [x + 6, y + 58 - high], [x + 12, y + 84 - high], [x + 22, y + 74 - high], [x + 34, y + 84 - high], [x + 38, y + 56 - high]]), '#f3efff', sh(x + 44, y + 90 - high, x + 14, y + 50 - high, '#8f86cc', 0.8));
  }
  // March: crocuses
  for (const [x, y, r, tone] of [[506, 990, 30, 0], [548, 1026, 36, 1], [592, 986, 28, 2], [628, 1030, 34, 0], [478, 1040, 28, 2]]) { for (const bend of [-30, 26]) blade(c, x, y + 60, 90, bend, GREEN, 5); stem(c, x, y + 60, 62, 0, '#d8d0ee', 7); cup(c, x, y, r, ...[['#8a62d8', '#d9c0ff', '#3f2a86'], ['#f0b23c', '#fff0b0', '#9a5a20'], ['#e9e2fb', '#ffffff', '#8f82c8']][tone]); }
  // April and May: tulips, forget-me-nots, a dandelion clock
  for (const [x, y, r, tone] of [[676, 950, 32, 0], [716, 978, 36, 1], [760, 944, 30, 0]]) { stem(c, x, H + 10, H + 10 - y, 0, GREEN, 5); blade(c, x + 4, H + 10, 110, 34, '#2f8468', 11); blade(c, x - 4, H + 10, 96, -34, '#23685a', 11); cup(c, x, y, r, ...[['#ef8fa8', '#ffdbe0', '#8a3f74'], ['#f2b944', '#fff0b4', '#a5602a']][tone]); }
  for (const [x, y] of [[806, 940], [856, 972]]) { stem(c, x, H + 10, H + 10 - y, 8, '#3f8a6a', 4); for (let i = 0; i < 46; i++) { const angle = (i / 46) * 2 * Math.PI; form(c, limb([[x + 8, y], [x + 8 + 40 * Math.cos(angle), y + 40 * Math.sin(angle)]], [0.8, 0.8], 4), rgba('#e9e6ff', 0.6)); form(c, circlePts(x + 8 + 41 * Math.cos(angle), y + 41 * Math.sin(angle), 2.6, 8), rgba('#ffffff', 0.85)); } form(c, circlePts(x + 8, y, 7, 16), '#c9a070'); }
  // June: marguerites and cornflowers
  grass(880, 1060, 20, 120, ['#2f8a60', '#3f9a58', '#256a58']);
  for (const [x, y, r, blue] of [[910, 950, 34, 0], [958, 990, 40, 1], [1006, 946, 36, 0], [1046, 996, 34, 1]]) { stem(c, x, H + 10, H + 10 - y, 0, GREEN, 4.5); flower(c, x, y, r, blue ? 9 : 13, blue ? '#4a78e0' : '#efeafc', blue ? '#a8c8ff' : '#ffffff', blue ? '#22307a' : '#f0b23c', random()); }
  // July: corn
  for (let i = 0; i < 22; i++) {
    const [x, high, bend] = [1080 + 7.2 * i + 5 * random(), 118 + 60 * random(), 30 * (random() - 0.3)];
    stem(c, x, H + 10, high, bend, '#d9a83a', 3.2);
    form(c, (q) => { for (let k = 0; k < 6; k++) for (const side of [-1, 1]) { const [ex, ey] = [x + bend * (1 + 0.05 * k) + side * 5, H + 4 - high - 9 * k]; q.moveTo(ex, ey); q.ellipse(ex, ey, 4.4, 8, side * 0.5, 0, 7); } }, i % 3 ? '#e9b848' : '#c98f32', sh(x - 14, 0, x + 8, 0, '#fff0b0', 0.7));
  }
  // August: sunflowers
  for (const [x, y, r] of [[1262, 936, 50], [1334, 966, 58]]) { stem(c, x, H + 10, H + 10 - y, 0, '#3f7a44', 8); form(c, (q) => blob(q, [[x + 4, y + 100], [x + 50, y + 66], [x + 84, y + 84], [x + 46, y + 116]]), '#3f8a50', sh(x + 90, y + 110, x + 20, y + 80, '#173f3c', 0.7)); flower(c, x, y, r, 17, '#f4b938', '#fff0a8', '#6b3a22', 0.1); }
  // September and October: asters, leaves on the ground
  for (const [x, y, r] of [[1398, 968, 28], [1430, 1010, 32], [1382, 1026, 26]]) { stem(c, x, H + 10, H + 10 - y, 0, '#5a6a40', 4); flower(c, x, y, r, 15, '#a47ae0', '#e6d0ff', '#f0b23c', random()); }
  for (let i = 0; i < 46; i++) { const [x, y, r, turn] = [1460 + 190 * random(), 905 + 170 * random(), 12 + 11 * random(), 6 * random()]; form(c, (q) => { q.save(); q.translate(x, y); q.rotate(turn); blob(q, [[-r, 0, 1], [0, -0.52 * r], [r, 0, 1], [0, 0.52 * r]]); q.restore(); }, ['#e58a34', '#c9562c', '#f7bd4c', '#a8442e'][i % 4], sh(x - r, y - r, x + 0.4 * r, y + 0.4 * r, '#ffe9a4', 0.55)); }
  // November: dry stems
  for (const [x, high, bend] of [[1630, 130, 26], [1668, 166, -18], [1704, 120, 24], [1744, 150, 14]]) { stem(c, x, H + 10, high, bend, '#4a3048', 4); form(c, circlePts(x + bend, H + 4 - high, 11, 18), '#8a5a58', sh(x + bend - 12, H - 10 - high, x + bend + 6, H + 8 - high, '#e8b49a', 0.7)); }
  // December: a fir twig in the snow
  for (const [x, y, long, turn] of [[1800, 1022, 150, -0.5], [1850, 1056, 170, -0.24]]) { for (let k = 0; k < 17; k++) for (const side of [-1, 1]) { const at = [x + (long * k * Math.cos(turn)) / 17, y + (long * k * Math.sin(turn)) / 17]; const angle = turn + side * 0.72; const far = 44 * (1 - (0.6 * k) / 17); form(c, limb([at, [at[0] + far * Math.cos(angle), at[1] + far * Math.sin(angle)]], [3.6, 0.8], 6), k % 2 ? '#1f5a5c' : '#2f7a70'); } }
}, 1);

/** Snow, petals, leaves: what falls in every season, each only over its own part of the runway */
export function falling(c, t, a) {
  if (a <= 0) return;
  const random = prng(2151);
  for (let i = 0; i < 84; i++) {
    const zone = i % 12;
    const [u, v, w, phase] = [random(), random(), random(), 7 * random()];
    const kind = zone < 5 ? 'snow' : zone < 8 ? 'petal' : 'leaf';
    const [x0, x1] = zone < 3 ? [-20, 420] : zone < 5 ? [1730, 1940] : zone < 8 ? [600, 860] : [1380, 1690];
    const near0 = 0.6 + 1.1 * w ** 2;
    const y = ((v * 960 + t * (kind === 'snow' ? 70 : 52) * near0) % 900) + 40;
    const x = mix(x0, x1, u) + 34 * near0 * Math.sin(1.1 * t + phase);
    const seen = a * Math.min(1, (y - 40) / 90, (940 - y) / 90);
    if (seen <= 0) continue;
    const turn = Math.sin(2.4 * t + phase);
    c.fillStyle = rgba(kind === 'snow' ? '#fffdf8' : kind === 'petal' ? ['#ffd2dc', '#ffeef0'][i % 2] : ['#f0a040', '#d9682e', '#ffcf66'][i % 3], 0.9 * seen);
    c.beginPath();
    if (kind === 'snow') c.arc(x, y, 3.4 * near0, 0, 7);
    else c.ellipse(x, y, (kind === 'leaf' ? 10 : 7) * near0, (kind === 'leaf' ? 10 : 7) * near0 * (0.25 + 0.4 * Math.abs(turn)), phase + turn, 0, 7);
    c.fill();
  }
}

/** The light round a lamp of the near row. It is drawn behind you, so that your shoes stay dark before it */
function rowGlow(c, x, y, lit, a = 1) {
  halo(c, x, y - 4, 132, '#ff9a3c', 0.55 * lit * a, { flat: 0.2, grain: 0.6 });
  halo(c, x, y - ROW.high + 16, 150, '#ffa94e', 0.75 * lit * a, { grain: 0.4 });
}
/** … of all twelve. at(j) = [x, a] as long as they are still on their way */
export function rowGlows(c, t, p, at = (j) => [lampX(j), 1]) {
  for (let j = 0; j < 12; j++) {
    const [x, a] = at(j);
    rowGlow(c, x, ROW.y, lampLit(j, t, p), a);
  }
}
/** One lamp of the near row, without its light. lit 0..1 */
export function rowLamp(c, x, y, lit, a = 1) {
  if (a <= 0) return;
  c.save();
  c.globalAlpha *= a;
  const h = ROW.high;
  form(c, (q) => q.ellipse(x, y, 25, 7, 0, 0, 7), '#1a1748');
  form(c, limb([[x, y - 2], [x, y - h + 34]], [6.5, 5], 8), '#3a3478', sh(x - 8, 0, x + 3, 0, '#a79be0', 0.8));
  form(c, (q) => q.roundRect(x - 17, y - h + 26, 34, 12, 5), '#c98f32', sh(x + 18, 0, x - 4, 0, '#6b3f1a', 0.8));
  form(c, (q) => { q.moveTo(x - 14, y - h + 27); q.lineTo(x - 14, y - h + 14); q.arc(x, y - h + 14, 14, Math.PI, 0); q.lineTo(x + 14, y - h + 27); q.closePath(); }, inSteps('#6d66b0', '#ffe9a0', lit), lit > 0 && orb(x, y - h + 14, 17, '#ffffff', lit), sh(x + 15, 0, x, 0, inSteps('#3a3478', '#f0a53c', lit), 0.7));
  c.restore();
}
/** When lamp j goes on: 0..1 */
export function lampLit(j, t, p) {
  let [a, b] = [p.from - 0.6, p.there + 0.1];
  for (let i = 0; i < 22; i++) { const middle = (a + b) / 2; if (youAt(middle, p) + 70 < lampX(j)) a = middle; else b = middle; }
  return s2(lin(b, b + 0.16, t));
}

/** The sky over the year with its sun at [x, y, r] */
export function yearSky(ctx, t, p, [x, y, r]) {
  const dark = nightAt(t, p);
  ctx.drawImage(evening(), 0, 0);
  if (dark > 0) { ctx.save(); ctx.globalAlpha *= dark; ctx.drawImage(night(), 0, 0); ctx.restore(); }
  halo(ctx, x, y, 4.2 * r, '#ff9a4c', 0.62 * (1 - 0.5 * dark), { grain: 0.6 });
  form(ctx, circlePts(x, y, r, 90), '#f5bd42', orb(x - 0.36 * r, y - 0.42 * r, 1.25 * r, '#fff1ba', 0.95), sh(x + r, y + 1.05 * r, x - 0.1 * r, y - 0.2 * r, '#d17a24', 0.8));
}
/** Everything behind the near row of lamps, with their light. sun = [x, y, r] when it is still somewhere else, lampAt as in rowGlows() */
export function walkBehind(ctx, t, s, { sun = null, lampAt } = {}) {
  const p = walkPlan(s);
  const light = sun ?? sunAt(t, p);
  yearSky(ctx, t, p, light);
  cityFarAway(ctx, s2(lin(0.2, 0.9, nightAt(t, p))));
  yearLand(ctx, t, p, light);
  rowGlows(ctx, t, p, lampAt);
  you(ctx, t, p, light);
}
/** The hills with their trees and the runway */
export function yearLand(ctx, t, p, [x]) {
  const dark = nightAt(t, p);
  ctx.drawImage(land(), 0, 0);
  if (dark > 0) form(ctx, (q) => q.rect(0, HORIZON - 260, W + BEYOND, H), rgba('#0b0c38', 0), sh(0, H + 200, 0, HORIZON - 100, '#0b0c38', 0.75 * dark, 1.4));
  // the sun on the asphalt
  halo(ctx, x, FAR + 120, 420, '#ff9a4c', 0.5 * (1 - dark), { flat: 0.3, grain: 0.7 });
  for (let j = 0; j < 12; j++) { // the row on the other side belongs to the machines and never goes out
    const lx = lampX(j) + 8;
    halo(ctx, lx, FAR - 6, 34, '#37bde0', 0.8, { grain: 0.3 });
    form(ctx, circlePts(lx, FAR - 7, 5, 14), '#ecfcff');
  }
}
export function you(ctx, t, p, [sunX, sunY]) {
  const x = youAt(t, p);
  const { h, y } = YOU;
  const still = smooth(p.there - 0.5, p.there + 0.02, t);
  const from = clamp((x - sunX) / 300 + 0.5); // 1 = the light comes from behind you
  const long = clamp((sunY - 100) / 300) * 260;
  form(ctx, [[x - 40, y - 4], [x + 44, y - 4], [x + 60 + (from - 0.5) * 2 * long, y + 34], [x - 50 + (from - 0.5) * 2 * long, y + 34]], rgba('#120f3c', 0.45));
  halo(ctx, x + 10, y, 120, '#120f3c', 0.6, { flat: 0.14, op: 'source-over', grain: 0.3 });
  personS(ctx, x, y, h, { ...CAST.you, look: CAST.you, t, ph: (PACE * (x - 100)) / (0.6 * h), amp: 1 - still, lean: 0.03 * (1 - still), arms: 'down', nod: 0.34 * still, l: from, r: 1 - from, shade: mix(0.12, 0.62, nightAt(t, p)) }); // in the dark the light comes from the lamps, and the arm stands out from the coat
}
/** The near row with the names of the months. a(j) = how much of its name is seen, lamps = whether the lamps are drawn here, shift = px the row is still away from its place */
export function monthLamps(ctx, t, s, { a = () => 1, lamps = true, shift = 0 } = {}) {
  const p = walkPlan(s);
  for (let j = 0; j < 12; j++) {
    const lit = lampLit(j, t, p);
    const there = a(j);
    if (there > 0) type(ctx, MONTHS[j], lampX(j) + 26 + shift, ROW.y - 24, { size: 31, font: 'sans', weight: 700, sp: 2, color: inSteps('#a99fd8', '#ffe39a', lit), a: there });
    if (lamps) rowLamp(ctx, lampX(j), ROW.y, lit);
  }
}
/** What grows close to us. shift = px it is still away from its place, to the right */
export function atTheEdge(ctx, shift = 0) {
  if (shift - BEFORE < W) ctx.drawImage(near(), shift - BEFORE, H - 300);
}
/** S.21 */
export function walk(ctx, t, s) {
  walkBehind(ctx, t, s);
  monthLamps(ctx, t, s);
  atTheEdge(ctx);
  falling(ctx, t, 1);
}
