// The blood map, first half, 1:33 to 2:22, rows 2.01 to 2.15.
import { bk, c3i, clamp, form, H, halo, kf, limb, lin, mix, mixHex, P, personT, q4, s2, scaled, spoken, type, W, words } from '../../../../bausatz/index.mjs';
import { amberRiver, DRIFT, drop, FIELD, fieldNight, HALL_FLOOR, lampHall, letter, openLetter, RISERS, TOWER_TUBE, towerTube, tubeField, tubeNight } from '../lib/a_blood.mjs';
import { laid } from '../lib/a_night.mjs';
import { cardTable, court, dayMeadow, DOCTOR, emptyHook, envelope, giantBack, handleOf, labHill, missingLamp, nightStreet, officeRoom, pairPerson, slotBack, theGavel, vault } from '../lib/a_places.mjs';
import { armOf, chandelier, chandelierPlaces, doubleCandle, organ, ORGANS } from '../lib/chandelier.mjs';
import { joins } from '../lib/joins.mjs';
import { fade, flame, hoop, rim, you } from '../lib/signs.mjs';

/** The shot as another one sees it that begins with row `first`: for transitions, and for the card with a picture on each side */
const shotOf = (s, first, last = first) => ({ ...s, a: s.r(first), b: s.e(last), w: (phrase, nth) => s.T.G(phrase, nth, s.r(first) - 1.5) });

/** What is said from one phrase to another, written like a sentence, every word at its time */
const sentence = (s, first, last) => spoken(s.T, first, last, s.w(first) - 0.3).map((word, i) => ({ ...word, w: i ? word.w.toLowerCase() : word.w[0] + word.w.slice(1).toLowerCase() }));

// ── 2.01 ──
const SMALL = { x: 520, y: 884, h: 300 };
const splashAt = (s) => s.a + 0.92;
/** How full the tube is: it rises all the time, and once more when the drop falls in */
const filledAt = (t, s) => 0.88 * s2(lin(s.a - 0.7, splashAt(s) + 0.55, t)) + 0.12 * s2(lin(splashAt(s) - 0.02, splashAt(s) + 0.55, t));
/** The one drop: it hangs in the dark for a moment, then it falls into the tube */
const dropAt = (t, s) => [TOWER_TUBE.x, kf(t, [[s.a - 0.2, 70], [s.a + 0.3, 96, s2], [splashAt(s), mix(TOWER_TUBE.y - 40, TOWER_TUBE.level, filledAt(splashAt(s), s)) - 24, (v) => v * v]])];
const towerPush = (t, s) => 1 + 0.08 * lin(s.a - 0.5, s.b + 0.6, t);
/** The same drop on the page, and how far the camera has made it grow */
export const dropSize = towerPush;
export const dropOnPage = (t, s) => { const [x, y] = dropAt(t, s); return [x, 560 + (y - 560) * towerPush(t, s)]; };
/** A tube of your blood as high as a tower. It is the lamp. In it stand two shadows of the same person, young and old */
export function towerOfBlood(ctx, t, s, { fallIn = true, light = null, youIn = true } = {}) {
  const [hit, gap, tube] = [splashAt(s), s.w('that gap'), s.w('single tube')];
  const lit = light ?? 0.3 + 0.7 * s2(lin(hit - 0.05, hit + 0.6, t));
  const push = towerPush(t, s);
  scaled(ctx, TOWER_TUBE.x, 560, push, (c) => {
    c.translate(-TOWER_TUBE.x, -560);
    tubeNight(c, lit);
    if (youIn) {
      laid(c, SMALL.x, SMALL.y - 2, [-1.9, 0.2], (q) => you(q, 0, 0, SMALL.h, { ...watcher(t, gap), flat: '#04121f' }));
      you(c, SMALL.x, SMALL.y, SMALL.h, watcher(t, gap));
    }
    const seen = s2(lin(gap - 0.16, gap + 0.4, t));
    towerTube(c, t, {
      fill: light === null ? filledAt(t, s) : 1, lit, wave: 26 * Math.exp(-Math.max(0, t - hit) * 2.4) * lin(hit - 0.02, hit + 0.06, t),
      inside: seen > 0 ? (q) => {
        const down = 60 * (1 - seen);
        q.globalAlpha *= seen;
        for (const [dx, age, yaw, stoop, arms] of [[-72, 30, 1, 0, 'down'], [72, 70, -1, 0.7, { r: 'cane', l: 'back' }]]) you(q, TOWER_TUBE.x + dx, 796 + down, 420, { t, age, yaw, stoop, arms, flat: '#5d2012' });
      } : null,
    });
    if (fallIn && t < hit) drop(c, ...dropAt(t, s), 30, 1.15);
  });
}
const watcher = (t, gap) => ({ t, age: 60, yaw: 0.94, stoop: 0.16, nod: 0.5 + 0.2 * s2(lin(gap - 0.2, gap + 0.4, t)), arms: 'down', l: 0.05, r: 1, top: 0.5, shade: 0.8, dark: 0.25 });

// ── 2.02 ──
const SENDERS = [['heart', 330, 300], ['liver', 900, 360], ['brain', 1490, 310]]; // organs at the ground of the river
/** In the river of the tube drift thousands of folded letters. One opens, then you see who sends them */
function letterRiver(ctx, t, s, { more = 1 } = {}) {
  const [messages, organs] = [s.w('messages'), s.w('your organs')];
  const run = t - s.a;
  amberRiver(ctx, t);
  const tilt = 150 * s2(lin(organs - 0.35, organs + 0.55, t)); // the camera looks down to the organs
  for (const near of [false, true]) {
    if (near) {
      SENDERS.forEach(([id, x, w], i) => {
        const up = s2(lin(organs - 0.35 + 0.09 * i, organs + 0.35 + 0.09 * i, t));
        if (up <= 0) return;
        const beat = 1 + 0.05 * Math.max(0, Math.sin(t * 5 + i * 2)) ** 3;
        const y = 1270 - 415 * up + 6 * Math.sin(t * 1.3 + i);
        halo(ctx, x, y - 60, w * 0.95, '#ffcf6a', 0.55 * up, { grain: 0.4 });
        for (let k = 0; k < 7; k++) { // new letters fly out of it
          const u = ((t - organs) * 0.55 + k / 7 + i * 0.13) % 1;
          if (t < organs - 0.05 + k * 0.05) continue;
          const swing = Math.sin(k * 2.4 + i);
          letter(ctx, x + swing * (30 + 210 * u) + 60 * u, y - w * 0.2 - 470 * u ** 0.8, mix(16, 62, u) * Math.min(1, 6 * (1 - u)), k + u * 3, k + i);
        }
        organ(ctx, id, x, y, w * beat, { warm: 1 });
      });
    }
    for (const one of DRIFT) {
      if (one.depth > 0.42 !== near) continue;
      const speed = mix(46, 250, one.depth);
      const x = ((one.x - run * speed) % 2300 + 2300) % 2300 - 190;
      const y = one.y - tilt * (0.3 + one.depth) + 20 * Math.sin(t * 0.8 + one.turn);
      letter(ctx, x, y, one.size * more, one.turn + one.spin * run, one.kind, { dark: one.depth < 0.16, squash: 0.75 + 0.25 * Math.sin(t * 1.1 + one.turn) });
    }
  }
  const unfold = s2(lin(messages - 0.34, messages + 0.3, t));
  const come = s2(lin(s.a + 0.7, messages - 0.1, t));
  const leave = s2(lin(organs - 0.2, organs + 0.6, t));
  if (come > 0) openLetter(ctx, mix(2200, 1010, come) - 90 * leave + 8 * Math.sin(t), mix(300, 400, come) - 150 * leave + 9 * Math.sin(t * 1.4), mix(420, 700, come) * (1 - 0.35 * leave), unfold, lin(messages, messages + 0.8, t), mix(0.5, -0.07, come) + 0.03 * Math.sin(t * 1.2));
}

// ── 2.03 to 2.07 ──
const AGES = [55, 58, 43, 70, 39, 62, 49, 30, 66, 46, 35]; // what the machine reads in every organ
const LAMP = { x: 960, y: 430, r: 520 };
const lampLook = (t) => ({ t, ages: AGES, view: -0.16, hang: 0.5, sway: 0.016 * Math.sin(t * 1.2) });
/** Camera: near at the heart, the liver, the brain, then back into the hall */
function lampCamera(t, s) {
  const [heart, liver, brain, eleven] = [s.w('heart'), s.w('liver'), s.w('brain'), s.w('Eleven')];
  const spot = (id) => chandelierPlaces(LAMP.x, LAMP.y, LAMP.r, armOf(id), { view: -0.16 }).organ;
  const [h, l, b] = ['heart', 'liver', 'brain'].map(spot);
  const near = 1.95;
  const x = kf(t, [[heart - 0.6, 960], [heart, h[0] + 60, q4], [liver - 0.3, h[0] + 80], [liver, l[0], q4], [brain - 0.3, l[0] + 10], [brain, b[0] - 40, q4], [eleven - 0.62, b[0] - 60], [eleven + 0.04, 960, q4]]);
  const y = kf(t, [[heart - 0.6, 540], [heart, h[1] - 70, q4], [brain - 0.3, l[1] - 60], [brain, b[1] - 66, q4], [eleven - 0.62, b[1] - 66], [eleven + 0.04, 540, q4]]);
  const zoom = kf(t, [[s.w('how old each') + 0.2, 1], [heart - 0.6, 1.06], [heart, near, q4], [eleven - 0.62, near + 0.05], [eleven + 0.04, 1, q4], [eleven + 3.4, 1.05]]);
  return { x, y, zoom };
}
const litAt = (t, s) => (i) => {
  const own = { [armOf('heart')]: s.w('heart') - 0.02, [armOf('liver')]: s.w('liver') - 0.02, [armOf('brain')]: s.w('brain') - 0.02 }[i];
  return lin(0, 0.22, t - (own ?? s.w('Eleven') - 0.12 + 0.05 * Math.abs(i - 5)));
};
/** A field of blood tubes, the hoop rises over it, its light calls up the letters. They gather in eleven swarms, and the swarms are the arms of a chandelier */
function fieldToLamp(ctx, t, s, { rise = 1, moon = true } = {}) {
  const [algorithm, huge, how, old] = [s.w('learning'), s.w('huge number'), s.w('judges'), s.w('how old each')];
  const into = s2(lin(how - 0.1, old + 0.85, t)); // the field sinks, the hall is there
  const full = s2(lin(s.w('Eleven') - 0.15, s.w('Eleven') + 0.6, t));
  const cam = lampCamera(t, s);
  const lit = litAt(t, s);
  scaled(ctx, 960, 540, cam.zoom, (c) => {
    c.translate(-cam.x, -cam.y);
    if (into < 1) {
      fieldNight(c);
      const up = s2(lin(algorithm - 0.3, algorithm + 1.5, t));
      const [mx, my, mr] = [mix(1330, 960, into), mix(FIELD + 330, 300, up) - 20 * into, mix(230, 330, into)];
      if (moon) {
        halo(c, mx, my, 720, P.c3, 0.7 * up, { grain: 0.4 });
        hoop(c, mx, my, mr, { tilt: 1, t, thick: 0.02, lit: up * (1 - s2(lin(0.5, 1, into))) });
      }
      const sweep = mix(-500, 2500, s2(lin(huge - 0.35, huge + 1.5, t)));
      tubeField(c, t, { sweep, all: 0.3 + 0.15 * up + 0.5 * s2(lin(huge + 0.5, huge + 1.7, t)), down: 720 * c3i(into), rise });
    }
    if (into > 0) {
      c.save();
      c.globalAlpha *= s2(lin(0.25, 0.9, into));
      lampHall(c, full);
      c.restore();
    }
    if (full > 0) small(c, t, s, full);
    const built = s2(lin(old - 0.25, old + 0.95, t));
    if (built > 0) {
      c.save();
      c.globalAlpha *= lin(0, 0.15, built);
      chandelier(c, LAMP.x, LAMP.y, LAMP.r, { ...lampLook(t), built: (i) => clamp(built * 1.5 - Math.abs(i - 5) * 0.08), lit, bloodLit: 0.35 + 0.65 * full, blood: built, glow: full });
      c.restore();
    }
    swarms(c, t, s, huge, old);
    names(c, t, s);
  });
  title(ctx, t, s);
}
/** You below the chandelier, your shadow runs towards us */
function small(c, t, s, full) {
  const [x, y] = [1650, HALL_FLOOR + 26];
  laid(c, x, y - 2, [1.25, 0.5], (q) => you(q, 0, 0, 178, { t, age: 60, yaw: -1.3, stoop: 0.12, arms: 'down', flat: '#3a1a2c' }));
  you(c, x, y, 178, { t, age: 60, yaw: -1.3, stoop: 0.12, nod: 0.9, arms: 'down', l: full, r: 0.1, top: full, shade: 0.8, dark: 0.35 });
}
/** Letters rise from the field, gather in eleven swarms and go into the arms */
function swarms(c, t, s, huge, old) {
  const places = memoPlaces();
  for (const one of RISERS) {
    const start = huge + 0.05 + 0.55 * (one.x / W) + 0.35 * one.late;
    const go = lin(start, start + 1.25, t);
    const home = lin(old - 0.3 + 0.35 * one.late, old + 0.55 + 0.35 * one.late, t);
    if (go <= 0 || home >= 1) continue;
    const [ax, ay] = places[one.arm];
    const [sx, sy] = [mix(960, ax, 1.12) + one.ox * 62, ay - 30 + one.oy * 84]; // its place in the swarm
    const lift = s2(go);
    const x = mix(one.x, sx, lift) + 22 * Math.sin(t * 2 + one.turn) * (1 - home);
    const y = mix(one.y, sy, lift) - 90 * Math.sin(Math.PI * lift) + 14 * Math.sin(t * 1.7 + one.turn * 2) * (1 - home);
    const into = home ** 2;
    letter(c, mix(x, ax, into), mix(y, ay, into), mix(one.size * lin(0, 0.12, go), 34, lift) * (1 - 0.8 * into), one.turn + t * 0.8, one.kind);
  }
}
let kept = null;
const memoPlaces = () => (kept ??= ORGANS.map((_, i) => chandelierPlaces(LAMP.x, LAMP.y, LAMP.r, i, { view: -0.16 }).seat));
/** Name under each of the three organs while the camera is there */
function names(c, t, s) {
  const next = [s.w('liver') - 0.26, s.w('brain') - 0.26, s.w('Eleven') - 0.5];
  ['heart', 'liver', 'brain'].forEach((id, i) => {
    const on = lin(0, 0.16, t - s.w(id) + 0.06) * (1 - lin(next[i], next[i] + 0.16, t));
    if (on <= 0) return;
    const { organ: [x, y] } = chandelierPlaces(LAMP.x, LAMP.y, LAMP.r, armOf(id), lampLook(t));
    c.save();
    c.globalAlpha *= on;
    form(c, (q) => q.roundRect(x - 56, y + 58, 112, 34, 6), '#07182c', fade(x + 56, 0, x - 20, 0, '#1b5a72', 0.6));
    type(c, id.toUpperCase(), x + 2, y + 82.5, { size: 21, font: 'sans', weight: 700, sp: 4, color: P.g1, align: 'center' });
    c.restore();
  });
}
function title(ctx, t, s) {
  const gone = s.e('2.07') - 0.36;
  if (t < s.w('Eleven') - 0.2) return;
  ctx.save();
  ctx.globalAlpha *= 1 - lin(gone - 0.12, gone + 0.1, t);
  words(ctx, t, sentence(s, 'Eleven', 'readings'), 900, 832, { size: 124, font: 'serif', align: 'center', color: P.g0 });
  ctx.restore();
}

// ── 2.08 ──
const UNDER = { x: 960, y: 556, r: 452 };
const HISS = 1;
const hissAt = (t, s) => { const word = s.w('something'); return lin(word - 0.1, word + 0.25, t) * (0.94 + 0.06 * Math.sin(t * 7.3)); };
/** From right below: eleven flames in a ring under the vault. One begins to hiss, and every shadow in the hall sways */
function under(ctx, t, s, { lamp = true } = {}) {
  const hiss = hissAt(t, s);
  vault(ctx, 0.085 * hiss * Math.sin(t * 6.1) + 0.04 * hiss * Math.sin(t * 11.7), 1 - hiss * (0.36 + 0.04 * Math.sin(t * 7.3)));
  if (!lamp) return;
  underLamp(ctx, t, s, 1);
  spit(ctx, t, s, hiss);
}
/** The flame that hisses: it shoots outwards and throws sparks */
function spit(ctx, t, s, hiss) {
  if (hiss <= 0.02) return;
  const { wick: [x, y] } = chandelierPlaces(UNDER.x, UNDER.y, UNDER.r, HISS, { ...lampLook(t), view: -1.5, turn: 0.05 * (t - s.a) });
  const out = Math.atan2(y - UNDER.y, x - UNDER.x);
  halo(ctx, x, y, 330 * hiss, '#ffb54a', 0.95, { grain: 0.45 });
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(out + Math.PI / 2 + 0.12 * Math.sin(t * 15));
  flame(ctx, 0, 20, 178 * hiss * (0.88 + 0.12 * Math.sin(t * 27)), { t: t * 2.4, wick: false, glow: 1.5, lean: 16 * Math.sin(t * 21) });
  for (let i = 0; i < 9; i++) {
    const u = (t * 1.9 + i * 0.37) % 1;
    const a = ((i * 2.39996) % 1.9) - 0.95;
    const d = 60 + 230 * u;
    const [px, py] = [Math.sin(a) * d, -Math.cos(a) * d];
    form(ctx, limb([[px * 0.86, py * 0.86], [px, py]], [1, 3.2 * (1 - u)], 4), P.g1);
  }
  ctx.restore();
}
/** The chandelier while the camera goes under it, go 0..1 */
function underLamp(ctx, t, s, go) {
  const r = mix(LAMP.r, UNDER.r, go);
  chandelier(ctx, mix(LAMP.x, UNDER.x, go), mix(LAMP.y, UNDER.y, go), r, { ...lampLook(t), view: mix(-0.16, -1.5, go), hang: 0.5 * (1 - go), turn: 0.05 * go * (t - s.a), hiss: { i: HISS, amount: hissAt(t, s) }, glow: 1, bloodLit: 1, blood: mix(1, 0.82, go) });
}

// ── 2.09, 2.10 ──
const BACKS = [[196, 0.98], [580, 1.05], [960, 0.94], [1338, 1.03], [1716, 1]]; // x, size
const RACING = 4; // the one with the organ that has run ahead
const HOT = armOf('kidney');
const backsPush = (t, s) => 1 + 0.07 * lin(s.a - 0.5, s.b + 0.5, t);
/** Five giants from behind, dark as houses at night, a small chandelier in each back. In the fifth one candle burns at both ends */
function fiveBacks(ctx, t, s, { lamps = 1, rise = 1, spread = 1 } = {}) {
  const [one, far] = [s.w('one organ'), s.w('run far')];
  const hot = s2(lin(one - 0.12, one + 0.5, t));
  const race = s2(lin(far - 0.3, far + 0.8, t));
  const near = q4(lin(one - 0.45, one + 0.75, t)); // the camera goes to the fifth
  const push = backsPush(t, s) * mix(1, 1.95, near);
  scaled(ctx, 960, 540, push, (c) => {
    c.translate(-mix(960, 1462, near), -mix(540, 590, near));
    nightStreet(c);
    BACKS.forEach(([x, size], i) => {
      const y = 1560 + 900 * (1 - q4(clamp(rise * 1.3 - 0.075 * Math.abs(i - 2))));
      const racing = i === RACING;
      giantBack(c, i, x, y, 1330 * size, t, racing ? race : -hot * 0.7);
      if (lamps <= 0) return;
      const [lx, ly] = [mix(960, x, spread), 645 - 50 * (size - 1) * 6];
      c.save();
      c.globalAlpha *= lamps * (racing ? 1 : 1 - 0.6 * hot);
      chandelier(c, lx, ly, 112, { t: t + i, ages: (k) => AGES[(k * 3 + i * 2) % 11], small: true, hang: 0, glow: 0.7, hot: racing ? { i: HOT, amount: hot, long: 1 + 1.7 * race } : null });
      c.restore();
      if (racing && race > 0) {
        const { seat } = chandelierPlaces(lx, ly, 112, HOT);
        halo(c, seat[0], seat[1] - 34, 230, P.g2, 0.65 * race * (0.9 + 0.1 * Math.sin(t * 13)), { grain: 0.4 });
      }
    });
  });
  if (near < 1) words(ctx, t, sentence(s, 'Nearly', 'in five'), 960, 212 - 330 * near, { size: 164, font: 'serif', align: 'center', color: P.g0, a: rise >= 1 ? 1 : lin(0.7, 1, rise) });
  type(ctx, 'NATURE 2023', 470, 858, { size: 28, font: 'sans', weight: 600, sp: 5, color: P.cream, align: 'center', a: lin(one + 0.4, one + 0.7, t) });
}
/** The whole picture is a playing card. It turns over, on its back it is day */
function flipCard(ctx, t, s) {
  const flip = s.w('flip');
  const go = kf(t, [[flip - 0.16, 0], [flip + 0.78, 1, s2]]);
  const [before, next] = [shotOf(s, '2.09'), shotOf(s, '2.11')];
  if (go <= 0) return fiveBacks(ctx, t, before);
  if (go >= 1) return meadow(ctx, t, next);
  cardTable(ctx);
  const angle = Math.PI * go;
  const wide = Math.max(0.012, Math.abs(Math.cos(angle)));
  const size = 1 - 0.2 * Math.sin(angle);
  form(ctx, (c) => c.ellipse(960, 540 + 520 * size, 980 * wide * size + 60, 34, 0, 0, 7), 'rgba(2,10,20,.6)');
  ctx.save();
  ctx.translate(960, 540);
  ctx.transform(size * wide, (go < 0.5 ? 1 : -1) * 0.1 * Math.sin(angle) * wide, 0, size, 0, 0);
  ctx.beginPath();
  const round = 46 * Math.min(1, 8 * Math.sin(angle));
  ctx.roundRect(-960, -540, W, H, round);
  ctx.clip();
  ctx.translate(-960, -540);
  if (go < 0.5) fiveBacks(ctx, t, before);
  else meadow(ctx, t, next);
  const edge = 22 * Math.sin(angle);
  rim((c) => c.roundRect(0, 0, W, H, round), P.g1, edge, 0.95, { fall: 1 })(ctx);
  ctx.fillStyle = `rgba(4,16,31,${0.55 * Math.sin(angle) ** 2})`;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
}

// ── 2.11 ──
const PAIR = [[610, 0], [1310, 1]];
const STANDS = 560; // where their feet are
const LONG = 330; // length of a shadow in px
const meadowPush = (t, s) => 1 + 0.11 * lin(s.a - 0.5, s.b + 0.5, t);
/** Day. Two people of the same size before a low sun, behind each lies a shadow: how likely it was to die during the study. One has a young brain and young defences, and the shadow is less than half */
function meadow(ctx, t, s, { people = true, first = 1 } = {}) {
  const [brain, immune, less] = [s.w('brain'), s.w('immune'), s.w('less than half')];
  const shrink = mix(1, 0.44, s2(lin(less - 0.15, less + 0.75, t)));
  const push = meadowPush(t, s);
  scaled(ctx, 960, 500, push, (c) => {
    c.translate(-960, -500);
    dayMeadow(c, t);
    PAIR.forEach(([x, i]) => {
      const long = LONG * (i ? shrink : first);
      if (long > 8) laid(c, x, STANDS - 3, [i ? 0.12 : -0.12, long / 352], (q) => pairPerson(q, i, 0, 0, t, true));
    });
    if (people) halo(c, PAIR[1][0], STANDS - 210, 300, P.g0, 0.8 * s2(lin(brain - 0.05, immune + 0.3, t)), { grain: 0.35 }); // the light stands behind the one with the young organs
    if (people) PAIR.forEach(([x, i]) => pairPerson(c, i, x, STANDS, t));
    // brain and defences light up in the second
    const [on, on2] = [s2(lin(brain - 0.05, brain + 0.3, t)), s2(lin(immune - 0.05, immune + 0.3, t))];
    const [x] = PAIR[1];
    if (on > 0) {
      halo(c, x, STANDS - 336, 40, '#ff9a3a', 0.5 * on, { grain: 0.35 });
      organ(c, 'brain', x - 2, STANDS - 338, 44 * mix(0.6, 1, on), { warm: 1, own: on, fine: false });
    }
    if (on2 > 0) [[0, 222, 34], [-26, 180, 25], [28, 172, 27], [-8, 140, 24], [24, 118, 20], [-30, 122, 19]].forEach(([dx, up, w], k) => {
      const come = bk(lin(immune + 0.05 * k, immune + 0.3 + 0.05 * k, t));
      if (come <= 0) return;
      halo(c, x + dx, STANDS - up, w * 1.5, '#ff9a3a', 0.5 * on2, { grain: 0.35 });
      organ(c, 'immune', x + dx + 2 * Math.sin(t * 2 + k), STANDS - up, w * come, { warm: 1, own: 1, fine: false });
    });
    const shown = lin(s.a + 0.2, s.a + 0.6, t);
    type(c, 'RISK OF DYING', 960, 742, { size: 40, font: 'sans', weight: 700, sp: 5, color: '#16324a', align: 'center', a: shown });
    type(c, 'DURING THE STUDY', 960, 790, { size: 32, font: 'sans', weight: 600, sp: 4, color: '#16324a', align: 'center', a: shown });
    type(c, 'NATURE MEDICINE 2025', 960, 848, { size: 26, font: 'sans', weight: 600, sp: 4, color: '#2a4a5c', align: 'center', a: lin(less - 0.2, less + 0.2, t) });
  });
}

// ── 2.12, 2.13 ──
const BLOW = { x: 900, y: 455, gap: 130 }; // where the gavel stops, above the two flames
/** It hangs in the air, swings back, then comes down */
const hangAt = (t, stop) => kf(t, [[stop - 0.95, 345], [stop - 0.36, 235, s2]]) + 10 * Math.sin(t * 1.6);
const WICK = { x: 900, y: 700 };
/** A gavel as big as a house falls on the small candle with the two flames and stops a hand above it. Below the candle lies a letter that addresses itself */
function gavelStop(ctx, t, s, { gavel = true, letterIn = true, candleIn = true } = {}) {
  const [stop, address] = [s.w("isn't"), s.w('address')];
  const down = lin(stop - 0.36, stop, t) ** 2.4;
  const shock = Math.exp(-Math.max(0, t - stop) * 5) * lin(stop - 0.02, stop + 0.02, t);
  const away = s2(lin(address - 0.62, address + 0.25, t));
  court(ctx);
  halo(ctx, WICK.x, WICK.y - 40, 780 * (1 + 0.05 * Math.sin(t * 5.1) + 0.03 * Math.sin(t * 8.3)), '#b0581c', 0.7, { grain: 0.5 });
  halo(ctx, WICK.x, 806, 820, '#e0862c', 0.8, { flat: 0.2, grain: 0.5, op: 'source-over' });
  const env = envelopeAt(t, s);
  if (letterIn && env.come > 0) {
    ctx.save();
    ctx.translate(env.x, env.y);
    ctx.transform(1, 0, -0.18, 0.62, 0, 0);
    envelope(ctx, ENVELOPE, { write: lin(address - 0.1, address + 0.75, t) });
    ctx.restore();
  }
  if (candleIn) twoFlames(ctx, t, s, shock);
  if (gavel) {
    const y = mix(hangAt(t, stop), BLOW.y, down) + 10 * shock * Math.sin(t * 60) - 900 * away;
    if (y > -500) theGavel(ctx, BLOW.x, y, t, -0.045 * (1 - down));
  }
}
function twoFlames(ctx, t, s, shock = 0) {
  const flat = lin(s.w("isn't") - 0.12, s.w("isn't") + 0.02, t) * Math.exp(-Math.max(0, t - s.w("isn't")) * 2.6);
  doubleCandle(ctx, WICK.x, WICK.y + 6, 250, { t, rot: -0.24, lean: 34 * flat * Math.sin(t * 19) + 20 * shock, lit: 1 - 0.35 * flat, glow: 3 });
}
const ENVELOPE = 620; // its width
const envelopeAt = (t, s) => {
  const come = s2(lin(s.w('address') - 0.5, s.w('address') + 0.02, t));
  return { come, x: mix(1760, 912, come), y: mix(1260, 826, come) };
};

// ── 2.14 ──
const SLOT = { x: 1122, y: 560, w: 54, h: 214 }; // in the back, exactly at the kidneys
const POSTED = 0.37; // size of the envelope at the slot
/** How far the letter is in the slot, and where it is then */
const postedAt = (t, s) => s2(lin(s.w('where') - 0.2, s.w('look') + 0.06, t));
const letterAt = (t, into) => ({ x: mix(540, SLOT.x + 330, into), y: mix(600, SLOT.y, into), rot: Math.PI / 2 + 0.03 * Math.sin(t * 2) * (1 - into) });
/** The huge dark back. The letter goes into the slot and behind it the kidneys light up */
function backWithSlot(ctx, t, s, { post = null, dark = 0 } = {}) {
  const look = s.w('look');
  const on = s2(lin(look - 0.04, look + 0.35, t)) * (1 - dark);
  const into = post ?? postedAt(t, s);
  slotBack(ctx, t, on, SLOT);
  if (into < 1) {
    ctx.save();
    ctx.beginPath(); // what is in the slot is gone
    ctx.rect(-100, -100, SLOT.x + SLOT.w / 2 + 100 - 24, H + 200);
    ctx.clip();
    const { x, y, rot } = letterAt(t, into);
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.scale(POSTED, POSTED);
    envelope(ctx, ENVELOPE, { write: 1 });
    ctx.restore();
  }
}

// ── 2.15 ──
const roomPush = (t, s) => 1 + 0.08 * lin(s.a - 0.5, s.b + 0.6, t);
const NEAR = { x: 1405, y: 338, zoom: 2.7 }; // right in front of the window: it is wider than the picture
/** Camera: first it stands before the laboratory on the hill, on "not in" it draws back through the window into the room */
function officeCamera(t, s) {
  const back = q4(lin(s.w('not in') - 0.72, s.w('not in') + 0.5, t));
  const push = roomPush(t, s);
  const close = NEAR.zoom * (1 + 0.07 * lin(s.a - 0.5, s.w('not in') - 0.3, t));
  const zoom = Math.exp(mix(Math.log(close), Math.log(push), back));
  const share = (1 / zoom - 1 / push) / (1 / close - 1 / push); // so that every edge runs straight outwards
  return { zoom, back, x: mix(1240 + (960 - 1240) / push, NEAR.x, share), y: mix(420 + (540 - 420) / push, NEAR.y, share) };
}
/** Far away on the hill the laboratory, where the chandelier shines. Then the doctor's room in the evening: on the ceiling only an empty hook, both of you look up to where it is missing */
function practice(ctx, t, s) {
  const [labs, not, office] = [s.w('research labs'), s.w('not in'), s.w("doctor's office")];
  const cam = officeCamera(t, s);
  scaled(ctx, 960, 540, cam.zoom, (c) => {
    c.translate(-cam.x, -cam.y);
    labHill(c, t, 0.6 + 0.4 * s2(lin(labs - 0.3, labs + 0.4, t)), s2(lin(1.25, 1.9, cam.zoom)));
    if (cam.zoom > 2.66) return;
    officeRoom(c, 0, { evening: true });
    const swing = 0.16 * Math.sin((t - not) * 3.2) * Math.exp(-Math.max(0, t - not) * 0.6) * lin(not - 0.2, not, t);
    missingLamp(c, 602, 424, 178, 306, 0.85 * s2(lin(not + 0.22, not + 0.62, t)) * (0.86 + 0.14 * Math.sin(t * 5)));
    emptyHook(c, 602, 92, 214, swing);
    const up = s2(lin(office - 0.45, office + 0.1, t));
    const nod = mix(0.1, 1, up);
    you(c, 336, 902, 520, { t, age: 60, yaw: mix(0.9, 0.7, up), stoop: 0.14 - 0.1 * up, nod, look: 0.2 * (1 - up), arms: 'down', l: 0.1, r: 1, top: 0.7, shade: 0.75, dark: 0.15 });
    personT(c, 890, 902, 548, { t, u: 0.34, side: -1, look: DOCTOR, hair: 'bun', nod, l: 0.35, r: 0.9, shade: 0.6 });
  });
}

// ── transitions ──
/** The camera dives through the glass into the blood */
function diveIn(ctx, u, before, after, t, s) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const zoom = Math.exp(2.1 * c3i(lin(0, 0.86, u)) + 0.5 * lin(0, 0.86, u));
  const { x, w, level } = TOWER_TUBE;
  const aim = [x, 600];
  scaled(ctx, ...aim, zoom, (c) => { c.translate(-aim[0], -aim[1]); towerOfBlood(c, t, s); });
  const inside = s2(lin(0.34, 0.8, u));
  if (inside <= 0) return;
  ctx.save();
  const half = (w / 2 - 17) * zoom * towerPush(t, s);
  ctx.beginPath();
  ctx.rect(x - half, aim[1] + (level - aim[1]) * zoom, 2 * half, 40000);
  ctx.clip();
  ctx.globalAlpha *= inside;
  after(ctx);
  ctx.restore();
}
const ROWS = 9;
/** The lines of the open letter stand up and are stalks in a field of tubes, the river sinks into the ground */
function linesToStalks(ctx, u, before, after, t, s) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const next = shotOf(s, '2.03', '2.07');
  before(ctx);
  ctx.save();
  ctx.globalAlpha *= s2(lin(0.1, 0.58, u));
  fieldToLamp(ctx, t, next, { rise: q4(lin(0.22, 1, u)) });
  ctx.restore();
  const gone = 1 - s2(lin(0.72, 1, u));
  ctx.save();
  ctx.globalAlpha *= lin(0, 0.12, u) * gone;
  for (let row = 0; row < ROWS; row++) for (let part = 0; part < 3; part++) {
    const k = row * 3 + part;
    const go = q4(lin(0.02 + 0.012 * ((k * 7) % 9), 0.74 + 0.02 * ((k * 5) % 9), u));
    const [lx, ly] = [784 + part * 128, 118 + row * 40 + (row > 2) * 8 + (row > 5) * 8];
    const [sx, sy, tall] = [40 + k * 71, 990 - 40 * (k % 3), 230 + 34 * (k % 4)];
    const angle = -0.07 + (Math.PI / 2 + 0.07) * go;
    const half = mix(62, tall / 2, go);
    const [mx, my] = [mix(lx, sx, go), mix(ly, sy - tall / 2, go) - 120 * Math.sin(Math.PI * go)];
    const thick = mix(4, 13, go);
    form(ctx, limb([[mx - Math.cos(angle) * half, my - Math.sin(angle) * half], [mx + Math.cos(angle) * half, my + Math.sin(angle) * half]], [thick, thick], 4), mixHex('#8a3a14', '#f0a838', Math.round(go * 12) / 12));
  }
  ctx.restore();
}
/** The camera goes under the chandelier and looks straight up */
function goUnder(ctx, u, before, after, t, s) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const next = shotOf(s, '2.08');
  const go = q4(lin(0.02, 0.98, u));
  const { zoom } = lampCamera(t, s);
  ctx.save(); // the hall sinks out of the picture
  ctx.translate(0, 820 * go);
  scaled(ctx, 960, 540, zoom * (1 + 0.5 * go), (c) => { c.translate(-960, -540); lampHall(c, 1); small(c, t, s, 1); });
  ctx.restore();
  ctx.save();
  ctx.globalAlpha *= s2(lin(0.12, 0.62, u));
  under(ctx, t, next, { lamp: false });
  ctx.restore();
  scaled(ctx, 960, 540, mix(zoom, 1, go), (c) => { c.translate(-960, -540); underLamp(c, t, next, go); });
  title(ctx, t, s);
}
/** The ring of flames becomes five, each goes into a back */
function ringToFive(ctx, u, before, after, t, s) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const next = shotOf(s, '2.09');
  const night = s2(lin(0.08, 0.55, u));
  const hiss = hissAt(t, s);
  if (night < 1) under(ctx, t, s, { lamp: false });
  ctx.save();
  ctx.globalAlpha *= night;
  fiveBacks(ctx, t, next, { lamps: 0, rise: lin(0.1, 1, u) });
  ctx.restore();
  const go = q4(lin(0, 0.72, u));
  const spread = q4(lin(0.3, 1, u));
  const push = backsPush(t, next);
  const five = spread > 0 ? BACKS : [BACKS[2]];
  scaled(ctx, 960, 540, push, (c) => {
    c.translate(-960, -540);
    const fine = 1 - s2(lin(0.5, 0.72, u));
    five.forEach(([x, size], i) => {
      const k = spread > 0 ? i : 2;
      const at = [mix(960, x, spread), mix(540 + (UNDER.y - 540) / push, 645 - 300 * (size - 1), go), mix(UNDER.r / push, 112, go)];
      const look = { t: mix(t, t + k, go), hang: 0, sway: lampLook(t).sway * (1 - go), view: mix(-1.5, -0.16, go), turn: 0.05 * (t - s.a) * (1 - go) };
      const ages = (n) => mix(AGES[n], AGES[(n * 3 + k * 2) % 11], go);
      if (fine > 0 && k === 2) { c.save(); if (fine < 1) c.globalAlpha *= fine; chandelier(c, ...at, { ...look, ages, glow: 1, bloodLit: 1, hiss: { i: HISS, amount: hiss * (1 - go) } }); c.restore(); }
      if (fine < 1) { c.save(); c.globalAlpha *= 1 - fine; chandelier(c, ...at, { ...look, ages, small: true, glow: 0.7 }); c.restore(); }
    });
  });
  if (u < 0.3) spit(ctx, t, s, hiss * (1 - lin(0, 0.3, u)));
}
/** The long shadow gets up from the grass and is the handle of a gavel. The camera goes up with it: the meadow with its two people sinks away below, the dark hall comes down from above */
function shadowToHandle(ctx, u, before, after, t, s) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const next = shotOf(s, '2.12', '2.13');
  const up = q4(lin(0.08, 0.92, u));
  const seam = H * up;
  if (up < 1) {
    ctx.save();
    ctx.translate(0, seam);
    meadow(ctx, t, s, { first: 1 - s2(lin(0, 0.12, u)) });
    ctx.restore();
    ctx.fillStyle = `rgba(5,22,39,${0.86 * s2(lin(0.14, 0.55, u))})`; // night falls on it
    ctx.fillRect(-10, -10, W + 20, H + 20);
  }
  if (up > 0) {
    ctx.save();
    ctx.translate(0, seam - H);
    ctx.beginPath();
    ctx.rect(-10, -80, W + 20, H + 80);
    ctx.clip();
    gavelStop(ctx, t, next, { gavel: false });
    ctx.restore();
    const soft = 300 * Math.min(1, 6 * up, 6 * (1 - up)); // no edge between them
    if (soft > 1) {
      const g = ctx.createLinearGradient(0, seam - soft, 0, seam + soft);
      g.addColorStop(0, 'rgba(5,22,39,0)');
      g.addColorStop(0.5, 'rgba(5,22,39,1)');
      g.addColorStop(1, 'rgba(5,22,39,0)');
      ctx.fillStyle = g;
      ctx.fillRect(-10, seam - soft, W + 20, 2 * soft);
    }
  }
  const go = q4(lin(0, 0.86, u));
  const [bx, by] = [BLOW.x, hangAt(t, next.w("isn't"))];
  const from = [[606, 562], [572, 860]].map(([x, y]) => [960 + (x - 960) * meadowPush(t, s), 500 + (y - 500) * meadowPush(t, s)]);
  const to = [[bx + 440, by - 196], [bx + 1500, by - 330]];
  const line = from.map((point, i) => point.map((v, k) => mix(v, to[i][k], go) + (k ? -210 * Math.sin(Math.PI * go) * (i ? 1 : 0.4) : 0)));
  const tone = Math.round(s2(lin(0.3, 0.8, u)) * 12) / 12;
  const drum = q4(lin(0.3, 0.95, u));
  if (drum > 0) { ctx.save(); ctx.translate(0, -560 * (1 - drum)); theGavel(ctx, bx, by, t, -0.045, false); ctx.restore(); }
  ctx.save();
  ctx.globalAlpha *= lin(0, 0.12, u);
  handleOf(ctx, line, [mix(40, 44, go), mix(24, 38, go)], mixHex('#17465a', '#4a2628', tone), tone);
  ctx.restore();
  if (drum > 0.96) { ctx.save(); ctx.globalAlpha *= lin(0.96, 1, drum); after(ctx); ctx.restore(); }
}
/** The envelope turns upright in the air, and the dark behind it is a huge back with a slot */
function letterTurns(ctx, u, before, after, t, s) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const next = shotOf(s, '2.14');
  gavelStop(ctx, t, s, { letterIn: false, candleIn: false, gavel: false });
  ctx.save();
  ctx.globalAlpha *= s2(lin(0.14, 0.7, u));
  backWithSlot(ctx, t, next, { post: 1 });
  ctx.restore();
  const go = q4(lin(0, 0.94, u));
  const env = envelopeAt(t, s);
  ctx.save();
  const { x, y, rot } = letterAt(t, postedAt(t, next));
  ctx.translate(mix(env.x, x, go), mix(env.y, y, go) - 60 * Math.sin(Math.PI * go));
  ctx.rotate(rot * go);
  ctx.transform(mix(1, POSTED, go), 0, -0.18 * (1 - go), mix(0.62, POSTED, go), 0, 0);
  envelope(ctx, ENVELOPE, { write: 1 });
  ctx.restore();
  const candle = 1 - lin(0.04, 0.34, u);
  if (candle > 0) { ctx.save(); ctx.globalAlpha *= candle; twoFlames(ctx, t, s); ctx.restore(); }
}
/** The camera goes through the bright slot. The back grows past us at the edges, and what shines in there is the laboratory on the hill */
function slotToWindow(ctx, u, before, after, t, s) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const go = 0.45 * q4(lin(0, 0.86, u)) + 0.55 * s2(lin(0.04, 0.92, u)) ** 1.6;
  const box = [SLOT.x - SLOT.w / 2, SLOT.y - SLOT.h / 2, SLOT.w, SLOT.h].map((v, i) => mix(v, [-70, -60, W + 140, H + 120][i], go));
  const grown = box[3] / SLOT.h;
  scaled(ctx, box[0] + box[2] / 2, box[1] + box[3] / 2, grown, (c) => { c.translate(-SLOT.x, -SLOT.y); backWithSlot(c, t, s); });
  const wood = 20 * grown ** 0.8;
  ctx.save();
  ctx.globalAlpha *= lin(0, 0.08, u);
  form(ctx, (c) => c.roundRect(box[0] - wood, box[1] - wood, box[2] + 2 * wood, box[3] + 2 * wood, 16 * grown ** 0.7), '#8a5a2c', fade(box[0] + box[2] + wood, 0, box[0] + box[2] * 0.2, 0, '#3a1c24', 0.5));
  ctx.restore();
  ctx.save();
  ctx.beginPath();
  ctx.rect(...box);
  ctx.clip();
  after(ctx);
  const glare = 1 - s2(lin(0.12, 0.62, u));
  if (glare > 0) { ctx.globalAlpha *= glare; form(ctx, (c) => c.rect(...box), P.g1, fade(box[0] + box[2], 0, box[0] + box[2] * 0.3, 0, P.g2, 0.8)); }
  ctx.restore();
}

export default () => [
  { id: '2.01', draw: (ctx, t, s) => towerOfBlood(ctx, t, s), out: { k: 'fn', lead: 0.5, dur: 1.1, fn: diveIn } },
  { id: '2.02', draw: (ctx, t, s) => letterRiver(ctx, t, s), out: { k: 'fn', lead: 0.5, dur: 1.2, fn: linesToStalks } },
  { id: '2.03', draw: (ctx, t, s) => fieldToLamp(ctx, t, s), out: { k: 'fn', lead: 0.4, dur: 1.2, fn: goUnder } },
  { id: '2.08', draw: (ctx, t, s) => under(ctx, t, s), out: { k: 'fn', lead: 0.36, dur: 1.2, fn: ringToFive } },
  { id: '2.09', draw: (ctx, t, s) => fiveBacks(ctx, t, s) },
  { id: '2.10', draw: (ctx, t, s) => flipCard(ctx, t, s) },
  { id: '2.11', draw: (ctx, t, s) => meadow(ctx, t, s), out: { k: 'fn', lead: 0.5, dur: 1.2, fn: shadowToHandle } },
  { id: '2.12', draw: (ctx, t, s) => gavelStop(ctx, t, s), out: { k: 'fn', lead: 0.2, dur: 0.8, fn: letterTurns } },
  { id: '2.14', draw: (ctx, t, s) => backWithSlot(ctx, t, s), out: { k: 'fn', lead: 0.36, dur: 1.2, fn: slotToWindow } },
  { id: '2.15', draw: (ctx, t, s) => practice(ctx, t, s), out: joins['2.15'] },
];
