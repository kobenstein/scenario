// Rows 1.15 and 1.16: a thick cable across the evening sky, nine parrots on it, and all of them say the same. Behind them a sperm whale comes up without a sound, and it says something of its own.
import {
  art, blob, circlePts, clamp, form, H, halo, lin, limb, memo, mix, osc, plate, prng, q4, rgba, ring, s2, scaled, sh, soft, spline, spring, trace, type, W, widthOf,
} from '../../../../bausatz/index.mjs';
import { box, still } from './s1a_parts.mjs';
import { whale } from './whale.mjs';

const SUN = [1700, 760];
const sky = () => memo('1a parrot sky', () => plate(W + 120, H + 120, (x, y) => clamp(0.08 + 0.55 * (y / H) ** 1.2 + 0.5 * Math.exp(-(((x - SUN[0]) / 760) ** 2) - (((y - SUN[1]) / 360) ** 2))), [[0, '#3a1d66'], [0.25, '#7b2f82'], [0.48, '#cc4f86'], [0.72, '#ff8f6b'], [1, '#ffe3a0']], { grain: 0.26, seed: 31 }));
/** The cable: middle line and half its thickness, near on the left, far on the right */
export const CABLE_LINE = spline([[-160, 930], [240, 868], [700, 770], [1150, 664], [1560, 570], [2060, 470]], 30);
export const cableAt = (x) => { const i = clamp(CABLE_LINE.findIndex(([px]) => px >= x), 1, CABLE_LINE.length - 1); const [a, b] = [CABLE_LINE[i - 1], CABLE_LINE[i]]; const u = clamp((x - a[0]) / (b[0] - a[0])); return { y: mix(a[1], b[1], u), slope: Math.atan2(b[1] - a[1], b[0] - a[0]), r: mix(92, 30, clamp((x + 160) / 2220)) }; };
/** x on the cable, height, coat of feathers */
const BIRDS = [[196, 356, 0], [470, 312, 1], [716, 276, 2], [936, 246, 3], [1132, 220, 0], [1308, 198, 4], [1468, 178, 2], [1614, 161, 1], [1750, 146, 3]];
const FEATHERS = [['#2e8b57', '#c9f29a', '#123f45', '#3b6fd0'], ['#2f6fd0', '#a9e4ff', '#1a2764', '#38b29a'], ['#1d9a9a', '#c6ffe0', '#0f3f58', '#7a4fc0'], ['#7a50c4', '#f0c4ff', '#33205f', '#2f9f8f'], ['#c9cfe6', '#ffffff', '#6d6aa0', '#7a86d6']];

/** A parrot on its feet at 0, 0, 1000 units high with its tail below, looking to the right. jaw 0..1 = beak open, look = how far the head is tipped back */
export function parrot(c, colour, { jaw = 0, look = 0, t = 0, puff = 0, fly = 0, beat = 0 } = {}) {
  const [coat, light, dark, wing] = FEATHERS[colour];
  const rim = (x0, x1, a = 0.85) => sh(x0, -500, x1, -440, '#ffd49a', a);
  const spread = (side, colours, a) => { // a wing out to one side, seen from the front: fly = how far it is out, beat −1..1 = its stroke
    c.save();
    c.translate(side > 0 ? 60 : -90, -560);
    c.scale(side * Math.max(0.02, fly), 1);
    c.rotate(-0.25 - 0.75 * beat);
    form(c, (q) => blob(q, [[-20, -50], [180, -130], [420, -120], [640, -30, 1], [500, 40], [560, 110, 1], [380, 110], [400, 190, 1], [220, 160], [40, 130]]), colours, sh(300, 260, 220, 20, dark, 0.7), sh(300, -190, 260, 0, light, a));
    c.restore();
  };
  if (fly > 0) spread(1, wing, 0.6);
  form(c, (q) => blob(q, [[-130, -260], [-60, -150], [-130, 40], [-196, 150, 1], [-216, 20], [-220, -120]]), wing, sh(-240, 100, -130, 100, dark, 0.7));
  form(c, (q) => blob(q, [[-96, -260], [-20, -170], [-80, 20], [-136, 108, 1], [-160, 0], [-170, -160]]), coat, sh(-200, 60, -100, 20, dark, 0.65));
  for (const x of [-26, 66]) form(c, limb([[x, -60], [x + 10, -6], [x + 44, 6]], [22, 20, 13], 14), '#5b4a66', rim(x + 70, x));
  form(c, (q) => blob(q, [[-60, -700], [80, -706], [180, -560], [206 + puff * 20, -380], [150, -180], [40, -70], [-90, -120], [-176, -300], [-160, -540]]), coat, sh(-240, -200, 20, -340, dark, 0.8), rim(270, 90), sh(120, -40, 60, -220, light, 0.35));
  if (fly < 0.35) {
    form(c, (q) => blob(q, [[-90, -600], [30, -540], [60, -380], [10, -210], [-110, -40, 1], [-190, -220], [-190, -460]]), wing, sh(-220, -100, -40, -300, dark, 0.7), sh(110, -600, -10, -460, light, 0.55));
    for (const [x, y] of [[-30, -300], [-76, -210], [-116, -130]]) form(c, limb([[x - 70, y - 60], [x - 20, y - 20], [x + 34, y - 30]], [3, 10, 3], 14), rgba(light, 0.4));
  }
  if (fly > 0) spread(-1, wing, 0.75);
  c.save();
  c.translate(30, -690);
  c.rotate(-0.55 * look);
  form(c, (q) => blob(q, [[-140, 40], [-150, -100], [-60, -222], [70, -220], [150, -130], [140, 0], [60, 70]]), coat, sh(-190, 0, -20, -60, dark, 0.7), rim(210, 70, 0.8), sh(0, -260, 0, -120, light, 0.55));
  form(c, (q) => blob(q, [[-60, -222], [-130, -300, 1], [-20, -250], [-60, -340, 1], [40, -236]]), wing, sh(-160, -300, 0, -230, dark, 0.4));
  form(c, (q) => blob(q, [[40, -130], [120, -140], [132, -30], [70, 10], [20, -50]]), '#fff1dc', sh(20, 20, 80, -90, '#b98ba6', 0.5));
  form(c, circlePts(74, -86, 21, 24), '#1c1130');
  form(c, circlePts(81, -93, 7, 14), '#ffffff');
  c.save(); // lower beak
  c.translate(110, -20);
  c.rotate(0.75 * jaw);
  form(c, (q) => blob(q, [[-20, -14], [70, -8], [84, 16], [40, 46], [-14, 34]]), '#3b2b46', sh(110, -20, 30, 20, '#ffcf9a', 0.6));
  c.restore();
  form(c, (q) => blob(q, [[90, -132], [180, -116], [226, -50], [222, 30, 1], [176, -14], [104, -18]]), '#55405c', rim(250, 150, 0.9));
  c.restore();
}
/** COPY THAT in a bubble, its tail at x, y */
function says(ctx, x, y, size, u, away = 0, aside = 0.34) {
  if (u <= 0) return;
  const style = { size, font: 'sans', weight: 700, sp: 1 };
  const w = widthOf(ctx, 'COPY THAT', style) + size * 1.3;
  const h = size * 1.95;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(u, u);
  ctx.globalAlpha *= 1 - away;
  form(ctx, [[-size * 0.2, -size * 0.8], [size * 0.75, -size * 0.8], [0, 0]], '#fff5e2');
  form(ctx, (c) => c.roundRect(-w * aside, -size * 0.7 - h, w, h, h * 0.46), '#fff5e2', sh(-w * 0.4, 0, w * 0.2, -h, '#e9a9b4', 0.45));
  type(ctx, 'COPY THAT', -w * aside + size * 0.68, -size * 0.7 - h * 0.31, { ...style, color: '#4a1d56' });
  ctx.restore();
}
const roofs = () => art('1a evening roofs', W + 120, 330, (c) => {
  const random = prng(8);
  for (const [base, colour, light, count] of [[110, '#8a3f78', '#ffa680', 13], [176, '#4d2560', '#f07f7c', 9]]) {
    for (let i = 0; i < count; i++) {
      const [x, w, h] = [(i * (W + 200)) / count - 60, (W / count) * mix(0.9, 1.35, random()), mix(24, 88, random())];
      form(c, [[x, 340], [x, base], [x + w * 0.5, base - h], [x + w, base], [x + w, 340]], colour, sh(x + w + 30, base - 40, x + w * 0.4, base + 40, light, 0.7));
      if (random() > 0.45) form(c, box(x + w * 0.22, base - h - 26, 18, 60), colour, sh(x + w * 0.22 + 30, 0, x + w * 0.22, 0, light, 0.7));
      if (random() > 0.5) for (const dy of [0, 13, 26]) form(c, box(x + w * 0.62 - 26 + dy * 0.6, base - h - 60 + dy, 52 - dy * 1.2, 3), colour);
      if (random() > 0.3) form(c, box(x + w * 0.4, base + 30, 20, 26), '#ffd894');
    }
  }
}, 1);
const twig = () => soft('1a near feather', 420, 420, (c) => {
  form(c, limb([[430, 60], [250, 150], [60, 330]], [16, 11, 3], 30), '#3a1a52', sh(420, 20, 260, 160, '#ff9c78', 0.6));
  for (const [x, y, a] of [[330, 110, 0.5], [250, 150, 2.2], [180, 210, 0.7], [120, 270, 2.4]]) form(c, (q) => blob(q, [[x, y], [x + 70 * Math.cos(a) - 20, y + 70 * Math.sin(a) - 24], [x + 124 * Math.cos(a), y + 124 * Math.sin(a), 1], [x + 70 * Math.cos(a) + 26, y + 70 * Math.sin(a) + 18]]), '#4b2164', sh(x + 120, y - 60, x, y + 40, '#ff9c78', 0.5));
}, 7);
/** The cable alone. morph targets of the ways use its outline too */
const cablePts = () => memo('1a parrot cable', () => { const up = CABLE_LINE.map(([x, y]) => [x, y - cableAt(x).r]); const down = CABLE_LINE.map(([x, y]) => [x, y + cableAt(x).r]); return [...up, ...down.toReversed()]; });
export function wire(ctx, t = 0) {
  const pts = cablePts();
  form(ctx, pts, '#3a2352', sh(900, 1000, 860, 760, '#170c2c', 0.8), sh(840, 560, 880, 730, '#ff9f7e', 0.85), sh(2000, 300, 1300, 700, '#ffc58a', 0.4));
  ctx.save();
  ctx.beginPath();
  trace(ctx, pts);
  ctx.clip();
  // what is printed on it, over and over, runs along
  const word = 'INTERNET';
  for (const [x0, gap] of [[300, 1], [1080, 1]]) {
    let x = x0;
    for (const letter of word) {
      const { y, slope, r } = cableAt(x);
      const size = r * 1.12;
      ctx.save();
      ctx.translate(x, y + size * 0.42);
      ctx.rotate(slope);
      type(ctx, letter, 0, 0, { size, font: 'sans', weight: 800, color: '#ffd9b0', a: 0.92 });
      ctx.restore();
      x += widthOf(ctx, letter, { size, font: 'sans', weight: 800 }) * 0.98 + size * 0.1 * gap;
    }
  }
  // a pulse of the sentence travels in it
  halo(ctx, 100 + ((t * 700) % 2200), 860 - ((t * 700) % 2200) * 0.2, 150, '#8fe4ff', 0.22);
  ctx.restore();
}
/** when = { start, first: the first one speaks, step, rise: the whale, vowel, shut } · here(i) 0..1 = how far bird i has come down to its place, it flies in from above on the right · duck(i) 0..1 = it slips away behind what stands in front of it */
export function row(ctx, t, when, { bubbles = true, here = () => 1, duck = () => 0 } = {}) {
  const up = s2(lin(when.shut + 0.05, when.shut + 0.5, t));
  BIRDS.toReversed().forEach(([x, h, colour], k) => {
    const i = 8 - k;
    const landed = here(i);
    if (landed <= 0) return;
    if (landed < 1) {
      const { y, r } = cableAt(x);
      const v = 1 - (1 - landed) ** 2;
      ctx.save();
      ctx.translate(x + 620 * (1 - v) ** 1.2, y - r * 0.94 - 780 * (1 - v) - 26 * Math.sin(Math.PI * v));
      ctx.rotate(-0.3 * Math.sin(Math.PI * Math.min(1, landed * 1.1)));
      scaled(ctx, 0, 0, h / 1060, (c) => parrot(c, colour, { t, fly: 1 - s2(lin(0.8, 1, landed)), beat: Math.sin(t * 34 + i * 1.3) }));
      ctx.restore();
      return;
    }
    const low = duck(i);
    if (low >= 1) return;
    const { y, slope, r } = cableAt(x);
    const born = when.first + when.step * i;
    const talk = t > born && t < when.shut ? (0.45 + 0.55 * Math.abs(Math.sin((t - born) * 13 + i))) * (t < born + 0.62 || i % 3 === Math.floor(t * 5) % 3 ? 1 : 0.35) : 0;
    const snap = Math.max(0, 1 - lin(when.shut + 0.012 * i, when.shut + 0.07 + 0.012 * i, t));
    const jolt = ring(t - when.shut - 0.05 - 0.012 * i, 5, 8);
    const hop = 0.06 * Math.sin(Math.PI * lin(born - 0.04, born + 0.2, t));
    const foot = y - r * 0.94;
    form(ctx, (c) => blob(c, [[x + 14, foot + 5], [x - h * 0.2, foot + 2 + h * 0.06], [x - h * 0.62, foot + h * 0.17], [x - h * 0.56, foot + h * 0.26], [x - h * 0.06, foot + h * 0.12]]), `rgba(28,10,46,${0.5 * (1 - low)})`); // its shadow on the cable
    ctx.save();
    ctx.translate(x - 0.5 * h * low, foot - h * hop - 5 * Math.abs(jolt) + 0.32 * h * low);
    ctx.rotate(slope * 0.35 + 0.025 * Math.sin(t * 2.2 + i));
    scaled(ctx, 0, 0, h / 1060, (c) => parrot(c, colour, { jaw: Math.max(talk * (t < when.shut ? 1 : 0), 0.9 * snap * (t > when.shut ? 1 : 0)), look: 0.9 * up + 0.18 * hop * 8, t }));
    ctx.restore();
    if (bubbles) {
      const pop = spring(t - born, 2.6, 8);
      const gone = s2(lin(when.shut - 0.55 + 0.03 * i, when.shut - 0.2 + 0.03 * i, t));
      const size = mix(43, 26, i / 8);
      says(ctx, x + h * 0.3, foot - h * 0.98 - (i % 2 ? size * 2.5 : 0), size, clamp(pop, 0, 1.2) * (1 - 0.3 * gone), gone, i === 8 ? 0.72 : 0.34);
    }
  });
}
/** The sky with the whale in it */
export function evening(ctx, t, when) {
  ctx.drawImage(sky(), -60, -60);
  halo(ctx, ...SUN, 620, '#ffd890', 0.7);
  form(ctx, circlePts(SUN[0], SUN[1], 74, 60), '#fff2c4');
  for (const [x, y, long, r, colour] of [[80, 150, 620, 14, '#a83f86'], [900, 96, 760, 18, '#c5508a'], [1260, 330, 640, 12, '#ff9d7c'], [300, 410, 520, 12, '#e06a80']]) form(ctx, limb([[x + 4 * t % 60, y], [x + long * 0.5, y - 10], [x + long, y + 5]], [2, r, 2], 24), colour, sh(x + long, y + 20, x + long * 0.6, y - 10, '#ffc98f', 0.6));
  const come = s2(lin(when.rise, when.vowel - 0.25, t));
  if (come > 0) {
    const y = mix(1330, 318, come) + 7 * Math.sin(t * 1.1);
    whale(ctx, 806 + 30 * come, y, 1760, { t, flip: true, turn: 0.05 - 0.13 * come, swim: 0.7, tone: 'dusk', sun: [0.9, 0.25], jaw: s2(lin(when.vowel - 0.1, when.vowel + 0.1, t)) * (0.7 + 0.3 * Math.sin(t * 9)) });
  }
  ctx.drawImage(roofs(), -60, 806);
  halo(ctx, 1500, 1000, 760, '#ff8a6c', 0.35, { flat: 0.35 });
}
export function parrots(ctx, t, when) {
  evening(ctx, t, when);
  const bounce = BIRDS.reduce((sum, [, h], i) => { const age = t - when.first - when.step * i; return age > 0 ? sum + (h / 356) * ring(age, 1.5, 1.7) : sum; }, 0); // whoever says it hops, and the whole cable swings with it
  ctx.save();
  ctx.translate(0, 9 * bounce);
  wire(ctx, t);
  row(ctx, t, when);
  ctx.restore();
  ownWord(ctx, t, when);
}
/** What the whale says, and the feather close to us. low = px both have sunk */
export function ownWord(ctx, t, when, low = 0) {
  const u = spring(t - when.vowel + 0.04, 1.9, 6);
  if (u > 0.01) {
    const [x, y] = [1742, 214];
    for (const late of [0, 0.25, 0.5]) { // one vowel, and the whole evening rings with it
      const far = (t - when.vowel - late) / 0.7;
      if (far > 0 && far < 1 && low === 0) halo(ctx, x - 200, y + 60, 300 + 1500 * far ** 0.8, '#ffdca0', 0.36 * (1 - far) * clamp(far * 6), { grain: 0 });
    }
    halo(ctx, x, y, 300, '#fff0c0', 0.5 * clamp(u));
    scaled(ctx, x, y, Math.max(0.02, u), (c) => {
      form(c, (q) => { q.arc(0, 0, 138, 0, 6.29); }, '#fff6d8', sh(-150, 150, 40, -40, '#f7c948', 0.6));
      form(c, [[-118, 40], [-190, 96], [-78, 104]], '#fbdc8c');
      type(c, 'a', 0, 70, { size: 270, align: 'center', color: '#3a1a58' });
    });
  }
  if (low < 300) ctx.drawImage(twig(), 1590 + osc(t, 7), 820 + low, 420, 420);
}

/** 1.14 ⇒ 1.15: the surface of the sea pulls itself tight, slice by slice, until it is a cable */
export function surfaceToCable(ctx, u, { before, after, t }, when) {
  if (u <= 0) { before(ctx); return; }
  if (u >= 1) { after(ctx); return; }
  const picture = still(0, before);
  evening(ctx, t, when);
  const on = s2(lin(0.5, 0.95, u));
  if (on > 0) { ctx.save(); ctx.globalAlpha *= on; wire(ctx, t); ctx.restore(); }
  ctx.save();
  ctx.globalAlpha *= 1 - on;
  const count = 640; // narrow enough that the wave has no steps
  for (let i = 0; i < count; i++) {
    const x = (i / count) * W;
    const { y, r } = cableAt(x + 12);
    const own = q4(lin(0.16 * Math.abs(i / count - 0.5), 0.86 + 0.12 * Math.abs(i / count - 0.5), u));
    const [mid, high] = [mix(H / 2, y, own) + 26 * Math.sin(Math.PI * own) * Math.sin((x / W) * 60 + t * 5), mix(H + 4, 2 * r, own)];
    ctx.drawImage(picture, (i / count) * picture.width, 0, picture.width / count, picture.height, x, mid - high / 2, W / count + 1, high);
  }
  ctx.restore();
  // the birds fly in and land, one after the other, the nearest first
  row(ctx, t, when, { bubbles: false, here: (i) => lin(0.3 + 0.034 * i, 0.58 + 0.034 * i, u) });
  ctx.drawImage(twig(), 1590 + osc(t, 7), 820 + 400 * (1 - q4(lin(0.45, 0.88, u))), 420, 420);
}
