// S.03 · The school bus in the early morning. All of them sit inside already, only your first grader still stands on the lowest step and holds the slip out to you.
// The same bus lies on the kitchen table before, drawn by her with crayons: drawnBus() has the same places as the real one, so one becomes the other.
import { art, circlePts, form, glide, halo, limb, lin, mix, orb, personF, prng, rgba, rrPts, s2, scaled, sh, type } from '../../../../bausatz/index.mjs';
import { POSE } from '../../../../bausatz/hands.mjs';
import { flatLook, headF } from '../../../../bausatz/person-parts.mjs';
import { bust, CAST, childF, childHead } from './people.mjs';
import { fullArm } from './s3_teile.mjs';
import { evenGrain, glance, typeOn, underneath } from './s6_teile.mjs';

/** The places of the bus, for the real one and for the drawn one */
export const BUS = { left: -760, right: 1572, roof: 92, floor: 776, window: (i) => [1010 - 250 * i, 306], half: [103, 94], windows: 7, door: [1134, 1528, 160, 862], girl: [1331, 816, 580] };
/** The sheet of paper with the drawing, in the same measure */
export const SHEET = { x: -1010, y: -620, w: 3020, h: 2157 };

export function busPlan(s) {
  return { start: s.r('S.03'), school: s.w('school'), first: s.w('first'), go: s.w('can go'), trip: s.w('field'), end: s.r('S.04') };
}

// ── drawn by her ──
const CRAYON = { yellow: '#eeb03a', dark: '#c47f22', blue: '#5a78c8', ink: '#3a2f74', mint: '#58c49a', skin: '#e6a877', hair: '#5a3a34', green: '#4fa56f', orange: '#e8893c' };
/** A line like one from a crayon: a little crooked */
function crayon(c, points, thick, colour, seed = 1) {
  const random = prng(seed);
  const wobbly = points.flatMap(([x, y], i) => {
    if (i === points.length - 1) return [[x, y]];
    const [nx, ny] = points[i + 1];
    const parts = Math.max(1, Math.round(Math.hypot(nx - x, ny - y) / 90));
    return Array.from({ length: parts }, (_, n) => [mix(x, nx, n / parts) + 9 * (random() - 0.5), mix(y, ny, n / parts) + 9 * (random() - 0.5)]);
  });
  form(c, limb(wobbly, wobbly.map(() => thick * (0.42 + 0.16 * random())), Math.min(80, wobbly.length * 4)), colour);
}
/** An area filled to and fro with a crayon */
function scribble(c, [x0, y0, x1, y1], colour, light, seed, gap = 34) {
  form(c, rrPts(x0, y0, x1 - x0, y1 - y0, 44, 40), colour);
  const random = prng(seed);
  c.save();
  c.beginPath();
  c.rect(x0 + 6, y0 + 6, x1 - x0 - 12, y1 - y0 - 12);
  c.clip();
  for (let x = x0 - (y1 - y0) * 0.5; x < x1; x += gap) {
    const [a, b] = [16 * random(), 16 * random()];
    form(c, limb([[x + a, y1 + 10], [x + (y1 - y0) * 0.5 + b, y0 - 10]], [gap * 0.2, gap * 0.16], 6), light);
  }
  c.restore();
}
function smiling(c, x, y, r, hair, seed) {
  form(c, circlePts(x, y, r, 26), CRAYON.skin);
  crayon(c, [[x - r, y - 0.3 * r], [x - 0.5 * r, y - r], [x + 0.5 * r, y - r], [x + r, y - 0.3 * r]], 0.5 * r, hair, seed);
  for (const side of [-1, 1]) form(c, circlePts(x + side * 0.34 * r, y - 0.05 * r, 0.11 * r, 10), CRAYON.ink);
  crayon(c, [[x - 0.42 * r, y + 0.32 * r], [x, y + 0.58 * r], [x + 0.42 * r, y + 0.32 * r]], 0.16 * r, CRAYON.ink, seed + 1);
}
function drawBus(c) {
  const { x, y, w, h } = SHEET;
  form(c, (q) => q.rect(x, y, w, h), '#f7ecd6', sh(x + w, y + h, x + 0.45 * w, y + 0.3 * h, '#dcc3bd', 0.6));
  // the sun, the grass
  form(c, circlePts(-640, -300, 150, 40), CRAYON.orange);
  for (let i = 0; i < 9; i++) crayon(c, [[-640 + 200 * Math.cos(i * 0.7), -300 + 200 * Math.sin(i * 0.7)], [-640 + 300 * Math.cos(i * 0.7), -300 + 300 * Math.sin(i * 0.7)]], 34, CRAYON.orange, 200 + i);
  for (let i = 0; i < 24; i++) crayon(c, [[x + 60 + 122 * i, 1010], [x + 95 + 122 * i, 912 + 16 * (i % 3)], [x + 130 + 122 * i, 1010]], 30, CRAYON.green, 230 + i);
  crayon(c, [[x + 40, 1020], [x + w - 40, 1012]], 44, CRAYON.green, 229);
  // the bus
  scribble(c, [BUS.right - 30, 430, 1930, 800], CRAYON.yellow, '#e09a2c', 5);
  scribble(c, [BUS.left, BUS.roof, BUS.right, BUS.floor], CRAYON.yellow, '#e09a2c', 4);
  for (const height of [470, 700]) crayon(c, [[BUS.left + 20, height], [BUS.door[0] - 20, height]], 26, CRAYON.ink, height);
  for (let i = 0; i < BUS.windows; i++) {
    const [wx, wy] = BUS.window(i);
    scribble(c, [wx - BUS.half[0], wy - BUS.half[1], wx + BUS.half[0], wy + BUS.half[1]], CRAYON.blue, '#7d97db', 10 + i, 26);
    smiling(c, wx + 18 * (i % 2 ? 1 : -1), wy + 26, 62, [CRAYON.hair, '#c9853a', '#2f2a4c'][i % 3], 40 + 3 * i);
  }
  for (const wheel of [-330, 1748]) {
    form(c, circlePts(wheel, 806, 116, 40), CRAYON.ink);
    form(c, circlePts(wheel, 806, 44, 24), '#b9a6cf');
  }
  const [x0, x1, y0, y1] = BUS.door;
  scribble(c, [x0, y0, x1, y1], '#f9d774', '#fce9a8', 20, 40);
  crayon(c, [[x0, y1], [x0, y0], [x1, y0], [x1, y1]], 24, CRAYON.ink, 21);
  // herself on the step, and you
  const [gx, gy] = BUS.girl;
  for (const side of [-1, 1]) {
    crayon(c, [[gx + side * 34, gy - 150], [gx + side * 38, gy - 8]], 40, CRAYON.ink, 60 + side);
    crayon(c, [[gx + side * 40, gy - 330], [gx + side * 150, gy - 300]], 36, CRAYON.skin, 63 + side);
  }
  form(c, [[gx, gy - 400], [gx + 128, gy - 120], [gx - 128, gy - 120]], CRAYON.mint);
  smiling(c, gx, gy - 460, 86, CRAYON.hair, 66);
  for (const side of [-1, 1]) crayon(c, [[gx + side * 84, gy - 470], [gx + side * 124, gy - 390], [gx + side * 108, gy - 320]], 38, CRAYON.hair, 69 + side);
  form(c, [[gx + 92, gy - 350], [gx + 222, gy - 366], [gx + 232, gy - 256], [gx + 104, gy - 242]], '#fffaf0');
  for (const side of [-1, 1]) crayon(c, [[196 + side * 60, 640], [196 + side * 66, 940]], 66, CRAYON.ink, 72 + side);
  crayon(c, [[260, 420], [440, 520]], 48, '#d59527', 75);
  crayon(c, [[130, 420], [-10, 560]], 48, '#d59527', 76);
  scribble(c, [70, 350, 322, 690], CRAYON.yellow, '#dd9526', 77, 26);
  crayon(c, [[70, 690], [70, 350], [322, 350], [322, 690], [70, 690]], 16, CRAYON.dark, 81);
  smiling(c, 196, 236, 112, '#2f2a4c', 78);
}
/** The drawing on its sheet, in the measure of the real bus. Frozen, large enough to go right up to it */
export function drawnBus(c, close) {
  const { x, y, w, h } = SHEET;
  const density = close ? 0.9 : 0.34;
  c.drawImage(art(`the bus drawn by your first grader ${density}`, w, h, (q) => { q.translate(-x, -y); drawBus(q); }, density), x, y, w, h);
}

// ── the real one ──
const SHADE = { body: '#9a6a34', low: '#4a2d4c', roof: '#6d6aa6', dark: '#1d1538', kid: '#3a2142' };
const FAR = { x: -1700, y: -900, w: 5200, h: 3000 };
/** What is behind the bus: the last stars, a street with trees */
function morning(c) {
  c.fillStyle = '#16205c';
  c.fillRect(FAR.x, FAR.y, FAR.w, FAR.h);
  form(c, (q) => q.rect(FAR.x, FAR.y, FAR.w, 1200), '#16205c', sh(0, 330, 0, -420, '#6a63b0', 0.95), sh(0, 330, 0, 40, '#d58f86', 0.55));
  const random = prng(8);
  for (let i = 0; i < 26; i++) {
    const [x, y, r] = [mix(-900, 2700, random()), mix(-420, 20, random()), 1.4 + 1.6 * random()];
    form(c, circlePts(x, y, r, 8), '#d9d4ff');
  }
  for (let i = 0; i < 15; i++) { // crowns of the trees behind the roof
    const [x, r] = [-1300 + 290 * i + 60 * random(), 120 + 90 * random()];
    for (let n = 0; n < 5; n++) form(c, circlePts(x + (n - 2) * r * 0.48, 90 - r * (0.35 + 0.4 * Math.sin((n / 4) * Math.PI)), r * (0.42 + 0.14 * random()), 26), '#1b1a52');
  }
  // the houses across the street, two of them awake
  form(c, [[1500, 900], [1500, 330], [1640, 330], [1640, 262], [1662, 262], [1662, 248], [1760, 176], [1866, 262], [1890, 262], [1890, 372], [1960, 372], [2060, 290], [2170, 372], [2600, 372], [2600, 900]], '#1d1a55', sh(0, 160, 0, 470, '#3a2f7c', 0.7));
  for (const [x, y] of [[1712, 300], [1782, 300], [2030, 420]]) form(c, (q) => q.rect(x, y, 34, 46), '#f2b661');
}
/** Heads behind a window, dark before the light in the bus. They lean over one after another to see what is holding things up */
const KIDS = [
  [['curl', 16, 1], ['bob', -52, 0.86]], [['short', -20, 0.96]], [['bun', 34, 0.92], ['short', -46, 1]], [['bob', 6, 0.94]], [['curl', -34, 0.9], ['short', 48, 0.94]], [['short', 10, 1]], [['bun', -10, 0.9]],
];
function kids(c, i, t, p) {
  const [x, y] = BUS.window(i);
  KIDS[i].forEach(([hair, dx, size], n) => {
    const look = s2(lin(p.go - 0.5 + 0.16 * i + 0.1 * n, p.go - 0.1 + 0.16 * i + 0.1 * n, t));
    const bob = 2.4 * Math.sin(2.2 * t + 1.9 * i + n);
    scaled(c, x + dx + 20 * look, y + 46 - 8 * look + bob, 0.56 * size, (q) => {
      form(q, (b) => { b.moveTo(-190, 260); b.bezierCurveTo(-180, 120, -90, 108, -40, 100); b.lineTo(40, 100); b.bezierCurveTo(90, 108, 180, 120, 190, 260); b.closePath(); }, SHADE.kid);
      headF(q, flatLook(SHADE.kid), hair, 0.75 * look, 0.12 * look, { l: 0, r: 0 });
    }, 0.1 * look);
  });
  if (i !== 1) return;
  const up = s2(lin(p.go + 0.1, p.go + 0.4, t)) * (1 - s2(lin(p.end - 0.2, p.end + 0.2, t)));
  if (up <= 0) return;
  const swing = 0.32 * Math.sin(9 * (t - p.go)) * up; // one of them waves. The hand comes from below the window
  scaled(c, x + 74, y + 168 - 124 * up, 1, (q) => {
    form(q, limb([[0, 90], [0, 0]], [17, 13], 8), SHADE.kid);
    form(q, circlePts(0, -10, 21, 20), SHADE.kid);
    for (let f = -2; f <= 1; f++) form(q, limb([[f * 9 + 4, -18], [f * 13 + 5, -50 + 3 * Math.abs(f)]], [6, 5], 6), SHADE.kid);
  }, swing);
}
/** A wheel, the light of the door falls on it from the front (flip = false) or from behind. It turns with every px the bus has gone */
function wheel(c, x, gone, flip) {
  scaled(c, x, 806, 1, (q) => {
    form(q, (b) => { b.arc(0, 0, 150, Math.PI, 0); b.closePath(); }, SHADE.dark);
    form(q, circlePts(0, 0, 120, 60), '#141031', sh(-130, 0, -40, 0, '#b06a3c', 0.85));
    form(q, circlePts(0, 0, 56, 40), '#6a5a8c', sh(-60, 0, 30, 0, '#f0b468', 0.9), sh(60, 0, -10, 0, SHADE.dark, 0.8));
    for (let i = 0; i < 6; i++) {
      const a = i * 1.047 + (flip ? -1 : 1) * (gone / 120);
      form(q, circlePts(34 * Math.cos(a), 34 * Math.sin(a), 6, 10), SHADE.dark);
    }
  }, 0, flip);
}
function flank(c, t, p, gone) {
  const { left, right, roof, floor, door } = BUS;
  const [dx0] = door;
  // the bonnet, in front of it the light of the lamps in the haze
  form(c, (q) => { q.moveTo(right - 30, 452); q.lineTo(1850, 480); q.quadraticCurveTo(2010, 500, 2016, 640); q.lineTo(2016, 806); q.lineTo(right - 30, 806); q.closePath(); }, '#8f6233', sh(0, 830, 0, 560, SHADE.low, 0.9), sh(0, 446, 0, 520, SHADE.roof, 0.7), sh(right - 40, 0, right + 210, 0, '#f0a94c', 0.7));
  form(c, (q) => q.rect(right - 10, 600, 420, 12), SHADE.dark);
  form(c, (q) => q.rect(left + 40, floor - 20, right - left + 360, 130), '#120d30'); // the dark under it
  // the body. Its rear end is where she has drawn it
  form(c, (q) => q.roundRect(left - 26, floor - 52, 90, 50, 8), SHADE.dark);
  const body = (q) => q.roundRect(left, roof, right - left, floor - roof, [70, 78, 10, 10]);
  form(c, body, SHADE.body, sh(0, floor + 20, 0, 420, SHADE.low, 0.92), sh(0, roof - 8, 0, roof + 96, SHADE.roof, 0.85), sh(dx0 + 40, 0, dx0 - 420, 0, '#eea94a', 0.85), sh(left - 200, 0, 420, 0, SHADE.low, 0.55), sh(left - 30, 0, left + 70, 0, SHADE.low, 0.8));
  form(c, (q) => q.rect(left + 6, roof + 84, dx0 - left - 56, 7), rgba(SHADE.dark, 0.75));
  for (const [y, h] of [[436, 13], [642, 13], [706, 9]]) form(c, (q) => q.rect(left, y, dx0 - 52 - left, h), SHADE.dark, sh(dx0, 0, dx0 - 300, 0, '#7a4a3a', 0.8));
  // the lit windows
  for (let i = 0; i < BUS.windows; i++) {
    const [x, y] = BUS.window(i);
    const [w, h] = BUS.half;
    form(c, (q) => q.roundRect(x - w - 9, y - h - 9, 2 * w + 18, 2 * h + 18, 26), SHADE.dark);
    form(c, (q) => q.roundRect(x - w, y - h, 2 * w, 2 * h, 18), '#eba24a', sh(0, y - h - 10, 0, y + 0.7 * h, '#ffe2a0', 0.95), sh(0, y + h + 10, 0, y + 0.2 * h, '#a85a3a', 0.6), (q) => kids(q, i, t, p), (q) => {
      form(q, (b) => b.rect(x - w, y - 6, 2 * w, 9), SHADE.dark); // the sash
      form(q, [[x + 0.2 * w, y - h], [x + 0.55 * w, y - h], [x - 0.1 * w, y + h], [x - 0.45 * w, y + h]], rgba('#fff3cf', 0.2));
    });
    halo(c, x, y, 190, '#ffb456', 0.32, { grain: 0.3 });
  }
  type(c, 'SCHOOL BUS', 742, 586, { size: 94, font: 'sans', weight: 700, sp: 0.075, align: 'center', color: '#21143a' });
  wheel(c, 1748, gone, false);
  wheel(c, -330, gone, true);
  // its tail lamp
  form(c, (q) => q.roundRect(left + 9, 520, 24, 74, 9), '#ff7048', sh(0, 600, 0, 530, '#a02c3c', 0.8));
  halo(c, left + 10, 557, 210, '#ff5a40', 0.75, { grain: 0.4 });
}
function doorway(c, t) {
  const [x0, x1, y0, y1] = BUS.door;
  form(c, (q) => q.roundRect(x0 - 26, y0 - 26, x1 - x0 + 52, y1 - y0 + 26, [44, 44, 0, 0]), SHADE.dark);
  form(c, (q) => q.roundRect(x0, y0, x1 - x0, y1 - y0, [24, 24, 0, 0]), '#f0ad48', orb(1318, 420, 460, '#fff0c4', 1, 1.1),
    (q) => { // the window of the other side, the wheel and the driver, who waits too
      form(q, (b) => b.roundRect(1176, 226, 236, 156, 14), '#b9742f');
      form(q, (b) => b.roundRect(1188, 238, 212, 132, 8), '#5b76cf', sh(0, 380, 0, 250, '#f1a987', 0.7));
      form(q, (b) => b.rect(1290, 238, 8, 132), '#b9742f');
      form(q, (b) => b.roundRect(1470, 300, 90, 400, 40), '#7a3f3c', sh(1456, 0, 1500, 0, '#ffca78', 0.8));
      bust(q, 1486, 300 + 2 * Math.sin(1.3 * t), 560, { ...flatLook('#4b2747'), coat: ['#4b2747', '#e39a4e', '#331a3a'] }, { hair: 'short', flip: true, l: 0, r: 0.7, nod: 0.05 + 0.05 * Math.sin(0.9 * t) });
      form(q, limb([[1478, 420], [1436, 486], [1392, 474]], [24, 20, 13], 20), '#5b3049', sh(0, 400, 0, 450, '#e39a4e', 0.7));
      form(q, limb([[1384, 452], [1372, 640]], [7, 8], 8), '#3a2142'); // the lever of the door
      form(q, circlePts(1384, 448, 13, 18), '#3a2142');
      for (const [top, foot, inset] of [[644, 716, 62], [716, 802, 34], [802, 870, 0]]) { // the steps
        form(q, (b) => b.rect(x0 + inset, top + 13, x1 - x0 - 2 * inset, foot - top), '#a75d2c', sh(0, foot + 6, 0, top + 10, '#5f2c3a', 0.75));
        form(q, (b) => b.rect(x0 + inset, top, x1 - x0 - 2 * inset, 15), '#ffe3a2');
      }
      form(q, limb([[1182, 392], [1172, 660], [1158, 794]], [8, 8, 8], 20), '#fff2c8', sh(1190, 0, 1172, 0, '#b8702c', 0.8));
    });
  for (const [x, dark, lit] of [[x0 - 30, 0, 1], [x1 + 4, 1, 0]]) { // the two leaves of the door, folded away
    form(c, (q) => q.roundRect(x, y0 - 6, 27, y1 - y0 - 2, 10), '#6a4632', sh(x + 40 * dark, 0, x + 27 * lit, 0, '#ffd488', 0.85));
  }
  halo(c, 1331, 470, 720, '#ffbe62', 0.5, { grain: 0.5 });
}
/** The two leaves of the door while they unfold in front of her, shut 0..1. Through their panes one still sees her and the light */
function leaves(c, shut) {
  const [x0, x1, y0, y1] = BUS.door;
  const middle = (x0 + x1) / 2;
  const [top, high] = [y0 - 6, y1 - y0 - 2];
  for (const side of [-1, 1]) {
    const edge = side < 0 ? x0 - 30 : x1 + 31;
    const inner = edge - side * mix(27, Math.abs(edge - middle) - 1, shut);
    const [a, b] = [Math.min(edge, inner), Math.max(edge, inner)];
    const post = Math.min(23, 0.34 * (b - a));
    const panes = [[top + 26, 0.56 * high - 40], [top + 0.56 * high + 12, 0.44 * high - 44]];
    for (const [y, h] of panes) {
      form(c, (q) => q.rect(a + post, y, b - a - 2 * post, h), rgba('#3b3f9c', 0.3 * shut));
      form(c, [[mix(a, b, 0.62), y, 1], [mix(a, b, 0.84), y, 1], [mix(a, b, 0.44), y + h, 1], [mix(a, b, 0.22), y + h, 1]], rgba('#fff0cc', 0.17 * shut));
    }
    form(c, (q) => {
      q.roundRect(a, top, b - a, high, 10);
      for (const [y, h] of panes) q.rect(b - post, y, 2 * post - (b - a), h); // the other way round: a hole
    }, '#6a4632', sh(edge - 10 * side, 0, edge - 27 * side, 0, '#ffd488', 0.85 * (1 - shut)), sh(inner, 0, inner + 0.5 * (edge - inner), 0, '#d8924a', 0.7 * shut), sh(0, y1 + 40, 0, mix(y0, y1, 0.3), SHADE.low, 0.7 * shut), (q) => halo(q, 1331, 470, 720, '#ffbe62', 0.5, { grain: 0.5 }));
  }
}
/** The road. The light out of the door lies on it and goes with the bus, light 0..1 */
function street(c, t, gone, light) {
  form(c, (q) => q.rect(FAR.x, 868, FAR.w, 1400), '#221a50', sh(0, 1230, 0, 880, '#110d33', 0.9));
  form(c, (q) => q.rect(FAR.x, 862, FAR.w, 32), '#120d30');
  c.save();
  c.translate(gone, 0);
  c.globalAlpha *= light;
  form(c, [[1106, 884], [1556, 884], [2010, 1500], [470, 1500]], '#c9793a', sh(0, 870, 0, 1180, '#ffd58a', 0.95), sh(470, 1180, 860, 1040, '#221a50', 0.9), sh(1980, 1180, 1660, 1060, '#221a50', 0.9));
  // her shadow comes towards us
  form(c, (q) => { q.moveTo(1290, 886); q.lineTo(1372, 886); q.bezierCurveTo(1430, 960, 1470, 1010, 1540, 1120); q.lineTo(1100, 1120); q.bezierCurveTo(1190, 1010, 1244, 960, 1290, 886); q.closePath(); }, rgba('#3a1a3e', 0.72));
  c.restore();
  form(c, (q) => q.rect(FAR.x, 884, FAR.w, 6), rgba('#8f6a9e', 0.4));
  for (let i = 0; i < 5; i++) { // the engine is running: breath of the exhaust under the bus
    const u = (t * 0.32 + i / 5) % 1;
    halo(c, -340 + 120 * i + 260 * u, 850 - 60 * u, 60 + 130 * u, '#8f80c8', 0.4 * Math.sin(Math.PI * u), { grain: 0.8, flat: 0.6 });
  }
}

const SLIP = { w: 318, h: 232, near: 1.05 };
/** The slip: she holds it by its two upper corners. Light from behind shines through. near 0..1 = she stretches it out to us */
function slip(c, x, y, near, t, p) {
  const { w, h } = SLIP;
  const size = mix(0.9, SLIP.near, near);
  const half = h / 2;
  // it is folded once. With "field trip" its lower half drops open
  const since = t - (p.trip - 0.2);
  const swing = since <= 0 ? 0 : since < 0.3 ? s2(since / 0.3) * 1.05 : 1 + 0.05 * Math.exp(-6 * (since - 0.3)) * Math.cos(16 * (since - 0.3));
  const angle = Math.PI * (0.035 + 0.965 * swing);
  const [down, near2] = [-Math.cos(angle), 1 + 0.16 * Math.sin(Math.min(Math.PI, angle))];
  scaled(c, x, y, size, (q) => {
    const air = 3.4 * Math.sin(2.4 * t) + 1.4 * Math.sin(3.7 * t);
    form(q, [[-w / 2, 0], [-w / 4, 4], [w / 4, 4], [w / 2, 0], [w / 2, half], [-w / 2, half]].map(([px, py]) => [px, py, 1]), '#ffe9b8', sh(-w / 2 - 6, 0, -w / 2 + 60, 0, '#fff8e2', 0.8), sh(0, half + 6, 0, half - 26, '#f3c98a', 0.7));
    typeOn(q, (s, v) => [s, 90 - v], 'FIELD TRIP', { size: 68, color: '#2b1c55' });
    const lower = [[-w / 2, half, 1], [w / 2, half, 1], [(w / 2) * near2 + air * swing, half + half * down, 1], [(-w / 2) * near2 + air * swing, half + half * down, 1]];
    if (down <= 0) { // still folded up: we see its outside
      form(q, lower, '#f6d397', sh(0, half + 10, 0, half - 50, '#d9954e', 0.75));
      if (down < -0.12) crayonSun(q, 0, half + half * down * 0.52, 26, -down);
      return;
    }
    form(q, lower, '#ffe9b8', sh(0, h + 30, 0, half + 10, '#f0b56a', 0.8 - 0.25 * swing), sh(0, half - 4, 0, half + 12, '#f0bd78', 0.6));
    const place = (px, py) => (s, v) => { const v2 = (py - half - v) / half; return [(px + s) * mix(1, near2, v2) + air * swing * v2, half + half * down * v2]; };
    typeOn(q, place(-138, 186), 'YES', { size: 50, align: 'left', color: '#2b1c55' });
    typeOn(q, place(16, 186), 'NO', { size: 50, align: 'left', color: '#2b1c55' });
    for (const bx of [-44, 94]) {
      q.save();
      q.strokeStyle = '#2b1c55';
      q.lineWidth = 5;
      q.beginPath();
      [[0, 0], [41, 0], [41, 41], [0, 41]].map(([px, py]) => place(bx, 188)(px, py)).forEach(([px, py], n) => (n ? q.lineTo(px, py) : q.moveTo(px, py)));
      q.closePath();
      q.stroke();
      q.restore();
    }
  });
}
/** What she has drawn on the outside of it */
function crayonSun(c, x, y, r, flat) {
  scaled(c, x, y, 1, (q) => {
    q.scale(1, flat);
    form(q, circlePts(0, 0, r, 24), CRAYON.orange);
    for (let i = 0; i < 8; i++) form(q, limb([[1.35 * r * Math.cos(i * 0.785), 1.35 * r * Math.sin(i * 0.785)], [1.95 * r * Math.cos(i * 0.785), 1.95 * r * Math.sin(i * 0.785)]], [3.4, 2.8], 6), CRAYON.orange);
  });
}
function girl(c, t, p) {
  const [x, feet, h] = BUS.girl;
  const near = s2(lin(p.go + 0.1, p.trip - 0.05, t));
  const breathe = 2 * Math.sin(1.9 * t);
  underneath(c, x, feet + 2, 120, '#5a2438', 0.75, 0.2);
  const arms = { t, back: 0, turn: -0.42 - 0.12 * near, nod: -0.16 - 0.08 * near, arms: 'none', l: 0.85, r: 0.75, shade: 0.72 };
  scaled(c, x, feet - 0.44 * h, 1, (q) => form(q, circlePts(0, 0, 0.215 * h, 60), '#2d6f74', sh(-0.24 * h, 0, -0.05 * h, 0, '#ffd48a', 0.8), sh(0.24 * h, 0, 0.05 * h, 0, '#ffd48a', 0.8))); // her satchel is much too big for her
  childF(c, x, feet + breathe * 0.2, h, arms);
  const unit = h / 850;
  const shoulder = feet - (768 / 1130) * h + breathe * 0.4;
  const w = SLIP.w * mix(0.9, SLIP.near, near);
  const top = mix(feet - 0.575 * h, feet - 0.6 * h, near) + breathe;
  scaled(c, x, shoulder, unit, (q) => {
    for (const side of [-1, 1]) {
      const palm = [(side * (w / 2 - 6)) / unit, (top - shoulder + 14) / unit];
      fullArm(q, CAST.child, [side * 92, 10], palm, { pose: POSE.pinch, side: side < 0 ? 'right' : 'left', yaw: 180, pitch: 18, roll: side * -12 }, { bend: side, elbow: [side * mix(214, 236, near), mix(118, 96, near)], size: 116, wide: [46, 40, 30], sun: [side, -0.2], shine: 0.8, shade: 0.7 });
    }
  });
  slip(c, x, top, near, t, p);
  for (const side of [-1, 1]) for (let f = 0; f < 3; f++) { // her fingers over the edge
    const fx = x + side * (w / 2 - 14 - 17 * f);
    form(c, limb([[fx + side * 3, top - 10], [fx, top + 24 - 3 * f]], [8.5, 7.5], 8), '#a86f55', sh(fx + side * 12, 0, fx - side * 4, 0, '#ffcf94', 0.7));
  }
}
const pushAt = (t, p) => glide(t, [[p.start - 0.5, 0], [p.first, 0.12], [p.end + 0.8, 1]]);
/** The bus with everything round it, as S.03 shows it. For the way out: shut 0..1 = its door closes, gone = how far it has driven in its own measure, dawn 1..0 = the morning behind it goes */
export function busOnTheRoad(ctx, t, s, { shut = 0, gone = 0, dawn = 1 } = {}) {
  const p = busPlan(s);
  const push = pushAt(t, p);
  const size = 1 + 0.13 * push;
  evenGrain(1.06, size, () => scaled(ctx, 1290 + 30 * push, 560, size, (c) => {
    c.translate(-1290, -560);
    if (dawn > 0) {
      c.save();
      c.globalAlpha *= dawn;
      morning(c);
      c.restore();
    }
    street(c, t, gone, 1 - 0.5 * shut);
    c.translate(gone, 0);
    flank(c, t, p, gone);
    doorway(c, t);
    girl(c, t, p);
    if (shut > 0) leaves(c, shut);
  }));
}
/** You stand in front of her, close to the lens */
export function youAtTheBus(ctx, t, s) {
  const push = pushAt(t, busPlan(s));
  const near = 1 + 0.32 * push;
  evenGrain(1.15, near, () => scaled(ctx, 188 - 150 * push, 356, near, (c) => personF(c, 0, 0.922 * 2060, 2060, { t, back: 1, look: CAST.you, hair: 'short', arms: 'down', l: 0.05, r: 1, shade: 0.9, ...glance(0.62) })));
}
/** S.03 */
export function bus(ctx, t, s) {
  busOnTheRoad(ctx, t, s);
  youAtTheBus(ctx, t, s);
}
