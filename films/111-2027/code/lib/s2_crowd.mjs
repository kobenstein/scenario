// 2.03 · The letters leave the spot as a paper tape and wind round the ampoule. Then the ampoule stands like a lighthouse in a crowd that reaches to the horizon. Its light passes over everybody and stays with one.
import {
  art, at as rises, circlePts, clamp, dress, form, H, halo, lin, memo, mix, mixHex, P, personF, prng, rgba, s2, sh, trace, type, W, xo,
} from '../../../../bausatz/index.mjs';
import { ampoule } from './ampoule.mjs';
import { eye } from './eye.mjs';
import { smooth, timesOf } from './passage.mjs';
import { PATIENT, skinPlan, SPOT } from './s2_skin.mjs';
import { along, flowing, lengthOf, partOf, tape, wound } from './s2_tape.mjs';

const DARK = '#0b0c36';
/** Between the doctor's room and this place the camera goes 2300 px to the right */
export const APART = 2300;

/** When what happens in 2.03 */
export function crowdPlan(s) {
  const row = s.id === '2.03' ? s : timesOf(s, '2.03', '2.04');
  const skin = skinPlan(s);
  const out = skin.letter(7) + 0.42;
  return {
    a: row.a, out, reach: row.w('writes') - 0.16, top: row.w('for') + 0.24, tail: row.w('writes') - 0.2, gone: row.w('vaccine') + 0.42,
    back: row.w('for') + 0.14, wide: row.w('would') + 0.3, sweep: row.w('would') - 0.06, found: row.w('Earth') - 0.1, text: row.w('Earth') - 0.02, end: row.b,
  };
}

// ── the tape ──
const BOTTLE = { x: 1090, y: 566, h: 800 }; // the ampoule when we stand close to it
const WIND = { r: 214, rise: 176, turns: 3.55, y: 868, wide: 104, squash: 0.17 };
const STEP = 66; // px from letter to letter
const WAY = flowing([[SPOT[0] - APART + 6, SPOT[1]], [SPOT[0] - APART + 330, 560], [-560, 700], [40, 610], [520, 760], [BOTTLE.x - WIND.r, WIND.y]], 90);
const FIRST = lengthOf(WAY);
const ROUND = WIND.turns * 2 * Math.PI * WIND.r;
const TOP = [BOTTLE.x - WIND.r * Math.cos(WIND.turns * 2 * Math.PI), WIND.y - WIND.turns * WIND.rise + WIND.r * WIND.squash * Math.sin(WIND.turns * 2 * Math.PI)];
const OFF = flowing([TOP, [TOP[0] + 210, TOP[1] - 40], [TOP[0] + 520, TOP[1] - 210], [TOP[0] + 1200, TOP[1] - 420]], 40);
const LAST = lengthOf(OFF);
/** How far the head and the end of the tape have come, px along its way */
const headAt = (t, p) => mix(0, FIRST, s2(lin(p.out, p.reach, t)) * 0.35 + 0.65 * lin(p.out, p.reach, t)) + (ROUND + LAST) * lin(p.reach, p.top + 0.35, t);
const endAt = (t, p) => (FIRST + ROUND + LAST) * lin(p.tail, p.gone, t) ** 1.35;

/** The tape in the measures of this picture while we stand close to the ampoule. part 'back' = behind the glass, 'front' = everything else */
export function recipe(ctx, t, p, part = 'front') {
  const [from, until] = [endAt(t, p), headAt(t, p)];
  if (until <= from || until <= 0) return;
  const look = { pitch: STEP, shift: until - 8 * STEP, count: 260 };
  const turn = (s) => (s - FIRST) / (2 * Math.PI * WIND.r);
  for (const run of wound(BOTTLE.x, WIND.y, WIND.r, { ...WIND, from: clamp(turn(from), 0, WIND.turns), until: clamp(turn(until), 0, WIND.turns), start: FIRST, part })) tape(ctx, run, look);
  if (part === 'back') return;
  const free = partOf(WAY, from, Math.min(until, FIRST));
  if (free.length > 1) tape(ctx, along(free, (u) => WIND.wide * mix(0.7, 1, clamp((from + u * (Math.min(until, FIRST) - from)) / 260)), { start: from, light: (u) => 0.32 * Math.sin(from / 230 + u * 11), turning: (u) => 0.9 + 0.1 * Math.sin(u * 9 + 2 * t) }), look);
  const over = FIRST + ROUND;
  if (until > over && from < over + LAST) tape(ctx, along(partOf(OFF, Math.max(0, from - over), until - over), WIND.wide, { start: Math.max(over, from), light: (u) => -0.3 + 0.3 * Math.sin(u * 7) }), look);
}

// ── the crowd ──
const LIGHTHOUSE = [-9, 34]; // where the ampoule stands, metres
const TALL = 12;
const ONE = [3.55, 14.9]; // the one person
const shaded = (look, tone, share) => Object.fromEntries(Object.entries(look).map(([part, value]) => {
  if (Array.isArray(value)) return [part, value.map((colour) => (typeof colour === 'string' && colour.startsWith('#') ? mixHex(colour, tone, share) : colour))];
  return [part, typeof value === 'string' && value.startsWith('#') ? mixHex(value, tone, share) : value];
}));
const COATS = [
  dress(['#4a4f8c', '#9aa0d8', '#22254f'], 'light', { hair: '#2a2348' }), dress(['#5a5488', '#a9a2d6', '#2b274f'], 'brown', { hair: '#1c1836' }),
  dress(['#3f4a80', '#8f9bd0', '#1d2448'], 'tan', { hair: '#3a3052' }), dress(['#626098', '#b4b2e0', '#30305c'], 'deep', { hair: '#191632' }),
  dress(['#4f4678', '#9d94c8', '#262044'], 'light', { hair: '#6a6288' }), dress(['#39437a', '#8790c8', '#1a2046'], 'tan', { hair: '#241f40' }),
];
const HAIR = ['short', 'bob', 'curl', 'short', 'bun', 'short'];
const SPRITE = 260;
/** One of them, frozen: in the dark, or with the light of the ampoule on them. Grey stays grey */
const somebody = (who, lit) => art(`crowd ${who} ${lit}`, 0.6 * SPRITE, 1.1 * SPRITE, (c) => personF(c, 0.3 * SPRITE, 1.05 * SPRITE, SPRITE, {
  look: shaded(COATS[who], lit ? '#9a98c8' : '#1b1c4c', lit ? 0.3 : 0.62), hair: HAIR[who], arms: who % 3 === 1 ? 'pocket' : 'down', turn: ((who % 3) - 1) * 0.4, l: lit ? 1 : 0.5, r: lit ? 0.4 : 0.2, shade: lit ? 0.55 : 0.8,
}), 1);
const ROWS = [13.2, 14.9, 16.9, 19.2, 22, 25.4, 29.5, 34.5, 41, 49, 60, 74, 93, 120, 160, 225];
const crowd = () => memo('the crowd of 2.03', () => {
  const random = prng(203);
  return ROWS.map((z, row) => {
    const half = 10 + 0.78 * z;
    const step = [0.98, 0.98, 1, 1, 1.05, 1.1, 1.15, 1.2, 1.35, 1.5, 1.75, 2, 2.4, 3, 3.9, 5.4][row];
    const list = [];
    for (let x = -half - step * random(); x < half; x += step * (0.82 + 0.36 * random())) {
      const one = { x, z: z + (random() - 0.5) * 0.075 * z, high: 1.6 + 0.26 * random(), who: Math.floor(random() * 6), phase: random() * 7 };
      const [dx, dz] = [one.x - LIGHTHOUSE[0], one.z - LIGHTHOUSE[1]];
      if (Math.hypot(dx, dz) < 4.6) continue;
      if (Math.hypot(one.x - ONE[0], one.z - ONE[1]) < 1.15 || (Math.abs(one.x - ONE[0] * (one.z / ONE[1])) < 0.75 && one.z < ONE[1])) continue; // nobody stands before the one
      one.angle = Math.atan2(dz, dx);
      one.far = Math.hypot(dx, dz);
      list.push(one);
    }
    return list.sort((a, b) => b.z - a.z);
  }).toReversed().flat();
});

/** The camera: close to the ampoule, then up and back until we see the whole crowd */
function camera(t, p) {
  const u = smooth(p.back, p.wide + 0.25, t);
  const drift = 0.35 * Math.sin(0.35 * (t - p.a));
  return eye({ at: [mix(LIGHTHOUSE[0] - 1.95, drift, u), mix(4.2, 5.2, u), mix(LIGHTHOUSE[1] - 22.5, 0, u)], f: 1500, cy: mix(686, 322, u) });
}
/** The ampoule on the screen */
function standing(see) {
  const [x, y, k] = see([LIGHTHOUSE[0], 0, LIGHTHOUSE[1]]);
  return { x, y: y - (TALL * k) / 2, h: TALL * k, foot: y, k };
}
/** Where the ampoule is on the screen at time t */
export const ampouleInCrowd = (t, s) => standing(camera(t, crowdPlan(s)));

const BEAM = 0.17; // half its width in radians
/** Direction of the light: it begins at the back on the left, goes along the horizon, round on the right, and stops at one person */
function beamAt(t, p) {
  const goal = Math.atan2(ONE[1] - LIGHTHOUSE[1], ONE[0] - LIGHTHOUSE[0]);
  const way = lin(p.sweep, p.found, t);
  const eased = 1 - (1 - way) ** 1.55;
  return mix(goal + 4.05, goal, eased) - 0.05 * Math.sin(7 * Math.max(0, t - p.found)) * Math.exp(-4 * Math.max(0, t - p.found));
}

/** 2.03 */
export function crowdPicture(ctx, t, s) {
  const p = crowdPlan(s);
  const see = camera(t, p);
  const line = see([0, see.at[1], 1e5])[1];
  const lamp = standing(see);
  const awake = smooth(p.back - 0.1, p.wide, t); // out of the dark comes the crowd
  const beam = beamAt(t, p);
  const strong = s2(lin(p.sweep - 0.35, p.sweep + 0.1, t));
  const found = xo(lin(p.found - 0.05, p.found + 0.3, t));
  form(ctx, (c) => c.rect(-60, -60, W + 120, line + 62), '#141650', sh(0, line + 10, 0, line - 420, '#8f83d6', 0.95), sh(0, line + 6, 0, line - 120, '#f0c9c4', 0.6));
  form(ctx, (c) => c.rect(-60, line, W + 120, H + 60 - line), '#4a449a', sh(0, line, 0, line + 160, '#a79adf', 0.7), sh(0, H + 60, 0, line + 260, '#0d0e3a', 0.97));
  // the light on the ground
  const ray = (angle, far, height = 0) => [LIGHTHOUSE[0] + far * Math.cos(angle), height, LIGHTHOUSE[1] + far * Math.sin(angle)];
  const facesUs = Math.max(0, -Math.sin(beam));
  const reach = mix(230, 31, facesUs ** 0.5);
  const ground = [ray(beam - 0.02, 2.5), ...Array.from({ length: 9 }, (_, i) => ray(beam + mix(-BEAM, BEAM, i / 8), reach))].map(see).filter((point) => point[3] > 1);
  if (strong > 0 && ground.length > 2) {
    const [ex, ey] = see(ray(beam, reach * 0.94));
    form(ctx, ground, null, sh(lamp.x, lamp.foot, ex, ey, '#fff0cf', 0.85 * strong));
  }
  if (found > 0) { // round the one it becomes a pool of light
    const [x, y, k] = see([ONE[0], 0, ONE[1]]);
    halo(ctx, x, y, 3.6 * k, '#ffb765', 0.95 * found, { flat: 0.3, grain: 0.4 });
  }
  for (const one of crowd()) {
    const [x, y, k, deep] = see([one.x, 0, one.z]);
    if (deep < 7 || x < -90 || x > W + 90) continue;
    const near = clamp((deep - 7) / 3); // what comes too close to the lens stays away
    const high = one.high * k;
    if (near <= 0) continue;
    let off = Math.abs(Math.atan2(Math.sin(one.angle - beam), Math.cos(one.angle - beam)));
    if (one.far > reach * 1.05) off = 9;
    const lit = strong * clamp((BEAM - off) / 0.05) * mix(1, 0.75, clamp(one.far / 120));
    if (lit > 0.05 && deep < 70) { // their shadows lie away from the light
      const [sx, sy] = see([one.x + (one.high * 1.5 * (one.x - LIGHTHOUSE[0])) / one.far, 0, one.z + (one.high * 1.5 * (one.z - LIGHTHOUSE[1])) / one.far]);
      ctx.fillStyle = rgba('#14144a', 0.6 * lit);
      ctx.beginPath();
      trace(ctx, [[x - 0.14 * high, y], [x + 0.14 * high, y], [sx + 0.1 * high, sy], [sx - 0.1 * high, sy]]);
      ctx.fill();
    }
    const box = [x - 0.3 * high, y - 1.05 * high, 0.6 * high, 1.1 * high];
    ctx.save();
    ctx.globalAlpha *= near;
    ctx.drawImage(somebody(one.who, false), ...box);
    if (lit > 0.02) {
      ctx.globalAlpha *= lit;
      ctx.drawImage(somebody(one.who, true), ...box);
    }
    ctx.restore();
  }
  const [ox, oy, ok, od] = see([ONE[0], 0, ONE[1]]);
  if (od > 7) {
    const high = 1.72 * ok;
    const warm = (colour, gold) => mixHex(colour, gold, Math.round(found * 12) / 12);
    const dim = shaded(PATIENT, '#1b1c4c', 0.6);
    const look = { ...dim, coat: [warm(dim.coat[0], '#ffe3ae'), warm(dim.coat[1], '#fffdf2'), warm(dim.coat[2], '#d08a5c')], skin: dim.skin.map((colour, i) => warm(colour, ['#d99a68', '#ffe2b8', '#96543f'][i])), hair: warm(dim.hair, '#4a2a3a') };
    if (found > 0) halo(ctx, ox, oy - 0.55 * high, 1.5 * high, '#ffb14e', 0.75 * found, { grain: 0.35 });
    personF(ctx, ox, oy, high * (1 + 0.03 * found), { t, look, hair: 'bun', arms: 'down', nod: 0.5 * found, turn: -0.25 * found, l: 0.4 + 0.6 * found, r: 0.3 + 0.4 * found, shade: 0.55 });
  }
  // the light in the air, over the heads
  if (strong > 0) {
    const from = [lamp.x, lamp.y + 0.1 * lamp.h];
    const cone = [see(ray(beam - BEAM, reach, 0.2)), see(ray(beam + BEAM, reach, 0.2)), see(ray(beam + BEAM, reach, 4.6)), see(ray(beam - BEAM, reach, 4.6))].filter((point) => point[3] > 1);
    if (cone.length > 2) {
      const [ex, ey] = see(ray(beam, reach * 0.9, 1.6));
      const hull = [[from[0] - 10, from[1]], ...cone.toSorted((a, b) => Math.atan2(a[1] - from[1], a[0] - from[0]) - Math.atan2(b[1] - from[1], b[0] - from[0])).map(([x, y]) => [x, y])];
      form(ctx, hull, null, sh(from[0], from[1], ex, ey, '#ffe9bd', 0.42 * strong));
    }
  }
  if (awake < 1) form(ctx, (c) => c.rect(-60, -60, W + 120, H + 120), rgba(DARK, 1 - awake), sh(-60, 0, 700, 0, '#07072a', 0.8 * (1 - awake)));
  // the ampoule and its tape
  const size = lamp.h / BOTTLE.h;
  const close = (draw) => {
    ctx.save();
    ctx.translate(lamp.x, lamp.y);
    ctx.scale(size, size);
    ctx.translate(-BOTTLE.x, -BOTTLE.y);
    draw();
    ctx.restore();
  };
  const full = s2(lin(p.reach + 0.05, p.top + 0.1, t));
  const glow = mix(0.25, 1, full);
  halo(ctx, lamp.x, lamp.foot, 0.75 * lamp.h, '#e8805a', 0.7 * full, { flat: 0.2 });
  close(() => recipe(ctx, t, p, 'back'));
  const paper = lin(p.reach + 0.75, p.reach + 0.95, t); // the label is there when the tape has gone over it
  ampoule(ctx, lamp.x, lamp.y, lamp.h, t, { glow, shine: 0.75 * full, full: 0.04 + 0.96 * full, label: paper > 0, words: [paper, paper, paper] });
  close(() => recipe(ctx, t, p, 'front'));
  // FITS ONE PERSON
  const words = [['FITS', 0], ['ONE', 0.13], ['PERSON', 0.27]];
  let at = 1034;
  for (const [word, late] of words) {
    const u = rises(t, p.text + late, 0.32);
    if (u > 0) type(ctx, word, at, 205 + 26 * (1 - u), { size: 108, font: 'sans', weight: 800, sp: 2, color: P.cream, a: clamp(u * 1.3) });
    at += { FITS: 278, ONE: 268, PERSON: 0 }[word];
  }
}

/** The small bright point the light begins with, not used by the picture itself: where the one person stands on the screen */
export const theOne = (t, s) => {
  const [x, y, k] = camera(t, crowdPlan(s))([ONE[0], 0, ONE[1]]);
  return { x, y: y - 0.9 * k, r: 0.9 * k };
};
export const dots = circlePts;
