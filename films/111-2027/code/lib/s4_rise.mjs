// 4.25 to 4.27 · You stand between hedges, and the camera goes up: the hedges write SLOW, and you are the dot in the middle of the O. Then the sun rises and gilds every edge up to the horizon, and in front of the word the flowers open: BEST NEWS OF 2027. In 4.27 the hedges sink, the camera comes down into the O, and there the planes wait for the ducks.
// The garden itself: s4_garden.mjs. Metres, you stand at (0, 0, 0). The camera already belongs to the end of the corridor in 4.24, so that one movement leads from there up into the sky.
import { art, canvas, clamp, form, glide, H, halo, lin, memo, mix, mixHex, P, personF, prng, rgba, s2, sh, W, widthOf } from '../../../../bausatz/index.mjs';
import { eye } from './eye.mjs';
import { timesOf } from './passage.mjs';
import { CAST } from './people.mjs';
import { crossing, crossingPlan, LOW, SUN_AT, tarmac, yourShadow } from './s4_crossing.mjs';
import { DAWN, garden, HIGH, layFlat, SUNRISE } from './s4_garden.mjs';
import { type } from './s3_teile.mjs';
import { snapshot } from './s4_tiles.mjs';

const TALL = 1.75;

export function risePlan(s) {
  const start = s.r('4.25');
  const sun = s.r('4.26');
  return { start, back: start - 0.84, up: start + 0.08, slow: s.w('are slow') + 0.28, sun, best: s.w('best'), news: s.w('news'), of: s.w('in twenty'), year: s.w('twenty-seven'), end: s.r('4.27'), next: crossingPlan(s) };
}
/** First it goes back until you are small, then up over the hedges, and when the sun comes it sinks until the horizon is in the picture. In 4.27 it comes down into the O, to the height of a duck. Heights and distances as logarithms, so that the way looks even */
export function riseCamera(t, p) {
  const at = (height, far, cy, f, x = 0, z = 0) => [Math.log(height), Math.log(far), cy, f, x, z];
  const [height, far, cy, f, x, z] = glide(t, [
    [p.back, at(1.737, 3.7, 470, 1100)],
    [p.up - 0.1, at(1.8, 5.2, 470, 1100)],
    [p.up + 0.22, at(4.3, 6.5, 262, 1080, -0.05)], // over the front hedge of the O; your feet stay in the picture
    [p.slow + 0.1, at(37, 33.8, -346, 900, -2)],
    [p.sun - 0.4, at(37.8, 34.5, -346, 900, -2)],
    [p.sun + 0.85, at(18.9, 34.2, 172, 900, -1.4, -9.5)], // from here on it comes slowly nearer over the garden
    [p.next.dive, at(16.4, 30.2, 172, 900, -1.4, -9.5)],
    [p.next.low, at(LOW.height, LOW.far, LOW.cy, LOW.f, LOW.x)],
    [p.next.end + 0.6, at(LOW.height, LOW.far - 0.1, LOW.cy, LOW.f, LOW.x)],
  ]);
  return Object.assign(eye({ at: [x, Math.exp(height), z - Math.exp(far)], f, cy, near: 0.05 }), { cy });
}
/** The same camera, `lift` metres higher over a world that has risen by as much */
const lifted = (see, lift) => Object.assign(([x, y, z]) => see([x, y - lift, z]), { at: [see.at[0], see.at[1] + lift, see.at[2]], f: see.f, near: see.near });

/** The words lie on the lawn as beds of flowers: a low edge of clipped box, and inside of it one blossom beside the other. All in metres, left = how far the first letter stands from the left edge of its bed, high = how high the blossoms stand */
const BED = { z1: -13.7, deep: 5.6, k: 56, wide: 17.6, size: 3.85, left: 2.1, high: 0.3 };
/** The gardener has laid the letters out for somebody who looks down from the camera: towards the back they fan out, so that from up there every one of them stands upright. Without it the last 7 leans over so far that it reads as a 1. from = [x, z] of the camera while the words are read, still = how deep in the bed nothing moves, share 0..1 = how much of the lean is taken back */
const FAN = { from: [-1.4, -40.2], still: 2.6, share: 0.85 };
const STYLE = { size: 100, font: 'sans', weight: 800, sp: 6 }; // every letter has its own bed, so there is lawn between them
/** Every word and where it begins, in metres: the line and its shadow have their middle in front of the O */
function words(ctx) {
  const long = ['BEST', 'NEWS', 'OF', '2027'].map((word) => [word, (widthOf(ctx, word, STYLE) / STYLE.size) * BED.size]);
  const gap = 0.3 * BED.size;
  let x = -1 - (long.reduce((sum, [, wide]) => sum + wide, 0) + 3 * gap) / 2;
  return long.map(([word, wide]) => { const at = x; x += wide + gap; return [word, at, wide]; });
}
/** Is this place inside of a letter? x to the right and z towards us, from the far left corner of the bed */
const letterAt = (word) => memo(`letters of the bed ${word}`, () => {
  const [fine, taller] = [40, 1.46]; // the letters are longer than usual: seen at an angle they look right again
  const [w, h] = [Math.round(BED.wide * fine), Math.round(BED.deep * fine)];
  const [, c] = canvas(w, h);
  const [, start] = words(c).find(([name]) => name === word);
  const axis = FAN.from[0] - (start - BED.left); // where the camera looks straight ahead, seen from the left edge of this bed
  const away = (z) => BED.z1 - z - FAN.from[1]; // metres in front of the camera
  const wider = (z) => 1 + FAN.share * (away(z) / away(FAN.still) - 1);
  c.scale(1, taller);
  type(c, word, BED.left * fine, (4.62 / taller) * fine, { ...STYLE, size: BED.size * fine, sp: (STYLE.sp / STYLE.size) * BED.size * fine, color: '#ffffff' });
  const { data } = c.getImageData(0, 0, w, h);
  return (x, z) => {
    const [i, j] = [Math.round((axis + (x - axis) / wider(z)) * fine), Math.round(z * fine)];
    return i >= 0 && i < w && j >= 0 && j < h && data[(j * w + i) * 4 + 3] > 127;
  };
});
const ROUND = Array.from({ length: 14 }, (_, i) => [Math.cos((i / 7) * Math.PI), Math.sin((i / 7) * Math.PI)]);
/** The bed without its blossoms: its shadow on the lawn, the edge of clipped box and the leaves between the letters' edges */
const GREEN = ['#14234e', '#1d4a5e', '#33745f', '#7fb45e', '#ece596'];
const bed = (word) => art(`flower bed ${word}`, BED.wide * BED.k, BED.deep * BED.k, (c) => {
  const { k, deep, wide } = BED;
  const inside = letterAt(word);
  const random = prng(2026);
  const drops = GREEN.map(() => []);
  const [shadow, earth] = [[], []];
  for (let i = 0; i < 36700; i++) {
    const [x, z, lie, chance] = [random() * wide, random() * deep, random(), random()];
    if (inside(x, z)) { // young leaves under the blossoms
      if (chance < 0.4) shadow.push([x - 0.24 * lie, z + 0.46 * lie, 0.13]); // from the foot of the box to the end of its shadow, without a gap
      drops[chance < 0.5 ? 0 : chance < 0.9 ? 1 : 2].push([x, z, 0.15 + 0.08 * lie, lie * 40]);
      continue;
    }
    const reach = [0.05, 0.1, 0.15, 0.2].find((far) => ROUND.some(([dx, dz]) => inside(x + dx * far, z + dz * far)));
    if (!reach) continue;
    shadow.push([x - 0.24 * lie, z + 0.46 * lie, 0.12], [x - 0.24, z + 0.46, 0.12]);
    if (reach > 0.16) {
      if (chance < 0.6) earth.push([x, z, 0.05 + 0.04 * lie]);
      continue;
    }
    const [dx, dz] = ROUND.reduce(([sx, sz], [rx, rz]) => (inside(x + rx * reach * 1.4, z + rz * reach * 1.4) ? [sx - rx, sz - rz] : [sx, sz]), [0, 0]); // away from the letter
    const facing = (0.42 * dx - 0.91 * dz) / (Math.hypot(dx, dz) || 1); // 1 = this side of the box looks at the sun
    drops[Math.round(clamp(1.25 + 1.75 * facing + 1.4 * (chance - 0.5), 0, 4))].push([x, z, 0.12 + 0.07 * lie, Math.atan2(dz, dx) + 2 * (lie - 0.5)]);
  }
  /** Many small shapes of one colour on the canvas q. In portions, because one path with thousands of them takes a minute. The portions overlap, so the colour has to be opaque. */
  const scatter = (q, tone, list, shape) => {
    q.fillStyle = tone;
    for (let from = 0; from < list.length; from += 200) {
      q.beginPath();
      for (const one of list.slice(from, from + 200)) shape(q, ...one);
      q.fill();
    }
  };
  const dot = (q, x, z, r) => { q.moveTo((x + r) * k, z * k); q.arc(x * k, z * k, r * k, 0, 7); };
  const young = (q, x, z, long, turn) => { q.moveTo(x * k + Math.cos(turn) * long * 0.5 * k, z * k + Math.sin(turn) * long * 0.5 * k); q.ellipse(x * k, z * k, long * 0.5 * k, long * 0.24 * k, turn, 0, 7); };
  const [dark, darkCtx] = canvas(Math.ceil(wide * k), Math.ceil(deep * k)); // the shadow has a canvas of its own: opaque there, and here all of it lets the lawn through
  scatter(darkCtx, '#231a55', shadow, dot);
  c.globalAlpha = 0.9;
  c.drawImage(dark, 0, 0);
  c.globalAlpha = 1;
  scatter(c, '#3a2152', earth, dot);
  drops.forEach((list, tone) => scatter(c, GREEN[tone], list, young));
});
/** One blossom from above: five petals and a warm middle. kind = its colour, turn = how it is turned */
const PETALS = [['#ffffff', '#cdbff0'], ['#fff5d2', '#e6b9b4'], ['#ffd669', '#e58a3a'], ['#ffc096', '#d8686a']];
const blossom = (kind, turn, fine) => art(`blossom ${kind} ${turn} ${fine}`, 40, 40, (c) => {
  const [light, dark] = PETALS[kind];
  const petals = Array.from({ length: 5 }, (_, i) => turn * 0.42 + (i / 5) * 2 * Math.PI);
  form(c, (q) => { for (const a of petals) { q.moveTo(18.6, 21.8); q.ellipse(18.6 + 8.8 * Math.cos(a), 21.8 + 8.8 * Math.sin(a), 9.6, 7.8, a, 0, 7); } }, rgba('#14234e', 0.6)); // its own shadow on the leaves
  for (const a of petals.toSorted((one, other) => Math.cos(one + 2.2) - Math.cos(other + 2.2))) form(c, (q) => q.ellipse(20 + 8.8 * Math.cos(a), 20 + 8.8 * Math.sin(a), 9.6, 7.8, a, 0, 7), light, sh(20 + 12 * Math.cos(a), 20 + 12 * Math.sin(a), 20, 20, dark, 0.6, 1.3), sh(24, 14, 6, 36, dark, 0.28, 1.3));
  form(c, (q) => q.arc(20, 20, 4.2, 0, 7), '#ef8a2c', sh(17, 24, 23, 16, '#ffe07a', 0.9));
}, fine);
/** Where the blossoms of a word stand, the farthest first: [x, z from the far left corner of the bed, height, diameter, colour, turn, how much later than its neighbours it opens]. First the ones along the edge of the letters, so that every letter keeps its shape */
const blossoms = (word) => memo(`blossoms of ${word}`, () => {
  const inside = letterAt(word);
  const random = prng(2027);
  const list = [];
  for (const [tries, edge, apart] of [[19600, true, 0.185], [14700, false, 0.2]]) {
    for (let i = 0; i < tries; i++) {
      const [x, z, tone, big, turn, late] = [random() * BED.wide, random() * BED.deep, random(), random(), random(), random()];
      if (!inside(x, z) || !ROUND.every(([dx, dz]) => inside(x + 0.06 * dx, z + 0.06 * dz))) continue;
      if (edge && ROUND.every(([dx, dz]) => inside(x + 0.11 * dx, z + 0.11 * dz))) continue;
      if (list.some((other) => (other[0] - x) ** 2 + (other[1] - z) ** 2 < apart * apart)) continue;
      list.push([x, z, BED.high + 0.09 * big, 0.29 + 0.07 * big, tone < 0.52 ? 0 : tone < 0.86 ? 1 : tone < 0.96 ? 2 : 3, Math.floor(turn * 3), late]);
    }
  }
  return list.sort((one, other) => one[1] - other[1]);
});
/** Loose petals that the opening beds throw into the wind: [which word, x and z in it 0..1, how high, how fast, phase, tone] */
const LOOSE = (() => {
  const random = prng(2028);
  return Array.from({ length: 84 }, (_, i) => [i % 4, random(), random(), random(), random(), random(), random()]);
})();
function flowers(ctx, see, t, p) {
  const { wide, z1, deep, left, k: fine } = BED;
  const line = words(ctx);
  const starts = [p.best, p.news, p.of, p.year - 0.15]; // the year comes a little ahead of the voice, so that it stands for 0.8 s before the camera leaves
  /** When the blossoms at this place of a word open: from left to right */
  const opens = (i, x) => starts[i] - 0.06 + 0.4 * clamp((x - left) / line[i][2]);
  line.forEach(([word, x, long], i) => { // first the green, a little ahead of the blossoms
    const front = lin(starts[i] - 0.14, starts[i] + 0.34, t);
    if (front <= 0) return;
    const until = x - 2.6 + (long + 5.4) * front; // the fanned letters reach up to 1.6 m beyond their word
    ctx.save();
    if (front < 1) { // it does not come with a straight edge, but in bushes
      const edge = Array.from({ length: 57 }, (_, n) => [until + 0.62 * Math.sin(0.29 * n + 2 * i) + 0.36 * Math.sin(0.83 * n + 9 * front) + 0.2 * Math.abs(Math.sin(1.4 * n)), z1 + 0.3 - (n / 56) * (deep + 0.6)]);
      ctx.beginPath();
      [[x - 3.4, z1 + 0.3], ...edge, [x - 3.4, z1 - deep - 0.3]].forEach(([px, pz], n) => { const [sx, sy] = see([px, 0, pz]); if (n) ctx.lineTo(sx, sy); else ctx.moveTo(sx, sy); });
      ctx.closePath();
      ctx.clip();
    }
    layFlat(ctx, see, bed(word), { x0: x - left, z1, k: fine, strip: 1 });
    ctx.restore();
  });
  line.forEach(([word, x], i) => {
    if (t < starts[i] - 0.1) return;
    for (const [bx, bz, high, big, kind, turn, late] of blossoms(word)) {
      const age = (t - opens(i, bx) - 0.13 * late) / 0.34;
      if (age <= 0) continue;
      const [sx, sy, k, away] = see([x - left + bx, high * clamp(age * 1.6), z1 - bz]);
      if (away < 0.4 || sx < -200 || sx > W + 200 || sy > H + 200) continue;
      const size = big * k * (age >= 3 ? 1 : 1 - Math.exp(-4.2 * age) * Math.cos(5.2 * age)); // it springs open
      const flat = mix(0.62, 1, clamp((see.at[1] - high) / away)); // seen from the side it is flatter
      ctx.drawImage(blossom(kind, turn, k > 110 ? 3 : 0.6), sx - size / 2, sy - (size * flat) / 2, size, size * flat);
    }
  });
  for (const [i, px, pz, up, fast, phase, tone] of LOOSE) {
    const age = t - opens(i, left + px * line[i][2]) - 0.1 - 0.5 * phase;
    const life = 1.5 + 1.3 * fast;
    if (age <= 0 || age >= life) continue;
    const [sx, sy, k, away] = see([
      line[i][1] + px * line[i][2] - age * (0.7 + 1.5 * fast) + 0.35 * Math.sin(3.4 * age + 7 * phase),
      0.35 + (1 + 2.6 * up) * (1 - Math.exp(-1.9 * age)) - 0.16 * age * age,
      z1 - 0.5 - pz * 4 - 0.3 * age,
    ]);
    const size = 0.13 * k * s2(Math.min(age / 0.2, (life - age) / 0.5)) * s2(lin(4, 11, away)); // none of them right in front of the lens
    if (away < 4 || size < 0.2) continue;
    form(ctx, (c) => c.ellipse(sx, sy, size, size * (0.35 + 0.3 * Math.abs(Math.sin(4.6 * age + 9 * phase))), 3 * age + 7 * phase, 0, 7), PETALS[tone < 0.5 ? 0 : tone < 0.85 ? 1 : 2][0]);
  }
}
/** You in the middle of the O. Your head hangs, then you look around, and when the sun comes you raise it. glow, ground 0..1 = the soft light round you, the shadow on the ground */
export function youInTheO(ctx, see, t, p, glow = 1, ground = 1) {
  const [x, y, k] = see([0, 0, 0]);
  const day = s2(lin(p.sun + 0.2, p.sun + 1.6, t));
  const up = s2(lin(p.sun, p.sun + 0.7, t));
  const small = s2(lin(96, 40, k)); // from far away a soft light keeps you in sight
  const dark = (1 - small) * ground;
  if (dark > 0) {
    yourShadow(ctx, see, [0, 0], { colour: '#0a0b33', a: mix(0.42, 0.75, day) * dark });
    halo(ctx, x, y + 0.012 * k, 0.5 * k, '#0a0b33', 0.95 * dark, { flat: 0.2, op: 'source-over', grain: 0.4 });
  }
  if (small * glow > 0) halo(ctx, x, y - 0.9 * k, 3.2 * k, P.g1, small * glow * (0.35 + 0.3 * day), { grain: 0.2 });
  personF(ctx, x, y, TALL * k * mix(1, 1.25, lin(100, 34, k)), { t, back: 1, look: CAST.you, arms: 'down', nod: mix(-0.38, 0.8, up), l: 0.3 + 0.5 * day, r: 0.35 + 0.65 * day, shade: 0.65 });
}
/** The same garden in two lights. The sun does not fade in: its light comes over the hedges from the horizon, like a tide */
const before = (t, p) => ({ moods: [[DAWN, 1]], lit: 0.5, rim: 0.25, sun: 0.2, low: 0.16, sky: { sunAt: W / 2 + 415, sun: null, clouds: [180, 170] } });
const sunny = (t, p, f = 900) => ({
  moods: [[SUNRISE, 1]], lit: 1, rim: 1, sun: 1, low: mix(0.24, 0.62, s2(lin(p.sun, p.sun + 2.8, t))), moves: t < p.sun + 2.8,
  sky: { sunAt: W / 2 + SUN_AT * f, sun: mix(-80, 26, s2(lin(p.sun, p.sun + 2.7, t))), clouds: [180, 170] },
});
/** 4.27: the hedges sink, the taxiway spreads, and then the ground carries nothing but paint, planes, ducks and you. planes = { keep, instead } of crossing(), when the planes become a chain in 4.28, { gone: true } when the camera has passed them all, and trees 1 … 0 = the trees at the horizon sink */
export function andDown(ctx, see, t, p, planes = {}) {
  const { next } = p;
  const line = see.cy;
  const sunX = W / 2 + SUN_AT * see.f;
  const sunk = Math.min(HIGH, (HIGH + 0.05) * s2(lin(next.dive - 0.06, next.sunk, t)));
  const wide = 1.25 * s2(lin(next.dive - 0.06, next.dive + 0.24, t)) + 88.75 * s2(lin(next.dive, next.sunk - 0.1, t)) ** 2 + 4000 * s2(lin(next.low, next.low + 1.6, t)) ** 2; // it opens from a line, runs out of the O to us and spreads
  const above = lifted(see, sunk);
  const base = sunny(t, p, see.f);
  const youFar = 1 - s2(lin(next.turn - 0.25, next.turn, t));
  garden(ctx, above, t, {
    ...base, rim: 1 - 0.6 * (sunk / HIGH), moves: true, sunk, trees: planes.trees ?? 1, floor: (c) => tarmac(c, see, { wide, line, sunX }), bare: wide > 66,
    among: [[0, () => { if (t < next.turn) youInTheO(ctx, see, t, p, youFar); }], [BED.z1 - 0.2, () => flowers(ctx, see, t, p)]].filter(([z]) => z > see.at[2] + 0.35),
  });
  if (!planes.gone) crossing(ctx, see, t, next, { line, sunX, paint: s2(lin(next.sunk - 0.35, next.sunk + 0.1, t)), you: t >= next.turn, ...planes });
}
export function slowGarden(ctx, t, s) {
  const p = risePlan(s);
  const see = riseCamera(t, p);
  if (t > p.next.dive - 0.06) {
    andDown(ctx, see, t, p);
    return;
  }
  const inFront = ([z]) => z > see.at[2] + 0.35;
  const you = [[0, (c) => youInTheO(c, see, t, p)]].filter(inFront); // always between the hedges, so that the front one hides your legs when the camera comes down
  const beds = [[BED.z1 - 0.2, (c) => flowers(c, see, t, p)]].filter(inFront);
  const tide = lin(p.sun + 0.02, p.sun + 1.5, t);
  if (tide < 1) garden(ctx, see, t, { ...before(t, p), among: you });
  if (tide <= 0) return;
  if (tide >= 1) {
    garden(ctx, see, t, { ...sunny(t, p), among: [...you, ...beds] });
    return;
  }
  const [x, y] = [mix(2060, -420, s2(tide)), mix(-460, 1500, s2(tide))]; // from the sun, top right, to the bottom left
  const lightTo = snapshot('how far the sun reaches', (c) => form(c, (q) => q.rect(-10, -10, W + 20, H + 20), null, sh(x + 70, y - 100, x - 170, y + 240, '#000000', 1, 1.6)));
  const page = snapshot('garden in the sun', (c) => {
    garden(c, see, t, { ...sunny(t, p), among: you });
    c.globalCompositeOperation = 'destination-in';
    c.drawImage(lightTo, 0, 0, W, H);
    c.globalCompositeOperation = 'source-over';
  });
  ctx.drawImage(page, 0, 0, W, H);
  // the edge of the light glows
  const glow = Math.sin(Math.PI * clamp(tide * 1.1 - 0.05));
  if (glow > 0) form(ctx, (c) => c.rect(-60, -60, W + 120, H + 120), null, (c) => {
    c.globalCompositeOperation = 'screen';
    const line = [[x + 1800, y + 1265], [x - 1800, y - 1275]]; // at right angles to the way of the light
    form(c, [...line, [x - 2200, y - 720], [x + 1400, y + 1820]], null, sh(x, y, x - 175, y + 248, '#ff9a4c', 0.42 * glow));
    form(c, [...line, [x - 1400, y - 1820], [x + 2200, y + 720]], null, sh(x, y, x + 175, y - 248, '#ff9a4c', 0.42 * glow));
  });
  for (const [, draw] of beds) draw(ctx);
}

/**
 * 4.24 → 4.25: the corridor is overgrown. Hedges grow up from the floor to over its ceiling, you stand still in front of them.
 */
const SPROUTS = (() => {
  const random = prng(4250);
  return Array.from({ length: 460 }, (_, i) => ({ x: -80 + (W + 160) * ((i * 0.618034) % 1), late: random(), up: random(), size: 0.6 + 0.8 * random(), turn: random(), tone: random() }));
})();
export const overgrown = {
  k: 'fn', lead: 0.72, dur: 1.02,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const p = risePlan(timesOf(s, '4.25', '4.27'));
    // the edge of the green: at the sides it is faster than in the middle, and never straight
    const edge = (x) => {
      const side = Math.abs(x - W / 2) / (W / 2);
      const bumps = 34 * Math.sin(x / 71 + 1) + 22 * Math.sin(x / 29 + 2.4) + 13 * Math.sin(x / 13);
      return mix(H + 170, -230, clamp(s2(clamp(u * 1.16 - 0.16 * (1 - side) ** 1.2)))) + bumps * Math.sin(Math.PI * clamp(u * 1.05));
    };
    before(ctx);
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(-80, H + 80);
    for (let x = -80; x <= W + 80; x += 16) ctx.lineTo(x, edge(x));
    ctx.lineTo(W + 80, H + 80);
    ctx.closePath();
    ctx.clip();
    after(ctx);
    ctx.restore();
    // young shoots along the edge
    const tones = [DAWN.shade[1], DAWN.shade[2], DAWN.shade[3], DAWN.dim[3], DAWN.top[1]];
    for (const { x, up, size, turn, tone } of SPROUTS) {
      const y = edge(x) + 46 - 78 * up;
      if (y > H + 90 || y < -90) continue;
      const long = 74 * size;
      const angle = -Math.PI / 2 + (turn - 0.5) * 2.1;
      const [dx, dy] = [Math.cos(angle) * long, Math.sin(angle) * long];
      form(ctx, (c) => {
        c.moveTo(x, y);
        c.quadraticCurveTo(x + dx * 0.5 - dy * 0.34, y + dy * 0.5 + dx * 0.34, x + dx, y + dy);
        c.quadraticCurveTo(x + dx * 0.5 + dy * 0.34, y + dy * 0.5 - dx * 0.34, x, y);
      }, mixHex(tones[Math.floor(tone * 4.99)], tones[1], 0.6 * (1 - up)));
    }
    youInTheO(ctx, riseCamera(t, p), t, p, 1, 0); // you stand at the same place in both pictures, so from the first frame on it is this one, in front of the leaves. Each of the two pictures has its own shadow under your feet
    return undefined;
  },
};
