// S.09: the sentence of the film. An empty text field lies across the night sky with a blinking cursor in it. It stops blinking, tips over and is the line we have seen all along.
// It wanders over the sky, behind it thirty lights go on, and this time the star has its middle.
import {
  art, clamp, form, H, halo, lin, memo, mix, mixHex, osc, personF, plate, prng, q4, rgba, s2, sh, soft, type, W, widthOf, xi, xo,
} from '../../../../bausatz/index.mjs';
import { GOLD, LINE, WHO } from './look.mjs';
import { line } from './line.mjs';
import { chirp, hornScene } from './s5_horns.mjs';
import { heard, inside, stars, still, way } from './s5_parts.mjs';
import { light, star, starPts } from './star.mjs';

const FIELD = { x: 64, y: 62, w: W - 128, h: 742 };
const CURSOR = { x: 172, top: 172, long: 520, w: 13 };
const SWEEP = [6, 900]; // the line runs from here down to the edge of the land
export const STAR = { x: 1330, y: 508, r: 440 }; // larger than on the roof in H.01, and you stand right under it again
const TEXT = { x: 250, rows: [402, 536], wide: 618 };
const YOU = { x: 1330, y: 984, h: 78 };

const times = (s) => {
  const w = heard(s);
  const tip = w('started', 'S.09') - 0.06;
  return { a: s.r('S.09'), stop: w('stopped', 'S.09'), talk: w('talking', 'S.09'), tip, sweep: tip + 0.36, end: tip + 1.16, middle: tip + 1.3, e: s.r('S.10') };
};

/** Deeper than the picture, because the camera sinks out of it */
const night = () => memo('5 cursor night', () => plate(W + 160, H + 480, (x, y) => {
  const band = Math.exp(-(((y - 620 + 0.34 * x) / 190) ** 2)); // the milky way
  return clamp(0.1 + 0.3 * Math.min(1, y / H) ** 2 +0.2 * band + 0.1 * band * Math.sin(x * 0.011) * Math.sin(y * 0.017));
}, [[0, '#040720'], [0.35, '#0c1244'], [0.7, '#24307c'], [1, '#4552a6']], { grain: 0.34, seed: 93 }));
const hillAt = (x) => 1000 - 34 * Math.exp(-(((x - YOU.x) / 420) ** 2)) + 10 * Math.sin(x * 0.007 + 1);
const back = (x) => 944 + 18 * Math.sin(x * 0.0034 + 2.4) - 24 * Math.exp(-(((x - 640) / 300) ** 2));
/** The land under it, lit by one colour from above. from = x of the lamp */
const land = (key, lamp, from) => art(`5 cursor land ${key}`, W + 160, 260, (c) => {
  c.translate(80, -870);
  const edge = (f) => [...Array.from({ length: 70 }, (_, i) => [i * 30 - 90, f(i * 30 - 90)]), [W + 90, H + 60], [-90, H + 60]];
  const shine = (f, reach, a) => inside(c, edge(f), (q) => halo(q, from, 880, reach, lamp, a, { flat: 0.3, op: 'source-over', grain: 0.5 }));
  form(c, edge(back), '#0f1650');
  shine(back, 900, 0.8);
  const random = prng(29);
  for (let i = 0; i < 26; i++) { // the roofs of a small town
    const x = 300 + i * 27 + 9 * random();
    const [wide, high, y] = [mix(18, 30, random()), mix(12, 22, random()), back(x) + mix(4, 26, random())];
    form(c, [[x, y], [x + wide, y], [x + wide, y - high], [x + wide / 2, y - high - wide * 0.4], [x, y - high]], '#0a0f3c');
    form(c, [[x - 2, y - high + 1], [x + wide / 2, y - high - wide * 0.45], [x + wide + 2, y - high + 1], [x + wide / 2, y - high - wide * 0.28]], lamp, sh(x + wide, 0, x + wide * 0.4, 0, '#0f1650', from < x ? 0.9 : 0.1), sh(x, 0, x + wide * 0.6, 0, '#0f1650', from < x ? 0.1 : 0.9));
  }
  form(c, edge(hillAt), '#070b30');
  shine(hillAt, 1150, 0.85);
  for (let i = 0; i < 260; i++) {
    const x = -80 + i * 8 + 5 * random();
    const y = hillAt(x) + 2;
    form(c, [[x - 1.6, y], [x + 1.6, y], [x + 5 * random() - 2, y - mix(5, 15, random())]], '#070b30');
  }
}, 1);

/** The cursor as a line of light: a = brightness */
const cursorLine = (ctx, points, t, a, w = CURSOR.w) => { if (a > 0) line(ctx, points, { t, w, a, glow: 1.5, alive: 0 }); };
/** Off and on again like a cursor that waits for you. When it stops it stays on */
function blink(t, m) {
  if (t >= m.stop - 0.04) return 1;
  const phase = (((m.stop - 0.04 - t) / 0.86) % 1);
  return phase < 0.42 ? 1 - s2(lin(0, 0.05, phase)) * (1 - s2(lin(0.36, 0.42, phase))) : 1;
}
const wordsAt = (ctx, first, second, u1, u2, colour) => {
  const size = (100 * TEXT.wide) / widthOf(ctx, 'DISCOVERING', { size: 100, weight: 600 });
  [[first, u1], [second, u2]].forEach(([word, u], i) => { if (u > 0) type(ctx, word, TEXT.x, TEXT.rows[i], { size, color: colour, a: u }); });
};

/** The light of the finished star: ten long rays over the whole sky, from its middle through its corners. One still picture, k × its size */
const rays = () => soft('5 star rays', 1600, 1600, (c) => {
  for (let i = 0; i < 10; i++) {
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    const [far, half] = i % 2 ? [430, 0.05] : [780, 0.075];
    const end = (turn) => [800 + far * Math.cos(angle + turn), 800 + far * Math.sin(angle + turn)];
    const ray = c.createRadialGradient(800, 800, 40, 800, 800, far);
    [[0, 0.75], [0.4, 0.34], [1, 0]].forEach(([at, a]) => ray.addColorStop(at, rgba(GOLD.light, a)));
    form(c, [[800, 800], end(-half), end(half)], ray);
  }
}, 7, 2);

/** cursor = false while the way into this picture still draws it, you 0..1 = how far you are there already */
export function cursorScene(ctx, t, s, { cursor = true, sink = 0, you = 1 } = {}) {
  const m = times(s);
  const push = lin(m.a, m.e + 0.5, t);
  const sweepY = mix(...SWEEP, s2(lin(m.sweep, m.end, t)) * 0.6 + 0.4 * lin(m.sweep, m.end, t)); // how far down the line has come
  const gone = t > m.sweep;
  const passed = (y) => (gone ? s2(clamp((sweepY - y) / 46)) : 0);
  const middle = xo(lin(0, 0.5, t - m.middle));
  const flash = middle * Math.exp(-Math.max(0, t - m.middle) * 3.2);
  const gold = clamp(0.55 * lin(m.sweep + 0.1, m.end, t) + 0.5 * middle);
  const open = s2(lin(m.tip + 0.08, m.sweep + 0.34, t)); // the frame gives way to the line, from then on it is the whole sky
  ctx.save();
  ctx.translate(960, 1000);
  ctx.scale(1 + 0.025 * push, 1 + 0.025 * push);
  ctx.translate(-960, -1000);
  ctx.save(); // the sky turns slowly over you
  ctx.translate(36 - 72 * push, 0);
  ctx.drawImage(night(), -80, -60);
  stars(ctx, 301, 230, 900, 0.75, t);
  if (gone) inside(ctx, [[-120, -120], [W + 120, -120], [W + 120, sweepY], [-120, sweepY]], (c) => stars(c, 77, 420, 930, 0.9, t)); // behind the line the sky is full
  ctx.restore();

  // the empty field: a thin frame, a breath of light inside
  if (open < 1) {
    const grow = 260 * open;
    ctx.beginPath();
    ctx.roundRect(FIELD.x - grow, FIELD.y - grow, FIELD.w + 2 * grow, FIELD.h + 1.3 * grow, 58);
    ctx.fillStyle = rgba('#7fa8ff', 0.06 * (1 - open));
    ctx.fill();
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = rgba('#a9c4ff', 0.62 * (1 - open));
    ctx.stroke();
  }
  if (middle > 0) { // the star lights the whole night
    halo(ctx, STAR.x, STAR.y + 60, 1500, '#a0663f', 0.42 * middle + 0.2 * flash, { flat: 0.75, grain: 0.12 });
    ctx.save();
    ctx.globalAlpha *= 0.42 * middle + 0.4 * flash;
    ctx.globalCompositeOperation = 'screen';
    ctx.translate(STAR.x, STAR.y);
    const long = STAR.r * mix(1.2, 2.5, middle) + 40 * osc(t, 1, 0, 0.9);
    ctx.drawImage(rays(), -long, -long, 2 * long, 2 * long);
    ctx.restore();
  }

  // what it lights
  const on = cursor ? blink(t, m) : 1;
  const cool = (0.25 + 0.75 * on) * (1 - 0.85 * gold);
  ctx.save();
  ctx.translate(0, sink);
  ctx.drawImage(land('dark', '#1a2468', 960), -80, 870);
  for (const [picture, a] of [[land('cyan', LINE.base, CURSOR.x + 60), cool], [land('gold', GOLD.base, STAR.x), gold]]) {
    if (a <= 0) continue;
    ctx.save();
    ctx.globalAlpha *= a;
    ctx.drawImage(picture, -80, 870);
    ctx.restore();
  }
  const { x, y, h } = YOU;
  ctx.globalAlpha *= you;
  form(ctx, [[x - 9, y], [x + 9, y], [x + mix(170, 24, gold), y + 104], [x + mix(120, -24, gold), y + 104]], rgba('#03051c', 0.85)); // away from the cursor first, then straight towards us
  personF(ctx, x, y + 2, h, { ...WHO.you, t, back: 1, away: 1, hair: WHO.you.hair, l: mix(0.9, 1, gold), r: mix(0.1, 1, gold), shade: 0.8 });
  ctx.restore();

  // the words: the old ones stand until the line comes over them, the new ones stand behind it
  const old = [xo(lin(0, 0.22, t - m.stop)), xo(lin(0, 0.22, t - m.talk))];
  const cut = (from, to, draw) => inside(ctx, [[0, from], [W, from], [W, to], [0, to]], draw);
  if (t > m.stop) cut(gone ? sweepY : 0, 900, (c) => wordsAt(c, 'STOPPED', 'TALKING', ...old, '#dfeaff'));
  if (gone) cut(0, sweepY, (c) => wordsAt(c, 'STARTED', 'DISCOVERING', 1, 1, GOLD.light));

  // the star
  if (gone) {
    const places = starPts(STAR.x, STAR.y, STAR.r);
    cut(-80, sweepY + 300 * s2(lin(m.end - 0.25, m.end + 0.1, t)), (c) => star(c, STAR.x, STAR.y, STAR.r, { t, on: (i) => passed(places[i].y) * (1 + 1.3 * Math.exp(-Math.max(0, sweepY - places[i].y) / 90)), size: 1.15, lines: 0.9, run: lin(m.middle - 0.14, m.middle + 0.6, t), bold: 1.6 }));
    if (middle > 0) {
      halo(ctx, STAR.x, STAR.y, 600, GOLD.base, 0.4 * middle, { grain: 0.35 });
      light(ctx, STAR.x, STAR.y, STAR.r * 0.38 * (1 + 0.6 * flash), middle, 0.75);
    }
  }

  // the cursor: it stands, tips over, grows across the whole sky, runs down it and draws together in the middle of the star
  if (cursor && t < m.middle + 0.12) {
    const tip = q4(lin(m.tip, m.sweep + 0.02, t));
    const angle = Math.PI / 2 * (1 - tip);
    const wide = s2(lin(m.tip + 0.12, m.sweep + 0.1, t));
    const long = mix(CURSOR.long, W + 80 - CURSOR.x, wide);
    const low = gone ? sweepY : mix(CURSOR.top, SWEEP[0], tip);
    const left = 260 * wide; // the other end reaches the edge of the picture too
    let [a, b] = [[CURSOR.x - Math.cos(angle) * left, low - Math.sin(angle) * left], [CURSOR.x + Math.cos(angle) * long, low + Math.sin(angle) * long]];
    const home = s2(lin(m.end - 0.02, m.middle + 0.04, t));
    if (home > 0) [a, b] = [a, b].map((p, i) => [mix(p[0], STAR.x + (i ? 6 : -6), home), mix(p[1], STAR.y, home)]);
    cursorLine(ctx, [a, b], t, on * (1 - xi(lin(m.middle, m.middle + 0.12, t))), mix(CURSOR.w, 7, tip));
  }
  ctx.restore();
}

// ── S.08 ⇒ S.09: the wave of the cricket straightens and gets up, it is the cursor. The meadow falls away until it is one dark hill under the sky ──
const feather = () => art('5 feather', 640, 640, (c) => {
  const soft = c.createRadialGradient(320, 320, 0, 320, 320, 320);
  soft.addColorStop(0, 'rgba(0,0,0,1)');
  soft.addColorStop(0.45, 'rgba(0,0,0,0.9)');
  soft.addColorStop(0.8, 'rgba(0,0,0,0.25)');
  soft.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = soft;
  c.fillRect(0, 0, 640, 640);
}, 1);
const IN_MEADOW = { x: 1442, y: 926, h: 366 }; // where you stand at the end of S.08, and how tall
export const waveToCursor = way(0, 1.25, (ctx, u, { t, s, next }) => {
  const zoom = 1 + 0.9 * (1 - s2(lin(0.04, 1, u)));
  const go = s2(lin(0.04, 0.6, u));
  const k = Math.exp(Math.log((YOU.h / IN_MEADOW.h) * zoom) * go); // you shrink with the meadow until you are the small one on the hill
  const to = [mix(IN_MEADOW.x, YOU.x, go), mix(IN_MEADOW.y, YOU.y, go)];
  const gone = s2(lin(0.42, 0.7, u));
  ctx.save();
  ctx.translate(YOU.x, YOU.y);
  ctx.scale(zoom, zoom);
  ctx.translate(-YOU.x, -YOU.y);
  cursorScene(ctx, t, next, { cursor: false, you: gone });
  ctx.restore();
  if (gone < 1) {
    const page = still(0, (c) => {
      hornScene(c, t, s, { wave: 1 - s2(lin(0, 0.06, u)) });
      const mask = s2(lin(0, 0.17, u));
      if (mask <= 0) return;
      c.globalCompositeOperation = 'destination-in';
      const [w, h] = [mix(W * 3.4, W * 1.06, mask), mix(H * 3.6, H * 1.12, mask)];
      c.drawImage(feather(), 960 - w / 2, 660 - h / 2, w, h);
    });
    ctx.save();
    ctx.globalAlpha *= 1 - gone;
    ctx.drawImage(page, to[0] - IN_MEADOW.x * k, to[1] - IN_MEADOW.y * k, W * k, H * k);
    ctx.restore();
  }
  const [flat, up] = [s2(lin(0.02, 0.5, u)), s2(lin(0.26, 0.94, u))];
  const middle = [mix(960, CURSOR.x, up), mix(671, CURSOR.top + CURSOR.long / 2, up)];
  const half = mix(724, CURSOR.long / 2, s2(lin(0.1, 0.9, u)));
  const cool = s2(lin(0.35, 0.85, u));
  ctx.save();
  ctx.translate(...middle);
  ctx.rotate(up * Math.PI * 0.5);
  if (cool < 1) {
    chirp(ctx, 0, 0, t, { reach: half, high: 38 * (1 - flat), wide: mix(6, CURSOR.w * 1.7, flat), colour: mixHex(GOLD.light, LINE.light, cool), a: 1 - cool });
  }
  ctx.restore();
  const side = [Math.cos(up * Math.PI * 0.5) * half, Math.sin(up * Math.PI * 0.5) * half];
  cursorLine(ctx, [[middle[0] - side[0], middle[1] - side[1]], [middle[0] + side[0], middle[1] + side[1]]], t, cool);
});
