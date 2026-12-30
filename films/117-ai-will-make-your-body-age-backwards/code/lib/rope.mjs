// Muscle as rope, a sign of film 117: a thick rope whose strands loosen one by one (5.24, 5.25), and a whole body made of ropes (5.26, S.27, S.28).
// Grey and slack = lost, golden and tight = strong. Every strand can be moved on its own.
import { blob, clamp, form, limb, memo, mix, mixHex, P, prng, s2, scaled, spline } from '../../../../bausatz/index.mjs';
import { body, fade, rim } from './signs.mjs';

const TAU = 2 * Math.PI;
const SLACK = { base: '#5d5784', lit: '#a79fc6', deep: '#272350' };
const TIGHT = { base: '#d08f35', lit: '#ffe39a', deep: '#5c3022' };
/** Colours of a strand between slack (0) and golden (1), in twelve steps so the grain cache stays small */
const strandTone = (gold) => memo(`rope tone ${Math.round(clamp(gold) * 12)}`, () => {
  const share = Math.round(clamp(gold) * 12) / 12;
  return Object.fromEntries(['base', 'lit', 'deep'].map((key) => [key, mixHex(SLACK[key], TIGHT[key], share)]));
});
const valueOf = (given, i, share) => (typeof given === 'function' ? given(i, share) : given);

/** A line as evenly read points with their normals: [{ x, y, nx, ny, s }], s = 0..1 along it */
function laneOf(points, count) {
  const line = spline(points, count);
  return line.map(([x, y], k) => {
    const [ax, ay] = line[Math.max(0, k - 1)];
    const [bx, by] = line[Math.min(count, k + 1)];
    const long = Math.hypot(bx - ax, by - ay) || 1;
    return { x, y, nx: -(by - ay) / long, ny: (bx - ax) / long, s: k / count };
  });
}
/** Where strand i gives way, 0..1 along the rope, and to which side its ends spring */
const breakOf = (i) => memo(`rope break ${i}`, () => { const random = prng(431 + i * 17); return { at: 0.12 + 0.76 * random(), side: i % 2 ? 1 : -1, curl: 0.7 + 0.6 * random(), long: 0.05 + 0.05 * random() }; });

/**
 * rope(ctx, points, wide, options): a rope along the points, wide = its thickness in px.
 *
 * strands  how many strands lie around it, about half of them are seen · turns = how often they wind around the rope from one end to the other
 * gold     0 grey … 1 golden, for all or fn(i) for strand i · taut 0..1 = 1 lies tight, 0 the strands bulge apart
 * broken   fn(i) → 0..1: strand i has sprung open at breakOf(i).at, its two ends curl away. 0 = whole
 * light    'up' | 'down' = on which side the light lies · glow 0..1 = shine along the lit edge · count = steps along the rope, more for a long one
 */
export function rope(ctx, points, wide, { strands = 18, turns = 5, gold = 1, taut = 1, broken = null, light = 'up', glow = 1, count = 150, t = 0 } = {}) {
  const lane = laneOf(points, count);
  const half = wide / 2;
  const mean = Array.from({ length: strands }, (_, i) => clamp(valueOf(gold, i))).reduce((sum, one) => sum + one, 0) / strands;
  const whole = strandTone(mean);
  const lost = broken ? Array.from({ length: strands }, (_, i) => clamp(broken(i))).reduce((sum, one) => sum + one, 0) / strands : 0;
  const thick = half * (1 - 0.42 * lost);
  const outline = [...lane.map(({ x, y, nx, ny }) => [x + nx * thick * 0.94, y + ny * thick * 0.94]), ...lane.toReversed().map(({ x, y, nx, ny }) => [x - nx * thick * 0.94, y - ny * thick * 0.94])];
  form(ctx, outline, whole.deep);
  const up = light === 'up' ? -1 : 1;
  const width = ((Math.PI * thick) / strands) * 1.75;
  const loose = (1 - taut) * half;
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  /** The strand from step a to step b, only where it lies on our side */
  const lay = (i, from, to, tone) => {
    const phase = (i / strands) * TAU;
    const wander = (s) => loose * (0.32 * Math.sin(s * 23 + i * 2.1 + t * 0.7) + 0.24 * Math.sin(s * 11 + i * 4.7));
    let piece = [];
    const flush = () => {
      if (piece.length > 1) {
        const middle = piece[piece.length >> 1];
        const facing = clamp(0.5 + 0.62 * middle.off * up * Math.sign(middle.ny || 1));
        const w = width * mix(0.55, 1, middle.front);
        for (const [wideness, colour, shift] of [[w, tone.deep, 0], [w * 0.78, mixHex(tone.deep, tone.base, Math.round((0.3 + 0.7 * facing) * 8) / 8), 0], [w * 0.34, mixHex(tone.base, tone.lit, Math.round(facing * 8) / 8), up * w * 0.14]]) {
          ctx.strokeStyle = colour;
          ctx.lineWidth = wideness;
          ctx.beginPath();
          for (const point of piece) ctx.lineTo(point.x + point.nx * shift * Math.sign(point.ny || 1), point.y + point.ny * shift * Math.sign(point.ny || 1));
          ctx.stroke();
        }
      }
      piece = piece.slice(-1);
    };
    for (let k = from; k <= to; k++) {
      const { x, y, nx, ny, s } = lane[k];
      const angle = phase + s * turns * TAU;
      const front = Math.cos(angle);
      if (front < -0.06) { flush(); piece = []; continue; }
      const off = Math.sin(angle);
      const away = off * thick + wander(s);
      piece.push({ x: x + nx * away, y: y + ny * away, nx, ny, off, front: Math.max(0, front) });
      if (piece.length >= 7) flush();
    }
    flush();
  };
  for (let i = 0; i < strands; i++) {
    const tone = strandTone(valueOf(gold, i));
    const open = broken ? clamp(broken(i)) : 0;
    if (open <= 0) { lay(i, 0, count, tone); continue; }
    const { at, side, curl, long } = breakOf(i);
    const gap = (0.02 + 0.2 * s2(open)) * 0.5;
    const [left, right] = [Math.max(0, Math.round((at - gap) * count)), Math.min(count, Math.round((at + gap) * count))];
    lay(i, 0, left, tone);
    lay(i, right, count, tone);
    for (const [k, way] of [[left, 1], [right, -1]]) { // both ends lift off and curl up
      const { x, y, nx, ny } = lane[k];
      const flip = side * Math.sign(ny || 1);
      const reach = long * count * 6 * s2(open) * curl;
      const [tx, ty] = [ny * way, -nx * way];
      const swing = 0.12 * Math.sin(t * 2.2 + i);
      const curve = [[0, 0.7], [0.45, 1 + 0.2 * open], [0.8, 1.1 + 0.8 * open + swing], [0.72, 1.3 + 1.3 * open + swing], [0.4, 1.25 + 1.2 * open]].map(([a, b]) => [x + tx * reach * a + nx * flip * half * b, y + ty * reach * a + ny * flip * half * b]);
      for (const [w, colour] of [[width * 0.7, tone.deep], [width * 0.5, tone.base], [width * 0.18, tone.lit]]) {
        ctx.strokeStyle = colour;
        ctx.lineWidth = w;
        ctx.beginPath();
        blob(ctx, curve, { close: false });
        ctx.stroke();
      }
    }
  }
  ctx.restore();
  // the roundness of the whole rope, as grain along both edges
  const edge = (side) => (c) => lane.forEach(({ x, y, nx, ny }, k) => (k ? c.lineTo(x + nx * side * Math.sign(ny || 1) * thick, y + ny * side * Math.sign(ny || 1) * thick) : c.moveTo(x + nx * side * Math.sign(ny || 1) * thick, y + ny * side * Math.sign(ny || 1) * thick)));
  body(ctx, outline, null, rim(edge(-up), whole.deep, wide * 0.46, 0.92, { open: true }), rim(edge(up), whole.lit, wide * 0.13, 0.75 * glow, { open: true }));
}

/**
 * muscle(ctx, [ax, ay], [bx, by], wide, options): one muscle as a spindle of ropes between two sinews.
 * fibres = how many ropes are seen · tight 0 slack and grey … 1 tight and golden · bow = px its belly swings out to the side · light −1 | 1 = from the left or right · slim: 1 = without sinews
 */
export function muscle(ctx, [ax, ay], [bx, by], wide, { fibres = 6, tight = 1, bow = 0, light = 1, gold = tight, slim = 0 } = {}) {
  const tone = strandTone(gold);
  const long = Math.hypot(bx - ax, by - ay) || 1;
  const [tx, ty] = [(bx - ax) / long, (by - ay) / long];
  const [nx, ny] = [-ty, tx];
  const fat = (wide / 2) * mix(0.72, 1, tight);
  const sag = bow + (1 - tight) * wide * 0.35 * Math.sign(bow || 1);
  const swell = (s) => slim + (1 - slim) * (0.2 + 0.8 * Math.sin(Math.PI * clamp(s * 0.94 + 0.02)) ** 0.8);
  const at = (s, v) => { const off = v * fat * swell(s) + sag * Math.sin(Math.PI * s); return [ax + tx * long * s + nx * off, ay + ty * long * s + ny * off]; };
  const steps = 9;
  const side = (v) => Array.from({ length: steps + 1 }, (_, k) => at(k / steps, v));
  const outline = [...side(1), ...side(-1).reverse()];
  form(ctx, outline, tone.deep);
  ctx.save();
  ctx.lineCap = 'round';
  const w = (2 * fat) / fibres;
  const lean = Math.sign(nx || 1) * light; // which edge of the spindle looks to the light
  for (let i = 0; i < fibres; i++) {
    const v = ((i + 0.5) / fibres) * 2 - 1;
    const facing = Math.round(clamp(0.5 + 0.55 * v * lean) * 6) / 6;
    const line = Array.from({ length: steps + 1 }, (_, k) => at(k / steps, v * 0.94 + (0.1 * (k / steps - 0.5)) * (1 - Math.abs(v))));
    for (const [share, colour] of [[0.86, mixHex(tone.deep, tone.base, 0.35 + 0.65 * facing)], [0.32, mixHex(tone.base, tone.lit, facing)]]) {
      ctx.strokeStyle = colour;
      ctx.lineWidth = w * share;
      ctx.beginPath();
      line.forEach((point) => ctx.lineTo(...point));
      ctx.stroke();
    }
  }
  if (!slim) { // pale sinews hold both ends
    for (const [from, to] of [[0, 0.1], [0.9, 1]]) {
      ctx.strokeStyle = mixHex(tone.lit, '#efe6cf', 0.6);
      ctx.lineWidth = fat * 0.42;
      ctx.beginPath();
      ctx.moveTo(...at(from, 0));
      ctx.lineTo(...at(to, 0));
      ctx.stroke();
    }
  }
  ctx.restore();
}

// ── a body made of ropes ──
/** Right half from the front, 1000 units = height, feet at y 0: [ax, ay, bx, by, wide, bow, fibres] */
const MUSCLES = [
  [46, -936, 24, -880, 28, -6, 4], // jaw
  [40, -896, 10, -826, 24, 0, 4], [44, -884, 74, -830, 30, 6, 5], [38, -866, 126, -818, 34, 0, 5], [6, -872, 6, -822, 14, 0, 3], // neck
  [22, -812, 100, -816, 14, 0, 3], [64, -806, 134, -690, 40, -10, 5], [100, -822, 152, -700, 46, -14, 6], // collar, shoulder
  [8, -798, 118, -752, 32, 5, 5], [7, -770, 120, -738, 34, 4, 5], [7, -742, 118, -724, 34, 0, 5], [10, -714, 110, -712, 28, -6, 5], // chest
  [122, -742, 150, -596, 42, -4, 6], [150, -728, 172, -596, 34, -6, 5], [112, -716, 134, -606, 22, 4, 4], // upper arm
  [146, -608, 176, -462, 34, 4, 5], [168, -612, 196, -462, 34, -7, 5], [156, -604, 186, -458, 26, 0, 4], // forearm
  [176, -462, 176, -414, 26, 0, 4], [192, -460, 196, -412, 26, 0, 4], [164, -452, 154, -404, 14, 0, 3], [172, -414, 168, -368, 12, 0, 2], [184, -412, 183, -358, 12, 0, 2], [196, -412, 197, -362, 12, 0, 2], [206, -412, 210, -374, 10, 0, 2], // hand
  [25, -706, 25, -660, 38, 0, 5], [25, -656, 24, -610, 38, 0, 5], [23, -606, 22, -560, 36, 0, 5], [21, -556, 14, -486, 34, 0, 5], // belly
  [112, -700, 58, -676, 22, 0, 4], [110, -676, 56, -644, 22, 0, 4], [106, -650, 54, -612, 22, 0, 4], [98, -664, 82, -540, 44, -8, 6], [70, -640, 58, -530, 34, 0, 5], // flank
  [92, -552, 40, -492, 32, 0, 5], [96, -548, 104, -462, 36, -6, 5], // hip
  [26, -486, 36, -352, 36, 6, 5], [48, -500, 44, -340, 34, 4, 5], [66, -512, 60, -300, 50, 0, 7], [94, -500, 80, -300, 46, -8, 6], [38, -420, 42, -288, 36, 6, 5], [86, -530, 30, -300, 14, 0, 3], // thigh
  [60, -300, 60, -256, 34, 0, 5], [44, -292, 48, -254, 16, 0, 3], [78, -294, 72, -254, 16, 0, 3], // knee
  [58, -262, 56, -70, 28, -3, 5], [76, -262, 66, -96, 34, -9, 5], [42, -264, 48, -96, 36, 9, 5], [66, -200, 60, -52, 18, 0, 3], // shin and calf
  [52, -64, 44, -10, 26, 0, 4], [62, -64, 66, -8, 30, 0, 4], [66, -44, 84, -10, 24, 0, 4], // foot
].map(([ax, ay, bx, by, wide, bow, fibres], i) => ({ a: [ax, ay], b: [bx, by], wide, bow, fibres, i, down: clamp((-900 - (ay + by) / 2) / -900) }));
/** Middle lines of all ropes of ropeBody() on the page, as [[ax, ay], [bx, by]], both halves: to turn them into something else */
export const bodyLines = (x, y, h) => [-1, 1].flatMap((side) => MUSCLES.map(({ a, b }) => [a, b].map(([px, py]) => [x + (side * px * h) / 1000, y + (py * h) / 1000])));

const HEAD = [[0, -1004], [34, -994], [52, -960], [50, -918], [32, -882], [0, -872], [-32, -882], [-50, -918], [-52, -960], [-34, -994]];
/** The head: ropes wound around it like a ball of yarn, so it never becomes a face */
function woundHead(c, share, light) {
  const tone = strandTone(share);
  body(c, (q) => blob(q, HEAD), tone.deep);
  c.save();
  c.beginPath();
  blob(c, HEAD);
  c.clip();
  c.lineCap = 'round';
  for (let k = 0; k < 11; k++) {
    const y = -1002 + k * 13.5;
    for (const [w, colour, shift] of [[12.5, tone.deep, 0], [10, tone.base, 0], [3, tone.lit, -2.4]]) {
      c.strokeStyle = colour;
      c.lineWidth = w;
      c.beginPath();
      c.moveTo(-58, y - 16 + shift);
      c.quadraticCurveTo(-6, y + 20 + shift, 58, y - 4 + shift);
      c.stroke();
    }
  }
  c.restore();
  body(c, (q) => blob(q, HEAD), null, fade(-70 * light, 0, 16 * light, 0, tone.deep, 0.85));
}
/** The dark inside behind the ropes, so nothing shines through */
const TRUNK = [[0, -890], [40, -880], [46, -846], [130, -826], [140, -700], [112, -690], [96, -610], [104, -520], [112, -440], [92, -310], [84, -200], [70, -60], [86, -4], [34, -2], [40, -90], [34, -200], [34, -300], [12, -470], [0, -478]];
/**
 * ropeBody(ctx, x, y, h, options): a body from the front, built only of ropes, from the jaw to the soles. (x, y) = the ground between its feet, h = its height in px.
 * tight(down, i, side) → 0..1 how tight and golden a rope is, down = 0 at the jaw … 1 at the soles, i = its number, side −1 | 1 · light −1 | 1 = side of the light
 * ribs = colour of the dark inside · hide = numbers of ropes to leave out, as `${side} ${i}`
 */
export function ropeBody(ctx, x, y, h, { tight = () => 1, light = 1, inside = '#17153c', hide = [], lit = '#ffd98a' } = {}) {
  scaled(ctx, x, y, h / 1000, (c) => {
    const half = (side) => TRUNK.map(([px, py]) => [px * side, py]);
    const arm = (side) => limb([[128 * side, -780], [150 * side, -604], [186 * side, -462], [186 * side, -380]], [24, 22, 18, 22], 20);
    for (const side of [-1, 1]) {
      form(c, arm(side), inside);
      form(c, (q) => blob(q, half(side), { k: 0.4 }), inside);
    }
    const outer = (side) => (q) => blob(q, half(side).slice(2, 17), { close: false, k: 0.4 });
    woundHead(c, clamp(tight(0, -1, 0)), light);
    for (const side of [-light, light]) {
      for (const { a, b, wide, bow, fibres, i, down } of MUSCLES) {
        if (hide.includes(`${side} ${i}`)) continue;
        const share = clamp(tight(down, i, side));
        muscle(c, [a[0] * side, a[1]], [b[0] * side, b[1]], wide * 1.24, { fibres, tight: share, bow: bow * side * -1, light });
      }
    }
    // one light from the side, and the far side falls into shadow
    for (const side of [-1, 1]) {
      const near = side === light;
      body(c, (q) => blob(q, half(side), { k: 0.4 }), null, near ? fade(150 * side, 0, 88 * side, 0, lit, 0.5) : fade(160 * side, 0, 20 * side, 0, inside, 0.72));
      body(c, arm(side), null, near ? rim(arm(side), lit, 12, 0.6) : fade(220 * side, 0, 120 * side, 0, inside, 0.6));
      if (near) body(c, (q) => blob(q, half(side), { k: 0.4 }), null, rim(outer(side), lit, 11, 0.9, { open: true }));
    }
  });
}
/** Light that runs along a rope or a road: a soft golden stretch of the line between the shares from and to */
export function shineAlong(ctx, points, from, to, wide, colour = P.g1, alpha = 1) {
  if (alpha <= 0 || to <= from) return;
  const line = spline(points, 120).slice(Math.round(clamp(from) * 120), Math.round(clamp(to) * 120) + 1);
  if (line.length < 2) return;
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.lineCap = 'round';
  ctx.strokeStyle = colour;
  for (const [share, strength] of [[1, 0.16], [0.6, 0.22], [0.25, 0.4]]) {
    ctx.globalAlpha = alpha * strength;
    ctx.lineWidth = wide * share;
    ctx.beginPath();
    line.forEach((point) => ctx.lineTo(...point));
    ctx.stroke();
  }
  ctx.restore();
}
