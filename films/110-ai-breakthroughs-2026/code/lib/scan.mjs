// The scan: one slice through a belly, painted like a lit window. The spot is in it from the first picture of the film on, a shade darker than what surrounds it. Nothing may point to it before row 4.27.
//   scan(ctx, x, y, w, { lit: 1, glow: 1 })            the oval alone, its middle at (x, y), w px wide and RATIO × w high
//   scan(ctx, x, y, w, { yours: true })                your own healthy scan of row H.02: same make, no spot
//   scan(ctx, x, y, w, { gold: u })                    row 4.27 and later: the fine line round the spot draws itself while u runs from 0 to 1
//   scan(ctx, x, y, w, { rim: u })                     row H.12: a shimmer runs once round the edge of the oval and dies, u = 0 to 1
//   scan(ctx, x, y, w, { label: 1 })                   ILLUSTRATION at its lower right. Has to stand there whenever the scan is large
//   sheet(ctx, x, y, w, { back: true })                the sheet of film the oval is printed on, w is still the width of the oval. All options of scan() work here too
//   ovalPts(x, y, w) · spotPts(x, y, w) · spotAt(x, y, w)   outlines and place, for clips, morphs and cameras
// Any size is sharp: up to 2600 px it is a cached picture, above that it is drawn live, so a camera can fly in until only grey is left.
import { art, blob, circlePts, clamp, even, form, halo, limb, lin, memo, mix, orb, orbIn, prng, rgba, s2, scaled, sh, spline, trace, type, unit } from '../../../../bausatz/index.mjs';
import { GOLD, SCAN } from './look.mjs';

/** Height of the oval as a share of its width */
export const RATIO = 190 / 260;
/** The spot as a share of the oval's box, r as a share of its width */
export const SPOT = { x: 0.64, y: 0.42, r: 0.013 };
/** Size of the sheet of film in widths of the oval, [width, height] */
export const SHEET = [1.24, 0.98];
/** The colour of the light that falls through the film */
export const FILM_LIGHT = '#cfdcf2';

// Everything below is measured in thousandths of the oval's width, origin in its middle
const HALF = 500 * RATIO;
const SPOT_AT = [(SPOT.x - 0.5) * 1000, (SPOT.y - 0.5) * 2 * HALF];
const SPOT_R = SPOT.r * 1000;

const BODY = [
  [0, -365], [175, -352], [335, -292], [448, -178], [498, -20], [476, 140], [398, 262], [272, 334], [130, 362], [40, 350], [0, 345], [-40, 350], [-130, 362], [-272, 334], [-398, 262], [-476, 140], [-498, -20], [-448, -178], [-335, -292], [-175, -352],
];
/** The outline of the body, moved inwards by `inset` */
const wall = (inset) => BODY.map(([x, y]) => {
  const length = Math.hypot(x, y * 1.3);
  return [x * (1 - inset / length), y * (1 - (inset * 1.12) / length)];
});

export const ovalPts = (x, y, w, count = 160) => even(BODY, count).map(([px, py]) => [x + (px * w) / 1000, y + (py * w) / 1000]);
export const spotAt = (x, y, w) => [x + (SPOT_AT[0] * w) / 1000, y + (SPOT_AT[1] * w) / 1000];
/** Outline of the spot, `grow` times its size. Not quite round, like everything that grew. */
export const spotPts = (x, y, w, grow = 1, count = 72) => {
  const [cx, cy] = spotAt(x, y, w);
  return circlePts(0, 0, 1, count).map(([px, py], i) => {
    const angle = (i / count) * 2 * Math.PI;
    const r = ((SPOT_R * w) / 1000) * grow * (1 + 0.07 * Math.sin(2 * angle + 0.6) + 0.045 * Math.sin(3 * angle + 2));
    return [cx + px * r * 1.08, cy + py * r * 0.95];
  });
};

// ── the organs ──
const LIVER = [[96, -214], [20, -268], [-110, -286], [-240, -258], [-345, -182], [-402, -70], [-405, 52], [-362, 150], [-292, 196], [-246, 166], [-226, 96], [-176, 60], [-128, 30], [-98, -34], [-44, -92], [34, -132], [104, -166]];
const STOMACH = [[128, -196], [178, -268], [262, -268], [338, -206], [368, -122], [340, -70], [282, -88], [226, -128], [166, -148]];
const SPLEEN = [[396, -78], [428, 10], [414, 104], [362, 184], [306, 214], [300, 178], [346, 112], [358, 34], [354, -46]];
const KIDNEY = [[-8, -96], [46, -80], [70, -20], [62, 46], [22, 92], [-30, 86], [-48, 44], [-26, 12], [-24, -22], [-46, -56]];
const PANCREAS = [[-122, 66], [-70, 12], [10, -36], [82, -58], [140, -60], [190, -50], [226, -30]];
const VERTEBRA = [[0, 84], [58, 90], [84, 128], [78, 176], [44, 196], [0, 188], [-44, 196], [-78, 176], [-84, 128], [-58, 90]];
const ARCH = [[-52, 186], [-74, 214], [-138, 236], [-146, 254], [-92, 258], [-42, 262], [-16, 292], [-9, 330], [9, 330], [16, 292], [42, 262], [92, 258], [146, 254], [138, 236], [74, 214], [52, 186]];
/** Ribs: angle round the body in degrees (0 = right, 90 = back), length, brightness */
const RIBS = [[-46, 58, 0.62], [-23, 74, 0.86], [2, 82, 1], [27, 80, 1], [51, 70, 1], [129, 70, 1], [153, 80, 1], [178, 82, 1], [203, 74, 0.86], [226, 58, 0.62], [-68, 40, 0.42], [248, 40, 0.42]];
const LOOPS = [[262, -22, 34, 26, 0.3], [304, 38, 30, 25, -0.4], [262, 62, 26, 20, 0.2], [-168, 128, 26, 21, 0.5]];
const LIVER_VEINS = [
  [[[-92, 26], [-170, -30], [-262, -66], [-346, -72]], [8, 6.5, 4.5, 1.5]],
  [[[-170, -30], [-204, -110], [-262, -168]], [5.5, 4, 1.2]],
  [[[-92, 26], [-136, -92], [-124, -186], [-88, -240]], [7, 5, 3.4, 1]],
  [[[-226, -52], [-292, 10], [-348, 28]], [4.2, 3, 1]],
  [[[-134, -106], [-52, -164], [14, -196]], [4.6, 3.4, 1]],
  [[[-300, -70], [-338, -128]], [3, 1]],
];

const GRAIN_LIMIT = 560; // px. A round grain sprite that is blown up beyond this gets blotchy
/** orb() that turns smooth when the camera is so close that its grain would become blotches */
const pool = (x, y, r, colour, alpha, power = 1.6) => (c) => {
  if (r * unit() < GRAIN_LIMIT) {
    orb(x, y, r, colour, alpha, power)(c);
    return;
  }
  const fall = c.createRadialGradient(x, y, 0, x, y, r);
  for (let i = 0; i <= 8; i++) fall.addColorStop(i / 8, rgba(colour, alpha * clamp((1 - i / 8) ** power * 1.1 - 0.05)));
  c.fillStyle = fall;
  c.fillRect(x - r, y - r, 2 * r, 2 * r);
};

/** One organ: flat grey, a lit upper left edge, a shaded lower right side */
function organ(c, points, tone, { from = [-1, -0.8], size = 100, deep = 0.75, light = 0.7, extra = [] } = {}) {
  const xs = points.map(([x]) => x);
  const ys = points.map(([, y]) => y);
  const middle = [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2];
  const reach = [(Math.max(...xs) - Math.min(...xs)) / 2, (Math.max(...ys) - Math.min(...ys)) / 2];
  const lit = [middle[0] + from[0] * reach[0], middle[1] + from[1] * reach[1]];
  const dark = [middle[0] - from[0] * reach[0] * 1.05, middle[1] - from[1] * reach[1] * 1.05];
  const step = (a, b, length) => {
    const way = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return [a[0] + ((b[0] - a[0]) * length) / way, a[1] + ((b[1] - a[1]) * length) / way];
  };
  form(c, (q) => blob(q, points), SCAN[tone], ...extra, sh(...dark, ...step(dark, lit, size * 1.5), SCAN[tone - 1], deep), sh(...lit, ...step(lit, dark, size), SCAN[Math.min(6, tone + 1)], light));
}

function ribs(c) {
  for (const [degrees, length, bright] of RIBS) {
    const angle = (degrees * Math.PI) / 180;
    const [rx, ry] = [446, 318];
    const [x, y] = [rx * Math.cos(angle), ry * Math.sin(angle)];
    const along = Math.atan2(ry * Math.cos(angle), -rx * Math.sin(angle));
    scaled(c, x, y, 1, (q) => {
      form(q, (p) => p.ellipse(0, 0, length / 2 + 5, 17, 0, 0, 7), SCAN[2]);
      form(q, (p) => p.ellipse(0, 0, length / 2, 12.5, 0, 0, 7), SCAN[bright > 0.9 ? 6 : bright > 0.6 ? 5 : 4], orb(0, 0, length * 0.34, SCAN[4], bright));
    }, along);
  }
}

function spine(c) {
  form(c, (q) => blob(q, ARCH, { k: 0.42 }), SCAN[5], sh(120, 300, 0, 230, SCAN[4], 0.8), orb(0, 262, 60, SCAN[6], 0.8));
  form(c, (q) => blob(q, VERTEBRA), SCAN[6]);
  form(c, (q) => blob(q, VERTEBRA.map(([x, y]) => [x * 0.86, 140 + (y - 140) * 0.83])), SCAN[5], orb(8, 146, 78, SCAN[4], 0.9), sh(-80, 90, -10, 150, SCAN[6], 0.7));
  form(c, (q) => q.ellipse(0, 220, 35, 28, 0, 0, 7), SCAN[2], orb(0, 224, 26, SCAN[3], 0.9));
}

function wreathOfMuscle(c) {
  form(c, (q) => blob(q, wall(38)), SCAN[4], orbIn(0, 0, 520, SCAN[3], 0.8), sh(-420, -300, -120, -60, SCAN[5], 0.55));
  form(c, (q) => blob(q, wall(76)), SCAN[2], pool(20, -40, 420, SCAN[1], 0.75));
  // the thick muscles on both sides of the spine, and the two that run down in front of them
  for (const side of [-1, 1]) {
    organ(c, [[side * 20, 262], [side * 96, 236], [side * 190, 236], [side * 262, 268], [side * 226, 312], [side * 120, 336], [side * 34, 324]], 4, { size: 70, light: 0.4 });
    organ(c, [[side * 88, 128], [side * 128, 138], [side * 142, 190], [side * 120, 232], [side * 84, 216], [side * 80, 168]], 4, { size: 50, light: 0.45 });
  }
}

function belly(c) {
  organ(c, LIVER, 4, { size: 190, deep: 0.6, light: 0.62, extra: [pool(-250, -60, 230, SCAN[5], 0.4)] });
  form(c, (q) => blob(q, LIVER), null, (q) => {
    for (const [way, radii] of LIVER_VEINS) form(q, limb(way, radii, 30), SCAN[5], sh(-120, 20, -330, -90, SCAN[6], 0.5));
  });
  organ(c, [[-196, 70], [-160, 76], [-142, 108], [-160, 142], [-194, 138], [-212, 106]], 3, { size: 40, light: 0.4 }); // gall bladder
  organ(c, SPLEEN, 5, { from: [-0.6, -1], size: 90, deep: 0.8 });
  organ(c, STOMACH, 4, { size: 90 });
  form(c, (q) => blob(q, STOMACH.map(([x, y]) => [250 + (x - 250) * 0.86, -170 + (y + 170) * 0.8])), SCAN[3], (q) => { // air above, a level line, food below
    q.beginPath();
    q.rect(100, -300, 300, 112);
    q.fillStyle = SCAN[0];
    q.fill();
  }, sh(330, -80, 230, -150, SCAN[2], 0.7));
  for (const [x, y, rx, ry, turn] of LOOPS) {
    form(c, (q) => q.ellipse(x, y, rx, ry, turn, 0, 7), SCAN[4], sh(x + rx, y + ry, x - rx * 0.3, y - ry * 0.3, SCAN[3], 0.8));
    form(c, (q) => q.ellipse(x, y, rx * 0.6, ry * 0.54, turn, 0, 7), SCAN[2], orb(x + 3, y + 2, rx * 0.5, SCAN[3], 0.8));
  }
  for (const [side, x, y, size] of [[1, 214, 156, 1], [-1, -222, 176, 0.86]]) {
    const at = KIDNEY.map(([px, py]) => [x + side * px * size, y + py * size]);
    organ(c, at, 5, { size: 70, light: 0.8, extra: [orb(x - side * 6 * size, y - 4, 52 * size, SCAN[3], 0.95)] });
  }
}

/** The big vessels in front of the spine, and the leaf that lies across them */
function middle(c, spot) {
  form(c, limb([[-30, 0], [50, -14], [140, -22], [226, 4], [300, 78]], [9, 8, 7, 6.5, 4], 40), SCAN[5], sh(300, 60, 90, -20, SCAN[4], 0.7));
  form(c, (q) => q.ellipse(-66, 58, 38, 26, -0.12, 0, 7), SCAN[4], sh(-96, 40, -50, 70, SCAN[5], 0.8));
  form(c, circlePts(38, 54, 32, 60), SCAN[5], orb(30, 46, 30, SCAN[6], 0.9));
  form(c, limb([[96, 72], [120, 92], [134, 120]], [3, 6, 2.5], 20), SCAN[4]);
  form(c, limb([[118, 92], [146, 96]], [5, 2], 12), SCAN[4]);
  form(c, circlePts(24, -4, 10, 40), SCAN[5]);

  const { edge, clefts } = leaf();
  form(c, edge.map(([x, y]) => [x + 3, y + 6]), SCAN[1]);
  form(c, edge, SCAN[4], sh(-120, 100, 30, 14, SCAN[3], 0.6), sh(70, -118, 104, -40, SCAN[5], 0.55),
    ...clefts.map(([x, y, r]) => orb(x, y, r, SCAN[3], 0.3, 1.3)),
    // the spot: its colour is only a shade below the leaf, and its edge is grain
    spot && orb(...SPOT_AT, SPOT_R * 1.7, '#727b90', 0.85, 1.05),
    spot && ((q) => form(q, (p) => trace(p, spotPts(0, 0, 1000, 0.74, 40)), '#788196', orb(SPOT_AT[0] - 3, SPOT_AT[1] - 4, SPOT_R * 0.8, '#828b9f', 0.7))));
}

/** The leaf-shaped organ: long, thin, pointed, its edge softly lobed. edge = outline, clefts = where two lobes meet, a little darker */
const leaf = () => memo('scan leaf', () => {
  const COUNT = 132;
  const way = spline(PANCREAS, COUNT);
  const radius = (u) => 29 * Math.min(1, (u / 0.24) ** 0.75, ((1 - u) / 0.2) ** 0.62) * mix(0.82, 1.02, s2(lin(0.1, 0.75, u)));
  const side = (sign, lobes, shift) => way.map(([x, y], i) => {
    const u = i / COUNT;
    const [before, after] = [way[Math.max(0, i - 1)], way[Math.min(COUNT, i + 1)]];
    const length = Math.hypot(after[0] - before[0], after[1] - before[1]);
    const r = radius(u) * (0.9 + 0.14 * Math.abs(Math.sin(Math.PI * (lobes * u + shift))));
    return [x + (sign * r * (after[1] - before[1])) / length, y - (sign * r * (after[0] - before[0])) / length];
  });
  const clefts = [1.6, 2.7, 3.8, 5.1].flatMap((k, i) => {
    const [x, y] = way[Math.round((k / 6.5) * COUNT)];
    return [[x - 4, y + (i % 2 ? -15 : 13), 15 + 3 * (i % 3)]];
  });
  return { edge: [...side(1, 7, 0.1), ...side(-1, 6, 0.4).reverse()], clefts };
});

/** Small things without a name between the organs: they give the eye something to get lost in */
function crumbs(c) {
  const random = prng(42);
  form(c, (q) => blob(q, wall(80)), null, (q) => {
    for (let i = 0; i < 46; i++) {
      const [x, y] = [mix(-60, 380, random()), mix(-150, 210, random())];
      if (Math.hypot(x - SPOT_AT[0], y - SPOT_AT[1]) < 80) continue;
      form(q, circlePts(x, y, mix(2.2, 6.5, random() ** 2), 16), SCAN[random() < 0.3 ? 4 : 3]);
    }
  });
}

/** The whole slice in thousandths of its width */
function slice(c, spot) {
  form(c, (q) => blob(q, BODY), SCAN[5]);
  form(c, (q) => blob(q, wall(7)), SCAN[3], orbIn(0, 0, 540, SCAN[2], 0.75), sh(-440, -330, -210, -130, SCAN[4], 0.6));
  wreathOfMuscle(c);
  crumbs(c);
  belly(c);
  spine(c);
  middle(c, spot);
  ribs(c);
  // the lamp behind the film: brighter in the middle
  form(c, (q) => blob(q, BODY), null, pool(-20, -30, 560, '#ffffff', 0.16, 1.2));
}

/** Your belly is not quite the same as hers: the same organs, moved by a hair's breadth */
const yourSlice = (c) => {
  c.transform(1.012, 0.014, -0.02, 0.985, 0, 3);
  slice(c, false);
};

const SIZES = [260, 520, 1040, 2080, 2700];
const LIVE_FROM = 2600;
function picture(ctx, x, y, w, yours) {
  const px = w * unit();
  const draw = yours ? yourSlice : (c) => slice(c, true);
  if (px > LIVE_FROM) {
    scaled(ctx, x, y, w / 1000, draw);
    return;
  }
  const size = SIZES.find((candidate) => candidate >= px) ?? SIZES.at(-1);
  const box = [size * 1.04, size * RATIO * 1.04];
  const sprite = art(`scan ${yours} ${size}`, ...box, (c) => scaled(c, box[0] / 2, box[1] / 2, size / 1000, draw));
  ctx.save();
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(sprite, x - w * 0.52, y - w * RATIO * 0.52, w * 1.04, w * RATIO * 1.04);
  ctx.restore();
}

// ── light on the edge and round the spot ──
const strokeThrough = (ctx, points, width, colour) => {
  ctx.lineWidth = width;
  ctx.strokeStyle = colour;
  ctx.beginPath();
  trace(ctx, points, false);
  ctx.stroke();
};

/** A shimmer that runs once round the edge, u = 0 to 1. It starts and ends as nothing. */
function shimmer(ctx, x, y, w, u, from) {
  if (u <= 0 || u >= 1) return;
  const COUNT = 220;
  const points = ovalPts(x, y, w, COUNT);
  const first = Math.round(from * COUNT);
  const ring = [...points.slice(first), ...points.slice(0, first)];
  const head = mix(-0.02, 1.16, s2(u)) * COUNT;
  const tail = COUNT * 0.34;
  ctx.save();
  ctx.lineCap = 'round';
  ctx.globalCompositeOperation = 'screen';
  const base = ctx.globalAlpha * s2(lin(0, 0.1, u)) * (1 - s2(lin(0.72, 1, u)));
  for (let i = Math.max(0, Math.floor(head - tail)); i < Math.min(COUNT, head); i++) {
    const near = clamp(1 - (head - i) / tail);
    const piece = [ring[i], ring[(i + 1) % COUNT]];
    for (const [width, colour, alpha] of [[0.05, GOLD.deep, 0.22], [0.022, GOLD.base, 0.4], [0.0085, GOLD.light, 0.9]]) {
      ctx.globalAlpha = base * alpha * near ** 1.6;
      strokeThrough(ctx, piece, Math.max(1.5 / unit(), w * width * mix(0.4, 1, near)), colour);
    }
  }
  ctx.restore();
  const front = ring[clamp(Math.round(head), 0, COUNT - 1)];
  halo(ctx, ...front, w * 0.13, GOLD.base, 0.75 * s2(lin(0, 0.1, u)) * (1 - s2(lin(0.72, 0.95, u))));
}

/** The fine line round the spot, only from row 4.27 on */
function goldRing(ctx, x, y, w, u) {
  if (u <= 0) return;
  const ring = spotPts(x, y, w, 1.75, 96);
  const drawn = [...ring, ring[0]].slice(0, Math.max(2, Math.round(1 + 96 * clamp(u))));
  halo(ctx, ...spotAt(x, y, w), w * 0.075, GOLD.base, 0.5 * u);
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.globalAlpha *= 0.35;
  strokeThrough(ctx, drawn, w * 0.0085, GOLD.base);
  ctx.restore();
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  strokeThrough(ctx, drawn, w * 0.0032, GOLD.light);
  ctx.restore();
}

/**
 * x, y    middle of the oval · w = its width in px
 * lit     0..1 how bright the lamp behind it burns, 0 = dark film
 * glow    0..1 its light on the wall round it
 * yours   your healthy scan, without the spot
 * gold    0..1 the fine line round the spot, only from row 4.27 on
 * rim     0..1 progress of the shimmer that runs once round the edge, rimFrom 0..1 = where it starts, clockwise from the top
 * label  0..1 the word ILLUSTRATION at the lower right, labelSize in px, labelColor, labelAt = [right end, baseline] if it has to stand somewhere else (above y = 885!)
 */
export function scan(ctx, x, y, w, { lit = 1, glow = 0, yours = false, gold = 0, rim = 0, rimFrom = 0, label = 0, labelSize = Math.max(26, w * 0.02), labelColor = '#8f9ab4', labelAt = [x + w / 2, y + (w * RATIO) / 2 + labelSize] } = {}) {
  if (glow > 0) halo(ctx, x, y, w * 0.95, FILM_LIGHT, 0.4 * glow * lit, { flat: 0.82, grain: w * unit() > 700 ? 0 : 0.3 });
  picture(ctx, x, y, w, yours);
  if (lit < 1) {
    ctx.save();
    ctx.globalAlpha *= (1 - lit) * 0.88;
    form(ctx, (c) => trace(c, ovalPts(x, y, w * 1.004, 120)), '#070b1e');
    ctx.restore();
  }
  goldRing(ctx, x, y, w, gold);
  shimmer(ctx, x, y, w, rim, rimFrom);
  if (label > 0) type(ctx, 'ILLUSTRATION', ...labelAt, { size: labelSize, font: 'sans', weight: 600, sp: labelSize * 0.16, align: 'right', color: labelColor, a: label });
}

/**
 * The sheet of film. Everything scan() knows, and
 * back     we see it from behind: dull film, the oval only a paler patch
 * through  0..1 with back: how much light comes through from the other side, and colour = which light
 * paper    colour of the film
 */
export function sheet(ctx, x, y, w, { back = false, through = 0.4, colour = FILM_LIGHT, paper = back ? '#2a3350' : '#0c1122', lit = 1, ...more } = {}) {
  const [wide, high] = [w * SHEET[0], w * SHEET[1]];
  const [left, top] = [x - wide / 2, y - high / 2];
  const notch = w * 0.03;
  const r = w * 0.022;
  const outline = (c) => { // film has a notch, so that you find its front in the dark
    const corner = back ? -1 : 1;
    const X = (value) => x + corner * (value - x);
    c.moveTo(X(left + r), top);
    c.lineTo(X(left + wide - notch * 2.6), top);
    c.lineTo(X(left + wide - notch * 2), top + notch * 0.62);
    c.lineTo(X(left + wide - notch * 1.4), top);
    c.lineTo(X(left + wide - r), top);
    c.quadraticCurveTo(X(left + wide), top, X(left + wide), top + r);
    c.lineTo(X(left + wide), top + high - r);
    c.quadraticCurveTo(X(left + wide), top + high, X(left + wide - r), top + high);
    c.lineTo(X(left + r), top + high);
    c.quadraticCurveTo(X(left), top + high, X(left), top + high - r);
    c.lineTo(X(left), top + r);
    c.quadraticCurveTo(X(left), top, X(left + r), top);
    c.closePath();
  };
  if (back) {
    form(ctx, outline, paper, sh(left, top, left + wide * 0.8, top + high, '#4b5677', 0.7), sh(left + wide, top + high, left + wide * 0.4, top + high * 0.4, '#141a33', 0.85),
      (c) => {
        form(c, (q) => trace(q, ovalPts(x, y, w, 120)), '#3b4565', sh(x - w * 0.45, y - w * 0.3, x + w * 0.1, y + w * 0.1, '#56618a', 0.6));
        halo(c, x, y, w * 0.72, colour, through, { flat: 0.8, grain: 0.16 });
      });
  } else {
    form(ctx, outline, paper, sh(left, top, left + wide * 0.5, top + high * 0.6, '#1d2540', 0.8));
    scan(ctx, x, y, w, { lit, ...more });
  }
  ctx.save(); // the cut edge catches the light
  ctx.globalAlpha *= 0.55;
  ctx.lineWidth = Math.max(1.2 / unit(), w * 0.0035);
  ctx.strokeStyle = back ? '#8793b8' : '#5a6788';
  ctx.beginPath();
  outline(ctx);
  ctx.stroke();
  ctx.restore();
}
