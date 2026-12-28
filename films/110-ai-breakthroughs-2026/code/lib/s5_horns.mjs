// S.07 and S.08, one shot: megaphones shoot out of the grass and shout. One after the other they close like flowers in the evening, yours last. Then there is only the fine golden wave of a cricket.
import {
  art, circlePts, clamp, form, H, halo, limb, lin, mix, mixHex, osc, personS, prng, rgba, s2, scaled, sh, type, W, xo,
} from '../../../../bausatz/index.mjs';
import { GOLD, WHO } from './look.mjs';
import { arm, blade, contact, gloom, heaps, heard, stars, still, way } from './s5_parts.mjs';

/** Where the cricket sits */
export const CRICKET = [960, 700];
const PETAL = { plum: '#8c3f86', rose: '#c25f8c', rust: '#a4526a', violet: '#5f4a9c', petrol: '#3a6a8c', yours: '#e9ab2a' };

/** Every flower: foot x, place of its throat, direction of its mouth, length, radius of the mouth, colour, its turn to close 0..1, layer 0 far … 2 near, and what it shouts */
const FLOWERS = [
  { foot: 60, x: 150, y: 620, a: -1.9, long: 190, r: 84, tone: 'violet', late: 0.3, layer: 0 },
  { foot: 180, x: 210, y: 740, a: -1.2, long: 170, r: 76, tone: 'rose', late: 0.08, layer: 0 },
  { foot: 640, x: 690, y: 640, a: -1.85, long: 180, r: 80, tone: 'petrol', late: 0.42, layer: 0 },
  { foot: 1240, x: 1210, y: 650, a: -1.25, long: 180, r: 80, tone: 'plum', late: 0.2, layer: 0 },
  { foot: 1590, x: 1580, y: 730, a: -1.1, long: 165, r: 72, tone: 'violet', late: 0.5, layer: 0 },
  { foot: 1800, x: 1770, y: 610, a: -1.3, long: 190, r: 86, tone: 'rose', late: 0.34, layer: 0 },
  { foot: 290, x: 340, y: 700, a: -1.4, long: 280, r: 140, tone: 'rose', late: 0.58, layer: 1, word: 'NOW!', at: [400, 176, 178], cue: 0 },
  { foot: 1640, x: 1590, y: 700, a: -1.74, long: 280, r: 140, tone: 'plum', late: 0.7, layer: 1, word: 'LIVE!', at: [1520, 172, 178], cue: 1 },
  { foot: 660, x: 590, y: 950, a: -1.08, long: 300, r: 165, tone: 'petrol', late: 0.82, layer: 1, word: 'BREAKING!', at: [960, 344, 188], cue: 2 },
  { foot: 1330, x: 1370, y: 940, a: -1.95, long: 290, r: 150, tone: 'rust', late: 0.64, layer: 1 },
  { foot: -120, x: -120, y: 1080, a: -0.76, long: 520, r: 290, tone: 'violet', late: 0.02, layer: 2 },
  { foot: 2070, x: 2060, y: 1110, a: -2.4, long: 520, r: 285, tone: 'rust', late: 0.12, layer: 2 },
]; // the words stand in the open sky, and round the cricket there is room

const times = (s) => {
  const w = heard(s);
  return {
    a: s.r('S.07'), cue: [w('listening', 'S.07') - 0.04, w('whatever', 'S.07') - 0.04, w('screams', 'S.07') - 0.04],
    close: s.r('S.08') + 0.2, last: w('moment', 'S.08') - 0.1, still: s.r('S.08') + 3.95, e: s.r('S.09'),
  };
};
/** 0 = open … 1 = closed */
const closing = (t, m, late) => s2(lin(0, 1.05, t - mix(m.close, m.last - 0.9, late)));

// ── a megaphone that is a flower ── axis along +x, throat at 0, mouth at `long`
function horn(c, long, r, tone, shut, { shake = 0, lamp = [-1, -0.6], dark = 0 } = {}) {
  const L = long * mix(1, 1.16, shut);
  const radius = (v) => mix(r * (0.13 + 0.17 * v + 0.7 * v ** 3.2), r * (0.13 + 0.3 * Math.sin(Math.PI * Math.min(1, v * 0.98 + 0.02) ** 0.85)), shut) * (1 + shake * 0.05 * v);
  const lip = (phi, k = 1) => {
    const own = radius(1) * k * (1 + 0.07 * (1 - shut) * Math.cos(6 * phi));
    return [L + 0.36 * own * Math.cos(phi) + 0.05 * r * (1 - shut) * Math.cos(6 * phi), own * Math.sin(phi)];
  };
  const base = mixHex(PETAL[tone], '#241a4a', dark);
  const [light, deep] = [mixHex(tone === 'yours' ? '#fff0ae' : '#ffc9b0', base, dark * 0.75), mixHex(base, '#1c1240', 0.72)];
  const side = (sign) => Array.from({ length: 18 }, (_, i) => [L * (i / 17), sign * radius(i / 17)]);
  form(c, [...side(-1), ...side(1).toReversed()], base, sh(lamp[0] * r, -r * 1.05, 0, 0.1 * r, light, 0.8), sh(0, r * 1.1, 0, -0.1 * r, deep, 0.85));
  for (const share of [-0.62, -0.2, 0.26, 0.68]) form(c, limb(Array.from({ length: 6 }, (_, i) => [L * (0.12 + 0.86 * (i / 5)), share * radius(0.12 + 0.86 * (i / 5)) + 5 * shut * Math.sin(i + share * 9)]), [0.6, r * 0.012, r * 0.02, r * 0.024, r * 0.02, 1], 30), rgba(deep, 0.75)); // the seams between its petals
  if (shut < 0.96) {
    const ring = Array.from({ length: 96 }, (_, i) => lip((i / 96) * 6.2832));
    form(c, ring, mixHex(base, light, 0.42), sh(L, -r * 1.1, L, 0.2 * r, light, 0.85));
    form(c, Array.from({ length: 96 }, (_, i) => lip((i / 96) * 6.2832, 0.88)), mixHex(base, deep, 0.35), sh(L + 0.1 * r, r, L - 0.05 * r, -0.4 * r, light, 0.55), sh(L, -r, L, 0.3 * r, deep, 0.8));
    const [tx, tr] = [L - 0.1 * r, radius(1) * 0.42];
    form(c, (q) => q.ellipse(tx, 0, tr * 0.36, tr, 0, 0, 7), '#180e36', sh(tx, tr, tx, -tr * 0.4, deep, 0.6));
    for (let i = 0; i < 6; i++) { // folds down into the throat
      const phi = (i / 6) * 6.2832 + 0.52;
      const [x, y] = lip(phi, 0.86);
      form(c, limb([[x, y], [mix(x, tx, 0.6), y * 0.6], [tx + 0.36 * tr * Math.cos(phi), tr * Math.sin(phi)]], [r * 0.016, r * 0.012, 0.5], 14), rgba(deep, 0.6));
    }
  }
  form(c, circlePts(0, 0, r * 0.15, 30), mixHex('#3f7a5a', '#1a2a4a', dark), sh(-r * 0.2, -r * 0.2, r * 0.1, r * 0.1, '#cfe8a8', 0.6)); // the calyx, its handle is a leaf
  form(c, limb([[r * 0.06, r * 0.05], [r * 0.16, r * 0.34], [r * 0.1, r * 0.62]], [r * 0.05, r * 0.075, r * 0.02], 20), mixHex('#2f6450', '#1a2a4a', dark));
}
function flower(ctx, t, m, one, { up = 1, dark = 0, calm = 1 } = {}) {
  const { foot, x, y, a, long, r, tone, late, cue } = one;
  const shut = closing(t, m, late);
  const loud = cue === undefined ? lin(m.cue[0], m.cue[2], t) * 0.7 : lin(m.cue[cue] - 0.03, m.cue[cue] + 0.05, t);
  const shake = loud * (1 - s2(lin(0, 0.5, shut))) * Math.sin(t * 46 + foot);
  const sway = calm * 9 * osc(t, 3.4, foot);
  const top = [x + sway, y + (1 - up) * 1300 + 26 * shut];
  const turn = a + 0.025 * shake + (Math.cos(a) >= 0 ? 0.5 : -0.5) * shut * 0.8; // it nods as it closes
  const back = [top[0] - Math.cos(turn) * r * 0.5, top[1] - Math.sin(turn) * r * 0.5];
  form(ctx, limb([[foot, H + 120], [mix(foot, top[0], 0.25), mix(H + 120, top[1], 0.45)], back, top], [r * 0.1, r * 0.075, r * 0.06, r * 0.08], 50), mixHex('#2c5a4c', '#171d42', dark), sh(foot - r * 0.15, 0, foot + r * 0.06, 0, mixHex('#b7cf8a', '#5b6aa0', dark), 0.55));
  ctx.save();
  ctx.translate(...top);
  ctx.rotate(turn);
  if (Math.cos(a) < 0) ctx.scale(1, -1);
  horn(ctx, long * (1 + 0.03 * shake), r, tone, shut, { shake, dark });
  if (loud > 0 && shut < 0.4) { // it blares: thin arcs run out of the mouth
    for (let i = 0; i < 3; i++) {
      const v = (t * 2.6 + i / 3 + foot * 0.01) % 1;
      const out = r * (0.9 + 1.0 * v);
      form(ctx, limb(Array.from({ length: 9 }, (_, k) => { const phi = mix(-0.62, 0.62, k / 8); return [long * 0.8 + out * Math.cos(phi), out * Math.sin(phi)]; }), [0.5, r * 0.02, 0.5], 24), rgba('#ffe3d2', 0.75 * loud * Math.sin(Math.PI * v) * (1 - s2(lin(0, 0.4, shut)))));
    }
  }
  ctx.restore();
}
/** What it shouts comes out of the mouth, and goes back into it when it closes */
function shout(ctx, t, m, { x, y, a, long, word, at: [tx, ty, size], cue, late }) {
  const from = m.cue[cue];
  if (t < from) return;
  const come = xo(lin(0, 0.26, t - from));
  const back = s2(lin(0.05, 0.62, closing(t, m, late)));
  const u = come * (1 - back);
  if (u <= 0.02) return;
  const mouth = [x + Math.cos(a) * long, y + Math.sin(a) * long];
  const quake = (1 - back) * (0.35 + Math.exp(-(t - from) * 4));
  ctx.save();
  ctx.translate(mix(mouth[0], tx, u) + 3.5 * quake * Math.sin(t * 61 + cue), mix(mouth[1], ty, u) + 3.5 * quake * Math.cos(t * 53 + cue));
  ctx.rotate([-0.07, 0.06, -0.02][cue]);
  ctx.scale(u, u);
  type(ctx, word, 5, size * 0.36 + 7, { size, align: 'center', color: '#2a1440', weight: 700 });
  type(ctx, word, 0, size * 0.36, { size, align: 'center', color: '#fff3e6', weight: 700 });
  ctx.restore();
}

// ── the cricket and its wave ──
/** A cricket in pure gold, [x, y] = its feet, long in px. rub −1..1 = its wings */
export function cricket(ctx, x, y, long, rub, a = 1) {
  halo(ctx, x, y - long * 0.2, long * 1.7, GOLD.base, 0.75 * a, { grain: 0.25 });
  scaled(ctx, x, y - 0.03 * long, long / 100, (c) => {
    const leg = (points, width) => form(c, limb(points, [width, width * 0.8, width * 0.5], 24), GOLD.deep);
    leg([[8, -18], [16, -8], [22, 2]], 1.8);
    leg([[24, -18], [32, -8], [40, 2]], 1.8);
    form(c, limb([[-48, -20], [-18, -26], [14, -25], [36, -24]], [3, 10, 11, 8], 40), GOLD.base, sh(0, -40, 0, -18, GOLD.core, 0.8), sh(0, -8, 0, -24, GOLD.deep, 0.7));
    form(c, circlePts(43, -26, 10, 30), GOLD.light, sh(40, -10, 44, -26, GOLD.deep, 0.6));
    form(c, circlePts(47, -28, 2.6, 14), GOLD.dark);
    c.save();
    c.translate(26, -32);
    c.rotate(0.07 * rub - 0.05);
    form(c, limb([[0, 0], [-30, -5], [-70, 5]], [3, 7, 1], 30), GOLD.light, sh(-30, 6, -30, -6, GOLD.base, 0.7));
    c.restore();
    form(c, limb([[-2, -22], [-26, -50], [-34, -54]], [6, 5, 2.4], 24), GOLD.base, sh(-10, -60, -16, -30, GOLD.core, 0.7)); // the big hind leg
    leg([[-34, -54], [-44, -26], [-52, 2]], 2.6);
    form(c, limb([[48, -33], [70, -58], [104, -66]], [1.3, 1, 0.5], 24), GOLD.light);
    form(c, limb([[50, -32], [80, -46], [112, -46]], [1.3, 1, 0.5], 24), GOLD.light);
  });
}
/** The sound of it as a line through (x, y): reach to both sides, height of the wave, how many px wide a wave is */
export function chirp(ctx, x, y, t, { reach = 640, high = 34, wide = 5, colour = GOLD.light, a = 1 } = {}) {
  const points = Array.from({ length: 181 }, (_, i) => {
    const u = (i - 90) / 90;
    const near = Math.exp(-(((Math.abs(u) - 0.26) / 0.34) ** 2));
    return [x + u * reach, y + high * near * Math.sin(Math.abs(u) * 34 - t * 7) * (1 - s2(lin(0.7, 1, Math.abs(u))))];
  });
  ctx.save();
  ctx.globalAlpha *= a;
  form(ctx, limb(points, [0.4, wide * 0.42, wide * 0.5, wide * 0.42, 0.4], 360), colour);
  ctx.restore();
}
/** How strong the wave is: it was there all the time, you only hear it when it gets quiet */
const heardNow = (t, m) => mix(0.45, 1, s2(lin(m.close + 0.5, m.still, t)));

// ── the evening ──
const evening = (key, [top, middle, low], sun) => art(`5 evening ${key}`, W + 160, H + 160, (c) => {
  form(c, [[0, 0], [W + 160, 0], [W + 160, H + 160], [0, H + 160]], middle, sh(0, -40, 0, 620, top, 0.95), sh(900, H + 100, 1000, 380, low, 0.95));
  if (sun) form(c, circlePts(1010, 1010, 118, 90), '#ffd59c');
}, 1);
const DAY = ['#4a2566', '#a4477c', '#f0996c'];
const DUSK = ['#191a52', '#4b4688', '#a58ab8'];

export function hornScene(ctx, t, s, { wave = 1 } = {}) {
  const m = times(s);
  const night = s2(lin(m.close, m.still - 0.1, t));
  const calm = 1 - s2(lin(m.last - 1.3, m.still, t));
  const rise = s2(lin(m.close + 0.1, m.still - 0.15, t)); // the camera comes up to the height of a knee
  const push = s2(lin(m.a - 0.4, m.close, t));
  ctx.drawImage(evening('day', DAY, true), -80, -80 - 40 * rise);
  halo(ctx, 930, 940 - 40 * rise, 760, '#ffc083', 0.6 * (1 - night), { grain: 0.3 });
  if (night > 0) {
    ctx.save();
    ctx.globalAlpha *= night;
    ctx.drawImage(evening('dusk', DUSK, false), -80, -80 - 40 * rise);
    ctx.restore();
    stars(ctx, 88, 90, 520, 0.7 * s2(lin(0.5, 1, night)), 0);
  }
  const lens = (c) => {
    c.translate(960, 700);
    c.scale(1 + 0.03 * push + 0.1 * rise, 1 + 0.03 * push + 0.1 * rise);
    c.translate(-960, -700);
  };
  /** The flowers of one layer. Night falls on all of them at once, on a page of their own */
  const flowers = (layer, dark) => ctx.drawImage(still(2, (c) => {
    c.save();
    lens(c);
    for (const one of FLOWERS) if (layer.includes(one.layer)) flower(c, t, m, one, { dark, calm });
    c.restore();
    if (night <= 0) return;
    c.globalCompositeOperation = 'source-atop';
    c.fillStyle = rgba('#231b4c', 0.6 * night);
    c.fillRect(0, 0, W, H);
  }), 0, 0);
  ctx.save();
  lens(ctx);

  // the meadow comes up behind the stalks, and you in it with yours
  const horizon = 1190 - 330 * rise;
  form(ctx, [...Array.from({ length: 60 }, (_, i) => [i * 34 - 90, horizon + 14 * Math.sin(i * 0.31) - 10 * Math.sin(i * 0.13)]), [W + 90, H + 90], [-90, H + 90]], mixHex('#5c4a5e', '#2b2c62', night), sh(960, horizon - 20, 960, horizon + 150, '#8d83c0', 0.65 * night), sh(960, horizon - 20, 960, horizon + 150, '#f0b088', 0.65 * (1 - night)));
  if (rise > 0) you(ctx, 1395, horizon + 26 + 240 * (1 - s2(lin(0, 0.7, rise))), 330, t, m, night, calm);
  const random = prng(63);
  heaps(ctx, Array.from({ length: 130 }, () => ({ x: random() * (W + 160) - 80, long: mix(30, 76, random()), p: random() * 6 })), mixHex('#4a3a52', '#1f2152', night), (q, { x, long, p }) => blade(q, x, horizon + 40, long, 10 * calm * osc(t, 3, p) + 14 * Math.sin(p), 4));

  ctx.restore();
  flowers([0, 1], 0.08);
  ctx.save();
  lens(ctx);
  for (const one of FLOWERS) if (one.word) shout(ctx, t, m, one);

  // the blade it sits on
  const [x, y] = CRICKET;
  form(ctx, limb([[870, H + 120], [890, 960], [922, 790], [958, y + 4], [1050, y - 20], [1130, y + 24]], [15, 13, 10, 7, 4, 0.5], 70), mixHex('#3f6a50', '#26346a', night), sh(990, y - 60, 940, y + 60, GOLD.light, 0.8));
  if (wave > 0) chirp(ctx, x, y - 26, t, { high: 34 * heardNow(t, m), wide: mix(3, 5.4, heardNow(t, m)), a: wave * mix(0.6, 1, heardNow(t, m)) });
  halo(ctx, x, y - 12, 190, '#5a2354', 0.6 * (1 - night) * wave, { grain: 0.3, op: 'source-over' }); // a little shade behind it, so that its gold is found against the evening sky
  halo(ctx, x, y - 10, 420, GOLD.base, 0.55 * night * wave, { grain: 0.35 });
  cricket(ctx, x + 6, y, 74, Math.sin(t * 38), wave);

  heaps(ctx, Array.from({ length: 34 }, () => ({ x: random() * (W + 200) - 100, long: mix(120, 420, random() ** 1.7), p: random() * 6 })).filter((one) => Math.abs(one.x - 960) > 190), mixHex('#30234a', '#12143c', night), (q, { x: gx, long, p }) => blade(q, gx, H + 60, long, 22 * calm * osc(t, 2.9, p) + 40 * Math.sin(p), 10));
  ctx.restore();
  flowers([2], 0.35);
  gloom(ctx, 960, 640, { a: mix(0.08, 0.62, night), near: 380, far: 1300, tone: '#2c2460' });
}
/** You far back in the meadow, a yellow one at your mouth. It is the last that goes silent */
function you(ctx, x, y, h, t, m, night, calm) {
  const { look, hair } = WHO.you;
  const down = s2(lin(m.last - 0.15, m.still - 0.1, t));
  const shut = s2(lin(m.last - 0.2, m.still - 0.15, t));
  contact(ctx, x, y, h * 0.3, '#14123a', 0.7);
  scaled(ctx, x, y, h / 1000, (c) => {
    c.scale(-1, 1);
    const hand = [mix(150, 116, down), mix(-800, -470, down)];
    personS(c, 0, 0, 1000, { look, hair, t, arms: 'none', nod: mix(-0.1, 0.14, down), l: 0.5, r: mix(0.6, 0.8, night), shade: mix(0.6, 0.9, night) });
    c.save();
    c.translate(hand[0] - 30, hand[1] - 20);
    c.rotate(mix(-0.15, 0.9, down) + 0.02 * calm * Math.sin(t * 40) * (1 - shut));
    horn(c, 270, 150, 'yours', shut, { dark: 0.15 });
    c.restore();
    arm(c, look, [-10, -762], hand, { bend: 1, rim: 1, lit: 0.6, turn: mix(-1.1, 0.5, down) });
  });
}

// ── S.06 ⇒ S.07: we sink into the grass, and the megaphones shoot up past the lens ──
const RUSH = [[-40, 0.1, 'violet'], [230, 0.02, 'rose'], [470, 0.14, 'petrol'], [700, 0, 'plum'], [960, 0.1, 'rust'], [1190, 0.03, 'violet'], [1430, 0.15, 'rose'], [1680, 0.01, 'petrol'], [1930, 0.09, 'plum']];
export const outOfTheGrass = way(0.45, 1.15, (ctx, u, { before, after }) => {
  const head = (late) => mix(H + 420, -1700, lin(0.04 + late, 0.77 + late, u) ** 1.6);
  const edge = (x) => { // the lower picture begins under the mouths
    const i = clamp((x + 40) / 246, 0, RUSH.length - 1.001);
    const k = Math.floor(i);
    return mix(head(RUSH[k][1]), head(RUSH[k + 1][1]), s2(i - k)) + 250;
  };
  ctx.drawImage(still(0, before), 0, -0.12 * H * s2(u));
  const line = Array.from({ length: 50 }, (_, i) => -90 + i * 43).map((x) => [x, edge(x)]);
  ctx.save();
  ctx.beginPath();
  line.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.lineTo(W + 90, H + 90);
  ctx.lineTo(-90, H + 90);
  ctx.clip();
  ctx.drawImage(still(1, after), 0, 0);
  ctx.restore();
  for (const pass of [0, 1]) {
    RUSH.forEach(([x, late, tone], i) => {
      if (i % 2 !== pass) return;
      const y = head(late);
      if (y > H + 400) return;
      const tilt = -Math.PI / 2 + 0.24 * Math.sin(i * 2.1);
      const foot = [x + 60 * Math.sin(i), y + 1500];
      form(ctx, limb([foot, [x + 20, y + 760], [x, y + 300]], [2, 34, 24], 40), '#2c5a4c', sh(x - 60, 0, x + 20, 0, '#b7cf8a', 0.6));
      ctx.save();
      ctx.translate(x, y + 330);
      ctx.rotate(tilt);
      horn(ctx, 390, 190, tone, 0, { dark: 0.06 });
      ctx.restore();
    });
  }
});
