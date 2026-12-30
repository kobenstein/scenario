// Station D, first part, 8:10 to 8:44, rows 4.22 to 4.32: for everyone, the channel, the loop inside you, and the question from the mirror.
import { blister, foilPage, holdingHand, sunToTablet, undressing } from '../lib/d_blister.mjs';
import { desk, emptySheet, pencilHand, pencilLine } from '../lib/d_desk.mjs';
import { CHEST, dawnRoom, frameFromBehind, goldenLoop, loopAt, notesFromBehind, OVAL, palmOnGlass, smallChandelier, waves } from '../lib/d_glass.mjs';
import { between, clipTo, faded, lineOf, on, paged, shot, shotOf, through, way } from '../lib/d_kit.mjs';
import { channelNote } from '../lib/d_note.mjs';
import { plain, plainState, pushSun, SLOPE, STUCK, sunAt } from '../lib/d_plain.mjs';
import { c3i, form, glide, kf, lin, mix, q4, s2, trace, xo } from '../../../../bausatz/index.mjs';

// ── 4.22, 4.23 · light for every single one ──
const plainShot = (ctx, t, s) => { const { S, ...state } = plainState(t, s.a, s.w); plain(ctx, t, S, state); };

// ── 4.24 · help push ──
const pushState = (t, a, w) => {
  const [want, push] = [w('want'), w('push')];
  return { up: kf(t, [[push - 0.06, 0], [push + 0.5, 130, xo], [push + 1.2, 150]]) + 5 * Math.sin((t - a) * 2.2) * (1 - lin(push - 0.5, push, t)), strain: s2(lin(a + 0.25, push - 0.15, t)) * (1 - 0.6 * lin(push + 0.3, push + 0.8, t)), come: (i) => s2(lin(a - 0.25 + i * 0.13, want + 0.1 + i * 0.13, t)) };
};
const pushShot = (ctx, t, s) => shot(ctx, on(960, 600, 1 + 0.05 * lin(s.a + 0.3, s.b + 0.5, t), 960, 600), (c) => pushSun(c, t, pushState(t, s.a, s.w)));
/** A slope rises in front of the crowd up to the horizon, bulges into the hill, and the small sun on it into the big one */
const horizonToHill = (ctx, u, before, after, t, s) => {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const next = pushState(t, s.b, s.w);
  const { S } = plainState(t, s.a, s.w);
  const horizon = S.yh + 8;
  const e = q4(lin(0.24, 0.96, u));
  const cam = on(960, 600, 1 + 0.05 * lin(s.b + 0.3, s.b + 2.8, t), 960, 600);
  const [bx, by] = sunAt(next.up);
  const disc = [mix(S.X(21, 120), bx, e), mix(horizon - 52, by, e), Math.exp(mix(Math.log(84), Math.log(STUCK.r), e))];
  const hill = (c) => shot(c, cam, (q) => pushSun(q, t, { ...next, hill: mix(0.02, 1, e), horizon, disc, k: disc[2] / STUCK.r }));
  if (u < 0.46) {
    before(ctx);
    const line = Array.from({ length: 33 }, (_, i) => { const x = -80 + i * 65; return [x, mix(1190, horizon + 6, s2(lin(0, 0.4, u))) - 70 * Math.sin(x / 420 + 0.6) * Math.sin(Math.PI * lin(0, 0.4, u))]; });
    ctx.save();
    clipTo(ctx, [...line, [2080, 1240], [-80, 1240]]);
    hill(ctx);
    ctx.restore();
    lineOf(ctx, line, [[16, '#f39a7c', 0.5], [6, '#ffd394', 0.9]]);
  }
  faded(ctx, s2(lin(0.3, 0.46, u)), hill);
  faded(ctx, s2(lin(0.9, 1, u)), after);
  return undefined;
};

/** Foil runs over the hill from the right, the sun gets stretched into the tablet */
const hillToFoil = between((ctx, u, _, after, t, s) => {
  const state = pushState(t, s.a, s.w);
  const { up } = state;
  const [sx, sy] = sunAt(up);
  const wide = 1 + 0.05 * lin(s.a + 0.3, s.b + 0.5, t);
  const e = q4(u);
  const front = mix(2360, -520, e);
  shot(ctx, on(960, 600, wide, 960, 600), (c) => pushSun(c, t, { ...state, disc: [sx, sy, mix(STUCK.r, 40, s2(lin(0, 0.45, u)))] })); // behind the gold its place gets empty
  const edge = Array.from({ length: 13 }, (_, i) => [front + 420 - i * 60 + (i % 2 ? 26 : -26), -60 + i * 100]);
  ctx.save();
  ctx.beginPath();
  trace(ctx, [...edge, [2600, 1140], [2600, -60]]);
  ctx.clip();
  foilPage(ctx);
  ctx.restore();
  form(ctx, [...edge, ...edge.toReversed().map(([x, y], i) => [x + 46 + 20 * (i % 3), y])], '#fffaff');
  const lift = 1100 * lin(0, 0.42, u) ** 1.6; // the sun comes out from behind the hill
  ctx.save();
  ctx.beginPath();
  trace(ctx, [[-200, -200], [2100, -200], ...SLOPE.toReversed().map(([x, y]) => [960 + (x - 960) * wide, 600 + (y - 600) * wide + lift])]);
  ctx.clip();
  faded(ctx, s2(lin(0, 0.16, u)), (c) => sunToTablet(c, [960 + (sx - 960) * wide, 600 + (sy - 600) * wide, STUCK.r * wide], s2(lin(0.1, 0.9, u))));
  ctx.restore();
  holdingHand(ctx, 1 - xo(lin(0.55, 1, u)));
  faded(ctx, lin(0.9, 1, u), after);
});

// ── 4.25 to 4.28 · the tablet, how such a picture is made, the first line of a new one, the note ──
const LOOP = Array.from({ length: 181 }, (_, i) => { const a = -0.5 + (i / 180) * 2 * Math.PI; return [600 - 440 * Math.sin(a), 560 + 210 * Math.sin(2 * a)]; });
const DRAWN = 0.84; // of the loop, before the note comes
const deskCam = (t, s) => {
  const [learn, share, note] = [s.r('4.26'), s.r('4.27'), s.r('4.28')];
  const [size, x, y] = glide(t, [[learn - 0.1, [0, 960, 540]], [learn + 1.0, [-0.42, 960, 520]], [share - 0.2, [-0.4, 930, 540]], [share + 1.4, [-0.2, 760, 560]], [note + 0.5, [-0.17, 990, 545]], [s.b + 0.6, [-0.1, 960, 560]]]);
  return on(x, y, Math.exp(size));
};
const deskShot = (ctx, t, s, { loop = 1 } = {}) => {
  const [torn, learn, share, waitlist, pinned] = [s.a + 0.28, s.r('4.26'), s.r('4.27'), s.r('4.28'), s.w('pinned')];
  const pack = (c) => blister(c, Math.min(t, learn), { age: Math.min(t, learn) - torn, press: s2(lin(torn - 0.26, torn, t)) });
  if (t < learn - 0.1) return pack(ctx);
  shot(ctx, deskCam(t, s), (c) => {
    desk(c, { paints: s2(lin(learn + 1.05, learn + 2.0, t)) });
    if (t < learn + 2.75) {
      c.save();
      c.beginPath();
      c.rect(0, 0, 1920, 1080);
      c.clip();
      undressing(c, [0.15, 0.55, 0.98, 1.55].map((from) => mix(-160, 2100, lin(learn + from, learn + from + 1.0, t))), pack);
      c.restore();
    }
    faded(c, lin(learn + 2.4, learn + 2.75, t), emptySheet);
    const drawn = DRAWN * s2(lin(share + 0.12, waitlist - 0.35, t));
    const end = pencilLine(c, LOOP, loop ? drawn : 0);
    const [come, go] = [s2(lin(share - 0.8, share + 0.1, t)), c3i(lin(waitlist - 0.4, waitlist + 0.05, t))];
    if (come > 0 && go < 1) pencilHand(c, end[0] + 1500 * (1 - come) + 1300 * go, end[1] + 1000 * (1 - come) + 900 * go, { lift: 90 * (1 - come) + 60 * go });
    channelNote(c, 1370, 300, 900, { land: t - waitlist + 0.12, pin: t - pinned, t });
  });
  return undefined;
};

// ── 4.29 to 4.32 · the loop in your chest, candle after candle, and the question from the other side of the mirror ──
const roomCam = (t, s) => {
  const [one, back] = [s.w('one part'), s.r('4.31')];
  const [size, x, y] = glide(t, [[s.a - 0.4, [0.5, 1130, 600]], [one - 0.2, [0.86, 1060, 540]], [back - 0.2, [1.02, 1040, 520]], [back + 1.35, [0, 960, 540]], [s.b + 0.5, [-0.06, 960, 540]]]);
  const [px, py] = [mix(960, CHEST[0], lin(0, 0.5, size)), mix(540, CHEST[1], lin(0, 0.5, size))];
  return on(px, py, Math.exp(size), x, y);
};
const HALF = 150; // half the width of the eight in your chest
const roomShot = (ctx, t, s, { loop = 1 } = {}) => {
  const [loopWord, one, part, time, back, which, feel, first] = [s.w('that loop'), s.w('one part'), s.w('part'), s.w('a time'), s.r('4.31'), s.r('4.32'), s.w('feel'), s.w('first')];
  const open = q4(lin(one - 0.75, one - 0.05, t));
  const grown = (i) => lin(0, 0.6, t - [one, part, time][i] + 0.12);
  const breath = 0.5 + 0.5 * Math.sin((t - loopWord) * 2.6);
  shot(ctx, roomCam(t, s), (c) => {
    dawnRoom(c, t, { warm: loop * (0.35 + 0.25 * breath) + 0.35 * open, up: lin(back, s.b, t) });
    smallChandelier(c, t, { there: s2(lin(0.4, 1, open)), grown });
    if (loop) goldenLoop(c, loopAt(...CHEST, HALF, open), 0.8, { drawn: closing(t, s), run: t > loopWord + 0.35 && open < 1 ? (t - loopWord) * 0.42 : null, amount: 1 });
  });
  const out = q4(lin(back - 0.1, back + 1.2, t));
  if (out <= 0) return;
  const rest = s2(lin(first + 1.0, s.r('5.01') - 0.25, t));
  const size = Math.exp(mix(Math.log(5.6), Math.log(mix(1.72, 1, rest)), out));
  const middle = [OVAL.x, mix(560, OVAL.y, Math.max(rest, 0))];
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(...middle, OVAL.rx * size, OVAL.ry * size, 0, 0, 7);
  ctx.clip();
  shot(ctx, on(985, 590, mix(1, 0.62, rest), middle[0] + 25 * mix(1, 0.62, rest), middle[1] + 30 * mix(1, 0.62, rest)), (c) => palmOnGlass(c, t, xo(lin(first - 0.28, first + 0.1, t))));
  ctx.restore();
  frameFromBehind(ctx, middle, size, { shine: s2(lin(first + 0.6, s.r('5.01') - 0.1, t)) });
  notesFromBehind(ctx, t, middle, size, (i) => s2(lin(0, 0.4, t - [which + 0.1, which + 0.55, feel - 0.2][i])));
  waves(ctx, middle, [0, 0.42, 0.9, 1.45].map((late) => t - first - late));
};
/** How far the line of the pencil has closed to an eight */
const closing = (t, s) => mix(DRAWN, 1, s2(lin(s.w('closes') - 0.05, s.w('that loop') + 0.3, t)));
/** You look up from the desk, and there you stand: the desk sinks out of the picture, its line stays in the air, turns to gold and flies into your chest */
const lineToChest = between((ctx, u, _, after, t, s) => {
  const e = q4(lin(0.05, 0.95, u));
  const next = shotOf(s, '4.29', '5.01');
  const [from, to] = [deskCam(t, s), roomCam(t, next)];
  const middle = [600, 560, 440].map((value, i) => (i < 2 ? through(from, [600, 560])[i] : value * from.s));
  const goal = [...through(to, CHEST), HALF * to.s];
  const [x, y] = [mix(middle[0], goal[0], e), mix(middle[1], goal[1], e) - 60 * Math.sin(Math.PI * e)];
  const half = Math.exp(mix(Math.log(middle[2]), Math.log(goal[2]), e));
  const edge = 1150 * q4(lin(0.06, 0.82, u)); // the far edge of the desk
  if (edge > 0.5) paged(ctx, (c) => shot(c, on(960, 540, 1.06 - 0.06 * e, 960, 540 + 90 * (1 - e)), (q) => roomShot(q, t, next, { loop: 0 })));
  if (edge < 1110) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(-10, edge - 0.5, 1940, 1200);
    ctx.clip();
    shot(ctx, { s: 1, x: 0, y: edge }, (c) => deskShot(c, t, s, { loop: u < 0.17 ? 1 : 0 }));
    const lip = Math.min(1, edge / 40);
    ctx.fillStyle = `rgba(255,214,150,${0.85 * lip})`;
    ctx.fillRect(-10, edge, 1940, 7);
    ctx.fillStyle = `rgba(40,20,70,${0.35 * lip})`;
    ctx.fillRect(-10, edge + 7, 1940, 12);
    ctx.restore();
  }
  const points = loopAt(x, y, half);
  faded(ctx, s2(lin(0.02, 0.17, u)) * (1 - s2(lin(0.4, 0.6, u))), (c) => lineOf(c, points.slice(0, Math.round(DRAWN * 180) + 1), [[22, '#b5561a', 0.8]])); // gold on cream needs a dark rim
  goldenLoop(ctx, points, mix(1, 0.8 * to.s, e), { drawn: DRAWN, amount: s2(lin(0, 0.17, u)) });
  faded(ctx, s2(lin(0.8, 1, u)), after);
});

export default () => [
  { id: '4.22', draw: plainShot, out: way(horizonToHill, 0.45, 1.0) },
  { id: '4.24', draw: pushShot, out: way(hillToFoil, 0.55, 0.8) },
  { id: '4.25', draw: deskShot, out: way(lineToChest, 0.45, 1.1) },
  { id: '4.29', draw: roomShot },
];
