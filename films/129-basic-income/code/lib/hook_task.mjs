// What the machines are asked: the task over an endless street of people (H.16, H.17), and what you want back: no essay, a bill (H.18 to H.20).
import { art, bk, flatLook, form, H, halo, lin, mix, mixHex, orb, osc, P, personF, plate, q4, rgba, ring, s2, sh, soft, spline, spoken, stage, type, W, words, xi } from '../../../../bausatz/index.mjs';
import { hand, handAt, POSE } from '../../../../bausatz/hands.mjs';
import { ballpoint, beadChain, chances, CLIP, clipboard, clipPoint, crowd, densityFor, dusk, jagged, placed, stamp, TONE, WHO, writingHand } from './signs.mjs';

const rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
const INK = '#2a2146';

// ── H.16, H.17 · everyone in America ──
const PAGE_W = 2900;
const PAN = 930; // how far the camera runs along the page for H.17
const ROAD = stage({ h: 5.4, d: 15, yh: 520 });
const HALF = 5.6; // half the width of the street in metres
const PURSE = { x: 2250, y: 450 };
const purseBody = spline([[-142, -84], [-196, 20], [-206, 130], [-130, 222], [0, 240], [130, 222], [206, 130], [196, 20], [142, -84]], 80);
const pageArt = () => art('129 task page', PAGE_W, H, (c) => {
  c.drawImage(plate(PAGE_W, H, (x, y) => 0.42 + 0.5 * Math.exp(-((Math.hypot((x - 300) * 0.4, y - 300) / 620) ** 2)), [[0, '#c9a98c'], [0.4, '#ecd9b2'], [1, '#fff8e4']], { grain: 0.2, seed: 61 }), 0, 0);
  // the street: pale houses to the horizon, the road between them
  const at = (x, y, z) => ROAD.pt(x, y, z);
  const random = chances(8, 60);
  for (const side of [-1, 1]) {
    for (let i = 13; i >= 0; i--) {
      const [z0, z1] = [-4 + i * 7.4, 2.4 + i * 7.4];
      const tall = 3.4 + 2.6 * random[i + (side > 0 ? 20 : 0)];
      const x = side * (HALF + 1.6);
      const pale = Math.min(0.75, 0.1 + i * 0.07);
      const front = [at(x, 0, z0), at(x + side * 5, 0, z0), at(x + side * 5, tall, z0), at(x, tall, z0)];
      form(c, [at(x, 0, z0), at(x, 0, z1), at(x, tall, z1), at(x, tall, z0)], side < 0 ? '#c49a80' : '#f6dfae', sh(0, at(x, tall, z0)[1], 0, at(x, 0, z0)[1], '#fff2d0', 0.5 + pale * 0.4));
      form(c, front, side < 0 ? '#d9b795' : '#e4c49a', sh(0, front[2][1], 0, front[0][1], '#fff2d0', 0.4 + pale * 0.5));
      if (i > 6) continue;
      for (let n = 0; n < 3; n++) for (let f = 1.1; f < tall - 1.2; f += 1.5) { // windows along the street
        const [w0, w1] = [z0 + 0.8 + n * 2, z0 + 1.8 + n * 2];
        form(c, [at(x, f, w0), at(x, f, w1), at(x, f + 0.9, w1), at(x, f + 0.9, w0)], rgba(side < 0 ? '#8a5f6c' : '#d9b48a', 0.75 - pale * 0.8));
      }
    }
  }
  form(c, [at(-HALF, 0, -5), at(HALF, 0, -5), at(HALF, 0, 400), at(-HALF, 0, 400)], '#f3dfb4', sh(at(HALF, 0, -5)[0], 900, 900, 700, '#d8b48c', 0.7), sh(960, 505, 960, 640, '#fffaf0', 0.9));
  // to the right the street is over, and there is only paper
  c.save();
  c.fillStyle = '#ecd9b2';
  form(c, [[1700, -10], ...jagged([1720, -10], [1880, H + 10], 26, 3, 20), [PAGE_W + 10, H + 10], [PAGE_W + 10, -10]], '#efddb8', sh(1700, 540, 2100, 520, '#fff8e4', 0.8), sh(PAGE_W + 200, H, 2100, 500, '#c9a98c', 0.7));
  c.restore();
  // evening on the page: light over the horizon and where the dollar must come from, dusk around them
  c.save();
  c.globalCompositeOperation = 'multiply';
  const glow = (x, y, x0, y0) => Math.exp(-((Math.hypot((x - x0) * 0.75, y - y0) / 640) ** 1.7));
  c.drawImage(plate(PAGE_W, H, (x, y) => Math.max(glow(x, y, 940, 430), glow(x, y, PURSE.x - 60, PURSE.y + 80)), [[0, '#4a3a78'], [0.4, '#86648a'], [0.8, '#d0a690'], [1, '#f4dcba']], { grain: 0.16, seed: 63 }), 0, 0);
  c.restore();
}, 1);
const STEPS = 10;
/** One of the walking people with the long shadow the morning gives them. Painted once per step of the walk. */
function walker(ctx, who, phase, x, y, k) {
  const size = k / 100;
  const step = ((Math.floor(phase * STEPS) % STEPS) + STEPS) % STEPS;
  const look = who === 'you' ? {} : crowd(who * 5 + 2);
  const figure = { ...look, ph: step / STEPS, amp: 0.8, l: 1, r: 0.2, shade: 0.6 };
  stamp(ctx, `walker ${who} ${step}`, 330, 280, (c) => {
    c.translate(70, 196);
    c.save();
    c.transform(1, 0, -1.15, -0.34, 0, 0);
    personF(c, 0, 0, 172, { ...figure, look: flatLook('#a88478') });
    c.restore();
    personF(c, 0, 0, 172, figure);
  }, x - 70 * size, y - 196 * size, size, densityFor(size));
}
const TRAIL = spline([[1196, 356], [1330, 300], [1480, 330], [1590, 470], [1720, 600], [1840, 620], [1920, 620], [1972, 580]], 120);
const LINES = [['everyone', 'America', 160], ['enough', 'on', 276], ['every month', 'good', 392]];
export function streetShot(ctx, t, s) {
  const run = s.w('And show') - 0.05;
  const along = q4(lin(run, run + 1.35, t));
  ctx.save();
  const nearer = 1 + 0.055 * lin(s.a + 0.7, run + 0.4, t);
  ctx.translate(960 * (1 - nearer), 500 * (1 - nearer));
  ctx.scale(nearer, nearer);
  ctx.translate(-PAN * along - 26 * s2(lin(s.a - 1, run, t)) + 26, 0);
  ctx.drawImage(pageArt(), -30, 0);
  // people to the horizon, and you among them
  const gait = 1.05;
  const moved = 0.95 * (t - s.a);
  const gone = moved / 1.75; // rows that have passed us
  for (let i = 43; i > -4; i--) {
    const j = i - (gone % 1);
    const Z = 0.2 + j * (1.75 + 0.035 * Math.max(0, j));
    const who = i + Math.floor(gone); // the same person keeps this number from the horizon to us
    for (let n = 0; n < 8; n++) {
      const [a, b] = [scatter(who, n), scatter(n + 40, who)];
      const X = -HALF + 0.8 + n * 1.38 + 0.62 * a;
      if (who < 12 && Math.abs(X - YOU_AT[0]) < 0.85) continue; // those who will pass you leave room
      const zz = Z + 0.8 * b;
      if (zz < -4.6) continue;
      const [px, py] = ROAD.pt(X, 0, zz);
      walker(ctx, ((who * 3 + n * 5) % 8 + 8) % 8, moved / gait + a, px, py, ROAD.k(zz));
    }
    if (i === 1) walker(ctx, 'you', 0.02, ...ROAD.pt(YOU_AT[0], 0, YOU_AT[1]), ROAD.k(YOU_AT[1]));
  }
  // the task: pale from the beginning, in ink when it is said
  for (const [from, to, y] of LINES) {
    const list = spoken(s.T, from, to, s.a, { on: 'ON', 'on,': 'ON', 'America,': 'AMERICA', 'America': 'AMERICA', 'good.': 'GOOD', 3: from === 'every month' ? 'GOOD' : undefined });
    const style = { size: 112 };
    words(ctx, s.b, list.map((word) => ({ ...word, t: 0 })), 130, y, { ...style, tint: (i) => mixHex('#76537c', INK, s2(lin(list[i].t - 0.14, list[i].t + 0.16, t))) });
  }
  // what should be there: a purse, but only its outline
  const missing = s2(lin(run + 0.3, run + 0.9, t));
  if (missing > 0) {
    ctx.save();
    ctx.globalAlpha *= missing;
    ctx.translate(PURSE.x, PURSE.y);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.setLineDash([26, 21]);
    ctx.lineDashOffset = -t * 14;
    const gape = 0.16 * s2(lin(s.w('comes') - 0.15, s.w('comes') + 0.25, t)); // it opens, and nothing comes out
    for (const outline of [purseBody, [[-150, -100], [150, -100]]]) { ctx.beginPath(); outline.forEach(([x, y]) => ctx.lineTo(x, y)); ctx.stroke(); }
    ctx.rotate(-gape);
    ctx.beginPath();
    [[-150, -112], [-128, -152], [128, -152], [150, -112]].forEach(([x, y]) => ctx.lineTo(x, y));
    ctx.stroke();
    ctx.setLineDash([]);
    for (const side of [-1, 1]) { ctx.beginPath(); ctx.arc(side * 22, -178, 20, 0, 7); ctx.stroke(); }
    ctx.restore();
  }
  // the last dollar runs back along its trail
  const roll = s2(lin(run + 0.25, s.w('comes') + 0.12, t));
  if (t > run) {
    const upTo = Math.floor(roll * 119.99);
    ctx.save();
    ctx.strokeStyle = '#a8662f';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.setLineDash([4, 22]);
    ctx.beginPath();
    TRAIL.slice(0, upTo + 1).forEach(([x, y]) => ctx.lineTo(x, y));
    ctx.stroke();
    ctx.restore();
    const [cx, cy] = TRAIL[upTo];
    const grown = bk(lin(run, run + 0.35, t));
    halo(ctx, cx, cy, 170 * grown, P.g1, 0.5);
    placed(ctx, cx, cy, grown, ((cx - 1196) / 776) * 4 * Math.PI, dollar);
    const asked = s.w('comes');
    words(ctx, t, [{ w: 'FROM', t: asked }, { w: 'WHERE?', t: s.w('from.') }], PURSE.x, 848, { size: 150, align: 'center', color: INK });
  }
  ctx.restore();
}
/** Repeatable chance −1..1 for person n of row i */
const scatter = (i, n) => { const v = Math.sin(i * 127.1 + n * 311.7) * 43758.5; return 2 * (v - Math.floor(v)) - 1; };
const YOU_AT = [2.1, 1.1]; // you stand still while everybody walks
const dollar = (c) => {
  form(c, (q) => q.arc(0, 0, 58, 0, 7), P.g3, sh(-60, -60, 14, 14, P.g0, 0.95), sh(64, 66, 10, 10, P.g5, 0.85));
  c.strokeStyle = rgba(P.g5, 0.7);
  c.lineWidth = 4;
  c.beginPath();
  c.arc(0, 0, 46, 0, 7);
  c.stroke();
  type(c, '$', 0, 27, { size: 82, align: 'center', color: '#5a3517' });
};

// ── H.18 to H.20 · the bench of the workshop ──
export const BOARD = { x: 1010, y: 640, w: 980, rot: -0.03 };
/** The clipboard on the bench, from its upper left corner on */
export const boardOutline = [[0, 0], [CLIP.w, 0], [CLIP.w, CLIP.h], [0, CLIP.h]].map((point) => clipPoint(BOARD, ...point));
const ESSAY = { x: 930, y: 566, w: 760, h: 990, rot: 0.05 };
const essayAt = (x, y) => [ESSAY.x + x * Math.cos(ESSAY.rot) - y * Math.sin(ESSAY.rot), ESSAY.y + x * Math.sin(ESSAY.rot) + y * Math.cos(ESSAY.rot)];
/** The top sheet of the pile on the screen: the street of H.17 shrinks into it */
export const essayOutline = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => essayAt((x * ESSAY.w) / 2, (y * ESSAY.h) / 2));
export const essayRect = [ESSAY.x - ESSAY.w / 2, ESSAY.y - ESSAY.w * 0.28, ESSAY.w];
const benchArt = () => art('129 bench', W, H, (c) => {
  c.drawImage(plate(W, H, (x, y) => 0.12 + 0.66 * Math.exp(-((Math.hypot(x - 760, (y - 300) * 1.1) / 760) ** 1.7)), [[0, '#0b0f38'], [0.35, '#1c246c'], [0.7, '#4f3f86'], [1, '#a4705e']], { grain: 0.28, seed: 81 }), 0, 0);
  const random = chances(14, 80);
  c.strokeStyle = rgba('#0b0f38', 0.5);
  c.lineWidth = 6;
  for (const y of [250, 560, 870]) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y + 8); c.stroke(); }
  c.lineWidth = 2.5;
  for (let i = 0; i < 26; i++) { const [x, y] = [random[i] * W, random[i + 26] * H]; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 60 + 160 * random[i + 50], y + 2); c.stroke(); }
  form(c, (q) => q.ellipse(236, 880, 170, 120, 0.3, 0, 7), null, orb(236, 880, 170, '#0b0f38', 0.6)); // an old oil stain
  // a wrench, cut off by the edge of the picture
  placed(c, 214, 300, 1, 1.22, (q) => {
    form(q, rect(-316, -6, 520, 66), rgba('#0b0f38', 0.45));
    form(q, rect(-330, -30, 520, 60), TONE.steel[0], sh(0, -36, 0, 8, TONE.steel[1], 0.9), sh(0, 40, 0, 4, TONE.steel[2], 0.9));
    form(q, rect(-290, -11, 430, 22), rgba(TONE.steel[2], 0.55));
    form(q, [[180, -30], [230, -84], [330, -92], [352, -56], [288, -32], [288, 32], [352, 56], [330, 92], [230, 84], [180, 30]], TONE.steel[0], sh(180, -90, 270, 20, TONE.steel[1], 0.9), sh(350, 90, 260, 20, TONE.steel[2], 0.85));
  });
  // nuts and bolts
  for (const [x, y, r] of [[1690, 214, 34], [1770, 300, 26], [1652, 320, 22], [410, 720, 26]]) {
    form(c, (q) => q.arc(x + 7, y + 9, r, 0, 7), rgba('#0b0f38', 0.5));
    form(c, Array.from({ length: 6 }, (_, i) => [x + r * Math.cos(i * 1.047 + x), y + r * Math.sin(i * 1.047 + x)]), TONE.steel[0], sh(x - r, y - r, x + r * 0.3, y + r * 0.3, TONE.steel[1], 0.9), sh(x + r, y + r, x, y, TONE.steel[2], 0.8));
    form(c, (q) => q.arc(x, y, r * 0.45, 0, 7), '#141a52');
  }
}, 1);
const essayArt = (c) => {
  // a pile as thick as a brick: its edges stick out under the top sheet
  for (let i = 9; i > 0; i--) placed(c, 60 + i * 5, 40 + i * 6, 1, 0.006 * Math.sin(i * 4.1), (q) => form(q, rect(0, 0, ESSAY.w, ESSAY.h), i % 2 ? '#a58c90' : '#d8c3a6', sh(ESSAY.w + 30, ESSAY.h + 30, 300, 420, '#4a3a68', 0.6)));
  c.translate(60, 40);
  form(c, rect(0, 0, ESSAY.w, ESSAY.h), '#ecd9b2', sh(-40, -40, 420, 520, '#fff8e4', 0.9), sh(ESSAY.w + 60, ESSAY.h + 40, 420, 640, '#b09080', 0.7));
  type(c, 'ESSAY', ESSAY.w / 2, 214, { size: 190, align: 'center', color: INK });
  c.fillStyle = rgba(INK, 0.32);
  const long = chances(4, 40);
  for (let i = 0; i < 24; i++) c.fillRect(74, 292 + i * 27, (i % 6 === 5 ? 0.45 : 0.86 + 0.14 * long[i]) * (ESSAY.w - 148), 9);
};
/** "like the one you get from a mechanic": his hand in a slate overall comes in from the left, taps the bill and leaves four oily prints on it */
function mechanic(ctx, t, s) {
  const lands = s.w('mechanic') + 0.04;
  const comes = q4(lin(lands - 0.7, lands, t));
  const goes = q4(lin(lands + 0.34, lands + 1, t));
  const [px, py] = clipPoint(BOARD, 176, 846);
  const how = { look: MECHANIC, pose: POSE.flat, yaw: 178, roll: 44, side: 'right', l: 0.8, r: 0.2, top: 0.8, shade: 0.8 };
  if (t > lands) {
    const tips = handAt(px, py, 480, how);
    ctx.save();
    ctx.globalAlpha *= 0.46 * lin(lands, lands + 0.1, t);
    for (const finger of ['index', 'middle', 'ring', 'little']) placed(ctx, tips[finger][0], tips[finger][1], 1, 0.75, (c) => stamp(c, 'oily print', 70, 90, printArt, -35, -45, 1, 2));
    ctx.restore();
  }
  if (comes <= 0 || goes >= 1) return;
  const away = 1 - comes + goes;
  const [x, y] = [px - 900 * away, py + 520 * away - 26 * Math.sin(Math.PI * comes)];
  hand(ctx, x, y, 480, { ...how, roll: 44 - 10 * away, t, elbow: [x - 900, y + 640] });
}
const MECHANIC = { ...crowd(4).look, coat: ['#3a4a6c', '#ffdf9c', '#182040'] };
const printArt = (c) => {
  c.translate(35, 45);
  form(c, (q) => q.ellipse(0, 0, 25, 34, 0, 0, 7), rgba('#2a2146', 0.55));
  c.strokeStyle = rgba('#e6cfa6', 0.75);
  c.lineWidth = 2.6;
  for (let i = 1; i < 6; i++) { c.beginPath(); c.ellipse(0, 7, 4.6 * i, 6 * i, 0, 3.3, 6.1); c.stroke(); }
};
/** The way into H.21 carries the clipboard itself */
export const bench = { board: true };
export function benchShot(ctx, t, s) {
  const slam = s.w('essay');
  const push = s.w('I wanted') - 0.42;
  const down = xi(lin(slam - 0.28, slam, t));
  const thud = 7 * ring(t - slam, 5, 8) + 4 * ring(t - s.w('mechanic') - 0.04, 5, 9);
  ctx.save();
  ctx.translate(0, thud);
  ctx.drawImage(benchArt(), 0, -10, W, H + 20);
  halo(ctx, 620, 200, 900, P.amber, 0.2, { flat: 0.8 });
  // the bill lies ready under it
  const writes = ['goes', 'comes in', 'who'].map((word, i) => s.w(word, 0, i === 1 ? s.w('goes') : undefined));
  const heads = writes.map((when) => s2(lin(when - 0.12, when + 0.5, t)));
  const pick = writes[0] - 0.95;
  if (bench.board) clipboard(ctx, BOARD.x, BOARD.y, BOARD.w, { rot: BOARD.rot, heads, t, den: 1, pen: false });
  else form(ctx, [[44, 84], [1024, 84], [1024, 1334], [44, 1334]].map((point) => clipPoint(BOARD, ...point)), rgba(P.ink, 0.5)); // only its shadow is left
  // the pen hangs on its chain until your fingers have it, then it turns into them
  beadChain(ctx, clipPoint(BOARD, 930, 70), clipPoint(BOARD, 1036, 420), 70);
  const HANGS = [...clipPoint(BOARD, 1018, 740), -Math.PI / 2 + BOARD.rot];
  const turn = q4(lin(pick - 0.12, pick + 0.24, t));
  if (t <= pick - 0.12) ballpoint(ctx, HANGS[0], HANGS[1], 320, HANGS[2]);
  dusk(ctx, 900, 330, 1450, 0.8);
  // the pile
  const gone = q4(lin(push + 0.12, push + 0.78, t));
  if (gone < 1) {
    const lift = 1 - down;
    const [x, y] = [ESSAY.x - 1560 * gone, ESSAY.y + 40 * gone];
    const shadow = soft('129 essay shadow', 1000, 1240, (c) => form(c, rect(90, 90, 820, 1060), '#070a28'), 26);
    placed(ctx, x + 30 + 60 * lift, y + 40 + 70 * lift, 1, ESSAY.rot - 0.12 * gone, (c) => { c.globalAlpha *= 0.62; c.drawImage(shadow, -500, -620, 1000, 1240); });
    placed(ctx, x, y, 1 + 0.07 * lift, ESSAY.rot - 0.12 * gone, (c) => stamp(c, 'essay pile', ESSAY.w + 140, ESSAY.h + 120, essayArt, -ESSAY.w / 2 - 60, -ESSAY.h / 2 - 40, 1, 1));
  }
  if (bench.board) mechanic(ctx, t, s);
  // your hand sweeps it off the bench
  const reach = lin(push - 0.35, push + 0.1, t);
  const leave = q4(lin(push + 0.5, push + 1.15, t));
  if (reach > 0 && leave < 1) {
    const x = mix(2300, ESSAY.x + ESSAY.w / 2 - 60, q4(reach)) - Math.min(780, 1560 * gone) + 2300 * leave;
    const y = 660 + 40 * gone;
    hand(ctx, x, y, 620, { look: WHO.you.look, pose: POSE.flat, yaw: 178, roll: -84, l: 0.9, r: 0.1, top: 0.6, elbow: [x + 2600, y + 460] });
  }
  // and takes the pen from its chain to write
  if (t > pick - 0.75) {
    const at = (i, share) => clipPoint(BOARD, CLIP.cols[i] + 262 * share, CLIP.head - 14);
    const chain = clipPoint(BOARD, 1010, 760);
    const home = q4(lin(pick - 0.75, pick - 0.05, t));
    const start = q4(lin(pick + 0.26, writes[0] - 0.08, t));
    let [x, y] = at(0, 0);
    let [lift, moving] = [0, 0];
    writes.forEach((when, i) => {
      if (t < when - 0.12) return;
      [x, y] = at(i, heads[i]);
      moving = heads[i] < 1 ? 1 : 0;
      const next = writes[i + 1];
      if (next === undefined) return;
      const hop = q4(lin(next - 0.52, next - 0.12, t));
      const [nx, ny] = at(i + 1, 0);
      [x, y] = [mix(x, nx, hop), mix(y, ny, hop)];
      lift = Math.sin(Math.PI * hop);
    });
    x = mix(mix(2300, chain[0], home), x, start);
    y = mix(mix(1240, chain[1], home), y, start);
    writingHand(ctx, x, y + osc(t, 1.5), 400, { t, lift: Math.max(lift, Math.sin(Math.PI * start), 1 - home), moving, pen: turn >= 1 });
    if (turn > 0 && turn < 1) ballpoint(ctx, mix(HANGS[0], x, turn), mix(HANGS[1], y, turn), mix(320, 392, turn), mix(HANGS[2], -0.62, turn));
  }
  ctx.restore();
}
