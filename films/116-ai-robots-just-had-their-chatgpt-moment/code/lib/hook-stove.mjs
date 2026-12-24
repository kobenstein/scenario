// The giant's stove from our thumbnail, its flame and the pan on it. Everything in px of the picture.
import { clamp, even, form, halo, limb, mix, orb, P, prng, rgba, scaled, sh, spline } from '../../../../bausatz/index.mjs';
import { around, backdrop } from './hook-rooms.mjs';
import { clothOf } from './robot.mjs';
import { CHINA, GOLD, IRON } from './kitchen.mjs';
import { capsule, lampFor, matter, oval, part, plank, put } from './matter.mjs';

/**
 * A gas flame from the side: tongues between x − w / 2 and x + w / 2, standing on y. on 0..1 = how far it is lit, high = height of a tongue in px.
 * It licks, slowly enough not to flicker. lean = pushes the tongues outwards, as under a pan
 */
export function flame(ctx, x, y, w, high, t, { on = 1, count = 9, lean = 0.5 } = {}) {
  if (on <= 0) return;
  halo(ctx, x, y - high * 0.4, w * 1.1, P.amber, 0.75 * on, { flat: 0.7, grain: 0.3 });
  for (const [layer, size, colour] of [[0, 1, '#e98a2e'], [1, 0.72, P.g2], [2, 0.42, P.g0]]) {
    for (let i = 0; i < count; i++) {
      const place = (i + 0.5) / count - 0.5;
      const live = 0.82 + 0.13 * Math.sin(t * 7.1 + i * 2.3) + 0.08 * Math.sin(t * 11.3 + i * 4.1);
      const tall = high * size * live * on * (1 - 0.35 * Math.abs(place) * 2);
      const half = (w / count) * 0.62 * size;
      const [fx, tip] = [x + place * w, place * 2 * lean * high * size + 0.12 * high * Math.sin(t * 5.2 + i * 1.7)];
      form(ctx, even([[fx - half, y, 1], [fx - half * 1.1, y - tall * 0.34], [fx + tip * 0.6 - half * 0.3, y - tall * 0.72], [fx + tip, y - tall, 1], [fx + tip * 0.6 + half * 0.5, y - tall * 0.62], [fx + half * 1.1, y - tall * 0.3], [fx + half, y, 1]], 40), colour);
    }
  }
}

const BLOCK = matter('#141d5a', '#8a6a86', '#070b2c', '#ffd28a');
/** The giant's stove: x = its left edge, y = its top, floor = y of the floor, right = where it ends. fire = share of the flame that lights it, lamp = the flame, burner = middle of the burner */
export function stoveBlock(ctx, x, y, floor, right, { size = 1, fire = 1, lamp, burner, moon = 0.5, sway = 0 } = {}) {
  const lit = { s: 0.25 + 0.75 * fire, edge: 0.02, wrap: 0.42, dark: 0.6 };
  part(ctx, plank(x, y, right - x, floor - y, 3), BLOCK, lamp, lit);
  // moonlight on its front edge
  form(ctx, plank(x, y, right - x, floor - y, 3), null, sh(x - 6, 0, x + 34, 0, '#6f8be8', 0.7 * moon * (1 - fire)));
  // the plate on top with the burner
  part(ctx, plank(x - 16, y - 13, right - x + 30, 17, 4), IRON, lamp, { edge: 0.2, s: 0.4 + 0.6 * fire });
  for (const dx of [-86, 86]) part(ctx, plank(burner + dx - 7, y - 32, 14, 22, 3), IRON, lamp, { s: 0.4 + 0.6 * fire });
  part(ctx, plank(burner - 104, y - 36, 208, 8, 3), IRON, lamp, { s: 0.4 + 0.6 * fire, edge: 0.2 });
  part(ctx, plank(burner - 46, y - 24, 92, 14, 6), IRON, lamp, { s: 0.4 + 0.6 * fire });
  // knobs, bar, oven door
  for (let i = 0; i < 5; i++) {
    const kx = x + 60 + i * 92;
    part(ctx, oval([kx, y + 44], 19), IRON, lamp, { edge: 0.12, s: 0.3 + 0.7 * fire });
    form(ctx, plank(kx - 2.6, y + 28, 5.2, 18, 2), i === 2 && fire > 0.02 ? P.g2 : '#7d8ad2');
  }
  part(ctx, plank(x + 26, y + 88, right - x, floor - y - 118, 10), { ...BLOCK, ground: '#101746' }, lamp, { s: 0.7 * fire, edge: 0.01 });
  part(ctx, capsule([x + 52, y + 112], [right + 40, y + 112], 7), GOLD, lamp, { s: 0.2 + 0.8 * fire, shade: 1 });
  // the towel over the bar
  const [tx, ty, wave] = [x + 236, y + 104, 5 * sway];
  const towel = even([[tx - 46, ty, 1], [tx + 46, ty, 1], [tx + 48 + wave * 0.5, ty + 70], [tx + 44 + wave, ty + 142, 1], [tx - 50 + wave, ty + 138, 1], [tx - 47 + wave * 0.5, ty + 60]], 70);
  part(ctx, towel, clothOf('#6a5aa6'), lamp, { s: 0.3 + 0.7 * fire, edge: 0.05 }, (c) => {
    for (const down of [104, 116]) form(c, plank(tx - 60, ty + down, 120, 6), '#d9b0a0');
  });
}

/** One curl of steam that bends twice on its way up and is lost in grain. x, y = where it rises, h = its height in px */
export function curl(ctx, x, y, h, t, { strength = 1, colour = '#ffe2b0', wide = 0.1 } = {}) {
  if (strength <= 0) return;
  const points = Array.from({ length: 13 }, (_, i) => {
    const up = i / 12;
    return [x + h * (0.05 + 0.19 * up) * Math.sin(up * 7.6 - t * 0.8 + 0.6) + 0.1 * h * up, y - h * up];
  });
  const body = limb(spline(points, 40), [0.03, 0.55, 0.9, 1, 0.72, 0.3, 0.02].map((r) => (r * wide * h) / 2), 60);
  form(ctx, body, null, sh(x, y, x + 0.1 * h, y - 1.05 * h, colour, 0.8 * strength, 1.1));
}

// ── the same from above ──
/**
 * A pan from above, r = radius of its rim in px. tilt = how far we look down: 1 exactly from above, .3 nearly level. turn = where its handle points, handle = its length in radii (0 = none)
 * hot 0..1 = the flame lights its wall, sweep 0..1 = a light runs along the rim, food(ctx) = what lies in it, in units of r = 100
 */
export function panTop(ctx, x, y, r, { tilt = 1, turn = 0.5, handle = 1.05, lamp = [x + 900, y - 700], hot = 0, sweep = -1, food = null, inner = '#0d1238', light } = {}) {
  const size = r / 100;
  const at = lampFor(lamp, x, y, size);
  const deep = 26 * Math.sqrt(1 - tilt * tilt); // so much of its wall shows
  scaled(ctx, x, y, size, (c) => {
    if (handle) {
      const [dx, dy] = [Math.cos(turn), Math.sin(turn) * tilt];
      const spot = (d) => [dx * d, dy * d];
      part(c, limb([spot(90), spot(112), spot(100 + 70 * handle), spot(100 + 100 * handle)], [16, 10, 11.5, 13], 40), IRON, at, { edge: 0.2, ...light });
      form(c, oval(spot(100 + 90 * handle), 5, 5 * mix(tilt, 1, 0.4)), '#070a22');
    }
    if (deep > 1) part(c, even([[-99, 0, 1], [-86, deep], [-60, deep + 40 * tilt * 0.62], [0, deep + 78 * tilt], [60, deep + 40 * tilt * 0.62 + 20 * tilt], [86, deep], [99, 0, 1]], 70), IRON, at, { edge: 0.06, ...light });
    part(c, oval([0, 0], 100, 100 * tilt, 0, 90), IRON, at, { edge: 0.05, wrap: 0.3, ...light });
    part(c, oval([0, 1.5], 91, 91 * tilt, 0, 90), { ...IRON, ground: inner, dark: '#060920', lit: '#3c4590' }, [-at[0], -at[1]], { edge: 0.015, wrap: 0.3, ...light });
    part(c, oval([0, 4 * (1 - tilt) + 1], 78, 78 * tilt, 0, 80), { ...IRON, ground: '#121844', dark: '#0a0e30', lit: '#2c3576' }, at, { edge: 0, wrap: 0.5, ...light });
    if (hot) form(c, oval([0, 0], 78, 78 * tilt, 0, 80), null, orb(0, 0, 92, '#c9702c', 0.55 * hot, 0.9));
    if (sweep >= 0 && sweep <= 1) form(c, (q) => { q.ellipse(0, 0, 100, 100 * tilt, 0, 0, 7); q.ellipse(0, 1.5, 91, 91 * tilt, 0, 7, 0, true); }, null, orb(mix(120, -120, sweep), 0, 62, '#fff0b8', 1, 1.2));
    food?.(c);
  });
}

/** A crown of gas flames round something, from above: tongues that stand out between radius r and r + high (px) */
export function crown(ctx, x, y, r, high, t, { on = 1, count = 34 } = {}) {
  if (on <= 0) return;
  halo(ctx, x, y, r * 2.1, P.amber, 0.8 * on, { grain: 0.35 });
  for (const [size, colour] of [[1, '#e98a2e'], [0.7, P.g2], [0.4, P.g0]]) {
    form(ctx, (c) => {
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * 2 * Math.PI;
        const tall = high * size * on * (0.84 + 0.14 * Math.sin(t * 7.3 + i * 2.1) + 0.08 * Math.sin(t * 12.1 + i * 4.7));
        const lean = 0.05 * Math.sin(t * 5.1 + i * 1.3);
        const half = (Math.PI / count) * 0.92 * size ** 0.5;
        const spot = (a, d) => [x + Math.cos(a) * d, y + Math.sin(a) * d];
        c.moveTo(...spot(angle - half, r - 8));
        c.quadraticCurveTo(...spot(angle - half * 1.1, r + tall * 0.5), ...spot(angle + lean, r + tall));
        c.quadraticCurveTo(...spot(angle + half * 1.1, r + tall * 0.4), ...spot(angle + half, r - 8));
      }
    }, colour);
  }
}

const FOODS = [matter('#e7b24a', '#fff0b0', '#9a5a26', '#fffbe0'), matter('#d98a3a', '#ffdc92', '#7f3f2a', '#fff2c8'), matter('#f0e2bd', '#fffaf0', '#b98a5c', '#ffffff'), matter('#7d8f4a', '#dfe39a', '#3d4a3a', '#fbffd0')];
/** What fries in the pan, in units of its radius = 100. hop 0..1 = one toss: everything flies up and comes down, each piece a little later. fall 0..1 = it drops into the empty pan */
export function dinner(c, t, { hop = 0, fall = 1, seed = 3 } = {}) {
  const random = prng(seed);
  const pieces = [];
  for (let i = 0; i < 19; i++) {
    const [d, a, kind, spin, wide] = [Math.sqrt((i + 0.6) / 19) * 66, i * 2.4 + random() * 0.3, Math.floor(random() * 4), random() * 3, 12 + 6 * random()];
    const landed = clamp(fall * 2 - 0.053 * i);
    if (landed <= 0) continue;
    const u = clamp(hop * 1.35 - 0.018 * i);
    const up = 4 * u * (1 - u) + 2.2 * (1 - landed) ** 1.5;
    const simmer = 1.4 * Math.sin(t * 9 + i * 2.2);
    pieces.push({ kind, wide, up, at: [Math.cos(a) * d * (1 + 0.16 * up) + 0.3 * simmer, Math.sin(a) * d * (1 + 0.16 * up) - 9 * up], turn: spin + 0.03 * simmer + u * 5 * (i % 2 ? 1 : -1), squash: 0.35 + 0.65 * Math.abs(Math.cos(u * 6.28)) });
  }
  for (const { at: [x, y], up, wide, turn } of pieces) form(c, oval([x * 0.93, y * 0.93 + 4 + 16 * up], wide * 0.95, wide * 0.7, turn), rgba('#060820', 0.6));
  for (const { kind, wide, up, at, turn, squash } of pieces) {
    const r = wide * (1 + 0.42 * up);
    part(c, kind === 3 ? put(even([[-1, 0], [-0.3, -0.42], [0.5, -0.3], [1, 0.1], [0.3, 0.3], [-0.4, 0.34]], 24), at, turn, r) : oval(at, r, r * squash * (kind === 1 ? 0.62 : 0.9), turn), FOODS[kind], [120, -160], { edge: 0.12, wrap: 0.5 });
    if (kind === 2) form(c, oval(at, r * 0.62, r * 0.52 * squash, turn), '#c99a5c');
  }
}
/** Hot fat: rings that swell and burst. In units of the pan */
export function sizzle(c, t, { strength = 1, count = 16 } = {}) {
  for (let i = 0; i < count; i++) {
    const life = (t * (1.3 + 0.13 * (i % 5)) + i * 0.37) % 1;
    const round = Math.floor(t * (1.3 + 0.13 * (i % 5)) + i * 0.37);
    const [a, d] = [i * 2.4 + round * 1.7, 66 + 12 * Math.sin(i * 3.1 + round)];
    form(c, (q) => { const r = 1.5 + 5 * life; q.arc(Math.cos(a) * d, Math.sin(a) * d, r, 0, 7); q.arc(Math.cos(a) * d, Math.sin(a) * d, r * 0.66, 7, 0, true); }, rgba('#ffe6a0', strength * 0.9 * Math.sin(Math.PI * life)));
  }
}

const OAK = matter('#5a3a5c', '#e2a566', '#2a1f4e', '#ffd9a0');
/** Your stove from above, full frame: iron grates on dark enamel, on the left the wooden worktop with your plate. fire 0..1 = how much the flame at x, y lights it */
export function hob(ctx, { x = 1130, y = 520, fire = 1, plate = 1 } = {}) {
  const lamp = [x, y];
  const dim = { s: 0.25 + 0.75 * fire, wrap: 0.5, edge: 0.03 };
  backdrop(ctx, 'hob', around(1130, 470, 1250, 900, 0.9), [[0, '#070a26'], [0.4, '#0c1444'], [0.75, '#16246a'], [1, '#22338a']]);
  if (fire > 0) backdrop(ctx, 'hob lit', around(1130, 520, 900, 700, 1.1), [[0, '#3b2f6e', 0], [0.3, '#4b3474', 0.6], [0.6, '#a4583e', 0.85], [1, '#ffb861', 1]], { a: 0.85 * fire });
  // boards
  for (let i = 0; i < 3; i++) part(ctx, plank(-90 + i * 156, -80, 150, 1240, 2), { ...OAK, ground: ['#4e3357', '#5a3a5c', '#533659'][i] }, [x, y - 200], { s: 0.2 + 0.6 * fire, wrap: 0.7, edge: 0.01, dark: 0.7 });
  part(ctx, plank(374, -80, 16, 1240, 3), matter('#6f7fcf', '#ffe1ac', '#1b2768', '#fff6de'), lamp, dim);
  // your plate and fork wait
  if (plate) {
    const [px, py] = [150, 650];
    form(ctx, oval([px - 34, py + 16], 196), '#1a1440');
    part(ctx, oval([px, py], 194), CHINA, lamp, { edge: 0.03, wrap: 0.34, s: 0.35 + 0.65 * fire, dark: 0.6 });
    part(ctx, oval([px, py], 138), CHINA, [2 * px - x, 2 * py - y], { edge: 0.02, wrap: 0.2, s: 0.5 * fire, dark: 0.4, shade: 0.6 });
    forkTop(ctx, px + 232, py + 26, 330, -Math.PI / 2, GOLD, lamp, dim);
  }
  // iron grates
  const bar = (a, b, r) => {
    form(ctx, capsule([a[0], a[1] + 16], [b[0], b[1] + 16], r), '#060922');
    part(ctx, capsule(a, b, r), IRON, lamp, { edge: 0.22, wrap: 0.5, s: 0.3 + 0.7 * fire });
  };
  for (const cx of [x, x + 1010]) {
    bar([cx - 466, 36], [cx + 466, 36], 13);
    bar([cx - 466, 1004], [cx + 466, 1004], 13);
    bar([cx - 466, 36], [cx - 466, 1004], 13);
    bar([cx + 466, 36], [cx + 466, 1004], 13);
    for (const [ax, ay] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) bar([cx + ax * 466, 520 + ay * 484], [cx + ax * 150, 520 + ay * 150], 12);
  }
}
/** A fork from above. x, y = middle, l = length in px, angle = where its tines point */
export function forkTop(ctx, x, y, l, angle, light, lamp, options) {
  const at = (points) => put(points, [x, y], angle, l / 100);
  form(ctx, put(capsule([-46, 0], [44, 0], 4), [x - 6, y + 8], angle, l / 100), rgba('#0a0c2c', 0.55));
  part(ctx, at(capsule([-46, 0], [10, 0], 3.6, 2.2)), light, lamp, options);
  part(ctx, at(even([[6, -2.4, 1], [16, -7], [26, -8.4, 1], [26, 8.4, 1], [16, 7], [6, 2.4, 1]], 30)), light, lamp, options);
  for (const side of [-7.2, -2.4, 2.4, 7.2]) part(ctx, at(plank(24, side - 1.2, 24, 2.4, 1.2)), light, lamp, options);
}
