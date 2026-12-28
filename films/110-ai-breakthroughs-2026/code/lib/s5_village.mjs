// S.03: a sleeping village on a slope in the moonlight. We look over the rim of its well, down in the water the gold trembles, and only the dog has noticed. The light fell in here out of the thirty.
import {
  art, blob, circlePts, clamp, form, H, halo, limb, lin, mix, mixHex, orb, osc, plate, memo, prng, q4, rgba, s2, scaled, sh, trace, W, xo,
} from '../../../../bausatz/index.mjs';
import { GOLD } from './look.mjs';
import { numbersScene, thirtyLight } from './s5_field.mjs';
import { gloom, heaps, heard, inside, oval, spark, stars, still, way } from './s5_parts.mjs';

/** The well on the screen: middle and half axes of its mouth, the water lies `down` px lower */
export const WELL = { x: 800, y: 742, rx: 540, ry: 236, down: 92, waterX: 476, waterY: 205, rim: [150, 78] };
const WATER = [WELL.x, WELL.y + WELL.down];
const HORIZON = 392;
const NIGHT = { stone: '#5a5b93', light: '#cfd0f2', mid: '#7f80b8', dark: '#1a1a45', deep: '#0c0d2c', roof: '#2e2f63' };
const MOON = [1580, 96];

const times = (s) => {
  const w = heard(s);
  return { a: s.r('S.03'), drop: s.r('S.03') + 0.46, whisper: w('whispered', 'S.03'), shook: w('shook', 'S.03'), e: s.r('S.04') };
};

// ── the village ──
const slopeAt = (x) => 300 + 34 * Math.cos((x - 700) / 420) - 0.03 * x;
/** A house with its gable towards us. The moon stands to the upper right */
function house(c, x, y, wide, high, long, tone, side) {
  const [l, r] = [x - wide / 2, x + wide / 2];
  const [top, ridge] = [y - high, y - high - wide * 0.42];
  const dx = long * side;
  const near = side > 0 ? r : l; // the long wall lies on this side
  form(c, [[l, y], [r, y], [r - 120, y + 34 + 0.2 * high], [l - 200, y + 34 + 0.2 * high]], rgba('#0a0b28', 0.55)); // its shadow falls down to the left
  form(c, [[near, y], [near + dx, y - 0.16 * long], [near + dx, y - 0.16 * long - high], [near, top]], mixHex(tone, NIGHT.dark, side > 0 ? 0.05 : 0.6), sh(near + dx, 0, near, 0, side > 0 ? NIGHT.light : NIGHT.dark, 0.5));
  form(c, [[l, y], [r, y], [r, top], [x, ridge], [l, top]], mixHex(tone, NIGHT.dark, 0.35), sh(r, top, l, y, NIGHT.light, 0.35), sh(0, y, 0, top, NIGHT.dark, 0.5));
  form(c, [[near + 6 * side, top + 8], [near + dx + 6 * side, top + 8 - 0.16 * long], [x + dx, ridge - 0.16 * long], [x, ridge - 2]], NIGHT.roof, sh(x + dx, ridge - 40, x + dx * 0.2, top, side > 0 ? '#b9bcf0' : '#41427c', 0.75));
  form(c, [[l - 7, top + 10], [x, ridge - 8], [r + 7, top + 10], [r + 7, top + 3], [x, ridge - 17], [l - 7, top + 3]], '#9a9cd2', sh(r, 0, l, 0, '#e8e9ff', 0.7));
  for (const [wx, wy] of [[-0.24, 0.66], [0.2, 0.66]]) { // the shutters are closed
    const [px, py, pw, ph] = [x + wx * wide, y - wy * high, wide * 0.17, high * 0.26];
    form(c, [[px, py], [px + pw, py], [px + pw, py + ph], [px, py + ph]], '#23244f', sh(px + pw, 0, px, 0, '#6a6cab', 0.6));
    form(c, [[px + pw / 2 - 1, py], [px + pw / 2 + 1, py], [px + pw / 2 + 1, py + ph], [px + pw / 2 - 1, py + ph]], '#12133a');
  }
  form(c, [[x - wide * 0.09, y], [x + wide * 0.09, y], [x + wide * 0.09, y - high * 0.3], [x - wide * 0.09, y - high * 0.3]], '#17183f');
  if (wide > 90) form(c, [[x + wide * 0.2, ridge + wide * 0.02], [x + wide * 0.33, ridge + wide * 0.02], [x + wide * 0.33, ridge - wide * 0.2], [x + wide * 0.2, ridge - wide * 0.2]], '#4d4e88', sh(x + wide * 0.36, 0, x + wide * 0.2, 0, '#c9cbf4', 0.7));
}
function church(c, x, y, k) {
  scaled(c, x, y, k, (q) => {
    form(q, [[-34, 0], [34, 0], [34, -190], [-34, -190]], '#4a4b86', sh(40, 0, -30, 0, '#d9dbfa', 0.8), sh(0, 0, 0, -120, NIGHT.dark, 0.5));
    form(q, [[-42, -188], [42, -188], [0, -318]], NIGHT.roof, sh(44, -200, -16, -230, '#aeb1ea', 0.85));
    form(q, [[-13, -118], [13, -118], [13, -160], [0, -172], [-13, -160]], '#14153c');
    form(q, circlePts(0, -76, 14, 28), '#b9bbe6', sh(16, -80, -14, -70, '#ffffff', 0.4));
  });
}
const sky = () => memo('5 village sky', () => plate(W + 160, 480, (x, y) => clamp(0.16 + 0.5 * (y / 480) ** 1.6 + 0.62 * Math.exp(-Math.hypot(x - MOON[0] - 80, (y - MOON[1]) * 1.15) / 330)), [[0, '#0b0f38'], [0.45, '#2a2f72'], [0.8, '#6a6cae'], [1, '#a9abdd']], { grain: 0.32, seed: 51 }));
const village = () => art('5 village', W + 160, 560, (c) => {
  c.translate(80, 0);
  const ridge = (dy, wave) => [...Array.from({ length: 56 }, (_, i) => [i * 38 - 90, slopeAt(i * 38) + dy + wave * Math.sin(i * 0.9)]), [W + 100, 560], [-100, 560]];
  form(c, ridge(-86, 6), '#383a78', sh(1700, 160, 700, 330, '#8d90d0', 0.7));
  for (let i = 0; i < 46; i++) { // a wood on the crest
    const x = -80 + i * 46 + 13 * Math.sin(i * 5);
    const y = slopeAt(x) - 74;
    form(c, circlePts(x, y, 20 + 8 * Math.sin(i * 2.3), 22), '#262860', orb(x + 10, y - 12, 18, '#7577bb', 0.7));
  }
  form(c, ridge(-34, 4), '#30326c', sh(1800, 200, 500, 420, '#7d80c4', 0.55));
  // a lane climbs from the well up to the church
  form(c, [[700, 560], [1010, 560], [1052, 410], [1010, 350], [1052, 300], [1034, 296], [968, 350], [960, 410]], '#7d7fbb', sh(1060, 280, 800, 540, '#d5d7f8', 0.6));
  church(c, 1084, 292, 0.84);
  const random = prng(77);
  for (const [y, size, list] of [
    [-2, 0.6, [80, 220, 372, 520, 668, 812, 1248, 1392, 1530, 1690, 1830]],
    [44, 0.86, [10, 214, 440, 640, 838, 1200, 1420, 1650, 1880]],
    [70, 1.22, [-20, 300, 610, 1230, 1530, 1840]],
  ]) {
    for (const x of list) {
      const wide = mix(104, 132, random()) * size;
      house(c, x, slopeAt(x) + y, wide, mix(74, 96, random()) * size, mix(56, 92, random()) * size, mixHex('#6a6aa4', '#8480a8', random()), x > 1020 ? -1 : 1);
    }
  }
}, 1);

// ── the square and the well ──
const cobbles = () => art('5 cobbles', W + 160, H - HORIZON + 80, (c) => {
  c.translate(80, -HORIZON);
  const random = prng(431);
  const list = [];
  for (let y = HORIZON + 4; y < H + 60;) {
    const v = (y - HORIZON) / (H - HORIZON);
    const [high, wide] = [mix(8, 54, v), mix(20, 122, v)];
    for (let x = -80 - random() * wide; x < W + 80;) {
      const own = wide * mix(0.74, 1.2, random());
      const inWell = ((x + own / 2 - WELL.x) / (WELL.rx + 60)) ** 2 + ((y + high / 2 - WELL.y) / (WELL.ry + 30)) ** 2 < 1;
      if (!inWell) list.push({ x: x + own / 2, y: y + high / 2 + (random() - 0.5) * high * 0.2, rx: own * 0.47, ry: high * 0.44, tone: Math.floor(random() * 5) });
      x += own;
    }
    y += high * 0.98;
  }
  const stone = (dx, dy, kx, ky) => (q, { x, y, rx, ry }) => q.roundRect(x + dx * rx - rx * kx, y + dy * ry - ry * ky, 2 * rx * kx, 2 * ry * ky, [ry * ky * 0.9, ry * ky * 0.7, ry * ky, ry * ky * 0.8]);
  heaps(c, list, '#1d1e4f', stone(0, 0.14, 1, 0.96));
  for (let tone = 0; tone < 5; tone++) heaps(c, list.filter((one) => one.tone === tone), mixHex('#3f417b', '#5c5d98', tone / 4), stone(0.01, -0.04, 0.96, 0.9));
  for (let tone = 0; tone < 5; tone++) heaps(c, list.filter((one) => one.tone === tone), mixHex('#4b4d88', '#6a6ba8', tone / 4), stone(0.05, -0.16, 0.84, 0.68));
  heaps(c, list, '#8587c2', (q, { x, y, rx, ry }) => q.roundRect(x - rx * 0.3, y - ry * 0.86, rx * 1.08, Math.max(1, ry * 0.2), ry * 0.1)); // the edge towards the moon
}, 1);
const ringPart = (a0, a1, [rx0, ry0], [rx1, ry1], dy0 = 0, dy1 = 0) => {
  const arc = (rx, ry, dy) => Array.from({ length: 9 }, (_, i) => { const a = mix(a0, a1, i / 8); return [WELL.x + rx * Math.cos(a), WELL.y + dy + ry * Math.sin(a)]; });
  return [...arc(rx0, ry0, dy0), ...arc(rx1, ry1, dy1).toReversed()];
};
const wellStone = () => art('5 well', W + 160, H + 200, (c) => {
  c.translate(80, 0);
  const { x, y, rx, ry, rim: [rw, rh] } = WELL;
  form(c, oval(x - 70, y + 26, rx + rw + 60, ry + rh + 24), rgba('#0a0b26', 0.6)); // the moon throws the shadow of the rim to the lower left
  form(c, (q) => { q.ellipse(x, y, rx + rw - 5, ry + rh - 4, 0, Math.PI, 2 * Math.PI); q.ellipse(x, y + 130, rx + rw - 5, ry + rh - 4, 0, 0, Math.PI); q.closePath(); trace(q, oval(x, y, rx + 3, ry + 2).toReversed()); }, '#15163f');
  const count = 17;
  const gap = 0.012;
  for (let i = 0; i < count; i++) { // the outer wall, then the ring of worn stones on it
    const [a0, a1] = [(i / count) * 6.2832 + gap + 0.1, ((i + 1) / count) * 6.2832 - gap + 0.1];
    const middle = (a0 + a1) / 2;
    const out = [rx + rw, ry + rh];
    if (Math.sin(middle) > -0.2) form(c, ringPart(a0, a1, out, out, 0, 130), '#34356c', sh(x + rx, 0, x - rx, 0, '#7072b0', 0.6));
    const bright = clamp(0.5 + 0.5 * Math.cos(middle + 0.9));
    const [gx, gy] = [x + (rx + rw / 2) * Math.cos(middle), y + (ry + rh / 2) * Math.sin(middle)];
    form(c, ringPart(a0, a1, [rx, ry], out), mixHex('#5b5c98', '#8f91c9', bright), sh(gx + 120, gy - 90, gx - 60, gy + 40, '#e6e7fb', 0.35 + 0.45 * bright), sh(gx - 160, gy + 60, gx + 20, gy, '#25265c', 0.55));
    form(c, ringPart(a0, a1, [rx, ry], [rx + 12, ry + 7]), mixHex('#8486c0', '#dcdefa', bright));
  }
}, 1);
/** The wall inside, seen on the far side, in courses that get darker towards the water */
const shaft = () => art('5 shaft of the well', W + 160, H + 200, (c) => {
  c.translate(80, 0);
  const { x, y, rx, ry, down, waterX, waterY } = WELL;
  form(c, oval(x, y, rx, ry), NIGHT.deep);
  const rows = 5;
  for (let j = 0; j < rows; j++) {
    const at = (v) => [[mix(rx, waterX, v), mix(ry, waterY, v)], mix(0, down, v)];
    const [[size0, dy0], [size1, dy1]] = [at(j / rows), at((j + 0.9) / rows)];
    for (let i = 0; i < 22; i++) {
      const [a0, a1] = [Math.PI + ((i + (j % 2) / 2) / 22) * Math.PI + 0.012, Math.PI + ((i + 1 + (j % 2) / 2) / 22) * Math.PI - 0.012];
      const lit = clamp(Math.cos((a0 + a1) / 2 - 4.1)) * (1 - j / rows); // the moon reaches the left side
      form(c, ringPart(a0, a1, size0, size1, dy0, dy1), mixHex(mixHex('#393b78', '#0e1038', j / rows), '#9b9dd6', 0.65 * lit));
    }
  }
}, 1);

// ── the dog ── 1000 units high while it sits, facing left. up 0..1 = its head: asleep on its chest … raised
function dog(ctx, x, y, h, t, up, glow) {
  scaled(ctx, x, y, h / 1000, (c) => {
    form(c, [[-260, 10], [360, -20], [80, 120], [-1050, 320], [-1180, 270]], rgba('#0c0d2e', 0.6)); // shadow
    const [fur, lit, dark] = ['#5b4a63', '#d6d3f0', '#1b1638'];
    const breath = 8 * osc(t, 3.4);
    form(c, limb([[300, -70], [470, -40], [620, -60], [700, -120 - 40 * up * osc(t, 0.7)]], [44, 40, 32, 12], 30), fur, sh(500, -160, 480, 0, lit, 0.7));
    form(c, (q) => blob(q, [[-140, -640], [40, -700], [190 + breath, -520], [330, -260], [360, -60], [250, 0], [40, -10], [-90, -120], [-190 - breath, -380]]), fur, sh(420, -560, 60, -300, lit, 0.85), sh(-260, -200, 40, -260, dark, 0.7));
    form(c, (q) => blob(q, [[120, -290], [280, -300], [370, -160], [340, -10], [110, 6], [60, -120]]), mixHex(fur, dark, 0.15), sh(420, -330, 160, -100, lit, 0.7));
    for (const [dx, tone] of [[56, mixHex(fur, dark, 0.45)], [-60, fur]]) form(c, limb([[-70 + dx, -420], [-90 + dx, -200], [-86 + dx, -40], [-150 + dx, -14]], [66, 40, 34, 30], 30), tone, sh(40 + dx, 0, -110 + dx, 0, lit, 0.5), sh(-190 + dx, 0, -70 + dx, 0, dark, 0.5));
    c.save();
    c.translate(-20, -640);
    c.rotate(mix(-0.72, 0.1, up)); // the nose sinks to the chest, then it points at the well
    form(c, limb([[60, 90], [10, -40], [-50, -130]], [130, 112, 96], 24), fur, sh(180, -100, -20, 0, lit, 0.8), sh(-160, 60, 0, 0, dark, 0.6));
    form(c, (q) => blob(q, [[-20, -330], [80, -260], [70, -130], [-60, -80], [-210, -90], [-330, -120], [-350, -180], [-230, -220], [-140, -300]]), fur, sh(140, -360, -60, -170, lit, 0.9), sh(-240, -60, -140, -170, dark, 0.6));
    form(c, circlePts(-342, -166, 25, 22), '#120e2a', orb(-350, -176, 9, '#cfd0ff', 0.9));
    const ear = mix(0.5, -0.35, up);
    c.translate(30, -270);
    c.rotate(ear);
    form(c, (q) => blob(q, [[-50, 20], [-30, -90], [30, -190], [80, -90], [70, 30]]), mixHex(fur, dark, 0.35), sh(110, -100, 0, 0, lit, 0.7));
    c.restore();
  });
  halo(ctx, x - 0.28 * h, y - 0.42 * h, 0.5 * h, GOLD.base, 0.34 * glow, { grain: 0.3 }); // the gold out of the well lies on its chest
}

// ── the water ──
/** born = seconds when the rings started, power = how much gold, still0..1 = level mirror */
function water(ctx, t, m, power) {
  const [x, y] = WATER;
  const { waterX: rx, waterY: ry } = WELL;
  inside(ctx, (c) => c.ellipse(WELL.x, WELL.y, WELL.rx, WELL.ry, 0, 0, 7), (c) => inside(c, (q) => q.ellipse(x, y, rx, ry, 0, 0, 7), (q) => {
    form(q, oval(x, y, rx, ry), '#0d1246', sh(x + 200, y - ry, x - 100, y + 40, '#5b62b4', 0.7), sh(0, y - ry, 0, y - ry * 0.55, '#05071f', 0.8));
    halo(q, x + 20, y + 40, 560, GOLD.deep, 0.9 * power, { flat: 0.45, grain: 0.35, op: 'source-over' });
    halo(q, x + 10 + 5 * osc(t, 0.19), y + 46, 380 * (1 + 0.05 * osc(t, 0.16)), GOLD.base, power, { flat: 0.4, grain: 0.3, op: 'source-over' });
    halo(q, x + 10, y + 46, 150 * (1 + 0.08 * osc(t, 0.21, 1)), GOLD.core, power, { flat: 0.36, grain: 0.15 });
    // fine rings run outwards, close together and trembling
    const since = t - m.drop;
    for (let i = 0; i < 15; i++) {
      const age = since * 0.42 - i * 0.075;
      if (age <= 0) continue;
      const out = age % 1.125;
      const wave = 1 + 0.012 * Math.sin(t * 34 + i * 2) * power;
      const fade = s2(lin(0.02, 0.14, out)) * (1 - s2(lin(0.7, 1.1, out)));
      const [wide, high] = [rx * 1.15 * out * wave, ry * 1.1 * out * wave];
      if (fade <= 0) continue;
      q.save();
      q.globalAlpha *= fade * mix(0.35, 0.95, power);
      form(q, (p) => { trace(p, oval(x + 10, y + 44, wide, high, 0, 90)); trace(p, oval(x + 10, y + 46, wide - mix(3, 9, out), high - mix(2, 5, out), 0, 90).toReversed()); }, '#ffe9a6', sh(x - 100, 0, x - rx, 0, '#9298e4', 0.8), sh(x + 200, 0, x + rx, 0, '#dfe2ff', 0.8));
      q.restore();
    }
    for (let i = 0; i < 6; i++) { // the moon, broken by the rings
      const [mx, half] = [x + 316 + 11 * Math.sin(t * 5 + i * 1.7), 46 * Math.sqrt(1 - ((i - 2.5) / 3.2) ** 2)];
      form(q, limb([[mx - half, y - 104 + i * 11], [mx, y - 106 + i * 11], [mx + half, y - 104 + i * 11]], [1, 3.6, 1], 12), '#e3e5ff');
    }
  }));
}

export function villageScene(ctx, t, s, { lit = null } = {}) {
  const m = times(s);
  const u = s2(lin(m.a - 0.3, m.e + 0.5, t));
  const power = lit ?? xo(lin(0, 0.7, t - m.drop)) * (0.86 + 0.14 * osc(t, 0.23));
  const shake = lin(m.shook - 0.04, m.shook + 0.05, t) * (1 - s2(lin(m.shook + 0.2, m.shook + 0.75, t)));
  ctx.save();
  ctx.translate(WELL.x + 4 * shake * osc(t, 0.075), 760 + 6 * shake * osc(t, 0.09, 1));
  ctx.scale(1 + 0.05 * u, 1 + 0.05 * u); // slowly over the rim
  ctx.translate(-WELL.x, -760);
  ctx.drawImage(sky(), -80, 0);
  stars(ctx, 41, 120, 260, 0.8, t);
  halo(ctx, ...MOON, 200, '#e6e8ff', 0.7);
  form(ctx, circlePts(...MOON, 36, 60), '#f6f4ff', orb(MOON[0] - 14, MOON[1] + 14, 30, '#a5a8dc', 0.55));
  ctx.drawImage(village(), -80, 0);
  form(ctx, [[-80, HORIZON + 6], [W + 80, HORIZON - 4], [W + 80, H + 80], [-80, H + 80]], '#191a4a');
  for (const [reach, a] of [[1500, 0.9], [1150, 1]]) halo(ctx, WELL.x, WELL.y, reach, GOLD.base, a * power * (0.85 + 0.15 * osc(t, 0.17)), { flat: 0.44, grain: 0.2 }); // gold in the joints
  ctx.drawImage(cobbles(), -80, HORIZON);
  gloom(ctx, 1240, 520, { a: 0.5, near: 380, far: 1400, tone: '#2a2c70' });
  ctx.drawImage(shaft(), -80, 0);
  water(ctx, t, m, power);
  ctx.drawImage(wellStone(), -80, 0);
  halo(ctx, WELL.x, WELL.y - 200, 560, GOLD.base, 0.3 * power, { flat: 0.6, grain: 0.35 });
  dog(ctx, 1672, 770, 292, t, q4(lin(m.whisper - 0.12, m.whisper + 0.36, t)), power);
  ctx.restore();
}

// ── S.02 ⇒ S.03: the light falls out of the thirty into the ground, the camera sinks after it, under the ground lies the night of the village ──
const EARTH = 520; // px of ground between the two pictures
const earth = () => art('5 earth', W + 160, EARTH + 160, (c) => {
  const lip = (x, k) => 40 * k + 10 * Math.sin(x * 0.011 + k) + 6 * Math.sin(x * 0.031 + 2 * k);
  form(c, [...Array.from({ length: 70 }, (_, i) => [i * 30, lip(i * 30, 0) + 20]), [W + 160, EARTH + 160], [0, EARTH + 160]], '#0b0f38', sh(0, 0, 0, EARTH, '#2c2f6c', 0.7));
  const random = prng(12);
  for (let i = 0; i < 90; i++) {
    const [x, y, r] = [random() * (W + 160), 80 + random() ** 1.3 * (EARTH - 70), mix(6, 44, random() ** 2)];
    const stone = circlePts(x, y, r, 7).map(([px, py]) => [mix(x, px, mix(0.8, 1.35, random())), mix(y, py, mix(0.55, 0.85, random()))]);
    form(c, stone, mixHex('#22255c', '#383b7c', random()), sh(x + r, y - r, x - 0.4 * r, y + 0.3 * r, '#6d70b4', 0.6));
  }
  c.globalCompositeOperation = 'destination-out'; // it goes over into the sky
  const fade = c.createLinearGradient(0, EARTH - 180, 0, EARTH + 160);
  fade.addColorStop(0, 'rgba(0,0,0,0)');
  fade.addColorStop(0.9, 'rgba(0,0,0,1)');
  c.fillStyle = fade;
  c.fillRect(0, EARTH - 180, W + 160, 340);
}, 1);
export const intoTheWell = way(0.5, 1.1, (ctx, u, { t, s, next }) => {
  const shift = (H + EARTH) * s2(lin(0.12, 1, u));
  const [from, to] = [thirtyLight(), [WELL.x + 10, H + EARTH + WATER[1] + 40]];
  const fall = lin(0.02, 0.87, u) ** 1.7;
  const at = [mix(from[0], to[0], s2(fall)), mix(from[1], to[1], fall) - shift];
  if (shift < H) ctx.drawImage(still(0, (c) => numbersScene(c, t, s, { left: 1 - s2(lin(0, 0.2, u)) })), 0, -shift);
  if (shift > EARTH) ctx.drawImage(still(1, (c) => villageScene(c, t, next)), 0, H + EARTH - shift);
  else form(ctx, [[-80, H + EARTH - shift], [W + 80, H + EARTH - shift], [W + 80, H + 80], [-80, H + 80]], '#0b0f38');
  form(ctx, [[-80, H + 60 - shift], [W + 80, H + 60 - shift], [W + 80, H + EARTH + 2 - shift], [-80, H + EARTH + 2 - shift]], '#0b0f38');
  ctx.drawImage(earth(), -80, H - 20 - shift);
  if (fall <= 0 || fall >= 1) return;
  const tail = Math.min(at[1] - 20, 620 * Math.sin(Math.PI * fall));
  form(ctx, limb([[at[0] - 14 * s2(fall), at[1] - tail], [at[0], at[1] - tail * 0.4], at], [0.5, 4, 9], 30), GOLD.light, sh(0, at[1] - tail, 0, at[1], GOLD.deep, 0.8));
  spark(ctx, ...at, 13);
});
