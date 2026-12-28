// Row 1.13: two heads in section, nose to nose. On the left yours at breakfast, on the right the sperm whale. In both a golden wave runs through a chamber that narrows and widens, in the same rhythm.
import {
  art, blob, clamp, form, H, halo, lin, limb, mix, osc, plate, prng, q4, resample, rgba, s2, scaled, sh, trace, type, W, widthOf, xo,
} from '../../../../bausatz/index.mjs';
import { GOLD, WHO } from './look.mjs';
import { airBubble, rays, specks, water } from './s1a_deep.mjs';
import { album, halfOnTable } from './s1a_photo.mjs';
import { box, still } from './s1a_parts.mjs';
import { whale } from './whale.mjs';

/** The wall of water between the kitchen and the sea */
const wallOfWater = (t) => Array.from({ length: 41 }, (_, i) => { const y = -60 + i * 30; return [1012 + 13 * Math.sin(i * 0.42 + t * 1.5) + 7 * Math.sin(i * 1.13 - t * 2.3) - 40 * lin(700, 1080, y), y]; });

const kitchen = () => art('1a kitchen', 1140, H + 120, (c) => {
  c.drawImage(plate(1140, H + 120, (x, y) => clamp(0.98 - Math.hypot((x - 120) * 0.8, y - 300) / 1150), [[0, '#c06b5c'], [0.35, '#eba07a'], [0.7, '#ffcd98'], [1, '#fff0c8']], { grain: 0.28, seed: 21 }), 0, 0);
  // the window with the morning sun, far left behind you
  form(c, box(40, 96, 300, 420), '#fff0c8', sh(400, 560, 160, 240, '#f7b77c', 0.7));
  for (const bar of [box(28, 84, 324, 16), box(28, 84, 14, 446), box(338, 84, 14, 446), box(184, 96, 11, 420), box(40, 292, 300, 11)]) form(c, bar, '#a75a4c', sh(20, 60, 400, 400, '#ffd9a4', 0.6));
  form(c, box(10, 516, 366, 24), '#b9674f', sh(0, 500, 0, 530, '#ffe0ae', 0.8));
  // shelf with jars
  c.translate(0, 156);
  form(c, box(640, 300, 460, 16), '#8d4b46', sh(600, 280, 900, 320, '#ffcf9c', 0.7));
  for (const [x, w, h, colour] of [[664, 62, 84, '#6f7a4e'], [742, 48, 60, '#a94f5a'], [806, 70, 104, '#4c6470'], [892, 54, 70, '#d9b07c'], [962, 60, 92, '#7a4a62']]) { form(c, (q) => q.roundRect(x, 300 - h, w, h, 9), colour, sh(x - 20, 0, x + w * 0.6, 0, '#ffe2b4', 0.65)); form(c, [[x + w, 300 - h * 0.7], [x + w + 40, 300 - h * 0.5], [x + w + 40, 300], [x + w, 300]], 'rgba(122,60,66,0.35)'); }
  c.translate(0, -156);
  // table
  form(c, box(0, 1010, 1140, 200), '#8d4a3e', sh(0, 990, 300, 1060, '#ffc890', 0.8));
}, 1);

/** The chamber: middle line and half width along it. pulse −1..1 makes it narrow or wide, `where` 0..1 is the place that is squeezed */
const pulse = (t) => 0.5 + 0.5 * Math.sin(t * 5.2);
const chamber = (path, wide, t) => { const squeeze = pulse(t); return limb(path, wide.map((w, i) => w * mix(1, i % 2 ? 0.42 + 0.75 * squeeze : 1.25 - 0.62 * squeeze, 0.9)), 70); };
function sound(ctx, path, outline, t, w, count, high) {
  ctx.save();
  ctx.beginPath();
  trace(ctx, outline);
  ctx.clip();
  const pts = resample([...path, ...path.toReversed()], 401).slice(0, 200);
  const squeeze = pulse(t);
  const wave = pts.map(([x, y], i) => {
    const [ax, ay] = pts[Math.min(199, i + 1)];
    const [bx, by] = pts[Math.max(0, i - 1)];
    const l = Math.hypot(ax - bx, ay - by) || 1;
    const u = i / 199;
    const swing = high * (0.45 + 0.55 * (0.5 + 0.5 * Math.sin(u * 9.4 + squeeze * 3))) * Math.sin(u * count * 6.2832 + t * 13) * Math.sin(Math.PI * clamp(u * 1.04)) ** 0.4;
    return [x - ((ay - by) / l) * swing, y + ((ax - bx) / l) * swing];
  });
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  for (const [width, colour] of [[w * 6, rgba(GOLD.base, 0.16)], [w * 3.2, rgba(GOLD.base, 0.3)], [w * 1.5, GOLD.base], [w * 0.6, GOLD.core]]) {
    ctx.lineWidth = width;
    ctx.strokeStyle = colour;
    ctx.beginPath();
    trace(ctx, wave, false);
    ctx.stroke();
  }
  ctx.restore();
}

const FACE = [[-60, -286], [40, -278], [112, -226], [138, -160], [140, -118], [160, -76], [204, -22, 1], [198, 6], [158, 18], [160, 34], [176, 52], [160, 70, 1], [172, 92], [156, 118], [152, 152], [124, 200], [60, 218], [18, 262], [30, 400], [-190, 420], [-206, 200], [-226, -40], [-180, -220]];
const THROAT = [[186, 71], [120, 62], [40, 48], [-34, 74], [-66, 150], [-62, 250], [-58, 400]];
/** You, cut open: hood, skin, chamber. Origin in the middle of the head */
function yours(ctx, t, open) {
  const { skin, coat } = WHO.you.look;
  scaled(ctx, 420, 590, 1.02, (c) => {
    const nod = 3 * Math.sin(t * 5.2);
    c.translate(0, nod);
    // shoulders, then the head, then the hood over the back of it
    form(c, (q) => blob(q, FACE, { k: 0.52 }), skin[0], sh(-40, -320, 60, -120, skin[1], 0.5), sh(60, 300, 80, 120, skin[2], 0.75), sh(-60, 0, 70, 0, skin[2], 0.8));
    form(c, (q) => blob(q, [[-360, 640], [-354, 400], [-250, 290], [-60, 330], [90, 320], [230, 410], [300, 640]]), coat[0], sh(-440, 200, -180, 420, coat[1], 0.8), sh(300, 660, 60, 380, coat[2], 0.75));
    form(c, (q) => blob(q, [[116, -232], [142, -176], [120, -166], [92, -192], [62, -196]]), WHO.you.look.hair);
    const rim = [[112, -262], [64, -214], [26, -120], [16, 20], [32, 150], [72, 250], [96, 322]];
    form(c, (q) => blob(q, [[-20, -356], [84, -332], ...rim, [-20, 386], [-200, 360], [-286, 220], [-312, 20], [-268, -200], [-160, -322]]), coat[0], sh(-380, -260, -110, -40, coat[1], 0.85), sh(60, 420, -80, 200, coat[2], 0.8));
    form(c, limb(rim, [10, 15, 17, 17, 17, 15, 10], 60), coat[1], sh(80, 0, 10, 0, coat[0], 0.8), sh(60, 380, 20, 160, coat[2], 0.7)); // the seam along its edge
    for (const wave of [[[-150, -270], [-210, -120], [-214, 40]], [[-110, 330], [-180, 260], [-226, 150]]]) form(c, limb(wave, [2, 5, 2], 24), rgba(coat[2], 0.7));
    // the cut: flesh, then the chamber
    const wide = [12 + 15 * open, 22, 27, 26, 21, 19, 18];
    form(c, chamber(THROAT, wide.map((w) => w + 13), t), '#c65f56', sh(-120, 0, 120, 80, '#ffb494', 0.6));
    const inner = chamber(THROAT, wide, t);
    form(c, inner, '#3a1230', sh(200, 60, 0, 60, '#7a2f46', 0.6));
    sound(c, THROAT.toReversed(), inner, t, 6, 7, 17);
  });
}
const ORGAN = [[1158, 398], [1300, 372], [1440, 392], [1590, 372], [1740, 384], [1900, 372], [2040, 380]];
function theirs(ctx, t) {
  whale(ctx, 1112 + 1240, 482 + 4 * Math.sin(t * 5.2), 2480, { t, swim: 0, tone: 'sea', sun: [-0.35, -1], lit: 1 });
  const wide = [26, 74, 60, 82, 62, 80, 60];
  form(ctx, chamber(ORGAN, wide.map((w) => w + 20), t), '#35509a', sh(0, 260, 0, 420, '#9cc6f2', 0.7));
  const inner = chamber(ORGAN, wide, t);
  form(ctx, inner, '#0a1240', sh(0, 500, 0, 380, '#2b3f96', 0.6));
  halo(ctx, 1560, 384, 420, GOLD.base, 0.22, { flat: 0.4 });
  sound(ctx, ORGAN.toReversed(), inner, t, 9, 8, 50);
}
const MUG = [806, 862];
/** Steam as soft bands that rise and come apart. Also the start of the bubbles of the next picture */
function steam(ctx, t, a = 1) {
  for (let i = 0; i < 4; i++) {
    const pts = Array.from({ length: 14 }, (_, k) => { const u = k / 13; return [MUG[0] - 44 + i * 30 + (12 + 34 * u) * Math.sin(u * 5 - t * 2.1 + i * 1.7), MUG[1] - 84 - u * 236 - i * 8]; });
    form(ctx, limb(pts, Array.from({ length: 14 }, (_, k) => 1 + 12 * Math.sin(Math.PI * (k / 13)) ** 1.3), 50), rgba('#fff3dc', 0.34 * a));
  }
}
function mug(ctx) {
  const [x, y] = MUG;
  form(ctx, [[x - 60, y + 104], [x + 80, y + 104], [x + 250, y + 170], [x + 60, y + 190]], 'rgba(74,28,40,0.45)');
  form(ctx, limb([[x + 62, y - 36], [x + 122, y - 30], [x + 120, y + 42], [x + 58, y + 50]], [13, 14, 13, 12], 50), '#3f7f86', sh(x + 40, y - 60, x + 110, y + 10, '#c9f0e2', 0.6));
  form(ctx, (c) => blob(c, [[x - 78, y - 80, 1], [x + 78, y - 80, 1], [x + 70, y + 88], [x + 44, y + 110], [x - 44, y + 110], [x - 70, y + 88]], { k: 0.3 }), '#4d949a', sh(x - 110, y, x + 10, y, '#eafbe8', 0.75), sh(x + 100, y + 60, x + 10, y, '#1d4a5c', 0.6));
  form(ctx, (c) => c.ellipse(x, y - 80, 78, 17, 0, 0, 6.29), '#d9f2e6');
  form(ctx, (c) => c.ellipse(x, y - 78, 66, 12, 0, 0, 6.29), '#5b2c22', sh(x - 70, y, x, y, '#c98a5a', 0.6));
}
/** when = { start, good, morning } */
export function twoHeads(ctx, t, when, { cup = true } = {}) {
  const edge = wallOfWater(t);
  ctx.drawImage(kitchen(), -60 + osc(t, 4), -60);
  // sun from the window falls through the room
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  form(ctx, [[40, 60], [320, 60], [980, 860], [420, 1100]], null, sh(160, 160, 760, 900, '#ffcf8c', 0.5, 1.1));
  ctx.restore();
  ctx.save();
  ctx.beginPath();
  trace(ctx, [...edge, [W + 60, H + 60], [W + 60, -60]]);
  ctx.clip();
  water(ctx, 620);
  halo(ctx, 1500, -80, 900, '#7fe0ee', 0.5, { grain: 0 });
  rays(ctx, t, 1, { low: 1000, lean: -120, count: 13, seed: 14 });
  theirs(ctx, t);
  specks(ctx, t, 0.6);
  ctx.restore();
  form(ctx, limb(edge, [4, 7, 4], 60), rgba('#eafcf6', 0.9));
  form(ctx, [...edge, ...edge.toReversed().map(([x, y]) => [x + 30, y])], null, sh(1000, 0, 1050, 0, '#c9f4ee', 0.5));
  const say = s2(lin(when.good - 0.1, when.good + 0.05, t));
  yours(ctx, t, say * (0.6 + 0.4 * Math.sin(t * 14)));
  if (cup) { mug(ctx); steam(ctx, t); }
  // it comes out of your mouth, letter by letter, as wide as the chamber lets it
  const text = 'GOOD MOOORNING';
  const style = { size: 124 };
  let x = 112;
  const scale = 836 / widthOf(ctx, text, style);
  Array.from(text).forEach((letter, i) => {
    const w = widthOf(ctx, letter, style) * scale;
    const born = i < 4 ? when.good - 0.04 + i * 0.03 : when.morning - 0.06 + (i - 5) * 0.045;
    const u = s2(xo(lin(born, born + 0.62, t)));
    if (u > 0 && letter !== ' ') {
      const tall = 1 + 0.16 * Math.sin(t * 5.2 - i * 0.8) * (letter === 'O' ? 1.4 : 0.6);
      // out of the mouth to the front, up past the nose, and back over the hood: never across the face
      const curve = (a, b, c, d) => (1 - u) ** 3 * a + 3 * (1 - u) ** 2 * u * b + 3 * (1 - u) * u * u * c + u ** 3 * d;
      const [px, py] = [curve(655, 860, Math.max(x + w / 2, 660), x + w / 2), curve(664, 560, 120, 178 + 8 * Math.sin(t * 5.2 - i * 0.6))];
      ctx.save();
      ctx.translate(px, py);
      ctx.scale(scale * mix(0.1, 1, u) * (letter === 'O' ? 1.06 : 1), scale * mix(0.1, 1, u) * tall);
      type(ctx, letter, 3, 4, { ...style, align: 'center', color: '#fff6dc', a: 0.9 });
      type(ctx, letter, 0, 0, { ...style, align: 'center', color: '#54193a' });
      ctx.restore();
    }
    x += w;
  });
}

/** 1.12 ⇒ 1.13: the two halves of the photograph grow into two rooms, the torn edges are the last thing between you and it */
export function halvesToHeads(ctx, u, { before, after, t }, when) {
  if (u <= 0) { before(ctx); return; }
  if (u >= 1) { after(ctx); return; }
  album(ctx, t);
  const v = q4(u);
  const next = still(1, after);
  const last = still(0, before);
  const edge = wallOfWater(t);
  for (const side of [1, -1]) {
    const world = side < 0
      ? [[300, -60], ...edge, [-60, H + 60], [-60, -60]]
      : [[1500, -60], [W + 60, -60], [W + 60, H + 60], ...edge.toReversed()];
    const outline = resample(halfOnTable(side, t, when), 200).map(([x, y], i) => { const [gx, gy] = goal(world)[i]; return [mix(x, gx, v), mix(y, gy, v)]; });
    ctx.save();
    form(ctx, outline.map(([x, y]) => [x + 20 * (1 - v), y + 28 * (1 - v)]), rgba('#04110e', 0.4 * (1 - v)));
    ctx.beginPath();
    trace(ctx, outline);
    ctx.clip();
    ctx.drawImage(last, 0, 0);
    // from the tear outwards the old paper runs over into the room, behind one bright edge
    const xs = outline.map(([x]) => x);
    const [inner, outer] = side < 0 ? [Math.max(...xs) + 50, Math.min(...xs) - 60] : [Math.min(...xs) - 50, Math.max(...xs) + 60];
    const sweep = s2(lin(0.03, 0.6, u) ** 2); // it starts slowly, so that 90 MILLION YEARS AGO can be read to the end
    const front = Array.from({ length: 41 }, (_, i) => { const y = -60 + i * 30; return [mix(inner, outer, sweep) + 26 * Math.sin(y * 0.011 + t * 5) + 12 * Math.sin(y * 0.029 - t * 7), y]; });
    if (sweep > 0) {
      ctx.save();
      ctx.beginPath();
      trace(ctx, [...front, [inner - side * 400, H + 60], [inner - side * 400, -60]]);
      ctx.clip();
      const grown = mix(0.97, 1, v);
      ctx.translate(mix(side < 0 ? 872 : 1028, 1012, v), 520); // the wall of water lies along the tear, a little beyond it
      ctx.scale(grown, grown);
      ctx.drawImage(next, -mix(side < 0 ? 940 : 1090, 1012, v), -520);
      ctx.restore();
      if (sweep < 1) form(ctx, limb(front, [6, 13, 6], 60), side < 0 ? '#fff0c8' : '#eafcf6');
    }
    ctx.restore();
    const [top, low] = [Math.min(...outline.map(([, y]) => y)) + 40, Math.max(...outline.map(([, y]) => y)) - 40];
    form(ctx, limb(outline.filter(([x, y], i) => i % 2 === 0 && y > top && y < low && (side < 0 ? x > 700 : x < 1240)), [3, 5, 3], 70), rgba('#fbf3df', 0.9 * (1 - lin(0.8, 1, u))));
  }
}
const goal = (points) => resample(points, 200);
/** 1.13 ⇒ 1.14: the water takes the kitchen, and the steam of your mug has always been bubbles. They rise into the picture from below the surface */
export function steamToBubbles(ctx, u, { before, after, t }) {
  if (u <= 0) { before(ctx); return; }
  if (u >= 1) { after(ctx); return; }
  before(ctx);
  const v = q4(lin(0, 0.92, u));
  const shift = 1240 * v;
  const edge = wallOfWater(t).map(([x, y], i) => [x - shift + 60 * Math.sin(Math.PI * v) * Math.sin(i * 0.3 + 1), y]);
  const far = wallOfWater(t).map(([x, y], i) => [x + 980 * v + 50 * Math.sin(Math.PI * v) * Math.sin(i * 0.35), y]);
  ctx.save();
  ctx.beginPath();
  trace(ctx, [...edge, ...far.toReversed()]);
  ctx.clip();
  after(ctx);
  ctx.restore();
  form(ctx, limb(edge, [4, 10, 4], 60), rgba('#eafcf6', 0.9));
  if (v < 0.98) form(ctx, limb(far, [3, 7, 3], 60), rgba('#eafcf6', 0.6));
  const random = prng(77);
  for (let i = 0; i < 26; i++) {
    const [a, b, late, r, wave] = Array.from({ length: 5 }, random);
    const w = lin(0.25 * late, 0.5 + 0.5 * late, u);
    if (w <= 0 || w >= 1) continue;
    const [sx, sy] = [MUG[0] - 60 + 130 * a, MUG[1] - 90 - 230 * b];
    airBubble(ctx, mix(sx, mix(500, 1380, a), s2(w)) + 26 * Math.sin(w * 7 + wave * 6), sy - 760 * w ** 1.4, mix(5, 34, r) * Math.sin(Math.PI * clamp(w * 0.9 + 0.08)) ** 0.5, { rim: '#fffbe8', a: 0.95 });
  }
}
