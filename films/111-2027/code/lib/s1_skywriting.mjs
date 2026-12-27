// 1.19 to 1.27 in one flight: the day at the sea, the smoke behind the banner that becomes writing, and the hill in the evening from which it comes.
import {
  art, blob, circlePts, clamp, form, H, halo, limb, lin, memo, mix, P, plate, prng, resample, rgba, s2, scaled, sh, spline, type, W, xo,
} from '../../../../bausatz/index.mjs';
import { beach, beachCamera, beachPlan, clothEnd, PAN, wayOfCloth } from './s1_beach.mjs';
import { lineWidth, natures, parting, smoke, written } from './s1_smoke.mjs';
import { CLARK, machineRing, reachS, step } from './s1_teile.mjs';
import { smooth } from './passage.mjs';
import { yearRing } from './ring.mjs';

const TURN = 2 * Math.PI;
export const smokePlan = (s) => {
  const w = (phrase, nth, from) => s.T.G(phrase, nth, s.r(from) - 0.1);
  return {
    ...beachPlan(s),
    words: [w('ten', 0, '1.23'), w('years', 0, '1.23'), w('in', 0, '1.23'), w('one', 0, '1.23')],
    that: s.r('1.24'), part: w('part', 0, '1.24'), still: w('still', 0, '1.24'), prediction: w('prediction', 0, '1.24'),
    clark: w('Clark', 0, '1.25'), man: w('man', 0, '1.25'), sleep: w('sleep', 0, '1.25'), advice: w('advice', 0, '1.25'),
    he: s.r('1.26'), next: w('next', 0, '1.26'), feel: w('feel', 0, '1.26'), quote: [w('ten', 0, '1.26'), w('times', 0, '1.26'), w('this', 0, '1.26'), w('year', 1, '1.26')],
    why: s.r('1.27'), end: s.r('1.28'),
  };
};

// ── the evening behind the beach. Places in px of the last picture; shift = how far the camera still has to go ──
const HORIZON = 940;
const eveningSky = () => memo('evening over the hill', () => plate(W + 40, 1000, (x, y) => clamp(y / 960 + 0.05 * Math.sin(x * 0.0022 + 0.6)), [[0, '#1d1a62'], [0.26, '#3a2a8c'], [0.48, '#7c3f9e'], [0.66, '#cc6590'], [0.82, '#ff9d6c'], [0.94, '#ffcf86'], [1, '#ffe2a6']], { grain: 0.28, seed: 126 }));
const nightSky = () => memo('night over the hill', () => plate(W + 40, 1000, (x, y) => clamp(y / 960 + 0.05 * Math.sin(x * 0.0022 + 0.6)), [[0, '#0d0c3c'], [0.4, '#241c6c'], [0.7, '#4c2c84'], [0.88, '#8a4486'], [1, '#c4687c']], { grain: 0.28, seed: 127 }));
const STARS = (() => { const random = prng(8); return Array.from({ length: 70 }, () => [random() * W, 520 * random() ** 1.5, 0.8 + 1.7 * random(), random() * 7]); })();
const streaks = () => art('evening streaks', 2400, 420, (c) => {
  const random = prng(41);
  for (let i = 0; i < 11; i++) {
    const [x, y, long, thick] = [200 + 2000 * random(), 30 + 330 * random(), 260 + 480 * random(), 9 + 15 * random()];
    form(c, limb([[x - long * 0.75, y + 7], [x - long * 0.42, y + 1], [x - long * 0.2, y - thick * 0.45], [x + 0.02 * long, y + 3], [x + long * 0.24, y - thick * 0.25], [x + long * 0.5, y + 2], [x + long * 0.8, y - 5]], [0.6, thick * 0.35, thick * 0.9, thick * 0.55, thick * 0.8, thick * 0.3, 0.6], 60), '#a24c96', sh(0, y + thick + 6, 0, y - thick * 0.3, '#ffc58a', 0.95));
  }
}, 1);
const ridge = (key, seed, wide, high, tone, lit, rough) => art(`ridge ${key}`, wide, high, (c) => { // it rises out of the sea at its left end
  const random = prng(seed);
  const points = Array.from({ length: 13 }, (_, i) => [(wide * i) / 12, high * [1.02, 0.86, 0.52][i] || high * (0.1 + 0.42 * random()) + (i % 2 ? 0.12 * high * rough : 0)]);
  const line = spline(points, 160);
  form(c, [...line, [wide, high + 2], [0, high + 2]], tone, sh(0, high * 1.1, 0, high * 0.35, lit, 0.55));
}, 1);
/** A village in the valley: x, size, and in which order its light goes out */
const VILLAGE = (() => { const random = prng(1125); return Array.from({ length: 21 }, (_, i) => ({ x: 60 + i * 49 + 26 * random(), wide: 34 + 22 * random(), high: 20 + 18 * random(), roof: 15 + 14 * random(), down: 26 * random(), out: random(), tower: i === 9 })); })();
function village(ctx, x0, y0, p, t) {
  for (const { x, wide, high, roof, down, out, tower } of VILLAGE) {
    const [px, py] = [x0 + x, y0 + down];
    if (px < -60 || px > W + 60) continue;
    if (tower) form(ctx, [[px - 11, py], [px - 11, py - 70], [px, py - 122], [px + 11, py - 70], [px + 11, py]], '#2a1858', sh(px + 14, 0, px + 1, 0, '#e8886e', 0.75));
    form(ctx, [[px - wide / 2, py], [px - wide / 2, py - high], [px, py - high - roof], [px + wide / 2, py - high], [px + wide / 2, py]], '#2a1858', sh(px + wide * 0.75, 0, px + wide * 0.1, 0, '#e8886e', 0.7));
    const off = p.sleep - 0.1 + 0.95 * out; // they take the advice of the man on the hill
    const on = 1 - s2(lin(off, off + 0.22, t));
    form(ctx, (c) => { for (const side of wide > 44 ? [-10, 4] : [-4.5]) c.rect(px + side, py - high * 0.78, 9, 11); }, on > 0 ? step('#1a0f42', '#ffdc8c', on, 6) : '#1a0f42');
    if (on > 0) halo(ctx, px, py - high * 0.5, 46, P.g2, 0.75 * on, { grain: 0 });
  }
}
const crest = (x) => 752 + 0.00042 * (x - 1530) ** 2 + (x > 1530 ? -0.00022 * (x - 1530) ** 2 : 0); // the hill under his feet
export const HILLMAN = { x: 1530, h: 344 };
function hill(ctx, shift) {
  const line = [];
  for (let x = 560; x <= W + 80; x += 40) line.push([x + shift, crest(x)]);
  form(ctx, [...line, [W + 80 + shift, H + 60], [300 + shift, H + 60]], '#1d1149', sh(0, 1130, 0, 850, '#0d0830', 0.85), sh(900 + shift, 700, 1250 + shift, 1010, '#5a2c78', 0.5));
  form(ctx, limb(line.map(([x, y]) => [x, y + 1]), line.map(([x]) => (x - shift > 900 ? 2.6 : 1.8)), 60), '#ff9f7a'); // the last light along its edge
  const random = prng(515);
  for (let i = 0; i < 120; i++) { // grass
    const x = 700 + 1240 * random();
    const tall = 9 + 17 * random();
    const lean = (random() - 0.35) * 10;
    form(ctx, limb([[x + shift, crest(x) + 4], [x + shift + lean, crest(x) - tall]], [2.2, 0.5]), random() < 0.3 ? '#e07a78' : '#2a1656');
  }
}
/** The whole evening. u 0 … 1 = how far the camera has come */
function evening(ctx, t, p, u, shift, dark) {
  ctx.save();
  ctx.globalAlpha *= s2(lin(0.12, 0.72, u));
  ctx.drawImage(eveningSky(), -20, 0);
  if (dark > 0) { ctx.save(); ctx.globalAlpha *= dark; ctx.drawImage(nightSky(), -20, 0); ctx.restore(); }
  for (const [x, y, r, beat] of STARS) { const a = (0.25 + 0.75 * dark) * (0.6 + 0.4 * Math.sin(t * 1.4 + beat)) * lin(620, 300, y); if (a > 0.02) form(ctx, circlePts(x + shift * 0.1, y, r, 8), rgba('#ffe9d6', a)); }
  halo(ctx, 1090 + shift * 0.45, HORIZON - 10, 900, '#ffb066', 0.6 * (1 - 0.7 * dark), { flat: 0.5 });
  ctx.restore();
  const come = lin(0.2, 0.5, u);
  if (come <= 0) return;
  ctx.save();
  ctx.globalAlpha *= come * (1 - 0.55 * dark);
  ctx.drawImage(streaks(), -260 + shift * 0.35 - 6 * (t - p.jack), 470, 2400, 420);
  ctx.restore();
}
function land(ctx, t, p, shift) {
  const far = ridge('far', 5, 2900, 260, '#a34f8e', '#ffb07a', 0.4);
  const middle = ridge('middle', 9, 2900, 240, '#6c3687', '#d9697f', 0.8);
  const near = ridge('near', 12, 2900, 220, '#3f2170', '#8a3f86', 0.5);
  const late = (shift / PAN) ** 3; // over the beach nothing of it may be seen yet: it comes in from the right a little faster than its distance allows
  const base = (x, y, tone) => form(ctx, [[x, y], [x + 2900, y], [x + 2900, H + 30], [x - 2.6 * (H + 30 - y), H + 30]], tone); // the foot of a ridge runs out flat to the left
  const [fx, mx, nx] = [-500 + shift * 0.62 + 1030 * late, -420 + shift * 0.74 + 760 * late, -300 + shift * 0.88 + 260 * late];
  ctx.drawImage(far, fx, 770, 2900, 260);
  base(fx, 1026, '#a34f8e');
  ctx.drawImage(middle, mx, 838, 2900, 240);
  base(mx, 1074, '#6c3687');
  village(ctx, -40 + shift * 0.84 + 200 * late, 962, p, t);
  ctx.drawImage(near, nx, 945, 2900, 220);
}

// ── who writes ──
/** His hand on the screen, and where he points */
function pointing(t, p, shift) {
  const { x, h } = HILLMAN;
  const shoulder = [x + shift, crest(x) - 0.758 * h];
  const keys = [[p.jack, -0.42], [p.sleep - 0.3, -0.42], [p.sleep, -0.95], [p.advice + 0.3, -0.8], [p.next - 0.2, -0.18], [p.quote[0] - 0.35, -0.62], [p.quote[1], -0.5], [p.quote[2] - 0.2, -0.36], [p.quote[3] + 0.2, -0.16], [p.why + 0.03, -0.25], [p.why + 0.47, -0.9], [p.end, -0.5]];
  let i = 0;
  while (i < keys.length - 2 && t > keys[i + 1][0]) i++;
  const angle = mix(keys[i][1], keys[i + 1][1], s2(lin(keys[i][0], keys[i + 1][0], t))) + 0.03 * Math.sin(t * 3.1);
  const long = 0.297 * h;
  return { hand: [shoulder[0] - long * Math.cos(angle), shoulder[1] + long * Math.sin(angle)], angle };
}
function writer(ctx, t, p, shift) {
  const { x, h } = HILLMAN;
  const { hand, angle } = pointing(t, p, shift);
  const y = crest(x) + 3;
  reachS(ctx, x + shift, y, h, { t, look: CLARK, flip: true, l: 1, r: 0.15, shade: 0.9, wind: 0.55, lean: -0.1, nod: 0.24 * Math.sin(angle) - 0.02, turn: 1 }, { clark: true, near: { to: hand, bend: 1, palm: Math.atan2(hand[1] - (y - 0.758 * h), -(hand[0] - x - shift)), thumb: -1, size: 1.12 }, far: { to: null } });
}
/** His name on the dark hill */
export function nameplate(ctx, t, p, shift) {
  const on = lin(p.clark - 0.12, p.clark + 0.3, t);
  if (on <= 0) return;
  ctx.save();
  ctx.beginPath();
  ctx.rect(1000 + shift, 768, 1000, 76);
  ctx.clip();
  type(ctx, 'JACK CLARK', 1792 + shift, 838 + 84 * (1 - xo(on)), { size: 66, font: 'serif', sp: 3, align: 'right', color: P.cream });
  ctx.restore();
  const under = s2(lin(p.clark + 0.12, p.clark + 0.42, t));
  if (under > 0) type(ctx, 'CO-FOUNDER, ANTHROPIC', 1790 + shift, 878, { size: 27, font: 'sans', weight: 700, sp: 3.2, align: 'right', color: '#ffc58a', a: under });
}

// ── the smoke ──
const FIRST = 620; // puffs of the first writing
const firstPlaces = memo.bind(null, 'ten years in one', () => {
  const high = 1500 / lineWidth('10 YEARS');
  const top = written('10 YEARS', 214, 124 + high, high, 420);
  const bottom = written('IN 1?', 606, 124 + 2.36 * high, high, FIRST - 420).map(([x, y, word, share]) => [x, y, word + 2, share]);
  return { places: [...top, ...bottom], high };
});
const secondPlaces = memo.bind(null, 'a prediction', () => { const high = 1520 / lineWidth('A PREDICTION'); return { places: written('A PREDICTION', 200, 470 + high / 2, high, FIRST), high }; });
/** From the last letter of the prediction to his hand, in px of the first picture (the camera goes PAN to the right) */
const thread = (hand) => { const line = spline([[1722, 545], [1850, 600], [2060, 690], [2290, 640], [2430, 430], [2360, 300], [2220, 360], [2300, 560], [2620, 700], [2950, 560], [3230, 330], [3480, 320], [3640, 400], [hand[0] + 4, hand[1]]], 400); return resample([...line, ...[...line].reverse()], 760).slice(0, 381); };
const QUOTE = { x: 150, y: 128, wide: 1120, count: 720 };
const quotePlaces = memo.bind(null, 'ten times this year', () => {
  const high = QUOTE.wide / lineWidth('“TEN TIMES');
  const top = written('“TEN TIMES', QUOTE.x, QUOTE.y + high, high, 380);
  const bottom = written('THIS YEAR”', QUOTE.x + 0.48 * high, QUOTE.y + 2.38 * high, high, QUOTE.count - 380).map(([x, y, word, share]) => [x, y, word + 2, share]);
  return { places: [...top, ...bottom], high };
});
export const MARK = { x: 860, y: 742, high: 610 }; // the question mark: its dot stands at (x, y)
const markPlaces = () => memo('question mark of smoke', () => { const { x, y, high } = MARK; return written('?', x - 0.28 * high, y + 0.032 * high, high, QUOTE.count); });

const day = ['#7fa9de', '#dce9fa', '#fffdf4'];
const dusk = ['#7a4fae', '#f2bfd2', '#fff0c6'];
const night = ['#4a3796', '#c9a3dc', '#ffe6c4'];
/** Which light lies on the smoke: 0 = midday … 1 = evening … 2 = night */
const tones = (hour) => (hour <= 1 ? day.map((colour, i) => step(colour, dusk[i], hour, 6)) : dusk.map((colour, i) => step(colour, night[i], hour - 1, 4)));

/** Smoke that comes out of the end of the cloth, becomes the question, and in the wind the prediction */
function firstSmoke(ctx, t, p, see, dx) {
  const [ends] = clothEnd(see, t, p);
  if (ends > W + 200 || t > p.jack + 0.5) return;
  const { places, high } = firstPlaces();
  const second = secondPlaces();
  const own = natures();
  const puffs = [];
  places.forEach(([x, y, word, share], i) => {
    const n = own[i];
    // in the trail
    const from = x + 90 + 260 * n.a;
    const out = clamp((from - ends) / 130);
    if (out <= 0) return;
    const wayY = wayOfCloth(see, from, t, p);
    const spread = 16 + 26 * out;
    const trail = [from, wayY + spread * 1.6 * n.b + 5 * Math.sin(t * 2 + n.beat)];
    // in the first writing
    const start = p.words[word] - 0.3 + 0.12 * share + 0.05 * n.a;
    const u = s2(lin(start, start + 0.3, t));
    const curl = Math.sin(Math.PI * u) * 70;
    let [px, py] = [mix(trail[0], x, u) + curl * n.b, mix(trail[1], y, u) + curl * n.c];
    let r = mix(24, 0.108 * high, u) * n.size * (0.35 + 0.65 * out);
    let a = out;
    // the wind takes it from the left
    const gust = p.that + 0.12 + 0.34 * (x / W) + 0.1 * n.a;
    const v = smooth(gust, Math.min(gust + 0.72, p.prediction + 0.06 + 0.12 * (x / W)), t);
    if (v > 0) {
      const [sx, sy] = second.places[i];
      const torn = Math.sin(Math.PI * v);
      px = mix(px, sx, v) + torn * (150 + 330 * n.a) ;
      py = mix(py, sy, v) + torn * (230 * n.b + 60 * Math.sin(3 * n.beat + 5 * v));
      r = mix(r, 0.112 * second.high * n.size, v) * (1 + 0.9 * torn);
      a *= 1 - 0.55 * torn;
    }
    const still = 2.2 * Math.sin(t * 1.5 + n.beat);
    puffs.push([px + n.dx * r * 0.45 + dx, py + n.dy * r * 0.45 + still, r, a]);
  });
  smoke(ctx, puffs, { tones: tones(0) });
}
/** The thread of smoke that leads from the prediction to his hand; later it floats away */
function threadOfSmoke(ctx, t, p, dx, hour) {
  const grows = lin(p.prediction - 0.1, p.it + 0.5, t);
  const leaves = lin(p.jack + 0.9, p.sleep + 0.55, t);
  if (grows <= 0 || leaves >= 1) return;
  const { hand } = pointing(t, p, 0);
  const line = thread([hand[0] + PAN, hand[1]]);
  const own = natures();
  const puffs = [];
  line.forEach(([x, y], i) => {
    const n = own[i + 640];
    const there = clamp(grows * 4 - 3 * (i / line.length));
    if (there <= 0) return;
    const thin = mix(15, 9, i / line.length);
    const sway = 7 * Math.sin(x * 0.006 - t * 1.6);
    const off = parting(leaves, n);
    // all of them grow wide and thin together, and each one goes in its own moment: smoke, not a string of beads
    puffs.push([x + dx + n.dx * 9 + 60 * leaves * n.c, y + sway * (1 - (i / line.length) ** 6) + n.dy * 9 - 130 * leaves * (0.9 + n.b), thin * n.size * (0.4 + 0.6 * there) * (1 + 1.9 * leaves + 0.9 * off), there * (1 - off) ** 1.5 * (1 - 0.5 * leaves) * 0.95]);
  });
  smoke(ctx, puffs, { tones: tones(hour), sun: [0.4, mix(-0.8, 0.7, hour)] });
}
/** Three letters for the advice to sleep, one after the other out of his hand */
function sleepLetters(ctx, t, p) {
  const own = natures();
  const { hand } = pointing(t, p, 0);
  for (let i = 0; i < 3; i++) {
    const from = p.sleep - 0.16 + 0.2 * i;
    const comes = lin(from, from + 0.42, t);
    const goes = lin(p.advice + 0.42 + 0.12 * i, p.he + 0.35 + 0.12 * i, t);
    if (comes <= 0 || goes >= 1) continue;
    const high = [92, 128, 172][i];
    const [x, y] = [1236 - 176 * i - 26 * i * i, 470 - 92 * i - 20 * (t - from) - 40 * goes];
    smoke(ctx, written('Z', x, y, high, 74).map(([px, py], k) => {
      const n = own[k + 40 * i];
      const u = xo(comes);
      const off = parting(goes, n);
      const r = 0.115 * high * n.size * (0.4 + 0.6 * u) * (1 + 0.9 * off);
      return [mix(hand[0], px, u) + n.dx * 6 + 110 * off * n.b, mix(hand[1], py, u) + n.dy * 6 - 60 * off * (0.3 + n.c) - 46 * Math.sin(Math.PI * u) * (1 - u), r, Math.min(1, comes * 3) * (1 - off) ** 1.6];
    }), { tones: tones(1), sun: [0.4, 0.7] });
  }
}
/** What he said, word by word, and at the end the question */
function quoteSmoke(ctx, t, p, hour) {
  if (t < p.quote[0] - 0.5) return;
  const { places, high } = quotePlaces();
  const mark = markPlaces();
  const own = natures();
  const puffs = [];
  places.forEach(([x, y, word, share], i) => {
    const n = own[i];
    const start = p.quote[word] - 0.34 + 0.2 * share + 0.03 * n.a;
    const u = lin(start, start + 0.26, t);
    if (u <= 0) return;
    const { hand } = pointing(start, p, 0);
    const e = 1 - (1 - u) ** 2.2;
    const arch = Math.sin(Math.PI * e) * (60 + 50 * n.a);
    let [px, py] = [mix(hand[0], x, e), mix(hand[1], y, e) - arch * (word < 2 ? 0.7 : 1.1)];
    let r = 0.105 * high * n.size * mix(0.45, 1, e);
    // into the question mark: from the outside to the inside, in a curl
    const v = smooth(p.why + 0.01 + 0.16 * n.a, p.why + 0.45 + 0.14 * n.a, t); // not before the word: YEAR has to stand for 0.8 s
    if (v > 0) {
      const [mx, my] = mark[i];
      const [cx, cy] = [MARK.x, MARK.y - 0.5 * MARK.high];
      const [r0, r1] = [Math.hypot(px - cx, py - cy), Math.hypot(mx - cx, my - cy)];
      const [a0, a1] = [Math.atan2(py - cy, px - cx), Math.atan2(my - cy, mx - cx)];
      let turn = a1 - a0;
      while (turn < 0) turn += TURN; // all the same way round
      const [angle, radius] = [a0 + turn * v, mix(r0, r1, v) * (1 - 0.25 * Math.sin(Math.PI * v))];
      [px, py] = [cx + radius * Math.cos(angle), cy + radius * Math.sin(angle)];
      r = mix(r, 0.082 * MARK.high * n.size, v);
    }
    puffs.push([px + n.dx * r * 0.45, py + n.dy * r * 0.45 + 1.6 * Math.sin(t * 1.5 + n.beat), r, Math.min(1, u * 4)]);
  });
  smoke(ctx, puffs, { tones: tones(hour), sun: [0.4, 0.75] });
}

// ── this year and next year as rings ──
const ROW = { y: 690, r: 60, gold: 236, first: 452, gap: 79 };
const BIG = { x: ROW.first + 4.5 * ROW.gap, y: 556, r: ROW.r * Math.sqrt(10) }; // next year as one ring: it covers ten times as much sky as this year
/** Next year comes out of the can like a smoke ring: it tumbles, grows and stands still on the word */
function flyingRing(ctx, t, p) {
  const { hand } = pointing(p.he, p, 0);
  const at = (share) => {
    const u = 1 - (1 - share) ** 1.9;
    return [mix(hand[0] - 14, BIG.x, u), mix(hand[1] + 4, BIG.y, u ** 1.5) - 60 * Math.sin(Math.PI * u) * (1 - 0.4 * u), u];
  };
  const now = lin(p.he + 0.06, p.next + 0.34, t);
  if (now <= 0) return;
  const own = natures();
  const puffs = [];
  for (let i = 0; i < 26; i++) { // what it leaves behind on the way
    const born = 0.02 + 0.8 * (i / 26);
    const age = now - born;
    const lives = 0.3 + 0.2 * own[i + 200].a;
    if (age <= 0 || age > lives) continue;
    const [x, y] = at(born);
    const n = own[i + 200];
    const old = age / lives;
    puffs.push([x + 26 * n.b * (1 + old), y + 22 * n.c * (1 + old) - 26 * old, (6 + 9 * n.a) * (1 + 1.5 * old), 0.62 * (1 - old) ** 1.4]);
  }
  smoke(ctx, puffs, { tones: tones(1), sun: [0.4, 0.7] });
  const [x, y, u] = at(now);
  const face = Math.abs(Math.cos(1.5 * Math.PI * (1 - u)));
  ctx.save();
  ctx.globalAlpha *= Math.min(1, now * 9);
  machineRing(ctx, x, y, BIG.r * mix(0.08, 1, u ** 1.3), { glow: 0.6, squash: mix(0.26, 1, face), lean: Math.PI / 2 + mix(-0.5, 0, u) });
  ctx.restore();
}
function rings(ctx, t, p) {
  const into = smooth(p.why - 0.02, p.why + 0.45, t); // the question swallows them
  if (t < p.he || into >= 1) return;
  const { y, r, gold, first, gap } = ROW;
  const one = (x, at, size, alpha, draw) => {
    const [px, py] = [mix(x, MARK.x, into), mix(at, MARK.y - 8, into) - 60 * Math.sin(Math.PI * into)];
    ctx.save();
    ctx.globalAlpha *= alpha * lin(1, 0.8, into);
    draw(px, py, size * (1 - 0.8 * into));
    ctx.restore();
  };
  if (t < p.next + 0.34) flyingRing(ctx, t, p);
  else { // on TEN TIMES the big ring lets ten of them out, each as large as this year
    const fan = s2(lin(p.quote[0] - 0.16, p.quote[1] + 0.14, t));
    const breath = 1 - 0.06 * Math.sin(Math.PI * lin(p.quote[0] - 0.5, p.quote[0] - 0.04, t));
    for (let i = fan > 0 ? 9 : 0; i >= 0; i--) one(mix(BIG.x, first + gap * i, fan), mix(BIG.y, y, fan), mix(BIG.r, r, fan) * breath, i ? lin(0, 0.14, fan) : 1, (px, py, size) => machineRing(ctx, px, py, size, { glow: 0.6 * (i ? lin(0.15, 0.7, fan) : 1) }));
    const runs = lin(p.next + 0.42, p.quote[0] - 0.1, t); // a light runs round it once
    if (runs > 0 && runs < 1) {
      const angle = -0.75 * Math.PI + TURN * s2(runs);
      const [gx, gy] = [BIG.x + 0.95 * BIG.r * Math.cos(angle), BIG.y + 0.95 * BIG.r * Math.sin(angle)];
      halo(ctx, gx, gy, 74, '#d9fbff', 0.9 * Math.sin(Math.PI * runs) ** 0.6, { flat: 0.42, rot: angle + Math.PI / 2 });
    }
  }
  const g = lin(p.quote[2] - 0.12, p.quote[2] + 0.26, t);
  if (g > 0) one(gold, y, r * (1 + 0.18 * Math.sin(Math.PI * g)) * (0.3 + 0.7 * xo(g)), Math.min(1, xo(g) * 3), (px, py, size) => yearRing(ctx, px, py, size, { marks: 0, glow: 0.7 }));
  const label = (text, x, from) => { const a = s2(lin(from, from + 0.3, t)) * (1 - s2(lin(0, 0.4, into))); if (a > 0) type(ctx, text, x, y + r + 48, { size: 30, font: 'sans', weight: 700, sp: 3, align: 'center', color: P.cream, a }); };
  label('THIS YEAR', gold, p.quote[2] + 0.02);
  label('NEXT YEAR', BIG.x, p.next);
}

/** The evening on the hill once the question mark is there, without the smoke and without his name: seen again through a window */
export function eveningWithoutSmoke(ctx, t, p) {
  const hour = hourAt(t, p, 1);
  evening(ctx, t, p, 1, 0, Math.max(0, hour - 1));
  land(ctx, t, p, 0);
  writerBehind(ctx, t, p, 0, false);
}
const hourAt = (t, p, pan) => (pan <= 0 ? 0 : s2(lin(0.1, 0.9, pan)) + 0.62 * s2(lin(p.sleep, p.quote[0], t)) + 0.3 * s2(lin(p.why - 0.6, p.end, t)));
/** 1.19 to 1.27 */
export function july(ctx, t, s) {
  const p = smokePlan(s);
  const camera = beachCamera(t, p);
  const { pan, see } = camera;
  const hour = hourAt(t, p, pan);
  const shift = PAN * (1 - pan);
  if (pan < 1) beach(ctx, t, p, camera, () => { if (pan > 0) evening(ctx, t, p, pan, shift, 0); });
  else evening(ctx, t, p, 1, 0, Math.max(0, hour - 1));
  if (pan > 0) {
    if (pan < 1) form(ctx, (c) => c.rect(-10, see.yh - 2, W + 20, H), rgba('#5a2a7c', 0.75 * s2(lin(0.1, 0.8, pan))));
    land(ctx, t, p, shift);
  }
  firstSmoke(ctx, t, p, see, -PAN * pan);
  threadOfSmoke(ctx, t, p, -PAN * pan, Math.min(1, hour));
  if (t > p.he - 1.6) sleepLetters(ctx, t, p);
  rings(ctx, t, p);
  quoteSmoke(ctx, t, p, hour);
  if (pan > 0) {
    writerBehind(ctx, t, p, shift);
  }
}
function writerBehind(ctx, t, p, shift, named = true) {
  if (HILLMAN.x - 400 + shift > W + 100) return hill(ctx, shift);
  writer(ctx, t, p, shift);
  hill(ctx, shift);
  if (named) nameplate(ctx, t, p, shift);
}
void [blob, scaled];
