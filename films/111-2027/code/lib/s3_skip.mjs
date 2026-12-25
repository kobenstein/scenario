// 3.19 and 3.20 · A tower like the old toy: three round blocks, DOCTOR, SIGNATURE, BOLTS, and the cabin on top. You have the hammer for it.
import {
  art, blob, circlePts, clamp, form, glide, H, halo, limb, lin, LOOK, memo, mix, mixHex, P, personF, plate, prng, rgba, s2, scaled, sh, W, widthOf, withUnit, xo,
} from '../../../../bausatz/index.mjs';
import { aim, POSE } from '../../../../bausatz/hands.mjs';
import { smooth, timesOf } from './passage.mjs';
import { CAST } from './people.mjs';
import { needle } from './pinned_note.mjs';
import { clipped, fullArm, gripAround, lowElbow, type } from './s3_teile.mjs';
import { needleInTheNote, stencils } from './s3_stencils.mjs';

const HORIZON = 640;
const FLOOR = 872; // where the tower and you stand
const BLOCK = { r: 300, high: 172 };
const TOWER_X = 846;
const YOU = { x: 1322, h: 676 };
const slopeAt = (y) => (y - HORIZON) / 2100; // how much of a ring at this height we see
const NEEDLE = needleInTheNote();
const LONG = NEEDLE.long; // the needle, from its point to the middle of its head
const SHORT = 300; // the hammer, from its free end to the middle of its head

/** When what happens in 3.19 and 3.20. aim = the hammer touches the lowest block */
export function skipPlan(s) {
  const own = s.id === '3.19' || s.id === '3.20';
  const a = own ? (s.id === '3.19' ? s.a : s.r('3.19')) : s.r('3.19');
  const w = (word) => s.T.G(word, 0, a);
  return { a, aim: w('skip') + 0.02, up: w('tower'), hits: [w('doctor') + 0.07, w('signature') + 0.07, w('bolts') + 0.05], end: s.r('3.21') };
}

// ── round things seen by a camera that stands on the ground ──
/** Outline of the front side of a round solid, rings = [[y, radius], …] from its upper to its lower end. slope(y) = how much of the ring we see */
function turned(q, x, rings, slope = slopeAt) {
  const arc = ([y, r], way) => {
    for (let i = 0; i <= 40; i++) {
      const angle = (way > 0 ? i / 40 - 0.5 : 0.5 - i / 40) * Math.PI;
      const point = [x + r * Math.sin(angle), y + r * slope(y) * Math.cos(angle)];
      if (i === 0 && way > 0) q.moveTo(...point);
      else q.lineTo(...point);
    }
  };
  arc(rings[0], 1);
  for (const [y, r] of rings.slice(1, -1)) q.lineTo(x + r, y);
  arc(rings.at(-1), -1);
  for (const [y, r] of rings.slice(1, -1).toReversed()) q.lineTo(x - r, y);
  q.closePath();
}
/** Words round a drum: (x, y) = middle of the band they stand on, r = radius, spin = how far it has turned in radians */
function roundWord(c, word, x, y, r, { size, spin = 0, colour, slope = slopeAt }) {
  const style = { size, font: 'sans', weight: 700, sp: 0 };
  const gap = size * 0.11;
  const widths = [...word].map((letter) => widthOf(c, letter, style));
  let way = -(widths.reduce((sum, w) => sum + w, 0) + gap * (word.length - 1)) / 2;
  [...word].forEach((letter, i) => {
    const angle = (way + widths[i] / 2) / r + spin;
    way += widths[i] + gap;
    const facing = Math.cos(angle);
    if (facing < 0.06) return;
    c.save();
    c.transform(facing, -slope(y) * Math.sin(angle), 0, 1, x + r * Math.sin(angle), y + r * slope(y) * facing);
    type(c, letter, 0, size * 0.36, { ...style, align: 'center', color: colour, a: clamp((facing - 0.06) * 8) });
    c.restore();
  });
}
const BLOCKS = [ // from below
  { word: 'DOCTOR', colours: ['#efe4d0', '#ffe2bd', '#8a6fae'], ink: '#2b2274', size: 118 },
  { word: 'SIGNATURE', colours: ['#e6a945', '#ffe7a8', '#8d4f52'], ink: '#2b1c66', size: 104 },
  { word: 'BOLTS', colours: ['#3f5fd0', '#ffc9a6', '#1b2272'], ink: '#fff3dc', size: 118 },
];
/** One block of the tower. (x, y) = middle of its lower edge, spin = how far it has turned, letters = so many times larger is its word */
export function block(c, i, x, y, { spin = 0, slope = slopeAt, r = BLOCK.r, high = BLOCK.high, letters = 1 } = {}) {
  const { word, colours: [base, lit, dark], ink, size } = BLOCKS[i];
  const top = y - high;
  form(c, (q) => turned(q, x, [[top, r - 10], [top + 11, r], [y - 11, r], [y, r - 10]], slope), base,
    sh(x + r * 1.02, 0, x - r * 0.12, 0, dark, 0.95),
    sh(x - r * 1.03, 0, x - r * 0.52, 0, lit, 1),
    sh(0, y + 12, 0, y - high * 0.42, dark, 0.45));
  clipped(c, (q) => turned(q, x, [[top, r - 10], [top + 11, r], [y - 11, r], [y, r - 10]], slope), (q) => {
    const random = prng(40 + i); // the wood
    for (let n = 0; n < 7; n++) {
      const at = top + 22 + (n + random()) * ((high - 40) / 7);
      const from = -1.4 + 2 * random() + spin;
      const arc = Array.from({ length: 14 }, (_, k) => {
        const angle = clamp(from + (k / 13) * (0.5 + 0.8 * random() * 0 + 0.5), -1.55, 1.55);
        return [x + r * Math.sin(angle), at + r * slope(at) * Math.cos(angle)];
      });
      form(q, limb(arc, [0.6, 2.2, 0.6]), rgba(dark, 0.4));
    }
    form(q, (p) => turned(p, x, [[top - 2, r + 4], [top + 9, r + 4]], slope), rgba(lit, 0.75), sh(x + r, 0, x - 0.2 * r, 0, dark, 0.8)); // its upper edge catches the light
    roundWord(q, word, x, top + high * 0.52, r, { size: size * letters, spin, colour: ink, slope });
  });
  if (slope(top) > 0) woodenFace(c, i, x, top, r - 10, { squash: slope(top) });
}
/** The round side of block i with the rings of its wood. squash = 1 from the front … 0 from the side, solid 0..1 = how much of it is still wood and not air */
export function woodenFace(c, i, x, y, r, { squash = 1, solid = 1 } = {}) {
  const [base, lit, dark] = BLOCKS[i].colours;
  scaled(c, x, y, 1, (q) => {
    q.scale(1, Math.max(0.01, squash));
    form(q, circlePts(0, 0, r, 90), rgba(base, solid), sh(0.8 * r, 0.75 * r, 0, 0.1 * r, dark, 0.85 * solid), sh(-0.8 * r, -0.75 * r, -0.1 * r, 0, lit, 0.75 * solid));
    for (const [ring, a] of [[0.93, 0.7], [0.7, 0.4], [0.5, 0.4], [0.31, 0.4]]) form(q, (p) => { p.arc(0, 0, r * ring, 0, 2 * Math.PI); p.arc(0, 0, r * (ring - 0.018), 2 * Math.PI, 0, true); }, rgba(ring > 0.9 ? lit : dark, a * solid));
    form(q, circlePts(0, 0, 0.1 * r, 30), rgba('#e6a945', solid), sh(0.1 * r, 0.1 * r, 0, 0, '#8d4f52', 0.8 * solid));
  });
}
/** The cabin, the same as on the towers of this film, only as a toy. (x, y) = middle of its lower edge, jump = how high its people are in the air */
function cabin(c, x, y, { jump = 0, sway = 0, t = 0 } = {}) {
  const k = 11.6;
  const at = (metres) => y - metres * k;
  form(c, (q) => turned(q, x, [[at(3.4), 14 * k], [at(0), 9.5 * k]]), '#4a4fae', sh(x + 12 * k, 0, x - 2 * k, 0, '#1b2068', 0.95), sh(x - 15 * k, 0, x - 6 * k, 0, '#ffb98f', 0.9));
  form(c, (q) => turned(q, x, [[at(4.6), 20.6 * k], [at(3.2), 15 * k]]), '#6a70d0', sh(x + 20 * k, 0, x - 4 * k, 0, '#232a80', 0.95), sh(x - 21 * k, 0, x - 10 * k, 0, '#ffb98f', 0.9));
  const glass = [[at(14.2), 23.6 * k], [at(4.6), 19.6 * k]];
  form(c, (q) => turned(q, x, glass), '#7a5cc0', sh(0, at(16.5), 0, at(10.5), '#2f2a86', 0.95), sh(0, at(2.6), 0, at(11.5), '#ffc474', 1));
  clipped(c, (q) => turned(q, x, glass), (q) => {
    halo(q, x, at(7.4), 17 * k, '#fff0c4', 0.75, { flat: 0.5 });
    for (const [px, who, turn] of [[-8.6, 0, 0.6], [7.2, 1, -0.6]]) {
      const picture = art(`toy controller ${who}`, 200, 280, (p) => personF(p, 100, 276, 260, { look: CAST.dark, turn, nod: 0.2, hair: who ? 'bun' : 'short', arms: 'down', l: 0.7, r: 0.3 }), 1);
      const high = 9 * k;
      q.drawImage(picture, x + px * k - high * 0.36, at(4.3) - high - jump * (who ? 0.8 : 1), high * 0.72, high * 1.01);
    }
    for (let i = -5; i <= 5; i++) { // the panes
      const angle = (i / 5.6) * (Math.PI / 2);
      const pane = (metres, r) => [x + r * k * Math.sin(angle), at(metres) + r * k * slopeAt(at(metres)) * Math.cos(angle)];
      form(q, limb([pane(4.4, 19.6), pane(14.3, 23.6)], [2.2, 2.8]), rgba('#c9ccff', 0.55));
    }
    form(q, [[x - 23 * k, at(15)], [x - 13 * k, at(15)], [x - 17.5 * k, at(3)], [x - 24 * k, at(3)]], rgba('#ffdcc0', 0.2));
  });
  form(c, (q) => turned(q, x, [[at(21.4), 3 * k], [at(20.4), 8 * k], [at(18.6), 18 * k], [at(16.4), 25.5 * k], [at(15), 26.4 * k], [at(13.9), 25.8 * k]]), '#5c62c4', sh(x + 24 * k, 0, x - 5 * k, 0, '#232a80', 0.95), sh(x - 27 * k, 0, x - 12 * k, 0, '#ffc09a', 0.95), sh(0, at(13.4), 0, at(16), '#2c3390', 0.7));
  const mast = [x + sway * 40, at(27.6)];
  form(c, limb([[x, at(21)], [x + sway * 14, at(24.5)], mast], [5, 3.5, 2.4]), '#8f95ea');
  halo(c, ...mast, 60, P.amber, 0.55 + 0.35 * Math.sin(t * 5));
  form(c, circlePts(...mast, 6.5, 20), P.g0);
}

// ── the hammer ──
/** free = [x, y] of its free end, angle = direction of its head seen from there, wood 0..1 = 0: it is still the needle of the note, which is longer */
function hammer(c, free, angle, wood = 1) {
  const long = mix(LONG, SHORT, wood);
  const head = [free[0] + long * Math.cos(angle), free[1] + long * Math.sin(angle)];
  if (wood <= 0) return needle(c, free, head, NEEDLE.r);
  const step = Math.round(wood * 16) / 16;
  const [nx, ny] = [-Math.sin(angle), Math.cos(angle)];
  const side = nx > 0 ? 1 : -1;
  const wide = mix(7.8, 14, wood);
  form(c, limb([[free[0] - 10 * wood * Math.cos(angle), free[1] - 10 * wood * Math.sin(angle)], [mix(free[0], head[0], 0.12), mix(free[1], head[1], 0.12)], head], [mix(0.8, 15, wood), mix(6.4, 13, wood), wide]), mixHex('#8d95cf', '#c98f52', step),
    sh(free[0] + side * nx * wide, free[1] + side * ny * wide, free[0] - side * nx * wide * 0.5, free[1] - side * ny * wide * 0.5, mixHex('#2e3274', '#6a3a4a', step), 0.9),
    sh(free[0] - side * nx * wide * 1.1, free[1] - side * ny * wide * 1.1, free[0], free[1], mixHex('#ffffff', '#ffe4b4', step), 0.95));
  scaled(c, ...head, 1, (q) => {
    const [w, h] = [mix(46, 100, wood), mix(46, 68, wood)];
    const path = (p) => p.roundRect(-w, -h, 2 * w, 2 * h, mix(46, 20, wood));
    // the light comes from the left on the screen, whatever the hammer does
    const [lx, ly] = [Math.cos(-angle - Math.PI / 2 + Math.PI), Math.sin(-angle - Math.PI / 2 + Math.PI)];
    form(q, path, '#e9ab45', sh(-lx * w * 0.95, -ly * h * 0.95, lx * w * 0.15, ly * h * 0.15, '#8e4a3a', 0.9), sh(lx * w * 1.05, ly * h * 1.05, lx * w * 0.4, ly * h * 0.4, '#fff0c0', 0.95));
    if (wood > 0.4) clipped(q, path, (p) => { // two rings round its ends, and the wood
      const there = lin(0.4, 0.8, wood);
      for (const x of [-w + 22, w - 34]) form(p, (o) => o.rect(x, -h, 12, 2 * h), rgba('#7a3f4c', 0.7 * there));
      for (const [y, from, to] of [[-0.5, -0.5, 0.4], [-0.1, -0.3, 0.6], [0.35, -0.6, 0.3], [0.62, -0.1, 0.55]]) form(p, limb([[from * w, y * h], [to * w, y * h + 4]], [1, 2.4, 1]), rgba('#8e4a3a', 0.5 * there));
    });
  }, angle + Math.PI / 2);
  return undefined;
}

// ── the swing ──
const deg = Math.PI / 180;
// free = the free end of the handle, angle = where the head is, seen from there, lean = how far your weight goes to the right, twist −1 … 1 = your shoulders turn to the tower or away from it
const REST = { free: NEEDLE.point, angle: NEEDLE.angle, lean: 20, twist: 0.6 };
const AIM = { free: [1296, 486], angle: 96 * deg, lean: -6, twist: -0.1 };
const BACK = { free: [1404, 402], angle: -26 * deg, lean: 52, twist: 1 };
const HIT = { free: [1283, 489], angle: 97 * deg, lean: -34, twist: -0.3 };
const THROUGH = { free: [1246, 480], angle: 130 * deg, lean: -60, twist: -1 };
const between = (a, b, u) => ({ free: [mix(a.free[0], b.free[0], u), mix(a.free[1], b.free[1], u)], angle: mix(a.angle, b.angle, u), lean: mix(a.lean, b.lean, u), twist: mix(a.twist, b.twist, u) });
/** How you hold the hammer at t: first you put it to the lowest block and measure, then you swing three times */
function holdAt(t, plan) {
  let pose = between(REST, AIM, s2(lin(plan.aim - 0.46, plan.aim, t)));
  const tap = lin(plan.aim + 0.24, plan.aim + 0.54, t); // once more, softly
  if (tap > 0) pose = between(pose, REST, 0.085 * Math.sin(Math.PI * tap));
  plan.hits.forEach((hit, i) => {
    const before = i === 0 ? 0.6 : 0.34; // the first time you take your time
    const from = i === 0 ? pose : THROUGH;
    if (t < hit - 0.15 - before) return;
    if (t < hit - 0.15) pose = between(from, BACK, s2(lin(hit - 0.15 - before, hit - 0.17, t)));
    else if (t < hit) pose = between(BACK, HIT, lin(hit - 0.15, hit, t) ** 1.7);
    else if (t < hit + 0.13) pose = between(HIT, THROUGH, xo(lin(hit, hit + 0.13, t)));
    else pose = i < 2 ? THROUGH : between(THROUGH, REST, s2(lin(hit + 0.3, hit + 0.8, t)));
  });
  return pose;
}
const HAND = 142; // his hands, in units of the body: a little larger than life, they are what we look at
/** You with the hammer, from the front: straight arms like somebody who plays croquet. hold = holdAt(), wood = as in hammer() */
function you(ctx, t, hold, wood = 1, nod = 0) {
  const { x, h } = YOU;
  const k = h / 1000;
  const { free, angle, lean, twist } = hold;
  personF(ctx, x, FLOOR, h, { t, lean, turn: -0.62, nod: -0.1 + lean * 0.002 + nod, look: LOOK.yellow, arms: 'none', l: 1, r: 0.3, shade: 0.75 });
  const spot = (way) => [(free[0] + way * Math.cos(angle) - x) / k, (free[1] + way * Math.sin(angle) - FLOOR) / k];
  const aside = Math.abs(twist);
  const arms = [1, -1].map((side) => { // his left arm lies behind, the right one in front of it
    const shoulder = [side * (98 - 34 * aside) + lean + 8 * twist, -764 - side * 12 * twist];
    const held = spot(side < 0 ? 24 : 92);
    const elbow = lowElbow(shoulder, held, side);
    const how = gripAround(side < 0 ? 'right' : 'left', Math.atan2(held[1] - elbow[1], held[0] - elbow[0]), angle, { pose: POSE.mic, name: 'mic', pitch: -20 });
    return { side, shoulder, elbow, how, palm: aim(held, 'grip', HAND, how) };
  });
  const draw = (part, only) => ({ side, shoulder, palm, elbow, how }) => scaled(ctx, x, FLOOR, k, (c) => {
    if (part === 'all') clipped(c, (q) => q.rect(-150 + lean, -790, 300, 560), (q) => form(q, limb([[shoulder[0] + 22, shoulder[1] + 34], [elbow[0] + 26, elbow[1] + 40], [palm[0] + 20, palm[1] + 44]], [42, 42, 22]), rgba('#7a3f1c', 0.55))); // its shadow on the coat
    fullArm(c, LOOK.yellow, shoulder, palm, { ...how, only }, { elbow, sun: [-0.85, -0.5], shine: side < 0 ? 0.95 : 0.6, shade: 0.7, size: HAND, part });
  });
  arms.forEach(draw('all', 'behind'));
  hammer(ctx, free, angle, wood);
  arms.forEach(draw('front', 'before'));
}
/** What the head of the hammer leaves behind when it is fast */
function trail(ctx, t, plan) {
  const now = holdAt(t, plan);
  const then = holdAt(t - 0.075, plan);
  const turn = now.angle - then.angle;
  if (turn < 0.35) return;
  const points = (radius) => Array.from({ length: 16 }, (_, i) => {
    const { free, angle } = holdAt(t - 0.075 * (i / 15), plan);
    return [free[0] + radius(i / 15) * Math.cos(angle), free[1] + radius(i / 15) * Math.sin(angle)];
  });
  form(ctx, [...points((u) => SHORT + 62 * (1 - u)), ...points((u) => SHORT - 62 * (1 - u)).reverse()], rgba('#ffdf9c', 0.5 * clamp(turn - 0.35)));
}

// ── how the tower takes it ──
const FALL = 0.27; // s, one block deep
function towerAt(t, plan) {
  const gone = plan.hits.map((hit) => t - hit);
  let drop = 0;
  let wobble = 0;
  let jump = 0;
  gone.forEach((since) => {
    if (since <= 0) return;
    const u = Math.min(1, since / FALL);
    drop += u * u;
    const after = since - FALL;
    if (after > 0) wobble += Math.exp(-after * 5) * Math.sin(after * 21) * 0.032;
    else wobble += 0.012 * Math.sin(since * 26);
    jump += u < 1 ? 26 * Math.sin(Math.PI * u) : after > 0 && after < 0.3 ? 34 * Math.sin((Math.PI * after) / 0.3) : 0;
  });
  return { gone, drop, wobble, jump };
}
/** Three blocks and the cabin. last = false leaves out the block that flies towards us */
function toy(ctx, t, plan, { last = true } = {}) {
  const { gone, drop, wobble, jump } = towerAt(t, plan);
  // the blocks that are out
  for (let i = 0; i < 3; i++) {
    if (gone[i] <= 0) continue;
    if (i === 2) continue; // it comes towards us, see below
    const x = TOWER_X - 3900 * gone[i] * (1 - 0.18 * gone[i]);
    if (x < -BLOCK.r - 60) continue;
    block(ctx, i, x, FLOOR, { spin: -9 * gone[i] });
  }
  ctx.save();
  ctx.translate(TOWER_X, FLOOR);
  ctx.rotate(wobble);
  ctx.translate(-TOWER_X, -FLOOR);
  for (let i = 0; i < 3; i++) if (gone[i] <= 0) block(ctx, i, TOWER_X + 5 * wobble * 60 * i * 0.2, FLOOR - (i - drop) * BLOCK.high);
  cabin(ctx, TOWER_X + wobble * 90, FLOOR - (3 - drop) * BLOCK.high, { jump, sway: wobble * 40, t });
  ctx.restore();
  if (last && gone[2] > 0) { // the last one takes off, in front of everything
    const { x, y, r, tilt, spin } = boltsAt(t, plan);
    const high = (Math.cos(tilt) * BLOCK.high * r) / BLOCK.r;
    block(ctx, 2, x, y + high / 2, { spin, r, high, slope: (at) => mix(slopeAt(at), Math.sin(tilt), clamp(gone[2] * 12)) });
  }
}
/** Dust that every blow and every landing throws up */
function dust(ctx, t, plan) {
  plan.hits.forEach((hit, i) => {
    const since = t - hit - FALL;
    if (since > 0 && since < 0.9) {
      const u = xo(since / 0.9);
      const wide = i === 2 ? 250 : 320;
      for (const side of [-1, 1]) for (let n = 0; n < 3; n++) halo(ctx, TOWER_X + side * (wide * 0.8 + (150 + 90 * n) * u), FLOOR + 6 - 22 * n * u, 60 + 90 * u, '#f3b9a6', 0.5 * (1 - u) ** 1.2, { flat: 0.42, grain: 0.7, op: 'source-over' });
    }
    const struck = t - hit;
    if (struck >= 0 && struck < 0.16) { // the blow itself: short strokes away from the hammer
      const u = struck / 0.16;
      for (let n = 0; n < 6; n++) {
        const angle = -1.9 + n * 0.52;
        const from = 52 + 90 * u;
        const [cx, cy] = [TOWER_X + BLOCK.r + 6, FLOOR - 86];
        form(ctx, limb([[cx + from * Math.cos(angle), cy + from * Math.sin(angle)], [cx + (from + 74 * (1 - u)) * Math.cos(angle), cy + (from + 74 * (1 - u)) * Math.sin(angle)]], [7 * (1 - u), 1.5]), '#fff0c8');
      }
    }
  });
}

// ── where it stands ──
const SUN = [250, 646];
const skyPicture = () => memo('skip skyPicture', () => plate(W + 160, H + 160, (x, y) => {
  const up = clamp((HORIZON + 80 - y) / 720);
  const near = Math.hypot((x - 80 - SUN[0]) * 0.52, y - 80 - SUN[1]) / 720;
  return clamp(0.62 * up + 0.42 * near - 0.03);
}, [[0, '#ffe2ae'], [0.09, '#fdbd90'], [0.22, '#e592a0'], [0.4, '#9a63b4'], [0.62, '#523b9c'], [0.82, '#2a236e'], [1, '#17154c']], { grain: 0.2, step: 5 }));
const groundPicture = () => memo('skip groundPicture', () => plate(W + 160, 520, (x, y) => clamp(0.1 + (y / 520) * 0.85 + 0.16 * Math.abs(x - 330) / W - 0.04), [[0, '#f0a896'], [0.12, '#b672a8'], [0.34, '#6a479a'], [0.66, '#3a2c78'], [1, '#1a1650']], { grain: 0.22, step: 5, seed: 3 }));
/** The sky of 3.19 */
export const skySunrise = (ctx) => ctx.drawImage(memoSky(), -80, -80);
/** Dawn on the airfield without its sky. t only moves the windsock */
function airfield(ctx, t) {
  halo(ctx, SUN[0], SUN[1] + 6, 330, '#fff2c9', 0.9, { flat: 0.6, grain: 0.3 });
  ctx.drawImage(memoGround(), -80, HORIZON);
  ctx.drawImage(far(), -80, HORIZON - 150);
  // the runway goes to where the sun comes up
  for (let i = 22; i >= 0; i--) {
    const z = 3.2 * 1.19 ** i;
    const k = 640 / z;
    for (const [x, colour] of [[-1.7, P.c1], [1.5, '#ffd27c']]) {
      const [px, py] = [SUN[0] + 40 + x * k * 1.15 - 0.42 * k, HORIZON + 0.98 * k];
      if (px < -40 || py > H + 30) continue;
      halo(ctx, px, py, Math.max(6, 0.17 * k), colour, 0.75);
      form(ctx, circlePts(px, py, Math.max(1.4, 0.022 * k), 16), '#ffffff');
    }
  }
  windsock(ctx, 236, 640, t);
}
const memoSky = () => skyOnce ??= skyPicture();
const memoGround = () => groundOnce ??= groundPicture();
let skyOnce;
let groundOnce;
/** Hangars, trees and thin clouds, very far away */
const far = () => art('skip far', W + 160, 170, (c) => {
  const random = prng(19);
  const line = [[0, 170, 1], [0, 128]];
  for (let x = 0; x <= W + 200; x += 46) line.push([x, 132 - 26 * random() * (0.5 + 0.5 * Math.sin(x * 0.004))]);
  line.push([W + 160, 170, 1]);
  form(c, (q) => blob(q, line), '#7a4c9c', sh(0, 150, 0, 96, '#4c3488', 0.8), sh(-40, 0, 620, 0, '#f8b08e', 0.85));
  for (const [x, wide, high] of [[1330, 190, 42], [1560, 130, 30], [1735, 220, 50]]) {
    form(c, (q) => { q.moveTo(x, 152); q.lineTo(x, 152 - high * 0.6); q.quadraticCurveTo(x + wide / 2, 152 - high * 1.5, x + wide, 152 - high * 0.6); q.lineTo(x + wide, 152); }, '#3c2c7c', sh(x - 10, 0, x + 34, 0, '#f0a08c', 0.9));
    form(c, (q) => q.rect(x + wide * 0.3, 152 - high * 0.5, wide * 0.4, high * 0.5), '#ffcf86');
  }
}, 1);
function windsock(ctx, x, y, t) {
  const top = y - 312;
  form(ctx, limb([[x, y + 26], [x, top]], [5, 3.4]), '#2b2166', sh(x - 6, 0, x + 1, 0, '#ffc49a', 0.9));
  const wave = (u) => [x + 8 + 168 * u, top + 12 + 34 * u * u + 11 * u * Math.sin(t * 5.2 - u * 5)];
  for (let i = 0; i < 5; i++) {
    const [u, v] = [i / 5, (i + 1) / 5];
    const [a, b] = [wave(u), wave(v)];
    const [ra, rb] = [mix(25, 12, u), mix(25, 12, v)];
    form(ctx, [[a[0], a[1] - ra], [b[0], b[1] - rb], [b[0], b[1] + rb], [a[0], a[1] + ra]], i % 2 ? '#fbe7d2' : '#5a4bb6', sh(0, a[1] + ra * 1.2, 0, a[1] - ra * 0.2, i % 2 ? '#c68ab0' : '#2a2168', 0.85), sh(0, a[1] - ra * 1.1, 0, a[1] - ra * 0.2, '#ffd9b0', 0.6));
  }
}
/** The long shadows of the tower and of you, away from the sun */
function shadows(ctx, t, plan, hold) {
  const { drop } = towerAt(t, plan);
  const high = (3 - drop) * BLOCK.high + 240;
  const colour = '#120e40';
  const reach = 0.62 * high;
  const r = mix(BLOCK.r, 150, lin(plan.hits[2], plan.hits[2] + FALL, t)); // the cabin alone is narrow at its foot
  form(ctx, [[TOWER_X - r * 0.96, FLOOR + 10], [TOWER_X + r * 0.6, FLOOR - 24], [TOWER_X + r + 30, FLOOR - 4], [TOWER_X + r + 1.7 * reach, FLOOR + reach], [TOWER_X - r * 0.9 + 1.7 * reach, FLOOR + reach + 60]], rgba(colour, 0.74));
  ctx.save();
  ctx.globalAlpha *= 0.72;
  ctx.transform(0.676, 0, -0.76, -0.45, YOU.x, FLOOR);
  personF(ctx, 0, 0, 1000, { lean: hold.lean, look: { ...LOOK.yellow, coat: [colour, colour, colour], skin: [colour, colour, colour], hair: colour, legs: [colour, colour, colour], shoe: colour, flat: true }, arms: 'none' });
  ctx.restore();
}
/** Grass close to the lens */
const grass = (key, seed) => art(`skip grass ${key}`, 760, 250, (c) => {
  const random = prng(seed);
  for (let i = 0; i < 70; i++) {
    const x = 20 + 720 * random();
    const high = 70 + 150 * random() * Math.sin((Math.PI * x) / 760);
    form(c, limb([[x, 252], [x + 20 * (random() - 0.5), 250 - high * 0.6], [x + 70 * (random() - 0.4), 250 - high]], [8, 5, 0.8]), i % 3 ? '#1b1450' : '#2c1f68', sh(x - 14, 0, x + 1, 0, '#e58f94', 0.55));
  }
}, 1);

/** The camera of 3.19 and 3.20: it goes a little nearer, and every blow shakes it. look(ctx) = look through it, put([x, y]) = where a point is then, k = how much larger everything is */
export function lensAt(t, plan) {
  const since = plan.hits.map((hit) => t - hit).filter((x) => x >= 0 && x < 0.5);
  const shake = since.length ? 9 * Math.exp(-since.at(-1) * 11) * Math.sin(since.at(-1) * 70) : 0;
  const k = 1 + 0.05 * s2(lin(plan.a, plan.hits[2], t));
  const [x, y] = [960 + shake, 700 + shake * 0.6];
  return {
    k,
    look(ctx) {
      ctx.translate(x, y);
      ctx.scale(k, k);
      ctx.translate(-960, -700);
    },
    put: (point) => [x + (point[0] - 960) * k, y + (point[1] - 700) * k],
  };
}
/** 3.19 and 3.20. show = what is drawn: { you, last = the block BOLTS after its blow } */
export function skipping(ctx, t, s, show = {}) {
  const plan = skipPlan(s);
  const hold = holdAt(t, plan);
  const lens = lensAt(t, plan);
  ctx.save();
  lens.look(ctx);
  if (show.sky !== false) skySunrise(ctx);
  withUnit(lens.k, () => {
    airfield(ctx, t);
    shadows(ctx, t, plan, hold);
    toy(ctx, t, plan, show);
    dust(ctx, t, plan);
    trail(ctx, t, plan);
    if (show.you !== false) you(ctx, t, hold, show.wood ?? 1, 0.42 * smooth(plan.up - 0.2, plan.up + 0.1, t) * (1 - smooth(plan.hits[0] - 0.62, plan.hits[0] - 0.3, t)));
    ctx.drawImage(grass('left', 5), -180, 868);
    ctx.drawImage(grass('right', 8), 1420, 884);
  });
  ctx.restore();
}

/** 3.20 without its sky and without the block BOLTS */
export const airfieldThings = (ctx, t, s) => skipping(ctx, t, s, { sky: false, last: false });
/** The way of the block BOLTS after its blow: middle on the screen, radius, tilt 0 = from the side … π/2 = its round face looks at us, spin */
export function boltsAt(t, plan) {
  const since = Math.max(0, t - plan.hits[2]);
  const [x, y, r, tilt] = glide(since, [[0, [TOWER_X, FLOOR - 86, 300, 0.11]], [0.14, [452, 700, 292, 0.4]], [0.34, [262, 470, 246, 0.95]], [0.6, [300, 300, 190, 1.45]], [0.9, [520, 300, 150, 1.5708]], [1.6, [760, 340, 124, 1.5708]]]);
  return { x, y, r, tilt: Math.min(1.5708, tilt), spin: -9 * since };
}

// ── 3.18 → 3.19 · the needle is the handle ──
export const needleIsAHammer = {
  k: 'fn', lead: 0.34, dur: 1.06,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const next = timesOf(s, '3.19', '3.20');
    const wood = smooth(0.34, 0.86, u);
    skipping(ctx, t, next, { wood });
    // the whole workbench lets go of the needle and falls
    const fall = lin(0.05, 0.64, u) ** 2 * 1420;
    if (fall < 1400) {
      const turn = -0.05 * lin(0.05, 0.64, u) ** 2;
      ctx.save();
      ctx.translate(0, fall);
      ctx.rotate(turn);
      form(ctx, (c) => c.rect(-400, -60, W + 800, 40), '#5f7fd0', sh(0, -16, 0, -60, '#dbe6ff', 0.8)); // the upper edge of the table top
      clipped(ctx, (c) => c.rect(-400, -24, W + 800, H + 200), (c) => stencils(c, t, s, { pinned: false, cast: 1 - lin(0, 0.18, u) }));
      ctx.restore();
      // in front of the table there is only the needle; above its edge you hold it already
      const edge = [[-400, -60], [W + 400, -60], [W + 400, H + 200], [-400, H + 200]].map(([x, y]) => [x * Math.cos(turn) - y * Math.sin(turn), fall + x * Math.sin(turn) + y * Math.cos(turn)]);
      clipped(ctx, (c) => {
        c.moveTo(...edge[0]);
        edge.slice(1).forEach((point) => c.lineTo(...point));
        c.closePath();
      }, (c) => hammer(c, REST.free, REST.angle, wood));
    }
    return undefined;
  },
};
