// Rows 4.47 and 4.48, one shot. Five tents at the edge of a wood, somebody healthy sleeps in each. The line sneaks past and listens. At the fifth it trembles and the light goes on, but outside sits only a hedgehog that smacks its lips.
// Then the camera rises: tents to the horizon, every fifth one lit, and in each of those a shadow sits bolt upright.
import {
  art, blob, circlePts, clamp, flatLook, form, H, halo, lin, limb, memo, mix, personF, plate, prng, q4, rgba, s2, scaled, sh, W, words,
} from '../../../../bausatz/index.mjs';
import { line } from './line.mjs';
import { blade, camera, gloom, sheet, way } from './s4b_parts.mjs';
import { reelScene, tapeLine, wheelAlone } from './s4b_reels.mjs';

const when = (s) => {
  const w = (phrase, row) => s.T.G(phrase, 0, s.r(row) - 0.05);
  return {
    a: s.r('4.47'), one: w('one', '4.47'), five: w('five', '4.47'), healthy: w('healthy', '4.47'), heard: w('it heard', '4.47'), whisper: w('whisper', '4.47'), wasnt: w("wasn't there", '4.47'),
    b: s.r('4.48'), far: w('far too many', '4.48'), awake: w('lying awake', '4.48'), nothing: w('for nothing', '4.48'), right: w("you're right", '4.48'), e: s.r('4.49'),
  };
};

// ── the place, metres. Row one of the camp stands at z = 0, 3 m from tent to tent, all entrances look at us ──
const GAP = 3;
const TENT = { w: 2.3, h: 1.62 };
const tentX = (i) => i * GAP;
/** Hedgehog's eye level, along the row; then up and up */
function pose(t, m) {
  const along = s2(lin(m.a - 0.35, m.whisper - 0.1, t));
  const rise = q4(lin(m.b - 0.25, m.nothing + 0.9, t));
  const x = mix(1.55, 10.9, along);
  const glide = s2(lin(m.b + 0.9, m.e + 2.2, t)); // up there it flies on, over the camp
  return {
    rise, along,
    eye: [mix(x, 8.4 + 1.6 * glide, rise), mix(0.62, 17.5, rise ** 1.25), mix(4.9, 13.5 - 9 * glide, rise)], at: [mix(x + 0.25, 8.4 + 1.2 * glide, rise), mix(0.98, 0.4, rise), mix(0, -27 - 9 * glide, rise)],
    f: mix(1180, 1250, rise), cx: 960, cy: mix(560, 520, rise),
  };
}
const TONES = [['#2f6b62', '#a8dcc0', '#0e2c33'], ['#3f5f8c', '#b3d2ee', '#142746'], ['#5b4f86', '#cdbcf0', '#211a44'], ['#2f6f55', '#b4e2b0', '#0f2f2b'], ['#7a4a63', '#eab9c4', '#2e1830']];
const sky = () => memo('4b tents sky', () => plate(W + 160, 900, (x, y) => 0.06 + 0.42 * (y / 760) ** 1.5 + 0.55 * Math.exp(-((Math.hypot(x - 1560, y - 260) / 420) ** 2)), [[0, '#081425'], [0.35, '#14304a'], [0.7, '#2f6474'], [1, '#a9d8cc']], { grain: 0.3, seed: 471 }));
const STARS = memo('4b tents stars', () => { const random = prng(4701); return Array.from({ length: 50 }, () => ({ x: random() * W, y: random() * 520, r: 0.8 + 1.6 * random(), p: random() * 7 })); });
/** The wood behind the first row: three depths of firs that pass by at different speed */
const firs = (depth) => art(`4b firs ${depth}`, 3400, 760, (c) => {
  const random = prng(4710 + depth);
  const [body, edge] = [['#12303c', '#5f9c9c'], ['#0d2530', '#3f7a7e'], ['#081a24', '#2c5a62']][depth];
  for (let i = 0; i < 34; i++) {
    const [x, high] = [i * 104 + 60 * random(), mix(420, 700, random()) * (1 - 0.1 * (2 - depth))];
    const wide = high * mix(0.17, 0.22, random());
    const steps = 6;
    const side = (k) => Array.from({ length: steps * 2 }, (_, j) => { const u = Math.floor(j / 2 + 0.5) / steps; return [x + k * wide * (0.12 + u * (j % 2 ? 1 : 0.62)), 760 - high + high * Math.min(1, u + (j % 2 ? 0.03 : 0))]; });
    form(c, [[x, 760 - high - 18], ...side(1), [x + wide * 0.3, 770], [x - wide * 0.3, 770], ...side(-1).reverse()], body, sh(x + wide * 1.1, 0, x - wide * 0.2, 0, edge, 0.55));
  }
}, 0.7);

/** One tent, metres, middle of its front edge at 0, up is −y. lit 0..1, awake 0..1 = somebody sits upright inside, snore = its sides go in and out */
function tent(c, i, { lit = 0, awake = 0, snore = 0, open = true, feet = 0, t = 0 }) {
  const [base, edge, dark] = TONES[i % 5];
  const [w, h] = [TENT.w / 2 + 0.03 * snore, TENT.h + 0.035 * snore];
  const dome = (q) => { q.moveTo(-w, 0); q.bezierCurveTo(-w * 1.04, -h * 0.75, -w * 0.5, -h, 0, -h); q.bezierCurveTo(w * 0.5, -h, w * 1.04, -h * 0.75, w, 0); q.closePath(); };
  form(c, dome, lit > 0.02 ? mixTone(base, '#ffb765', lit) : base, sh(w * 1.1, -h * 0.9, w * 0.1, -h * 0.4, edge, 0.85 * (1 - 0.6 * lit)), sh(-w * 1.05, -0.1, -w * 0.2, -h * 0.5, dark, 0.85 * (1 - lit)));
  if (lit > 0.02) { c.save(); c.beginPath(); dome(c); c.clip(); halo(c, 0, -h * 0.45, 1.15, '#fff0bd', 0.85 * lit, { grain: 0.25 }); c.restore(); }
  for (const k of [-0.62, 0.62]) form(c, limb([[k * w, 0], [k * w * 0.86, -h * 0.55], [k * 0.28 * w, -h * 0.97]], [0.012, 0.012, 0.01], 12), dark);
  if (!open) return;
  // its round entrance
  const door = circlePts(0, -h * 0.4, 0.5, 40);
  form(c, circlePts(0, -h * 0.4, 0.555, 40), edge, sh(-0.6, -0.2, 0.2, -0.9, base, 0.9));
  form(c, door, lit > 0.02 ? mixTone('#0a1822', '#ffd98f', lit) : '#0a1822', sh(0, 0.1, 0, -h * 0.5, lit > 0.3 ? '#fff3cf' : '#1d3a48', 0.6));
  c.save();
  c.beginPath();
  door.forEach(([x, y], k) => (k ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.clip();
  if (awake > 0) { // bolt upright in the sleeping bag, only a shadow
    const y = mix(0.62, 0.06, awake);
    scaled(c, 0.02, y + 0.62, 1.5 / 1000, (q) => personF(q, 0, 0, 1000, { look: flatLook('#4a2a2c'), back: 1, away: 1, t, arms: 'down', l: 0, r: 0, shade: 0 }));
    form(c, (q) => blob(q, [[-0.4, 0.2], [-0.36, -0.12 + y * 0.6], [0, -0.2 + y * 0.6], [0.36, -0.12 + y * 0.6], [0.4, 0.2]]), '#5d3530', sh(0.4, -0.3, 0, 0, '#c9824c', 0.5));
  }
  c.restore();
  if (feet) for (const [dx, tilt] of [[-0.13, -0.16], [0.11, 0.2]]) scaled(c, dx * mix(0.5, 1, feet), -0.13 * feet, Math.max(0.01, feet), (q) => { // two socks look out
    q.rotate(tilt + 0.09 * Math.sin(t * 1.9 + i));
    form(q, (p) => blob(p, [[-0.075, 0.06, 1], [-0.085, -0.12], [-0.03, -0.24], [0.05, -0.23], [0.08, -0.1], [0.07, 0.06, 1]]), ['#e6d9c0', '#d98f93', '#9cc6d8', '#e6d9c0', '#d9c06a'][i % 5], sh(0.1, -0.2, -0.03, -0.05, '#ffffff', 0.7));
    form(q, [[-0.08, -0.02], [0.075, -0.02], [0.074, 0.02], [-0.079, 0.02]], '#a35b6a');
  });
}
const mixTone = (a, b, u) => { const [x, y] = [a, b].map((hex) => [1, 3, 5].map((k) => parseInt(hex.slice(k, k + 2), 16))); return `#${x.map((v, k) => Math.round(mix(v, y[k], Math.round(u * 16) / 16)).toString(16).padStart(2, '0')).join('')}`; };

/** The hedgehog: metres, its feet at 0, looks to the left. chew = its snout goes up and down */
function hedgehog(c, t) {
  const chew = 0.012 * Math.sin(t * 13);
  const random = prng(4720);
  for (const x of [-0.13, 0.08]) form(c, limb([[x, -0.03], [x - 0.02, 0]], [0.022, 0.018], 8), '#6b4a3c');
  form(c, (q) => blob(q, [[-0.14, -0.01, 1], [-0.15, -0.16], [-0.04, -0.25], [0.11, -0.25], [0.24, -0.16], [0.27, -0.05], [0.24, -0.005, 1]]), '#3a2a30', sh(0.3, -0.3, 0.02, -0.06, '#8a6a55', 0.8));
  for (let row = 0; row < 3; row++) {
    for (let k = 0; k < 24; k++) {
      const a = mix(-0.1, Math.PI * 0.93, k / 23) + 0.05 * random();
      const r = [0.2, 0.17, 0.13][row];
      const [x, y] = [0.04 + Math.cos(a) * r * 1.12, -0.1 - Math.sin(a) * r * 0.86];
      const long = 0.07 + 0.02 * random();
      form(c, [[x - Math.sin(a) * 0.014, y - Math.cos(a) * 0.014], [x + Math.cos(a) * long + 0.02, y - Math.sin(a) * long], [x + Math.sin(a) * 0.014, y + Math.cos(a) * 0.014]], ['#3a2a30', '#5c4440', '#8a6a55'][row], sh(x + 0.08, y - 0.08, x - 0.02, y, '#ffd9a0', 0.7));
    }
  }
  form(c, (q) => blob(q, [[-0.12, -0.02], [-0.3, -0.035 + chew], [-0.335, -0.065 + chew], [-0.27, -0.11 + chew * 0.5], [-0.15, -0.17], [-0.03, -0.15], [0.02, -0.03]]), '#c9a07c', sh(0.05, -0.2, -0.12, -0.05, '#ffe0b0', 0.8));
  form(c, circlePts(-0.335, -0.068 + chew, 0.02, 14), '#1b1218');
  form(c, circlePts(-0.205, -0.112, 0.013, 12), '#1b1218');
  form(c, circlePts(-0.1, -0.165, 0.034, 14), '#a87a5c', sh(-0.06, -0.2, -0.12, -0.15, '#ffe0b0', 0.6));
  form(c, limb([[-0.315, -0.03 - chew], [-0.36, -0.022 - 2 * chew], [-0.4, -0.03]], [0.008, 0.008, 0.008], 8), '#d98f93'); // a worm, half of it
}

// ── the camp from above: the same tent as a small picture ──
const small = (tone, lit) => art(`4b small tent ${tone} ${lit}`, 300, 230, (c) => {
  c.translate(150, 200);
  form(c, (q) => q.ellipse(-26, 2, 150, 20, 0, 0, 7), rgba('#040b14', 0.55));
  if (lit) halo(c, 0, -20, 150, '#ffb75e', 0.7, { flat: 0.7, grain: 0.3 });
  c.scale(100, 100);
  tent(c, tone, { lit, awake: lit, t: 0 });
  if (lit) return;
  c.globalCompositeOperation = 'source-atop'; // the sleeping ones lie in the dark
  form(c, [[-2, -3], [2, -3], [2, 1], [-2, 1]], rgba('#06182a', 0.46));
}, 1);
/** What a lit tent throws onto the grass and its neighbours */
const glow = () => art('4b camp glow', 640, 440, (c) => { halo(c, 320, 250, 300, '#ffb052', 0.72, { flat: 0.62, grain: 0.3 }); }, 0.5);
const smallFir = () => art('4b camp fir', 200, 340, (c) => {
  form(c, (q) => q.ellipse(76, 324, 90, 12, 0, 0, 7), rgba('#040b14', 0.5));
  const side = (k) => Array.from({ length: 10 }, (_, j) => { const u = Math.floor(j / 2 + 0.5) / 5; return [100 + k * 78 * (0.12 + u * (j % 2 ? 1 : 0.6)), 20 + 290 * Math.min(1, u + (j % 2 ? 0.03 : 0))]; });
  form(c, [[100, 6], ...side(1), [114, 326], [86, 326], ...side(-1).reverse()], '#0c2833', sh(190, 60, 80, 120, '#5f9c9c', 0.6));
}, 1);
const BROOK = { wide: 1.5, x: (z) => 6 + 15 * Math.sin(z * 0.052 + 0.4) + 5 * Math.sin(z * 0.13) };
const GROVES = [[-19, -31, 6], [31, -23, 5.5], [-6, -62, 8], [46, -58, 9], [-52, -70, 10], [22, -96, 11], [-34, -118, 13], [78, -112, 13]]; // x, z, radius
/** The first row: the fifth tent, and every fifth one from there */
const isLit = (k) => ((((k - 4) % 5) + 5) % 5) === 0;
/** Where the tents and the firs stand. The brook and the groves keep free; exactly every fifth tent of a row is lit */
const CAMP = memo('4b camp', () => {
  const random = prng(4801);
  const list = [];
  for (let row = 0; row < 46; row++) {
    let standing = 0;
    for (let k = -58; k < 64; k++) {
      const wander = Math.min(1, row / 3);
      const x = k * GAP + wander * (1.7 * (random() - 0.5) + (row % 2) * 1.4);
      const z = -row * 3.4 + wander * 1.9 * (random() - 0.5) + (row ? 1.5 * Math.sin(k * 0.31 + row * 0.2) : 0);
      const [tone, p] = [Math.floor(random() * 5), random()];
      const free = row > 0 && (Math.abs(x - BROOK.x(z)) < BROOK.wide + 1.7 || GROVES.some(([gx, gz, r]) => Math.hypot(x - gx, z - gz) < r));
      if (!free) list.push({ row, k, x, z, tone, p, lit: row ? (standing + row * 2) % 5 === 0 : isLit(k) });
      standing += free ? 0 : 1;
    }
  }
  for (const [gx, gz, r] of GROVES) for (let i = 0; i < r * 2.2; i++) { const [a, far] = [random() * 6.283, (r - 1.6) * Math.sqrt(random())]; list.push({ fir: true, x: gx + far * Math.cos(a), z: gz + far * Math.sin(a), high: mix(3, 5.2, random()) }); }
  return list.sort((a, b) => a.z - b.z);
});
/** The meadow rolls towards the horizon. metres above the first row */
const hill = (x, z) => lin(9, 34, -z) * (2.1 * Math.sin(z * 0.115 + x * 0.035) + 1.6 * Math.sin(x * 0.075 - z * 0.04 + 1));
const BANDS = Array.from({ length: 18 }, (_, i) => -160 + i * 9.4);
const NEAREST = -1.5; // here the meadow ends in front of the first row
/** One band of the meadow from z0 to the nearer z1, with its piece of the brook. grown 0..1 = how high the hills are */
function meadow(c, cam, z0, z1, grown) {
  const at = (x, z, up = 0) => cam.put([x, grown * hill(x, z) + up, z]).slice(0, 2);
  const wide = 34 - 1.15 * z0;
  const across = (z) => Array.from({ length: 41 }, (_, i) => at(8.4 + wide * (i / 20 - 1), z));
  const [back, front] = [across(z0), across(Math.min(z1 + 2, NEAREST))];
  const [top, low] = [Math.min(...back.map((p) => p[1])), Math.max(...front.map((p) => p[1]))];
  c.save();
  c.globalAlpha *= s2(lin(0, 0.3, grown));
  form(c, [...back, ...front.reverse()], '#143642', sh(1300, top - 6, 1180, mix(top, low, 0.75), '#6fb3a8', 0.32), sh(300, low + 6, 380, mix(top, low, 0.4), '#07182a', 0.6));
  const run = Array.from({ length: 9 }, (_, i) => mix(z0, Math.min(z1 + 0.4, NEAREST), i / 8));
  const bank = (side) => run.map((z) => at(BROOK.x(z) + side * BROOK.wide * (0.8 + 0.25 * Math.sin(z * 0.7)), z, 0.02));
  form(c, [...bank(-1), ...bank(1).reverse()], '#2f7482', sh(1100, 60, 700, 1100, '#c9f2e6', 0.7)); // one light over all pieces, so no seam shows
  c.restore();
}

function groundOf(c, cam, rise) {
  const far = cam.put([0, 0, -220])[1];
  form(c, [[-90, far], [W + 90, far], [W + 90, H + 90], [-90, H + 90]], '#143642', sh(1500, far - 40, 1100, H, '#4f8f86', 0.55 * (1 - 0.6 * rise)), sh(200, H + 60, 700, 600, '#071722', 0.7));
}
/** landed = 0 while the two wheels are still on their way: the first two tents have no entrance yet; then the socks come out, 0 … 1 */
export function campScene(ctx, t, s, { landed = 1 } = {}) {
  const m = when(s);
  const { rise, ...where } = pose(t, m);
  const cam = camera(where);
  const horizon = cam.put([cam.eye[0], 0, -220])[1];
  // sky, moon and wood
  const drop = horizon - 545;
  ctx.drawImage(sky(), -80, -140 + drop * 0.9, W + 160, 900);
  for (const { x, y, r, p } of STARS) form(ctx, (c) => c.arc(x, y + drop * 0.9, r, 0, 7), rgba('#dcfff4', 0.35 + 0.25 * Math.sin(t * 1.3 + p)));
  const [mx, my] = [1590 - 70 * where.along, 190 + drop * 0.9];
  halo(ctx, mx, my, 330, '#bfeadd', 0.5, { grain: 0.2 });
  form(ctx, circlePts(mx, my, 54, 40), '#eefff4', sh(mx - 70, my + 50, mx, my, '#9fcfc8', 0.8));
  groundOf(ctx, cam, rise);
  const wood = 1 - s2(lin(0.05, 0.4, rise)); // seen from higher and higher up, the firs get shorter and shorter
  const HIGH = 760 * 0.76;
  if (wood > 0.01) for (const depth of [0, 1, 2]) ctx.drawImage(firs(depth), -260 - where.along * [260, 430, 680][depth], horizon - [470, 520, 560][depth] + drop * 0.4 * wood + 30 + HIGH * (1 - wood), 3400 * 0.9, HIGH * wood);
  const listens = lin(m.a + 0.35, m.heard - 0.1, t);
  const alarm = s2(lin(m.wasnt - 0.05, m.wasnt + 0.18, t));
  // the many: they are pitched one after the other while we rise
  if (rise > 0.02) {
    const grown = s2(lin(0.14, 0.62, rise));
    let band = 0;
    for (const { row, x, z, tone, p, lit, fir, high } of CAMP) {
      while (band < BANDS.length - 1 && z > BANDS[band]) { if (grown > 0) meadow(ctx, cam, BANDS[band], BANDS[band + 1], grown); band++; }
      const pitched = fir ? grown : s2(lin(0, 0.12, rise - 0.03 - 0.16 * p));
      if (row === 0 || pitched <= 0) continue;
      const [sx, sy, scale, depth] = cam.put([x, grown * hill(x, z), z]);
      if (depth < 1 || sx < -160 || sx > W + 160 || sy > H + 160) continue;
      const size = scale / 100;
      if (size < 0.02) continue;
      if (fir) { const tall = high * scale * pitched; ctx.drawImage(smallFir(), sx - 0.29 * tall, sy - 0.96 * tall, 0.59 * tall, tall); continue; }
      const on = lit ? s2(lin(0, 0.3, t - (m.b + 0.1 + 0.075 * row * 0.55 + 0.25 * p))) : 0; // one after the other, row by row
      const flat = mix(1, 0.82, rise) * pitched;
      if (on < 1) ctx.drawImage(small(tone, 0), sx - 150 * size, sy - 200 * size * flat, 300 * size, 230 * size * flat);
      if (on <= 0) continue;
      ctx.save();
      ctx.globalAlpha *= on * (0.94 + 0.06 * Math.sin(t * 2 + p * 9));
      ctx.drawImage(small(tone, 1), sx - 150 * size, sy - 200 * size * flat, 300 * size, 230 * size * flat);
      ctx.globalCompositeOperation = 'screen'; // its light lies on the grass and on the neighbours behind it
      ctx.globalAlpha *= pitched * mix(0.35, 0.8, lin(0.06, 0.3, size));
      ctx.drawImage(glow(), sx - 340 * size, sy - 290 * size, 680 * size, 470 * size);
      ctx.restore();
    }
  }
  // the first row, close
  for (let i = -3; i < 9; i++) {
    const [sx, sy, k, depth] = cam.put([tentX(i), 0, 0]);
    if (depth < 0.8 || sx < -k * 1.6 || sx > W + k * 1.6) continue;
    const fifth = isLit(i);
    const lit = i === 4 ? alarm : fifth ? s2(lin(m.b + 0.3, m.b + 0.6, t)) : 0;
    const snore = Math.sin(t * 2.1 + i * 1.7);
    scaled(ctx, sx, sy, k, (c) => {
      form(c, (q) => q.ellipse(-0.45, 0.02, 1.5, 0.13, 0, 0, 7), rgba('#040d16', 0.6));
      if (lit > 0) halo(c, 0, 0.1, 1.9, '#ffbf6a', 0.6 * lit, { flat: 0.24, grain: 0.3 });
      const opened = i === 0 || i === 1 ? landed : 1;
      tent(c, (((i % 5) + 5) % 5), { lit, awake: lit > 0 ? s2(lin(m.wasnt + 0.12, m.wasnt + 0.4, i === 4 ? t : t - (m.b + 0.4 - m.wasnt))) : 0, snore: lit > 0.5 ? 0 : snore, open: opened > 0, feet: lit < 0.5 ? opened : 0, t });
    });
  }
  // the line sneaks along in front of them, close to the ground, stops at every entrance and listens
  const lineOn = s2(lin(m.a + 0.3, m.a + 0.6, t)) * (1 - s2(lin(m.b, m.b + 0.4, t)));
  if (lineOn > 0) {
    const steps = listens * 4.3;
    const head = Math.floor(steps) + s2(lin(0.25, 0.95, steps % 1));
    const tip = Math.min(4.12, head) * GAP - 0.1;
    const shake = s2(lin(m.heard, m.whisper, t)) * (1 - 0.8 * alarm);
    const points = Array.from({ length: 90 }, (_, i) => {
      const x = tip - 7.4 * (1 - i / 89);
      const near = Math.abs((((x / GAP) % 1) + 1.5) % 1 - 0.5) * 2; // 0 in front of an entrance, 1 between two tents
      const y = mix(0.52, 0.12, s2(clamp(near))) + shake * 0.075 * Math.sin(i * 1.1 + t * 44) * lin(40, 86, i);
      return cam.put([x, y, 0.62]).slice(0, 2);
    });
    line(ctx, points, { t, w: 7, a: lineOn, glow: 1, alive: 1 });
  }
  // the hedgehog sits in the light and could not care less
  const hog = cam.put([13.05, 0, 1.55]);
  if (hog[3] > 0.6 && hog[0] < W + 300) scaled(ctx, hog[0], hog[1], hog[2] * 1.5, (c) => { form(c, (q) => q.ellipse(0.06, 0.01, 0.34, 0.035, 0, 0, 7), rgba('#030a12', 0.6)); hedgehog(c, t); });
  nearGrass(ctx, t, rise, where.along);
  gloom(ctx, mix(1180, 960, rise), mix(480, 620, rise), { a: 0.36, near: 560, far: 1500, tone: '#1c4a5a' });
  ctx.save();
  ctx.globalAlpha *= 1 - s2(lin(m.b - 0.15, m.b + 0.25, t));
  words(ctx, t, [{ w: '1 IN 5', t: m.one, e: m.five + 0.2 }], 104, 196, { size: 128, dur: 0.35 });
  words(ctx, t, [{ w: 'HEALTHY PEOPLE', t: m.healthy, e: m.healthy + 0.5 }], 108, 266, { size: 46, font: 'sans', weight: 600, color: '#c4eadb', dur: 0.3 });
  ctx.restore();
}
const GRASS = memo('4b tents grass', () => { const random = prng(4730); return Array.from({ length: 130 }, (_, i) => ({ x: random() * 3000, long: mix(70, 260, random() ** 1.9), lean: mix(-50, 50, random()), wide: mix(4, 10, random()), p: random() * 7, tone: i % 2 })); });
function nearGrass(ctx, t, rise, along) {
  const down = 700 * s2(lin(0, 0.3, rise));
  if (down >= 700) return;
  for (const { x, long, lean, wide, p, tone } of GRASS) {
    const px = x - along * 1000;
    if (px > -60 && px < W + 60) blade(ctx, px, H + 30 + down, long, lean + 10 * Math.sin(t * 1.4 + p), wide, tone ? '#06151d' : '#0a212a');
  }
  const sprig = Array.from({ length: 67 }, (_, i) => [mix(-760, 470, i / 66), 6 + 122 * Math.sin((i / 66) * 1.9)]); // a branch of a fir, close to the lens; it comes in from the edge
  const off = [-560 * along, -down];
  ctx.save();
  ctx.translate(W - 360 + off[0] * 0.9 + 560, off[1] + 6 * Math.sin(t * 0.9));
  ctx.scale(-1, 1);
  for (let i = 0; i < 66; i++) {
    const [x, y] = sprig[i];
    for (const k of [-1, 1]) form(ctx, limb([[x, y], [x + 34, y + k * 26], [x + 58, y + k * 44]], [5, 4, 1.5], 8), '#06151d');
  }
  form(ctx, limb(sprig, sprig.map((_, i) => 12 - i * 0.14), 66), '#06151d');
  ctx.restore();
}
/** Where a lit tent stands on the screen when the row ends: it becomes the lamp on the desk. [x, y, px per metre] */
export function lastTent(t, m) {
  const spot = ({ x, z }) => [x, hill(x, z), z];
  const last = camera(pose(m.e, m)); // chosen once, or the light would jump from tent to tent while the camera glides
  const off = (one) => { const [x, y] = last.put(spot(one)); return Math.hypot(x - 1330, y - 560); };
  const chosen = CAMP.filter((one) => one.lit && one.row > 1 && one.row < 7).reduce((best, one) => (off(one) < off(best) ? one : best));
  return camera(pose(t, m)).put(spot(chosen));
}
export const whenTents = when;

// ── 4.46 ⇒ 4.47: the spools tip forward and are the round entrances of the first two tents ──
export const reelsToTents = way(0.14, 1.15, (ctx, u, { before, after, t, s, next }) => {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const m = when(next);
  const cam = camera(pose(t, m));
  const LAND = 0.78;
  const go = q4(lin(0.02, LAND, u));
  const night = s2(lin(0.12, 0.62, u));
  reelScene(ctx, t, s, { bare: 1, wheels: 0 });
  if (night > 0) { // the night comes up from the ground like a tent that is pitched
    const now = sheet(3, (c) => campScene(c, t, next, { landed: u < LAND ? 0 : 0.02 + 0.98 * s2(lin(LAND, 0.98, u)) }));
    const top = mix(H + 40, -520, night);
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(-60, H + 60);
    ctx.bezierCurveTo(-60, mix(H, top, 1.1), 420, top, W / 2, top);
    ctx.bezierCurveTo(W - 420, top, W + 60, mix(H, top, 1.1), W + 60, H + 60);
    ctx.closePath();
    ctx.clip();
    ctx.drawImage(now, 0, 0);
    ctx.restore();
  }
  if (u < LAND) for (const i of [1, 0]) { // the wheels themselves fly over, turning on; the dark opens from the hub outwards, then the rim takes the colour of the tent
    const [x, y, k] = cam.put([tentX(i), TENT.h * 0.4, 0]);
    let at;
    const wheel = sheet(i, (c) => { at = wheelAlone(c, i, t, s); });
    const [w, h] = [mix(at.w, 0.555 * k, go), mix(at.h, 0.555 * k, go)];
    ctx.save();
    ctx.translate(mix(at.x, x, go), mix(at.y, y, go));
    ctx.save();
    ctx.scale(w / at.w, h / at.h);
    ctx.drawImage(wheel, -W / 2, -H / 2);
    ctx.restore();
    const dark = s2(lin(0.3, 0.66, u));
    if (dark > 0) form(ctx, (c) => c.ellipse(0, 0, 0.9 * w * dark, 0.9 * h * dark, 0, 0, 7), '#0a1822');
    const dyed = lin(0.44, 0.74, u);
    if (dyed > 0) {
      ctx.lineWidth = 0.12 * (w + h) / 2;
      ctx.strokeStyle = TONES[i][1];
      ctx.beginPath();
      if (dyed >= 1) ctx.ellipse(0, 0, 0.95 * w, 0.95 * h, 0, 0, 7);
      else ctx.ellipse(0, 0, 0.95 * w, 0.95 * h, 0, Math.PI / 2 - Math.PI * dyed, Math.PI / 2 + Math.PI * dyed);
      ctx.stroke();
    }
    ctx.restore();
  }
  if (u < 0.4) tapeLine(ctx, t, s, s2(lin(0.02, 0.34, u))); // the tape has run off
  return null;
});
