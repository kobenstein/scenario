// Place seven, row 3.18: a fat knot on a desk, seen from straight above. Four pairs of hands pull at it through three hundred and fifty years, each by the lamp of its own time.
// On "prove" it falls open and lies there as one line from 1637 to 1995.
import { hand, handAt, POSE } from '../../../../bausatz/hands.mjs';
import {
  art, blob, c3o, clamp, dress, form, H, halo, lin, memo, mix, orb, orbIn, plate, ring, s2, scaled, sh, trace, type, W,
} from '../../../../bausatz/index.mjs';
import { GOLD } from './look.mjs';
import { intoTheShell } from './s3_coast.mjs';
import * as my from './s3_parts.mjs';

// ── the rope ──
export const HEMP = { base: '#c79a62', lit: '#ffe6b0', dark: '#8a5a34', furrow: '#5a3828' };
/** An open line as `count` points at equal distances */
export function evenly(points, count) {
  const travelled = [0];
  for (let i = 1; i < points.length; i++) travelled.push(travelled[i - 1] + Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]));
  let k = 0;
  return Array.from({ length: count }, (_, i) => {
    const target = (travelled.at(-1) * i) / (count - 1);
    while (k < points.length - 2 && travelled[k + 1] < target) k++;
    const share = (target - travelled[k]) / (travelled[k + 1] - travelled[k] || 1);
    return [mix(points[k][0], points[k + 1][0], share), mix(points[k][1], points[k + 1][1], share)];
  });
}
/** Cuts a line where it crosses itself into pieces that lie over or under the other strand, in turns: { over: [[from, to], …], under } in point numbers */
function pieces(points) {
  const meets = [];
  const last = points.length - 1;
  for (let i = 0; i < last; i++) {
    const [[ax, ay], [bx, by]] = [points[i], points[i + 1]];
    for (let j = i + 3; j < last; j++) {
      const [[cx, cy], [dx, dy]] = [points[j], points[j + 1]];
      const slope = (bx - ax) * (dy - cy) - (by - ay) * (dx - cx);
      if (Math.abs(slope) < 1e-9) continue;
      const u = ((cx - ax) * (dy - cy) - (cy - ay) * (dx - cx)) / slope;
      const v = ((cx - ax) * (by - ay) - (cy - ay) * (bx - ax)) / slope;
      if (u >= 0 && u < 1 && v >= 0 && v < 1) meets.push(i + u, j + v);
    }
  }
  meets.sort((a, b) => a - b);
  const cut = (i) => (i < 0 ? 0 : i >= meets.length - 1 ? last : (meets[i] + meets[i + 1]) / 2);
  const all = meets.map((_, i) => [cut(i - 1), cut(i)]);
  return { over: all.filter((_, i) => i % 2), under: all.filter((_, i) => i % 2 === 0) };
}
/**
 * A laid rope along evenly spaced points, r = half its thickness, lamp = [x, y] of the light. stretch = [from, to] in point numbers.
 * Its strands are counted from the middle, so they run out at both ends when the line gets shorter.
 */
export function laid(ctx, points, r, lamp, [from, to] = [0, points.length - 1]) {
  const step = Math.hypot(points[1][0] - points[0][0], points[1][1] - points[0][1]) || 1;
  const last = points.length - 1;
  /** The place s points along the line and w px beside it */
  const at = (s, w) => {
    const k = clamp(Math.floor(s), 0, last - 1);
    const [[ax, ay], [bx, by]] = [points[k], points[k + 1]];
    const length = Math.hypot(bx - ax, by - ay) || 1;
    return [ax + (bx - ax) * (s - k) - ((by - ay) / length) * w, ay + (by - ay) * (s - k) + ((bx - ax) / length) * w];
  };
  ctx.save();
  ctx.lineCap = 'butt';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = HEMP.furrow;
  ctx.lineWidth = 1.9 * r;
  ctx.beginPath();
  trace(ctx, [at(from, 0), ...points.slice(Math.ceil(from), Math.floor(to) + 1), at(to, 0)], false);
  ctx.stroke();
  ctx.restore();
  const pitch = (1.05 * r) / step;
  const middle = last / 2;
  for (let n = Math.floor((from - middle) / pitch) - 1; middle + n * pitch < to + pitch; n++) {
    const s = middle + n * pitch;
    if (s < -0.5 * pitch || s > last + 0.5 * pitch) continue;
    const flank = (side) => Array.from({ length: 9 }, (_, k) => {
      const v = k / 4 - 1;
      return at(s + (side * 0.45 * (1 - 0.45 * v * v) + 0.74 * Math.sin(1.35 * v)) * pitch, 1.02 * v * r);
    });
    const [x, y] = at(s, 0);
    const far = Math.hypot(lamp[0] - x, lamp[1] - y) || 1;
    const [dx, dy] = [((lamp[0] - x) / far) * r, ((lamp[1] - y) / far) * r];
    form(ctx, [...flank(-1), ...flank(1).toReversed()], HEMP.base, sh(x + 1.05 * dx, y + 1.05 * dy, x - 0.15 * dx, y - 0.15 * dy, HEMP.lit, 0.95), sh(x - 1.1 * dx, y - 1.1 * dy, x, y, HEMP.dark, 0.9));
  }
}
/** The whole rope with the shadow it throws on what lies below it, cast 0..1 = how strong. over and under = the pieces of a knot */
export function rope(ctx, points, r, lamp, { over = [[0, points.length - 1]], under = [], cast = 1 } = {}) {
  const shadow = (stretch, [dx, dy], wide, alpha) => {
    ctx.save();
    ctx.globalAlpha *= alpha * cast;
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#0a1230';
    ctx.lineWidth = wide;
    ctx.beginPath();
    for (const [from, to] of stretch) trace(ctx, points.slice(Math.floor(from), Math.ceil(to) + 1).map(([x, y]) => [x + dx, y + dy]), false);
    ctx.stroke();
    ctx.restore();
  };
  shadow([[0, points.length - 1]], [0, 0.62 * r], 2.5 * r, 0.32);
  shadow([[0, points.length - 1]], [0, 0.34 * r], 2.2 * r, 0.4);
  for (const stretch of under) laid(ctx, points, r, lamp, stretch);
  shadow(over, [0, 0.26 * r], 2.3 * r, 0.42);
  for (const stretch of over) laid(ctx, points, r, lamp, stretch);
}

// ── the way of the rope: tied and open ──
const COUNT = 420;
const MIDDLE = [960, 604];
export const LAMP = [960, 30];
export const THICK = 39;
/** Seven loops on four rounds, u 0..1 from the left end to the right end */
const loops = (u) => {
  const angle = Math.PI * (1 + 7 * u);
  const reach = 0.56 + 0.44 * Math.cos((49 * Math.PI * u) / 4);
  return [reach * Math.cos(angle) * (1 + 0.05 * Math.sin(2.3 * angle)), reach * Math.sin(angle) * (1 + 0.06 * Math.cos(1.7 * angle))];
};
const SPAN = 416; // half as wide as the knot
const tied = memo('the knot', () => evenly([
  [176, 566], [280, 612], [384, 634], [470, 634], [524, 622], ...Array.from({ length: 700 }, (_, i) => loops(i / 699)).map(([x, y]) => [MIDDLE[0] + SPAN * x, MIDDLE[1] + 274 * y]), [1396, 622], [1450, 634], [1536, 634], [1640, 612], [1744, 566],
], COUNT));
const TIED = pieces(tied);
const open = memo('the open rope', () => evenly(Array.from({ length: 80 }, (_, i) => i / 79).map((u) => [mix(96, 1824, u), 700 + 26 * Math.sin(2 * Math.PI * u + 0.5) - 96 * (2 * u - 1) ** 4]), COUNT));
/** The points of the rope that lie in the two fists */
const FISTS = [384, 1536].map((x) => tied.reduce((best, point, i) => (Math.hypot(point[0] - x, point[1] - 634) < Math.hypot(tied[best][0] - x, tied[best][1] - 634) ? i : best), 0));

// ── four times ──
const TIMES = [
  { look: dress(['#4a4c9c', '#cfc3f2', '#1f2054'], 'light'), cloth: lace, lamp: candle, reach: 1010, stops: [[0, '#fff3d2'], [0.24, '#f8cb86'], [0.54, '#9e7049'], [1, '#232867']], glow: '#ffb765' },
  { look: dress(['#2f3a6c', '#a5b5e2', '#141b40'], 'tan'), cloth: frock, lamp: gas, reach: 1200, stops: [[0, '#fbffe0'], [0.24, '#dde2a6'], [0.56, '#76886a'], [1, '#222e62']], glow: '#e6f0a8' },
  { look: dress(['#b7c5e8', '#fffaf0', '#6876b2'], 'brown'), cloth: garter, lamp: bulb, reach: 1300, stops: [[0, '#fff9ec'], [0.26, '#f8d9a2'], [0.56, '#9a7859'], [1, '#2a306c']], glow: '#ffe2a0' },
  { look: dress(['#5f8fb0', '#d9f0f2', '#2a4a72'], 'light'), cloth: knit, lamp: bulb, reach: 1560, stops: [[0, '#ffffff'], [0.28, '#fdebc6'], [0.6, '#b8987a'], [1, '#444a88']], glow: '#fff0c8' },
];
/** A frill of three layers round the wrist */
function lace(c) {
  for (const [i, [front, wide]] of [[-92, 214], [-40, 202], [14, 190]].entries()) {
    const scallops = Array.from({ length: 57 }, (_, k) => {
      const v = k / 28 - 1;
      return [front - 20 * Math.abs(Math.sin((v + 1) * 3.5 * Math.PI)) + 26 * v * v, v * wide];
    });
    form(c, [[126, -164], ...scallops, [126, 164]], '#e9e0d2', sh(front - 30, -60, front + 130, 30, '#fffdf4', 1), sh(140, 0, 20, 0, '#8e8fc2', 0.7), (q) => {
      q.strokeStyle = 'rgba(110,112,170,.5)';
      q.lineWidth = 5;
      q.beginPath();
      for (let k = -6; k <= 6; k++) {
        q.moveTo(126, k * 24);
        q.quadraticCurveTo(60, k * 28, front + 8, k * (wide / 6.4));
      }
      q.stroke();
      q.fillStyle = 'rgba(94,96,160,.75)';
      for (let k = 0; k < 14; k++) {
        const v = ((k + 0.5) / 14) * 2 - 1;
        q.beginPath();
        q.arc(front + 16 + 24 * v * v, v * wide * 0.96, 6.5, 0, 7);
        q.fill();
      }
    });
    if (i < 2) form(c, scallops.map(([x, y]) => [x + 40, y]).concat([[126, 164], [126, -164]]), 'rgba(60,62,120,.12)');
  }
}
/** A white cuff looks out of the dark coat, brass buttons on its seam */
function frock(c) {
  form(c, [[-22, -166], [-22, 166], [56, 172], [56, -172]], '#e6e3ea', sh(-24, -40, 60, 10, '#ffffff', 1), sh(60, 0, 24, 0, '#7f86b6', 0.8), sh(0, 180, 0, 60, '#9aa0cc', 0.6));
  for (const x of [112, 186, 260]) {
    form(c, (q) => q.arc(x + 7, 122, 20, 0, 7), 'rgba(6,8,34,.6)');
    form(c, (q) => q.arc(x, 112, 19, 0, 7), GOLD.base, orb(x - 8, 104, 18, '#fff6cf', 1), sh(x + 20, 130, x, 112, '#7a4e2a', 0.8));
  }
}
/** Striped shirt, a band above the elbow keeps the sleeve short: the cloth puffs out on both sides of it */
function garter(c) {
  form(c, (q) => blob(q, [[200, -186], [330, -226], [440, -196, 1], [440, 196, 1], [330, 226], [200, 186]]), '#b7c5e8', sh(180, -160, 420, 60, '#fffaf0', 0.95), sh(330, 240, 330, 40, '#6876b2', 0.8));
  form(c, (q) => blob(q, [[500, -200, 1], [620, -246], [900, -250], [1300, -256], [1300, 256], [900, 250], [620, 246], [500, 200, 1]]), '#b7c5e8', sh(480, -160, 780, 40, '#fffaf0', 0.8), sh(700, 270, 700, 20, '#6876b2', 0.85));
  c.save();
  c.strokeStyle = 'rgba(88,102,170,.5)';
  c.lineWidth = 9;
  c.beginPath();
  for (let y = -150; y <= 150; y += 50) {
    c.moveTo(108, y);
    c.lineTo(1300, y * 1.32);
  }
  c.stroke();
  c.restore();
  form(c, [[430, -202], [512, -206], [512, 206], [430, 202]], '#4b3a82', sh(426, -120, 500, 0, '#b8a6ec', 0.8), sh(470, 214, 470, 60, '#1f174a', 0.9));
  form(c, (q) => q.roundRect(436, -60, 70, 66, 8), GOLD.base, orb(456, -46, 40, '#fff6cf', 1));
}
/** Ribs on the cuff, plaited stitches above it */
function knit(c) {
  const ribs = (from, to, step, wide, colour, dx = 0) => {
    c.strokeStyle = colour;
    c.lineWidth = wide;
    c.lineCap = 'round';
    c.beginPath();
    for (let y = -168; y <= 168; y += step) {
      c.moveTo(from, y + dx);
      c.lineTo(to, y * 1.03 + dx);
    }
    c.stroke();
  };
  form(c, (q) => q.roundRect(26, -184, 160, 368, 30), '#5f8fb0', sh(20, -120, 150, 30, '#d9f0f2', 0.9), sh(100, 196, 100, 30, '#2a4a72', 0.9));
  ribs(44, 170, 30, 9, 'rgba(30,58,100,.55)');
  ribs(44, 170, 30, 6, 'rgba(236,250,250,.5)', -9);
  for (const [shift, colour] of [[5, 'rgba(26,52,96,.5)'], [0, 'rgba(228,246,248,.42)']]) {
    c.strokeStyle = colour;
    c.lineWidth = 11;
    c.beginPath();
    for (let x = 214; x < 1300; x += 40) {
      for (let y = -150; y <= 150; y += 60) {
        c.moveTo(x + shift, y - 24 + shift);
        c.lineTo(x + 30 + shift, y + shift);
        c.lineTo(x + shift, y + 24 + shift);
      }
    }
    c.stroke();
  }
}

// the lamps from above, origin in their middle
function candle(c, t) {
  form(c, (q) => q.ellipse(150, 6, 46, 40, 0, 0, 7), '#9a6a34', sh(110, -30, 170, 20, '#ffe1a0', 0.8));
  form(c, (q) => q.ellipse(152, 6, 24, 19, 0, 0, 7), '#23365a');
  form(c, (q) => q.arc(0, 0, 134, 0, 7), '#b57f3e', orbIn(0, 0, 134, '#ffe7ac', 0.9, 2.6), orb(0, 0, 110, '#ffe19a', 0.7));
  form(c, (q) => q.arc(0, 0, 100, 0, 7), '#8f5f30', orb(0, 0, 100, '#ffdf98', 0.95));
  form(c, (q) => blob(q, [[-38, -6], [-26, -32], [6, -38], [36, -20], [40, 12], [18, 38], [-16, 36], [-36, 18]]), '#f2e3c4', orb(0, 0, 44, '#fffbe6', 1));
  form(c, (q) => q.ellipse(1.5 * Math.sin(t * 9), 0, 12, 17 + 1.6 * Math.sin(t * 13), 0.3 * Math.sin(t * 7), 0, 7), '#ffffff');
}
function gas(c) {
  c.save();
  c.strokeStyle = '#2b2350';
  c.lineWidth = 34;
  c.beginPath();
  c.moveTo(70, -40);
  c.bezierCurveTo(260, -60, 300, 40, 520, -110);
  c.stroke();
  c.restore();
  form(c, (q) => q.arc(0, 0, 126, 0, 7), '#8c6a35', orbIn(0, 0, 126, '#ffe7ac', 0.8, 2.4));
  form(c, (q) => q.arc(0, 0, 108, 0, 7), '#eaf2b8', orbIn(0, 0, 108, '#97a878', 0.7, 2.2), orb(0, 0, 100, '#ffffff', 1));
  form(c, (q) => q.arc(0, 0, 34, 0, 7), '#ffffff');
}
export function bulb(c) {
  c.save();
  c.strokeStyle = '#1d2352';
  c.lineWidth = 15;
  c.beginPath();
  c.moveTo(0, 0);
  c.bezierCurveTo(30, -60, -10, -100, 40, -260);
  c.stroke();
  c.restore();
  form(c, (q) => q.arc(0, 0, 92, 0, 7), '#fff0be', orb(0, 0, 92, '#ffffff', 1), orbIn(0, 0, 92, '#ffcf7a', 0.5, 2.6));
  form(c, (q) => q.arc(0, 0, 34, 0, 7), '#2a2f63', sh(-30, -30, 14, 14, '#b9c4ee', 0.8));
}

// ── the hands: painted once for each time, then moved ──
const HOLD = { pose: POSE.bottle, yaw: 162, roll: -32, l: 0.85, top: 0.8, r: 0.05, shade: 0.85 };
const HAND = 440;
const PALM = [420, 430];
const ELBOW = [PALM[0] + 760, PALM[1] + 330];
/** The right hand of time i, what lies 'behind' the rope or 'before' it, on 1300 × 1000 with its palm at PALM. 'shade' is the shadow it throws on the desk */
const handSprite = (i, only) => art(`knot hand ${i} ${only}`, 1300, 1000, (c) => {
  if (only === 'shade') {
    for (const layer of ['behind', 'before']) c.drawImage(handSprite(i, layer), 0, 0, 1300, 1000);
    c.globalCompositeOperation = 'source-in';
    c.fillStyle = '#0a1434';
    c.fillRect(0, 0, 1300, 1000);
    return;
  }
  const options = { ...HOLD, look: TIMES[i].look, elbow: ELBOW };
  hand(c, ...PALM, HAND, { ...options, only });
  if (only === 'behind') return;
  const [x, y] = handAt(...PALM, HAND, options).wrist;
  scaled(c, x, y, HAND / 1000, (q) => TIMES[i].cloth(q), Math.atan2(ELBOW[1] - y, ELBOW[0] - x));
});
/** Where the palm of the right hand has to be so that its fist lies round a place of the rope */
const reachFor = memo('palm for the grip', () => {
  const { grip } = handAt(0, 0, HAND, { ...HOLD, elbow: [ELBOW[0] - PALM[0], ELBOW[1] - PALM[1]] });
  return [-grip.x, -grip.y];
});
/** Both hands of time i round the rope, `only` one of their layers. out = px they stand further out than their place on the rope */
function hands(ctx, i, only, line, out) {
  FISTS.forEach((k, right) => {
    const flip = right ? 1 : -1;
    const [[x, y], [ax, ay], [bx, by]] = [line[k], line[k - 3], line[k + 3]];
    const lean = Math.atan2(by - ay, bx - ax) - (right ? -0.12 : 0.12);
    ctx.save();
    if (only === 'shade') ctx.globalAlpha *= 0.4;
    ctx.translate(x + flip * out, y + (only === 'shade' ? 34 : 0));
    ctx.rotate(0.5 * lean);
    ctx.scale(flip, 1);
    ctx.drawImage(handSprite(i, only), reachFor[0] - PALM[0], reachFor[1] - PALM[1], 1300, 1000);
    ctx.restore();
  });
}

// ── the desk ──
const gilded = (key, text, size) => my.pressed(key, 560, 240, (c) => type(c, text, 280, 200, { size, align: 'center', color: '#000' }), { floor: GOLD.base, shade: '#7a5228', lit: '#8fd0a8', deep: 5 });
/** Wood, a pad of green leather with a gilded line, a sheet of paper in the middle */
const desk = () => art('desk from above', W + 120, H + 120, (c) => {
  c.translate(60, 60);
  form(c, [[-60, -60], [W + 60, -60], [W + 60, H + 60], [-60, H + 60]], '#6b4a3e', (q) => {
    q.strokeStyle = 'rgba(38,20,40,.35)';
    q.lineWidth = 3;
    for (let y = -40; y < H + 60; y += 17) {
      q.beginPath();
      q.moveTo(-60, y);
      q.bezierCurveTo(500, y + 9 * Math.sin(y), 1300, y - 9 * Math.sin(1.7 * y), W + 60, y + 4);
      q.stroke();
    }
  });
  form(c, (q) => q.roundRect(38, 86, 1856, 942, 44), 'rgba(8,10,40,.55)');
  form(c, (q) => q.roundRect(32, 66, 1856, 942, 44), '#35715a', sh(960, 60, 960, 1000, '#5a9c78', 0.55), sh(960, 1090, 960, 500, '#1f4a48', 0.7));
  c.strokeStyle = GOLD.base;
  for (const [inset, wide] of [[24, 5], [36, 2]]) {
    c.lineWidth = wide;
    c.beginPath();
    c.roundRect(32 + inset, 66 + inset, 1856 - 2 * inset, 942 - 2 * inset, 28);
    c.stroke();
  }
});
const paper = () => art('sheet under the knot', 1000, 480, (c) => {
  c.translate(500, 240);
  c.rotate(-0.012);
  form(c, [[-400, -196], [412, -204], [406, 206], [-408, 198]], 'rgba(8,14,40,.45)');
  form(c, [[-406, -208], [404, -214], [400, 192], [-412, 188]], '#efe3c6', sh(-20, -330, 60, 160, '#fff8e4', 0.9), sh(0, 230, 0, 20, '#c0a37e', 0.6));
});
/** The four corners of that sheet in the picture */
export const SHEET = [[556, 294], [1366, 288], [1362, 694], [550, 700]];
/** x^n + y^n ≠ z^n for n > 2, written while it is spoken */
function theorem(ctx, t, s) {
  const from = s.w("Fermat's");
  const ink = { font: 'italic', color: '#1d2d6c' };
  const [x0, y0] = [960, 566];
  const letters = [['x', -300], ['+', -168, 'serif'], ['y', -58], ['z', 212]];
  letters.forEach(([letter, dx, font], i) => {
    const u = c3o(lin(from + 0.1 * i, from + 0.1 * i + 0.24, t));
    if (u <= 0) return;
    type(ctx, letter, x0 + dx, y0 + 26 * (1 - u), { ...ink, font: font ?? 'italic', size: 168, a: u });
    if (letter !== '+') type(ctx, 'n', x0 + dx + (letter === 'x' ? 74 : 72), y0 - 66 + 26 * (1 - u), { ...ink, size: 88, a: u });
  });
  const equal = c3o(lin(from + 0.34, from + 0.56, t));
  const strike = s2(lin(s.w('Last') - 0.04, s.w('Last') + 0.2, t));
  if (equal > 0) for (const dy of [-58, -30]) form(ctx, [[x0 + 84, y0 + dy], [x0 + 84 + 84 * equal, y0 + dy], [x0 + 84 + 84 * equal, y0 + dy + 9], [x0 + 84, y0 + dy + 9]], '#1d2d6c');
  if (strike > 0) form(ctx, [[x0 + 152, y0 - 104], [x0 + 167, y0 - 104], [x0 + 167 - 66 * strike, y0 - 104 + 116 * strike], [x0 + 152 - 66 * strike, y0 - 104 + 116 * strike]], GOLD.deep);
}
const shine = (i) => memo(`light of time ${i}`, () => {
  const { reach, stops } = TIMES[i];
  return plate(W + 160, H + 160, (x, y) => Math.hypot((x - 80 - LAMP[0]) / 1.3, y - 80 - 150) / reach, stops, { grain: 0.42, seed: i });
});

// ── the picture ──
/** Which time it is, how hard they pull, how dark it is while the light changes, how long ago the knot gave way */
function moment(t, s) {
  const changes = [s.w('hundred') - 0.02, s.w('fifty') - 0.02, s.w('years') - 0.02];
  const give = s.w('prove') - 0.02;
  const pulls = [s.w('three') - 0.06, ...changes.map((time) => time + 0.12)];
  const time = changes.filter((change) => t >= change).length;
  const until = [...changes, give][time];
  const pull = time < 3
    ? s2(lin(pulls[time], pulls[time] + 0.14, t)) * (1 - s2(lin(until - 0.1, until, t)))
    : mix(0.75, 1.5, lin(pulls[3], give, t)) * s2(lin(pulls[3], pulls[3] + 0.14, t));
  const dark = Math.max(0, ...changes.map((change) => (t < change ? lin(change - 0.09, change, t) : 1 - lin(change, change + 0.2, t))));
  return { time, pull, dark, give, loose: t - give };
}
/** The rope at time t, evenly spaced points. aside = px its ends stand further out */
export function ropeAt(t, s, aside = 0) {
  const { pull, loose } = moment(t, s);
  const opened = s2(lin(0.04, 0.46, loose));
  const yielding = s2(lin(-0.06, 0.12, loose)) * (1 - opened);
  const swing = 60 * ring(loose - 0.3, 2.3, 3.2);
  const fling = 1 + 0.05 * s2(lin(0.1, 0.36, loose)) * (1 - s2(lin(0.36, 0.8, loose)));
  return tied.map(([x, y], i) => {
    const side = (x - MIDDLE[0]) / SPAN;
    const along = (i / (COUNT - 1)) * 2 - 1;
    const beside = clamp((Math.abs(side) - 1) / 0.36); // 0 in the knot, 1 in the fists
    const tight = mix(1 - 0.03 * Math.min(pull, 1) + 0.1 * yielding, 1, beside);
    return [
      mix(MIDDLE[0] + (x - MIDDLE[0]) * tight + Math.sign(side) * beside * 34 * pull, 960 + (open[i][0] - 960) * fling, opened),
      mix(MIDDLE[1] + (y - MIDDLE[1]) * tight, open[i][1] + swing * Math.cos((along * Math.PI) / 2), opened),
    ];
  }).map(([x, y]) => [x + aside * Math.sign(x - 960) * clamp((Math.abs(x - 960) - 400) / 200), y]);
}
/** The camera comes a little closer while they pull: its zoom around [960, 560] */
export function closeness(t, s) {
  const { pull, give, loose } = moment(t, s);
  return 1 + 0.02 * lin(s.a, give, t) + 0.018 * Math.min(pull, 1) - 0.02 * s2(lin(0.04, 0.46, loose));
}
function closer(ctx, t, s, draw) {
  const near = closeness(t, s);
  ctx.save();
  ctx.translate(960, 560);
  ctx.scale(near, near);
  ctx.translate(-960, -560);
  draw(ctx);
  ctx.restore();
}
/** Desk, sheet and the two years. laidOut 0..1 = the sheet has come in from above */
export function deskAt(ctx, t, s, laidOut = 1) {
  const { give, loose } = moment(t, s);
  closer(ctx, t, s, () => {
    ctx.drawImage(desk(), -60, -60, W + 120, H + 120);
    ctx.drawImage(paper(), 460, 268 - 760 * (1 - laidOut), 1000, 480);
    if (loose > 0) theorem(ctx, t, s);
    const first = c3o(lin(s.a + 0.1, s.a + 0.6, t));
    const second = c3o(lin(give + 0.1, give + 0.5, t));
    for (const [text, x, u] of [['1637', 344, first], ['1995', 1576, second]]) {
      if (u <= 0) continue;
      ctx.save();
      ctx.globalAlpha *= u;
      ctx.drawImage(gilded(`year ${text}`, text, 206), x - 280, 156, 560, 240);
      ctx.restore();
    }
  });
}
/** The hands of the time with the rope between them. between(ctx) draws the rope, away = px the hands have let go and moved out */
export function handsAt(ctx, t, s, line, { between = null, away = 0 } = {}) {
  const { time, pull } = moment(t, s);
  const out = pull * Math.sin(t * 71) * 1.6 + away;
  closer(ctx, t, s, () => {
    for (const layer of ['shade', 'behind']) hands(ctx, time, layer, line, out);
    between?.(ctx);
    hands(ctx, time, 'before', line, out);
  });
}
/** The light of the lamp over the whole picture, dim 0..1 = how much of it has arrived */
export function lampLight(ctx, t, s, dim = 1, laidOut = 1) {
  const { time, dark } = moment(t, s);
  const flicker = time === 0 ? 1 + 0.012 * Math.sin(t * 17) + 0.008 * Math.sin(t * 29) : 1;
  ctx.save();
  ctx.globalCompositeOperation = 'multiply';
  ctx.globalAlpha *= dim;
  ctx.translate(...LAMP);
  ctx.scale(1.03 * flicker, 1.03 * flicker);
  ctx.drawImage(shine(time), -LAMP[0] - 80, -LAMP[1] - 80);
  if (dark > 0) {
    ctx.globalAlpha *= 0.86 * dark;
    ctx.fillStyle = '#232a66';
    ctx.fillRect(-W, -H, 3 * W, 3 * H);
  }
  ctx.restore();
  const glow = dim * laidOut * (1 - 0.9 * dark);
  halo(ctx, ...LAMP, 420 * flicker, TIMES[time].glow, 0.75 * glow, { grain: 0.5 });
  halo(ctx, ...LAMP, 170 * flicker, '#fff6dc', 0.8 * glow, { grain: 0.1 });
}
/** The whole picture. way(points) may bend the rope, dim 0..1 = how much of the lamp light has arrived, aside = px the hands stand further out, laidOut 0..1 = sheet and lamp have come in from above */
export function sceneKnot(ctx, t, s, { way = null, dim = 1, aside = 0, laidOut = 1 } = {}) {
  const line = ropeAt(t, s, aside);
  deskAt(ctx, t, s, laidOut);
  handsAt(ctx, t, s, line, { between: (c) => rope(c, way ? way(line) : line, THICK, LAMP, TIED) });
  closer(ctx, t, s, () => scaled(ctx, LAMP[0], LAMP[1] - 240 * (1 - laidOut), 1, (c) => TIMES[moment(t, s).time].lamp(c, t)));
  lampLight(ctx, t, s, dim, laidOut);
}

/** 3.17 → 3.18: we dive into the shell of the turtle. The furrows between its plates fill with rope, and the rope draws itself together to the knot */
const FURROWS = [[-0.93, -0.78], [-0.4, -0.78], [-0.4, -0.35], [-0.6, -0.22], [-0.6, 0.2], [-0.4, 0.35], [-0.2, 0.2], [-0.2, -0.22], [0, -0.35], [0, -0.78], [0.4, -0.78], [0.4, -0.35], [0.2, -0.22], [0.2, 0.2], [0.4, 0.35], [0.6, 0.2], [0.6, -0.22], [0.78, -0.35], [0.93, -0.5]];
export const shellToKnot = (next) => ({
  k: 'fn',
  lead: 0.66,
  dur: 1.36,
  fn(ctx, u, before, after, t, s) {
    const here = s2(lin(0.44, 0.6, u)); // the desk under the rope
    const drawn = s2(lin(0.46, 1, u));
    const grown = c3o(lin(0.26, 0.5, u));
    let furrows = null;
    if (drawn < 1) {
      const spot = intoTheShell(here < 1 ? ctx : my.IDLE, s2(lin(0, 0.5, u)) + 0.12 * lin(0.5, 1, u), t, s);
      furrows = evenly(FURROWS.flatMap(([a, b], i) => {
        const [na, nb] = FURROWS[Math.min(i + 1, FURROWS.length - 1)];
        return [0, 0.25, 0.5, 0.75].map((share) => spot(mix(a, na, share), mix(b, nb, share)));
      }), COUNT);
    }
    const way = (line) => (furrows ? line.map(([x, y], i) => [mix(furrows[i][0], x, drawn), mix(furrows[i][1], y, drawn)]) : line);
    if (here < 1 && grown > 0) {
      const middle = COUNT / 2;
      laid(ctx, way(tied), mix(26, THICK, drawn), LAMP, [middle - middle * grown, middle + (middle - 1) * grown]);
    }
    if (here > 0) {
      const picture = my.sheet(0, (c) => sceneKnot(c, t, next, { way, aside: 520 * (1 - c3o(lin(0.62, 1, u))), laidOut: c3o(lin(0.56, 0.9, u)) }));
      ctx.save();
      ctx.globalAlpha *= here;
      ctx.drawImage(picture, 0, 0);
      ctx.restore();
    }
  },
});

export const knotShots = (out) => [{ id: '3.18', draw: sceneKnot, out }];
