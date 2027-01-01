// Part 1a, 1.01 to 1.34: the tag on his chest, the stage, the other bath, the van, the laundromat and the people of paper.
import {
  art, at, bk, blob, c3i, c3o, clamp, dress, even, flatLook, form, freeze, H, halo, handShape, kf, layer, limb, lin, memo, mix, mixHex, orb, orbIn, osc, P, personF, personS, personT, plate, prng, q4, rgba, s2, scaled, sh, soft, spline, spring, stage, trace, type, unit, W, withUnit, words, xo,
} from '../../../../bausatz/index.mjs';
import { hand, handAt, handPath, mixPose, POSE as ROBOT } from './hands.mjs';
import { phone } from './hands_props.mjs';
import * as home from './home.mjs';
import { ARM, giant, giantAt, pilot, pilotAt, thread, threadAt } from './robot.mjs';
import { brush, brushHead, goggles, sock, socks, bucket } from './things.mjs';
import { WHO } from './look.mjs';
import { page } from './home_stage.mjs';

const { house } = home;

/** A picture that is painted once: name, size, density are in the key */
export const still = (name, draw, w = W, h = H, density = 1) => art(`s1a ${name} ${w}x${h}@${density}`, w, h, (c) => withUnit(density, () => draw(c)), density);
export const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
export const inside = (ctx, path, draw) => {
  ctx.save();
  ctx.beginPath();
  if (typeof path === 'function') path(ctx); else trace(ctx, path);
  ctx.clip();
  draw(ctx);
  ctx.restore();
};
export const step16 = (u) => Math.round(clamp(u) * 16) / 16;

// ── things that other parts use as well ──
/**
 * The name tag: white, HELLO, MY NAME IS, under it the name. (x, y) = its middle, w = its width, it is TAG_RATIO * w high.
 * name = '' leaves the white field empty · curl 0..1 = all four corners roll up · tilt = radians · flat −1..1 = how much of its width is left when it tumbles, below 0 we see its back
 * lift = px it hangs away from what it sticks on, its shadow shows it · l, r = light from the left and right
 * hello = the small line in the band, '' = only the band: for a tag so small that nobody could read it
 */
export const TAG_RATIO = 9 / 16;
export function nameTag(ctx, x, y, w, { name = 'TURING', hello = 'HELLO, MY NAME IS', curl = 0, tilt = 0, flat = 1, lift = 0, l = 1, r = 0.3 } = {}) {
  const [hw, hh] = [50, 50 * TAG_RATIO];
  const turn = 3.4 + 2.9 * curl; // how far the fold is from the corner: the words stay free
  const corner = (sx, sy, share) => {
    const c = turn * share * curl;
    return { a: [sx * (hw - 1.35 * c), sy * hh], b: [sx * hw, sy * (hh - c)], c, sx, sy };
  };
  const corners = [corner(-1, -1, 1), corner(1, -1, 0.8), corner(1, 1, 1.05), corner(-1, 1, 0.75)];
  const [tl, tr, br, bl] = corners;
  const paper = curl > 0.01 ? [tl.a, tr.a, tr.b, br.b, br.a, bl.a, bl.b, tl.b] : (c) => c.roundRect(-hw, -hh, 2 * hw, 2 * hh, 2.6);
  const placed = (dx, dy, draw) => scaled(ctx, x + dx, y + dy, w / 100, (c) => { c.scale(1, Math.max(0.04, Math.abs(flat))); draw(c); }, tilt);
  placed(0.012 * w + 0.5 * lift, 0.02 * w + lift, (c) => form(c, paper, rgba('#0a1040', 0.5)));
  placed(0, 0, (c) => {
    if (flat < 0) return void form(c, paper, '#cfd3ea', sh(-hw, -hh, 10, hh, '#ffffff', 0.7), sh(hw, hh, 0, 0, '#8089c4', 0.7));
    form(c, paper, P.cream, sh(-hw, -hh, 0, 10, '#ffffff', 0.5 * l), sh(hw, hh, 5, 0, '#c4c9e6', 0.75), (q) => {
      form(q, rect(-hw, -hh, hw, -hh + 17.5), '#2450b8', sh(-hw, 0, 6, 0, '#4f7be0', 0.8 * l), sh(hw, 0, 10, 0, '#16308a', 0.8));
      if (hello) type(q, hello, 0, -hh + 11.6, { size: 7.4, font: 'sans', weight: 700, sp: 0.45, align: 'center', color: P.cream });
      const size = Math.min(29, 84 / Math.max(1, 0.64 * name.length));
      if (name) type(q, name, 0, 10.4 + 0.33 * size, { size, align: 'center', color: P.g5 });
    });
    for (const { a, b, c: deep, sx, sy } of corners) { // the corner that has rolled over
      if (deep < 0.3) continue;
      const tip = [a[0] - sx * 0.15 * deep, b[1] - sy * 0.12 * deep];
      const mid = [(a[0] + b[0]) / 2 - sx * 0.6 * deep, (a[1] + b[1]) / 2 - sy * 0.75 * deep];
      form(c, (q) => { q.moveTo(...a); q.quadraticCurveTo(...tip, ...mid); q.quadraticCurveTo(...tip, ...b); q.closePath(); }, '#aab2dc', sh(...mid, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, '#ffffff', 0.9));
    }
  });
}

// ── 1.01 to 1.03: the thumbnail ──
// Whoever clicked has this picture in mind, so everything stands where it stands there (1280 × 720, times 1.5).
const LEDGE = 932; // the edge in front of him, you stand on it
/** The middle of his little door, there sticks the tag. w = width of the tag in this picture */
export const CHEST = { x: 960, y: 522, w: 420 / 1.36 };
/** So close are we as long as he wears the tag. It then lies at [750, 522, 420] on the screen, where the clip ends */
export const CLOSE = { x: 0, y: -91.53, z: 1.36 };
/** You, on the edge in front of him: [x, y, h] for reader() and brochureAt() */
export const YOU = [960, 951, 171];
const DENSE = 1.36;
const flipped = (points) => points.map(([x, y, hard]) => [W - x, y, hard]);
const both = (left) => [...flipped(left), ...left.slice(1, left.at(-1)[0] === W / 2 ? -1 : undefined).reverse()]; // clockwise from the middle of its upper edge
const outline = (name, points, count = 220) => memo(`s1a line ${name}`, () => even(points, count));
const TORSO = () => outline('torso', both([[960, 362], [870, 367], [770, 384], [685, 409], [612, 440], [561, 475], [530, 540], [507, 606], [484, 708], [468, 804], [457, 932], [450, 1100, 1]]), 260);
const UPPER = () => outline('upper arm', [[561, 475, 1], [512, 451], [468, 447], [402, 473], [342, 521], [300, 581], [285, 636], [289, 672], [303, 690, 1], [330, 669], [356, 661], [392, 667], [434, 693], [474, 728, 1], [465, 650], [469, 588], [487, 534], [522, 494]]);
const LOWER = () => outline('lower arm', [[300, 693, 1], [330, 682], [360, 683], [396, 700], [426, 727], [443, 750], [449, 774], [432, 834], [404, 932], [372, 1100, 1], [0, 1100, 1], [105, 932], [156, 852], [210, 774], [262, 722]]);
const HELMET = () => outline('helmet', both([[960, 123], [922, 127], [892, 137], [862, 152], [836, 174], [815, 199], [804, 221], [801, 240], [801, 278], [802, 322], [806, 338], [816, 355], [828, 366], [846, 374], [885, 378], [960, 380]]));
const VISOR = () => outline('visor', both([[960, 198], [915, 199], [878, 202], [855, 210], [836, 221], [825, 236], [821, 251], [821, 278], [823, 304], [829, 322], [842, 336], [859, 342], [885, 345], [960, 344]]));
const CLAY = [[0, '#0a1650'], [0.2, '#12287c'], [0.4, '#2447ac'], [0.55, '#3a64c8'], [0.7, '#5a83d8'], [0.82, '#8aa5e2'], [0.92, '#c3cae3'], [1, '#ffe9cc']];

/** A point and a closed outline: px to the edge (negative = outside) and the direction in which the nearest stretch of it faces */
const edgeOf = (line) => (x, y) => {
  let best = 1e12; let bx = 0; let by = 0; let odd = false;
  for (let i = 0, j = line.length - 1; i < line.length; j = i++) {
    const a = line[j]; const b = line[i];
    if (a[1] > y !== b[1] > y && x < ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]) + a[0]) odd = !odd;
    const dx = b[0] - a[0]; const dy = b[1] - a[1];
    const u = clamp(((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy || 1));
    const qx = a[0] + u * dx - x; const qy = a[1] + u * dy - y;
    if (qx * qx + qy * qy < best) { best = qx * qx + qy * qy; bx = qx; by = qy; }
  }
  const d = (Math.sqrt(best) || 1e-6) * (odd ? 1 : -1);
  return [d, bx / d, by / d];
};
/** A big round body under one light: value(x, y, d, ux, uy) → 0..1, d = px to its edge, (ux, uy) = where that edge faces. rim = [colour, width, light(ux, uy, x, y) → 0..1] is the thin lit line */
function clay(c, line, value, { stops = CLAY, seed = 3, rim = null } = {}) {
  const [xs, ys] = [line.map(([x]) => x), line.map(([, y]) => y)];
  const [x0, y0, x1, y1] = [Math.min(...xs) - 2, Math.min(...ys) - 2, Math.max(...xs) + 2, Math.max(...ys) + 2];
  const near = edgeOf(line);
  const picture = plate((x1 - x0) * DENSE, (y1 - y0) * DENSE, (px, py) => { const [x, y] = [x0 + px / DENSE, y0 + py / DENSE]; return value(x, y, ...near(x, y)); }, stops, { grain: 0.2, seed, step: 8 });
  inside(c, line, (q) => {
    q.drawImage(picture, x0, y0, x1 - x0, y1 - y0);
    if (!rim) return;
    const [colour, width, light] = rim;
    q.lineWidth = 2 * width;
    line.forEach((b, i) => { // the outline runs clockwise, so it faces to its left hand
      const a = line.at(i - 1);
      const long = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      const lit = light((b[1] - a[1]) / long, (a[0] - b[0]) / long, b[0], b[1]);
      if (lit <= 0.02) return;
      q.strokeStyle = rgba(colour, lit);
      q.beginPath(); q.moveTo(...a); q.lineTo(...b); q.stroke();
    });
  });
}
const facing = (ux, uy, lx, ly) => clamp(ux * lx + uy * ly);
const big = (name, draw) => still(name, draw, W, 1100, DENSE);

const deepSky = () => still('deep sky', (c) => {
  c.drawImage(memo('s1a deep sky', () => plate(W, H, (x, y) => clamp(0.03 + 0.6 * (y / H) ** 1.7 + 0.24 * Math.exp(-(((x - 960) / 760) ** 2) - ((y - 930) / 330) ** 2)), [[0, '#060a2c'], [0.5, '#0f2270'], [1, '#2a52b8']], { grain: 0.1, seed: 4 })), 0, 0);
  const random = prng(1126);
  for (let i = 0; i < 190; i++) {
    const [x, y, size] = [random() * W, random() ** 1.15 * 900, 0.9 + 1.7 * random() ** 3];
    if (size > 2.1) halo(c, x, y, 4 * size, '#9db8ff', 0.35, { grain: 0 });
    form(c, (q) => q.arc(x, y, size, 0, 7), rgba(random() < 0.3 ? '#b9c9ff' : '#fdf6e6', 0.45 + 0.55 * random()));
  }
});

// The letters of the thumbnail, 100 high: [width, path]
const straight = (...lines) => (q) => { for (const line of lines) trace(q, line); };
const HEAVY = {
  H: [49.1, straight([[0, 0], [20, 0], [20, 35.9], [29.1, 35.9], [29.1, 0], [49.1, 0], [49.1, 100], [29.1, 100], [29.1, 54.8], [20, 54.8], [20, 100], [0, 100]])],
  U: [48.6, (q) => { q.moveTo(0, 0); q.lineTo(19.5, 0); q.lineTo(19.5, 77); q.quadraticCurveTo(19.5, 82.3, 24.3, 82.3); q.quadraticCurveTo(29.1, 82.3, 29.1, 77); q.lineTo(29.1, 0); q.lineTo(48.6, 0); q.lineTo(48.6, 75); q.bezierCurveTo(48.6, 92, 39, 100.8, 24.3, 100.8); q.bezierCurveTo(9.6, 100.8, 0, 92, 0, 75); q.closePath(); }],
  M: [77.7, straight([[0, 0], [30.7, 0], [38.7, 60.2], [47, 0], [77.7, 0], [77.7, 100], [59.5, 100], [59.5, 28.4], [48.2, 100], [30, 100], [18.2, 28.4], [18.2, 100], [0, 100]])],
  A: [52.7, straight([[9.3, 0], [43.2, 0], [52.7, 100], [33.9, 100], [32.3, 83.9], [20.5, 83.9], [19.1, 100], [0, 100]], [[26.2, 16.6], [21.8, 68], [30.9, 68]])],
  N: [48.9, straight([[0, 0], [20.7, 0], [29.5, 47.3], [29.5, 0], [48.9, 0], [48.9, 100], [29.1, 100], [19.5, 50.2], [19.5, 100], [0, 100]])],
  I: [19.4, straight([[0, 0], [19.4, 0], [19.4, 100], [0, 100]])],
  S: [49, (q) => {
    q.moveTo(48.5, 28.6); q.bezierCurveTo(48.5, 11, 41, -1, 23.3, -1); q.bezierCurveTo(8, -1, 0, 9, 0, 25); q.bezierCurveTo(0, 33, 3, 39, 9.2, 45.2); q.lineTo(23, 58.6); q.bezierCurveTo(28, 63.5, 29.5, 67, 29.5, 75.2);
    q.bezierCurveTo(29.5, 80, 27.5, 82.5, 24.7, 82.5); q.bezierCurveTo(21.5, 82.5, 19.7, 80, 19.7, 74.3); q.lineTo(19.7, 62.7); q.lineTo(0, 62.7); q.lineTo(0, 74.3); q.bezierCurveTo(0, 93, 9.5, 101, 25.3, 101); q.bezierCurveTo(41, 101, 49, 91.5, 49, 71);
    q.bezierCurveTo(49, 60.5, 45, 53, 38.4, 45.2); q.lineTo(25, 32.4); q.bezierCurveTo(20.8, 28, 19.2, 25, 19.2, 22); q.bezierCurveTo(19.2, 19, 20.8, 17.5, 23.5, 17.5); q.bezierCurveTo(26.7, 17.5, 28.1, 19.3, 28.1, 22); q.lineTo(28.1, 28.6); q.closePath();
  }],
  D: [49.3, (q) => { q.moveTo(0, 0); q.lineTo(28, 0); q.bezierCurveTo(41.5, 0, 49.3, 8, 49.3, 24); q.lineTo(49.3, 74); q.bezierCurveTo(49.3, 92, 41.5, 100, 28, 100); q.lineTo(0, 100); q.closePath(); q.moveTo(20.2, 17.5); q.lineTo(20.2, 82.2); q.lineTo(24, 82.2); q.bezierCurveTo(27.3, 82.2, 29.1, 81, 29.1, 77.5); q.lineTo(29.1, 25.5); q.bezierCurveTo(29.1, 20, 28, 17.5, 23.5, 17.5); q.closePath(); }],
  E: [41.4, straight([[0, 0], [40.1, 0], [40.1, 19.3], [20.4, 19.3], [20.4, 38.8], [39.2, 38.8], [39.2, 57.6], [20.4, 57.6], [20.4, 80.5], [41.4, 80.5], [41.4, 100], [0, 100]])],
};
const LETTER_GAP = 7;
const WORDS = { HUMAN: { x: 100, wide: 648, colour: '#fdf0d5', edge: 0 }, INSIDE: { x: 1169, wide: 560, colour: '#f1b732', edge: 1 } };
const [WORD_TOP, AIR] = [128, 60];
const wordShape = (text) => (q) => {
  const { wide } = WORDS[text];
  const units = [...text].reduce((sum, one) => sum + HEAVY[one][0] + LETTER_GAP, -LETTER_GAP);
  const k = wide / units;
  let x = 0;
  for (const one of text) { q.save(); q.translate(x * k, 0); q.scale(k, 2.16); HEAVY[one][1](q); q.restore(); x += HEAVY[one][0] + LETTER_GAP; }
};
/** HUMAN or INSIDE, heavy as on the thumbnail. out 0..1 = it has come out from behind his head to the side */
function heavyWord(ctx, text, out) {
  if (out <= 0) return;
  const { x, wide, colour, edge } = WORDS[text];
  const paint = (q, tone) => { q.save(); q.translate(AIR, AIR); form(q, wordShape(text), tone); q.restore(); };
  const size = [wide + 2 * AIR, 216 + 2 * AIR];
  const at_ = x + (edge ? -1 : 1) * (1 - out) * 880;
  inside(ctx, edge ? rect(960, 0, W + 200, H) : rect(-200, 0, 960, H), (c) => {
    c.save(); c.globalAlpha *= 0.62; c.drawImage(soft(`s1a glow ${text}`, ...size, (q) => paint(q, '#c98a35'), 17, 3), at_ - AIR, WORD_TOP - AIR, ...size); c.restore();
    c.drawImage(still(`heavy ${text}`, (q) => paint(q, colour), ...size), at_ - AIR, WORD_TOP - AIR);
  });
}

/** One arm lies on the edge like the sleeve of a heavy coat. Painted on the left, the right one is its mirror image */
const heavyArm = () => big('heavy arm', (c) => {
  form(c, [[303, 692], [350, 640], [440, 600], [480, 520], [545, 463], [640, 470], [640, 1100], [372, 1100], [440, 800], [449, 760], [400, 700], [350, 690]], '#0b1546');
  const lit = (ux, uy) => facing(ux, uy, -0.7, -0.71);
  const rim = ['#ffe9cc', 2.4, (ux, uy, x, y) => 0.95 * lit(ux, uy) ** 1.4 * (1 - 0.5 * lin(720, 940, y))];
  clay(c, LOWER(), (x, y, d, ux, uy) => 0.42 - 0.27 * clamp(((x - 190) * 0.7 + (y - 700) * 0.45) / 250) + lit(ux, uy) ** 0.8 * (0.27 * Math.exp(-Math.abs(d) / 74) + 0.24 * Math.exp(-Math.abs(d) / 18)) * (1 - 0.5 * lin(760, 940, y)), { seed: 5, rim });
  clay(c, UPPER(), (x, y, d, ux, uy) => 0.47 - 0.32 * clamp(((x - 330) * 0.62 + (y - 480) * 0.72) / 235) + lit(ux, uy) ** 0.8 * (0.27 * Math.exp(-Math.abs(d) / 70) + 0.25 * Math.exp(-Math.abs(d) / 18)), { seed: 6, rim });
});
const heavyTorso = () => big('heavy torso', (c) => {
  const lit = (ux, uy, x) => facing(ux, uy, x < 960 ? -0.62 : 0.62, -0.78);
  clay(c, TORSO(), (x, y, d, ux, uy) => 0.25 + 0.27 * clamp(1 - (y - 400) / 400) ** 1.2 - 0.09 * clamp((y - 720) / 260) + lit(ux, uy, x) ** 0.8 * (0.27 * Math.exp(-Math.abs(d) / 100) + 0.25 * Math.exp(-Math.abs(d) / 22)) + 0.1 * clamp(Math.abs(ux)) * Math.exp(-Math.abs(d) / 40) * lin(560, 760, y), {
    seed: 7, rim: ['#ffe9cc', 2.6, (ux, uy, x, y) => 0.95 * lit(ux, uy, x) ** 1.3 * (1 - lin(620, 900, y))],
  });
});
/** The gold on his chest once the door is open: a glow around it and the wedge down to the edge */
const WEDGE = [[877, 620], [1043, 620], [1338, LEDGE + 4], [582, LEDGE + 4]];
const chestGlow = () => big('chest glow', (c) => inside(c, TORSO(), (q) => {
  q.drawImage(plate(900, 560, (x, y) => { const [dx, dy] = [Math.max(0, Math.abs(x - 450) - 120), Math.max(0, Math.abs(y - 160) - 100)]; return 0.86 * Math.exp(-Math.hypot(dx, dy) / 105); }, [[0, '#8c8fb4', 0], [0.25, '#a49fb0', 0.22], [0.6, '#d6c396', 0.5], [1, '#ffe7a6', 0.78]], { grain: 0.24, seed: 8 }), 510, 362);
}));
/**
 * Light on a surface, as a cut-out with its own grain: [x, y, w, h] = its place, value(x, y) → 0..1 from its upper left corner, on the surface `line`.
 * Close by, on the way into the brochure, it is painted again with finer grain
 */
function lightOn(c, name, line, [x, y, w, h], value, stops, more) {
  const k = unit() > 1.7 ? 3.4 : DENSE;
  c.drawImage(still(`${name} ${k}`, (q) => {
    q.translate(-x, -y);
    inside(q, line, () => q.drawImage(plate(w * k, h * k, (px, py) => value(px / k, py / k), stops, { step: 8, ...more }), x, y, w, h));
  }, w, h, k), x, y, w, h);
}
const wedge = (c) => lightOn(c, 'wedge', WEDGE, [570, 620, 780, 330], (x, y) => {
  const v = clamp(y / 312);
  const ax = Math.abs(x - 390) / mix(83, 378, v);
  return clamp((1 - v) ** 1.1 * 0.93 + 0.1 + 0.1 * Math.exp(-(((v - 1) / 0.12) ** 2) - ax * ax * 9)) * (1 - 0.26 * ax * ax);
}, [[0, '#6f7fc0', 0.4], [0.14, '#8790c0', 0.52], [0.4, '#c9b483', 0.8], [0.68, '#f7d984', 0.97], [1, '#fff4c4', 1]], { grain: 0.26, seed: 9 });

const heavyHead = () => big('heavy head', (c) => {
  for (const side of [-1, 1]) form(c, (q) => q.ellipse(960 + side * 155, 280, 33, 50, 0, 0, 7), '#3560c4', sh(960 + side * 190, 0, 960 + side * 170, 0, '#8aa5e2', 0.9), sh(960 + side * 158, 0, 960 + side * 178, 0, '#12287c', 0.9));
  clay(c, HELMET(), (x, y, d, ux, uy) => 0.5 - 0.16 * Math.exp(-(((x - 975) / 90) ** 2) - ((y - 165) / 45) ** 2) + facing(ux, uy, -0.94, 0.05) * (0.3 * Math.exp(-Math.abs(d) / 32) + 0.16 * Math.exp(-Math.abs(d) / 9)) + facing(ux, uy, 0.94, 0.1) * (0.24 * Math.exp(-Math.abs(d) / 30) + 0.06 * Math.exp(-Math.abs(d) / 9)) + 0.24 * clamp((y - 335) / 30) * mix(1, 0.55, clamp((x - 830) / 260)) + 0.12 * facing(ux, uy, 0, -1) * Math.exp(-Math.abs(d) / 24), {
    seed: 11, rim: ['#ffeccf', 2.2, (ux, uy, x) => 0.9 * Math.max(facing(ux, uy, -0.8, -0.6), 0.55 * facing(ux, uy, 0.8, -0.6)) * (x < 1000 ? 1 : 0.8)],
  });
  clay(c, VISOR(), (x, y, d) => 0.02 + 0.24 * clamp((y - 215) / 130) + 0.1 * Math.exp(-(((x - 850) / 60) ** 2) - ((y - 290) / 60) ** 2), { stops: [[0, '#071043'], [0.3, '#142f86'], [1, '#3a64c8']], seed: 12 });
});

const GATE = { half: 83.5, top: 429, sill: 620, eye: 572, wide: 1.93 }; // his door has two leaves, we look at it from the height of `eye`
/** Somebody with headphones in the little door, dark against the gold. raise 0..1 = his hand, wave −1..1 = it swings, tip = he leans over */
function doorman(q, t, { raise = 0, wave = 0, tip = 0 }) {
  const dark = '#241c3c';
  const tall = 152;
  const look = memo('s1a doorman', () => flatLook(dark));
  personF(q, 0, 0, tall, { t, look, hair: 'short', short: 1, arms: 'reach', raise: mix(0.36, 0.92 + 0.08 * wave, raise), lean: 9 * wave * raise + 14 * tip, l: 0, r: 0, shade: 0 });
  const [x, top] = [(9 * wave * raise + 14 * tip) * tall * 0.001, -0.905 * tall];
  q.strokeStyle = dark;
  q.lineWidth = 3;
  q.beginPath();
  q.arc(x, top, 0.1 * tall, Math.PI * 1.02, Math.PI * 1.98);
  q.stroke();
  for (const one of [-1, 1]) form(q, (e) => e.ellipse(x + one * 0.096 * tall, top + 2, 4.2, 7.2, 0, 0, 7), dark);
}
/** The door in his chest. seam 0..1 it shows in the shell · open 0..1 (a little over 1 swings on) · light 0..1 */
function gate(c, t, { seam, open, light, ...man }) {
  if (seam <= 0) return;
  const { half, top, sill, eye } = GATE;
  c.save();
  c.globalAlpha *= seam;
  if (open > 0.005) inside(c, rect(960 - half - 1, top - 9, 960 + half + 1, sill), (q) => {
    form(q, rect(850, 400, 1070, 640), '#f6d27a', sh(0, top - 9, 0, top + 1, '#a9793a', 0.95));
    form(q, [[960 - half, top], [960 + half, top], [1028, 457], [892, 457]], '#f7da7e', sh(0, 457, 0, 430, '#e2b255', 0.7));
    for (const one of [-1, 1]) form(q, [[960 + one * half, top], [960 + one * 68, 457], [960 + one * 68, sill], [960 + one * half, sill]], '#e2ac50', sh(960 + one * half, 0, 960 + one * 70, 0, '#b67c33', 0.6), sh(0, sill, 0, 520, '#ffd987', 0.8));
    form(q, rect(892, 457, 1028, sill), '#fff0b8', orb(960, 540, 120, '#fffdf0', 1));
    q.save(); q.translate(958, sill); doorman(q, t, man); q.restore();
  });
  const a = open * GATE.wide;
  for (const side of [-1, 1]) {
    const on = (u, y) => { const p = 391 / (391 - half * u * Math.sin(a)); return [960 + side * (half - half * u * Math.cos(a)) * p, eye + (y - eye) * p]; };
    const thick = 9 * s2(lin(0.9, 1.5, a));
    const leaf = [on(0, top), on(1, top), on(1, sill), on(0, sill)];
    if (thick > 0.2) form(c, [leaf[1], [leaf[1][0] + side * thick, leaf[1][1] - 1], [leaf[2][0] + side * thick, leaf[2][1] - 1], leaf[2]], '#0a1853', sh(leaf[1][0] + side * thick, 0, leaf[1][0], 0, '#2a4aa8', 0.5));
    const swung = clamp(open * 1.4);
    form(c, leaf, mixHex('#3f6acb', '#3a5cb2', step16(swung)), sh(...on(1, 520), ...on(0.25, 520), '#24419c', 0.75 * swung), light > 0 && sh(...on(0, 560), ...on(0.75, 520), '#b8b3bd', 0.6 * light * swung), sh(...on(0.5, sill + 4), ...on(0.5, 540), '#ffdf9a', 0.4 * light * swung));
    const [kx, ky] = on(0.82, 530);
    const r = 5.4 * (on(0.82, 530)[1] - on(0.82, 529)[1]);
    form(c, (q) => q.ellipse(kx, ky, r * Math.max(0.5, Math.abs(Math.cos(a)) + 0.45), r, 0, 0, 7), '#f1b732', orb(kx - 2, ky - 2, 5, '#fff0b8', 0.9));
  }
  if (open < 0.3) { // the joints: dark, and the light behind them
    const gone = 1 - open / 0.3;
    c.globalAlpha *= gone;
    c.lineJoin = 'round';
    for (const [width, colour] of [[5, '#0c1a5a'], [2.4, '#ffd98a']]) { c.strokeStyle = colour; c.lineWidth = width; c.beginPath(); c.rect(960 - half, top, 2 * half, sill - top); c.moveTo(960, top); c.lineTo(960, sill); c.stroke(); }
    halo(c, 960, 525, 210, P.g2, 0.3);
  }
  c.restore();
}

/** The ladder out of the door, down to your feet. down 0..1 = so much of it has unfolded */
function ladder(ctx, down) {
  if (down <= 0) return;
  const [top, foot, w0, w1, joints] = [623, 947, 34, 61, 3]; // it unfolds in three pieces
  const reach = down * joints;
  const y = (u) => mix(top, foot, u ** 1.16);
  const half = (u) => mix(w0, w1, u);
  const wood = (u) => mixHex('#fff3c8', '#d8cba4', step16(u)); // bright at the door, a little cooler down at your feet
  const pieces = [];
  for (let i = 0; i < joints; i++) { const share = s2(clamp(reach - i)); if (share > 0) pieces.push([i / joints, (i + share) / joints, share]); }
  const thick = (u) => mix(0.8, 1.1, u); // the nearer to us, the thicker, all in one line
  const rail = (one, [a, b, share], out, wide, skip = 0) => { const kick = 24 * Math.sin(Math.PI * share); return [[960 + one * (half(a) - skip * thick(a) + out * a), y(a)], [960 + one * (half(b) + kick - skip * thick(b) + out * b), y(b)], [960 + one * (half(b) + kick - wide * thick(b) + out * b), y(b)], [960 + one * (half(a) - wide * thick(a) + out * a), y(a)]]; };
  for (const piece of pieces) for (const one of [-1, 1]) form(ctx, rail(one, piece, 13, 9), rgba('#3b3f78', 0.4)); // their shadow on his shell
  for (const piece of pieces) {
    const [a, b, share] = piece;
    const kick = 24 * Math.sin(Math.PI * share);
    for (let k = 0; k < 3; k++) {
      const u = mix(a, b, (k + 0.6) / 3);
      const hw = half(u) + kick * (u - a) * joints - 4;
      form(ctx, rect(960 - hw, y(u) - 3, 960 + hw, y(u) + 3.4), wood(u), sh(0, y(u) + 4, 0, y(u) - 1, '#a08356', 0.7));
    }
    for (const one of [-1, 1]) { // the light runs down the whole rail, so nothing shows where two pieces meet
      form(ctx, rail(one, piece, 0, 8), '#fff3c8', sh(0, foot, 0, top, '#c9b88c', 0.95));
      form(ctx, rail(one, piece, 0, 8, 5.4), '#d9c491', sh(0, foot, 0, top, '#9c8558', 0.9));
    }
  }
}

const ground = () => still('ground edge', (c) => {
  c.drawImage(memo('s1a ground plate', () => plate(W + 120, 210, (x, y) => clamp((0.62 - 0.5 * (y / 150)) * Math.exp(-(((x - W / 2 - 60) / 820) ** 2)) + 0.1), [[0, '#050920'], [0.4, '#0e1b5c'], [1, '#2f4fae']], { grain: 0.3, seed: 13 })), 0, 0);
}, W + 120, 210);
const FAN = [[868, LEDGE + 2], [1072, LEDGE + 2], [1560, 1100], [360, 1100]];
const groundLight = (c) => lightOn(c, 'ground light', FAN, [360, LEDGE, 1200, 170], (x, y) => clamp(1.04 - y / 165) ** 1.1 * (1 - 0.35 * ((x - 600) / mix(104, 600, clamp(y / 168))) ** 2),
  [[0, '#50589a', 0.5], [0.35, '#a3977f', 0.85], [0.7, '#ecca79', 0.97], [1, '#ffeaa2', 1]], { grain: 0.34, seed: 14 });
/** The edge itself: a thin line, bright in the middle. lit 0..1 = the gold on it */
const edgeLine = (lit) => still(`edge line ${lit}`, (c) => c.drawImage(plate(480, 1, (x) => Math.exp(-(((x - 240) / 92) ** 2)), lit ? [[0, '#2f49a4', 0.5], [0.35, '#7d92dc', 0.9], [0.8, '#ffeec0', 1], [1, '#fff6d8', 1]] : [[0, '#2f49a4', 0.5], [1, '#7d92dc', 0.9]], { grain: 0 }), 0, 0, W + 120, 4), W + 120, 4);

/**
 * 1.01 to 1.03. open 0..1 the little door · seam 0..1 it shows in his shell · light 0..1 the wedge of gold · down 0..1 the ladder · hand 0..1 the man, his 0..1 the giant does what the man does
 * text [HUMAN, INSIDE] 0..1 · you(c) paints you · tag(c) paints the tag on his chest · wave −1..1 the man, sway −1..1 the giant · eyes [dx, dy] px, where he looks · blink 0..1
 */
export function humanInside(ctx, t, { open = 0, seam = 0, light = 0, down = 0, hand = 0, his = 0, wave = 0, sway = 0, eyes = [0, 0], blink = 0, text = [0, 0], you, tag, cam = { x: 0, y: 0, z: 1 } }) {
  const breath = osc(t, 2.6, 0.4);
  const shot = (depth, draw) => layer(ctx, cam, depth, draw);
  const placed = (c, picture, dy = 0) => c.drawImage(picture, 0, dy, W, 1100);
  shot(0.25, (c) => c.drawImage(deepSky(), -40, -24, W + 80, H + 48));
  shot(1, (c) => {
    heavyWord(c, 'HUMAN', text[0]);
    heavyWord(c, 'INSIDE', text[1]);
    placed(c, heavyArm(), breath);
    c.save(); // what the man does with his hand, he does with this arm
    c.translate(1363, 500); c.rotate(-0.032 * his - 0.012 * sway * his); c.translate(-1363, -500);
    c.translate(W, breath - 22 * his - 7 * sway * his); c.scale(-1, 1);
    placed(c, heavyArm());
    c.restore();
    placed(c, heavyTorso());
    if (light > 0) {
      c.save(); c.globalAlpha *= light; placed(c, chestGlow()); c.restore();
      c.save(); c.globalAlpha *= lin(0, 0.7, light); const wide = mix(0.3, 1, light); c.translate(960, 0); c.scale(wide, 1); c.translate(-960, 0); wedge(c); c.restore();
    }
    form(c, [...spline([[836, 370], [885, 366], [960, 363], [1035, 366], [1084, 370], [1108, 392]], 24), ...spline([[1108, 392], [1054, 387], [960, 385], [866, 387], [812, 392]], 20)], rgba('#0c1a5c', 0.9), sh(960, 392, 960, 372, '#2f4fae', 0.5));
    c.save();
    c.translate(960, 376); c.rotate(0.034 * his + 0.022 * sway * his); c.translate(-960 + 0.4 * osc(t, 3, 2), -376 + 0.7 * breath);
    placed(c, heavyHead());
    for (const x of [881.6, 1038.4]) {
      const [ex, ey] = [x + eyes[0], 279 + eyes[1]];
      halo(c, ex, ey, 62, '#ffd98a', 0.75, { grain: 0.5 });
      form(c, (q) => q.ellipse(ex, ey, 20.5, Math.max(1.6, 20.5 * (1 - blink)), 0, 0, 7), '#fffbe2');
    }
    c.restore();
    if (light > 0) halo(c, 960, 520, 300, P.g2, 0.24 * light, { grain: 0.4 });
    gate(c, t, { seam, open, light, raise: hand, wave, tip: hand });
    tag?.(c);
  });
  shot(1.06, (c) => {
    c.drawImage(ground(), -60, LEDGE);
    c.drawImage(edgeLine(0), -60, LEDGE - 1);
    if (light > 0) { c.save(); c.globalAlpha *= light; c.drawImage(edgeLine(1), -60, LEDGE - 1); c.restore(); }
    if (light > 0) {
      c.save(); c.globalAlpha *= light; const wide = mix(0.35, 1, light); c.translate(960, 0); c.scale(wide, 1); c.translate(-960, 0); groundLight(c); c.restore();
      halo(c, 960, LEDGE + 8, 250, '#ffe39a', 0.5 * light, { flat: 0.3 });
      for (const one of [-1, 1]) form(c, [[960 + one * 4, 948], [960 + one * 20, 948], [960 + one * 172, 1110], [960 + one * 30, 1110]], rgba('#101f66', 0.86 * light)); // your legs in this light
    }
    ladder(c, down);
    you?.(c);
  });
}

/** The sky of 1.23 */
const starSky = () => still('stars', (c) => {
  c.drawImage(memo('s1a night sky', () => plate(W, H, (x, y) => clamp(0.02 + 0.72 * (y / H) ** 1.5 + 0.16 * Math.exp(-(((x - 960) / 620) ** 2) - ((y - 400) / 420) ** 2)), [[0, '#070d3c'], [0.5, '#13257c'], [1, '#2c4fb8']], { grain: 0.12, seed: 4 })), 0, 0);
  const random = prng(126);
  for (let i = 0; i < 120; i++) {
    const [x, y, size, bright] = [random() * W, random() ** 1.3 * 860, 0.8 + 2.2 * random() ** 4, random()];
    if (x > 190 && x < 1800 && y > 82 && y < 226) continue; // here the words stand
    if (size > 2) halo(c, x, y, 9 * size, '#bfd0ff', 0.5, { grain: 0 });
    form(c, (q) => q.arc(x, y, size, 0, 7), rgba('#e8edff', 0.45 + 0.5 * bright));
  }
});

// ── 1.03: the brochure ──
/** Its cover, 540 × 1080: what everybody pictures. type false = too small to be read */
export const brochureCover = () => still('brochure cover', (c) => {
  form(c, rect(0, 0, 540, 1080), '#1a3796', orb(270, 640, 430, '#4d78ea', 0.8), sh(0, 1080, 0, 700, '#0d1c5c', 0.9));
  form(c, [[190, 0], [330, 0], [500, 900], [40, 900]], null, sh(270, 0, 270, 980, '#ffe3a0', 0.6));
  form(c, (q) => q.ellipse(270, 900, 220, 46, 0, 0, 7), '#ffe3a0', sh(480, 0, 260, 0, '#d99a45', 0.7));
  dishwasher(c, 270, 900, 330, { yaw: 0.35 });
  type(c, 'HOME', 270, 190, { size: 150, align: 'center' });
  type(c, 'ROBOT', 270, 330, { size: 150, align: 'center', color: P.g2 });
}, 540, 1080);

/** You turn away from the ladder and read. turned 0 = your back … 1 = you face us and hold the brochure */
export function reader(ctx, x, y, h, t, { turned = 0, ...light }) {
  const more = { t, ...WHO.you, ...light };
  if (turned < 0.4) return personT(ctx, x, y, h, { ...more, u: 1 - turned / 0.4, back: 1, side: 1 });
  if (turned < 0.72) return personT(ctx, x, y, h, { ...more, u: (turned - 0.4) / 0.32, side: 1 });
  personF(ctx, x, y, h, {
    ...more, arms: 'carry', hold: s2(lin(0.72, 1, turned)), nod: -0.6 * lin(0.8, 1, turned), loadW: 230,
    load: (c, lx, ly) => { const wide = mix(0.12, 1, s2(lin(0.72, 0.96, turned))); c.drawImage(brochureCover(), lx - 95 * wide, ly - 88, 190 * wide, 270); }, // his hands hold it left and right, it turns to us with him
  });
}
/** Where the brochure is, for the way into it: [x, y, w, h] in px */
export const brochureAt = (x, y, h) => { const k = h / 1000; return [x - 95 * k, y - 782 * k, 190 * k, 270 * k]; };

/**
 * One picture on its own canvas, to be folded, bent or cut. name = which of them, a new one per frame would fill the memory · w, h = its size.
 * Who takes many pieces out of it calls freeze() on it first: otherwise every piece copies the whole page
 */
export function onPage(name, draw, w = W, h = H) {
  const [sheet, c] = page(`s1a ${name}`, w, h);
  c.save();
  draw(c);
  c.restore();
  return sheet;
}
// Shadows lie on the floor and have the shape of what throws them. e = [ex, ey]: what is 1 px high lands that far from its foot, so e tells where the light stands
/** Everything drawn on it turns into one flat colour, `alpha` strong. draw(q) paints the ones that throw a shadow, each with lying(). name = page of its own */
function shadows(ctx, name, draw, colour, alpha = 0.6) {
  if (alpha <= 0) return;
  const sheet = onPage(name, (q) => { draw(q); q.globalCompositeOperation = 'source-in'; q.fillStyle = colour; q.fillRect(-W, -H, 3 * W, 3 * H); });
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.drawImage(sheet, 0, 0, W, H);
  ctx.restore();
}
/** Lays a figure down from its foot at x, y. draw(q) paints it standing on 0, 0 */
function lying(q, x, y, [ex, ey], draw) {
  q.save();
  q.transform(1, 0, -ex, -ey, x, y);
  draw(q);
  q.restore();
}
/** The shadow of a box h px high on its four floor corners: around the corners and the same ones where its lid lands */
function boxShadow(corners, h, [ex, ey]) {
  const all = [...corners, ...corners.map(([x, y]) => [x + ex * h, y + ey * h])].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const side = (points) => {
    const line = [];
    for (const p of points) {
      while (line.length > 1 && (line.at(-1)[0] - line.at(-2)[0]) * (p[1] - line.at(-2)[1]) <= (line.at(-1)[1] - line.at(-2)[1]) * (p[0] - line.at(-2)[0])) line.pop();
      line.push(p);
    }
    return line.slice(0, -1);
  };
  return [...side(all), ...side(all.reverse())];
}

// ── 1.04, 1.05: the show ──
/**
 * A dishwasher on the floor point (x, y), h px high. yaw = radians it is turned · screen(c) paints on its display, 150 × 56 units · foam 0..1 = foam swells out of its seal ·
 * front(c) paints on its door, origin in the middle of the door, 520 × 560 units · warm 0..1 = light of a warm room
 */
export function dishwasher(ctx, x, y, h, { yaw = 0, screen = null, front = null, l = 1, r = 0.2, colours = ['#8590cf', '#dfe4f7', '#ffffff'], panel = '#b9c2ea' } = {}) {
  const [half, tall, tilt] = [300, 820, 0.16];
  const [cos, sin] = [Math.cos(yaw), Math.sin(yaw)];
  const see = (X, Y, Z) => [X * cos + Z * sin, -Y - (Z * cos - X * sin) * tilt];
  const [shade, body, lit] = colours;
  scaled(ctx, x, y, h / tall, (c) => {
    const quad = (...points) => points.map((p) => see(...p));
    const flank = sin > 0 ? half : -half; // the side that we see beside its front
    if (Math.abs(sin) > 0.02) {
      const line = quad([flank, 0, -half], [flank, tall, -half], [flank, tall, half], [flank, 0, half]);
      form(c, line, mixHex(body, shade, sin > 0 ? 0.75 : 0.35), sh(...see(flank, 0, 0), ...see(flank, tall * 0.8, 0), mixHex(shade, '#16246e', 0.4), 0.7));
    }
    form(c, quad([-half, tall, -half], [half, tall, -half], [half, tall, half], [-half, tall, half]), lit);
    const [o, a, b] = [see(-half, tall, -half), see(-half + 1, tall, -half), see(-half, tall - 1, -half)];
    c.save();
    c.transform(a[0] - o[0], a[1] - o[1], b[0] - o[0], b[1] - o[1], o[0], o[1]);
    form(c, rect(0, 0, 600, tall), body, sh(0, 0, 200, 60, lit, 0.9 * l), sh(600, tall, 260, 300, shade, 0.85 * (1 - 0.6 * r)));
    form(c, rect(24, 748, 576, 820), '#27337f', sh(0, 748, 0, 790, '#101a55', 0.9));
    form(c, rect(0, 0, 600, 118), panel, sh(0, 0, 0, 90, lit, 0.7), sh(600, 60, 300, 60, shade, 0.6));
    form(c, (q) => q.roundRect(400, 32, 158, 58, 8), '#0d1750', sh(400, 32, 470, 70, '#2a45a8', 0.7));
    if (screen) inside(c, (q) => q.roundRect(400, 32, 158, 58, 8), (q) => { q.translate(479, 61); screen(q); });
    for (let i = 0; i < 3; i++) form(c, (q) => q.arc(64 + i * 52, 61, 15, 0, 7), i ? '#eef1fd' : '#2450b8', sh(52 + i * 52, 46, 68 + i * 52, 68, '#ffffff', 0.7), sh(80 + i * 52, 78, 60 + i * 52, 60, shade, 0.7));
    form(c, rect(0, 118, 600, 124), mixHex(shade, '#16246e', 0.6));
    form(c, (q) => q.roundRect(34, 146, 532, 580, 16), null, sh(34, 146, 260, 330, lit, 0.75 * l), sh(566, 726, 330, 440, shade, 0.7));
    form(c, (q) => q.roundRect(110, 172, 380, 30, 15), '#a7b1e2', sh(0, 170, 0, 190, '#ffffff', 0.9), sh(0, 206, 0, 190, '#4c59a8', 0.8));
    if (front) { c.translate(300, 460); front(c); }
    c.restore();
  });
}

/** The four corners on which dishwasher() stands */
const cornersOf = (x, y, h, yaw = 0) => [[-300, -300], [300, -300], [300, 300], [-300, 300]].map(([X, Z]) => [x + (h / 820) * (X * Math.cos(yaw) + Z * Math.sin(yaw)), y - (h / 820) * (Z * Math.cos(yaw) - X * Math.sin(yaw)) * 0.16]);

/**
 * The product sign, as on every new machine: enamel, three words, one bar each. (x, y) = its middle, w = its width, it is .62 w high.
 * grown = [0..1, 0..1, 0..1] = the bars · words 0..1 each stand with them · colours = the three bars · peel 0..1 = the lower right corner comes off the wall, for 5.50
 */
export const SIGN_RATIO = 0.62;
export const SIGN_WORDS = ['WASHES', 'FOLDS', 'SCRUBS'];
const SIGN_COLOURS = ['#2450b8', '#7a5cc8', '#f2a63a'];
/** The three bars in units of the sign (100 wide, origin in its middle): [x, y, w, h] */
const signBar = (i, u = 1) => [-2, -20.5 + i * 16.4, 44 * u, 8.6];
export function productSign(ctx, x, y, w, { grown = [1, 1, 1], colours = SIGN_COLOURS, peel = 0 } = {}) {
  scaled(ctx, x, y, w / 100, (c) => {
    const cut = 34 * peel;
    const plateOf = (q) => { q.moveTo(-48, -31); q.lineTo(48, -31); q.quadraticCurveTo(50, -31, 50, -29); q.lineTo(50, 31 - cut); q.lineTo(50 - 1.2 * cut, 31); q.lineTo(-48, 31); q.quadraticCurveTo(-50, 31, -50, 29); q.lineTo(-50, -29); q.quadraticCurveTo(-50, -31, -48, -31); q.closePath(); };
    c.save(); c.translate(0.9, 1.5); form(c, plateOf, rgba('#16246e', 0.45)); c.restore();
    form(c, plateOf, P.cream, sh(-50, -31, -10, 0, '#ffffff', 0.7), sh(50, 31, 10, 0, '#c3c9e8', 0.75), (q) => {
      q.strokeStyle = '#2450b8';
      q.lineWidth = 0.9;
      q.beginPath();
      q.roundRect(-47.4, -28.4, 94.8, 56.8, 1.6);
      q.stroke();
      SIGN_WORDS.forEach((word, i) => {
        const [bx, by, bw, bh] = signBar(i);
        type(q, word, -42.5, by + 7.3, { size: 8.4, font: 'sans', weight: 700, sp: 0.3, color: '#16246e' });
        form(q, (e) => e.roundRect(bx, by, bw, bh, 1.4), '#d5daf0');
        if (grown[i] > 0.01) form(q, (e) => e.roundRect(bx, by, Math.max(2.8, bw * grown[i]), bh, 1.4), colours[i], sh(0, by, 0, by + 5, '#ffffff', 0.35));
      });
    });
    if (peel > 0.01) form(c, [[50, 31 - cut], [50 - 1.2 * cut, 31], [50 - 1.05 * cut, 31 - 1.1 * cut]], '#b9c2ea', sh(50 - 1.05 * cut, 31 - 1.1 * cut, 50 - 0.5 * cut, 31 - 0.5 * cut, '#ffffff', 0.8));
  });
}
/** Its bars in px, for the way into the scale of 1.06 */
export const signBars = (x, y, w) => [0, 1, 2].map((i) => { const k = w / 100; const [a, b, c, d] = signBar(i); return [x + a * k, y + b * k, c * k, d * k, SIGN_COLOURS[i]]; });

const folds = (c, x0, x1, y0, y1, n, [dark, mid, lit], seed = 1) => {
  form(c, rect(x0, y0, x1, y1), mid);
  const w = (x1 - x0) / n;
  for (let i = 0; i < n; i++) {
    const x = x0 + i * w;
    form(c, rect(x, y0, x + w + 1, y1), null, sh(x + w, 0, x + 0.35 * w, 0, dark, 0.95), sh(x, 0, x + (0.3 + 0.1 * Math.sin(i * seed)) * w, 0, lit, 0.7));
  }
};
/** A polishing cloth under a hand, wrung a little by the turn a */
function cloth(c, x, y, size, a) {
  const points = [[-1.05, -0.5], [-0.3, -0.72], [0.55, -0.6], [1.1, -0.15], [0.95, 0.5], [0.3, 0.78], [-0.45, 0.62], [-1, 0.35]].map(([px, py], i) => [x + size * (px + 0.08 * Math.sin(2 * a + i * 2)), y + size * (py + 0.07 * Math.cos(2 * a + i * 1.7))]);
  form(c, even(points.map(([px, py]) => [px + 7, py + 9]), 60), rgba('#16246e', 0.4));
  form(c, even(points, 60), '#3b66e0', sh(x - size, y - size, x, y, '#9db8ff', 0.9), sh(x + size, y + size, x, y, '#1a348f', 0.8));
}
const SHOW = { x: 1310, y: 828, h: 560 }; // the machine on its turntable
const backdrop = () => still('show backdrop', (c) => {
  folds(c, -80, W + 80, -40, 760, 19, ['#101f73', '#2243b4', '#4a72e6'], 2);
  form(c, rect(-80, -40, W + 80, 760), null, sh(0, -40, 0, 420, '#0a1450', 0.8), orb(SHOW.x, 560, 620, '#6f95ff', 0.55));
  // the floor of the stage, boards run away to the right
  form(c, rect(-80, 700, W + 80, 1160), '#2a49a8', orb(SHOW.x, 850, 760, '#86a4f2', 0.8), sh(-80, 0, 700, 0, '#0f1d66', 0.9), sh(0, 1160, 0, 930, '#0b1650', 0.9));
  c.save();
  c.strokeStyle = rgba('#0d1a5e', 0.55);
  c.lineWidth = 3;
  for (let i = -14; i < 26; i++) { c.beginPath(); c.moveTo(1500 + (i * 190 - 1500) * 0.42, 700); c.lineTo(i * 190 - 420, 1160); c.stroke(); }
  c.restore();
  form(c, rect(-80, 696, W + 80, 706), '#7d9bf0', sh(-80, 0, 900, 0, '#1b3796', 1));
});
/** The light of the lamp above the stage, from the upper left onto the machine: gold at the lamp, further down only the lit curtain is left of it */
const CONE = [[930, -80], [1010, -80], [SHOW.x + 440, SHOW.y + 6], [SHOW.x - 440, SHOW.y + 6]];
const spot = () => still('show spot', (c) => inside(c, CONE, (q) => q.drawImage(plate(W, 840, (x, y) => {
  const v = clamp((y + 80) / 914);
  const across = (x - mix(970, SHOW.x, v)) / mix(40, 440, v);
  return clamp(1.02 - v) ** 1.15 * (1 - 0.3 * across * across);
}, [[0, '#ffd98a', 0], [0.3, '#ffd98a', 0.12], [0.55, '#ffdc92', 0.42], [0.8, '#ffe7ae', 0.8], [1, '#fff6d8', 0.96]], { grain: 0.34, seed: 31 }), 0, 0)));
const wing = () => still('show wing', (c) => {
  folds(c, 0, 430, 0, H + 80, 5, ['#060c34', '#101f6b', '#2b49b4'], 3);
  form(c, rect(400, 0, 436, H + 80), '#8fb0ff', sh(400, 0, 430, 0, '#2b49b4', 1));
}, 440, H + 80);

/**
 * 1.04, 1.05: a show for a better dishwasher, seen from the wings. on = seconds since the lamp went on · polish = turns of its hand · sign = grown bars or null · stick 0..1 = the sign sits on the door
 * near 0..1 = the camera goes to the sign · lifted 0..1 = the letters are pulled up into the flies, a little below 0 they sag before that · price = [0..1 × 4] lamps in the shape of a dollar under them, [] = none
 */
export function theShow(ctx, t, { lampOn = 1, yaw = 0.3, polish = 0, sign = [0, 0, 0], stick = 0, near = 0, letters = 1, lifted = 0, price = [] }) {
  const cam = showCam(near, t);
  layer(ctx, cam, 0.82, (c) => {
    c.drawImage(backdrop(), 0, 0);
    // letters of lamps on two ropes, which run down behind them
    if (lifted < 1) scaled(c, 660, 330 - 760 * lifted, 1, (q) => {
      q.transform(1, -0.055, 0, 1, 0, 0);
      const sway = osc(t, 5, 1.2);
      q.translate(sway, 0);
      for (const x of [-207, 180]) form(q, rect(x - 2, -900, x + 2, 40), '#0a1450');
      halo(q, 0, -20, 520, '#ffd27a', 0.42 * letters, { flat: 0.7 });
      for (const [text, y] of [['HOME', 0], ['ROBOT', 175]]) {
        type(q, text, 7, y + 8, { size: 215, align: 'center', color: '#0a1450' });
        type(q, text, 0, y, { size: 215, align: 'center', color: mixHex('#7f8fd8', '#ffe9b4', step16(letters)) });
      }
      // what such a thing costs, the way guidebooks write it: one lamp after the other
      price.forEach((on, i) => {
        const x = (i - 1.5) * 104;
        halo(q, x, 262, 120, '#ffc24a', 0.5 * on);
        type(q, '$', x + 5, 312, { size: 128, align: 'center', color: '#0a1450' });
        type(q, '$', x, 306, { size: 128, align: 'center', color: mixHex('#5a6fd0', P.g1, step16(on)) });
      });
    });
  });
  layer(ctx, cam, 1, (c) => {
    const { x, y, h } = SHOW;
    if (lampOn > 0) {
      c.save();
      c.globalAlpha *= lampOn;
      c.globalCompositeOperation = 'screen'; // light adds to the curtain. Painted over it, gold on blue turns grey
      form(c, CONE, '#33509f');
      c.globalCompositeOperation = 'source-over';
      c.drawImage(spot(), 0, 0);
      c.restore();
    }
    // the turntable
    for (const [dy, colour] of [[34, '#0c1858'], [0, '#5d7fe6']]) form(c, (q) => q.ellipse(x, y + dy, 450, 104, 0, 0, 7), colour, ...(dy ? [sh(x - 450, 0, x, 0, '#3a5cc8', 0.9)] : [orb(x - 60, y - 10, 440, '#ffedc0', 0.95 * lampOn)]));
    c.save();
    c.strokeStyle = rgba('#2443ad', 0.6);
    c.lineWidth = 4;
    for (let i = 0; i < 12; i++) { const a = yaw + (i * Math.PI) / 6; c.beginPath(); c.moveTo(x + 390 * Math.cos(a), y + 90 * Math.sin(a)); c.lineTo(x + 440 * Math.cos(a), y + 101 * Math.sin(a)); c.stroke(); }
    c.restore();
    inside(c, (q) => q.ellipse(x, y, 450, 104, 0, 0, 7), (q) => form(q, boxShadow(cornersOf(x, y, h, yaw), h, [0.3, 0.045]), rgba('#122063', 0.72)));
    // its two padded arms, the same as his. The left one comes out from behind its far side and waves to the hall
    const him = { yaw: -yaw * 57, l: 1, r: 0.4, shade: 0.45, light: '#fff0c8', far: 2600 };
    const a = polish * 2 * Math.PI;
    const [k, ground] = [830, y + 178];
    const hello = 0.34 * Math.sin(1.35 * a);
    giant(c, x, ground, k, { ...him, left: { at: [mix(372, 150, near) + 40 * hello, mix(-985, -720, near), 30], fingers: [0.1 + hello, -1, 0.05], palm: [0, 0, 1], elbow: [0.5, 1, -0.1], hand: 'open' }, only: ['left'] });
    dishwasher(c, x, y, h, {
      yaw, l: 1, r: 0.35, screen: (q) => { for (let i = 0; i < 4; i++) form(q, (e) => e.arc(-45 + i * 30, 0, 7, 0, 7), Math.floor(t * 3) % 4 === i ? P.c1 : '#31509f'); },
      front: stick > 0 ? (q) => productSign(q, 0, 20 - 60 * (1 - stick), 500 * mix(1.12, 1, stick), { grown: sign }) : null,
    });
    const rub = { at: [96 + 74 * Math.sin(a), -560 - 160 * near - 34 * Math.cos(2 * a) * (1 - 0.6 * near), 352], fingers: [-0.5, 0.85, 0.05], palm: [0, 0, -1], elbow: [1, -0.25, 0.3], hand: 'flat' }; // above the sign, once it hangs there
    const { palm } = giantAt(x, ground, k, { ...him, right: rub }).hands.right;
    cloth(c, palm[0], palm[1] + 14, 78, a);
    giant(c, x, ground, k, { ...him, right: rub, only: ['right'] });
  });
  layer(ctx, cam, 1.12, (c) => {
    form(c, [[500, 1010], [590, 1010], [520, 1130], [330, 1130]], rgba('#0a1450', 0.55));
    personF(c, 548, 1030, 330, { t, ...WHO.you, back: 1, turn: 0.35, arms: 'carry', hold: 1, l: 0.25, r: 1, shade: 0.45 });
  });
  layer(ctx, cam, 1.25, (c) => {
    c.drawImage(wing(), -120 + osc(t, 4, 3), -40);
  });
  return cam;
}
export const showCam = (near, t) => ({ x: mix(0, 380, near) + osc(t, 3, 5), y: mix(0, 70, near), z: mix(1, 1.75, near) });
/** The three bars on the sign as they stand in the picture right now, as outlines of four points */
export function barsOnScreen(near, yaw, t) {
  const cam = showCam(near, t);
  const k = SHOW.h / 820;
  const [cos, sin] = [Math.cos(yaw), Math.sin(yaw)];
  const see = (u, v) => [
    W / 2 + cam.z * (SHOW.x + k * (u * cos - 300 * sin) - W / 2 - cam.x),
    H / 2 + cam.z * (SHOW.y + k * (-360 + 300 * cos * 0.16 + u * sin * 0.16 + v) - H / 2 - cam.y),
  ];
  return signBars(0, 20, 500).map(([x, y, w, h]) => [see(x, y), see(x + w, y), see(x + w, y + h), see(x, y + h)]);
}

// ── 1.06: the picture of warmth ──
const HEAT = [[0, '#0b1660'], [0.16, '#17309c'], [0.32, '#2c5be0'], [0.48, '#6f58d2'], [0.6, '#b27fd0'], [0.74, '#f2a63a'], [0.88, '#ffd98a'], [1, '#fff6d8']];
export const heat = (u) => {
  const v = clamp(u);
  const i = Math.max(1, HEAT.findIndex(([edge]) => edge >= v));
  return mixHex(HEAT[i - 1][1], HEAT[i][1], lin(HEAT[i - 1][0], HEAT[i][0], v));
};
/** Warmth that spreads from a spot, in the bands of a heat camera. value(share of the radius 0..1) → 0..1 */
function warmth(c, x, y, r, value, bands = 15) {
  const g = c.createRadialGradient(x, y, 0, x, y, Math.max(1, r));
  for (let i = 0; i < bands; i++) {
    const colour = heat(value((i + 0.5) / bands));
    g.addColorStop(i / bands, colour);
    g.addColorStop((i + 0.72) / bands, colour);
  }
  return g;
}
/** draw(c) as one flat shape, filled with paint(c) */
function heated(ctx, name, draw, paint) {
  ctx.drawImage(onPage(name, (c) => {
    draw(c);
    c.globalCompositeOperation = 'source-atop';
    paint(c);
    c.globalCompositeOperation = 'source-over';
  }), 0, 0);
}
export const SCALE = { x: 500, y: 70, w: 920, h: 34 };
const heatRoom = () => still('heat room', (c) => {
  c.drawImage(memo('s1a heat wall', () => plate(W, H, (x, y) => clamp(0.32 + 0.3 * Math.exp(-(((x - 1250) / 560) ** 2) - ((y - 560) / 420) ** 2) + 0.1 * Math.sin(x / 260) * Math.cos(y / 190)), [[0, '#080f48'], [0.5, '#122680'], [1, '#2347b4']], { grain: 0.2, seed: 8 })), 0, 0);
  // a room, seen by its temperature: two cold windows, a picture, the skirting board
  for (const x of [250, 1130]) {
    form(c, rect(x, 236, x + 330, 660), '#1f3fb0', sh(x, 236, x + 200, 460, '#3a62d8', 0.6));
    for (const [px, py] of [[x + 18, 254], [x + 174, 254], [x + 18, 458], [x + 174, 458]]) form(c, rect(px, py, px + 138, py + 184), '#080f48', sh(px, py + 184, px + 60, py, '#122a86', 0.7));
    form(c, rect(x - 22, 656, x + 352, 678), '#2a4fc4', sh(0, 680, 0, 664, '#0f1f70', 0.8));
  }
  form(c, rect(760, 300, 960, 450), '#1a38a4', sh(760, 300, 900, 450, '#3258cc', 0.6));
  form(c, rect(776, 316, 944, 434), '#0d1b66');
  form(c, rect(0, 826, W, 862), '#1f3fb0', sh(0, 826, 0, 850, '#3a62d8', 0.5));
  form(c, rect(0, 862, W, H), '#0b1660', sh(0, 862, 0, 990, '#2447b4', 0.7));
});
/** The corners of the viewfinder: they stand still while the picture pans */
function finder(c, a) {
  c.save();
  c.globalAlpha *= a;
  c.strokeStyle = rgba('#8fb0ff', 0.75);
  c.lineWidth = 5;
  for (const [x, y, sx, sy] of [[86, 74, 1, 1], [W - 86, 74, -1, 1], [86, H - 74, 1, -1], [W - 86, H - 74, -1, -1]]) { c.beginPath(); c.moveTo(x + 70 * sx, y); c.lineTo(x, y); c.lineTo(x, y + 70 * sy); c.stroke(); }
  c.restore();
}
/** machine 0..1 = the dishwasher runs hot · felt 0..1 = the warmth has gone from the chest into the fingertips · pan px · scale = with the scale on top */
export function heatPicture(ctx, t, { machine = 1, felt = 0, pan = 0, zoom = 1, scale = 1, place = 0 }) {
  const cam = { x: pan, y: 0, z: zoom };
  layer(ctx, { ...cam, x: pan * 0.4 }, 0.6, (c) => c.drawImage(heatRoom(), -140, -60, W + 280, H + 100));
  const cold = (r) => 0.33 - 0.1 * r;
  const figure = (c, name, x, h, share, turn) => {
    const [cx, cy] = [x, 866 - 0.66 * h];
    if (share > 0) { halo(c, cx, cy, 0.75 * h * share, '#ffb84a', 0.5 * share, { grain: 0.5 }); halo(c, x, 884, 300, '#ffb84a', 0.55 * share, { flat: 0.2, grain: 0.5 }); }
    const reach = h * 0.98 * share;
    heated(c, name, (q) => personF(q, x, 866, h, { t, look: flatLook('#ffffff'), hair: 'bob', arms: 'down', turn, lean: osc(t, 4, x), nod: 0.35 * share, l: 0, r: 0, shade: 0 }), (q) => {
      q.fillStyle = warmth(q, x, cy, 0.7 * h, cold);
      q.fillRect(x - h, 866 - 1.2 * h, 2 * h, 1.3 * h);
      if (share > 0) {
        const beat = 0.03 * Math.sin(t * 5);
        q.fillStyle = warmth(q, cx, cy, reach, (r) => mix(1 + beat, 0.36, r ** 1.7 * (1.25 - 0.12 * share)) );
        q.beginPath(); q.arc(cx, cy, reach, 0, 7); q.fill();
      }
    });
  };
  const at = (draw) => layer(ctx, cam, 1, draw);
  at((c) => { // left: only the machine gets warm
    const [x, h] = [330, 470];
    if (machine > 0) { halo(c, x, 640, 420 * machine, '#ffae3c', 0.4 * machine, { grain: 0.5 }); halo(c, x, 884, 380, '#ffae3c', 0.6 * machine, { flat: 0.2, grain: 0.5 }); }
    heated(c, 'heat machine', (q) => form(q, (e) => e.roundRect(x - 0.37 * h, 866 - h, 0.74 * h, h, 10), '#fff'), (q) => {
      const beat = 0.04 * Math.sin(t * 2.4);
      q.fillStyle = warmth(q, x, 662, mix(120, 400, machine), (r) => mix(0.35, mix(0.98 + beat, 0.34, r ** 1.3), machine));
      q.fillRect(x - h, 300, 2 * h, 700);
      q.strokeStyle = rgba('#fff9e6', 0.9 * machine);
      q.lineWidth = 7;
      for (const y of [610, 760]) {
        q.beginPath(); q.moveTo(x - 130, y + 34); q.lineTo(x + 130, y + 34); q.stroke();
        for (let i = 0; i < 6; i++) { q.beginPath(); q.ellipse(x - 105 + i * 42, y - 8 + 2 * Math.sin(t * 9 + i), 13, 36, 0.16, 0, 7); q.stroke(); }
      }
      q.fillStyle = heat(0.24); q.fillRect(x - h, 866 - h, 2 * h, 54);
    });
  });
  at((c) => figure(c, 'heat you', 652, 560, 0, -0.5));
  at((c) => { // right: somebody is in there
    const [x, h] = [1662, 690];
    const pose = { yaw: -34, turn: -0.2, nod: -0.4, bow: 0.12, t, left: { at: [120, -560, 330], fingers: [-0.3, -0.1, 1], palm: [-0.2, -1, 0.1], elbow: [0.8, 1, -0.4], hand: 'open' } };
    const him = giantAt(x, 872, h, pose);
    const on = s2(place);
    halo(c, him.chest.x, him.chest.y, 330, '#ffb84a', 0.5 * on, { grain: 0.5 });
    halo(c, x, 890, 300, '#ffb84a', 0.35 * on, { flat: 0.2, grain: 0.5 });
    heated(c, 'heat giant', (q) => giant(q, x, 872, h, { ...pose, mode: 'flat', tint: '#ffffff' }), (q) => {
      q.fillStyle = warmth(q, him.chest.x, him.chest.y, 560, (r) => mix(0.3, mix(0.97 + 0.03 * Math.sin(t * 5), 0.27, clamp(r * 1.7) ** 0.8), on));
      q.fillRect(900, 0, 1200, H);
      for (const one of ['left', 'right']) { const [px, py] = him.hands[one].palm; const g = q.createRadialGradient(px, py, 0, px, py, 105); g.addColorStop(0, rgba(heat(0.86), on)); g.addColorStop(0.55, rgba(heat(0.68), 0.9 * on)); g.addColorStop(1, rgba(heat(0.45), 0)); q.fillStyle = g; q.fillRect(px - 105, py - 105, 210, 210); }
    });
    for (const [ex, ey] of him.eyes) { halo(c, ex, ey, 60, '#ffd98a', 0.9 * on); form(c, (q) => q.arc(ex, ey, 11, 0, 7), mixHex(heat(0.3), '#fff6d8', step16(on))); }
  });
  at((c) => figure(c, 'heat customer', 1272, 560, felt, 0.5));
  finder(ctx, scale);
  if (scale > 0) heatScale(ctx, scale);
}
export function heatScale(ctx, a = 1) {
  const { x, y, w, h } = SCALE;
  const g = ctx.createLinearGradient(x, 0, x + w, 0);
  for (let i = 0; i <= 12; i++) g.addColorStop(i / 12, heat(0.2 + 0.8 * (i / 12)));
  ctx.save();
  ctx.globalAlpha *= a;
  form(ctx, (c) => c.roundRect(x, y, w, h, 8), g);
  type(ctx, 'COLD', x - 26, y + 28, { size: 32, font: 'sans', weight: 700, sp: 2, align: 'right', color: '#9db8ff' });
  type(ctx, 'WARM', x + w + 26, y + 28, { size: 32, font: 'sans', weight: 700, sp: 2, color: P.g1 });
  ctx.restore();
}
/** Where the three bars become parts of the scale, as outlines of four points */
export const scaleParts = () => [0, 1, 2].map((i) => { const { x, y, w, h } = SCALE; const [a, b] = [x + (i * w) / 3, x + ((i + 1) * w) / 3]; return rect(a, y, b, y + h); });

// ── 1.07 to 1.14: the other bath, petrol tiles, light from a window in the roof ──
export const SEA = { dark: '#06303f', deep: '#0b4a5c', base: '#16788c', lit: '#4fc0c8', pale: '#a9dfe0', joint: '#083a49', white: '#eef7f6', shade: '#5fa3b4' };
/** A wall of glazed tiles, flat. size = px of one tile, light(x, y) 0..1 */
export function tileWall(c, x0, y0, x1, y1, size, light, { seed = 5, tones = [SEA.deep, SEA.base, SEA.lit], joint = SEA.joint, gap = 0.035, cut = 0 } = {}) {
  form(c, rect(x0, y0, x1, y1), joint);
  const random = prng(seed);
  for (let y = y0; y < y1; y += size) for (let x = x0 - cut; x < x1; x += size) {
    const g = clamp(light(x + size / 2, y + size / 2) + 0.12 * (random() - 0.5));
    const tone = g < 0.5 ? mixHex(tones[0], tones[1], g * 2) : mixHex(tones[1], tones[2], g * 2 - 1);
    const [a, b, d] = [x + gap * size, y + gap * size, size * (1 - 2 * gap)];
    form(c, (q) => q.roundRect(a, b, d, d, 0.05 * size), tone, sh(a, b, a + 0.5 * d, b + 0.6 * d, mixHex(tone, '#ffffff', 0.35), 0.35 + 0.4 * g), sh(a + d, b + d, a + 0.55 * d, b + 0.5 * d, mixHex(tone, SEA.dark, 0.6), 0.5));
  }
}
/** Tiles on a floor in perspective: S = stage(), one unit = one metre */
export function tileFloor(c, S, { x0, x1, z0, z1, size = 0.3, light, tones = [SEA.deep, SEA.base, SEA.lit], joint = SEA.joint, seed = 9 }) {
  const quad = (a, b, m, n) => [S.pt(a, 0, m), S.pt(b, 0, m), S.pt(b, 0, n), S.pt(a, 0, n)];
  form(c, quad(x0, x1, z0, z1), joint);
  const random = prng(seed);
  for (let z = z1 - size; z >= z0 - 1e-6; z -= size) for (let x = x0; x < x1; x += size) {
    const g = clamp(light(x + size / 2, z + size / 2) + 0.12 * (random() - 0.5));
    const tone = g < 0.5 ? mixHex(tones[0], tones[1], g * 2) : mixHex(tones[1], tones[2], g * 2 - 1);
    const m = 0.03 * size;
    const line = quad(x + m, x + size - m, z + m, z + size - m);
    form(c, line, tone, sh(line[3][0], line[3][1], line[1][0], line[1][1], mixHex(tone, '#ffffff', 0.4), 0.3 + 0.4 * g));
  }
}
/** The toilet from the side, its bowl to the right. (x, y) = the floor under it, k = px per unit, 1000 units = up to the lid */
export function toilet(ctx, x, y, k, { flip = false } = {}) {
  scaled(ctx, x, y, k, (c) => {
    const [white, shade, deep] = [SEA.white, '#8cc3cd', '#2f7f92'];
    form(c, (q) => q.roundRect(-430, -1010, 230, 450, 26), '#c3e0e2', sh(-430, -1000, -260, -800, white, 0.95), sh(-200, -560, -330, -760, deep, 0.7));
    form(c, (q) => q.roundRect(-450, -1046, 272, 52, 18), white, sh(-180, 0, -330, 0, shade, 0.8));
    form(c, (q) => q.roundRect(-330, -1072, 46, 28, 8), '#8fb6c4', sh(-330, 0, -300, 0, '#ffffff', 0.9));
    form(c, (q) => blob(q, [[-196, -590], [-190, -1010], [-160, -1086], [-128, -1000], [-136, -590]]), '#d5ebec', sh(-196, 0, -140, 0, white, 0.9), sh(-120, 0, -150, 0, shade, 0.9));
    const bowl = (q) => { q.moveTo(-330, -585); q.lineTo(430, -585); q.bezierCurveTo(452, -430, 330, -300, 190, -250); q.bezierCurveTo(118, -222, 124, -120, 172, 0); q.lineTo(-250, 0); q.bezierCurveTo(-196, -150, -330, -300, -330, -585); q.closePath(); };
    form(c, bowl, '#9fcdd4', sh(-460, -300, 60, -200, '#d9efee', 0.75), sh(260, 0, 30, -260, deep, 0.75), sh(440, -300, 210, -420, '#5fa3b4', 0.85));
    form(c, (q) => q.roundRect(-340, -636, 792, 62, 31), white, sh(0, -570, 0, -606, shade, 0.95), sh(452, 0, 330, 0, '#8cc3cd', 0.7));
    form(c, rect(-336, -578, 436, -570), rgba(deep, 0.6));
  }, 0, flip);
}
/** Dust that floats in a shaft of light, n specks in the box */
export function motes(ctx, t, [x0, y0, x1, y1], n = 26, colour = '#fff6d8', seed = 3) {
  const random = prng(seed);
  for (let i = 0; i < n; i++) {
    const [px, py, speed, size, phase] = [random(), random(), 0.012 + 0.02 * random(), 1.4 + 2.6 * random() ** 3, 6.3 * random()];
    const y = (py + t * speed) % 1;
    form(ctx, (c) => c.arc(mix(x0, x1, px) + 16 * Math.sin(t * 0.6 + phase), mix(y0, y1, y), size, 0, 7), rgba(colour, 0.7 * Math.sin(Math.PI * y)));
  }
}
const BATHFLOOR = () => memo('s1a bath floor stage', () => stage({ x: 0, h: 0.55, d: 3.4, yh: 860, f: 1500, cx: 960 }));
const seaRoom = () => still('sea room', (c) => {
  const S = BATHFLOOR();
  const beam = (x, y) => Math.exp(-(((x - 560 - (y - 200) * 0.05) / 420) ** 2)) * (0.55 + 0.35 * (1 - y / 900));
  tileWall(c, -120, -44, W + 120, 940, 122, (x, y) => 0.3 + 0.62 * beam(x, y) + 0.12 * (1 - Math.abs(x - 1300) / 900));
  form(c, rect(-120, 928, W + 120, H + 60), SEA.dark);
  tileFloor(c, S, { x0: -6, x1: 6, z0: -2.4, z1: 6.6, size: 0.6, light: (x, z) => 0.25 + 0.65 * Math.exp(-(((x + 0.9) / 1.3) ** 2) - ((z + 0.2) / 2.4) ** 2) });
  form(c, rect(-120, 916, W + 120, 936), '#d8efec', sh(0, 940, 0, 920, SEA.shade, 0.9));
  // the window in the roof
  form(c, [[520, -60], [1010, -60], [940, 46], [560, 46]], '#e9fff5', sh(520, 0, 700, 0, '#fff3c4', 0.9));
  form(c, [[752, -60], [772, -60], [764, 46], [746, 46]], SEA.deep);
  form(c, [[560, 46], [940, 46], [952, 62], [548, 62]], '#cfeee9');
});
/** Where the light from the roof lies, sun 0..1 = it wanders from the left over the whole room. [x at the window, x of its foot, half its width there] */
const shaftAt = (sun) => [mix(750, 750, sun), mix(560, 2050, sun), mix(430, 520, sun)];
/** The shaft of light and its patch on the wall: the window with its bar, leaning over the further the sun has gone. warm 0..1 = late light */
function sunShaft(c, sun, warm_, a = 1) {
  const [top, foot, half] = shaftAt(sun);
  const colour = mixHex('#fff3c8', '#ffcf7a', step16(warm_));
  c.save();
  c.globalAlpha *= a;
  form(c, [[top - 190, 50], [top + 190, 50], [foot + half, 960], [foot - half, 960]], null, sh(top, 40, mix(top, foot, 0.8), 1010, colour, 0.5, 1.6));
  for (const [u, v] of [[-1, -0.06], [0.06, 1]]) { // two panes on the tiles
    const at_ = (w, y) => { const share = (y - 50) / 910; return [mix(top, foot, share) + w * mix(190, half, share) * 0.72, y]; };
    const pane = [at_(u, 330), at_(v, 330), at_(v, 800), at_(u, 800)];
    c.globalCompositeOperation = 'soft-light';
    form(c, pane, rgba(colour, 0.95));
    c.globalCompositeOperation = 'source-over';
    form(c, pane, rgba(mixHex(colour, '#ffffff', 0.2), 0.3));
  }
  c.restore();
}
/**
 * 1.07, 1.08: the toilet in front of us like a monument, behind it he bends and scrubs in the bowl. suds 0..1 = the foam that looks over the rim · rub = seconds of his work · letters 0..1 = A LATER VISIT stands on the tiles
 * sun 0..1 = the light from the roof has wandered through the room · late 0..1 = and it has got late
 */
export const LOO = { x: 520, y: 1012, k: 0.98 };
/** How he bends over the bowl. at = his foot point, h = his size, grip = where his fist is */
const bentOver = ([gx, gy], h, grip, stroke, more) => ({
  yaw: -62, bow: 0.84 + 0.012 * stroke, crouch: 0.28, nod: 0.16, turn: 0.18, eyes: 1, l: 1, r: 0.25, shade: 0.5,
  left: { on: [(grip[0] - gx) / (h / 1000), (grip[1] - gy) / (h / 1000), 40], fingers: [-0.9, 0.5, 0.1], palm: [0, 0, 1], elbow: [-0.2, -1, -0.4], hand: 'fist', holds: (q) => brush(q, 0, 92, 318, { roll: 90, l: 1, r: 0.5 }) },
  right: { to: [128, -286, 128], fingers: [-0.1, 0.8, 0.5], palm: [-0.1, 0.6, -0.7], elbow: [1, -0.2, -0.5], hand: 'rest' },
  ...more,
});
/** The shape of the two in the other bath, dark, to be laid on the floor: [he, the toilet], each stands at 700, 1200 of its picture */
const laterShapes = () => [
  still('later him', (c) => { c.translate(700, 1200); giant(c, 0, 0, 1130, bentOver([1262, 968], 1130, [650, 226], 0, { t: 0 })); c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-in'; c.fillStyle = SEA.dark; c.fillRect(0, 0, 1400, 1260); }, 1400, 1260, 0.5),
  still('later loo', (c) => { c.translate(700, 1200); toilet(c, 0, 0, LOO.k); c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-in'; c.fillStyle = SEA.dark; c.fillRect(0, 0, 1400, 1260); }, 1400, 1260, 0.5),
];
export function laterVisit(ctx, t, { suds = 0, sun = 0, late = 0, rub = 0, letters = 0, cam = { x: 0, y: 0, z: 1 } }) {
  layer(ctx, cam, 0.85, (c) => {
    c.drawImage(seaRoom(), 0, 0);
    if (late > 0) form(c, rect(-60, -60, W + 60, H + 60), rgba('#0a2a4c', 0.34 * late));
    if (letters > 0) for (const [line, y, from] of [['A LATER', 196, 0], ['VISIT', 318, 0.35]]) {
      const u = xo(lin(from, from + 0.65, letters));
      inside(c, rect(1380, y - 120, 1990, y + 22), (q) => type(q, line, 1436, y + 130 * (1 - u), { size: 122, color: P.cream }));
    }
    sunShaft(c, sun, late);
  });
  motes(ctx, t, [240, 60, 900, 900], 34);
  layer(ctx, cam, 1, (c) => {
    const stroke = Math.sin(rub * 9.4);
    const [gx, gy, h] = [1262, 968, 1130];
    const grip = [650 + 34 * Math.cos(rub * 9.4), 226 + 30 * stroke]; // the brush goes down into the bowl
    const lit = Math.exp(-(((shaftAt(sun)[1] - 1150) / 420) ** 2)); // the light passes over him
    // their shadows lie on the floor and wander with the light, that is how long it takes
    const e = [mix(-0.18, 0.62, sun), 0.13];
    const shapes = laterShapes();
    [[gx, gy - 4], [LOO.x, LOO.y - 8]].forEach(([x, y], i) => { c.save(); c.globalAlpha *= 0.62; c.transform(1, 0, -e[0], -e[1], x, y); c.drawImage(shapes[i], -700, -1200, 1400, 1260); c.restore(); });
    giant(c, gx, gy, h, bentOver([gx, gy], h, grip, stroke, { r: 0.25 + 0.6 * lit, light: mixHex('#fff3cf', '#ffd898', step16(late)), t }));
    foam(c, 640 + 14 * Math.cos(rub * 9.4), 384, 110, { n: 30, grown: suds, seed: 8, t, flat: 0.42 });
    for (let i = 0; i < 7; i++) { // drops fly with every stroke
      const [beat, way] = [0.668, prng(40 + i)];
      const [dir, high, late_] = [way() - 0.5, 0.6 + 0.4 * way(), way() * beat];
      const v = ((rub + late_) % beat) / beat;
      if (suds > 0.1) form(c, (q) => q.arc(656 + dir * 300 * v, 372 - 330 * high * v + 420 * v * v, 5.5 * (1 - 0.4 * v), 0, 7), '#eefbf8');
    }
    toilet(c, LOO.x, LOO.y, LOO.k);
    c.save(); // the same light once more on what stands in it
    c.globalCompositeOperation = 'soft-light';
    const [, foot, half] = shaftAt(sun);
    const y0 = 60; const y1 = 960;
    const edge = (w, y) => { const share = (y - 50) / 910; return mix(750, foot, share) + w * mix(190, half, share); };
    form(c, [[edge(-1, y0), y0], [edge(1, y0), y0], [edge(1, y1), y1], [edge(-1, y1), y1]], rgba(mixHex('#fff3c8', '#ffcf7a', step16(late)), 0.5));
    c.restore();
  });
}

const D = Math.PI / 180;
/** For the pose of an arm that lies crosswise: it comes four degrees towards us. Exactly crosswise only rounding decides whether the cuff or the shell lies in front, and the wrist flickers */
const towardsUs = (yaw) => ({ wrist: [4 * Math.cos(yaw * D), 4 * Math.sin(yaw * D)] });
/** Lengths on the brush for a hand of size 1: from the grip to the middle of its head, to the end of the bare handle, size of the head alone */
const [TO_HEAD, TO_END, HEAD_SIZE] = [1.55, 1.315, 0.5475];
/** Where hand() has to stand and how it has to be rolled, so that the brush in it points along `angle` (radians) and the middle of its head lies at `tip` (end: true = the end of the bare handle) */
function brushHand([x, y], angle, size, { yaw = 180, end = false }) {
  const base = { kind: 'robot', pose: ROBOT.grip, yaw, roll: 0 };
  const roll = (angle - handAt(0, 0, size, base).grip.angle) / D;
  const { grip } = handAt(0, 0, size, { ...base, roll });
  const long = (end ? TO_END : TO_HEAD) * size * Math.cos(grip.tilt * D);
  return { roll, x: x - long * Math.cos(angle) - grip.x, y: y - long * Math.sin(angle) - grip.y };
}
/** His hand with the brush. loose 0..1 = the head sits crooked, off = the head is gone, bare = it is the end of the handle that lies at `tip` */
export function armBrush(ctx, tip, angle, size, { yaw = 180, loose: crooked = 0, off = false, bare = off, elbow = [900, -520], open = 0, only, ...light } = {}) {
  const at = brushHand(tip, angle, size, { yaw, end: bare });
  const loose = Math.max(crooked, 1e-4); // brush() draws the pin between handle and head only for a loose one: without it the wall shows through the joint
  if (open > 0) { // it still stands there by itself, the hand comes and closes round it
    const back = 0.8056 * size; // exactly where the closed hand will hold it
    brush(ctx, tip[0] - back * Math.cos(angle), tip[1] - back * Math.sin(angle), 2.29 * size, { roll: angle / D, tilt: 8.713, turn: -180, loose, shade: 0.6, l: 1, r: 0.35, ...light });
    hand(ctx, at.x + 0.75 * size * open, at.y - 0.3 * size * open, size, { kind: 'robot', pose: { ...mixPose(ROBOT.grip, ROBOT.reach, s2(lin(0.05, 0.7, open))), ...towardsUs(yaw) }, yaw, roll: at.roll, elbow: [at.x + elbow[0], at.y + elbow[1]], shade: 0.6, l: 1, r: 0.35, ...light });
    return at;
  }
  hand(ctx, at.x, at.y, size, { kind: 'robot', pose: { ...ROBOT.grip, ...towardsUs(yaw) }, yaw, roll: at.roll, elbow: [at.x + elbow[0], at.y + elbow[1]], shade: 0.6, l: 1, r: 0.35, ...light, holds: brush.held({ loose, off }), only });
  return at;
}
/** The head of the brush alone, as large as in a hand of `size`. angle = where its top points */
export const headRadius = (size) => 0.39 * HEAD_SIZE * size;
export const looseHead = (ctx, x, y, size, angle, more = {}) => brushHead(ctx, x, y, HEAD_SIZE * size, { roll: angle / D, l: 1, r: 0.35, shade: 0.65, ...more });

/** Foam: n bubbles in a heap round (x, y), r px wide. It stands on what is below. grown 0..1 · keep(x, y) → false = there is nothing it could sit on */
export function foam(c, x, y, r, { n = 26, grown = 1, seed = 2, t = 0, flat: low = 0.6, keep = () => true, colours = ['#8fc6d0', '#dff1f2', '#ffffff'] } = {}) {
  if (grown <= 0) return;
  const random = prng(seed);
  const list = Array.from({ length: n }, () => { const a = random() * 6.283; const d = random() ** 0.6; return [d * Math.cos(a), low * d * Math.sin(a), (0.16 + 0.24 * random()) * (1.15 - 0.6 * d), random()]; }).filter(([u, v, , k]) => k < grown * 1.02 && keep(x + u * r, y + v * r));
  for (const pass of [0, 1]) for (const [u, v, s, k] of list) {
    const size = r * s * s2(clamp((grown - k) * 6 + 0.2)) * (1 + 0.05 * Math.sin(t * 3 + 9 * k));
    const [px, py] = [x + u * r, y + v * r];
    if (!pass) form(c, (q) => q.arc(px + 0.06 * r, py + 0.08 * r, size, 0, 7), colours[0]);
    else form(c, (q) => q.arc(px, py, size, 0, 7), colours[1], sh(px - size, py - size, px + 0.3 * size, py + 0.4 * size, colours[2], 0.95));
  }
}
/** One stroke of foam on the tiles, like a tally: (x, y) = its upper end, u 0..1 = drawn so far. It runs a little */
export function tally(c, x, y, h, u, { t = 0, seed = 1, lean = 0.05 } = {}) {
  if (u <= 0) return;
  const random = prng(seed * 31);
  const n = 15;
  for (const pass of [0, 1]) {
    const again = prng(seed * 31);
    for (let i = 0; i < n * u; i++) {
      const [dx, s] = [again() - 0.5, 0.075 + 0.045 * again()];
      const [px, py, r] = [x + h * (lean * (i / n) + 0.045 * dx), y + (h * i) / n, h * s];
      if (!pass) form(c, (q) => q.arc(px + 0.02 * h, py + 0.025 * h, r, 0, 7), rgba('#04323f', 0.55));
      else form(c, (q) => q.arc(px, py, r, 0, 7), '#dff1f2', sh(px - r, py - r, px + 0.4 * r, py + 0.4 * r, '#ffffff', 0.95));
    }
  }
  const drip = lin(0.62, 1, u); // it runs out of the lower end while the stroke is being finished
  if (drip > 0) { const run = h * 0.05 * (1 + 0.6 * Math.sin(t * 0.5 + seed)); const end = y + h * 0.95 * u; form(c, limb([[x + h * lean * u, end], [x + h * lean * u, end + (h * 0.07 + run) * drip]], [0.018 * h, 0.03 * h * (0.6 + 0.4 * drip)], 20), '#eefaf8'); }
}

// ── 1.09, 1.10: very near ──
export const NEAR = { tip: [628, 560], angle: 2.68, size: 400, floor: [1010, 868], cup: [772, 802] }; // cup = where the head of the brush stands in its holder
/** The holder of the brush next to the toilet. front false = the opening behind the brush, true = its wall in front of it */
function brushCup(c, front) {
  const [x, y0, y1] = [NEAR.cup[0], 694, 962];
  if (!front) {
    form(c, (q) => q.ellipse(x + 26, y1 - 2, 128, 15, 0, 0, 7), rgba(SEA.dark, 0.65));
    form(c, (q) => q.ellipse(x, y0, 92, 20, 0, 0, 7), '#d5ebec');
    return form(c, (q) => q.ellipse(x, y0 + 2, 80, 14, 0, 0, 7), '#0b4a5c');
  }
  form(c, (q) => { q.moveTo(x - 92, y0); q.bezierCurveTo(x - 92, y0 + 27, x + 92, y0 + 27, x + 92, y0); q.lineTo(x + 108, y1 - 18); q.quadraticCurveTo(x + 106, y1, x + 84, y1); q.lineTo(x - 84, y1); q.quadraticCurveTo(x - 106, y1, x - 108, y1 - 18); q.closePath(); },
    '#b4dade', sh(x - 116, 760, x + 40, 830, SEA.white, 0.95), sh(x + 122, 860, x - 10, 800, '#2f7f92', 0.8));
  form(c, (q) => { q.ellipse(x, y0, 92, 20, 0, 0, Math.PI); q.lineTo(x - 80, y0 + 2); q.ellipse(x, y0 + 2, 80, 14, 0, Math.PI, 0, true); q.closePath(); }, '#d5ebec'); // the near half of the rim: what stands in the holder is behind it
}
const NEAR_UP = 150; // so much wall is painted above the picture, the camera looks up when he lifts the brush out
const nearRoom = () => still('near room', (c) => {
  c.translate(0, NEAR_UP);
  tileWall(c, -160, -190, W + 160, 850, 260, (x, y) => 0.34 + 0.6 * Math.exp(-(((x - 700) / 760) ** 2) - ((y - 160) / 620) ** 2), { seed: 11 });
  form(c, rect(-160, 800, W + 160, 830), '#d8efec', sh(0, 834, 0, 806, SEA.shade, 0.9));
  form(c, rect(-160, 830, W + 160, H + 80), SEA.joint);
  const S = stage({ x: 0, h: 0.5, d: 1.7, yh: 620, f: 1500, cx: 960 });
  tileFloor(c, S, { x0: -3, x1: 3, z0: -0.85, z1: 1.85, size: 0.3, seed: 4, light: (x, z) => 0.3 + 0.6 * Math.exp(-(((x + 0.1) / 0.9) ** 2) - ((z - 0.2) / 1.2) ** 2) });
}, W, H + NEAR_UP);
/** Where the near bowl ends to the right, at the height y */
const BOWL_EDGE = [[210, 560], [300, 583], [400, 588], [500, 570], [600, 520], [660, 470], [716, 408]];
const bowlEdge = (y) => { const i = Math.max(1, BOWL_EDGE.findIndex(([edge]) => edge >= y)); const [a, b] = [BOWL_EDGE[i - 1], BOWL_EDGE[i]]; return mix(a[1], b[1], lin(a[0], b[0], y)); };
const nearBowl = () => still('near bowl', (c) => {
  const body = (q) => { q.moveTo(-80, 210); q.lineTo(560, 210); q.bezierCurveTo(612, 420, 560, 610, 408, 716); q.bezierCurveTo(300, 790, 330, 930, 372, 1064); q.lineTo(-80, 1064); q.closePath(); };
  form(c, (q) => q.ellipse(220, 1068, 330, 26, 0, 0, 7), rgba(SEA.dark, 0.7));
  form(c, body, '#a9d3d9', sh(-80, 300, 380, 500, '#e6f5f3', 0.85), sh(620, 700, 330, 560, '#3f93a6', 0.8), sh(200, 1100, 240, 760, '#2f7f92', 0.7));
  form(c, (q) => q.roundRect(-120, 118, 716, 100, 50), SEA.white, sh(0, 222, 0, 160, SEA.shade, 0.95), sh(600, 0, 430, 0, '#8cc3cd', 0.7));
}, 720, H);
/**
 * 1.09, 1.10. tip, angle = where the brush is · off = without head · loose · head = { x, y, angle, squash } the head on its own or null · heap 0..1 foam on the bowl · strokes = [0..1, …] tally on the wall · open 0..1 = the hand has not closed yet
 */
export function nearScrub(ctx, t, { tip = NEAR.tip, angle = NEAR.angle, off = false, loose = 0, head = null, heap = 0, strokes = [], open = 0, elbow = [900, -470], cam = { x: 0, y: 0, z: 1 }, bare = off }) {
  layer(ctx, cam, 0.8, (c) => {
    c.drawImage(nearRoom(), 0, -NEAR_UP);
    strokes.forEach((u, i) => tally(c, 1500 + i * 96, 420, 250, u, { t, seed: i + 1 }));
  });
  motes(ctx, t, [300, 0, 1500, 800], 22, '#f2fff6', 6);
  layer(ctx, cam, 1, (c) => {
    c.drawImage(nearBowl(), 0, 0);
    foam(c, 500, 548, 118, { n: 52, grown: heap, t, flat: 1.2, seed: 5, keep: (x, y) => x < bowlEdge(y) + 8 });
    const drip = (t * 0.35) % 1;
    const drop = s2(lin(0, 0.2, drip)) * (1 - s2(lin(0.8, 1, drip))) * s2(lin(0.35, 0.8, heap));
    if (drop > 0.02) form(c, limb([[444, 716 + 150 * drip ** 2], [436, 742 + 170 * drip ** 2]], [7 * drop, 13 * drop * (1 - 0.4 * drip)], 20), '#f2fbfa');
    const free = () => {
      form(c, (q) => q.ellipse(head.x + 10, NEAR.floor[1] + 74, 116 * head.near, 15 * head.near, 0, 0, 7), rgba(SEA.dark, 0.6 * head.near));
      looseHead(c, head.x, head.y, NEAR.size, head.angle);
    };
    const stands = !off && !head && tip[1] > 566 && Math.abs(tip[0] - NEAR.cup[0]) < 40; // the brush is still in its holder
    brushCup(c, false);
    if (!stands) brushCup(c, true);
    if (head) free();
    armBrush(c, tip, angle, NEAR.size, { off, bare, loose, open, elbow, light: '#f2ffe8' });
    if (stands) brushCup(c, true);
  });
}

// ── 1.11, 1.12: out of the bowl, up to him ──
export const HOLE = { x: 960, y: 430, r: 372 };
const bowlWall = () => still('bowl from inside', (c) => {
  const { x, y, r } = HOLE;
  c.drawImage(memo('s1a bowl shade', () => plate(W, H, (px, py) => { const d = Math.hypot(px - x, (py - y) * 1.05) / r; return clamp(1.02 - 0.42 * (d - 1) - 0.1 * Math.cos(Math.atan2(py - y, px - x) - 2.4)); }, [[0, '#0b4a5c'], [0.35, '#3f97a8'], [0.7, '#a5d7dc'], [1, '#f3fbf8']], { grain: 0.35, seed: 12 })), 0, 0);
  c.globalCompositeOperation = 'destination-out';
  form(c, (q) => q.arc(x, y, r, 0, 7), '#000');
});
const ceiling = () => still('ceiling', (c) => {
  tileWall(c, 480, -80, 1440, 900, 118, (x, y) => 0.55 + 0.4 * Math.exp(-(((x - 780) / 260) ** 2) - ((y - 230) / 240) ** 2), { seed: 21, tones: ['#0b4a5c', '#1f8b9d', '#7fd6d4'] });
  form(c, [[640, 60], [900, 40], [910, 300], [650, 320]], '#fff7d6', sh(640, 60, 760, 200, '#ffffff', 0.9));
  form(c, [[768, 44], [780, 44], [788, 316], [776, 316]], SEA.deep);
});
/** tip, angle, off, loose as in nearScrub · head = { x, y, size, angle } or null · him = how far he leans in 0..1 · strokes as before */
export function fromTheBowl(ctx, t, { tip, angle, yaw = 118, off = false, bare = off, loose = 0, head = null, strokes = [], him = 1, cam = { x: 0, y: 0, z: 1 }, size = 430 }) {
  const { x, y, r } = HOLE;
  layer(ctx, cam, 0.9, (c) => {
    inside(c, (q) => q.arc(x, y, r + 4, 0, 7), (q) => {
      q.drawImage(ceiling(), 0, 0);
      const h = 1750;
      const opts = { yaw: 14, turn: -0.1, nod: 0.12 + 0.05 * Math.sin(t * 1.3), tilt: 0.1, eyes: 1, l: 1, r: 0.3, shade: 0.85, light: '#fff3cf', far: 1500, eye: 500, t };
      giant(q, 905, 1985 + 260 * (1 - him), h, { ...opts, only: ['torso', 'head'] });
      orbIn(x, y, r * 1.08, '#0b4a5c', 0.7)(q);
    });
  });
  layer(ctx, cam, 1, (c) => {
    c.drawImage(bowlWall(), 0, 0);
    c.save();
    c.lineWidth = 34;
    c.strokeStyle = '#fbfffb';
    c.beginPath(); c.arc(x, y, r + 14, 0, 7); c.stroke();
    c.lineWidth = 7;
    c.strokeStyle = rgba('#5fa3b4', 0.8);
    c.beginPath(); c.arc(x, y, r + 34, 0, 7); c.stroke();
    c.restore();
    // light from the water under us plays on the wall
    c.save();
    c.globalCompositeOperation = 'screen';
    for (let i = 0; i < 7; i++) {
      const [a, d] = [i * 0.93 + 0.12 * Math.sin(t * 0.7 + i), r * (1.32 + 0.16 * (i % 3)) + 12 * Math.sin(t * 1.1 + 2 * i)];
      c.strokeStyle = rgba('#e9fff6', 0.22 + 0.12 * Math.sin(t * 1.7 + i));
      c.lineWidth = 9;
      c.beginPath();
      for (let k = 0; k <= 16; k++) { const b = a + (k / 16) * 0.62; const e = d + 14 * Math.sin(k * 0.9 + t * 1.6 + i); c.lineTo(x + e * Math.cos(b), y + e * Math.sin(b) * 0.98); }
      c.stroke();
    }
    c.restore();
    strokes.forEach((u, i) => tally(c, 372 + i * 78, 250, 190, u, { t, seed: i + 1 }));
    if (head && !head.front) looseHead(c, head.x, head.y, head.size, head.angle, { tilt: head.tilt ?? 20 });
    if (tip) armBrush(c, tip, angle, size, { yaw, off, bare, loose, elbow: [-160, -950], light: '#fff3cf', shade: 0.75 });
    if (head?.front) looseHead(c, head.x, head.y, head.size, head.angle, { tilt: head.tilt ?? 60 });
  });
}

// ── 1.13, 1.14: the lens lies on the tiles ──
const LOW_STAGE = () => memo('s1a flat stage', () => stage({ x: 0, h: 0.16, d: 1.2, yh: 668, f: 1150, cx: 960 }));
const flatRoom = () => still('flat room', (c) => {
  const S = LOW_STAGE();
  const far = S.pt(0, 0, 5.4)[1];
  tileWall(c, -100, far - 7 * 96 - 60, W + 100, far, 96, (x, y) => 0.3 + 0.6 * Math.exp(-(((x - 640) / 420) ** 2) - ((y - 200) / 500) ** 2), { seed: 15 });
  form(c, rect(-100, far - 16, W + 100, far + 2), '#d8efec', sh(0, far, 0, far - 12, SEA.shade, 0.9));
  tileFloor(c, S, { x0: -6.3, x1: 6.3, z0: -0.9, z1: 5.4, size: 0.3, seed: 3, light: (x, z) => 0.22 + 0.72 * Math.exp(-(((x + 0.35) / 0.75) ** 2) - ((z - 1.6) / 2.2) ** 2) });
  // what stands far behind: the toilet and the washbasin on its column
  form(c, [[470, -20], [820, -20], [1000, far + 60], [330, far + 60]], null, sh(640, -40, 640, far + 60, '#fff3c8', 0.4));
  // the washbasin reaches up to his elbow, no higher. It stands so far to the right that the white handle never crosses it
  const foot = far + 34;
  scaled(c, 1826, foot, 0.54, (b) => {
    b.translate(-1664, -foot);
    const basin = (q) => { q.moveTo(1500, 250); q.lineTo(1830, 250); q.bezierCurveTo(1826, 330, 1740, 356, 1704, 362); q.lineTo(1690, foot); q.lineTo(1632, foot); q.lineTo(1622, 362); q.bezierCurveTo(1580, 356, 1506, 330, 1500, 250); q.closePath(); };
    form(b, (q) => q.ellipse(1664, foot, 110, 10, 0, 0, 7), rgba(SEA.dark, 0.6));
    form(b, basin, '#b9dcdf', sh(1490, 300, 1640, 330, SEA.white, 0.95), sh(1840, 400, 1690, 360, '#2f7f92', 0.8));
    form(b, (q) => q.roundRect(1484, 226, 362, 34, 17), SEA.white, sh(0, 262, 0, 240, SEA.shade, 0.9));
  });
  toilet(c, 330, far + 44, 0.31);
});
/** The way of the head over the floor, u 0..1: [x px, y px, size, angle] */
export function rolling(u) {
  const S = LOW_STAGE();
  const z = mix(4.3, -0.3, u);
  const X = mix(-0.58, 0.47, u) + 0.1 * Math.sin(Math.PI * u);
  const k = S.k(z);
  const r = 0.104;
  const [x, y] = S.pt(X, r, z);
  return { x, y, size: (k * 2 * r) / (HEAD_SIZE * 0.78), ground: S.pt(X, 0, z)[1], turn: mix(9.6, 0, u) };
}
/** roll 0..1 = how far the head has come · drop = null or { from: [x, y, size, angle], u }: it still falls from the handle, u 0..1 · hop = how high it jumps off the floor, in sizes · him = options of giant() for the one behind, x and h px · poke = null or { tip, angle, off, loose, size } the big hand · strokes on the wall */
export function onTheTiles(ctx, t, { roll = 1, drop = null, hop = 0, wob = 0, him, poke = null, strokes = [], cam = { x: 0, y: 0, z: 1 } }) {
  const far = LOW_STAGE().pt(0, 0, 5.4)[1];
  layer(ctx, cam, 0.8, (c) => {
    c.drawImage(flatRoom(), 0, 0);
    strokes.forEach((u, i) => tally(c, 1130 + i * 66, 190, 170, u, { t, seed: i + 1 }));
    motes(c, t, [420, 40, 960, far], 22, '#fff6d8', 9);
  });
  layer(ctx, cam, 1, (c) => {
    if (roll !== null) {
      const at = rolling(roll);
      const near = drop ? drop.u ** 2 : 1; // the shadow waits for it on the floor
      form(c, (q) => q.ellipse(at.x + 0.06 * at.size, at.ground + 0.012 * at.size, 0.3 * at.size, 0.03 * at.size, 0, 0, 7), rgba(SEA.dark, 0.7 * near * (1 - 1.2 * hop)));
    }
    const { x, y, h, near = 0, ...pose } = him;
    if (near < 0.6) form(c, (q) => q.ellipse(x + 40, y + 4, 0.24 * h, 0.016 * h, 0, 0, 7), rgba(SEA.dark, 0.65 * (1 - near / 0.6)));
    if (poke) armBrush(c, poke.tip, poke.angle, poke.size, { off: poke.off, bare: poke.off, loose: poke.loose, yaw: 180, elbow: poke.elbow, light: '#fff3cf', l: 1, r: 0.3 });
    giant(c, x, y, h, { t, l: 1, r: 0.35, shade: 0.55, light: '#fff3cf', eyes: 1, ...pose });
    if (roll !== null) {
      const at = rolling(roll);
      const angle = at.turn + wob + REST;
      if (drop) { const [x0, y0, size, turned] = drop.from; looseHead(c, mix(x0, at.x, drop.u), mix(y0, at.y, drop.u ** 2), mix(size, at.size, drop.u), mix(turned, angle, drop.u)); }
      else looseHead(c, at.x, at.y - hop * at.size, at.size, angle);
    }
  });
}
export const REST = 0.6; // radians: the head lies with its socket up to the left

// ── 1.15, 1.16: the wet stone ──
// We look over his arm: the stone lies before us, its far edge at EDGE_Y, the near one at RIM_Y. He wipes it in two strokes, the far one to the left, the near one back.
const [EDGE_Y, RIM_Y] = [168, 986];
const [FAR_Y, NEAR_Y] = [338, 752]; // the middle of the two strokes
const nearer = (y) => mix(1, 1.22, lin(FAR_Y, NEAR_Y, y)); // what lies nearer is bigger
/** Where the cloth is: u 0..1 the far stroke from right to left, 1..2 round the corner, 2..3 the near one back to the right */
export function sweepAt(u) {
  const [a, b, c] = [clamp(u), clamp(u - 1), clamp(u - 2)];
  return { x: 1712 - 1480 * a + 1452 * c, y: mix(FAR_Y, NEAR_Y, b) + 26 * Math.sin(Math.PI * a) - 16 * Math.sin(Math.PI * c) };
}
const nearEnd = (u) => sweepAt(u).x + 300 * s2(lin(2.8, 3, u)); // so far the near stroke is wet, at last also what lies under the cloth
const hem = (x) => 518 + 6 * Math.sin(x / 90) + 4 * Math.sin(x / 37 + 1); // the lower edge of the far stroke
const wetPath = (u) => (q) => {
  if (u <= 0) return;
  const at = sweepAt(u);
  const x0 = u < 1 ? at.x : -360;
  q.moveTo(x0, EDGE_Y + 110); q.quadraticCurveTo(x0 + 30, EDGE_Y + 10, x0 + 230, EDGE_Y); q.lineTo(W + 260, EDGE_Y); // round, like the corner of the cloth that lies there
  for (let x = W + 260; x >= x0; x -= 40) q.lineTo(x, hem(x));
  q.closePath();
  if (u > 1) q.rect(-80, 480, 80 + sweepAt(1).x, Math.max(0, Math.min(RIM_Y - 5, at.y + 30) - 480));
  if (u > 2) q.rect(-80, 480, 80 + nearEnd(u), RIM_Y - 485);
};
const dryStone = () => still('dry stone', (c) => {
  const lamp = (x, y) => Math.exp(-(((x - 1400) / 560) ** 2) - ((y - EDGE_Y) / 330) ** 2);
  c.drawImage(memo('s1a stone', () => plate(W, H, (x, y) => clamp(0.3 + 0.42 * lamp(x, y) + 0.13 * lin(EDGE_Y, H, y) + 0.05 * Math.sin(x / 190 + y / 60) * Math.sin(y / 38 - x / 330)), [[0, '#10185a'], [0.35, '#1f2a7c'], [0.6, '#4b459a'], [1, '#c48a86']], { grain: 0.4, seed: 31 })), 0, EDGE_Y, W, H, 0, EDGE_Y, W, H);
  const random = prng(44);
  for (let i = 0; i < 5200; i++) { // the grain of the stone, fine and close, so it is no night sky
    const v = random() ** 0.8;
    const [x, y, r] = [random() * W, mix(EDGE_Y + 6, RIM_Y, v), mix(1, 3.4, v)];
    form(c, (q) => q.ellipse(x, y, r * (0.7 + random()), r * 0.5, 0, 0, 7), random() < 0.62 ? rgba('#0b1148', 0.34) : rgba('#5b64b8', 0.26));
  }
  form(c, rect(0, EDGE_Y - 1, W, EDGE_Y + 5), '#ffcf8f', sh(200, 0, 1150, 0, '#3f4aa8', 0.95), sh(W, 0, 1560, 0, '#6b5aa8', 0.8));
  form(c, rect(0, RIM_Y, W, H), '#0c1248', sh(0, H, 0, RIM_Y, '#1a2370', 0.5));
  form(c, rect(0, RIM_Y - 5, W, RIM_Y + 9), '#8f97de', sh(0, RIM_Y + 12, 0, RIM_Y, '#3a449e', 0.9), sh(0, 0, 700, 0, '#4a55b4', 0.8));
});
/** The door behind the stone and who watches in it, from the edge of the stone upwards. x 210, y 480 of this page = the middle of the door at the edge. heart 0..1 = the hand comes up to it */
const WATCHER = dress(['#5a3f96', '#ffe0a0', '#2b1d58'], 'light', { hair: '#2a1a3c' });
const backDoor = (t, heart) => freeze(onPage('back door', (c) => {
  form(c, rect(60, 0, 360, 480), '#ffdf9a', sh(60, 0, 240, 0, '#fff6d8', 0.9), sh(0, 0, 0, 240, '#f0a352', 0.6));
  for (const [a, b] of [[46, 64], [356, 374]]) form(c, rect(a, 0, b, 480), '#7a4a6a', sh(a, 0, b, 0, '#ffcf8f', 0.4));
  form(c, rect(46, 0, 374, 16), '#7a4a6a');
  inside(c, rect(64, 16, 356, 480), (q) => {
    const h = 612;
    const k = h / 1000;
    const [x, y] = [216, 480 + 0.475 * h];
    personF(q, x, y, h, { t, look: WATCHER, hair: 'bob', arms: 'none', lean: 10 * heart, turn: -0.35 + 0.2 * heart, nod: -0.3 - 0.25 * heart, l: 1, r: 0.8, shade: 0.9 });
    scaled(q, x + 10 * heart * k, y, k, (e) => { // one arm hangs, the other hand comes up to the heart
      const [coat, lit, dark] = WATCHER.coat;
      form(e, limb([[98, -768], [140, -606], [134, -466]], [47, 45, 32]), coat, sh(40, -640, 160, -640, dark, 0.8), sh(196, 0, 150, 0, lit, 0.8));
      const v = s2(heart);
      const palm = [mix(-136, 26, v), mix(-446, -704, v)];
      form(e, (z) => z.ellipse(palm[0] + 16 * v, palm[1], mix(26, 46, v), mix(42, 25, v), -0.16 * v, 0, 7), WATCHER.skin[0], sh(palm[0] - 60, 0, palm[0], 0, WATCHER.skin[1], 0.6));
      const [upper, lower] = [[[-98, -768], [mix(-140, -170, v), mix(-606, -588, v)]], [[mix(-140, -170, v), mix(-606, -588, v)], [mix(-134, -30, v), mix(-470, -696, v)]]];
      form(e, limb([0.5, 1].map((share) => [mix(lower[0][0], lower[1][0], share) + 14 * v, mix(lower[0][1], lower[1][1], share) + 24 * v]), [36, 34]), rgba('#150b34', 0.75 * v)); // its shadow on the coat
      form(e, limb(upper, [47, 46]), coat, sh(-215, 0, -150, 0, lit, 0.8), sh(-60, -640, -130, -640, dark, 0.6));
      form(e, limb(lower, [46, 33]), mixHex(coat, lit, 0.16 * v), sh(-215, 0, -150, 0, lit, 0.8), sh(-120, -740, -90, -640, lit, 0.75 * v));
    });
  });
}, 420, 490));
/** The same stone under water: dark and shining, the door stands in it upside down. stir 0..1 = how much the water still moves */
function wetStone(c, t, { heart = 0, stir = 0 }) {
  form(c, rect(-80, EDGE_Y, W + 80, RIM_Y), '#2f4cc2', sh(0, EDGE_Y, 0, 760, '#e9b184', 0.5), orb(1400, 300, 560, '#ffc877', 0.85), sh(0, RIM_Y + 40, 0, 620, '#1c2f9a', 0.8));
  const page = backDoor(t, heart);
  const rows = 60;
  for (let i = 0; i < rows; i++) { // still water, not quite
    const [y, h] = [i * 8, 8];
    const wave = (0.8 + y / 130 + 9 * stir * (0.3 + y / 480)) * Math.sin(y / (24 + y / 14) - t * 2.1) + (y / 190) * Math.sin(y / 13 + t * 2.6);
    c.save();
    c.globalAlpha *= 0.96 * (1 - lin(400, 480, y)) ** 0.6;
    c.translate(0, EDGE_Y + 4 + y + h + 0.6); c.scale(1, -1);
    c.drawImage(page, 30, 480 - y - h, 360, h, 1220 + wave, 0, 360, h + 0.8);
    c.restore();
  }
  for (const [x, y, w, a] of [[420, 262, 330, 0.5], [960, 318, 240, 0.4], [250, 430, 420, 0.35], [830, 470, 300, 0.35], [1700, 420, 200, 0.4], [1010, 664, 240, 0.25], [1620, 610, 260, 0.3], [560, 610, 380, 0.25]]) { // where the light glances off
    form(c, limb([[x - w / 2, y], [x + 8 * Math.sin(t * 1.1 + x), y - 2], [x + w / 2, y]], [0.4, 3.2, 0.4], 30), rgba('#fff3d2', a));
  }
}
/** The cloth that hangs out of his fist, and the same one flat under his hand: seventeen places of its hem, in lengths of the hand */
const HANGS = [[-0.15, -0.06], [-0.2, -0.17], [-0.12, -0.24], [0.0, -0.2], [0.08, -0.25], [0.16, -0.17], [0.15, 0.02], [0.16, 0.24], [0.25, 0.44], [0.3, 0.62], [0.15, 0.62], [0.03, 0.55], [-0.05, 0.74], [-0.2, 0.86], [-0.27, 0.7], [-0.2, 0.44], [-0.19, 0.18]];
const LIES = [[-0.44, -0.24], [-0.32, -0.4], [-0.1, -0.43], [0.12, -0.4], [0.34, -0.43], [0.52, -0.33], [0.62, -0.12], [0.6, 0.1], [0.62, 0.28], [0.48, 0.41], [0.3, 0.38], [0.12, 0.43], [-0.1, 0.4], [-0.3, 0.44], [-0.5, 0.36], [-0.6, 0.14], [-0.54, -0.06]];
const STRIPED = [7, 15]; // this part of the hem has two woven stripes
const FOLD_HANGS = [[[-0.08, 0.1], [-0.14, 0.4], [-0.14, 0.74]], [[0.0, 0.12], [-0.06, 0.36], [-0.03, 0.56]], [[0.08, 0.1], [0.08, 0.32], [0.2, 0.55]]];
const FOLD_LIES = [[[-0.4, 0.18], [-0.1, 0.26], [0.28, 0.2]], [[-0.38, -0.2], [0.06, -0.12], [0.44, -0.24]], [[0.1, 0.34], [0.34, 0.22], [0.52, 0.02]]];
function wipingCloth(c, x, y, size, lies, t, { drag = 0, lift = 0, squeeze = 0 }) {
  const [base, lit, dark] = ['#d9e2f7', '#ffffff', '#6a7fd0'];
  const place = ([u, v], i, a) => { // the hem flutters while it hangs, and stays behind while it is drawn along
    const [free, flat] = [(1 - lies) * clamp(v), lies * clamp(0.5 + 0.8 * u * Math.sign(drag || 1))];
    return [x + size * (u * (1 - 0.12 * squeeze * (1 - lies)) + free * 0.03 * Math.sin(t * 7 + 1.3 * a) - 0.14 * drag * flat), y + size * (v + 0.012 * Math.sin(t * 6 + 2 * a) * (1 - 0.5 * lies))];
  };
  const both = (from, to, a = 0) => from.map((p, i) => place([mix(p[0], to[i][0], lies), mix(p[1], to[i][1], lies)], i, i + a));
  const line = both(HANGS, LIES);
  const path = (dx = 0, dy = 0) => (q) => blob(q, line.map(([px, py]) => [px + dx, py + dy]), { k: 0.42 });
  if (lies > 0.3) form(c, path(5 + 10 * lift, 10 + 34 * lift), rgba('#080d3a', 0.5 * lin(0.3, 1, lies)));
  const w = size * mix(0.3, 0.62, lies);
  form(c, path(), base, sh(x + w, y - 0.3 * size, x + 0.1 * w, y, lit, 0.9), sh(x - 1.05 * w, y + 0.4 * size, x - 0.15 * w, y + 0.1 * size, dark, 0.75), lies < 0.9 && sh(x, y - 0.05 * size, x, y + 0.34 * size, dark, 0.7 * (1 - lies)), (q) => {
    const middle = [mix(-0.02, 0.02, lies), mix(0.42, 0, lies)];
    for (const [inset, wide] of [[0.16, 0.03], [0.25, 0.013]]) { // the two woven stripes along its lower hem
      const row = both(HANGS, LIES).slice(...STRIPED).map(([px, py]) => [mix(px, x + middle[0] * size, inset), mix(py, y + middle[1] * size, inset)]);
      form(q, limb(spline(row, 40), Array(40).fill(0.5 * wide * size), 80), '#4a6fe0', sh(x - w, y + 0.4 * size, x, y, '#2c479f', 0.6));
    }
    FOLD_HANGS.forEach((fold, i) => form(q, limb(both(fold, FOLD_LIES[i], 5 * i), [0.012 * size, 0.026 * size, 0.004 * size], 30), rgba(dark, 0.62)));
    if (lies > 0.5) form(q, limb([[x + 0.1 * size, y + 0.34 * size], [x + 0.03 * size, y + 0.1 * size], [x - 0.09 * size, y - 0.17 * size]], [0.15 * size, 0.23 * size, 0.2 * size], 40), rgba('#4256b0', 0.42 * lin(0.5, 1, lies)));
  });
}
// Water out of the fist: each drop flies in an arc and lands on the stone
const PUDDLE = [872, 884];
const FIST = { x: 880, y: 410, size: 559 }; // where he wrings the cloth
const drops = () => memo('s1a drops', () => {
  const random = prng(77);
  const { x, y, size } = FIST;
  return Array.from({ length: 96 }, (_, i) => {
    const [born, side, push, r, depth] = [0.75 * random() ** 1.6, random(), 0.4 + 0.8 * random(), 3.5 + 7.5 * random() ** 2, random()];
    const runs = i % 3 === 0; // every third one just falls from the corner of the cloth
    const angle = mix(-2.75, -0.35, side);
    const [vx, vy] = runs ? [30 * (side - 0.5), 60] : [Math.cos(angle) * 620 * push, Math.sin(angle) * 330 * push];
    const [x0, y0] = runs ? [x + mix(-0.16, 0.24, side) * size, y + mix(0.82, 0.58, side) * size] : [x + mix(-0.2, 0.2, side) * size, y + 0.08 * size * (random() - 0.5)];
    const floor = Math.max(y0 + 20, PUDDLE[1] - 46 + 84 * depth);
    const lands = (-vy + Math.sqrt(vy * vy + 2 * 2400 * (floor - y0))) / 2400;
    const at_ = (s) => [x0 + vx * s, y0 + vy * s + 1200 * s * s];
    const [px] = at_(lands);
    return { born, r, floor, lands, at_, px };
  });
});
/** The drops that still fly, v = seconds since he squeezed */
function water(c, v) {
  for (const { born, r, lands, at_ } of drops()) {
    const w = v - born;
    if (w < 0 || w >= lands) continue;
    const [[bx, by], [px, py]] = [at_(Math.max(0, w - 0.04)), at_(w)];
    form(c, limb([[bx, by], [px, py]], [0.3 * r, r], 14), '#bcd2ff', sh(px + r, py - r, px - 0.4 * r, py, '#ffffff', 0.9));
  }
}
/** What has come down leaves a wet spot on the dry stone, the puddle grows over it */
function wetSpots(c, v) {
  for (const { born, r, floor, lands, px } of drops()) {
    const wide = 2.3 * r * xo(lin(0, 0.18, v - born - lands));
    if (wide > 0) form(c, (q) => q.ellipse(px, floor, wide, 0.32 * wide, 0, 0, 7), '#3553c8', sh(px + wide, floor - 0.3 * wide, px - 0.4 * wide, floor, '#a9c0ff', 0.6));
  }
}
/** In the puddle it makes a ring */
function rings(c, v) {
  for (const { born, r, floor, lands, px } of drops()) {
    const u = (v - born - lands) / 0.45;
    if (u <= 0 || u >= 1) continue;
    c.save();
    c.globalAlpha *= 0.9 * (1 - u);
    c.strokeStyle = '#dbe6ff'; c.lineWidth = 3 * (1 - 0.6 * u); c.beginPath(); c.ellipse(px, floor, 6 + 9 * r * xo(u), (6 + 9 * r * xo(u)) * 0.3, 0, 0, 7); c.stroke();
    c.restore();
  }
}
function puddle(c, grown, inIt) {
  if (grown <= 0) return;
  const [x, y] = PUDDLE;
  const points = [[-1, 0.2], [-0.94, -0.45], [-0.55, -0.72], [-0.16, -0.62], [0.2, -0.95], [0.7, -0.88], [0.98, -0.35], [0.94, 0.3], [0.6, 0.58], [0.3, 0.92], [-0.2, 0.98], [-0.62, 0.7]].map(([u, v]) => [x + u * 318 * grown, y + v * 60 * grown]);
  form(c, (q) => blob(q, points, { k: 0.42 }), '#3553c8', sh(x + 330, y - 70, x - 60, y, '#ffcf98', 0.7), sh(x - 330, y + 60, x - 40, y, '#2440ae', 0.8));
  inside(c, (q) => blob(q, points, { k: 0.42 }), inIt);
  c.save(); c.strokeStyle = rgba('#fff0cc', 0.75); c.lineWidth = 3; c.beginPath(); blob(c, points, { k: 0.42 }); c.stroke(); c.restore();
}
/**
 * 1.15, 1.16. clench 0..1 = the hand closes, lies 0..1 = the cloth hangs from the fist … lies flat on the stone under the hand, gush = seconds since the water shot out
 * hand = [x, y] and lift 0..1 = where it is, u 0..3 = how far he has wiped, see sweepAt() · heart, stir = see wetStone() · quote(c) = what stands in the wet
 */
export function wetSlab(ctx, t, { clench = 1, lies = 0, gush = -1, u = 0, place = [880, 480], drag = 0, lift = 0, heart = 0, stir = 0, quote, cam }) {
  layer(ctx, cam, 0.8, (c) => { // the wall behind and the lit door
    form(c, rect(-120, -80, W + 120, EDGE_Y + 30), '#2a1f5e', orb(1400, EDGE_Y, 560, '#f0a352', 0.95), sh(0, 0, 760, 0, '#0f1754', 0.9));
    c.drawImage(backDoor(t, heart), 30, 480 - 250, 360, 254, 1220, EDGE_Y - 250, 360, 254);
  });
  layer(ctx, cam, 1, (c) => {
    c.drawImage(dryStone(), 0, EDGE_Y - 1, W, H - EDGE_Y + 1, 0, EDGE_Y - 1, W, H - EDGE_Y + 1);
    if (gush > 0) wetSpots(c, gush);
    puddle(c, gush > 0 ? xo(lin(0.05, 1.1, gush)) : 0, (q) => rings(q, gush));
    if (u > 0) {
      inside(c, wetPath(u), (q) => { wetStone(q, t, { heart, stir }); quote?.(q); });
      c.save(); // where the wet ends it has a skin with a bright edge
      c.strokeStyle = rgba('#fff0cc', 0.8); c.lineWidth = 4; c.beginPath();
      const from = u > 2 ? nearEnd(u) : sweepAt(Math.min(u, 1)).x;
      for (let x = from; x <= W + 60; x += 30) c.lineTo(x, hem(x));
      c.stroke(); c.restore();
    }
    const [x, y] = place;
    const size = 430 * mix(1.3, nearer(y), lies); // the fist is held up, nearer to us
    wipingCloth(c, x, y, size, lies, t, { drag, lift, squeeze: clench });
    if (gush > 0) water(c, gush);
    const flat = lies;
    hand(c, x, y - 18 * lift, size, {
      kind: 'robot', pose: { ...mixPose(ROBOT.pat, ROBOT.fist, clamp(clench)), ...towardsUs(mix(118, 176, flat)) }, yaw: mix(118, 176, flat), pitch: mix(0, -34, flat), roll: mix(-36, -24, flat) + 10 * drag,
      elbow: [mix(x + 610, 0.83 * x + 470, flat), mix(y + 900, Math.max(1190, y + 560), flat)], l: 0.45, r: 0.75, top: 0.9, under: 0.1, shade: 0.75, light: '#ffd79a',
    });
  });
}

// ── 1.17 to 1.19: nobody hugs a machine like that ──
const BLUEWALL = ['#1a349e', '#2f5bd6', '#8fb0ff'];
const hugRoom = (warmed) => still(`hug room ${warmed}`, (c) => {
  const lamp = (x, y) => Math.exp(-(((x - 1330) / 620) ** 2) - ((y - 460) / 430) ** 2);
  tileWall(c, -60, -40, W + 60, 872, 114, (x, y) => (warmed ? 0.25 + 0.75 * lamp(x, y) : 0.34 + 0.32 * Math.exp(-(((x - 500) / 620) ** 2) - ((y - 330) / 460) ** 2)), { seed: 41, tones: warmed ? ['#5a3f8a', '#d08a3e', '#ffdc94'] : BLUEWALL, joint: warmed ? '#3a2a6e' : '#112272' });
  if (!warmed) { // a window stands to the left of us, its four panes of light lie on the wall beside the machine. The warm light puts them out, tile by tile
    c.save();
    c.globalCompositeOperation = 'screen';
    for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) {
      const at_ = (u, v) => { const [p, q] = [(i + u) / 2, (j + v) / 2]; return [712 + 250 * p + 104 * q, 150 - 34 * p + 400 * q]; };
      form(c, [at_(0.05, 0.04), at_(0.95, 0.04), at_(0.95, 0.96), at_(0.05, 0.96)], '#2f4f9f', sh(...at_(0, 0), ...at_(1, 1.2), '#8fb0ff', 0.45));
    }
    c.restore();
  }
  form(c, rect(-60, 860, W + 60, 880), warmed ? '#ffe6b0' : '#c9d8ff');
  form(c, rect(-60, 880, W + 60, H + 40), warmed ? '#6a4a8a' : '#1b338f', sh(0, 880, 0, 1010, warmed ? '#e0a050' : '#4a72e6', 0.8));
}, W, H);
/** The warm light starts at the one who tries and goes from tile to tile. u 0..1 → how warm it is at x, y */
const warmAt = (x, y, u) => (u <= 0 ? 0 : u >= 1 ? 1 : s2(clamp((u * 1980 - Math.hypot(x - 1330, 1.1 * (y - 560))) / 440)));
/** Paints the warm picture over the cold one, cell by cell */
function warmCells(c, u, [x0, y0, x1, y1], [w, h], draw) {
  for (let y = y0; y < y1; y += h) for (let x = x0; x < x1; x += w) {
    const v = warmAt(x + w / 2, y + h / 2, u);
    if (v <= 0) continue;
    c.save(); c.globalAlpha *= v; draw(c, x, y, Math.min(w, x1 - x), Math.min(h, y1 - y)); c.restore();
  }
}
const mixLook = (colour, look, u) => (typeof look === 'string' ? mixHex(colour, look, u) : Array.isArray(look) ? look.map((one) => mixLook(colour, one, u)) : typeof look === 'object' ? Object.fromEntries(Object.entries(look).map(([key, one]) => [key, mixLook(colour, one, u)])) : look);
const TRIES = dress(['#3d2b7c', '#ffd98a', '#1b1146'], 'light', { hair: '#1b1140' });
/** The slope of tiles: they come out of the wall one after the other, u 0..1 */
export const SLOPE = [[900, 880], [1010, 868], [1720, 470], [1990, 330]];
export const slopeAt = (x) => (x < 1010 ? mix(880, 868, lin(900, 1010, x)) : 868 - ((x - 1010) / 710) * 398);
function slope(c, u, warmed) {
  if (u <= 0) return;
  const size = 82;
  const angle = Math.atan2(-398, 710);
  const [cold, warm_] = [['#6f95f2', '#e6eeff', '#2443ad'], ['#c98440', '#fff0c4', '#8a4f6a']];
  const edge = mix(1000, 2000, u);
  const hill = (low) => [[1012, low], [1012, slopeAt(1012)], [Math.max(1012, edge), slopeAt(Math.max(1012, edge))], [Math.max(1012, edge), low]];
  form(c, hill(880), mixHex(cold[2], cold[0], 0.35), sh(1200, 880, 1500, 500, cold[2], 0.9));
  if (warmed > 0) inside(c, hill(882), (q) => { q.fillStyle = '#99594f'; warmCells(q, warmed, [1000, 320, edge, 884], [24, 40], (e, x, y, w, h) => e.fillRect(x, y, w + 0.6, h + 0.6)); });
  for (let i = 0; i < 15; i++) {
    const v = clamp(u * 16 - i);
    if (v <= 0) break;
    const x = 1010 + i * size * Math.cos(angle);
    const colours = cold.map((one, k) => mixHex(one, warm_[k], step16(warmAt(x, slopeAt(x), warmed))));
    inside(c, rect(900, -200, 2 * W, 880), (z) => scaled(z, x, slopeAt(x) + 26 * (1 - xo(v)), 1, (q) => form(q, (e) => e.roundRect(2, 0, size - 4, 30, 5), colours[0], sh(0, 0, 0, 22, colours[1], 0.95), sh(0, 32, 0, 14, colours[2], 0.6)), angle)); // the lowest one stands in the floor
  }
}
/** You hug the machine: cheek on its lid, one arm over it, the other hand strokes its door. gone 0..1 = you let go, step back and stand there */
function hugger(c, t, gone, warmed, box, machine) {
  const [k, foot] = [0.64, 912];
  const x = mix(352, 236, s2(gone));
  const bow = 0.62 * (1 - s2(lin(0, 0.8, gone)));
  const me = { t, ...WHO.you, l: 0.7, r: mix(0.5, 1, warmed), shade: 0.55, arms: 'none', bow, turn: mix(0.32, 1, s2(gone)), nod: mix(-0.35, 0.25, s2(gone)), ph: -0.28 * s2(gone), amp: 0.55 * Math.sin(Math.PI * gone) };
  const flat = memo('s1a flat you', () => flatLook('#0b1650'));
  for (const [name, e, colour, a] of [['cold', [0.42, 0.17], '#0b1650', 0.62 * (1 - s2(lin(0.45, 0.95, warmed)))], ['warm', [-0.5, 0.17], '#2a1550', 0.62 * s2(lin(0.5, 1, warmed))]]) {
    shadows(c, `hug ${name}`, (q) => { form(q, boxShadow(box, 480, e), '#000'); lying(q, x, foot, e, (z) => personS(z, 0, 0, 640, { ...me, look: flat, l: 0, r: 0, shade: 0 })); }, colour, a);
  }
  machine();
  const [coat, lit, dark] = WHO.you.look.coat;
  const on = ([u, v]) => { const [cos, sin] = [Math.cos(bow), Math.sin(bow)]; return [x + k * (u * cos - (v + 502) * sin), foot + k * (-502 + u * sin + (v + 502) * cos)]; }; // a place on the upper body, in the units of the figure
  const give = s2(lin(0.1, 1, gone));
  const stroke = Math.sin(t * 4.2) * (1 - gone);
  const at_ = (hug, rest) => { const [a, b] = [hug, on(rest)]; return [mix(a[0], b[0], give), mix(a[1], b[1], give)]; };
  const arm = (joints, radii, near) => form(c, limb(joints, radii.map((r) => r * k)), near ? coat : dark, near && sh(joints[1][0] + 10, joints[1][1] + 40, joints[1][0] - 4, joints[1][1] + 4, dark, 0.6), near && sh(joints[0][0], joints[0][1] - 34, joints[1][0], joints[1][1] + 2, lit, 0.75));
  const palm = (from, to, light = 1) => handShape(c, light ? WHO.you.look : { ...WHO.you.look, skin: [mixHex(WHO.you.look.skin[0], WHO.you.look.skin[2], 0.5), WHO.you.look.skin[0], WHO.you.look.skin[2]] }, to[0] + 9 * Math.cos(Math.atan2(to[1] - from[1], to[0] - from[0])), to[1] + 9 * Math.sin(Math.atan2(to[1] - from[1], to[0] - from[0])), Math.atan2(to[1] - from[1], to[0] - from[0]), 1, 0.74);
  const far = [on([14, -764]), at_([536, 404], [-6, -613]), at_([632, 398], [22, -481])]; // over the lid
  palm(far[1], far[2], 0);
  arm(far, [42, 38, 28], false);
  personS(c, x, foot, 640, me);
  const near = [on([-10, -762]), at_([506, 545 + 6 * stroke], [-12, -613]), at_([600, 616 + 24 * stroke], [8, -481])];
  palm(near[1], near[2]);
  arm(near, [50, 46, 29], true);
}
/**
 * 1.17 to 1.19. let 0..1 = you have let go and turn to it · beep 0..1 · ooze 0..1 = foam out of the seal · strokes = tally · rise 0..1 = the strokes become somebody who pushes · way 0..1 = how far up · warm 0..1 = the light goes on
 */
export function hugAndHill(ctx, t, { let: gone = 0, beep = 0, ooze = 0, strokes = [], slopes = 0, rise = 0, way = 0, warm: warmed = 0, cam }) {
  layer(ctx, cam, 0.9, (c) => {
    c.drawImage(hugRoom(false), 0, 0);
    if (warmed > 0) {
      const page = hugRoom(true);
      warmCells(c, warmed, [-60, -40, W, 872], [114, 114], (q, x, y, w, h) => { const [a, b] = [Math.max(0, x), Math.max(0, y)]; if (x + w > a && y + h > b) q.drawImage(page, a, b, x + w - a, y + h - b, a, b, x + w - a, y + h - b); });
      warmCells(c, warmed, [0, 860, W, H], [20, 220], (q, x, y, w, h) => q.drawImage(page, x, y, w, h, x, y, w, h));
    }
  });
  layer(ctx, cam, 1, (c) => {
    // the machine and you
    const [mx, my, mh] = [560, 902, 480];
    const crawl = lin(0.25, 1, ooze);
    const onFloor = (i) => foam(c, mx + 70 + i * 74, my - 4 - 8 * (i % 2), 62, { n: 15, grown: lin(0.3 + i * 0.09, 0.5 + i * 0.09, crawl), t, flat: 0.42, seed: 10 + i, colours: ['#7f97e0', '#dfe7ff', '#ffffff'] });
    hugger(c, t, gone, warmed, cornersOf(mx, my, mh, 0.16), () => {
      dishwasher(c, mx, my, mh, { yaw: 0.16, l: 1, r: warmed, screen: (q) => type(q, 'END', 0, 15, { size: 45, font: 'sans', weight: 700, sp: 3, align: 'center', color: mixHex('#2f63b8', P.c1, step16(0.35 + 0.65 * beep)) }) });
      foam(c, mx - 28, my - 338, 60 + 120 * lin(0, 0.5, ooze), { n: 34, grown: lin(0, 0.5, ooze), t, flat: 0.17, seed: 7, colours: ['#7f97e0', '#dfe7ff', '#ffffff'] });
      if (crawl > 0) {
        foam(c, mx + 40, my - 210, 90, { n: 24, grown: lin(0, 0.4, crawl), t, flat: 1.7, seed: 8, colours: ['#7f97e0', '#dfe7ff', '#ffffff'] });
        for (let i = 0; i < 5; i++) onFloor(i);
      }
    });
    // foam on the wall, then the one who tries
    slope(c, slopes, warmed);
    if (crawl > 0) [5, 6].forEach(onFloor); // it reaches the foot of the slope and lies before it
    strokes.forEach((u, i) => { if (rise < 0.98) scaled(c, 1160 + i * 90, 640, 1, (q) => { q.scale(1, 1 - rise); tally(q, 0, -210, 210, u, { t, seed: i + 1 }); }); });
    if (rise > 0) {
      const x = mix(1210, 1420, way);
      const h = 300 * xo(rise);
      const r = 176 * xo(rise);
      const bx = x + 0.34 * h + r * 0.86;
      const [cx, cy] = [bx, slopeAt(bx) - r * 0.93];
      const amber = step16(lin(0, 0.45, warmed));
      if (warmed > 0) halo(c, x + 20, slopeAt(x) - 0.55 * h, 620 * lin(0, 0.6, warmed), '#ffd27a', 0.9 * lin(0, 0.3, warmed), { grain: 0.4 });
      looseHead(c, cx, cy, (2 * r) / 0.4, way * 5.2 + 0.6, { l: 1, r: mix(0.35, 0.2, warmed) });
      // the foam turns out to be somebody with a coat and a face to the wind
      personS(c, x - 6, slopeAt(x) + 4, h, { t, look: amber > 0 ? mixLook('#eef4ff', TRIES, amber) : flatLook('#eef4ff'), hair: 'short', short: 1, arms: 'open', act: 0.62, bow: 0.62, nod: -0.2, ph: (way * 210) / (0.6 * 300), amp: 0.8, l: 0.9 * amber, r: 0.3 * amber, shade: 0.6 * amber });
    }
  });
}

// ── 1.20: the wet floor from above ──
const CELL = 176; // px of a floor tile
const planFloor = () => still('plan floor', (c) => {
  const shine = (x, y) => 0.75 * Math.exp(-(((x - 1780) / 620) ** 2) - ((y - 330) / 380) ** 2) + 0.4 * Math.exp(-(((x - 620) / 520) ** 2) - ((y - 560) / 420) ** 2);
  tileWall(c, -80, -70, W + 100, H + 100, CELL, (x, y) => 0.24 + 0.7 * shine(x, y), { seed: 61, gap: 0.022 });
  // the door stands open, its light lies on the wet tiles
  form(c, [[W + 40, 180], [W + 40, 520], [1080, 700], [1080, 60]], null, sh(W + 40, 0, 1090, 0, '#ffd98a', 0.85, 1.6));
  // the toilet from above
  scaled(c, 236, 392, 1, (q) => {
    form(q, (e) => e.ellipse(26, 26, 168, 208, 0, 0, 7), rgba(SEA.dark, 0.55));
    form(q, (e) => e.roundRect(-170, -330, 340, 150, 34), SEA.white, sh(170, 0, 20, 0, SEA.shade, 0.6), sh(0, -180, 0, -240, SEA.shade, 0.8));
    form(q, (e) => e.ellipse(0, 0, 160, 214, 0, 0, 7), SEA.white, sh(160, 160, 10, 10, SEA.shade, 0.7));
    form(q, (e) => e.ellipse(0, 14, 108, 154, 0, 0, 7), '#6fb4c2', orbIn(0, 20, 160, '#2f7f92', 0.8), sh(-110, -120, 0, 20, '#cfeeee', 0.8));
  });
});
/** One print of a ringed sock: round toe, round heel, rings. Dry and pale on the wet floor */
function sockPrint(c, x, y, size, angle, u) {
  if (u <= 0) return;
  scaled(c, x, y, size / 100, (q) => {
    const sole = (e) => { e.moveTo(-50, 0); e.bezierCurveTo(-52, -24, -30, -27, -10, -21); e.bezierCurveTo(12, -17, 20, -29, 36, -25); e.bezierCurveTo(56, -18, 56, 18, 36, 25); e.bezierCurveTo(20, 29, 12, 17, -10, 21); e.bezierCurveTo(-30, 27, -52, 24, -50, 0); e.closePath(); };
    q.globalAlpha *= lin(0, 0.95, u);
    q.save(); q.translate(1.6, 2.6); form(q, sole, rgba(SEA.dark, 0.5)); q.restore();
    form(q, sole, '#0d5265', (e) => { for (let i = 0; i < 7; i++) form(e, rect(-46 + i * 15, -40, -39 + i * 15, 40), '#d9f2ee'); }, sh(-50, -30, 10, 10, '#ffffff', 0.2));
  }, angle);
}
/** His way over the floor: round the toilet and to the door, u 0..1 → [x, y] */
const WALK = [[470, 880], [360, 720], [470, 560], [500, 330], [640, 200], [820, 300], [900, 520], [1080, 610], [1290, 540], [1480, 420], [1700, 350], [2000, 340]];
const WAY = () => memo('s1a way', () => spline(WALK, 260));
export const PRINTS = 24;
/** Each print as { x, y, angle, i } */
export const prints = () => memo('s1a prints', () => Array.from({ length: PRINTS }, (_, i) => {
  const line = WAY();
  const k = Math.round(((i + 0.4) / PRINTS) * (line.length - 6));
  const [a, b] = [line[k], line[Math.min(line.length - 1, k + 5)]];
  const angle = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const side = i % 2 ? 1 : -1;
  return { x: a[0] - 48 * side * Math.sin(angle), y: a[1] + 48 * side * Math.cos(angle), angle, i };
}));
/** steps 0..PRINTS = how many are there · line(c) = the writing on the tiles · string 0..1 = how far the thread reaches to the door */
export function footprints(ctx, t, { steps = PRINTS, line, string = 1, cam }) {
  layer(ctx, cam, 1, (c) => {
    c.drawImage(planFloor(), 0, 0);
    for (const { x, y, angle, i } of prints()) sockPrint(c, x, y, 118, angle, clamp(steps - i) );
    line?.(c);
    // the thread hangs a hand above the floor, its shadow tells
    const [from, to] = [[-40, 470], [1990, 180]];
    const more = { t, slack: 0.11, sway: 12 };
    c.save();
    c.strokeStyle = rgba('#04222e', 0.5); c.lineWidth = 7; c.lineCap = 'round'; c.beginPath();
    for (let i = 0; i <= 60 * string; i++) { const p = threadAt(from, to, i / 60, more); c.lineTo(p.x + 26, p.y + 62); }
    c.stroke(); c.restore();
    thread(c, from, to, { ...more, width: 6, grown: string, pulse: string < 1 ? null : [(t * 0.42) % 1, (t * 0.42 + 0.5) % 1] });
  });
}

// ── 1.21: an old bathhouse ──
const MOSAIC = 11.2;
const TEXT = [['SOMEBODY SCRUBBED', 18], ['THAT TOILET WITHOUT', 31], ['SETTING FOOT', 44], ['IN THE HOME', 57]]; // the row on which a line stands
/** The letters as a tiler lays them: ten small tiles high, every stroke two tiles wide */
const LAID = {
  A: '..###../.#####./##...##/##...##/#######/#######/##...##/##...##/##...##/##...##',
  B: '######./#######/##...##/##...##/######./######./##...##/##...##/#######/######.',
  C: '.#####./#######/##...##/##...../##...../##...../##...../##...##/#######/.#####.',
  D: '######./#######/##...##/##...##/##...##/##...##/##...##/##...##/#######/######.',
  E: '######/######/##..../##..../#####./#####./##..../##..../######/######',
  F: '######/######/##..../##..../#####./#####./##..../##..../##..../##....',
  G: '.#####./#######/##...##/##...../##...../##.####/##.####/##...##/#######/.#####.',
  H: '##...##/##...##/##...##/##...##/#######/#######/##...##/##...##/##...##/##...##',
  I: '##/##/##/##/##/##/##/##/##/##',
  L: '##..../##..../##..../##..../##..../##..../##..../##..../######/######',
  M: '##......##/###....###/####..####/##.####.##/##..##..##/##..##..##/##......##/##......##/##......##/##......##',
  N: '##....##/###...##/####..##/####..##/##.##.##/##.##.##/##..####/##..####/##...###/##....##',
  O: '.#####./#######/##...##/##...##/##...##/##...##/##...##/##...##/#######/.#####.',
  R: '######./#######/##...##/##...##/#######/######./##.##../##..##./##..##./##...##',
  S: '.#####./#######/##...../##...../######./.######/.....##/.....##/#######/.#####.',
  T: '######/######/..##../..##../..##../..##../..##../..##../..##../..##..',
  U: '##...##/##...##/##...##/##...##/##...##/##...##/##...##/##...##/#######/.#####.',
  W: '##......##/##......##/##..##..##/##..##..##/##..##..##/##..##..##/##..##..##/##..##..##/.########./..##..##..',
  Y: '##....##/##....##/##....##/.##..##./.######./..####../...##.../...##.../...##.../...##...',
};
/** Which small tiles are letters: [column, row] */
const letterCells = () => memo('s1a letter cells', () => TEXT.flatMap(([text, foot]) => {
  let col = 12;
  return [...text].flatMap((sign) => {
    if (sign === ' ') { col += 4; return []; }
    const rows = LAID[sign].split('/');
    const from = col;
    col += rows[0].length + 2;
    return rows.flatMap((row, v) => [...row].flatMap((one, u) => (one === '#' ? [[from + u, foot - rows.length + v]] : [])));
  });
}));
const mosaicCell = (c, col, row, colours, lift = 0) => {
  const [x, y, d] = [col * MOSAIC + 0.8, row * MOSAIC + 0.8 - lift, MOSAIC - 1.6];
  form(c, rect(x, y, x + d, y + d), colours[0]);
  form(c, [[x, y], [x + d, y], [x, y + d]], rgba(colours[1], 0.5));
};
const gasLight = (x, y) => Math.exp(-(((x - 330) / 520) ** 2) - ((y - 170) / 420) ** 2) + Math.exp(-(((x - 1560) / 520) ** 2) - ((y - 170) / 420) ** 2);
const bathWall = (written) => still(`bath wall ${written}`, (c) => {
  form(c, rect(0, 0, W, H), '#3c62b0');
  const random = prng(71);
  const letters = new Set(written ? letterCells().map(([a, b]) => a + b * 1000) : []);
  for (let row = 0; row < Math.ceil(H / MOSAIC); row++) for (let col = 0; col < Math.ceil(W / MOSAIC); col++) {
    const g = clamp(0.32 + 0.6 * gasLight(col * MOSAIC, row * MOSAIC) + 0.16 * (random() - 0.5));
    const border = row === 4 || row === 5 || row === 60 || row === 61 || (row === 63 && col % 2);
    const light = mixHex('#6f97dc', '#fff0c8', g);
    if (border || letters.has(col + row * 1000)) mosaicCell(c, col, row, [mixHex('#0c1a5e', '#2a4bb8', 0.5 * g + 0.25 * random()), '#5f86ea']);
    else mosaicCell(c, col, row, [light, mixHex(light, '#ffffff', 0.6)]);
  }
  // floor
  form(c, rect(0, 800, W, H), '#213c92', sh(0, 800, 0, 930, '#8fb0ee', 0.8), sh(0, H, 0, 930, '#0f1f63', 0.9));
  form(c, rect(0, 790, W, 806), '#f3e6c4', sh(0, 810, 0, 794, '#7f8fd0', 0.9));
});
/** The pool of the bathhouse: its water mirrors the wall and the gaslight. y 852 = its far edge, right edge from POOL[0] to POOL[1] */
const POOL = [[1130, 852], [1390, 1120]];
function pool(c, t) {
  const [[ax, ay], [bx, by]] = POOL;
  const water = [[-60, ay + 16], [ax - 6, ay + 16], [bx - 40, by], [-60, by]];
  inside(c, water, (q) => {
    const wall = bathWall(true);
    for (let y = ay + 12; y < by; y += 4) { // what stands above it, upside down and never quite still
      const d = y - ay;
      const wave = (1 + d / 34) * Math.sin(d / (9 + d / 22) - t * 2.2) + (d / 60) * Math.sin(d / 7 + t * 3.1);
      q.drawImage(wall, 0, 800 - 1.25 * d, W, 5, -40 + wave, y, W + 80, 4.6);
    }
    form(q, water, rgba('#1c4fb4', 0.62), sh(0, by, 0, ay + 40, '#0b2a7e', 0.75), sh(0, ay, 0, ay + 70, '#8fc0ff', 0.45));
    for (const x of [330, 1010]) for (let i = 0; i < 9; i++) { const y = ay + 34 + i * 24; const w = 52 + 9 * i + 16 * Math.sin(t * 1.7 + i * 1.9 + x); form(q, limb([[x - w + 9 * Math.sin(t * 1.3 + i), y], [x, y + 3], [x + w + 9 * Math.sin(t * 1.3 + i), y]], [0.6, 5 - 0.25 * i, 0.6], 30), rgba('#ffe6a8', x === 330 ? 0.8 : 0.42)); } // the lamps in it
    for (let i = 0; i < 13; i++) { const [x, y] = [((i * 397 + 26 * t) % 1500) - 120, ay + 30 + ((i * 83) % 210)]; const w = 40 + ((i * 53) % 90); form(q, limb([[x - w, y], [x, y - 5], [x + w, y]], [0.4, 2.6, 0.4], 24), rgba('#dff0ff', 0.5)); }
  });
  // its rim: the inner side with a row of dark tiles, then the rounded stone
  form(c, [[-60, ay], [ax + 4, ay], [ax - 6, ay + 16], [-60, ay + 16]], '#1c3a9c', sh(0, ay, 0, ay + 16, '#0c1a5e', 0.8));
  form(c, [[ax, ay], [bx + 6, by], [bx - 44, by], [ax - 8, ay + 16]], '#2648ae', sh(ax, 0, bx, 0, '#6f97ec', 0.5), sh(bx, by, ax, ay + 60, '#0f2478', 0.6));
  form(c, [[-60, ay - 15], [ax + 12, ay - 15], [ax + 4, ay + 2], [-60, ay + 2]], '#f3e6c4', sh(0, ay + 4, 0, ay - 8, '#8b97d2', 0.9));
  form(c, [[ax + 12, ay - 15], [ax + 34, ay - 15], [bx + 62, by], [bx + 2, by], [ax + 2, ay + 1]], '#f3e6c4', sh(bx + 70, by, bx - 60, by + 40, '#8b97d2', 0.7), sh(ax, ay, ax + 60, ay + 80, '#ffffff', 0.5));
  // two brass rails go down into it
  for (const [x, deep] of [[508, 0], [628, 1]]) {
    const rail = (dx, dy, r) => limb([[x + 34 + dx, ay - 8 + dy], [x + 32 + dx, ay - 120 + dy], [x + 14 + dx, ay - 152 + dy], [x - 8 + dx, ay - 128 + dy], [x - 12 + dx, ay + 92 + dy]], [r, r, r, r, r], 70);
    form(c, (q) => q.ellipse(x + 34, ay - 6, 17, 6, 0, 0, 7), '#8a5a22');
    form(c, rail(0, 0, 8), '#c98f3a', sh(x + 40, 0, x + 6, 0, '#7a4a1c', 0.6), sh(x - 24, 0, x - 6, 0, '#ffe9b0', 0.9), sh(0, ay - 168, 0, ay - 140, '#fff3cf', 0.8));
    form(c, limb([[x - 26 + 3 * Math.sin(t * 2.4 + deep), ay + 95], [x - 12, ay + 92], [x + 4 + 3 * Math.sin(t * 2.4 + deep), ay + 95]], [0.6, 4, 0.6], 20), rgba('#eaf6ff', 0.8));
  }
}
/** Somebody in a ringed bathing suit, from behind. point = [x, y] in px where the right hand reads along, or null · shrug 0..1 */
function bather(c, x, y, h, { t, point = null, shrug = 0, stripe = '#22409c', hair = '#2a1d3e', skin = ['#d99a72', '#ffd2a0', '#8a4f5a'] }) {
  scaled(c, x, y, h / 1000, (q) => {
    const up = 26 * shrug;
    const sway = 5 * Math.sin(t * 1.1 + x);
    const part = (line) => form(q, line, skin[0], sh(-190, -500, -10, -480, skin[1], 0.8), sh(190, -400, 30, -420, skin[2], 0.7));
    for (const one of [-1, 1]) part(limb([[one * 62, -400], [one * 66, -200], [one * 64, -34], [one * 78, -14]], [62, 46, 30, 34], 40));
    const arm = (one) => {
      const s = [one * 128 + sway, -742 - up];
      if (one < 0 && point) { const hand_ = [(point[0] - x) / (h / 1000), (point[1] - y) / (h / 1000)]; const e = [mix(s[0], hand_[0], 0.5) - 10, mix(s[1], hand_[1], 0.45) + 50]; part(limb([s, e, hand_], [44, 34, 24], 40)); part(limb([hand_, [hand_[0] + 6, hand_[1] - 44]], [13, 9], 16)); return; }
      const e = [one * mix(178, 232, shrug) + sway, mix(-560, -600, shrug)];
      const w = [one * mix(170, 300, shrug) + sway, mix(-400, -690, shrug)];
      part(limb([s, e, w], [44, 34, 25], 40));
      part((k) => k.ellipse(w[0] + one * 10 * shrug, w[1] + mix(24, -14, shrug), 30, 34, 0, 0, 7));
    };
    if (!point) arm(-1);
    arm(1);
    const suit = (e) => { e.moveTo(-92, -800 - up); e.quadraticCurveTo(-168, -780 - up, -166, -700); e.bezierCurveTo(-124, -600, -126, -500, -142, -400); e.lineTo(-138, -286); e.lineTo(-14, -286); e.lineTo(0, -372); e.lineTo(14, -286); e.lineTo(138, -286); e.lineTo(142, -400); e.bezierCurveTo(126, -500, 124, -600, 166, -700); e.quadraticCurveTo(168, -780 - up, 92, -800 - up); e.quadraticCurveTo(0, -752 - up, -92, -800 - up); e.closePath(); };
    q.save(); q.translate(sway, 0);
    form(q, suit, '#f3ecda', (e) => { for (let i = 0; i < 12; i++) form(e, (k) => { const yy = -800 + i * 46; k.moveTo(-200, yy); k.quadraticCurveTo(0, yy + 14, 200, yy); k.lineTo(200, yy + 22); k.quadraticCurveTo(0, yy + 36, -200, yy + 22); k.closePath(); }, stripe); }, sh(-180, -600, -60, -580, '#fff6d8', 0.45), sh(180, -500, 40, -520, '#1b2a78', 0.55));
    part(limb([[0, -800 - up], [2, -868 - 0.5 * up]], [44, 40], 16));
    form(q, (e) => e.ellipse(2 + 6 * shrug, -930 - 0.4 * up, 78, 92, 0.05, 0, 7), hair, sh(-90, -960, -10, -930, '#8a6a7a', 0.7));
    q.restore();
    if (point) arm(-1);
  });
}
const steam = () => soft('s1a steam', 900, 420, (c) => { const random = prng(9); for (let i = 0; i < 26; i++) { const [x, y, r] = [250 + 400 * random(), 165 + 90 * random(), 34 + 42 * random()]; form(c, (q) => q.ellipse(x, y, r * 1.6, r, 0, 0, 7), rgba('#ffffff', 0.32)); } }, 14, 3);
/** reading = [x, y] of the finger · shrug 0..1 · turned 0..1 = how many letters are laid: 1 all */
export function bathhouse(ctx, t, { reading, shrug = 0, cam }) {
  layer(ctx, cam, 0.9, (c) => {
    c.drawImage(bathWall(true), 0, 0);
    for (const x of [330, 1560]) { // gaslight on the wall
      const on = 0.88 + 0.08 * Math.sin(t * 11 + x) * Math.sin(t * 4.3) ;
      halo(c, x, 44, 300, '#ffd27a', 0.55 * on, { grain: 0.3 });
      form(c, limb([[x, -40], [x - 20, -10], [x, 22]], [5, 5, 5], 20), '#9a6428');
      form(c, (q) => blob(q, [[x - 32, 10], [x + 32, 10], [x + 24, 66], [x - 24, 66]]), '#ffe9b0', orb(x, 44, 36, '#fffdf0', 1));
    }
  });
  const drift = (c, x, y, w, a, speed) => { c.save(); c.globalAlpha *= a; c.drawImage(steam(), x + 60 * Math.sin(t * speed + x), y + 16 * Math.sin(t * speed * 1.7 + y), w, w * 0.46); c.restore(); };
  drift(ctx, 420, 600, 1300, 0.4, 0.35);
  layer(ctx, cam, 1, (c) => pool(c, t));
  drift(ctx, -190, 640, 1000, 0.5, 0.3);
  layer(ctx, cam, 1, (c) => {
    shadows(c, 'bathers', (q) => {
      lying(q, 1420, 946, [0.34, 0.15], (z) => bather(z, 0, 0, 420, { t, point: reading && [reading[0] - 1420, reading[1] - 948] }));
      lying(q, 1680, 960, [0.34, 0.15], (z) => bather(z, 0, 0, 440, { t, shrug }));
    }, '#0a1450', 0.5);
    bather(c, 1420, 948, 420, { t, point: reading, stripe: '#2a4bb8' });
    bather(c, 1680, 962, 440, { t, shrug, stripe: '#0f6a7c', hair: '#6a4a3a', skin: ['#b8765a', '#f0b88a', '#6a3a4e'] });
  });
  drift(ctx, 100, 800, 1300, 0.42, 0.26);
}

// ── 1.22: they are more than one ──
/**
 * The five who share the work, x, y = the feet, to = where the thread leaves the picture. All of them stand in the light of a person, and each wears clothes of his own.
 * The two in front sit with their backs to us: they are the two of the next picture, the lens only goes forward to them. The left one is the right one mirrored, so both are lit from the middle.
 */
const SKINS = { rose: ['#e2a67e', '#9a5546'], clay: ['#a8704c', '#5a3431'], sand: ['#cf9264', '#7f4636'] };
/** A band of round() that runs on past both sides of her: the cloth is cut to her outline anyway */
const pastTheEdge = (band) => band.map(([x, y], i) => { const half = band.length / 2; const out = { 0: -1, [half - 1]: 1, [half]: 1, [2 * half - 1]: -1 }[i] ?? 0; return [x + 60 * out * Math.sign(band[half - 1][0] - band[0][0]), y]; });
/** Clothes of their own, not of light: a knitted jumper with a shirt collar and turned up cuffs, and if it is wanted with stripes. For pilot() */
const clothed = ([jumper, shade], trousers, skin, { collar = '#f4ead6', stripes = null, hair = '#4a2a22', strap = '#e0a052' } = {}) => ({
  wear: { jumper, shade, trousers, lit: '#ffe0a8', glove: SKINS[skin][0], skin: SKINS[skin][0], skinShade: SKINS[skin][1], cuff: collar, shoe: '#2b2458', hair, strap },
  outfit: {
    cuff: 0.13,
    torso: (c, { round, on, front }) => {
      if (stripes) for (let y = -770; y < -500; y += 62) form(c, pastTheEdge(round(y, y + 24, 1)), stripes, sh(...on(75 - front, y), ...on(-10 - front, y), shade, 0.75));
      form(c, pastTheEdge(round(-492, -440, 1)), mixHex(jumper, shade, 0.45)); // the ribbed hem
    },
    collar: (c, { round, patch, sees, on, front }) => {
      form(c, round(-862, -836, 4, 9), collar, sh(...on(72 - front, -850), ...on(-front, -850), '#9a86a8', 0.7));
      if (sees(0, 20)) for (const side of [-1, 1]) form(c, patch([[side * 2, -846], [side * 48, -856], [side * 46, -826], [side * 18, -798]], 7), collar, sh(...on(side * 22, -798), ...on(side * 22, -846), '#9a86a8', 0.6));
      if (sees(180, 60)) form(c, patch([[118, -842], [150, -846], [180, -847], [210, -846], [242, -842], [226, -812], [180, -800], [134, -812]], 8), collar, sh(...on(228, -820, 8), ...on(150, -835, 8), '#9a86a8', 0.6)); // it lies on his shoulders, seen from behind
    },
  },
});
const CREW = [
  { x: 960, y: 752, h: 380, yaw: 12, to: [1172, -60], ...clothed(['#6f8fc0', '#2b3a74'], '#4a3a5e', 'sand') },
  { x: 604, y: 690, h: 366, yaw: 38, sit: 1, to: [470, -60], hair: 'bun', ...clothed(['#8a4a86', '#3a1b52'], '#33407a', 'clay', { hair: '#2a1822' }) },
  { x: 1322, y: 682, h: 362, yaw: -36, to: [1590, -60], ...clothed(['#8a9a4a', '#3a4630'], '#5a3c40', 'rose', { hair: '#b06a2c' }) },
  { x: 764, y: 905, h: 400, to: [812, -60], hair: 'bun', ...clothed(['#2f8a8c', '#133a52'], '#3b3170', 'rose', { stripes: '#dcebd6', hair: '#6a3a22' }) },
  { x: 1156, y: 905, h: 400, to: [1262, -60], ...clothed(['#b04a42', '#511a34'], '#2f3a70', 'clay', { hair: '#241420' }) },
];
/** The point in a hand of the pilot where the thread starts */
const gripOf = (p, side) => { const one = p.hands[side]; return Array.isArray(one) ? one : one.grip ?? one.palm ?? [one.x, one.y]; };
/** The cone of light and the pool at its foot. wide 1 = over all five, 0 = over one of them, −1 = narrower still, and out: see shineOf() */
const beam = (wide) => {
  const [open, shut] = [Math.max(0, wide), Math.max(0, -wide)];
  const to = (one, five, none) => mix(mix(one, five, open), none, shut);
  return { top: to(40, 400, 24), y: to(764, 800, 764), rx: to(230, 800, 130), ry: to(100, 330, 56) };
};
const shineOf = (wide) => 1 - s2(lin(-0.1, -1, wide));
const beamPath = (wide, place = (p) => p) => (q) => {
  const { top, y, rx, ry } = beam(wide);
  const [[x, up, half], [, foot, side], [, , high]] = [place([960, -80, top]), place([960, y, rx]), place([960, y, ry])];
  q.moveTo(x - half, up); q.lineTo(x + half, up); q.lineTo(x + side, foot); q.lineTo(x - side, foot); q.closePath();
  q.moveTo(x + side, foot); q.ellipse(x, foot, side, high, 0, 0, 7);
};
/** How far the cone is open when its edge has passed the middle of somebody */
const REACHED = CREW.map(({ x, y, h }) => {
  let [no, yes] = [0, 1];
  for (let i = 0; i < 20; i++) {
    const { top, y: foot, rx } = beam((no + yes) / 2);
    if (mix(top, rx, lin(-80, foot, y - 0.6 * h)) > Math.abs(x - 960) + 0.06 * h) yes = (no + yes) / 2; else no = (no + yes) / 2;
  }
  return yes;
});
/** Seconds since the light has found number i. opens = [start, end] of the opening, which runs along s2() */
const foundFor = (t, i, [a, b]) => t - (i ? mix(a, b, 0.5 - Math.sin(Math.asin(1 - 2 * REACHED[i]) / 3)) : a - 1.9);
/** The light runs up the thread of number i, from the moment on when its owner is found */
const pulseOf = (since, i) => { const run = since - 0.25 - 0.13 * i; return run > 0 ? (run * (0.5 + 0.035 * i)) % 1 : null; };
const [UNLIT, SHADE] = ['#121c5c', '#0a1548'];
/** The cone cuts who stands on its edge: inside she is lit, outside she stays a shape in the dark. draw(c, tint) */
function inLight(c, wide, path, draw, night = UNLIT) {
  if (wide >= 0.999) return draw(c, null);
  draw(c, night);
  const shine = shineOf(wide); // when the lamp goes out the light on her goes down with it, she herself stays solid
  if (shine <= 0) return;
  if (shine >= 1) return inside(c, path, (q) => draw(q, null));
  const lit = onPage('she in the light', (q) => { // painted whole, then faded once: limb by limb every joint would shimmer through
    q.setTransform(c.getTransform());
    draw(q, null);
    q.globalCompositeOperation = 'destination-in';
    form(q, path, '#000');
  });
  c.save(); c.resetTransform(); c.globalAlpha *= shine; c.drawImage(lit, 0, 0); c.restore();
}
/**
 * The cone and the three who stand and sit further back. opens = [start, end] of the opening, wide = how far the cone is open now, see beam()
 * night 0..1 = who stands outside of the light is lost in the dark · threads 0..1
 */
export function coneOfLight(ctx, t, { wide = 0, opens, cam, night = 0, threads = 1 }) {
  form(ctx, rect(0, 0, W, H), '#060a2c');
  layer(ctx, cam, 1, (c) => {
    const { top, y: foot, rx, ry } = beam(wide);
    const shine = shineOf(wide);
    const pool = (q) => q.ellipse(960, foot, rx, ry, 0, 0, 7);
    c.save();
    c.globalAlpha *= shine;
    form(c, [[960 - top, -80], [960 + top, -80], [960 + rx, foot], [960 - rx, foot]], null, sh(960, -80, 960, foot + 120, '#4a68d8', 0.6, 1.4));
    form(c, pool, '#2a48b0', orb(960, foot - 10, rx * 1.02, '#6f95ff', 0.95), orb(960, foot - 20, rx * 0.55, '#ffe6b0', 0.55));
    // The lamp hangs over the middle and a little behind it, so everybody throws his own shape outwards over the floor
    const shapes = onPage('crew shadows', (q) => CREW.forEach((one, i) => {
      if (foundFor(t, i, opens) < -0.5) return;
      const { x, y, h, sit = 0, yaw } = one;
      const [dx, dz] = [x - 960, (y - 700) / 0.42];
      const far = Math.hypot(dx, dz) || 1;
      const [ex, ez, long] = [dx / far, dz / far, mix(0.5, 0.86, lin(120, 520, far))];
      q.save();
      q.transform(-ez, ex * 0.42, -ex * long, -ez * 0.42 * long, x, y);
      if (sit) stool(q, 0, 0, h, [SHADE, SHADE, SHADE]);
      if (i > 2) posed(q, i, 0, 0, h, t, SHADE); else pilot(q, 0, 0, h, { pose: 'steer', yaw, sit, t: t + 1.3 * i, tint: SHADE });
      q.restore();
    }));
    inside(c, pool, (q) => { q.globalAlpha *= 0.62; q.drawImage(shapes, 0, 0, W, H); });
    c.restore();
    for (const i of [1, 2, 0]) {
      const { x, y, h, yaw, sit = 0, to, wear, outfit, hair } = CREW[i];
      const since = foundFor(t, i, opens);
      const o = { pose: 'steer', yaw, sit, t: t + 1.3 * i, glow: 0.8, wash: 0.3, knit: 0.5, wear, outfit, hair };
      inLight(c, wide, beamPath(wide), (q, tint) => { if (sit) stool(q, x, y, h, tint ? [tint, tint, tint] : undefined); pilot(q, x, y, h, { ...o, tint }); }, mixHex(UNLIT, '#060a2c', night));
      const grown = s2(lin(-0.05, 0.4, since)) * threads;
      const light = pulseOf(since, i); // when the thread is drawn in, the light on it runs back down with it
      if (grown > 0) thread(c, gripOf(pilotAt(x, y, h, o), 'right'), to, { t: t + i, slack: 0.06, sway: 12, width: 4.6, grown, pulse: light && light * threads });
    }
  });
}
/** A swivel stool, the seat at the height of somebody of size h who sits */
export function stool(c, x, y, h, colours = ['#22348f', '#6f8ff0', '#0d1650']) {
  const seat = y - 0.262 * h;
  form(c, limb([[x, seat], [x, y - 0.02 * h]], [0.02 * h, 0.018 * h], 16), colours[1], sh(x + 0.03 * h, 0, x - 0.01 * h, 0, colours[2], 0.8));
  for (const one of [-1, -0.35, 0.35, 1]) form(c, limb([[x, y - 0.04 * h], [x + one * 0.15 * h, y + (1 - Math.abs(one)) * 0.05 * h]], [0.018 * h, 0.014 * h], 16), colours[0]);
  form(c, (q) => q.ellipse(x, seat + 0.012 * h, 0.15 * h, 0.045 * h, 0, 0, 7), colours[2]);
  form(c, (q) => q.ellipse(x, seat, 0.15 * h, 0.042 * h, 0, 0, 7), colours[0], sh(x - 0.15 * h, 0, x, 0, colours[1], 0.9));
}
/** How the two in front sit: half turned to the house, the inner hand up with the thread in it, the other one steers */
const seated = (i, t) => ({
  pose: 'steer', sit: 1, yaw: 214, t: t + 2 * i, turn: 0.1 * Math.sin(t * 1.1 + i), nod: 0.05,
  right: { at: [212 + 10 * Math.sin(1.3 * t + i), -770 + 22 * Math.sin(1.9 * t + 2 * i), 196], fingers: [-0.1, -0.35, 1], palm: [-0.9, 0.2, 0.2], elbow: [1, 0.8, -0.3], hand: 'fist' },
});
function posed(c, i, x, y, h, t, tint, more = {}) {
  const { wear, outfit, hair } = CREW[i];
  scaled(c, x, y, 1, (q) => { stool(q, 0, 0, h, tint ? [tint, tint, tint] : undefined); pilot(q, 0, 0, h, { ...seated(i - 3, t), wear, outfit, hair, peeks: true, knit: 0.5, wash: 0.2, ...more, tint }); }, 0, i === 3);
}
const SEATS = [{ x: 430, y: 1420, h: 1080 }, { x: 1490, y: 1420, h: 1080 }];
/**
 * The two with their backs to us. near 0 = the front row of the five, 1 = right before the lens, in front of the hill. In between the lens goes forward: both grow along straight lines, as they would.
 * cams = [camera of the five, camera of the hill] · opens, wide as in coneOfLight(), wide = null: nothing cuts them any more
 */
export function frontTwo(ctx, t, { near = 1, cams, opens, wide = null }) {
  SEATS.forEach((seat, i) => {
    const one = CREW[3 + i];
    const [a, b] = [onScreen([one.x, one.y, one.h], cams[0]), onScreen([seat.x, seat.y, seat.h], cams[1], 1.1)];
    const h = Math.exp(mix(Math.log(a[2]), Math.log(b[2]), near));
    const way = (h - a[2]) / (b[2] - a[2]);
    const [x, y] = [mix(a[0], b[0], way), mix(a[1], b[1], way)];
    const him = VISITORS[i];
    const [up, chest] = [onScreen(one.to, cams[0]), onScreen([him.x, him.y - 0.62 * him.h], cams[1], 0.5)];
    const falls = c3i(lin(0.28, 0.62, near)); // the far end of the thread comes down on him
    const since = foundFor(t, 3 + i, opens);
    const more = { glow: mix(0.8, 0.7, near) };
    const [gx, gy] = gripOf(pilotAt(0, 0, h, seated(i, t)), 'right');
    const grown = s2(lin(-0.05, 0.4, since));
    if (grown > 0) thread(ctx, [x + (i ? gx : -gx), y + gy], [mix(up[0], chest[0], falls), mix(up[1], chest[1], falls)], { t: t + i, slack: 0.05, sway: 10, width: mix(4.6, 5.8, near), grown, pulse: pulseOf(since, 3 + i) });
    inLight(ctx, wide ?? 1, wide === null ? null : beamPath(wide, (p) => onScreen(p, cams[0])), (q, tint) => posed(q, 3 + i, x, y, h, t, tint, more));
  });
}
/** 1.23: the lens goes forward between the two in front. The cone closes, and where its last light touches the ground there is a door: from it the night gets light. crew(wide, near), night(), two(near) paint their part */
export function betweenThem(ctx, u, before, after, { crew, night, two }) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const near = s2(u);
  crew(ctx, mix(1, -1, s2(lin(0, 0.54, u))), near);
  const far = 2000 * lin(0.44, 1, u) ** 1.7;
  if (far > 1) {
    const lit = onPage('the night gets light', (c) => {
      night(c);
      c.globalCompositeOperation = 'destination-in';
      const round = c.createRadialGradient(960, 556, 0, 960, 556, far);
      for (const [at_, share] of [[0, 1], [0.58, 1], [0.72, 0.74], [0.86, 0.26], [1, 0]]) round.addColorStop(at_, rgba('#000000', share));
      c.fillStyle = round;
      c.fillRect(-W, -H, 3 * W, 3 * H);
    });
    ctx.drawImage(lit, 0, 0, W, H);
  }
  two(ctx, near);
}

// ── 1.23: two at the controls, two in the house ──
const hillNight = () => still('hill at night', (c) => {
  c.drawImage(starSky(), 0, 0);
  halo(c, 960, 600, 620, '#ffcf7a', 0.35, { flat: 0.5, grain: 0.3 });
  form(c, (q) => { q.moveTo(-40, 760); q.bezierCurveTo(360, 690, 640, 560, 960, 548); q.bezierCurveTo(1290, 556, 1560, 690, W + 40, 740); q.lineTo(W + 40, H + 40); q.lineTo(-40, H + 40); q.closePath(); }, '#142a86', sh(960, 540, 960, 800, '#3f66d8', 0.75), orb(960, 560, 330, '#e8b566', 0.6), sh(0, H, 0, 820, '#0a1450', 0.9));
  form(c, (q) => { q.moveTo(930, 562); q.bezierCurveTo(900, 660, 1080, 760, 940, 1100); q.lineTo(1150, 1100); q.bezierCurveTo(1190, 800, 960, 670, 985, 562); q.closePath(); }, rgba('#6f8ff0', 0.55), sh(0, 555, 0, 800, '#ffd98a', 0.6));
});
export const VISITORS = [{ x: 812, y: 574, h: 178, yaw: 22 }, { x: 1106, y: 574, h: 178, yaw: -22 }];
/** The hill with the house, the two who come to clean and the words. Who steers them is painted over it by frontTwo() */
export function twoAndTwo(ctx, t, { letters = [1, 1], cam, lit = 1 }) {
  layer(ctx, cam, 0.5, (c) => {
    c.drawImage(hillNight(), 0, 0);
    house(c, 960, 556, 170, { light: 'night', open: 1, glow: 'gold', window: 1 });
    VISITORS.forEach(({ x, y, h, yaw }, i) => {
      const work_ = Math.sin(t * 2.2 + i * 1.7);
      const o = { yaw, t: t + i, eyes: lit, l: i ? 1 : 0.4, r: i ? 0.4 : 1, shade: 0.6, light: '#ffe0a0', nod: 0.1 * work_, [i ? 'left' : 'right']: { mix: [null, ARM.wave, 0.5 + 0.5 * Math.sin(t * 1.4 + 2 * i)] } };
      for (const foot of [-0.075, 0.075]) { const [fx, dx] = [x + foot * h, (x - 960) * 0.62]; form(c, [[fx - 0.05 * h, y - 3], [fx + 0.05 * h, y - 3], [fx + 0.085 * h + dx, y + 0.62 * h], [fx - 0.085 * h + dx, y + 0.62 * h]], null, sh(fx, y - 4, fx + dx, y + 0.62 * h, '#0a1450', 0.85)); } // the light comes out of the door between them
      giant(c, x, y, h, o);
      bucket(c, x + (i ? -1 : 1) * 0.36 * h, y - 0.09 * h, 0.2 * h, { handle: 10, foam: 1, l: 0.6, r: 0.8 });
    });
  });
  layer(ctx, cam, 0.5, (c) => {
    [['2 ROBOTS', 262, letters[0]], ['2 PEOPLE STEERING', 850, letters[1]]].forEach(([text, x, u]) => { if (u > 0) inside(c, rect(0, 60, W, 246), (q) => type(q, text, x, 226 + 170 * (1 - xo(u)), { size: 124, color: x < 800 ? P.cream : P.g2 })); });
  });
}

// ── 1.24 to 1.27: the van ──
const VAN = { x0: 120, x1: 1800, top: 296, sill: 792, wheels: [[430, 806], [1500, 806]], r: 118 };
export const REARWHEEL = VAN.wheels[0];
const vanStreet = () => still('van street', (c) => {
  form(c, rect(0, 0, W, H), '#16298a', sh(0, 0, 0, 620, '#0a1250', 0.9), orb(960, 760, 900, '#3f66d8', 0.8));
  const random = prng(12);
  for (let i = 0; i < 60; i++) form(c, (q) => q.arc(random() * W, random() * 260, 0.8 + 1.8 * random(), 0, 7), rgba('#dfe8ff', 0.7));
  for (let i = 0; i < 12; i++) { const [x, w, h] = [-60 + i * 172, 150 + 60 * random(), 190 + 190 * random()]; form(c, [[x, 800], [x, 800 - h], [x + w / 2, 800 - h - 70], [x + w, 800 - h], [x + w, 800]], '#1b3399', sh(x, 0, x + w, 0, '#2f55cc', 0.5)); }
  form(c, rect(0, 770, W, H), '#1d3796', sh(0, 770, 0, 900, '#4a72e6', 0.7));
  form(c, rect(0, 937, W, 953), '#8fb0ff', sh(0, 0, 900, 0, '#4a68c8', 0.8)); // so low that it stays below the picture when the lens stands before the wheel
  form(c, rect(0, 953, W, H + 40), '#263f9f', sh(0, H, 0, 959, '#0f1c66', 0.9));
}, W, H + 40);
const vanBody = (q) => { const { x0, x1, top, sill } = VAN; q.moveTo(x0 + 26, top); q.lineTo(1370, top); q.bezierCurveTo(1470, top + 6, 1530, 430, 1590, 520); q.bezierCurveTo(1690, 540, 1782, 566, x1 - 6, 640); q.quadraticCurveTo(x1 + 4, 700, x1, sill); q.lineTo(x0, sill); q.lineTo(x0, top + 26); q.quadraticCurveTo(x0, top, x0 + 26, top); q.closePath(); };
const vanShell = () => still('van', (c) => {
  form(c, [[176, 896], [1766, 896], [1838, 940], [110, 940]], rgba('#0a1250', 0.55)); // what the van keeps the lamps off
  form(c, vanBody, '#dfe6fb', sh(0, VAN.top - 10, 0, 520, '#ffffff', 0.85), sh(0, VAN.sill + 10, 0, 560, '#6f86d6', 0.85), sh(VAN.x0 - 10, 0, 420, 0, '#8ea2e2', 0.6), (q) => {
    form(q, rect(100, 640, 1830, 668), '#2450b8');
    form(q, rect(100, 676, 1830, 684), '#7fa0f5');
  });
  form(c, rect(VAN.x0 - 14, VAN.sill - 14, VAN.x1 + 12, VAN.sill + 16), '#26398f', sh(0, VAN.sill - 14, 0, VAN.sill + 6, '#6f86d6', 0.7));
  for (const [x, y] of VAN.wheels) form(c, (q) => q.arc(x, y, VAN.r + 26, Math.PI, 0), '#0e1a58');
  // windows
  form(c, (q) => { q.moveTo(1288, 352); q.lineTo(1376, 352); q.bezierCurveTo(1440, 372, 1490, 452, 1528, 520); q.lineTo(1288, 520); q.closePath(); }, '#12205f', sh(1288, 352, 1420, 470, '#4a6fdc', 0.7));
  form(c, (q) => q.roundRect(188, 352, 392, 220, 18), '#12205f', sh(188, 352, 400, 500, '#4a6fdc', 0.6));
  form(c, rect(692, 330, 1130, 770), '#cfd8f6', sh(692, 330, 900, 560, '#ffffff', 0.6));
  c.strokeStyle = '#7f94da'; c.lineWidth = 4; c.strokeRect(692, 330, 438, 440);
  form(c, (q) => q.roundRect(1072, 560, 40, 14, 7), '#4a5fb8');
  c.beginPath(); c.moveTo(1248, 322); c.lineTo(1248, 770); c.stroke(); // the door of the driver
  form(c, (q) => q.roundRect(1266, 700, 40, 14, 7), '#4a5fb8');
  form(c, (q) => q.ellipse(1772, 632, 22, 34, 0.25, 0, 7), '#fff6d8');
  form(c, rect(120, 520, 134, 610), '#8a5fd0');
});
function wheel(c, x, y, r, turn, drum, t, state = {}) {
  form(c, (q) => q.arc(x, y, r, 0, 7), '#0b1244', orbIn(x, y, r, '#2f468f', 0.55));
  form(c, (q) => q.arc(x, y, 0.72 * r, 0, 7), '#b9c6ee', sh(x - r, y - r, x, y, '#ffffff', 0.9), sh(x + r, y + r, x, y, '#5f75c4', 0.8));
  if (drum < 1) for (let i = 0; i < 6; i++) { const a = turn + (i * Math.PI) / 3; form(c, (q) => q.arc(x + 0.45 * r * Math.cos(a), y + 0.45 * r * Math.sin(a), 0.11 * r, 0, 7), '#24367f'); }
  if (drum > 0) washDrum(c, x, y, 0.62 * r * xo(drum), t, state);
  else form(c, (q) => q.arc(x, y, 0.13 * r, 0, 7), '#5f75c4');
}
const sockSprite = (kind, n = 0) => art(`s1a sock ${kind} ${n}`, 260, 260, (c) => withUnit(2, () => { if (kind === 'pair') socks(c, 130, 130, 190, { roll: n * 40, l: 1, r: 0.5, shade: 0.6, top: 0.6 }); else sock(c, 130, 130, 190, { roll: n * 60, foot: 60, fat: 0.6, sway: n * 8, l: 1, r: 0.5, shade: 0.6, top: 0.5 }); }), 2);
/** How the socks lie at the bottom while the drum stands still: [x, y] in radii of the glass, angle. The first one is the one that is thrown in, it lies on top */
const HEAP = [[0.03, 0.4, 0.5], [0.42, 0.55, 2.2], [-0.42, 0.56, 1.1], [0.2, 0.72, 3.5], [-0.2, 0.74, 0.3], [-0.6, 0.42, 2.0], [0.62, 0.36, 1.2]];
/**
 * A washing drum behind its round glass: ringed socks go round in it. (x, y) = its middle, r = radius of the glass
 * still 0..1 = the socks lie in a heap at its bottom · water 0..1 · door = degrees its glass door stands open to the left, 0 = shut · without = this sock is not in it yet · big = how much larger the thrown one still is · topFirst = the thrown one lies on top of the others
 */
export function washDrum(c, x, y, r, t, { n = 7, speed = 2.1, glow = 1, still: lies = 0, water: level = 1, door = 0, without = -1, big = 1, topFirst = false } = {}) {
  if (r < 2) return;
  inside(c, (q) => q.arc(x, y, r, 0, 7), (q) => {
    form(q, rect(x - r, y - r, x + r, y + r), '#ffd98a', orb(x - 0.15 * r, y - 0.25 * r, 1.0 * r, '#fff6d8', 0.95 * glow), orbIn(x, y, 1.05 * r, '#c98a3e', 0.7));
    for (let i = 0; i < 22; i++) { const [a, d] = [t * speed + i * 2.4, r * Math.sqrt((i + 0.5) / 22) * 0.95]; form(q, (e) => e.arc(x + d * Math.cos(a), y + d * Math.sin(a), 0.022 * r, 0, 7), rgba('#b87a34', 0.5)); }
    for (let k = 0; k < n; k++) { // up along the wall, then they fall
      const i = topFirst ? n - 1 - k : k;
      if (i === without) continue;
      const v = (t * speed * 0.22 + i / n) % 1;
      const a = v < 0.62 ? mix(1.9, -1.9, v / 0.62) : null;
      const [sx, sy] = a !== null ? [0.62 * Math.cos(a), 0.62 * Math.sin(a)] : ((w) => [mix(-0.2, -0.24, w), mix(-0.586, 0.586, w * w)])((v - 0.62) / 0.38);
      const size = r * (0.66 + 0.1 * (i % 3)) * (i ? 1 : big);
      const [hx, hy, ha] = HEAP[i % HEAP.length];
      const spin = t * speed * 1.4 + i * 1.9;
      q.save(); q.translate(x + r * mix(sx, hx, lies), y + r * mix(sy, hy, lies)); q.rotate(lies > 0 ? spin + lies * Math.atan2(Math.sin(ha - spin), Math.cos(ha - spin)) : spin); q.drawImage(sockSprite('one', i % 3), -size / 2, -size / 2, size, size); q.restore();
    }
    const low = 0.66 * r * (1 - level);
    if (level > 0) form(q, (e) => { e.moveTo(x - r, y + low + 0.42 * r + 0.05 * r * Math.sin(t * 3)); for (let k = 0; k <= 12; k++) e.lineTo(x - r + (k / 6) * r, y + low + 0.46 * r + 0.05 * r * Math.sin(t * 4 + k * 0.9)); e.lineTo(x + r, y + r); e.lineTo(x - r, y + r); e.closePath(); }, rgba('#8fb0ff', 0.42), sh(0, y + low + 0.4 * r, 0, y + low + 0.6 * r, '#ffffff', 0.45));
    if (door <= 0) form(q, (e) => { e.arc(x, y, 0.9 * r, 3.6, 4.5); e.arc(x, y, 0.78 * r, 4.5, 3.6, true); e.closePath(); }, rgba('#ffffff', 0.6));
  });
  if (door > 0) return openDoor(c, x, y, r, door);
  c.save(); c.strokeStyle = '#eef2ff'; c.lineWidth = 0.13 * r; c.beginPath(); c.arc(x, y, 1.05 * r, 0, 7); c.stroke();
  c.strokeStyle = rgba('#5f75c4', 0.9); c.lineWidth = 0.03 * r; c.beginPath(); c.arc(x, y, 1.12 * r, 0, 7); c.stroke(); c.restore();
}
/** A point of the round glass door: [u, v] = where it sits on the shut door, from its middle, in radii of the glass. It hangs on the left. → [x, y] in radii, nearer to us = bigger */
const onDoor = ([u, v], degrees) => {
  const a = (degrees * Math.PI) / 180;
  const [X, Z] = [-1.115 + (1.115 + u) * Math.cos(a), (1.115 + u) * Math.sin(a)];
  const near = 8.4 / (8.4 - Z);
  return [-1.15 + (X + 1.15) * near, 0.35 + (v - 0.35) * near];
};
/** The glass door of the drum stands open: first the dark seal that it shuts on, then the door itself. Light comes out of the drum, so the side that looks there is warm */
function openDoor(c, x, y, r, degrees) {
  const circle = (radius, back = 0) => Array.from({ length: 72 }, (_, i) => (i / 36) * Math.PI).map((a) => { const [px, py] = onDoor([radius * Math.cos(a), radius * Math.sin(a)], degrees); return [x + r * (px + back), y + r * py]; });
  const hole = (outer, inner) => (q) => { trace(q, outer); trace(q, [...inner].reverse()); };
  c.save(); c.strokeStyle = '#2a3f98'; c.lineWidth = 0.1 * r; c.beginPath(); c.arc(x, y, 1.04 * r, 0, 7); c.stroke();
  c.strokeStyle = '#ffdf9c'; c.lineWidth = 0.022 * r; c.beginPath(); c.arc(x, y, 1.0 * r, 0, 7); c.stroke(); c.restore();
  const open = Math.sin((Math.min(90, degrees) * Math.PI) / 180);
  const thick = 0.085 * open; // its rim is as thick as a hand
  form(c, hole(circle(1.115, -thick), circle(0.985, -thick)), '#5f75c4', sh(x - 2 * r, 0, x - r, 0, '#2a3f98', 0.7));
  form(c, circle(0.985), rgba('#a9c0ff', mix(0.12, 0.42, open)), orb(x - 0.9 * r, y + 0.1 * r, 0.8 * r, '#ffe3a8', 0.55 * open));
  const glint = Array.from({ length: 17 }, (_, i) => 3.5 + i / 16);
  form(c, [...glint.map((a) => [0.88, a]), ...glint.reverse().map((a) => [0.75, a])].map(([d, a]) => { const [px, py] = onDoor([d * Math.cos(a), d * Math.sin(a)], degrees); return [x + r * px, y + r * py]; }), rgba('#ffffff', 0.6));
  form(c, hole(circle(1.115), circle(0.985)), '#eef2ff', sh(x - 1.7 * r, 0, x - 1.1 * r, 0, '#ffd28a', 0.7 * open));
}
/** In px of the last framing, from the middle of the drum: how large the hand is there */
const LAUNDRESS = { look: dress(['#8ea5e2', '#ffe2a8', '#22348a'], 'tan'), size: 520, full: 3.54 };
/**
 * 1.27: somebody washes the socks. Only a hand comes into the picture, it throws the last sock in, catches the glass door in the same swing and shuts it.
 * All in seconds of the film: comes = it is there · throws = the sock leaves it · takes = it has the edge of the door · shuts = the door clicks · leaves = it goes · gone = it is out of the picture · cam = camera of the van
 */
export function laundress(ctx, t, { comes, throws, takes, shuts, leaves, gone, door, cam }) {
  const { look, size, full } = LAUNDRESS;
  if (t <= comes - 0.45 || t >= gone) return;
  const [cx, cy, r] = onScreen([...VAN.wheels[0], 0.62 * VAN.r], cam);
  const k = cam.z / full;
  const put = ([x, y]) => [cx + x * k, cy + y * k];
  const edge = (degrees) => { const [x, y] = onDoor([1.05, 0.12], degrees); return [(x * r) / k, (y * r) / k]; };
  const held = edge(door(takes)).map((v, i) => v + [96, 86][i]);
  const shut = [352, 118];
  const along = clamp((edge(door(t))[0] - edge(door(takes))[0]) / (edge(0)[0] - edge(door(takes))[0])); // it goes where the edge of the door goes
  const [x, y] = put(t < takes
    ? kf(t, [[comes - 0.45, [1120, 980]], [comes, [430, 6], c3o], [throws - 0.06, [474, -14], s2], [takes, held, s2]])
    : t < shuts + 0.02 ? [mix(held[0], shut[0], along), mix(held[1], shut[1], along) + 40 * Math.sin(Math.PI * along)]
      : kf(t, [[shuts, shut], [leaves, [shut[0] + 4, shut[1] + 5], s2], [gone, [1180, 1010], c3i]]));
  const opens = s2(lin(throws - 0.03, throws + 0.1, t));
  const flat_ = s2(lin(takes - 0.05, shuts - 0.02, t)) * (1 - 0.5 * s2(lin(leaves, gone, t)));
  const flick = Math.sin(Math.PI * lin(throws - 0.09, takes, t));
  const o = {
    look, side: 'right', l: 1, top: 0.7, r: 0, shade: 1, t,
    pose: mixPose(mixPose(ROBOT.pinch3, ROBOT.hover, opens), ROBOT.flat, 0.85 * flat_),
    yaw: mix(118, 182, s2(lin(throws, shuts - 0.05, t))), roll: mix(mix(-78, -62, opens), -40, flat_) - 16 * flick,
    elbow: [x + 760 * k, y + 620 * k], grip: { way: [0, -1, 0], front: [0, 0, 1] },
  };
  const S = size * k;
  const small = 0.56;
  const hangs = (c, info) => { c.scale(small, small); const line = sock.held({ foot: 48, fat: 0.7, sway: 5 * Math.sin(8 * (t - comes)) * Math.exp(-3 * Math.max(0, t - comes)) })(c, info); return Array.isArray(line) ? line.map(([a, b]) => [a * small, b * small]) : line; };
  if (opens < 0.3) { // while it is closed nothing of the drum shows between its fingers: a shade of skin lies behind them
    const { thumb, index, knuckles } = handAt(x, y, S, o);
    const bent = [mix(knuckles.index[0], index[0], 0.6) - 0.08 * S, mix(knuckles.index[1], index[1], 0.6)];
    form(ctx, [knuckles.index, bent, index, thumb, knuckles.thumb].map(([px, py]) => [px, py]), mixHex(look.skin[0], look.skin[2], 0.6));
  }
  if (t <= throws) return hand(ctx, x, y, S, { ...o, holds: hangs });
  const near = s2(lin(takes, shuts, t)) * (1 - s2(lin(leaves, leaves + 0.2, t))); // its shadow, when it lies on the glass: the lamp of the drum is behind, so it falls to us and to the right
  if (near > 0) form(ctx, handPath(x + 26 * k, y + 30 * k, S, o), rgba('#0a1250', 0.42 * near));
  hand(ctx, x, y, S, o);
}
/** The sock in the air, from the hand to its place in the heap. u 0..1 */
export function thrownSock(ctx, u, { from, cam }) {
  if (u <= 0 || u >= 1) return;
  const [cx, cy, r] = onScreen([...VAN.wheels[0], 0.62 * VAN.r], cam);
  const k = cam.z / LAUNDRESS.full;
  const [hx, hy, ha] = HEAP[0];
  const v = 1 - (1 - u) ** 1.7;
  const [x, y] = [mix(cx + from[0] * k, cx + r * hx, v), mix(cy + from[1] * k, cy + r * hy, v) - 300 * k * Math.sin(Math.PI * u) ** 0.8];
  const size = mix(360 * k, 1.5 * 0.66 * r * (190 / 260), v);
  sock(ctx, x, y, size, { roll: mix(84, (ha * 180) / Math.PI, v) + 95 * Math.sin(Math.PI * u) ** 0.8, foot: 60, fat: 0.6, sway: 0, l: 1, r: 0.5, shade: 0.6, top: 0.5 });
}
/**
 * 1.24 to 1.27. gone px = how far the van still is to the left · dip = it brakes · driver, door, ramp, helper, texts 0..1 · bubbles = seconds since the first · drum 0..1 the rear wheel is a drum · suds = seconds since it washes · names = [0..1 × 4] · clock = t of the drum, laundry = its state, see washDrum() · over(ctx) = who stands in front of all this
 */
export function theVan(ctx, t, { gone = 0, dip = 0, driver = 0, door = 0, ramp = 0, helper = 0, texts = 0, bubbles = -1, drum = 0, suds = 0, names = [0, 0, 0, 0], clock = t, laundry: drumState = {}, over, cam }) {
  layer(ctx, cam, 0.7, (c) => c.drawImage(vanStreet(), 0, -10));
  layer(ctx, cam, 1, (c) => {
    // your mat on the pavement
    form(c, [[680, 962], [1060, 962], [1090, 1022], [650, 1022]], '#e6dcc4', (q) => { for (let i = 0; i < 9; i++) form(q, [[680 + i * 44, 962], [700 + i * 44, 962], [674 + i * 50, 1022], [651 + i * 50, 1022]], '#2f55c4'); });
    c.save();
    c.translate(-gone, 0);
    form(c, [[1790, 612], [1790, 654], [2700, 900], [2700, 480]], null, sh(1780, 0, 2500, 0, '#ffe9b0', 0.8, 1.6));
    c.save();
    c.translate(960, 800); c.rotate(0.012 * dip); c.translate(-960, -800);
    c.drawImage(vanShell(), 0, 0);
    halo(c, 1776, 632, 150, '#ffe9b0', 0.95, { grain: 0.3 });
    label(c, 'DRIVER', 1296, 606, names[0]);
    label(c, 'TEXTS', 196, 632, names[2]);
    label(c, 'LAUNDRY', 134, 738, names[3], 22);
    if (driver > 0) {
      const path = (q) => { q.moveTo(1288, 352); q.lineTo(1376, 352); q.bezierCurveTo(1440, 372, 1490, 452, 1528, 520); q.lineTo(1288, 520); q.closePath(); };
      inside(c, path, (q) => { q.globalAlpha *= lin(0, 0.4, driver); form(q, rect(1280, 340, 1540, 530), mixHex('#12205f', '#ffc86a', step16(driver)), orb(1330, 380, 200, '#fff0c0', 0.9 * driver)); personS(q, 1372, 806, 430, { t, look: DARKBLUE, arms: 'desk', hair: 'short', l: 0.8 * driver, r: 0.4, shade: 0.7, nod: 0.12 * Math.sin(t * 2.6) }); form(q, limb([[1470, 536], [1492, 470]], [7, 7], 12), '#141d58'); });
      halo(c, 1400, 440, 260, '#ffc86a', 0.35 * driver);
    }
    // the sliding door, warm behind it
    if (door > 0) {
      inside(c, rect(694, 332, 1128, 768), (q) => {
        form(q, rect(692, 330, 1130, 770), '#ffcf7a', orb(910, 440, 330, '#fff3cf', 0.95), sh(0, 770, 0, 600, '#c98a3e', 0.7));
        for (const y of [470, 600]) { form(q, rect(692, y, 1130, y + 12), '#a8662c'); for (let i = 0; i < 5; i++) form(q, (e) => e.roundRect(712 + i * 84, y - 66 + 10 * (i % 2), 66, 66 - 10 * (i % 2), 6), ['#2f55c4', '#5f86ea', '#7a5cc8'][(i + (y > 500 ? 1 : 0)) % 3], sh(712 + i * 84, y - 60, 750 + i * 84, y, '#cfe0ff', 0.6)); }
        const x = 692 - 400 * door;
        form(q, rect(x, 330, x + 438, 770), '#cfd8f6', sh(x + 438, 0, x + 300, 0, '#ffe3a0', 0.7), sh(x, 0, x + 200, 0, '#ffffff', 0.5));
      });
      halo(c, 910, 640, 480, '#ffcf7a', 0.4 * door, { flat: 0.7 });
      if (helper <= 0) inside(c, rect(Math.min(1128, 1130 - 400 * door), 332, 1128, 790), (q) => roller(q, t, 0)); // the helper waits behind the leaf
    }
    // the rear window
    if (texts > 0) inside(c, (q) => q.roundRect(188, 352, 392, 220, 18), (q) => {
      q.globalAlpha *= lin(0, 0.3, texts);
      form(q, rect(180, 340, 590, 580), mixHex('#12205f', '#4f7dea', step16(texts)), orb(400, 470, 260, '#dfeaff', 0.8 * texts));
      const press = Math.max(0, Math.sin(t * 11)) * (Math.sin(t * 2.3) > -0.55 ? 1 : 0);
      hand(q, 408, 540 + 190 * (1 - xo(texts)), 250, { look: TEXTER, pose: mixPose(ROBOT.phone, ROBOT.relaxed, 0.12 * press), yaw: 8, roll: -24, elbow: [520, 1100], l: 0.9, r: 0.5, shade: 0.7, holds: phone.held({ screen: (e) => { form(e, rect(-175, -373, 175, 373), '#eef4ff'); for (let i = 0; i < 5; i++) form(e, (k) => k.roundRect(i % 2 ? -20 : -150, -320 + i * 100, 170, 64, 30), i % 2 ? '#2f63e0' : '#c3cff0'); } }) });
    });
    // wheels
    const turn = -gone / VAN.r;
    wheel(c, ...VAN.wheels[1], VAN.r, turn, 0, t);
    wheel(c, ...VAN.wheels[0], VAN.r, turn, drum, clock, drumState);
    if (drumState.door > 0) halo(c, ...VAN.wheels[0], 190, '#ffcf7a', 0.4 * Math.sin((Math.min(90, drumState.door) * Math.PI) / 180) * drum, { grain: 0.3 }); // open it lights up what is in front of it
    bubblesUp(c, suds, VAN.wheels[0]);
    c.restore();
    // three bubbles
    for (let i = 0; i < 3; i++) {
      const v = bubbles - i * 0.2;
      if (v <= 0) continue;
      const u = xo(v / 0.7);
      const [bx, by, w] = [240 + i * 178, 330 - 84 * i - 14 * Math.min(2, v) + 60 * (1 - u), [190, 230, 170][i]];
      scaled(c, bx, by, mix(0.3, 1, bk(clamp(v / 0.3), 1.6)), (q) => {
        const line = (e) => { e.roundRect(-40, -84, w, 76, 34); e.moveTo(-14, -20); e.lineTo(22, -10); e.lineTo(-30, 14); e.closePath(); };
        form(q, line, i % 2 ? '#2f63e0' : P.cream, sh(-40, -84, 60, -20, i % 2 ? '#8fb0ff' : '#ffffff', 0.8));
        for (let k = 0; k < 3; k++) form(q, (e) => e.arc(-40 + w / 2 - 26 + k * 26, -46 - 5 * Math.max(0, Math.sin(t * 6 - k)), 8, 0, 7), i % 2 ? '#dfe8ff' : '#2450b8');
      });
    }
    c.restore();
    // a ramp falls out of the door onto the pavement, and the helper rolls the box down on it to your mat
    if (door > 0) inside(c, ramp < 0.5 ? rect(Math.max(694, 1130 - 400 * door), 332, 1128, 800) : rect(-W, 0, 3 * W, 2 * H), (q) => flap(q, ramp));
    if (helper > 0) roller(c, t, helper);
  });
  over?.(ctx);
}
/** The ramp hangs on the sill of the door. down 0 = it stands upright in the door … 1 = it lies on the pavement, before your mat */
function flap(c, down) {
  const [hinge, edge, half] = [774, mix(590, 962, down), mix(206, 246, down)];
  const x = 911;
  const at_ = (u, side) => [x + side * mix(206, half, u), mix(hinge, edge, u)];
  const under = down < 0.5; // until it is past the level we see it from below
  form(c, [at_(0, -1), at_(0, 1), at_(1, 1), at_(1, -1)], under ? '#5f75c4' : '#a9b8ec', ...(under ? [] : [sh(0, hinge, 0, mix(hinge, edge, 0.85), '#ffdf9c', 0.95), sh(0, edge + 10, 0, mix(hinge, edge, 0.55), '#5f75c4', 0.8)]));
  if (!under) for (let i = 1; i < 9; i++) { const [a, b] = [(i / 9) ** 0.9, (i / 9) ** 0.9 + 0.022]; form(c, [at_(a, -0.94), at_(a, 0.94), at_(b, 0.94), at_(b, -0.94)], rgba('#5f75c4', 0.75)); }
  for (const side of [-1, 1]) form(c, [at_(0, side), at_(1, side), [at_(1, side)[0] - side * 13, edge], [at_(0, side)[0] - side * 10, hinge]], under ? '#7f94da' : '#dfe6fb');
  form(c, [at_(1, -1), at_(1, 1), [x + half, edge + 9], [x - half, edge + 9]], '#26398f');
}
/** The helper with the box: helper 0 = stands in the door of the van … 1 = the box stands on your mat */
function roller(c, t, helper) {
  const u = s2(helper);
  const [x, y] = [mix(985, 1010, u), mix(762, 990, u)];
  const h = mix(330, 440, u);
  const [bx, by, w] = [x - 0.47 * h, y + 0.012 * h, 0.52 * h];
  const [gx, gy] = [x - 0.186 * h, y - 0.68 * h]; // where her hand is
  const long = 0.17 * h * s2(lin(0.04, 0.4, helper)); // the light of the van is behind them, so their shadows lie towards us
  for (const [from, to, y0] of [[bx - 0.42 * w, bx + 0.42 * w, by - 0.02 * w], [x - 0.09 * h, x + 0.1 * h, y - 4]]) form(c, [[from, y0], [to, y0], [to + 0.35 * long, y0 + long], [from - 0.2 * long, y0 + long]], rgba('#0a1250', 0.5));
  form(c, limb([[bx + 0.45 * w, by - 0.68 * w], [bx + 0.468 * w, by - 0.96 * w], [gx - 0.004 * h, gy + 0.05 * h], [gx + 0.004 * h, gy - 0.04 * h]], [0.026 * w, 0.026 * w, 0.026 * w, 0.026 * w], 20), '#9db0ff', sh(gx, gy, bx + 0.45 * w, by - 0.7 * w, '#ffffff', 0.5));
  personS(c, x, y, h, { t, look: HELPER, hair: 'bun', flip: true, arms: 'pull', ph: (u * 200) / (0.6 * 440), amp: Math.sin(Math.PI * clamp(helper)), l: 0.9, r: 0.8, shade: 0.55 });
  rollBox(c, bx, by, w, u * 5);
}
/** Soap bubbles out of the seal of the drum in the wheel, they drift to the left over the side of the van. v = seconds since it washes */
function bubblesUp(c, v, [x, y]) {
  if (v <= 0) return;
  const random = prng(27);
  for (let i = 0; i < 15; i++) {
    const [born, a, size, left, up, phase] = [0.1 * i, -Math.PI * (0.3 + 0.62 * random()), 4.5 + 8.5 * random() ** 1.7, 26 + 44 * random(), 4 + 20 * random(), 6.3 * random()];
    const life = v - born;
    if (life <= 0) continue;
    const out = 72 + 34 * xo(life / 0.8);
    const [bx, by] = [x + out * Math.cos(a) - left * life, y + out * Math.sin(a) - up * life + 3 * Math.sin(life * 2.8 + phase)];
    const r = size * bk(clamp(life / 0.3), 1.5);
    form(c, (q) => q.arc(bx, by, r, 0, 7), rgba('#7f9cf0', 0.34), orbIn(bx, by, r, '#ffffff', 0.9));
    form(c, (q) => { q.arc(bx, by, r, 0, 7); q.arc(bx, by, r - 0.9, 7, 0, true); }, rgba('#4a68d8', 0.75));
    form(c, (q) => q.ellipse(bx - 0.38 * r, by - 0.42 * r, 0.24 * r, 0.14 * r, -0.7, 0, 7), '#ffffff');
  }
}
/** A word on the paint of the van, comes up from behind its own baseline. From u = 1 to 2 it goes down again */
function label(c, text, x, y, u, size = 62, color = '#16246e') {
  if (u > 0 && u < 2) inside(c, rect(x - 10, y - size, x + 700, y + 0.16 * size), (q) => type(q, text, x, y + 1.1 * size * (u > 1 ? c3i(u - 1) : 1 - xo(u)), { size, font: 'sans', weight: 800, sp: 0.03 * size, color }));
}
/** A crate on two wheels. (x, y) = floor under its middle, w = its width */
function rollBox(c, x, y, w, turn) {
  form(c, (q) => q.roundRect(x - 0.5 * w, y - 0.86 * w, w, 0.76 * w, 0.05 * w), '#2f63e0', sh(x - 0.5 * w, y - 0.86 * w, x + 0.2 * w, y - 0.4 * w, '#9db8ff', 0.8), sh(x + 0.5 * w, y, x, y - 0.3 * w, '#16308a', 0.8));
  form(c, (q) => q.roundRect(x - 0.53 * w, y - 0.92 * w, 1.06 * w, 0.13 * w, 0.04 * w), '#4f7dea', sh(0, y - 0.92 * w, 0, y - 0.8 * w, '#cfe0ff', 0.7));
  for (const one of [-1, 1]) { const [cx, cy, r] = [x + one * 0.34 * w, y - 0.09 * w, 0.09 * w]; form(c, (q) => q.arc(cx, cy, r, 0, 7), '#0b1244'); form(c, (q) => q.arc(cx + 0.4 * r * Math.cos(turn), cy + 0.4 * r * Math.sin(turn), 0.22 * r, 0, 7), '#9db0ff'); }
  type(c, 'HELPER', x, y - 0.6 * w, { size: 0.2 * w, font: 'sans', weight: 800, sp: 0.01 * w, align: 'center', color: P.cream });
}
/** The crew: dark coats of their own, nobody wears yellow */
const DARKBLUE = dress('slate', 'light', { hair: '#2a1d3e' });
const HELPER = dress(['#0f6a7c', '#bfeef0', '#063542'], 'brown', { hair: '#17132e' });
const TEXTER = dress(['#4d3a86', '#d9c8ff', '#231a4c'], 'light', { hair: '#6a4a3a' });

// ── 1.28, 1.29: the laundromat at night ──
export const PORT = { x: 1240, y: 452, r: 252 };
/** The front of a machine, (x, y) = the middle of its glass: how far it goes up from there, how wide and high it is, and how far it is to the next one beside it and above it */
const FRONT = { up: 532, wide: 736, high: 930, beside: 770, above: 944 };
/** light = the steps of form() for the light on the front · warm = its left edge catches the light of the glass beside it */
function machineFront(c, x, y, { warm = false, light = [] } = {}) {
  const [x0, y0] = [x - FRONT.wide / 2, y - FRONT.up];
  form(c, (q) => q.roundRect(x0, y0, FRONT.wide, FRONT.high, 26), '#2744ac', ...light, sh(x0 + 736, 0, x0 + 560, 0, '#101f70', 0.8), sh(x0, 0, x0 + 90, 0, warm ? '#c9a878' : '#1b3292', 0.6));
  form(c, (q) => q.roundRect(x0 + 40, y0 + 22, 214, 40, 12), '#1b3292', sh(x0 + 40, 0, x0 + 150, 0, '#5f7ce0', 0.5)); // the drawer for the soap
}
function darkGlass(c, x, y, light = [], from = -1, k = 1) {
  form(c, (q) => q.arc(x, y, 268 * k, 0, 7), '#7f95d8', ...light);
  form(c, (q) => q.arc(x, y, 226 * k, 0, 7), '#0b1450', sh(x + from * 230, y, x + from * 90, y, '#5a6fd0', 0.6));
}
/** What the picture holds beyond the edges of the screen: it ends in the gaps between the machines */
const AROUND = { x: -1455, y: -1031, w: 3850, h: 2151 };
const laundry = () => still('laundromat', (c) => {
  const { x, y } = PORT;
  c.translate(-AROUND.x, -AROUND.y);
  form(c, rect(AROUND.x, AROUND.y, AROUND.x + AROUND.w, AROUND.y + AROUND.h), '#0f1c66');
  // machines, one beside the other and one above the other
  for (let row = 0; row > -2; row--) for (let i = -3; i < 2; i++) {
    const [mx, my] = [x + i * FRONT.beside, y + row * FRONT.above];
    machineFront(c, mx, my, { warm: !row && i > 0, light: [orb(x, y, 760, '#7f95e6', 0.85)] });
    if (row || (i && i !== -1)) darkGlass(c, mx, my, [orb(x, y, 1100, '#e0c090', 0.5)], i > 0 ? -1 : 1);
  }
  const [left, right, low] = [AROUND.x, AROUND.x + AROUND.w, AROUND.y + AROUND.h];
  form(c, rect(left, 842, right, 860), '#0a1250');
  form(c, rect(left, 860, right, low), '#16298a');
  const S = stage({ x: 0, h: 0.3, d: 2.6, yh: 770, f: 1500, cx: x });
  tileFloor(c, S, { x0: -7.14, x1: 5.04, z0: -1.3, z1: 4.2, size: 0.42, seed: 23, tones: ['#101f70', '#2c4cc0', '#b8a0a8'], joint: '#0a1250', light: (px, pz) => 0.16 + 0.85 * Math.exp(-((px / 0.62) ** 2) - ((pz - 0.6) / 2.4) ** 2) });
}, AROUND.w, AROUND.h);
/** Where pair i of the 25 sits round the glass, far = px from its middle */
export const wreathAt = (i, far = 392) => { const a = -Math.PI / 2 + (i / 25) * 2 * Math.PI; return { x: PORT.x + far * Math.cos(a), y: PORT.y + far * Math.sin(a) * 0.985, a }; };
/** So many pairs are on their way at the same time */
export const IN_THE_AIR = 6;
/** The one machine that runs, with its wreath of pairs and with what stands beside it. pairs: below 0 the first of them are in the air. floor 0..1 = its light on the floor · room 0..1 = its light on everything else · tuck 0..1 = the pairs move together, close to the glass · eye 0..1 = the machine to the left has its glass */
function runs(c, t, { pairs = 0, letters, floor = 1, room = 1, tuck = 0, eye = 0 }) {
  const { x, y, r } = PORT;
  if (room > 0) {
    c.save(); c.globalAlpha *= room; c.drawImage(laundry(), AROUND.x, AROUND.y, AROUND.w, AROUND.h); c.restore();
    halo(c, x, y, 620, '#ffcf7a', (0.62 + 0.05 * Math.sin(t * 6.3)) * room, { grain: 0.3 });
  }
  washDrum(c, x, y, r, t, { n: 9 });
  letters?.(c);
  if (eye > 0) darkGlass(c, x - FRONT.beside, y, [], 1, eye);
  if (floor > 0) halo(c, x, 960, 520, '#ffcf7a', 0.5 * floor, { flat: 0.2 });
  for (let i = 0; i < 25; i++) {
    const u = lin(i + 1 - IN_THE_AIR, i + 1, pairs);
    if (u <= 0) continue;
    const to = wreathAt(i, mix(392, 330, tuck));
    const v = 1 - (1 - u) ** 1.5;
    const from = [x + (i % 2 ? 210 : -170) + 90 * Math.sin(i * 2.4), H + 170]; // they are thrown from the front, over the lower edge, so none of them crosses the number
    const [px, py] = [mix(from[0], to.x, v), mix(from[1], to.y, v) - 150 * Math.sin(Math.PI * v)];
    const size = 1.36 * mix(104, 84, tuck) * mix(1.9, 1, v);
    c.save(); c.translate(px, py); c.rotate(to.a + Math.PI / 2 + (1 - v) * (i % 2 ? 5 : -5)); c.drawImage(sockSprite('pair', 0), -size / 2, -size / 2, size, size); c.restore();
  }
}
/** His legs, as tall as houses, in the light of the glass. Between them at SPLIT there is nothing, so each can come down for itself */
const SPLIT = 553;
const hisLegs = () => still('his legs', (c) => {
  giant(c, PORT.x - 690, 1010, 2350, { only: ['legs'], eye: 60, far: 1500, yaw: 150, wide: 0.42, l: 0.25, r: 1, shade: 0.66, light: '#ffe0a0', t: 0 });
  c.globalCompositeOperation = 'source-atop';
  for (const [from, to, edge, deep, alpha] of [[-60, SPLIT, 520, 170, 0.5], [SPLIT, W, 975, 210, 0.78]]) inside(c, rect(from, -20, to, H + 20), sh(edge, 520, edge - deep, 545, '#ffc868', alpha));
});
/** feet = [left, right], each 0 = high above the picture … 1 = it stands on the tiles · leave 0..1 = they go · pairs 0..25 · letters(c) */
export function laundromat(ctx, t, { feet = [1, 1], leave = 0, pairs = 0, letters, cam }) {
  layer(ctx, cam, 0.9, (c) => runs(c, t, { pairs, letters }));
  if (leave < 1) layer(ctx, cam, 1.1, (c) => {
    // two socks as tall as houses, one after the other they come down without a sound
    feet.forEach((down, i) => {
      const lift = -1190 * (1 - down) - 1300 * s2(leave);
      if (lift < -1160) return;
      const [x0, x1] = i ? [560, 1010] : [110, 470];
      const near_ = clamp(1 + lift / 420);
      if (near_ > 0) form(c, [[x0 + 30, 1000], [x1 - 40, 1000], [x1 - 150 - 40 * near_, 1000 + 96 * near_], [x0 - 330 * near_, 1000 + 96 * near_]], rgba('#070d3c', 0.72 * near_)); // the glass is behind him, to the right
      inside(c, i ? rect(SPLIT, -20 + lift, W, H + 20) : rect(-60, -20 + lift, SPLIT, H + 20), (q) => q.drawImage(hisLegs(), -200 * s2(leave), lift, W, H));
    });
  });
}

// ── 1.30, 1.31: forty of these machines, each with its wreath of 25: a thousand ──
const [COLS, ROWS] = [10, 4];
/** The wall is the laundromat, only much further away: the same machines at the same distances. SMALL = its measure, HERS = the machine that we come from */
const SMALL = 58 / PORT.r;
const HATCH = (col, row) => ({ x: 960 + (col - (COLS - 1) / 2) * FRONT.beside * SMALL, y: 184 + row * FRONT.above * SMALL + FRONT.up * SMALL, r: 58 });
const HERS = { col: 6, row: 3 };
const ALL = Array.from({ length: COLS * ROWS }, (_, i) => { const [col, row] = [i % COLS, Math.floor(i / COLS)]; return { col, row, ...HATCH(col, row), hers: col === HERS.col && row === HERS.row, far: Math.hypot(col - HERS.col, 1.2 * (row - HERS.row)) / 7 }; });
const fortyMachines = () => still('forty machines', (c) => {
  form(c, rect(0, 0, W, H + 220), '#0f1c66');
  form(c, rect(74, 48, W - 74, 164), '#0a1250', sh(74, 48, 400, 134, '#2744ac', 0.6));
  for (const { x, y } of ALL) scaled(c, x, y, SMALL, (q) => { machineFront(q, 0, 0); darkGlass(q, 0, 0, [], 1); });
  const foot = 184 + ROWS * FRONT.above * SMALL;
  form(c, rect(0, foot - 6, W, foot), '#0a1250');
  form(c, rect(0, foot, W, H + 220), '#1a3196', sh(0, foot, 0, foot + 60, '#3f5fce', 0.5));
}, W, H + 220, 2);
/** What a machine throws round itself when it runs, and its 25 pairs, both small and ready painted, 260 units wide */
const shineOver = () => still('small shine', (c) => halo(c, 130, 130, 130, '#ffcf7a', 0.75, { grain: 0.3 }), 260, 260, 2);
const smallPair = () => still('small pair', (c) => c.drawImage(sockSprite('pair', 0), 0, 0, 30, 30), 30, 30, 3);
const pairAt = (i) => { const { x, y, a } = wreathAt(i, 330); return [(x - PORT.x) * SMALL, (y - PORT.y) * SMALL, a + Math.PI / 2]; };
const smallWreath = () => still('small wreath', (c) => { for (let i = 0; i < 25; i++) { const [x, y, a] = pairAt(i); c.save(); c.translate(130 + x, 130 + y); c.rotate(a); c.drawImage(sockSprite('pair', 0), -13.2, -13.2, 26.4, 26.4); c.restore(); } }, 260, 260, 3);
/** A round door that swings open to the left, (x, y) = the middle of its hole, open 0 = shut */
function roundDoor(c, x, y, r, open) {
  const w = Math.cos(open * 1.9);
  const [wide, cx] = [Math.max(0.05, Math.abs(w)), x - 1.08 * r + 1.08 * r * w];
  form(c, (q) => { q.ellipse(cx, y, 1.08 * r * wide, 1.08 * r, 0, 0, 7); q.ellipse(cx, y, 0.84 * r * wide, 0.84 * r, 0, 0, 7, true); }, '#dfe6fb', sh(cx - r * wide, y - r, cx, y, '#ffffff', 0.7), sh(cx, y + r, cx, y, '#7f95d8', 0.6));
  form(c, (q) => q.ellipse(cx, y, 0.84 * r * wide, 0.84 * r, 0, 0, 7), rgba('#8fb0ff', 0.34), sh(cx - r * wide, y - r, cx, y, '#ffffff', 0.5));
}
/** All socks of the avalanche, each a pure function of the time since the hatches sprang open */
const AVALANCHE = () => memo('s1a avalanche', () => {
  const random = prng(1000);
  return Array.from({ length: 330 }, (_, i) => {
    const from = HATCH(Math.floor(random() * COLS), Math.floor(random() * ROWS));
    return { from, born: 0.02 + 1.35 * random() ** 1.1, drift: (random() - 0.5) * 760, spin: (random() - 0.5) * 9, size: 74 + 40 * random(), lane: random(), kind: i % 4 === 0 ? 'one' : 'pair', n: i % 3 };
  }).sort((a, b) => a.lane - b.lane);
});
/**
 * The wall. away 0 = we are still so near that her machine is as large as before, its glass on the circle `from` … 1 = all forty are there · one = the options of runs() for her machine
 * lamp(far) 0..1 = the machine that is so far from hers runs · letters(c) = on the board over the machines · burst = seconds since the doors sprang open, below 0 they are shut
 */
export function fortyHatches(ctx, t, { away = 1, from = null, one = {}, lamp = () => 1, letters, burst = -1, cam }) {
  const her = HATCH(HERS.col, HERS.row);
  const to = onScreen([her.x, her.y, her.r], cam, 0.8);
  const near_ = from ?? to;
  const r = Math.exp(mix(Math.log(near_[2]), Math.log(to[2]), away));
  const way = from ? (near_[2] - r) / (near_[2] - to[2]) : 1; // along the straight line of a lens that only goes back
  const [px, py] = [mix(near_[0], to[0], way), mix(near_[1], to[1], way)];
  // three drums turn, all the others are one of these three
  const drums = burst < 0.4 ? [0, 1, 2].map((k) => { const [sheet, q] = page(`s1a small drum ${k}`, 168, 168); withUnit(1, () => washDrum(q, 84, 84, 70, t + 1.7 * k, { n: 7 })); return sheet; }) : [];
  scaled(ctx, px, py, r / her.r, (c) => {
    c.translate(-her.x, -her.y);
    c.drawImage(fortyMachines(), 0, 0, W, H + 220);
    letters?.(c);
    const arrived = s2(lin(0.72, 1, away)); // the light round her machine turns into the light that each of them has
    const shine = (x, y, alpha) => { c.save(); c.globalAlpha *= alpha; c.drawImage(shineOver(), x - 130, y - 130, 260, 260); c.restore(); };
    if (away < 1 && arrived > 0) shine(her.x, her.y, arrived);
    if (away < 1) scaled(c, her.x, her.y, SMALL, (q) => { q.translate(-PORT.x, -PORT.y); runs(q, t, { ...one, pairs: 25, floor: 1 - away, room: 1 - arrived }); });
    for (const { col, row, x, y, r: hole, hers, far } of ALL) {
      const on = hers ? arrived : lamp(far);
      const v = burst - 0.03 * ((col * 5 + row * 3) % 8);
      const open = v > 0 ? spring(v, 2.2, 6) : 0;
      if (on > 0 && !(hers && away < 1)) shine(x, y, on * (1 - 0.5 * clamp(open)));
      if (open > 0.01) {
        form(c, (q) => q.arc(x, y, hole, 0, 7), '#ffcf7a', orb(x, y, hole, '#fff3cf', 0.95));
        for (const [k, dx, dy] of [[0, -20, 12], [1, 22, 16], [2, 2, -18]]) c.drawImage(sockSprite('pair', k), x + dx - 37, y + dy - 37, 74, 74);
      } else if (hers) {
        if (away >= 1) washDrum(c, x, y, hole, t, { n: 9 });
      } else if (on > 0) { c.save(); c.globalAlpha *= on; c.drawImage(drums[(col + row) % 3], x - 69.6, y - 69.6, 139.2, 139.2); c.restore(); }
      if (v <= 0 && on > 0 && !(hers && away < 1)) { const k = hers ? 1 : mix(0.72, 1, bk(on, 2)); c.save(); if (!hers) c.globalAlpha *= lin(0, 0.3, on); c.drawImage(smallWreath(), x - 130 * k, y - 130 * k, 260 * k, 260 * k); c.restore(); }
      if (v > 0 && v < 1.3) for (let i = 0; i < 25; i++) { // the wreath comes off its door, pair by pair
        const [dx, dy, a] = pairAt(i);
        const w = v - 0.012 * ((i * 7 + col * 3) % 25);
        const [fx, fy] = w > 0 ? [dx * (1 + 0.5 * w), dy + 900 * w * w] : [dx, dy];
        if (y + fy > H + 60) continue;
        c.save(); c.translate(x + fx, y + fy); c.rotate(a + (w > 0 ? (i % 2 ? 6 : -6) * w : 0)); c.drawImage(smallPair(), -13.2, -13.2, 26.4, 26.4); c.restore();
      }
      if (open > 0.01) roundDoor(c, x, y, hole, open);
    }
  });
  if (burst > 0) layer(ctx, cam, 1, (c) => {
    for (const { from, born, drift, spin, size, lane, kind, n } of AVALANCHE()) {
      const v = burst - born;
      if (v <= 0) continue;
      const floor_ = mix(930, 1120, lane);
      const fallen = Math.sqrt((2 * Math.max(10, floor_ - from.y)) / 2300);
      const near_ = mix(0.75, 2.3, lane);
      const grow = mix(0.7, near_, s2(lin(0, fallen + 0.7, v)));
      const roll_ = Math.max(0, v - fallen);
      const x = from.x + drift * lin(0, 1.4, v) + (from.x - 960) * 0.5 * roll_ * lane;
      const y = v < fallen ? from.y + 0.5 * 2300 * v * v : floor_ - Math.abs(Math.sin(roll_ * 6)) * 90 * Math.exp(-3.2 * roll_) + 60 * roll_ * lane;
      const s = size * grow;
      c.save(); c.translate(x, y - 0.3 * s); c.rotate(spin * v + n); c.drawImage(sockSprite(kind, n), -0.68 * s, -0.68 * s, 1.36 * s, 1.36 * s); c.restore();
    }
    heap(c, t, s2(lin(0.45, 1.75, burst)));
  });
}
/** The heap of socks that rises in front, u 0..1 = up to the middle of the picture */
export function heap(c, t, u, seed = 5) {
  if (u <= 0) return;
  const random = prng(seed);
  const top_ = (x) => 1290 - 800 * u + 120 * Math.sin((x / 124) * 0.55 + seed) * u;
  form(c, (q) => { q.moveTo(-60, H + 40); for (let x = -60; x <= W + 60; x += 60) q.lineTo(x, top_(x) + 70); q.lineTo(W + 60, H + 40); q.closePath(); }, '#1f3a9e');
  const rows = Math.ceil((H + 160 - 1290 + 800 * u + 120) / 118);
  for (let row = 0; row < Math.min(rows, 15); row++) for (let i = 0; i < 17; i++) {
    const [dx, dy, a, k] = [random() * 70, random() * 40, random() * 6.3, random()];
    const top = 1290 - 800 * u + row * 118 + 120 * Math.sin(i * 0.55 + seed) * u;
    const s = 198 + 34 * k;
    c.save(); c.translate(-40 + i * 124 + dx, top + dy + 5 * Math.sin(t * 5 + i + row) * (1 - u)); c.rotate(a + 0.8 * (1 - u) * (k - 0.5) * 6); c.drawImage(sockSprite(k < 0.3 ? 'one' : 'pair', i % 3), -0.68 * s, -0.68 * s, 1.36 * s, 1.36 * s); c.restore();
  }
}

// ── 1.33, 1.34: the people of paper ──
/** What each of them carries. The order from the left, he stands between the third and the fourth. */
export const CREW_OF_PAPER = ['wheel', 'box', 'goggles', 'goggles', 'phone', 'sock'];
/** One of them, 1000 units high, feet at y = 0, 500 wide, cut out of folded paper: the left half lies in the light, the right half in the shadow of the fold. open 0..1 */
function paperPerson(c, thing, tone) {
  const cut = (one) => (q) => { // half a figure, one = side
    q.moveTo(0, -1000); q.bezierCurveTo(one * 84, -1000, one * 100, -912, one * 80, -856); q.bezierCurveTo(one * 66, -820, one * 38, -806, one * 34, -776);
    q.bezierCurveTo(one * 110, -768, one * 156, -748, one * 178, -700); q.lineTo(one * 262, -520); q.lineTo(one * 262, -424); q.lineTo(one * 218, -438); q.lineTo(one * 138, -590);
    q.lineTo(one * 124, -430); q.lineTo(one * 132, -20); q.lineTo(one * 150, 0); q.lineTo(one * 34, 0); q.lineTo(one * 24, -350); q.lineTo(0, -372); q.closePath();
  };
  form(c, cut(-1), tone[0], sh(-260, -900, -20, -500, tone[1], 0.8));
  form(c, cut(1), tone[2], sh(0, -700, 200, -600, tone[0], 0.55));
  const ink = '#2443ad';
  const print = (path, ...steps) => form(c, path, ink, ...steps);
  if (thing === 'wheel') { c.strokeStyle = ink; c.lineWidth = 26; c.beginPath(); c.arc(0, -520, 104, 0, 7); c.stroke(); print((q) => q.arc(0, -520, 28, 0, 7)); for (const a of [0.5, 2.64, 4.71]) print(limb([[0, -520], [100 * Math.cos(a), -520 + 100 * Math.sin(a)]], [13, 13], 8)); }
  if (thing === 'box') { print((q) => q.roundRect(-118, -560, 236, 190, 14)); form(c, rect(-118, -500, 118, -486), tone[1]); print((q) => { q.arc(-70, -346, 24, 0, 7); q.moveTo(94, -346); q.arc(70, -346, 24, 0, 7); }); }
  if (thing === 'phone') { print((q) => q.roundRect(-62, -640, 124, 226, 22)); form(c, (q) => q.roundRect(-44, -616, 88, 160, 8), tone[1]); for (let i = 0; i < 3; i++) print((q) => q.roundRect(i % 2 ? -14 : -34, -600 + i * 50, 50, 28, 12)); }
  if (thing === 'sock') { const line = (q) => { q.moveTo(-50, -660); q.lineTo(38, -660); q.lineTo(42, -500); q.bezierCurveTo(60, -470, 130, -470, 136, -430); q.bezierCurveTo(140, -390, 60, -384, 10, -392); q.bezierCurveTo(-60, -400, -50, -470, -50, -660); q.closePath(); }; form(c, line, ink, (q) => { for (const y of [-640, -586, -532]) form(q, rect(-60, y, 60, y + 26), tone[1]); form(q, [[46, -490], [74, -490], [54, -370], [26, -370]], tone[1]); form(q, [[100, -490], [126, -480], [112, -370], [84, -370]], tone[1]); }); }
  if (thing === 'goggles') { print((q) => q.roundRect(-104, -930, 208, 74, 30)); form(c, (q) => { q.ellipse(-46, -893, 34, 22, 0, 0, 7); q.ellipse(46, -893, 34, 22, 0, 0, 7); }, '#dff3ff'); }
}
const paperSprite = (i) => still(`paper ${CREW_OF_PAPER[i]} ${i}`, (c) => {
  c.translate(280, 1010);
  paperPerson(c, CREW_OF_PAPER[i], [['#e3e8fb', '#ffffff', '#b4c0ee'], ['#d6f0ee', '#ffffff', '#9fd0d4'], ['#efe6d2', '#fffdf4', '#cdbfae'], ['#efe6d2', '#fffdf4', '#cdbfae'], ['#ded6f6', '#ffffff', '#b3a6e0'], ['#dbe8ff', '#ffffff', '#a6bdf0']][i]);
}, 560, 1020);
/**
 * A garland of paper people, three to the left and three to the right of a gap for him.
 * x = middle of the gap, y = the line they stand on, h = their height, step = px from one to the next, gap = px from the middle to the first
 * open 0..1 = 0 all folded behind him … 1 = unfolded, or fn(k) with k = 0..2 from the inside to the outside · wind 0..1 with t · shadow = colour under them or null
 * gust = fn(i) → how much further number i leans now, i = 0..5 from the left
 */
export function garland(ctx, x, y, h, t, { step = 0.46 * h, gap = 0.62 * h, open = 1, wind = 0.5, shadow = '#0b1650', gust = null } = {}) {
  const share = typeof open === 'function' ? open : () => open;
  for (const side of [-1, 1]) {
    let edge = x + side * (gap - step / 2) * clamp(share(0) * 1.2);
    for (let k = 0; k < 3; k++) {
      const u = clamp(share(k));
      if (u <= 0.01) break;
      const wide = step * Math.sin((u * Math.PI) / 2); // folded together it is narrow
      const mid = edge + (side * wide) / 2;
      const i = side < 0 ? 2 - k : 3 + k;
      const bend = wind * (0.05 * Math.sin(t * 1.9 - k * 0.8 + side) + 0.02 * Math.sin(t * 4.3 + i)) + (gust ? gust(i) : 0);
      const drop = 26 * (1 - xo(u));
      if (shadow) form(ctx, [[mid - 0.4 * wide, y], [mid + 0.4 * wide, y], [mid + 0.4 * wide + 0.16 * h, y + 0.15 * h], [mid - 0.4 * wide + 0.16 * h, y + 0.15 * h]], rgba(shadow, 0.32 * u));
      ctx.save();
      ctx.translate(mid, y - drop);
      ctx.transform(1, 0, bend, 1, 0, 0);
      ctx.scale((wide / step) * (1 + 0.03 * wind * Math.sin(t * 2.4 + i)), 1);
      ctx.drawImage(paperSprite(i), -0.28 * h * (step / (0.5 * h)) , -1.01 * h, 0.56 * h * (step / (0.5 * h)), 1.02 * h);
      if (u < 0.98) { ctx.globalAlpha *= 0.4 * (1 - u); }
      ctx.restore();
      edge += side * wide;
    }
  }
}
/** 1.34: before your house by day. The row stands on the path between the hedges */
const garden = () => still('garden', (c) => {
  form(c, rect(0, 0, W, H), '#7fa4f0', sh(0, 0, 0, 420, '#3f6ce0', 0.95), sh(0, 640, 0, 380, '#fff0cc', 0.9));
  for (const [x, y, w] of [[330, 160, 260], [1500, 120, 330], [980, 70, 180]]) form(c, (q) => { q.ellipse(x, y, w, 0.16 * w, 0, 0, 7); q.ellipse(x - 0.3 * w, y - 0.1 * w, 0.42 * w, 0.17 * w, 0, 0, 7); q.ellipse(x + 0.25 * w, y - 0.12 * w, 0.36 * w, 0.18 * w, 0, 0, 7); }, '#c9dbff', sh(x, y - 0.3 * w, x, y + 0.1 * w, '#ffffff', 0.9));
  const random = prng(18);
  for (let i = 0; i < 9; i++) { // the roofs of the street look over the hedge, lower than the shoulders in front of them
    const [x, w, h] = [-80 + i * 236 + 40 * random(), 170 + 40 * random(), 84 + 34 * random()];
    form(c, rect(x + 0.66 * w, 540 - h, x + 0.76 * w, 610 - h), '#5b7cd8', sh(x + 0.66 * w, 0, x + 0.76 * w, 0, '#8fa9f0', 0.6));
    form(c, [[x + 8, 610], [x + 8, 606 - h], [x + w - 8, 606 - h], [x + w - 8, 610]], '#8fa9f0', sh(x, 0, x + w, 0, '#c3d3ff', 0.7));
    form(c, [[x - 6, 612 - h], [x + 0.2 * w, 530 - h], [x + 0.8 * w, 530 - h], [x + w + 6, 612 - h]], '#5b7cd8', sh(x, 0, x + 0.9 * w, 0, '#8fa9f0', 0.55));
  }
  for (const [x0, x1] of [[-40, 760], [1160, W + 40]]) form(c, (q) => { const n = 9; q.moveTo(x0, 720); for (let i = 0; i <= n; i++) q.quadraticCurveTo(mix(x0, x1, (i - 0.5) / n), 470 + 26 * Math.sin(i * 2.3), mix(x0, x1, i / n), 510 + 18 * Math.sin(i * 1.7)); q.lineTo(x1, 720); q.closePath(); }, '#1f6a78', sh(0, 470, 0, 600, '#7fd0c0', 0.8), sh(0, 730, 0, 620, '#0b3a56', 0.8));
  form(c, rect(-40, 690, W + 40, H + 40), '#3f9a94', sh(0, 690, 0, 860, '#a9e0c0', 0.8), sh(0, H, 0, 900, '#1a5f74', 0.8));
  form(c, [[-40, 742], [W + 40, 742], [W + 40, 838], [-40, 838]], '#e9e2d6', sh(0, 742, 0, 800, '#fffaf0', 0.8), sh(0, 840, 0, 815, '#a9b4dc', 0.7));
  form(c, [[850, 838], [1070, 838], [1330, H + 40], [590, H + 40]], '#e9e2d6', sh(0, H + 40, 0, 860, '#a9b4dc', 0.75));
});
export const ROW = { y: 780, h: 510, step: 246, gap: 254, him: 640 };
const OPENING = { x: 888, y: 640 }; // the middle of the opening
/** Your hall with a hole where the door stands open, his long shadow lies on the boards */
const hallAround = () => still('hall around', (c) => {
  const D = home.hall({ view: 'hall', light: 'day', open: 1, chain: 0, glow: 'moon', jacket: null });
  D.back(c, 0);
  halo(c, 888, 560, 1050, '#8fb0ff', 0.5, { grain: 0.5 });
  D.shadow(c, { ...D.at.giant, x: 888, y: 868, h: 690 }, (q) => giant(q, 888, 868, 690, COOL));
  c.globalCompositeOperation = 'destination-out';
  form(c, rect(707, 154, 1064, 866), '#000');
});
/** Socks that stay on the boards after the wave */
const LEFT_OVER = [[812, 1012, 140, 1.3, 0], [1180, 966, 140, 2.7, 1], [1330, 1030, 170, -0.5, 2], [300, 1040, 160, 2.2, 1], [690, 1050, 130, 3.4, 2]];
/**
 * 1.32 to 1.34. out 0 = he stands in your open door … 1 = the wall is gone and he stands in front of the house · open = see garland() · wind 0..1 · step 0..1 = you step aside · greets 0..1 = he bows to you · rest = seconds since the wave has left the socks behind: they roll on a little · gust, see garland()
 */
export function onThePath(ctx, t, { wind = 1, open = 1, out = 1, step = 1, greets = 0, rest = 9, gust = null, cam }) {
  const u = q4(out);
  const to = (a, b) => mix(a, b, u);
  if (u < 1) form(ctx, rect(0, 0, W, H), '#4a74e4');
  layer(ctx, cam, 0.7, (c) => scaled(c, 960, to(620, 540), to(0.92, 1), (q) => q.drawImage(garden(), -960, -540, W, H)));
  layer(ctx, cam, 1, (c) => {
    const z = Math.exp(mix(0, Math.log(5.6), u));
    const [x, y] = [to(OPENING.x, 960), to(868, ROW.y)];
    const wall = () => scaled(c, x, to(OPENING.y, 520), z, (q) => {
      q.translate(-OPENING.x, -OPENING.y);
      q.drawImage(hallAround(), 0, 0, W, H);
      for (const [i, [sx, sy, size, a, n]] of LEFT_OVER.entries()) { const left = Math.exp(-(rest + 0.12) * (3.4 - 0.35 * i)); q.save(); q.translate(sx + (i % 2 ? 330 : -300) * left, sy - 46 * left * Math.abs(Math.cos(rest * 9 + i))); q.rotate(a + (i % 2 ? 5 : -5) * left); q.drawImage(sockSprite('one', n), -size / 2, -size / 2, size, size); q.restore(); }
    });
    if (u < 1) wall();
    const papers = (q) => garland(q, x, y, to(560, ROW.h), t, { step: to(300, ROW.step), gap: to(300, ROW.gap), wind, open, shadow: '#1a3f74', gust });
    const unfolded = typeof open === 'function' ? open(0) : open;
    const between = 0.04 * to(690, ROW.him); // still folded, the row would show as two hairlines between his legs
    if (unfolded < 0.4) inside(c, (q) => { q.rect(-W, -H, W + x - between, 3 * H); q.rect(x + between, -H, 2 * W, 3 * H); }, papers);
    else papers(c);
    if (u > 0) form(c, [[880, 784], [1040, 784], [1150, 862], [960, 862]], rgba('#1a3f74', 0.32 * u));
    giant(c, x, y + to(30, 4), to(690, ROW.him), { ...COOL, bow: 0.13 * greets, nod: COOL.nod + 0.42 * greets, yaw: -14 * greets, l: to(0.8, COOL.l), r: to(0.8, COOL.r), shade: to(0.55, COOL.shade), t, eyes: 0 });
  });
  layer(ctx, cam, 1.1, (c) => {
    if (u < 0.5) { c.save(); c.globalAlpha *= 1 - 2 * u; motes(c, t, [620, 60, 1290, 1010], 34, '#eef4ff', 21); c.restore(); } // dust in the daylight that falls in through the door
    const [x, y, h] = [to(mix(560, 500, step), 774), to(1006, 1014), to(400, 330)];
    form(c, [[x - 32, y - 2], [x + 32, y - 2], [x + 116, y + 76], [x + 26, y + 76]], rgba('#1a3f74', 0.4));
    personF(c, x, y, h, { t, ...WHO.you, back: 1, turn: 0.25, nod: 0.5 * step * (1 - u), ph: step, amp: 0.55 * Math.sin(Math.PI * step), arms: 'down', wind: gust ? 9 * gust(2.7) : 0, l: to(0.4, 1), r: to(0.9, 0.5), shade: to(0.5, 0.35) });
  });
}
/** He in cool daylight: no eyes, no gold, his arms hang */
export const COOL = { yaw: 0, l: 1, r: 0.45, shade: 0.35, light: '#f3f7ff', nod: -0.05 };

// ── from one picture to the next ──
/** Where a point of a layer stands on the screen: the counterpart of layer() */
export const onScreen = ([x, y, r = 0], cam, depth = 1) => {
  const zoom = 1 + ((cam.z ?? 1) - 1) * (0.35 + 0.65 * depth);
  return [W / 2 + (x - W / 2 - (cam.x || 0) * depth) * zoom, H / 2 + (y - H / 2 - (cam.y || 0) * depth) * zoom, r * zoom];
};
/** A whole picture, zoomed so that the circle `own` lands on the circle `now`, never past its own edges. → what is covered */
function pinned(ctx, draw, own, now, free) {
  const z = free ? now[2] / own[2] : Math.max(1, now[2] / own[2]);
  const hold = (p, q, size) => (z >= 1 ? clamp(q - p * z, size - size * z, 0) : q - p * z);
  const [x, y] = [hold(own[0], now[0], W), hold(own[1], now[1], H)];
  scaled(ctx, x, y, z, draw);
  return [x, y, x + W * z, y + H * z];
}
/**
 * We go through a round thing: the circle `from` of the old picture and the circle `to` of the new one are one circle, [x, y, r] on the screen.
 * The new picture opens inside it and grows past its edge. flat 0..1 = the circle lies down while it opens · edge = colour of its rim
 */
export function through(ctx, u, before, after, { from, to, flat = 0, edge = '#fff0cc', fill = 0.34 }) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const v = s2(lin(0, 0.72, u));
  const now = [mix(from[0], to[0], v), mix(from[1], to[1], v), Math.exp(mix(Math.log(from[2]), Math.log(to[2]), v))];
  pinned(ctx, before, from, now, false);
  const inner = now[2] * s2(lin(0, fill, u));
  const far = Math.hypot(Math.max(to[0], W - to[0]), Math.max(to[1], H - to[1])) + 60;
  const grown = u < 0.5 ? inner : mix(now[2], far, c3(lin(0.5, 1, u)));
  const ry = grown * (1 - flat * Math.sin(Math.PI * lin(0.15, 1, u)));
  const path = (q) => q.ellipse(now[0], now[1], Math.max(1, grown), Math.max(1, ry), 0, 0, 7);
  inside(ctx, path, (q) => { q.fillStyle = '#0a1250'; q.fillRect(0, 0, W, H); pinned(q, after, to, now, now[2] < to[2]); });
  if (edge) { ctx.save(); ctx.strokeStyle = edge; ctx.lineWidth = Math.max(3, 0.022 * grown) * (1 - lin(0.75, 1, u)) + 0.01; ctx.beginPath(); path(ctx); ctx.stroke(); ctx.restore(); }
}
const c3 = (x) => x * x * (3 - 2 * x);
/** The picture turns over in tiles, a wave from the point [x, y]. size = px of a tile that divides the picture */
export function tilesTurn(ctx, u, before, after, { from = [0, 0], size = 120, joint = '#0b4a7c', wave = 0.34 }) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const [old, fresh] = [freeze(onPage('tiles old', before)), freeze(onPage('tiles new', after))];
  ctx.fillStyle = joint; ctx.fillRect(0, 0, W, H);
  const far = Math.hypot(Math.max(from[0], W - from[0]), Math.max(from[1], H - from[1]));
  for (let y = 0; y < H; y += size) for (let x = 0; x < W; x += size) {
    const [cx, cy] = [x + size / 2, y + size / 2];
    const v = s2(lin(0, wave, u - (1 - wave) * (Math.hypot(cx - from[0], cy - from[1]) / far)));
    const wide = Math.abs(Math.cos(v * Math.PI));
    if (wide < 0.02) continue;
    const gap = 5 * Math.sin(Math.PI * v);
    ctx.drawImage(v < 0.5 ? old : fresh, x, y, size, size, cx - (size / 2 - gap) * wide, y + gap, (size - 2 * gap) * wide, size - 2 * gap);
    if (v > 0 && v < 1) { ctx.fillStyle = v < 0.5 ? rgba('#0a1250', 0.5 * (1 - wide)) : rgba('#ffffff', 0.35 * (1 - wide)); ctx.fillRect(cx - (size / 2 - gap) * wide, y + gap, (size - 2 * gap) * wide, size - 2 * gap); }
  }
}
/** The camera tips over an edge: the old picture folds away upwards, the new one, which joined it below, comes up to us */
export function tipOver(ctx, u, before, after) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const [old, fresh] = [freeze(onPage('tip old', before)), freeze(onPage('tip new', after))];
  const a = (s2(u) * Math.PI) / 2;
  const hinge = H * (1 - Math.sin(a)); // the edge between the two on the screen
  const face = (picture, y0, y1, w0, w1, dark) => {
    const n = 90;
    for (let i = 0; i < n; i++) {
      const [p, q] = [i / n, (i + 1) / n];
      const w = mix(w0, w1, (p + q) / 2);
      ctx.drawImage(picture, 0, p * H, W, H / n, W / 2 - (W * w) / 2, mix(y0, y1, p) - 0.4, W * w, (y1 - y0) / n + 0.8);
    }
    ctx.fillStyle = rgba('#070d3c', dark); ctx.fillRect(0, y0, W, y1 - y0);
  };
  const near = 0.16 * Math.sin(2 * a); // the edge comes towards us
  if (hinge > 1) face(old, hinge - H * Math.cos(a) < 0 ? 0 : hinge - H * Math.cos(a), hinge, 1, 1 + near, 0.55 * Math.sin(a));
  face(fresh, hinge, H, 1 + near, 1, 0.45 * Math.cos(a));
  ctx.fillStyle = rgba('#eafffb', 0.8 * Math.sin(2 * a)); ctx.fillRect(0, hinge - 2, W, 4);
}
/** The lens climbs out of the bowl: the old picture goes up, the thick white rim passes, below it comes the next one */
export function overTheRim(ctx, u, before, after) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const [thick, sag] = [330, 120];
  const way = (H + thick + sag) * s2(u);
  const frame = (dy, draw) => { ctx.save(); ctx.translate(0, dy); inside(ctx, rect(0, 0, W, H), draw); ctx.restore(); };
  const [top, low] = [H - way, H + thick + sag - way];
  form(ctx, rect(-20, low - sag - 80, W + 20, low + 2), '#0d5162'); // the wall right under it, in its shadow
  frame(low, after);
  frame(-way, before);
  const arc = (y, bend, from, to) => Array.from({ length: 41 }, (_, i) => { const v = mix(from, to, i / 40); return [v * W, y + bend * (1 - (2 * v - 1) ** 2)]; });
  const [round, dark] = [s2(lin(0, 0.32, u)), 1 - s2(lin(0.72, 0.98, u))]; // it comes in as a line and grows round, and its shadow goes with it
  form(ctx, [...arc(low - sag + 26 * dark, sag + 34 * dark, -0.02, 1.02), ...arc(low - sag - 60, sag, 1.02, -0.02)], null, sh(0, low - 40, 0, low + 90, '#04323f', 0.6 * dark)); // its shadow on what comes
  form(ctx, [...arc(top - 26 * round, -70 * round, -0.02, 1.02), ...arc(low - sag, sag, 1.02, -0.02)], SEA.white,
    sh(0, top - 90, 0, top + 70, '#5fa3b4', 0.75), sh(0, low + 10, 0, low - 190, '#4f9bad', 0.9), sh(W, 0, W * 0.55, 0, '#8cc3cd', 0.6));
}

/**
 * The brush comes right up to the lens and passes it: its head, a circle `from` = [x, y, r] of the old picture, grows until it is the whole picture, then it flies on to the upper right and leaves the new one.
 * head(c, x, y, r) draws it as it is in the old picture
 */
export function headPast(ctx, u, before, after, { from, head }) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const [cut, big] = [0.5, 1500];
  if (u < cut) {
    const v = lin(0, cut, u) ** 1.7;
    pinned(ctx, before, from, [mix(from[0], W / 2, v), mix(from[1], H / 2, v), from[2] * (big / from[2]) ** v], false);
    return;
  }
  const v = lin(cut, 1, u);
  after(ctx);
  head(ctx, W / 2 + 2700 * v ** 1.15, H / 2 - 900 * v ** 1.15, big * (1 + 0.1 * v));
}
/** A shaft of light sweeps over the picture from left to right, and behind it lies the next one: time goes by */
export function lightSweep(ctx, u, before, after, { colour = '#ffdc95', lean = 520 } = {}) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const x = mix(-lean - 120, W + 90, mix(u, s2(u), 0.7)); // its rear edge at the top of the picture
  const a = lin(0, 0.1, u) * (1 - lin(0.9, 1, u));
  before(ctx);
  inside(ctx, [[-20, -20], [x, -20], [x + lean, H + 20], [-20, H + 20]], after);
  ctx.save();
  ctx.globalAlpha *= a;
  const [nx, ny] = [H / Math.hypot(H, lean), -lean / Math.hypot(H, lean)]; // across the edge, to the front
  const [mx, my] = [x + lean / 2, H / 2];
  const band = (from, to) => [[x + from, -20], [x + to, -20], [x + lean + to, H + 20], [x + lean + from, H + 20]];
  form(ctx, band(0, 270), null, sh(mx, my, mx + 235 * nx, my + 235 * ny, colour, 0.96, 1.3)); // narrow and dense: who stands in a wide thin one looks like a ghost
  form(ctx, band(-240, 0), null, sh(mx, my, mx - 200 * nx, my - 200 * ny, colour, 0.6, 1.6));
  form(ctx, band(-7, 5), '#fff7df');
  ctx.restore();
}

/** A joint of the wall glows and the wall opens along it, x = where */
export function splitAt(ctx, u, before, after, x, glow = '#ffe0a0') {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const old = onPage('split old', before);
  const line = s2(lin(0, 0.32, u));
  const open = q4(lin(0.24, 1, u));
  after(ctx);
  const wide = open * (Math.max(x, W - x) + 40);
  ctx.drawImage(old, 0, 0, x, H, -wide, 0, x, H);
  ctx.drawImage(old, x, 0, W - x, H, x + wide, 0, W - x, H);
  const shine = 1 - lin(0.75, 1, u);
  for (const one of [x - wide, x + wide]) { ctx.fillStyle = glow; ctx.globalAlpha = shine; ctx.fillRect(one - 4, H * (1 - line), 8, H * line); ctx.globalAlpha = 1; }
}
/** Water runs over the old picture from the left and leaves the new one, its front is a tongue with a bright edge */
export function washOver(ctx, u, before, after) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  before(ctx);
  const front = (y) => mix(-420, W + 160, s2(u)) + 210 * Math.sin((y / H) * Math.PI) + 46 * Math.sin(y * 0.012 + 5 * u) + 18 * Math.sin(y * 0.031 - 7 * u);
  const path = (back) => (q) => { q.moveTo(-60, -20); for (let y = -20; y <= H + 20; y += 20) q.lineTo(front(y) - back, y); q.lineTo(-60, H + 20); q.closePath(); };
  form(ctx, path(-46), rgba('#5f7ce0', 0.55));
  form(ctx, path(-10), '#fff0cc');
  inside(ctx, path(0), after);
}
