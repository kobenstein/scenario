// 3.13 · Over the roofs of the town the biggest plane of all comes towards us, turns and passes over us. Its windows are a word.
import {
  art, at, blob, circlePts, clamp, form, glide, H, halo, limb, lin, memo, mix, mixHex, P, personF, plate, prng,
  rgba, s2, sh, trace, W,
} from '../../../../bausatz/index.mjs';
import { eye, place } from './eye.mjs';
import { smooth } from './passage.mjs';
import { CAST } from './people.mjs';
import { giant } from './s3_giant.mjs';

const F = 1700;

/** When what happens in 3.13 */
export function flightPlan(s) {
  const T = s.T;
  const a = s.id === '3.13' ? s.a : s.r('3.13');
  const word = T.G('superintelligence', 0, a);
  return { a, front: a + 0.35, turn: [a + 1.2, word + 0.3], word: word - 0.12, end: s.id === '3.13' ? s.b : s.r('3.14') };
}
/** Window i lights up */
export const litAt = (t, plan) => (i) => at(t, plan.word + i * 0.045, 0.24, s2);
const allLit = (t, plan) => s2(lin(plan.word, plan.word + 0.95, t));

/** Where the plane is and how we look at it. u 0 = it comes straight towards us, far away … 1 = it is over us, side on */
export function flight(t, plan) {
  const u = lin(plan.turn[0], plan.turn[1], t);
  const q = u < 1 ? 1 - (1 - u) ** 2.1 : 1; // it seems to slow down, because we see it more and more from the side
  const drift = t - plan.turn[1];
  const late = drift > 0 ? drift : 0;
  const way = [[0, [25, 9.3, 76, 1.5, 0.02, 0.325, 0.135]], [0.3, [19, 9.5, 64, 1.16, 0.12, 0.27, 0.15]], [0.62, [9, 9.9, 50, 0.76, 0.14, 0.135, 0.175]], [0.85, [0.5, 10.2, 41, 0.46, 0.1, 0.035, 0.195]], [1, [-2.6, 10.9, 40.2, 0.345, 0.075, 0.012, 0.2]]];
  const [x, y, z, delta, bank, yaw, pitch] = glide(q, way);
  return {
    see: eye({ at: [0, 0, 0], f: F, pitch: pitch + 0.004 * late, yaw: yaw - 0.004 * late }),
    where: place({ at: [x - 0.45 * late, y + 0.03 * late, z - 0.3 * late], heading: Math.PI + delta - 0.012 * late, bank }),
    yaw: yaw - 0.004 * late, pitch: pitch + 0.004 * late,
  };
}

// ── the sky over the town ──
const TALL = 1500;
const evening = () => memo('giant sky', () => plate(W + 200, TALL, (x, y) => {
  const up = (TALL - y) / 1000; // 0 = horizon
  const side = Math.abs(x - 1240) / 1700;
  return clamp(1 - (up * (1.0 + 0.7 * side)) ** 0.62);
}, [[0, '#080c30'], [0.2, '#10174e'], [0.42, '#2a2a78'], [0.62, '#5a3f8f'], [0.8, '#a35a90'], [0.93, '#df8a86'], [1, '#f7b78c']], { grain: 0.3, seed: 1313 }));
const WIDE = 3200;
/** Heaps of cloud, lit from below by the town. row 0 = far away … 2 = near */
const clouds = (row) => art(`giant clouds ${row}`, WIDE, 520, (c) => {
  const random = prng(1320 + row);
  const [tone, lit, dark, count, size] = [['#6b4a93', '#e58f92', '#43347f', 13, 46], ['#4c3f8e', '#c9748f', '#2c2b74', 8, 84], ['#33337f', '#9a5f95', '#1d2164', 5, 140]][row];
  for (let i = 0; i < count; i++) {
    const [x, y] = [((i + 0.15 + 0.7 * random()) / count) * WIDE, 300 + (random() - 0.5) * 260];
    const half = size * (2 + 0.9 * random());
    const crowns = Array.from({ length: 7 }, (_, j) => {
      const out = (j - 3) / 3;
      const r = size * mix(0.34, 0.98, (1 - out * out) * (0.75 + 0.25 * random()));
      return [x + out * half, y - r * (0.25 + 0.5 * (1 - out * out)), r];
    });
    c.save(); // flat below, like every heap of cloud
    c.beginPath();
    c.rect(0, 0, WIDE, y);
    c.clip();
    form(c, (q) => {
      for (const [cx, cy, r] of crowns) {
        q.moveTo(cx + r, cy);
        q.arc(cx, cy, r, 0, 7);
      }
      trace(q, [[crowns[0][0], y], ...crowns.map(([cx, cy]) => [cx, cy]), [crowns[6][0], y]]);
    }, tone, sh(0, y + size * 0.16, 0, y - size * 0.75, lit, 0.95), sh(0, y - size * 1.9, 0, y - size * 0.6, dark, 0.85));
    c.restore();
  }
}, 1);
const stars = () => art('giant stars', WIDE, 620, (c) => {
  const random = prng(77);
  for (let i = 0; i < 150; i++) form(c, circlePts(random() * WIDE, random() * 620, 0.9 + 2.2 * random() ** 3, 10), rgba(P.c0, 0.25 + 0.6 * random()));
}, 1);
/** Sky for a camera that only turns: yaw, and the height of the horizon on the screen */
export function townSky(ctx, t, yaw, horizon) {
  ctx.fillStyle = '#080c30';
  ctx.fillRect(-60, -60, W + 120, H + 120);
  ctx.drawImage(evening(), -100, horizon - TALL + 20);
  if (horizon < H + 60) form(ctx, (c) => c.rect(-60, horizon + 16, W + 120, H + 80 - horizon), '#4a3580', sh(0, horizon + 14, 0, horizon + 230, '#e89a88', 0.95, 1.4));
  const turn = -yaw * F;
  ctx.drawImage(stars(), turn * 0.98 - 60, horizon - 1010);
  [[-470, 1.5], [-560, 3.5], [-760, 7]].forEach(([y, speed], row) => ctx.drawImage(clouds(row), turn - 120 - speed * (t - 430), horizon + y));
}

// ── the roofs ──
const STRIP = { w: 2960, h: 680, up: 250 }; // the horizon lies 250 px below its upper edge
/** One house, seen from its gable or from its long side. x = middle, foot, wide, eaves, ridge = heights over the foot */
function house(c, x, foot, wide, eaves, ridge, { tone, dark, lit, tile, side = 0, window = P.g2, chimney = 0.3, warm = 0 }) {
  const [left, right] = [x - wide / 2, x + wide / 2];
  if (chimney) {
    const [cx, cw] = [x + chimney * wide, wide * 0.085];
    const top = foot - ridge - wide * 0.1;
    form(c, (q) => q.rect(cx - cw / 2, top, cw, ridge - eaves + wide * 0.16), mixHex(tone, dark, 0.3), sh(cx - cw, 0, cx + cw * 0.1, 0, lit, 0.7));
    form(c, (q) => q.rect(cx - cw * 0.72, top - cw * 0.2, cw * 1.44, cw * 0.34), mixHex(tone, lit, 0.3));
    for (const dx of [-0.26, 0.26]) form(c, (q) => q.roundRect(cx + dx * cw - cw * 0.15, top - cw * 0.62, cw * 0.3, cw * 0.46, cw * 0.06), '#7a4a6c');
  }
  form(c, (q) => q.rect(left + wide * 0.04, foot - eaves - 2, wide * 0.92, eaves + 460), dark, sh(right, 0, left, 0, '#0c1044', 0.8));
  const slope = side ? [[left - wide * 0.03, foot - eaves + 3, 1], [left + wide * 0.09, foot - ridge, 1], [right - wide * 0.09, foot - ridge, 1], [right + wide * 0.03, foot - eaves + 3, 1]] : null;
  if (slope) {
    form(c, (q) => blob(q, slope), tone, sh(0, foot - eaves + 10, 0, foot - ridge - 10, dark, 0.8), sh(left - 20, 0, x, 0, lit, 0.25 + 0.5 * warm), (q) => {
      q.strokeStyle = rgba(tile, 0.5);
      q.lineWidth = Math.max(1, wide * 0.006);
      for (let i = 1; i < 9; i++) {
        const y = foot - mix(eaves, ridge, i / 9);
        q.beginPath();
        q.moveTo(left - 10, y);
        q.lineTo(right + 10, y);
        q.stroke();
      }
    });
    form(c, [[left + wide * 0.09, foot - ridge - wide * 0.008], [right - wide * 0.09, foot - ridge - wide * 0.008], [right - wide * 0.09, foot - ridge + wide * 0.012], [left + wide * 0.09, foot - ridge + wide * 0.012]], lit);
    for (const u of [0.32, 0.66]) { // windows in the roof
      const [wx, wy, ww] = [mix(left, right, u), foot - mix(eaves, ridge, 0.44), wide * 0.085];
      form(c, (q) => q.rect(wx - ww * 0.62, wy - ww * 0.72, ww * 1.24, ww * 1.44), mixHex(tone, lit, 0.25));
      form(c, (q) => q.rect(wx - ww * 0.5, wy - ww * 0.6, ww, ww * 1.2), u < 0.5 ? window : '#20246c', u < 0.5 && sh(wx, wy + ww, wx, wy - ww * 0.4, '#d97f3f', 0.8));
    }
  } else {
    const gable = [[left - wide * 0.05, foot - eaves + wide * 0.05], [x, foot - ridge], [right + wide * 0.05, foot - eaves + wide * 0.05]];
    form(c, [[left + wide * 0.04, foot - eaves + 4], [x, foot - ridge + 4], [right - wide * 0.04, foot - eaves + 4], [right - wide * 0.04, foot + 200], [left + wide * 0.04, foot + 200]], mixHex(tone, dark, 0.35), sh(right, foot - eaves, x - wide * 0.2, foot - ridge * 0.9, dark, 0.8));
    form(c, limb([gable[0], gable[1]], [wide * 0.035, wide * 0.035], 6), lit);
    form(c, limb([gable[1], gable[2]], [wide * 0.035, wide * 0.035], 6), mixHex(tone, dark, 0.1));
    const [wy, ww] = [foot - mix(eaves, ridge, 0.32), wide * 0.1];
    form(c, (q) => q.arc(x, wy, ww * 0.95, 0, 7), mixHex(tone, lit, 0.25));
    form(c, (q) => q.arc(x, wy, ww * 0.74, 0, 7), window, sh(x, wy + ww, x, wy - ww * 0.4, '#d97f3f', 0.8));
  }
}
/** The town at our feet. warm 1 = in the light of the word */
const roofs = (warm) => art(`giant roofs ${warm}`, STRIP.w, STRIP.h, (c) => {
  const random = prng(909);
  const line = STRIP.up;
  const edge = warm ? '#ffd27c' : '#d88f9e';
  // far rows: only their edges catch the evening
  for (let row = 0; row < 3; row++) {
    const wide = [40, 66, 108][row];
    const [tone, dark] = [['#5b4690', '#3f3579'], ['#40397f', '#2a2a6c'], ['#2e2f78', '#1c1f5e']][row];
    for (let x = -40 + 20 * row; x < STRIP.w + 60; x += wide * (0.86 + 0.5 * random())) {
      const own = wide * (0.8 + 0.5 * random());
      const foot = line + [16, 44, 92][row] + 10 * random();
      house(c, x, foot, own, own * 0.3, own * (0.62 + 0.2 * random()), { tone, dark, lit: mixHex(tone, edge, warm ? 0.85 : 0.55), tile: dark, side: random() < 0.55, chimney: random() < 0.7 ? 0.28 - 0.5 * random() : 0, window: random() < 0.6 ? P.g2 : '#2a2a6c', warm });
    }
    if (row === 0) for (const [x, high] of [[540, 118], [1730, 96]]) { // a church and a water tower
      form(c, [[x - 15, line + 20], [x - 13, line - high * 0.5], [x, line - high], [x + 13, line - high * 0.5], [x + 15, line + 20]], '#4c3f88', sh(x - 18, 0, x + 2, 0, mixHex('#4c3f88', edge, 0.6), 0.9));
    }
  }
  // near ones, cropped by the lower edge
  const near = { tone: '#262a78', dark: '#131754', tile: '#10144c', lit: warm ? '#ffcf78' : '#b97a9c', warm };
  house(c, 330, line + 330, 560, 60, 262, { ...near, side: 1, chimney: 0.3 });
  house(c, 1450, line + 350, 640, 60, 300, { ...near, side: 1, chimney: -0.31 });
  house(c, 2230, line + 340, 520, 70, 292, { ...near, side: 0, chimney: 0.26 });
  house(c, 2790, line + 356, 560, 60, 280, { ...near, side: 1, chimney: -0.3 });
  house(c, 880, line + 372, 520, 80, 300, { ...near, tone: '#20246e', side: 0, chimney: -0.24 });
  form(c, limb([[1610, line + 62], [1610, line - 62]], [2.4, 2]), '#141850'); // an aerial
  for (const [y, half] of [[-54, 40], [-38, 30], [-22, 22]]) form(c, limb([[1610 - half, line + y], [1610 + half, line + y]], [1.7, 1.7]), '#141850');
}, 1);
const YOU = { x: 1300, up: -52 }; // on the ridge of the second roof
/** Roofs, smoke and you. warm 0..1 = how much light of the word falls on them */
export function town(ctx, t, yaw, horizon, { warm = 0, you = true, wind = 0 } = {}) {
  if (horizon - STRIP.up > H + 60) return;
  const x0 = -yaw * F - 330;
  const y0 = horizon - STRIP.up;
  const smoke = (x, y, size, phase) => { // one soft ribbon that the wind of the plane blows over
    const [sx, sy] = [x0 + x, y0 + y];
    const way = Array.from({ length: 9 }, (_, i) => {
      const u = i / 8;
      return [sx + (26 + 210 * wind) * u ** 1.5 + size * 0.5 * u * Math.sin(u * 7 - t * 1.4 + phase), sy - 150 * u * (1 - 0.55 * wind)];
    });
    form(ctx, limb(way, way.map((_, i) => size * (0.22 + 0.9 * (i / 8) ** 0.8)), 40), null, sh(sx, sy + 6, way[8][0], way[8][1], '#a08fd0', 0.55));
  };
  smoke(498, 236, 20, 0);
  smoke(1252, 206, 22, 2);
  ctx.drawImage(roofs(0), x0, y0);
  if (warm > 0) {
    ctx.save();
    ctx.globalAlpha *= warm;
    ctx.drawImage(roofs(1), x0, y0);
    ctx.restore();
  }
  if (you) personF(ctx, x0 + YOU.x, y0 + STRIP.up + YOU.up + 104, 128, { t, look: CAST.you, back: 1, nod: 0.9, arms: 'down', wind: 0.25 + 0.6 * wind, l: 0.7 + 0.3 * warm, r: 0.5 * (1 - warm) + 0.35, shade: 0.7 });
}

/** 3.13 */
export function overUs(ctx, t, s, options = {}) {
  const plan = flightPlan(s);
  const { see, where, yaw, pitch } = flight(t, plan);
  const horizon = H / 2 + F * Math.tan(pitch);
  townSky(ctx, t, yaw, horizon);
  giant(ctx, see, where, { t, lit: litAt(t, plan), ...options });
  const warm = allLit(t, plan);
  if (warm > 0) halo(ctx, 960, horizon - 60, 900, '#ffb45e', 0.3 * warm, { flat: 0.32, grain: 0.3 });
  town(ctx, t, yaw, horizon, { warm, wind: smooth(plan.turn[0] + 1, plan.turn[1], t) });
}
