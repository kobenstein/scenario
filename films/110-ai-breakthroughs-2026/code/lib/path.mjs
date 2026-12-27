// The path of the film: thirty slabs of stone up a hill, number 30 right in front of us, number 1 at the far end.
//   path(ctx, S, { lit, crack, up })                   all slabs for any camera S = stage({ x, h, d, yh }). Slab 0 lies at z = 0 to SLAB.deep and x = 0
//   slab(ctx, S, x, z, number, { lit, crack })         one slab anywhere on flat ground
//   placeOf(i)                                         { x, y, z } of slab i in metres: middle of its near edge, y = height of its upper side
//   hill(z)                                            height of the ground: the path climbs, so that the far slabs can still be seen
//   crackPts(S, x, z, y, open)                         outline of the crack through the 3 on screen, for the shot that goes down through it
//   lay(ctx, S, picture, x, z, wide, deep, { height }) lays any picture flat on the ground in true perspective
//   stone(ctx, text, x, y, h, { crack })               a number of the same stone standing upright, foot at (x, y), h px high
import { art, blob, canvas, circlePts, form, H, halo, memo, mix, orb, prng, rgba, scaled, sh, trace, type, widthOf } from '../../../../bausatz/index.mjs';
import { GOLD } from './look.mjs';

/** Metres: width, depth, from slab to slab, how far it stands out of the ground */
export const SLAB = { wide: 2.7, deep: 1.72, away: 2.06, thick: 0.13 };
export const hill = (z) => 0.0021 * Math.max(0, z) ** 2;
export const placeOf = (i, bend = 1) => {
  const z = i * SLAB.away;
  return { x: bend * 0.19 * z * Math.sin(0.1052 * z + 0.02), y: hill(z + SLAB.deep / 2) + SLAB.thick, z };
};

const ROCK = { base: '#8f8eb9', lit: '#dfe1f7', shade: '#4c4a80', cut: '#262657', deep: '#0e1036', front: '#22224e' };

/** The outline of a slab from above in millimetres, origin in its middle */
const outline = (number) => {
  const random = prng(number * 71 + 5);
  const [half, low] = [SLAB.wide * 500 - 14, SLAB.deep * 500 - 14];
  const edge = (ax, ay, bx, by, steps) => Array.from({ length: steps }, (_, i) => {
    const u = (i + (i ? 0.5 * (random() - 0.5) : 0)) / steps;
    const chip = random() < 0.2 ? 34 : 9;
    const [nx, ny] = [Math.sign(ay - by), Math.sign(bx - ax)];
    return [mix(ax, bx, u) + nx * chip * random(), mix(ay, by, u) + ny * chip * random(), 1];
  });
  const cut = 60;
  return [...edge(-half + cut, -low, half - cut, -low, 9), ...edge(half, -low + cut, half, low - cut, 6), ...edge(half - cut, low, -half + cut, low, 9), ...edge(-half, low - cut, -half, -low + cut, 6)];
};

/** A number cut into stone, light from above: its upper walls lie in shadow, its lower walls catch the light */
function carve(ctx, text, x, y, size, depth) {
  const wide = Math.ceil(widthOf(ctx, text, { size }) + size * 0.3);
  const high = Math.ceil(size * 1.1);
  const px = ctx.getTransform().a;
  const cutOut = (colour, dx, dy) => { // the part of the number that is left if the same number, moved by dx dy, is taken away
    const [image, c] = canvas(Math.ceil(wide * px), Math.ceil(high * px));
    // No c.scale here: under a scale the library clips text wrongly as soon as it is not drawn source-over
    const draw = (ox, oy) => type(c, text, (wide / 2 + ox) * px, (size * 0.85 + oy) * px, { size: size * px, align: 'center', color: colour });
    draw(0, 0);
    if (dx || dy) {
      c.globalCompositeOperation = 'destination-out';
      draw(dx, dy);
    }
    return image;
  };
  const put = (image) => ctx.drawImage(image, x - wide / 2, y - size * 0.85, wide, high);
  type(ctx, text, x, y + 5, { size, align: 'center', color: rgba(ROCK.lit, 0.65) });
  put(cutOut(ROCK.cut, 0, 0));
  put(cutOut(ROCK.deep, depth * 0.25, depth * 1.1));
  put(cutOut(ROCK.base, -depth * 0.2, -depth * 0.8));
  put(cutOut(ROCK.lit, -depth * 0.1, -depth * 0.36));
}

const DIGITS = 1650; // size of the numbers in millimetres
const picture = (number, density) => art(`slab ${number} ${density}`, SLAB.wide * density, SLAB.deep * density, (c) => scaled(c, (SLAB.wide * density) / 2, (SLAB.deep * density) / 2, density / 1000, (q) => {
  const random = prng(number * 13 + 2);
  form(q, (p) => blob(p, outline(number), { k: 0.4 }), ROCK.base, sh(0, 980, 0, 120, ROCK.shade, 0.75), sh(0, -900, 0, -520, ROCK.lit, 0.8), sh(-1500, 0, -700, 0, ROCK.shade, 0.35),
    (p) => {
      for (let i = 0; i < 16; i++) orb(mix(-1300, 1300, random()), mix(-800, 800, random()), mix(90, 320, random()), random() < 0.5 ? ROCK.shade : ROCK.lit, 0.3, 1)(p);
      for (let i = 0; i < 90; i++) {
        const [x, y, r] = [mix(-1320, 1320, random()), mix(-840, 840, random()), mix(3, 13, random() ** 2)];
        form(p, circlePts(x, y, r, 7), rgba(random() < 0.6 ? ROCK.shade : ROCK.lit, 0.55));
      }
      p.lineWidth = 5;
      p.strokeStyle = rgba(ROCK.shade, 0.5);
      for (let i = 0; i < 4; i++) {
        let [x, y] = [mix(-1250, 1250, random()), random() < 0.5 ? -850 : 850];
        const way = y < 0 ? 1 : -1;
        const points = [[x, y]];
        for (let k = 0; k < 5; k++) points.push([(x += mix(-90, 90, random())), (y += way * mix(30, 90, random()))]);
        p.beginPath();
        trace(p, points, false);
        p.stroke();
      }
      carve(p, String(number), 0, DIGITS * 0.35 - 10, DIGITS, 30);
    });
}));
/** The number alone as light, for slabs that glow */
const shine = (number) => art(`slab shine ${number}`, SLAB.wide * 230, SLAB.deep * 230, (c) => scaled(c, SLAB.wide * 115, SLAB.deep * 115, 0.23, (q) => {
  type(q, String(number), 0, DIGITS * 0.35 - 10, { size: DIGITS, align: 'center', color: GOLD.light });
}));

/** height = fn(z) → metres above the ground plane */
export function lay(ctx, S, image, x, z, wide, deep, { height = () => 0 } = {}) {
  const start = Math.max(z, 0.3 - S.d);
  const end = z + deep;
  if (end <= start) return;
  const [far, near] = [1 / (end + S.d), 1 / (start + S.d)];
  const span = Math.abs(S.Y(height(start), start) - S.Y(height(end), end));
  const count = Math.max(2, Math.min(760, Math.ceil(span)));
  const depthAt = (i) => 1 / mix(far, near, i / count) - S.d;
  let upper = end;
  for (let i = 1; i <= count; i++) {
    const lower = depthAt(i);
    const [y0, y1] = [S.Y(height(upper), upper), S.Y(height(lower), lower)];
    const middle = (upper + lower) / 2;
    const [v0, v1] = [1 - (upper - z) / deep, 1 - (lower - z) / deep];
    if (y1 > y0 && y1 > -80 && y0 < H + 80) ctx.drawImage(image, 0, v0 * image.height, image.width, Math.max(0.4, (v1 - v0) * image.height), S.X(x - wide / 2, middle), y0, wide * S.k(middle), y1 - y0 + 0.8);
    upper = lower;
  }
}

// ── the crack ──
const HALVINGS = 4;
/** A line through the corners as stone breaks: every stretch is halved again and again and its middle pushed aside. Each point is [x, y, how far its left and its right side lie from the line] */
export const broken = (corners, rough, random) => {
  let points = corners;
  for (let k = 0; k < HALVINGS; k++) {
    points = points.flatMap((a, i) => {
      const b = points[i + 1];
      if (!b) return [a];
      const push = (random() - 0.5) * rough;
      return [a, [(a[0] + b[0]) / 2 - (b[1] - a[1]) * push, (a[1] + b[1]) / 2 + (b[0] - a[0]) * push]];
    });
  }
  return points.map(([x, y], i) => { // hairline here, a gap there
    const swell = 0.75 + 0.5 * Math.sin(i * 0.37 + 1) * Math.sin(i * 0.13);
    return [x, y, swell * mix(0.35, 1.35, random()), swell * mix(0.35, 1.35, random())];
  });
};
/** Outline of the part of a broken line that is there at grow 0..1, half = its half width, tapering to its tip */
export const gape = (points, grow, half) => {
  const tip = grow * (points.length - 1);
  const there = points.slice(0, Math.max(2, Math.ceil(tip) + 1)).map(([x, y, left, right], i, list) => {
    const [a, b] = [list[Math.max(0, i - 2)], list[Math.min(list.length - 1, i + 2)]];
    const long = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const wide = half * Math.max(0, Math.min(1, (tip - i) / 26 + 0.04));
    const [nx, ny] = [((b[1] - a[1]) / long) * wide, ((a[0] - b[0]) / long) * wide];
    return [[x + nx * left, y + ny * left], [x - nx * right, y - ny * right]];
  });
  return [...there.map(([left]) => left), ...there.map(([, right]) => right).toReversed()];
};
/** It starts between your boots and runs through the 3 of the 30 towards us, in millimetres from the middle of the slab, y towards us. Side arms leave it at point `at` */
const CRACK = memo('path crack', () => {
  const random = prng(12);
  const main = broken([[-4, -430], [-50, -345], [-170, -270], [-300, -120], [-270, 30], [-420, 210], [-350, 400], [-440, 620], [-400, 900]], 0.42, random);
  const arm = (at, ...corners) => ({ at, points: broken([main[at], ...corners], 0.5, random) });
  return {
    main,
    arms: [
      arm(34, [-250, -330], [-390, -350], [-470, -430]), arm(52, [-190, -60], [-90, -70], [10, 20]), arm(70, [-420, 60], [-560, 40], [-700, 130]),
      arm(84, [-330, 260], [-170, 270], [-60, 360]), arm(100, [-520, 440], [-640, 430], [-760, 540]), arm(114, [-300, 690], [-200, 700]),
    ],
  };
});
const onSlab = (S, x, z, y) => ([px, py]) => S.pt(x + px / 1000, y, Math.max(z + SLAB.deep / 2 - py / 1000, 0.12 - S.d));
/** The points of its main line, [x, y] in millimetres */
export const crackLine = () => CRACK.main;
/** Where a point of slab z lies on the screen, in the millimetres of CRACK */
export const onStone = (S, px, py, { x = 0, z = 0, y = SLAB.thick } = {}) => onSlab(S, x, z, y)([px, py]);
const halfAt = (open) => 2.2 + 60 * open; // millimetres
/** Outline of its main line on the screen, open 0..1 = how wide it gapes */
export const crackPts = (S, x, z, y, open) => gape(CRACK.main, 1, halfAt(open)).map(onSlab(S, x, z, y));
/** grow 0..1 how far it has run, open 0..1 how wide it gapes */
function drawCrack(ctx, S, x, z, y, { grow, open }) {
  const put = onSlab(S, x, z, y);
  const count = CRACK.main.length - 1;
  const parts = [gape(CRACK.main, grow, halfAt(open))];
  for (const { at, points } of CRACK.arms) {
    const own = (grow * count - at) / 30;
    if (own > 0.05) parts.push(gape(points, Math.min(1, own), 1.3 + 5 * open));
  }
  const draw = (colour, dx, dy) => form(ctx, (c) => parts.forEach((part) => trace(c, part.map(([px, py]) => put([px + dx, py + dy])))), colour);
  draw(rgba(ROCK.lit, 0.8), 2.6, 5);
  draw(ROCK.deep, 0, 0);
}

/**
 * S       camera · x, z = middle of its near edge in metres, y = height of its upper side
 * lit     0..1 the number glows · crack 0..1 the crack has run through it · open 0..1 how wide it gapes
 */
export function slab(ctx, S, x, z, number, { y = SLAB.thick, lit = 0, crack = 0, open = 0, height = () => y } = {}) {
  const k = S.k(z);
  const [left, right] = [S.X(x - SLAB.wide / 2 + 0.03, z), S.X(x + SLAB.wide / 2 - 0.03, z)];
  const top = S.Y(height(z), z);
  if (top < H + 60) form(ctx, [[left, top - 2], [right, top - 2], [right - 0.02 * k, top + SLAB.thick * k], [left + 0.02 * k, top + SLAB.thick * k]], ROCK.front);
  lay(ctx, S, picture(number, k > 420 ? 1000 : 230), x, z, SLAB.wide, SLAB.deep, { height });
  if (crack > 0) drawCrack(ctx, S, x, z, y, { grow: crack, open });
  if (lit <= 0) return;
  ctx.save();
  ctx.globalAlpha *= lit;
  lay(ctx, S, shine(number), x, z, SLAB.wide, SLAB.deep, { height });
  ctx.restore();
  const [cx, cy] = S.pt(x, height(z + SLAB.deep / 2), z + SLAB.deep / 2);
  halo(ctx, cx, cy, Math.max(12, SLAB.wide * 0.62 * S.k(z + SLAB.deep / 2)), GOLD.base, 0.75 * lit, { flat: 0.5, grain: 0.2 });
}

/**
 * bend    0..1.4 how far the path swings out to the sides
 * up      false = 30 in front, 1 at the end. true = the other end: 1 in front, 30 far away
 * lit     (number) => 0..1 that number glows · show (number) => 0..1 the slab has arrived: it comes down from the air and lies still at 1
 * crack, open   for the slab in front · from, to   first and last slab that is drawn
 */
export function path(ctx, S, { bend = 1, up = false, lit = () => 0, show = () => 1, crack = 0, open = 0, from = 0, to = 29 } = {}) {
  for (let i = to; i >= from; i--) {
    const number = up ? i + 1 : 30 - i;
    const there = show(number);
    if (there <= 0.02) continue;
    const { x, y, z } = placeOf(i, bend);
    if (z + SLAB.deep + S.d < 0.35) continue;
    const lift = 1.6 * (1 - there) ** 2;
    slab(ctx, S, x, z, number, { y: y + lift, height: (away) => hill(away) + SLAB.thick + lift, lit: lit(number), crack: i ? 0 : crack, open });
  }
}

/** A number of the same stone, upright. crack 0..1 runs through its first digit */
export function stone(ctx, text, x, y, h, { crack = 0 } = {}) {
  const wide = Math.ceil(widthOf(ctx, text, { size: 1000 }) + 160);
  const run = Math.round(crack * 8);
  const body = art(`stone ${text} ${run}`, wide, 900, (c) => {
    const [front, f] = canvas(wide, 900);
    const draw = (ox, oy, colour) => type(f, text, wide / 2 + ox, 800 + oy, { size: 1000, align: 'center', color: colour });
    for (let i = 26; i >= 0; i -= 2) draw(i * 0.9, i * 0.35, i > 1 ? ROCK.front : ROCK.base);
    f.globalCompositeOperation = 'source-atop';
    sh(0, 860, 0, 330, ROCK.shade, 0.8)(f);
    sh(0, 60, 0, 330, ROCK.lit, 0.75)(f);
    const random = prng(text.length * 7 + 3);
    for (let i = 0; i < 60; i++) orb(random() * wide, 80 + 740 * random(), mix(12, 90, random() ** 2), random() < 0.5 ? ROCK.shade : ROCK.lit, 0.4, 1)(f);
    if (run) {
      const line = broken([[-330, 40], [-262, 180], [-330, 310], [-214, 400], [-262, 520], [-186, 610], [-250, 720], [-150, 860]], 0.6, prng(12)).map(([px, py, ...rest]) => [px + wide / 2, py, ...rest]);
      for (const [move, colour] of [[6, ROCK.lit], [0, ROCK.deep]]) form(f, gape(line, run / 8, 9).map(([px, py]) => [px + move, py + 0.6 * move]), colour);
    }
    c.drawImage(front, 0, 0);
  }, 0.9);
  const k = h / 700;
  ctx.drawImage(body, x - (wide * k) / 2, y - 800 * k, wide * k, 900 * k);
}
