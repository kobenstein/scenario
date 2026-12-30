// Station C, third part, 6:40 to 8:13, rows 4.01 to 4.21: a drug that software found, what six clocks say about it, and the loop of the two machines.
import { filmed } from '../lib/c_camera.mjs';
import { FOOT, HALL, hall, lids, PAIR, PAIR_FOOT, PAIR_H, question, SIX, sixClocks, TALLONE, twoClocks } from '../lib/c_clocks.mjs';
import { bridge, halves, namedTablet, PEAK, POCKET, pocket, TAB, tabletPoint } from '../lib/c_drug.mjs';
import { facade, GRAINPLACE, LINE, paperMountains, protein, ridgeLine, ROUND } from '../lib/c_facade.mjs';
import { eight, EIGHTLINE } from '../lib/c_land.mjs';
import { BOXFRONT, drugBox, LAMP, sailOutline, sails, xray } from '../lib/c_lungs.mjs';
import { boxPts, carry, faded, ground, HOME, near, on, paged, push, shot, through } from '../lib/c_kit.mjs';
import { molecule, RENTO } from '../lib/c_props.mjs';
import { BODYLINE, GROOVE, sleeper } from '../lib/c_sleeper.mjs';
import { joins } from '../lib/joins.mjs';
import { body, candle, fade, rim } from '../lib/signs.mjs';
import { bk, circlePts, form, halo, kf, lin, mix, mixHex, morph, P, q4, resample, s2, xo, zoomTo } from '../../../../bausatz/index.mjs';

const way = (fn, lead = 0.4, dur = 1.2) => ({ k: 'fn', lead, dur, fn });
/** While a transition carries a thing itself, the new picture leaves that thing out until it has landed: 0 = not there yet … 1 = also its scale is there */
let landed = 1;
const waiting = (after, from, u) => (c) => { landed = u > from ? s2(lin(from, 1, u)) : 0; after(c); landed = 1; };
/** The other way round: for the first frames the thing in the old picture and the one that carries lie on each other, then the old picture is drawn without it */
const HANDOVER = 0.09;
const leaving = (before, u, without, until = HANDOVER) => (c) => (u < until ? before(c) : paged(c, without));
/** Old picture out, new one in, while something else carries the page */
const change = (ctx, u, before, after, from = 0.34, to = 0.58) => {
  if (u < to) before(ctx);
  faded(ctx, s2(lin(from, to, u)), after);
};

// ── 4.01 · an X-ray on the light of the tablet ──
const lungsOnLight = (ctx, t, s) => {
  const [already, sick, lungs] = [s.w('already'), s.w('sick'), s.w('lungs')];
  shot(ctx, push(t, s, 0.055, 860, 500), (c) => xray(c, t, { lit: kf(t, [[already - 0.1, 0.42], [already + 0.14, 0.82, s2], [already + 0.3, 0.58, s2], [already + 0.66, 1, s2]]), fog: s2(lin(sick - 0.15, lungs + 0.55, t)), bow: s2(lin(sick - 0.9, sick + 0.3, t)) }));
};

// ── 4.02, 4.03 · the hoop stops reading and draws ──
/** Down to the door with him, up along the front to the window, and back when the line leaves the house */
const houseCam = (t, s) => {
  const [stranger, invents] = [s.w('stranger'), s.w('invents')];
  const door = on(925, 800, 1.42, 960, 610);
  const window = on(960, 380, 1.62, 960, 500);
  if (t < stranger - 0.9) return zoomTo(HOME, door, s2(lin(s.a + 0.75, s.a + 2.5, t)));
  if (t < invents - 0.25) return zoomTo(door, window, s2(lin(stranger - 0.9, stranger + 0.75, t)));
  return zoomTo(window, on(960, 372, 1.06, 960, 372), q4(lin(invents - 0.25, invents + 1.25, t)));
};
const housePicture = (ctx, t, s, extra) => {
  const [name, stranger, reading, invents] = [s.w('Insilico'), s.w('stranger'), s.w('reading'), s.w('invents')];
  shot(ctx, houseCam(t, s), (c) => facade(c, t, {
    walk: lin(s.a - 0.4, stranger - 0.75, t), name: lin(name - 0.05, name + 0.5, t), turn: s2(lin(stranger - 0.1, reading + 0.3, t)), line: q4(lin(invents - 0.05, invents + 1.5, t)), ...extra,
  }));
};
const lampToWindow = (ctx, u, before, after, t, s) => carry(ctx, u, before, after, {
  from: [...through(push(t, s, 0.055, 860, 500), LAMP), LAMP[2]], to: ROUND, fade: [0.36, 0.58], keep: 0.3,
  draw: (c, x, y, r, share) => { const a = Math.sin(Math.PI * share) ** 0.7; halo(c, x, y, r * 1.7, '#bfe4e0', 0.5 * a); faded(c, a, (q) => form(q, circlePts(x, y, r, 90), '#7fc8d2', fade(x - r, y - r, x, y, '#e4f6ee', 0.8), fade(x + r, y + r, x, y, '#2a6a92', 0.7))); },
});

// ── 4.04 · one grain in mountains of data ──
const mountainsPicture = (ctx, t, s) => {
  const [combed, single, grain, scar, aging] = [s.w('combed'), s.w('single'), s.w('protein'), s.w('scarring'), s.w('aging')];
  paperMountains(ctx, t, {
    comb: lin(combed - 0.25, single + 0.55, t), found: s2(lin(single - 0.1, single + 0.3, t)), close: q4(lin(single + 0.3, grain + 0.6, t)), spin: s2(lin(aging - 0.85, aging + 0.1, t)),
    names: [lin(scar - 0.05, scar + 0.35, t), lin(aging - 0.05, aging + 0.35, t)], drift: lin(s.a, s.b, t),
  });
};
/** The golden line falls into the shape of a mountain ridge */
function lineToRidge(ctx, u, before, after, t, s) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  change(ctx, u, leaving(before, u, (q) => housePicture(q, t, s, { line: 0 })), after);
  const line = morph(LINE.map((point) => through(houseCam(t, s), point)), ridgeLine(), s2(lin(0.05, 0.75, u)));
  const cool = Math.round(s2(lin(0.4, 0.9, u)) * 12) / 12;
  strokeLine(ctx, line, s2(lin(0, HANDOVER, u)) * (1 - s2(lin(0.8, 1, u))), [[34, '#d98f3a', 0.2], [11, mixHex(P.g2, '#86bcc0', cool), 1], [4, '#fffbe6', 0.95 - 0.6 * cool]]);
  return undefined;
}
function strokeLine(ctx, points, alpha, layers) {
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (const [width, colour, strength] of layers) {
    ctx.strokeStyle = colour;
    ctx.globalAlpha = strength * alpha;
    ctx.lineWidth = width;
    ctx.beginPath();
    points.forEach(([x, y]) => ctx.lineTo(x, y));
    ctx.stroke();
  }
  ctx.restore();
}

// ── 4.05 · one molecule after the other at the notch ──
const pocketPicture = (ctx, t, s) => {
  const [second, drew, chemist, kept, best] = [s.w('second'), s.w('drew'), s.w('chemist'), s.w('kept'), s.w('promising')];
  const starts = [drew - 0.1, drew + 0.95, drew + 1.95, drew + 2.9, drew + 3.85];
  pocket(ctx, t, { tries: starts.map((a) => lin(a, a + 2.1, t)), last: lin(kept - 1.25, best + 0.9, t), chemist: s2(lin(chemist - 0.4, chemist + 0.2, t)), second: s2(lin(second - 0.1, second + 0.5, t)), still: s2(lin(best, best + 0.5, t)) });
};
const grainToBlock = (ctx, u, before, after, t) => carry(ctx, u, before, after, {
  from: [...GRAINPLACE, 236], to: [300, 480, 440], fade: [0.34, 0.56], keep: 0.5,
  draw: (c, x, y, r, share) => faded(c, 1 - s2(lin(0.5, 0.86, share)), (q) => protein(q, t, x, y, r, { found: 1 - share, spin: 1, detail: 1 })),
});

// ── 4.06, 4.07 · the short bridge and the old road ──
const bridgePicture = (ctx, t, s) => {
  const [blank, year, half, swallows, years] = [s.w('blank'), s.w('year'), s.w('half'), s.w('swallows'), s.w('years')];
  const low = s.r('4.07');
  bridge(ctx, t, {
    blank: lin(blank - 0.1, blank + 0.35, t), mol: 1, piers: 20.4 * lin(blank + 0.35, half + 0.1, t), labels: [lin(year - 0.1, year + 0.35, t), lin(s.w('two and a half') - 0.05, s.w('two and a half') + 0.4, t), lin(years - 0.1, years + 0.4, t)],
    road: s2(lin(low + 0.1, years + 0.2, t)), cart: kf(t, [[low - 0.2, 0], [swallows - 0.3, 0.03], [s.b + 0.6, 0.62]]), drift: lin(s.a, s.b, t),
  });
};
const fitToPeak = (ctx, u, before, after) => carry(ctx, u, before, after, {
  from: POCKET, to: PEAK, fade: [0.34, 0.56], keep: 0.55, draw: (c, x, y, size) => molecule(c, RENTO, x, y, size, { gold: 1, glow: 0.9 }),
});

// ── 4.08 · the molecule turns and is a tablet ──
const tabletPicture = (ctx, t, s) => { const word = s.w('rentosertib'); namedTablet(ctx, t, { turn: lin(s.a - 0.2, s.a + 0.7, t), name: lin(word - 0.15, word + 0.6, t) }); };
const peakToTablet = (ctx, u, before, after) => carry(ctx, u, before, after, {
  from: PEAK, to: [...tabletPoint([TAB[0], TAB[1] + 20]), 4.4], fade: [0.34, 0.58], keep: 0.35,
  draw: (c, x, y, size, share) => faded(c, 1 - s2(lin(0.6, 0.95, share)), (q) => molecule(q, RENTO, x, y, size, { gold: 1, glow: 0.8, squash: Math.max(0.12, Math.abs(Math.cos(Math.PI * s2(lin(0.15, 0.95, share))))) })),
});

// ── 4.09 · two sails that turn to leather ──
const breathing = (t, s) => Math.sin((t - s.a) * 2.4) * s2(lin(s.a + 0.7, s.a + 1.5, t)); // still until they have landed
const rocking = (t, s) => Math.sin((t - s.a - 0.7) * 2.1) * s2(lin(s.a + 0.7, s.a + 1.2, t)) * (1 - s2(lin(s.w('scar') - 0.2, s.b - 0.4, t))); // the stiffer the sails, the less it moves
const sailPicture = (ctx, t, s) => { const [stiffens, scar] = [s.w('stiffens'), s.w('scar')]; sails(ctx, t, { breath: breathing(t, s), stiff: s2(lin(stiffens - 0.15, scar + 0.5, t)), sea: rocking(t, s), cloth: landed > 0 }); };
/** Two outlines grow into two others over the change of the pictures */
function outlines(ctx, u, before, after, pairs, last = 0.8) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  change(ctx, u, before, after);
  const e = q4(lin(0, 0.95, u));
  const seen = s2(lin(0, 0.12, u)) * (1 - s2(lin(last, 1, u)));
  for (const { from, to, tone, shade } of pairs) {
    const outline = morph(from, to, e);
    const xs = outline.map(([x]) => x);
    const [left, right] = [Math.min(...xs), Math.max(...xs)];
    const mid = outline.reduce((sum, [, y]) => sum + y, 0) / outline.length;
    faded(ctx, seen, (c) => body(c, outline, tone, fade(left - 20, mid - 300, (left + right) / 2, mid, '#fffbe6', 0.8), fade(right + 20, mid + 320, (left + right) / 2, mid, shade, 0.7), rim(outline, '#fffbe6', 7, 0.7)));
  }
  return undefined;
}
/** The same outline, but its first point (and its direction) fits the other one, so a morph does not twist */
const aligned = (points, like) => {
  let best = { low: Infinity };
  for (const list of [points, points.toReversed()]) {
    for (let k = 0; k < list.length; k += 4) {
      const low = like.reduce((sum, [x, y], i) => { const [px, py] = list[(i + k) % list.length]; return i % 8 ? sum : sum + Math.hypot(px - x, py - y); }, 0);
      if (low < best.low) best = { low, list, k };
    }
  }
  return best.list.map((_, i) => best.list[(i + best.k) % best.list.length]);
};
const tabletToSails = (ctx, u, before, after) => {
  const [top, low] = halves();
  outlines(ctx, u, before, waiting(after, 0.72, u), [[top, sailOutline(-1)], [low, sailOutline(1)]].map(([from, to]) => ({ from: aligned(resample(from, 160), to), to, tone: '#efe3cb', shade: '#8f8fa8' })), 0.72);
};

// ── 4.10 · the box and the label nobody stuck on ──
const boxPicture = (ctx, t, s) => { const [never, reverse] = [s.w('never'), s.w('reverse')]; drugBox(ctx, t, { lift: lin(never - 0.15, reverse + 0.05, t), bow: 1, name: lin(s.a + 0.05, s.a + 0.6, t) }); };
const [bx, by, bw, bh] = BOXFRONT;
const sailsToBox = (ctx, u, before, after) => {
  const front = boxPts(bx, by, bw, bh);
  const side = resample([[bx + bw + 90, by - 17], [bx + bw + 180, by - 34], [bx + bw + 180, by + bh - 62], [bx + bw, by + bh], [bx + bw, by]], 160);
  outlines(ctx, u, before, after, [{ from: aligned(sailOutline(1), side), to: side, tone: '#4a5a80', shade: '#0a1836' }, { from: aligned(sailOutline(-1), front), to: front, tone: '#e9dcc0', shade: '#8f93a8' }]);
};

// ── 4.11 · six clocks, one blood ──
const SIXWAY = [0.045, 960, 700];
const sixPicture = (ctx, t, s, extra) => {
  const [blood, six, four, person, all, same] = [s.w('blood'), s.w('six'), s.w('four'), s.w("person's"), s.w('all'), s.w('same')];
  const shiver = (k) => 1.5 * Math.sin(t * 7.3 + k * 2) * Math.sin(t * 3.1 + k) * lin(all - 0.2, all + 0.1, t);
  shot(ctx, push(t, s, ...SIXWAY), (c) => sixClocks(c, t, {
    blood: s2(lin(blood - 0.3, six + 0.55, t)), lit: SIX.map((_, i) => lin(six - 0.1 + i * 0.13, six + 0.2 + i * 0.13, t)), band: lin(four - 0.05, person + 0.1, t), same: s2(lin(all - 0.05, same + 0.1, t)), odd: [shiver(0), shiver(1)], candles: () => landed, ...extra,
  }));
};
/** The front of the box falls into six slices, and they are the candles */
const boxToCandles = (ctx, u, before, after) => outlines(ctx, u, before, waiting(after, 0.72, u), SIX.map(({ x, h }, i) => ({ from: boxPts(bx + (i * bw) / 6, by, bw / 6, bh), to: boxPts(x - 52, FOOT + 10 - h * 0.5, 104, h * 0.5), tone: '#e6d6b2', shade: '#6a5a86' })), 0.72);

// ── 4.12 · two of them after a month ──
const MONTHWAY = [0.03, 960, 420];
const monthPicture = (ctx, t, s) => {
  const [four, weeks, largest, around, three, younger, dummy] = [s.w('four'), s.w('weeks'), s.w('largest'), s.w('around'), s.w('three'), s.w('younger'), s.w('dummy')];
  const turn = (at) => s2(lin(four - 0.45, weeks + 1.5, at));
  shot(ctx, push(t, s, ...MONTHWAY), (c) => twoClocks(c, t, {
    sky: turn(t) + 0.05 * lin(s.a, s.b, t), trail: Math.min(1, (turn(t + 0.05) - turn(t - 0.05)) * 14),
    month: (0.52 + mix(0, 0.94, s2(lin(four - 0.45, weeks + 1.5, t))) + 0.03 * lin(weeks + 1.5, dummy, t)) % 1, apart: s2(lin(around - 0.5, three + 0.4, t)), strokes: [0, 1, 2].map((i) => s2(lin(three - 0.1 + i * 0.13, three + 0.32 + i * 0.13, t))),
    labels: [lin(largest - 0.05, largest + 0.4, t), lin(dummy - 0.05, dummy + 0.35, t)], text: lin(three + 0.1, younger, t), source: lin(largest + 0.6, largest + 1.1, t), pair: landed,
  }));
};
const twoStepForward = (ctx, u, before, after, t, s) => {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  if (u < 0.58) shot(ctx, zoomTo(HOME, on(960, 500, 1.3, 960, 540), q4(u)), leaving(before, u, (q) => sixPicture(q, t, s, { candles: (i) => (i === 0 || i === 3 ? 0 : 1) })));
  faded(ctx, s2(lin(0.34, 0.58, u)), waiting(after, 0.84, u));
  const e = q4(u);
  const seen = s2(lin(0, HANDOVER, u)) * (1 - s2(lin(0.84, 1, u)));
  const cam = push(t, s, ...SIXWAY);
  const starts = [SIX[0], SIX[3]].map(({ x, h }) => [...through(cam, [x, FOOT + 10]), h * cam.s]);
  starts.forEach(([x, y, h], i) => faded(ctx, seen, (c) => candle(c, mix(x, PAIR[i].x, e), mix(y, PAIR_FOOT + 12, e), mix(h, PAIR_H, e), { t: t + i * mix(5.1, 2.2, e), age: mix(58 + 0.8 * i, 60, e), wide: mix(0.17, 0.19, e), lit: 1, run: mix(0.55, i ? 0.8 : 0.4, e), band: i ? 1 - s2(lin(0, 0.4, u)) : u < 0.84 ? 1 : 1 - s2(lin(0.84, 1, u)), side: 1, gap: 0.03, flameSize: mix(0.16, 0.15, e), puddle: mix(0.5, 0.6, e) })));
  return undefined;
};

// ── 4.13 to 4.16 · the honest limit: very small in a dark hall ──
/** way 0..1 = the camera draws back */
const hallAt = (way01) => on(960, 700, 1.42 - 0.4 * way01, 960, 640 + 60 * way01);
/** Back until the two others are in the picture, then slower */
const back = (t, s) => 0.86 * s2(lin(s.a + 0.7, s.r('4.14') + 0.7, t)) + 0.14 * lin(s.a + 1.5, s.b + 0.5, t);
const hallPicture = (ctx, t, s, extra) => {
  const [other, ten, blink] = [s.r('4.14'), s.w('ten'), s.w('blink')];
  const closed = Math.max(0, 1 - Math.abs(t - blink - 0.08) / 0.3);
  const shiver = (k) => 2.6 * Math.sin(t * 6.1 + k * 2) * Math.sin(t * 2.7 + k);
  shot(ctx, hallAt(back(t, s)), (c) => hall(c, t, { aside: s2(lin(other - 0.05, other + 0.6, t)), odd: [shiver(0), shiver(1)], people: lin(ten - 1.35, ten + 0.8, t), month: t < blink + 0.08 ? 0.5 : 0.26, ...extra }));
  lids(ctx, Math.min(1, closed * 1.25));
};
/** The camera draws back until the two candles are two points of light in a hall */
const farBack = (ctx, u, before, after, t, s) => {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const [a, b] = HALL.feet.map((foot) => through(hallAt(0), foot));
  const cam = push(t, s, ...MONTHWAY);
  const size = (b[0] - a[0]) / (PAIR[1].x - PAIR[0].x) / cam.s;
  const e = q4(u);
  const there = on(...through(cam, [960, PAIR_FOOT + 12]), size, 960, a[1] + 4);
  const from = zoomTo(HOME, there, e);
  const own = { s: from.s / size, x: from.x - (from.s / size) * there.x, y: from.y - (from.s / size) * there.y };
  shot(ctx, own, after);
  faded(ctx, 1 - s2(lin(0.3, 0.6, u)), (c) => shot(c, from, before));
  return undefined;
};

// ── 4.17 · a younger clock is not yet a younger body ──
const questionPicture = (ctx, t, s, extra) => {
  const [clock, still, answer] = [s.w('clock'), s.w('body'), s.w('answer')];
  const drop = Math.max(0, t - answer + 0.12);
  question(ctx, t, { age: mix(57, 45, s2(lin(s.w('younger') - 0.05, clock + 0.45, t))), person: lin(clock + 0.05, still + 0.15, t), sign: [lin(still - 0.1, still + 0.3, t), lin(still + 0.05, still + 0.45, t)], tip: drop > 0 ? 0.52 * (1 - Math.cos(drop * 9) * Math.exp(-drop * 3.4)) : 0, flame: landed, ...extra });
};
const oneToTall = (ctx, u, before, after, t, s) => carry(ctx, u, leaving(before, u, (q) => hallPicture(q, t, s, { lone: 0 })), waiting(after, 0.86, u), {
  from: [...through(hallAt(back(t, s)), [HALL.feet[0][0], HALL.feet[0][1] + 4]), HALL.h * hallAt(back(t, s)).s], to: [TALLONE.x, TALLONE.foot + 14, TALLONE.h], fade: [0.34, 0.56], keep: 0.3, land: [HANDOVER, 1],
  draw: (c, x, y, h, share) => faded(c, 1 - s2(lin(0.86, 1, share)), (q) => candle(q, x, y, h, { t, age: 57, wide: mix(0.24, 0.19, share), lit: 1, run: mix(0.3, 0.4, share), flameSize: mix(0.34, 0.14, share), puddle: 0.7 * share })),
});

// ── 4.18, 4.19 · a pill, and the body it goes through ──
const PILLWAY = [0.05, 960, 640];
const pillPicture = (ctx, t, s, extra) => {
  const [look, tested, pill, shaped, software, carried, blood, everything] = ['look', 'tested', 'pill', 'shaped', 'software', 'carried', 'blood', 'everything'].map((word) => s.w(word));
  const since = Math.max(0, t - s.a - 0.35); // when the bar has hit it
  shot(ctx, push(t, s, ...PILLWAY), (c) => sleeper(c, t, {
    lamp: 0.3 + 0.7 * s2(lin(look - 0.1, look + 0.35, t)), rock: Math.sin(since * 11) * Math.exp(-since * 2.6) * Math.min(1, since * 8), walk: lin(s.a - 0.1, tested + 0.55, t), down: lin(pill - 0.35, pill + 0.75, t),
    line: s2(lin(pill + 0.15, software, t)), plan: lin(shaped - 0.15, shaped + 0.8, t), sink: lin(carried - 0.15, blood + 0.05, t), flow: lin(blood - 0.02, everything + 0.35, t), ...extra,
  }));
};
/** The bar of the crooked sign comes down and is the groove of the tablet */
function barToGroove(ctx, u, before, after, t, s) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  if (u < 0.5) leaving(before, u, (q) => questionPicture(q, t, s, { fall: 1 }), 0.05)(ctx);
  ground(ctx, 'lights out', (x, y) => 0.3 + 0.5 * near(x, y, 940, 700, 900, 0.62, 1.7), [[0, '#07163a'], [1, '#1c4f74']], { alpha: s2(lin(0.06, 0.34, u)) }); // the lights go out, only the bar still shines
  faded(ctx, s2(lin(0.3, 0.55, u)), after);
  const e = xo(lin(0.05, 0.85, u));
  const [x, y] = [mix(940, GROOVE[0], e), mix(538, GROOVE[1], e) - 60 * Math.sin(Math.PI * e)];
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(mix(0.52, -0.036, e));
  const [half, thick] = [mix(104, 194, e), mix(14, 8, e)];
  const cool = Math.round(s2(lin(0.45, 0.95, u)) * 12) / 12;
  faded(ctx, s2(lin(0, 0.05, u)) * (1 - s2(lin(0.9, 1, u))), (c) => form(c, (q) => q.roundRect(-half, -thick, 2 * half, 2 * thick, thick * 0.7), mixHex(P.g2, '#6f789a', cool), fade(-half, -thick, 0, thick, mixHex('#fff4cc', '#8a92ac', cool), 0.8)));
  ctx.restore();
  return undefined;
}

// ── 4.20, 4.21 · two machines on one stream ──
const loopPicture = (ctx, t, s) => {
  const [read, organs, design, mol, again, round] = [s.w('read'), s.w('organs'), s.w('design'), s.w('molecule'), s.w('read again'), s.w('loop')];
  shot(ctx, on(960, 540, 1 + 0.02 * lin(s.a, s.b, t), 960, 540), (c) => eight(c, t, {
    read: kf(t, [[read - 0.3, 0], [read, 1, s2], [organs + 0.5, 1], [organs + 1.0, 0, s2]]), design: lin(design - 0.2, mol + 0.75, t), back: lin(mol + 0.65, again + 0.1, t), again: s2(lin(again - 0.1, again + 0.3, t)), round: lin(round - 0.15, round + 1.35, t), higher: bk(lin(round, round + 0.6, t)), stream: landed > 0,
  }));
};
/** Seen from higher and higher the river through the body closes to a figure of eight */
function riverToEight(ctx, u, before, after, t, s) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const e = q4(u);
  shot(ctx, on(960, 640, 1, 960, 640 + 120 * e), leaving(before, u, (q) => pillPicture(q, t, s, { stream: 0 })));
  faded(ctx, s2(lin(0.26, 0.56, u)), waiting(after, 0.88, u));
  const cam = push(t, s, ...PILLWAY);
  const line = morph(BODYLINE.map((point) => through(cam, point)).map(([x, y]) => [x, y + 120 * e]), EIGHTLINE, s2(lin(0.05, 0.9, u)));
  const wide = s2(lin(0.1, 0.9, u));
  strokeLine(ctx, line, s2(lin(0, 0.08, u)) * (1 - s2(lin(0.88, 1, u))), [[mix(30, 78, wide), '#040d20', 0.5 * wide], [mix(16, 58, wide), '#7a4a24', wide], [mix(13, 46, wide), '#c98a34', 1], [mix(6, 20, wide), P.g2, 0.9]]);
  return undefined;
}

export default () => filmed([
  { id: '4.01', draw: lungsOnLight, out: way(lampToWindow) },
  { id: '4.02', draw: housePicture, out: way(lineToRidge, 0.25, 1.3) },
  { id: '4.04', draw: mountainsPicture, out: way(grainToBlock, 0.3) },
  { id: '4.05', draw: pocketPicture, out: way(fitToPeak, 0.35) },
  { id: '4.06', draw: bridgePicture, out: way(peakToTablet, 0.45, 1.1) },
  { id: '4.08', draw: tabletPicture, out: way(tabletToSails, 0.35, 1.1) },
  { id: '4.09', draw: sailPicture, out: way(sailsToBox, 0.35, 1.1) },
  { id: '4.10', draw: boxPicture, out: way(boxToCandles, 0.35) },
  { id: '4.11', draw: sixPicture, out: way(twoStepForward, 0.35) },
  { id: '4.12', draw: monthPicture, out: way(farBack, 0.4, 1.4) },
  { id: '4.13', draw: hallPicture, out: way(oneToTall, 0.55, 1) },
  { id: '4.17', draw: questionPicture, out: way(barToGroove, 0.35, 1.1) },
  { id: '4.18', draw: pillPicture, out: way(riverToEight, 0.35, 1.3) },
  { id: '4.20', draw: loopPicture, out: joins['4.21'] },
]);
