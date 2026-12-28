// The sea of part 1a: rows 1.07 (they sleep upright and click), 1.10 (the stage of the interview clip), 1.11 (one click opens and is two vowels) and 1.14 (from below against the light).
import {
  art, at, blob, circlePts, clamp, form, H, halo, limb, lin, memo, mix, mixHex, orbIn, osc, plate, prng, q4, rgba, s2, sh, soft, trace, type, W, widthOf, withUnit, xo,
} from '../../../../bausatz/index.mjs';
import { GOLD } from './look.mjs';
import { dust, shaft } from './s1a_parts.mjs';
import { whale, whaleBelow } from './whale.mjs';

// ── water ──
const SEA = { h: 3400 };
/** The colour of the sea from its surface down to where nothing arrives */
const depths = () => memo('1a depths', () => plate(990, SEA.h / 2, (x, y) => clamp((y * 2) / SEA.h + 0.05 * Math.sin(x * 0.006) - 0.1 * Math.exp(-(((x - 560) / 330) ** 2)) * Math.exp(-y / 700)), [
  [0, '#59c3d6'], [0.07, '#2f86c4'], [0.2, '#1f3fae'], [0.45, '#14286f'], [0.7, '#0b1746'], [1, '#050a26'],
], { grain: 0.12, step: 8, seed: 4 }));
/** Fills the picture with water. depth = px below the surface of its upper edge */
export function water(ctx, depth) {
  const y = clamp(depth, 0, SEA.h - H - 60);
  ctx.drawImage(depths(), 0, y / 2, 990, H / 2 + 20, -30, -20, W + 60, H + 40);
}
/** Sunlight that falls down through the water in slanted lanes. a 0..1, from = where they start on the screen */
export function rays(ctx, t, a, { from = -60, low = 980, lean = 150, count = 9, seed = 5, colour = '#9ae4ee' } = {}) {
  if (a <= 0.01) return;
  const random = prng(seed * 911);
  for (let i = 0; i < count; i++) {
    const [x, wide, pace, reach] = [random() * W * 1.1 - 100, mix(30, 150, random()), mix(0.3, 0.8, random()), mix(0.5, 1, random())];
    const bright = Math.round(a * (0.55 + 0.45 * Math.sin(t * pace + i * 2.4)) * 20) / 20;
    const drift = 14 * Math.sin(t * 0.3 + i);
    shaft(ctx, [[x + drift, from], [x + wide + drift, from], [x + wide * 1.9 + lean + drift, low], [x + lean - wide * 0.6 + drift, low]], [x, from], [x + lean * reach, from + (low - from) * reach], colour, 0.34 * bright);
  }
}
/** Bits that sink through the light */
export const specks = (ctx, t, a = 0.5, colour = '#a9dcec') => dust(ctx, t, { seed: 41, count: 70, from: [-40, -60, 2000, 1160], fly: [26, 60], life: 7, sway: 22, size: [1.2, 4], colour, a, swell: 1.1 });

/** A bubble of air: a bright rim, a glint, nothing inside. tail 0..1 makes it a speech bubble */
export function airBubble(ctx, x, y, r, { a = 1, rim = '#d9fbff', tail = 0, wobble = 0, t = 0, side = 1 } = {}) {
  if (r < 0.6 || a <= 0.01) return;
  const outline = circlePts(0, 0, 1, 44).map(([px, py]) => {
    const angle = Math.atan2(py, px);
    const swell = 1 + wobble * Math.sin(angle * 2 + t * 5) * 0.06 + wobble * Math.sin(angle * 3 - t * 3.4) * 0.03;
    const spike = tail * 0.62 * Math.exp(-(((angle - (side > 0 ? 2.2 : 0.95)) / 0.17) ** 2));
    return [x + px * r * swell * (1 + spike), y + py * r * swell * (1 + spike)];
  });
  ctx.save();
  ctx.globalAlpha *= a;
  form(ctx, (c) => trace(c, outline), rgba('#bdf3ff', 0.09), orbIn(x, y, r * 1.06, rim, 0.75, 3.4), sh(x - r, y - r, x - 0.1 * r, y - 0.1 * r, rim, 0.32));
  ctx.strokeStyle = rgba(rim, 0.85);
  ctx.lineWidth = Math.max(1.1, r * 0.035);
  ctx.beginPath();
  trace(ctx, outline);
  ctx.stroke();
  if (r > 7) form(ctx, limb([[x - 0.62 * r, y - 0.2 * r], [x - 0.5 * r, y - 0.5 * r], [x - 0.2 * r, y - 0.66 * r]], [r * 0.03, r * 0.075, r * 0.03], 14), '#ffffff');
  ctx.restore();
}

const kelp = (i) => soft(`1a kelp ${i}`, 620, 900, (c) => {
  const random = prng(60 + i * 17);
  for (let k = 0; k < 6; k++) {
    const x = 60 + k * 92 + random() * 30;
    const [high, lean, wave] = [mix(420, 860, random()), mix(-60, 90, random()), random() * 7];
    const stem = Array.from({ length: 12 }, (_, m) => [x + lean * (m / 11) ** 1.6 + 16 * Math.sin(m * 0.8 + wave), 910 - (high * m) / 11]);
    form(c, limb(stem, [13, 10, 5], 40), '#04102a');
    stem.slice(1, 11).forEach(([sx, sy], m) => form(c, (q) => blob(q, [[sx, sy + 12], [sx + (m % 2 ? 62 : -62), sy - 14], [sx + (m % 2 ? 112 : -112), sy - 62], [sx + (m % 2 ? 48 : -48), sy - 44]]), '#04102a', sh(sx, sy - 60, sx, sy, '#1c5f86', 0.35)));
  }
}, 14);

// ── 1.07 · five of them asleep ──
/** [x, y, length, tone, phase], far ones first */
const SLEEPERS = [[1742, 268, 330, 'deep', 1], [1500, 352, 450, 'deep', 2.6], [1212, 438, 610, 'deep', 4.1], [812, 548, 860, 'sea', 0.4], [92, 690, 1560, 'deep', 3.2]];
const SPEAKER = SLEEPERS[3];
/** The mouth of the one that clicks, and the row its clicks fly along */
export const CLICKS = { x: SPEAKER[0] + 60, y: 196, pace: 330 };
/** Seconds at which a click leaves it: one, two, three-four, and again */
const PATTERN = [0, 0.44, 0.88, 1.06];
export const clicksSince = (start, t) => {
  const list = [];
  for (let round = 0; start + round * 1.62 < t && round < 8; round++) PATTERN.forEach((late, i) => { const born = start + round * 1.62 + late; if (born < t) list.push({ born, strong: i !== 3 }); });
  return list;
};
/** One click on its way: a short bright stroke, standing upright */
export function click(ctx, x, y, high, a, wide = 7) {
  if (a <= 0.01) return;
  halo(ctx, x, y, high * 1.15, '#8fe0ff', Math.round(a * 10) / 25, { flat: 1 });
  form(ctx, (c) => c.roundRect(x - wide / 2, y - high / 2, wide, high, wide / 2), rgba('#f2fdff', a));
}
export function sleepers(ctx, t, { start, words }, { bg = true, dy = 0, clicks = true } = {}) {
  if (bg) water(ctx, 1180);
  ctx.save();
  ctx.translate(0, dy);
  halo(ctx, 1080, -120, 1000, '#5fb7e0', 0.42, { grain: 0 });
  rays(ctx, t, 0.8 * lin(700, 60, dy), { from: -60 - Math.max(0, dy), low: 1080, lean: 60, count: 11, seed: 8 }); // however far we have sunk, they come in at the upper edge
  for (const [x, y, long, tone, phase] of SLEEPERS) {
    const near = long / 900;
    const loose = tone === 'sea' ? 1 : 1.9; // the one that clicks keeps its mouth where the clicks leave it
    const [px, py, turn] = [x + osc(t, 9 * near * loose, phase), y + 10 * near * loose * Math.sin(t * 0.9 + phase), Math.PI / 2 + 0.03 * loose * Math.sin(t * 0.6 + phase)];
    // what stands in the light throws a lane of darkness into the depth
    form(ctx, [[px - long * 0.1, py - long * 0.2], [px + long * 0.13, py - long * 0.2], [px + long * 0.3, H + 80 - dy], [px - long * 0.16, H + 80 - dy]], null, sh(px, py - long * 0.1, px + long * 0.05, py + long * 1.1, '#050b2a', 0.6, 1.2));
    whale(ctx, px, py, long, { turn: near > 1.5 ? -turn : turn, flip: near > 1.5, t: t + phase, swim: 0.25, beat: 0.8, sun: [0.12, -1], tone, lit: 1 });
  }
  if (clicks) {
    for (const { born, strong } of clicksSince(start, t)) {
      const age = t - born;
      const far = age / (strong ? 1.5 : 1.1); // its sound runs through the whole sea and lights the sleepers up for a moment
      if (far < 1) halo(ctx, SPEAKER[0] + 60, 240, 260 + 1250 * far ** 0.7, '#4fb4e6', (strong ? 0.34 : 0.22) * clamp(age * 8) * (1 - far) ** 1.3, { grain: 0 });
      const x = CLICKS.x + CLICKS.pace * age;
      click(ctx, x, CLICKS.y + 3 * Math.sin(age * 3), mix(30, strong ? 104 : 74, xo(age * 2.4)), clamp(age * 9) * (1 - lin(1300, 1900, x)));
      if (age < 0.3) halo(ctx, SPEAKER[0] + 10, 176, 150, '#c8f4ff', 0.5 * clamp(age / 0.1) * (1 - age / 0.3));
    }
  }
  specks(ctx, t, 0.55);
  ctx.drawImage(kelp(0), 1500 + osc(t, 12, 1), 560, 620, 900);
  ctx.restore();
  // the subtitle writes down what we understood of it
  if (words) {
    const style = { size: 44, font: 'sans', weight: 600, sp: 1.5 };
    const one = widthOf(ctx, '[CLICK]', style);
    const [gap, y] = [26, 846];
    const total = 3 * one + 2 * gap;
    const shown = at(t, words[0] - 0.12, 0.25, s2);
    ctx.save();
    ctx.globalAlpha *= shown;
    form(ctx, (c) => c.roundRect(960 - total / 2 - 34, y - 56, total + 68, 78, 6), 'rgba(4,7,20,0.86)');
    words.forEach((said, i) => type(ctx, '[CLICK]', 960 - total / 2 + i * (one + gap), y, { ...style, color: '#ffffff', a: at(t, said, 0.14, s2) }));
    ctx.restore();
  }
}

// ── 1.10 · the stage of clip C1 ──
export const CARD = { x: 980, y: 250, w: 760, h: 430 };
/** The water behind the card, two whales pass far away. glow 0..1 = the light of the card on all of it */
export function clipWater(ctx, t, glow = 1) {
  water(ctx, 1500);
  halo(ctx, 420, -160, 900, '#3f7fd0', 0.4, { grain: 0 });
  rays(ctx, t * 2.4, 0.5, { low: 900, lean: 90, count: 7, seed: 3, colour: '#6fb4e6' });
  const go = t - 106;
  whale(ctx, 1620 - 78 * go, 880 + 16 * Math.sin(t * 0.9), 620, { t: t + 2, tone: 'deep', sun: [-0.1, -1], lit: 0.8, turn: 0.05 + 0.02 * Math.cos(t * 0.9), beat: 2 });
  whale(ctx, 680 - 46 * go, 392 + 20 * Math.sin(t * 0.8), 1060, { t, tone: 'deep', sun: [0.7, -0.5], lit: 0.9, turn: -0.03 + 0.02 * Math.cos(t * 0.8), beat: 1.8 });
  // air that got away from the big one climbs past it
  for (let i = 0; i < 9; i++) {
    const age = (((go * 0.36 + i * 0.37) % 1) + 1) % 1;
    airBubble(ctx, 150 + 62 * i + 16 * Math.sin(go * 2.6 + i * 2) - 34 * go, 760 - 760 * age, mix(5, 15, (i * 0.31) % 1) * mix(0.7, 1.3, age), { a: 0.8 * Math.sin(Math.PI * age), wobble: 1, t: t + i });
  }
  halo(ctx, CARD.x + CARD.w / 2, CARD.y + CARD.h / 2, 760, '#7fb6e8', 0.36 * glow, { flat: 0.7 });
  specks(ctx, t, 0.5);
}
/** Paints the whole picture around the interview: tile = one frame of it */
export function stageC1(ctx, t, tile) {
  clipWater(ctx, t);
  form(ctx, (c) => c.roundRect(CARD.x + 10, CARD.y + 18, CARD.w + 12, CARD.h + 12, 10), 'rgba(3,8,32,0.55)');
  form(ctx, (c) => c.roundRect(CARD.x - 12, CARD.y - 12, CARD.w + 24, CARD.h + 24, 10), '#e9dfc8', sh(0, CARD.y + CARD.h + 14, 0, CARD.y + 200, '#9a8f9c', 0.6));
  if (tile) ctx.drawImage(tile, CARD.x, CARD.y, CARD.w, CARD.h);
  ctx.drawImage(kelp(1), 1450 + 20 * Math.sin(t * 1.3), 610, 620, 900);
}

// ── 1.11 · one click, close up ──
const FLOOR = 690;
const sand = () => memo('1a sea floor', () => art('1a sea floor', W + 120, H - FLOOR + 60, (c) => {
  form(c, (q) => blob(q, [[-20, 26], [400, 14], [900, 30], [1500, 12], [2080, 30], [2080, 470], [-20, 470]], { k: 0.7 }), '#0f2350', sh(0, 0, 0, 340, '#2c5a86', 0.45), sh(0, 470, 0, 120, '#050d2c', 0.9));
  const random = prng(5);
  for (let i = 0; i < 120; i++) {
    const [u, x] = [random() ** 1.5, random() * 2080];
    const y = mix(34, 440, u);
    const long = mix(30, 230, u) * mix(0.6, 1.3, random());
    form(c, limb([[x - long, y], [x, y - mix(1, 7, u)], [x + long, y + 1]], [0.6, mix(1, 5, u), 0.6], 14), random() > 0.5 ? 'rgba(98,150,190,0.3)' : 'rgba(3,9,34,0.42)');
  }
}));
/** The two openings: outlines around [x, y], u 0..1 from a stroke to the full shape */
const ROUND = { x: 662, y: 372, rx: 226, ry: 236 };
const SLIM = { x: 1258, y: 372, rx: 104, ry: 240 };
const openingPts = ({ x, y, rx, ry }, u) => Array.from({ length: 120 }, (_, i) => { const a = (i / 120) * 6.2832 - Math.PI / 2; return [x + mix(5, rx, u) * Math.cos(a), y + mix(112, ry, u) * Math.sin(a)]; });
/** when = { start: the card has shrunk, a: the round vowel, i: the slim one } */
export const vowelState = (t, { a, i }) => ({ round: at(t, a - 0.22, 0.6), leave: s2(lin(i - 0.38, i - 0.02, t)), slim: at(t, i - 0.08, 0.55) });
export function vowels(ctx, t, when, { shapes = true } = {}) {
  const { round, leave, slim } = vowelState(t, when);
  water(ctx, 2050);
  rays(ctx, t, 0.35, { low: 800, count: 6, seed: 4, colour: '#4f8fc8' });
  whale(ctx, 1760 - 20 * (t - 111), 180, 560, { t, tone: 'deep', sun: [-1, 0.3], lit: 0.7 });
  ctx.drawImage(sand(), -60, FLOOR);
  if (!shapes) return;
  const both = [
    { shape: { ...ROUND, x: mix(960, ROUND.x, round) }, u: round, letter: 'a', size: 420, base: 0.24 },
    { shape: { ...SLIM, x: mix(mix(960, ROUND.x, round) + 40, SLIM.x, leave) }, u: slim * leave, letter: 'i', size: 380, base: 0.31 },
  ];
  // light on the ground: the opening, thrown towards us, with its letter as a shadow in it
  both.forEach(({ shape, u, letter, size }, n) => {
    if (u < 0.02) return;
    const push = n ? 150 : -170;
    const thrown = (px, up) => [shape.x + px * mix(1, 1.75, up) + push * up, FLOOR + 30 + 300 * up];
    halo(ctx, shape.x, shape.y, 620 * u + 120, GOLD.base, 0.42 * u);
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    form(ctx, [thrown(-shape.rx * u, 0), thrown(shape.rx * u, 0), thrown(shape.rx * u, 1.25), thrown(-shape.rx * u, 1.25)], null, sh(shape.x, FLOOR - 40, shape.x + push, FLOOR + 380, '#e2ac58', 0.72 * u, 1.1));
    ctx.restore();
    ctx.save();
    ctx.globalAlpha *= 0.62 * s2(lin(0.4, 0.95, u));
    ctx.transform(1.3, 0, -push / 330, -0.86, shape.x + push * 0.14, FLOOR + 46);
    withUnit(1, () => type(ctx, letter, 0, 0, { size: size * 0.86, align: 'center', color: '#0a1540' }));
    ctx.restore();
  });
  both.forEach(({ shape, u, letter, size, base }, n) => {
    const pts = openingPts(shape, u);
    const a = n ? clamp(leave * 6) : 1;
    if (a <= 0) return;
    ctx.save();
    ctx.globalAlpha *= a;
    halo(ctx, shape.x, shape.y, 200 + 130 * u, '#fff0c0', 0.6);
    form(ctx, pts, '#fff6d8', orbIn(shape.x, shape.y, 250, GOLD.base, 0.55 * u, 2.2), sh(shape.x, shape.y + 250, shape.x, shape.y - 20, GOLD.base, 0.5 * u));
    const grown = s2(lin(0.35, 0.9, u));
    if (grown > 0) { // the letter stands in the light like somebody in a doorway
      ctx.save();
      ctx.beginPath();
      trace(ctx, pts);
      ctx.clip();
      type(ctx, letter, shape.x, shape.y + size * base + (1 - grown) * 300, { size, align: 'center', color: '#101a4a' });
      ctx.restore();
    }
    ctx.restore();
  });
  const word = at(t, when.a, 0.4);
  if (word > 0) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(560, 742, 800, 120);
    ctx.clip();
    type(ctx, 'VOWELS', 966, 852 + 110 * (1 - word), { size: 116, sp: 10, align: 'center', color: '#f7ecd0' });
    ctx.restore();
  }
  specks(ctx, t, 0.6, '#f0dcae');
  ctx.drawImage(kelp(0), -190 + osc(t, 12, 3), 470, 620, 900);
}
/** The outlines of both openings at t, for the way into the photograph */
export const openings = (t, when) => { const { round, slim, leave } = vowelState(t, when); return [openingPts({ ...ROUND, x: mix(960, ROUND.x, round) }, round), openingPts({ ...SLIM, x: mix(960, SLIM.x, leave) }, slim * leave)]; };

/** 1.10 ⇒ 1.11: the card draws together to one bright stroke, a single click. The water stays, the ground of the sea comes up below it */
export function cardToClick(ctx, u, { before, after, t }) {
  const rise = q4(u);
  if (u <= 0) { before(ctx); return; }
  before(ctx);
  ctx.save(); // where the card hung there is water now
  ctx.beginPath();
  ctx.rect(CARD.x - 20, CARD.y - 20, CARD.w + 60, CARD.h + 70);
  ctx.clip();
  clipWater(ctx, t, 1 - u);
  ctx.restore();
  ctx.save(); // the new depth rises from below
  ctx.beginPath();
  const edge = mix(H + 60, -160, rise);
  trace(ctx, [...Array.from({ length: 41 }, (_, i) => [-60 + i * 51, edge + 40 * Math.sin(i * 0.5 + u * 5) + 26 * Math.sin(i * 1.1 - u * 3)]), [W + 60, H + 60], [-60, H + 60]]);
  ctx.clip();
  after(ctx);
  ctx.restore();
  if (u >= 0.999) return;
  const lid = s2(lin(0, 0.86, u));
  const on = s2(lin(0, 0.72, u));
  const [x, y] = [mix(CARD.x + CARD.w / 2, 960, on), mix(CARD.y + CARD.h / 2, 372, on)];
  const [w, h] = [mix(CARD.w + 24, 10, lid ** 0.8), mix(CARD.h + 24, 224, lid)];
  halo(ctx, x, y, 200 + w * 0.5, '#fff0c0', 0.6 * lid);
  ctx.save();
  ctx.globalAlpha *= 1 - lin(0.93, 1, u);
  ctx.beginPath();
  ctx.roundRect(x - w / 2, y - h / 2, w, h, Math.min(w / 2, mix(10, 60, lid)));
  ctx.clip();
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(w / (CARD.w + 24), h / (CARD.h + 24));
  ctx.translate(-CARD.x - CARD.w / 2, -CARD.y - CARD.h / 2);
  before(ctx);
  ctx.restore();
  ctx.fillStyle = rgba('#fff6d8', s2(lin(0.25, 0.8, u)));
  ctx.fillRect(-60, -60, W + 120, H + 120);
  ctx.restore();
}

// ── 1.14 · from below ──
const LIGHT = [1060, 250];
const surface = () => memo('1a surface from below', () => plate(W + 120, H + 80, (x, y) => {
  const [dx, dy] = [x - 60 - LIGHT[0], (y - 40 - LIGHT[1]) * 1.12];
  const r = Math.hypot(dx, dy);
  const a = Math.atan2(dy, dx);
  const net = Math.sin(r * 0.03 + 3 * Math.sin(a * 5) + 2 * Math.sin(a * 11 + r * 0.01)) * Math.exp(-r / 520);
  return clamp(1.02 * Math.exp(-((r / 560) ** 1.25)) + 0.1 * net + 0.05);
}, [[0, '#062b4c'], [0.18, '#0b5470'], [0.45, '#1f9aa4'], [0.75, '#7fdcc9'], [1, '#f2fbd8']], { grain: 0.24, step: 4, seed: 9 }));
/** tail, nose, half widths down there and up there, phase. The last one is right above us */
const TOWERS = [
  { tail: [1560, 90], nose: [1290, 176], wide: [46, 34], hue: 0.34 }, { tail: [760, 60], nose: [930, 180], wide: [56, 36], hue: 0.3 }, { tail: [1650, 700], nose: [1270, 400], wide: [108, 58], hue: 0.14 },
  { tail: [1010, 900], nose: [1050, 470], wide: [122, 62], hue: 0.1 }, { tail: [150, 830], nose: [760, 330], wide: [236, 86], hue: 0 },
];
/** They climb towards the light, stroke by stroke: how far the fluke swings and how far the body has come */
function swims(t, i, start) {
  const { tail, nose, wide } = TOWERS[i];
  const [beat, long] = [t * 2.1 + i * 1.7, Math.hypot(nose[0] - tail[0], nose[1] - tail[1])];
  const way = long * (0.024 * (t - start - 1.4) + 0.007 * Math.sin(beat * 2));
  return { sway: wide[0] * 0.34 * Math.sin(beat), shift: [(way * (nose[0] - tail[0])) / long, (way * (nose[1] - tail[1])) / long] };
}
/** Speech bubbles: from which whale, where they stand, how large. The largest stays the longest */
const SPEECH = [[3, [1130, 350], 74], [2, [1400, 250], 92], [1, [820, 200], 66], [4, [560, 200], 128], [0, [1240, 110], 50]];
/** when = { pops: seconds at which one after the other bursts } */
export function fromBelow(ctx, t, { start, pops }, { bubbles = true } = {}) {
  ctx.drawImage(surface(), -60 + osc(t, 8), -40 + osc(t, 6, 2));
  // the light breaks into beams that wander
  for (let i = 0; i < 11; i++) {
    const a = i * 0.571 + 0.07 * Math.sin(t * 1.3 + i) + 0.07 * (t - 123);
    const [c, s] = [Math.cos(a), Math.sin(a)];
    const wide = 0.045 + 0.02 * Math.sin(t * 0.9 + i * 2);
    shaft(ctx, [LIGHT, [LIGHT[0] + 1700 * Math.cos(a - wide), LIGHT[1] + 1700 * Math.sin(a - wide)], [LIGHT[0] + 1700 * Math.cos(a + wide), LIGHT[1] + 1700 * Math.sin(a + wide)]], [LIGHT[0] + 90 * c, LIGHT[1] + 90 * s], [LIGHT[0] + 1000 * c, LIGHT[1] + 1000 * s], '#c9f7dc', 0.3 + 0.1 * Math.round(3 * Math.sin(t * 0.8 + i)) / 3);
  }
  TOWERS.forEach(({ tail, nose, wide, hue }, i) => {
    const { sway, shift } = swims(t, i, start);
    whaleBelow(ctx, [tail[0] + shift[0] + osc(t, 8, i), tail[1] + shift[1] + osc(t, 6, i + 3)], [nose[0] + shift[0] * 0.8 + osc(t, 4, i), nose[1] + shift[1] * 0.8], wide, { colour: mixHex('#052341', '#2b8f9c', hue), rim: '#a4f2dd', sway });
  });
  if (bubbles) {
    SPEECH.forEach(([who, spot, r], i) => {
      const { nose } = TOWERS[who];
      const born = start + 0.12 * i;
      const up = at(t, born, 0.9);
      const gone = t - pops[i];
      const [x, y] = [mix(nose[0], spot[0], up) + osc(t, 9, i * 2), mix(nose[1], spot[1], up) + osc(t, 7, i + 5) - 7 * (t - born)];
      if (gone < 0) airBubble(ctx, x, y, r * Math.max(0.02, up) * (1 + 0.1 * s2(lin(-0.16, 0, gone))), { rim: '#f4fff0', tail: 1, side: nose[0] < spot[0] ? 1 : -1, wobble: 1, t: t + i });
      else if (gone < 0.6) {
        const v = xo(gone / 0.6);
        ctx.save();
        ctx.globalAlpha *= 1 - s2(gone / 0.6);
        for (let k = 0; k < 13; k++) { const a = k * 0.4833 + i; const reach = r * (0.95 + 0.75 * v * (0.7 + 0.3 * Math.sin(k * 2.7))); airBubble(ctx, x + reach * Math.cos(a), y + reach * Math.sin(a) - 30 * v, r * mix(0.05, 0.13, (k * 0.37) % 1), { rim: '#f4fff0' }); }
        ctx.strokeStyle = rgba('#f4fff0', 0.5 * (1 - v));
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(x, y, r * (1 + 0.4 * v), 0, 6.2832);
        ctx.stroke();
        ctx.restore();
      }
    });
  }
  dust(ctx, t, { seed: 71, count: 46, from: [200, 200, 1500, 820], fly: [60, -240], life: 4, sway: 20, size: [2, 7], colour: '#d6f9e8', a: 0.5 });
}
