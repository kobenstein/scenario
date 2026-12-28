// What stations 4 and 5 share: ways to carry one thing from picture to picture, big popcorn with real folds, cartons, night skies, and the pepper mill that comes back in station 10.
import { art, at, canvas, clamp, even, form, H, halo, lin, memo, mix, mixHex, orb, osc, P, plate, prng, q4, s2, scaled, sh, trace, type, unit, W, widthOf, zoomTo } from '../../../../bausatz/index.mjs';
import { GOLD, kernel } from './kitchen.mjs';
import { label } from './lettering.mjs';
import { capsule, flatMatter, lampFor, matter, oval, part, plank, put } from './matter.mjs';
import { mindDisc } from './robot.mjs';

// ── ways into the next picture ──
const STILL = { s: 1, x: 0, y: 0 };
/** The look at a picture in which its circle a = [x, y, r] lies on the circle b */
export const lookOn = ([ax, ay, ar], [bx, by, br]) => ({ s: br / ar, x: bx - (ax * br) / ar, y: by - (ay * br) / ar });
/** Where a circle of the picture is while we look at it like this */
export const seenIn = ({ s, x, y }, [cx, cy, r]) => [x + s * cx, y + s * cy, r * s];
export const looking = (ctx, { s, x, y }, draw) => scaled(ctx, x, y, s, draw);

/**
 * One flight through a round thing that both pictures have: a = where it is in the old picture, b = in the new one, m = where both meet, large. Each is [x, y, r].
 * The old picture is drawn until the thing is at m, then the new one takes over from its outline outwards. edge(r) = that outline round the origin, carrier(ctx, [x, y, r], v) = the thing itself on top of both
 */
export function flight(ctx, u, before, after, { a, b, m, ease = q4, swap = 0.09, edge = (r) => oval([0, 0], r, r, 0, 90), carrier = null }) {
  const v = ease(u);
  const oldLook = zoomTo(STILL, lookOn(a, m), 2 * v);
  const newLook = zoomTo(lookOn(b, m), STILL, 2 * v - 1);
  const open = lin(0.5 - swap, 0.5 + swap, v);
  if (open < 1) looking(ctx, oldLook, before);
  const spot = v < 0.5 ? seenIn(oldLook, a) : seenIn(newLook, b);
  if (open > 0) {
    ctx.save();
    if (open < 1) {
      ctx.beginPath();
      trace(ctx, put(edge(spot[2] * (0.96 + 6 * open ** 2.2)), spot));
      ctx.clip();
    }
    looking(ctx, newLook, after);
    ctx.restore();
  }
  carrier?.(ctx, spot, v);
}

/** Both pictures hang together like one wall and the look moves over it: dx, dy = where the new one lies (in px) */
export function wander(ctx, share, before, after, [dx, dy]) {
  for (const [draw, x, y] of [[before, -dx * share, -dy * share], [after, dx * (1 - share), dy * (1 - share)]]) {
    if (Math.abs(x) >= W + 90 || Math.abs(y) >= H + 90) continue;
    ctx.save();
    ctx.translate(x, y);
    draw(ctx);
    ctx.restore();
  }
}
/**
 * The camera leans in on a point that stays where it is, for pictures in which nothing else moves any more. It starts softly at the time `from` and grows by `speed` per second.
 * Only for a few percent: the grain grows with it, so nothing has to be painted anew
 */
export function leanIn(ctx, [x, y], t, from, speed, draw) {
  const since = Math.max(0, t - from);
  const zoom = 1 + (speed * since ** 2) / (since + 0.4);
  ctx.save();
  ctx.translate(x - x * zoom, y - y * zoom);
  ctx.scale(zoom, zoom);
  draw(ctx);
  ctx.restore();
}
const [veil, veilCtx] = canvas();
/**
 * draw(ctx) as one piece that is only partly there, a 0..1. With globalAlpha alone every layer of a body would shimmer through, and the strips of part() would show a seam.
 * Glow goes beside it, not into it, because light adds to what is behind. No ghost inside a ghost
 */
export function ghost(ctx, a, draw) {
  if (a <= 0) return;
  const { width, height } = ctx.canvas;
  if (a >= 1 || width !== veil.width || height !== veil.height) {
    ctx.save();
    ctx.globalAlpha *= Math.min(1, a);
    draw(ctx);
    ctx.restore();
    return;
  }
  veilCtx.reset();
  veilCtx.setTransform(ctx.getTransform());
  draw(veilCtx);
  ctx.save();
  ctx.resetTransform();
  ctx.globalAlpha *= a;
  ctx.drawImage(veil, 0, 0);
  ctx.restore();
}
/** The disc of the mind on its way from one picture into the next, a 0..1 of it is there */
export function ghostDisc(ctx, a, [x, y, r], look) {
  halo(ctx, x, y, r * 3.1, P.c2, 0.62 * clamp(a), { grain: 0.2 });
  ghost(ctx, a, (c) => mindDisc(c, x, y, r, { ...look, glow: false }));
}
export const frame = (ctx, colour, ...steps) => form(ctx, plank(-120, -120, W + 240, H + 240), colour, ...steps);

/** A hanging veil of darkness over a finished picture, a 0..1 */
export function dim(ctx, a, colour = '#050820') {
  if (a <= 0) return;
  ctx.save();
  ctx.globalAlpha *= a;
  frame(ctx, colour);
  ctx.restore();
}

// ── skies ──
export const STARS = memo('stars of s4', () => {
  const random = prng(4401);
  return Array.from({ length: 150 }, () => ({ x: random() * 2200 - 140, y: random() * 900 - 60, r: 0.8 + 1.9 * random() ** 3, phase: random() * 7 }));
});
export function stars(ctx, t, { a = 1, below = 900 } = {}) {
  ctx.save();
  ctx.fillStyle = '#dfe6ff';
  const base = ctx.globalAlpha * a;
  for (const { x, y, r, phase } of STARS) {
    if (y > below) continue;
    ctx.globalAlpha = base * (0.45 + 0.35 * Math.sin(t * 1.1 + phase)) * lin(below, below - 160, y);
    ctx.beginPath();
    ctx.arc(x, y, r, 0, 7);
    ctx.fill();
  }
  ctx.restore();
}
export const MOON = matter('#efe6d2', '#fffdf4', '#a9a4d6', '#ffffff');
/** The moon with a few craters */
export function moon(ctx, x, y, r, { lamp = [x - 900, y - 500], glow = 1 } = {}) {
  halo(ctx, x, y, r * 3.6, '#a9bdf5', 0.55 * glow, { grain: 0.3 });
  part(ctx, oval([x, y], r, r, 0, 70), MOON, lamp, { edge: 0.05, dark: 0.4, wrap: 0.3 });
  for (const [cx, cy, cr] of [[-0.34, -0.2, 0.19], [0.24, 0.3, 0.24], [0.3, -0.38, 0.12], [-0.2, 0.42, 0.11]]) form(ctx, oval([x + cx * r, y + cy * r], cr * r, cr * r * 0.9), '#cfc8dc', sh(x + (cx - cr) * r, y + (cy - cr) * r, x + (cx + cr) * r, y + (cy + cr) * r, '#a29cc8', 0.8));
}

// ── popcorn as large as a boulder ──
export const FLUFF = {
  night: matter('#8f97d8', '#eef0ff', '#343c8c', '#ffffff'),
  warm: matter('#f0dfc0', '#fffdf2', '#8f76b4', '#ffffff'),
};
/** Its puffs in units of 100 = its width: [x, y, r, flat]. The first five lie behind, the husk peeps out between the two rows */
const PUFFS = [
  [[-20, -20, 24], [10, -30, 17], [29, -14, 20], [-38, 6, 12], [37, 11, 12], [-19, 10, 21], [20, 13, 23], [2, -9, 19]],
  [[-27, -13, 19], [-3, -29, 18], [23, -18, 25], [-34, 12, 14], [38, 10, 10], [-12, 13, 25], [23, 14, 17], [4, -10, 17]],
];
/** A puff is never quite round: it bulges on three sides */
const lump = (x, y, r, i) => Array.from({ length: 48 }, (_, k) => {
  const around = (k / 48) * 2 * Math.PI;
  const long = r * (1 + 0.075 * Math.sin(3 * around + i * 2.1) + 0.045 * Math.sin(5 * around + i * 1.3));
  return [x + long * Math.cos(around), y + long * 0.95 * Math.sin(around)];
});
export const puffsOf = (x, y, w, seed = 0) => PUFFS[seed].map(([px, py, r], i) => even(lump(x + (px * w) / 100, y + (py * w) / 100, (r * w) / 100, i + 9 * seed), 110));
/** One popcorn close by. x, y = its middle, w = its width in px. seed 0 | 1 = its shape */
export function boulder(ctx, x, y, w, { seed = 0, lamp = [x - 700, y - 900], light = FLUFF.night } = {}) {
  const outlines = puffsOf(x, y, w, seed);
  outlines.slice(0, 5).forEach((outline) => puff(ctx, outline, light, lamp));
  husk(ctx, x, y, w, seed, lamp);
  outlines.slice(5).forEach((outline) => puff(ctx, outline, light, lamp));
}
export function puff(ctx, outline, light, lamp) {
  part(ctx, outline, light, lamp, { edge: 0.05, wrap: 0.5, dark: 0.5 });
  const [x, y] = outline.reduce(([a, b], [px, py]) => [a + px / outline.length, b + py / outline.length], [0, 0]);
  const r = (Math.max(...outline.map(([px]) => px)) - Math.min(...outline.map(([px]) => px))) / 2;
  form(ctx, outline, null, orb(x + r * 0.15, y + r * 1.05, r * 0.95, light.dark, 0.62, 1.1)); // it lies on the ones below
}
export function husk(ctx, x, y, w, seed, lamp, grown = 1) {
  const side = seed ? 1 : -1;
  part(ctx, put(oval([0, 0], w * 0.15 * grown, w * 0.09 * grown), [x + side * w * 0.03, y + w * 0.27], side * 0.35), GOLD, lamp, { edge: 0.12 });
}

// ── cartons ──
export const CARTON = matter('#b07a4e', '#ffd9a0', '#4d3358', '#fff0c8');
/**
 * A carton from the front, a little from above. x, y = middle of its foot, w = its width in px, 0.8 w high. shut 0..1 = its flaps
 * half = 'back' | 'front' draws only that half, so that something can drop in between them
 */
export function carton(ctx, x, y, w, { shut = 1, half = null, lamp = [x - 500, y - 900], light = CARTON } = {}) {
  const size = w / 100;
  const near = lampFor(lamp, x, y, size);
  scaled(ctx, x, y, size, (c) => {
    if (shut < 1 && half !== 'front') form(c, [[-46, -92], [46, -92], [50, -78], [-50, -78]], light.dark);
    if (half === 'back') return;
    part(c, plank(-50, -80, 100, 80), light, near, { edge: 0.02, wrap: 0.4, dark: 0.4 });
    form(c, plank(-50, -80, 100, 80), null, sh(0, 4, 0, -26, light.dark, 0.5));
    const lid = shut * 1.0;
    for (const side of [-1, 1]) { // two flaps, they fold in from left and right
      const tip = side * mix(78, 0, s2(lid));
      const high = mix(-100, -92, s2(lid)) - 16 * Math.sin(Math.PI * clamp(lid));
      part(c, [[side * 50, -80], [side * 46, -92], [tip - side * 4, high], [tip, high + 12 * (1 - lid) + 12 * lid]], light, near, { edge: 0, shade: 0.5 });
    }
    if (shut > 0.95) form(c, [[-4, -92], [4, -92], [4.5, -66], [-4.5, -66]], '#e8d2a8');
  });
}

// ── the mind as a round plate that can lie down ──
const [MIND_RING, MIND_WELL] = [matter(P.c2, P.c0, P.c4, '#ffffff'), matter('#0a3a5c', '#1f7fa6', '#041a34', '#7fe0f2')];
const MIND_RIM = matter('#10153f', '#5a72c8', '#070a26', '#a9bdf5');
/**
 * The cyan disc, upright like mindDisc or lying flat: x, y = its middle, r = its radius in px, flat = height against width (1 = we look straight at it), thick = its edge below in px
 * on 0..1 = how bright · turn = rotation in radians · rings = how many extra rings it has learned · glow 0..1 = how much of its light falls on what is around it
 */
export function platter(ctx, x, y, r, { flat = 1, thick = 0, on = 1, turn = 0, rings = 0, glow = 1, lamp = [x - 500, y - 900] } = {}) {
  if (glow * on > 0) halo(ctx, x, y, r * 2.5, P.c2, 0.55 * on * glow, { flat: mix(0.8, 1, flat) * (flat < 0.95 ? 0.7 : 1), grain: 0.25 });
  const ring = (share, down = 0) => oval([x, y + down], r * share, r * share * flat, 0, 90);
  if (thick) part(ctx, [...ring(1.12).filter(([, py]) => py <= y), ...ring(1.12, thick).filter(([, py]) => py > y + thick)].sort((a, b) => Math.atan2(a[1] - y - thick / 2, a[0] - x) - Math.atan2(b[1] - y - thick / 2, b[0] - x)), MIND_RIM, lamp, { edge: 0.05 });
  part(ctx, ring(1.12), MIND_RIM, lamp, { edge: 0.05, wrap: 0.2 });
  const shine = Math.round(on * 16) / 16;
  const surface = Object.fromEntries(Object.entries(MIND_RING).map(([key, colour]) => [key, mixHex(MIND_RIM[key], colour, shine)]));
  part(ctx, ring(1), surface, lamp, { edge: 0.03, wrap: 0.34, s: 0.6, shade: 0.4 }, (c) => {
    c.save();
    c.translate(x, y);
    c.scale(1, flat);
    orb(0, 0, r * 1.04, P.c0, 0.8 * on, 0.8)(c);
    c.lineWidth = r * 0.035;
    c.strokeStyle = P.c3;
    for (let i = 0; i < rings; i++) {
      c.beginPath();
      c.arc(0, 0, r * (0.66 + i * 0.085), 0, 7);
      c.stroke();
    }
    for (let i = 0; i < 3; i++) form(c, put(plank(-r * 0.09, -r * 1.03, r * 0.18, r * 0.17, r * 0.03), [0, 0], turn + (i * 2 * Math.PI) / 3), MIND_RIM.ground);
    c.restore();
  });
  part(ctx, ring(0.56), Object.fromEntries(Object.entries(MIND_WELL).map(([key, colour]) => [key, mixHex(MIND_RIM[key], colour, shine)])), lamp, { wrap: 0.3, edge: 0.04, s: 0.8 }, (c) => {
    c.save();
    c.translate(x, y);
    c.scale(1, flat);
    orb(0, 0, r * 0.6, P.c2, 0.4 * on, 0.7)(c);
    c.restore();
  });
}

// ── small helpers ──
/** The size at which a line fills `wide` px */
export const fit = (ctx, text, wide, style = {}) => (wide / widthOf(ctx, text, { ...style, size: 100 })) * 100;
/** The line with the source of a number, on whatever dark thing lies at the lower edge. Lines stand from the first word on */
export function source(ctx, lines, x, y, { a = 1, color = '#c9c4e6', align = 'left' } = {}) {
  lines.forEach((line, i) => type(ctx, line, x, y + i * 36, { size: 26, font: 'sans', weight: 600, sp: 1.6, color, a, align }));
}
/** The same small line where it holds a ≈: Inter has none in this kit, so the one from label() stands in for it */
export function sourceWithSign(ctx, text, x, y, { a = 1, color = '#c9c4e6', size = 26 } = {}) {
  const small = { size, font: 'sans', weight: 600, sp: 1.6, color, a };
  let from = x;
  text.split('≈').forEach((part, i) => {
    if (i) {
      label(ctx, '≈', from, y, { size: size * 1.5, color, a });
      from += size * 0.86;
    }
    type(ctx, part, from, y, small);
    from += widthOf(ctx, part, small);
  });
}
/** A soft shadow on a floor or a table: flat oval */
export function pool(ctx, x, y, rx, ry, a = 0.5, colour = '#050820') {
  form(ctx, oval([x, y], rx, ry), null, (c) => {
    c.globalAlpha *= a;
    c.fillStyle = colour;
    c.fill();
  });
}
export const WOOD = {
  night: matter('#3b3d86', '#97a4ec', '#151a50', '#dfe6ff'),
  warm: matter('#8a5a4a', '#ffcf94', '#3a2450', '#fff0c8'),
  dark: matter('#262a66', '#6d78c4', '#0c1038', '#ffd28a'),
};

// ── the pepper mill: how these films are made ──
const MILL = matter('#8a4f3a', '#f3b877', '#38204a', '#fff0c8');
const MILL_BODY = even([[-15, -58, 1], [-13, -44], [-9, -33], [-12, -20], [-19, -9], [-20, 0, 1], [20, 0, 1], [19, -9], [12, -20], [9, -33], [13, -44], [15, -58, 1]], 120, 0.5);
const MILL_HEAD = even([[-15, -59, 1], [-17, -68], [-12, -78], [0, -82], [12, -78], [17, -68], [15, -59, 1]], 80, 0.5);
/**
 * A wooden pepper mill with a crank on its head. x, y = middle of its foot, h = height in px, angle = tipped over (Math.PI = its foot is up, so it can grind down on something).
 * turn = angle of the crank in radians: give it time and it grinds. Returns { mouth: where the grain falls out, grip: the knob of the crank } in the picture
 */
export function pepperMill(ctx, x, y, h, { angle = 0, turn = 0, lamp = [x - 600, y - 900], light = MILL } = {}) {
  const size = h / 100;
  const near = lampFor(lamp, x, y, size, angle);
  const reach = 27 * Math.cos(turn); // the crank turns in a flat circle that we see from the side
  const depth = Math.sin(turn);
  const knob = [reach, -93 + 2.6 * depth];
  const crank = (c) => {
    part(c, capsule([0, -90], [reach, -90 + 2.6 * depth], 1.7, 1.9), matter('#b9b4d8', '#ffffff', '#4c4a80', '#ffffff'), near);
    part(c, even([[reach - 4.4, -90 + 2.6 * depth], [reach - 5, -98 + 2.6 * depth], [reach, -103 + 2.6 * depth], [reach + 5, -98 + 2.6 * depth], [reach + 4.4, -90 + 2.6 * depth]], 40), light, near, { edge: 0.12 });
  };
  scaled(ctx, x, y, size, (c) => {
    if (depth < 0) crank(c);
    part(c, capsule([0, -80], [0, -91], 2.4, 2.2), GOLD, near);
    part(c, MILL_BODY, light, near, { edge: 0.07, wrap: 0.4 });
    form(c, MILL_BODY, null, sh(0, -60, 0, -52, light.dark, 0.7));
    part(c, plank(-20.5, -3.4, 41, 3.6, 1.4), GOLD, near, { edge: 0.05 });
    part(c, plank(-13, -46, 26, 2, 0.8), GOLD, near, { edge: 0.05 });
    part(c, MILL_HEAD, light, near, { edge: 0.07, wrap: 0.42 });
    part(c, plank(-15.6, -60.6, 31.2, 3, 1.2), GOLD, near, { edge: 0.05 });
    if (depth >= 0) crank(c);
  }, angle);
  const spot = ([px, py]) => [x + size * (px * Math.cos(angle) - py * Math.sin(angle)), y + size * (px * Math.sin(angle) + py * Math.cos(angle))];
  return { mouth: spot([0, 2]), grip: spot(knob) };
}
/**
 * The grain that falls from it: loose dots between y0 and the outline they land on. from = [x, y] of the mouth, wide = spread at the bottom in px, floor(x) = y where a dot lands, t = time, on 0..1 = how much falls
 */
export function falling(ctx, from, wide, floor, t, { on = 1, count = 150, colours = ['#0c1036', '#fff6dc', '#8a93d8'], size = 3.2 } = {}) {
  if (on <= 0) return;
  const random = prng(2727);
  for (let i = 0; i < count; i++) {
    const [aside, speed, phase, tone, big] = [random() - 0.5, 0.75 + 0.5 * random(), random(), random(), random()];
    if (phase > on && i > count * on) continue;
    const u = (t * speed * 1.15 + phase) % 1;
    const x = from[0] + aside * mix(34, wide, u ** 0.8);
    const end = floor(x);
    if (end === null) continue;
    ctx.fillStyle = colours[Math.floor(tone * colours.length)];
    const side = size * (0.6 + 0.8 * big);
    ctx.fillRect(x, mix(from[1], end, u * u), side, side);
  }
}
/**
 * A flat form that gets its light from ground grain. draw(ctx, look) paints it twice: 'flat' = one grey, 'lit' = with light and shadow. grown 0..1 = how much of the grain has landed, box = [x, y, w, h] around it in px.
 * The grain comes dot by dot, from the top down and denser every moment, so the light is visibly made of it
 */
export function groundLight(ctx, key, [x, y, w, h], grown, draw) {
  draw(ctx, 'flat');
  if (grown <= 0) return;
  const level = Math.round(clamp(grown) * 24);
  const lit = art(`${key} lit`, w, h, (c) => { c.translate(-x, -y); draw(c, 'lit'); }, 1);
  if (level >= 24) {
    ctx.drawImage(lit, x, y, w, h);
    return;
  }
  const speckled = memo(`${key} speckled ${level}`, () => {
    const random = prng(99);
    return art(`${key} grain ${level}`, w, h, (c) => {
      c.beginPath();
      for (let py = 0; py < h; py += 3) for (let px = 0; px < w; px += 3) if (random() < clamp(((level / 24) * 1.7 - (0.7 * py) / h) ** 1.4)) c.rect(px, py, 3, 3);
      c.clip();
      c.drawImage(lit, 0, 0);
    }, 1);
  });
  ctx.drawImage(speckled, x, y, w, h);
}
export { art, at, flatMatter, kernel, osc, plate, P, unit };
