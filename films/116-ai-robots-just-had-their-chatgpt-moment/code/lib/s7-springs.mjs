// 7.05 to 7.07, one long picture: a laid table in a hall, and under every plate sits a spring. The robot walks along it and holds down one after the other, until one is too much and flings its plate away.
// First the second gets away, then the sixth, then the fifty-second: 1 plate, 5 plates, 51 plates held, all to one scale.
import { art, clamp, form, H, kf, lin, mix, q4, ring, s2, scaled, sh, W } from '../../../../bausatz/index.mjs';
import { between, capsule, card, CHINA, coil, coilOut, label, labelWidth, matter, oval, part, plank, put, robotS, SHELL } from './signs.mjs';
import { INKED, shade, wall } from './s6.mjs';
import { flight } from './s6-fly.mjs';
import { dyed, INK7, springOf } from './s7.mjs';

const LAMP = [1500, -500];
const LAST = 54; // places on the long table
const REACH = 51; // that many it holds down in the end, about seven minutes at 8 seconds each

// ── the look along the table: k = px from plate to plate, x = where plate 1 is, line = where the plates stand ──
const START = { k: 190, x: 640, line: 716 };
const FIVE = { k: 142, x: 400, line: 726 };
const WIDE = { k: 32.6, x: 150, line: 770 };
function between2(a, b, u) {
  const k = a.k * (b.k / a.k) ** u;
  const share = (k - a.k) / (b.k - a.k);
  return { k, x: mix(a.x, b.x, share), line: mix(a.line, b.line, share) };
}
function viewAt(t, s) {
  const steps = [[grows(s) - 0.1, grows(s) + 1.25, START, WIDE], [s.r('7.07') - 0.5, s.r('7.07') + 0.12, WIDE, START], [flung(2, s) + 0.36, flung(2, s) + 1.0, START, FIVE], [pressed(6, s) - 0.16, pressed(REACH, s) - 0.1, FIVE, WIDE]];
  let view = START;
  for (const [from, to, a, b] of steps) if (t >= from) view = between2(a, b, s2(lin(from, to, t)));
  return view;
}
const xOf = (view, n) => view.x + (n - 1) * view.k;
const fullOf = (k) => 116 + 0.44 * k; // how high a free spring stands
const lowOf = (k) => 9 + 0.13 * k; // and a pressed one

// ── when what happens to plate n ──
const grows = (s) => s.w('longer') - 0.12;
/** How many places long the table is */
const longAt = (t, s) => mix(5.62, LAST + 0.62, s2(lin(grows(s), s.w('more') + 0.1, t)));
/** When the table has grown as far as place n */
function grown(n, s) {
  let [from, to] = [grows(s), s.w('more') + 0.1];
  for (let i = 0; i < 18; i++) {
    const half = (from + to) / 2;
    if (longAt(half, s) < n + 0.5) from = half;
    else to = half;
  }
  return to;
}
const popped = (n, s) => (n <= 3 ? s.w('number') - 0.3 + 0.36 * (n - 1) : grown(n, s) + 0.06);
const FAILS = [2, 6, REACH + 1];
function flung(n, s) {
  if (n === 2) return s.w('jump') + 0.04;
  if (n === 6) return s.w('handle') + 0.24;
  return s.w('on') + 0.06;
}
function pressed(n, s) {
  if (n <= 1) return s.w('every') - 0.02;
  if (n <= 5) return mix(flung(2, s) + 0.74, flung(6, s) - 0.2, (n - 2) / 3);
  if (n > REACH) return 1e9;
  return mix(flung(6, s) + 0.62, flung(REACH + 1, s) - 0.12, ((n - 6) / (REACH - 6)) ** 0.7);
}
/** Where the hand is: [over which plate, with a share, and how high, 0 = on a pressed plate, 1 = on a free one] */
function handOn(t, s) {
  const [one, two, five, six, end] = [pressed(1, s), pressed(2, s), pressed(5, s), pressed(6, s), pressed(REACH, s)];
  const [oh, ah, no] = FAILS.map((n) => flung(n, s));
  if (t < two) {
    const tap = popped(1, s);
    return [
      kf(t, [[one + 0.12, 1], [oh - 0.02, 2, s2], [oh + 0.2, 1.1, q4], [two - 0.3, 1.2], [two, 2, s2]]),
      kf(t, [[s.a + 0.1, 0.5], [tap, 0], [tap + 0.16, 1.5, q4], [one - 0.3, 1.45], [one, 0, s2], [one + 0.1, 0], [oh - 0.14, 1.25, s2], [oh, 0.72], [oh + 0.2, 2.1, q4], [two - 0.3, 1.9], [two, 0, s2]]),
    ];
  }
  if (t < five) {
    const at = 2 + 3 * lin(two, five, t);
    return [at, 1.2 * (1 - Math.abs(2 * (at % 1) - 1) ** 3)];
  }
  if (t < six) return [kf(t, [[five + 0.02, 5], [ah - 0.02, 6, s2], [ah + 0.2, 5, q4], [six - 0.28, 5.1], [six, 6, s2]]), kf(t, [[five, 0], [ah - 0.12, 1.2, s2], [ah, 0.72], [ah + 0.2, 2.2, q4], [six - 0.28, 1.9], [six, 0, s2]])];
  if (t < end) return [6 + (REACH - 6) * lin(six, end, t) ** (1 / 0.7), 0];
  return [kf(t, [[end, REACH], [no - 0.01, REACH + 1], [no + 0.24, REACH - 1.2, q4]]), kf(t, [[end, 0.1], [no, 0.6], [no + 0.24, 1.5, q4]])];
}
/** How high its spring stands, 0 = flat, 1 = free */
function upAt(n, t, s) {
  const free = coilOut(t, popped(n, s), { freq: 2.3, damp: n <= 3 ? 3.4 : 4.6 });
  const down = lin(pressed(n, s) - 0.08, pressed(n, s) + 0.02, t);
  const away = FAILS.includes(n) ? 0.42 * ring(t - flung(n, s), 3.4, 4) - 0.28 * lin(flung(n, s) - 0.1, flung(n, s), t) * (t < flung(n, s) ? 1 : 0) : 0;
  return (free + away) * (1 - down) + 0.05 * down * ring(t - pressed(n, s), 6, 14);
}

// ── one place ──
const plateFace = () => art('spring plate', 260, 260, (c) => {
  c.translate(130, 130);
  part(c, oval([0, 0], 118), CHINA, [260, -420], { edge: 0.03, wrap: 0.34 });
  part(c, oval([0, 0], 82), CHINA, [-260, 420], { edge: 0.02, wrap: 0.2, dark: 0.45 });
}, 1.6);
function dishOn(ctx, x, y, r, flat, tilt = 0) {
  scaled(ctx, x, y, r / 118, (c) => {
    form(c, put(oval([0, 0], 118, 118 * flat), [0, 13]), CHINA.dark);
    c.scale(1, flat);
    c.drawImage(plateFace(), -130, -130, 260, 260);
  }, tilt);
}
function placeAt(ctx, x, line, k, n, { up = 0, bare = false, t = 0 }) {
  const tall = Math.max(4, mix(lowOf(k), fullOf(k), up));
  const lean = clamp(up, 0, 1) * 0.05 * Math.sin(t * 5.6 + n * 2.3);
  shade(ctx, oval([x - 0.07 * k, line + 0.03 * k], 0.42 * k, 0.1 * k), 0.36);
  springOf(ctx, x, line, 0.3 * k, tall, { angle: lean });
  if (!bare) dishOn(ctx, x + tall * Math.sin(lean), line - tall * Math.cos(lean), 0.43 * k, 0.24, lean);
}
/** The plate that got away: up, over and over, and out of the picture */
function plateAway(ctx, view, n, t, s) {
  const since = t - flung(n, s);
  if (since < 0 || since > 1.6) return;
  const far = n > REACH;
  const [vx, vy, g] = far ? [-760, 860, 1500] : [n === 2 ? 760 : 620, 1720, 2300];
  const size = 0.43 * Math.max(view.k, 60 * lin(0, 0.3, since)) * (1 + (far ? 1.7 : 0.5) * since);
  const turn = since * 9;
  dishOn(ctx, xOf(view, n) + vx * since, view.line - fullOf(view.k) - vy * since + 0.5 * g * since * since, size, 0.24 + 0.72 * Math.abs(Math.sin(turn * 0.8)), 0.6 * Math.sin(turn * 0.5));
}

// ── the hall ──
const HALL = [[0, '#8d80bf'], [0.45, '#b3a3d2'], [0.8, '#d3c0dc'], [1, '#ecd9dd']];
const DEEP = 0.72; // how large the far wall is next to the table
/** Tall windows on a garden in the morning. They pass slower than the table when the look goes along */
function hall(ctx, { k, x, line }) {
  wall(ctx, 'spring hall', (px, py) => 0.3 + 0.62 * Math.exp(-((Math.hypot(px - 1500, py - 420) / 1150) ** 2)), HALL, { grain: 0.14 });
  const unit = DEEP * k;
  const middle = 1 + (960 - x) / k;
  const foot = line + 1.08 * k;
  form(ctx, plank(-20, foot, W + 40, H - foot + 20), '#a78fbd', sh(0, foot, 0, foot + 300, '#d9bdc6', 0.75));
  form(ctx, plank(-20, foot - 0.34 * unit, W + 40, 0.34 * unit), '#8b7cb8');
  for (let i = -2; i < 12; i++) {
    const mid = 960 + (5.1 + 8 * i - middle) * unit;
    const half = 2 * unit;
    if (mid + 6 * unit < 0 || mid - 6 * unit > W) continue;
    // its light on the floor
    form(ctx, [[mid - half, foot + 0.2 * unit], [mid + half, foot + 0.2 * unit], [mid + half - 3.4 * unit, foot + 7 * unit], [mid - half - 4.4 * unit, foot + 7 * unit]], 'rgba(255,232,204,.2)');
    const sill = foot - 1.5 * unit;
    const top = sill - 17 * unit;
    const outline = [[mid - half, sill], ...Array.from({ length: 25 }, (_, a) => [mid - half * Math.cos((a / 24) * Math.PI), top - half * Math.sin((a / 24) * Math.PI)]), [mid + half, sill]];
    form(ctx, outline.map(([px, py]) => [mid + (px - mid) * 1.13, py - (py < sill ? 0.14 * unit : -0.02 * unit)]), '#efe2ea');
    form(ctx, outline, '#a9bcf0', (c) => {
      sh(0, top - half, 0, sill, '#fff0d2', 0.9)(c);
      for (const [dx, up, r, colour] of [[-1.5, 2.6, 1.5, '#94bdb4'], [1.2, 3.1, 1.9, '#86b1ad'], [-0.4, 1.2, 1.7, '#6f9f9f'], [1.8, 0.7, 1.4, '#649398'], [-2, 0.6, 1.3, '#649398']]) form(c, oval([mid + dx * unit, sill - up * unit], r * unit, r * unit * 0.92), colour);
      form(c, plank(mid - half, sill - 0.9 * unit, 2 * half, unit), '#5c8a92');
    });
    for (const dx of [-0.34, 0.34]) form(ctx, plank(mid + dx * 2 * half - 0.05 * unit, top - 0.6 * half, 0.1 * unit, sill - top + 0.6 * half), '#efe2ea');
    for (const up of [0, 4.6, 9.2, 13.8]) form(ctx, plank(mid - half, top + up * unit - 0.05 * unit, 2 * half, 0.1 * unit), '#efe2ea');
    form(ctx, plank(mid - half * 1.2, sill, 2.4 * half, 0.26 * unit), '#f6ebee');
    form(ctx, plank(mid - half * 1.2, sill + 0.26 * unit, 2.4 * half, 0.1 * unit), '#7d6fae');
  }
}

// ── the table ──
const CLOTH = matter('#dcd0ea', '#fff6ec', '#9f92ca', '#ffffff');
/** Its cloth hangs down almost to the floor. left, right = its ends in px */
function table(ctx, left, right, line, k) {
  const [a, b] = [Math.max(-160, left), Math.min(W + 160, right)];
  const deep = 6 + 0.17 * k;
  const hem = line + 2.2 * k;
  shade(ctx, [[a - 0.3 * k, hem - 0.1 * k], [b + 0.1 * k, hem - 0.1 * k], [b - 0.2 * k, hem + 0.5 * k], [a - 0.9 * k, hem + 0.5 * k]], 0.34);
  part(ctx, [[a, line], [b, line], [b, hem], [a, hem]], CLOTH, LAMP, { edge: 0, wrap: 0.6, dark: 0.5 });
  const fold = Math.max(44, 0.52 * k);
  for (let i = Math.ceil((a - left) / fold); left + i * fold < b - 10; i++) {
    const x = left + i * fold;
    form(ctx, [[x, line + deep + 4], [x + 0.08 * fold, hem], [x + 0.36 * fold, hem]], null, sh(x, 0, x + 0.36 * fold, 0, '#8d80c4', 0.6));
  }
  form(ctx, plank(a - 5, line - deep, b - a + 10, 2 * deep, Math.min(12, deep)), '#f1e6f0', sh(LAMP[0], 0, LAMP[0] - 1500, 0, '#fff9ee', 0.9));
  form(ctx, plank(a, line + deep, b - a, 0.05 * k + 2), 'rgba(110,96,170,.5)');
}

// ── flags on poles, planted where it got to ──
const FLAGS = [
  { n: 1, text: '≈ 8 SEC', top: 96, size: 92, way: 1 },
  { n: 5, text: '≈ 40 SEC', top: 268, size: 92, way: 1 },
  { n: REACH, text: '≈ 7 MIN', top: 96, size: 186, way: -1 },
];
const planted = ({ n }, s) => flung(n + 1, s) + 0.14;
const FLAGCLOTH = matter('#4a4796', '#8f89d4', '#2b2a68', '#ffffff');
const styleOf = (size) => ({ size, color: '#fff6de' });
const wideOf = (ctx, { text, size }) => labelWidth(ctx, text, styleOf(size)) + size * 0.95;
function flagAt(ctx, flag, view, shown, t) {
  const { n, text, top, size, way } = flag;
  const x = xOf(view, n) + 0.5 * view.k;
  const rise = q4(lin(0, 0.5, shown));
  const out = s2(lin(0.2, 0.9, shown));
  const tip = mix(view.line - 10, top - 16, rise);
  part(ctx, capsule([x, view.line - 2], [x, tip], 6, 5), INKED, LAMP);
  part(ctx, oval([x, tip - 8], 12), dyed('#e0a63c'), LAMP, { edge: 0.1 });
  if (out <= 0) return;
  const wide = wideOf(ctx, flag) * out;
  const high = size * 1.28;
  const y = mix(tip + 16, top, rise);
  const wave = (share) => size * 0.07 * share * Math.sin(share * 6 - t * 6);
  const upper = Array.from({ length: 21 }, (_, i) => [x + way * wide * (i / 20), y + wave(i / 20)]);
  const cloth = upper.concat([[x + way * (wide - size * 0.34), y + high / 2 + wave(1)]], upper.map(([px, py]) => [px, py + high]).reverse());
  shade(ctx, put(cloth, [-14, 20]), 0.22);
  part(ctx, cloth, FLAGCLOTH, LAMP, { edge: 0.03 });
  if (out > 0.5) label(ctx, text, way > 0 ? x + size * 0.28 : x - wide + size * 0.5, y + size * 0.93 + wave(0.5), { ...styleOf(size), a: lin(0.5, 0.85, out) });
}

// ── the robot at work ──
function walker(ctx, view, t, s) {
  const { k, line } = view;
  const h = 6 * k;
  const [on, high] = handOn(t, s);
  const feet = line + 2.5 * k;
  const oh = FAILS.reduce((sum, n) => sum + lin(flung(n, s), flung(n, s) + 0.12, t) * (1 - s2(lin(flung(n, s) + 0.36, flung(n, s) + (n > REACH ? 3 : 0.62), t))), 0);
  const x = xOf(view, on) - (1.34 + 0.5 * oh) * k;
  const speed = (handOn(t + 0.05, s)[0] - handOn(t - 0.05, s)[0]) / 0.1;
  const run = lin(pressed(6, s), pressed(6, s) + 0.3, t) * (1 - lin(pressed(REACH, s) - 0.05, pressed(REACH, s) + 0.1, t));
  const amp = Math.max(run, 0.6 * lin(0.6, 3, Math.abs(speed)) * (t > pressed(1, s) ? 1 : 0));
  const top = line - mix(lowOf(k), fullOf(k), high) - 0.12 * k;
  const hand = [((xOf(view, on) - 0.14 * k - x) * 1000) / h, ((top - feet) * 1000) / h];
  const watch = s2(lin(grows(s), grows(s) + 0.4, t)) * (1 - s2(lin(s.r('7.07') - 0.4, s.r('7.07') - 0.1, t)));
  robotS(ctx, x, feet, h, {
    who: SHELL.day, lamp: LAMP, ph: on < 6 ? on * 0.3 : 1.8 + (t - pressed(6, s)) * 2.8, amp,
    bow: 0.1 + 0.1 * run - 0.26 * oh - 0.06 * watch, nod: 0.16 * (1 - watch) - 0.42 * oh,
    near: { to: hand, bend: 1, pose: oh > 0.4 ? 'reach' : 'hover', angle: oh > 0.4 ? -0.9 : 0.55 },
  });
}

function springs(ctx, t, s) {
  const view = viewAt(t, s);
  const { k, line } = view;
  const long = t < s.r('7.07') ? longAt(t, s) : LAST + 0.62;
  hall(ctx, view);
  const flags = FLAGS.filter((flag) => t > planted(flag, s));
  for (const flag of flags) flagAt(ctx, flag, view, clamp((t - planted(flag, s)) / 0.5), t);
  walker(ctx, view, t, s);
  table(ctx, xOf(view, 0.42), xOf(view, long), line, k);
  for (let n = 1; n <= LAST; n++) {
    const x = xOf(view, n);
    if (x < -k || x > W + k || n > long - 0.5 || (n > 3 && t < grows(s))) continue;
    placeAt(ctx, x, line, k, n, { up: upAt(n, t, s), bare: FAILS.includes(n) && t >= flung(n, s), t });
  }
  for (const n of FAILS) plateAway(ctx, view, n, t, s);
  // its number stands at the end of the table and rides away with it
  if (t < s.r('7.07')) {
    const size = 350 * (k / START.k) ** 0.5;
    const beat = ring(t - s.w('number') + 0.05, 2.2, 5);
    card(ctx, xOf(view, long) - 0.52 * size, line + 0.05 * k - 14 * Math.abs(beat), size, { lamp: LAMP, turn: 0.05 * beat, tall: 0.52, text: (c) => label(c, '≈ 7 MIN', 0, 9, { size: 25, align: 'center', color: INK7 }) });
  }
}

/** The golden spring out of the box slips under the first plate */
export const boxToSprings = {
  k: 'fn', lead: 0.36, dur: 1.0,
  fn(ctx, u, before, after) {
    const goal = [START.x, START.line - 24, 57];
    flight(ctx, u, before, after, {
      a: [800, 420, 100], b: goal, m: [760, 560, 220], edge: (r) => oval([0, 0], r * 1.1, r * 0.9, 0, 90),
      carrier(c, [x, y, r], v) {
        const there = clamp((v - 0.12) / 0.14) * (1 - lin(0.72, 0.92, v));
        if (there <= 0) return;
        const tall = r * mix(3.3, 0.5, s2(lin(0.2, 0.7, v)));
        c.save();
        c.globalAlpha *= there;
        coil(c, [x, y + tall / 2], [x, y - tall / 2], r, { turns: 6, wire: r * 0.24, lamp: [x - 400, y - 600] });
        c.restore();
      },
    });
  },
};
/** The large flag comes loose and becomes the paper of an order */
const PAPERS = matter('#f6eee8', '#ffffff', '#c9bbdf', '#ffffff');
export const clothToTicket = (ticketAt) => (next) => ({
  k: 'fn', lead: 0.4, dur: 1.0,
  fn(ctx, u, before, after, t) {
    const [x, y, w, h] = ticketAt(t, next.s);
    const flag = FLAGS[2];
    const wide = wideOf(ctx, flag);
    const [high, flat] = [flag.size * 1.28, h / w];
    const shapeOf = (r, v) => { const tall = r * mix((1.14 * high) / wide, flat, v); return plank(-1.01 * r, -tall, 2.02 * r, 2 * tall, 4); };
    flight(ctx, u, before, after, {
      a: [xOf(WIDE, REACH) + 0.5 * WIDE.k - wide / 2, flag.top + high / 2, wide / 2], b: [x + w / 2, y + h / 2, w / 2], m: [960, 500, 400],
      edge: (r) => oval([0, 0], 0.5 * r, 0.34 * r, 0, 80), // it opens behind the cloth, so that the bright room does not flash up
      carrier(c, [px, py, r], v) {
        const there = clamp((v - 0.04) / 0.1) * (1 - lin(0.7, 0.9, v));
        if (there <= 0) return;
        c.save();
        c.globalAlpha *= there;
        const outline = put(shapeOf(r, s2(lin(0.2, 0.65, v))), [px, py]);
        shade(c, put(outline, [12, 20]), 0.3);
        part(c, outline, between(FLAGCLOTH, PAPERS, s2(lin(0.3, 0.66, v))), [px - 500, py - 800], { edge: 0.02, wrap: 0.5 });
        label(c, flag.text, px, py + 0.125 * r, { size: 0.4 * r, align: 'center', color: '#fff6de', a: 1 - lin(0.22, 0.4, v) });
        c.restore();
      },
    });
  },
});

export default (T, out) => [{ id: '7.05', draw: springs, out }];
