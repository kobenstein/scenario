// The night meadow of rows H.11 to H.13: one world in metres and one camera that rides through it.
// The path of thirty slabs (path.mjs) leads away from us along z, up a hill, and the moon stands exactly over its far end. Before the slabs lie there, a bed stands
// where slab 30 will be and a fence of 29 slats where the others will be.
//   VIEW, eye(view), between(a, b, u)         framings, the camera for one of them, and a framing on the way from one to the other
//   spot(S, x, y, z) · depth · size · seenAt  world → screen, metres from the lens, px per metre, screen → world
//   sky(ctx, S) · moon(ctx, x, y, r) · moonAt(S) · hill(ctx, S, { warm }) · crestY(S, px) · tufts(ctx, S, t, { near, far })
import { art, circlePts, clamp, form, H, memo, mix, mixHex, orb, plate, prng, rgba, scaled, sh, soft, stage, trace, W } from '../../../../bausatz/index.mjs';
import { GOLD } from './look.mjs';
import { hill as rise } from './path.mjs';

// ── the camera ──
const LENS = 1500;
const PIVOT = [0, 0.9]; // the middle of the bed and of slab 30, the camera walks round it
export const VIEW = {
  bed: { x: 0.45, h: 1.5, d: 4.2, yh: 470, rot: -0.38, f: LENS }, // H.11, close to the bed
  far: { x: -2, h: 2.6, d: 12.5, yh: 560, rot: -0.38, f: LENS }, // its end, all of the sky
  path: { x: 0, h: 1.9, d: 8.5, yh: 590, rot: 0, f: LENS }, // H.12, behind you, the path leads straight away from us
  feet: { x: 0, h: 0.75, d: 0.9, yh: -30, rot: 0, f: 1900 }, // H.13, close above the first slab
};
export const eye = (view) => stage({ ...view, pivot: PIVOT });
export const between = (from, to, u) => ({
  ...Object.fromEntries(['x', 'h', 'yh', 'rot', 'f'].map((key) => [key, mix(from[key], to[key], u)])),
  d: Math.exp(mix(Math.log(from.d), Math.log(to.d), u)), // even for the eye
});
/** A point of the world on the screen, never behind the lens */
export const spot = (S, x, y, z) => {
  const [X, Z] = S.turn(x, z);
  return S.pt(X, y, Math.max(Z, 0.2 - S.d));
};
export const depth = (S, x, z) => S.turn(x, z)[1] + S.d;
export const size = (S, x, z) => S.k(S.turn(x, z)[1]);
/** The ground point [across, away] as the camera of VIEW.bed sees it → world */
export const unturned = (across, away) => {
  const [cos, sin] = [Math.cos(VIEW.bed.rot), Math.sin(VIEW.bed.rot)];
  const [a, b] = [across - PIVOT[0], away - PIVOT[1]];
  return { x: PIVOT[0] + a * cos + b * sin, z: PIVOT[1] - a * sin + b * cos };
};
/** The point of the world that VIEW.bed shows at (px, py), `away` metres from the lens */
export const seenAt = (px, py, away) => {
  const { x, h, d, yh, f } = VIEW.bed;
  return { ...unturned(x + ((px - W / 2) * away) / f, away - d), y: h + ((yh - py) * away) / f };
};

// ── sky and moon ──
/** Screen x of the point where the path ends and the moon stands */
export const endOf = (S) => W / 2 - S.f * Math.tan(S.rot);
const MOON = { up: 280, r: 64 };
/** [x, y, r] of the moon on the screen */
export const moonAt = (S) => [endOf(S), S.yh - (MOON.up * S.f) / LENS, (MOON.r * S.f) / LENS];
const SKY = { left: 1760, up: 780, w: 2900, h: 1010 }; // px around the point of the horizon below the moon
const ridge = (q) => 104 + 40 * Math.sin(q * 0.0031 + 1.2) + 17 * Math.sin(q * 0.0087) + 6 * Math.sin(q * 0.021);
const skyPicture = () => art('meadow sky', SKY.w, SKY.h, (c) => {
  c.drawImage(plate(SKY.w, SKY.h, (px, py) => {
    const [q, e] = [px - SKY.left, SKY.up - py];
    const far = Math.hypot(q, (e - MOON.up) * 1.1);
    return 0.17 + 0.25 * Math.exp(-Math.max(0, e) / 260) + 0.62 * Math.exp(-((far / 210) ** 0.92));
  }, [[0, '#050827'], [0.14, '#0a1040'], [0.3, '#172463'], [0.5, '#2c3f96'], [0.74, '#6b81cd'], [1, '#c3d0f6']], { grain: 0.13, seed: 11 }), 0, 0);
  const random = prng(88);
  for (let i = 0; i < 230; i++) {
    const [x, y, r] = [random() * SKY.w, random() * 640, mix(0.8, 2.6, random() ** 4)];
    form(c, circlePts(x, y, r, 8), rgba('#dfe7ff', mix(0.25, 0.95, random()) * clamp(Math.hypot(x - SKY.left, y - SKY.up + MOON.up) / 420)));
  }
  const far = Array.from({ length: SKY.w / 10 + 1 }, (_, i) => [i * 10, SKY.up - ridge(i * 10 - SKY.left)]);
  form(c, [...far, [SKY.w, SKY.h], [0, SKY.h]], '#2a3a8c', sh(0, SKY.up - 150, 0, SKY.up - 60, '#6f84d2', 0.55), sh(0, SKY.up, 0, SKY.up - 110, '#3d50a8', 0.8));
});
/** move = px it lies further to the right */
export function sky(ctx, S, move = 0) {
  const k = S.f / LENS;
  const [x, y] = [endOf(S) - SKY.left * k + move, S.yh - SKY.up * k];
  if (k === 1) ctx.drawImage(skyPicture(), Math.round(x), Math.round(y)); // whole px: six times as fast, and the grain stays crisp
  else ctx.drawImage(skyPicture(), x, y, SKY.w * k, SKY.h * k);
}
const moonPicture = () => art('meadow moon', 420, 420, (c) => scaled(c, 210, 210, 2, (q) => form(q, circlePts(0, 0, 100, 90), '#e2e9fd', (p) => {
  for (const [x, y, r, a] of [[-34, -30, 40, 0.75], [12, -46, 30, 0.6], [-10, 8, 34, 0.5], [44, 6, 22, 0.55], [-52, 34, 20, 0.45], [22, 48, 26, 0.35], [62, -36, 14, 0.4]]) orb(x, y, r, '#94a6de', a, 1.1)(p);
  sh(-96, 70, 10, -10, '#7f92d2', 0.75)(p);
  sh(90, -60, 30, -16, '#ffffff', 0.8)(p);
})));
/** glow 0..1 = the light around it */
export const moon = (ctx, x, y, r, { glow = 1 } = {}) => {
  orb(x, y, r * 2.6, '#8fa6ea', 0.5 * glow, 1.5)(ctx);
  ctx.drawImage(moonPicture(), x - 1.05 * r, y - 1.05 * r, 2.1 * r, 2.1 * r);
};

// ── the hill ──
const HILL = { left: 1760, w: 2900, h: 900, top: 130, k: 21, far: 62, high: 7.6 };
/** Height of the crest in metres, m metres beside the end of the path */
const crestAt = (m) => HILL.high + 2.9 * Math.exp(-(((m + 38) / 18) ** 2)) + 1.5 * Math.exp(-(((m - 34) / 13) ** 2)) + 0.16 * Math.sin(m * 0.55) + 0.07 * Math.sin(m * 1.7);
/** Height of the crest on the screen at px */
export const crestY = (S, px) => {
  const k = S.f / (HILL.far + S.d);
  return S.yh + (S.h - crestAt((px - endOf(S)) / k)) * k;
};
const CREST = memo('meadow crest', () => Array.from({ length: HILL.w / 10 + 1 }, (_, i) => [i * 10, HILL.top - (crestAt((i * 10 - HILL.left) / HILL.k) - HILL.high) * HILL.k]));
/** px below the crest in the picture of the hill */
const below = (px, py) => Math.max(0, py - CREST[Math.min(CREST.length - 1, Math.round(px / 10))][1]);
const inTheHill = (c, draw) => form(c, [...CREST, [HILL.w, HILL.h], [0, HILL.h]], null, draw);
const hillPicture = () => art('meadow hill', HILL.w, HILL.h, (c) => {
  inTheHill(c, (p) => {
    p.drawImage(plate(HILL.w, HILL.h, (px, py) => {
      const [q, e] = [px - HILL.left, below(px, py)];
      const waves = 0.05 * Math.sin(q * 0.006 + e * 0.021) * Math.sin(e * 0.012 + q * 0.0021 + 1) + 0.025 * Math.sin(q * 0.013 - e * 0.03);
      return 0.19 + 0.5 * Math.exp(-((q / 380) ** 2)) * Math.exp(-e / 250) + 0.16 * Math.exp(-e / 40) + 0.13 * Math.exp(-(((q + 60) / 760) ** 2)) - 0.06 * clamp(e / 700) + waves;
    }, [[0, '#070b30'], [0.16, '#0d1548'], [0.34, '#1c2a77'], [0.55, '#3a4da6'], [0.78, '#7b8edb'], [1, '#c9d4f8']], { grain: 0.2, seed: 3 }), 0, 0);
    farTufts(p);
  });
  for (const [wide, a] of [[7, 0.28], [2.6, 0.95]]) { // the moon catches the grass on the crest
    c.lineWidth = wide;
    for (let i = 1; i < CREST.length; i++) {
      c.strokeStyle = rgba('#cbd7fb', a * (0.22 + 0.78 * Math.exp(-(((CREST[i][0] - HILL.left) / 560) ** 2))));
      c.beginPath();
      trace(c, [CREST[i - 1], CREST[i]], false);
      c.stroke();
    }
  }
});
/** The light that the golden flock throws on it */
const warmPicture = () => art('meadow warm hill', HILL.w, HILL.h, (c) => inTheHill(c, (p) => p.drawImage(plate(HILL.w, HILL.h, (px, py) => {
  const e = below(px, py);
  return 0.95 * Math.exp(-e / 210) * (0.82 + 0.18 * Math.sin(px * 0.011 + e * 0.04)) * clamp(1.25 - Math.abs(px - HILL.left + 420) / 1500);
}, [[0, GOLD.deep, 0], [0.4, '#a8742a', 0.34], [1, GOLD.base, 0.78]], { grain: 0.42, seed: 8 }), 0, 0)), 0.75);
/** Where the picture of the hill lies: [x, y, px on the screen per px of the picture] */
const hillAt = (S) => {
  const k = S.f / (HILL.far + S.d);
  const r = k / HILL.k;
  return [endOf(S) - HILL.left * r, S.yh + (S.h - HILL.high) * k - HILL.top * r, r];
};
/** warm 0..1 = the flock is golden */
export function hill(ctx, S, { warm = 0 } = {}) {
  const [x, y, r] = hillAt(S);
  ctx.drawImage(hillPicture(), x, y, HILL.w * r, HILL.h * r);
  if (warm <= 0) return;
  ctx.save();
  ctx.globalAlpha *= warm;
  ctx.drawImage(warmPicture(), x, y, HILL.w * r, HILL.h * r);
  ctx.restore();
}

// ── grass ──
const FAR_GRASS = 15; // metres behind the bed
const MAT = 6; // kinds 0 to 5 are tufts, 6 and 7 low wide mats. A picture shows 1.3 × 1 of its height
const BOX = { w: 260, h: 200, foot: 192 };
const blade = (c, x, lean, high, wide, colour, light) => {
  const tipY = BOX.foot - high;
  form(c, (q) => {
    q.moveTo(x - wide, BOX.foot + 4);
    q.quadraticCurveTo(x + lean * 0.2 - wide * 0.6, BOX.foot - high * 0.55, x + lean, tipY);
    q.quadraticCurveTo(x + lean * 0.2 + wide * 0.8, BOX.foot - high * 0.5, x + wide, BOX.foot + 4);
    q.closePath();
  }, colour, light && sh(0, tipY - 6, 0, tipY + high * 0.62, '#8fa3ea', light));
};
/** density = px of the picture per unit */
const grassPicture = (kind, density) => art(`meadow grass ${kind} ${density}`, BOX.w, BOX.h, (c) => {
  const random = prng(kind * 31 + 7);
  const mat = kind >= MAT;
  const count = mat ? 46 : 15 + (kind % 3) * 4;
  for (let i = 0; i < count; i++) {
    const u = (i + 0.5) / count;
    const spread = mat ? 100 : 60;
    const high = mat ? mix(20, 62, random()) * Math.sin(Math.PI * mix(0.12, 0.88, u)) : mix(80, 172, random() ** 0.8);
    blade(c, 130 + spread * (2 * u - 1) * (mat ? 1 : 2 * random() ** 0.7), (u - 0.5) * (mat ? 40 : 120) + 40 * (random() - 0.5), high, mix(4, 7.5, random()), mixHex('#0f1850', '#1f2f80', random()), mix(0.35, 0.85, random()));
  }
  for (let i = 0; !mat && kind % 3 === 0 && i < 4; i++) { // a few small flowers
    const [x, y] = [mix(60, 200, (i + random()) / 4), mix(34, 92, random())];
    blade(c, mix(x, 130, 0.5), x - mix(x, 130, 0.5), BOX.foot - y, 2, '#22327f');
    for (let k = 0; k < 5; k++) form(c, (q) => q.ellipse(x + 6 * Math.cos(k * 1.257), y + 5 * Math.sin(k * 1.257), 5.4, 4.6, 0, 0, 7), k % 2 ? '#c8d3fb' : '#a9b7ee');
    form(c, circlePts(x, y, 3.4, 10), '#5767b4');
  }
  c.resetTransform(); // the feet of the blades melt into the ground
  c.globalCompositeOperation = 'destination-out';
  const melt = c.createLinearGradient(0, (BOX.foot - (mat ? 26 : 34)) * density, 0, (BOX.foot + 3) * density);
  melt.addColorStop(0, 'rgba(0, 0, 0, 0)');
  melt.addColorStop(1, 'rgba(0, 0, 0, 1)');
  c.fillStyle = melt;
  c.fillRect(0, 0, BOX.w * density, BOX.h * density);
}, density);
/** Right before the lens: dark, broad and out of focus */
const nearGrass = (kind) => soft(`meadow near grass ${kind}`, BOX.w, BOX.h, (c) => {
  const random = prng(kind * 53 + 1);
  for (let i = 0; i < 10; i++) {
    const u = (i + 0.5) / 10;
    blade(c, mix(70, 190, u), 150 * (u - 0.5) + 50 * (random() - 0.5), mix(100, 180, random()), mix(9, 16, random()), mixHex('#03051a', '#080d33', random()));
  }
}, 5, 1.5);
/** One tuft with its foot at (x, y), k px high. lean = how far the wind bends it */
export function tuft(ctx, kind, x, y, k, { lean = 0, flip = false, near = false } = {}) {
  ctx.save();
  ctx.translate(x, y + 0.03 * k);
  ctx.transform(flip ? -1 : 1, 0, lean, 1, 0, 0);
  ctx.drawImage(near ? nearGrass(kind) : grassPicture(kind, k > 130 ? 1.6 : 0.6), -0.65 * k, -k, 1.3 * k, k);
  ctx.restore();
}
/** Metres beside the middle of the path */
const besidePath = (x, z) => x - 0.19 * Math.max(0, z) * Math.sin(0.1052 * z + 0.02);
const GRASS = memo('meadow grass', () => {
  const random = prng(2026);
  const grow = (x, z, mat) => ({ x, z, kind: mat ? MAT + Math.floor(random() * 2) : Math.floor(random() * MAT), high: mat ? mix(0.42, 0.7, random()) : mix(0.2, 0.44, random() ** 1.6), flip: random() < 0.5 });
  const all = [];
  while (all.length < 720) {
    const [across, away] = [mix(-1, 1, random()) * 24, mix(-13.5, 34, random() ** 1.3)];
    const { x, z } = unturned(across, away);
    if (Math.abs(across + 2) > 0.72 * (away + 15.5) || (z > -0.12 && Math.abs(besidePath(x, z)) < 1.8)) continue;
    all.push({ ...grow(x, z, random() < 0.62), back: away > FAR_GRASS });
  }
  const feet = Array.from({ length: 26 }, (_, i) => grow(mix(-1.9, 1.7, (i + random()) / 26), mix(-0.5, 0.05, random()), i % 3 > 0)); // round the legs of the bed
  // tall ones close to the lens, first for VIEW.bed and then for the way back: [across, away, height]
  const tall = [[-0.8, -1.9, 0.98], [-0.42, -2.3, 0.86], [1.62, -1.9, 0.98], [1.24, -2.35, 0.82], [-4.7, -7.4, 1.4], [1.4, -8.3, 1.5], [-4.2, -10.0, 1.95], [0.0, -10.0, 1.95]]
    .map(([across, away, high], i) => ({ ...unturned(across, away), kind: i % MAT, high, tall: true, flip: i % 3 === 0 }));
  return { far: all.filter(({ back }) => back), live: [...all.filter(({ back }) => !back), ...feet, ...tall] };
});
/** A slow breeze runs over the meadow */
const breeze = (t, x, z) => 0.05 * Math.sin(t * 1.5 + x * 0.7 + z * 0.4) + 0.03 * Math.sin(t * 2.7 + x * 1.9);
/** near and far: metres from the lens, only what lies between them is drawn · grown(px, py, away) 0..1 = how far the tuft with its foot there has come up */
export function tufts(ctx, S, t, { near = 0.6, far = 99, grown = () => 1 } = {}) {
  const list = GRASS.live.map((one) => ({ ...one, away: depth(S, one.x, one.z) })).filter(({ away }) => away >= near && away < far).sort((a, b) => b.away - a.away);
  for (const { x, z, kind, high, tall, flip, away } of list) {
    const [px, py] = spot(S, x, rise(z), z);
    const k = (S.f / away) * (tall ? mix(high, 0.3, clamp((away - 2.6) / 4)) : high) * grown(px, py, away);
    if (k < 12 || px < -0.7 * k || px > W + 0.7 * k || py - k > H || py < 0) continue;
    ctx.save();
    ctx.globalAlpha *= clamp((k - 12) / 8);
    tuft(ctx, kind, px, py, k, { lean: breeze(t, x, z), flip, near: away < 3.2 });
    ctx.restore();
  }
}
/** The grass far away moves so little that it belongs to the picture of the hill */
function farTufts(c) {
  const S = eye(between(VIEW.bed, VIEW.far, 0.5));
  const [left, top, r] = hillAt(S);
  for (const { x, z, kind, high } of GRASS.far.toSorted((a, b) => b.z - a.z)) {
    const [px, py] = spot(S, x, rise(z), z);
    tuft(c, kind, (px - left) / r, (py - top) / r, (size(S, x, z) * high) / r);
  }
}
