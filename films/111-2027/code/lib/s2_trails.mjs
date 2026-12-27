// 2.29, 2.30 · Two trails of light in the evening sky, one lies on the other: with the medicine and without it. For half a year nobody can tell them apart, only far to the right do they part.
// The upper one goes on and becomes a blank paper tape, and the machine races along it and writes it full: the next medicine.
// The world is a strip of sky, much wider than the picture, in px. The camera only moves to the right.
import { art, blob, canvas, clamp, form, glide, H, halo, limb, memo, mix, mixHex, orb, P, plate, prng, rgba, sh, type, W, words } from '../../../../bausatz/index.mjs';
import { ampoule } from './ampoule.mjs';
import { spin, turbine } from './machine.mjs';
import { smooth, timesOf } from './passage.mjs';
import { ampouleOnTheScreen, rainPicture } from './s2_rain.mjs';
import { along, flowing, lengthOf, partOf, tape } from './s2_tape.mjs';

const TURN = 2 * Math.PI;

/** When what happens in 2.29 and 2.30 */
export function trailsPlan(s) {
  const [year, machine] = [timesOf(s, '2.29', '2.30'), timesOf(s, '2.30', '2.31')];
  return { a: year.a, half: year.w('half'), year: year.w('year'), think: year.w('think'), nothing: year.w('nothing'), all: year.w('all'), machine: machine.w('machine'), your: machine.w('your'), medicine: machine.w('medicine'), b: machine.b };
}

// ── the way of the two trails ──
const SPLIT = 1960; // here they part
const level = (x) => 645 - 0.047 * x;
/** Without it: from the split on it sinks, slowly at first */
const sunk = (x) => 470 * clamp((x - SPLIT) / 960, 0, 3) ** 1.75;
const RIBBON = [[2230, 531], [2520, 522], [2850, 566], [3220, 676], [3620, 744], [4010, 716], [4290, 604], [4372, 476], [4246, 372], [3985, 372], [3745, 428], [3560, 400], [3534, 280], [3680, 186], [3930, 158], [4170, 206], [4345, 168]];
const PAPER = 2230; // where the trail becomes a tape
/** The trail with the medicine and the tape in one line */
const withIt = () => memo('the trail that becomes a tape', () => {
  const straight = Array.from({ length: 90 }, (_, i) => { const x = mix(-1500, PAPER - 30, i / 89); return [x, level(x) - 0.028 * Math.max(0, x - SPLIT)]; });
  const points = [...straight, ...flowing(RIBBON, 230)];
  return { points, start: lengthOf(straight), long: lengthOf(points) };
});
const lengthAt = (x) => { const { points } = withIt(); const n = points.findIndex((point) => point[0] >= x); return lengthOf(points.slice(0, n + 1)); };

const cameraAt = (t, q) => glide(t, [[q.a - 0.5, 915], [q.all - 0.08, 1010], [q.machine + 0.12, 2190], [q.machine + 1.12, 3545], [q.b + 0.7, 3610]]);
/** How far the machine has come along the line, in px */
function machineAlong(t, q) {
  const { long } = withIt();
  const [enter, paper] = [lengthAt(1010), lengthAt(2560)];
  return glide(t, [[q.machine - 0.02, enter], [q.machine + 0.66, paper], [q.machine + 2.16, long]]);
}

// ── the sky ──
const evening = () => memo('evening sky of the two trails', () => plate(2280, H + 120, (x, y) => clamp(0.04 + 0.66 * (y / 1200) ** 1.15 + 0.3 * (x / 2280) * (y / 1200)), [[0, '#1b2a70'], [0.24, '#33459a'], [0.46, '#6a63b4'], [0.64, '#b579ab'], [0.8, '#ee9a83'], [1, '#ffd08f']], { grain: 0.24, seed: 229 }));
/** Ice clouds high up: each one a fan of fine hairs that all blow the same way */
const feathers = () => art('ice clouds', 3400, 760, (c) => {
  const random = prng(2291);
  for (let i = 0; i < 15; i++) {
    const [x, y, size, tilt] = [((i + 0.7 * random()) / 15) * 3300 - 100, 60 + 560 * random(), 0.6 + 0.9 * random(), -0.1 - 0.14 * random()];
    const tone = mixHex('#dfe0fb', '#ffd9c0', y / 760);
    for (let n = 0; n < 17; n++) {
      const [up, long, bend, late] = [(n - 8) * 7.5 * size + 10 * (random() - 0.5), (300 + 260 * random()) * size, 40 + 60 * random(), 120 * size * random() ** 1.5];
      const at = (u) => [x + late + long * u, y + up * (0.35 + 0.9 * u) + (long * u + late) * tilt - bend * size * u * u];
      form(c, limb([at(0), at(0.3), at(0.65), at(1)], [0.6, (3.4 + 3 * random()) * size, (2 + 2.4 * random()) * size, 0.3], 26), rgba(tone, 0.13 + 0.1 * random()));
    }
  }
}, 0.8);
/** The heaps of cloud at the lower edge: dark in front, lit from the low sun on the right */
const heaps = () => art('evening heaps', 3600, 600, (c) => {
  const random = prng(2292);
  for (const [layer, tone, lit, foot] of [[0, '#8a5f9f', '#ffc493', 370], [1, '#4a3d8c', '#f3a183', 480]]) {
    form(c, (q) => q.rect(0, foot - 90, 3600, 700), null, sh(0, foot + 20, 0, foot - 90, layer ? '#4a3d8c' : '#7a5698', 1)); // haze between their feet, or the bright sky would look through under them
    for (let i = 0; i < 11 - 3 * layer; i++) {
      const count = 11 - 3 * layer;
      const [mid, half, tall] = [((i + 0.6 * random()) / count) * 3600, (170 + 150 * random()) * (1 + 0.45 * layer), (78 + 70 * random()) * (1 + 0.3 * layer)];
      const crowns = Array.from({ length: 9 }, (_, j) => { const out = (j - 4) / 4 + 0.08 * (random() - 0.5); return [mid + out * half, foot + 40 - tall * Math.max(0, 1 - out * out) * (0.72 + 0.5 * random()), (0.3 + 0.16 * random()) * half * (1.05 - 0.55 * Math.abs(out))]; });
      const heap = (dx, dy, filled = true) => (d) => { for (const [x, y, r] of crowns) { d.moveTo(x + dx + r, y + dy); d.arc(x + dx, y + dy, r, 0, TURN); if (filled) d.rect(x + dx - r, y + dy, 2 * r, 700); } }; // filled = down to the lower edge, so that nothing bright looks through between its crowns
      form(c, heap(0, 0, false), lit);
      form(c, heap(-7 - 4 * layer, 7 + 4 * layer), tone, sh(mid + half, foot - tall, mid - 0.2 * half, foot + 0.5 * tall, lit, 0.62), sh(0, foot + 190, 0, foot - 30, layer ? '#1e1a5c' : '#5a448f', 0.95));
    }
  }
}, 0.9);
/** Sky, feathers and clouds behind the camera place x */
function sky(ctx, x, t) {
  ctx.drawImage(evening(), -60 - 0.075 * (x - 915), -60);
  ctx.save();
  ctx.globalAlpha *= 0.9;
  ctx.drawImage(feathers(), -120 - 0.42 * (x - 915) - 4 * (t - 326), -70, 3400, 760);
  ctx.restore();
  ctx.drawImage(heaps(), -130 - 0.52 * (x - 915), 620, 3600, 600);
}

// ── the trails ──
/** A streak of cloud along a line. from, until = x in the world · height(x) = y of the line · size(x) = half its thickness */
function streak(ctx, x0, t, from, until, height, size) {
  const list = [];
  const step = 8; // the puffs lie so close that they are one cloud, and they belong to the sky, not to the camera
  for (let n = Math.ceil((from - 60) / step); n * step < until; n++) {
    const own = Math.sin(n * 12.9898) * 43758.5453;
    const share = own - Math.floor(own);
    const x = n * step;
    const r = size(x) * (0.55 + 0.6 * share * share) * smooth(0, 130, until - x);
    if (r > 0.4) list.push([x - x0 + 960, height(x) + size(x) * (0.3 * Math.sin(0.021 * x + 0.3 * t) + 0.42 * Math.sin(2.1 * n)), r]);
  }
  if (!list.length) return;
  const all = (grow, dx, dy) => (c) => { for (const [x, y, r] of list) { c.moveTo(x + dx * r + grow * r, y + dy * r); c.arc(x + dx * r, y + dy * r, grow * r, 0, TURN); } };
  for (const [grow, a] of [[2.6, 0.1], [1.8, 0.14]]) form(ctx, all(grow, 0, 0), rgba('#cfc4f4', a));
  form(ctx, all(1, 0, 0.14), '#a296de');
  form(ctx, all(0.94, -0.05, -0.16), '#f3eeff');
}
/** Both trails. tip = x in the world up to which they have grown. They widen where they are older, so to the left */
function bothTrails(ctx, x0, t, tip) {
  const from = x0 - 1040;
  const until = Math.min(tip, x0 + 1040);
  if (until <= from) return;
  const wide = (x) => mix(27, 15, clamp((x + 100) / 2100));
  streak(ctx, x0, t, from, Math.min(until, SPLIT + 1500), (x) => level(x) + sunk(x), wide);
  const end = Math.min(until, PAPER);
  if (end <= from + 60) return;
  // the golden one lies exactly on the pale one, a line of light in the cloud. Before the tape begins it runs quite straight, and its shine gets thinner until nothing is left of it
  const upper = (x) => level(x) - 0.028 * Math.max(0, x - SPLIT);
  const steps = 60;
  const line = Array.from({ length: steps + 1 }, (_, i) => {
    const x = mix(from, end, i / steps);
    const r = wide(x) * smooth(0, 110, until - x);
    return [x - x0 + 960, upper(x) + 0.1 * wide(x) * smooth(0, 300, PAPER - 60 - x) * Math.sin(0.021 * x + 0.3 * t), r, r * smooth(0, 320, PAPER + 30 - x)];
  });
  const body = (share, up = 0, n = 2) => (c) => blob(c, [...line.map((p) => [p[0], p[1] - (share + up) * p[n]]), ...line.toReversed().map((p) => [p[0], p[1] + (share - up) * p[n]])], { k: 0.5 });
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  form(ctx, body(1.9, 0, 3), rgba('#d9683a', 0.12));
  form(ctx, body(1.2, 0, 3), rgba('#e8853a', 0.2));
  ctx.restore();
  form(ctx, body(0.4), '#ee9a3a');
  form(ctx, body(0.28, 0.08), '#ffe19a');
}

/** The rows of the blank tape as it lies on the screen at time t. The letters stand every LETTERS px along s */
const LETTERS = 55;
function ribbonRows(x0, t) {
  const { points, start, long } = withIt();
  const seen = partOf(points, start + 4, long);
  const wide = (u) => mix(12, 106, smooth(0.015, 0.2, u)) * mix(1, 0.62, smooth(0.36, 0.86, u)); // it begins exactly as thick as the golden line
  const moved = seen.map(([x, y], i) => { const u = i / (seen.length - 1); return [x - x0 + 960 + 5 * Math.sin(0.11 * i - 2.1 * t) * u, y + 9 * Math.sin(0.07 * i - 1.7 * t) * smooth(0, 0.2, u)]; });
  const rows = along(moved, wide, { start });
  const share = (long - start) / (rows.at(-1).s - start);
  return rows.map((row) => ({ ...row, s: start + (row.s - start) * share }));
}
/** The written tape in the sky for whoever takes it away: its rows, the distance of its letters, lit(i, s) = which of them stand there, shade(ctx) for the light on it and fresh(ctx, rows) for the shine of the new letters */
export function tapeInTheSky(t, s) {
  const q = trailsPlan(s);
  const x0 = cameraAt(t, q);
  const [rows, done] = [ribbonRows(x0, t), machineAlong(t, q)];
  return { rows, pitch: LETTERS, lit: written(done), shade: (ctx) => ribbonShade(ctx, rows, x0), fresh: (ctx, there) => freshLetters(ctx, there, done) };
}
/** Letter i, s px along the line, stands there as soon as the machine has passed it */
const written = (done) => (i, s) => clamp((done - 60 - s) / 70);
/** Letters that have just been written still shine */
function freshLetters(ctx, rows, done) {
  const fresh = rows.filter((row) => row.s < done - 40 && row.s > done - 620);
  fresh.forEach((row, i) => { if (i % 3 === 0) halo(ctx, (row.a[0] + row.b[0]) / 2, (row.a[1] + row.b[1]) / 2, 120, P.c2, 0.34 * clamp(1 - (done - row.s) / 620), { grain: 0 }); });
}
/** It turns away from the light on the right and comes back on the left, and near its beginning the gold of the trail is still in it */
function ribbonShade(ctx, rows, x0) {
  const at = (x) => x - x0 + 960;
  form(ctx, [...rows.map((row) => row.a), ...rows.toReversed().map((row) => row.b)], null,
    sh(at(4420), 520, at(4130), 500, '#7d62a8', 0.85), orb(at(3500), 316, 250, '#8d6fb2', 0.95), sh(at(2240), 0, at(3000), 0, '#ffc36c', 0.8, 1.2), sh(0, 790, 0, 640, '#d9a5b8', 0.5), sh(at(4400), 120, at(4180), 170, '#ffffff', 0.6));
}

/** The blank tape and the letters that the machine leaves on it. done = how far the machine has come, in px along the line */
function ribbon(ctx, x0, t, done, a = 1) {
  const rows = ribbonRows(x0, t);
  ctx.save();
  ctx.globalAlpha *= a;
  tape(ctx, rows, { pitch: LETTERS, size: 0.62, lit: written(done), paper: '#fdf1e0' });
  ribbonShade(ctx, rows, x0);
  // the golden line runs on into the paper and is lost in it
  const first = rows.filter((row) => row.s < rows[0].s + 420).map(({ a: [ax, ay], b: [bx, by] }) => [(ax + bx) / 2, (ay + by) / 2]);
  if (first.length > 2) {
    const [[x1, y1], [x2, y2]] = [first[0], first.at(-1)];
    form(ctx, limb(first.map(([x, y]) => [x, y]), [6, 6, 5, 3], 40), null, sh(mix(x1, x2, -0.05), mix(y1, y2, -0.05), mix(x1, x2, 0.75), mix(y1, y2, 0.75), '#ee9a3a', 1, 1.4));
    form(ctx, limb([[x1 - 14, y1 + 0.3], ...first.map(([x, y]) => [x, y - 1.2])], [4.2, 4.2, 3.4, 1.6], 40), null, sh(mix(x1, x2, -0.1), mix(y1, y2, -0.1), mix(x1, x2, 1.05), mix(y1, y2, 1.05), '#ffe19a', 1, 1.4));
  }
  ctx.restore();
  freshLetters(ctx, rows, done);
}

/** Where the machine is in the sky: { x, y, r } on the screen, turn and blur for the turbine */
export function machineInTheSky(t, s) {
  const q = trailsPlan(s);
  const done = machineAlong(t, q);
  const { points, long } = withIt();
  const here = partOf(points, Math.max(0, done - 30), Math.max(31, done)).at(-1) ?? points.at(-1);
  const slow = smooth(long - 700, long, done);
  return { x: here[0] - cameraAt(t, q) + 960, y: here[1] + 7 * Math.sin(1.9 * t) * slow, r: mix(112, 88, smooth(3300, 5000, done)), turn: spin(t, q.machine - 1, 16, 0.6), blur: mix(0.6, 0.35, slow) };
}
/** The machine as a lamp of its own. lit 0..1 = how much it shines on what is round it */
export function shiningMachine(ctx, { x, y, r, turn, blur }, lit = 1) {
  halo(ctx, x, y, 4.2 * r, '#1c8fd0', 0.5 * lit, { grain: 0.2 });
  turbine(ctx, x, y, r, { turn, blur, lit: mix(0.45, 1, lit), glow: lit });
  halo(ctx, x, y, 1.05 * r, P.c1, 0.5 * lit, { grain: 0.2 });
}

/** 2.29 and 2.30. tip = how far the trails have grown (x in the world), word = 0..1 what is written, band and machine 0 = without the tape and without the machine */
export function trailsPicture(ctx, t, s, { tip = Infinity, word = 1, band = 1, machine = 1 } = {}) {
  const q = trailsPlan(s);
  const x0 = cameraAt(t, q);
  sky(ctx, x0, t);
  bothTrails(ctx, x0, t, tip);
  if (x0 > PAPER - 1000 && band > 0) ribbon(ctx, x0, t, machineAlong(t, q), band);
  if (t > q.machine - 0.02 && machine > 0) shiningMachine(ctx, machineInTheSky(t, s));
  if (word > 0) saying(ctx, t, q, x0, word);
}

/** names 0..1 = how much of the names beside the trails is there */
function saying(ctx, t, q, x0, a, names = 1) {
  ctx.save();
  ctx.globalAlpha *= a;
  const first = 1 - smooth(q.all + 0.5, q.all + 0.86, t);
  if (first > 0) {
    ctx.save();
    ctx.globalAlpha *= first;
    words(ctx, t, [{ w: 'AFTER', t: q.half - 0.02 }, { w: 'HALF', t: q.half + 0.08 }, { w: 'A', t: q.year - 0.04 }, { w: 'YEAR:', t: q.year }], 108, 176, { size: 66, lead: 0 });
    words(ctx, t, [{ w: 'NO', t: q.think + 0.26 }, { w: 'DIFFERENCE', t: q.nothing - 0.06 }], 104, 318, { size: 146, lead: 0 });
    ctx.restore();
  }
  const name = (text, x, y, color, from, size = 48) => type(ctx, text, x - x0 + 960, y, { size, font: 'sans', weight: 700, sp: 2, color, a: names * smooth(from, from + 0.3, t), align: 'left' });
  name('WITH IT', 170, level(170) - 66, '#ffe3a0', q.a + 0.62, 60);
  name('WITHOUT IT', 170, level(170) + 104, '#eee9ff', q.a + 0.82, 60);
  name('WITH IT', 2290, level(2290) - 74, '#ffe3a0', q.all + 0.5);
  name('WITHOUT IT', 2020, level(2020) + 146, '#eee9ff', q.all + 0.44);
  words(ctx, t, [{ w: 'YOUR', t: q.your }], 104, 232, { size: 148, lead: 0.1 });
  words(ctx, t, [{ w: 'MEDICINE', t: q.medicine }], 104, 378, { size: 148, lead: 0.1 });
  ctx.restore();
}
/** Only what is written in 2.29 and 2.30, for a passage that lays something over the sky but not over the words. a and names as in saying() */
export function writtenInTheSky(ctx, t, s, a, names) {
  const q = trailsPlan(s);
  if (a > 0) saying(ctx, t, q, cameraAt(t, q), a, names);
}

/** 2.28 → 2.29: the light of the ampoule draws a line across the rain, and the line opens to an evening sky. The ampoule flies off along it and gets small, what stays is its trail */
export const lightIsATrail = {
  k: 'fn',
  lead: 0.36,
  dur: 1.12,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const q = trailsPlan(s);
    const x0 = cameraAt(t, q);
    const from = ampouleOnTheScreen(t, s);
    const go = clamp((u - 0.2) / 0.62);
    const flown = go ** 2.1;
    const line = (x) => level(x - 960 + x0);
    const x = mix(from.x, 2150, flown);
    const y = mix(from.y, line(x), smooth(0.14, 0.44, u));
    const h = from.h * mix(1, 0.2, smooth(0.14, 0.72, u));
    const free = smooth(0, 0.14, u); // its light outshines the fingers, then it leaves the hand
    if (u < 0.86) {
      if (free < 1) before(ctx);
      else rainPicture(ctx, t, s, { held: false });
      form(ctx, (c) => c.rect(-60, -60, W + 120, H + 120), rgba('#0d1340', 0.52 * smooth(0, 0.45, u))); // the light leaves her, but her hands and the wet stone stay until the sky covers them
    }
    // the sky opens from the line upwards and downwards
    const open = smooth(0.1, 0.8, u);
    if (open > 0) {
      const [picture, c] = memo('the sky while it opens', () => canvas(W + 120, H + 120));
      c.reset();
      c.save();
      c.translate(60, 60);
      trailsPicture(c, t, s, { tip: x + x0 - 960 - 0.1 * h, word: smooth(0.72, 0.95, u) });
      c.restore();
      const reach = 1500 * open ** 1.5 + 6;
      const middle = line(960) + 60;
      const mask = c.createLinearGradient(0, middle - reach, 0, middle + reach);
      const soft = clamp(0.5 - 0.42 * open, 0.02, 0.5);
      mask.addColorStop(0, 'rgba(0,0,0,0)');
      mask.addColorStop(soft, 'rgba(0,0,0,1)');
      mask.addColorStop(1 - soft, 'rgba(0,0,0,1)');
      mask.addColorStop(1, 'rgba(0,0,0,0)');
      c.globalCompositeOperation = 'destination-in';
      c.fillStyle = mask;
      c.fillRect(0, 0, W + 120, H + 120);
      ctx.drawImage(picture, -60, -60);
    }
    // the light runs back to the left first, then the ampoule leaves to the right
    const back = smooth(0, 0.24, u) * (1 - smooth(0.5, 0.8, u));
    if (back > 0) {
      const left = mix(x, -120, smooth(0, 0.3, u));
      ctx.save();
      ctx.globalAlpha *= back;
      form(ctx, limb([[left, line(left)], [mix(left, x, 0.5), line(mix(left, x, 0.5))], [x, y]], [3, 9, 15], 40), rgba('#ffb350', 0.4));
      form(ctx, limb([[left, line(left)], [mix(left, x, 0.5), line(mix(left, x, 0.5))], [x, y]], [1, 4, 7], 40), '#fff0c0');
      ctx.restore();
    }
    halo(ctx, x, y, mix(620, 240, go), '#ff9a3c', 0.75 * smooth(0, 0.2, u) * (1 - smooth(0.7, 0.95, u)), { grain: 0.1 });
    ctx.save();
    ctx.globalAlpha *= free;
    ampoule(ctx, x, y, h, t, { turn: 0.5 * Math.PI * smooth(0.16, 0.5, u), glow: 1, shine: 1 });
    ctx.restore();
    halo(ctx, x, y, 0.95 * h, '#fff6d8', 0.9 * smooth(0.2, 0.55, u), { grain: 0 });
    return undefined;
  },
};
