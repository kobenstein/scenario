// 2.03 · The letters leave the spot as a paper tape and wind round the ampoule. Then the ampoule stands like a lighthouse in a crowd that reaches to the horizon. Its light passes over everybody and stays with one.
import {
  art, canvas, clamp, dress, form, H, halo, lin, memo, mix, mixHex, personF, prng, rgba, s2, sh, trace, W, words, xo,
} from '../../../../bausatz/index.mjs';
import { ampoule } from './ampoule.mjs';
import { eye, outline } from './eye.mjs';
import { smooth, timesOf } from './passage.mjs';
import { PATIENT, skinPlan, SPOT } from './s2_skin.mjs';
import { along, flowing, lengthOf, meeting, partOf, tape, wound } from './s2_tape.mjs';

const TURN = 2 * Math.PI;
const DARK = '#0b0c36';
/** Between the doctor's room and this place the camera goes this many px to the right */
const APART = 2040;

/** When what happens in 2.03 */
export function crowdPlan(s) {
  const row = s.id === '2.03' ? s : timesOf(s, '2.03', '2.04');
  const out = skinPlan(s).leave;
  return {
    a: row.a, out, reach: row.w('writes') - 0.12, top: row.w('for') + 0.18, gone: row.w('vaccine') + 0.55,
    back: row.w('for') + 0.02, wide: row.w('would') + 0.2, sweep: row.w('would') + 0.02, found: row.w('Earth') - 0.12, text: row.w('else') + 0.02, end: row.b,
  };
}

// ── the tape ──
const BOTTLE = { x: 1090, y: 566, h: 800 }; // the ampoule when we stand close to it
const WIND = { r: 189, rise: 208, y: 880, wide: 104, squash: 0.17 };
const [ON, UNTIL] = [0.25, 2.25]; // the tape touches the glass in front, and two turns later it leaves it in front
const STEP = 66; // px from letter to letter
const LONG = 2100; // px of tape
const at = (turn) => [BOTTLE.x - WIND.r * Math.cos(turn * TURN), WIND.y - turn * WIND.rise + WIND.r * WIND.squash * Math.sin(turn * TURN)];
const TOUCH = at(ON);
const WAY = flowing([[SPOT[0] - APART + 4, SPOT[1]], [SPOT[0] - APART + 300, SPOT[1] - 96], [-300, 720], [180, 800], [620, TOUCH[1] + 68], [TOUCH[0] - 250, TOUCH[1] + 38], TOUCH], 110);
const FIRST = lengthOf(WAY);
const ROUND = (UNTIL - ON) * TURN * WIND.r;
const TOP = at(UNTIL);
const OFF = flowing([TOP, [TOP[0] + 190, TOP[1] - 30], [TOP[0] + 480, TOP[1] - 132], [TOP[0] + 880, TOP[1] - 350], [TOP[0] + 1400, TOP[1] - 560]], 60);
const LAST = lengthOf(OFF);
/** How far the head of the tape has come, px along its way. Its end follows LONG px behind */
function headAt(t, p) {
  const first = lin(p.out, p.reach, t);
  return FIRST * (0.55 * first + 0.45 * s2(first)) + (ROUND + LAST + LONG) * lin(p.reach, p.gone + 0.3, t);
}

/** 0..1: how much of the label lies on the glass. The head of the tape goes over that place in its second round and leaves the paper behind it, from the left to the right */
function laidAt(t, p) {
  const turn = ON + (headAt(t, p) - FIRST) / (TURN * WIND.r);
  if (turn <= 1) return 0;
  return turn >= 1.5 ? 1 : lin(-0.8, 0.8, -Math.cos(turn * TURN));
}

/** The tape in the measures of this picture while we stand close to the ampoule. part 'back' = behind the glass, 'front' = everything else */
function recipe(ctx, t, p, part = 'front') {
  const until = headAt(t, p);
  const from = Math.max(0, until - LONG);
  if (until <= 0 || from >= FIRST + ROUND + LAST) return;
  const look = { pitch: STEP, shift: until - 8 * STEP, count: 260 };
  const turn = (s) => clamp(ON + (s - FIRST) / (TURN * WIND.r), ON, UNTIL);
  const pieces = wound(BOTTLE.x, WIND.y, WIND.r, { ...WIND, from: turn(from), until: turn(until), start: FIRST - ON * TURN * WIND.r, part });
  if (part === 'front') { // what comes to the glass, what lies on it and what leaves it is one piece of paper: a letter that stands where two of them meet must not be cut
    const over = FIRST + ROUND; // from here on it has left the glass
    const end = Math.min(until, FIRST);
    const free = partOf(WAY, from, end);
    const comes = free.length > 1 ? meeting(along(free, (u) => WIND.wide * mix(0.6, 1, clamp((from + u * (end - from)) / 260)), { start: from, light: (u) => 0.3 * Math.sin((from + u * (end - from) - FIRST) / 230) }), FIRST) : [];
    const [low, high] = [Math.max(0, from - over), Math.min(LAST, until - over)];
    const away = high > low ? partOf(OFF, low, high) : [];
    const leaves = away.length > 1 ? meeting(along(away, WIND.wide, { start: over + low, light: (u) => -0.42 * Math.sin((low + u * (high - low)) / 210) }), over) : [];
    if (comes.length && pieces.length) pieces[0] = [...comes, ...pieces[0].slice(1)];
    else if (comes.length) pieces.push(comes);
    if (leaves.length && pieces.length) pieces[pieces.length - 1] = [...pieces.at(-1).slice(0, -1), ...leaves];
    else if (leaves.length) pieces.push(leaves);
  }
  for (const piece of pieces) if (piece.length > 1) tape(ctx, piece, look);
  if (part === 'front' && from <= 0) halo(ctx, ...WAY[0], 62, '#3d1540', 1, { op: 'source-over', grain: 0.2 }); // it comes out of the dark of the spot
}

// ── the crowd ──
const LIGHTHOUSE = [-9.2, 34]; // where the ampoule stands, metres
const TALL = 11.8;
const ONE = [3.9, 15.6]; // the one person
const HIGH = 5.7;
const LINE = 326;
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
const EMBER = '#ffab78'; // the glow of the ampoule on somebody in the dark
/** The same clothes in the dark, with that glow on one edge */
const glowing = (look) => ({ ...look, coat: [look.coat[0], EMBER, look.coat[2]], skin: [look.skin[0], '#ffc59a', look.skin[2]], legs: [look.legs[0], '#e08a66', look.legs[2]] });
/** One of them, frozen. how: 'dark' · 'lit' = in the beam of the ampoule, grey stays grey · 'left', 'right' = in the dark, and on this side they have its glow */
const somebody = (who, how) => art(`crowd ${who} ${how}`, 0.6 * SPRITE, 1.1 * SPRITE, (c) => {
  const lit = how === 'lit';
  const side = { left: -1, right: 1 }[how] ?? 0;
  const look = shaded(COATS[who], lit ? '#a5a2cf' : '#17184a', lit ? 0.36 : 0.66);
  const [l, r] = { dark: [0.4, 0.15], lit: [1, 0.2], left: [1, 0], right: [0, 1] }[how];
  personF(c, 0.3 * SPRITE, 1.05 * SPRITE, SPRITE, {
    look: side ? glowing(look) : look, hair: HAIR[who], arms: who % 3 === 1 ? 'pocket' : 'down', turn: -0.15 - (who % 3) * 0.2, l, r, shade: lit ? 0.5 : 0.8,
  });
  if (!side) return;
  const [rim, q] = canvas(0.6 * SPRITE, 1.1 * SPRITE); // and a fine line of light along that side: the whole figure without the same figure moved a little away from the light
  q.drawImage(somebody(who, 'dark'), 0, 0);
  q.globalCompositeOperation = 'source-in';
  q.fillStyle = '#ffd0a4';
  q.fillRect(0, 0, 0.6 * SPRITE, 1.1 * SPRITE);
  q.globalCompositeOperation = 'destination-out';
  q.drawImage(somebody(who, 'dark'), -3.6 * side, 2.4);
  c.globalAlpha = 0.62;
  c.drawImage(rim, 0, 0);
}, 1);
const ROWS = [14.2, 15.7, 17.6, 19.8, 22.4, 25.8, 29.9, 34.8, 41, 49, 60, 74, 93, 120, 160, 225];
const crowd = () => memo('the crowd of 2.03', () => {
  const random = prng(203);
  return ROWS.map((z, row) => {
    const half = 10 + 0.78 * z;
    const step = [1.02, 1, 1, 1, 1.05, 1.1, 1.15, 1.2, 1.35, 1.5, 1.75, 2, 2.4, 3, 3.9, 5.4][row];
    const list = [];
    for (let x = -half - step * random(); x < half; x += step * (0.82 + 0.36 * random())) {
      const one = { x, z: z + (random() - 0.5) * 0.075 * z, high: 1.6 + 0.26 * random(), who: Math.floor(random() * 6) };
      const [dx, dz] = [one.x - LIGHTHOUSE[0], one.z - LIGHTHOUSE[1]];
      if (Math.hypot(dx, dz) < 4.6) continue;
      if (Math.hypot(one.x - ONE[0], one.z - ONE[1]) < 1.25 || (Math.abs(one.x - ONE[0] * (one.z / ONE[1])) < 0.75 && one.z < ONE[1])) continue; // nobody stands before the one
      one.angle = Math.atan2(dz, dx);
      one.far = Math.hypot(dx, dz);
      list.push(one);
    }
    return list.sort((a, b) => b.z - a.z);
  }).toReversed().flat();
});

/** The camera: close to the ampoule, then up and back until we see the whole crowd, and at the end again straight towards the ampoule */
function camera(t, p) {
  const u = smooth(p.back, p.wide + 0.3, t);
  const drift = 0.35 * Math.sin(0.35 * (t - p.a));
  const close = (1500 * TALL) / BOTTLE.h; // metres in front of the ampoule at which it is BOTTLE.h high
  return eye({ at: [mix(LIGHTHOUSE[0] - (130 * close) / 1500, drift, u), mix(4, HIGH, u), mix(LIGHTHOUSE[1] - close, 0, u)], f: 1500, cy: mix(966 - (4 * 1500) / close, LINE, u) });
}
/** The ampoule on the screen */
function standing(see) {
  const [x, y, k] = see([LIGHTHOUSE[0], 0, LIGHTHOUSE[1]]);
  return { x, y: y - (TALL * k) / 2, h: TALL * k, foot: y, k };
}
/** Where the ampoule stands on the screen at time t: { x, y = its middle, h = its height, foot } */
export const ampouleInCrowd = (t, s) => standing(camera(t, crowdPlan(s)));

const GOAL = Math.atan2(ONE[1] - LIGHTHOUSE[1], ONE[0] - LIGHTHOUSE[0]);
/** The light: its direction and half its width. It begins at the back on the left, goes along the horizon and round on the right, stops at one person and draws together */
function beamAt(t, p) {
  const eased = 1 - (1 - lin(p.sweep, p.found, t)) ** 1.5;
  const after = Math.max(0, t - p.found);
  return { angle: mix(GOAL + 3.7, GOAL, eased) - 0.05 * Math.sin(7 * after) * Math.exp(-4 * after), half: mix(0.25, 0.052, smooth(p.found - 0.12, p.found + 0.42, t)) };
}

/** The ampoule and its tape. early 0..1 = it is still the only thing there and stands in a quiet light from above, full = how full it is, awake = how much of the crowd is there */
function lampAndTape(ctx, t, p, lamp, { early, full, awake }) {
  const size = lamp.h / BOTTLE.h;
  if (early > 0) {
    form(ctx, [[lamp.x - 90 * size, -60], [lamp.x + 90 * size, -60], [lamp.x + 560 * size, lamp.foot], [lamp.x - 560 * size, lamp.foot]], null, sh(0, -60, 0, lamp.foot, '#4a40a8', 0.6 * early));
    halo(ctx, lamp.x, lamp.foot, 640 * size, '#7a70e0', 0.95 * early, { flat: 0.2, grain: 0.5 });
    halo(ctx, lamp.x, lamp.foot, 330 * size, '#d6d2ff', 0.55 * early * (1 - full), { flat: 0.17, grain: 0.4 });
    form(ctx, (c) => c.ellipse(lamp.x + 26 * size, lamp.foot + 4 * size, 186 * size, 17 * size, 0, 0, TURN), rgba('#0b0c36', 0.55 * early));
  }
  const close = (draw) => {
    ctx.save();
    ctx.translate(lamp.x, lamp.y);
    ctx.scale(size, size);
    ctx.translate(-BOTTLE.x, -BOTTLE.y);
    draw();
    ctx.restore();
  };
  halo(ctx, lamp.x, lamp.foot, 0.8 * lamp.h, '#e8805a', 0.8 * full, { flat: 0.2 });
  halo(ctx, lamp.x, lamp.y, 1.05 * lamp.h, '#e8805a', 0.4 * full * awake);
  close(() => recipe(ctx, t, p, 'back'));
  const printed = (i) => lin(p.top - 0.42 + 0.1 * i, p.top - 0.2 + 0.1 * i, t);
  ampoule(ctx, lamp.x, lamp.y, lamp.h, t, { glow: full, shine: 0.75 * full, full: 0.04 + 0.96 * full, clear: 1 - smooth(0.15, 0.95, full), laid: laidAt(t, p), words: [printed(0), printed(1), printed(2)] });
  close(() => recipe(ctx, t, p, 'front'));
}

/** 2.03. dark 0..1 = the crowd and the sky go out (for the way into the next picture), lamp false = without the ampoule */
export function crowdPicture(ctx, t, s, { dark = 0, lamp: withLamp = true } = {}) {
  const p = crowdPlan(s);
  const see = camera(t, p);
  const line = see([0, see.at[1], 1e5])[1];
  const lamp = standing(see);
  const awake = smooth(p.back - 0.1, p.wide - 0.1, t) * (1 - dark); // out of the dark comes the crowd
  const beam = beamAt(t, p);
  const strong = s2(lin(p.sweep - 0.4, p.sweep + 0.1, t));
  const found = xo(lin(p.found - 0.02, p.found + 0.34, t));
  const full = s2(lin(p.reach + 0.05, p.top + 0.1, t));
  form(ctx, (c) => c.rect(-60, -60, W + 120, line + 62), '#141650', sh(0, line + 10, 0, line - 420, '#8f83d6', 0.95), sh(0, line + 6, 0, line - 120, '#f0c9c4', 0.6));
  form(ctx, (c) => c.rect(-60, line, W + 120, H + 60 - line), '#443e94', sh(0, line, 0, line + 160, '#a79adf', 0.7), sh(0, H + 60, 0, line + 300, '#0d0e3a', 0.97));
  // the light on the ground. A ray that comes towards us ends just in front of the lens
  const ray = (angle, far, height = 0) => {
    const ahead = -Math.sin(angle) * far > LIGHTHOUSE[1] - see.at[2] - 1.6 ? (LIGHTHOUSE[1] - see.at[2] - 1.6) / -Math.sin(angle) : far;
    return see([LIGHTHOUSE[0] + ahead * Math.cos(angle), height, LIGHTHOUSE[1] + ahead * Math.sin(angle)]);
  };
  const reach = mix(230, 32, Math.max(0, -Math.sin(beam.angle)) ** 0.5);
  const fan = (far, height) => Array.from({ length: 13 }, (_, i) => ray(beam.angle + mix(-beam.half, beam.half, i / 12), far, height));
  if (awake > 0 && strong > 0) {
    const [ex, ey] = ray(beam.angle, Math.min(0.94 * reach, mix(27, 230, smooth(-0.35, 0.25, Math.sin(beam.angle)))));
    form(ctx, [ray(beam.angle - beam.half, 1.8), ...fan(reach, 0), ray(beam.angle + beam.half, 1.8)], rgba('#8f86d4', 0.6 * strong), sh(lamp.x, lamp.foot, ex, ey, '#fff0cf', 0.95 * strong));
  }
  if (found > 0) { // round the one it becomes a pool of light
    const [x, y, k] = see([ONE[0], 0, ONE[1]]);
    halo(ctx, x, y, 3.4 * k, '#ffb765', 0.95 * found, { flat: 0.3, grain: 0.4 });
  }
  /** The shadow of somebody on the ground, away from the light. tall in metres, lit 0..1 = how much light is on them */
  const shadow = (px, pz, tall, lit) => {
    const [x, y, k] = see([px, 0, pz]);
    const far = Math.hypot(px - LIGHTHOUSE[0], pz - LIGHTHOUSE[1]);
    const [sx, sy] = see([px + (1.5 * tall * (px - LIGHTHOUSE[0])) / far, 0, pz + (1.5 * tall * (pz - LIGHTHOUSE[1])) / far]);
    ctx.fillStyle = rgba('#14144a', 0.6 * lit);
    ctx.beginPath();
    trace(ctx, [[x - 0.14 * tall * k, y], [x + 0.14 * tall * k, y], [sx + 0.1 * tall * k, sy], [sx - 0.1 * tall * k, sy]]);
    ctx.fill();
  };
  const hit = strong * clamp((beam.half - Math.abs(beam.angle - GOAL)) / 0.05 + 0.5); // how much of the light is on the one
  /** Whoever stands between the ampoule and us has its glow on one edge and throws a faint shadow towards us. far = metres from it, z = how deep in the picture */
  const glowAt = (far, z) => clamp(1.4 - far / 34) * (1 - smooth(LIGHTHOUSE[1] - 5, LIGHTHOUSE[1] + 3, z));
  if (awake > 0 && hit > 0.05) shadow(...ONE, 1.76, hit);
  if (awake > 0) for (const one of crowd()) {
    const [x, y, k, deep] = see([one.x, 0, one.z]);
    if (deep < 7 || x < -90 || x > W + 90) continue;
    const near = clamp((deep - 7) / 3); // what comes too close to the lens stays away
    const high = one.high * k;
    if (near <= 0) continue;
    const off = one.far > reach * 1.05 ? 9 : Math.abs(Math.atan2(Math.sin(one.angle - beam.angle), Math.cos(one.angle - beam.angle)));
    const lit = strong * clamp((beam.half - off) / 0.05 + 0.5) * mix(1, 0.75, clamp(one.far / 120));
    const edge = (1 - lit) * full * glowAt(one.far, one.z);
    if (Math.max(lit, 0.4 * edge) > 0.05 && deep < 70) shadow(one.x, one.z, one.high, Math.max(lit, 0.4 * edge));
    const box = [x - 0.3 * high, y - 1.05 * high, 0.6 * high, 1.1 * high];
    ctx.save();
    ctx.globalAlpha *= near;
    ctx.drawImage(somebody(one.who, 'dark'), ...box);
    if (edge > 0.02) {
      ctx.save();
      ctx.globalAlpha *= edge;
      ctx.drawImage(somebody(one.who, x > lamp.x ? 'left' : 'right'), ...box);
      ctx.restore();
    }
    if (lit > 0.02) {
      ctx.globalAlpha *= lit;
      ctx.drawImage(somebody(one.who, 'lit'), ...box);
    }
    ctx.restore();
  }
  const [ox, oy, ok, od] = see([ONE[0], 0, ONE[1]]);
  if (od > 7 && awake > 0) {
    const high = 1.76 * ok;
    const [night, day] = [shaded(PATIENT, '#17184a', 0.84), shaded(PATIENT, '#8b89c2', 0.66)]; // in the dark and in the light like everybody else, until the light stays
    const tone = (dim, pale, gold) => mixHex(mixHex(dim, pale, Math.round(hit * 8) / 8), gold, Math.round(found * 12) / 12);
    const edge = Math.round(16 * full * (1 - hit) * (1 - found) * glowAt(Math.hypot(ONE[0] - LIGHTHOUSE[0], ONE[1] - LIGHTHOUSE[1]), ONE[1])) / 16; // the same glow as on all the others
    const [dusk, ember] = [night, glowing(night)];
    const look = {
      ...night,
      coat: night.coat.slice(0, 3).map((colour, i) => tone(mixHex(dusk.coat[i], ember.coat[i], edge), day.coat[i], ['#ffe3ae', '#fffdf2', '#d08a5c'][i])),
      skin: night.skin.map((colour, i) => tone(mixHex(dusk.skin[i], ember.skin[i], edge), day.skin[i], ['#d99a68', '#ffe2b8', '#96543f'][i])),
      legs: night.legs.map((colour, i) => mixHex(colour, ember.legs[i], edge)),
      hair: tone(night.hair, day.hair, '#4a2a3a'),
    };
    if (found > 0) halo(ctx, ox, oy - 0.55 * high, 1.5 * high, '#ffb14e', 0.75 * found, { grain: 0.35 });
    personF(ctx, ox, oy, high * (1 + 0.03 * found), { t, look, hair: 'bun', arms: 'down', nod: 0.5 * found, turn: -0.35 * found, l: 0.4 + 0.6 * Math.max(found, edge), r: (0.3 + 0.2 * found) * (1 - edge), shade: 0.55 });
  }
  // the light in the air, over the heads: five layers, so that its edges are soft
  if (awake > 0 && strong > 0) {
    const [ex, ey] = ray(beam.angle, Math.min(0.92 * reach, mix(25, 230, smooth(-0.35, 0.25, Math.sin(beam.angle)))), 2.6);
    const tall = mix(4.4, 8, smooth(-0.3, 0.3, Math.sin(beam.angle)));
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    for (let i = 0; i < 5; i++) {
      const grow = mix(0.3, 1, i / 4);
      const half = beam.half * mix(0.7, 1.06, i / 4);
      const edge = (height) => Array.from({ length: 9 }, (_, j) => ray(beam.angle + mix(-half, half, j / 8), reach, height));
      const hull = outline([[lamp.x, lamp.y + 0.26 * grow * lamp.h, 1, 9], [lamp.x, lamp.y - 0.3 * grow * lamp.h, 1, 9], ...edge(0.2 + 0.8 * (1 - grow)), ...edge(tall * grow)]);
      form(ctx, hull, null, sh(lamp.x, lamp.y + 0.05 * lamp.h, ex, ey, '#e39a58', 0.2 * strong, 1.4));
    }
    ctx.restore();
  }
  if (awake < 1) form(ctx, (c) => c.rect(-60, -60, W + 120, H + 120), rgba(DARK, 1 - awake), sh(-60, 900, 1180, 400, '#3a3596', 0.75 * (1 - awake) * (1 - dark)));
  if (withLamp) lampAndTape(ctx, t, p, lamp, { early: (1 - awake) * (1 - dark), full, awake });
  if (dark < 0.5) { // the words go out with the crowd
    ctx.save();
    ctx.globalAlpha *= 1 - 2 * dark;
    words(ctx, t, [{ w: 'FITS', t: p.text }, { w: 'ONE', t: p.text + 0.15 }, { w: 'PERSON', t: p.text + 0.3 }], 1318, 204, { size: 96, font: 'sans', weight: 800, sp: 1, gap: 0.3, lead: 0, dur: 0.34, align: 'center' });
    ctx.restore();
  }
}

/** 2.02 → 2.03: the letters run out of the spot as a paper tape, and the camera goes with it to the right, past the dark curtain */
export const lettersRunOut = {
  k: 'fn',
  lead: 0.8,
  dur: 1.5,
  fn(ctx, u, before, after) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const gone = APART * smooth(0.06, 1, u);
    for (const [draw, x] of [[before, -gone], [after, APART - gone]]) {
      if (x < -W - 60 || (x > W + 60 && draw === before)) continue;
      ctx.save();
      ctx.translate(x, 0);
      draw(ctx);
      ctx.restore();
    }
    return undefined;
  },
};
