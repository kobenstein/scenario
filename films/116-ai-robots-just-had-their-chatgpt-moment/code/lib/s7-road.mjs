// 7.01 to 7.04: the tandem of the skeptic and the engineer, its road as a shelf full of lunch boxes, and yours, out of which the surprise jumps.
import { clamp, even, form, H, kf, lin, limb, mix, osc, q4, ring, s2, scaled, sh, spline, type, W, widthOf } from '../../../../bausatz/index.mjs';
import { arm, between, BOX, capsule, CAST, coil, coilOut, lunchbox, matter, other, oval, part, plank, put, SHELL, YOURS } from './signs.mjs';
import { sleeve } from './hook-parts.mjs';
import { armTo, INKED, puffs, shade, STEEL, withLegs, WOODS } from './s6.mjs';
import { flight } from './s6-fly.mjs';
import { dyed, paper, TRADES } from './s7.mjs';
import { land, roadY, shelfWall, THICK } from './s7-land.mjs';

const LAMP = [420, -420];

// ── the road ──
const ROAD = matter('#5b57a6', '#a9a2dc', '#36327c', '#ffffff');
const BOARD = { y: 690, thick: 44 };
/** The outline of the road, on its way into the shelf board with v 0..1 */
function band(v) {
  const xs = Array.from({ length: 70 }, (_, i) => -140 + i * 32);
  return xs.map((x) => [x, mix(roadY(x), BOARD.y, v)]).concat(xs.reverse().map((x) => [x, mix(roadY(x) + THICK, BOARD.y + BOARD.thick, v)]));
}
/** The empty road, as 6.30 sees it over the edge of its table */
export const roadAhead = (ctx) => { form(ctx, put(band(0), [0, 26]), 'rgba(90,82,150,.16)'); part(ctx, band(0), ROAD, [300, -900], { edge: 0.02, wrap: 0.3 }); };
/** A word set into the side of the road, letter by letter. shown = [0..1 for every letter] */
function onRoad(ctx, word, from, size, shown) {
  let x = from;
  [...word].forEach((letter, i) => {
    const wide = widthOf(ctx, letter, { size }) + size * 0.045;
    const way = Math.atan2(roadY(x + wide) - roadY(x), wide);
    const middle = x + (wide / 2) * Math.cos(way);
    const on = shown(i);
    if (on > 0) scaled(ctx, middle, roadY(middle) + THICK * 0.5, 1, (c) => {
      type(c, letter, 3, size * 0.34 + 4 + 40 * (1 - on), { size, align: 'center', color: '#36327c', a: on });
      type(c, letter, 0, size * 0.34 + 40 * (1 - on), { size, align: 'center', color: '#fff8e8', a: on });
    }, way);
    x += wide * Math.cos(way);
  });
}

// ── the tandem ──
const WHEEL = 112;
const BASE = 620; // from hub to hub
const SEATS = [[118, -337], [398, -337]];
const CRANKS = [[176, -112], [456, -112]];
const BARS = [[318, -440], [584, -446]];
const FRAME = dyed('#4aa3b8');
const RIDER = 600;
/** They come into the picture only when the table of 6.30, at which both still stand, has left it */
const riding = (t, s) => kf(t, [[s.w('trust') + 0.02, -800], [s.w('timing') - 0.05, 330], [s.w('timing') + 0.75, 420, (u) => 1 - (1 - u) ** 2.4], [s.b, 640, (u) => u * u * (1.6 - 0.6 * u)], [s.b + 0.7, 1160]]);
function spokes(c, x, turn) {
  c.save();
  c.translate(x, -WHEEL);
  c.rotate(turn);
  for (let i = 0; i < 12; i++) form(c, put(plank(8, -1.5, WHEEL - 22, 3), [0, 0], (i / 12) * 2 * Math.PI), '#a9a2dc');
  c.restore();
  form(c, oval([x, -WHEEL], 13), '#5b57a6');
}
function tandem(ctx, t, s, x) {
  const ahead = (from) => { let to = from + BASE; for (let i = 0; i < 8; i++) to += (BASE - Math.hypot(to - from, roadY(to) - roadY(from))) * 0.7; return to; };
  const front = ahead(x);
  const way = Math.atan2(roadY(front) - roadY(x), front - x);
  const brake = lin(s.w('timing') - 0.1, s.w('timing') + 0.05, t) * (1 - lin(s.w('direction') - 0.6, s.w('direction') - 0.2, t));
  const turn = x / WHEEL;
  const pedal = x / 96;
  scaled(ctx, x, roadY(x), 1, (c) => {
    const lamp = [LAMP[0] - x + 300, LAMP[1] - roadY(x)];
    // wheels: a pale disc, so that the paper shines through
    for (const hub of [0, BASE]) {
      form(c, oval([hub, -WHEEL], WHEEL - 8), 'rgba(255,253,245,.72)');
      spokes(c, hub, turn);
      ring2(c, hub, lamp);
    }
    const legs = [0, 1].map((i) => { // [far, near]
      const angle = pedal + (i ? 0 : Math.PI);
      return CRANKS.map(([px, py]) => [px + 42 * Math.cos(angle), py + 42 * Math.sin(angle)]);
    });
    for (const [i, [px, py]] of CRANKS.entries()) part(c, capsule([px, py], legs[0][i], 7, 6), { ...STEEL, ground: STEEL.dark }, lamp);
    const hubs = [[0, -WHEEL], [BASE, -WHEEL]];
    const tops = SEATS.map(([sx, sy]) => [sx + 8, sy + 38]);
    const head = [560, -360];
    const tube = (a, b, r = 11) => part(c, capsule(a, b, r, r), FRAME, lamp, { edge: 0.12 });
    tube(hubs[0], tops[0], 8);
    tube(hubs[0], CRANKS[0], 8);
    tube(tops[0], CRANKS[0]);
    tube(tops[1], CRANKS[1]);
    tube(tops[0], [head[0], head[1] + 34]);
    tube(CRANKS[0], CRANKS[1]);
    tube(CRANKS[1], [head[0] + 8, head[1] + 62]);
    tube([head[0], head[1] - 8], hubs[1], 10);
    for (const [i, [bx, by]] of BARS.entries()) {
      const foot = i ? head : [tops[1][0] - 30, tops[1][1] + 6];
      part(c, limb(spline([foot, [bx - 26, by + 26], [bx, by]], 12), [7, 7, 8]), STEEL, lamp);
    }
    // the riders: the skeptic brakes behind, she steers
    [CAST.brooks, other(4)].forEach((who, i) => {
      const [sx, sy] = SEATS[i];
      const size = RIDER / 1000;
      const foot = [sx, sy + 0.478 * RIDER];
      const feet = legs.map((at) => ({ at: [(at[i][0] - 8 - foot[0]) / size, (at[i][1] - 22 - foot[1]) / size], turn: 0.18 * Math.sin(pedal) }));
      const back = i ? 0 : 0.16 * brake;
      const lean = (i ? 0.2 : 0.16) - back;
      const shoulder = [-10 + 262 * Math.sin(lean), -478 - 270 * Math.cos(lean)];
      const [bx, by] = BARS[i];
      const reach = { from: shoulder, lamp, bend: 1, pose: 'closed', thick: 1 };
      armTo(c, [...foot, RIDER], who, [bx - 22, by - 6], { ...reach, dim: 0.5 });
      part(c, even([[sx - 46, sy + 4], [sx - 30, sy - 8], [sx + 40, sy - 2], [sx + 62, sy + 8], [sx + 20, sy + 18], [sx - 30, sy + 20]], 40, 0.5), INKED, lamp);
      withLegs(c, [...foot, RIDER], who, feet, { lamp, t, knee: 1, arms: 'none', bow: lean, nod: i ? -0.1 : 0.1 * brake, wind: 0.5 * (1 - brake) });
      armTo(c, [...foot, RIDER], who, [bx - 12, by - 2], reach);
      part(c, capsule([bx - 20, by + 2], [bx + 34, by - 2], 9, 8), INKED, lamp);
      if (!i) part(c, capsule([bx + 12, by + 10], [bx + 52, by + 26 - 14 * brake], 5, 4), STEEL, lamp);
    });
    for (const [i, [px, py]] of CRANKS.entries()) {
      part(c, oval([px, py], 28), STEEL, lamp, { edge: 0.1 });
      part(c, capsule([px, py], legs[1][i], 8, 6), STEEL, lamp);
    }
    // the brake blocks bite into the rear wheel
    if (brake > 0) part(c, plank(WHEEL * 0.55, -WHEEL * 2 + 8 + 10 * (1 - brake), 46, 18, 5), INKED, lamp);
  }, way);
  const since = t - s.w('timing');
  for (const [i, delay] of [0, 0.14, 0.3, 0.46].entries()) puffs(ctx, riding(s.w('timing') + delay, s) - 40, roadY(200) - 14, 52, since - delay, { seed: i, colour: '#c9bfe8', a: 0.75, long: 0.8 });
}
function ring2(c, x, lamp) {
  c.save();
  c.beginPath();
  c.arc(x, -WHEEL, WHEEL + 2, 0, 2 * Math.PI);
  c.arc(x, -WHEEL, WHEEL - 15, 0, 2 * Math.PI, true);
  c.clip();
  part(c, oval([x, -WHEEL], WHEEL), INKED, lamp, { edge: 0.04 });
  c.restore();
}
/** v 0..1 = the road stretches out and becomes the board of the shelf */
function road(ctx, t, s, v = 0) {
  land(ctx, t, { drift: Math.max(0, riding(t, s)), fall: v });
  const words = 1 - lin(0, 0.22, v);
  if (v < 1) tandem(ctx, t, s, riding(t, s) + 1500 * lin(0, 0.8, v) ** 2);
  const lights = v ? between(ROAD, WOODS.pale, s2(lin(0.15, 0.85, v))) : ROAD;
  form(ctx, put(band(v), [0, 26]), 'rgba(90,82,150,.16)');
  part(ctx, band(v), lights, [300, -900], { edge: 0.02, wrap: 0.3 });
  if (words <= 0) return;
  ctx.save();
  ctx.globalAlpha *= words;
  const timing = (i) => s2(lin(s.w('timing') - 0.08 + i * 0.04, s.w('timing') + 0.14 + i * 0.04, t));
  const direction = (i) => s2(lin(s.w('direction') - 0.16 + i * 0.05, s.w('direction') + 0.08 + i * 0.05, t));
  onRoad(ctx, 'TIMING', 150, 152, timing);
  onRoad(ctx, 'DIRECTION', 1000, 152, direction);
  ctx.restore();
}

// ── 7.03: the shelf ──
const PITCH3 = 312;
const ROW = [['helmet', BOX.plum], ['chef', BOX.slate], ['broom', BOX.petrol], [null, BOX.yours], ['wrench', BOX.apricot], ['scissors', BOX.lilac]];
const LOWER = [['book', BOX.indigo], ['wrench', BOX.lilac], ['chef', BOX.apricot], ['helmet', BOX.petrol], ['broom', BOX.plum], ['scissors', BOX.slate]];
const spotOf = (i) => 184 + i * PITCH3;
const MINE = [spotOf(3), BOARD.y - 4, 264];
const seeker = (t, s) => kf(t, [[s.a - 0.1, 1500], [s.a + 0.75, 330, s2], [s.w('jobs') + 0.1, 640, s2], [s.w('first') + 0.12, spotOf(3), s2]]);
/** arrive 0..1 = the boxes land on the board, one after the other */
function boxes(ctx, t, s, arrive = 1) {
  const x = seeker(t, s);
  const landed = (i) => q4(lin(0.25 + i * 0.07, 0.62 + i * 0.07, arrive));
  const low = lin(0.3, 1, arrive);
  if (low > 0) {
    ctx.save();
    ctx.translate(0, 460 * (1 - q4(low)));
    LOWER.forEach(([sign, light], i) => lunchbox(ctx, spotOf(i) - 60, 1086, 250, { light, lamp: LAMP, mark: (c) => TRADES[sign](c, [-300, -400]) }));
    form(ctx, plank(-140, BOARD.y + BOARD.thick, W + 280, 190), null, sh(0, BOARD.y + BOARD.thick, 0, BOARD.y + 200, '#5a5296', 0.62));
    ctx.restore();
  }
  ROW.forEach(([sign, light], i) => {
    const down = landed(i);
    if (down <= 0) return;
    const near = Math.exp(-(((spotOf(i) - x) / 150) ** 2)) * lin(s.a - 0.1, s.a + 0.2, t);
    const chosen = i === 3 ? s2(lin(s.w('first') - 0.1, s.w('first') + 0.12, t)) : 0;
    lunchbox(ctx, spotOf(i), BOARD.y - 4 - 700 * (1 - down), MINE[2], { light, lamp: LAMP, angle: 0.016 * near * Math.sin(t * 24), lift: 6 * chosen * Math.abs(Math.sin((t - s.w('first')) * 8)), mark: sign && ((c) => TRADES[sign](c, [-300, -400])) });
  });
  return x;
}
function shelf(ctx, t, s) {
  shelfWall(ctx);
  form(ctx, put(band(1), [0, 26]), 'rgba(90,82,150,.16)');
  part(ctx, band(1), WOODS.pale, [300, -900], { edge: 0.02, wrap: 0.3 });
  boxes(ctx, t, s);
  searching(ctx, t, s);
}
function searching(ctx, t, s, there = 1) {
  const x = seeker(t, s);
  const found = s2(lin(s.w('first') - 0.1, s.w('first') + 0.14, t));
  const hand = [x + 190, mix(206, 236, found) + 14 * Math.sin(t * 5) * (1 - found) - 700 * (1 - there)];
  shade(ctx, oval([x - 10, BOARD.y - 268], 120, 14), 0.28 * there);
  arm(ctx, [hand[0] + 760, hand[1] - 700], hand, { bend: -1, pose: found > 0.5 ? 'point' : 'hover', angle: mix(2.75, 2.2, found) }, { who: SHELL.day, lamp: [300, -500], upper: 520, fore: 560, thick: 2.7, palm: 1.7, mirror: true, light: { wrap: 0.5, edge: 0.05 } });
}
const roadToShelf = (next) => ({
  k: 'fn', lead: 0.45, dur: 1.05,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return void before(ctx);
    if (u >= 1) return void after(ctx);
    road(ctx, t, s, s2(lin(0, 0.62, u)));
    boxes(ctx, t, next.s, u);
    searching(ctx, t, next.s, q4(lin(0.35, 1, u)));
  },
});

// ── 7.04: how often does it surprise you ──
const BOX4 = [800, 992, 640];
const RIM = BOX4[1] - 0.6 * BOX4[2];
const FLAG = { w: 740 };
const springTop = (t, s) => RIM - mix(40, 372, coilOut(t, s.w('surprise') - 0.03, { freq: 1.9, damp: 3.6 }));
const shut4 = (t, s) => t < s.w('surprise') - 0.14;
function surprise(ctx, t, s) {
  paper(ctx, { key: 'close to your box', light: (x, y) => 1.08 - 0.34 * Math.hypot((x - 1050) / 1300, (y - 260) / 900) ** 1.4 });
  form(ctx, plank(-140, 940, W + 280, 300), '#dccfe4', sh(400, 940, 1500, 1080, '#fff6e6', 0.8));
  const [x, y, w] = BOX4;
  const press = lin(s.w('simple') - 0.3, s.w('surprise') - 0.14, t); // something pushes from within
  const beats = [s.w('simple') + 0.1, s.w('often') - 0.1, s.w('work') + 0.05];
  const jump = shut4(t, s) ? beats.reduce((sum, start, i) => sum + (t > start ? Math.exp(-7 * (t - start)) * Math.abs(Math.sin((t - start) * 13)) * (0.5 + 0.35 * i) : 0), 0) : 0;
  const open = shut4(t, s) ? 0 : 0.86 * (1 - Math.exp(-15 * (t - s.w('surprise') + 0.16))) + 0.05 * ring(t - s.w('surprise'), 3, 5);
  const top = springTop(t, s);
  const wave = ring(t - s.w('surprise'), 2.2, 2.2) + 0.12 * osc(t, 0.7, 0);
  const tip = [x + 26 * wave, top];
  lunchbox(ctx, x, y, w, {
    lamp: LAMP, open, lift: 60 * jump, angle: 0.03 * jump * Math.sin(t * 40) + 0.012 * press * Math.sin(t * 26) * (open ? 0 : 1),
    inside: (c) => {
      const k = w / 100;
      coil(c, [0, 10], [(tip[0] - x) / k, (top - RIM) / k], 16, { turns: 8, wire: 4.4, lamp: [-60, -140] });
      part(c, oval([(tip[0] - x) / k, (top - RIM) / k - 1], 17, 5), dyed('#e0a63c'), [-60, -140], { edge: 0.1 });
    },
  });
  if (open > 0 && open < 0.62) lidGrip(ctx, x, y, w, open);
  if (open > 0) flag(ctx, tip, t, s, wave);
  hand4(ctx, t, s, open);
}
/** The grip of the box goes up and over with the lid, which the lunch box itself leaves out */
function lidGrip(ctx, x, y, w, open) {
  const flat = 1 - s2(lin(0.1, 0.62, open));
  const top = -63 - 34 * Math.sin(open * 1.9) - 17 * Math.cos(open * 1.9);
  scaled(ctx, x, y, w / 100, (c) => {
    const bow = [[-15, 0], [-13, -12], [0, -15], [13, -12], [15, 0]].map(([gx, gy]) => [gx, top - 6 * flat + gy * flat]);
    part(c, limb(spline(bow, 20), [2.4, 3.4, 4, 3.4, 2.4].map((wide) => wide * mix(0.5, 1, flat)), 40), INKED, [-60, -140], { edge: 0.16 });
  });
}
function flag(ctx, [x, y], t, s, wave) {
  const out = s2(lin(s.w('surprise') - 0.08, s.w('surprise') + 0.3, t));
  if (out <= 0) return;
  const high = 176;
  const foot = [x, y - 4];
  const tip = [x + 0.12 * high * wave, y - high - 20];
  part(ctx, capsule(foot, tip, 7, 6), INKED, LAMP);
  const lines = [[], []];
  for (let i = 0; i <= 24; i++) {
    const share = i / 24;
    const dy = 13 * share * Math.sin(share * 7 - t * 8);
    lines[0].push([tip[0] + share * FLAG.w * out, tip[1] + 6 + dy]);
    lines[1].push([mix(foot[0], tip[0], 0.14) + share * FLAG.w * out, foot[1] - 22 + dy]);
  }
  const cloth = lines[0].concat([[lines[0][24][0] - 46 * out, (lines[0][24][1] + lines[1][24][1]) / 2]], lines[1].reverse());
  shade(ctx, put(cloth, [16, 22]), 0.2);
  part(ctx, cloth, matter('#4a4796', '#8f89d4', '#2b2a68', '#ffffff'), LAMP, { edge: 0.03 });
  const size = 150;
  let at = tip[0] + 34;
  ctx.save();
  ctx.beginPath();
  ctx.rect(tip[0], -20, FLAG.w * out - 40, H);
  ctx.clip();
  for (const letter of 'SURPRISE') {
    const share = (at - tip[0]) / FLAG.w;
    type(ctx, letter, at, tip[1] + 148 + 13 * share * Math.sin(share * 7 - t * 8), { size, color: '#fff6de' });
    at += widthOf(ctx, letter, { size }) + 4;
  }
  ctx.restore();
}
function hand4(ctx, t, s, open) {
  const [x, , w] = BOX4;
  const come = s2(lin(s.w('how') - 0.2, s.w('often') + 0.2, t));
  const away = s2(lin(s.w('surprise') + 0.02, s.w('surprise') + 0.5, t));
  const lid = [x + 0.5 * w - 6, RIM + 24 - 170 * clamp(open)];
  const wrist = [mix(mix(1980, lid[0] + 118, come), 1420, away), mix(mix(1010, lid[1] - 34, come), 720 + 8 * osc(t, 0.5, 0), away)];
  if (come <= 0) return;
  sleeve(ctx, [wrist[0] + 660, 1240], wrist, { who: YOURS, wide: [118, 74], size: 1.36, bend: 1, long: [420, 400], pose: away > 0.4 ? 'reach' : 'pinch', flip: true, turn: 0.1, lamp: LAMP });
}
const intoMine = {
  k: 'fn', lead: 0.36, dur: 0.95,
  fn(ctx, u, before, after) {
    const size = MINE[2] / BOX4[2];
    const r = 340;
    flight(ctx, u, before, after, { a: [MINE[0], MINE[1] - 0.43 * MINE[2], r * size], b: [BOX4[0], BOX4[1] - 0.43 * BOX4[2], r], m: [880, 640, r * 1.05], edge: (q) => even(plank(-q, -0.86 * q, 2 * q, 1.7 * q, q * 0.3), 60) });
  },
};

export default (T, boxToSprings) => [
  { id: '7.01', draw: road, out: roadToShelf },
  { id: '7.03', draw: shelf, out: intoMine },
  { id: '7.04', draw: surprise, out: boxToSprings },
];
