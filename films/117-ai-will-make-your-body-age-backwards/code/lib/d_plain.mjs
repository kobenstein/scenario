// 4.22 to 4.24: a plain full of people before sunrise, and the sun that is stuck behind a hill.
import { clamp, dress, form, H, halo, lin, LOOK, memo, mix, mixHex, orb, P, personS, plate, prng, q4, s2, stage, STRIDE, W } from '../../../../bausatz/index.mjs';
import { chance, DAWN, faded, laySky, near, putPerson, sky, smooth } from './d_kit.mjs';
import { body, fade, rim, you } from './signs.mjs';

// ── who stands there ──
const CROWD = [
  [LOOK.indigo, 'short'], [LOOK.plum, 'bun'], [LOOK.slate, 'bob'], [dress(['#2f5a78', '#7fb4c8', '#16304c'], 'deep'), 'curl'], [dress(['#5a4a86', '#a894d0', '#2c2452'], 'light', { hair: '#5a3a34' }), 'short'],
  [dress(['#7a4a68', '#c890a4', '#3c2040'], 'brown', { hair: '#b9bcd8' }), 'bun'], [dress(['#34508c', '#86a4dc', '#182a58'], 'light', { hair: '#8a5a3c' }), 'bob'], [dress(['#3f6a6a', '#9accbc', '#1c3a44'], 'deep'), 'short'],
];
/** [x, z] in metres, kind. The first three are the lucky few, the fourth is you */
export const PEOPLE = memo('d people', () => {
  const random = prng(77);
  const all = [[-1.6, 5.2, 0], [0.2, 4.7, 1], [2.0, 5.3, 6], [0.9, 15, -1]];
  for (let row = 0; row < 30; row++) {
    const z = 2.6 + row * 2 + row ** 1.75 * 0.16;
    const step = 1.75 + row * 0.055;
    const half = 11 + z * 0.62;
    for (let x = -half + (row % 2) * step * 0.5; x < half; x += step) {
      const [px, pz] = [x + (random() - 0.5) * 1.25, z + (random() - 0.5) * 2];
      const kind = Math.floor(random() * CROWD.length);
      if (all.slice(0, 4).some(([ax, az], i) => Math.hypot(ax - px, (az - pz) * 0.55) < (i < 3 ? 1.7 : 1.5))) continue;
      if (Math.abs(px - 0.9) < 1 && pz > 8 && pz < 15.4) continue; // nobody in front of you
      if (Math.abs(px + 0.4) < 2.6 && pz > 7.8 && pz < 12.6) continue; // the camera comes through here
      all.push([px, pz, kind]);
    }
  }
  return all;
});
const RANK = memo('d ranks', () => PEOPLE.map((_, i) => i).toSorted((a, b) => PEOPLE[b][1] - PEOPLE[a][1]));
const farAway = ([x, z]) => Math.hypot((x - 0.2) * 0.7, z - 5) / 52; // how late the light reaches somebody

/** The camera over the plain: 0 = high above all of them … 1 = right behind you */
const plainCam = (near01, drift = 0) => stage({ x: mix(0.2 + drift * 0.5, -0.25 + drift * 0.18, near01), h: mix(5.6, 2.15, near01), d: Math.exp(mix(Math.log(24), Math.log(6.1), near01)) - 15 - drift * mix(1.1, 0.35, near01), yh: mix(330, 420, near01), f: 1700 });
const SUNX = 21;
const NIGHTLAND = [[0, '#0d1444'], [0.4, '#1b2160'], [0.75, '#39367c'], [1, '#6a5490']];
const DAYLAND = [[0, '#4a3a78'], [0.35, '#8a5f8e'], [0.65, '#dd9a80'], [0.9, '#fbce8c'], [1, '#ffeab8']];

/**
 * plain(ctx, t, S, options): S = plainCam(). all 0..1 = a faint light on everyone · few 0..1 = it has shrunk to the three in front · wave 0..1.2 = the light goes on from them, row by row, to the horizon
 * sun 0..1 = how far it has come up · you01 0..1 = your coat in the light · beads 0..1 = each still carries the small light it came with
 */
export function plain(ctx, t, S, { all, few, wave, sun, you01, beads = 0, standing = 1 }) {
  const horizon = S.yh + 8;
  const [sx, sy] = [S.X(SUNX, 120), horizon + mix(120, -52, sun)];
  ctx.save();
  ctx.translate(0, horizon - 338);
  laySky(ctx, sky('plain night', 1200, 372, 760, [[0, '#0a103c'], [0.4, '#1f2464'], [0.7, '#4d3f86'], [0.9, '#8f6496'], [1, '#c98c92']], { base: 0.12, flat: 0.5 }));
  faded(ctx, sun, (c) => laySky(c, sky('plain day', 1200, 350, 1050, DAWN, { base: 0.16, flat: 0.62, seed: 8 })));
  ctx.restore();
  halo(ctx, sx, horizon - 20, 720, '#ffdf9c', 0.75 * sun, { grain: 0.35 });
  if (sun > 0.02) form(ctx, (c) => c.arc(sx, sy, 84, 0, 7), '#fff6d4', fade(sx, sy + 90, sx, sy - 20, '#ffc877', 0.75));
  // far hills, then the land
  form(ctx, smooth([[-200, horizon + 30, 1], [-200, horizon - 40], [160, horizon - 66], [520, horizon - 22], [900, horizon - 44], [1290, horizon - 8], [1700, horizon - 60], [2120, horizon - 34], [2120, horizon + 30, 1]]), mixHex('#1a1c58', '#a4729a', Math.round(sun * 12) / 12), fade(sx, horizon - 80, sx - 700, horizon + 40, mixHex('#5d4688', '#ffc790', Math.round(sun * 12) / 12), 0.7));
  const land = (key, stops, glow) => memo(`d land ${key}`, () => plate(W + 240, 900, (x, y) => 0.08 + 0.92 * clamp(glow(x - 120, y)), stops, { grain: 0.3, seed: 5, step: 8 }));
  ctx.drawImage(land('night', NIGHTLAND, (x, y) => 0.75 * Math.exp(-y / 210) + 0.16), -120, horizon, W + 240, 900);
  faded(ctx, s2(clamp(wave * 0.95)), (c) => c.drawImage(land('day', DAYLAND, (x, y) => 0.95 * Math.exp(-y / 520) * near(x, 0, 1240, 0, 1500) + 0.18), -120, horizon, W + 240, 900));
  faded(ctx, all * (1 - few) * (1 - s2(clamp(wave * 2))), (c) => { for (const [x, y, r] of [[420, 330, 620], [1060, 260, 700], [1640, 340, 640], [900, 640, 760]]) halo(c, x, horizon + y - 60, r, '#e9b27c', 0.34, { flat: 0.42, grain: 0.5 }); });
  const spot = few * (1 - s2(clamp(wave * 1.4)));
  const [fx, fy] = S.pt(0.2, 0, 5);
  if (spot > 0) { halo(ctx, fx, fy, 6.4 * S.k(5) * mix(2.4, 0.78, few), '#ffd58a', 0.95 * spot, { flat: 0.3, grain: 0.6 }); halo(ctx, fx, fy - 150, 5.4 * S.k(5), '#ffcf86', 0.28 * spot, { grain: 0.4 }); }

  for (const i of RANK) {
    const [x, z, kind] = PEOPLE[i];
    const away = z + S.d;
    if (away < 2.1) continue;
    const [px, py] = S.pt(x, 0, z);
    const high = 1.72 * S.k(z) * (kind < 0 ? 1.02 : 0.93 + 0.12 * ((i * 37) % 10) / 10);
    if (px < -high * 0.4 || px > W + high * 0.4 || py - high > H + 20) continue;
    const seen = clamp((away - 2.1) / 1.6) * standing;
    const reached = s2(clamp((wave - farAway(PEOPLE[i])) / 0.16));
    const chosen = i < 3 ? 1 : 0;
    const light = Math.max(0.42 * all * (1 - few), chosen * few, reached, kind < 0 ? you01 : 0);
    const own = 1 + 0.004 * Math.sin(t * 1.4 + i);
    faded(ctx, seen, (c) => {
      // the shadow comes towards us once the sun is up
      if (reached > 0.05 && high > 24) form(c, [[px - high * 0.09, py], [px + high * 0.09, py], [px + (px - sx) * 0.3 + high * 0.14, py + high * 0.62], [px + (px - sx) * 0.3 - high * 0.14, py + high * 0.62]], null, fade(px, py - 4, px + (px - sx) * 0.3, py + high * 0.62, '#2c2160', 0.62 * reached * sun));
      else if (high > 24) form(c, (q) => q.ellipse(px, py, high * 0.13, high * 0.025, 0, 0, 7), 'rgba(8,8,36,.5)');
      if (kind < 0) {
        you(c, px, py, high, { t, age: 60, yaw: 2, stoop: 0.12 * (1 - you01), l: 0.25 + 0.5 * you01, r: 0.3 + 0.7 * light, top: 0.3 + 0.7 * light, dark: 0.62 * (1 - Math.max(light, 0.1)), nod: 0.18 * you01, arms: 'down' });
        return;
      }
      const [look, hair] = CROWD[kind];
      const base = { look, hair, back: 1, arms: i % 3 ? 'down' : 'pocket' };
      putPerson(c, `${kind} dark ${i % 3 ? 0 : 1}`, px, py, high * own, { ...base, l: 0.15, r: 0.3, shade: 0.7 }, ['#141a52', 0.66]);
      if (light > 0.01) faded(c, light, (q) => putPerson(q, `${kind} lit ${i % 3 ? 0 : 1}`, px, py, high * own, { ...base, l: 0.55, r: 1, shade: 0.5 }, ['#ffb46a', 0.13]));
      const lucky = chosen * few * (1 - reached);
      if (lucky > 0.01) faded(c, lucky, (q) => putPerson(q, `${kind} lucky`, px, py, high * own, { ...base, l: 1, r: 1, shade: 0.3 }, ['#ffc46a', 0.42]));
    });
    if (beads > 0 && i < 260) halo(ctx, px, py - high * 0.62, Math.max(9, high * 0.34), P.g1, 0.95 * beads * seen, { grain: 0 });
  }
}
/** Where the small lights of the crowd stand on the page, for the way in */
const beadAt = (S, i) => { const [x, z, kind] = PEOPLE[i]; const high = 1.72 * S.k(z) * (kind < 0 ? 1.02 : 0.93 + 0.12 * ((i * 37) % 10) / 10); return [S.X(x, z), S.Y(0, z) - high * 0.62, Math.max(9, high * 0.34), z + S.d > 2.1]; };

/** The plain at the second t of a shot that starts at a, w(phrase) = when a word is spoken */
export const plainState = (t, a, w) => {
  const [every, few, right, sure] = [w('every patient'), w('a lucky'), w('gone'), w('Making sure')];
  const point = w('point');
  return {
    S: plainCam(q4(lin(sure - 1.0, point - 0.35, t)), lin(a, a + 10.5, t)),
    beads: 1 - s2(lin(every - 1.1, every + 0.1, t)), all: s2(lin(every - 0.35, every + 0.35, t)), few: s2(lin(few - 0.15, few + 0.55, t)),
    wave: 1.2 * lin(right - 0.55, sure + 0.7, t), sun: s2(lin(right - 0.5, sure + 1.4, t)), you01: s2(lin(sure - 0.15, sure + 0.5, t)),
  };
};
/** The way in: the lights of the figure of eight leave their line and come down, one for every person. line = its points on the page, state = plainState() */
export function lightsToCrowd(ctx, t, u, before, after, line, { S, ...state }) {
  if (u < 0.5) before(ctx);
  faded(ctx, s2(lin(0.2, 0.5, u)), (c) => plain(c, t, S, { ...state, beads: 0, standing: s2(lin(0.5, 0.9, u)) }));
  for (let i = 0; i < 260; i++) {
    const [fx, fy] = line[Math.round((i / 260) * (line.length - 1))];
    const [x, y, r, there] = beadAt(S, i);
    if (!there) continue;
    const e = q4(lin(0.02, 0.72, u - (((i * 7) % 13) / 13) * 0.24));
    const size = mix(26, r, e);
    halo(ctx, mix(fx, x, e) + 90 * Math.sin(i * 2.4) * Math.sin(Math.PI * e), mix(fy, y, e) - 150 * Math.sin(Math.PI * e), size, P.g1, 0.95 * s2(lin(0.03, 0.16, u)), { grain: 0 });
  }
  faded(ctx, s2(lin(0.84, 1, u)), after);
}

// ── 4.24 · the sun is stuck ──
export const STUCK = { x: 1240, y: 520, r: 372 };
/** The slope from the lower left to the upper right */
const slopeAt = (x) => 960 - 0.36 * (x + 60) - 60 * Math.sin((x - 200) / 520) + 0.00006 * (x - 900) ** 2;
export const SLOPE = Array.from({ length: 41 }, (_, i) => { const x = -160 + i * 56; return [x, slopeAt(x)]; });
const HELPERS = [[-1, 0], [0, 1], [2, 2], [3, 0], [4, 1], [5, 2]];
/** Where the sun touches the slope when it has moved `up` px along it */
export const sunAt = (up) => [STUCK.x + up * 0.93, STUCK.y - up * 0.42];
/**
 * push(ctx, t, options): up = px the sun has moved · strain 0..1 · come(i) 0..1 = helper i has arrived behind you · hill 0..1 = the hill has grown out of the horizon, plainY = the horizon it grows from
 * disc = [x, y, r] of the sun while it is on its way in or out, k = size of you and the helpers
 */
export function pushSun(ctx, t, { up, strain, come, hill = 1, horizon = 420, disc = null, k = 1 }) {
  const [sx, sy, r] = disc ?? [...sunAt(up), STUCK.r];
  laySky(ctx, sky('push', STUCK.x, STUCK.y, 1150, [[0, '#4b3f8c'], [0.3, '#8f639c'], [0.55, '#e28e84'], [0.8, '#fbc088'], [1, '#ffe9b4']], { base: 0.05, flat: 0.86, seed: 9 }));
  halo(ctx, sx, sy, r * 2.3, '#ffdc94', 0.75 + 0.1 * strain, { grain: 0.4 });
  for (let i = 0; i < 22; i++) { // rays, they turn with it
    const a = (i / 22) * 2 * Math.PI + up * 0.0024 + t * 0.03;
    const [near0, far0] = [r * 1.1, r * (1.24 + 0.12 * (i % 2) + 0.06 * strain * Math.sin(t * 9 + i))];
    form(ctx, [[near0, -0.026], [near0, 0.026], [far0, 0.008], [far0, -0.008]].map(([d, turn]) => [sx + d * Math.cos(a + turn), sy + d * Math.sin(a + turn)]), '#ffe6a6');
  }
  sunDisc(ctx, sx, sy, r);
  for (const [x, y, size, go] of [[1690, 214, 1, 13], [330, 150, 0.8, 9], [1180, 96, 0.6, 7]]) form(ctx, smooth([[-210, 6], [-120, -16], [-30, -40], [70, -30], [150, -8], [230, 8], [60, 16], [-90, 16]].map(([a, b]) => [x + a * size - go * (t % 60 - 20), y + b * size])), '#ffd9b4', fade(x, y + 30, x, y - 30, '#e2958c', 0.6));
  const line = SLOPE.map(([x, y]) => [x, mix(horizon, y, hill)]);
  const land = [...line, [2080, 1240], [-160, 1240]];
  body(ctx, land, '#5a3f82', fade(sx - 100, 380, sx - 420, 1040, '#f39a7c', 0.7), fade(-100, 1240, 500, 760, '#2a2260', 0.75), rim((c) => line.forEach((point) => c.lineTo(...point)), '#ffd394', 26, 0.9, { open: true }));
  ctx.save();
  ctx.beginPath();
  land.forEach((point) => ctx.lineTo(...point));
  ctx.clip();
  const seeds = chance(31, 240);
  for (let i = 0; i < 80; i++) { // tufts along the slope
    const x = -100 + seeds[i * 3] * 2100;
    const y = mix(horizon, slopeAt(x), hill) + 30 + seeds[i * 3 + 1] * 420;
    const high = 14 + 26 * seeds[i * 3 + 2] + (y - 600) * 0.03;
    form(ctx, [[x - 4, y], [x + 4, y], [x + 8 + 5 * Math.sin(t * 1.7 + x / 160), y - high]], i % 3 ? '#3d2c6a' : '#c97e80');
  }
  // nearer folds of the hill
  form(ctx, smooth([[-160, 1240, 1], [-160, 1130], [300, 1010], [820, 900], [1300, 880], [1720, 800], [2080, 730], [2080, 1240, 1]].map(([x, y]) => [x, y + 500 * (1 - hill)])), '#46307a', fade(1500, 740, 900, 1130, '#c9718a', 0.6), fade(0, 1240, 300, 980, '#221b54', 0.8));
  for (let i = 0; i < 46; i++) {
    const x = -80 + seeds[i * 5] * 2080;
    const foot = 1100 - 0.17 * x + 60 * Math.sin(x / 330) + seeds[i * 5 + 1] * 90 + 500 * (1 - hill);
    const high = 50 + 90 * seeds[i * 5 + 2];
    form(ctx, smooth([[x - 7, foot, 1], [x + 8 + 9 * Math.sin(t * 1.5 + x / 190), foot - high, 1], [x + 8, foot, 1]]), i % 4 ? '#2c2062' : '#a85f80');
  }
  ctx.restore();
  const hands = sx - STUCK.r * 0.94 * k; // where yours lie on the sun
  const shake = 1.4 * strain * Math.sin(t * 41);
  // from the last to the first, you right at the sun
  HELPERS.toReversed().forEach(([kind, pose], back) => {
    const i = HELPERS.length - 1 - back;
    const there = i === 0 ? 1 : come(i);
    if (there <= 0) return;
    const x = mix(-260 - i * 60, hands - (116 + i * 158 + (i % 2) * 14) * k, there);
    const y = mix(horizon, slopeAt(x), hill) + (14 + (i % 2) * 22) * k;
    const h = (386 + (i % 2) * 14) * k;
    const gait = i === 0 ? 0 : 1 - s2(clamp((there - 0.9) / 0.1));
    ctx.save();
    ctx.translate(x + shake, y);
    form(ctx, [[-30, 0], [40, -8], [-190, 74], [-280, 84]].map(([px, py]) => [px * k, py * k]), null, fade(0, 0, -260 * k, 70 * k, '#241b56', 0.7));
    if (i === 0) you(ctx, 0, 0, h, { t, age: 60, yaw: 1, lean: 120 + 40 * strain, stoop: 0.3, arms: { l: [370, 60, 640 + 14 * strain], r: [378, -50, 690 + 14 * strain] }, l: 0.1, r: 1, top: 0.7, shade: 0.75, nod: -0.4 });
    else personS(ctx, 0, 0, h, { t, look: CROWD[kind][0], hair: CROWD[kind][1], arms: 'desk', bow: 0.34 + 0.08 * strain, ph: (x / (STRIDE * h)) % 1, amp: gait, l: 0.1, r: 1, shade: 0.75, nod: -0.2 * pose });
    ctx.restore();
  });
}
/** The disc of the sun */
function sunDisc(ctx, x, y, r) {
  const disc = (c) => c.arc(x, y, r, 0, 7);
  body(ctx, disc, '#ffd876', fade(x - r * 0.8, y + r * 0.9, x + r * 0.2, y - r * 0.1, '#f39a4a', 0.85), fade(x + r * 0.7, y - r * 0.8, x - r * 0.2, y + r * 0.1, '#fffbe0', 0.9), rim(disc, '#fff6cc', r * 0.07, 0.9), orb(x + r * 0.25, y - r * 0.3, r * 0.6, '#fffdf0', 0.5));
}
