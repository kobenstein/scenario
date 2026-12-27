// Your bed on runway 27, seen from the side: you lie with your back to us, as in the picture from above, and sleep towards the lamps. (S.38 and the end screen)
// Metres of the runway, the origin on the ground under the middle of the bed: x to its foot, y up, z away from us. It is 40 m long there. Everything goes through a camera of eye.mjs.
import { blob, circlePts, form, halo, limb, mix, mixHex, orb, rgba, scaled, sh, trace } from '../../../../bausatz/index.mjs';
import { CAST } from './people.mjs';

const [HALF, NEAR, FAR, TOP] = [20, -9.5, 9.5, 9]; // half its length, its two long sides, height of the mattress
/**
 * Its colours, each as [itself, lit, in shadow, deepest shadow]. At night only the two lamps beside it reach its ends, the rest lies in the blue of the field.
 * In the morning the sun stands behind it: what looks at us is still in shadow, but the air is warm, and all light comes over its back
 */
const LOOKS = {
  night: { wood: ['#5b3452', '#e09b60', '#20143f'], linen: ['#8e88c6', '#d2caf0', '#443d8e'], gold: ['#b87a2c', '#eebc62', '#71402f', '#3d2149'], knob: ['#8f5b48', '#ffdb9c', '#43274a'], crest: '#d99c6c', air: ['#2b2468', 0.36], hair: '#6f80da' },
  morning: { wood: ['#6d3b49', '#ffc27c', '#29174a'], linen: ['#a596ca', '#ffecd2', '#584996'], gold: ['#cd882c', '#ffe6a0', '#87462f', '#4e264c'], knob: ['#b47648', '#fff0be', '#5c3036'], crest: '#ffd79a', air: ['#5a3468', 0.2], hair: '#b58aa6' },
};

/** The line of your back under the blanket, from the shoulder over the hip to the feet: [x, height, z, how much of the breath it feels] */
const RIDGE = [[-9.4, 15.8, 2.3, 1], [-7.6, 16, 2.1, 1], [-5.6, 15.1, 1.5, 0.9], [-3.4, 14.8, 0.5, 0.6], [-1, 15.6, -0.6, 0.4], [1.4, 15.5, -0.9, 0.3], [3.8, 14.4, -0.2, 0.15], [6.4, 13.1, 1, 0], [9.2, 12.4, 1.2, 0], [11.8, 12.1, 0.4, 0], [13.6, 10.9, 0.2, 0], [15.6, 10.1, 1.6, 0], [18, 9.8, 4, 0], [20.2, 9.7, 8.6, 0]];
/** Where the blanket hangs down in folds: [x at the edge of the bed, x at its hem] */
const FOLDS = [[-3.9, -3.5], [-0.4, -0.9], [3.6, 4.2], [7.4, 7.1], [11.5, 12.1], [15.1, 14.7], [18.3, 18.7]];
/** Its hem, from the foot to the head: between two folds it hangs lower */
const HEM = [[20.9, 2.9, -10.5, 1], ...[...FOLDS].reverse().flatMap(([, x], i, all) => [[x, 3.5, -10.3], [((all[i + 1]?.[1] ?? -6.4) + x) / 2, 2.5 + 0.18 * (i % 3), -10.6]]).slice(0, -1), [-5.2, 2.7, -10.5], [-6.5, 3.1, -10.5, 1]];
/** The back of your head, crown to the left: [x, y] in hundredths of its radius. LOCKS = the hair that stands up when somebody sleeps, STRANDS = the way it lies, all from one whorl: [start, bend, end, width] */
const HAIR = [[74, -48], [58, -74], [24, -95], [-16, -103], [-56, -94], [-88, -70], [-107, -36], [-113, 2], [-106, 40], [-84, 70], [-42, 93], [12, 97], [50, 86], [73, 78, 1], [70, 50], [79, 18], [77, -18]];
const LOCKS = [[[-76, -64], [-101, -84], [-125, -78]], [[-94, -30], [-117, -42], [-131, -29]], [[-46, -86], [-64, -105], [-83, -107]]];
const STRANDS = [[[-70, -44], [-30, -76], [20, -78], 2.4], [[-78, -22], [-26, -50], [40, -44], 3.4], [[-84, 6], [-30, -20], [44, -14], 2.6], [[-82, 30], [-34, 12], [30, 18], 3.2], [[-70, 54], [-20, 42], [44, 46], 2.2]];

/** The rug it stands on, and the shadow under the bed. glow 0..1 = light of the lamps beside it · lit 0..1 = the light of the morning runs through under the bed and lies on it */
export function rugOnRunway(ctx, see, { glow = 1, lit = 0 } = {}) {
  const m = (point) => see(point).slice(0, 2);
  if (see([0, 0, NEAR])[3] < 8) return;
  rug(ctx, m, (points) => points.map(m), see([0, TOP, 0])[2], { glow, lit, right: m([HALF, 6, NEAR])[0], left: m([-HALF, 6, NEAR])[0] });
}

/** look 'night' | 'morning' · glow 0..1 = light of the golden lamps beside it · behind 0..1 = light that comes from the far end of the runway and lies on your outline */
export function sleeperOnRunway(ctx, see, t, { look = 'night', glow = 1, behind = 1 } = {}) {
  const m = ([x, y, z, corner]) => { const [sx, sy] = see([x, y, z]); return [sx, sy, corner]; };
  const line = (points) => points.map(m);
  const k = see([0, TOP, 0])[2];
  const highest = Math.min(...[[-HALF - 0.5, 17.4, FAR], [-HALF - 0.5, 19.1, 0], [-HALF - 0.9, 20.2, NEAR], [0, 16, FAR]].map((point) => m(point)[1])); // its head end comes into the picture first
  if (see([0, TOP, NEAR])[3] < 8 || highest > 1100) return;
  const { wood: WOOD, linen: LINEN, knob, crest: rim, air, hair: sheen } = LOOKS[look];
  const inAir = (colour) => mixHex(colour, ...air);
  const breath = 0.4 * Math.sin(1.9 * t - 0.6);
  const ridge = RIDGE.map(([x, y, z, lifts]) => [x, y + breath * lifts, z]);
  const [rowTop, rowEdge, rowHem, rowGround] = [m([0, 15.6, 0])[1], m([0, TOP, NEAR])[1], m([0, 3, NEAR - 0.8])[1], m([0, 0, NEAR])[1]];
  const [left, right] = [m([-HALF, 6, NEAR])[0], m([HALF, 6, NEAR])[0]];
  const lamps = (strength, colour = '#ffb45a', reach = 0.3) => [sh(left - 1.5 * k, 0, left + reach * (right - left), 0, colour, strength * glow), sh(right + 1.5 * k, 0, right - reach * (right - left), 0, colour, strength * glow)];

  // head end and foot end: we look at the inner side of both boards
  const board = (x, high, bend) => [[x, 0, NEAR - 0.3, 1], [x, high, NEAR - 0.3, 1], [x, high + bend, 0], [x, high, FAR + 0.3, 1], [x, 0, FAR + 0.3, 1]];
  const plank = (x, high, bend, side) => {
    const [a, b] = [m([x, high, NEAR]), m([x, high, FAR])];
    const crest = Math.min(a[1], b[1], m([x, high + bend, 0])[1]);
    form(ctx, (q) => blob(q, line(board(x, high, bend))), WOOD[0], sh(a[0] - 0.4 * side * k, 0, b[0] + side * 0.8 * k, 0, WOOD[2], 0.55), sh(0, crest - k, 0, crest + 6 * k, WOOD[1], 0.8 * behind), sh(0, rowGround, 0, rowEdge - 2 * k, WOOD[2], 0.8));
    form(ctx, limb([[x, high, NEAR - 0.3], [x, high + bend, 0], [x, high, FAR + 0.3]].map(m), [0.42 * k, 0.36 * k, 0.3 * k], 24), rim, sh(a[0], a[1] + 1.2 * k, a[0], a[1] - 0.8 * k, mixHex(rim, WOOD[2], 0.45), 0.7));
  };
  plank(-HALF - 0.5, 17.4, 1.7, 1);
  plank(HALF + 0.7, 11.9, 0.9, -1);

  // the rail, on it the mattress with its white sheet
  form(ctx, line([[-HALF, 3.6, NEAR - 0.4], [HALF, 3.6, NEAR - 0.4], [HALF, 6.6, NEAR - 0.4], [-HALF, 6.6, NEAR - 0.4]]), WOOD[0], sh(0, m([0, 3.4, NEAR])[1], 0, m([0, 6.4, NEAR])[1], WOOD[2], 0.75), ...lamps(0.75, WOOD[1], 0.22));
  form(ctx, line([[-HALF, 6.2, NEAR - 0.2], [HALF, 6.2, NEAR - 0.2], [HALF, TOP, NEAR], [HALF, TOP, FAR], [-HALF, TOP, FAR], [-HALF, TOP, NEAR]]), LINEN[0], sh(0, m([0, 6, NEAR])[1], 0, rowEdge - 0.4 * k, LINEN[2], 0.85), sh(left - k, 0, left + 9 * k, 0, mixHex(LINEN[1], '#ffc98a', 0.4), 0.7 * glow));

  // two pillows. Your head lies on the far one
  const pillow = ([x, z], wide, deep, tall, light) => {
    const points = [[x - wide, TOP + 0.3, z - 0.5 * deep, 1], [x - 0.98 * wide, TOP + 0.62 * tall, z], [x - 0.74 * wide, TOP + 1.04 * tall, z + 0.3 * deep], [x - 0.1 * wide, TOP + 0.96 * tall, z + 0.2 * deep], [x + 0.62 * wide, TOP + tall, z + 0.3 * deep], [x + 0.98 * wide, TOP + 0.56 * tall, z], [x + wide, TOP + 0.2, z - 0.5 * deep, 1], [x + 0.4 * wide, TOP - 0.05, z - deep], [x - 0.4 * wide, TOP - 0.05, z - deep]];
    const outline = line(points);
    const [high, low] = [Math.min(...outline.map(([, y]) => y)), Math.max(...outline.map(([, y]) => y))];
    const [x0, x1] = [outline[0][0], outline[6][0]];
    form(ctx, (q) => blob(q, outline), LINEN[0], sh(x1 + 0.4 * k, low, x0 + 0.5 * (x1 - x0), high, LINEN[2], 0.9), sh(x0, high - 0.6 * k, x0 + 0.72 * (x1 - x0), low, LINEN[1], light), sh(0, high - 0.5 * k, 0, high + 1.1 * k, '#ffe9b8', 0.85 * behind));
    form(ctx, limb([[mix(x0, x1, 0.16), mix(high, low, 0.62)], [mix(x0, x1, 0.4), mix(high, low, 0.72)], [mix(x0, x1, 0.62), mix(high, low, 0.66)]], [0.4, 0.17 * k, 0.4], 16), rgba(LINEN[2], 0.5));
  };
  pillow([-14.1, 4.4], 4.6, 4.2, 4, 0.7);

  // you: the back of your head, the ear that looks up, the neck, the shoulder in its yellow sleeve
  const { skin, coat, hair } = CAST.you;
  const [body, bodyLit, bodyDark] = skin.map(inAir);
  const [hx, hy, hk] = see([-13.5, 14 + 0.3 * breath, 3.2]);
  form(ctx, limb([[-12, 13.4, 2.6], [-9.6, 14.2 + 0.6 * breath, 2.2], [-7.4, 14.6 + breath, 1.8]].map(m), [1.7 * k, 2.1 * k, 1.8 * k], 24), inAir(coat[0]), sh(0, hy + 2.6 * k, 0, hy - 0.6 * k, inAir(coat[2]), 0.75), sh(0, hy - 2.2 * k, 0, hy + 0.2 * k, coat[1], 0.9 * behind));
  scaled(ctx, hx, hy, (3 * hk) / 100, (q) => {
    form(q, limb([[38, 22], [92, 34], [142, 38]], [50, 45, 50], 20), body, sh(90, 96, 86, 16, bodyDark, 0.85), sh(92, -22, 92, 26, bodyLit, 0.8));
    form(q, (b) => blob(b, [[22, -76], [30, -98], [50, -106], [68, -96], [72, -76], [56, -56], [28, -58]]), body, sh(44, -112, 48, -78, '#ffe2b4', 0.95 * behind), sh(76, -56, 50, -80, bodyDark, 0.8)); // the ear
    const light = [sh(-10, 108, -6, 20, '#060a2c', 0.85), sh(-150, -30, -44, 6, sheen, 0.62), sh(-20, -124, -10, -46, '#ffd48c', 0.92 * behind)];
    for (const lock of LOCKS) form(q, limb(lock, [15, 9, 0.6], 16), hair, sh(-170, -30, -60, 6, sheen, 0.62), sh(-60, -140, -56, -72, '#ffd48c', 0.6 * behind));
    form(q, (b) => blob(b, HAIR), hair, ...light);
    for (const [a, b, d, wide] of STRANDS) form(q, limb([a, b, d], [0.4, wide, 0.4], 20), rgba(sheen, 0.34));
  });
  pillow([-14.6, -5], 4.7, 3.9, 2.5, 0.8);

  blanket(ctx, { m, line, k, ridge, breath, rows: { rowTop, rowEdge, rowHem }, lamps, glow, behind, look: LOOKS[look] });

  // the posts in front
  const post = (x, high) => {
    const [a, b] = [m([x, high, NEAR - 0.6]), m([x, 0, NEAR - 0.6])];
    const wide = 0.86 * k;
    const out = x < 0 ? -1 : 1;
    form(ctx, (q) => q.roundRect(a[0] - wide, a[1], 2 * wide, b[1] - a[1], 0.3 * k), WOOD[0], sh(a[0] - 1.1 * out * wide, 0, a[0] + 0.6 * out * wide, 0, WOOD[2], 0.85), sh(a[0] + 1.2 * out * wide, 0, a[0], 0, WOOD[1], 0.9 * glow), sh(0, b[1], 0, b[1] - 5 * k, WOOD[2], 0.7));
    form(ctx, circlePts(a[0], a[1] - 0.7 * k, 1.18 * k, 28), knob[0], orb(a[0] - 0.35 * k, a[1] - 1.1 * k, 1.5 * k, knob[1], 0.9), sh(a[0] + 0.6 * k, a[1] + 0.6 * k, a[0] - 0.4 * k, a[1] - 0.6 * k, knob[2], 0.7));
  };
  post(-HALF - 0.9, 18.2);
  post(HALF + 1, 12.4);
}

/** The rug with its fringe, and the shadow of the bed. The sun shines through under the bed, from the far side: then only the fringe on its near edge is still dark */
function rug(ctx, m, line, k, { glow, lit, right, left }) {
  const [x0, x1, z0, z1] = [-3, 18.5, -15, 18];
  const whole = line([[x0, 0, z0], [x1, 0, z0], [x1, 0, z1], [x0, 0, z1]]);
  const [near, far] = [m([0, 0, -13])[1], m([0, 0, 13])[1]];
  for (const [x, out] of [[x0, -1], [x1, 1]]) for (let z = z0 + 0.7; z < z1; z += 1.5) form(ctx, limb([[x, 0, z], [x + 1.1 * out, 0, z - 0.15]].map(m), [0.13 * k, 0.06 * k], 4), mixHex('#9a78b0', '#ffc39a', lit));
  form(ctx, whole, '#4f3a86', sh(right, 0, left, 0, '#b27f9e', 0.6 * glow), sh(0, m([0, 0, 0])[1], 0, m([0, 0, -13])[1], '#241a52', 0.75));
  halo(ctx, m([0, 0, -2])[0], m([0, 0, -2])[1], 25 * k, '#070724', 0.88 * (1 - 0.8 * lit), { flat: (near - far) / (46 * k), op: 'source-over', grain: 0.2 });
  if (lit > 0) form(ctx, whole, rgba('#9c5480', 0.9 * lit), sh(0, far, 0, near + 3 * k, '#e88c7c', 0.9 * lit));
  form(ctx, (q) => { // a light line runs round inside its edge
    trace(q, line([[x0 + 1.1, 0, z0 + 1.1], [x1 - 1.1, 0, z0 + 1.1], [x1 - 1.1, 0, z1 - 1.1], [x0 + 1.1, 0, z1 - 1.1]]));
    trace(q, line([[x0 + 1.8, 0, z0 + 1.8], [x0 + 1.8, 0, z1 - 1.8], [x1 - 1.8, 0, z1 - 1.8], [x1 - 1.8, 0, z0 + 1.8]]));
  }, rgba(mixHex('#cfa3bc', '#ffd9b0', lit), 0.72), sh(0, m([0, 0, -7])[1], 0, m([0, 0, -13])[1], '#4a3478', 0.8 * (1 - lit)));
}

/** One large golden hill. Over the near edge of the bed it falls down in folds */
function blanket(ctx, { m, line, k, ridge, breath, rows: { rowTop, rowEdge, rowHem }, lamps, glow, behind, look: { gold: GOLD, linen: LINEN } }) {
  // where it lies flat behind your feet
  form(ctx, line([[8, 9.5, FAR + 0.2], [20.8, 9.5, FAR + 0.2], [20.8, 9.4, NEAR], [8, 9.4, NEAR]]), GOLD[0], sh(0, m([0, 9.5, FAR + 3])[1], 0, m([0, 9.5, -1])[1], GOLD[1], 0.7 * behind));
  const all = line([...ridge, [20.7, 9.5, FAR, 1], [20.8, 9.4, NEAR - 0.3], ...HEM, [-6.5, 9.4, NEAR - 0.3], [-7.2, 10.8, -4.8], [-8.4, 13.4, -1.6], [...ridge[0].slice(0, 3), 1]]);
  const drape = (c) => {
    const [edge, hem] = [(x, y = 9.2) => m([x, y, NEAR - 0.4]), (x) => m([x, 1.6, NEAR - 1])];
    FOLDS.forEach(([x, foot], i) => { // the side of a fold that looks away from the lamps is dark, the next one catches the light
      const wide = 1.75 + 0.4 * Math.sin(5 * i + 1);
      const [a, b] = [edge(x), hem(foot)];
      form(c, [a, hem(foot + wide), [b[0], b[1]]], null, sh((a[0] + b[0]) / 2 - 0.1 * k, 0, b[0] + 0.86 * wide * k, 0, GOLD[3], 0.72));
      form(c, [a, [b[0], b[1]], hem(foot - 0.8 * wide)], null, sh((a[0] + b[0]) / 2 + 0.1 * k, 0, b[0] - 0.7 * wide * k, 0, GOLD[1], 0.5 + 0.2 * glow));
    });
    const stops = [-6.5, ...FOLDS.map(([x]) => x), 20.8];
    stops.slice(1).forEach((x, i) => { // where it bends over the edge the light lies on it, softly, from fold to fold
      const [from, to] = [stops[i], x];
      const [a, b, deep] = [edge(from, 9.42), edge(to, 9.42), (0.62 + 0.22 * Math.sin(4 * i + 2)) * k];
      form(c, (q) => { q.moveTo(a[0], a[1]); q.lineTo(b[0], b[1]); q.bezierCurveTo(mix(a[0], b[0], 0.72), b[1] + 0.6 * deep, mix(a[0], b[0], 0.6), a[1] + deep, mix(a[0], b[0], 0.42), a[1] + deep); q.bezierCurveTo(mix(a[0], b[0], 0.24), a[1] + deep, mix(a[0], b[0], 0.1), a[1] + 0.4 * deep, a[0], a[1]); }, null, sh(0, a[1] + 0.25 * deep, 0, a[1] + 1.25 * deep, GOLD[1], 0.4 + 0.45 * behind));
    });
  };
  form(ctx, (q) => blob(q, all), GOLD[0], sh(0, rowTop - 0.8 * k, 0, rowEdge + 0.5 * k, GOLD[1], 0.55), sh(0, rowHem + 0.9 * k, 0, rowEdge - 0.2 * k, GOLD[2], 0.95), sh(0, rowHem + 1.6 * k, 0, rowHem - 3.2 * k, GOLD[3], 0.8), ...lamps(0.75, '#ffc766', 0.24), drape);
  // your body under it: light from behind lies on its back, its side towards us is in shadow
  const body = [...ridge.slice(0, 12), [15.2, 9.6, -1], [11.4, 9.7, -4.4], [7.2, 9.8, -5.6], [2.8, 9.9, -7.4], [-1.6, 9.9, -7.6], [-5, 10.2, -5.6], [-7.6, 11.6, -3.4]];
  const low = m([0, 9.8, -7])[1];
  form(ctx, (q) => blob(q, line(body)), GOLD[0], sh(0, low + 0.3 * k, 0, low - 3.4 * k, GOLD[2], 0.9), sh(0, rowTop - 1.2 * k, 0, rowTop + 3.6 * k, GOLD[1], 0.55 + 0.4 * behind), sh(m([16.5, 10, 0])[0], 0, m([6, 10, 0])[0], 0, GOLD[2], 0.45));
  // the hollow of the waist and of the knees, folds that start at the shoulder and at the hip
  const fold = (points, wide, dark = 0.55, light = 0.6) => {
    const path = points.map(m);
    form(ctx, limb(path, [0.4, wide * k, 0.4], 30), rgba(GOLD[2], dark));
    form(ctx, limb(path.map(([x, y]) => [x + 0.1 * k, y - 0.62 * wide * k - 0.12 * k]), [0.3, 0.5 * wide * k, 0.3], 30), rgba(GOLD[1], light));
  };
  fold([[-4.4, 14.6 + 0.6 * breath, 0.6], [-3.8, 12.8, -2.4], [-4.8, 10.8, -5]], 0.42);
  fold([[4.6, 13.8, 0], [4, 12.2, -2.8], [5.2, 10.4, -5]], 0.4);
  fold([[-1.4, 13.9, -2.8], [0.8, 12.9, -4], [3.4, 12.6, -3.8]], 0.3, 0.4, 0.7);
  fold([[9.8, 12, 0.4], [9, 10.9, -2], [10, 9.9, -4]], 0.32, 0.45);
  fold([[14, 10.4, 0.6], [16.4, 9.9, -2], [20.4, 9.5, -4]], 0.26, 0.4);
  fold([[-6, 10.4, -5], [-5, 9.6, -7.4], [-5.4, 9.3, -9.4]], 0.26, 0.4);
  // the sheet is turned over its edge, up to your shoulder
  const over = [[-6.1, 4.7, -10.4, 1], [-7, 5.1, -10.5], [-7.9, 4.8, -10.4, 1], [-8, 9.5, NEAR - 0.2], [-8.7, 10.9, -4.8], [-9.8, 13.6, -1.6], [-10.7, 15.5 + breath, 1.8], [-10.2, 16.2 + breath, 2.8], [-8.6, 16.5 + breath, 2.8, 1], [-8.2, 15.4 + breath, 1.2], [-7.6, 13.4, -1.8], [-6.7, 11, -4.8], [-6, 9.6, NEAR - 0.2]];
  const [ox, oy] = m([-8.4, 12, -3]);
  const [hang, rim] = [m([-7, 4.8, -10.4]), m([-7, 9.4, NEAR])];
  form(ctx, (q) => blob(q, line(over)), LINEN[0], sh(ox + 1.6 * k, oy + 4 * k, ox - k, oy - 0.5 * k, LINEN[2], 0.85), sh(0, m([0, 16.8, 2])[1], 0, oy + 0.6 * k, LINEN[1], 0.6 + 0.4 * behind),
    (c) => { form(c, [m([-8.1, 9.3, NEAR]), m([-7.3, 9.3, NEAR]), m([-7.5, 4.4, -10.6]), m([-8.1, 4.4, -10.6])], null, sh(hang[0] - 1.2 * k, 0, hang[0] + 0.1 * k, 0, LINEN[1], 0.6 * glow)); },
    (c) => { form(c, limb([m([-8.2, 9.5, NEAR - 0.2]), [rim[0], rim[1] + 0.1 * k], m([-5.8, 9.5, NEAR - 0.2])], [0.05 * k, 0.24 * k, 0.05 * k], 14), rgba(LINEN[1], 0.75)); });
  // light from the runway along your whole outline
  if (behind > 0) form(ctx, limb(ridge.slice(0, 13).map(([x, y, z]) => m([x, y + 0.02, z])), [0.1 * k, 0.2 * k, 0.2 * k, 0.18 * k, 0.14 * k, 0.05 * k], 60), rgba('#fff6d0', 0.85 * behind));
}
