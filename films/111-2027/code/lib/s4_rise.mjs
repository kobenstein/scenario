// 4.25 to 4.27 · You stand between hedges, and the camera goes up: the hedges write SLOW, and you are the dot in the middle of the O. Then the sun rises and gilds every edge up to the horizon, and in front of the word the flowers open: BEST NEWS OF 2027. In 4.27 the hedges sink, the camera comes down into the O, and there the planes wait for the ducks.
// The garden itself: s4_garden.mjs. Metres, you stand at (0, 0, 0). The camera already belongs to the end of the corridor in 4.24, so that one movement leads from there up into the sky.
import { art, clamp, form, glide, H, halo, lin, mix, mixHex, P, personF, prng, rgba, s2, sh, W, widthOf } from '../../../../bausatz/index.mjs';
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

/** The words lie on the lawn as beds of flowers, a little raised */
const BED = { z1: -13.7, deep: 5.6, k: 44, wide: 14, size: 4.1 };
const STYLE = { size: 100, font: 'sans', weight: 800 };
/** Every word and where it begins, in metres: the line has its middle in front of the O */
function words(ctx) {
  const long = ['BEST', 'NEWS', 'OF', '2027'].map((word) => [word, (widthOf(ctx, word, STYLE) / STYLE.size) * BED.size]);
  const gap = 0.36 * BED.size;
  let x = -1.4 - (long.reduce((sum, [, wide]) => sum + wide, 0) + 3 * gap) / 2;
  return long.map(([word, wide]) => { const at = x; x += wide + gap; return [word, at]; });
}
const bed = (word) => art(`flower bed ${word}`, BED.wide * BED.k, BED.deep * BED.k, (c) => {
  const { k, deep, wide } = BED;
  const TALLER = 1.42; // seen at an angle it looks right again
  const letters = (x, y, color) => type(c, word, x * k, (y / TALLER) * k, { ...STYLE, size: BED.size * k, color });
  c.save();
  c.scale(1, TALLER);
  letters(0.1, 4.62, '#ffe08a');
  c.restore();
  c.globalCompositeOperation = 'source-atop'; // the blossoms fill the letters
  const random = prng(2027);
  for (let i = 0; i < 3000; i++) {
    const [x, y, size, tone] = [random() * wide * k, random() * deep * k, 0.07 + 0.08 * random(), random()];
    c.fillStyle = tone < 0.45 ? '#fff6d2' : tone < 0.8 ? '#ffffff' : tone < 0.93 ? '#ffc94e' : '#ff9f3c';
    c.beginPath();
    c.arc(x, y, size * k, 0, 7);
    c.fill();
  }
  c.globalCompositeOperation = 'destination-over'; // the earth they grow in
  c.save();
  c.scale(1, TALLER);
  letters(0.1, 5.2, '#2a1b5a');
  letters(0.1, 4.95, '#2a1b5a');
  c.restore();
});
function flowers(ctx, see, t, p) {
  const line = words(ctx);
  [p.best, p.news, p.of, p.year].forEach((from, i) => {
    const open = s2(lin(from - 0.06, from + 0.42, t));
    if (open <= 0) return;
    const [word, x] = line[i];
    const { wide, z1, deep } = BED;
    const front = x + mix(-1, wide + 1, open);
    ctx.save();
    ctx.beginPath(); // they open from left to right
    [[x - 1, z1 + 0.3], [front, z1 + 0.3], [front, z1 - deep - 0.3], [x - 1, z1 - deep - 0.3]].forEach(([px, pz], n) => { const [sx, sy] = see([px, 0, pz]); if (n) ctx.lineTo(sx, sy); else ctx.moveTo(sx, sy); });
    ctx.closePath();
    ctx.clip();
    ctx.globalAlpha *= clamp(open * 2.2);
    layFlat(ctx, see, bed(word), { x0: x, z1, k: BED.k, strip: 1 });
    ctx.restore();
  });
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
