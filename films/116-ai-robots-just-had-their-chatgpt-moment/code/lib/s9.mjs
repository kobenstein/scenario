// What station 9 shares: the snow night in blue with cyan for the machines and amber for its two people, cartons, lines of light, words on a wall of the world, and the snow that once was popcorn.
import { art, clamp, form, H, halo, lin, memo, mix, P, plate, prng, rgba, s2, sh, trace, type, W, widthOf } from '../../../../bausatz/index.mjs';
import { popFill, POPS } from './s8.mjs';
import { matter, oval, part, plank, put } from './matter.mjs';

// ── the light of this station ──
export const NIGHT = [[0, '#060a26'], [0.35, '#0e1748'], [0.7, '#24357f'], [1, '#5668b8']];
export const SNOW = [[0, '#16205e'], [0.35, '#33438f'], [0.7, '#7686cc'], [1, '#d3dcfb']];
export const EMBER = [[0, '#1c1440'], [0.35, '#4d2f5c'], [0.7, '#b56b56'], [1, '#ffd592']];
export const TAR = matter('#131a4c', '#4a5cb4', '#070a28', '#a9b8f5');
export const STEELS = matter('#3a488e', '#a9b8f0', '#141b50', '#f0f4ff');
export const WALLED = matter('#26326f', '#6577c6', '#0d143f', '#c3cffa');
/** Cardboard as it looks in the dark hall, under a warm lamp and in the morning */
export const KRAFT = {
  night: matter('#5a5688', '#b9acd6', '#231f55', '#f1e4f4'),
  warm: matter('#b27c50', '#ffd9a0', '#54334f', '#fff0c8'),
  dawn: matter('#c08a62', '#ffe2b0', '#5c4470', '#fff6da'),
};

/** A picture that is painted once and overhangs the frame by 100 px on every side. draw works in px of the frame */
export const kept = (key, draw, density = 1) => art(`s9 ${key}`, W + 200, H + 200, (c) => {
  c.translate(100, 100);
  draw(c);
}, density);
export const lay = (ctx, picture, a = 1) => {
  if (a <= 0) return;
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.drawImage(picture, -100, -100, W + 200, H + 200);
  ctx.restore();
};
/** A graded plate over the whole frame for use inside kept(). light(x, y) → 0..1 */
export const graded = (c, light, stops, { grain = 0.24, seed = 0, from = -100, to = H + 100 } = {}) => c.drawImage(plate(W + 200, to - from, (x, y) => light(x - 100, y + from), stops, { grain, seed }), -100, from);
/** Everything drawn in fn is only seen inside path(ctx) */
export function within(ctx, path, fn, rule = 'nonzero') {
  ctx.save();
  ctx.beginPath();
  path(ctx);
  ctx.clip(rule);
  fn(ctx);
  ctx.restore();
}
/** 0..1 from a moment on, over `long` seconds */
export const came = (t, start, long = 0.3) => s2(lin(start, start + long, t));

// ── lines of light ──
/** Many strokes of light: list = [[a, b], …], w = their width in px (or a function of the pair). A dark line in a bright room and a glowing one in the dark are the same line, `on` 0..1 */
export function glowLines(ctx, list, { w = 6, colour = P.c1, glow = P.c2, on = 1, wide = 5 } = {}) {
  if (on <= 0) return;
  ctx.save();
  ctx.lineCap = 'round';
  const base = ctx.globalAlpha * on;
  const width = typeof w === 'function' ? w : () => w;
  const stroke = (share, tint, alpha) => {
    ctx.strokeStyle = tint;
    ctx.globalAlpha = base * alpha;
    for (const pair of list) {
      ctx.lineWidth = Math.max(0.7, width(pair) * share);
      ctx.beginPath();
      trace(ctx, pair, false);
      ctx.stroke();
    }
  };
  ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < 6; i++) stroke(1 + wide * (1 - i / 6) ** 1.5, glow, 0.09);
  ctx.globalCompositeOperation = 'source-over';
  stroke(1, glow, 0.95);
  stroke(0.45, colour, 1);
  ctx.restore();
}

// ── cartons ──
/** A closed carton from the front with its strip of tape and a label. x, y = middle of its foot, w, h in px. angle = tilted round its foot */
export function crate(ctx, x, y, w, h, { light = KRAFT.night, lamp = [x - 400, y - 900], angle = 0, tape = 0.5, label = true } = {}) {
  part(ctx, put(plank(-w / 2, -h, w, h, w * 0.012), [x, y], angle), light, lamp, { edge: 0.03, wrap: 0.42, dark: 0.45 });
  form(ctx, put(plank(-w / 2 + w * tape - w * 0.055, -h, w * 0.11, h * 0.34), [x, y], angle), rgba(light.lit, 0.5));
  form(ctx, put(plank(-w / 2, -h, w, h * 0.022), [x, y], angle), rgba(light.hot, 0.5));
  if (!label) return;
  form(ctx, put(plank(-w * 0.4, -h * 0.42, w * 0.3, h * 0.22, 2), [x, y], angle), rgba('#f3efe2', 0.55));
  for (let i = 0; i < 3; i++) form(ctx, put(plank(-w * 0.37, -h * (0.375 - i * 0.055), w * (0.23 - 0.06 * (i % 2)), h * 0.022), [x, y], angle), rgba(light.dark, 0.6));
}
/** Draws on a flat wall of the world: at = the spot [x, y, z], right and up = one metre along the wall each. In draw one unit is one metre, y points down */
export function onPlane(ctx, S, at, right, up, draw) {
  const to = ([x, y, z]) => S.to(x, y, z);
  const plus = (a, b) => a.map((v, i) => v + b[i]);
  const [o, r, u] = [to(at), to(plus(at, right)), to(plus(at, up))];
  ctx.save();
  ctx.transform(r[0] - o[0], r[1] - o[1], o[0] - u[0], o[1] - u[1], o[0], o[1]);
  draw(ctx);
  ctx.restore();
}
/** Letters that shine by themselves on something dark. a 0..1 */
export function shining(ctx, text, x, y, { size = 90, a = 1, colour = '#fff3d2', glow = P.amber, align = 'center', ...style } = {}) {
  if (a <= 0) return;
  ctx.save();
  ctx.shadowColor = rgba(glow, 0.85 * a);
  ctx.shadowBlur = size * 0.42;
  type(ctx, text, x, y, { size, color: colour, align, a, ...style });
  ctx.restore();
}

/** A line of shining letters on a wall that runs along X. Every letter stands in its own piece of the perspective, so the line narrows with the wall. at = [x, y, z] of its left foot, size in metres */
export function lettersOn(ctx, S, text, [x, y, z], size, { a = 1, along = 1, ...style } = {}) {
  if (a <= 0) return;
  let gone = 0;
  for (const letter of text) {
    onPlane(ctx, S, [x + along * gone, y, z], [along, 0, 0], [0, 1, 0], (c) => shining(c, letter, 0, 0, { size, align: 'left', a, ...style }));
    gone += widthOf(ctx, letter, { size }) + size * 0.02;
  }
}

// ── snow ──
/** The moment on the clock of the snow at which every flake hangs where its popcorn hangs */
export const STILL = 852.6;
/** Every flake was a piece of popcorn of 8.33: how fast it falls, how wide it is, how it sways */
const FLAKES = memo('s9 flakes', () => {
  const random = prng(9001);
  return POPS.map((piece) => {
    const near = random() ** 2.2;
    return { v: 58 + 150 * near, w: 7 + 21 * near, sway: 12 + 30 * random(), phase: random() * 7, late: 0.55 * near + 0.25 * random() };
  });
});
const FINE = memo('s9 fine snow', () => {
  const random = prng(9002);
  return Array.from({ length: 420 }, () => ({ x: random() * 2100 - 90, y: random() * 1200, v: 26 + 46 * random(), r: 1 + 1.9 * random(), phase: random() * 7 }));
});
const HIGH = H + 90;
const wrapped = (y) => ((((y + 45) % HIGH) + HIGH) % HIGH) - 45;
const swayed = (flake, clock) => flake.sway * (Math.sin(clock * 0.8 + flake.phase) - Math.sin(STILL * 0.8 + flake.phase));
/** One flake: soft and round */
const flakePicture = () => art('s9 flake', 64, 64, (c) => {
  c.globalAlpha = 0.5;
  form(c, oval([32, 32], 29), '#e6ebff');
  c.globalAlpha = 1;
  form(c, oval([31, 30], 22), '#f6f8ff');
}, 1);
function flakeAt(ctx, x, y, w, a = 1) {
  if (a <= 0) return;
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.drawImage(flakePicture(), x - w / 2, y - w / 2, w, w);
  ctx.restore();
}
/** Falling snow in front of the lens. clock = seconds on the clock of the snow, let it run backwards and it rises. a = how much of it there is, large = with the near flakes */
export function snowfall(ctx, clock, { a = 1, large = 1, fine = 1 } = {}) {
  ctx.save();
  ctx.globalAlpha *= a;
  if (fine > 0) {
    ctx.fillStyle = '#cfd8ff';
    const base = ctx.globalAlpha;
    for (const { x, y, v, r, phase } of FINE) {
      ctx.globalAlpha = base * 0.62 * fine;
      ctx.beginPath();
      ctx.arc(x + 14 * Math.sin(clock * 0.7 + phase), wrapped(y + v * (clock - STILL)), r, 0, 7);
      ctx.fill();
    }
    ctx.globalAlpha = base;
  }
  if (large > 0) FLAKES.forEach((flake, i) => flakeAt(ctx, POPS[i].x + swayed(flake, clock), wrapped(POPS[i].y + flake.v * (clock - STILL)), flake.w, 0.9 * large));
  ctx.restore();
}
/**
 * Popcorn becomes snow, and with v from 1 to 0 snow becomes popcorn. v = 0: the full picture of 8.33 (popFill at u = 1), v = 1: exactly snowfall(clock). world(ctx) = what lies behind it.
 * t = time of the film, for the breath of the popcorn. from = the mouth of the pan that popFill() was given
 */
export function popToSnow(ctx, v, t, clock, world, { from = [960, 700] } = {}) {
  world(ctx);
  snowfall(ctx, clock, { large: 0, fine: lin(0.35, 1, v) });
  const cover = 1 - lin(0.02, 0.3, v);
  if (cover > 0) form(ctx, plank(-60, -60, W + 120, H + 120), rgba('#7a4a6c', cover));
  const flakes = [];
  popFill(ctx, 1, t, { from, place: (piece, i, spot) => {
    const flake = FLAKES[i];
    const go = s2(clamp((v - 0.3 * flake.late) / (1 - 0.3 * flake.late)));
    const small = s2(clamp((v - 0.24 * flake.late) / (0.94 - 0.24 * flake.late)));
    const w = Math.exp(mix(Math.log(spot.w), Math.log(flake.w), small));
    const fallen = piece.y + flake.v * (clock - STILL);
    const [x, y] = [mix(spot.x, piece.x + swayed(flake, clock), go), mix(spot.y, fallen, go)];
    const round = lin(56, 26, w); // too small for its puffs: from here on it is a flake
    flakes.push([x, y, w, 0.9 * round]);
    if (Math.abs(wrapped(fallen) - fallen) > 1) flakes.push([piece.x + swayed(flake, clock), wrapped(fallen), flake.w, 0.9 * lin(0.3, 0.8, v)]);
    return { x, y, w, angle: spot.angle + 1.6 * (piece.high - 0.5) * go, a: y > H + w ? 0 : 1 - lin(0.55, 1, round), night: lin(0.15, 0.7, v) };
  } });
  for (const [x, y, w, a] of flakes) if (y < H + 60) flakeAt(ctx, x, y, w, a);
}

// ── small things ──
/** Dust that hangs in a beam of light. box = [x, y, w, h] */
export function motes(ctx, t, [x, y, w, h], { count = 40, colour = '#dfe6ff', a = 0.6, seed = 1, fall = 9 } = {}) {
  const random = prng(9100 + seed);
  ctx.save();
  ctx.fillStyle = colour;
  const base = ctx.globalAlpha * a;
  for (let i = 0; i < count; i++) {
    const [px, py, r, phase, v] = [random(), random(), 1 + 2.4 * random() ** 2, random() * 7, 0.5 + random()];
    ctx.globalAlpha = base * (0.35 + 0.65 * Math.abs(Math.sin(t * 0.6 + phase)));
    ctx.beginPath();
    ctx.arc(x + px * w + 18 * Math.sin(t * 0.4 + phase), y + ((py * h + fall * v * t) % h), r, 0, 7);
    ctx.fill();
  }
  ctx.restore();
}
/** A thermos mug with a lid beside it. x, y = middle of its foot, w = its width in px */
export function mug(ctx, x, y, w, light, lamp) {
  form(ctx, oval([x + w * 0.25, y], w * 0.8, w * 0.16), rgba('#5a2f50', 0.45));
  part(ctx, [[x - w * 0.42, y - w * 1.55], [x + w * 0.42, y - w * 1.55], [x + w * 0.36, y - w * 0.03], [x + w * 0.2, y + w * 0.06], [x - w * 0.2, y + w * 0.06], [x - w * 0.36, y - w * 0.03]], light, lamp, { edge: 0.12 });
  part(ctx, plank(x - w * 0.42, y - w * 1.12, w * 0.84, w * 0.2), matter('#efe2cc', '#fffaf0', '#a98bb0', '#ffffff'), lamp);
  part(ctx, oval([x, y - w * 1.55], w * 0.46, w * 0.13), light, lamp, { edge: 0.1 });
  form(ctx, oval([x, y - w * 1.55], w * 0.36, w * 0.09), '#3a1f34');
}
export const LILAC = matter('#8f7fd0', '#efe2ff', '#3a2f7c', '#ffffff'); // her mug
/** A lamp as a cone of light over something:from [x, y] down to a pool [cx, cy, rx] */
export function cone(ctx, [x, y, r], [cx, cy, rx], { colour = '#ffdf9c', a = 0.5, soft = 1.1 } = {}) {
  form(ctx, [[x - r, y], [x + r, y], [cx + rx, cy], [cx - rx, cy]], null, sh(x, y - 40, mix(x, cx, 1.02), cy + 60, colour, a, soft));
  halo(ctx, x, y, r * 3.2, colour, 0.8 * a);
}
