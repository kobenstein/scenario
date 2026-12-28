// Row 4.29: where the spot lives. Somebody stands in front of us as a calm dark outline, and the light is inside: ribs, the stomach, and behind it, slim as a willow leaf, the pancreas.
import {
  art, blob, form, H, halo, lin, limb, memo, mix, mixHex, orb, osc, plate, q4, rgba, s2, sh, spline, W, words,
} from '../../../../bausatz/index.mjs';
import { closer, roof } from './hook_parts.mjs';
import { cards, lastCard } from './s4b_cards.mjs';
import { fineLine, gloom, hair, ROUND, scanAt, sheet, through, way } from './s4b_parts.mjs';
import { SCAN } from './look.mjs';
import { spotPts } from './scan.mjs';

const when = (s) => {
  const w = (phrase) => s.T.G(phrase, 0, s.r('4.29') - 0.05);
  return { a: s.r('4.29'), of: w('cancer of'), name: w('the pancreas') + 0.1, e: s.r('4.30') };
};

// ── the place: a heavy curtain, and the light of the ribs falls on it as stripes ──
const BX = 1236;
const curtain = () => memo('4b curtain', () => plate(W + 200, H + 200, (x, y) => {
  const fold = 0.5 + 0.5 * Math.sin(x / 30 + 1.8 * Math.sin(x / 170) + 0.14 * Math.sin(y / 260));
  const near = Math.exp(-((Math.hypot(x - 100 - BX, (y - 100 - 640) * 0.95) / 860) ** 2));
  return 0.07 + near * (0.24 + 0.62 * fold ** 1.5);
}, [[0, '#150b22'], [0.3, '#472450'], [0.62, '#8d4f70'], [1, '#f0b5a2']], { grain: 0.3, seed: 291 }));
/** The shadows of the ribs, thrown on the curtain left and right */
const stripes = () => art('4b rib shadows', W, H, (c) => {
  for (const side of [-1, 1]) {
    for (let i = 0; i < 6; i++) {
      const y = 372 + i * 84;
      const [from, to] = [BX + side * 250, BX + side * (900 + 40 * i)];
      form(c, limb(spline([[from, y], [mix(from, to, 0.5), y - 70 + 9 * i], [to, y - 210 + 26 * i]], 20), [13, 24, 40]), rgba('#1b0d28', 0.5));
    }
  }
}, 0.5);

/** The outline of the person: head with ears, neck, shoulders, arms hanging a little away from the body */
const OUTLINE = [
  [0, 72], [58, 86], [85, 142], [86, 184], [93, 196], [90, 226], [78, 232], [62, 274], [47, 294, 1], [50, 334], [66, 364], [150, 392], [232, 424], [272, 500], [290, 640], [306, 800], [312, 960], [318, 1180],
  [232, 1180, 1], [226, 960], [212, 800], [196, 640, 1], [186, 700], [170, 790], [178, 900], [206, 1020], [214, 1180, 1],
];
const BETWEEN = [[196, 632], [226, 800], [240, 960], [246, 1180], [200, 1180], [190, 1020], [164, 900], [156, 790], [172, 700]];
const outline = (c) => blob(c, [...OUTLINE, ...OUTLINE.slice(1).reverse().map(([x, y, hard]) => [-x, y, hard])].map(([x, y, hard]) => [BX + x, y, hard]), { k: 0.5 });

const RIBS = memo('4b ribs', () => [0, 1, 2, 3, 4, 5, 6, 7].flatMap((i) => [-1, 1].map((side) => {
  const y = 420 + i * 34;
  const wide = [82, 112, 132, 144, 150, 150, 144, 130][i];
  return { i, y, side, line: spline([[side * 16, y - 2], [side * wide * 0.62, y - 16], [side * wide, y + 18], [side * wide * 0.86, y + 58], [side * (34 + i * 11), y + 78 + i * 5]], 34) };
})));
const ribs = (c, glow) => {
  for (let i = 0; i < 9; i++) form(c, (q) => q.roundRect(-20, 402 + i * 46, 40, 36, 9), mixHex('#1d2446', SCAN[3], glow), sh(-20, 400 + i * 46, 10, 430 + i * 46, SCAN[4], 0.5 * glow));
  for (const { i, y, side, line } of RIBS) form(c, limb(line, [7.5, 8.5, 7.5, 5]), mixHex('#1d2446', i > 5 ? SCAN[3] : SCAN[4], glow), sh(side * 150, y - 40, side * 60, y + 60, SCAN[6], 0.5 * glow), sh(0, y - 30, side * 60, y, '#141a3a', 0.55));
  form(c, (q) => blob(q, [[-22, 404], [22, 404], [15, 440], [17, 520], [0, 572], [-17, 520], [-15, 440]]), mixHex('#1d2446', SCAN[4], glow), sh(-20, 400, 10, 520, SCAN[6], 0.55 * glow));
};
/** A bag that hangs on the right, seen through */
const stomach = (c, u) => {
  const shape = (q) => blob(q, [[14, 640], [50, 622], [104, 640], [124, 706], [106, 790], [48, 836], [-28, 830], [-52, 802], [-20, 780], [30, 756], [30, 690]]);
  form(c, shape, rgba('#76809c', mix(0.6, 0.28, u)), sh(130, 640, 20, 740, '#c9d3ea', mix(0.55, 0.32, u)));
  c.lineWidth = 3;
  c.strokeStyle = rgba('#d5def0', mix(0.6, 0.42, u));
  c.beginPath();
  shape(c);
  c.stroke();
};
/** Slim as the leaf of a willow, lying across behind the stomach: the left tip first, then along the top to the right tip and back below */
const LEAF = [[-150, 806], [-122, 756], [-62, 740], [12, 732], [80, 704], [154, 660], [140, 706], [88, 746], [18, 772], [-54, 788], [-104, 814], [-138, 822]];
/** Where on the edge of a card each of these points comes from: 0 to 1 is its top, 1 to 2 its right side, and so on */
const FROM_CARD = [3.5, 0, 0.33, 0.67, 1, 1.5, 2, 2.33, 2.67, 3, 3.2, 3.35];
const SPOT_AT = [98, 717];
/** The fine line is as large here as round the spot of a scan of this width */
const RING = 1120; // width of a scan whose spot is as large as the ring on the leaf
const leaf = (c, u) => {
  halo(c, 0, 752, 330, '#e8efff', 0.62 * u, { flat: 0.55, grain: 0.2 });
  form(c, (q) => blob(q, LEAF), mixHex(SCAN[3], '#c3cbdb', u), sh(-160, 690, 30, 780, SCAN[6], 0.8 * u), sh(80, 850, 10, 740, '#6a7390', 0.75));
  c.lineWidth = 2.2;
  c.strokeStyle = rgba('#737d99', 0.75);
  c.beginPath();
  c.moveTo(-128, 804);
  c.bezierCurveTo(-50, 754, 56, 752, 142, 674);
  c.stroke();
  orb(...SPOT_AT, 15, '#79839d', 0.85)(c);
};
const spotOn = () => [BX + SPOT_AT[0], SPOT_AT[1]];
/** It breathes: ribs, leaf and line rise and sink together */
const breath = (t) => 3 * Math.sin(t * 1.85);

function person(ctx, t, m, { bare = 0 } = {}) {
  const glow = 0.86 + 0.05 * osc(t, 1, 2, 1.6);
  const u = s2(lin(m.of - 0.2, m.name + 0.2, t));
  for (const side of [-1, 1]) form(ctx, BETWEEN.map(([x, y]) => [BX + side * x, y]), '#2b1437', sh(BX + side * 200, 1180, BX + side * 200, 700, '#5b2f55', 0.5)); // the curtain between arm and body lies in the shadow of both
  form(ctx, outline, '#0f0d26', sh(BX - 330, 0, BX - 235, 0, '#e59a92', 0.75), sh(BX + 330, 0, BX + 235, 0, '#e59a92', 0.75), sh(0, 60, 0, 200, '#5a3560', 0.5));
  ctx.save();
  ctx.beginPath();
  outline(ctx);
  ctx.clip();
  halo(ctx, BX, 640, 420, '#8ea2dd', 0.62 * glow, { flat: 1.15, grain: 0.4 });
  halo(ctx, BX, 740, 250, '#e6edff', 0.45 * glow, { grain: 0.2 });
  halo(ctx, BX, 230, 230, '#5b6cb4', 0.3 * glow, { grain: 0.4 });
  ctx.translate(BX, breath(t));
  ribs(ctx, 0.92 - 0.42 * u);
  if (!bare) leaf(ctx, mix(0.5, 1, u));
  stomach(ctx, u);
  if (!bare && u > 0) { ctx.globalAlpha *= 0.75 * u; leaf(ctx, 1); }
  ctx.restore();
}
/** bare = without the leaf and its line, while the card is still on its way */
const AIM = [200, 740]; // near the word, so that it keeps its distance to the edge
/** The camera comes closer once the leaf has arrived */
const nearer = (t, m) => 1 + 0.09 * lin(m.a + 0.75, m.e + 0.7, t);
export function body(ctx, t, s, options) {
  const z = nearer(t, when(s));
  ctx.save();
  ctx.translate(...AIM);
  ctx.scale(z, z);
  ctx.translate(-AIM[0], -AIM[1]);
  bodyAt(ctx, t, s, options);
  ctx.restore();
}
function bodyAt(ctx, t, s, { bare = 0 } = {}) {
  const m = when(s);
  const push = lin(m.a - 1, m.e + 0.5, t);
  ctx.drawImage(curtain(), -100 - 26 * push, -100);
  ctx.save();
  ctx.globalAlpha *= 0.75 + 0.05 * osc(t, 1, 1, 2);
  ctx.drawImage(stripes(), 0, 0, W, H);
  ctx.restore();
  person(ctx, t, m, { bare });
  if (!bare) {
    ctx.save();
    ctx.translate(0, breath(t));
    fineLine(ctx, ...scanAt(spotOn(), RING), RING, 1, { wide: 4, glow: 0.9 });
    ctx.restore();
  }
  gloom(ctx, BX, 640, { a: 0.5, near: 380, far: 1400, tone: '#3a2350' });
  // the name on the curtain, and a fine thread from it to the leaf
  words(ctx, t, [{ w: 'PANCREAS', t: m.name, e: m.name + 0.5 }], 118, 640, { size: 150, dur: 0.45 });
  const thread = s2(lin(m.name + 0.15, m.name + 0.6, t));
  if (thread > 0) {
    const end = [mix(118, BX - 146, thread), mix(684, 810, thread)];
    form(ctx, limb(spline([[118, 684], [mix(118, 720, thread), mix(684, 726, thread)], end], 24), [1.6, 1.6]), rgba('#f3efe2', 0.75));
  }
}

// ── 4.28 ⇒ 4.29: the camera lifts its eyes from the bench. The card on the left comes along, gets slim, and is the leaf ──
/** Corners of the card from the upper left clockwise, no matter how it was turned before */
function sorted(quad) {
  const mid = [0, 1].map((k) => quad.reduce((sum, p) => sum + p[k], 0) / 4);
  const round = quad.toSorted((a, b) => Math.atan2(a[1] - mid[1], a[0] - mid[0]) - Math.atan2(b[1] - mid[1], b[0] - mid[0]));
  const first = round.reduce((best, p, i) => (p[0] + p[1] < round[best][0] + round[best][1] ? i : best), 0);
  return [...round.slice(first), ...round.slice(0, first)];
}
export const cardToLeaf = way(0.2, 1.1, (ctx, u, { before, after, t, s, next }) => {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const rise = q4(lin(0, 0.92, u)) * H;
  const { i, quad } = lastCard(t, s);
  ctx.drawImage(sheet(2, (c) => cards(c, t, s, { without: i })), 0, rise, W, H);
  ctx.drawImage(sheet(3, (c) => body(c, t, next, { bare: 1 })), 0, rise - H, W, H);
  halo(ctx, W / 2, rise, 1100, '#0a0510', 0.75 * Math.sin(Math.PI * u), { flat: 0.06, grain: 0, op: 'source-over' }); // the far edge of the bench
  const go = s2(lin(0.05, 0.94, u));
  const corners = sorted(quad(i));
  const lift = -200 * Math.sin(Math.PI * go);
  const now = LEAF.map(([x, y], k) => {
    const side = Math.floor(FROM_CARD[k]);
    const [a, b] = [corners[side], corners[(side + 1) % 4]];
    const part = FROM_CARD[k] - side;
    return [mix(mix(a[0], b[0], part), BX + x, go), mix(mix(a[1], b[1], part), y + breath(t), go) + lift];
  });
  const [cx, cy] = [0, 1].map((k) => now.reduce((sum, p) => sum + p[k], 0) / now.length);
  form(ctx, (c) => blob(c, now, { k: 0.08 + 0.42 * go }), mixHex('#8a8fa5', SCAN[5], go), sh(cx - 160, cy - 190, cx + 60, cy + 60, '#e6ebf6', 0.6));
  const land = s2(lin(0.84, 1, u));
  if (land > 0) {
    ctx.save();
    ctx.globalAlpha *= land;
    ctx.drawImage(sheet(3, after), 0, 0, W, H);
    ctx.restore();
  }
  return null;
});

// ── 4.29 ⇒ 4.30: out of the fine line the camera shoots back, all the way to your roof ──
export const PUSH = (t, s) => 0.15 + 0.2 * lin(s.r('4.30') - 0.7, s.r('4.30') + 2.4, t);
/** The picture of the hook. Only the line round the spot is new. fly = { s, x, y } of the scan while the camera is on its way */
export function firstPicture(ctx, t, s, fly) {
  const a = s.r('4.30');
  const push = PUSH(t, s);
  const near = fly ?? closer(push);
  roof(ctx, t, { push, fly: near, count: a + 0.7, gold: 1 });
  const w = 238 * near.s;
  fineLine(ctx, near.x, near.y, w, 1, { wide: Math.max(2.4, w * 0.0021), glow: 1 });
  const [sx, sy] = [near.x + 0.14 * w, near.y - 0.08 * w * (190 / 260)];
  halo(ctx, sx, sy, 26 + 14 * Math.exp(-3 * Math.max(0, t - a - 0.6)), '#ffe79a', 0.5 + 0.35 * Math.sin(lin(a + 0.5, a + 1.4, t) * Math.PI), { grain: 0 });
}
export const backToRoof = way(0.5, 1.2, (ctx, u, { before, after, t, s, next }) => {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const z = nearer(t, when(s));
  const ringW = RING * z;
  const spot = spotOn().map((v, i) => AIM[i] + (v + (i ? breath(t) : 0) - AIM[i]) * z);
  const end = closer(PUSH(t, next));
  const e = q4(lin(0.02, 1, u));
  const size = Math.exp(mix(Math.log(ringW / 238), Math.log(end.s), e));
  const goal = [end.x + 0.14 * 238 * end.s, end.y - 0.08 * 238 * end.s * (190 / 260)];
  const here = [mix(spot[0], goal[0], s2(e)), mix(spot[1], goal[1], s2(e))];
  const [x, y] = scanAt(here, 238 * size);
  const now = sheet(3, (c) => firstPicture(c, t, next, { s: size, x, y }));
  const open = lin(0.02, 0.46, u);
  if (open >= 1) { ctx.drawImage(now, 0, 0, W, H); return null; }
  before(ctx);
  const wide = Math.exp(Math.log(90) * s2(open)); // the line itself widens until the whole picture lies inside
  const edge = spotPts(...scanAt(spot, ringW), ringW, ROUND, 96).map(([px, py]) => [here[0] + (px - spot[0]) * wide, here[1] + (py - spot[1]) * wide]);
  through(ctx, edge, now);
  hair(ctx, edge, 1, { wide: 4, glow: 0 });
  return null;
});
