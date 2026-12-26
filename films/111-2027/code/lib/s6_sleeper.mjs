// Your bed on runway 27, seen from the side: you lie with your back to us, as in the picture from above, and sleep towards the lamps. (S.38 and the end screen)
// Metres of the runway, the origin on the ground under the middle of the bed: x to its foot, y up, z away from us. It is 40 m long there. Everything goes through a camera of eye.mjs.
import { blob, circlePts, form, halo, limb, orb, rgba, scaled, sh } from '../../../../bausatz/index.mjs';
import { CAST } from './people.mjs';

const [HALF, NEAR, FAR, TOP] = [20, -9.5, 9.5, 9]; // half its length, its two long sides, height of the mattress
const WOOD = ['#7a4348', '#ffc27c', '#2c1a48'];
const LINEN = ['#d9cde4', '#fffaf0', '#6f5f9e'];
const GOLD = ['#eba629', '#ffeeb2', '#9a5020', '#5a2c4c'];

/** The line of your back under the blanket, from the shoulder over the hip to the feet: [x, height, z]. lifts 0..1 = how much of the breath it feels */
const RIDGE = [[-9.4, 15.8, 2.3, 1], [-7.6, 16, 2.1, 1], [-5.6, 15.1, 1.5, 0.9], [-3.4, 14.8, 0.5, 0.6], [-1, 15.6, -0.6, 0.4], [1.4, 15.5, -0.9, 0.3], [3.8, 14.4, -0.2, 0.15], [6.4, 13.1, 1, 0], [9.2, 12.4, 1.2, 0], [11.8, 12.1, 0.4, 0], [13.6, 10.9, 0.2, 0], [15.6, 10.1, 1.6, 0], [18, 9.8, 4, 0], [20.2, 9.7, 8.6, 0]];

/** glow 0..1 = light of the golden lamps in front · behind 0..1 = light that comes from the runway and lies on your outline */
export function sleeperOnRunway(ctx, see, t, { glow = 1, behind = 1 } = {}) {
  const m = ([x, y, z, corner]) => { const [sx, sy] = see([x, y, z]); return [sx, sy, corner]; };
  const line = (points) => points.map(m);
  const k = see([0, TOP, 0])[2];
  if (see([0, TOP, NEAR])[3] < 8 || m([0, 16, 0])[1] > 1130) return;
  const breath = 0.24 * Math.sin(1.9 * t - 0.6);
  const ridge = RIDGE.map(([x, y, z, lifts]) => [x, y + breath * lifts, z]);
  const [rowTop, rowEdge, rowHem, rowGround] = [m([0, 15.6, 0])[1], m([0, TOP, NEAR])[1], m([0, 3, NEAR - 0.8])[1], m([0, 0, NEAR])[1]];
  const [left, right] = [m([-HALF, 6, NEAR])[0], m([HALF, 6, NEAR])[0]];
  const lamps = (strength, colour = '#ffb45a', reach = 0.3) => [sh(left - 1.5 * k, 0, left + reach * (right - left), 0, colour, strength * glow), sh(right + 1.5 * k, 0, right - reach * (right - left), 0, colour, strength * glow)];

  // the rug it stands on, and its shadow
  form(ctx, line([[-3, 0, -15], [18.5, 0, -15], [18.5, 0, 18], [-3, 0, 18]]), '#5b3f86', sh(right, 0, left, 0, '#c98aa6', 0.6 * glow), sh(0, m([0, 0, 0])[1], 0, m([0, 0, -13])[1], '#241a52', 0.75));
  form(ctx, line([[-1.8, 0, -13.9], [17.3, 0, -13.9], [17.3, 0, -13.2], [-1.8, 0, -13.2]]), rgba('#e2b0be', 0.7));
  const [near, far] = [m([0, 0, -13])[1], m([0, 0, 13])[1]];
  halo(ctx, m([0, 0, -2])[0], m([0, 0, -2])[1], 25 * k, '#070724', 0.85, { flat: (near - far) / (46 * k), op: 'source-over', grain: 0.2 });

  // head end and foot end: we look at the inner side of both boards
  const board = (x, high, bend) => [[x, 0, NEAR - 0.3, 1], [x, high, NEAR - 0.3, 1], [x, high + bend, 0], [x, high, FAR + 0.3, 1], [x, 0, FAR + 0.3, 1]];
  const plank = (x, high, bend, side) => {
    const [a, b] = [m([x, high, NEAR]), m([x, high, FAR])];
    form(ctx, (q) => blob(q, line(board(x, high, bend))), WOOD[0], sh(a[0], 0, b[0] + side * 0.8 * k, 0, WOOD[2], 0.55), sh(0, a[1] - k, 0, a[1] + 3.4 * k, WOOD[1], 0.75 * behind), sh(0, rowGround, 0, rowEdge - 2 * k, WOOD[2], 0.8));
    form(ctx, limb([[x, high, NEAR - 0.3], [x, high + bend, 0], [x, high, FAR + 0.3]].map(m), [0.42 * k, 0.36 * k, 0.3 * k], 24), '#b8705a', sh(0, a[1] - 1.4 * k, 0, a[1] + 0.3 * k, '#ffe3ac', 0.95 * behind));
  };
  plank(-HALF - 0.5, 17.4, 1.7, 1);
  plank(HALF + 0.7, 11.9, 0.9, -1);

  // the mattress with its white sheet, and the rail under it
  form(ctx, line([[-HALF, 3.6, NEAR - 0.4], [HALF, 3.6, NEAR - 0.4], [HALF, 6.6, NEAR - 0.4], [-HALF, 6.6, NEAR - 0.4]]), WOOD[0], sh(0, m([0, 3.4, NEAR])[1], 0, m([0, 6.4, NEAR])[1], WOOD[2], 0.75), ...lamps(0.75, WOOD[1], 0.22));
  form(ctx, line([[-HALF, 6.2, NEAR - 0.2], [HALF, 6.2, NEAR - 0.2], [HALF, TOP, NEAR], [HALF, TOP, FAR], [-HALF, TOP, FAR], [-HALF, TOP, NEAR]]), LINEN[0], sh(0, m([0, 6, NEAR])[1], 0, rowEdge - 0.4 * k, LINEN[2], 0.85), sh(left - k, 0, left + 9 * k, 0, LINEN[1], 0.7 * glow));

  // two pillows. Your head lies on the far one
  const pillow = ([x, z], wide, deep, tall, light) => {
    const points = [[x - wide, TOP + 0.3, z - 0.5 * deep, 1], [x - 0.98 * wide, TOP + 0.62 * tall, z], [x - 0.74 * wide, TOP + 1.04 * tall, z + 0.3 * deep], [x - 0.1 * wide, TOP + 0.96 * tall, z + 0.2 * deep], [x + 0.62 * wide, TOP + tall, z + 0.3 * deep], [x + 0.98 * wide, TOP + 0.56 * tall, z], [x + wide, TOP + 0.2, z - 0.5 * deep, 1], [x + 0.4 * wide, TOP - 0.05, z - deep], [x - 0.4 * wide, TOP - 0.05, z - deep]];
    const outline = line(points);
    const [high, low] = [Math.min(...outline.map(([, y]) => y)), Math.max(...outline.map(([, y]) => y))];
    const [x0, x1] = [outline[0][0], outline[6][0]];
    form(ctx, (q) => blob(q, outline), LINEN[0], sh(x1 + 0.4 * k, low, x0 + 0.5 * (x1 - x0), high, LINEN[2], 0.9), sh(x0, high - 0.6 * k, x0 + 0.72 * (x1 - x0), low, LINEN[1], light), sh(0, high - 0.5 * k, 0, high + 1.1 * k, '#ffe9b8', 0.85 * behind));
    form(ctx, limb([[mixed(x0, x1, 0.16), mixed(high, low, 0.62)], [mixed(x0, x1, 0.4), mixed(high, low, 0.72)], [mixed(x0, x1, 0.62), mixed(high, low, 0.66)]], [0.4, 0.17 * k, 0.4], 16), rgba(LINEN[2], 0.5));
  };
  pillow([-14.1, 4.4], 4.6, 4.2, 4, 0.8);

  // you: the back of your head, the ear that looks up, the neck, the shoulder in its yellow sleeve
  const { skin: [skin, skinLit, skinDark], coat: [coat, coatLit, coatDark], hair } = CAST.you;
  const [hx, hy, hk] = see([-13.5, 14 + 0.3 * breath, 3.2]);
  form(ctx, limb([[-12, 13.4, 2.6], [-9.6, 14.2 + 0.6 * breath, 2.2], [-7.4, 14.6 + breath, 1.8]].map(m), [1.7 * k, 2.1 * k, 1.8 * k], 24), coat, sh(0, hy + 2.6 * k, 0, hy - 0.6 * k, coatDark, 0.75), sh(0, hy - 2.2 * k, 0, hy + 0.2 * k, coatLit, 0.9));
  scaled(ctx, hx, hy, (3 * hk) / 100, (q) => {
    form(q, limb([[38, 22], [92, 34], [142, 38]], [50, 45, 50], 20), skin, sh(90, 96, 86, 16, skinDark, 0.85), sh(92, -22, 92, 26, skinLit, 0.8));
    form(q, (b) => b.ellipse(38, -88, 24, 15, -0.32, 0, 7), skin, sh(38, -112, 40, -84, '#ffe2b4', 0.95), sh(60, -76, 34, -86, skinDark, 0.7)); // the ear
    form(q, (b) => blob(b, [[72, -58], [40, -84], [-14, -101], [-68, -88], [-106, -42], [-112, 16], [-88, 66], [-36, 94], [22, 94], [64, 74, 1], [70, 46], [80, 20], [76, -18]]), hair, sh(-10, 104, -6, 26, '#060a2c', 0.8), sh(-124, -30, -50, 0, '#5f77cc', 0.75), sh(-20, -112, -12, -54, '#ffd48c', 0.9 * behind));
    for (const [a, b, d] of [[[-92, -8], [-46, -40], [8, -48]], [[-90, 28], [-36, 2], [30, -4]], [[-66, 62], [-14, 42], [44, 40]]]) form(q, limb([a, b, d], [0.6, 3, 0.8], 20), rgba('#7d8ee0', 0.4)); // the way his hair lies
  });
  pillow([-14.6, -5], 4.7, 3.9, 2.5, 0.95);

  // the blanket: one large golden hill, over the near edge of the bed it falls down to the rail
  const hem = [[20.9, 3.1, -10.5, 1], [17.6, 2.5, -10.5], [14.2, 3.3, -10.5], [10.4, 2.6, -10.5], [6.4, 3.4, -10.5], [2.2, 2.5, -10.5], [-1.8, 3.2, -10.5], [-4.4, 2.7, -10.5], [-6.5, 3.2, -10.5, 1]];
  const all = line([...ridge, [20.7, 9.5, FAR, 1], [20.8, 9.4, NEAR - 0.3], ...hem, [-6.5, 9.4, NEAR - 0.3], [-7.2, 10.8, -4.8], [-8.4, 13.4, -1.6], [...ridge[0].slice(0, 3), 1]]);
  form(ctx, (q) => blob(q, all), GOLD[0], sh(0, rowTop - 0.8 * k, 0, rowEdge + 0.5 * k, GOLD[1], 0.55), sh(0, rowHem + 0.6 * k, 0, rowEdge - 0.6 * k, GOLD[2], 0.95), sh(0, rowHem + 1.4 * k, 0, rowHem - 3.2 * k, GOLD[3], 0.75), ...lamps(0.6, '#ffc766', 0.24));
  // your body under it: light from behind lies on its back, its side towards us is in shadow
  const body = [...ridge.slice(0, 12), [15.2, 9.6, -1], [11.4, 9.7, -4.4], [7.2, 9.8, -5.6], [2.8, 9.9, -7.4], [-1.6, 9.9, -7.6], [-5, 10.2, -5.6], [-7.6, 11.6, -3.4]];
  const low = m([0, 9.8, -7])[1];
  form(ctx, (q) => blob(q, line(body)), GOLD[0], sh(0, low + 0.3 * k, 0, low - 3.4 * k, GOLD[2], 0.9), sh(0, rowTop - 1.2 * k, 0, rowTop + 3.6 * k, GOLD[1], 0.95), sh(m([15, 10, 0])[0], 0, m([6, 10, 0])[0], 0, GOLD[2], 0.45));
  // the hollow of the waist and of the knees, folds that start at the shoulder and at the hip
  const fold = (points, wide, dark = 0.55, light = 0.6) => {
    const path = points.map(m);
    form(ctx, limb(path, [0.4, wide * k, 0.4], 30), rgba(GOLD[2], dark));
    form(ctx, limb(path.map(([x, y]) => [x + 0.1 * k, y - 0.62 * wide * k - 0.12 * k]), [0.3, 0.5 * wide * k, 0.3], 30), rgba(GOLD[1], light));
  };
  fold([[-4.4, 14.6, 0.6], [-3.8, 12.8, -2.4], [-4.8, 10.8, -5]], 0.42);
  fold([[4.6, 13.8, 0], [4, 12.2, -2.8], [5.2, 10.4, -5]], 0.4);
  fold([[-1.4, 13.9, -2.8], [0.8, 12.9, -4], [3.4, 12.6, -3.8]], 0.3, 0.4, 0.7);
  fold([[9.8, 12, 0.4], [9, 10.9, -2], [10, 9.9, -4]], 0.32, 0.45);
  fold([[14, 10.4, 0.6], [16.4, 9.9, -2], [20.4, 9.5, -4]], 0.26, 0.4);
  fold([[-6, 10.4, -5], [-5, 9.6, -7.4], [-5.4, 9.3, -9.4]], 0.26, 0.4);
  // where it bends over the edge the light lies on it, below that it hangs in soft pipes
  form(ctx, limb([[-6.4, 9.5, NEAR - 0.2], [0, 9.3, NEAR - 0.3], [8, 9.3, NEAR - 0.3], [20.6, 9.4, NEAR - 0.3]].map(m), [0.2 * k, 0.3 * k, 0.26 * k, 0.32 * k], 40), rgba('#fff0b8', 0.4 + 0.25 * glow));
  for (const [x, lean, wide] of [[-4.2, 0.5, 0.34], [-0.6, -0.5, 0.42], [3.2, 0.6, 0.36], [7.4, -0.4, 0.44], [11.6, 0.5, 0.36], [15.6, -0.5, 0.42], [18.6, 0.3, 0.3]]) {
    const pipe = [[x, 9, NEAR - 0.4], [x + 0.5 * lean, 6.4, NEAR - 0.7], [x + lean, 3.2, NEAR - 1]].map(m);
    form(ctx, limb(pipe, [0.2, wide * k, 1.25 * wide * k], 20), rgba(GOLD[3], 0.5));
    form(ctx, limb(pipe.map(([a, b]) => [a + 1.5 * wide * k, b]), [0.2, 0.5 * wide * k, 0.7 * wide * k], 20), rgba(GOLD[1], 0.34 + 0.2 * glow));
  }
  // the sheet is turned over its edge, up to your shoulder
  const over = [[-6.2, 5, -10.4, 1], [-7.7, 5.1, -10.4, 1], [-7.9, 9.5, NEAR - 0.2], [-8.7, 10.9, -4.8], [-9.8, 13.6, -1.6], [-10.7, 15.5 + breath, 1.8], [-10.2, 16.2 + breath, 2.8], [-8.6, 16.5 + breath, 2.8, 1], [-8.2, 15.4 + breath, 1.2], [-7.6, 13.4, -1.8], [-6.7, 11, -4.8], [-6, 9.6, NEAR - 0.2]];
  const [ox, oy] = m([-8.4, 12, -3]);
  form(ctx, (q) => blob(q, line(over)), LINEN[0], sh(ox + 1.6 * k, oy + 4 * k, ox - k, oy - 0.5 * k, LINEN[2], 0.85), sh(0, m([0, 16.8, 2])[1], 0, oy + 0.6 * k, LINEN[1], 1));
  // light from the runway along your whole outline
  if (behind > 0) form(ctx, limb(ridge.slice(0, 13).map(([x, y, z]) => m([x, y + 0.02, z])), [0.1 * k, 0.2 * k, 0.2 * k, 0.18 * k, 0.14 * k, 0.05 * k], 60), rgba('#fff6d0', 0.85 * behind));

  // the posts in front
  const post = (x, high) => {
    const [a, b] = [m([x, high, NEAR - 0.6]), m([x, 0, NEAR - 0.6])];
    const wide = 0.86 * k;
    form(ctx, (q) => q.roundRect(a[0] - wide, a[1], 2 * wide, b[1] - a[1], 0.3 * k), WOOD[0], sh(a[0] + (x < 0 ? 1 : -1) * wide, 0, a[0] - (x < 0 ? 1 : -1) * 0.6 * wide, 0, WOOD[2], 0.85), sh(a[0] - (x < 0 ? 1 : -1) * wide * 1.2, 0, a[0], 0, WOOD[1], 0.9 * glow), sh(0, b[1], 0, b[1] - 5 * k, WOOD[2], 0.7));
    form(ctx, circlePts(a[0], a[1] - 0.7 * k, 1.18 * k, 28), '#c98a4c', orb(a[0] - 0.35 * k, a[1] - 1.1 * k, 1.5 * k, '#fff3c4', 0.95), sh(a[0] + 0.6 * k, a[1] + 0.6 * k, a[0] - 0.4 * k, a[1] - 0.6 * k, '#6b3a34', 0.7));
  };
  post(-HALF - 0.9, 18.2);
  post(HALF + 1, 12.4);
}
const mixed = (from, to, share) => from + (to - from) * share;
