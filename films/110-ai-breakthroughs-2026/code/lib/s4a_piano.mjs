// Place two, rows 4.15 and 4.16. One piano, two players. He sits on the left, two violet sleeves. On the right nobody sits: there the line presses the keys, and it is the same piece, three octaves higher.
// Then its half gets faster, and faster still, and runs over into his. He takes his hands off and holds them in the air, and the piano goes on without him.
// Decimetres: X along the keys, Y up, Z towards him. The surface of the white keys is Y = 0, their front edge Z = 0.
import { art, blob, circlePts, clamp, form, glide, halo, lin, memo, mix, mixHex, prng, rgba, s2, sh, type, W } from '../../../../bausatz/index.mjs';
import { hand, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { line } from './line.mjs';
import { GOLD, LINE, WHO } from './look.mjs';
import { ALL, camera, H, laid, way } from './s4a_parts.mjs';
import { kerb } from './s4a_puddle.mjs';

export const when = (s) => {
  const w = (phrase, row) => s.T.G(phrase, 0, s.r(row) - 0.05);
  return { a: s.r('4.15'), employer: w('employer', '4.15'), built: w('built', '4.15'), near: s.r('4.16'), out: w('outpaced', '4.16'), e: s.r('4.17') };
};
const KEY = 0.235; // width of a white key
const LONG = 1.5;
const END = 5.05; // where the case ends on the right
const WHITES = 38;
const NOTES = 65;
const STEPS = [0, 2, 4, 5, 7, 9, 11];
const whiteX = (i) => (i - WHITES / 2) * KEY;
/** note 0 … 64 → is it black, and the middle of its key */
const keyOf = memo('4a keys', () => Array.from({ length: NOTES }, (_, n) => {
  const [octave, tone] = [Math.floor(n / 12), n % 12];
  const i = STEPS.indexOf(tone);
  if (i >= 0) return { white: octave * 7 + i, x: whiteX(octave * 7 + i) + KEY / 2 };
  const left = octave * 7 + STEPS.indexOf(tone - 1);
  return { black: true, x: whiteX(left + 1) };
}));

// ── the piece ──
const TUNE = [9, 21, 13, 24, 16, 29, 13, 26, 11, 22, 14, 26, 18, 28, 14, 25]; // his left and his right hand take turns
const HIGHER = 24; // how many notes the line plays above him
const BEAT = 0.2;
const plays = new Map();
/** Every key that goes down: { n, from, long, who: 0 = he, 1 = the line } */
function piece(m) {
  if (plays.has(m.a)) return plays.get(m.a);
  const list = [];
  for (let i = 0, t = m.a - 0.7; t < m.out; i++, t += BEAT) list.push({ n: TUNE[i % 16], from: t, long: 0.24, who: 0, hand: i % 2 });
  for (let i = 0, t = m.a - 0.7; t < m.e + 1.2; i++) {
    const hurry = lin(m.near - 0.05, m.out - 0.5, t);
    const over = s2(lin(m.out - 1.1, m.out + 0.15, t)); // how far it has come into his half
    if (over <= 0) list.push({ n: TUNE[i % 16] + HIGHER, from: t, long: mix(0.24, 0.12, hurry), who: 1 });
    else {
      const lowest = mix(33, 0, over);
      const sweep = Math.abs(((i * 0.047) % 2) - 1);
      for (const voice of [0, 0.36, 0.71]) list.push({ n: Math.round(mix(lowest, 64, Math.abs(((sweep + voice + 0.06 * (i % 3)) % 2) - 1))), from: t, long: 0.13, who: 1 });
    }
    t += mix(BEAT, 0.052, hurry ** 0.8);
  }
  plays.set(m.a, list);
  return list;
}
/** How deep every key is at t: [0..1, 0..1 of it by the line] */
function pressed(t, m) {
  const deep = Array.from({ length: NOTES }, () => [0, 0]);
  for (const { n, from, long, who } of piece(m)) {
    if (t < from - 0.1 || t > from + long + 0.14) continue;
    const v = s2(lin(from - 0.09, from + 0.03, t)) * (1 - s2(lin(from + long, from + long + 0.13, t)));
    deep[n][0] = Math.max(deep[n][0], v);
    if (who) deep[n][1] = Math.max(deep[n][1], v);
  }
  return deep;
}
const viewAt = (t, m) => {
  const [ex, ey, ez, ax, ay, az, f] = glide(t, [[m.a - 1, [-2.5, 3.5, 3.4, 0.3, 0.0, -0.75, 1300]], [m.near, [-2.2, 3.7, 3.5, 0.45, 0.05, -0.75, 1300]], [m.out, [-2.2, 4.0, 3.8, 0.4, 0.1, -0.7, 1280]], [m.e + 0.8, [-2.1, 4.4, 4.1, 0.4, 0.1, -0.7, 1270]]]);
  return camera({ eye: [ex, ey, ez], at: [ax, ay, az], f, roll: -0.05 });
};

const NAME = () => art('4a maker', 1500, 160, (c) => {
  type(c, 'BUILT BY HIS EMPLOYER', 750, 118, { size: 136, align: 'center', color: GOLD.dark });
  type(c, 'BUILT BY HIS EMPLOYER', 747, 114, { size: 136, align: 'center', color: GOLD.light });
}, 1.4);
const pages = () => art('4a notes', 900, 560, (c) => { // two pages in his hand
  for (const x of [10, 460]) {
    form(c, [[x, 14], [x + 426, 6], [x + 430, 550], [x + 4, 556]], '#e8dac0', sh(x, 0, x + 380, 300, '#fff4dc', 0.8), sh(x + 440, 560, x + 200, 200, '#a08494', 0.6));
    const random = prng(x);
    for (let i = 0; i < 6; i++) {
      for (let j = 0; j < 5; j++) form(c, [[x + 34, 50 + i * 82 + j * 9], [x + 396, 48 + i * 82 + j * 9], [x + 396, 50 + i * 82 + j * 9], [x + 34, 52 + i * 82 + j * 9]], '#8b7a86');
      for (let j = 0; j < 9; j++) { const [px, py] = [x + 60 + j * 38, 50 + i * 82 + 36 * random()]; form(c, (q) => q.ellipse(px, py, 8, 6, -0.4, 0, 7), '#3a2350'); form(c, [[px + 6, py], [px + 8.5, py], [px + 8.5, py - 34], [px + 6, py - 34]], '#3a2350'); }
    }
  }
});
const WOOD = ['#6b2f2a', '#e2895c', '#2c1220'];
/** The case: the board behind the keys with its name, the shelf, the pages, the wall */
function body(ctx, cam, t, m) {
  form(ctx, ALL, '#4a2230', cam.sh([-6, 4, -3], [5, 2, -3], '#d98a5c', 0.75), cam.sh([8, 3, -3], [1, 2, -3], '#1e0f20', 0.8));
  // the floor far below, and on it the second stool. Nobody sits there
  const low = -4.6;
  cam.face(ctx, [[-14, low, -3], [14, low, -3], [14, low, 6], [-14, low, 6]], '#5a2f35', cam.sh([-3, low, 3], [6, low, 1], '#b56a4e', 0.75), cam.sh([9, low, 0], [4, low, 1], '#2a1424', 0.7));
  for (let i = 0; i < 12; i++) cam.face(ctx, [[-14, low, -2.4 + i * 0.8], [14, low, -2.4 + i * 0.8], [14, low, -2.36 + i * 0.8], [-14, low, -2.36 + i * 0.8]], '#331a2a');
  const disc = (x, y, z, r) => circlePts(x, z, r, 40).map(([a, b]) => [a, y, b]);
  const [sx, sy, sz] = [3.1, -2.1, 2.15];
  cam.face(ctx, disc(sx + 1.6, low + 0.01, sz + 0.2, 1.35), rgba('#1c0e1e', 0.7));
  for (const [a, b] of [[-0.8, 0.5], [0.8, 0.5], [0, -0.9]]) cam.face(ctx, [[sx + a * 0.6 - 0.08, sy, sz + b * 0.6], [sx + a * 0.6 + 0.08, sy, sz + b * 0.6], [sx + a * 1.2 + 0.06, low, sz + b * 1.2], [sx + a * 1.2 - 0.06, low, sz + b * 1.2]], '#2c1420', cam.sh([sx + a - 0.3, 0, sz], [sx + a, 0, sz], '#d98a5c', 0.6));
  cam.face(ctx, disc(sx, sy - 0.3, sz, 1.12), '#3a1826', cam.sh([sx - 1.2, sy, sz], [sx, sy, sz], '#e08a66', 0.6));
  cam.face(ctx, disc(sx, sy, sz, 1.1), '#9c2f48', cam.sh([sx - 1.2, sy, sz], [sx + 0.6, sy, sz], '#ffa58c', 0.75), cam.sh([sx + 1.2, sy, sz], [sx, sy, sz], '#4a1730', 0.7));
  cam.face(ctx, disc(sx, sy + 0.01, sz, 0.09), '#5a1a34');
  // the window lies on the wall as light
  for (const [x0, x1] of [[-4.2, -2.7], [-2.5, -1.0]]) for (const [y0, y1] of [[1.8, 3.1], [3.25, 5]]) cam.face(ctx, [[x0 + y0 * 0.35, y0, -3], [x1 + y0 * 0.35, y0, -3], [x1 + y1 * 0.35, y1, -3], [x0 + y1 * 0.35, y1, -3]], rgba('#ffc88f', 0.62));
  cam.face(ctx, [[-9, 1.5, -3], [END, 1.5, -3], [END, 1.5, -1.62], [-9, 1.5, -1.62]], WOOD[0], cam.sh([-5, 1.5, -2], [3, 1.5, -2], WOOD[1], 0.85), cam.sh([0, 1.5, -3], [0, 1.5, -2.3], WOOD[2], 0.6)); // the shelf
  laid(ctx, cam, pages(), [-1.4, 3.35, -2.75], [3.1, 0, 0], [0, -1.8, 0.62], { nu: 8, nv: 4 });
  const [y0, y1, z] = [-0.1, 1.5, -1.6];
  cam.face(ctx, [[-9, y1, z], [END, y1, z], [END, y0, z], [-9, y0, z]], mixHex(WOOD[0], WOOD[2], 0.35), cam.sh([-5, 1.2, z], [2.5, 0.6, z], WOOD[1], 0.7), cam.sh([0, y0, z], [0, 0.9, z], WOOD[2], 0.75));
  cam.face(ctx, [[-9, y1, z], [END, y1, z], [END, y1 - 0.06, z], [-9, y1 - 0.06, z]], '#f0a876', cam.sh([5, y1, z], [-2, y1, z], WOOD[0], 0.9));
  const write = s2(lin(m.employer - 0.62, m.built + 0.1, t));
  if (write > 0) {
    const [from, wide] = [-1.35, 4.4];
    laid(ctx, cam, NAME(), [from, 1.18, z + 0.02], [wide, 0, 0], [0, (-wide * 160) / 1500, 0], { nu: 24, nv: 2, to: [write, 1] });
    if (write < 1) { const [x, y, k] = cam.put([from + wide * write, 0.95, z]); halo(ctx, x, y, 0.6 * k, GOLD.light, 0.9 * lin(0, 0.12, write) * (1 - lin(0.85, 1, write)), { grain: 0.2 }); }
  }
  cam.face(ctx, [[-9, 0.06, z + 0.02], [4.52, 0.06, z + 0.02], [4.52, -0.02, z + 0.1], [-9, -0.02, z + 0.1]], '#8e2440', cam.sh([-5, 0, z], [3, 0, z], '#ff8f8a', 0.6)); // the strip of felt
}
/** The wooden cheek at the right end and the rail in front of the keys */
function cheek(ctx, cam) {
  const [x0, x1, z0, z1, top] = [4.52, 5.05, -1.6, 0.42, 0.42];
  cam.face(ctx, [[x0, top, z0], [x1, top, z0], [x1, top, z1], [x0, top, z1]], WOOD[0], cam.sh([x0 - 1, top, 0], [x1, top, 0], WOOD[1], 0.6));
  cam.face(ctx, [[x0, top, z0], [x0, top, z1], [x0, -0.7, z1], [x0, -0.7, z0]], mixHex(WOOD[0], WOOD[2], 0.3), cam.sh([x0, top, z1], [x0, -0.4, z0], WOOD[1], 0.6));
  cam.face(ctx, [[x0, top, z1], [x1, top, z1], [x1, -0.7, z1], [x0, -0.7, z1]], mixHex(WOOD[0], WOOD[2], 0.55));
}
function keys(ctx, cam, deep) {
  cam.face(ctx, [[-9, -0.34, -1.6], [4.52, -0.34, -1.6], [4.52, -0.34, 0.2], [-9, -0.34, 0.2]], '#160a18');
  cam.face(ctx, [[-9, -0.2, 0.1], [4.52, -0.2, 0.1], [4.52, -0.2, 0.42], [-9, -0.2, 0.42]], WOOD[0], cam.sh([-5, -0.2, 0.2], [2, -0.2, 0.2], WOOD[1], 0.8));
  cam.face(ctx, [[-9, -0.2, 0.42], [4.52, -0.2, 0.42], [4.52, -0.75, 0.42], [-9, -0.75, 0.42]], mixHex(WOOD[0], WOOD[2], 0.5), cam.sh([-5, -0.2, 0.4], [1, -0.6, 0.4], WOOD[1], 0.45));
  cheek(ctx, cam);
  const whites = Array.from({ length: WHITES }, () => [0, 0]);
  keyOf.forEach((key, n) => { if (!key.black) whites[key.white] = deep[n]; });
  const [back, front] = [-LONG - 0.08, 0];
  const at = (d, z) => (-0.17 * d * (z - back)) / LONG;
  for (let i = WHITES - 1; i >= 0; i--) { // from the far right to us
    const [d, byLine] = whites[i];
    const [x0, x1] = [whiteX(i) + 0.006, whiteX(i + 1) - 0.006];
    const far = clamp((i - 8) / 34);
    const ivory = mixHex(mixHex('#f3e9d6', '#b7a3ae', far), LINE.base, Math.round(byLine * 8) / 14);
    if (i > 0 && whites[i - 1][0] > 0.02) cam.face(ctx, [[x0, at(d, back), back], [x0, at(d, front), front], [x0, -0.34, front], [x0, -0.34, back]], '#8d7684');
    cam.face(ctx, [[x0, at(d, front), front], [x1, at(d, front), front], [x1, -0.34, front], [x0, -0.34, front]], mixHex(ivory, '#5a4058', 0.45), cam.sh([x0, -0.4, 0], [x0, -0.05, 0], '#3a2038', 0.8));
    cam.face(ctx, [[x0, at(d, back), back], [x1, at(d, back), back], [x1, at(d, front), front], [x0, at(d, front), front]], ivory, cam.sh([x0 - 0.05, 0, -0.5], [x1, 0, -0.5], '#fff8ea', 0.6 * (1 - far)), cam.sh([x0, 0, back - 0.1], [x0, 0, back + 0.55], '#5d4460', 0.7));
    cam.face(ctx, [[x0, at(d, front), front], [x1, at(d, front), front], [x1, at(d, front - 0.05), front - 0.05], [x0, at(d, front - 0.05), front - 0.05]], mixHex('#fffaf0', '#c4b0b8', far));
  }
  for (let n = NOTES - 1; n >= 0; n--) {
    const key = keyOf[n];
    if (!key.black) continue;
    const [d, byLine] = deep[n];
    const [x0, x1, z0, z1] = [key.x - 0.065, key.x + 0.065, back, -0.52];
    const top = (z) => 0.13 - (0.11 * d * (z - back)) / LONG;
    const far = clamp((key.x + 2) / 7);
    cam.face(ctx, [[x1, 0.004, z0], [x1 + 0.2, 0.004, z0 + 0.1], [x1 + 0.2, 0.004, z1 + 0.04], [x1, 0.004, z1]], rgba('#3a2450', 0.5 - 0.2 * far)); // its shadow falls to the right
    cam.face(ctx, [[x0 - 0.012, -0.01, z0], [x0 - 0.012, -0.01, z1 + 0.03], [x0, top(z1), z1], [x0, top(z0), z0]], '#3b3046', cam.sh([x0, 0.13, -1], [x0, -0.02, -1], '#e0a27e', 0.55 * (1 - 0.6 * far)));
    cam.face(ctx, [[x0 - 0.012, -0.02, z1 + 0.05], [x1 + 0.012, -0.02, z1 + 0.05], [x1, top(z1), z1], [x0, top(z1), z1]], '#2a2136', cam.sh([x0, 0.14, z1], [x0, 0, z1], '#8d6f86', 0.5));
    cam.face(ctx, [[x0, top(z0), z0], [x1, top(z0), z0], [x1, top(z1), z1], [x0, top(z1), z1]], mixHex('#191325', LINE.deep, Math.round(byLine * 8) / 10), cam.sh([x0 - 0.02, 0, z1], [x1, 0, z1 - 0.7], '#c9b6d8', 0.55 * (1 - 0.7 * far)));
  }
}
/** Where one of his hands is: the middle of the notes it has just played and will play next */
function reach(t, m, which) {
  let [sum, weight] = [0, 0];
  piece(m).forEach(({ n, from, who, hand: side }) => {
    if (who || side !== which) return;
    const near = Math.exp(-(((t - from - 0.05) / 0.3) ** 2));
    sum += keyOf[n].x * near;
    weight += near;
  });
  return weight > 0.01 ? sum / weight : keyOf[which ? 25 : 14].x;
}
/** His left hand plays with curled fingers: the one over the key goes down, the others lift a little */
function leftPose(deep) {
  const down = { little: 0, ring: 0, middle: 0, index: 0 };
  for (let n = 9; n < 19; n++) {
    const [d, byLine] = deep[n];
    const finger = n < 11 ? 'little' : n < 13 ? 'ring' : n < 16 ? 'middle' : 'index';
    if (byLine <= 0.5) down[finger] = Math.max(down[finger], d);
  }
  const most = Math.max(...Object.values(down));
  const curled = { ...POSE.hover, index: [4, 23, 36, 20] };
  const bent = Object.entries(down).map(([finger, d]) => { const [side, knuckle, ...joints] = curled[finger]; return [finger, [side, knuckle + 24 * d - 6 * (most - d), ...joints]]; });
  return { ...curled, ...Object.fromEntries(bent) };
}
function hands(ctx, cam, t, m, deep) {
  const { look } = WHO.alpoge;
  const off = s2(lin(m.out - 0.12, m.out + 0.45, t));
  const jolt = Math.exp(-5 * Math.max(0, t - m.out - 0.4)) * s2(lin(m.out + 0.3, m.out + 0.46, t));
  for (const which of [1, 0]) {
    const [low, high] = which ? [21, 30] : [9, 19];
    const push = Math.max(...deep.slice(low, high).map(([d, byLine]) => (byLine > 0.5 ? 0 : d))) * (1 - off);
    const x = reach(Math.min(t, m.out - 0.1), m, which) + off * (which ? 0.12 : -0.35);
    const place = [x, mix(0.62 - 0.1 * push, 1.2 + 0.05 * Math.sin(t * 6 + which), off) + 0.15 * jolt, mix(0.62, 1.6, off)];
    const [px, py, k] = cam.put(place);
    const [tx, ty] = cam.put([place[0], place[1], place[2] - 1]);
    const arm = cam.put([place[0] + (which ? -0.1 : -0.35), place[1] + 0.1, place[2] + 2.1]);
    if (off < 1) { // its shadow on the keys, to the right
      const [sx, sy, sk] = cam.put([x + 0.45 + 0.5 * off, 0.02, -0.1]);
      halo(ctx, sx, sy, 1.05 * sk, '#2a1638', 0.75 * (1 - off), { flat: 0.5, grain: 0.4, op: 'source-over', rot: -0.35 });
    }
    hand(ctx, px, py, 1.95 * k, {
      look, side: which ? 'right' : 'left', yaw: which ? 188 : mix(196, 172, off), pitch: mix(which ? -34 : -42, 6, off), roll: (Math.atan2(tx - px, py - ty) * 180) / Math.PI + (which ? -6 : 8) + 5 * jolt,
      pose: mixPose(which ? mixPose(POSE.hover, POSE.press, 0.75 * push) : leftPose(deep), POSE.spread, 0.8 * off), elbow: [arm[0] - 60, arm[1] + 260], t, l: 1, r: 0.12, top: 0.35, shade: 0.75,
    });
  }
}
/** The line as a player: it hovers over its half and dips down on every key it presses */
function player(ctx, cam, t, m, deep) {
  const left = mix(keyOf[32].x, keyOf[0].x - 0.6, s2(lin(m.out - 1.0, m.out + 0.25, t)));
  const [z, over] = [-0.3, 0.46];
  const downs = keyOf.map((key, n) => ({ ...key, d: deep[n][1] })).filter(({ d }) => d > 0.02);
  const points = Array.from({ length: 170 }, (_, i) => {
    const x = mix(left, 4.75, i / 169);
    let y = over + 0.05 * Math.sin(x * 5 - t * 4) + 0.7 * Math.max(0, 1 - (x - left) / 0.35) ** 2;
    let deepest = 0;
    let to = z;
    for (const { x: at, d, black } of downs) { const near = d * Math.exp(-(((x - at) / 0.075) ** 2)); if (near > deepest) { deepest = near; to = black ? -0.68 : z; } }
    y = mix(y, -0.05, deepest);
    return cam.put([x, y, mix(z, to, deepest)]).slice(0, 2);
  });
  for (const { x, d, black } of downs) { const [px, py, k] = cam.put([x, 0.02, black ? -0.7 : z]); halo(ctx, px, py, 0.42 * k, LINE.base, 0.75 * d, { flat: 0.6, grain: 0.3 }); }
  line(ctx, points, { t, w: 5 });
}
/** Rows 4.15 and 4.16 */
export function piano(ctx, t, s) {
  const m = when(s);
  const cam = viewAt(t, m);
  const deep = pressed(t, m);
  body(ctx, cam, t, m);
  keys(ctx, cam, deep);
  player(ctx, cam, t, m, deep);
  hands(ctx, cam, t, m, deep);
  // his shoulder, close to us, and dust in the light
  const back = 26 * s2(lin(m.out - 0.1, m.out + 0.4, t));
  form(ctx, (c) => blob(c, [[-160, 1240], [-140, 900 - back], [10, 846 - back], [150, 890 - back], [262, 1010 - back], [330, 1240]]), WHO.alpoge.look.coat[0], sh(-140, 760, 60, 980, WHO.alpoge.look.coat[1], 0.8), sh(360, 1200, 120, 1000, WHO.alpoge.look.coat[2], 0.85));
  const dust = memo('4a piano dust', () => { const r = prng(4); return Array.from({ length: 34 }, () => [r(), r(), r()]); });
  for (const [a, b, c] of dust) form(ctx, circlePts(mix(60, 1500, a) + 26 * Math.sin(t * 0.5 + b * 9), mix(40, 800, b) - ((t * 9 * (0.4 + c)) % 60), 1.4 + 2 * c, 8), rgba('#ffe3b8', 0.4 * (0.5 + 0.5 * Math.sin(t * 1.3 + c * 9))));
}
/** From 4.14: the stones along the edge of the puddle, one light, one dark, stand up in a row and grow into the keys */
const LANES = 22;
export const intoKeys = way(0.45, 1.06, (ctx, u, { before, after, t, s, next }) => {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const cam = viewAt(t, when(next));
  const [p, q] = [cam.put([0.3, 0, -1.5]), cam.put([0.3, 0, 0])];
  const long = Math.hypot(q[0] - p[0], q[1] - p[1]);
  const e2 = [(q[0] - p[0]) / long, (q[1] - p[1]) / long]; // along a key
  const e1 = [-e2[1], e2[0]].map((v) => v * (e2[1] > 0 ? -1 : 1));
  const right = e1[0] > 0 ? e1 : e1.map((v) => -v);
  const span = 2400 / LANES;
  const stones = kerb(t, s, LANES);
  const near = 1 + 0.25 * s2(u);
  ctx.save();
  ctx.translate(960, 760);
  ctx.scale(near, near);
  ctx.translate(-960, -760);
  before(ctx);
  ctx.restore();
  const shapes = stones.map(([x, y, w, h], i) => {
    const v = s2(clamp((u - 0.16 * Math.abs(i / (LANES - 1) - 0.5) * 2) / 0.84));
    const stand = s2(lin(0, 0.55, v));
    const wide = s2(lin(0.25, 1, v));
    const [sx, sy] = [960 + (x - 960) * near, 760 + (y - 760) * near];
    const goal = [W / 2 + right[0] * (i - (LANES - 1) / 2) * span, H / 2 + right[1] * (i - (LANES - 1) / 2) * span];
    const mid = [mix(sx, goal[0], wide), mix(sy, goal[1], wide)];
    const [ax, ay] = [mix(w, right[0] * (span / 2 + 4), wide), mix(0, right[1] * (span / 2 + 4), wide)];
    const reach = mix(h, 190, stand) + 1500 * wide ** 1.7;
    const [bx, by] = [e2[0] * reach * stand, mix(reach, e2[1] * reach, stand)];
    return { v, i, outline: [[mid[0] - ax - bx, mid[1] - ay - by], [mid[0] + ax - bx, mid[1] + ay - by], [mid[0] + ax + bx, mid[1] + ay + by], [mid[0] - ax + bx, mid[1] - ay + by]] };
  });
  const path = ({ outline }) => outline.forEach(([x, y], j) => (j ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.save();
  ctx.beginPath();
  for (const shape of shapes) { path(shape); ctx.closePath(); }
  ctx.clip();
  if (u >= 0.12) after(ctx); // until then the stones only light up
  ctx.restore();
  for (const shape of shapes) {
    const a = 1 - s2(lin(0.34, 0.66, shape.v));
    if (a <= 0) continue;
    const [p0, p1] = [shape.outline[0], shape.outline[1]];
    const light = shape.i % 5 === 1 || shape.i % 5 === 3 ? ['#1b1628', '#7b86a0'] : ['#e9e0d0', '#fffaf0'];
    const u2 = Math.round(s2(lin(0, 0.3, shape.v)) * 12) / 12;
    ctx.save();
    ctx.globalAlpha *= a * lin(0, 0.12, u);
    form(ctx, shape.outline, mixHex(shape.i % 2 ? '#28586a' : '#12303d', light[0], u2), sh(...p0, ...p1, mixHex('#5c97a3', light[1], u2), 0.6));
    ctx.restore();
  }
  return null;
});
