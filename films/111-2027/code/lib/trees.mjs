// Trees through the year, and what the wind takes off them.
import { art, blob, even, form, H, limb, mixHex, orb, P, prng, rgba, sh, W } from '../../../../bausatz/index.mjs';

/** A bare tree. (x, y) = foot of the trunk, h = its height. snowy = snow on every branch that lies flat enough */
export function bareTree(c, x, y, h, { seed = 1, colour = '#1a1f52', lit = '#7f8fd6', snowy = 0, levels = 6 } = {}) {
  const random = prng(400 + seed);
  const grow = (fromX, fromY, angle, long, thick, level) => {
    const bend = (random() - 0.5) * 0.55;
    const middle = [fromX + Math.cos(angle) * long * 0.52, fromY + Math.sin(angle) * long * 0.52];
    const end = [fromX + Math.cos(angle + bend) * long, fromY + Math.sin(angle + bend) * long];
    const line = [[fromX, fromY], middle, end];
    const flat = Math.abs(Math.cos(angle));
    if (level > 0) {
      const arms = level === levels ? 3 : 2;
      for (let i = 0; i < arms; i++) {
        const spread = (i - (arms - 1) / 2) * (arms === 3 ? 0.62 : 0.86) + (random() - 0.5) * 0.34;
        const upright = -Math.PI / 2 - (angle + bend);
        grow(...end, angle + bend + spread + 0.16 * upright, long * (0.66 + 0.18 * random()), thick * (arms === 3 && i !== 1 ? 0.52 : 0.64), level - 1);
      }
    }
    form(c, limb(line, [thick, thick * 0.82, thick * 0.64], 18), colour, thick > 2.4 && sh(fromX - thick * 1.4, fromY, fromX + thick * 0.4, fromY, lit, 0.8));
    if (snowy && flat > 0.45 && thick > 0.9) {
      form(c, limb(line.map(([px, py]) => [px, py - thick * 0.75]), [thick * 0.5, thick * 0.7 + 1, thick * 0.4], 18), rgba(P.cream, 0.95 * snowy));
    }
  };
  // roots spread into the ground
  form(c, (q) => {
    q.moveTo(x - h * 0.062, y + 4);
    q.quadraticCurveTo(x - h * 0.026, y - 6, x - h * 0.024, y - h * 0.09);
    q.lineTo(x + h * 0.024, y - h * 0.09);
    q.quadraticCurveTo(x + h * 0.026, y - 6, x + h * 0.066, y + 4);
    q.closePath();
  }, colour, sh(x - h * 0.05, y, x, y, lit, 0.7));
  grow(x, y, -Math.PI / 2 + 0.03, h * 0.3, h * 0.026, levels);
}

/**
 * A crown full of leaves or blossoms. tones = five colours from the shadow to the light · light = direction the light comes from
 */
export function crown(c, x, y, wide, high, tones, { seed = 1, count = 1500, size = 11, light = -2.3 } = {}) {
  const random = prng(500 + seed);
  const lumps = Array.from({ length: 17 }, (_, i) => {
    const angle = (i / 11) * 2 * Math.PI + random() * 0.4;
    const out = i < 11 ? 0.66 + 0.12 * random() : 0.3 * random();
    return { x: x + wide * out * Math.cos(angle), y: y + high * out * Math.sin(angle), r: (i < 11 ? 0.34 + 0.12 * random() : 0.5) * Math.min(wide, high) };
  }).sort((one, other) => one.y - other.y);
  for (const lump of lumps) form(c, (q) => q.arc(lump.x, lump.y, lump.r, 0, 7), tones[0]);
  const [lightX, lightY] = [Math.cos(light), Math.sin(light)];
  for (const lump of lumps) {
    form(c, (q) => q.arc(lump.x + lightX * lump.r * 0.16, lump.y + lightY * lump.r * 0.16, lump.r * 0.82, 0, 7), tones[1],
      orb(lump.x + lightX * lump.r * 0.5, lump.y + lightY * lump.r * 0.5, lump.r * 0.95, tones[2], 0.9));
  }
  for (let i = 0; i < count; i++) {
    const lump = lumps[Math.floor(random() * lumps.length)];
    const [angle, out] = [random() * 2 * Math.PI, Math.sqrt(random()) * 1.08];
    const [px, py] = [lump.x + lump.r * out * Math.cos(angle), lump.y + lump.r * out * Math.sin(angle)];
    const facing = out * Math.cos(angle - light) * 0.6 + 0.4 * (((px - x) / wide) * lightX + ((py - y) / high) * lightY); // −1 in the shadow … 1 in the light
    const tone = Math.max(0, Math.min(4, Math.round(1.6 + 2.6 * facing + (random() - 0.5) * 1.5)));
    c.fillStyle = tones[tone];
    c.beginPath();
    c.ellipse(px, py, size * (0.7 + 0.6 * random()), size * 0.5, random() * Math.PI, 0, 7);
    c.fill();
  }
}

/** Petals, leaves, seeds: things that sail down over the whole frame. colours = list, fall and wind in px per second */
export function sailing(ctx, t, { colours, count = 60, size = 12, fall = 90, wind = -70, seed = 1, a = 1 } = {}) {
  const random = prng(600 + seed);
  ctx.save();
  ctx.globalAlpha *= a;
  for (let i = 0; i < count; i++) {
    const [x0, y0, near, phase] = [random() * (W + 300), random() * (H + 80), 0.45 + random() ** 2 * 1.3, random() * 7];
    const y = ((y0 + t * fall * near) % (H + 80)) - 40;
    const x = ((((x0 + t * wind * near + 46 * near * Math.sin(t * 1.3 + phase)) % (W + 300)) + W + 300) % (W + 300)) - 150;
    const turn = Math.sin(t * 2.6 + phase);
    ctx.fillStyle = colours[i % colours.length];
    ctx.beginPath();
    ctx.ellipse(x, y, size * near, size * near * (0.18 + 0.4 * Math.abs(turn)), phase + turn, 0, 7);
    ctx.fill();
  }
  ctx.restore();
}

/** Two rows of hills at the horizon, as wide as `wide`, their foot at y */
export function hills(c, y, wide, tones, seed = 3) {
  tones.forEach(([base, lit], row) => {
    const random = prng(seed + row * 7);
    const high = 96 - 38 * row;
    const ridge = even(Array.from({ length: 13 }, (_, i) => [(i / 12) * wide, y - high * (0.35 + 0.65 * random())]).concat([[wide, y + 30, 1], [0, y + 30, 1]]), 140);
    form(c, ridge, base, sh(0, y - high, 0, y, lit, 0.85));
  });
}

/**
 * A fir tree as a sprite, 100 units high, (0, 0) = foot of the trunk. snowy = snow on its branches
 * Draw it with firTree(c, x, y, height, …) as often as you like.
 */
const firPicture = (seed, tone, lit, snowy, floors) => art(`fir ${seed} ${tone} ${lit} ${snowy} ${floors}`, 420, 560, (page) => {
  page.translate(210, 540);
  page.scale(5, 5);
  const random = prng(430 + seed);
  form(page, (q) => q.rect(-2.2, -10, 4.4, 12), mixHex(tone, '#000010', 0.4));
  for (let i = 0; i < floors; i++) { // from the lowest branches to the top
    const y = -8 - (i / floors) * (floors > 7 ? 85 : 78);
    if (floors > 7) { // close to us every branch hangs on its own and ends in several twigs
      const share = 1 - i / (floors + 0.4);
      for (const side of [-1, 1]) {
        const wide = side * (28 * share ** 0.74 * (0.82 + 0.34 * random()) + 1.4);
        const hangs = 2.6 + 5.4 * share * (0.8 + 0.4 * random());
        const under = [0.86, 0.72, 0.58, 0.44, 0.3, 0.16].map((out, n) => [wide * out, y + hangs * out ** 1.4 + (n % 2 ? 1.1 + 2 * share * random() : 0.2) * (0.5 + 0.5 * share), 1]);
        const branch = [[0, y - 6 - 3 * share, 1], [wide * 0.4, y - 2.4 - 0.6 * share + hangs * 0.2], [wide, y + hangs * 0.94, 1], ...under, [0, y + 3, 1]];
        form(page, (q) => blob(q, branch, { k: 0.3 }), tone, side < 0 && sh(wide, y + hangs * 0.5, wide * 0.2, y - 1, lit, 0.75), sh(0, y + 5, 0, y - 5, '#050724', 0.4));
      }
      continue;
    }
    const wide = 31 * (1 - i / (floors + 0.6)) * (0.92 + 0.16 * random());
    const high = 24 - (i * 8.4) / floors;
    const tip = (side) => [side * wide, y + 3 * random(), 1];
    const fringe = (side) => [tip(side), [side * wide * 0.55, y - 1], [side * wide * 0.2, y + 2.4]];
    const branch = [[0, y - high, 1], [wide * 0.42, y - high * 0.42], ...fringe(1), ...fringe(-1).reverse(), [-wide * 0.42, y - high * 0.42]];
    form(page, (q) => blob(q, branch, { k: 0.3 }), tone, sh(-wide, y - 4, -wide * 0.1, y - 2, lit, 0.75), sh(0, y + 4, 0, y - high * 0.5, '#050724', 0.45));
    if (snowy) form(page, (q) => blob(q, [[0, y - high, 1], [-wide * 0.42, y - high * 0.42], [...tip(-1).slice(0, 2), 1], [-wide * 0.6, y - high * 0.22], [-wide * 0.2, y - high * 0.42], [wide * 0.15, y - high * 0.5]], { k: 0.3 }), P.cream, sh(wide * 0.2, y, -wide * 0.4, y - 8, '#8ea4e2', 0.9));
  }
  if (floors > 7) form(page, (q) => blob(q, [[0, -98, 1], [1.3, -84, 1], [-1.3, -84, 1]]), tone);
}, floors > 7 ? 2 : 1);
export function firTree(c, x, y, high, { seed = 1, tone = '#1c2a6c', lit = '#6c7fd6', snowy = 0, floors = 7 } = {}) {
  const size = high / 500; // the tree itself is 500 px high on its page
  c.drawImage(firPicture(seed, tone, lit, snowy, floors), x - 210 * size, y - 540 * size, 420 * size, 560 * size);
}
/** A tree that stands beside us while we look up: it points from its foot to its top. [x, foot, z] in the world, high in metres */
export function firFromBelow(c, see, [x, foot, z], high, style) {
  const top = see([x, foot + high, z]);
  let low = foot;
  while (low < foot + high && see([x, low, z])[3] < 0.6) low += high / 16;
  if (top[3] < 0.6 || low > foot + 0.8 * high) return;
  const below = see([x, low, z]);
  const angle = Math.atan2(top[1] - below[1], top[0] - below[0]) + Math.PI / 2;
  const size = high * top[2];
  c.save();
  c.translate(top[0], top[1]);
  c.rotate(angle);
  firTree(c, 0, size, size, style);
  c.restore();
}
