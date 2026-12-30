// Station D, 5.01 to 5.03: you, lying in the morning sun, as a land seen from right above: silver woods for hair, a coat of wheat fields, a lake for an eye. Golden roads run through it, and one of them stays bright: the one with the four stops.
import { art, bk, circlePts, clamp, flatLook, form, H, halo, limb, lin, LOOK, memo, mix, mixHex, prng, s2, soft, spline, trace, W } from '../../../../bausatz/index.mjs';
import { hand, POSE } from '../../../../bausatz/hands.mjs';
import { cart, crate, perspective, road, stopSign } from './road.mjs';
import { body, bump, fade, relief, rim } from './signs.mjs';
import { box, chance, faded, laySky, lineOf, on, sky, smooth, TAU } from './d_kit.mjs';

// ── the land ──
export const EYE = [1016, 236]; // the lake on the wide picture
const LAKE = [24, 24 * (360 / 280)]; // its half axes there
export const CLOSE = 280 / LAKE[0]; // how much larger the first picture is
/** Morning sun from the upper right: every shape has its bright side there, every shadow falls to the lower left */
const FACE = [[1040, 84], [1068, 138], [1080, 186], [1077, 216], [1092, 250], [1120, 284, 1], [1110, 300], [1086, 306, 1], [1100, 322], [1101, 336], [1084, 342, 1], [1097, 352], [1094, 368], [1079, 378], [1086, 402], [1072, 430], [1034, 444], [980, 432], [900, 440], [820, 300], [880, 120]];
const NECK = [[880, 390, 1], [1010, 420, 1], [1012, 470], [1050, 540, 1], [840, 560, 1], [882, 480]];
const HAIR = [[1074, 150, 1], [1056, 84], [990, 38], [896, 22], [800, 58], [738, 146], [716, 268], [716, 380], [738, 462, 1], [800, 478], [880, 466], [926, 440, 1], [934, 380], [930, 316], [944, 244], [976, 188], [1026, 164]];
const COAT = [[846, 520], [720, 536], [652, 590], [664, 700], [694, 800], [676, 940], [640, 1240, 1], [1300, 1240, 1], [1258, 940], [1232, 800], [1262, 700], [1282, 590], [1206, 534], [1070, 512]];
const SLEEVES = [[[724, 602], [560, 686], [420, 762], [322, 822]], [[1212, 600], [1380, 648], [1548, 628], [1684, 560]]].map((points) => limb(points, [80, 74, 66, 58]));
const COLLAR = [[[900, 470], [828, 500], [790, 560], [846, 612], [930, 606], [962, 640, 1], [958, 560], [920, 512]], [[1020, 466], [1096, 500], [1134, 560], [1082, 612], [1000, 604], [962, 640, 1], [962, 560], [994, 512]]];
const HANDS = [{ x: 262, y: 860, size: 236, roll: -124, side: 'left', elbow: [420, 762] }, { x: 1748, y: 522, size: 236, roll: 58, side: 'right', elbow: [1548, 628] }];
const landHand = (c, { x, y, ...more }, look) => hand(c, x, y, more.size, { pose: POSE.relaxed, look, sleeve: false, yaw: 180, lines: 0, l: 0.1, r: 1, top: 0.8, shade: 0.6, ...more });
const SUNNY = (box4, lit, dark, amount = 0.85) => { const [x0, y0, x1, y1] = box4; return [fade(x1, y0, mix(x1, x0, 0.62), mix(y0, y1, 0.62), lit, amount), fade(x0, y1, mix(x0, x1, 0.5), mix(y1, y0, 0.5), dark, amount * 0.85)]; };
/** A field inside whatever is clipped: outline, tone, direction of its furrows in rad, distance between them */
function field(c, points, tone, turn, gap, { ink = '#a8601c', light = '#ffe9a0', bow = 0.12, alpha = 1 } = {}) {
  const [xs, ys] = [points.map(([x]) => x), points.map(([, y]) => y)];
  const [cx, cy] = [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2];
  const far = Math.hypot(Math.max(...xs) - cx, Math.max(...ys) - cy) + 20;
  faded(c, alpha, (q) => {
    q.save();
    q.beginPath();
    smooth(points)(q);
    q.clip();
    if (tone) { q.fillStyle = tone; q.fillRect(cx - far, cy - far, 2 * far, 2 * far); }
    q.translate(cx, cy);
    q.rotate(turn);
    q.lineWidth = gap * 0.3;
    for (let y = -far; y < far; y += gap) for (const [dy, colour, strength] of [[0, ink, 0.42], [gap * 0.34, light, 0.5]]) {
      q.strokeStyle = colour;
      q.globalAlpha = strength * alpha;
      q.beginPath();
      q.moveTo(-far, y + dy);
      q.quadraticCurveTo(0, y + dy + far * bow, far, y + dy);
      q.stroke();
    }
    q.restore();
  });
}
/** A tree from above: a round crown with its long shadow */
function tree(c, x, y, r, tone = '#54539a', lit = '#ffd9a4') {
  form(c, (q) => q.ellipse(x - r * 0.95, y + r * 0.95, r * 1.5, r * 0.8, -0.78, 0, 7), 'rgba(48,30,100,.38)');
  form(c, circlePts(x, y, r, 14).map(([px, py], i) => [mix(x, px, i % 2 ? 0.84 : 1.06), mix(y, py, i % 2 ? 0.84 : 1.06)]), tone);
  form(c, (q) => q.arc(x + r * 0.26, y - r * 0.28, r * 0.5, 0, 7), lit);
}
/** Trees along a line, `gap` px apart */
const hedge = (c, line, gap, r, seed, tone, lit) => { const random = prng(seed); const points = spline(line, 40); for (let i = 0; i < points.length - 1; i++) { const [[ax, ay], [bx, by]] = [points[i], points[i + 1]]; const count = Math.max(1, Math.round(Math.hypot(bx - ax, by - ay) / gap)); for (let k = 0; k < count; k++) if (random() > 0.22) tree(c, mix(ax, bx, k / count) + 4 * random(), mix(ay, by, k / count) + 4 * random(), r * (0.7 + 0.6 * random()), tone, lit); } };
/** The lashes: firs that lean away from the lake, the same ones from close by and from far away. Units: half axes of the lake */
function lashes(c, x, y, rx, ry) {
  const random = prng(33);
  for (let i = 0; i < 23; i++) {
    const a = mix(-3.0, 0.05, i / 22) + 0.05 * (random() - 0.5);
    const [fx, fy] = [x + rx * 1.1 * Math.cos(a), y + ry * 1.08 * Math.sin(a)];
    const high = rx * (0.3 + 0.24 * Math.sin(Math.PI * (i / 22))) * (0.8 + 0.4 * random());
    const lean = a * 0.8 - 0.31;
    const at = (along, aside) => [fx + high * (along * Math.cos(lean) - aside * Math.sin(lean)), fy + high * (along * Math.sin(lean) + aside * Math.cos(lean))];
    const half = [[0, 0.03], [0.1, 0.03], [0.1, 0.2], [0.42, 0.08], [0.38, 0.15], [0.7, 0.05], [0.67, 0.1], [1, 0]];
    form(c, [at(0, 0.06), at(0, -0.06), [fx - high * 0.75, fy + high * 0.6]], 'rgba(60,30,96,.35)');
    body(c, [...half.map(([u, v]) => at(u, v)), ...half.toReversed().map(([u, v]) => at(u, -v))], '#3a2f74', fade(...at(0.6, 0.3), ...at(0.2, -0.1), '#d98f86', 0.75));
  }
}
/** Lowland in the morning mist: pale fields, a river, small woods */
const lowland = () => art('d lowland', W + 240, H + 240, (c) => {
  c.translate(120, 120);
  laySky(c, sky('lowland', 1760, 60, 1900, [[0, '#4f4794'], [0.3, '#7668b0'], [0.55, '#a88cc4'], [0.78, '#dcaec0'], [0.93, '#f8d0b0'], [1, '#ffe9c4']], { base: 0.05, flat: 0.75 }));
  const random = prng(71);
  for (let i = 0; i < 26; i++) {
    const [x, y, w, h, turn] = [-60 + 340 * (i % 7) + 90 * random(), -60 + 320 * Math.floor(i / 7) + 90 * random(), 130 + 90 * random(), 90 + 60 * random(), random() * 3];
    field(c, [[x - w, y - h * 0.6], [x + w * 0.2, y - h], [x + w, y - h * 0.2], [x + w * 0.7, y + h], [x - w * 0.6, y + h * 0.7]], ['#c9a6d2', '#8d86c6', '#e6b8b8', '#7f9ac0'][i % 4], turn, 15, { ink: '#5a4c98', light: '#ffe8dc', alpha: 0.3 });
  }
  const river = [[2080, 760], [1820, 800], [1640, 900], [1480, 880], [1400, 1000], [1440, 1240]];
  lineOf(c, river, [[54, '#ffe6d4', 0.3], [38, '#6f8fcc', 0.9], [12, '#dfeaff', 0.75]], { curved: true });
  lineOf(c, [[-160, 640], [60, 610], [180, 690], [120, 800], [-160, 900]], [[40, '#ffe6d4', 0.3], [26, '#6f8fcc', 0.9], [8, '#dfeaff', 0.7]], { curved: true });
  for (let i = 0; i < 190; i++) { const wood = i % 9; const [wx, wy] = [[90, 130], [420, 90], [560, 480], [120, 1000], [480, 1010], [1300, 170], [1820, 240], [1840, 960], [1560, 380]][wood]; tree(c, wx + 190 * (random() - 0.5) * (0.4 + random()), wy + 130 * (random() - 0.5) * (0.4 + random()), 7 + 7 * random(), '#5d57a4', '#f3c6b0'); }
  for (let i = 0; i < 9; i++) { const [x, y] = [[1340, 300], [1372, 318], [1350, 340], [1700, 880], [1730, 902], [470, 190], [500, 176], [420, 600], [300, 1040]][i]; form(c, [[x - 20, y + 8], [x - 8, y - 4], [x + 4, y + 14], [x - 30, y + 30]], 'rgba(48,30,100,.4)'); form(c, box(x - 9, y - 8, 18, 16), '#f0dcd0'); form(c, box(x, y - 8, 9, 16), '#d98a6a'); }
});
/** You, lying in the morning, as a land: silver woods for hair, a coat of wheat fields, brown hills for skin */
function figure(c) {
  const skin = ['#b0714f', '#ffd3a0', '#5d3560'];
  const gold = ['#e8a527', '#fff0ae', '#9a4f24'];
  const look = LOOK.yellow;
  for (const one of HANDS) landHand(c, one, look);
  // sleeves, terrace after terrace
  SLEEVES.forEach((sleeve, i) => {
    const [xs, ys] = [sleeve.map(([x]) => x), sleeve.map(([, y]) => y)];
    const at = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
    body(c, sleeve, gold[0], ...SUNNY(at, gold[1], gold[2]));
    c.save();
    c.beginPath();
    trace(c, sleeve);
    c.clip();
    const cuts = i ? [[1240, 1.2], [1390, 1.38], [1520, 1.72], [1640, 2.0]] : [[690, 2.1], [570, 2.06], [440, 2.08], [350, 2.12]];
    cuts.slice(0, i ? 4 : 3).forEach(([x, turn], k) => { const y = i ? [612, 648, 634, 588][k] : [620, 682, 750][k]; field(c, [[x - 70, y - 100], [x + 80, y - 110], [x + 90, y + 100], [x - 80, y + 110]], k % 2 ? '#f6c04a' : null, turn, 13, { alpha: 0.62, bow: 0.1 }); });
    c.restore();
    body(c, sleeve, null, rim(sleeve, '#fff6cc', 9, 0.5), fade(at[0], at[3], mix(at[0], at[2], 0.42), mix(at[3], at[1], 0.42), gold[2], 0.6));
  });
  // the coat, field beside field
  body(c, smooth(COAT), gold[0], fade(1290, 480, 1000, 760, gold[1], 0.9), fade(640, 1120, 900, 820, gold[2], 0.75));
  c.save();
  c.beginPath();
  smooth(COAT)(c);
  c.clip();
  field(c, [[640, 560], [850, 520], [930, 640], [880, 760], [660, 780]], '#f4bd46', 0.5, 15, { alpha: 0.8 });
  field(c, [[660, 790], [880, 770], [930, 900], [860, 1000], [620, 960]], '#d98f2a', -0.35, 17, { alpha: 0.7, bow: -0.1 });
  field(c, [[600, 980], [860, 1010], [930, 940], [930, 1240], [600, 1240]], '#eeb23c', 1.0, 16, { alpha: 0.7 });
  field(c, [[1000, 640], [1100, 520], [1300, 560], [1270, 740], [1010, 780]], '#ffd368', -0.5, 15, { alpha: 0.75 });
  field(c, [[1010, 800], [1250, 760], [1270, 930], [1130, 990], [1000, 930]], '#eeb23c', 0.32, 17, { alpha: 0.7, bow: -0.1 });
  field(c, [[1000, 960], [1130, 1010], [1300, 960], [1330, 1240], [1000, 1240]], '#f7c654', -1.0, 16, { alpha: 0.7 });
  c.restore();
  body(c, smooth(COAT), null, fade(640, 1140, 930, 780, gold[2], 0.55), fade(1300, 520, 1060, 760, '#fff3c0', 0.5), rim(smooth(COAT), '#fff6cc', 10, 0.55));
  lineOf(c, [[962, 640], [966, 800], [958, 960], [966, 1200]], [[26, '#9a4f24', 0.35], [18, '#f9d47c', 1], [5, '#fffbe0', 0.8]], { curved: true }); // the hem down the middle, a pale lane
  hedge(c, [[668, 786], [780, 772], [900, 764]], 17, 6.5, 4);
  hedge(c, [[1018, 790], [1140, 768], [1250, 752]], 17, 6.5, 5);
  hedge(c, [[640, 972], [780, 1000], [900, 990]], 17, 6.5, 6);
  hedge(c, [[1010, 944], [1130, 1000], [1270, 950]], 17, 6.5, 7);
  hedge(c, [[668, 610], [676, 700], [692, 780]], 16, 6, 8);
  hedge(c, [[1266, 610], [1256, 700], [1238, 780]], 16, 6, 9);
  for (const y of [860, 1030]) { // round fields for buttons
    const [x, r] = [1012, 33];
    form(c, (q) => q.arc(x - 9, y + 9, r, 0, 7), 'rgba(110,50,30,.4)');
    body(c, (q) => q.arc(x, y, r, 0, 7), '#8a4a34', fade(x + r, y - r, x - r * 0.2, y + r * 0.2, '#ffcf96', 0.85), rim((q) => q.arc(x, y, r, 0, 7), '#ffe3b4', 4, 0.8));
    for (const k of [0.35, 0.68]) lineOf(c, circlePts(x, y, r * k, 40).concat([[x, y - r * k]]), [[1.8, '#5a2a30', 0.55]]);
  }
  // neck, face, collar
  const neck = smooth(NECK);
  body(c, neck, skin[0], fade(1050, 500, 960, 540, skin[1], 0.5), fade(930, 400, 1010, 520, skin[2], 0.95));
  const face = smooth(FACE);
  body(c, face, skin[0], fade(1130, 150, 960, 330, skin[1], 0.95), fade(900, 450, 1030, 330, skin[2], 0.7), rim((q) => smooth(FACE.slice(0, 20), { close: false })(q), '#fff0cc', 7, 0.8, { open: true }));
  body(c, (q) => q.ellipse(1020, 338, 50, 34, -0.2, 0, 7), null, fade(1062, 306, 990, 356, '#f08f7c', 0.6)); // the cheek, a meadow in bloom
  lineOf(c, [[1090, 341], [1066, 344], [1050, 338]], [[4, '#7a3a52', 0.85]], { curved: true });
  lineOf(c, [[1010, 176], [1034, 158], [1064, 164]], [[11, '#5a55a0', 0.95], [4, '#c4c8f0', 0.7]], { curved: true }); // the brow
  for (const [i, side] of COLLAR.entries()) { const path = smooth(side); form(c, side.map(([x, y]) => [x - 12, y + 14]), 'rgba(110,50,30,.35)'); body(c, path, i ? '#f6bd44' : '#dd9826', fade(i ? 1140 : 930, 470, i ? 1000 : 850, 600, '#fff3b8', 0.85), fade(i ? 960 : 790, 640, i ? 1040 : 860, 540, gold[2], 0.7), rim(path, '#fff6cc', 7, 0.7)); }
  // the silver woods
  const hair = smooth(HAIR);
  form(c, HAIR.map(([x, y]) => [x - 10, y + 16]).filter(([, y]) => y > 200), 'rgba(48,30,100,.35)');
  body(c, hair, '#7d8cc8', fade(1070, 30, 860, 260, '#f4efff', 0.9), fade(716, 480, 850, 250, '#3f3f92', 0.85));
  c.save();
  c.beginPath();
  hair(c);
  c.clip();
  const random = prng(19);
  const crowns = [];
  for (let strand = 0; strand < 40; strand++) for (let i = 0; i < 46; i++) { // rows of trees along the strands, from the parting down
    const [v, u] = [-0.2 + strand / 26, i / 45];
    const x = mix(1070 - 30 * u, 960 - 246 * Math.sin(Math.PI * 0.5 * u ** 0.7), v) - (1 - v) * 130 * u ** 0.8 + 7 * (random() - 0.5);
    const y = mix(152 + 320 * u ** 1.5, 24 + 456 * u ** 1.25, v) + 7 * (random() - 0.5);
    crowns.push([x, y, 6 + 4.6 * random()]);
  }
  for (const [x, y, r] of crowns.toSorted((a, b) => a[1] - b[1])) { const bright = clamp((x - 716) / 360 + (260 - y) / 700); form(c, (q) => q.arc(x - r * 0.7, y + r * 0.7, r, 0, 7), 'rgba(46,40,120,.4)'); form(c, (q) => q.arc(x, y, r, 0, 7), mixHex('#5b64b0', '#b6bfe8', Math.round(bright * 12) / 12)); form(c, (q) => q.arc(x + r * 0.3, y - r * 0.32, r * 0.5, 0, 7), mixHex('#97a0dc', '#fffaf0', Math.round(bright * 12) / 12)); }
  c.restore();
  lashes(c, ...EYE, ...LAKE);
}
/** Outline of all of it, for its shadow */
const whole = (c) => { for (const path of [smooth(FACE), smooth(NECK), smooth(HAIR), smooth(COAT)]) { c.beginPath(); path(c); c.fill(); } for (const sleeve of SLEEVES) { c.beginPath(); trace(c, sleeve); c.fill(); } for (const one of HANDS) landHand(c, one, flatLook('#35246e')); };
const land = () => art('d body land', W + 240, H + 240, (c) => {
  c.drawImage(lowland(), 0, 0);
  c.translate(120, 120);
  faded(c, 0.62, (q) => q.drawImage(soft('d body shadow', W, H, (p) => { p.fillStyle = '#35246e'; whole(p); }, 18, 3), -34, 40, W, H));
  figure(c);
});
/** The head once more, painted large, for the way out of the lake */
const HEADBOX = [740, 40, 460, 420];
const headLand = () => art('d head land', HEADBOX[2], HEADBOX[3], (c) => { c.translate(-HEADBOX[0], -HEADBOX[1]); c.drawImage(lowland(), -120, -120); figure(c); }, 4);
/** Shreds of mist that drift over the land, their shadows below them */
function mist(ctx, t, amount) {
  if (amount <= 0) return;
  const puff = soft('d mist', 620, 260, (c) => { c.fillStyle = '#fff3e6'; for (const [x, y, rx, ry] of [[200, 140, 130, 34], [330, 120, 150, 42], [440, 150, 110, 28], [280, 165, 170, 24]]) { c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 7); c.fill(); } }, 34, 3);
  [[-60, 930, 1.5, 0.5, 90], [1500, 850, 1.3, 0.5, -70], [1300, -40, 1.2, 0.5, 80], [-120, -60, 1.3, 0.34, 60]].forEach(([x, y, k, alpha, far]) => faded(ctx, amount * alpha, (c) => c.drawImage(puff, x + far * Math.sin(t * 0.22), y, 620 * k, 260 * k)));
}

// ── its roads ──
export const GATE = [170, 420];
/** `count` points at equal distances along an open line */
const evenly = (line, count) => {
  const far = [0];
  for (let i = 1; i < line.length; i++) far.push(far[i - 1] + Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]));
  let k = 0;
  return Array.from({ length: count }, (_, i) => {
    const goal = (i / (count - 1)) * far.at(-1);
    while (k < line.length - 2 && far[k + 1] < goal) k++;
    return [0, 1].map((axis) => mix(line[k][axis], line[k + 1][axis], clamp((goal - far[k]) / (far[k + 1] - far[k] || 1))));
  });
};
const route = (...points) => spline(points, 60);
/** Takes the corners out of a line, its ends stay */
const softened = (line, times) => Array.from({ length: times }).reduce((points) => points.map((point, i) => (i && i < points.length - 1 ? point.map((value, axis) => (points[i - 1][axis] + 2 * value + points[i + 1][axis]) / 4) : point)), line);
/** The one road from the gate past the eye, the hand, the chest to the arm, 121 points */
const ROUTE = memo('d route', () => evenly(softened(spline([[176, 500], [180, 410], [250, 320], [420, 292], [600, 330], [760, 362], [880, 356], [970, 300], [1004, 330], [990, 400], [950, 474], [860, 548], [724, 600], [560, 688], [420, 764], [318, 830], [330, 900], [470, 910], [620, 830], [770, 752], [962, 716], [1120, 660], [1250, 616], [1380, 646], [1470, 640]], 400), 160), 121));
const SIGN = 216;
const PLACES = [[966, 306], [330, 838], [962, 716], [1470, 640]]; // foot of the four signs
const VEINS = memo('d veins', () => [
  route([960, 470], [958, 580], [962, 716]), route([962, 716], [966, 860], [950, 1000], [966, 1200]), route([1470, 640], [1580, 612], [1690, 556], [1770, 500]),
  route([1120, 660], [1150, 780], [1120, 900], [1180, 1040], [1160, 1200]), route([770, 752], [800, 860], [770, 980], [820, 1090], [800, 1200]), route([770, 364], [778, 280], [830, 190], [930, 120]),
  route([966, 860], [1060, 880], [1200, 850]), route([950, 1000], [880, 1030], [720, 1060]), route([860, 548], [780, 640], [790, 700]), route([1250, 616], [1200, 560], [1090, 545]),
]);
const shine = (c, line, amount, wide) => faded(c, amount, (q) => lineOf(q, line, [[wide * 3.4, '#ff9a34', 0.2], [wide * 1.5, '#8a4326', 0.55], [wide, '#ffbf4a', 1], [wide * 0.36, '#fffbe0', 1]], { curved: true }));

/** The gate at the edge of the land, (x, y) = middle of its foot, h px high */
export function gate(ctx, x, y, h, open = 1) {
  const u = h / 100;
  for (const side of [-1, 1]) {
    body(ctx, box(x + side * 62 * u - 7 * u, y - 100 * u, 14 * u, 100 * u), '#a8683a', fade(x + side * 62 * u - 8 * u, y, x + side * 62 * u + 6 * u, y, '#ffe0a0', 0.9));
    const wing = [[x + side * 55 * u, y - 80 * u], [x + side * mix(2, 46, open) * u, y - mix(80, 64, open) * u], [x + side * mix(2, 46, open) * u, y + mix(0, 14, open) * u], [x + side * 55 * u, y]];
    body(ctx, wing, '#c98a4a', fade(wing[0][0], y - 80 * u, wing[1][0], y, '#ffe9b0', 0.8));
  }
  body(ctx, box(x - 78 * u, y - 116 * u, 156 * u, 18 * u), '#b9773c', fade(x - 80 * u, y - 120 * u, x + 60 * u, y - 96 * u, '#fff0c0', 0.9));
}
/** The lake that is the eye, half axes rx × ry */
function lake(ctx, t, x, y, rx, ry, { fine = 0 } = {}) {
  const water = (c) => c.ellipse(x, y, rx, ry, 0, 0, 7);
  body(ctx, (c) => c.ellipse(x, y, rx * 1.075, ry * 1.06, 0, 0, 7), '#ffe9b4', rim((c) => c.ellipse(x, y, rx * 1.075, ry * 1.06, 0, 0, 7), '#c9784e', rx * 0.05, 0.7));
  body(ctx, water, '#4f7fb4', fade(x + rx, y - ry, x - rx * 0.1, y + ry * 0.2, '#d8e6ff', 0.85), fade(x - rx, y + ry, x + rx * 0.1, y, '#2a3c84', 0.85), rim(water, '#1f2f70', rx * 0.09, 0.6));
  form(ctx, (c) => c.ellipse(x + rx * 0.04, y + ry * 0.04, rx * 0.5, ry * 0.5, 0, 0, 7), null, fade(x - rx * 0.5, y + ry * 0.5, x + rx * 0.3, y - ry * 0.3, '#1d2a6c', 0.9)); // where it is deep
  form(ctx, (c) => c.ellipse(x + rx * 0.36, y - ry * 0.42, rx * 0.2, ry * 0.13, -0.5, 0, 7), '#fffaf0'); // the sun in it
  if (fine <= 0) return;
  ctx.save();
  ctx.beginPath();
  water(ctx);
  ctx.clip();
  ctx.globalAlpha *= fine;
  for (let i = 0; i < 3; i++) { // slow rings, what is left of the touch on the mirror
    const u = ((t * 0.42 + i / 3) % 1);
    ctx.strokeStyle = `rgba(255,248,220,${0.75 * (1 - u) * clamp(u * 5)})`;
    ctx.lineWidth = 2.4 * (1 - u) + 0.6;
    ctx.beginPath();
    ctx.ellipse(x, y, rx * (0.2 + u), ry * (0.2 + u), 0, 0, 7);
    ctx.stroke();
  }
  ctx.restore();
}
const SHORE = [[0, '#6b3f66'], [0.26, '#8f5560'], [0.46, '#b87552'], [0.68, '#e0a272'], [0.86, '#ffd3a0'], [1, '#fff0cc']];
/** The shore from close by: brown slopes, and firs like lashes above it */
const shore = (whole) => art(`d shore ${whole ? 'whole' : 'soft'}`, W + 240, H + 240, (c) => {
  if (!whole) { // all four edges run out into the wide picture: seen from higher up the page of the shore is no box on the face
    c.drawImage(shore(true), 0, 0, W + 240, H + 240);
    c.globalCompositeOperation = 'destination-in';
    for (const [x, y] of [[W + 240, 0], [0, H + 240]]) {
      const edges = c.createLinearGradient(0, 0, x, y);
      for (let i = 0; i <= 24; i++) edges.addColorStop(i / 24, `rgba(0,0,0,${s2(lin(0.02, 0.3, Math.min(i / 24, 1 - i / 24)))})`);
      c.fillStyle = edges;
      c.fillRect(0, 0, W + 240, H + 240);
    }
    return;
  }
  c.translate(120, 120);
  const [cx, cy] = [960, 450];
  relief(c, 'd shore land', [-120, -120, W + 240, H + 240], (x, y) => { const d = Math.hypot((x - cx) / 280, (y - cy) / 360); const a = Math.atan2(y - cy, x - cx); return 150 * Math.exp(-(((d - 1.95) / 0.78) ** 2)) + 12 * Math.sin(a * 5 + d * 1.8) * clamp(d - 1) * clamp(2.6 - d) + 60 * bump(x, y, 1720, 300, 420, 380) + 50 * bump(x, y, 200, 860, 460, 340) + 6 * Math.sin(x * 0.012 + Math.sin(y * 0.01) * 2); }, { x: 1800, y: -700, z: 1050, reach: 2600, wrap: 0.14 }, SHORE, { soft: 0, grain: 0.3, seed: 9, tone: (value) => value * 1.3 });
  lashes(c, cx, cy, 280, 360);
});

/** near01 1 = right above the lake, exactly where the mirror was … 0 = the whole land. Returns the framing */
export const landCam = (near01) => { const s = Math.exp(Math.log(CLOSE) * near01); const e = near01 <= 0 ? 0 : (s - 1) / (CLOSE - 1); return on(...EYE, s, mix(EYE[0], 960, e), mix(EYE[1], 450, e)); };
/**
 * The land from above, in px of the wide picture. veins 0..1 = its golden roads are there · one 0..1 = only the one road stays bright · crates 0..1 = they stand at the gate · roll(i) 0..1 = the way of cart i
 * signs(i) 0..1.1 · main 1 … 0 = that one road goes, somebody else draws it
 */
export function bodyLand(ctx, t, { near01, veins, one, crates, roll, signs, main = 1 }) {
  if (near01 < 1) ctx.drawImage(land(), -120, -120);
  const sharp = s2(lin(0.12, 0.3, near01));
  if (sharp > 0 && near01 < 1) faded(ctx, sharp, (c) => c.drawImage(headLand(), ...HEADBOX));
  const nearer = s2(lin(0.7, 0.93, near01));
  for (const [whole, there] of [[false, nearer], [true, s2(lin(0.965, 0.995, near01))]]) if (there > 0) faded(ctx, there, (c) => c.drawImage(shore(whole), EYE[0] - 1080 / CLOSE, EYE[1] - 570 / CLOSE, (W + 240) / CLOSE, (H + 240) / CLOSE)); // right above the lake its page is larger than the picture
  const grown = Math.round(veins * 100) / 100;
  if (veins > 0) {
    VEINS.forEach((line, i) => shine(ctx, line.slice(0, Math.max(2, Math.ceil(line.length * clamp(grown * 2 - 0.09 * i)))), clamp(veins * 3 - 0.2 * i) * mix(0.95, 0.16, one), 6));
    if (main > 0) shine(ctx, ROUTE.slice(0, Math.max(2, Math.round(121 * s2(clamp(veins * 1.4))))), main, mix(7, 17, one));
  }
  lake(ctx, t, ...EYE, ...LAKE, { fine: near01 });
  mist(ctx, t, 1 - s2(lin(0, 0.4, near01)));
  if (crates > 0) faded(ctx, clamp(crates * 3), (c) => {
    gate(c, GATE[0], GATE[1] + 30, 170, s2(crates));
    [[-40, 40, 70], [40, 56, 70], [2, -18, 70]].forEach(([dx, dy, w], i) => crate(c, GATE[0] + dx + 176, GATE[1] + dy - 260 * (1 - bk(clamp(crates * 1.6 - i * 0.28))), w, { on: 0.6 }));
  });
  for (let i = 0; i < 3; i++) { // the first ones roll off
    const u = roll(i);
    if (u <= 0) continue;
    const at = u * 118;
    const k = Math.min(119, Math.floor(at));
    const [x, y] = [0, 1].map((axis) => mix(ROUTE[k][axis], ROUTE[k + 1][axis], at - k));
    cart(ctx, x, y + 14, 92, { go: u * 1900, crates: 2, on: 1, lamp: 0.4, beam: 0.5, flip: ROUTE[k + 1][0] < ROUTE[k][0] });
  }
  PLACES.forEach(([x, y], i) => { const up = signs(i); if (up > 0) stopSign(ctx, x, y, SIGN * up, i, { name: 0, side: -1, rot: 0.05 * Math.sin(t * 1.4 + i), t }); });
}

// ── 5.03 · the same road from the ground ──
const SPINE = perspective({ x: 700, y: 1130, half: 560 }, { x: 1120, y: 470, half: 5 }, [[0.62, 250], [0.3, -520], [0.12, 420]], 60);
/** Foot and height of the four signs there */
export const ROADSIDE = [[1530, 1010, 900], [660, 700, 390], [1010, 560, 150], [1312, 448, 74]];
export const signOnLand = (i) => [...PLACES[i], SIGN];
/** Hills and mountains of the body in the morning. sink = px everything lies lower on its way in */
export function roadLand(ctx, t, { signs = ROADSIDE, go = 0, sink = 0 } = {}) {
  laySky(ctx, sky('road morning', 1180, 430, 1100, [[0, '#6d64a8'], [0.35, '#a98ab4'], [0.62, '#f0ae98'], [0.85, '#ffdca4'], [1, '#fff6da']], { base: 0.1, flat: 0.6 }));
  halo(ctx, 1120, 430 + sink * 0.4, 620, '#fff0bc', 0.75, { grain: 0.35 });
  const range = (points, tone, lit, dark, y0) => form(ctx, smooth([[-160, 1240, 1], ...points.map(([x, y]) => [x, y + sink]), [2080, 1240, 1]]), tone, fade(1120, y0 - 160, 700, y0 + 240, lit, 0.85), fade(-100, y0 + 300, 500, y0, dark, 0.6));
  const last = signs[3];
  range([[-160, 470], [120, 430], [420, 380], [640, 420], [860, 350], [1010, 410], [1180, 440], [1330, 446], [1500, 380], [1700, 330], [1900, 400], [2080, 380]], '#c993b0', '#ffe2b0', '#8a74b4', 400);
  stopSign(ctx, last[0], last[1], last[2], 3, { name: 0, side: -1, lit: 0.9, t });
  range([[-160, 540], [160, 480], [420, 520], [700, 470], [900, 476], [1090, 500], [1300, 440], [1480, 462], [1660, 430], [1880, 500], [2080, 470]], '#b0759c', '#ffc894', '#6f56a0', 480);
  range([[-160, 640], [240, 560], [560, 620], [900, 540], [1240, 566], [1560, 520], [1800, 580], [2080, 560]], '#a3628c', '#ffba86', '#5b4290', 560);
  range([[-160, 760], [300, 700], [760, 660], [1200, 640], [1640, 640], [2080, 690]], '#8f5484', '#f8a880', '#4a3580', 680);
  road(ctx, SPINE, { tone: '#c98a5a', lit: '#fff0c0', shade: '#7a4668', go, side: 1 });
  for (const i of [2, 1]) stopSign(ctx, ...signs[i], i, { name: i === 1 ? 1 : 0, side: i === 1 ? 1 : -1, rot: 0.012 * Math.sin(t * 1.3 + i), t });
}
/** The lake at the first stop, seen flat from the road, [x, y, half width, half height] */
export const ROADLAKE = [330, 850, 300, 62];
/** come 0..1 = lake and grass are there · name 0..1 = the plate under the first sign */
export function roadFront(ctx, t, { signs = ROADSIDE, come = 1, name = 1 } = {}) {
  const [x, y, rx, ry] = ROADLAKE;
  faded(ctx, come, (c) => {
    const water = (q) => q.ellipse(x, y, rx, ry, 0, 0, 7);
    body(c, (q) => q.ellipse(x, y, rx * 1.05, ry * 1.12, 0, 0, 7), '#ffe0ac');
    body(c, water, '#6f8fc4', fade(x + rx * 0.6, y - ry, x - rx * 0.2, y + ry * 0.4, '#fff3cc', 0.9), fade(x - rx, y + ry, x, y, '#3a4a94', 0.8));
    c.strokeStyle = 'rgba(255,250,226,.7)';
    for (let i = 0; i < 3; i++) { const u = (t * 0.35 + i / 3) % 1; c.lineWidth = 3.4 * (1 - u); c.beginPath(); c.ellipse(x, y, rx * u, ry * u, 0, 0, 7); c.stroke(); }
  });
  stopSign(ctx, ...signs[0], 0, { name, side: -1, lit: 1, rot: 0.006 * Math.sin(t * 1.1), t });
  const seeds = chance(88, 200);
  faded(ctx, come, (c) => { for (let i = 0; i < 60; i++) { const gx = 1180 + seeds[i * 3] * 800; const high = 60 + 90 * seeds[i * 3 + 1]; const foot = 1100 - 20 * seeds[i * 3 + 2]; form(c, smooth([[gx - 6, foot, 1], [gx + 10 + 10 * Math.sin(t * 1.6 + gx / 150), foot - high, 1], [gx + 7, foot, 1]]), i % 3 ? '#4a3278' : '#f0a77e'); } });
}
