// Station C, inside the cell: the edge of the pages as a beach, a finger at one clip, the hall with the big book into which a hand reaches.
import { aim, hand, makeThing, POSE } from '../../../../bausatz/hands.mjs';
import { art, blob, canvas, clamp, form, H, halo, kf, lin, memo, mix, osc, P, prng, q4, resample, s2, scaled, soft, W, xo } from '../../../../bausatz/index.mjs';
import { body, book, fade, rim, you } from './signs.mjs';
import { box, faded, ground, near } from './c_kit.mjs';
import { clip, KITTEL } from './c_props.mjs';

const open = (points) => (c) => blob(c, points, { close: false });
const smooth = (points) => (c) => blob(c, points);

// ── the beach of pages ──
const crest = (x) => 566 + 46 * Math.sin(x * 0.0021 + 0.4) + 13 * Math.sin(x * 0.0063);
export const STRAND_CLIPS = [[150, 0.95], [600, 1.15], [1040, 1.5], [1480, 1.2], [1860, 0.9]];
STRAND_CLIPS.pictures = [1, 2, 3]; // these three become the pictures
const DRIFT = 190;
/** Where clip k sits when all have drifted `go` of the way to the right */
export function strandAt(k, go, pan = 0) {
  const [x0, size] = STRAND_CLIPS[k];
  const x = x0 + DRIFT * go;
  const rot = Math.atan((crest(x + 40) - crest(x - 40)) / 80);
  return { x: x - pan, y: crest(x) - 34 * size, rot, size };
}
const strandArt = () => art('c strand', 2300, 700, (c) => {
  c.translate(150, -440);
  const xs = Array.from({ length: 47 }, (_, i) => -150 + i * 50);
  const line = (down) => xs.map((x) => [x, crest(x) + down * (1 + 0.16 * Math.sin(x * 0.0017 + down * 0.012)) + 3 * Math.sin(x * 0.011 + down)]);
  const shape = [...xs.map((x) => [x, crest(x)]), [2150, 1200], [-150, 1200]];
  body(c, shape, '#d9a552', fade(0, 470, 0, 760, '#fff0c4', 0.95), fade(0, 1160, 0, 760, '#5a2f4e', 0.95), fade(2200, 700, 1100, 640, '#7a4450', 0.7));
  const random = prng(21);
  c.lineCap = 'round';
  for (let i = 1; i < 34; i++) { // the leaves, seen at their cut edge
    const down = 7 * i + 0.24 * i * i;
    const points = line(down);
    c.strokeStyle = i % 5 === 0 ? '#5d3440' : '#9c6838';
    c.lineWidth = 1.4 + i * 0.11;
    c.globalAlpha = 0.75;
    c.beginPath();
    points.forEach(([x, y]) => c.lineTo(x, y));
    c.stroke();
    c.strokeStyle = '#fff3d0';
    c.globalAlpha = 0.6;
    c.lineWidth = 1.6;
    const from = Math.floor(random() * 20);
    c.beginPath();
    points.slice(from, from + 14 + Math.floor(random() * 18)).forEach(([x, y]) => c.lineTo(x, y + 2.4 + i * 0.08));
    c.stroke();
  }
  c.globalAlpha = 1;
  rim(open(xs.map((x) => [x, crest(x)])), P.g0, 16, 0.95, { open: true })(c);
}, 1.1);
/** go = how far the clips have drifted, back 0..1 = they are on their way home, pan = px the camera has moved to the right */
export function strand(ctx, t, { go, back = 0, pan = 0 }) {
  ground(ctx, 'strand sky', (x, y) => 0.08 + 0.95 * near(x, y, 620, 600, 760, 0.6, 1.4) * clamp((760 - y) / 300), [[0, '#0b0a2c'], [0.3, '#2c1c5c'], [0.62, '#8a4a68'], [1, '#ffd487']]);
  ctx.save();
  ctx.translate(-pan * 0.35, 0);
  ctx.drawImage(art('c strand pores', 2200, 620, poreArch), -120, -60, 2200, 620);
  ctx.restore();
  ctx.save();
  ctx.translate(-pan, 0);
  ctx.drawImage(strandArt(), -150, 440, 2300, 700);
  STRAND_CLIPS.forEach((_, k) => { // the place where each belongs, and the track it leaves
    const home = strandAt(k, 0);
    const here = strandAt(k, go);
    const shown = clamp(go * 5);
    if (shown > 0.02) {
      const xs = Array.from({ length: 13 }, (__, i) => mix(home.x - 60 * home.size, here.x, i / 12));
      const track = [...xs.map((x) => [x, crest(x) - 1]), ...xs.toReversed().map((x) => [x, crest(x) + 56 * home.size])];
      form(ctx, track, null, (c) => faded(c, 0.66 * shown, (q) => { q.fillStyle = '#8a4c40'; q.fillRect(-500, 0, 3400, 1200); }), fade(home.x - 60, 0, here.x, 0, '#c98a4c', 0.9 * shown));
    }
  });
  you(ctx, 458 + pan * 0.2, crest(458) + 6, 168, { t, age: 60, yaw: mix(1.3, 1.0, s2(back)), stoop: 0.3, l: 0.5, r: 1, top: 0.8, nod: 0.2 });
  STRAND_CLIPS.forEach((_, k) => {
    const lag = clamp(go * 1.0 + 0.05 * Math.sin(k * 2.1) * Math.sin(Math.PI * clamp(go)));
    const { x, y, rot, size } = strandAt(k, lag);
    form(ctx, (c) => c.ellipse(x + 12, y + 94 * size, 110 * size, 13 * size, rot, 0, 7), 'rgba(60,24,52,.55)');
    clip(ctx, x, y + osc(t, 2, k), size, { rot: rot + 0.05 * Math.sin(Math.PI * clamp(go)) * (back ? -1 : 1), sharp: 2 });
  });
  ctx.restore();
  ctx.drawImage(soft('c strand front', 2400, 420, (c) => {
    form(c, (q) => { q.moveTo(0, 420); q.lineTo(0, 260); q.bezierCurveTo(500, 40, 900, 210, 1300, 250); q.bezierCurveTo(1700, 290, 2000, 120, 2400, 200); q.lineTo(2400, 420); }, '#1a1038', fade(300, 60, 500, 330, '#c0774e', 0.8));
  }, 16), -240 - pan * 1.7, 830, 2400, 420);
}
/** The wall of the nucleus far behind: rows of round openings on an arch */
function poreArch(c) {
  const random = prng(8);
  for (let row = 0; row < 4; row++) {
    const count = 11 - row;
    for (let i = 0; i < count; i++) {
      const a = Math.PI * (1.02 + (0.96 * (i + 0.5 * (row % 2))) / (count - 0.5));
      const [x, y] = [1000 + (1180 - row * 215) * Math.cos(a), 720 + (760 - row * 130) * Math.sin(a)];
      const r = 46 - row * 8 + random() * 5;
      const path = (q) => q.ellipse(x, y, r, r * 0.86, a + 1.57, 0, 7);
      body(c, path, '#0d0a30', rim(path, '#8a4f74', 9, 0.65), fade(x, y + r, x, y - r * 0.2, '#b26a62', 0.5));
    }
  }
}

// ── the finger and one clip ──
const EDGE = { from: [1306, -200], way: [-0.206, 0.979], out: [0.979, 0.206] };
const REST = 850; // px along the edge
const FINGER = { size: 700, pose: POSE.point, yaw: 128, roll: -148, look: KITTEL, l: 1, r: 0.15, top: 0.4 };
const NAIL = [420, 760];
/** Place, turn and size of the clip */
const clipAt = (t, { touch, hit }) => {
  const along = REST + kf(t, [[touch, 0], [hit, 7, s2], [hit + 0.16, 66, q4], [hit + 0.42, 64], [hit + 0.95, 30, s2]]);
  const size = 2.25;
  const [ex, ey] = [EDGE.from[0] + EDGE.way[0] * along, EDGE.from[1] + EDGE.way[1] * along];
  return { x: ex + EDGE.out[0] * 34 * size, y: ey + EDGE.out[1] * 34 * size, rot: Math.atan2(0.979, -0.206), size };
};
export function practiceFinger(ctx, t, { touch, hit }) {
  ctx.drawImage(art('c page and edge', W + 240, H + 240, (c) => {
    c.translate(120, 120);
    form(c, box(-120, -120, W + 240, H + 240), '#150f3c', fade(1980, 1100, 1300, 300, '#3b2058', 0.85));
    const at = (along, aside) => [EDGE.from[0] + EDGE.way[0] * along + EDGE.out[0] * aside, EDGE.from[1] + EDGE.way[1] * along + EDGE.out[1] * aside];
    for (let i = 9; i >= 0; i--) { // the pages below, each a little further out and darker
      const step = 13 * i + 0.9 * i * i;
      form(c, [at(-200, step), at(1700, step), at(1700, -2000), at(-200, -2000)], i % 2 ? '#a06a3c' : '#d6a455', fade(...at(700, step + 6), ...at(700, step - 16), '#5a2f46', 0.4 + 0.05 * i));
    }
    form(c, [at(-200, 0), at(1700, 0), at(1700, -2000), at(-200, -2000)], '#f3deab', fade(-100, -100, 700, 520, '#fff8dc', 0.95), fade(1200, 1300, 700, 500, '#b67f58', 0.85));
    const random = prng(33);
    c.lineCap = 'round';
    for (let i = 0; i < 15; i++) {
      for (let u = -190; u > -1500;) {
        const long = 50 + random() * 120;
        const [a, b] = [at(110 + i * 88, u), at(110 + i * 88, u - long)];
        c.strokeStyle = '#a8702c';
        c.globalAlpha = 0.85;
        c.lineWidth = 11;
        c.beginPath();
        c.moveTo(...a);
        c.lineTo(...b);
        c.stroke();
        u -= long + 30;
      }
    }
    c.globalAlpha = 1;
    rim(open([at(-200, 0), at(700, 0), at(1700, 0)]), '#fffbe8', 12, 0.9, { open: true })(c);
  }), -120, -120, W + 240, H + 240);
  const here = clipAt(t, { touch, hit });
  const home = clipAt(-1e9, { touch, hit });
  const moved = clamp(Math.hypot(here.x - home.x, here.y - home.y) / 8);
  scaled(ctx, home.x, home.y, home.size, (c) => { // the print it leaves: this is how far it went
    form(c, [[-73, 34], [-96, 34], [-104, 92], [104, 92], [80, 34]], `rgba(120,72,40,${0.42 * moved})`);
  }, home.rot);
  form(ctx, (c) => c.ellipse(here.x - 90, here.y + 34, 280, 96, here.rot + 1.57, 0, 7), 'rgba(96,52,40,.35)');
  clip(ctx, here.x, here.y, here.size, { rot: here.rot, sharp: 3 });
  // the finger comes from above, touches the clip and pushes
  const away = kf(t, [[touch - 0.55, 1], [touch, 0, xo], [hit + 0.46, 0], [hit + 1.2, 0.55, s2]]);
  const [tx, ty] = [here.x - EDGE.way[0] * 92 * here.size - EDGE.out[0] * 40 * here.size, here.y - EDGE.way[1] * 92 * here.size - EDGE.out[1] * 40 * here.size];
  const off = kf(t, [[hit + 0.42, 0], [hit + 0.95, 34, s2]]); // the clip slides back a little less far than the finger
  const place = [tx + 300 * away - NAIL[0], ty - 560 * away - off * 0.2 - NAIL[1]];
  const sprite = art('c finger', 1300, 1000, (c) => {
    const [px, py] = aim(NAIL, 'index', FINGER.size, FINGER);
    hand(c, px, py, FINGER.size, FINGER);
  });
  if (away < 1) {
    ctx.save();
    ctx.translate(-34, 54);
    ctx.globalAlpha *= 0.4;
    ctx.drawImage(art('c finger shadow', 1300, 1000, (c) => {
      c.drawImage(sprite, 0, 0, 1300, 1000);
      c.globalCompositeOperation = 'source-in';
      c.fillStyle = '#5a2f3e';
      c.fillRect(0, 0, 1300, 1000);
    }, 0.5), ...place, 1300, 1000);
    ctx.restore();
    ctx.drawImage(sprite, ...place, 1300, 1000);
  }
}
practiceFinger.clipAt = clipAt;

// ── the hall of the cell ──
const BOOK = { x: 830, y: 700, w: 1280, tilt: 0.66 };
/** at(u, v, z) of the book, known before it is painted */
const bookAt = memo('c book at', () => {
  const [, scratch] = canvas(8, 8);
  return book(scratch, BOOK.x, BOOK.y, BOOK.w, { tilt: BOOK.tilt });
});
const GRIP = [300, 1500];
const REACH = { size: 720, pose: POSE.pinch3, yaw: 78, roll: -112, look: KITTEL, l: 1, r: 0.2, top: 0.3, sleeve: 60 };
const SHEET3 = makeThing({ long: 10 }, () => {}).held();
/** alone = nothing but you · enter, inside, grab, turn, open = seconds of the words they stand for */
export function cellRoom(ctx, t, { alone = false, enter, inside, grab, turn, open: wide, start, leave = 0 }) {
  const gold = kf(t, [[turn, 0], [wide + 0.35, 1, s2]]);
  const come = kf(t, [[enter - 0.15, 0], [inside + 0.2, 0.62, q4], [grab + 0.05, 1, s2]]);
  const part = kf(t, [[enter - 0.35, 0], [inside, 1, q4]]);
  const flip = q4(lin(grab + 0.08, wide + 0.3, t));
  const push = 1 + 0.05 * s2(lin(start, wide + 1, t));
  const draught = [0, 0.32].map((late) => s2(lin(start + 0.75 + late, start + 1.9 + late, t))); // two leaves blow over before anybody reaches in
  const walk = lin(start - 0.3, start + 2.1, t);
  const wind = Math.sin(Math.PI * clamp(flip)) * 0.9 + 0.15;
  const reader = (c) => you(c, 246 - 190 * (1 - walk), 934, 176, { t, ph: (190 * walk) / (0.6 * 176), amp: 1 - s2(lin(0.86, 1, walk)), yaw: 0.8, stoop: 0.2, age: 60, arms: { l: ['down', 'face', s2(lin(grab, turn + 0.2, t))], r: ['down', 'face', s2(lin(grab + 0.1, turn + 0.3, t))] }, wind, look: 0.1, nod: 0.5, l: 0.2, r: 1, top: 0.9 });
  scaled(ctx, 960 - 900 * push, 600 - 600 * push, push, (c) => {
    if (alone) return reader(c);
    ground(c, 'cell hall', (x, y) => 0.06 + 0.5 * near(x, y, 1560, 330, 860, 1, 1.5) + 0.3 * near(x, y, 800, 700, 820, 0.6), [[0, '#0a0828'], [0.25, '#2b1a62'], [0.55, '#6a3d86'], [1, '#eba888']]);
    ground(c, 'cell hall gold', (x, y) => near(x, y, 860, 560, 900, 0.7, 1.6), [[0, '#b5662e', 0], [0.3, '#8a4a38', 0.25], [1, '#ffcf7a', 0.95]], { alpha: gold });
    c.drawImage(art('c strand pores', 2200, 620, poreArch), -300, -40, 2200, 620);
    // the ground of the hall
    c.drawImage(art('c hall floor', 2240, 520, (q) => {
      const edge = [[0, 60], [500, 14], [1100, 0], [1700, 16], [2240, 70], [2240, 520, 1], [0, 520, 1]];
      body(q, smooth(edge), '#1b1048', fade(1000, 0, 1000, 210, '#7a4670', 0.75), fade(0, 520, 0, 250, '#090620', 0.95), rim(open(edge.slice(0, 5)), '#d28d7a', 9, 0.7, { open: true }));
    }), -160, 560, 2240, 520);
    halo(c, BOOK.x, BOOK.y + 130, 980, '#ffc56a', 0.25 + 0.5 * gold, { flat: 0.34 });
    curtain(c, t, part, false);
    // light through the gap onto the book
    const beam = s2(lin(0.1, 1, part));
    c.save();
    c.globalCompositeOperation = 'screen';
    c.globalAlpha *= 0.55 * beam;
    c.drawImage(soft('c hall beam', 1700, 1000, (q) => form(q, [[1500, 90], [1600, 380], [1240, 860], [120, 860], [330, 520]], '#3a2030', fade(1600, 180, 480, 760, '#f0b06a', 1)), 60), 160, 40, 1700, 1000);
    c.restore();
    const pack = [0, 0.05, 0.1, 0.15, 0.2, 0.26, 0.33].map((lag) => clamp(flip * 1.34 - lag));
    const lit = 0.12 + 0.88 * gold;
    const paper = (q, leaves) => book(q, BOOK.x, BOOK.y, BOOK.w, { t, tilt: BOOK.tilt, lit, gold: 0.18 + 0.8 * lin(0.3, 0.8, flip), flip: leaves, lines: 15, seed: 3 });
    const loose = s2(lin(0, 0.05, flip)); // the pack comes off the page softly
    if (loose < 1) paper(c, null);
    faded(c, (1 - loose) * lin(0, 0.05, draught[0]) * (1 - lin(0.93, 1, draught[1])), (q) => paper(q, draught));
    faded(c, loose, (q) => paper(q, pack));
    reader(c);
    // the hand holds the outer edge of the pack and carries it over
    const free = s2(lin(wide + 0.3, wide + 1.0, t));
    const gone = q4(leave);
    const angle = Math.PI * clamp(flip * 1.17);
    const held = bookAt(0.96 * Math.cos(angle), 0.12, 0.98 * Math.sin(angle));
    const from = [2420, 60];
    const [gx, gy] = [mix(from[0], held[0], come) + 60 * free + 1700 * gone, mix(from[1], held[1], come) - 150 * free - 900 * gone - 70 * Math.sin(Math.PI * come)];
    const swing = -0.16 * Math.sin(angle) + 0.22 * (1 - come);
    const sprite = art('c reaching hand', 2500, 2000, (q) => {
      const [px, py] = aim(GRIP, 'grip', REACH.size, REACH);
      hand(q, px, py, REACH.size, { ...REACH, elbow: [2500, 20], holds: SHEET3 });
    });
    scaled(c, gx, gy, 1, (q) => q.drawImage(sprite, -GRIP[0], -GRIP[1], 2500, 2000), swing);
    curtain(c, t, part, true);
    goldRain(c, t, turn, gold);
    return undefined;
  });
}
/** The skin of the cell as a curtain of light on the right. Front folds lie before the arm. part 0..1 = how wide it is open */
function curtain(c, t, part, front) {
  const folds = front ? [[1900, 210, 1], [2050, 190, 1]] : [[1330, 120, -1], [1420, 140, -1], [1520, 150, -1], [1640, 150, 1], [1760, 160, 1], [1880, 170, 1]];
  folds.forEach(([x, wide, side], i) => {
    const push = (y) => side * part * (front ? 40 : 170) * Math.exp(-(((y - 330) / 330) ** 2)) * (front ? 1 : 1 - 0.22 * Math.abs(i - 2.5)) + 9 * Math.sin(t * 0.8 + i * 1.7 + y * 0.004);
    const ys = [-140, 40, 200, 340, 480, 660, 860, 1220];
    const left = ys.map((y) => [x + push(y) - wide * 0.55, y]);
    const right = ys.map((y) => [x + push(y) + wide * 0.55, y]);
    const outline = [...left, ...right.toReversed()];
    const tone = ['#4c3a8c', '#5e479e'][i % 2];
    form(c, smooth(outline), front ? '#2b1c60' : tone, fade(right[3][0], 300, left[3][0], 300, '#22164f', 0.85), fade(left[3][0] - 10, 300, x + push(300), 320, front ? '#c98d86' : '#f2c08a', 0.85), fade(0, 1160, 0, 520, '#150d3c', 0.8));
  });
}
/** Gold that falls over everything when the pages open */
function goldRain(c, t, from, power) {
  if (t < from) return;
  const list = memo('c gold rain', () => { const random = prng(77); return Array.from({ length: 90 }, () => [random() * 1700, random(), 1.6 + random() * 4.4, random() * 7, 240 + random() * 260]); });
  c.save();
  for (const [x, start, r, phase, speed] of list) {
    const life = t - from - start * 0.7;
    if (life <= 0) continue;
    const y = -40 + speed * life + 40 * life * life;
    if (y > 1050) continue;
    c.globalAlpha = 0.95 * power * clamp(life * 4);
    c.fillStyle = r > 4 ? P.g1 : P.g2;
    c.beginPath();
    c.ellipse(x + 26 * Math.sin(phase + t * 1.6), y, r, r * (0.45 + 0.5 * Math.abs(Math.sin(phase + t * 3))), phase, 0, 7);
    c.fill();
  }
  c.restore();
}
const pageOf = (side) => { // outline of one page, from the middle of its top edge on, clockwise
  const line = Array.from({ length: 9 }, (_, i) => i / 8);
  const [l, r] = side > 0 ? [0.002, 1] : [-1, -0.002];
  const m = (l + r) / 2;
  const edge = [...line.map((a) => bookAt(mix(m, r, a), -0.5)), ...line.map((a) => bookAt(r, a - 0.5)), ...line.map((a) => bookAt(mix(r, l, a), 0.5)), ...line.map((a) => bookAt(l, 0.5 - a)), ...line.map((a) => bookAt(mix(l, m, a), -0.5))];
  const [x, y] = bookAt(m, 0);
  return { outline: resample(edge, 160), x, y, w: BOOK.w / 2 };
};
/** The right page of the book, on which the finger was at work, and the left one */
cellRoom.page = pageOf(1);
cellRoom.leftPage = pageOf(-1);
