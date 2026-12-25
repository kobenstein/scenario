// H.05 · You sleep behind closed curtains, they open, the sun stands behind you, you stretch, and a first grader pulls at your blanket.
import {
  art, at, blob, c3o, canvas, castShadow, circlePts, clamp, form, H, halo, limb, lin, memo, mix, mixHex, orb, osc, P, plate, prng, rgba, ring, s2, scaled, sh, spring, stage, W,
} from '../../../../bausatz/index.mjs';
import { headF } from '../../../../bausatz/person-parts.mjs';
import { carView, dropOff, LAMP } from './hook_car.mjs';
import { CAST, childF } from './people.mjs';
import { through, timesOf, zoomBetween } from './passage.mjs';
import { onSheet, tint } from './sheet.mjs';

const BED = { x: 0.66, wide: 0.8, high: 0.6 }; // middle, half the width, height of the mattress
const WALL = 2; // metres behind the foot of the bed
const S = stage({ x: 0, h: 1.25, d: 3.7, yh: 330, f: 1700 });

/** The sun in the window, on the screen: right behind you when you sit up */
const SUN = { x: 1192, y: 236, r: 128 };
const PANE = { x: 846, y: -80, w: 604, h: 486 };

// ── the room, everything that does not move ──
const sky = () => memo('morning sky', () => plate(PANE.w, PANE.h, (x, y) => clamp(0.1 + (0.95 * y) / PANE.h - 0.16 * Math.abs(x + PANE.x - SUN.x) / PANE.w),
  [[0, '#4f66cf'], [0.3, '#8f86dc'], [0.55, '#f0a08e'], [0.8, '#ffb765'], [1, '#ffcf7e']], { grain: 0.3, seed: 31 }));
/** What we see through the window: the sky, the sun, and two hills. sets 0..1 = the sun goes down behind them */
function view(c, sets = 0) {
  c.drawImage(sky(), PANE.x, PANE.y);
  if (sets > 0) form(c, (q) => q.rect(PANE.x, PANE.y, PANE.w, PANE.h), rgba('#1c1f6b', 0.9 * sets), sh(0, 420, 0, 120, '#e0705f', 0.7 * sets));
  const y = SUN.y + 262 * sets;
  halo(c, SUN.x, y, 330, P.g1, 0.55 * (1 - 0.6 * sets));
  form(c, circlePts(SUN.x, y, SUN.r, 90), mixHex(P.g0, '#ffb45c', sets));
  form(c, (q) => blob(q, [[840, 420, 1], [840, 352], [960, 330], [1090, 356], [1240, 318], [1380, 340], [1460, 326], [1460, 420, 1]]), '#b58fc8', sh(960, 300, 1010, 390, '#ffe0b0', 0.95));
  form(c, (q) => blob(q, [[840, 420, 1], [840, 384], [930, 376], [1040, 392], [1180, 372], [1330, 388], [1460, 366], [1460, 420, 1]]), '#6d5aa8', sh(1000, 356, 1020, 404, '#ffc18a', 0.9));
  if (sets > 0) form(c, (q) => blob(q, [[840, 420, 1], [840, 352], [960, 330], [1090, 356], [1240, 318], [1380, 340], [1460, 326], [1460, 420, 1]]), rgba('#241f66', 0.8 * sets));
}
/** The view with the bars of the window in front of it */
function pane(c, sets = 0) {
  c.save();
  c.beginPath();
  c.rect(PANE.x, PANE.y, PANE.w, PANE.h);
  c.clip();
  view(c, sets);
  c.restore();
  const bar = (x, y, w, h) => form(c, (q) => q.rect(x, y, w, h), mixHex('#b98bb0', '#7a4a6e', sets), sh(x, y, x + Math.min(w, 60) * 0.7, y, mixHex('#fff0d0', '#ffb978', sets), 0.9));
  bar(PANE.x + PANE.w / 2 - 9, PANE.y, 18, PANE.h);
  bar(PANE.x, 88, PANE.w, 15);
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
  pane(c);
  form(c, (q) => q.rect(PANE.x - 52, PANE.y + PANE.h, PANE.w + 104, 26), '#d9a8a8', sh(0, PANE.y + PANE.h - 2, 0, PANE.y + PANE.h + 16, '#fff6dc', 0.95), sh(1520, 0, 1250, 0, '#7a5596', 0.8));
}, 1);

/** The sun on the floor beside the bed: the window with its cross, drawn out towards us */
const sunOnTheBoards = () => art('sun on the boards', W, H, (c) => {
  for (const [from, to] of [[-1.42, -1.0], [-0.93, -0.5]]) {
    for (const [far, near] of [[1.4, 0.55], [0.42, -1.05]]) {
      const slide = (z) => 0.13 * (1.4 - z);
      form(c, [S.pt(from - slide(far), 0, far), S.pt(to - slide(far), 0, far), S.pt(to - slide(near), 0, near), S.pt(from - slide(near), 0, near)], rgba('#ffc277', 0.72), sh(700, 700, 520, 960, P.g0, 0.5));
    }
  }
}, 1);

// ── the times ──
function plan(s) {
  const wake = s.w('wake up') - 0.06;
  const comes = s.w('but she') - 0.78;
  return { shuts: s.a - 0.8, opens: wake - 0.1, wake, comes, there: comes + 0.86, tugs: [s.w('still'), s.w('first grade'), s.w('grade')].map((time) => time - 0.05) };
}
/** 1 = the curtains are closed */
const closedAt = (t, { shuts, opens }) => at(t, shuts, 0.58, s2) * (1 - at(t, opens, 0.62, c3o));
/** How much of the day is in the room */
const dayAt = (t, { opens }) => at(t, opens + 0.02, 0.5, s2);

// ── the curtains ──
const MEET = 1174; // where the two halves touch
const FOLDS = 8;
const DUSK = '#130c3c'; // lies over everything as long as the curtains are closed
const LAMPLIGHT = '#7d3520'; // and this one when only the lamp on the table burns
/** One half: side −1 = left. Its lower end follows a little late. */
function curtain(c, side, t, times) {
  const outer = side < 0 ? 650 : 1646;
  const line = (late) => { // where the folds are at the rail, in the middle, at the hem
    const closed = closedAt(t - late, times);
    const inner = mix(side < 0 ? 800 : 1496, MEET - side, closed);
    return { closed, at: (share) => mix(inner, outer, share) };
  };
  const [rail, middle, hem] = [line(0), line(0.05), line(0.1)];
  const wind = side * -1 * (14 + 10 * Math.sin(t * 1.3 + side)) * 2.2 * (1 - 0.8 * hem.closed);
  const lit = side < 0 ? 1 : -1; // the side of a fold that looks at the gap
  for (let i = FOLDS - 1; i >= 0; i--) {
    const [near, far] = [i / FOLDS, (i + 1) / FOLDS + 0.03];
    const wave = 4 * Math.sin(t * 1.1 + i * 1.3);
    const [a, b] = [rail.at(near), rail.at(far)];
    const wide = Math.abs(b - a);
    form(c, (q) => blob(q, [[a, -60, 1], [b, -60, 1], [middle.at(far) + 0.27 * wind, 300], [hem.at(far) + wind + wave, 622, 1], [hem.at(near) + wind + wave, 630, 1], [middle.at(near) + 0.27 * wind, 300]]), i % 2 ? '#7d5fa6' : '#9b78bd',
      sh(a + lit * 0.1 * wide, 0, a - lit * 0.75 * wide, 0, '#ffe3c0', mix(i < 2 ? 0.95 : 0.5, 0.35, rail.closed)), sh(b - lit * 0.1 * wide, 0, b + lit * 0.6 * wide, 0, '#3b2768', 0.65), sh(0, 660, 0, 300, '#3b2768', 0.7));
  }
}
/** Both halves. While they are closed, what shines behind them is a round glow in the cloth. behind = where it shines, in the picture of the room */
function curtains(ctx, t, times, behind = SUN, evening = 0) {
  const dusk = 1 - dayAt(t, times);
  const closed = closedAt(t, times);
  const draw = (c) => {
    curtain(c, -1, t, times);
    curtain(c, 1, t, times);
  };
  if (dusk <= 0 && evening <= 0) {
    draw(ctx);
    return;
  }
  onSheet(ctx, 'curtains', (c) => {
    draw(c);
    tint(c, LAMPLIGHT, 0.5 * evening);
    if (dusk <= 0) return;
    tint(c, DUSK, 0.52 * dusk);
    const { x, y, r } = behind;
    const inCloth = { op: 'source-atop', grain: 0.22 }; // the light stays in the cloth
    halo(c, x, y, 3.6 * r, '#d9703c', 0.85 * dusk, inCloth);
    halo(c, x, y, 2.3 * r, P.g3, 0.9 * dusk, inCloth);
    c.globalCompositeOperation = 'source-atop';
    c.globalAlpha *= dusk;
    form(c, circlePts(x, y, r, 90), rgba(P.g2, 0.42), orb(x, y, 1.25 * r, P.g1, 0.8, 0.55)); // the folds stay visible in it
  });
  if (closed > 0.985) { // a blade of light where they touch
    const a = lin(0.985, 1, closed) * dusk;
    form(ctx, limb([[MEET, -60], [MEET - 1, 250], [MEET - 3, 626]], [0.6, 1.5, 2.1]), rgba(P.g0, a));
  }
}

const LAMP_ON_THE_TABLE = { x: S.X(2.52, 1.45), y: S.Y(0.56, 1.45) - 102 }; // middle of its shade
const BLANKET = ['#e79c2b', '#fff2b8', '#8c4316'];
const AWAY = ['#b26a22', '#f3bf66', '#54261f']; // the same cloth where it hangs down before the bed: the sun is behind it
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

const PYJAMAS = { cloth: '#d08a24', rim: '#fff0bf', fold: '#8a4a18', warm: '#f7c052' }; // the sun is behind you: bright edges, a quiet front
/** One arm in metres from the middle of the head: shoulder joint, elbow, wrist. stretch 0 = the hands lie in your lap, 1 = one line up into the air */
function armOf(side, stretch) {
  const down = [[0.132, 0.236], [0.214, 0.425], [0.098, 0.55]];
  const high = [[0.118, 0.196], [0.208, 0.012], [0.262, -0.178]];
  const over = 0.05 * Math.sin(Math.PI * clamp(stretch)); // on the way up the elbow leads
  return down.map(([x, y], i) => [side * (mix(x, high[i][0], stretch) + (i === 1 ? over : 0)), mix(y, high[i][1], stretch) - (i === 1 ? over : 0)]);
}
/** Trunk in metres, `grow` larger all round */
function trunkOf(stretch, grow) {
  const lift = 0.03 * stretch; // the shoulders go up with the arms, the waist gets long
  const half = [[0.05, 0.07], [0.09, 0.142 - lift], [mix(0.15, 0.132, stretch), 0.19 - lift], [mix(0.163, 0.148, stretch), 0.27], [mix(0.142, 0.126, stretch), 0.46], [0.16, 0.66], [0.17, 0.9, 1]];
  const right = half.map(([x, y, corner]) => [x + grow, y - (y < 0.2 ? grow : 0), corner]);
  return [...right, ...right.toReversed().map(([x, y, corner]) => [-x, y, corner])];
}
/** You: up 0 = asleep in the pillow, 1 = sitting. stretch 0..1 = both arms in the air. look −1 … 1 = where the head turns */
function you(c, { up, stretch, look, nod, tilt, jolt }) {
  const Z = mix(1.42, 1.02, up);
  const [x, y] = S.pt(BED.x - 0.02 + jolt, mix(0.985, 1.47, up) + 0.035 * stretch, Z);
  scaled(c, x, y, S.k(Z), (q) => {
    if (up > 0.02) {
      const { skin } = CAST.you;
      const arms = [-1, 1].map((side) => armOf(side, stretch));
      const sleeve = (points, grow) => limb([...points.slice(0, 2), [mix(points[1][0], points[2][0], 0.8), mix(points[1][1], points[2][1], 0.8)]], [0.055 + grow, 0.05 + grow, 0.042 + grow]);
      const handOf = ([, elbow, wrist], grow) => (p) => { // the bare wrist and a fist
        const way = Math.atan2(wrist[1] - elbow[1], wrist[0] - elbow[0]);
        const at2 = (far) => [wrist[0] + far * Math.cos(way), wrist[1] + far * Math.sin(way)];
        blob(p, limb([at2(-0.06), at2(0.01)], [0.027 + grow, 0.028 + grow], 6), { k: 0.3 });
        p.moveTo(at2(0.045)[0] + 0.043 + grow, at2(0.045)[1]);
        p.ellipse(...at2(0.045), 0.043 + grow, 0.038 + grow, way, 0, 7);
      };
      // first everything a little larger in the colour of the light, then the same shapes in the colour of the cloth: one outline
      const rim = 0.0095;
      for (const arm of arms) form(q, handOf(arm, rim), PYJAMAS.rim);
      form(q, (p) => blob(p, trunkOf(stretch, rim), { k: 0.5 }), PYJAMAS.rim);
      for (const arm of arms) form(q, sleeve(arm, rim), PYJAMAS.rim);
      const cloth = [sh(0, 0.9, 0, 0.3, PYJAMAS.warm, 0.75), sh(0, 0.06, 0, 0.3, PYJAMAS.fold, 0.45 * (1 - 0.6 * stretch)), sh(0.26, 0.3, 0.06, 0.32, PYJAMAS.fold, 0.4)];
      for (const arm of arms) form(q, handOf(arm, 0), skin[0], sh(arm[2][0], arm[2][1] + 0.05, arm[2][0], arm[2][1] - 0.05, skin[2], 0.5));
      form(q, (p) => blob(p, trunkOf(stretch, 0), { k: 0.5 }), PYJAMAS.cloth, ...cloth);
      for (const arm of arms) form(q, sleeve(arm, 0), PYJAMAS.cloth, ...cloth);
      // what tells the arm from the trunk is a fold, nothing else
      for (const side of [-1, 1]) {
        const low = mix(0.44, 0.27, stretch);
        form(q, limb([[side * mix(0.118, 0.142, stretch), 0.262], [side * mix(0.158, 0.13, stretch), 0.262 + 0.5 * (low - 0.262)], [side * mix(0.166, 0.112, stretch), low]], [0.001, 0.0065, 0.001]), rgba(PYJAMAS.fold, 0.8));
      }
      for (const stripe of [-0.095, -0.048, 0.048, 0.095]) form(q, limb([[stripe * 0.9, 0.215], [stripe * 0.94, 0.45], [stripe * 1.15, 0.84]], [0.001, 0.0035, 0.0045]), rgba(PYJAMAS.fold, 0.32));
      form(q, limb([[-0.05, 0.1], [0, 0.196], [0.05, 0.1]], [0.012, 0.015, 0.012]), PYJAMAS.rim, sh(0.06, 0.2, -0.02, 0.12, PYJAMAS.warm, 0.8));
      for (const button of [0.27, 0.38, 0.49]) form(q, circlePts(0, button, 0.0085, 14), PYJAMAS.rim);
    }
    scaled(q, 0, 0, 0.00134, (p) => {
      headF(p, CAST.you, 'short', look, nod, { l: 1, r: 1 });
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
  const chest = mix(0.93 + 0.03 * breath, 0.8, up);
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
  // it looks away from the window: only its upper edge is lit, and on the left the bright boards shine back at it
  form(c, (q) => blob(q, front, { k: 0.42 }), AWAY[0], sh(0, hem + 40, 0, edge + 20, AWAY[2], 0.95), sh(right, 0, mix(left, right, 0.35), 0, AWAY[2], 0.6), sh(left - 60, hem + 20, mix(left, right, 0.3), edge + 60, BLANKET[0], 0.6), sh(0, edge - 14, 0, edge + 20, BLANKET[1], 0.95));
  // folds hang from the edge, no two alike
  for (const [share, from, to, thick] of [[0.09, 60, 1, 9], [0.2, 18, 0.72, 15], [0.31, 90, 1, 11], [0.44, 30, 0.86, 17], [0.55, 110, 1, 8], [0.66, 22, 0.64, 14], [0.77, 70, 1, 13], [0.9, 36, 0.9, 15]]) {
    const [px, py, end] = [mix(left, right, share), edge + from, mix(edge, hem, to)];
    const lean = 9 * Math.sin(share * 17);
    form(c, limb([[px, py], [px - 5, mix(py, end, 0.5)], [px + lean, end + 4]], [1.5, thick * 0.75, thick]), rgba(AWAY[2], 0.62));
    form(c, limb([[px - thick - 3, py + 12], [px - thick - 8, mix(py, end, 0.5)], [px + lean - thick - 5, end - 6]], [1, thick * 0.42, thick * 0.3]), rgba(AWAY[1], 0.3));
  }
  if (!pulled) return;
  // the corner in her hands: a tent of cloth between the bed and her fists
  const [hx, hy] = pulled;
  const root = [mix(left, right, 0.26), edge - 7];
  const low = [left + 34, hem - 34];
  // where it leaves the front it has the front's tone, towards her hands the sun shines through it
  const seam = [mix(root[0], low[0], 0.5), mix(root[1], low[1], 0.5)];
  const long = Math.hypot(low[0] - root[0], low[1] - root[1]);
  const across = [-(low[1] - root[1]) / long, (low[0] - root[0]) / long];
  form(c, (q) => blob(q, [[...root, 1], [mix(root[0], hx, 0.5), mix(root[1], hy, 0.5) + 16], [hx, hy - 12, 1], [hx - 10, hy + 12], [hx + 6, hy + 64], [mix(hx, low[0], 0.55), mix(hy, low[1], 0.6) + 20], [...low, 1]], { k: 0.4 }), BLANKET[0],
    sh(0, hy + 190, 0, hy + 10, BLANKET[2], 0.85), sh(hx, hy - 24, hx + 30, hy + 34, BLANKET[1], 0.9), sh(seam[0], seam[1], seam[0] + 130 * across[0], seam[1] + 130 * across[1], AWAY[0], 1), sh(root[0], root[1] - 12, root[0] - 12, root[1] + 26, BLANKET[1], 0.8));
  for (const [share, dip] of [[0.35, 26], [0.62, 34], [0.86, 26]]) {
    const end = [mix(root[0], low[0], share), mix(root[1], low[1], share)];
    form(c, limb([[hx + 8, hy + 6], [mix(hx, end[0], 0.5), mix(hy, end[1], 0.5) + dip], end], [2, 8, 2]), rgba(BLANKET[2], 0.62));
    form(c, limb([[hx + 8, hy - 4], [mix(hx, end[0], 0.5), mix(hy, end[1], 0.5) + dip - 13], [end[0], end[1] - 12]], [1.5, 5, 1.5]), rgba(BLANKET[1], 0.6));
  }
}

/** One arm with a fist that grips the blanket. She stands with her back to us, so it is drawn before her body. */
function herArm(c, from, to, near, k) {
  const { coat, skin } = CAST.child;
  const bend = [mix(from[0], to[0], 0.52), mix(from[1], to[1], 0.5) + (near ? 40 : 22) * k];
  form(c, limb([from, bend, to], [35 * k, 29 * k, 21 * k]), near ? coat[0] : coat[2], sh(bend[0], bend[1] - 40 * k, bend[0] - 4, bend[1] - 6 * k, coat[1], near ? 0.8 : 0.4), sh(bend[0], bend[1] + 34 * k, bend[0], bend[1] - 8 * k, coat[2], 0.85));
  scaled(c, ...to, k, (q) => {
    form(q, limb([[-12, -3], [-2, 0]], [23, 23]), coat[2]);
    form(q, (p) => blob(p, [[-6, -21], [16, -23], [30, -6], [26, 15], [5, 21], [-10, 13]]), skin[0], sh(6, -28, 4, 6, skin[1], 0.95));
    for (const i of [0, 1, 2]) form(q, limb([[8 + i * 7, -13 + i * 3], [9 + i * 7, 9 + i * 2]], [1.2, 2.2]), rgba(skin[2], 0.7));
  });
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

/** Her outline on the floor: the sun stands behind her, so it comes towards us, with plaits and schoolbag */
function herShadow(ctx, X, Z, pose, day) {
  if (Z < -1.7) return; // still beside us, outside the picture
  const [wide, high, size] = [620, 700, 600];
  const [sheet, c] = memo('her shadow', () => canvas(wide, high));
  c.save();
  c.clearRect(0, 0, wide, high);
  childF(c, wide / 2, high - 20, size, pose);
  c.globalCompositeOperation = 'source-in';
  const fade = c.createLinearGradient(0, high - 20, 0, high - 20 - 1.05 * size);
  fade.addColorStop(0, 'rgba(42, 14, 58, .92)');
  fade.addColorStop(1, 'rgba(60, 20, 66, .6)');
  c.fillStyle = fade;
  c.fillRect(0, 0, wide, high);
  c.restore();
  const k = 1000 / size;
  castShadow(ctx, S, X, Z, {
    h: 1.22, light: [X + 0.3, 2, Z + 3], a: day, tip: S.fl(X - 0.3, Math.max(Z - 1.02, -2.9)),
    fig: (q) => q.drawImage(sheet, (-wide / 2) * k, (20 - high) * k, wide * k, high * k),
  });
}

/** The whole picture. s = the times of H.05 · evening 0..1 = the sun goes down in the window, the lamp on the table goes on */
export function morning(ctx, t, s, { evening = 0 } = {}) {
  const times = plan(s);
  const { wake, comes, there, tugs } = times;
  const dark = 1 - dayAt(t, times);
  const day = (1 - dark) * (1 - evening);
  const up = t < wake ? 0 : clamp(spring(t - wake, 1.05, 5.2), 0, 1.04);
  const stretch = at(t, wake + 0.14, 0.42, s2) * (1 - at(t, there - 0.1, 0.34, s2));
  const pull = tugs.reduce((sum, time) => sum + ring(t - time, 1.7, 5.4), 0); // every tug snaps back a little
  const jerk = (share) => s2(share ** 0.7); // quick, but the cloth needs a moment until it follows
  const gained = tugs.reduce((sum, time, i) => sum + [0.05, 0.08, 0.24][i] * at(t, time, [0.28, 0.28, 0.5][i], jerk), 0);
  const breath = Math.sin(t * 2.6) * (1 - Math.min(1, up));
  const looks = at(t, there - 0.05, 0.3, s2);

  const drift = driftAt(t, s);
  ctx.save();
  ctx.translate(...MIDDLE);
  ctx.scale(drift, drift);
  ctx.translate(-MIDDLE[0], -MIDDLE[1]);
  ctx.drawImage(room(), 0, 0, W, H);
  if (evening > 0) pane(ctx, evening);
  if (day > 0) {
    ctx.save();
    ctx.globalAlpha *= day;
    ctx.drawImage(sunOnTheBoards(), 0, 0, W, H);
    halo(ctx, SUN.x, SUN.y, 430 + 14 * osc(t, 1, 3, 1.4), P.g1, 0.26); // the sun is alive: its glow breathes over the bars
    ctx.restore();
  }
  for (const [colour, alpha] of [[DUSK, 0.52 * dark], [LAMPLIGHT, 0.46 * evening]]) {
    if (alpha <= 0) continue;
    ctx.beginPath(); // the wall and the floor lie in the dark, the window does not
    ctx.rect(-60, -60, W + 120, H + 120);
    ctx.rect(PANE.x, PANE.y, PANE.w, PANE.h);
    ctx.fillStyle = rgba(colour, alpha);
    ctx.fill('evenodd');
  }
  if (dark > 0) halo(ctx, SUN.x, SUN.y, 620, P.g3, 0.3 * dark);
  curtains(ctx, t, times, SUN, evening);

  const taken = at(t, there + 0.08, 0.3, s2);
  const back = 240 * gained; // step by step she goes backwards with the blanket
  const grip = [CORNER.x - 96 * taken - 46 * pull - back - 30 * gained, CORNER.y - 62 * taken - 22 * pull - 40 * gained];
  const bed = (c) => {
    headOfBed(c);
    you(c, { up, stretch, look: mix(-0.35 * (1 - Math.min(1, up)), -0.75, looks), nod: mix(0.5, 0.1, Math.min(1, up)) - 0.3 * stretch + 0.25 * looks, tilt: mix(-0.42, 0, Math.min(1, up)) - 0.06 * looks + 0.05 * pull, jolt: -0.035 * pull - 0.1 * gained });
    footOfBed(c);
    blanket(c, { breath, up: Math.min(1, up), corner: { time: t, at: t > there + 0.08 ? grip : null }, slid: gained });
  };
  if (day < 1) {
    onSheet(ctx, 'bed', (c) => {
      bed(c);
      tint(c, DUSK, 0.48 * dark);
      tint(c, LAMPLIGHT, 0.26 * evening);
    });
  } else {
    bed(ctx);
  }
  shafts(ctx, t, day);
  if (evening > 0) {
    const { x, y } = LAMP_ON_THE_TABLE;
    halo(ctx, x - 60, y + 40, 900, '#ff8a34', 0.6 * evening);
    halo(ctx, x, y, 330, P.g2, 0.6 * evening);
    form(ctx, [[x - 36, y - 44], [x + 36, y - 44], [x + 58, y + 44], [x - 58, y + 44]], rgba(P.g0, evening));
  }
  if (t > comes) {
    // where she is: she runs in from behind us and stops beside the bed
    const run = clamp((t - comes) / (there - comes));
    const way = s2(run) * 0.35 + run * 0.65;
    const [X, Z] = [mix(-1.55, -0.8, way) - back * 0.86 / S.k(0.25), mix(-2.3, 0.25, way)];
    const tall = 1.22 * S.k(Z);
    const [x, y] = S.fl(X, Z);
    const hold = at(t, there - 0.12, 0.2, s2);
    const steps = 2.6 * run;
    const amp = 1 - at(t, there - 0.16, 0.2, s2);
    const leans = -0.055 * Math.max(0, pull) - 0.1 * gained; // shares of her height
    const pose = { t, turn: 0.55 * hold, nod: -0.1 + 0.2 * pull, sway: 0.4 * Math.sin(t * 9) * amp - 1.2 * pull, l: 0.35, r: 1, arms: 'none', lean: 850 * leans, ph: steps, amp };
    herShadow(ctx, X, Z, pose, day);
    const shoulder = [x + (0.1 + leans) * tall, y - 0.655 * tall];
    const swing = amp * Math.sin(2 * Math.PI * steps);
    const reach = (far) => [mix(shoulder[0] + 0.08 * tall, grip[0] - (far ? 4 : 16), hold), mix(shoulder[1] + (0.25 + 0.05 * swing) * tall, grip[1] + (far ? -17 : 12), hold)];
    if (hold > 0.3) herArm(ctx, [shoulder[0] - 0.05 * tall, shoulder[1] + 6], reach(true), false, tall / 640);
    herArm(ctx, shoulder, reach(false), true, tall / 640);
    childF(ctx, x, y - 8 * Math.abs(Math.sin(steps * Math.PI)) * amp, tall, pose);
  }
  ctx.restore();
}

/** The light that falls through the window, with dust in it */
function shafts(ctx, t, day) {
  if (day <= 0) return;
  ctx.save();
  ctx.globalAlpha *= day;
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
  ctx.restore();
}

const CLOSE = { x: 1040, y: 600, zoom: 2.9 }; // so near the window that the open curtains hang outside the frame
/** The camera goes up to the head lamp of the car. Curtains close in front of it, its light shines through the cloth, and when the camera comes back it is the morning behind your window. */
export const lampToMorning = {
  k: 'fn', lead: 0.9, dur: 1.5,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u > 0.99) return after(ctx);
    const next = timesOf(s, 'H.05', 'H.06');
    const sun = sunAt(t, next);
    const near = { x: CLOSE.x, y: CLOSE.y, r: CLOSE.zoom * sun.r };
    if (u >= 0.5) {
      through(ctx, sun, zoomBetween(near, sun, s2(lin(0.5, 1, u))), (c) => morning(c, t, next));
      return;
    }
    const { x, y, k } = carView(t, s);
    const lamp = zoomBetween({ x: x - LAMP.x * k, y: y + LAMP.y * k, r: LAMP.r * k }, near, s2(u / 0.5));
    const size = lamp.r / LAMP.r;
    dropOff(ctx, t, s, { view: { x: lamp.x + LAMP.x * size, y: lamp.y - LAMP.y * size, k: size } });
    const zoom = near.r / SUN.r;
    through(ctx, { x: SUN.x, y: SUN.y, r: SUN.r }, near, (c) => curtains(c, t, plan(next), { x: SUN.x + (lamp.x - near.x) / zoom, y: SUN.y + (lamp.y - near.y) / zoom, r: lamp.r / zoom }));
  },
};
