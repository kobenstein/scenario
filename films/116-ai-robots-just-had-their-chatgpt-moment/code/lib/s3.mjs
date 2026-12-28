// What station 3 draws for itself and lends to others: the drum of the music box (8.05 turns it again), the welding arm, its sparks, and the pressed sheet of metal that the robots at the car plant handle.
import { art, canvas, clamp, form, halo, lin, memo, mix, mixHex, P, plate, prng, s2, scaled, sh, trace, type, unit, W, H } from '../../../../bausatz/index.mjs';
import { along, between, capsule, elbow, lampFor, matter, oval, part, plank, put, towards } from './matter.mjs';
import { casing } from './robot.mjs';

// ── materials of the factory ──
export const BRASS = matter('#6d4638', '#efb15c', '#1b1440', '#ffe7ac');
export const STEEL = matter('#7d86c8', '#fff0d2', '#232a72', '#ffffff');
export const TIN = matter('#8a93cc', '#e9ecff', '#333a86', '#ffffff');
export const TAR = matter('#1a2058', '#5c6bc0', '#080b2c', '#b9c4ff');
/** A wall, floor or sky that overhangs the picture by 200 px on every side. light(x, y) → 0..1 in px of the picture */
export function backdrop(ctx, key, light, stops, { grain = 0.26, over = 200 } = {}) {
  ctx.drawImage(memo(`s3 ${key}`, () => plate(W + 2 * over, H + 2 * over, (x, y) => light(x - over, y - over), stops, { grain })), -over, -over);
}
/** Light round a spot for backdrop(): 1 there, gone after about `reach` px, flat < 1 = wider than high */
export const pool = (x, y, reach, flat = 1, power = 1.7) => (px, py) => Math.exp(-((Math.hypot(px - x, (py - y) / flat) / reach) ** power));
/** One even colour over a shape, a 0..1. For darkness, shadows and dimmed windows */
export function veil(ctx, outline, colour, a) {
  if (a <= 0) return;
  ctx.save();
  ctx.globalAlpha *= a;
  form(ctx, outline, colour);
  ctx.restore();
}
export const FRAME = plank(-400, -400, W + 800, H + 800);
/** Is a thing of radius r round x, y completely off the screen right now? In a flight most of a wall is, and need not be drawn */
export function outside(ctx, x, y, r) {
  const { a, b, c, d, e, f } = ctx.getTransform();
  const [px, py, pr] = [a * x + c * y + e, b * x + d * y + f, r * Math.hypot(a, b)];
  return px + pr < 0 || py + pr < 0 || px - pr > ctx.canvas.width || py - pr > ctx.canvas.height;
}
/** A picture for a flight that keeps the grain it has at its full size, however near or far it is right now: new grain for every size of it costs more than the picture. Call it at the start of the way */
export function level(draw) {
  const root = unit();
  return (c) => {
    const near = unit() / root;
    scaled(c, 0, 0, 1 / near, (d) => { d.scale(near, near); draw(d); });
  };
}
/**
 * A way whose old picture stands still from the share `from` on. By then it flies past so fast that nobody sees it, and a flight no longer paints two living pictures in every frame.
 * draw = what the old shot draws, key = a name of its own for the still. Around calm(): settled('field', field, calm(partToSheet, 1))
 */
export const settled = (key, draw, way, from = 0.3) => (next, s) => {
  const own = typeof way === 'function' ? way(next, s) : way;
  const when = next.a - (own.lead ?? 0.4) + from * (own.dur ?? 0.9); // always the same moment, whichever frame is painted first
  const still = (c) => c.drawImage(art(`s3 settled ${key}`, W, H, (d) => draw(d, when, s)), 0, 0);
  return { ...own, fn: (ctx, u, before, after, ...rest) => own.fn(ctx, u, u < from ? before : still, level(after), ...rest) };
};
const [scratch, scratchCtx] = canvas(720, 760);
/** Draws the same moving thing once per frame, for pictures that show it many times: draw(ctx) in 720 × 760 px, then use the returned canvas with drawImage */
export function once(draw) {
  scratchCtx.save();
  scratchCtx.clearRect(0, 0, 720, 760);
  draw(scratchCtx);
  scratchCtx.restore();
  return scratch;
}

// ── the drum of the music box ──
const QUARTER = Math.PI / 2;
/** Pins of a drum: { u: 0..1 along it, phi: angle round it }. rows = rings of pins, each = pins on one ring */
export const pinsOf = (rows, each, seed = 7) => memo(`drum pins ${rows} ${each} ${seed}`, () => {
  const random = prng(3100 + seed);
  return Array.from({ length: rows * each }, (_, i) => ({ u: (Math.floor(i / each) + 0.5) / rows, phi: ((i % each) / each) * 4 * QUARTER + random() * 0.32, tall: 0.75 + 0.5 * random() }));
});
/**
 * The drum of a music box in any size and from any side. a, b = its two ends on the screen, each [x, y, radius]; what is nearer to us has the larger radius.
 * open = how round the end at b looks (0 = we see the drum exactly from the side, 1 = we look straight at its end) · turn = it has turned so far, in radians: at the front the pins go up while it grows
 * pins = pinsOf(rows, each) · marks = [{ u, phi, tall, glow 0..1 }] single golden pins · long = length of a pin as a share of the radius · lamp in the picture · bands = rings pressed into the brass
 * Returns at(u, phi, out) = [x, y, front] of a spot on the turned drum: out = that far above the surface in radii, front > 0 = we can see it
 */
export function drum(ctx, { a, b, open = 0.3, turn = 0, pins = pinsOf(18, 26), marks = [], long = 0.055, lamp = [960, -700], light = BRASS, bands = 6, hub = true }) {
  const axis = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const [dx, dy] = [Math.cos(axis), Math.sin(axis)];
  const [za, zb] = [1 / a[2], 1 / b[2]];
  const ringAt = (u) => {
    const z = mix(za, zb, u);
    return [mix(a[0] * za, b[0] * zb, u) / z, mix(a[1] * za, b[1] * zb, u) / z, 1 / z];
  };
  const spot = (u, phi, out = 0) => { // phi = 0 faces us, a quarter turn = the upper edge
    const [x, y, r] = ringAt(u);
    const [up, near] = [Math.sin(phi) * r * (1 + out), -Math.cos(phi) * r * open * (1 + out)];
    return [x + dy * up + dx * near, y - dx * up + dy * near, Math.cos(phi)];
  };
  const arc = (u, from, to, count = 30) => Array.from({ length: count + 1 }, (_, i) => spot(u, mix(from, to, i / count)));
  const body = [...arc(0, QUARTER, -QUARTER), ...arc(1, -QUARTER, -3 * QUARTER)].map(([x, y]) => [x, y]);
  part(ctx, body, light, lamp, { edge: 0.03, wrap: 0.42, dark: 0.55 });
  const whole = ctx.globalAlpha;
  ctx.save();
  ctx.lineCap = 'round';
  for (let i = 1; i <= bands; i++) for (const [shift, colour, strong] of [[0, light.dark, 0.55], [0.004, light.lit, 0.3]]) {
    const u = i / (bands + 1) + shift;
    ctx.globalAlpha = whole * strong;
    ctx.strokeStyle = colour;
    ctx.lineWidth = Math.max(1, ringAt(u)[2] * 0.008);
    ctx.beginPath();
    trace(ctx, arc(u, -QUARTER, QUARTER), false);
    ctx.stroke();
  }
  ctx.restore();
  const stand = [...pins, ...marks].map((pin) => ({ ...pin, now: pin.phi + turn })).filter(({ now }) => Math.cos(now) > -0.12);
  stand.sort((one, other) => Math.cos(one.now) - Math.cos(other.now));
  ctx.save();
  ctx.lineCap = 'round';
  for (const { u, now, tall, glow } of stand) {
    const [x0, y0, front] = spot(u, now);
    const [x1, y1] = spot(u, now, long * tall * (glow === undefined ? 1 : 1.9));
    const r = ringAt(u)[2];
    const wide = r * (glow === undefined ? 0.021 : 0.05);
    const shine = clamp(0.35 + 0.65 * Math.max(0, front) * (1 - Math.abs(Math.sin(now) - 0.45) * 0.6));
    const line = (from, to, width, colour, alpha = 1) => {
      ctx.globalAlpha = whole * alpha;
      ctx.strokeStyle = colour;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.moveTo(...from);
      ctx.lineTo(...to);
      ctx.stroke();
    };
    if (front > 0.05) line([x0 + r * 0.014, y0 + r * 0.012], [x0 + r * 0.05, y0 + r * 0.05], wide, light.dark, 0.7); // its shadow on the brass
    line([x0, y0], [x1, y1], wide, mixHex(light.dark, glow === undefined ? '#cfc7dc' : P.g2, Math.round(shine * 12) / 12));
    line([mix(x0, x1, 0.55), mix(y0, y1, 0.55)], [x1, y1], wide * 0.5, glow === undefined ? '#fff6e2' : P.g0, shine);
    if (glow > 0) {
      ctx.globalAlpha = whole;
      halo(ctx, x1, y1, r * 0.34, P.g2, glow, { grain: 0.2 });
    }
  }
  ctx.restore();
  if (open > 0.02 && hub) {
    const [x, y, r] = b;
    const face = (size) => oval([x, y], size * r * open, size * r, axis, 72);
    part(ctx, face(1), light, lamp, { edge: 0.03, wrap: 0.3, dark: 0.5 });
    part(ctx, face(0.88), { ...light, ground: light.dark, lit: light.ground }, lamp, { edge: 0.02 });
    for (let i = 0; i < 6; i++) { // spokes
      const angle = -turn + (i * Math.PI) / 3;
      const end = (size, aside) => [x + dy * Math.sin(angle + aside) * size * r - dx * Math.cos(angle + aside) * size * r * open, y - dx * Math.sin(angle + aside) * size * r - dy * Math.cos(angle + aside) * size * r * open];
      part(ctx, [end(0.2, -0.3), end(0.9, -0.09), end(0.9, 0.09), end(0.2, 0.3)], light, lamp, { edge: 0.05 });
    }
    part(ctx, face(0.27), light, lamp, { edge: 0.06 });
    part(ctx, face(0.13), TAR, lamp, { edge: 0.1 });
  }
  return (u, phi, out = 0) => spot(u, phi + turn, out);
}

// ── the welding arm ──
/**
 * An arm of a factory, bolted to the floor. base = [x, y] middle of its foot, tip = [x, y] where its torch points, k = px per unit (its two halves are 330 units long each), way = direction of the torch in radians.
 * bend 1 | −1 = to which side the elbow points · tall = height of its column · tool = false leaves out the torch · who = its paint. Returns { shoulder, elbow, wrist }
 */
export function weldArm(ctx, base, tip, k, { way = Math.PI, bend = 1, tall = 210, lamp = [960, -700], who = STEEL, long = [330, 330], hot = 0 } = {}) {
  const shoulder = [base[0], base[1] - tall * k];
  const wrist = towards(tip, way + Math.PI, 150 * k);
  const bow = elbow(shoulder, wrist, long[0] * k, long[1] * k, bend);
  const at = (point, r) => part(ctx, oval(point, r * k), TAR, lamp, { edge: 0.08 });
  part(ctx, [[base[0] - 120 * k, base[1]], [base[0] - 78 * k, base[1] - 60 * k], [base[0] + 78 * k, base[1] - 60 * k], [base[0] + 120 * k, base[1]]], TAR, lamp, { edge: 0.05 });
  part(ctx, [[base[0] - 66 * k, base[1] - 58 * k], [base[0] - 52 * k, shoulder[1]], [base[0] + 52 * k, shoulder[1]], [base[0] + 66 * k, base[1] - 58 * k]], who, lamp, { edge: 0.05 });
  // the hose hangs over the arm
  const hose = [shoulder, towards(along(shoulder, bow, 0.5), Math.atan2(bow[1] - shoulder[1], bow[0] - shoulder[0]) - bend * QUARTER, 86 * k), towards(bow, Math.atan2(bow[1] - shoulder[1], bow[0] - shoulder[0]), 74 * k), along(bow, wrist, 0.5)];
  ctx.save();
  ctx.strokeStyle = TAR.dark;
  ctx.lineWidth = 15 * k;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(...hose[0]);
  ctx.bezierCurveTo(...hose[1], ...hose[2], ...hose[3]);
  ctx.stroke();
  ctx.restore();
  part(ctx, casing(shoulder, bow, 0.02, 0.98, 62 * k, 46 * k), who, lamp, { edge: 0.06 });
  at(shoulder, 74);
  part(ctx, oval(shoulder, 50 * k), who, lamp, { edge: 0.08 });
  part(ctx, casing(bow, wrist, 0.02, 0.96, 48 * k, 30 * k), who, lamp, { edge: 0.06 });
  at(bow, 56);
  part(ctx, oval(bow, 36 * k), who, lamp, { edge: 0.1 });
  at(wrist, 38);
  const nose = put([[0, -21], [70, -17], [96, -9], [140, -6], [140, 6], [96, 9], [70, 17], [0, 21]], wrist, way, k);
  part(ctx, nose, TAR, lamp, { edge: 0.12 });
  part(ctx, put(plank(96, -9.5, 26, 19), wrist, way, k), BRASS, lamp, { edge: 0.12 });
  if (hot > 0) form(ctx, oval(towards(wrist, way, 143 * k), 9 * k), mixHex('#8a5528', P.g0, Math.round(hot * 12) / 12));
  return { shoulder, elbow: bow, wrist };
}

// ── sparks ──
/**
 * What flies from a weld at [x, y]. t, start, long in seconds: it burns that long, the last sparks fall a little later. power = size of the shower in px · floor = y where they bounce, seed = another shower.
 * way = middle direction in radians, wide = how far it fans out · light 0..1 = glow round the weld. Returns 0..1 = how bright it is right now, for everything round it
 */
export function sparks(ctx, x, y, t, start, { long = 0.55, power = 300, floor = 1e6, seed = 1, count = 70, way = -QUARTER, wide = 2.6, light = 1 } = {}) {
  const since = t - start;
  const bright = s2(lin(0, 0.09, since)) * (1 - s2(lin(long, long + 0.25, since)));
  if (since <= 0 || since > long + 1) return 0;
  if (light && bright > 0) {
    halo(ctx, x, y, power * 1.5, '#ffd88a', 0.75 * light * bright * (0.9 + 0.1 * Math.sin(t * 23)), { grain: 0.3 });
    halo(ctx, x, y, power * 0.34, '#ffffff', light * bright, { grain: 0 });
  }
  const fly = memo(`sparks ${seed} ${count}`, () => {
    const random = prng(5200 + seed * 17);
    return Array.from({ length: count }, () => ({ born: random(), side: (random() + random()) / 2 - 0.5, fast: 0.35 + 0.65 * random(), life: 0.3 + 0.5 * random(), thick: 0.6 + random() }));
  });
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.lineCap = 'round';
  const base = ctx.globalAlpha;
  for (const { born, side, fast, life, thick } of fly) {
    const age = since - born * long;
    if (age <= 0 || age >= life) continue;
    const angle = way + side * wide;
    const at = (when) => {
      const w = Math.max(0, when);
      const py = y + power * (2.6 * fast * Math.sin(angle) * w + 3.4 * w * w);
      return [x + power * 2.6 * fast * Math.cos(angle) * w, py > floor ? floor - (py - floor) * 0.35 : py];
    };
    const left = 1 - age / life;
    ctx.globalAlpha = base * clamp(left * 1.8);
    ctx.strokeStyle = left > 0.6 ? '#fff6d8' : left > 0.3 ? '#ffd06a' : '#e58a3c';
    ctx.lineWidth = Math.max(1, power * 0.011 * thick * (0.4 + 0.6 * left));
    ctx.beginPath();
    ctx.moveTo(...at(age - 0.035));
    ctx.lineTo(...at(age));
    ctx.stroke();
  }
  ctx.restore();
  return bright;
}

// ── the sheet of metal ──
/** Its outline in units of 100 = its width: a pressed part with a cut corner, 64 units high, the origin is its middle */
export const PRESSED = [[-50, -32], [22, -32], [50, -12], [50, 32], [-32, 32], [-50, 18]];
/** One pressed sheet. x, y = its middle, w = its width in px, flat = height against its true height · words(ctx) = what is stamped into it, in the same units · thick = its lower edge in units */
export function pressed(ctx, x, y, w, { angle = 0, flat = 1, lamp = [x - 500, y - 700], light = TIN, words = null, thick = 1.6, shadow = 0 } = {}) {
  const size = w / 100;
  const at = lampFor(lamp, x, y, size, angle);
  scaled(ctx, x, y, size, (c) => {
    c.scale(1, Math.max(0.03, flat));
    if (shadow) veil(c, put(PRESSED, [4, 6]), '#070a26', shadow);
    if (thick) part(c, put(PRESSED, [0.5, thick]), { ...light, ground: light.dark, lit: light.ground }, at, { edge: 0 });
    part(c, PRESSED, light, at, { edge: 0.02, wrap: 0.5, dark: 0.42 });
    // two pressed beads and four holes
    for (const [from, to] of [[[-40, -25.5], [18, -25.5]], [[-26, 25.5], [40, 25.5]]]) {
      part(c, capsule(from, to, 2.1), { ...light, ground: light.dark, lit: light.ground }, at, { edge: 0 });
      part(c, capsule([from[0] + 0.6, from[1] + 0.9], [to[0] + 0.6, to[1] + 0.9], 1.3), light, at, { edge: 0.2 });
    }
    for (const hole of [[-44, -8], [-44, 8], [43.5, -4], [43.5, 14]]) form(c, oval(hole, 2.6, 2.6, 0, 20), '#0b0f3a', sh(hole[0], hole[1] + 3, hole[0], hole[1] - 1, light.ground, 0.7));
    words?.(c, at);
  }, angle);
}
/** Letters stamped into metal: dark towards the lamp, a lit edge away from it */
export function stamped(ctx, text, x, y, size, { a = 1, align = 'center', dark = '#1a2060', lit = '#ffffff', deep = 0.035 } = {}) {
  type(ctx, text, x + size * deep, y + size * deep, { size, align, color: lit, a: 0.75 * a });
  type(ctx, text, x, y, { size, align, color: dark, a });
}
/** A steel sign with four rivets and words on it. x, y = its middle, u 0..1 = it comes down and swings into place */
export function plateSign(ctx, x, y, w, h, { light = TAR, lamp = [x - 500, y - 700], draw = null, angle = 0 } = {}) {
  scaled(ctx, x, y, 1, (c) => {
    const at = lampFor(lamp, x, y, 1, angle);
    veil(c, plank(-w / 2 + 10, -h / 2 + 14, w, h, 12), '#05071f', 0.5);
    part(c, plank(-w / 2, -h / 2, w, h, 12), light, at, { edge: 0.03, wrap: 0.36 });
    for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) part(c, oval([sx * (w / 2 - 20), sy * (h / 2 - 20)], 6), STEEL, at, { edge: 0.2 });
    draw?.(c);
  }, angle);
}
/** The same material nearer to the night, share 0..1 */
export const darker = (material, share) => between(material, matter(material.dark, material.ground, mixHex(material.dark, '#04061c', 0.5), material.lit), share);
