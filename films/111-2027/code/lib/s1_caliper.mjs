// 1.29 to 1.31 · A measuring bench for years. A long steel beam with a line for every month, two jaws as tall as a person, and three rings in a row:
// last year at Anthropic, your year and Jack Clark's. Outside testers put the caliper on them, one after the other.
import {
  art, blob, circlePts, clamp, form, H, halo, lin, limb, memo, mix, mixHex, personF, personS, plate, rgba, s2, scaled, sh, type, W, xo,
} from '../../../../bausatz/index.mjs';
import { breath, handShape } from '../../../../bausatz/person-parts.mjs';
import { smooth } from './passage.mjs';
import { CAST } from './people.mjs';
import { clarkS, hoopPath as hoop, onCircle, reachS, step, yearBand, YEAR_TONES as TONES } from './s1_teile.mjs';

const TURN = 2 * Math.PI;
export const caliperPlan = (s) => {
  const w = (phrase, nth, from) => s.T.G(phrase, nth, s.r(from) - 0.1);
  return {
    from: s.r('1.29'), company: w('company', 0, '1.29'), founded: w('co-founded', 0, '1.29'), outside: w('outside', 0, '1.29'), testers: w('testers', 0, '1.29'), measured: w('measured', 0, '1.29'), past: w('past', 0, '1.29'), found: w('found about', 0, '1.29'), about: w('about', 0, '1.29'), two: w('two years', 0, '1.29'), progress: w('progress', 0, '1.29'),
    even: s.r('1.30'), way: w('way', 0, '1.30'), off: w('off', 0, '1.30'), machines: w('machines', 0, '1.30'), still: w('still', 0, '1.30'), extra: w('extra', 0, '1.30'), and: w('and you', 0, '1.30'), didnt: w("didn't", 0, '1.30'),
    neither: s.r('1.31'), clark: w('Clark', 0, '1.31'), end: s.r('1.32'),
  };
};

// ── the bench. One year is 120 px thick, one month 10 px ──
const YEAR = 120;
const FLOOR = 930;
const HOLE = 300;
export const RINGS = [
  { x: 640, y: 590, inner: HOLE, outer: HOLE + 2 * YEAR, tone: 'cyan' },
  { x: 2230, y: 590, inner: HOLE, outer: HOLE + YEAR, tone: 'gold', name: 'YOU' },
  { x: 3500, y: 590, inner: HOLE, outer: HOLE + YEAR, tone: 'gold', name: 'JACK CLARK' },
];
/** Where the camera stands for each ring */
const STOPS = [0, 1440, 2710];
/** The light round ring i. k = its size, 1 = as it stands in the hall */
function ringGlow(ctx, i, x, y, k = 1, a = 1) {
  halo(ctx, x, y, 1.62 * RINGS[i].outer * k, TONES[RINGS[i].tone].glow, 0.62 * a, { grain: 0.5 });
}
/** Its metal: it is as deep as a tunnel, its far edge is smaller and nearer to the middle of the picture. hole = how large the opening is, flat 1 = seen straight from the front */
function ringMetal(ctx, i, x, y, { k = 1, hole = RINGS[i].inner * k, flat = 1, a = 1 } = {}) {
  const { inner, outer, tone } = RINGS[i];
  const { wall } = TONES[tone];
  if (a <= 0) return;
  ctx.save();
  if (a < 1) ctx.globalAlpha *= a;
  if (flat !== 1) { ctx.translate(x, y); ctx.scale(1, flat); ctx.translate(-x, -y); }
  if (hole > 1) {
    const [bx, by, back] = [mix(x, W / 2, 0.13), mix(y, 620, 0.13), hole * 0.87];
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, hole + 1, 0, TURN);
    ctx.clip();
    form(ctx, (c) => { c.rect(x - hole - 60, y - hole - 60, 2 * hole + 120, 2 * hole + 120); c.moveTo(bx + back, by); c.arc(bx, by, back, 0, TURN, true); c.closePath(); }, wall[0], sh(0, y - hole, 0, y + hole * 0.5, wall[1], 0.95), sh(0, y + hole + 10, 0, y + hole * 0.3, wall[2], 0.8));
    ctx.restore();
  }
  const half = (outer + 10) * k;
  if (hole < 0.995 * inner * k) { ctx.beginPath(); ctx.arc(x, y, (outer + 12) * k, 0, TURN); ctx.arc(x, y, Math.max(0.1, hole), 0, TURN, true); ctx.clip(); }
  ctx.drawImage(yearBand(tone, inner, outer), x - half, y - half, 2 * half, 2 * half);
  ctx.restore();
}
/** ring i with its middle at (x, y) on the screen. extra = how far the second year has lit up, title and name = how far its print is there */
function drawRing(ctx, i, x, y, { extra = 0, name = 1, title = 0 } = {}) {
  const { inner, outer, tone } = RINGS[i];
  const { ink } = TONES[tone];
  ringGlow(ctx, i, x, y);
  ringMetal(ctx, i, x, y);
  if (extra > 0) { // the second year climbs up on both sides of the first one and closes above it
    ctx.save();
    ctx.translate(x, y);
    if (extra < 0.995) { // a whole turn would be no arc at all
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, outer + 20, Math.PI / 2 - Math.PI * extra, Math.PI / 2 + Math.PI * extra);
      ctx.closePath();
      ctx.clip();
    }
    form(ctx, hoop(outer - 1, inner + YEAR), '#7fe3f6', sh(outer * 0.9, outer * 0.8, 0, 0, '#2aa9c9', 0.9), sh(-outer * 0.8, -outer * 0.9, 0, 0, '#e9feff', 0.95));
    form(ctx, hoop(inner + YEAR + 5, inner + YEAR), '#f4ffff');
    ctx.restore();
  }
  if (title > 0) arcText(ctx, 'THE PAST YEAR AT ANTHROPIC', x, y, inner + 40, title, { size: 52, sp: 3, color: ink });
  if (extra > 0) arcText(ctx, 'AN EXTRA YEAR', x, y, inner + YEAR + 38, lin(0.5, 0.85, extra), { size: 64, sp: 8, color: ink });
  if (name > 0 && RINGS[i].name) arcText(ctx, RINGS[i].name, x, y, inner + 34, name, { size: 74, sp: 8, color: ink });
}
/** Print on a ring that rises out of its hole */
export function arcText(ctx, text, x, y, radius, u, style) {
  if (u <= 0) return;
  ctx.save();
  ctx.globalAlpha *= s2(clamp(u * 1.5));
  onCircle(ctx, text, x, y, radius - 18 * (1 - xo(u)), -Math.PI / 2, style);
  ctx.restore();
}

// ── the hall: arches as far as you can see, and in each of them somebody stands in a year of their own ──
const wall = () => memo('wall of the measuring hall', () => plate(W + 1100, 960, (x, y) => clamp(y / 960 + 0.05 * Math.sin(x * 0.004)), [[0, '#0c0a34'], [0.5, '#1c1658'], [0.85, '#33256f'], [1, '#49308a']], { grain: 0.24, seed: 129 }));
const DIM = { coat: ['#2a1b58', '#d98f6a', '#170f3c'], skin: ['#5a3a5e', '#d98f6a', '#2c1b45'], legs: ['#1a1240', '#8a5a72', '#0f0a2c'], shoe: '#0f0a2c', hair: '#140d34', jaw: 1 };
const arch = (kind) => art(`arch with a year ${kind}`, 250, 760, (c) => {
  form(c, (q) => { q.moveTo(20, 760); q.lineTo(20, 125); q.arc(125, 125, 105, Math.PI, 0); q.lineTo(230, 760); q.closePath(); }, '#120e44', sh(0, 20, 0, 420, '#2b3690', 0.5));
  for (const [floor, turn] of [[330, kind], [640, kind + 1]]) {
    halo(c, 125, floor - 74, 150, '#ff9d5c', 0.42);
    c.save();
    c.translate(125, floor - 74);
    form(c, hoop(74, 53), '#a4603f', sh(52, 52, -10, -10, '#5d2c56', 0.9), sh(-52, -60, 10, 10, '#ffc27a', 0.95));
    c.restore();
    personF(c, 125, floor - 18, 84, { look: DIM, arms: turn % 2 ? 'pocket' : 'down', l: 1, r: 0.4, turn: turn % 2 ? 0.6 : -0.6, hair: ['short', 'bob', 'bun'][turn % 3] });
    form(c, (q) => q.rect(20, floor, 210, 15), '#38287a', sh(0, floor + 16, 0, floor + 2, '#120e44', 0.8), sh(0, floor - 2, 0, floor + 5, '#d98a6e', 0.6));
  }
}, 1.6);
function hall(ctx, cam) {
  ctx.drawImage(wall(), -40 - 0.2 * cam, 0);
  for (let i = -2; i < 14; i++) {
    const x = 120 + i * 300 - 0.32 * cam;
    if (x < -260 || x > W + 20) continue;
    ctx.drawImage(arch(((i % 6) + 6) % 6), x, 118, 250, 760);
  }
  form(ctx, (c) => c.rect(-20, FLOOR - 58, W + 40, H), '#241a62', sh(0, H + 30, 0, FLOOR - 40, '#0c0830', 0.95));
}
/** The slot in the floor in which a ring stands */
const footOf = (outer) => ({ y: FLOOR + 26, half: Math.sqrt(Math.max(0, outer ** 2 - (FLOOR + 26 - 590) ** 2)) + 34 });
/** How far the second year of the first ring can light up before any of it is seen: this part of the turn is under the floor */
const HIDDEN = Math.acos((footOf(RINGS[0].outer).y + 24 - RINGS[0].y) / (RINGS[0].inner + YEAR)) / Math.PI;
function slot(ctx, x, outer, tone, a = 1) {
  const { y, half } = footOf(outer);
  form(ctx, (c) => c.ellipse(x, y, half + 60, 40, 0, 0, TURN), '#0e0a34');
  halo(ctx, x, y + 40, half * 1.5, TONES[tone].glow, 0.75 * a, { flat: 0.2, grain: 0.7 });
  return { y, half };
}
function collar(ctx, x, { y, half }, tone) { // in front of the ring
  const { lit, glow } = TONES[tone];
  form(ctx, (c) => { c.moveTo(x - half, y); c.ellipse(x, y, half, 24, 0, Math.PI, 0, true); c.lineTo(x + half + 16, y + 26); c.ellipse(x, y + 26, half + 16, 30, 0, 0, Math.PI); c.closePath(); }, '#39358c', sh(0, y + 64, 0, y + 20, '#120d42', 0.95), sh(x - half, 0, x - half * 0.3, 0, lit, 0.5));
  form(ctx, limb(Array.from({ length: 33 }, (_, i) => { const a = Math.PI * (1 - i / 32); return [x + half * Math.cos(a), y + 24 * Math.sin(a)]; }), Array.from({ length: 33 }, () => 2.4), 60), glow);
}

// ── the caliper ──
const BEAM = { y: 742, high: 66 };
const STEEL = { base: '#a3aee8', lit: '#ffffff', dark: '#4c4a9e', deep: '#27236a', ink: '#141046' };
/** blur 0 … 1: while the camera runs, the month lines are not seen one by one. run = px by which its left end moves in one picture: that long is the blur in front of it */
function beam(ctx, cam, blur, begin = -20, run = 0) {
  const { y, high } = BEAM;
  if (begin - run > W + 20) return;
  const long = W + 40 - begin;
  if (run > 2) {
    for (let i = 0; i < 11; i++) {
      const down = y + 6 * (i + 0.5);
      const g = ctx.createLinearGradient(begin - run, 0, begin, 0);
      const colour = mixHex(mixHex(STEEL.base, STEEL.dark, 0.9 * lin(y + 12, y + high + 6, down)), STEEL.lit, 1 - lin(y - 6, y + 9, down));
      g.addColorStop(0, rgba(colour, 0));
      g.addColorStop(1, colour);
      ctx.fillStyle = g;
      ctx.fillRect(begin - run, y + 6 * i, run + 1, 6.4);
    }
  }
  form(ctx, (c) => c.rect(begin, y + high - 2, long, 26), rgba('#0a0630', 0.45));
  form(ctx, (c) => c.rect(begin, y, long, high), STEEL.base, sh(0, y + high + 6, 0, y + 12, STEEL.dark, 0.9), sh(0, y - 6, 0, y + 9, STEEL.lit, 1));
  form(ctx, (c) => c.rect(begin, y + high - 5, long, 5), STEEL.deep);
  ctx.save();
  ctx.globalAlpha *= 1 - 0.82 * blur;
  for (let i = Math.floor((cam - 940) / 10) - 2; i * 10 + 940 - cam < W + 20; i++) {
    const x = 940 + i * 10 - cam;
    if (x < Math.max(-10, begin + 6)) continue;
    const year = ((i % 12) + 12) % 12 === 0;
    form(ctx, (c) => c.rect(x - (year ? 2 : 1.1), y + 4, year ? 4 : 2.2, year ? 46 : i % 6 === 0 ? 30 : 19), STEEL.ink);
  }
  ctx.restore();
}
/** The jaw inside the hole: round, so that it touches in one point. x = that point */
function innerJaw(ctx, x) {
  const X = (dx) => x - dx;
  const path = (c) => {
    c.moveTo(X(30), BEAM.y + 92);
    blob(c, [[X(14), 742, 1], [X(3), 664], [X(0), 590], [X(8), 520], [X(34), 452], [X(62), 446], [X(78), 480], [X(94), 580], [X(136), 690], [X(164), 742, 1]], { close: false, move: false });
    c.lineTo(X(164), BEAM.y + 92);
    c.closePath();
  };
  form(ctx, path, STEEL.base, sh(X(150), 0, X(44), 0, STEEL.dark, 0.95), sh(X(-4), 0, X(16), 0, STEEL.lit, 1), sh(0, 860, 0, 690, STEEL.deep, 0.65));
  form(ctx, circlePts(X(82), 770, 21, 24), STEEL.deep, sh(X(100), 0, X(70), 0, '#8fe6ff', 0.6));
}
/** The jaw outside, with the slide and its plate. x = its flat edge. value 1 → 2 rolls, on 0 … 1 = the plate is written on, rolled = px the slide has run */
function outerJaw(ctx, x, { value, on, about, rolled }) {
  const X = (dx) => x + dx;
  const [left, top, wide, high] = [X(58), 540, 436, 196];
  form(ctx, (c) => { // the wheel that moves it
    const teeth = 28;
    for (let i = 0; i <= 2 * teeth; i++) { const a = rolled / 40 + (i / (2 * teeth)) * TURN; const r = i % 2 ? 43 : 38; c[i ? 'lineTo' : 'moveTo'](left + 90 + r * Math.cos(a), top + high + 88 + r * Math.sin(a)); }
    c.closePath();
  }, STEEL.dark, sh(left + 130, top + high + 130, left + 90, top + high + 80, STEEL.deep, 1), sh(left + 50, top + high + 60, left + 90, top + high + 100, STEEL.lit, 0.6));
  const path = (c) => {
    c.moveTo(X(0), top + high + 86);
    c.lineTo(X(0), 446);
    blob(c, [[X(0), 446, 1], [X(20), 432], [X(42), 446], [X(52), 480], [X(60), 540, 1]], { close: false, move: false });
    c.lineTo(left + wide - 16, top);
    c.arcTo(left + wide, top, left + wide, top + 16, 16);
    c.lineTo(left + wide, top + high + 70);
    c.arcTo(left + wide, top + high + 86, left + wide - 16, top + high + 86, 16);
    c.closePath();
  };
  form(ctx, path, STEEL.base, sh(0, top + high + 100, 0, top + 110, STEEL.dark, 0.95), sh(X(-4), 0, X(13), 0, STEEL.lit, 1), sh(0, top - 8, 0, top + 9, STEEL.lit, 0.85), sh(left + wide + 6, 0, left + wide - 14, 0, STEEL.deep, 0.5));
  const card = [left + 17, top + 18, wide - 34, high - 34, 9];
  form(ctx, (c) => c.roundRect(card[0] - 5, card[1] - 5, card[2] + 10, card[3] + 10, 12), STEEL.deep);
  form(ctx, (c) => c.roundRect(...card), '#fbf1dd', sh(0, top + high + 20, 0, top + 70, '#d5b9c4', 0.75));
  type(ctx, 'MEASURED', left + wide / 2, top + high + 48, { size: 36, font: 'sans', weight: 800, sp: 9, align: 'center', color: STEEL.ink }); // who measures stands on her back
  if (on <= 0) return;
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(...card);
  ctx.clip();
  const line = (text, shift) => type(ctx, text, left + wide / 2, top + 141 + shift, { size: 118, font: 'serif', sp: 1, align: 'center', color: '#1d1a58' });
  const roll = s2(clamp(value - 1));
  if (roll < 1) line('1 YEAR', -160 * roll + 160 * (1 - xo(on)));
  if (roll > 0) line('2 YEARS', 160 * (1 - roll) + 12 * about);
  if (about > 0) type(ctx, 'ABOUT', left + wide / 2, top + 56 - 30 * (1 - about), { size: 34, font: 'sans', weight: 800, sp: 8, align: 'center', color: '#16708c', a: s2(lin(0.42, 0.95, about)) }); // only when the old number has left the window
  ctx.restore();
}

// ── who measures ──
const OVERALL = { coat: ['#2a3a8c', '#9fe6ff', '#151a52'], skin: ['#a96f58', '#ffd9b4', '#54364e'], legs: ['#1d2766', '#7fc4e8', '#10133f'], shoe: '#0f1034', hair: '#1a1234', jaw: 1 };
const HELPER = { ...OVERALL, skin: ['#8a5644', '#ffcfa0', '#42283c'], hair: '#120d2c' };
/**
 * A tester from behind, with the print on the back. hold = where her hands go on the screen, on 0 … 1 = how far they have got there.
 * The arms are always drawn here, never by personF: with on = 0 they hang exactly like the ones of personF, so nothing jumps when they start to move
 */
function fromBehind(ctx, x, y, h, t, { turn = 0, lean = 0, hold = null, on = 0, ph = 0, amp = 0, l = 1, r = 0.5 }) {
  const unit = h / 1000;
  const shade = 0.7;
  const cycle = TURN * ph;
  const swing = amp * Math.sin(cycle);
  const [sway, drop, roll] = [lean - 11 * swing, amp * (7 - 15 * Math.abs(Math.sin(cycle))) - breath(t), 0.012 * swing]; // as in personF
  const torso = (draw) => scaled(ctx, x, y, unit, (c) => { c.translate(sway, drop); c.rotate(roll); draw(c); });
  const [coat, lit, dark] = OVERALL.coat;
  const arm = (c, side) => {
    const from = [side * 98, -768];
    const rest = [side * 134, -440 - side * 15 * amp * Math.cos(cycle - 0.3)];
    const goal = hold ? [(hold[0] - x) / unit - sway, (hold[1] + (side < 0 ? -34 : 44) - y) / unit - drop] : rest;
    const palm = [mix(rest[0], goal[0], on), mix(rest[1], goal[1], on)];
    const elbow = [mix(side * 138, mix(from[0], palm[0], 0.46) + side * 22, on), mix(-606, mix(from[1], palm[1], 0.5) + 46, on)];
    const way = mix(TURN / 4, side < 0 ? -0.3 : -0.75, on);
    const wrist = [palm[0] - 26 * Math.cos(way), palm[1] - 26 * Math.sin(way)];
    const outline = limb([from, elbow, wrist], [mix(47, 44, on), mix(45, 38, on), mix(31, 27, on)], 24);
    const outer = Math.max(...outline.map(([px]) => side * px));
    form(c, outline, step(coat, dark, on, 8), ...[
      on < 1 && sh(side * 40, -640, side * 160, -640, dark, shade * 0.9 * (1 - on)),
      on < 1 && sh(side * (outer + 22), elbow[1], side * (outer - 44), elbow[1] + 10, lit, (side < 0 ? l : r) * (1 - on)),
      on > 0 && sh(palm[0] + 47, 0, from[0], 0, '#59c8e4', 0.6 * on),
    ].filter(Boolean));
    handShape(c, OVERALL, ...palm, way, side, 1, 0);
  };
  if (on > 0) torso((c) => { arm(c, -1); arm(c, 1); });
  personF(ctx, x, y, h, { t, ph, amp, back: 1, look: OVERALL, hair: 'bun', turn, away: 0.75, lean, arms: 'none', l, r, shade, short: 1 });
  torso((c) => {
    const slips = mix(62, 150, smooth(0, 0.4, on)); // the left arm goes in front of her chest: her back covers more and more of it
    for (const side of slips < 149 ? [-1, 1] : [1]) {
      c.save();
      c.beginPath();
      const inner = side < 0 ? slips : 62;
      [[Math.max(inner, 88), -1100], [500, -1100], [500, 100], [inner, 100], [inner, -690], [Math.max(inner, 88), -735]].forEach(([px, py], i) => c[i ? 'lineTo' : 'moveTo'](side * px, py)); // the hood lies over the shoulders
      c.closePath();
      c.clip();
      arm(c, side);
      c.restore();
    }
    type(c, 'OUTSIDE', 0, -640, { size: 45, font: 'sans', weight: 800, sp: 2, align: 'center', color: '#f7ecd9' });
    type(c, 'TESTERS', 0, -588, { size: 45, font: 'sans', weight: 800, sp: 2, align: 'center', color: '#f7ecd9' });
  });
}

/** Where the jaws are, what the plate shows, where the camera is */
export function benchAt(t, p) {
  const [a, b, c] = RINGS;
  const right = (ring) => ring.x + ring.inner;
  const bounce = (from, size) => { const age = t - from; return age > 0 && age < 0.6 ? size * Math.exp(-9 * age) * Math.sin(34 * age) : 0; };
  const comes = smooth(p.founded - 0.2, p.testers + 0.05, t);
  const toYou = smooth(p.extra + 0.52, p.didnt - 0.16, t);
  const toClark = smooth(p.neither - 0.16, p.clark - 0.1, t);
  let left = mix(2230, right(a), comes);
  left = mix(left, right(b), toYou);
  left = mix(left, right(c), toClark);
  const one = smooth(p.measured + 0.02, p.past + 0.18, t); // closed, one year, two years, open while it travels, one year
  const two = smooth(p.found + 0.02, p.two + 0.03, t);
  let gap = mix(26, YEAR, one) + YEAR * two;
  gap = mix(gap, 2.1 * YEAR, smooth(p.extra + 0.4, p.extra + 0.7, t));
  gap = mix(gap, YEAR, smooth(p.didnt - 0.3, p.didnt + 0.03, t));
  gap += 0.62 * YEAR * smooth(p.neither - 0.24, p.neither + 0.02, t) * (1 - smooth(p.clark - 0.22, p.clark + 0.04, t));
  gap += bounce(p.two + 0.03, 7) + bounce(p.past + 0.18, 4) + bounce(p.didnt + 0.03, 7) + bounce(p.clark + 0.04, 7);
  const back = smooth(p.didnt - 0.36, p.didnt + 0.02, t);
  const cam = mix(mix(STOPS[0], STOPS[1], smooth(p.extra + 0.46, p.didnt - 0.04, t)), STOPS[2], smooth(p.neither - 0.22, p.clark + 0.02, t)) + 40 * lin(p.even - 1, p.didnt, t);
  return { left, right: left + gap, value: 1 + (two - back), on: lin(p.measured + 0.2, p.past + 0.08, t), about: s2(lin(p.about - 0.05, p.two + 0.05, t)) * (1 - s2(lin(p.didnt - 0.4, p.didnt - 0.15, t))), cam, toYou, toClark };
}

/** The hall with its rings. ring = false: the first ring is not there yet, only the hole for it, and lit = how much of its light already falls on the floor */
export function benchBehind(ctx, t, p, cam, ring = true, lit = 1) {
  hall(ctx, cam);
  const extra = t > p.still - 0.3 ? mix(HIDDEN, 1, smooth(p.still - 0.3, p.extra + 0.02, t)) : 0; // it comes up out of the floor
  const title = lin(p.from + 0.9, p.from + 1.5, t);
  RINGS.forEach(({ x, y, outer, tone }, i) => {
    if (x - cam < -outer - 700 || x - cam > W + outer + 700) return;
    const place = slot(ctx, x - cam, outer, tone, i || ring ? 1 : lit);
    if (!i && !ring) return;
    drawRing(ctx, i, x - cam, y, { extra: i ? 0 : extra, title: i ? 0 : title });
    foot(ctx, x - cam, place, outer, tone);
  });
}
/** The floor in front of a ring: it goes down into it */
function foot(ctx, x, place, outer, tone, lit = 1) {
  form(ctx, (c) => { c.rect(x - outer - 60, place.y, 2 * outer + 120, 400); }, '#171050', sh(0, 1140, 0, place.y, '#0a0628', 0.9));
  halo(ctx, x, place.y + 56, place.half * 1.7, TONES[tone].glow, 0.62 * lit, { flat: 0.17, grain: 0.7 });
  collar(ctx, x, place, tone);
}
/** What stands in front of the first ring while it comes: the edge of its hole in the floor, and the steel beam that slides in as soon as it stands */
export function benchFront(ctx, t, p, dx, lit) {
  const state = benchAt(t, p);
  const cam = state.cam - dx;
  const { x, outer, tone } = RINGS[0];
  foot(ctx, x - cam, footOf(outer), outer, tone, lit);
  benchTool(ctx, t, p, state, cam);
}
/** The caliper in front of the rings. off = px by which it has been pulled out of the picture to the right */
export function benchTool(ctx, t, p, state, cam, off = 0) {
  const pace = Math.abs(benchAt(t + 1 / 60, p).cam - benchAt(t - 1 / 60, p).cam);
  const slides = (time) => (W + 160) * (1 - smooth(p.from + 0.28, p.from + 1.36, time)); // at the beginning the beam comes in from the right
  const [slide, fast] = [slides(t), slides(t - 1 / 60) - slides(t + 1 / 60)];
  const settles = 1 - smooth(p.from + 0.95, p.from + 1.4, t); // its lines are there little by little
  beam(ctx, cam - off - slide, Math.max(settles, s2(lin(3, 16, pace + 0.2 * off))), off > 0 ? off - 70 : slide - 20, off > 0 ? 0 : 1.2 * fast);
  innerJaw(ctx, state.left - cam + off);
  outerJaw(ctx, state.right - cam + off, { ...state, rolled: state.right + off });
}
/** The hall as the camera sees it. dx = px by which everything is shifted */
export function bench(ctx, t, p, { ring = true, dx = 0 } = {}) {
  const state = benchAt(t, p);
  const cam = state.cam - dx;
  benchBehind(ctx, t, p, cam, ring);
  poster(ctx, t, p, cam);
  clarkAtBench(ctx, t, p, cam);
  benchTool(ctx, t, p, state, cam);
  people(ctx, t, p, cam, state);
  return state;
}

/** He stands between his ring and the beam: soon he will step into the ring */
export function clarkAtBench(ctx, t, p, cam) {
  const x = RINGS[2].x + 10 - cam;
  if (x > -200 && x < W + 200) clarkS(ctx, x, 1010, 590, clarkShrugs(t, p));
}

/** What he predicts, on a cardboard sign: at WAY OFF one of its strings tears */
function poster(ctx, t, p, cam) {
  const comes = smooth(p.even - 0.95, p.even - 0.04, t);
  const goes = lin(p.machines - 0.2, p.machines + 0.36, t);
  if (comes <= 0 || goes >= 1) return;
  const x = 1530 - cam;
  const y = mix(-330, 96, comes) + 1300 * goes * goes;
  const torn = t - p.way - 0.1;
  const settles = t - p.even + 0.04;
  const swing = torn > 0 ? 0.3 * (1 - Math.exp(-4.2 * torn) * Math.cos(9.5 * torn)) + 0.6 * goes : 0.012 * Math.sin(t * 2.2) * (1 - lin(-0.15, 0, torn));
  ctx.save();
  ctx.translate(x - 260, y + (settles > 0 ? 7 * Math.exp(-5 * settles) * Math.sin(17 * settles) : 0));
  form(ctx, limb([[0, -500], [0, 8]], [2.2, 2.2]), '#e6d2ea');
  ctx.rotate(swing);
  if (torn <= 0) form(ctx, limb([[520, -500], [520, 8]], [2.2, 2.2]), '#e6d2ea');
  else form(ctx, limb([[520, 8], [526 + 9 * Math.sin(t * 9), -34], [516 + 16 * Math.sin(t * 7), -76]], [2.2, 2.2, 1.5], 16), '#e6d2ea');
  form(ctx, [[-30, 0], [550, 0], [550, 226], [-30, 226]], '#f3e4cf', sh(0, 250, 0, 60, '#b795b8', 0.75), sh(-40, 0, 90, 0, '#ffffff', 0.6));
  type(ctx, '10 YEARS IN 1', 260, 122, { size: 104, font: 'serif', align: 'center', color: '#1d1a58' });
  type(ctx, "JACK CLARK'S PREDICTION", 260, 184, { size: 31, font: 'sans', weight: 800, sp: 3, align: 'center', color: '#8a3f6a' });
  ctx.restore();
}

function people(ctx, t, p, cam, state) {
  const { left } = state;
  // one walks into the picture and holds the jaw in the hole
  const comes = smooth(p.founded - 0.5, p.outside + 0.2, t);
  const ax = mix(560, 760, comes) - cam;
  if (ax > -260 && comes > 0) {
    const h = mix(1060, 640, comes);
    const y = mix(2240, 1172, comes);
    const holds = s2(lin(p.outside - 0.05, p.outside + 0.3, t)) * (1 - s2(lin(p.extra + 0.3, p.extra + 0.52, t)));
    const looks = smooth(p.past + 0.2, p.past + 0.5, t) * (1 - smooth(p.about, p.about + 0.4, t));
    fromBehind(ctx, ax, y, h, t, { turn: mix(0.35, 0.95, looks), lean: 7 * Math.sin(t * 1.4), ph: 2.6 * comes, amp: Math.sin(Math.PI * comes), hold: [left - cam - 74, 660], on: holds });
  }
  helper(ctx, t, p, state, cam);
  // you, in front of a year of your own
  const shrug = xo(lin(p.didnt + 0.02, p.didnt + 0.34, t));
  const yx = RINGS[1].x + 10 - cam;
  if (yx > -200 && yx < W + 200) personS(ctx, yx, 1010, 570, { t, look: CAST.you, flip: true, turn: 1, arms: 'open', act: shrug, nod: -0.3 * shrug + 0.2 * (1 - shrug), dip: -6 * Math.sin(Math.PI * shrug), l: 0.9, r: 0.9, shade: 0.8 });
}
/** How Clark stands in front of his ring */
export const clarkShrugs = (t, p) => ({ t, flip: true, arms: 'open', act: xo(lin(p.clark + 0.06, p.clark + 0.4, t)) * (1 - s2(lin(p.end - 0.55, p.end - 0.28, t))), nod: -0.2, l: 0.9, r: 0.9, shade: 0.8, wind: 0.05 });
/** The other tester pulls the slide along, and later runs with it. off = px he has pulled it out of the picture */
export function helper(ctx, t, p, { right, toYou, toClark }, cam, off = 0) {
  const pulls = clamp(Math.max(smooth(p.founded, p.founded + 0.4, t) * (1 - smooth(p.testers - 0.3, p.testers + 0.1, t)), smooth(p.found - 0.1, p.found + 0.15, t) * (1 - smooth(p.two, p.two + 0.3, t)), Math.sin(Math.PI * toYou) ** 0.5, Math.sin(Math.PI * toClark) ** 0.5, lin(0, 60, off)));
  const bx = right + 662 - cam + off;
  if (bx < -260 || bx > W + 460) return;
  const handle = [right + 534 - cam + off, 700];
  const looks = s2(lin(p.past + 0.2, p.past + 0.45, t)) * (1 - s2(lin(p.found - 0.12, p.found + 0.15, t)));
  form(ctx, limb([[handle[0] - 44, 700], [handle[0] + 10, 700]], [10, 10]), STEEL.dark, sh(0, 688, 0, 700, STEEL.lit, 0.8));
  reachS(ctx, bx, 1112, 620, { t, look: HELPER, ph: (right + off - 1550) / (0.6 * 620), amp: pulls, lean: 0.9 * pulls, l: 1, r: 0.45, shade: 0.75, turn: mix(1, -0.9, looks) }, { near: { to: handle, bend: 1, palm: Math.PI, thumb: 1, size: 1.1 }, far: { to: [handle[0] - 6, handle[1] + 34], bend: 1, palm: Math.PI, size: 1.05 } });
}

/** 1.29 to 1.31 */
export function caliper(ctx, t, s) {
  bench(ctx, t, caliperPlan(s));
}

/** The turbine that has just been made becomes the ring. from = { x, y, r, flat, disc(ctx, place) } of the disc, u 0 … 1 */
export function discBecomesRing(ctx, from, u) {
  const { x, y, inner, outer } = RINGS[0];
  const [cx, cy] = [mix(from.x, x, u), mix(from.y, y, u) - 70 * Math.sin(Math.PI * u)];
  const k = mix(from.r, outer, u) / outer;
  const flat = mix(from.flat, 1, s2(lin(0, 0.7, u)));
  const hole = inner * k * s2(lin(0.3, 0.9, u));
  const plain = s2(lin(0.45, 0.96, u));
  if (plain > 0) ringGlow(ctx, 0, cx, cy, k, plain);
  if (plain < 1) {
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(cx, cy, 2.2 * k * outer, 2.2 * k * outer, 0, 0, TURN);
    if (hole > 0.5) ctx.ellipse(cx, cy, hole, hole * flat, 0, 0, TURN, true);
    ctx.clip();
    from.disc(ctx, { x: cx, y: cy, r: k * outer, flat, a: 1 });
    ctx.restore();
  }
  ringMetal(ctx, 0, cx, cy, { k, hole, flat, a: plain });
}
/** How much of the ring's own light is there on the way, u as in discBecomesRing */
export const ringIsLit = (u) => s2(lin(0.45, 0.96, u));
