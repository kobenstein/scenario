// 3.14 to 3.20: Rodney Brooks and what he has built, in the light of a low sun. The remote control that has not gone away, his bet with the eggs, and the toy that is sold without batteries.
import { art, at, clamp, even, form, H, halo, kf, lin, mix, openInto, orb, osc, P, personF, personS, prng, q4, ring, s2, scaled, sh, STRIDE, trace, type, W, flatLook } from '../../../../bausatz/index.mjs';
import { handShade, through } from './hook-parts.mjs';
import { flight } from './s6-fly.mjs';
import { armTo, dateEgg, nameTag, puffs } from './s6.mjs';
import { looking, lookOn, pool as shadowPool, source } from './s4.mjs';
import { backdrop, level, pool, STEEL, veil } from './s3.mjs';
import { calm } from './s1.mjs';
import { creeping } from './s2.mjs';
import { bodyCan, warmDisc } from './s3-party.mjs';
import { battery, blend, capsule, CAST, elbow, handS, handT, matter, oval, palmOf, part, plank, put, remote, robotF, SHELL, towards, YOURS } from './signs.mjs';

const EVENING = [[0, '#171346'], [0.3, '#47307f'], [0.55, '#a05b8e'], [0.8, '#f0a878'], [1, '#ffe3ae']];
const SUNNY = matter('#d79a5c', '#ffe8b6', '#5a3368', '#fff8dc');
const HULL = { cream: matter('#c9b0a6', '#fff0cc', '#5a4480', '#ffffff'), teal: matter('#4c8a94', '#ffdfae', '#28315f', '#fff4d8'), plum: matter('#8a5a94', '#ffc9a0', '#352358', '#ffeccb'), blue: matter('#5c6cb4', '#ffd6ae', '#262c66', '#fff0d2') };
const RUBBER = matter('#2b2250', '#c98a70', '#140f34', '#ffcf9a');

// ── what he has built, 100 units = as long as it is, feet on the ground at x, y, looks to the right ──
const made = (draw) => (ctx, x, y, w, options = {}) => {
  let spots = null;
  scaled(ctx, x, y, w / 100, (c) => { spots = draw(c, { t: 0, ph: 0, ...options, at: options.lamp ? [(options.lamp[0] - x) / (w / 100) * (options.flip ? -1 : 1), (options.lamp[1] - y) / (w / 100)] : [600, -260] }); }, options.angle ?? 0, options.flip ?? false);
  return Object.fromEntries(Object.entries(spots ?? {}).map(([name, [px, py]]) => [name, [x + (options.flip ? -1 : 1) * px * (w / 100), y + py * (w / 100)]]));
};
const lens = (c, x, y, r, on = 1) => {
  form(c, oval([x, y], r * 1.35), '#150f38');
  form(c, oval([x, y], r), '#ffe6a6', orb(x - r * 0.2, y - r * 0.2, r, '#ffffff', 0.8 * on));
};
/** A walking insect with six legs. ph = its walk, kick 0..1 = one hind leg shivers with pleasure */
export const insect = made((c, { at: lamp, ph, kick = 0, t, bob = 0 }) => {
  const y0 = -34 + bob;
  const leg = (hx, far, i) => {
    const phase = (((ph + ((i + (far ? 1 : 0)) % 2) * 0.5) % 1) + 1) % 1;
    const [reach, lift] = phase < 0.55 ? [mix(11, -11, phase / 0.55), 0] : [mix(-11, 11, s2((phase - 0.55) / 0.45)), 11 * Math.sin((Math.PI * (phase - 0.55)) / 0.45)];
    const shiver = i === 0 && !far ? kick * (8 + 5 * Math.sin(t * 34)) : 0;
    const foot = [hx + (i - 1) * 9 + reach + (far ? 5 : 0), -lift - shiver];
    const hip = [hx, y0 + 3];
    const knee = [mix(hip[0], foot[0], 0.62) + (i - 1) * 6, y0 - 21 - lift * 0.4];
    const light = far ? { ...RUBBER } : HULL.teal;
    part(c, capsule(hip, knee, 3.4, 3), light, lamp, { edge: 0.16 });
    part(c, capsule(knee, foot, 2.8, 1.6), far ? RUBBER : STEEL, lamp, { edge: 0.2 });
    part(c, oval(knee, 3.8), RUBBER, lamp, { edge: 0.2 });
  };
  [-28, 0, 27].forEach((hx, i) => leg(hx, true, i));
  part(c, capsule([-40, y0], [30, y0 - 2], 12, 10), HULL.cream, lamp, { edge: 0.08 });
  for (const x of [-26, -10, 6]) part(c, plank(x, y0 - 13, 12, 7, 2), HULL.teal, lamp, { edge: 0.14 });
  for (const side of [0, 7]) part(c, capsule([46 + side * 0.4, y0 - 12], [62 + side + 3 * Math.sin(t * 5 + side), y0 - 34 + 2 * Math.sin(t * 4)], 1, 0.7), RUBBER, lamp);
  part(c, oval([46, y0 - 4], 13, 11), HULL.teal, lamp, { edge: 0.08 });
  lens(c, 52, y0 - 4, 4.4);
  [-28, 0, 27].forEach((hx, i) => leg(hx, false, i));
  return { back: [-4, y0 - 14] };
});
/** A small vehicle on tracks with its head on a long neck */
export const crawler = made((c, { at: lamp, ph, t, up = 1 }) => {
  part(c, plank(-46, -36, 92, 14, 5), HULL.plum, lamp, { edge: 0.08 });
  part(c, plank(-52, -30, 104, 30, 15), RUBBER, lamp, { edge: 0.07 });
  for (let i = 0; i < 4; i++) {
    const x = -36 + i * 24;
    part(c, oval([x, -15], 10), HULL.blue, lamp, { edge: 0.12 });
    form(c, capsule([x, -15], towards([x, -15], ph * 9 + i, 7), 1.6), '#150f38');
  }
  const neck = [mix(24, 6, up), mix(-52, -86, up)];
  part(c, capsule([-26, -36], neck, 5, 4), STEEL, lamp, { edge: 0.12 });
  part(c, capsule(neck, [neck[0] + 26, neck[1] - 6 + 2 * Math.sin(t * 3)], 4, 4), STEEL, lamp, { edge: 0.12 });
  part(c, plank(neck[0] + 18, neck[1] - 18, 32, 21, 5), HULL.plum, lamp, { edge: 0.1 });
  lens(c, neck[0] + 42, neck[1] - 8, 5);
  return {};
});
/** The round vacuum cleaner, seen from a little above. turn = it spins on the spot */
export const vacuum = made((c, { at: lamp, turn = 0 }) => {
  const [flat, y] = [0.26, -15];
  part(c, [...oval([0, y + 11], 50, 50 * flat, 0, 60)], RUBBER, lamp, { edge: 0.04 });
  part(c, [[-50, y], ...oval([0, y + 9], 50, 50 * flat, 0, 60).slice(0, 31).reverse(), [50, y]], HULL.blue, lamp, { edge: 0.03 });
  part(c, oval([0, y], 50, 50 * flat, 0, 70), HULL.cream, lamp, { edge: 0.05 });
  const on = (angle, r) => [r * Math.cos(angle + turn), y + r * flat * Math.sin(angle + turn)];
  form(c, Array.from({ length: 21 }, (_, i) => on(-1 + i * 0.1, 50)).concat(Array.from({ length: 21 }, (_, i) => on(1 - i * 0.1, 42))), HULL.blue.ground);
  part(c, oval([0, y], 24, 24 * flat), HULL.blue, lamp, { edge: 0.08 });
  form(c, oval(on(0, 12), 5, 5 * flat + 0.6), '#ffe6a6');
  part(c, oval(on(0, 35), 6, 3.6), RUBBER, lamp, { edge: 0.2 });
  return {};
});
/** An arm on wheels with two fingers. to = where the fingers are, grip 0..1 = shut, holds(ctx) = what is in them, at their tip */
export const gripper = made((c, { at: lamp, ph, to = [40, -150], grip = 0.4, holds = null, way = 0.2 }) => {
  for (const x of [-28, 28]) { part(c, oval([x, -13], 13), RUBBER, lamp, { edge: 0.12 }); form(c, capsule([x, -13], towards([x, -13], ph * 9, 8), 1.6), '#ffcf9a'); }
  part(c, [[-46, -18], [46, -18], [38, -52], [-38, -52]], HULL.teal, lamp, { edge: 0.06 });
  const root = [0, -56];
  const wrist = towards(to, way + Math.PI, 26);
  const bow = elbow(root, wrist, 74, 70, -1);
  part(c, capsule(root, bow, 9, 7.5), HULL.cream, lamp, { edge: 0.12 });
  part(c, capsule(bow, wrist, 7.5, 5.5), HULL.cream, lamp, { edge: 0.12 });
  for (const [spot, r] of [[root, 14], [bow, 11], [wrist, 8]]) part(c, oval(spot, r), HULL.teal, lamp, { edge: 0.14 });
  lens(c, root[0], root[1], 5);
  const finger = (side) => put([[2, side * 4], [11, side * mix(15, 9, grip)], [25, side * mix(14, 9, grip)], [30, side * mix(9, 6, grip)], [24, side * mix(9, 6.5, grip)], [13, side * mix(10, 5, grip)], [6, side * 1]], wrist, way);
  part(c, finger(-1), RUBBER, lamp, { edge: 0.14 });
  holds?.(c, to, way);
  part(c, finger(1), RUBBER, lamp, { edge: 0.14 });
  return { tip: to };
});
/** A cart with a mast. screen(ctx) draws on the panel at the top, 16:9 in units: SCREEN */
export const SCREEN = [-54, -196, 74];
export const cart = made((c, { at: lamp, ph, screen = null, tall = 1 }) => {
  for (const x of [-40, 38]) { part(c, oval([x, -9], 9), RUBBER, lamp, { edge: 0.14 }); form(c, capsule([x, -9], towards([x, -9], ph * 12, 6), 1.3), '#ffcf9a'); }
  part(c, plank(-34, -150 * tall, 13, 150 * tall - 12, 2), STEEL, lamp, { edge: 0.12 });
  for (const y of [-62, -104]) part(c, plank(-26, y, 70, 5, 2), HULL.blue, lamp, { edge: 0.2 });
  part(c, plank(40, -106, 4, 86, 1), STEEL, lamp, { edge: 0.2 });
  part(c, plank(-2, -84, 34, 22, 2), matter('#b07a4e', '#ffd9a0', '#4d3358', '#fff0c8'), lamp, { edge: 0.08 });
  part(c, plank(6, -42, 30, 20, 2), matter('#b07a4e', '#ffd9a0', '#4d3358', '#fff0c8'), lamp, { edge: 0.08 });
  part(c, plank(-52, -24, 104, 15, 5), HULL.blue, lamp, { edge: 0.08 });
  lens(c, 45, -16.5, 3);
  const [x, y, w] = SCREEN;
  part(c, plank(x - 4, y - 4, w + 8, (w * 9) / 16 + 8, 5), HULL.blue, lamp, { edge: 0.05 });
  form(c, plank(x, y, w, (w * 9) / 16, 2), '#1a1446');
  screen?.(c);
  return {};
});

// ── 3.14, 3.15: the goose march ──
const GROUND = 852;
const SPEED = 236;
const SUN = [1120, 520, 300];
const BY = [['insect', 290, 218], ['crawler', 545, 176], ['vacuum', 790, 176], ['gripper', 1030, 180], ['cart', 1310, 214]]; // how far behind him, how large
const lead = (t, s) => 1130 + SPEED * (t - s.r('3.14')) + 260;
const STOPS = 1.5;
const camera = (t, s) => {
  const [from, till] = [s.r('3.14') - 1, s.r('3.15') - 0.1];
  const v = SPEED; // it goes along with him, he walks in front of the sun
  if (t < till) return v * (t - from);
  const u = Math.min(1, (t - till) / STOPS);
  return v * (till - from) + (v * STOPS * (1 - (1 - u) ** 2)) / 2;
};
const BOARD = 1430; // where the board with the hole stands when the camera has stopped
const END = (s) => camera(1e6, s);
export function evening(ctx, moved, { sun = SUN, t = 0, disc = true } = {}) {
  backdrop(ctx, `evening ${sun[0]} ${sun[1]}`, (x, y) => 0.06 + 0.3 * clamp(y / 700) + 0.62 * pool(sun[0], sun[1], 760, 0.8)(x, y), EVENING);
  if (disc) {
    halo(ctx, sun[0], sun[1], sun[2] * 1.9, '#ffd08a', 0.5);
    part(ctx, oval([sun[0], sun[1]], sun[2], sun[2], 0, 90), matter('#ffcf82', '#fff4cf', '#f08e62', '#ffffff'), [sun[0], -400], { edge: 0, wrap: 0.6, dark: 0.5 });
  }
  const hills = (share, y, tall, colour, seed) => {
    const line = [];
    for (let x = -60; x <= W + 60; x += 40) line.push([x, y - tall * (0.5 + 0.32 * Math.sin((x + moved * share) / 230 + seed) + 0.18 * Math.sin((x + moved * share) / 91 + seed * 3))]);
    form(ctx, [...line, [W + 60, H], [-60, H]], colour, sh(sun[0], y - tall, sun[0], y + 90, '#f0a878', 0.35));
  };
  hills(0.1, 690, 130, '#7a4a88', 1);
  hills(0.22, 740, 90, '#5a3a7c', 4);
  void t;
}
function ground(ctx, moved, sun = SUN) {
  form(ctx, plank(-60, 742, W + 120, 400), '#6a4078', orb(sun[0], 760, 1000, '#f3a878', 0.85, 0.3), sh(0, 1080, 0, 880, '#1f1748', 0.85));
  const random = prng(314);
  for (let i = 0; i < 60; i++) { // stones and blades by the road
    const y = 760 + 300 * random() ** 1.6;
    const near = 0.6 + (y - 760) / 260;
    const x = ((((random() * 2600 - moved * near) % 2600) + 2600) % 2600) - 300;
    form(ctx, plank(x, y, 30 * near * (0.4 + random()), 3.4 * near, 2), i % 3 ? '#4a2f68' : '#e09a78');
  }
}
const longShadow = (ctx, x, y, w, long, a = 0.55) => form(ctx, [[x - w / 2, y - 4], [x + w / 2, y - 4], [x + w / 2 - long * 0.75, y + 0.18 * long], [x - w / 2 - long, y + 0.18 * long]], null, sh(x, y, x - long, y + 0.2 * long, '#24194f', a));
const ROBOTS = { insect, crawler, vacuum, gripper, cart };
const fits = (s) => [s.w('nothing') + 0.02, s.w('like') + 0.1, s.w('people') + 0.02]; // three times it tries
function brooksWalks(ctx, t, x) {
  longShadow(ctx, x, GROUND, 120, 560);
  personS(ctx, x, GROUND, 560, { ...CAST.brooks, t, ph: (t * SPEED) / (STRIDE * 560), amp: 1, l: 0.3, r: 1, front: 1, shade: 0.45 });
}
export function march(ctx, t, s, { walker: there = true } = {}) {
  const moved = camera(t, s);
  evening(ctx, moved, { t });
  const shown = s2(lin(s.r('3.14') + 0.12, s.r('3.14') + 0.5, t)) * (1 - s2(lin(s.w('company') - 0.2, s.w('company') + 0.15, t)));
  nameTag(ctx, 112, 150, 'Rodney Brooks', ['CO-FOUNDER, iROBOT', 'CO-FOUNDER & CTO, ROBUST.AI · 2026'], shown, { size: 92, color: '#fff0d2', bar: P.g1 });
  ground(ctx, moved);
  const lamp = [SUN[0], SUN[1]];
  const board = BOARD + END(s) - moved;
  if (board < W + 400) { // a board with the outline of a person cut out
    longShadow(ctx, board, GROUND - 22, 440, 420, 0.4);
    const bump = fits(s).reduce((sum, when) => sum + ring(t - when, 7, 9), 0);
    scaled(ctx, board, GROUND - 22, 1, (c) => {
      for (const x of [-170, 146]) part(c, plank(x, -30, 24, 44), RUBBER, [lamp[0] - board, -300]);
      part(c, plank(-226, -640, 452, 622, 6), matter('#a4657c', '#ffd3a2', '#4a2d66', '#fff0cf'), [lamp[0] - board, lamp[1] - GROUND], { edge: 0.02, wrap: 0.3 });
      for (const x of [-226, 212]) part(c, plank(x, -640, 14, 622), SUNNY, [lamp[0] - board, lamp[1] - GROUND], { edge: 0.2 });
      personF(c, 0, -26, 585, { look: flatLook('#ffd79a'), hair: 'short', t: 0 });
      personF(c, 7, -26, 585, { look: flatLook('#ffe9bd'), hair: 'short', t: 0 });
    }, 0.012 * bump);
  }
  const walker = lead(t, s) - moved;
  // the ones he has built, the far ones first
  for (const [name, behind, w] of [...BY].reverse()) {
    const late = Math.max(0, t - s.r('3.15') - 1);
    let [x, y, size, turn, angle] = [walker - behind + (name === 'cart' ? 0 : (300 * late * late) / (late + 0.5)), GROUND, w, 0, 0];
    if (name === 'vacuum') { // it drives out of the row, towards us
      const out = s2(lin(s.w('Roomba') - 0.55, s.w('Roomba') + 0.1, t));
      const own = lead(s.w('Roomba') - 0.55, s) - behind - moved;
      if (out > 0) [x, y, size, turn] = [mix(own, 500, out), GROUND + 26 * out, mix(w, 460, out), 2 * Math.PI * s2(lin(s.w('Roomba') - 0.4, s.w('Roomba') + 0.7, t))];
      if (out > 0) continue; // drawn at the very front
    }
    if (name === 'cart' && t > s.r('3.15')) { // it stops in front of the board and tries to get through
      const start = s.w('robots', 1) - 0.5;
      const come = s2(lin(start - 0.9, start + 0.2, t));
      const tries = fits(s).reduce((most, when) => Math.max(most, s2(lin(when - 0.26, when, t)) * (1 - s2(lin(when, when + 0.22, t)))), 0);
      const hit = fits(s).reduce((sum, when) => sum + ring(t - when, 5, 8), 0);
      [x, y, size, angle] = [mix(x, BOARD + 8, come), GROUND + 6 - 26 * tries, mix(w, 300, come) * (1 - 0.07 * tries), 0.03 * hit];
    }
    if (x < -300 || x > W + 300) continue;
    longShadow(ctx, x, y, size * 0.9, size * 1.3);
    const step = (t * SPEED) / (size * 0.44);
    ROBOTS[name](ctx, x, y - (name === 'insect' ? 0 : 3 * Math.abs(Math.sin(t * 6 + behind))), size, { t, ph: name === 'insect' ? step : x / size, turn, lamp, angle: angle + (name === 'cart' ? 0 : 0.025 * Math.sin(t * 6 + behind)), to: [30 + 6 * Math.sin(t * 2.2), -140 + 8 * Math.sin(t * 3.1)], grip: 0.5 + 0.5 * Math.sin(t * 4), up: 0.8 + 0.2 * Math.sin(t * 2) });
  }
  if (there && walker < W + 260) brooksWalks(ctx, t, walker);
  const out = s2(lin(s.w('Roomba') - 0.55, s.w('Roomba') + 0.1, t));
  if (out > 0) {
    const own = lead(s.w('Roomba') - 0.55, s) - 790 - camera(s.w('Roomba') - 0.55, s);
    const [x, y, size] = [mix(own, 480, out), GROUND + 34 * out - 40 * Math.sin(Math.PI * out), mix(176, 470, out)];
    longShadow(ctx, x, y - 10, size * 0.86, size * 0.8);
    vacuum(ctx, x, y, size, { lamp, turn: 2 * Math.PI * s2(lin(s.w('Roomba') - 0.45, s.w('Roomba') + 0.9, t)) + 0.3 * Math.sin(t * 1.4) });
  }
  type(ctx, 'ROOMBA', 480, 370 + 14 * (1 - at(t, s.w('Roomba') - 0.1, 0.3)), { size: 150, align: 'center', color: '#fff0d2', a: at(t, s.w('Roomba') - 0.1, 0.3, s2) });
  type(ctx, 'ROBUST.AI', BOARD, 160 + 14 * (1 - at(t, s.w('one') - 0.1, 0.3)), { size: 116, align: 'center', color: '#fff0d2', a: at(t, s.w('one') - 0.1, 0.3, s2) });
}
/** 3.13 to 3.14: the warm light in his head is the sun of the next picture */
export const discToSun = (next) => ({
  k: 'fn', lead: 0.35, dur: 1.2,
  fn(ctx, u, before, after, t, s) {
    const begun = next.a - 0.35; // his head stands still as soon as we fly into it, so it is painted only once
    const [x, y, r] = warmDisc(begun, s);
    // The dark rim of the disc is the frame through which we fly: it grows with the opening, until it has passed us on all sides
    const wider = s2(lin(0.35, 0.65, u)); // as in flight(): the edge of the new picture goes from 0.75 of the disc to beyond the corners
    const rim = (c, [cx, cy, cr]) => {
      const edge = 0.75 * cr * ((1.05 * Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy))) / (0.75 * cr)) ** wider;
      if (edge < 0.98 * cr || wider >= 1) return; // up to here his own rim is still round it
      const wide = 0.15 * edge;
      c.save();
      c.lineWidth = wide;
      c.strokeStyle = '#1b1f50';
      c.beginPath();
      c.arc(cx, cy, edge + 0.42 * wide, 0, 2 * Math.PI);
      c.stroke();
      c.lineWidth = 0.12 * wide;
      c.strokeStyle = '#5b5e9c';
      c.beginPath();
      c.arc(cx, cy, edge + 0.86 * wide, 0, 2 * Math.PI);
      c.stroke();
      c.restore();
    };
    void before;
    const rises = s2(lin(0.14, 0.34, u));
    const land = level((d) => {
      d.save();
      d.beginPath();
      d.rect(-400, mix(840, 540, rises), W + 800, H);
      d.clip();
      march(d, t, next.s, { walker: false });
      d.restore();
      brooksWalks(d, t, lead(t, next.s) - camera(t, next.s) - 620 * (1 - rises));
    });
    const glowing = (c) => { // the disc in his head turns into the sun. In it the land comes up, and Brooks walks in front of it
      c.drawImage(art('his head, lent', W, H, (d) => bodyCan(d, begun, s)), 0, 0);
      const on = s2(lin(0.04, 0.2, u));
      if (on <= 0 || wider > 0.25) return; // by then the new picture covers the disc
      c.save();
      c.globalAlpha *= on;
      part(c, oval([x, y], r, r, 0, 90), matter('#ffcf82', '#fff4cf', '#f08e62', '#ffffff'), [x, -400], { edge: 0, wrap: 0.6, dark: 0.5 });
      c.restore();
      if (rises <= 0) return;
      c.save();
      c.beginPath();
      trace(c, oval([x, y], r, r, 0, 90));
      c.clip();
      looking(c, lookOn(SUN, [x, y, r]), land);
      c.restore();
    };
    flight(ctx, u, glowing, level(after), { a: [x, y, r], b: SUN, m: [1000, 500, 420], carrier: rim });
  },
});

// ── 3.16: the remote control ──
const TABLE = [[0, '#1a1340'], [0.35, '#46306f'], [0.7, '#9a6488'], [1, '#f3c19a']];
const GREY = palmOf('#a8705a', '#ffd3a8', '#523050', matter('#3a4a8a', '#c3cdf2', '#171d50', '#eef2ff'));
const REMOTE = [960, 520, 1180];
const cells = (s) => [s.w('kind') + 0.05, s.w('remote') + 0.12];
export function batteriesIn(ctx, t, s) {
  const [x, y, w] = REMOTE;
  const lamp = [420, -500];
  const unitPx = w / 100;
  backdrop(ctx, 'remote table', (px, py) => 0.1 + 0.72 * pool(560, 260, 900, 0.8)(px, py), TABLE);
  for (const py of [250, 640, 1010]) form(ctx, plank(-60, py + osc(0, 1), W + 120, 4), '#2a1c55');
  const shut = kf(t, [[s.w('control') + 0.02, 0], [s.w('control') + 0.4, 1, q4]]);
  const turned = lin(s.w('gone') - 0.52, s.w('gone') - 0.06, t);
  const flat = Math.cos(Math.PI * s2(turned));
  const lifted = Math.sin(Math.PI * s2(turned));
  const lit = s2(lin(s.w('away') - 0.12, s.w('away') - 0.02, t));
  const steer = s2(lin(s.w('away') + 0.1, s.w('away') + 0.4, t));
  const inside = cells(s).filter((when) => t >= when).length;
  const press = cells(s).reduce((sum, when) => sum + ring(t - when, 6, 12), 0) + ring(t - s.w('control') - 0.36, 6, 12);
  shadowPool(ctx, x + 20 + 60 * lifted, y + 60 + 120 * lifted, w * 0.5, 210 * Math.max(0.2, Math.abs(flat)), 0.5);
  ctx.save();
  ctx.translate(x, y - 90 * lifted + 5 * press);
  ctx.scale(1 + 0.05 * lifted, Math.max(0.05, Math.abs(flat)));
  remote(ctx, 0, 0, w, { back: flat > 0, batteries: inside, cover: shut, lit, lamp: [lamp[0] - x, lamp[1] - y], levers: [[0.7 * steer * Math.sin(t * 5), -0.8 * steer], [0.6 * steer * Math.cos(t * 4), 0.5 * steer * Math.sin(t * 6)]] });
  ctx.restore();
  // the hand with a battery, twice, then it shuts the lid
  cells(s).forEach((when, i) => {
    const come = s2(lin(when - 0.42, when, t));
    const go = s2(lin(when + 0.05, when + 0.36, t));
    if (come <= 0 || go >= 1) return;
    const slot = [x, y + (-5.6 + i * 9.4) * unitPx];
    const side = i ? -1 : 1; // the first with the right hand, the second with the left one: the right one is already fetching the lid
    const [hx, hy] = [mix(slot[0] + side * 760, slot[0], come) + side * 700 * go, mix(slot[1] + 520, slot[1], come) + 420 * go];
    if (go <= 0) {
      veil(ctx, put(plank(-240, -40, 480, 90, 10), [hx + 16, hy + 26 * (1 - come) + 6]), '#140f34', 0.4 * (1 - come));
      battery(ctx, hx, hy, 40 * unitPx, { flip: i === 1, angle: side * 0.5 * (1 - come), lamp });
    }
    const angle = i ? -0.54 : -2.6;
    handShade(ctx, hx + side * 205 + 26, hy + 135, 1.75, { pose: 'pinch', angle, mirror: !i, arm: 900, armR: [33, 60], alpha: 0.4 });
    handT(ctx, hx + side * 205, hy + 105, 1.75, { who: GREY, pose: 'pinch', angle, mirror: !i, lamp, arm: 900, armR: [33, 60] });
  });
  const push = s2(lin(s.w('control') - 0.2, s.w('control') + 0.02, t));
  const leave = s2(lin(s.w('control') + 0.44, s.w('control') + 0.8, t));
  if (push > 0 && leave < 1) {
    const hx = x + (30 + 56 * (1 - shut)) * unitPx + 500 * (1 - push) + 700 * leave;
    if (shut <= 0.01) { // the hand brings the lid with it, from the first touch on remote() draws it
      const HULL_OF_REMOTE = matter('#101440', '#2b2f66', '#101440', '#ffe0a8');
      scaled(ctx, x + 560 * (1 - push), y, unitPx, (c) => {
        part(c, plank(30, -11.5, 52, 21, 2.4), HULL_OF_REMOTE, [(lamp[0] - x) / unitPx, (lamp[1] - y) / unitPx], { edge: 0.04 });
        for (let i = 0; i < 4; i++) form(c, plank(70 + i * 2.6, -5, 1.2, 8, 0.6), '#8d97dc');
      });
    }
    handShade(ctx, hx + 30, y + 40, 1.75, { pose: 'flat', angle: Math.PI - 0.12, arm: 900, armR: [33, 60], alpha: 0.4 });
    handT(ctx, hx, y + 12 + 200 * leave, 1.75, { who: GREY, pose: 'flat', angle: Math.PI - 0.12, mirror: true, lamp, arm: 900, armR: [33, 60] });
  }
}
const LIT = [REMOTE[0], REMOTE[1] - 10.4 * (REMOTE[2] / 100)];
const mastToRemote = () => ({
  k: 'fn', lead: 0.35, dur: 1.05,
  fn(ctx, u, before, after) {
    flight(ctx, u, before, after, { a: [BOARD - 40, GROUND - 520, 126], b: [REMOTE[0], REMOTE[1], 590], m: [1060, 520, 560], edge: (r) => plank(-r, -0.42 * r, 2 * r, 0.84 * r, 0.18 * r) });
  },
});

// ── 3.18: completely positive ──
const LOW_SUN = [1500, 470, 250];
const HIS = [905, 908, 830];
const CART18 = [330, 880, 350];
const panel = [CART18[0] + (SCREEN[0] * CART18[2]) / 100, CART18[1] + (SCREEN[1] * CART18[2]) / 100, (SCREEN[2] * CART18[2]) / 100];
const EGGY = [1560, 330, 78]; // the egg in the fingers of the arm: middle and half height
const near18 = (t, s) => s2(lin(s.a + 0.2, s.b - 0.4, t));
const eggAt = (t, s) => [EGGY[0] + 8 * Math.sin(t * 1.7), EGGY[1] + 10 * Math.sin(t * 2.1) - 16 * near18(t, s), EGGY[2]];
export function fondOf(ctx, t, s, { egg = true } = {}) {
  const lamp = [LOW_SUN[0], LOW_SUN[1]];
  const closer = near18(t, s);
  evening(ctx, 5200, { sun: LOW_SUN, t });
  ground(ctx, 5200, LOW_SUN);
  const nudge = (i) => 6 * Math.sin(t * 5 + i * 2);
  longShadow(ctx, CART18[0], CART18[1], 330, 260);
  cart(ctx, ...CART18, { lamp, t, angle: 0.012 * Math.sin(t * 4), screen: (c) => {
    const [x, y, w] = SCREEN;
    const look = 5 * Math.sin(t * 1.3);
    form(c, plank(x, y, w, (w * 9) / 16, 2), '#2b2160', orb(x + w / 2, y + 20, 46, '#ffb878', 0.6));
    for (const side of [-1, 1]) lens(c, x + w / 2 + side * 14 + look, y + 21, 6);
  } });
  crawler(ctx, 600 + 40 * closer + nudge(1), 860, 250, { lamp, t, ph: t * 0.1, up: 0.5 + 0.5 * Math.sin(t * 1.9), angle: 0.03 * Math.sin(t * 6) });
  longShadow(ctx, 1690, 872, 260, 260);
  const [ex, ey] = eggAt(t, s);
  gripper(ctx, 1690 - 20 * closer, 880, 270, { lamp, t, flip: true, ph: 0, way: -0.25, grip: 0.35, to: [(1690 - 20 * closer - ex) / 2.7, (ey - 880) / 2.7] });
  if (egg) dateEgg(ctx, ex, ey, (EGGY[2] / 50) * 76, { written: 0, lamp: [ex - 400, ey - 700] });
  longShadow(ctx, HIS[0], HIS[1], 300, 500);
  const scratch = [1262 + 24 * Math.sin(t * 9), 762 + 5 * Math.cos(t * 9)];
  personS(ctx, ...HIS, { ...CAST.brooks, t, sit: 1, dip: 46, bow: 0.3, nod: -0.5, arms: 'none', l: 0.25, r: 1, front: 1, shade: 0.5 });
  vacuum(ctx, 420 + 60 * closer, 1000 + nudge(3) * 0.4, 330, { lamp, turn: 0.5 * Math.sin(t * 2.2) });
  longShadow(ctx, 1290, 930, 260, 220);
  insect(ctx, 1290, 935, 330, { lamp, t, ph: 0.12, kick: s2(lin(s.w('completely') - 0.3, s.w('completely'), t)), bob: 2.5 * Math.sin(t * 9), angle: 0.03 * Math.sin(t * 4.5), flip: true });
  armTo(ctx, HIS, CAST.brooks, scratch, { from: [36, -500], bend: 1, pose: 'rest', turn: 0.35, thick: 1.1, long: [180, 175], lamp });
}
/** Out of the clip: it was running on the panel of the cart */
const outOfThePanel = {
  k: 'fn', lead: 0.12, dur: 0.85,
  fn(ctx, u, clip, after) {
    after(ctx);
    const share = q4(u);
    const [x, y, w] = panel;
    const size = mix(1, w / W, share);
    ctx.save();
    ctx.globalAlpha *= 1 - lin(0.78, 1, u);
    ctx.beginPath();
    ctx.roundRect(x * share, y * share, W * size, H * size, 10 * share);
    ctx.clip();
    ctx.translate(x * share, y * share);
    ctx.scale(size, size);
    clip(ctx);
    ctx.restore();
  },
};

// ── 3.19: the bet ──
const PULP = matter('#8a83c4', '#ffe9c8', '#38316f', '#fff6e0');
const SHELLY = matter('#e6d2c0', '#fffaf0', '#8b78b4', '#ffffff');
const CELL = [272, 340];
const cell = (i) => [960 + ((i % 6) - 2.5) * CELL[0], 540 + (i < 6 ? -0.5 : 0.5) * CELL[1] - 26];
const LAST = [...cell(11), 108];
const passed = (s, i) => mix(s.w('bet') - 0.35, s.w('after') - 0.1, i / 10); // when year i is over
const cartonBase = () => art('carton of years', W + 200, H + 200, (c) => {
  c.translate(100, 100);
  const lamp = [300, -500];
  veil(c, plank(90, 150, 1770, 760, 60), '#0d0a2e', 0.5);
  part(c, plank(70, 120, 1780, 760, 56), PULP, lamp, { edge: 0.01, wrap: 0.35 });
  for (let i = 0; i < 12; i++) {
    const [x, y] = cell(i);
    part(c, oval([x, y], 132, 148, 0, 60), { ...PULP, ground: PULP.dark, lit: PULP.ground }, [x + (x - lamp[0]), y + 900], { edge: 0.05, wrap: 0.4 });
    form(c, oval([x, y + 6], 112, 126), '#231c58');
  }
  for (let i = 0; i < 5; i++) part(c, oval([960 + (i - 2) * CELL[0], 514], 40, 44), PULP, lamp, { edge: 0.08 });
}, 1);
function years(ctx, t, s, { last = true } = {}) {
  backdrop(ctx, 'carton table', (x, y) => 0.08 + 0.7 * pool(500, 200, 1000, 0.8)(x, y), TABLE);
  ctx.drawImage(cartonBase(), -100, -100);
  for (let i = 0; i < 11; i++) {
    const [x, y] = cell(i);
    const over = lin(passed(s, i), passed(s, i) + 0.14, t);
    const hop = ring(t - passed(s, i), 5, 9);
    const at0 = [300 - x, -500 - y];
    scaled(ctx, x, y - 8 * hop, 1, (c) => {
      veil(c, oval([14, 18], 88, 100), '#140f34', 0.45);
      part(c, oval([0, 0], 88, 100, 0, 70), SHELLY, at0, { edge: 0.04 });
      if (over > 0) { // it is broken open and empty
        const hole = Array.from({ length: 15 }, (_, k) => {
          const r = s2(over) * (71 + 13 * Math.sin(k * 2.7 + i * 1.9) + 7 * Math.sin(k * 5.3 + i));
          const a = ((k + 0.3 * Math.sin(k * 3 + i)) / 15) * 2 * Math.PI;
          return [r * 0.92 * Math.cos(a), r * 1.04 * Math.sin(a)];
        });
        form(c, hole, '#33285f', sh(-60, -60, 60, 70, '#a58fc4', 0.7));
        for (let k = 0; k < 4; k++) {
          const away = s2(over);
          part(c, put([[-13, -9], [10, -12], [14, 8], [-6, 13]], [(k - 1.5) * 34 + i, 60 + 24 * away - 90 * Math.sin(Math.PI * clamp(over)) * (k % 2 ? 1 : 0.6)], k * 1.3 + i), SHELLY, at0, { edge: 0.1 });
        }
      }
      type(c, String(2026 + i), 0, 22, { size: 66, align: 'center', color: over > 0.5 ? '#cbbce6' : '#3a2c6a' });
    });
  }
  const show = s2(lin(s.w('after') - 0.2, s.w('after') + 0.2, t));
  if (last) lastEgg(ctx, LAST, show, t);
}
const lastEgg = (ctx, [x, y, r], on, t, angle = 0) => {
  if (on > 0) halo(ctx, x, y, r * 2.3, P.g2, 0.6 * on * (0.95 + 0.05 * Math.sin(t * 4)));
  dateEgg(ctx, x, y, (r / 50) * 76 * 1.0, { lamp: [x - 400, y - 700], angle });
};
const BOARDTOP = 806;
const CUP = [960, 668, 82];
const BOWL = { left: 500, right: 1420, w: 500 };
const PORCELAIN = { cold: matter('#6b79bd', '#dfe4ff', '#262d6a', '#ffffff'), warm: matter('#e2a04e', '#fff0b8', '#7a4038', '#fffbe2') };
function bowl(ctx, x, light, lamp, word, inside) {
  const [w, h, top] = [BOWL.w, 205, BOARDTOP - 214];
  shadowPool(ctx, x + 50, BOARDTOP + 2, w * 0.42, 20, 0.5);
  part(ctx, oval([x, top], w / 2, 34, 0, 70), { ...light, ground: light.dark }, lamp, { edge: 0.02 });
  inside?.(top);
  const belly = [[x - w / 2, top], ...Array.from({ length: 25 }, (_, i) => { const a = (i / 24) * Math.PI; return [x - (w / 2) * Math.cos(a), top + 34 * Math.sin(a)]; }), [x + w / 2, top], ...even([[x + w / 2, top, 1], [x + w * 0.44, top + h * 0.5], [x + w * 0.24, top + h * 0.94], [x + w * 0.17, top + h + 8, 1], [x - w * 0.17, top + h + 8, 1], [x - w * 0.24, top + h * 0.94], [x - w * 0.44, top + h * 0.5], [x - w / 2, top, 1]], 80, 0.5).filter(([, py]) => py > top + 2)];
  part(ctx, belly, light, lamp, { edge: 0.03, wrap: 0.36 });
  type(ctx, word, x, top + 148, { size: 104, align: 'center', color: light === PORCELAIN.warm ? '#4a2448' : '#fff0d2' });
}
const halfShell = (c, side, at0) => part(c, [[0, -48], ...Array.from({ length: 9 }, (_, k) => [side * (k % 2 ? 7 : 0), -48 + k * 11.4]), ...Array.from({ length: 13 }, (_, k) => { const a = (k / 12) * Math.PI; return [side * 38 * Math.sin(a), 43 * Math.cos(a)]; })], SHELLY, at0, { edge: 0.06 });
function twoHands(ctx, t, s, { egg = true } = {}) {
  const lamp = [960, -500];
  backdrop(ctx, 'bowls', (x, y) => 0.08 + 0.55 * pool(1240, 260, 820, 0.8)(x, y) + 0.12 * pool(420, 300, 500)(x, y), TABLE);
  form(ctx, plank(-60, BOARDTOP - 18, W + 120, 400), '#7a4a70', orb(1300, BOARDTOP, 900, '#f3b58a', 0.8, 0.25), sh(0, 1080, 0, 900, '#1f1748', 0.8));
  form(ctx, plank(-60, BOARDTOP - 18, W + 120, 5), '#ffd7a8');
  const crush = lin(s.w('pathetic') - 0.02, s.w('pathetic') + 0.16, t);
  const crack = lin(s.w('yours') - 0.02, s.w('yours') + 0.2, t);
  const fall = (since, from, to) => Math.min(to, from + 900 * since * since);
  // the egg nobody has cracked yet stands in the middle
  part(ctx, [[CUP[0] - 60, CUP[1] + 34], [CUP[0] + 60, CUP[1] + 34], [CUP[0] + 26, CUP[1] + 96], [CUP[0] + 52, BOARDTOP - 4], [CUP[0] - 52, BOARDTOP - 4], [CUP[0] - 26, CUP[1] + 96]], PORCELAIN.warm, lamp, { edge: 0.05 });
  if (egg) lastEgg(ctx, CUP, 0.7, t);
  part(ctx, plank(CUP[0] - 64, CUP[1] + 30, 128, 22, 8), PORCELAIN.warm, lamp, { edge: 0.12 });
  // his
  const press = s2(lin(s.w('hands') - 0.3, s.w('hands') + 0.1, t));
  const shake = 5 * Math.sin(t * 31) * s2(lin(s.w('job'), s.w('still') + 0.2, t)) * (1 - crush);
  bowl(ctx, BOWL.left, PORCELAIN.cold, lamp, 'ROBOT', (top) => {
    if (crush <= 0) return;
    form(ctx, oval([BOWL.left + 20, top + 8], 120 * s2(lin(0, 0.6, t - s.w('pathetic') - 0.1)), 12), P.g2);
  });
  const his = [BOWL.left - 128 + shake, mix(300, 392, press)];
  const heldEgg = (c, whole, side) => scaled(c, 118, 34, 1, (q) => {
    if (whole) part(q, oval([0, 0], 50, 40, 0, 60), SHELLY, [40, -300], { edge: 0.05 });
    void side;
  }, 0.1);
  handS(ctx, ...his, 1.75, { who: SHELL.moon, pose: blend('cup', 'closed', crush), angle: 0.42, lamp, arm: 900, armR: [33, 62], inside: (c) => heldEgg(c, crush < 0.4) });
  if (crush > 0) {
    const since = t - s.w('pathetic');
    const random = prng(319);
    const [cx, cy] = [his[0] + 210, his[1] + 130];
    for (let i = 0; i < 16; i++) {
      const [vx, vy, size] = [(random() - 0.5) * 520, -120 - 420 * random(), 13 + 20 * random()];
      const y = Math.min(cy + vy * since + 1100 * since * since, BOARDTOP - 14 - 6 * random());
      const x = cx + vx * Math.min(since, 0.75);
      part(ctx, put([[-size, -size * 0.5], [size * 0.7, -size * 0.8], [size, size * 0.5], [-size * 0.4, size * 0.8]], [x, y], i + 4 * Math.min(since, 0.7)), SHELLY, lamp, { edge: 0.1 });
    }
    for (const [dx, late, r] of [[-34, 0.05, 15], [10, 0, 21], [44, 0.1, 13]]) { // the yolk runs through his fingers
      const y = fall(Math.max(0, since - late), cy + 10, BOARDTOP - 200);
      const from = fall(Math.max(0, since - late - 0.22), cy + 6, BOARDTOP - 200); // the end of the thread follows
      if (from < BOARDTOP - 202) form(ctx, capsule([cx + dx, from], [cx + dx, y], r * 0.4, r), P.g2, sh(cx + dx - r, 0, cx + dx + r, 0, '#fff0b0', 0.5));
    }
  }
  // yours
  const tap = s2(lin(s.w('hands') - 0.1, s.w('hands') + 0.3, t));
  const knock = Math.sin(Math.PI * lin(s.w('compared') - 0.02, s.w('compared') + 0.24, t));
  const mine = [BOWL.right + 132, mix(290, 372, tap) + 34 * knock];
  bowl(ctx, BOWL.right, PORCELAIN.warm, lamp, 'YOU', (top) => {
    if (crack < 1) return;
    const down = lin(s.w('yours') + 0.42, s.w('yours') + 0.55, t);
    if (down > 0) form(ctx, oval([BOWL.right - 60, top + 8], 130 * s2(down), 15), '#fff3dc');
    if (down > 0) form(ctx, oval([BOWL.right - 60, top + 2], 46 * s2(down), 17), P.g2, orb(BOWL.right - 70, top - 4, 40, '#fff0b0', 0.8));
  });
  handS(ctx, ...mine, 1.75, { who: YOURS, pose: 'cup', angle: -0.42, flip: true, lamp, arm: 900, armR: [33, 62], inside: (c) => {
    if (crack <= 0) heldEgg(c, true, 1);
    else scaled(c, 112, 36, 1.06, (q) => { for (const side of [-1, 1]) scaled(q, side * 16 * s2(crack), 8 * s2(crack), 1, (h) => halfShell(h, side, [40, -300]), side * 0.62 * s2(crack)); }, 0.2);
  } });
  if (crack > 0.3) {
    const since = t - s.w('yours') - 0.05;
    const y = fall(since, mine[1] + 185, BOARDTOP - 208);
    if (y < BOARDTOP - 210) {
      form(ctx, capsule([BOWL.right - 60, y - 50], [BOWL.right - 60, y], 16, 40), '#fff3dc');
      form(ctx, oval([BOWL.right - 60, y], 34, 38), P.g2, orb(BOWL.right - 70, y - 10, 30, '#fff0b0', 0.8));
    }
    if (since < 0.6) puffs(ctx, BOWL.right - 60, mine[1] + 100, 40, since, { long: 0.4, count: 4, a: 0.3 });
  }
  source(ctx, ['RODNEY BROOKS · PREDICTIONS SCORECARD · 2026'], 74, 96, { a: s2(lin(s.w('skill') - 0.1, s.w('skill') + 0.2, t)), color: '#fff0d2' });
}
export function theBet(ctx, t, s, { last = true } = {}) {
  const u = lin(s.w('thirty-six') + 0.4, s.w('skill') + 0.2, t);
  if (u <= 0) years(ctx, t, s, { last });
  else if (u >= 1) twoHands(ctx, t, s);
  else flight(ctx, u, (c) => years(c, t, s, { last: false }), (c) => twoHands(c, t, s, { egg: false }), { a: LAST, b: CUP, m: [1100, 560, 300], carrier: (c, spot, v) => lastEgg(c, spot, mix(1, 0.7, v), t) });
}
/** 3.18 to 3.19: into the egg that the arm holds up to him */
const intoTheEgg = (next) => ({
  k: 'fn', lead: 0.5, dur: 1.15,
  fn(ctx, u, before, after, t, s) {
    const [x, y, r] = eggAt(t, s);
    flight(ctx, u, level((c) => fondOf(c, t, s, { egg: false })), level((c) => theBet(c, t, next.s, { last: false })), {
      a: [x, y, r], b: LAST, m: [1240, 560, 300],
      carrier: (c, [cx, cy, cr], v) => {
        const angle = -0.25 * 0;
        const written = s2(lin(0.4, 0.6, v));
        dateEgg(c, cx, cy, (cr / 50) * 76, { written, angle, lamp: [cx - 400, cy - 700] });
      },
    });
    void before; void after;
  },
});

// ── 3.20: the toy ──
const CARDBOARD = matter('#4a3a9e', '#c79ae0', '#1a1450', '#ffe0c8');
const BLISTER = matter('#5a6cc0', '#c3d3ff', '#1c2260', '#ffffff');
const packagePicture = () => art('toy package', 1300, 1250, (c) => {
  c.translate(650, 60);
  const lamp = [-300, -500];
  part(c, [[-600, 60], [-540, 0], [540, 0], [600, 60], [600, 1130], [-600, 1130]], CARDBOARD, lamp, { edge: 0.01, wrap: 0.35 });
  const rays = Array.from({ length: 28 }, (_, i) => { const a = (i / 28) * 2 * Math.PI; const r = i % 2 ? 900 : 60; return [-190 + r * Math.cos(a), 560 + r * Math.sin(a)]; });
  c.save();
  c.beginPath();
  c.rect(-598, 150, 1196, 975);
  c.clip();
  c.globalAlpha = 0.28;
  form(c, rays, '#ff9fd0');
  c.restore();
  for (const [x, y, w, h] of [[-545, 215, 640, 850], [150, 215, 395, 560]]) {
    form(c, plank(x - 8, y - 8, w + 16, h + 16, 60), '#1a1450');
    part(c, plank(x, y, w, h, 54), BLISTER, lamp, { edge: 0.012, wrap: 0.3 });
  }
  part(c, plank(150, 215, 395, 560, 54), { ...BLISTER, ground: '#232a6c', lit: '#4a58b0' }, lamp, { edge: 0.012 });
  form(c, plank(-70, 34, 140, 40, 20), '#0d0a2e');
}, 1);
const swing = (t, s) => 0.03 * Math.sin((t - s.a) * 1.5) + 0.05 * ring(t - s.a - 0.35, 0.8, 1.2);
/** there = false: the one in the middle is not on its hook any more */
export function soldSeparately(ctx, t, s, { there = true } = {}) {
  backdrop(ctx, 'toy shop', (x, y) => 0.06 + 0.5 * pool(560, 120, 900, 0.8)(x, y), [[0, '#0b0a30'], [0.4, '#2a2470'], [0.75, '#7a5aac'], [1, '#ffd0b0']]);
  for (let x = 40; x < W; x += 92) for (let y = 40; y < 1000; y += 92) form(ctx, oval([x, y], 6), '#120f3e');
  const view = { s: 1 + 0.05 * lin(s.a, s.b, t), x: 960, y: 540 };
  through(ctx, view, (c) => {
    for (const [x, late] of [[-250, 0.5], [2170, 0.9]]) hung(c, x, t - late, s, 0.86, true);
    if (there) hung(c, 960, t, s, 1, false);
  });
}
const SINKS = [1660, 836]; // where it goes into the pool, to the right of you and in front of your tools
/** 3.20 to 3.21: the package comes off its hook and falls. We look after it, down past the shelf, and down there it is summer and it falls into your pool */
const offTheHook = (next) => ({
  k: 'fn', lead: 0.5, dur: 1.4,
  fn(ctx, u, before, after, t, s) {
    const begun = next.a - 0.5;
    const board = 96; // the shelf between the two
    const down = s2(lin(0.12, 0.68, u)) * (H + board);
    const look = (y, from, to, draw) => {
      if (to <= from) return;
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, from, W, to - from);
      ctx.clip();
      ctx.translate(0, y);
      draw(ctx);
      ctx.restore();
    };
    const wall = (c) => c.drawImage(art('shop without the toy', W, H, (d) => soldSeparately(d, begun, s, { there: false })), 0, 0);
    look(-down, 0, Math.min(H, H - down), wall);
    look(H + board - down, Math.max(0, H + board - down), H, after);
    void before;
    if (down > 0 && down < H + board) form(ctx, plank(-20, H - down, W + 40, board), '#120f3e', sh(0, H - down, 0, H - down + 40, '#6a58b0', 0.6));
    // the package: first one side of it gives way, then it falls away from us, and turns
    const size = 1 + 0.05 * lin(s.a, s.b, begun); // as large as soldSeparately() shows it at that moment
    const fall = lin(0.1, 0.72, u);
    const away = fall ** 1.5;
    const k = size * mix(1, 0.2, s2(fall) * 0.5 + away * 0.5);
    const tilt = swing(begun, s) + 0.14 * s2(lin(0, 0.16, u)) + 0.62 * away;
    const surface = SINKS[1] + (H + board - down);
    const under = Math.max(0, u - 0.72) / 0.28; // it goes under
    const hangs = 960 - 610 * size * Math.sin(swing(begun, s)); // its middle, while it still hangs
    const middle = [mix(hangs, SINKS[0], away), mix(540, SINKS[1] - 90, away) + 460 * under + 26 * s2(lin(0, 0.12, u)) * (1 - away)];
    if (under < 1) {
      ctx.save();
      if (fall >= 1) {
        ctx.beginPath();
        ctx.rect(0, 0, W, surface);
        ctx.clip();
      }
      ctx.translate(...middle);
      ctx.rotate(tilt);
      ctx.scale(k, k);
      veil(ctx, plank(-560 + 160 * fall, -550 + 120 * fall, 1200, 1140), '#08072a', 0.45 * (1 - lin(0, 0.16, fall))); // its shadow stays behind on the wall and is gone before the sky comes up
      ctx.drawImage(art('toy that falls', 1300, 1250, (d) => { d.translate(650, 60 - 30); packed(d, begun, s, false); }), -650, -640);
      ctx.restore();
    }
    // the water jumps up where it went in
    const since = (u - 0.72) * 1.4;
    if (since <= 0) return;
    const left = 1 - lin(0.12, 0.38, since);
    ctx.save();
    ctx.globalAlpha *= left;
    for (const [late, w] of [[0, 9], [0.08, 6]]) {
      const r = 90 + 620 * Math.max(0, since - late);
      ctx.lineWidth = w;
      ctx.strokeStyle = '#e6fffa';
      ctx.beginPath();
      ctx.ellipse(SINKS[0], surface, r, 0.24 * r, 0, 0, 2 * Math.PI);
      ctx.stroke();
    }
    const random = prng(321);
    for (let i = 0; i < 22; i++) {
      const [vx, vy, r] = [(random() - 0.5) * 760, -420 - 760 * random(), 7 + 13 * random()];
      const y = vy * since + 2600 * since * since;
      if (y < 20) form(ctx, oval([SINKS[0] + (random() - 0.5) * 150 + vx * since, surface + y], r * 0.8, r), i % 3 ? '#cdf3f2' : '#ffffff');
    }
    ctx.restore();
  },
});
function hung(c, x, t, s, size, dimmed) {
  c.save();
  c.translate(x, -70);
  c.rotate(swing(t, s));
  c.scale(size, size);
  if (!dimmed) veil(c, plank(-560, 60, 1200, 1140), '#08072a', 0.45);
  packed(c, t, s, dimmed);
  c.restore();
}
/** The package itself, hung up at its upper edge */
function packed(c, t, s, dimmed) {
  c.drawImage(packagePicture(), -650, -30);
  const inside = (draw) => { c.save(); c.translate(0, 30); draw(); c.restore(); };
  inside(() => {
    const flash = Math.max(0, Math.sin((t - s.w('flashy')) * 9)) * lin(s.w('flashy') - 0.1, s.w('flashy') + 0.05, t) * (1 - lin(s.w('toys') + 0.3, s.w('toys') + 0.6, t));
    // he stands stiff behind his plastic, tied on with wire
    robotF(c, -225, 1015, 770, { who: SHELL.day, lamp: [-600, -300], left: { to: [-288, -432], bend: -1, pose: 'flat' }, right: { to: [288, -432], bend: 1, pose: 'flat' }, eye: 0.35 + 0.65 * flash, mind: flash, turn: 0 });
    c.save();
    c.lineWidth = 7;
    c.strokeStyle = '#ffe9c0';
    c.lineCap = 'round';
    for (const [wx, wy, w] of [[-225, 640, 74], [-415, 620, 27], [-35, 620, 27], [-225, 905, 66]]) { c.beginPath(); c.ellipse(wx, wy, w, 12, 0, 0, Math.PI); c.stroke(); }
    c.restore();
    // light on the plastic
    c.save();
    c.globalAlpha *= 0.2;
    const slide = 90 * Math.sin((t - s.a) * 0.9);
    for (const [px, w] of [[-440, 70], [-330, 26], [250, 60]]) form(c, [[px + slide, 225], [px + w + slide, 225], [px + w - 210 + slide, 1000], [px - 210 + slide, 1000]].map(([qx, qy]) => [clamp(qx, px < 0 ? -545 : 150, px < 0 ? 95 : 545), px < 0 ? qy : Math.min(qy, 765)]), '#ffffff');
    c.restore();
    if (dimmed) return;
    // the empty compartment: the outline of what is missing
    c.save();
    c.setLineDash([16, 13]);
    c.lineWidth = 5;
    c.strokeStyle = '#b9c4ff';
    c.globalAlpha *= 0.8;
    c.beginPath();
    c.ellipse(330, 660, 118, 34, 0, 0, 2 * Math.PI);
    c.moveTo(212, 664);
    c.quadraticCurveTo(222, 720, 270, 726);
    c.lineTo(390, 726);
    c.quadraticCurveTo(438, 720, 448, 664);
    c.moveTo(446, 652);
    c.lineTo(528, 622);
    c.stroke();
    c.restore();
    const real = at(t, s.w('real') - 0.12, 0.26, s2);
    ['REAL WORK:', 'SOLD', 'SEPARATELY'].forEach((line, i) => type(c, line, 348, 372 + i * 82, { size: i ? 72 : 72, align: 'center', color: i ? '#ffffff' : P.g1, a: at(t, s.w('real') - 0.12 + (i ? 0.18 : 0), 0.26, s2) * Math.min(1, real * 4) }));
    // a sticker is slapped on
    const slap = lin(s.w('toys') - 0.16, s.w('toys'), t);
    if (slap > 0) scaled(c, 348, 826, mix(1.5, 1, s2(slap)), (q) => {
      q.globalAlpha *= clamp(slap * 3);
      veil(q, plank(-196, -78, 404, 172, 14), '#08072a', 0.4);
      part(q, plank(-200, -84, 400, 168, 14), matter(P.g2, '#fff0b8', '#a8663a', '#fffbe2'), [-400, -700], { edge: 0.03 });
      type(q, 'BATTERIES', 0, -14, { size: 66, align: 'center', color: '#2a1c55' });
      type(q, 'NOT INCLUDED', 0, 54, { size: 58, align: 'center', color: '#2a1c55' });
    }, -0.05);
  });
}
/** The look moves on along the wall, past the edge of a shelf */
export const pastTheEdge = ({ lead: early = 0.45, dur = 1.1, way = 1, colour = '#120f3e' } = {}) => () => ({
  k: 'fn', lead: early, dur,
  fn(ctx, u, before, after) {
    const wide = 120;
    const v = s2(u);
    for (const [draw, x] of [[before, -way * (W + wide) * v], [after, way * (W + wide) * (1 - v)]]) {
      ctx.save();
      ctx.translate(x, 0);
      ctx.beginPath();
      ctx.rect(0, -10, W, H + 20);
      ctx.clip();
      draw(ctx);
      ctx.restore();
    }
    const x = way > 0 ? W - (W + wide) * v : -wide + (W + wide) * v;
    form(ctx, plank(x, -20, wide, H + 40), colour, sh(x, 0, x + wide, 0, '#6a58b0', 0.5));
  },
});

export const brooksShots = [
  { id: '3.14', draw: march, out: calm(mastToRemote, 1) },
  { id: '3.16', draw: creeping(0.05, batteriesIn, [LIT[0], LIT[1]]), out: openInto([LIT[0] - 48, LIT[1] - 27, 96]), fast: (s) => [[s.w('gone') - 0.52, s.w('gone')]] },
  { id: '3.18', draw: fondOf, fromClip: outOfThePanel, out: intoTheEgg },
  { id: '3.19', draw: theBet, out: pastTheEdge(), fast: (s) => [[s.w('pathetic'), s.w('pathetic') + 0.3]] },
  { id: '3.20', draw: soldSeparately, out: offTheHook },
];
