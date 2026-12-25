// H.05 · The next morning, seen from the foot of your bed: the sun stands in the window, you sit up, and a first grader pulls at your blanket.
import {
  art, at, blob, c3i, circlePts, clamp, form, H, halo, limb, lin, memo, mix, osc, P, plate, prng, rgba, ring, s2, scaled, sh, spring, stage, W,
} from '../../../../bausatz/index.mjs';
import { headF } from '../../../../bausatz/person-parts.mjs';
import { carView, dropOff, LAMP } from './hook_car.mjs';
import { CAST, childF } from './people.mjs';
import { through, timesOf, zoomBetween } from './passage.mjs';

const BED = { x: 0.66, wide: 0.8, high: 0.6 }; // middle, half the width, height of the mattress
const WALL = 2; // metres behind the foot of the bed
const S = stage({ x: 0, h: 1.25, d: 3.7, yh: 330, f: 1700 });

/** The sun in the window, on the screen */
export const SUN = { x: 1000, y: 214, r: 84 };
const PANE = { x: 846, y: -80, w: 604, h: 486 };

// ── the room, everything that does not move ──
const sky = () => memo('morning sky', () => plate(PANE.w, PANE.h, (x, y) => clamp(0.1 + (0.95 * y) / PANE.h - 0.16 * Math.abs(x + PANE.x - SUN.x) / PANE.w),
  [[0, '#5d78d8'], [0.32, '#a9a3e6'], [0.56, '#ffc7a0'], [0.8, '#ffd98a'], [1, '#ffe9b0']], { grain: 0.3, seed: 31 }));
/** What we see through the window: the sky, the sun, and hills with a few trees */
function view(c) {
  c.drawImage(sky(), PANE.x, PANE.y);
  halo(c, SUN.x, SUN.y, 330, P.g1, 0.95);
  form(c, circlePts(SUN.x, SUN.y, SUN.r, 90), P.g0);
  form(c, (q) => blob(q, [[840, 420, 1], [840, 352], [960, 330], [1090, 356], [1240, 318], [1380, 340], [1460, 326], [1460, 420, 1]]), '#b58fc8', sh(960, 300, 1010, 390, '#ffe0b0', 0.95));
  form(c, (q) => blob(q, [[840, 420, 1], [840, 384], [930, 376], [1040, 392], [1180, 372], [1330, 388], [1460, 366], [1460, 420, 1]]), '#6d5aa8', sh(1000, 356, 1020, 404, '#ffc18a', 0.9));
}

const wallPlate = () => memo('morning wall', () => plate(2160, 800, (x, y) => {
  const [wx, wy] = [x - 120, y - 100];
  const bounce = clamp(1 - Math.hypot((wx - 700) / 1.4, wy - 720) / 900); // the bright floor lights the wall from below
  const shine = clamp(1 - Math.hypot(wx - 1150, wy - 200) / 520); // and the window its own reveal
  return 0.12 + 0.62 * bounce ** 1.3 + 0.24 * shine;
}, [[0, '#241a50'], [0.35, '#46306f'], [0.65, '#83508a'], [1, '#d98a86']], { grain: 0.34, seed: 32 }));

const floorPlate = () => memo('morning floor', () => plate(2160, 560, (x, y) => {
  const [wx, wy] = [x - 120, y + 600];
  return clamp(0.2 + 0.5 * clamp(1 - Math.hypot((wx - 560) / 1.6, wy - 860) / 620));
}, [[0, '#1f1648'], [0.3, '#4a2c62'], [0.6, '#8a4c66'], [1, '#d07f5c']], { grain: 0.34, seed: 33 }));

const drawing = (c) => { // a child's drawing on the wall: a house on a hill, a sun
  form(c, (q) => q.rect(-3, -3, 206, 156), rgba('#120c36', 0.5));
  form(c, (q) => q.rect(-8, -8, 206, 156), '#e8dcef', sh(210, 160, 60, 40, '#a58cc0', 0.7));
  form(c, limb([[8, 122], [70, 92], [130, 96], [184, 120]], [4, 4, 4, 4]), '#4bb08a');
  form(c, [[74, 94], [74, 60], [112, 60], [112, 94]], '#e07a5f');
  form(c, [[66, 62], [93, 36], [120, 62]], '#5a4a9e');
  form(c, (q) => q.rect(86, 70, 13, 13), P.g1);
  form(c, circlePts(156, 34, 15, 30), P.g2);
  for (let i = 0; i < 8; i++) form(c, limb([[156 + 21 * Math.cos(i * 0.785), 34 + 21 * Math.sin(i * 0.785)], [156 + 31 * Math.cos(i * 0.785), 34 + 31 * Math.sin(i * 0.785)]], [2, 1.4]), P.g2);
  form(c, circlePts(93, -2, 5, 20), P.c2);
};

const room = () => art('morning room', W, H, (c) => {
  c.drawImage(wallPlate(), -120, -100);
  c.drawImage(floorPlate(), -120, 600);
  const foot = S.Y(0, WALL);
  form(c, [[-20, foot - 26], [W + 20, foot - 26], [W + 20, foot + 2], [-20, foot + 2]], '#6a4384', sh(560, foot + 6, 640, foot - 60, '#e8a08c', 0.6), sh(W, foot, 1300, foot, '#2b1d58', 0.9));
  // boards run away from us
  for (let i = -9; i <= 9; i++) {
    const [x, wide] = [i * 0.34, 0.012];
    form(c, [S.pt(x - wide, 0, WALL), S.pt(x + wide, 0, WALL), S.pt(x + wide, 0, -2.4), S.pt(x - wide, 0, -2.4)], rgba('#1a1140', 0.55));
  }
  // the sun lies on the floor beside the bed: the window with its cross, drawn out towards us
  for (const [from, to] of [[-1.42, -1.0], [-0.93, -0.5]]) {
    for (const [far, near] of [[1.4, 0.55], [0.42, -1.05]]) {
      const slide = (z) => 0.13 * (1.4 - z);
      form(c, [S.pt(from - slide(far), 0, far), S.pt(to - slide(far), 0, far), S.pt(to - slide(near), 0, near), S.pt(from - slide(near), 0, near)], rgba('#ffc277', 0.72), sh(700, 700, 520, 960, P.g0, 0.5));
    }
  }
  // bedside table with the lamp, switched off
  const table = (X, Y) => S.pt(X, Y, 1.45);
  form(c, [table(2.22, 0.52), table(2.84, 0.52), table(2.84, 0), table(2.22, 0)], '#4a2b58', sh(...table(2.18, 0.3), ...table(2.44, 0.3), '#d98a78', 0.75), sh(0, 830, 0, 660, '#1d1244', 0.8));
  form(c, [table(2.18, 0.56), table(2.9, 0.56), table(2.9, 0.5), table(2.18, 0.5)], '#7a4668', sh(...table(2.14, 0.5), ...table(2.55, 0.5), '#ffd09a', 0.9));
  const [lx, ly] = table(2.52, 0.56);
  form(c, limb([[lx, ly], [lx, ly - 66]], [7, 5]), '#4b3a86', sh(lx - 8, 0, lx + 2, 0, '#ffd9a8', 0.9));
  form(c, (q) => q.ellipse(lx, ly - 2, 30, 7, 0, 0, 7), '#4b3a86', sh(lx - 34, 0, lx, 0, '#ffd9a8', 0.9));
  form(c, [[lx - 36, ly - 146], [lx + 36, ly - 146], [lx + 58, ly - 58], [lx - 58, ly - 58]], '#8d79bd', sh(lx - 62, 0, lx - 8, 0, '#ffe6c0', 0.95), sh(lx + 60, 0, lx + 4, 0, '#3f2f7a', 0.8));
  scaled(c, 1700, 132, 0.92, drawing, 0.03);
  // window: reveal, view, bars
  form(c, (q) => q.rect(PANE.x - 26, PANE.y - 20, PANE.w + 52, PANE.h + 44), '#f0d3c4', sh(PANE.x + PANE.w + 30, 0, PANE.x + PANE.w - 40, 0, '#a978a8', 0.9), sh(PANE.x - 30, 200, PANE.x + 60, 200, '#fff3d8', 0.8));
  c.save();
  c.beginPath();
  c.rect(PANE.x, PANE.y, PANE.w, PANE.h);
  c.clip();
  view(c);
  c.restore();
  const bar = (x, y, w, h) => form(c, (q) => q.rect(x, y, w, h), '#b98bb0', sh(x, y, x + Math.min(w, 60) * 0.7, y, '#fff0d0', 0.9));
  bar(PANE.x + PANE.w / 2 - 9, PANE.y, 18, PANE.h);
  bar(PANE.x, 88, PANE.w, 15);
  form(c, (q) => q.rect(PANE.x - 52, PANE.y + PANE.h, PANE.w + 104, 26), '#d9a8a8', sh(0, PANE.y + PANE.h - 2, 0, PANE.y + PANE.h + 16, '#fff6dc', 0.95), sh(1520, 0, 1250, 0, '#7a5596', 0.8));
}, 1);

/** Curtains to the left and right of the window, the morning wind moves them */
function curtain(c, side, t) {
  const x = side < 0 ? 800 : 1496;
  const blow = (y) => side * -1 * (14 + 10 * Math.sin(t * 1.3 + side)) * (y / 640) ** 2 * 2.2;
  const folds = 5;
  for (let i = folds - 1; i >= 0; i--) {
    const [a, b] = [x + side * i * 30, x + side * (i + 1) * 30 + side * 6];
    const wave = 4 * Math.sin(t * 1.1 + i * 1.3);
    form(c, (q) => blob(q, [[a, -60, 1], [b, -60, 1], [b + 0.5 * blow(330), 300], [b + blow(640) + wave, 622, 1], [a + blow(640) + wave, 630, 1], [a + 0.5 * blow(330), 300]]), i % 2 ? '#7d5fa6' : '#9b78bd',
      sh(side < 0 ? a + 30 : a - 30, 0, side < 0 ? a - 24 : a + 24, 0, '#ffe3c0', i < 2 ? 0.95 : 0.5), sh(0, 660, 0, 300, '#3b2768', 0.7));
  }
}

const BLANKET = ['#e79c2b', '#fff2b8', '#8c4316'];
const SHEET = ['#cbb8e2', '#fffaf0', '#7d68ae'];

/** Headboard and pillows */
function headOfBed(c) {
  const [left, right] = [BED.x - 0.88, BED.x + 0.88];
  const at3 = (X, Y) => S.pt(X, Y, 1.86);
  form(c, (q) => blob(q, [[...at3(left, 0.2), 1], [...at3(left, 0.98)], [...at3(left + 0.12, 1.1)], [...at3(BED.x, 1.16)], [...at3(right - 0.12, 1.1)], [...at3(right, 0.98)], [...at3(right, 0.2), 1]], { k: 0.4 }), '#5a2f52',
    sh(0, at3(0, 1.18)[1], 0, at3(0, 1.02)[1], '#ffd7a0', 0.95), sh(at3(left, 0)[0] - 4, 0, at3(left + 0.2, 0)[0], 0, '#ffd7a0', 0.8), sh(at3(right, 0)[0], 0, at3(BED.x, 0)[0], 0, '#241446', 0.8));
  for (const [X, turn] of [[BED.x + 0.4, 0.05], [BED.x - 0.36, -0.04]]) {
    const [x, y] = S.pt(X, 0.86, 1.62);
    scaled(c, x, y, S.k(1.62), (q) => {
      const shape = [[-0.4, -0.2, 1], [-0.16, -0.23], [0.16, -0.23], [0.4, -0.2, 1], [0.38, 0], [0.4, 0.22, 1], [-0.4, 0.22, 1], [-0.38, 0]];
      form(q, (p) => blob(p, shape), SHEET[0], sh(0, -0.26, 0, -0.08, SHEET[1], 0.95), sh(-0.44, 0, -0.18, 0, SHEET[1], 0.8), sh(0.42, 0.2, 0.04, -0.02, SHEET[2], 0.9));
      form(q, limb([[-0.33, -0.15], [-0.2, -0.05], [-0.18, 0.06]], [0.002, 0.012, 0.002]), rgba(SHEET[2], 0.5));
      form(q, limb([[0.33, -0.14], [0.21, -0.04], [0.2, 0.08]], [0.002, 0.014, 0.002]), rgba(SHEET[2], 0.6));
    }, turn);
  }
}

/** You: up 0 = asleep in the pillow, 1 = sitting. stretch 0..1 = both arms in the air. look −1 … 1 = where the head turns */
function you(c, { up, stretch, look, nod, tilt, jolt }) {
  const Z = mix(1.42, 1.02, up);
  const [x, y] = S.pt(BED.x - 0.02 + jolt, mix(0.985, 1.47, up), Z);
  scaled(c, x, y, S.k(Z), (q) => {
    const { coat: [coat, lit, dark], skin } = CAST.you;
    const arm = (side) => {
      const down = [[side * 0.165, 0.245], [side * 0.25, 0.44], [side * 0.13, 0.57]];
      const high = [[side * 0.165, 0.215], [side * 0.31, 0.06], [side * 0.24, -0.24]];
      const [shoulder, elbow, wrist] = down.map((point, i) => point.map((value, axis) => mix(value, high[i][axis], stretch)));
      form(q, (p) => p.ellipse(wrist[0] - side * 0.012 * stretch, wrist[1] - 0.05 * stretch + 0.01, 0.04, 0.05, side * 0.3, 0, 7), skin[0], sh(wrist[0] - 0.05, wrist[1] - 0.03, wrist[0] + 0.02, wrist[1], skin[1], 0.95));
      form(q, limb([shoulder, elbow, wrist], [0.062, 0.054, 0.043]), coat, sh(elbow[0] - 0.08, elbow[1], elbow[0] + 0.01, elbow[1], lit, side < 0 ? 0.95 : 0.6), sh(elbow[0] + 0.08, elbow[1] + 0.06, elbow[0] - 0.02, elbow[1], dark, 0.7));
    };
    if (up > 0.02) {
      form(q, (p) => blob(p, [[-0.055, 0.1], [0.055, 0.1], [0.14, 0.17], [0.205, 0.225], [0.19, 0.42], [0.2, 0.85, 1], [-0.2, 0.85, 1], [-0.19, 0.42], [-0.205, 0.225], [-0.14, 0.17]], { k: 0.42 }), coat,
        sh(-0.22, 0.3, -0.05, 0.34, lit, 1), sh(0.22, 0.4, 0.02, 0.36, dark, 0.85), sh(0, 0.09, 0, 0.2, lit, 0.6));
      for (const stripe of [-0.12, -0.06, 0.06, 0.12]) form(q, limb([[stripe, 0.2], [stripe, 0.8]], [0.005, 0.005]), rgba(stripe < 0 ? '#fff3c4' : dark, 0.5)); // pyjamas
      form(q, limb([[-0.055, 0.12], [0, 0.2], [0.055, 0.12]], [0.012, 0.014, 0.012]), lit);
      arm(1);
      arm(-1);
    }
    scaled(q, 0, 0, 0.00134, (p) => {
      headF(p, CAST.you, 'short', look, nod, { l: 1, r: 0.55 });
      for (const [from, to] of [[[-16, -90], [-44, -110]], [[14, -92], [30, -124]]]) { // the hair stands up after such a night
        form(p, limb([from, [mix(from[0], to[0], 0.5) - 5, mix(from[1], to[1], 0.5)], to], [15, 9, 1.5]), CAST.you.hair, sh(from[0] - 30, 0, from[0] - 4, 0, '#ffd9a0', 0.5));
      }
    }, tilt);
  });
}

/** One ridge of the blanket: a row of hills across the bed, filled down to the floor of the bed */
function ridge(c, points, Z, bottom, { rim = 0.055, tone = BLANKET[0], shade = 0.8 } = {}) {
  const line = points.map(([X, Y]) => S.pt(X, Y, Z));
  const top = Math.min(...line.map(([, y]) => y));
  const [left, right] = [line[0][0], line.at(-1)[0]];
  form(c, (q) => blob(q, [...line, [right, bottom, 1], [left, bottom, 1]], { k: 0.5 }), tone, sh(0, bottom + 10, 0, mix(top, bottom, 0.12), BLANKET[2], shade), sh(right + 20, 0, mix(right, left, 0.5), 0, BLANKET[2], 0.5));
  // the sun stands behind the bed, so every hill has a bright edge
  c.save();
  c.beginPath();
  blob(c, [...line, [right, bottom, 1], [left, bottom, 1]], { k: 0.5, move: true });
  c.clip();
  const wide = rim * S.k(Z);
  for (let i = 0; i < line.length - 1; i++) {
    const [a, b] = [line[i], line[i + 1]];
    const slope = (b[1] - a[1]) / Math.max(1, b[0] - a[0]);
    const facing = clamp(0.75 - slope * 0.9, 0.15, 1); // slopes that face the window side catch more
    form(c, limb([[a[0] - 2, a[1]], [b[0] + 2, b[1]]], [wide, wide]), rgba(BLANKET[1], 0), sh((a[0] + b[0]) / 2, Math.min(a[1], b[1]) - 4, (a[0] + b[0]) / 2, Math.max(a[1], b[1]) + wide, BLANKET[1], facing));
  }
  c.restore();
}

/** Mattress and foot board, seen where the blanket has been pulled away */
function footOfBed(c) {
  const box = (X0, X1, Y0, Y1, Z) => [S.pt(X0, Y1, Z), S.pt(X1, Y1, Z), S.pt(X1, Y0, Z), S.pt(X0, Y0, Z)];
  const [left, right] = [BED.x - BED.wide, BED.x + BED.wide];
  const lid = [S.pt(left, BED.high, 0), S.pt(right, BED.high, 0), S.pt(right, BED.high, 1.6), S.pt(left, BED.high, 1.6)];
  form(c, lid, SHEET[0], sh(1200, 480, 1300, 640, SHEET[1], 0.9));
  form(c, box(left, right, 0.34, BED.high, 0), SHEET[0], sh(0, S.Y(0.32, 0), 0, S.Y(0.58, 0), SHEET[2], 0.9));
  for (const X of [left + 0.05, right - 0.05]) form(c, box(X - 0.045, X + 0.045, 0, 0.36, 0), '#3b1e42', sh(S.X(X - 0.05), 0, S.X(X), 0, '#d98a78', 0.7));
  form(c, box(left - 0.02, right + 0.02, 0.2, 0.38, -0.02), '#5a2f52', sh(0, S.Y(0.39, 0), 0, S.Y(0.31, 0), '#ffd7a0', 0.8), sh(S.X(right), 0, S.X(BED.x), 0, '#241446', 0.8));
}

/**
 * The blanket: chest or lap, knees, feet, and the front that hangs down. breath −1…1, up as in you(), tug = [x, y] of the corner in her hands or null
 * slid = metres by which it has already been pulled off to the left
 */
function blanket(c, { breath, up, corner, slid }) {
  const { wide, high } = BED;
  const x = BED.x - slid;
  const chest = mix(0.93 + 0.016 * breath, 0.8, up);
  // sheet turned over the upper edge, then chest or lap
  const upper = [[x - wide - 0.03, high + 0.02], [x - 0.5, high + 0.13], [BED.x - 0.24, mix(chest - 0.06, 0.8, up)], [BED.x, chest], [BED.x + 0.26, mix(chest - 0.07, 0.8, up)], [x + 0.55, high + 0.12], [x + wide + 0.03, high + 0.01]];
  ridge(c, upper, 1.12, 620);
  const cuff = upper.map(([X, Y]) => S.pt(X, Y, 1.12));
  form(c, (q) => blob(q, [...cuff.map(([px, py]) => [px, py - 3]), ...cuff.toReversed().map(([px, py], i) => [px, py + 26 + 5 * Math.sin(i * 2.1)])], { k: 0.4 }), SHEET[0], sh(0, 436, 0, 480, SHEET[1], 0.9), sh(1540, 0, 1250, 0, SHEET[2], 0.75));
  // knees, then the two feet
  ridge(c, [[x - wide - 0.03, high + 0.02], [x - 0.5, high + 0.07], [BED.x - 0.22, 0.83], [BED.x - 0.06, 0.8], [BED.x + 0.14, 0.86], [x + 0.46, high + 0.1], [x + wide + 0.03, high + 0.02]], 0.62, 690);
  const toes = 0.012 * Math.sin(corner.time * 5) * up;
  ridge(c, [[x - wide - 0.03, high], [x - 0.5, high + 0.03], [BED.x - 0.27, high + 0.08], [BED.x - 0.155, 0.87 + toes], [BED.x - 0.07, 0.84], [BED.x - 0.01, 0.74], [BED.x + 0.06, 0.85], [BED.x + 0.15, 0.885 - toes], [BED.x + 0.27, high + 0.08], [x + 0.55, high + 0.03], [x + wide + 0.03, high]], 0.2, 760, { rim: 0.075 });
  // the front falls over the foot of the bed
  const [left, edge] = S.pt(x - wide - 0.04, high + 0.01, -0.02);
  const right = S.X(x + wide + 0.04, -0.02);
  const hem = S.Y(0.13, -0.05);
  const swing = 5 * Math.sin(corner.time * 2.2);
  const drop = [];
  for (let i = 0; i <= 9; i++) drop.push([mix(right + 8, left - 6, i / 9), hem + [12, -6, 16, 2, -8, 14, -2, 10, -6, 6][i] + swing * (i / 9)]);
  const pulled = corner.at;
  const front = [[left, edge, 1], [mix(left, right, 0.2), edge - 8], [mix(left, right, 0.5), edge - 12], [mix(left, right, 0.8), edge - 7], [right, edge, 1], ...drop];
  form(c, (q) => blob(q, front, { k: 0.42 }), BLANKET[0], sh(0, hem + 30, 0, edge + 10, BLANKET[2], 0.95), sh(0, edge - 14, 0, edge + 22, BLANKET[1], 0.85), sh(right, 0, mix(left, right, 0.45), 0, BLANKET[2], 0.55));
  // folds hang from the edge, no two alike
  for (const [share, from, to, thick] of [[0.09, 60, 1, 9], [0.2, 18, 0.72, 15], [0.31, 90, 1, 11], [0.44, 30, 0.86, 17], [0.55, 110, 1, 8], [0.66, 22, 0.64, 14], [0.77, 70, 1, 13], [0.9, 36, 0.9, 15]]) {
    const [px, py, end] = [mix(left, right, share), edge + from, mix(edge, hem, to)];
    const lean = 9 * Math.sin(share * 17);
    form(c, limb([[px, py], [px - 5, mix(py, end, 0.5)], [px + lean, end + 4]], [1.5, thick * 0.75, thick]), rgba(BLANKET[2], 0.6));
    form(c, limb([[px - thick - 3, py + 12], [px - thick - 8, mix(py, end, 0.5)], [px + lean - thick - 5, end - 6]], [1, thick * 0.42, thick * 0.3]), rgba(BLANKET[1], 0.4));
  }
  if (!pulled) return;
  // the corner in her hands: a tent of cloth between the bed and her fists
  const [hx, hy] = pulled;
  const root = [mix(left, right, 0.26), edge - 7];
  const low = [left + 34, hem - 34];
  form(c, (q) => blob(q, [[...root, 1], [mix(root[0], hx, 0.5), mix(root[1], hy, 0.5) + 16], [hx, hy - 12, 1], [hx - 10, hy + 12], [hx + 6, hy + 64], [mix(hx, low[0], 0.55), mix(hy, low[1], 0.6) + 20], [...low, 1]], { k: 0.4 }), BLANKET[0],
    sh(0, hy + 190, 0, hy + 10, BLANKET[2], 0.85), sh(hx, hy - 24, hx + 30, hy + 34, BLANKET[1], 0.9), sh(root[0], root[1] - 12, root[0] - 12, root[1] + 26, BLANKET[1], 0.8));
  for (const [share, dip] of [[0.35, 26], [0.62, 34], [0.86, 26]]) {
    const end = [mix(root[0], low[0], share), mix(root[1], low[1], share)];
    form(c, limb([[hx + 8, hy + 6], [mix(hx, end[0], 0.5), mix(hy, end[1], 0.5) + dip], end], [2, 8, 2]), rgba(BLANKET[2], 0.62));
    form(c, limb([[hx + 8, hy - 4], [mix(hx, end[0], 0.5), mix(hy, end[1], 0.5) + dip - 13], [end[0], end[1] - 12]], [1.5, 5, 1.5]), rgba(BLANKET[1], 0.6));
  }
}

/** One arm with a fist that grips the blanket. She stands with her back to us, so it is drawn before her body. */
function herArm(c, from, to, near) {
  const { coat, skin } = CAST.child;
  const bend = [mix(from[0], to[0], 0.52), mix(from[1], to[1], 0.5) + (near ? 40 : 22)];
  form(c, limb([from, bend, to], [35, 29, 21]), near ? coat[0] : coat[2], sh(bend[0], bend[1] - 40, bend[0] - 4, bend[1] - 6, coat[1], near ? 0.8 : 0.4), sh(bend[0], bend[1] + 34, bend[0], bend[1] - 8, coat[2], 0.85));
  form(c, limb([[to[0] - 12, to[1] - 3], [to[0] - 2, to[1]]], [23, 23]), coat[2]);
  form(c, (q) => blob(q, [[to[0] - 6, to[1] - 21], [to[0] + 16, to[1] - 23], [to[0] + 30, to[1] - 6], [to[0] + 26, to[1] + 15], [to[0] + 5, to[1] + 21], [to[0] - 10, to[1] + 13]]), skin[0], sh(to[0] + 6, to[1] - 28, to[0] + 4, to[1] + 6, skin[1], 0.95));
  for (const i of [0, 1, 2]) form(c, limb([[to[0] + 8 + i * 7, to[1] - 13 + i * 3], [to[0] + 9 + i * 7, to[1] + 9 + i * 2]], [1.2, 2.2]), rgba(skin[2], 0.7));
}

/** The camera moves in very slowly */
const MIDDLE = [860, 560];
const driftAt = (t, s) => 1 + 0.03 * s2(lin(s.a, s.b, t));
/** Where the sun stands on the screen */
function sunAt(t, s) {
  const drift = driftAt(t, s);
  return { x: mix(MIDDLE[0], SUN.x, drift), y: mix(MIDDLE[1], SUN.y, drift), r: SUN.r * drift };
}

/** The upper left corner of the blanket, where she grabs it */
const CORNER = { x: 866, y: 654 };

/** The whole picture. s = the times of H.05 */
export function morning(ctx, t, s) {
  const wake = s.w('wake up') - 0.06;
  const comes = s.w('but she') - 0.78;
  const there = comes + 0.86;
  const tugs = [s.w('still'), s.w('first grade'), s.w('grade')].map((time) => time - 0.05);
  const up = t < wake ? 0 : clamp(spring(t - wake, 1.05, 5.2), 0, 1.04);
  const stretch = at(t, wake + 0.16, 0.34, s2) * (1 - at(t, there - 0.1, 0.34, s2));
  const pull = tugs.reduce((sum, time) => sum + ring(t - time, 1.7, 5.4), 0); // every tug snaps back a little
  const gained = tugs.reduce((sum, time, i) => sum + [0.05, 0.08, 0.24][i] * at(t, time, [0.28, 0.28, 0.5][i]), 0);
  const breath = Math.sin(t * 2.1) * (1 - Math.min(1, up));
  const looks = at(t, there - 0.05, 0.3, s2);
  const sway = osc(t, 1, 3, 1.4);

  const drift = driftAt(t, s);
  ctx.save();
  ctx.translate(...MIDDLE);
  ctx.scale(drift, drift);
  ctx.translate(-MIDDLE[0], -MIDDLE[1]);
  ctx.drawImage(room(), 0, 0, W, H);
  // the sun is alive: its glow breathes over the bars
  halo(ctx, SUN.x, SUN.y, 420 + 14 * sway, P.g1, 0.55);
  curtain(ctx, -1, t);
  curtain(ctx, 1, t);
  headOfBed(ctx);
  you(ctx, { up, stretch, look: mix(-0.35 * (1 - Math.min(1, up)), -0.75, looks), nod: mix(0.5, 0.1, Math.min(1, up)) + 0.25 * looks, tilt: mix(-0.42, 0, Math.min(1, up)) - 0.06 * looks + 0.05 * pull, jolt: -0.035 * pull - 0.1 * gained });

  const back = 300 * gained; // step by step she goes backwards with the blanket
  // where she is: she runs in from behind us and stops at the corner of the bed
  const run = clamp((t - comes) / (there - comes));
  const way = s2(run) * 0.35 + run * 0.65;
  const [gx, gz] = [mix(-1.62, -0.84, way), mix(-2.75, -0.46, way)];
  const gk = S.k(gz);
  const tall = 1.22 * gk;
  const [hipX, floorY] = [S.X(gx, gz) - back * 0.86, S.Y(0, gz)];
  const hold = at(t, there - 0.12, 0.2, s2);
  const lean = -30 * Math.max(0, pull) - 60 * gained;
  const taken = at(t, there + 0.08, 0.3, s2);
  const grip = [CORNER.x - 88 * taken - 54 * pull - back - 40 * gained, CORNER.y - 22 * taken - 26 * pull - 60 * gained];
  const corner = { time: t, at: t > there + 0.08 ? grip : null };
  footOfBed(ctx);
  blanket(ctx, { breath, up: Math.min(1, up), corner, slid: gained });
  shafts(ctx, t);
  if (t > comes) {
    const steps = 2.6 * run;
    const amp = 1 - at(t, there - 0.16, 0.2, s2);
    const shoulder = [hipX + 0.1 * tall + lean, floorY - 0.655 * tall];
    form(ctx, (q) => q.ellipse(hipX + 8, floorY - 4, 0.2 * tall, 0.026 * tall, 0, 0, 7), rgba('#1b1040', 0.75));
    const swing = amp * Math.sin(2 * Math.PI * steps);
    const reach = (far) => [mix(shoulder[0] + 0.08 * tall, grip[0] - (far ? 4 : 18), hold), mix(shoulder[1] + (0.25 + 0.05 * swing) * tall, grip[1] + (far ? -20 : 14), hold)];
    if (hold > 0.3) herArm(ctx, [shoulder[0] - 0.05 * tall, shoulder[1] + 6], reach(true), false);
    herArm(ctx, shoulder, reach(false), true);
    childF(ctx, hipX, floorY + 8 * Math.abs(Math.sin(steps * Math.PI)) * -amp, tall, { t, turn: 0.55 * hold, nod: -0.1 + 0.2 * pull, sway: 0.4 * Math.sin(t * 9) * amp - 1.2 * pull, l: 0.35, r: 1, arms: 'none', lean: lean / (tall / 850), ph: steps, amp });
  }
  ctx.restore();
}

/** The light that falls through the window, with dust in it */
function shafts(ctx, t) {
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (const [a, b, c, d, strength] of [[870, 1130, 640, 120, 0.2], [1150, 1430, 1230, 760, 0.12]]) {
    ctx.save();
    ctx.globalAlpha *= strength * (1 + 0.12 * Math.sin(t * 0.9 + a));
    form(ctx, [[a, 60], [b, 60], [c + 60, 1000], [d, 1000]], rgba('#ffcf8a', 0), sh(0, 60, 0, 1000, '#ffd796', 1));
    ctx.restore();
  }
  ctx.restore();
  const random = prng(35);
  for (let i = 0; i < 46; i++) {
    const [u, v, size, phase] = [random(), random(), random(), random() * 7];
    const y = 120 + 760 * ((v + t * (0.012 + 0.02 * size)) % 1);
    const x = mix(880, 420, (y - 60) / 940) + 330 * u + 16 * Math.sin(t * 0.7 + phase);
    ctx.save();
    ctx.globalAlpha *= 0.25 + 0.6 * Math.abs(Math.sin(t * 0.8 + phase));
    form(ctx, circlePts(x, y, 1.6 + 2.6 * size, 12), P.g0);
    ctx.restore();
  }
}

/** The camera runs into the head lamp of the car, its light takes the whole frame, and it is the sun in your window. */
export const lampToSun = {
  k: 'fn', lead: 0.8, dur: 1.4,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u > 0.99) return after(ctx);
    const swap = 0.44;
    const deep = { x: 900, y: 590, r: 760 };
    const next = timesOf(s, 'H.05', 'H.06');
    let disc;
    if (u < swap) {
      const { x, y, k } = carView(t, s);
      disc = zoomBetween({ x: x - LAMP.x * k, y: y + LAMP.y * k, r: LAMP.r * k }, deep, c3i(u / swap) * 0.4 + s2(u / swap) * 0.6);
      const near = disc.r / LAMP.r;
      dropOff(ctx, t, s, { view: { x: disc.x + LAMP.x * near, y: disc.y - LAMP.y * near, k: near } });
    } else {
      const sun = sunAt(t, next);
      disc = zoomBetween(deep, sun, s2(lin(swap, 1, u)));
      through(ctx, sun, disc, (c) => morning(c, t, next));
    }
    const bloom = s2(lin(0.16, swap - 0.02, u)) * (1 - s2(lin(swap + 0.04, 0.86, u)));
    if (bloom <= 0) return;
    ctx.fillStyle = rgba('#ffd992', 0.94 * bloom);
    ctx.fillRect(-60, -60, W + 120, H + 120);
    ctx.save(); // rays turn slowly round the disc
    ctx.globalAlpha *= bloom;
    ctx.translate(disc.x, disc.y);
    ctx.rotate(t * 0.22);
    for (let i = 0; i < 14; i++) {
      const [angle, half] = [(i / 14) * 2 * Math.PI, 0.07 + 0.035 * (i % 3)];
      const far = disc.r * (1.7 + 0.35 * (i % 2));
      form(ctx, [[disc.r * 1.05 * Math.cos(angle - half), disc.r * 1.05 * Math.sin(angle - half)], [far * Math.cos(angle), far * Math.sin(angle)], [disc.r * 1.05 * Math.cos(angle + half), disc.r * 1.05 * Math.sin(angle + half)]], '#fff0bd');
    }
    ctx.restore();
    ctx.save();
    ctx.globalAlpha *= bloom;
    form(ctx, circlePts(disc.x, disc.y, disc.r, 120), P.g0, sh(disc.x + disc.r, disc.y + disc.r, disc.x + disc.r * 0.2, disc.y + disc.r * 0.2, '#ffdf94', 0.8));
    ctx.restore();
    const random = prng(36); // snowflakes in the light of the lamp, dust in the light of the sun
    for (let i = 0; i < 60; i++) {
      const [angle, start, size] = [random() * 2 * Math.PI, random(), 4 + 9 * random()];
      const way = disc.r * (1.04 + 1.3 * ((start + t * 0.45) % 1));
      form(ctx, circlePts(disc.x + way * Math.cos(angle), disc.y + way * Math.sin(angle), size, 16), rgba(P.g0, bloom));
    }
  },
};
