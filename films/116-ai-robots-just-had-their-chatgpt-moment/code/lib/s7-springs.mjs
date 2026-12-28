// 7.05 to 7.07, one long picture: under every plate of the table sits a spring. A short table holds one, a long table holds many, and the robot presses down one after the other: 1 plate, 5 plates, 51 plates, all to one scale.
import { art, clamp, even, form, kf, lin, mix, osc, q4, ring, s2, scaled, sh, W } from '../../../../bausatz/index.mjs';
import { arm, capsule, card, CHINA, coil, coilOut, label, labelWidth, matter, oval, part, plank, put, SHELL } from './signs.mjs';
import { INKED, shade } from './s6.mjs';
import { flight } from './s6-fly.mjs';
import { dyed, INK7, paper, sheet, springOf } from './s7.mjs';

const LAMP = [420, -420];
const LINE = 742; // where the plates stand
const LAST = 54; // places on the long table. The robot gets as far as 51, that is about seven minutes at 8 seconds each
const REACH = 51;

// ── the look along the table: k = px from plate to plate, x = where plate 1 is ──
const NEAR = { k: 420, x: 760 - (REACH - 1) * 420 };
const WIDE = { k: 32.6, x: 150 };
const START = { k: 190, x: 300 };
const FIVE = { k: 104, x: 210 };
function between2(a, b, u) {
  const k = a.k * (b.k / a.k) ** u;
  return { k, x: mix(a.x, b.x, (k - a.k) / (b.k - a.k)) };
}
function viewAt(t, s) {
  const back = s.r('7.06');
  const steps = [[back - 0.42, back + 0.06, NEAR, WIDE], [back + 0.06, back + 0.56, WIDE, START], [s.w('handle') - 0.1, s.w('stretch') - 0.05, START, FIVE], [s.w('stretch') + 0.24, s.w('unexpected') + 0.2, FIVE, WIDE]];
  let view = NEAR;
  for (const [from, to, a, b] of steps) if (t >= from) view = between2(a, b, s2(lin(from, to, t)));
  return view;
}
const xOf = (view, n) => view.x + (n - 1) * view.k;
const fullOf = (k) => 124 + 0.34 * k; // how high a free spring stands
const lowOf = (k) => 11 + 0.14 * k; // and a pressed one

// ── when what happens to plate n ──
const popped = (n, s) => s.w('more') - 0.1 + Math.min(n, 13) * 0.055;
const FIFTH = (s) => s.w('stretch') - 0.02;
function pressed(n, s) {
  if (n <= 1) return s.w('jump') + 0.02;
  if (n <= 5) return mix(s.w('handle') + 0.12, FIFTH(s), (n - 2) / 3);
  if (n > REACH) return 1e9;
  return mix(SWEEP(s), s.w('own') - 0.04, ((n - 5) / (REACH - 5)) ** 0.62);
}
const SWEEP = (s) => s.w('unexpected') - 0.3;
/** Where the finger is: [which plate, with a share, and how high above the pressed ones, 1 = the height of a free spring] */
function fingerOn(t, s) {
  const [one, two] = [pressed(1, s), pressed(2, s)];
  if (t < two) return [kf(t, [[one + 0.16, 1], [one + 0.6, 2.8, s2], [two - 0.34, 2.5], [two - 0.08, 2, s2]]), kf(t, [[one - 0.3, 1.5], [one - 0.08, 1.15, s2], [one, 0], [one + 0.16, 0], [one + 0.46, 1.7, s2], [two - 0.3, 1.6], [two - 0.08, 1.1, s2], [two, 0]])];
  if (t < FIFTH(s)) {
    const at = 2 + 3 * lin(two, FIFTH(s), t);
    return [at, 1.12 * (1 - Math.abs(2 * (at % 1) - 1) ** 3)];
  }
  if (t < SWEEP(s)) return [5, 0.5 * s2(lin(FIFTH(s) + 0.2, SWEEP(s) - 0.1, t)) * (1 - lin(SWEEP(s) - 0.1, SWEEP(s), t))];
  return [5 + (REACH - 5) * lin(SWEEP(s), pressed(REACH, s), t) ** (1 / 0.62), 0];
}
/** How high its spring stands, 0 = flat, 1 = free */
function upAt(n, t, s) {
  const free = coilOut(t, popped(n, s), { freq: 2.3, damp: 4.6 });
  const down = lin(pressed(n, s) - 0.07, pressed(n, s) + 0.02, t);
  return free * (1 - down) + 0.05 * down * ring(t - pressed(n, s), 6, 14);
}

// ── one place ──
const plateFace = () => art('spring plate', 260, 260, (c) => {
  c.translate(130, 130);
  part(c, oval([0, 0], 118), CHINA, [-260, -420], { edge: 0.03, wrap: 0.34 });
  part(c, oval([0, 0], 82), CHINA, [260, 420], { edge: 0.02, wrap: 0.2, dark: 0.45 });
}, 1.6);
function dishOn(ctx, x, y, r, flat, tilt = 0) {
  scaled(ctx, x, y, r / 118, (c) => {
    form(c, put(oval([0, 0], 118, 118 * flat), [0, 13]), CHINA.dark);
    c.scale(1, flat);
    c.drawImage(plateFace(), -130, -130, 260, 260);
  }, tilt);
}
/** lid 0..1 = the plate is tipped up like a lid, so that we see what sits under it */
function placeAt(ctx, x, line, k, n, { up = 0, lid = 0, tremble = 0 } = {}) {
  const r = 0.27 * k;
  const low = lowOf(k);
  const tall = low + up * (fullOf(k) - low);
  const lean = up * 0.05 * osc(tremble, 0.9, n * 0.37);
  const top = [x + tall * Math.sin(lean), line - tall * Math.cos(lean)];
  const plate = 0.415 * k;
  shade(ctx, oval([x + 0.07 * k, line + 0.02 * k], 0.42 * k, 0.09 * k), 0.34);
  springOf(ctx, x, line, r, tall, { angle: lean });
  // as a lid it first comes off the spring and then stands up behind it, so that it never passes through
  const [off, tip] = [lin(0, 0.45, lid), s2(lin(0.3, 1, lid))];
  const flat = mix(0.24, 0.9, tip);
  dishOn(ctx, top[0], top[1] - off * plate * (flat + 0.1), plate, flat, lean);
}

// ── the cloth ──
const CLOTH = matter('#e4dcee', '#fffaf2', '#a79ccf', '#ffffff');
/** A table from the front: left and right end, its line, how far the cloth hangs, k = its scale */
function table(ctx, left, right, line, hang, k) {
  const [a, b] = [Math.max(-160, left), Math.min(W + 160, right)];
  const deep = 14 + 0.12 * k;
  form(ctx, [[a + 26, line + hang], [b + 30, line + hang], [b + 90, line + hang + 40], [a + 80, line + hang + 40]], 'rgba(90,82,150,.18)');
  const front = [[a, line + deep], [b, line + deep], [b, line + hang], [a, line + hang]];
  part(ctx, front, CLOTH, [LAMP[0], LAMP[1]], { edge: 0, wrap: 0.6, dark: 0.5 });
  const fold = Math.max(56, 0.46 * k);
  const first = Math.ceil((a - left) / fold);
  for (let i = first; left + i * fold < b - 10; i++) {
    const x = left + i * fold;
    form(ctx, [[x, line + deep + 6], [x + 0.1 * fold, line + hang], [x + 0.3 * fold, line + hang]], null, sh(x, 0, x + 0.3 * fold, 0, '#a79ccf', 0.55));
  }
  part(ctx, [[a, line - deep], [b, line - deep], [b, line + deep], [a, line + deep]], { ...CLOTH, ground: '#f3ebf1' }, LAMP, { edge: 0, wrap: 0.7, dark: 0.3 });
  form(ctx, plank(a, line + deep - 2, b - a, 5), '#ffffff');
}

// ── flags on poles ──
const FLAGS = [
  { n: 1, text: '≈ 8 SEC', at: (s) => s.w('jump') + 0.06, top: 120, size: 92, way: 1 },
  { n: 5, text: '≈ 40 SEC', at: (s) => FIFTH(s) + 0.06, top: 296, size: 92, way: 1 },
  { n: REACH, text: '≈ 7 MIN', at: (s) => pressed(REACH, s) + 0.02, top: 130, size: 178, way: -1 },
];
const FLAGCLOTH = matter('#4a4796', '#8f89d4', '#2b2a68', '#ffffff');
function flagAt(ctx, { text, top, size, way }, x, shown, t) {
  const rise = q4(lin(0, 0.6, shown));
  const out = s2(lin(0.25, 1, shown));
  const tip = mix(LINE - 10, top - 16, rise);
  part(ctx, capsule([x, LINE - 4], [x, tip], 6, 5), INKED, LAMP);
  part(ctx, oval([x, tip - 8], 12), dyed('#e0a63c'), LAMP, { edge: 0.1 });
  if (out <= 0) return;
  const style = { size, color: '#fff6de' };
  const wide = (labelWidth(ctx, text, style) + size * 0.95) * out;
  const high = size * 1.28;
  const y = mix(tip + 16, top, rise);
  const wave = (share) => size * 0.07 * share * Math.sin(share * 6 - t * 6);
  const upper = Array.from({ length: 21 }, (_, i) => [x + way * wide * (i / 20), y + wave(i / 20)]);
  const cloth = upper.concat([[x + way * (wide - size * 0.34), y + high / 2 + wave(1)]], upper.map(([px, py]) => [px, py + high]).reverse());
  shade(ctx, put(cloth, [14, 20]), 0.18);
  part(ctx, cloth, FLAGCLOTH, LAMP, { edge: 0.03 });
  if (out < 0.5) return;
  label(ctx, text, way > 0 ? x + size * 0.28 : x - wide + size * 0.5, y + size * 0.93 + wave(0.5), { ...style, a: lin(0.5, 0.85, out) });
}

// ── the finger that presses ──
function finger(ctx, view, t, s) {
  const come = s2(lin(s.r('7.07') - 0.05, s.w('jump') - 0.1, t));
  const gone = s2(lin(pressed(REACH, s) + 0.5, pressed(REACH, s) + 1.1, t));
  if (come <= 0 || gone >= 1) return;
  const [on, high] = fingerOn(t, s);
  const palm = mix(1.7, 1.35, lin(START.k, WIDE.k, view.k));
  const tip = [xOf(view, on), LINE - lowOf(view.k) - 8 - high * fullOf(view.k)];
  const wrist = [tip[0] + 118 * palm + 500 * (1 - come) + 220 * gone, tip[1] - 128 * palm - 700 * (1 - come) - 420 * gone];
  arm(ctx, [wrist[0] + 640, wrist[1] - 760], wrist, { bend: -1, pose: 'point', angle: 2.25 }, { who: SHELL.day, lamp: [300, -500], upper: 520, fore: 560, thick: 1.6 * palm, palm, mirror: true, light: { wrap: 0.5, edge: 0.05 } });
}

function springs(ctx, t, s) {
  paper(ctx);
  const view = viewAt(t, s);
  const { k } = view;
  // the short table with its single plate
  const shown = q4(lin(s.w('longer') + 0.1, s.w('chore') + 0.2, t)) * (1 - s2(lin(s.r('7.07') - 0.35, s.r('7.07') + 0.1, t)));
  if (shown > 0) {
    const y = 356 - 620 * (1 - shown);
    table(ctx, START.x - 0.62 * START.k, START.x + 0.62 * START.k, y, 116, START.k);
    placeAt(ctx, START.x, y, START.k, 1, { up: coilOut(t, s.w('holds') - 0.02, { freq: 2.3, damp: 4.6 }), tremble: t });
  }
  // the long one
  const hang = 150 + 0.32 * k;
  table(ctx, xOf(view, 0.38), xOf(view, LAST + 0.62), LINE, hang, k);
  const early = t < s.r('7.06') + 0.7;
  const flagged = FLAGS.filter(({ at }) => t > at(s));
  for (const flag of flagged) flagAt(ctx, flag, xOf(view, flag.n) + 0.32 * k, clamp((t - flag.at(s)) / 0.5), t);
  for (let n = 1; n <= LAST; n++) {
    const x = xOf(view, n);
    if (x < -k || x > W + k || (early && n > REACH)) continue;
    const lift = s.w('tracks') - 0.42 + (REACH - n) * 0.1;
    const first = n === REACH - 1 ? 1 - s2(lin(s.a + 0.18, s.a + 0.5, t)) : 0;
    const lid = Math.max(first, s2(lin(lift, lift + 0.3, t)) * (1 - s2(lin(s.r('7.06') - 0.05, s.r('7.06') + 0.3, t))));
    placeAt(ctx, x, LINE + 1.5 * lid * Math.sin(t * 30 + n), k, n, { up: upAt(n, t, s), lid, tremble: t });
  }
  // the number of the robot stands at the end
  if (early) {
    const x = xOf(view, REACH) + 1.62 * k;
    const beat = ring(t - s.w('robot') + 0.05, 2.2, 5);
    const size = k / NEAR.k;
    if (x < W + 400) {
      shade(ctx, [[x - 370 * size, LINE + 6], [x + 370 * size, LINE + 6], [x + 470 * size, LINE + 44 * size], [x - 260 * size, LINE + 44 * size]], 0.35);
      card(ctx, x, LINE + 24 * size - 30 * Math.abs(beat) * size, 770 * size, { lamp: LAMP, turn: 0.05 * beat, tall: 0.5, text: (c) => label(c, '≈ 7 MIN', 0, 9, { size: 25, align: 'center', color: INK7 }) });
    }
  }
  finger(ctx, view, t, s);
}

/** The golden spring out of the box slips under the last plate but one */
export const boxToSprings = {
  k: 'fn', lead: 0.36, dur: 1.0,
  fn(ctx, u, before, after) {
    const goal = [xOf(NEAR, REACH - 1), LINE - 26, 86];
    flight(ctx, u, before, after, {
      a: [800, 420, 100], b: goal, m: [700, 560, 230], edge: (r) => oval([0, 0], r * 1.1, r * 0.9, 0, 90),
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
/** Into the plain cloth at the end of the table, and out of the plain paper of an order */
export const clothToTicket = (ticketAt) => (next) => ({
  k: 'fn', lead: 0.4, dur: 1.0,
  fn(ctx, u, before, after, t) {
    const [x, y, w, h] = ticketAt(t, next.s);
    const flat = h / w;
    flight(ctx, u, before, after, {
      a: [1560, LINE + 96, 60], b: [x + w / 2, y + h / 2, w / 2], m: [960, 560, 420], edge: (r) => even(plank(-r, -r * flat, 2 * r, 2 * r * flat, 4), 80),
      carrier(c, [px, py, r], v) {
        const there = clamp((v - 0.16) / 0.14) * (1 - lin(0.66, 0.86, v));
        if (there <= 0) return;
        c.save();
        c.globalAlpha *= there;
        const high = r * mix(0.7, flat, s2(lin(0.25, 0.6, v)));
        sheet(c, px - r, py - high, 2 * r, 2 * high, [px - 500, py - 800], 4);
        c.restore();
      },
    });
  },
});

export default (T, out) => [{ id: '7.05', draw: springs, out }];
