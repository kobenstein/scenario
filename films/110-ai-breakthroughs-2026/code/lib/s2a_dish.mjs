// Place 20 in the lab and at the door, rows 2.04 and 2.05: a glass dish as high as a stadium wall, and a bacterium that works as a bouncer.
import {
  art, at, blob, clamp, form, H, halo, kf, lin, limb, memo, mix, mixHex, orb, osc, plate, prng, q4, rgba, ring, rrPts, s2, scaled, sh, spline, spoken, type, W, widthOf, words, xo,
} from '../../../../bausatz/index.mjs';
import { hand, POSE } from '../../../../bausatz/hands.mjs';
import { WHO } from './look.mjs';
import { ALL, box, contact, litPlate, sheet } from './s2a_parts.mjs';
import { die, height, roll, times, turn } from './s2a_die.mjs';

// ── a bacterium: a fat rod with hairs, a tangle of its own threads inside and tails at one end ──
export const GERM = { base: '#5d55a6', lit: '#c9f2cf', dark: '#1d1a52', inside: '#8c86d2' };
const capsule = (w, h, t, wobble) => Array.from({ length: 28 }, (_, i) => {
  const a = (i / 28) * 2 * Math.PI - Math.PI / 2;
  const [c, s] = [Math.cos(a), Math.sin(a)];
  const r = w / 2;
  const breath = 1 + wobble * Math.sin(3 * a + t * 1.9) + 0.6 * wobble * Math.sin(5 * a - t * 1.3);
  return [c * r * breath * (1 - 0.06 * s), s * r * breath + Math.sign(s) * (h / 2 - r) * Math.min(1, Math.abs(s) * 2.4)];
});
/**
 * x, y = its middle, w × h = its size standing up, turn = radians, light = [x, y] direction to the lamp on the screen, tails 0..1, hairs 0..1
 * swell 0..1 = blown up and thin before it bursts
 */
export function rod(ctx, x, y, w, h, { t = 0, turn: angle = 0, light = [0, 1], tails = 1, hairs = 1, swell = 0, wobble = 0.018, colours = GERM, dark = 0 } = {}) {
  const [wide, high] = [w * (1 + 0.32 * swell), h * (1 + 0.12 * swell)];
  const [cos, sin] = [Math.cos(-angle), Math.sin(-angle)];
  const lamp = [light[0] * cos - light[1] * sin, light[0] * sin + light[1] * cos];
  const shade = (hex) => mixHex(hex, '#0c0f2c', dark);
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.lineCap = 'round';
  for (let i = 0; i < 3 && tails; i++) {
    const points = Array.from({ length: 26 }, (_, k) => {
      const u = k / 25;
      return [(i - 1) * w * 0.22 + Math.sin(u * 9 - t * 5 + i * 1.7) * w * 0.17 * u, high / 2 - w * 0.1 + u * w * (0.95 + 0.18 * i)];
    });
    form(ctx, limb(points, [w * 0.035, w * 0.026, w * 0.012], 26), shade(mixHex(colours.base, colours.inside, 0.4)));
  }
  const outline = capsule(wide, high, t, wobble);
  if (hairs) {
    ctx.strokeStyle = shade(mixHex(colours.base, colours.inside, 0.55));
    ctx.lineWidth = Math.max(1.5, w * 0.014);
    const ring2 = spline([...outline, outline[0]], 84);
    ctx.beginPath();
    ring2.forEach(([px, py], i) => {
      if (i % 2) return;
      const away = Math.atan2(py - Math.sign(py) * Math.max(0, Math.min(Math.abs(py), high / 2 - wide / 2)), px) + 0.16 * Math.sin(i * 2.7 + t * 2.3);
      const long = w * (0.075 + 0.03 * Math.sin(i * 5.3));
      ctx.moveTo(px * 0.98, py * 0.98);
      ctx.lineTo(px + Math.cos(away) * long, py + Math.sin(away) * long);
    });
    ctx.stroke();
  }
  const reach = Math.abs(lamp[0]) * wide / 2 + Math.abs(lamp[1]) * high / 2;
  form(ctx, (c) => blob(c, outline), shade(mixHex(colours.base, colours.inside, 0.35 * swell)),
    orb(-lamp[0] * wide * 0.1, -lamp[1] * high * 0.1, wide * 0.62, shade(colours.inside), 0.35),
    sh(-lamp[0] * reach, -lamp[1] * reach, lamp[0] * reach * 0.15, lamp[1] * reach * 0.15, colours.dark, 0.85 - 0.4 * swell),
    sh(lamp[0] * reach * 1.04, lamp[1] * reach * 1.04, lamp[0] * reach * 0.45, lamp[1] * reach * 0.45, shade(colours.lit), 0.85),
    (c) => { // its own thread, rolled up in the middle
      c.strokeStyle = rgba(shade(colours.lit), 0.34);
      c.lineWidth = w * 0.03;
      c.lineJoin = 'round';
      c.beginPath();
      Array.from({ length: 70 }, (_, k) => k / 69).forEach((u, k) => {
        const px = Math.sin(u * 23 + 0.4 * Math.sin(t)) * w * 0.2 * Math.sin(Math.PI * u) ** 0.5;
        const py = mix(-0.27, 0.27, u) * high + Math.cos(u * 31) * w * 0.07;
        if (k) c.lineTo(px, py);
        else c.moveTo(px, py);
      });
      c.stroke();
    });
  ctx.restore();
}

// ── 2.04 · the dish ──
const DISH = { rimY: 60, floor: 742, front: 905 };
const dishBack = () => litPlate('dish glass', W + 120, 860, [1020, 830], 900, [[0, '#04101a'], [0.3, '#0a2c34'], [0.65, '#1c6a62'], [1, '#7fd6a4']], { flat: 0.72, low: 0.04, high: 0.86, power: 1.6, seed: 31 });
const jelly = () => memo('2a jelly', () => plate(W + 120, 420, (x, y) => {
  const middle = Math.exp(-(((x - 1000) / 900) ** 2));
  return y < 160 ? 0.32 + 0.5 * middle * (0.45 + y / 290) : 0.55 + 0.45 * middle - (y - 160) / 700;
}, [[0, '#0d3a3c'], [0.4, '#277c69'], [0.76, '#9fcb80'], [1, '#fdeaac']], { grain: 0.28, seed: 32 }));
/** Height of the jelly's surface seen from the front: it curves like the dish */
const surface = (x, z = 0) => DISH.floor + z * 120 - 46 * (1 - ((x - 960) / 1200) ** 2) * (1 - z);

/** The glass wall behind, bent: a line of type that follows it */
function onGlass(ctx, t, list, x, y, size) {
  let left = x;
  for (const { w, t: said } of list) {
    const share = xo(lin(said - 0.08, said + 0.34, t));
    const wide = widthOf(ctx, w, { size, sp: 0.02 * size });
    if (share > 0) {
      let inner = left;
      for (const sign of w) {
        const step = widthOf(ctx, sign, { size, sp: 0.02 * size });
        const middle = inner + step / 2;
        const bend = -44 * (1 - ((middle - 960) / 1050) ** 2);
        ctx.save();
        ctx.translate(middle, y + bend);
        ctx.rotate(((middle - 960) / 1050) * 0.075);
        ctx.beginPath();
        ctx.rect(-step, -size, 2 * step, 1.25 * size);
        ctx.clip();
        type(ctx, sign, -step / 2, 3 + (1 - share) * size * 1.05, { size, color: '#0c3b3f', a: 0.7 });
        type(ctx, sign, -step / 2, (1 - share) * size * 1.05, { size, color: '#e9f7dd' });
        ctx.restore();
        inner += step;
      }
    }
    left += wide + 0.24 * size;
  }
}

const drops = memo('2a drops', () => {
  const random = prng(88);
  return Array.from({ length: 22 }, () => ({ a: -Math.PI * (0.06 + 0.88 * random()), v: 380 + 520 * random(), r: 7 + 20 * random(), spin: random() * 6, stretch: random() }));
});

const sliding = (t, s) => mix(18, -18, lin(s.a, s.b, t));
/** fat: false leaves out the one that will get up, front: false what stands in front of it */
export function dish(ctx, t, s, { fat = true, front = true } = {}) {
  const [never, bacteria] = [s.w('never left'), s.w('bacteria')];
  const slide = sliding(t, s);
  form(ctx, ALL, '#04101a');
  // the lab outside, far away and out of focus: lamps over a bench
  ctx.drawImage(dishBack(), -60 + slide * 0.3, -60);
  for (const [x, y, r] of [[180, 150, 90], [420, 118, 60], [760, 96, 52], [1140, 104, 58], [1770, 150, 84]]) halo(ctx, x + slide * 0.2, y, r * 2.1, '#bfe9c4', 0.16, { grain: 0 });

  // your hand on the outside of the glass, pressed flat
  const [hx, hy] = [1490 + slide * 0.5, 452];
  halo(ctx, hx, hy + 60, 330, '#031016', 0.5, { op: 'source-over', grain: 0 });
  hand(ctx, hx, hy, 560, { look: WHO.you.look, pose: POSE.spread, yaw: 4, pitch: 0.6, roll: 5 + 0.8 * osc(t, 1, 2), t, l: 0.2, r: 0.1, under: 0.9, shade: 0.6, elbow: [hx - 40, 1300] });
  form(ctx, box(hx - 420, -60, 840, 800), rgba('#0d4a4a', 0.26));
  for (const [dx, dy, r] of [[-148, -150, 24], [-62, -218, 26], [28, -232, 26], [106, -190, 24], [210, -28, 28]]) halo(ctx, hx + dx, hy + dy, r * 1.7, '#dff7d8', 0.1, { grain: 0 });

  onGlass(ctx, t, spoken(s.T, 'never left', 'lab', never - 0.05, { 'lab,': 'LAB' }), 118 + slide * 0.6, 300, 128);
  onGlass(ctx, t, [{ w: 'ONLY', t: bacteria - 0.06 }, { w: 'BACTERIA', t: bacteria + 0.1 }], 118 + slide * 0.6, 446, 128);

  // the wall of glass: reflections that bend with it, and the rim
  for (const [x, w, a] of [[70, 34, 0.16], [128, 12, 0.12], [1770, 60, 0.13], [1862, 16, 0.2]]) {
    form(ctx, [[x, 30], [x + w, 34], [x + w * 0.94 + 8, 720], [x + 10, 716]], rgba('#d8ffe6', a));
  }
  form(ctx, (c) => {
    c.moveTo(-40, 64);
    c.quadraticCurveTo(960, -28, W + 40, 64);
    c.lineTo(W + 40, 88);
    c.quadraticCurveTo(960, -2, -40, 88);
  }, '#9fe0bf', sh(-40, 0, 700, 0, '#1d5f5c', 0.7), sh(W, 0, 1300, 0, '#e8fff0', 0.7));

  // the jelly, lit from underneath
  form(ctx, (c) => {
    c.moveTo(-60, 742);
    c.quadraticCurveTo(960, 650, W + 60, 742);
    c.lineTo(W + 60, H + 60);
    c.lineTo(-60, H + 60);
  }, '#2f8f74', (c) => c.drawImage(jelly(), -60, 690));
  form(ctx, (c) => {
    c.moveTo(-60, 846);
    c.quadraticCurveTo(960, 940, W + 60, 846);
    c.lineTo(W + 60, 864);
    c.quadraticCurveTo(960, 962, -60, 864);
  }, rgba('#fffbe0', 0.5));

  // the fat one at the back sleeps through it all
  contact(ctx, 930, surface(930) + 34, 330, '#0b3a3a', 0.6, 0.16);
  if (fat) {
    const { x, y, w, h, ...how } = asleep(t, slide);
    rod(ctx, x, y, w, h, { t, ...how });
  }

  if (front) inFront(ctx, t, s);
  // front glass: one long reflection close to the lens
  form(ctx, [[1300, -60], [1420, -60], [1110, H + 60], [930, H + 60]], rgba('#e6fff0', 0.045));
}
/** What happens in the dish in front of the fat one: the small one, the golden die that rolls up to it, and the five that hop out */
function inFront(ctx, t, s) {
  const [attack, bacteria] = [s.w('attack'), s.w('bacteria')];
  const slide = sliding(t, s);
  const dock = bacteria - 0.34;
  const u = lin(attack - 1.15, dock, t);
  const dieX = mix(2060, 648, 1 - (1 - u) ** 1.6);
  const burst = t - bacteria - 0.02;
  const swell = s2(lin(dock + 0.02, bacteria + 0.02, t));
  const small = [430 + slide, 742];
  const shake = burst < 0 ? 5 * swell * Math.sin(t * 46) : 0;
  if (burst < 0) {
    contact(ctx, small[0], 806, 240, '#0b3a3a', 0.65, 0.2);
    rod(ctx, small[0] + shake, small[1] - 16 * swell, 158, 330, { t: t * (1 + swell), turn: Math.PI / 2 - 0.08, light: [0.3, 1], swell, tails: 1 });
  } else {
    const flat = 1 - xo(lin(0, 0.3, burst));
    contact(ctx, small[0], 806, 250, '#0b3a3a', 0.6, 0.18);
    form(ctx, (c) => blob(c, Array.from({ length: 16 }, (_, i) => {
      const a = (i / 16) * 2 * Math.PI;
      const r = 1 + 0.16 * Math.sin(i * 2.4);
      return [small[0] + Math.cos(a) * 196 * r, 800 + Math.sin(a) * mix(24, 110, flat) * r - 60 * flat];
    })), GERM.base, sh(0, 830, 0, 780, GERM.lit, 0.8));
    halo(ctx, small[0], 740, 420, '#fff3c0', 0.75 * (1 - lin(0, 0.4, burst)));
    for (const { a, v, r, stretch, spin } of drops) {
      const y = 730 + Math.sin(a) * v * burst + 1300 * burst * burst;
      const ground = 806 + 34 * stretch;
      const landed = y > ground;
      const time = landed ? (-Math.sin(a) * v + Math.sqrt((Math.sin(a) * v) ** 2 + 5200 * (ground - 730))) / 2600 : burst;
      const [px, py] = [small[0] + Math.cos(a) * v * time * 0.72, Math.min(y, ground)];
      form(ctx, (c) => c.ellipse(px, py, r * (landed ? 1.3 : 1), r * (landed ? 0.45 : 1 - 0.25 * stretch), landed ? 0 : spin, 0, 7), GERM.inside, sh(px, py + r, px, py - r * 0.4, GERM.lit, 0.9));
    }
    // five new ones hop out of it
    for (let i = 0; i < 5; i++) {
      const b = burst - 0.04 - 0.05 * i;
      if (b <= 0) continue;
      const [vx, long] = [[-250, -90, 60, 190, 330][i], 0.62 + 0.05 * i];
      const hop = clamp(b / long);
      const px = small[0] + vx * (hop + 0.12 * lin(long, long + 0.8, b));
      const py = 772 + [18, 44, 58, 40, 14][i] - 4 * hop * (1 - hop) * (210 + 30 * (i % 3));
      const way = roll([Math.sign(vx), 0], b * 5 * (1 - 0.6 * hop));
      contact(ctx, px, 812 + [18, 44, 58, 40, 14][i], 50, '#0b3a3a', 0.6 * hop, 0.3);
      die(ctx, px, py, 34, { turn: way, up: 18, spikes: 1, kind: 'gold', numbers: 0, lamp: [0.2, -0.5, 0.85] });
    }
  }

  // the golden die rolls past your hand as if it were air, straight to the bacterium
  if (u > 0) {
    const way = times(roll([-1, 0], (2060 - dieX) / 118), turn([0, 1, 0], 0.6));
    const y = 836 - 92 * height(way) * 1.24;
    halo(ctx, dieX, y + 10, 270, '#f7c948', 0.4, { grain: 0.2 });
    contact(ctx, dieX, 842, 130, '#0b3a3a', 0.7, 0.24);
    die(ctx, dieX + (burst > 0 ? 60 * xo(lin(0, 0.5, burst)) : 0), y, 92, { turn: way, up: 18, spikes: 1, kind: 'gold', numbers: 0, lamp: [0.2, -0.45, 0.87] });
  }
}

/** 2.03 → 2.04: the rim of the dish grows up around the feet of your chair until it stands higher than you */
export function rimRises(ctx, u, { before, after }) {
  const zoom = mix(1, 1.9, q4(u * 0.9));
  scaled(ctx, 960 - 960 * zoom, 800 - 800 * zoom - 120 * s2(u), zoom, before);
  const rise = s2(u);
  const top = mix(H + 190, -210, rise);
  const deep = mix(170, 70, rise);
  const picture = sheet(0, after);
  const rim = (shift) => (c) => {
    c.moveTo(-60, top + shift - deep);
    c.quadraticCurveTo(960, top + shift + deep, W + 60, top + shift - deep);
  };
  form(ctx, (c) => {
    rim(0)(c);
    c.lineTo(W + 60, H + 60);
    c.lineTo(-60, H + 60);
  }, null, (c) => c.drawImage(picture, 0, 0));
  form(ctx, (c) => {
    rim(-16)(c);
    c.lineTo(W + 60, top + 34 - deep);
    c.quadraticCurveTo(960, top + 34 + deep, -60, top + 34 - deep);
  }, '#bff0d4', sh(0, top - 20, 0, top + 90, '#ffffff', 0.6), sh(-60, 0, 600, 0, '#2d7a70', 0.7));
}

// ── 2.05 · the bouncer ──
/** One drawer front with a brass knob and a frame for a label, 160 × 112: the club door is made of them, and so is the shelf of the pharmacy */
export const drawer = (i, kind = 0) => art(`2a drawer ${i % 4} ${kind}`, 160, 112, (c) => {
  const [base, lit, dark] = [['#2f5f55', '#a5cfa0', '#0b2429'], ['#2a564f', '#9ac794', '#0a2126'], ['#33665a', '#aed6a6', '#0c272b'], ['#2c5a52', '#a0cb9a', '#0a2328']][i % 4];
  form(c, box(0, 0, 160, 112), '#081c21');
  form(c, rrPts(5, 5, 150, 102, 7), base, sh(0, 0, 0, 80, lit, 0.36), sh(0, 112, 0, 62, dark, 0.7), sh(160, 0, 110, 0, dark, 0.35));
  form(c, rrPts(17, 16, 126, 80, 4), base, sh(0, 14, 0, 30, dark, 0.7), sh(0, 98, 0, 78, lit, 0.35));
  form(c, rrPts(50, 27, 60, 24, 3), '#c39a4e', sh(0, 26, 0, 46, '#ffe3a0', 0.8));
  form(c, box(54, 31, 52, 16), '#e9dfc2', sh(0, 50, 0, 36, '#a08d6c', 0.6));
  form(c, (q) => q.arc(80, 72, 9, 0, 7), '#b98a3c', orb(77, 68, 9, '#fff0bb', 0.95), sh(80, 84, 80, 72, '#4d3416', 0.8));
}, 1.5);

export const DOOR = { x: 860, y: 96, cols: 5, rows: 6, k: 0.94 };
const doorBox = { w: DOOR.cols * 160 * DOOR.k, h: DOOR.rows * 112 * DOOR.k };
const alley = () => memo('2a alley', () => art('2a alley wall', W + 120, H + 120, (c) => {
  c.drawImage(litPlate('alley light', W + 120, H + 120, [1330, 860], 760, [[0, '#050b1c'], [0.3, '#0d1c36'], [0.62, '#22405a'], [0.85, '#7a7a5c'], [1, '#ffcf83']], { low: 0.17, high: 0.92, power: 1.3, seed: 41 }), 0, 0);
  const random = prng(5);
  for (let row = 0; row < 21; row++) {
    for (let column = -1; column < 17; column++) {
      const [a, b] = [random(), random()];
      const [x, y] = [column * 122 + (row % 2) * 61, row * 44];
      form(c, rrPts(x + 3, y + 3, 116, 38, 4), rgba(a > 0.5 ? '#ffffff' : '#000000', 0.02 + 0.05 * b), sh(0, y + 44, 0, y + 30, '#02060f', 0.35));
    }
  }
}, 1));
const pavement = () => litPlate('pavement', W + 120, 330, [1370, 20], 720, [[0, '#050a18'], [0.4, '#1b2740'], [0.75, '#8a744d'], [1, '#ffe0a0']], { flat: 0.42, low: 0.06, high: 0.95, power: 1.3, seed: 42 });

/** The picture in his hand: the grey one, and the three words. Origin in the middle of its lower edge */
function warrant(c, said, t) {
  form(c, rrPts(-150, -372, 300, 380, 10), '#efe6cf', sh(170, 0, 60, 0, '#ffcf8a', 0.7), sh(-160, -100, -60, -180, '#7e7690', 0.6));
  form(c, box(-124, -346, 248, 236), '#1c3a44', orb(0, -230, 150, '#47717a', 0.8));
  die(c, 0, -228, 78, { up: 24, spikes: 1, kind: 'grey', numbers: 0, turn: turn([0, 1, 0], 0.5) });
  const text = ['NOT THIS', 'ONE'];
  text.forEach((line, i) => {
    const u = xo(lin(said + i * 0.18, said + i * 0.18 + 0.3, t));
    if (u > 0) type(c, line, 0, -62 + i * 48, { size: 50, align: 'center', color: '#15212f', a: u });
  });
}

const MITT = [[-34, -18], [-6, -34], [22, -30], [40, -8], [36, 18], [8, 32], [-24, 26]];
/** How the fat one lies in the dish, for rod(): the way to the door starts from here */
const asleep = (t, slide) => ({ x: 930 + slide * 0.7, y: 612 + 4 * osc(t, 1, 1), w: 236, h: 520, turn: Math.PI / 2 + 0.03 * osc(t, 1, 4), light: [0.15, 1], dark: 0.12, tails: 1, wobble: 0.018, lit: GERM.lit });

/**
 * The bouncer, feet at (x, y). lean 0..1 = he bends to the picture to compare, shrug 0..1
 * grown 0..1 = on his way out of the dish: from = asleep(…), arms and legs grow out of the body while it gets up
 */
function bouncer(ctx, x, y, { t, lean, shrug, said, bump, grown = 1, from = null }) {
  const skin = GERM.base;
  const own = { x: x + 26 * lean + bump, y: y - 466 - 26 * shrug, w: 470, h: 650, turn: 0.05 * lean + 0.01 * osc(t, 1, 2), light: [0.35, 0.75], dark: 0, tails: 0, wobble: 0.012, lit: '#ffdca6' };
  const go = (key) => (from ? mix(from[key], own[key], grown) : own[key]);
  const body = [go('x'), go('y')];
  const out = from ? s2(lin(0.45, 1, grown)) : 1; // arms and legs
  const [ox, oy] = [body[0] - own.x, body[1] - own.y];
  const reach = (base, point) => [mix(base[0], point[0], out), mix(base[1], point[1], out)];
  const leg = (side) => {
    const hip = [x + side * 112 + ox, y - 250 + oy];
    const [knee, foot] = [reach(hip, [x + side * 150 + ox, y - 120 + oy]), reach(hip, [x + side * 150 + ox, y - 22 + oy])];
    const [fx, fy] = [foot[0], foot[1] + 22 * out];
    form(ctx, limb([hip, knee, foot], [66, 52, 46]), mixHex(skin, GERM.dark, 0.35), sh(x + ox, 0, x + ox + side * 110, 0, '#ffd9a0', 0.55), sh(fx + side * 70, 0, fx + side * 14, 0, GERM.dark, 0.8));
    form(ctx, (c) => blob(c, [[-62, -62], [62, -62], [78, -14], [74, 8, 1], [-74, 8, 1], [-78, -14]].map(([a, b, corner]) => [fx + a * out, fy + b * out, corner])), '#10142e', sh(x + ox, 0, fx + side * 20, 0, '#d9a86a', 0.6));
  };
  if (out > 0.02) {
    leg(-1);
    leg(1);
    const shoulder = [body[0] + 190, body[1] - 110];
    const armBack = [shoulder, reach(shoulder, [body[0] + 330, body[1] + mix(30, -10, shrug)]), reach(shoulder, [body[0] + mix(262, 408, shrug), body[1] + mix(196, -96, shrug)])];
    form(ctx, limb(armBack, [54, 46, 36]), mixHex(skin, GERM.dark, 0.2), sh(armBack[1][0] + 40, armBack[1][1] + 60, ...shoulder, GERM.dark, 0.7), sh(0, body[1] + 260, 0, body[1] + 60, '#ffd9a0', 0.5));
    form(ctx, (c) => blob(c, MITT.map(([a, b]) => [armBack[2][0] + a * 1.3 * out, armBack[2][1] + b * 1.3 * out])), skin, sh(0, armBack[2][1] + 50, 0, armBack[2][1], '#ffd9a0', 0.7));
  }
  rod(ctx, ...body, go('w'), go('h'), {
    t, turn: go('turn'), light: from ? [0, 1].map((i) => mix(from.light[i], own.light[i], grown)) : own.light, tails: from ? 1 - Math.floor(grown + 0.5) : 0, dark: Math.round(go('dark') * 32) / 32, wobble: go('wobble'),
    colours: { ...GERM, lit: from ? mixHex(from.lit, own.lit, Math.round(grown * 16) / 16) : own.lit },
  });
  if (out <= 0.02) return;
  // a bow tie: he takes his job seriously
  scaled(ctx, body[0] - 20, body[1] - 128, out, (c) => {
    for (const side of [-1, 1]) form(c, (q) => blob(q, [[0, -14, 1], [side * 78, -46], [side * 92, 0], [side * 78, 46], [0, 14, 1]]), '#0d1030', sh(0, 60, 0, -10, '#d9a86a', 0.55));
    form(c, rrPts(-19, -22, 38, 44, 10), '#1a1f4a', sh(0, 30, 0, -10, '#ffd9a0', 0.7));
  }, 0.05 * lean);
  // the arm with the picture: he holds it at the top of its edge, the three words stay free
  const shoulder = [body[0] - 180, body[1] - 100];
  const palm = reach(shoulder, [body[0] - mix(300, 270, lean), body[1] + mix(10, -110, lean) - 60 * shrug]);
  scaled(ctx, palm[0] - 158 * out, palm[1] + 262 * out, out, (c) => warrant(c, said, t), -0.06 + 0.03 * osc(t, 1, 5) - 0.1 * lean);
  const front = [shoulder, reach(shoulder, [body[0] - 330, body[1] + mix(40, 10, lean)]), palm];
  form(ctx, limb(front, [56, 48, 36]), skin, sh(front[1][0] - 60, front[1][1] - 40, front[1][0] + 30, front[1][1], GERM.dark, 0.7), sh(front[1][0] + 90, front[1][1] + 70, front[1][0] - 10, front[1][1] - 10, '#ffd9a0', 0.6));
  form(ctx, (c) => blob(c, MITT.map(([a, b]) => [palm[0] - a * 1.25 * out, palm[1] + b * 1.25 * out])), skin, sh(palm[0] + 50, palm[1] + 40, palm[0] - 10, palm[1], '#ffd9a0', 0.8));
}
/** What he does when, and where he stands */
function hisMoves(t, s) {
  const [fight, natural, written, got] = [s.w('fight off'), s.w('natural virus'), s.w('the written'), s.w('got through')];
  const hit = natural - 0.36;
  const compare = kf(t, [[written - 0.15, 0], [written + 0.4, 1, s2], [got - 0.32, 1], [got + 0.1, 0.25, s2]]);
  return {
    t, lean: compare - 0.3 * Math.sin(Math.PI * lin(hit, hit + 0.3, t)), shrug: at(t, got - 0.28, 0.5, s2) * (1 - 0.6 * at(t, got + 0.5, 0.5, s2)), said: fight - 0.02, bump: -14 * ring(t - hit, 2.6, 6),
  };
}
const HE = { x: 1236, y: 894 };
const pan = (t, s) => mix(20, -26, lin(s.a, s.b, t));

/** The hole in the wall at time t: [x, y, w, h] on the screen. up 0..1 = the door goes up all the way */
export const doorHole = (t, s, up = 0) => {
  const lift = 150 * s2(lin(s.w('got through') - 0.62, s.w('got through') - 0.12, t)) + 640 * up;
  const top = DOOR.y + Math.max(0, doorBox.h + 92 - lift);
  return [DOOR.x + pan(t, s) * 0.7, top, doorBox.w, 822 - top];
};
/** Only him. aside 0..1 = he steps out of the way, to the right and out of the picture */
export const guard = (ctx, t, s, aside = 0) => bouncer(ctx, HE.x + pan(t, s) + 1250 * aside, HE.y - 26 * Math.abs(Math.sin(aside * 7)), hisMoves(t, s));

/** man: false leaves him out, legs 0..1 = how much of a shadow his legs throw, aside as above, up 0..1 = the door goes up all the way */
export function doorway(ctx, t, s, { man = true, legs = 1, aside = 0, up: raised = 0 } = {}) {
  const [natural, written, got] = [s.w('natural virus'), s.w('the written'), s.w('got through')];
  const cam = pan(t, s);
  const open = s2(lin(got - 0.62, got - 0.12, t));
  ctx.drawImage(alley(), -60 + cam * 0.5, -60);
  // the door: a whole wall of drawers. It lifts by a hand's breadth, and the light comes from under it
  const [dx, dy] = [DOOR.x + cam * 0.7, DOOR.y];
  const lift = 150 * open + 640 * raised;
  form(ctx, box(dx - 34, dy - 34, doorBox.w + 68, 800), '#071219', sh(0, 900, 0, 300, '#8a6a3c', 0.4));
  form(ctx, box(dx, dy, doorBox.w, 730), '#ffdf9c', sh(0, dy + 400, 0, dy + 720, '#fff6d8', 1));
  if (doorBox.h + 92 > lift) form(ctx, box(dx, dy, doorBox.w, doorBox.h + 92 - lift), '#0a2329', (c) => scaled(c, dx, dy - lift, DOOR.k, (q) => {
    for (let row = 0; row < DOOR.rows + 1; row++) for (let column = 0; column < DOOR.cols; column++) q.drawImage(drawer(row * 3 + column * 7), column * 160, row * 112, 160, 112);
  }), sh(0, dy + 760, 0, dy + 260, '#ffc77a', 0.32 + 0.2 * open), sh(0, dy - 20, 0, dy + 340, '#050d18', 0.66));
  const floor = 822;
  form(ctx, box(-60, floor, W + 120, H), '#0a1226', (c) => c.drawImage(pavement(), -60 + cam, floor));
  // light under the door, over the pavement, with the shadows of his legs
  const strength = 0.4 + 0.6 * open;
  form(ctx, [[dx, floor], [dx + doorBox.w, floor], [dx + doorBox.w + 330, H + 60], [dx - 420, H + 60]], null, (c) => {
    c.globalAlpha *= strength;
    sh(0, floor - 10, 0, H + 160, '#ffd98f', 0.85)(c);
  });
  const x = HE.x + cam + 1250 * aside;
  for (const side of [-1, 1]) {
    const foot = x + side * 150;
    const middle = [foot, foot + side * 130 - 60];
    if (legs > 0.02) form(ctx, [[middle[0] - 70 * legs, floor + 70], [middle[0] + 70 * legs, floor + 70], [middle[1] + 125 * legs, H + 60], [middle[1] - 125 * legs, H + 60]], '#0b1228');
  }
  words(ctx, t, [{ w: 'NATURAL', t: natural }, { w: 'VIRUS', t: natural + 0.38 }], 84 + cam * 0.5, 588, { size: 76, color: '#c9d6d4' });
  // a rope for the queue
  const post = (px) => {
    contact(ctx, px, 912, 90, '#03060f', 0.8);
    form(ctx, box(px - 9, 640, 18, 270), '#8a6a34', sh(px + 12, 0, px - 4, 0, '#ffe2a0', 0.9));
    form(ctx, (c) => c.arc(px, 632, 21, 0, 7), '#b48a42', orb(px + 7, 636, 18, '#fff0c0', 0.9));
    form(ctx, (c) => c.ellipse(px, 910, 54, 14, 0, 0, 7), '#6e5227', sh(px + 60, 0, px - 10, 0, '#ffe2a0', 0.8));
  };
  form(ctx, limb([[-60, 690], [130, 770], [330, 660]], [13, 13, 13]), '#5a3a78', sh(0, 640, 0, 760, '#c7a5e6', 0.5));
  post(330 + cam * 1.1);

  // the grey one bounces off his belly
  const hit = natural - 0.36;
  const [startX, hitX, restX] = [-120, 868, 168];
  const goes = t < hit ? lin(s.a - 0.1, hit, t) : 1;
  const back = lin(hit, hit + 0.75, t);
  const greyX = t < hit ? mix(startX, hitX, goes ** 1.5) : mix(hitX, restX, 1 - (1 - back) ** 2) + cam;
  const up = t < hit ? 30 * Math.abs(Math.sin(goes * 11)) + 210 * goes ** 6 : (4 * back * (1 - back) * 260 + 210 * (1 - back)) + 40 * Math.abs(Math.sin(lin(hit + 0.75, hit + 1.1, t) * Math.PI)) * (1 - lin(hit + 0.75, hit + 1.1, t));
  const greyWay = times(roll([1, 0], t < hit ? goes * 7 : 7 - back * 9), turn([0, 1, 0], 0.4));
  let standing = false;
  const stand = () => { // he stands between those that are through and those that still wait, the grey one before him
    if (standing) return;
    standing = true;
    if (man) guard(ctx, t, s, aside);
    contact(ctx, greyX, 940, 130, '#03060f', 0.8 * (1 - up / 420), 0.2);
    die(ctx, greyX, 938 - 96 - up, 82, { turn: greyWay, up: 16, spikes: 1, kind: 'grey', numbers: 0, lamp: [0.75, 0.3, 0.58] });
  };

  // the written ones: every one a little different. They stop, he compares, and they are through
  const written5 = [
    { r: 64, spikes: 1.5, z: 28, lane: -52 }, { r: 56, spikes: 0.75, z: 96, lane: 44 }, { r: 70, spikes: 1.05, z: 62, lane: -14 }, { r: 52, spikes: 1.8, z: 118, lane: 58 }, { r: 60, spikes: 0.45, z: 40, lane: 6 },
  ].map((one, i) => {
    const waits = 800 - i * 100;
    const come = 1 - (1 - lin(written - 0.75 + 0.07 * i, written + 0.25 + 0.05 * i, t)) ** 2.2;
    const through = lin(got - 0.18 + 0.08 * i, got + 0.42 + 0.08 * i, t) ** 1.3;
    const px = mix(mix(-240 - 130 * i, waits, come), x + one.lane, s2(clamp(through * 1.7)));
    const deep = mix(one.z, -96, s2(clamp((through - 0.35) / 0.65)));
    const size = one.r * (1 - 0.32 * s2(clamp((through - 0.3) / 0.7)));
    const gone = lin(0.94, 1, through);
    const way = times(roll([1, 0], ((px - waits) / size) * 0.8), times(roll([0, -1], through * 4), turn([0, 1, 0], i * 1.3)));
    return { ...one, px, deep, size, gone, way, hop: 26 * Math.abs(Math.sin((t - i * 0.13) * 6.5)) * (1 - through) * lin(written + 0.3, written + 0.5, t) };
  }).filter(({ gone, px }) => gone < 1 && px > -200).sort((a, b) => a.deep - b.deep);
  for (const { px, deep, size, way, hop, spikes, gone } of written5) {
    if (deep >= -30) stand();
    const ground = floor + 58 + deep;
    ctx.save();
    if (deep < -30) { // under the door
      ctx.beginPath();
      ctx.rect(dx, dy + doorBox.h + 92 - lift, doorBox.w, 400);
      ctx.clip();
    }
    contact(ctx, px, ground + 4, size * 1.5, '#1a1424', 0.7 * (1 - gone), 0.22);
    halo(ctx, px, ground - size, size * 2.6, '#f7c948', 0.35 * (1 - gone), { grain: 0.2 });
    die(ctx, px, ground - size * 1.08 - hop, size, { turn: way, up: 16, spikes, kind: 'gold', numbers: 0, lamp: [0.7, 0.35, 0.62] });
    ctx.restore();
  }
  stand();
}

/** 2.04 → 2.05: the fat one gets up. It rises out of the jelly, and where it stands, there is a door */
export function getsUp(ctx, u, { t, s }, next) {
  const share = q4(u);
  const grown = s2(lin(0.02, 0.96, u));
  const picture = sheet(0, (c) => doorway(c, t, next, { man: false, legs: s2(lin(0.45, 1, grown)) }));
  const away = sheet(1, (c) => dish(c, t, s, { fat: false, front: false }));
  // the dish sinks out of the picture like a floor that is lowered, and over its rim the street comes down
  const y = mix(0, H + 90, share);
  ctx.drawImage(picture, 0, Math.min(0, y - H + 70 * (1 - share)));
  ctx.save();
  ctx.beginPath();
  const edge = y + mix(-120, 0, s2(lin(0, 0.3, u)));
  ctx.moveTo(-40, edge + 64);
  ctx.quadraticCurveTo(960, edge - 28, W + 40, edge + 64);
  ctx.lineTo(W + 60, H + 60);
  ctx.lineTo(-60, H + 60);
  ctx.clip();
  ctx.drawImage(away, 0, y);
  ctx.restore();
  // it stands up while everything else goes by
  bouncer(ctx, HE.x + pan(t, next), HE.y, { ...hisMoves(t, next), grown, from: asleep(t, sliding(t, s)) });
  if (y > H) return;
  ctx.save(); // the little ones go down with their dish, in front of its legs
  ctx.translate(0, y);
  inFront(ctx, t, s);
  ctx.restore();
}
