// The sperm whale of film 110: rows 1.06 to 1.16, again in 2.45 and S.04.
//   whale(ctx, x, y, long, { t, swim: 1 })                            from the side, its nose to the left. x, y = the middle of its body, long = nose to fluke in px
//   whale(ctx, x, y, long, { turn: Math.PI / 2, sun: [0, -1] })       asleep: it hangs upright, nose up
//   whaleBelow(ctx, tail, nose, [k0, k1], { colour })                 a dark shape right above us, seen from its fluke to its nose
// The light comes from where it comes from in the picture (sun), however the whale lies.
import {
  art, blob, circlePts, form, limb, mix, mixHex, orb, prng, rgba, sh, trace,
} from '../../../../bausatz/index.mjs';

/** Skin: [flank, lit edge, shadow, pale lips]. sea = in deep blue water, dawn = wet in the first light, dusk = a giant in an evening sky */
export const SKIN = {
  sea: ['#2a4a8c', '#a6dcf4', '#0b1848', '#7fa2cf'],
  deep: ['#1c3a72', '#74b9dd', '#071033', '#54779f'],
  dawn: ['#3b4674', '#ffd9b4', '#141a40', '#a9a4c4'],
  photo: ['#6b5747', '#f0dcb8', '#2c1f1a', '#c9b08e'],
  dusk: ['#5d3a72', '#ffb487', '#2f1c50', '#c98a98'],
};

// ── from the side ── units: 1000 = nose to fluke, nose at x = −500, y down
const BACK = [[-499, -34], [-492, -84], [-462, -112], [-392, -121], [-262, -119], [-130, -124], [0, -122], [96, -112], [136, -113], [162, -123, 1], [196, -98], [222, -99, 1], [252, -84], [276, -85, 1], [308, -68], [370, -45], [432, -25]];
const BELLY = [[432, 9], [366, 22], [292, 42], [180, 72], [40, 97], [-90, 104], [-190, 96], [-248, 79], [-330, 70], [-430, 66], [-478, 48], [-496, 10]];
const FLUKE = [[424, -21], [452, -30], [484, -62], [528, -92], [566, -101], [560, -66], [528, -26], [512, -6, 1], [536, 18], [574, 40], [596, 66], [552, 69], [498, 50], [456, 20], [424, 9]];
const JAW = [[0, -9], [-70, -7], [-150, -5], [-206, -4], [-216, 3], [-204, 11], [-140, 16], [-60, 20], [4, 22]]; // from its hinge
const HINGE = [-236, 76];
const FIN = [[-150, 58], [-118, 52], [-92, 66], [-70, 112], [-62, 150], [-84, 156], [-120, 134], [-148, 96]];
const VIEW = { x: -540, y: -170, w: 1180, h: 370 };

/** The whole animal, painted once per light, skin and size */
const painted = (tone, sunX, sunY, jaw, lit, density) => art(`whale ${tone} ${sunX} ${sunY} ${jaw} ${lit} ${density}`, VIEW.w, VIEW.h, (c) => {
  const [base, light, dark, pale] = SKIN[tone];
  c.translate(-VIEW.x, -VIEW.y);
  const far = 500 * Math.abs(sunX) + 118 * Math.abs(sunY);
  const lamp = (from, to, colour, a) => sh(sunX * far * from, sunY * far * from, sunX * far * to, sunY * far * to, colour, a);
  const round = [sh(0, 112, 0, 12, dark, 0.78), lamp(-1.15, 0.1, dark, 0.7)];
  const edge = (deep, a = 1) => lamp(1.06, deep, light, a * lit);
  // fluke, then the lower jaw behind the upper one
  form(c, (q) => blob(q, FLUKE, { k: 0.62 }), base, sh(520, 78, 508, 6, dark, 0.75), sh(500 + sunX * 130, -10 + sunY * 116, 500 + sunX * 56, -10 + sunY * 40, light, (sunX < -0.5 ? 0 : 0.6) * lit));
  form(c, limb([[430, -8], [470, -20], [516, -48]], [5, 4, 1.5], 14), rgba(dark, 0.45));
  form(c, limb([[430, -4], [480, 14], [536, 44]], [5, 4, 1.5], 14), rgba(dark, 0.45));
  c.save();
  c.translate(...HINGE);
  c.rotate(-0.3 * jaw);
  form(c, (q) => blob(q, JAW), mixHex(base, dark, 0.25), sh(0, -12, 0, 4, pale, 0.75), sh(0, 24, 0, 8, dark, 0.8));
  c.restore();
  form(c, (q) => blob(q, [...BACK, ...BELLY], { k: 0.62 }), base, ...round, edge(0.42, 0.42), edge(0.72),
    (q) => { // folds along the flank, old scratches on the head
      const random = prng(812);
      q.lineCap = 'round';
      for (let i = 0; i < 64; i++) {
        const [x, y, long, wave, bright] = [mix(-150, 330, random()), mix(-78, 62, random()), mix(24, 96, random()), random() * 7, random()];
        q.lineWidth = mix(1, 3.2, random());
        q.strokeStyle = bright > 0.7 ? rgba(light, 0.22 * lit) : rgba(dark, 0.42);
        q.beginPath();
        trace(q, Array.from({ length: 7 }, (_, k) => [x + (k / 6) * long, y * (1 - 0.0011 * (x + (k / 6) * long)) + 3 * Math.sin(k * 0.9 + wave)]), false);
        q.stroke();
      }
      for (let i = 0; i < 13; i++) {
        const [x, y, long, slope] = [mix(-480, -270, random()), mix(-80, 40, random()), mix(18, 74, random()), mix(-0.6, 0.6, random())];
        q.lineWidth = mix(0.8, 1.8, random());
        q.strokeStyle = rgba(pale, 0.4);
        q.beginPath();
        trace(q, [[x, y], [x + long * 0.5, y + long * slope * 0.5 - 4], [x + long, y + long * slope]], false);
        q.stroke();
      }
    });
  // the mouth: a pale line back to its corner, the eye above it with a heavy lid
  form(c, limb([[-452, 62], [-360, 68], [-262, 74], [-226, 60]], [2.5, 5, 5, 2], 24), pale, sh(0, 82, 0, 66, dark, 0.6));
  orb(-196, 40, 30, dark, 0.6)(c);
  form(c, circlePts(-196, 41, 7.5, 24), '#060a1e', orb(-199, 38, 4, light, 0.9));
  form(c, limb([[-212, 38], [-197, 30], [-180, 37]], [1.5, 3.4, 1.5], 14), mixHex(base, light, 0.35));
  form(c, (q) => blob(q, FIN, { k: 0.6 }), mixHex(base, dark, 0.18), lamp(1.5, 0.55, light, 0.35 * lit), sh(-60, 160, -110, 80, dark, 0.75));
}, density);

const DENSITIES = [0.3, 0.7, 1.4, 2.6, 4];
/**
 * turn  rotation in radians, clockwise · flip = nose to the right
 * sun   direction in the picture towards the light, [0, −1] = from above · lit 0..1 how strong it is · tone = a name in SKIN
 * t, swim 0..1  the tail beats, slow and wide · jaw 0..1 = the mouth opens
 */
export function whale(ctx, x, y, long, { turn = 0, flip = false, sun = [0, -1], lit = 1, tone = 'sea', t = 0, swim = 1, jaw = 0, beat = 1.15 } = {}) {
  const away = flip ? -1 : 1;
  const [cos, sin] = [Math.cos(-turn), Math.sin(-turn)];
  const size = Math.hypot(...sun) || 1;
  const step = (v) => Math.round((v / size) * 5) / 5 + 0;
  const own = [step((sun[0] * cos - sun[1] * sin) * away), step(sun[0] * sin + sun[1] * cos)];
  const density = DENSITIES.find((d) => d >= (long / 1000) * 0.72) ?? DENSITIES.at(-1);
  const picture = painted(tone, ...own, Math.round(jaw * 10) / 10, Math.round(lit * 10) / 10, density);
  const k = long / 1000;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(turn);
  ctx.scale(k * away, k);
  // the front half is one piece, the rear half a row of slices that follow the beat
  const wide = swim * 46;
  const wave = (u) => wide * u ** 2 * Math.sin(t * beat - u * 1.5);
  const cut = (from, to, dy, slope) => {
    ctx.save();
    ctx.transform(1, slope, 0, 1, 0, dy - slope * from);
    const [sx, sw] = [(from - VIEW.x) * density, (to - from) * density];
    ctx.drawImage(picture, sx, 0, Math.min(sw, picture.width - sx), picture.height, from, VIEW.y, Math.min(sw, picture.width - sx) / density, VIEW.h);
    ctx.restore();
  };
  const START = -60;
  const nod = -0.09 * wave(0.55);
  cut(VIEW.x, START + 1, nod, 0);
  const END = VIEW.x + VIEW.w;
  const count = 34;
  for (let i = 0; i < count; i++) {
    const [a, b] = [mix(START, END, i / count), mix(START, END, (i + 1) / count)];
    const at = (px) => nod * (1 - (px - START) / (END - START)) + wave((px - START) / 520);
    cut(a, Math.min(END, b + 0.8), at(a), (at(b) - at(a)) / (b - a));
  }
  ctx.restore();
}
/** Where the blowhole, the eye, the mouth and the top of the back are, in units of the drawing: add turn and size yourself */
export const PLACES = { blowhole: [-470, -108], eye: [-196, 40], mouth: [-440, 64], back: [0, -122], nose: [-499, -20] };

// ── from below ──
const WIDTH = [[0, 0.1], [0.08, 0.1], [0.2, 0.22], [0.36, 0.5], [0.52, 0.78], [0.66, 0.9], [0.76, 0.86], [0.88, 0.74], [0.96, 0.62], [1, 0.34]];
const FLUKES = [[0, -0.02], [0.32, -0.1], [0.74, -0.07], [1.12, 0.03], [1.2, 0.09], [0.86, 0.075], [0.42, 0.045], [0.1, 0.09]];
/**
 * It hangs over us like a tower: tail = [x, y] of its fluke, nose = [x, y] of its head, [k0, k1] = half its width in px down there and up there.
 * colour = the shape against the light, rim = light along its edges, a 0..1 · sway = px the fluke drifts
 */
export function whaleBelow(ctx, [tx, ty], [nx, ny], [k0, k1], { colour = '#06264a', rim = '#8ff0ee', a = 1, sway = 0 } = {}) {
  const [dx, dy] = [nx - tx, ny - ty];
  const long = Math.hypot(dx, dy);
  const [ux, uy] = [dx / long, dy / long];
  const put = (v, side) => {
    const width = mix(k0, k1, v);
    const drift = sway * (1 - v) ** 2;
    return [tx + dx * v + -uy * (side * width + drift), ty + dy * v + ux * (side * width + drift)];
  };
  const body = [...WIDTH.map(([v, w]) => put(v, w)), ...WIDTH.toReversed().map(([v, w]) => put(v, -w))];
  const light = [sh(...put(1.05, 0), ...put(0.5, 0), rim, 0.55 * a), sh(...put(0.5, 1.02), ...put(0.5, 0.62), rim, 0.6 * a), sh(...put(0.5, -1.02), ...put(0.5, -0.7), rim, 0.4 * a)];
  for (const s of [-1, 1]) {
    form(ctx, (q) => blob(q, [put(0.7, s * 0.8), put(0.66, s * 1.28), put(0.57, s * 1.56), put(0.54, s * 1.4), put(0.6, s * 0.8)]), colour, ...light);
  }
  form(ctx, (q) => blob(q, body, { k: 0.6 }), colour, ...light);
  form(ctx, (q) => blob(q, [...FLUKES.map(([s, v]) => put(v, s)), ...FLUKES.slice(1).toReversed().map(([s, v]) => put(v, -s))], { k: 0.6 }), mixHex(colour, '#020818', 0.35), sh(...put(0.16, 0), ...put(-0.02, 0), rim, 0.28 * a));
}
