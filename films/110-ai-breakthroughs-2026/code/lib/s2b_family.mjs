// Rows 2.31 and 2.32, one picture: a family portrait in a heavy frame. SARS and COVID sit in two armchairs, and more and more small ones push into the picture.
// The line goes past all of them, and behind it the one part they all share turns gold. Out of the line comes one single ampoule.
import {
  art, bk, blob, circlePts, form, H, halo, limb, lin, memo, mix, morph, orb, osc, personF, plate, prng, q4, resample, ring, s2, sh, type, W, words, xo,
} from '../../../../bausatz/index.mjs';
import { line, lit } from './line.mjs';
import { GOLD, WHO } from './look.mjs';
import { box, contact, gloom, inside, put, sides } from './s2b_parts.mjs';

// ── the family ──
const TONES = {
  sars: ['#7a4f9e', '#ffd9a2', '#2a1746'], covid: ['#2f7f86', '#ffe2ae', '#0e3040'], moss: ['#6f7d3e', '#fbe6a0', '#29331f'], rose: ['#a55a78', '#ffd6b4', '#401f3a'],
  slate: ['#5669a8', '#ffe0b0', '#1d2450'], sand: ['#a07a4c', '#ffe6b4', '#42291f'],
};
const LOBES = [[0, -0.115], [0.1, 0.058], [-0.1, 0.058]];
/** The part they all have in the same place, like a family nose: three lobes, seen from the front. r = radius of its owner */
const nose = (c, r, colour, light, dark) => {
  for (const [x, y] of LOBES) form(c, circlePts(x * r * 1.5, y * r * 1.5 + 0.06 * r, r * 0.15, 30), dark);
  for (const [x, y] of LOBES) form(c, circlePts(x * r * 1.5, y * r * 1.5, r * 0.142, 30), colour, sh(x * r * 1.5 - r * 0.02, y * r * 1.5 - r * 0.2, x * r * 1.5, y * r * 1.5 + r * 0.04, light, 0.9), sh(0, y * r * 1.5 + r * 0.2, 0, y * r * 1.5, dark, 0.5));
};
/** The body with its spikes, painted once. dress = a detail that tells them apart */
const body = (tone, r, seed, dress) => art(`2b virus ${tone} ${r} ${seed} ${dress}`, r * 3.4, r * 3.4, (c) => {
  const [base, light, dark] = TONES[tone];
  c.translate(r * 1.7, r * 1.7);
  const random = prng(seed * 37 + 5);
  const count = 15;
  for (let i = 0; i < count; i++) {
    const a = (i / count) * 2 * Math.PI + 0.12 * (random() - 0.5) + seed;
    const [x, y] = [Math.cos(a), Math.sin(a)];
    const long = r * (1.24 + 0.05 * random());
    form(c, limb([[x * r * 0.9, y * r * 0.9], [x * long, y * long]], [r * 0.045, r * 0.036], 8), dark, sh(0, -r * 1.3, 0, 0, base, 0.9));
    const side = [-y * r * 0.085, x * r * 0.085];
    for (const [dx, dy] of [[side[0], side[1]], [-side[0], -side[1]], [x * r * 0.07, y * r * 0.07]]) {
      const [px, py] = [x * long + dx, y * long + dy];
      form(c, circlePts(px, py, r * 0.085, 18), base, sh(px, py - r * 0.1, px, py + r * 0.02, light, y < 0.35 ? 0.85 : 0.2), sh(px, py + r * 0.1, px, py - r * 0.02, dark, 0.7));
    }
  }
  form(c, circlePts(0, 0, r, 90), base, orb(-r * 0.1, -r * 0.55, r * 0.95, light, 0.6), sh(0, r * 1.05, 0, -r * 0.2, dark, 0.9), sh(0, -r * 1.02, 0, -r * 0.6, light, 0.55));
  for (let i = 0; i < 9; i++) { // spikes that point towards us
    const [a, d] = [i * 2.4 + seed, r * (0.52 + 0.28 * random())];
    if (Math.hypot(Math.cos(a) * d, Math.sin(a) * d) < r * 0.45) continue;
    form(c, circlePts(Math.cos(a) * d, Math.sin(a) * d, r * 0.06, 16), dark);
    form(c, circlePts(Math.cos(a) * d, Math.sin(a) * d - r * 0.02, r * 0.052, 16), base, sh(0, Math.sin(a) * d - r * 0.08, 0, Math.sin(a) * d + r * 0.03, light, 0.6));
  }
  nose(c, r, base, light, dark);
  if (dress === 'bow') {
    for (const s of [-1, 1]) form(c, (q) => blob(q, [[0, r * 0.62], [s * r * 0.34, r * 0.46], [s * r * 0.36, r * 0.82]]), '#e9ddc6', sh(0, r * 0.4, 0, r * 0.7, '#ffffff', 0.6), sh(0, r * 0.9, 0, r * 0.6, '#6a4e74', 0.7));
    form(c, circlePts(0, r * 0.63, r * 0.075, 16), '#c9b79c');
  }
  if (dress === 'hat') { // a small top hat, a little askew
    c.save();
    c.rotate(0.2);
    form(c, box(-r * 0.3, -r * 1.5, r * 0.6, r * 0.56), '#231a3c', ...sides(-r * 0.3, r * 0.3, -1, '#c79ab0', '#0c0818', 0.75));
    form(c, box(-r * 0.3, -r * 1.12, r * 0.6, r * 0.12), '#d9b46a', ...sides(-r * 0.3, r * 0.3, -1, '#ffeebc', '#6a4424', 0.7));
    form(c, (q) => q.ellipse(0, -r * 0.96, r * 0.52, r * 0.1, 0, 0, 6.29), '#2d2149', sh(0, -r * 1.06, 0, -r * 0.92, '#c79ab0', 0.7));
    c.restore();
  }
}, 1.2);
const goldNose = (r) => art(`2b golden part ${r}`, r, r, (c) => { c.translate(r / 2, r / 2); nose(c, r, GOLD.base, GOLD.core, GOLD.deep); }, 1.4);
/** One of them, its middle at (x, y). gold 0..1 = its share of the golden part, squash = how much it sinks into its seat */
export function virus(ctx, x, y, r, { tone, seed = 1, dress = '', turn = 0, squash = 0, gold = 0 }) {
  put(ctx, x, y, 1, (c) => {
    c.transform(1 + squash * 0.5, 0, 0, 1 - squash, 0, r * squash);
    c.drawImage(body(tone, r, seed, dress), -r * 1.7, -r * 1.7, r * 3.4, r * 3.4);
    if (gold > 0) {
      halo(c, 0, 0, r * 0.7, GOLD.base, 0.75 * gold, { grain: 0.15 });
      c.globalAlpha *= gold;
      c.drawImage(goldNose(r), -r / 2, -r / 2, r, r);
    }
  }, turn);
}
const shade = (r) => art(`2b virus shadow ${r}`, r * 3, r * 3, (c) => {
  c.translate(r * 1.5, r * 1.5);
  form(c, circlePts(0, 0, r, 60), '#170a22');
  for (let i = 0; i < 15; i++) { const a = (i / 15) * 6.283; form(c, limb([[0, 0], [Math.cos(a) * r * 1.26, Math.sin(a) * r * 1.26]], [r * 0.05, r * 0.05], 6), '#170a22'); form(c, circlePts(Math.cos(a) * r * 1.27, Math.sin(a) * r * 1.27, r * 0.12, 14), '#170a22'); }
});

// ── the painting: inner opening of the frame ──
const IN = { x: 236, y: 92, w: 1448, h: 708 };
const LAMP = [960, 214];
const BIG = { sars: { x: 720, y: 500, r: 130 }, covid: { x: 1200, y: 500, r: 130 } };
/** The small ones: where they end up, how they come in, when (share of the first row), layer 0 = behind the chairs, 1 = in front. tag = holds a plate that is still empty */
const KIDS = [
  { x: 470, y: 330, r: 52, tone: 'slate', from: [150, 40], at: 0.0, layer: 0 },
  { x: 962, y: 512, r: 62, tone: 'moss', from: [0, 330], at: 0.05, layer: 0, tag: 1 },
  { x: 1432, y: 372, r: 56, tone: 'rose', from: [330, 0], at: 0.1, layer: 0 },
  { x: 566, y: 590, r: 46, tone: 'sand', from: [-330, 60], at: 0.18, layer: 1, tag: 1 },
  { x: 1358, y: 586, r: 48, tone: 'slate', from: [330, 30], at: 0.24, layer: 1, tag: 1 },
  { x: 900, y: 708, r: 50, tone: 'rose', from: [-20, 240], at: 0.33, layer: 1, tag: 1 },
  { x: 1018, y: 722, r: 46, tone: 'sand', from: [30, 230], at: 0.4, layer: 1 },
  { x: 372, y: 660, r: 64, tone: 'moss', from: [-300, 60], at: 0.48, layer: 1, tag: 1 },
  { x: 1560, y: 664, r: 68, tone: 'covid', from: [300, 80], at: 0.54, layer: 1, tag: 1 },
  { x: 700, y: 318, r: 38, tone: 'rose', from: [0, 180], at: 0.6, layer: 0 },
  { x: 1236, y: 312, r: 42, tone: 'moss', from: [0, 190], at: 0.66, layer: 0 },
  { x: 590, y: 748, r: 40, tone: 'slate', from: [-60, 190], at: 0.72, layer: 1 },
  { x: 1322, y: 742, r: 44, tone: 'sars', from: [60, 200], at: 0.78, layer: 1, tag: 1 },
  { x: 318, y: 428, r: 40, tone: 'sand', from: [-190, 0], at: 0.84, layer: 0 },
  { x: 1604, y: 436, r: 38, tone: 'rose', from: [190, 0], at: 0.9, layer: 0 },
];
/** Before the family is let in, some of them already peek round the curtains, the chairs and the lower edge: [number in KIDS, seconds after COVID is named, how far] */
const PEEKS = [[4, 0.12, 0.66], [5, 0.42, 0.62], [0, 0.72, 0.62], [3, 1.02, 0.68], [2, 1.3, 0.82]];
const HANGS = { r: 40, tone: 'moss', drop: 126 }; // this one swings from the chandelier

const times = (s) => {
  const w = (p, n = 0) => s.T.G(p, n, s.r('2.31') - 0.05);
  const v = (p, n = 0) => s.T.G(p, n, s.r('2.32') - 0.05);
  const more = w('that family');
  return { a: s.a, sars: w('sars'), covid: w('covid'), more, all: w('children') + 0.5, so: v('so'), drew: v('drew'), one: v('one shot'), against: v('against'), them: v('them'), e: s.r('2.33') };
};
/** Where everyone is at t: [{ x, y, r, tone, seed, dress, layer, key }] in the painting */
export function family(t, s) {
  const m = times(s);
  const span = m.all - m.more;
  const small = KIDS.map((kid, i) => {
    const start = m.more - 0.2 + kid.at * span * 0.86;
    const u = lin(start, start + 0.62, t);
    const peeks = PEEKS.filter(([who]) => who === i).reduce((most, [, at, far]) => Math.max(most, far * Math.sin(Math.PI * lin(m.covid + at, m.covid + at + 0.72, t)) ** 0.7), 0);
    const come = Math.max(u <= 0 ? 0 : bk(u, 1.3), peeks);
    const push = 5 * osc(t, 1, i * 1.7, 1.5) * s2(u);
    return { ...kid, seed: i + 3, x: kid.x + kid.from[0] * (1 - come) + push, y: kid.y + kid.from[1] * (1 - come) - 4 * Math.abs(Math.sin(t * 3 + i)) * s2(u), turn: 0.16 * (1 - come) + 0.05 * osc(t, 1, i, 1.3), hidden: u <= 0 && peeks <= 0 };
  });
  // the two big ones look round to where the little ones giggle
  const looks = 0.07 * Math.sin((t - m.covid - 0.1) * 3.4) * lin(m.covid + 0.1, m.covid + 0.5, t) * (1 - lin(m.more, m.more + 0.6, t));
  const seat = (who, i, hit) => ({ ...BIG[who], tone: who, seed: i, dress: i ? 'hat' : 'bow', squash: 0.05 * Math.max(0, ring(t - hit, 2.2, 4)) + 0.008 * osc(t, 1, i, 1.2), turn: 0.03 * ring(t - hit, 1.6, 3) + (i ? looks : -looks) });
  const big = [seat('sars', 0, m.sars), seat('covid', 1, m.covid)];
  const swing = swingOf(t, m);
  const jump = xo(lin(m.more + 0.35, m.more + 0.8, t));
  const hung = { ...HANGS, seed: 21, x: LAMP[0] + 118 * Math.cos(swing) - Math.sin(swing) * (170 + HANGS.drop), y: 60 + Math.cos(swing) * (170 + HANGS.drop) + 118 * Math.sin(swing) - 330 * (1 - jump), layer: 2, turn: swing * 2.2, hidden: jump <= 0 };
  return { big, small, hung, m, swing };
}
const swingOf = (t, m) => 0.012 * Math.sin(t * 1.9) + 0.05 * lin(m.sars - 0.2, m.sars + 0.8, t) * (1 - lin(m.more, m.more + 0.6, t)) * Math.sin((t - m.sars) * 2.2) + 0.13 * (t > m.more + 0.6 ? Math.exp(-(t - m.more - 0.6) * 0.42) * Math.sin((t - m.more - 0.6) * 2.7) : 0);

const paper = () => memo('2b portrait wall', () => plate(IN.w, IN.h, (x, y) => {
  const [dx, dy] = [x - (LAMP[0] - IN.x), (y - (LAMP[1] - IN.y)) * 1.1];
  return 0.05 + 0.66 * Math.exp(-((Math.hypot(dx, dy) / 470) ** 1.35)) + 0.022 * Math.sign(Math.sin(x / 13));
}, [[0, '#160c26'], [0.3, '#3a1f46'], [0.6, '#7a3f55'], [1, '#e3a05e']], { grain: 0.3, seed: 231 }));
const boards = () => art('2b portrait floor', IN.w, 150, (c) => {
  form(c, box(0, 0, IN.w, 150), '#3a2030', sh(IN.w / 2, -30, IN.w / 2, 170, '#a9693f', 0.6), sh(0, 0, 520, 0, '#170b1e', 0.85), sh(IN.w, 0, IN.w - 520, 0, '#170b1e', 0.85));
  for (let i = -9; i < 10; i++) form(c, [[IN.w / 2 + i * 74, 0], [IN.w / 2 + i * 74 + 3, 0], [IN.w / 2 + i * 132 + 5, 150], [IN.w / 2 + i * 132, 150]], 'rgba(20,8,24,0.55)');
});
/** An armchair from the front, its seat at 0, 0; 340 wide */
const chair = (tone) => art(`2b armchair ${tone}`, 480, 560, (c) => {
  const [base, light, dark] = tone === 'left' ? ['#285f5a', '#f2d59a', '#0c2628'] : ['#5b3f74', '#ffd3a0', '#1f1236'];
  c.translate(240, 330);
  for (const s of [-1, 1]) form(c, [[s * 150 - 12, 110], [s * 150 + 12, 110], [s * 158 + 5, 190], [s * 158 - 5, 190]], '#2a1420');
  form(c, (q) => blob(q, [[-150, 60, 1], [-168, -150], [-128, -268], [0, -300], [128, -268], [168, -150], [150, 60, 1]], { k: 0.42 }), base, orb(0, -230, 190, light, 0.5), sh(0, 90, 0, -90, dark, 0.85));
  for (const [x, y] of [[-70, -196], [0, -210], [70, -196], [-36, -140], [36, -140]]) form(c, circlePts(x, y, 6, 12), dark);
  form(c, (q) => q.roundRect(-140, 34, 280, 96, 26), base, sh(0, 20, 0, 70, light, 0.5), sh(0, 140, 0, 60, dark, 0.8));
  for (const s of [-1, 1]) form(c, (q) => blob(q, [[s * 122, 128, 1], [s * 116, -30], [s * 150, -66], [s * 200, -40], [s * 206, 40], [s * 196, 130, 1]], { k: 0.42 }), base, sh(0, -76, 0, -8, light, 0.75), sh(0, 140, 0, 10, dark, 0.8));
}, 1.2);
const curtain = (side) => art(`2b portrait curtain ${side}`, 250, IN.h + 20, (c) => {
  for (let i = 0; i < 6; i++) {
    const x = side < 0 ? i * 38 : 250 - i * 38;
    form(c, (q) => blob(q, [[x - 24, -10, 1], [x + 24, -10, 1], [x + 26 - side * 16, 300], [x + 20 + side * 30, IN.h + 20, 1], [x - 26 + side * 30, IN.h + 20, 1], [x - 24 - side * 16, 300]]), '#1f4a52', sh(x - side * 30, 0, x + side * 6, 0, '#e5c78c', 0.42), sh(x + side * 30, 0, x - side * 4, 0, '#081a24', 0.85), sh(0, IN.h, 0, 200, '#081a24', 0.5));
  }
});
/** Heavy gilt frame: wood in the light of the picture, deep shadow at the outer edge */
const frame = () => art('2b heavy frame', W + 700, H + 300, (c) => {
  c.translate(350, 150);
  const wall = (q) => { q.rect(-350, -150, W + 700, H + 300); q.rect(IN.x - 100, IN.y - 92, IN.w + 200, IN.h + 180); };
  c.save();
  c.beginPath(); wall(c); c.clip('evenodd');
  form(c, box(-350, -150, W + 700, H + 300), '#141a34', sh(960, 1300, 960, 850, '#0a0c1e', 0.8), sh(-350, 0, 40, 0, '#070918', 0.9), sh(W + 350, 0, W - 40, 0, '#070918', 0.9));
  c.restore();
  const rails = [
    [[IN.x - 100, IN.y - 92], [IN.x + IN.w + 100, IN.y - 92], [IN.x + IN.w, IN.y], [IN.x, IN.y], [0, -1]],
    [[IN.x + IN.w + 100, IN.y - 92], [IN.x + IN.w + 100, IN.y + IN.h + 88], [IN.x + IN.w, IN.y + IN.h], [IN.x + IN.w, IN.y], [1, 0]],
    [[IN.x + IN.w + 100, IN.y + IN.h + 88], [IN.x - 100, IN.y + IN.h + 88], [IN.x, IN.y + IN.h], [IN.x + IN.w, IN.y + IN.h], [0, 1]],
    [[IN.x - 100, IN.y + IN.h + 88], [IN.x - 100, IN.y - 92], [IN.x, IN.y], [IN.x, IN.y + IN.h], [-1, 0]],
  ];
  for (const [a, b, d, e, out] of rails) {
    const middle = [(d[0] + e[0]) / 2, (d[1] + e[1]) / 2];
    const at = (k) => [middle[0] + out[0] * k, middle[1] + out[1] * k];
    form(c, [a, b, d, e], '#6b4526', sh(...at(-4), ...at(52), '#f0b768', out[1] < 0 ? 0.4 : 0.85), sh(...at(102), ...at(40), '#1e1016', 0.9));
    const lane = (from, to, colour) => { // the grooves run along the rail
      const p = (q, r, k) => [mix(r[0], q[0], k), mix(r[1], q[1], k)];
      form(c, [p(a, e, from), p(b, d, from), p(b, d, to), p(a, e, to)], colour);
    };
    lane(0.12, 0.17, 'rgba(255,214,140,0.75)');
    lane(0.17, 0.21, 'rgba(24,10,16,0.7)');
    lane(0.74, 0.8, 'rgba(255,200,120,0.4)');
    lane(0.8, 0.85, 'rgba(24,10,16,0.75)');
  }
});

/** Chain, ring and five candles, hung at 0, 0 */
function chandelier(ctx, t, swing) {
  put(ctx, LAMP[0], 60, 1, (c) => {
    form(c, limb([[0, -80], [0, 140]], [3.5, 3.5], 6), '#8a5a30');
    form(c, (q) => blob(q, [[-12, 60], [0, 44], [12, 60], [16, 120], [0, 146], [-16, 120]]), '#b97f3e', sh(-16, 0, 6, 0, '#ffe2a4', 0.8));
    form(c, limb([[-138, 150], [-70, 176], [0, 168], [70, 176], [138, 150]], [6, 8, 9, 8, 6], 50), '#9a6632', sh(0, 140, 0, 178, '#ffdc98', 0.8));
    [-134, -68, 0, 68, 134].forEach((x, i) => {
      const y = Math.abs(x) > 100 ? 146 : Math.abs(x) > 40 ? 164 : 158;
      const f = 1 + 0.12 * Math.sin(t * 9 + i * 2) + 0.07 * Math.sin(t * 17 + i);
      form(c, box(x - 7, y - 40, 14, 40), '#f1e2c0', sh(0, y - 44, 0, y, '#ffffff', 0.6), sh(0, y, 0, y - 24, '#b07a48', 0.7));
      halo(c, x, y - 58, 84 * f, '#ffb35c', 0.55, { grain: 0.1 });
      form(c, (q) => blob(q, [[x, y - 78 - 8 * f, 1], [x + 7, y - 56], [x, y - 44], [x - 7, y - 56]]), '#fff3cf');
    });
  }, swing);
}
/** A small card with nothing on it, held in front of the belly */
const tag = (c, x, y, r, turn) => put(c, x, y + r * 0.86, 1, (q) => {
  form(q, box(-r * 0.62 + 3, -r * 0.24 + 5, r * 1.24, r * 0.52), 'rgba(16,6,20,0.45)');
  form(q, box(-r * 0.62, -r * 0.26, r * 1.24, r * 0.52), '#e8dabd', sh(0, -r * 0.3, 0, r * 0.2, '#fff8e4', 0.6), sh(r, r * 0.4, 0, -r * 0.1, '#9a7a72', 0.6));
}, turn);

// ── the ampoule ──
const AMP = { x: 960, foot: 800, h: 470 };
const ampoule = (k) => [[-0.02, 0], [-0.15, -0.012], [-0.165, -0.06], [-0.165, -0.52], [-0.13, -0.6], [-0.052, -0.66], [-0.05, -0.72], [-0.085, -0.8], [-0.066, -0.95], [0, -1], [0.066, -0.95], [0.085, -0.8], [0.05, -0.72], [0.052, -0.66], [0.13, -0.6], [0.165, -0.52], [0.165, -0.06], [0.15, -0.012], [0.02, 0]].map(([x, y]) => [AMP.x + x * k, AMP.foot + y * k]);
const smoothRing = memo('2b ampoule ring', () => resample(ampoule(AMP.h), 120));
function glassAmpoule(c, u, glow, t) {
  if (u <= 0) return;
  c.save();
  c.globalAlpha *= u;
  contact(c, AMP.x, AMP.foot + 2, 130, '#0c0514', 0.8, 0.16);
  const path = (q) => blob(q, smoothRing.filter((_, i) => i % 2 === 0));
  const [left, right] = [AMP.x - 90, AMP.x + 90];
  form(c, path, '#2f6675', sh(left, 0, AMP.x + 20, 0, '#d6fcf8', 0.75), sh(right, 0, AMP.x + 14, 0, '#0c2532', 0.8), sh(0, AMP.foot - AMP.h, 0, AMP.foot - AMP.h * 0.7, '#ffdca0', 0.45));
  inside(c, path, (q) => {
    const top = AMP.foot - AMP.h * 0.47 + 3 * osc(t, 1, 1);
    form(q, box(AMP.x - 90, top, 180, 260), '#2b7f90', sh(AMP.x - 86, 0, AMP.x + 20, 0, '#b6f4f4', 0.6), sh(0, AMP.foot, 0, top + 60, '#0e3a4c', 0.8));
    form(q, (z) => z.ellipse(AMP.x, top, 80, 9, 0, 0, 6.29), '#a9eef0');
  });
  form(c, limb([[AMP.x - 62, AMP.foot - 230], [AMP.x - 64, AMP.foot - 40]], [5, 4], 10), 'rgba(236,255,255,0.8)');
  c.restore();
  if (glow <= 0) return;
  const y = AMP.foot - AMP.h * 0.24 + 5 * osc(t, 1, 2);
  halo(c, AMP.x, y, 210 * glow, GOLD.base, 0.7 * glow, { grain: 0.2 });
  c.save();
  c.globalAlpha *= Math.min(1, glow * 1.4);
  c.drawImage(goldNose(150), AMP.x - 75 * glow, y - 75 * glow, 150 * glow, 150 * glow);
  c.restore();
}

/** The camera: at the ad break SARS stands exactly where the plaster stood, then we draw back until the whole frame is there */
export const viewAt = (t, s) => {
  const m = times(s);
  const u = q4(lin(m.a + 0.16, m.sars + 0.1, t));
  const k = mix(150 / BIG.sars.r, 1, u);
  const push = 0.14 * lin(m.sars, m.e + 0.4, t);
  const [x, y] = [mix(1120, BIG.sars.x, u), mix(470, BIG.sars.y, u)];
  const z = k * (1 + push);
  return { k: z, x: x - BIG.sars.x * k - 960 * k * push, y: y - BIG.sars.y * k - 740 * k * push }; // the fixed point lies low, so the line on the frame stays above the player's bar
};
const sweepAt = (t, m) => mix(IN.x - 60, IN.x + IN.w + 70, s2(lin(m.so - 0.1, m.drew + 0.35, t)));

/** One of them on its way out of the painting: at (x, y), k times its size, turned, its empty card shrinks away. go 0 = exactly as it sits in the picture */
export function leaves(ctx, who, { x, y, k, turn, go }) {
  put(ctx, x, y, k, (c) => {
    virus(c, 0, 0, who.r, { ...who, turn: who.turn + turn, gold: 1 });
    const card = 1 - s2(lin(0, 0.12, go));
    if (who.tag && card > 0.02) put(c, 0, 0, card, (q) => tag(q, 0, 0, who.r, who.turn));
  });
}
/** flight = for the way into the gym: go(who) 0..1 = how far it is on its way, draw(ctx, who, view) paints it there. Everybody keeps the layer of the seat: behind the chair, behind the curtain, behind the ampoule */
export function portrait(ctx, t, s, { flight = null, gone = 0 } = {}) {
  const { big, small, hung, m, swing } = family(t, s);
  const v = viewAt(t, s);
  form(ctx, box(0, 0, W, H), '#0a0c1e');
  put(ctx, v.x, v.y, v.k, (c) => {
    const sweep = sweepAt(t, m);
    const golden = (who) => s2(lin(who.x + 6, who.x + 70, sweep));
    inside(c, box(IN.x, IN.y, IN.w, IN.h), (q) => {
      q.drawImage(paper(), IN.x, IN.y);
      q.drawImage(boards(), IN.x, IN.y + IN.h - 132, IN.w, 150);
      const shine = 1 + 0.05 * Math.sin(t * 7) + 0.03 * Math.sin(t * 13);
      halo(q, LAMP[0] - 200 * swing, LAMP[1], 560 * shine, '#ff9f4a', 0.34 * (1 + 0.16 * Math.sin(t * 5.3) + 0.1 * Math.sin(t * 8.7 + 1)), { grain: 0.2 });
      const lampX = LAMP[0] - Math.sin(swing) * 200;
      const shadow = (who, deep) => { // thrown down and away from the candles onto the wallpaper
        if (who.hidden) return;
        const [dx, dy] = [who.x - lampX, who.y - LAMP[1]];
        const far = who.r * 1.5 * 1.12;
        q.save();
        q.globalAlpha *= deep * (1 - lin(0, 0.15, away(who)));
        q.drawImage(shade(who.r), who.x + dx * 0.16 - far, who.y + Math.max(20, dy * 0.18) - far, far * 2, far * 2);
        q.restore();
      };
      const away = (who) => (flight ? flight.go(who) : 0);
      [...big, ...small.filter((k) => k.layer === 0), hung].forEach((who) => shadow(who, 0.5));
      const one = (who) => {
        if (who.hidden) return;
        if (away(who) > 0) { flight.draw(q, who, v); return; }
        virus(q, who.x, who.y, who.r, { ...who, gold: golden(who) });
        if (who.tag) tag(q, who.x, who.y, who.r, who.turn);
      };
      small.filter((k) => k.layer === 0).forEach(one);
      for (const [who, side] of [[BIG.sars, 'left'], [BIG.covid, 'right']]) {
        contact(q, who.x, 754, 300, '#0c0514', 0.75, 0.13);
        q.drawImage(chair(side), who.x - 240, who.y - 330 + 74, 480, 560);
      }
      big.forEach(one);
      // their names on the front of the seats
      for (const [name, who, when] of [['SARS', BIG.sars, m.sars], ['COVID', BIG.covid, m.covid]]) {
        const u = xo(lin(when - 0.12, when + 0.3, t));
        form(q, (z) => z.roundRect(who.x - 118, 640, 236, 72, 6), '#8a5c30', sh(0, 636, 0, 700, '#ffd890', 0.8), sh(0, 716, 0, 676, '#3a1e1a', 0.7));
        if (u > 0) inside(q, box(who.x - 118, 640, 236, 72), (z) => type(z, name, who.x, 698 + 60 * (1 - u), { size: 64, align: 'center', color: '#24101e', sp: 2 }));
      }
      small.filter((k) => k.layer === 1).forEach(one);
      q.drawImage(curtain(-1), IN.x - 40 + 5 * osc(t, 1, 1), IN.y - 10);
      q.drawImage(curtain(1), IN.x + IN.w - 210 + 5 * osc(t, 1, 3), IN.y - 10);
      const lets = 1 - s2(lin(0, 0.1, away(hung))); // it lets go, and its arm slips up to the chandelier
      if (!hung.hidden && lets > 0.02) { const top = [LAMP[0] + 118 * Math.cos(swing) - Math.sin(swing) * 160, 60 + 160 * Math.cos(swing) + 118 * Math.sin(swing)]; form(q, limb([top, [mix(top[0], hung.x, lets), mix(top[1], hung.y - HANGS.r * 0.8, lets)]], [5, 6], 10), TONES.moss[2]); }
      chandelier(q, t, swing);
      one(hung);
      gloom(q, lampX, LAMP[1] + 110, { near: 240, far: 900, a: 0.62, tone: '#38244a' });
      // the line goes past every head
      if (t < m.one + 0.7 && sweep > IN.x - 50 && sweep < IN.x + IN.w + 60) lit(q, [sweep, IN.y], [sweep, IN.y + IN.h], { reach: 190, behind: 1, strength: 0.8 });
    });
    c.drawImage(frame(), -350, -150, W + 700, H + 300);
    // the line itself: past everybody, and then it bends into one ampoule
    const turnsInto = q4(lin(m.drew + 0.1, m.one + 0.42, t));
    if (t > m.so - 0.2 && t < m.them + 0.4) {
      const straight = resample([...Array.from({ length: 30 }, (_, i) => [sweep, mix(IN.y + 12, IN.y + IN.h - 12, i / 29)]), ...Array.from({ length: 30 }, (_, i) => [sweep + 1, mix(IN.y + IN.h - 12, IN.y + 12, i / 29)])], 120);
      const bent = turnsInto > 0 ? morph(straight, smoothRing, turnsInto) : straight;
      const a = lin(m.so - 0.2, m.so, t) * (1 - s2(lin(m.against + 0.1, m.against + 0.7, t)));
      glassAmpoule(c, s2(lin(m.one + 0.2, m.one + 0.6, t)), xo(lin(m.one + 0.3, m.one + 0.9, t)), t);
      line(c, turnsInto > 0 ? [...bent, bent[0]] : [[sweep, IN.y + 10], [sweep, IN.y + IN.h - 10]], { t, w: 5, a, alive: 1 - turnsInto });
    } else if (t >= m.them + 0.4) glassAmpoule(c, 1, 1, t);
    // the lower rail says what they have in common, word after word behind the line
    if (t > m.drew - 0.15) {
      const said = ['THE', 'PART', 'THEY', 'ALL', 'SHARE'].map((w, i) => { const start = m.drew + 0.05 + 0.13 * i; return { w, t: start, e: start + 0.15 }; });
      words(c, t, said, 960, 868, { size: 66, align: 'center', color: '#fff0c8', dur: 0.3 });
    }
  });
  visitor(ctx, t, m, gone);
}
/** You stand in front of it, half in the dark, and look up, first to SARS, then to all the others. gone 0..1 = you have stepped out of the picture */
function visitor(ctx, t, m, gone) {
  const back = q4(lin(m.a - 0.1, m.sars + 0.3, t));
  const [x, y] = [mix(1840, 1690, back) + 26 * s2(lin(m.sars, m.e, t)), 2130 + 60 * (1 - back) + 700 * gone];
  const looks = mix(-0.35, 0.1, s2(lin(m.covid - 0.3, m.covid + 0.5, t))) - 0.3 * s2(lin(m.more, m.all, t));
  personF(ctx, x, y, 1330, { t, look: WHO.you.look, hair: WHO.you.hair, back: 1, away: 1 - 0.1 * Math.abs(looks), nod: 0.25, turn: looks, l: 1, r: 0.05, shade: 1 });
}
/** Where one of them stands on the screen, for the way into the gym: [{ x, y, r, … }] */
export function onScreen(t, s) {
  const { big, small, hung } = family(t, s);
  const v = viewAt(t, s);
  return [...small.filter((k) => k.layer === 0), ...big, ...small.filter((k) => k.layer === 1), hung].map((who) => ({ ...who, x: v.x + who.x * v.k, y: v.y + who.y * v.k, k: v.k }));
}
