// Row 2.53: the headline itself stands on stilts next to a measuring rod and nearly reaches the hundred. Somebody pulls the stilts away, it drops, and on its own feet it is sixty-three.
// The rod is true: 0 lies on the floor, 100 is 750 px higher, and the headline is 63 of these units tall. In px, seen from low down, one spotlight at the lower left.
import {
  art, blob, circlePts, clamp, form, H, limb, lin, memo, mix, osc, plate, prng, q4, ring, s2, sh, type, W, xo,
} from '../../../../bausatz/index.mjs';
import { hand, POSE } from '../../../../bausatz/hands.mjs';
import { crowd } from './look.mjs';
import { behindSheet, carpetNow, carpetPage, premiere } from './s2b_carpet.mjs';
import { columns, PAPER } from './s2b_horns.mjs';
import { box, contact, gloom, heard, inside, mid, onQuad, placed, put, way } from './s2b_parts.mjs';

const FLOOR = 900;
const UNIT = 7.5; // px for one per cent
const TALL = 63 * UNIT;
const LIFT = 36 * UNIT; // the stilts hold it that high: 63 + 36 = 99, nearly a hundred
export const ROD = { x: 176, w: 132 };
const X = 716;

const times = (s) => {
  const a = heard(s, '2.53');
  const standard = a('standard rules');
  return { start: s.r('2.53') - 0.35, nearly: a('nearly perfect'), maker: a("maker's"), setup: a('setup'), under: a('under'), standard, pull: standard - 0.5, lands: standard - 0.08, sixty: a('sixty-three'), percent: a('percent'), e: s.r('2.54') };
};
const wall = () => memo('2b stilts wall', () => plate(W / 2, H / 2, (x, y) => 0.1 + 0.86 * Math.exp(-(((x - 420) / 420) ** 2 + ((y - 330) / 330) ** 2)), [[0, '#0b2430'], [0.35, '#1b4c58'], [0.72, '#5b8a80'], [1, '#e2c98a']], { grain: 0.3, seed: 253 }));

/** The rod: wood, a notch for every per cent, a number for every ten. Its art is 132 × 1240, 0 per cent at y = 1000 */
export const rodArt = () => art('2b rod', ROD.w, 1240, (c) => {
  form(c, box(0, 0, ROD.w, 1240), '#c9964a', sh(0, 0, 90, 0, '#ffeab4', 0.75), sh(ROD.w, 0, 60, 0, '#6d4526', 0.7));
  for (let i = 0; i <= 100; i++) { const y = 1000 - i * UNIT; const long = i % 10 ? (i % 5 ? 22 : 34) : 58; form(c, box(ROD.w - long, y - (i % 10 ? 1.4 : 2.6), long, i % 10 ? 2.8 : 5.2), '#3b2418'); }
  for (let i = 0; i <= 100; i += 10) type(c, String(i), 66, 1000 - i * UNIT + 14, { size: i === 100 ? 34 : i % 50 ? 36 : 44, font: 'sans', weight: 700, align: 'right', color: '#3b2418' });
}, 1.5);
const rod = (ctx) => { ctx.drawImage(rodArt(), ROD.x, FLOOR - 1000, ROD.w, 1240); form(ctx, box(ROD.x + ROD.w, FLOOR - 1000, 26, 1240), '#7d5128', sh(ROD.x + ROD.w + 26, 0, ROD.x + ROD.w, 0, '#2a1a1c', 0.7)); };

const SHEET = [330, 392];
/** The headline: a front page with arms and legs, no face. Its feet at 0, 0, exactly 63 units tall */
const sheetArt = () => art('2b headline body', 380, 440, (c) => {
  c.translate(25, 24);
  const [w, h] = SHEET;
  form(c, (q) => blob(q, [[0, 4, 1], [w * 0.5, -3], [w, 2, 1], [w + 5, h * 0.5], [w - 2, h, 1], [w * 0.5, h - 7], [3, h - 2, 1], [-4, h * 0.5]], { k: 0.3 }), PAPER.base, sh(0, h, w * 0.7, 40, '#ffffff', 0.8), sh(w, 0, w * 0.45, h * 0.4, '#8d9b9a', 0.6));
  type(c, 'HUMAN-', w / 2, 96, { size: 88, align: 'center', color: PAPER.ink });
  type(c, 'LEVEL AI', w / 2, 178, { size: 76, align: 'center', color: PAPER.ink });
  type(c, 'IS HERE', w / 2, 260, { size: 84, align: 'center', color: PAPER.ink });
  columns(c, 22, 286, w - 44, 84, { seed: 53, count: 3, gap: 14, step: 13, thick: 5 });
  form(c, limb([[0, h * 0.7], [w, h * 0.7 - 3]], [1.6, 1.6], 4), 'rgba(90,100,130,0.4)');
}, 2);
/** legs: how far they are bent 0..1, arms: [[x, y] left palm, [x, y] right palm], flat = a silhouette of one colour, droop 0..1 = its upper corner hangs down */
function headline(c, t, { squash = 0, arms, flat = null, droop = 0, lean = 0 }) {
  const ink = flat ?? '#1d2342';
  const edge = flat ? [] : [sh(-90, 0, -62, 0, '#d9b777', 0.2)];
  const base = -(TALL - SHEET[1]) * (1 - 0.6 * squash);
  for (const s of [-1, 1]) {
    form(c, limb([[s * 70, base - 8], [s * (74 + 34 * squash), base * 0.5], [s * 66, -10]], [15, 13, 11], 20), ink, ...edge);
    form(c, (q) => q.ellipse(s * 66 + s * 14, -8, 34, 13, 0, 0, 6.29), ink, ...edge);
  }
  c.save();
  c.translate(0, base);
  c.rotate(lean);
  c.scale(1 + 0.12 * squash, 1 - 0.2 * squash);
  const [w, h] = SHEET;
  for (const [i, s] of [[0, -1], [1, 1]]) {
    const from = [s * (w / 2 - 6), -h * 0.52];
    const to = arms[i];
    const elbow = [(from[0] + to[0]) / 2 + s * 34, (from[1] + to[1]) / 2 + 26];
    form(c, limb([from, elbow, to], [12, 11, 9], 24), ink, ...edge);
    form(c, circlePts(to[0], to[1], 18, 18), ink, ...edge);
  }
  if (flat) form(c, box(-w / 2, -h, w, h), flat);
  else {
    c.drawImage(sheetArt(), -w / 2 - 25, -h - 24, 380, 440);
    if (droop > 0) { const r = 96 * droop; form(c, [[w / 2 - r, -h - 4], [w / 2 + 8, -h - 4], [w / 2 + 8, -h + r]], '#2c6470'); form(c, [[w / 2 - r, -h], [w / 2 + 3, -h + r], [w / 2 - r * 0.9, -h + r * 0.92]], '#b9b6ae', sh(w / 2 - r, -h, w / 2 - r * 0.3, -h + r, '#ffffff', 0.7)); }
  }
  c.restore();
}
/** How high its feet stand and how it is squashed at second t */
function stands(t, m) {
  const falls = clamp((t - m.pull - 0.08) / (m.lands - m.pull - 0.08));
  const since = t - m.lands;
  const hop = since > 0 && since < 0.3 ? 34 * Math.sin((since / 0.3) * Math.PI) : 0;
  const squash = since > 0 ? Math.exp(-7 * since) * Math.abs(Math.cos(since * 13)) : 0;
  return { up: LIFT * (1 - falls * falls) + hop, squash, falls };
}
function figure(c, t, m, flat = null) {
  const { up, squash, falls } = stands(t, m);
  const sways = (1 - falls) * (0.026 * Math.sin(t * 2.6) + 0.012 * Math.sin(t * 5.3 + 1));
  const settled = s2(lin(m.lands + 0.4, m.lands + 1, t));
  const shy = s2(lin(m.percent - 0.1, m.percent + 0.5, t));
  c.save();
  c.rotate(sways); // it turns round the feet of the stilts
  // the stilts: two poles with a step each
  const gone = lin(m.pull, m.pull + 0.42, t);
  if (gone < 1) {
    c.save();
    c.translate(1900 * gone ** 1.5, -60 * gone);
    c.rotate(0.5 * gone);
    for (const s of [-1, 1]) {
      const step = 9 * s * Math.sin(t * 2.6) * (1 - falls);
      const pole = [[s * 122 + step, 4], [s * 104, -LIFT - 270]];
      form(c, limb(pole, [13, 11], 6), flat ?? '#b98542', ...(flat ? [] : [sh(s * 112 - 14, 0, s * 112 + 8, 0, '#ffe7ae', 0.8)]));
      form(c, box(s * 66 - 30, -LIFT, 92 - 20, 18), flat ?? '#8f6231');
    }
    c.restore();
  }
  c.translate(0, -up);
  const flail = falls > 0 && t < m.lands + 0.35 ? 1 : 0;
  const proud = [[-108 - 18, -128], [108 + 18, -128]];
  const wild = [[-222, -300 + 90 * Math.sin(t * 40)], [222, -300 + 90 * Math.cos(t * 37)]]; // short enough that it never touches its own shadow
  const calm = [[-206, -96 + 6 * osc(t, 1, 0, 2)], [mix(206, 120, shy), mix(-96, -250, shy) + 6 * osc(t, 1, 1, 2)]];
  const arms = [0, 1].map((i) => [0, 1].map((v) => { const held = falls > 0 ? wild[i][v] : proud[i][v]; return flail ? held : mix(held, calm[i][v], settled || (falls >= 1 ? lin(m.lands + 0.35, m.lands + 0.7, t) : 0)); }));
  headline(c, t, { squash, arms, flat, droop: ring(t - m.percent - 0.05, 2.4, 5) * lin(m.percent, m.percent + 0.2, t), lean: 0.05 * osc(t, 1, 0, 1.3) * (falls >= 1 ? 0.5 : 0.25) + 0.05 * shy });
  c.restore();
}
/** We come slowly nearer, the fixed point lies between the headline and the big number. Starts only when the rod stands */
const FIXED = [1330, 560];
const nearer = (t, s) => { const m = times(s); return 1 + 0.085 * lin(m.start + 0.9, m.e, t); };
export function stilts(ctx, t, s, { rods = 1 } = {}) {
  placed(ctx, (c) => scene(c, t, s, rods), nearer(t, s), FIXED, FIXED);
}
/** Where the rod stands on the screen: [x of its middle, y of a point, scale], for the way into the street */
export const rodNow = (t, s, y) => { const k = nearer(t, s); return [FIXED[0] + (ROD.x + ROD.w / 2 - FIXED[0]) * k, FIXED[1] + (y - FIXED[1]) * k, k]; };
function scene(ctx, t, s, rods) {
  const m = times(s);
  const { up, falls } = stands(t, m);
  ctx.drawImage(wall(), -20, -20, W + 40, H + 40);
  // the wall ends in a dark skirting, boards run towards us
  form(ctx, box(-80, FLOOR - 62, W + 160, 300), '#6e5a3a', sh(200, 0, 1500, 0, '#f2cf8a', 0.65), sh(0, H + 40, 0, FLOOR, '#1c2a30', 0.6));
  form(ctx, box(-80, FLOOR - 92, W + 160, 32), '#17404c', sh(0, 0, 1300, 0, '#8fb3a0', 0.6));
  for (let i = -8; i < 16; i++) form(ctx, [[700 + (i - 3) * 150, FLOOR - 60], [704 + (i - 3) * 150, FLOOR - 60], [700 + (i - 3) * 420 + 8, H + 60], [700 + (i - 3) * 420, H + 60]], 'rgba(40,34,32,0.45)');
  // its shadow stands huge on the wall to the right
  put(ctx, X + 648, FLOOR - 40, 1.42, (c) => { c.transform(1, -0.03, 0.05, 1, 0, 0); figure(c, t, m, '#0d2f3b'); });
  // the beam from the lower left
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  form(ctx, [[-60, 1010], [-60, 1060], [1500, 1010], [1240, -120], [420, -120]], null, sh(-60, 1040, 1080, 420, '#ffd98f', 0.42));
  ctx.restore();
  contact(ctx, X + 40, FLOOR + 6, mix(150, 250, falls), '#1a1c22', 0.75, 0.16);
  put(ctx, X, FLOOR, 1, (c) => figure(c, t, m));
  // the arm that pulls the stilts away: somebody in a dark coat, from the right edge
  const comes = q4(lin(m.setup - 0.5, m.pull - 0.16, t));
  const leaves = lin(m.pull, m.pull + 0.42, t) ** 1.5;
  if (comes > 0 && leaves < 1) {
    const at = [mix(2200, X + 132, comes) + 1900 * leaves, 792 - 40 * leaves];
    hand(ctx, at[0] + 34, at[1] + 26, 330, { look: crowd(2).look, pose: POSE.grip, side: 'right', yaw: 160, pitch: 0, roll: -78, elbow: [at[0] + 1500, at[1] + 130], l: 1, r: 0.1, under: 0.3, shade: 0.9, t });
  }
  // dust where it lands
  const since = t - m.lands;
  if (since > 0 && since < 0.7) {
    const random = prng(2530);
    ctx.save();
    ctx.globalAlpha *= (1 - since / 0.7) ** 1.3 * 0.8;
    for (let i = 0; i < 14; i++) { const d = i % 2 ? 1 : -1; const far = (60 + 320 * random()) * xo(since / 0.7); form(ctx, circlePts(X + d * (70 + far), FLOOR + 4 - 60 * random() * xo(since / 0.7), 14 + 34 * random(), 20), '#e9d3a0'); }
    ctx.restore();
  }
  // what the rod says: a cord from its upper edge to the mark
  const top = (up + TALL) / UNIT;
  const shows = xo(lin(m.nearly + 0.1, m.nearly + 0.5, t));
  const y = FLOOR - top * UNIT;
  if (shows > 0) {
    const [x0, x1] = [ROD.x + ROD.w + 6, X - 150];
    for (let x = x1; x > mix(x1, x0, shows); x -= 26) form(ctx, box(x - 15, y - 2.5, 15, 5), '#fff3cf');
    form(ctx, [[ROD.x + ROD.w - 4, y], [ROD.x + ROD.w + 34, y - 19], [ROD.x + ROD.w + 34, y + 19]], '#fff3cf');
  }
  if (rods) rod(ctx);
  gloom(ctx, 700, 480, { near: 640, far: 1600, a: 0.5, tone: '#1a3a48' });
  // the two signs: the first drops out of the picture together with it
  const drop = Math.max(0, t - m.pull - 0.08);
  const [a, b] = [xo(lin(m.nearly, m.nearly + 0.34, t)), xo(lin(m.maker - 0.05, m.maker + 0.28, t))];
  if (drop < 0.6) {
    ctx.save();
    ctx.translate(1130, 250 + 2600 * drop * drop);
    ctx.rotate(0.5 * drop);
    type(ctx, 'NEARLY 100 %', 0, 0, { size: 138, color: '#fff3cf', a });
    type(ctx, 'MAKER’S OWN SETUP', 6, 76, { size: 42, font: 'sans', weight: 700, sp: 6, color: '#ffe0a0', a: b });
    ctx.restore();
  }
  const [c, d] = [xo(lin(m.standard + 0.12, m.standard + 0.45, t)), xo(lin(m.sixty - 0.08, m.sixty + 0.28, t))];
  type(ctx, 'STANDARD RULES', 1136, 236, { size: 42, font: 'sans', weight: 700, sp: 6, color: '#ffe0a0', a: c });
  type(ctx, '63 %', 1120, 486 - 26 * (1 - d), { size: 290, color: '#fff3cf', a: d });
}

/** The carpet gets up in the middle of the crowd and stands there like a post. It turns its narrow side to us, that is the rod, and from behind it the wall opens to both sides */
export const carpetToRod = way(0.35, 1.25, (ctx, u, { t, s, next }) => {
  const rises = q4(lin(0, 0.5, u));
  const turns = q4(lin(0.34, 1, u));
  const spread = s2(lin(0.38, 0.84, u));
  const post = [[660, -200], [1260, -200], [1260, 1600], [660, 1600]];
  const rodQuad = [[ROD.x, -130], [ROD.x + ROD.w, -130], [ROD.x + ROD.w, H + 60], [ROD.x, H + 60]];
  const from = carpetNow(t, s);
  const quad = from.map((p, i) => mid(mid(p, post[i], rises), rodQuad[i], turns));
  if (spread < 1) premiere(ctx, t, s, { carpet: 0 });
  if (spread >= 1) stilts(ctx, t, next, { rods: 0 });
  else if (spread > 0) inside(ctx, behindSheet(quad, spread), (c) => stilts(c, t, next, { rods: 0 }));
  inside(ctx, quad, (c) => onQuad(c, carpetPage(), quad, { nu: 9, nv: 24, over: 1.2 }));
  const wood = lin(0.35, 0.9, turns);
  if (wood > 0) { form(ctx, quad, `rgba(201,150,74,${wood.toFixed(2)})`); if (wood > 0.6) { ctx.save(); ctx.globalAlpha *= lin(0.6, 1, wood); inside(ctx, quad, (c) => { c.translate(quad[1][0] - ROD.x - ROD.w, 0); rod(c); }); ctx.restore(); } }
  else form(ctx, quad, `rgba(48,34,104,${(0.34 * (1 - rises)).toFixed(2)})`);
});
